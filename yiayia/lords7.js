/* ============ ΤΑ ΔΙΔΥΜΑ ΓΡΑΝΑΖΙΑ, ΞΑΝΑ: δύο μαθητευόμενοι στην τελευταία βάρδια. «Να μη μας χωρίσουν». Τρέχουν ακόμα, ο καθένας μέσα στον τροχό του, γιατί κανένας δεν αντέχει να σταματήσει πρώτος ============ */
const TWIN = [{cap:['#0e1a34','#1c3a74','#2f66b8','#5a9ae0','#b8dcff'],ring:0},{cap:['#3a1c08','#7a4410','#c47e1c','#f0bc48','#fff0b0'],ring:1}], FACE = ['#3a1a14','#8a4a34','#d08a62','#f4c49a','#fff0d8'], YARN = ['#3a0a14','#8f1b2b','#d8322f','#ff7a5a'];
const SLOP = ['#1c2420','#3c4c44','#6a8070','#a4b498','#dce4c4'], COGR = 18.6;
/* ο τροχός: δόντια, στεφάνη με λοξοτομή, βίδες, ακτίνες. Κάθε κουκκίδα γυρνάει μαζί του */
function wheel(b,cx,cy,a,kind,hot,blur){ const M = kind?BRNZ:STEL, T_ = kind?STEL:BRNZ, ca = Math.cos(-a), sa = Math.sin(-a);
  for(let y=-25;y<=25;y++) for(let x=-25;x<=25;x++){ const d = Math.hypot(x,y); if(d>24||cy+y>plume.floor+1) continue; const th = Math.atan2(y,x), k = Math.cos((th-a)*8), rx = x*ca-y*sa, ry = x*sa+y*ca, nx = x/(d||1), ny = y/(d||1); let v, R = M;
    if(d>COGR){ const top = 23.6, w = .1+(d-COGR)/(top-COGR)*.34; if(d>top||k<w){ if(blur&&d<top-1&&k<w){ const z = Math.cos((th-a)*8+1); b.px(cx+x,cy+y,z>.3?'#c8502a':z>-.4?'#7a2a1c':'#3a1614'); } continue; } R = T_; const side = Math.sin((th-a)*8), ed = k-w<.28?side*.5:0, e2 = d>top-1.4?.5:0; const ex = nx*e2-ny*ed, ey = ny*e2+nx*ed; v = litN(ex,ey,Math.sqrt(Math.max(.1,1-ex*ex-ey*ey))); if(hot>.55&&d>top-2) { R = FHOT; v = .35+hot*.5; } }
    else if(d>13.6){ const u = (d-16)/2.6, q = Math.max(-1,Math.min(1,u)), n = Math.abs(q)>.45?q*.8:0; v = litN(nx*n,ny*n,Math.sqrt(1-n*n)); const m = vnoise(rx+90,ry+40,4); if(m>.74) R = kind?VERD:BRNZ; else if(m<.24) v -= .14; if(Math.abs(d-16)<.6) v -= .16; }
    else { const s = Math.abs(((th-a)%(Math.PI/2)+Math.PI*2)%(Math.PI/2)-Math.PI/4), w = Math.abs(Math.sin(s))*d; if(w<1.5&&d>2){ v = .3+(w<.7?.14:0); R = STED; } else { v = .1+Math.max(0,(ny+nx*.3))*.16; R = ['#0a0709','#1a1012','#2c1a18']; if(hot>.3&&d>11.6) { R = ['#1a0a0a','#4a1414','#8a2418']; v = (d-11.6)/2.4*hot; } } }
    tone(b,cx+x,cy+y,v,R); }
  for(let i=0;i<8;i++){ const q = a+i*.7854+.39, X = cx+Math.cos(q)*16, Y = cy+Math.sin(q)*16; b.rect(X-1,Y-1,2,2,i%2?M[1]:M[5]); if(!(i%2)) b.px(X,Y,M[2]); }
  /* μισή καρδιά χαραγμένη σε κάθε στεφάνη. Μαζί κάνουν μία */
  { const q = a+.05, X = cx+Math.cos(q)*16, Y = cy+Math.sin(q)*16, s = kind?1:-1; for(const [u,w] of [[0,-2],[0,-1],[0,0],[0,1],[0,2],[1,-2.4],[1,-1.4],[1,-.4],[1,.6],[2,-1.6],[2,-.6]]) b.px(X+u*s,Y+w,hot>.5?'#fff4c0':'#ff7a4a'); } }
