/* ============ ΚΑΙΡΟΣ: βροχή, ομίχλη και αέρας που έρχονται και φεύγουν ============
   Ο καιρός ήταν δουλειά του φεγγαριού. Τώρα δεν τον κρατάει κανείς, και τριγυρνάει. */
const SKYK = {0:['rain','fog'],2:['fog','wind'],4:['wind','rain'],5:['rain'],6:['fog'],7:['wind','rain'],12:['rain','wind']};
const SKYC = {0:['#b8ece0','#4a6e62'],2:['#e4f8ff','#6f8fae'],4:['#d0c8ff','#5a5688'],5:['#b8f0e0','#4a6e68'],6:['#f0c0d8','#5c3654'],7:['#ffffff','#a89cb0'],12:['#fff4e0','#a8706c']};
const skyW = {k:null,a:0,t:22+Math.random()*16,on:false,d:1,g:0,last:'',drip:0};
/* όπου χρειάζεται καθαρός αέρας: μάχες, σκηνές, δοκιμασίες, μέσα στο σπίτι δεν βρέχει */
const skyHush = () => !!(fight||pipS.st==='duel'||trial||scene||act||rush||dead||foes.some(f => f.mini&&!f.dead&&Math.abs(f.x-p.x)<300&&Math.abs(f.y-p.y)<150));
const skyA = k => skyW.k===k?skyW.a:0;
function skyGo(k){ skyW.k = k; skyW.on = true; skyW.a = 0; skyW.g = 0; skyW.t = 48+Math.random()*30; skyW.d = Math.random()<.5?-1:1; skyW.last = k; }
/* στεγνός από κάτω: ταβάνι χαμηλά ή σανίδα από πάνω */
function rainOn(x,y){ const X = x/TS|0, Y = (y/TS|0)-1; for(let i=0;i<4;i++) if(at(X,Y-i)!==0) return false; for(let i=4;i<14;i++){ const v = at(X,Y-i); if(v===2||v===6) return false; if(solid(v)) return true; } return true; }
/* 0 ησυχία, ως 1 όταν σπρώχνει. Τα φύλλα φεύγουν σχεδόν ένα δευτερόλεπτο πριν */
const gustK = o => { const q = skyW.g+(o||0); const u = q%6.6; return u<1?0:u<1.5?(u-1)*2:u<3.4?1:u<3.9?(3.9-u)*2:0; };
function skyStep(dt){ const W = skyW, L = SKYK[area], hush = skyHush();
  if(W.on){ if(!hush) W.t -= dt; if(W.t<=0||!L||!L.includes(W.k)) W.on = false; W.a = Math.max(0,Math.min(1,W.a+(hush?-dt*.9:dt*.24)));
    if(W.a>.6&&!(save.wxs||'').includes(W.k)){ save.wxs = (save.wxs||'')+W.k; } }
  else { W.a = Math.max(0,W.a-dt*.3); if(W.a<=0){ if(W.k){ W.k = null; W.t = 60+Math.random()*70; } else if(!hush&&L&&(W.t -= dt)<=0) skyGo(L.length>1?L.find(k => k!==W.last&&Math.random()<.7)||L[0]:L[0]); } }
  if(!W.k||dead) return; W.g += dt;
  if(W.k==='rain'&&W.a>.5&&!homeIn()&&!p.wet&&!has('k32')&&rainOn(p.x,p.y-10)){
    if(Math.random()<dt*16) bits.push({x:p.x+rand(-6,6),y:p.y-25,vx:rand(-26,26),vy:rand(-38,-12),life:.22,c:SKYC[area]?.[0]||'#a4d8cc',s:1,g:220,dust:1});
    /* η λεπίδα σβήνει σιγά, ποτέ κάτω από τρεις φλόγες */ if(p.fire>3&&!hush){ W.drip += dt; if(W.drip>9){ W.drip = 0; p.fire--; p.lost = .5; sfx('fizzle',{vol:.5}); bitsAt(p.x+p.face*9,p.y-16,9,['#d9dccb','#a8b8c0','#6a7078'],36,46,2); } }
    for(const s of sparks) s.life -= dt*.6; for(const s of sparks) if(Math.random()<dt*24) puffs.push({x:s.x,y:s.y-4,t:0,r:5,vx:0,vy:-22});
  } else W.drip = Math.max(0,W.drip-dt*2);
  if(W.k==='wind'){ const F = gustK()*W.a*W.d; const s = p.scarf; if(s) for(let i=1;i<s.length;i++) s[i].x += F*i*9*dt+W.d*W.a*i*1.5*dt;
    if(F&&!hush&&!has('k32')&&!homeIn()&&!p.floor&&!p.sit&&!p.wet&&!p.cling&&!p.dive&&p.dash<=0&&!p.carried){ const nx = p.x+F*54*dt, e = (nx+Math.sign(F)*(p.w/2+.5))/TS|0; if(![2,10,p.h-2].some(y => solid(at(e,(p.y-y)/TS|0)))) p.x = nx; } } }

