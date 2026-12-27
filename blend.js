/* ============ ΣΥΝΟΡΑ: οι περιοχές μπλέκονται σιγά σιγά ============
   Κάθε πλακίδιο ξέρει σε ποια περιοχή ανήκει, ποια είναι η πιο κοντινή άλλη (περπατώντας, όχι μέσα από τοίχους) και πόσο μακριά είναι.
   Από αυτό βγαίνουν όλα: φόντο, φως, πέτρα, χορτάρι, σκόνη στον αέρα. Στη γραμμή των συνόρων και οι δύο πλευρές είναι μισές μισές, άρα τίποτα δεν πηδάει. */
const BAND = 30, zA = new Uint8Array(MW*MH), zB = new Uint8Array(MW*MH), zW = new Uint8Array(MW*MH);
function fieldMake(){ const N = MW*MH, D = new Uint8Array(N).fill(255), Q = new Int32Array(N), air = i => map[i]!==1&&map[i]!==5, near4 = [1,-1,MW,-MW]; let h = 0, n = 0; zW.fill(0); FV++;
  for(let i=0;i<N;i++){ zA[i] = zB[i] = zone[i]; if(!air(i)) continue; const x = i%MW; for(const d of near4){ if(d===1&&x===MW-1||d===-1&&!x) continue; const j = i+d; if(j>=0&&j<N&&air(j)&&zone[j]!==zone[i]){ zB[i] = zone[j]; D[i] = 0; Q[n++] = i; break; } } }
  while(h<n){ const i = Q[h++], x = i%MW; if(D[i]>=BAND) continue; for(const d of near4){ if(d===1&&x===MW-1||d===-1&&!x) continue; const j = i+d; if(j<0||j>=N||D[j]!==255||!air(j)||zone[j]!==zone[i]) continue; D[j] = D[i]+1; zB[j] = zB[i]; Q[n++] = j; } }
  for(let i=0;i<N;i++) if(D[i]<255) zW[i] = Math.round(127*(1-(D[i]+.5)/(BAND+1)));
  /* η πέτρα παίρνει ό,τι ξέρει ο αέρας δίπλα της */
  const S = new Uint8Array(N); h = n = 0; for(let i=0;i<N;i++) if(air(i)){ S[i] = 1; Q[n++] = i; } while(h<n){ const i = Q[h++], x = i%MW; for(const d of near4){ if(d===1&&x===MW-1||d===-1&&!x) continue; const j = i+d; if(j<0||j>=N||S[j]) continue; S[j] = 1; zA[j] = zA[i]; zB[j] = zB[i]; zW[j] = zW[i]; Q[n++] = j; } } }
const fidx = (x,y) => Math.max(0,Math.min(MH-1,y))*MW+Math.max(0,Math.min(MW-1,x));
/* μερίδιο μιας περιοχής σε ένα πλακίδιο: 0..1 */
const share = (i,k) => zA[i]===k?1-zW[i]/254:zB[i]===k?zW[i]/254:0;
/* ποια από τις δύο περιοχές «κερδίζει» εδώ, με τυχαίο αριθμό r σταθερό για το σημείο */
const pickA = (i,r) => { if(!zW[i]) return zA[i]; const a = zA[i], b = zB[i], hi = Math.max(a,b), f = hi===a?1-zW[i]/254:zW[i]/254; return r<f?hi:Math.min(a,b); };
/* λεκέδες: η πέτρα της επόμενης περιοχής φυτρώνει μέσα στην τωρινή σε κομμάτια, όχι σε κουκκίδες */
const soft = (x,y,s,q) => { const X = Math.floor(x/s), Y = Math.floor(y/s), a = x/s-X, b = y/s-Y, u0 = a*a*(3-2*a), v0 = b*b*(3-2*b), p0 = hash(X,Y+q), p1 = hash(X+1,Y+q), p2 = hash(X,Y+1+q), p3 = hash(X+1,Y+1+q); return (p0+(p1-p0)*u0)*(1-v0)+(p2+(p3-p2)*u0)*v0; };
const blot = (x,y) => { const n = soft(x,y,26,300)*.6+soft(x,y,9,700)*.3+hash(x>>1,y>>1)*.1; return Math.max(.012,Math.min(.988,(n-.5)*1.75+.5)); };
/* παλέτες που πλησιάζουν η μία την άλλη */
const mixR = new Map(); const mixH = (a,b,k) => { const q = s => [1,3,5].map(i => parseInt(s.slice(i,i+2),16)), A = q(a), B = q(b); return '#'+A.map((v,i) => Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join(''); };
function rockMix(a,i){ const o = zA[i]===a?zB[i]:zA[i], s = Math.round((1-share(i,a))*10); if(!zW[i]||!s||o===a) return ROCK[a]; const k = a*1000+o*20+s; let M = mixR.get(k); if(!M){ const A = ROCK[a], B = ROCK[o], f = s/10*.55; M = {...A,r:A.r.map((c,j) => mixH(c,B.r[j]||c,f)),t:A.t.map((c,j) => mixH(c,B.t[j]||c,f*.7)),v:mixH(A.v,B.v,s/10)}; mixR.set(k,M); } return M; }

/* --- φόντο: ο κάθε κόσμος ζωγραφίζεται μόνο εκεί που του αναλογεί. Κάθε καμβάς χρησιμοποιείται μία φορά το καρέ (αλλιώς το iPhone τα μπερδεύει) --- */
const veils = []; let veilN = 0, F0 = null, FV = 0, TN = null;
const veil = () => { const c = veils[veilN] ??= mk(VW,VH); veilN++; if(c.width!==VW||c.height!==VH){ c.width = VW; c.height = VH; } return c; };
/* οι μάσκες αλλάζουν μόνο όταν η κάμερα περάσει σε άλλο πλακίδιο */
function view_(cx,cy){ const x0 = Math.floor(cx/TS)-1, y0 = Math.floor(cy/TS)-1, w = Math.ceil(VW/TS)+3, h = Math.ceil(VH/TS)+3; if(F0&&F0.x0===x0&&F0.y0===y0&&F0.w===w&&F0.h===h&&F0.v===FV) return F0;
  const top = {}; for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i = fidx(x0+x,y0+y); if(map[i]===1) continue; const a = zA[i], v = zW[i]/254; if(!(top[a]>=1-v)) top[a] = 1-v; if(v>0&&!(top[zB[i]]>=v)) top[zB[i]] = v; }
  const L = Object.keys(top).map(Number).filter(k => top[k]>.012).sort((a,b) => a-b); if(!L.length) L.push(zA[fidx(x0+(w>>1),y0+(h>>1))]); const F = {x0,y0,w,h,v:FV,L}, old = F0&&F0.c?F0.c:[]; let n = 0; F.c = old; F0 = F; if(L.length<2) return F;
  const make = fn => { let c = old[n]; if(!c||c.width!==w||c.height!==h) c = old[n] = mk(w,h); n++; const z = c.getContext('2d'), D = z.createImageData(w,h), d = D.data; let X0 = w, X1 = -1, Y0 = h, Y1 = -1, lo = 255; for(let y=0,q=0;y<h;y++) for(let x=0;x<w;x++,q+=4){ const I_ = fidx(x0+x,y0+y); fn(I_,d,q); /* πίσω από σκέτο βράχο δεν φαίνεται φόντο, άρα δεν μετράει στο πόσο θα ζωγραφίσουμε */ if(map[I_]===1&&map[fidx(x0+x-1,y0+y)]===1&&map[fidx(x0+x+1,y0+y)]===1&&map[fidx(x0+x,y0+y-1)]===1&&map[fidx(x0+x,y0+y+1)]===1) continue; const a = d[q+3]; if(a>2){ if(x<X0) X0 = x; if(x>X1) X1 = x; if(y<Y0) Y0 = y; if(y>Y1) Y1 = y; } if(a<lo) lo = a; } z.putImageData(D,0,0); return {c,all:lo>252,X0:X0-1,X1:X1+2,Y0:Y0-1,Y1:Y1+2}; };
  F.sky = L.map((k,j) => j?make((i,d,q) => { let c = 0; for(let m=0;m<=j;m++) c += share(i,L[m]); d[q+3] = c>0?255*share(i,k)/c:0; }):null); F.el = L.map(k => make((i,d,q) => { d[q+3] = 255*Math.min(1,share(i,k)*2); }));
  TN ??= TINT.map(s => s.split(',').map(Number)); F.dim = make((i,d,q) => { const a = zA[i], b = zB[i], w = zW[i]/254; for(let m=0;m<3;m++) d[q+m] = TN[a][m]*(1-w)+TN[b][m]*w; d[q+3] = 255*(AMB[a]*(1-w)+AMB[b]*w); }); return F; }