/* ο μαθητευόμενος: σκούφος, γυαλιά, ποδιά, ένα γάντι (το άλλο το έχει ο άλλος) */
function lad(b,cx,cy,d,C,pose,ph,t,al){ const P = (x,y) => [cx+x*d,cy+y], tb = (L,w,R,ad=0,tx) => tube(b,L.map(e => P(...e)),typeof w==='number'?() => w:w,R,tx,ad); let hy = -4.6, hx = 1.4, bob = 0;
  if(pose==='ball'){ tb([[-3,2],[0,-2],[4,0]],3.6,SLOP,.1); tb([[3,4],[6,1],[2,4.4]],1.7,HAID); tb([[-1,-1],[4,3],[6,3]],1.4,C.cap); hy = -1; hx = 3; }
  else if(pose==='sit'){ const w = Math.sin(t*5)*.5; tb([[-2.4,8],[4,7.4],[8,9]],1.6,HAID); tb([[-2.6,8],[2,6],[4.6,9.4]],1.6,HAID,.1); tb([[-3,8],[-2,3.6+w],[.6,0+w]],u => 3.4-u*.6,SLOP,.1); tb([[0,2],[3,6],[2,9]],1.2,C.cap); hy = -3+w; hx = 3; }
  else { const s = Math.sin(ph), c = Math.cos(ph), L = pose==='brace'?0:1; bob = -Math.abs(s)*1.2*L; const F = pose==='brace'?[[7.4,8],[-5.4,9.4]]:[[c*5.6,9.6-Math.max(0,s)*4.6],[-c*5.6,9.6-Math.max(0,-s)*4.6]];
    const leg = ([x,y],near) => { const [kx,ky] = joint([0,3+bob],[x,y],4.4,4.6,1); tb([[0,3+bob],[kx,ky],[x,y]],1.45,near?SLOP:SLOP.slice(0,3),near?.16:0); tb([[x-1,y],[x+2.2,y+.3]],1.2,HAID,near?.1:-.1); }; leg(F[1],false);
    tb([[-.6,-2+bob],[-4*c*L-2,1+bob],[-5*c*L-1,-1+bob]],1.2,C.cap.slice(0,4),-.1);
    tb([[-1+(pose==='brace'?-2:0),4+bob],[.4,1+bob],[1.4,-2.4+bob]],u => 3.1-u*.5,SLOP,.1); tb([[1.6,4.4+bob],[2.4,0+bob]],1.5,HAID,.12); leg(F[0],true);
    if(al) tb([[1,-1.6+bob],[5,-3+bob],[9,-5.4+bob+Math.sin(t*7)*.6]],1.3,C.cap,.04); else tb([[.6,-1.4+bob],[3+3*c*L,1.4+bob],[5.4+3*c*L,-1.6+bob]],1.3,C.cap,.04); const h = al?P(9.6,-6+bob+Math.sin(t*7)*.6):P(6+3*c*L,-2.4+bob); b.ell(h[0],h[1],1.5,1.5,YARN[2]); b.px(h[0]-1,h[1]-1,YARN[3]); }
  /* κεφάλι */
  const [X,Y] = P(hx,hy+bob); orb(b,X,Y,4.4,4.2,FACE,null,.06); orb(b,X-d*.6,Y-2.4,4.9,3.2,C.cap,null,.02); tube(b,[[X-d*4,Y-1],[X+d*5.4,Y-1.4]],() => 1,C.cap,null,-.1); b.ell(X-d*3,Y-5.4,1.5,1.4,C.cap[4]);
  for(const k of [0,3]){ const gx = X+d*(.8+k*.95), gy = Y+.6; if(pose==='sit') b.line(gx-1,gy,gx+1,gy,'#3a1a14'); else { b.ell(gx,gy,1.7,1.7,'#5c382b'); b.ell(gx,gy,1.1,1.1,al?'#ff5a3a':'#ffdf8a'); b.px(gx-(d>0?1:0),gy-1,'#ffffff'); } } b.line(X-d*4,Y+.4,X-d*1.4,Y+.4,'#5c382b'); b.px(X+d*3,Y+3,'#7a2a24'); b.px(X-d*1,Y+2.4,'#3a1a14'); b.px(X+d*4,Y+2,'#3a1a14');
  /* κασκόλ από το ίδιο κουβάρι */
  { const w = Math.sin(t*9)*1.4, r = pose==='sit'?0:1; tube(b,[[X-d*.4,Y+4],[X-d*4,Y+4.6],[X-d*(6+r*2),Y+4+w-r]],u => 1.4-u*.3,YARN,(x,y,v,u) => (u*7|0)&1?v-.2:v,.06); }
  if(al&&pose!=='sit') for(let i=0;i<3;i++){ const q = (t*1.7+i*.33)%1; b.px(X-d*q*7,Y+1.4+q*2,'#9fe0ff'); } }