/* --- εικόνα: όλα σε μεγάλα, λίγα pixel, πάνω από το σκοτάδι --- */
function skyRain(cx,cy){ const a = skyA('rain'); if(a<=0) return; const C = SKYC[area]||SKYC[0]; g.fillStyle = '#0c1a2c'; g.globalAlpha = .2*a; g.fillRect(0,0,VW,VH);
  const y0 = (cy/TS|0)-1, y1 = (cy+VH)/TS+1|0;
  for(let X=(cx/TS|0)-1;X<=(cx+VW)/TS;X++){ let y = y0; while(y<=y1){ if(at(X,y)!==0){ y++; continue; } let T = y; if(y===y0) while(T>y0-14&&at(X,T-1)===0) T--; let B = y; while(B<=y1+3&&at(X,B)===0) B++; y = B+1; if(B-T<4) continue; const roof = at(X,T-1); if(roof===2||roof===6) continue;
      const top = T*TS, len = (B-T)*TS, bed = at(X,B)!==0;
      for(let i=0;i<7;i++){ const h = hash(X*7+i,T+i*3); if(hash(X+i*5,T)>a) continue; const v = 250+h*90, n = (h*991+t*v)%(len+26), Y = top+n, sx = X*TS+((hash(i,X)*16+Math.floor((h*991+t*v)/(len+26))*7)%16)-(n-len/2)*.06; if(n<len-6){ const L = i%3?9:15; g.globalAlpha = (i%3?.38:.72)*a*Math.min(1,n/26); g.fillStyle = C[0]; g.fillRect(Math.round(sx-cx),Math.round(Y-cy-L),1,L); }
        else if(bed&&n>=len-6){ const q = (n-len+6)/32, r = 1+q*4|0; g.globalAlpha = .85*a*(1-q); g.fillStyle = C[0]; g.fillRect(Math.round(sx-cx-r),Math.round(B*TS-cy-1-Math.sin(q*3.1)*3),1,1); g.fillRect(Math.round(sx-cx+r),Math.round(B*TS-cy-1-Math.sin(q*3.1)*3),1,1); if(q<.3) g.fillRect(Math.round(sx-cx-1),B*TS-cy-1,3,1); } } } }
  g.globalAlpha = 1; }
