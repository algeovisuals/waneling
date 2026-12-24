/* ============ Ο WREN, ΞΑΝΑ: άναβε τα ψηλά κεριά πετώντας φωτιά, και ευχήθηκε να μην αστοχεί. Από τότε ό,τι πέταξε γύρισε πίσω, και δεν ξεκολλάει. Τα κουβαλάει όλα κρεμασμένα στην πλάτη του ============ */
const COAT = ['#0a1424','#12304e','#20547c','#3a86b6','#78c0e4','#cdf0ff'], COAD = ['#070e1a','#0e2036','#173a58','#28587c'], PORC = ['#3c4458','#8790a6','#c6ced8','#eff3f6','#ffffff'], HAID = ['#150e14','#33201f','#5c382b','#8e5e40','#bf8c5c'], ARGN = ['#5a4a98','#a898d8','#ece0fa','#ffffff'];
/* όσα γύρισαν: μήλο, κουδούνι, κλειδί, κεράκι, κουτάλι, παπούτσι, ξύλινο πουλί */
const BACKS = [
  (b,x,y) => { b.ell(x,y+2,2.6,2.4,'#7a1424'); b.ell(x-.4,y+1.6,1.9,1.8,'#d8322f'); b.px(x-1,y+1,'#ffb0a0'); b.line(x,y-1,x+1,y-2,'#74ae46'); },
  (b,x,y) => { b.poly([[x-2.6,y+4],[x-1.4,y],[x+1.4,y],[x+2.6,y+4]],AURU[2]); b.line(x-1,y+1,x-1.6,y+3,AURU[4]); b.px(x,y+5,AURU[1]); b.line(x-3,y+4,x+3,y+4,AURU[1]); },
  (b,x,y) => { b.ell(x,y+1.4,1.9,1.9,IRON_[4]); b.px(x,y+1,'#0a1020'); b.line(x,y+3,x,y+7,IRON_[4]); b.px(x+1,y+7,IRON_[3]); b.px(x+1,y+5,IRON_[3]); },
  (b,x,y,t) => { taper(b,x,y+7,6,1,FHOT,t*11,0); },
  (b,x,y) => { b.line(x,y,x,y+5,PORC[2]); b.ell(x,y+7,1.6,2.1,PORC[1]); b.px(x-1,y+6,PORC[4]); },
  (b,x,y) => { b.poly([[x-1.6,y],[x+1.2,y],[x+1.4,y+3],[x+4,y+4],[x+4,y+6],[x-1.8,y+6]],HAID[3]); b.line(x-2,y+6,x+4,y+6,HAID[1]); b.px(x,y+1,HAID[4]); },
  (b,x,y) => { b.ell(x,y+2.4,2.8,1.8,HAID[4]); b.poly([[x-2,y+2],[x-5,y],[x-3,y+3.4]],HAID[3]); b.px(x+3,y+2,AURU[3]); b.px(x+1,y+1,'#0a0a10'); }
];
/* ένα κομμάτι φεγγάρι: κόψη, κρατήρες, δύο μύτες που γυαλίζουν */
function moonIn(b,cx,cy,R,A,P=ARGN){ const ox = Math.cos(A)*R*.52, oy = Math.sin(A)*R*.52; for(let y=-R-1;y<=R+1;y++) for(let x=-R-1;x<=R+1;x++){ const d = Math.hypot(x,y), e = Math.hypot(x-ox,y-oy); if(d>R||e<R*.82) continue; const c = Math.hypot(x+ox*1.35,y+oy*1.35), c2 = Math.hypot(x+ox*1.3-oy*.8,y+oy*1.3+ox*.8); b.px(cx+x,cy+y,d>R-1.2?P[1]:e<R*.82+1.2?P[3]:c<1.6||c2<1.1?P[1]:P[2]); } }
const wrenHead = tilt => stamp('whd'+tilt,60,56,30,34,b => { const r = tilt*.2, c = Math.cos(r), s = Math.sin(r), q = (x,y) => [x*c-y*s,x*s+y*c], P = L => L.map(e => q(...e)), ln = (x,y,X,Y,k,w) => b.line(...q(x,y),...q(X,Y),k,w);
  /* σκιά κουκούλας, μάσκα από πορσελάνη */
  form(b,P([[-8,-5],[-2,-9],[9,-7],[11,0],[8,8],[0,10],[-7,6]]),COAD,3,null,-.1);
  form(b,P([[-1,-6],[9,-6],[11.4,-1],[10,5],[6,9],[2,8],[-2,3]]),PORC,4,(x,y,v,u,k) => v-.03-(k>.75?.1:0),.04);
  /* το μάτι που δεν αστοχεί: κύκλοι σαν στόχος */
  { const [x,y] = q(6,-1); b.ell(x,y,4.2,4.2,PORC[1]); b.ell(x,y,3.4,3.4,'#0a1020'); } ln(-.4,-2,1,-.6,'#3c4458'); ln(-.4,-.4,1,-2,'#3c4458'); ln(4,6,8,5.6,'#3c4458'); ln(9,-6,8.4,-4,PORC[0]); ln(9.6,2,8,4,PORC[0]); ln(8,4,8.6,6,PORC[0]); ln(1,3,2,6,PORC[1]);
  /* καπέλο λυχνανάφτη: γείσο, κώνος που έπεσε πίσω */
  form(b,P([[-7,-7],[-6,-14],[-13,-20],[-19,-19],[-13,-25],[-3,-23],[5,-16],[8,-7]]),COAT,5,(x,y,v,u,k) => v-.06+(((x+y*.5+200)|0)%5===0?-.16:0)-(k>.7?.08:0)); b.ell(...q(-19,-18),2,2,AURU[2]); b.px(...q(-20,-19),AURU[4]);
  tube(b,P([[-14,-4],[-5,-7.4],[5,-7.6],[15,-5]]),u => 2-Math.abs(u-.5)*1.4,COAT,(x,y,v,u) => v-.04,.02); tube(b,P([[-6,-10],[1,-10.6],[7.6,-9.6]]),() => 1.3,AURU,(x,y,v,u) => (u*9|0)&1?v:v-.16); for(const [x,h] of [[-3,-14],[1,-16]]) { ln(x,h,x+2,h+2,LINEN[3]); ln(x+2,h,x,h+2,LINEN[2]); }
});
const wrenEye = tilt => { const r = tilt*.2; return [6*Math.cos(r)+Math.sin(r),6*Math.sin(r)-Math.cos(r)]; };
LORDRIM.thrower = '#dff6ff'; LORDLAMP.thrower = [70,96,130]; delete BORG.thrower;
LORDART.thrower = (b,f,t) => {
  const st = f.st, v = Math.abs(f.vx), ease = q => 1-(1-Math.max(0,Math.min(1,q)))**3, br = Math.sin(t*3), E = f.rage?RUNH:['#1c3a8a','#5f8cf0','#b8d4ff','#ffffff'], out = f.out>0, back = f.vx*(f.dir||1)<0; plume.floor = 0;
  let hip = [-1,-14+br*.3], nk = [1,-27+br*.5], A = [5,0], B = [-5,0], hn = [9,-14], hf = [-6,-15], ma = -.5, tilt = 0, flow = .12, hold = !out, hot = .3, swing = 0, catch_ = 0;
  const run = (amp,sp,lean) => { const a = t*sp*(back?-1:1), F = q => [Math.cos(q)*amp,-Math.max(0,Math.sin(q))*amp*.55]; A = F(a); B = F(a+Math.PI); hip = [-1,-14.4-Math.abs(Math.sin(a))]; nk = [hip[0]+(back?-1:lean),hip[1]-12.6]; hn = [nk[0]+7-Math.cos(a)*4,nk[1]+13]; hf = [nk[0]-6+Math.cos(a)*5,nk[1]+12]; };
  if(st==='aim'){ const q = ease(f.tm/.22), w = Math.min(1,f.tm/.42); hip = [-2-q*3,-13]; nk = [-2-q*4,-25.5]; A = [10,0]; B = [-11,0]; hn = [-13*q-2,-31-q*2]; hf = [8+q*9,-24]; ma = 2.6+t*(4+w*16); tilt = -.5*q|0; hot = .4+w*.6; flow = .2; }
  else if(st==='empty'&&f.tm<.24){ const q = ease(f.tm/.12); hip = [4,-12]; nk = [10,-23]; A = [14,0]; B = [-12,0]; hn = [22-q*2,-26+q*9]; hf = [-4,-15]; tilt = 1; flow = .8; hot = 1; hold = false; }
  else if(st==='empty'){ if(v>12) run(7,14,3); hold = !out; if(out){ hn = [nk[0]+15,nk[1]+2+Math.sin(t*5)*1.4]; catch_ = 1; hot = .7; } }
  else if(st==='tel'){ const q = ease(f.tm/.24); hip = [-2-q*2,-12-q]; nk = [1+q*2,-23]; A = [11,0]; B = [-10,0]; hn = [-14*q+2,-12-q*2]; hf = [12,-21]; ma = 2.9; tilt = 1; hot = .5+q*.5; flow = .3; }
  else if(st==='hop'){ const q = f.tm/.18; hip = [-2,-17]; nk = [2,-28]; A = [10,-5]; B = [1,-9]; hn = q<1.4?[16,-18]:[8,-17]; hf = [-9,-27]; ma = -.3; flow = -.6; swing = q<1?1:0; hot = .8; tilt = 1; }
  else if(st==='leap'){ const sh_ = f.shot; hip = [0,-18]; nk = [3,-30]; A = f.vy<0?[7,-8]:[6,-5]; B = f.vy<0?[-7,-2]:[-8,-10]; if(sh_&&out){ hn = [15,-16]; hold = false; tilt = 1; } else { hn = [-9,-42]; ma = t*22; hot = 1; } hf = [12,-27]; flow = f.vy<0?.4:1.3; }
  else if(st==='tired'||st==='stun'){ const w = Math.sin(t*5.6); hip = [-4,-8]; nk = [3,-18+w*.7]; A = [8,0]; B = [-12,0]; hn = [13,-5]; hf = [5,-3]; ma = .8; tilt = 1; flow = 0; hot = .08; }
  else if(st==='sleep'){ hn = [8,-31]; hold = false; tilt = -1; hf = [-7,-15]; }
  else if(v>12) run(8,14,3);
  const sh = [nk[0]-.4,nk[1]+3.6], hung = st==='tired'||st==='stun';
  /* το καμάρι στην πλάτη, και ό,τι κρέμεται από πάνω του */
  const rod = (hung?[[0,2],[-10,-3],[-19,2],[-24,10]]:[[0,3],[-6,-10],[-16,-17],[-27,-12]]).map(([x,y]) => [nk[0]+x,nk[1]+y+Math.sin(t*4-x*.1)*.7]);
  { const L = [[.42,10],[.58,17],[.7,9],[.8,20],[.89,12],[.97,17],[1,7]]; const at_ = u => { const k = u*3, i = Math.min(2,k|0), q = k-i, a = rod[i], c = rod[i+1]; return [a[0]+(c[0]-a[0])*q,a[1]+(c[1]-a[1])*q]; }; L.forEach(([u,l],i) => { const [x,y] = at_(u), a = Math.sin(t*(2.6+i*.3)+i*1.7)*.13+(flow>1?-(2.2):flow*-1.1)*(flow<0?.9:1), w = Math.min(l,hung?Math.max(3,-y-7):l), X = x+Math.sin(a)*w, Y = Math.min(-7,y+Math.cos(a)*w); b.line(x,y,X,Y,i&1?'#8a7cc0':'#d0c4f0'); BACKS[i](b,X,Y,t); }); }
  tube(b,rod,u => 1.8-u*.9,HAID,(x,y,v,u) => (u*13|0)%4===0?v+.2:v); for(const p_ of [rod[1],rod[2]]) b.ell(p_[0],p_[1],1.8,1.8,AURU[2]);
  /* κασκόλ */
  { const P = [], dr = flow<0?1:-1; for(let i=0;i<6;i++){ const u = i/5, w = Math.sin(t*(7+Math.abs(flow)*8)-u*5)*(1+u*3); P.push([nk[0]+dr*(2+u*(10+Math.abs(flow)*18)),Math.min(-1,nk[1]+2+u*(17-Math.min(1,Math.abs(flow))*15)*(flow>1?-1:1)+w)]); } tube(b,P,u => 1.9-u*.3,['#3a1a10','#7a3a14','#c87a20','#f0b840','#ffe49a'],(x,y,v,u) => (u*12|0)%4===0?v-.3:v,-.02); const e = P[5]; b.line(e[0],e[1]-1,e[0]+dr*2,e[1]-1,'#7a3a14'); b.line(e[0],e[1]+1,e[0]+dr*2,e[1]+1,'#7a3a14'); }
  /* πόδια: μπότες, γκέτες */
  const leg = (F,near) => { const h = [hip[0]+(near?1.2:-1.2),hip[1]], [kx,ky,e] = joint(h,[F[0]-.6,F[1]-3],7.2,7.6,1), d = near?0:-.12; tube(b,[h,[kx,ky]],u => 3.2-u*.9,near?COAT:COAD,null,d-.06); tube(b,[[kx,ky],e],u => 2.3-u*.3,near?LINEN:LINEN.slice(0,3),(x,y,v,u) => (u*8|0)&1?v-.2:v,d); const x = e[0], y = Math.min(-1,e[1]+2.2); tube(b,[[x-.6,y-2.4],[x-.4,y-.4],[x+4.4,y+.2]],u => 2.1-u*.8,HAID,null,near?.06:-.12); b.line(x-1,y-3,x+2,y-3,AURU[near?3:1]); };
  leg(B,false);
  /* χέρι που σημαδεύει */
  { const [ex,ey,h] = joint([sh[0]+1,sh[1]],hf,7.6,8,-1); tube(b,[[sh[0]+1,sh[1]],[ex,ey]],u => 2.7-u*.5,COAD,null,.06); tube(b,[[ex,ey],h],u => 2.1-u*.3,COAD,null,.1); orb(b,h[0],h[1],1.8,1.7,HAID,null,.1); if(st==='aim'||st==='tel'){ b.line(h[0]+1,h[1]-1,h[0]+4,h[1]-3,HAID[4]); b.line(h[0]+1,h[1],h[0]+5,h[1],HAID[4]); b.line(h[0]+1,h[1]+1,h[0]+3,h[1]+3,HAID[3]); } }
  /* παλτό: καπιτονέ, ουρές που ανοίγουν */
  const fl = flow<0?flow*7:Math.min(1,flow)*7, quilt = (x,y,v,u,k) => { const q = ((x+y+400)|0)%5===0||((x-y+400)|0)%5===0; return v-.05-(q?.14:0)-(k>.85?.08:0); };
  form(b,[[hip[0]-3,hip[1]-3],[hip[0]+2,hip[1]-2],[hip[0]-1-fl*.8,Math.min(-1,hip[1]+11)],[hip[0]-5-fl*1.4,Math.min(-1,hip[1]+9+Math.sin(t*6))],[hip[0]-8-fl*1.7,Math.min(-1,hip[1]+11-Math.abs(fl)*.6)],[hip[0]-7-fl*.6,hip[1]+2]],COAD,3,quilt,.06);
  leg(A,true);
  form(b,[[nk[0]-5,nk[1]+2],[nk[0]+4,nk[1]+1],[nk[0]+6,nk[1]+6],[hip[0]+5,hip[1]-1],[hip[0]+7-fl*.5,Math.min(-1,hip[1]+8)],[hip[0]+2-fl*.7,Math.min(-1,hip[1]+6)],[hip[0]-2-fl,Math.min(-1,hip[1]+9+Math.sin(t*6+1)*.8)],[hip[0]-6-fl*.8,Math.min(-1,hip[1]+6)],[hip[0]-5,hip[1]-2],[nk[0]-7,nk[1]+7]],COAT,4,quilt,.02);
  b.line(nk[0]+3,nk[1]+4,hip[0]+3,hip[1]+3,COAT[0]); for(let i=0;i<4;i++){ const u = i/3.4; b.rect(nk[0]+1+(hip[0]-nk[0])*u,nk[1]+5+(hip[1]-nk[1]-2)*u,1,1,AURU[4]); }
  /* χιαστί ζώνη με κεράκια */
  { const p0 = [nk[0]-5,nk[1]+4], p1 = [hip[0]+4,hip[1]-3]; tube(b,[p0,p1],() => 1.3,HAID,null,.06); for(let i=1;i<5;i++){ const x = p0[0]+(p1[0]-p0[0])*i/5, y = p0[1]+(p1[1]-p0[1])*i/5; b.line(x,y-2.4,x,y+1,CERA[4]); b.px(x,y-3,'#ff8a3c'); } tube(b,[[hip[0]-5,hip[1]-2.4],[hip[0]+5,hip[1]-2]],() => 1.2,HAID,null,.02); b.rect(hip[0]+1,hip[1]-3.4,3,3,AURU[3]); b.px(hip[0]+2,hip[1]-2,HAID[0]); }
  /* ψηλός γιακάς, κεφάλι */
  const H = [nk[0]+1,nk[1]-7]; form(b,[[nk[0]-7,nk[1]-7],[nk[0]-3,nk[1]-3],[nk[0]+6,nk[1]-1],[nk[0]+5,nk[1]+4],[nk[0]-5,nk[1]+4]],COAT,2,null,.08); press_(b,wrenHead(tilt),H[0],H[1]); for(let i=0;i<4;i++) orb(b,nk[0]-3+i*2.4,nk[1]+2+(i&1)*.6,2,1.7,['#3a1a10','#7a3a14','#c87a20','#f0b840','#ffe49a'],null,.0);
  { const [x,y] = wrenEye(tilt), X = H[0]+x, Y = H[1]+y; if(hung){ b.line(X-2,Y+.5,X+2,Y+.5,E[1]); for(let i=0;i<3;i++) b.line(X+1+i,Y-5+i*3,X+2+i,Y-3+i*3,'#0a1020'); } else { const r = 2.4-hot*1.1; b.ell(X,Y,2.8,2.8,E[1]); b.ell(X,Y,2.1,2.1,'#0a1020'); b.ell(X,Y,r*.6+.3,r*.6+.3,E[2]); b.rect(X,Y-1,1,1,'#ffffff'); if(hot>.6){ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) b.line(X+dx*3,Y+dy*3,X+dx*5,Y+dy*5,E[2]); } } }
  /* κεράκι στο καπέλο */
  { const r = tilt*.2, X = H[0]+7*Math.cos(r)+10*Math.sin(r), Y = H[1]+7*Math.sin(r)-10*Math.cos(r); taper(b,X,Y,4,1,hung?FDIM:FHOT,t*12,hung?1.6:4+Math.sin(t*9)); }
  /* το χέρι που πετάει: μακρύ, δεμένο, καμένο από το φως της */
  { const L1 = 9.4, L2 = 10, [ex,ey,h] = joint(sh,hn,L1,L2,hn[1]<nk[1]?1:-1), dx = h[0]-ex, dy = h[1]-ey, L = Math.hypot(dx,dy)||1;
    const m = [h[0]+dx/L*4,h[1]+dy/L*4]; if(hold) { if(st==='tired'||st==='stun') moonIn(b,Math.round(m[0]),Math.min(-8,Math.round(m[1])),8,-1.4); else moonIn(b,Math.round(m[0]),Math.round(m[1]),9,ma); }
    tube(b,[sh,[ex,ey]],u => 3.1-u*.7,COAT,quilt,.04); b.ell(ex,ey,2.3,2.3,AURU[2]); b.px(ex-1,ey-1,AURU[4]); tube(b,[[ex,ey],h],u => 2.3-u*.2,LINEN,(x,y,v,u) => (u*9|0)%3===0?v-.26:v,.04); orb(b,h[0],h[1],2.3,2.2,ARGN,null,.05); const a = Math.atan2(dy,dx); for(const k of catch_?[-.9,-.3,.3,.9]:[-.4,.3]) b.line(h[0]+Math.cos(a+k)*2,h[1]+Math.sin(a+k)*2,h[0]+Math.cos(a+k*.7)*(catch_?5.4:4),h[1]+Math.sin(a+k*.7)*(catch_?5.4:4),ARGN[2]);
    if(catch_) for(let i=0;i<6;i++){ const q = (t*2+i*.167)%1, A_ = i*2.4+t; b.rect(h[0]+6+Math.cos(A_)*(1-q)*13,h[1]+Math.sin(A_)*(1-q)*13,q<.5?1:2,q<.5?1:2,ARGN[q>.6?3:1]); }
    if(st==='aim'||st==='leap'&&hold){ const w = st==='aim'?Math.min(1,f.tm/.42):1; for(let k=0;k<3;k++) for(let q=0;q<1.5;q+=.09){ const A_ = t*18+k*2.094+q, R = 11+w*2; b.px(m[0]+Math.cos(A_)*R,m[1]+Math.sin(A_)*R,ARGN[q>1?3:q>.5?2:1]); } } }
  /* δρεπανιά: τόξο από φεγγάρι ως εκεί που φτάνει */
  if(swing){ const q = Math.min(1,f.tm/.18), a0 = 1.3-ease(q*1.4)*1.2, a1 = 1.1-ease(q*2.8)*2.5, cx = 2, cy = -15; for(let a=a1;a<a0;a+=.017){ const u = (a0-a)/(a0-a1), R = 44, th = Math.pow(Math.sin(Math.PI*Math.min(1,u*.93+.05)),.8)*13*(1-q*.7); for(let r=R-th;r<=R;r+=.7){ const k = (R-r)/th; if(k>.74&&((a*46|0)%3)) continue; b.px(cx+Math.cos(a)*r,Math.min(0,cy+Math.sin(a)*r*.6),k<.24?'#ffffff':k<.46?ARGN[2]:k<.74?ARGN[1]:ARGN[0]); } } for(let i=0;i<6;i++){ const a = a1+i*.3; b.rect(cx+Math.cos(a)*(47+hash(i,3)*4),Math.min(-1,cy+Math.sin(a)*28),2,2,i&1?'#ffffff':ARGN[1]); } }
  if(hung){ for(let i=0;i<4;i++){ const q = (t*1.1+i*.25)%1; b.rect(H[0]+12+q*9,H[1]+7-q*5+(i&1)*2,q<.5?2:1,1,'#c6ced8'); } }
};
/* --- η κλωστή: ό,τι πετάει μένει δεμένο πάνω του --- */
function wrenThread(s){ const b = s.o; if(s.flung) return; const x0 = b.x+b.dir*15, y0 = b.y-24, n = 22, sag = Math.sin(t*16)*2+(s.back?0:5), HC = hotC(); for(let i=0;i<=n;i++){ const u = i/n, x = x0+(s.x-x0)*u, y = y0+(s.y-y0)*u+Math.sin(u*Math.PI)*sag+Math.sin(u*9-t*24)*.8, on = ((i+Math.floor(t*26))%6)<2; g.fillStyle = '#0a0c14'; g.fillRect(Math.round(x)-1,Math.round(y)-1,3,3); g.fillStyle = on?'#ffffff':'#a898d8'; g.fillRect(Math.round(x),Math.round(y),1,1); } }
/* στρόβιλος γύρω από το Θραύσμα */
const whirlArt = (R,f,C,k) => sprite('whirl'+R+'_'+f+k,R*2+14,R*2+14,R+7,R+7,b => { for(let j=0;j<3;j++) for(let q=0;q<1.25;q+=.05){ const a = -f/12*6.283+j*2.094+q, r = R+3.4-q*.6; b.px(Math.cos(a)*r,Math.sin(a)*r,q>.9?C[0]:q>.4?C[1]:C[2]); if(q>.7) b.px(Math.cos(a)*(r+1),Math.sin(a)*(r+1),C[2]); } });
/* ό,τι του πέφτει όταν τον χτυπάς γυρνάει πάνω του */
{ const L0 = lordStep; lordStep = dt => { L0(dt); const b = bosses.find(b => b.kind==='thrower'); if(b&&b.st==='aim'&&Math.random()<dt*24){ const a = rand(0,6.28); bits.push({x:b.x-b.dir*14+Math.cos(a)*18,y:b.y-34+Math.sin(a)*18,vx:-Math.cos(a)*50,vy:-Math.sin(a)*50,life:.32,c:Math.random()<.5?'#ffffff':'#a898d8',s:1,g:0,dust:1}); } }; }