LORDRIM.gear = null; LORDLAMP.gear = [150,116,76];
LORDART.gear = (b,f,t) => {
  const st = f.st, C = TWIN[f.i?1:0], al = !!f.rage, tel = st==='tel', air = st==='leap', hung = st==='tired'||st==='stun'||st==='dead', d = f.dir<0?-1:1, a = f.spin||0; plume.floor = air?1e9:0;
  const q = tel?Math.min(1,f.tm/.42):0, sh = tel?Math.sin(t*70)*q*1.3:0, cx = sh-(tel?d*3*q:0), cy = -20+(hung?1:0), hot = tel?.35+q*.65:air?.95:al?.5+.14*Math.sin(t*9):hung?0:.16;
  /* ατμός πίσω του */
  if(tel||hung) for(let i=0;i<7;i++){ const u = (t*(hung?.6:1.7)+i*.143)%1, s = i&1?1:-1; b.ell(cx+s*(8+u*(hung?7:20)),cy+(hung?-12-u*17:6-u*9),1+u*2,1+u*1.7,u<.4?'#d6d2c8':u<.7?'#a09a94':'#6a6462'); }
  wheel(b,cx,cy,a,f.i?1:0,hot,tel||air);
  /* στο βάθος ένα ρολόι που ακόμα δουλεύει */
  cog(b,cx-6,cy-5,4,7,-a*1.6,STED,.04); cog(b,cx+5,cy+2,5,8,a*1.28+.3,STED,-.02); cog(b,cx+3,cy-9,2,6,-a*3,BRNZ.slice(0,4),.02);
  lad(b,cx,cy+(air?0:1.6),d,C,air?'ball':hung?'sit':tel?'brace':'run',a*1.25*d,t,al&&!hung);
  /* πυρωμένος: φλόγες που ακολουθούν τα δόντια */
  if(hot>.55) for(let i=0;i<8;i++){ const g_ = a+i*.7854, X = cx+Math.cos(g_)*23, Y = cy+Math.sin(g_)*23; if(Y>1&&!air) continue; const s = air||tel?-d:-d*.6; lick(b,X,Y+1,(4+hash(i,Math.floor(t*15))*5)*hot,1.8,FHOT,t*13+i,s*Math.sin(g_)*7); }
  /* στρόβιλος όταν φορτίζει ή πετάει */
  if(tel||air) for(let k=0;k<3;k++) for(let u=0;u<1.1;u+=.04){ const g_ = a*1.4+k*2.094-u*d, r = 26+(tel?1-q:0)*5; if(cy+Math.sin(g_)*r>1&&!air) continue; b.px(cx+Math.cos(g_)*r,cy+Math.sin(g_)*r,FHOT[u<.3?4:u<.7?3:2]); }
  /* σπίθες εκεί που πατάει */
  if(!air&&!hung){ const n = tel?14:6, v = tel?1:Math.min(1,Math.abs(f.vx)/120); for(let i=0;i<n;i++){ const u = (t*(tel?4:2.6)+i/n)%1; b.rect(cx-d*(3+u*(tel?28:17))*Math.max(.4,v),-1-u*(3+(i*5)%9)*1.5+u*u*7,u<.4?2:1,1,FHOT[u<.3?4:u<.6?3:2]); } }
  if(al&&!hung){ const p_ = .5+.5*Math.sin(t*9); for(let i=0;i<4;i++){ const g_ = a+i*1.57+.8; b.line(cx+Math.cos(g_)*14,cy+Math.sin(g_)*14,cx+Math.cos(g_+.12)*18,cy+Math.sin(g_+.12)*18,p_>.5?'#ffd070':'#ff7a3a'); } }
};
WAKES.gear = ['#c86a30','#ff5a3a'];
/* 30 εικόνες το δευτερόλεπτο για τους τροχούς, αλλιώς μοιάζουν να γυρνάνε ανάποδα */
{ const B0 = lordBoss; lordBoss = b => { if(b.kind==='gear') b.lk = b.lg===(b.lg = Math.floor(t*30))?b.lk:null; return B0(b); }; }
/* --- το νήμα από τα γάντια τους: δεν κόβεται όσο γυρνάνε και οι δύο --- */
function yarnDraw(){ const G = bosses.filter(b => b.kind==='gear'&&b.st!=='dead'); if(!G.length) return; const A = G[0], ax = A.x+(A.dir<0?-1:1)*6, ay = A.y-20; const dot = (x,y,i) => { osw(x-1,y-1,3,3,'#14060a'); osw(x,y,1,1,i%4<2?YARN[2]:YARN[1]); };
  if(G.length>1){ const B = G[1], bx = B.x+(B.dir<0?-1:1)*6, by = B.y-20, D = Math.hypot(bx-ax,by-ay), n = Math.max(6,Math.min(70,D/3|0)), sag = Math.max(3,Math.min(17,52-D*.16)); for(let i=0;i<=n;i++){ const u = i/n; dot(ax+(bx-ax)*u,Math.min(A.F-1,ay+(by-ay)*u+Math.sin(u*Math.PI)*sag+Math.sin(u*8+t*4)*1),i); } }
  else for(let i=0;i<20;i++){ const u = i/20, d = A.dir<0?-1:1; dot(A.x-d*(8+u*34),Math.min(A.F-1,A.y-17+u*13+Math.sin(u*7-t*9)*(1+u*4)),i); } }
{ const D0 = runnerDraw; runnerDraw = vis => { D0(vis); if(bosses.some(b => b.kind==='gear'&&vis(b.x,b.y,300))) yarnDraw(); };
  const L0 = lordStep; lordStep = dt => { L0(dt); for(const b of bosses) if(b.kind==='gear'){ if(b.st==='leap'){ ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:1,l:.2}); if(Math.random()<dt*40) bits.push({x:b.x+rand(-16,16),y:b.y-rand(4,32),vx:-b.vx*.2,vy:rand(-40,20),life:rand(.2,.5),c:['#ffd880','#ff8a3c','#ffffff'][Math.random()*3|0],s:rand(1,3)|0,g:200}); } if(b.lst==='leap'&&b.st==='walk') for(let i=0;i<16;i++) bits.push({x:b.x+rand(-14,14),y:b.y-2,vx:(i&1?1:-1)*rand(30,150),vy:-rand(40,190),life:rand(.3,.7),c:['#ffd880','#ff8a3c','#b0b4aa'][i%3],s:rand(1,4)|0,g:460}); b.lst = b.st; } }; }