const fogTile = (c,s) => plain('fog'+c+s,256,128,0,0,b => { const [r,q,w] = [1,3,5].map(i => parseInt(c.slice(i,i+2),16)), wrap = (x,y,k) => { const N = 256/k, M = 128/k, X = x/k, Y = y/k, ix = Math.floor(X), iy = Math.floor(Y), u = X-ix, v = Y-iy, S = u*u*(3-2*u), V = v*v*(3-2*v), H_ = (i,j) => hash((i%N+N)%N+s*31+k,(j%M+M)%M+s*17); return (H_(ix,iy)*(1-S)+H_(ix+1,iy)*S)*(1-V)+(H_(ix,iy+1)*(1-S)+H_(ix+1,iy+1)*S)*V; };
  for(let y=0;y<128;y++) for(let x=0;x<256;x++){ const n = wrap(x,y*1,64)*.55+wrap(x,y,32)*.3+wrap(x,y,16)*.15, L = Math.floor((n*1.5-.22)*5+bay(x,y)*.9), al = [0,44,84,122,156,182][Math.max(0,Math.min(5,L))], lit = L>3?14:0; b.d[y*256+x] = (al<<24|Math.min(255,w+lit)<<16|Math.min(255,q+lit)<<8|Math.min(255,r+lit))>>>0; } });
let fogC = null;
const fogLoud = f => ['tel','aim','swell','crouch','dive','go','stab','shot'].includes(f.st);
function skyFog(cx,cy){ const a = skyA('fog'); if(a<=0) return; if(!fogC||fogC.width!==VW||fogC.height!==VH) fogC = mk(VW,VH); const z = fogC.getContext('2d'), c = (SKYC[area]||SKYC[0])[1]; z.globalCompositeOperation = 'source-over'; z.globalAlpha = 1; z.clearRect(0,0,VW,VH); z.fillStyle = c; z.globalAlpha = .26; z.fillRect(0,0,VW,VH); z.globalAlpha = 1;
  for(const [s,k,v,o] of [[1,.9,7,0],[2,1.15,-11,60]]){ const im = fogTile(c,s), X = Math.floor(cx*k+t*v), Y = Math.floor(cy*k+o); for(let y=-(((Y%128)+128)%128);y<VH;y+=128) for(let x=-(((X%256)+256)%256);x<VW;x+=256) z.drawImage(im,x,y); }
  z.globalCompositeOperation = 'destination-out'; const hole = (x,y,r) => z.drawImage(lightStamp(r,PALE),Math.round(x-cx-r),Math.round(y-cy-r)); hole(p.x,p.y-14,116); hole(p.x,p.y-14,80);
  let n = 0; for(const [x,y,r,q] of lights) if(q===WARM&&n<10&&r>28){ n++; hole(x,y,Math.min(70,r|0)); } for(const f of foes) if(!f.dead&&fogLoud(f)&&Math.abs(f.x-p.x)<260&&Math.abs(f.y-p.y)<150) hole(f.x,f.y-f.h/2,44); for(const s of shots) hole(s.x,s.y,24);
  g.globalAlpha = a; g.drawImage(fogC,0,0);
  /* ό,τι κρύβεται, το προδίδουν τα μάτια του */ for(const f of foes){ if(f.dead||f.calm||f.x<cx||f.x>cx+VW||f.y<cy||f.y>cy+VH+20) continue; const d = Math.hypot(f.x-p.x,f.y-p.y), q = Math.max(0,Math.min(1,(d-62)/40)); if(!q||(t+f.seed*3)%3.7<.13) continue; const X = Math.round(f.x-cx+(f.dir||1)*3), Y = Math.round(f.y-cy-f.h*.66), H_ = fogLoud(f); g.globalAlpha = a*q; g.fillStyle = H_?'#ff5a3a':'#ffc84a'; g.fillRect(X-3,Y,2,H_?3:2); g.fillRect(X+2,Y,2,H_?3:2); g.fillStyle = '#fff6d0'; g.fillRect(X-3,Y,1,1); g.fillRect(X+2,Y,1,1); }
  g.globalAlpha = 1; }
