/* ============ ΠΙΝΕΛΑ ΜΕ ΟΓΚΟ: φως από πάνω αριστερά, σκάλες χρωμάτων, υφές. Με αυτά ζωγραφίζονται οι φύλακες ============ */
const rampK = new Map(), ramp_ = R => { let r = rampK.get(R); if(!r){ r = R.map(K); rampK.set(R,r); } return r; };
/* ομαλός θόρυβος 0..1 */
const vnoise = (x,y,s=1) => { x /= s; y /= s; const X = Math.floor(x), Y = Math.floor(y), a = x-X, b = y-Y, u = a*a*(3-2*a), v = b*b*(3-2*b), h = (i,j) => hash(X+i+91,Y+j+37); return (h(0,0)*(1-u)+h(1,0)*u)*(1-v)+(h(0,1)*(1-u)+h(1,1)*u)*v; };
/* v 0..1 στη σκάλα R. Ανάμεσα σε δύο τόνους βάζει σκακιέρα, και μόνο εκεί */
function tone(b,x,y,v,R){ x = Math.round(x+b.ox); y = Math.round(y+b.oy); if(x<0||y<0||x>=b.w||y>=b.h) return; const r = ramp_(R), n = r.length-1, f = Math.max(0,Math.min(.9999,v))*r.length, i = Math.min(n,f|0), q = f-i; b.d[y*b.w+x] = r[Math.min(n,i+(q>.86&&(x+y)&1?1:0))]; }
const LX = -.42, LY = -.76, LZ = .5, litN = (nx,ny,nz) => .3+.68*Math.max(-.35,nx*LX+ny*LY+nz*LZ);
/* tex(x,y,v,u) → καινούργιο v, ή [v, άλλη σκάλα] */
const putTex = (b,x,y,v,R,tex,u,w) => { if(tex){ const q = tex(x,y,v,u,w); if(q===null) return; if(typeof q==='number') v = q; else { v = q[0]; R = q[1]; } } tone(b,x,y,v,R); };
function orb(b,cx,cy,rx,ry,R,tex,add=0){ for(let y=Math.floor(-ry);y<=ry;y++) for(let x=Math.floor(-rx);x<=rx;x++){ const u = x/(rx+.3), v = y/(ry+.3), q = u*u+v*v; if(q>1) continue; putTex(b,cx+x,cy+y,litN(u,v,Math.sqrt(1-q))+add,R,tex,u,v); } }
/* σωλήνας: κλαδιά, ρίζες, πόδια. W: πλάτος ανά u (0..1) */
function tube(b,P,W,R,tex,add=0){ const S = []; for(let i=0;i<P.length-1;i++){ const a = P[Math.max(0,i-1)], c = P[i], d = P[i+1], e = P[Math.min(P.length-1,i+2)], n = Math.max(2,Math.ceil(Math.hypot(d[0]-c[0],d[1]-c[1])*1.6)); for(let k=0;k<n;k++){ const t0 = k/n, t2 = t0*t0, t3 = t2*t0, f = j => .5*(2*c[j]+(d[j]-a[j])*t0+(2*a[j]-5*c[j]+4*d[j]-e[j])*t2+(3*c[j]-a[j]-3*d[j]+e[j])*t3); S.push([f(0),f(1)]); } } S.push(P[P.length-1]);
  const M = new Map(), N = S.length-1; for(let i=0;i<=N;i++){ const u = i/N, w = Math.max(.5,W(u)), [x,y] = S[i], q = S[Math.min(N,i+1)], o = S[Math.max(0,i-1)], L = Math.hypot(q[0]-o[0],q[1]-o[1])||1, nx = -(q[1]-o[1])/L, ny = (q[0]-o[0])/L; for(let Y=Math.floor(y-w);Y<=y+w;Y++) for(let X=Math.floor(x-w);X<=x+w;X++){ const dx = X-x, dy = Y-y, d = Math.hypot(dx,dy)/w; if(d>1.02) continue; const k = (Y+400)*2048+X+800, m = M.get(k); if(m&&m[0]<=d) continue; const s = Math.max(-1,Math.min(1,(dx*nx+dy*ny)/w)); M.set(k,[d,X,Y,nx*s,ny*s,Math.sqrt(1-s*s),u,s]); } }
  for(const [,X,Y,a,c,z,u,s] of M.values()) putTex(b,X,Y,litN(a,c,z)+add,R,tex,u,s); }
/* πλάκα από πολύγωνο, με λοξοτομή h στις άκρες */
const formPix = new Pix(240,200,120,140);
function form(b,P,R,h=4,tex,add=0){ const m = formPix.clear(); m.poly(P,'#ffffff'); const w = m.w, H = m.h, D = new Uint8Array(w*H); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for(const [x,y] of P){ x0 = Math.min(x0,x); x1 = Math.max(x1,x); y0 = Math.min(y0,y); y1 = Math.max(y1,y); } x0 = Math.max(1,Math.floor(x0+m.ox)-1); x1 = Math.min(w-2,Math.ceil(x1+m.ox)+1); y0 = Math.max(1,Math.floor(y0+m.oy)-1); y1 = Math.min(H-2,Math.ceil(y1+m.oy)+1);
  for(let k=1;k<=h;k++) for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const i = y*w+x; if(!m.d[i]||D[i]) continue; if(k===1?(!m.d[i-1]||!m.d[i+1]||!m.d[i-w]||!m.d[i+w]):(D[i-1]===k-1||D[i+1]===k-1||D[i-w]===k-1||D[i+w]===k-1)) D[i] = k; }
  const G = i => m.d[i]?(D[i]||h+1):0; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const i = y*w+x; if(!m.d[i]) continue; let gx = (G(i+1)-G(i-1))*.5, gy = (G(i+w)-G(i-w))*.5; const L = Math.hypot(gx,gy), z = D[i]?Math.min(1,D[i]/(h+1))*.8+.15:1; if(L){ gx = -gx/L; gy = -gy/L; } const n = Math.sqrt(Math.max(0,1-z*z)); putTex(b,x-m.ox,y-m.oy,litN(gx*n,gy*n,z)+add,R,tex,(x-x0)/(x1-x0||1),(y-y0)/(y1-y0||1)); } }
/* κομμάτι που ζωγραφίζεται μία φορά και μετά πατιέται σαν σφραγίδα */
const stamps = new Map(); function stamp(k,w,h,ox,oy,f){ let s = stamps.get(k); if(!s){ const q = new Pix(w,h,ox,oy); f(q); s = {d:q.d.slice(),w,h,ox,oy}; stamps.set(k,s); } return s; }
function press_(b,s,x,y,sq=1){ x = Math.round(x+b.ox-s.ox); const Y0 = y+b.oy; for(let j=0;j<s.h;j++){ const Y = Math.round(Y0+(j-s.oy)*sq); if(Y<0||Y>=b.h) continue; const o = j*s.w; for(let i=0;i<s.w;i++){ const c = s.d[o+i]; if(c&&x+i>=0&&x+i<b.w) b.d[Y*b.w+x+i] = c; } } }
/* φως στην πάνω άκρη και περίγραμμα που σκουραίνει προς τα κάτω */
function finish(b,rim,out='#07080f'){ const {w,h,d} = b, s = d.slice(), O = K(out), r = rim&&K(rim); for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i = y*w+x; if(!s[i]){ if(s[i-1]||s[i+1]||s[i-w]||s[i+w]) d[i] = O; } else if(r&&!s[i-w]&&s[i+w]&&(hash(x>>1,y)>.3)) d[i] = r; } }
const LORDART = {};