const stretch = (z,c,F,cx,cy) => { z.imageSmoothingEnabled = true; z.drawImage(c,F.x0*TS-cx,F.y0*TS-cy,F.w*TS,F.h*TS); z.imageSmoothingEnabled = false; };
function backs(cx,cy,layer){ const F = view_(cx,cy), L = F.L; veilN = 0; if(L.length===1){ for(let i=0;i<3;i++) layer(g,L[0],i); return; }
  for(let n=0;n<3;n++) L.forEach((k,j) => { const M = n?F.el[j]:F.sky[j]; if(!M||M.all){ layer(g,k,n); return; } const X = Math.max(0,(F.x0+M.X0)*TS-cx), Y = Math.max(0,(F.y0+M.Y0)*TS-cy), W_ = Math.min(VW,(F.x0+M.X1)*TS-cx)-X, H_ = Math.min(VH,(F.y0+M.Y1)*TS-cy)-Y; if(W_<=0||H_<=0) return;
    const c = veil(), z = c.getContext('2d'); z.save(); z.beginPath(); z.rect(X,Y,W_,H_); z.clip(); z.clearRect(X,Y,W_,H_); z.imageSmoothingEnabled = false; layer(z,k,n); z.globalCompositeOperation = 'destination-in'; stretch(z,M.c,F,cx,cy); z.restore(); g.drawImage(c,X,Y,W_,H_,X,Y,W_,H_); }); }
/* το σκοτάδι κάθε περιοχής, πλακίδιο πλακίδιο */
function gloom(cx,cy){ const F = F0; if(!F||F.L.length===1){ const k = F?F.L[0]:area; dg.fillStyle = `rgba(${TINT[k]},${AMB[k]})`; dg.fillRect(0,0,VW,VH); return; } stretch(dg,F.dim.c,F,cx,cy); }
/* ό,τι πετάει στον αέρα αλλάζει ένα ένα */
const here = () => fidx(p.x/TS|0,(p.y-8)/TS|0);
function airs(cx,cy,front){ const i = here(), a = zA[i], b = zB[i]; if(!zW[i]||a===b) return weather(cx,cy,front,a,1); for(const k of [Math.min(a,b),Math.max(a,b)]) weather(cx,cy,front,k,share(i,k)); }

/* --- πότε λέμε ότι άλλαξες τόπο: όταν μπεις για τα καλά, όχι πάνω στη γραμμή --- */
let place = -1, placeT = 0;
function placeStep(dt){ if(homeIn()||inSpine()) place = area; if(area===place){ placeT = 0; return; } placeT += dt; if(place<0||zW[here()]<127*(1-6/(BAND+1))||placeT>2.6){ place = area; placeT = 0; title(AREAS[place]); } }
fieldMake();