function skyWind(cx,cy){ const a = skyA('wind'); if(a<=0) return; const C = SKYC[area]||SKYC[4], d = skyW.d, F = Math.max(gustK(),gustK(.95)), E = .3+F*.7;
  for(let i=0;i<38;i++){ if(i>=9+F*29) break; const h = hash(i,61), h2 = hash(i,62), v = (300+h*180), W_ = VW+120, x = (((h*1700+skyW.g*v*d-cx*.9)%W_)+W_)%W_-60, y = ((h2*700+Math.floor((skyW.g*v+h*1700)/W_)*53-cy*.9)%VH+VH)%VH, L = 18+h2*44*E|0; for(let k=0;k<L;k+=4){ g.globalAlpha = a*E*(i%3?.5:.95)*(1-Math.abs(k/L*2-1)); g.fillStyle = C[0]; g.fillRect(Math.round(x+k*d),Math.round(y+Math.sin((x+k*d)*.021+i)*4),4,1); } }
  /* φύλλα, χιόνι, κουρέλια */ const lf = {2:['#ffffff','#b2e3f6'],4:['#c9b8ff','#7a70c0'],7:['#fff0cc','#e8b858'],12:['#ff9a70','#ffd070']}[area]||C; for(let i=0;i<24;i++){ if(i>=4+F*20) break; const h = hash(i,71), v = 150+h*120, W_ = VW+40, x = (((h*900+skyW.g*v*d-cx)%W_)+W_)%W_-20, y = ((hash(i,72)*600+Math.sin(skyW.g*3+i)*12+skyW.g*14-cy)%VH+VH)%VH, f = Math.floor(skyW.g*9+i)%4; g.globalAlpha = a*(.5+F*.5); g.fillStyle = lf[i&1]; g.fillRect(Math.round(x),Math.round(y),f&1?4:3,f&1?2:3); if(f===2) g.fillRect(Math.round(x)+2,Math.round(y)-1,1,1); }
  g.globalAlpha = 1; }
function skyDraw(cx,cy){ if(!skyW.k||homeIn()||inSpine()) return; skyRain(cx,cy); skyWind(cx,cy); skyFog(cx,cy); }
/* σταγόνες στο στρογγυλό τζάμι, όσο βρέχει έξω */
function skyPane(X,Y){ const a = skyA('rain'); if(a<=0) return; g.fillStyle = '#cfe0ff'; for(let i=0;i<20;i++){ const x = hash(i,81)*48-24|0, H_ = Math.sqrt(Math.max(0,25*25-x*x)), q = (hash(i,82)+t*(.12+hash(i,83)*.35))%1, y = -H_+q*H_*2; g.globalAlpha = a*.55; g.fillRect(X+x,Math.round(Y+y),1,3); g.globalAlpha = a*.2; g.fillRect(X+x,Math.round(Y+y)-6,1,6); } g.globalAlpha = 1; }
let skyLast = 0;
function skySound(){ const n = performance.now(); if(n-skyLast<90) return; skyLast = n; const on = mode==='play'&&!paused&&!dead&&!shop&&!A0, in_ = on&&homeIn(); SND.air('rain',on?skyA('rain')*(in_?.45:.8):0,in_?900:5200); SND.air('wind',on?skyA('wind')*(.22+Math.max(gustK(),gustK(.7))*.78):0,300+Math.max(gustK(),gustK(.5))*420); }

/* --- τι λένε γι’ αυτόν --- */
{ const Z0 = DIALOG.zach; DIALOG.zach = n => { if(n&&save.wxs&&!save.s_wx){ save.s_wx = true; return ['You’ve met the weather, then.','It used to be hers to look after. Rain on this side, wind on that one. She kept it all in order.','Now nobody’s got hold of the other end, so it wanders about. I’ve stopped putting it on the map. It doesn’t stay where I draw it.']; } return Z0(n); };
  const F0 = DIALOG.fani; DIALOG.fani = n => { if(n&&(save.wxs||'').includes('rain')&&!save.s_wr){ save.s_wr = true; return ['It rained INSIDE! On my actual head!','Mum says it isn’t rain, it’s the sky looking for somewhere to sit down.']; } return F0(n); }; }
