/* ============ Ο ΚΥΝΗΓΟΣ ΑΠΟ ΓΥΑΛΙ, ΞΑΝΑ: έπιασε την αντανάκλαση της σελήνης και πάγωσε για να μη χυθεί. Την κουβαλάει ακόμα στην κοιλιά του, μέσα στο νερό ============ */
const GLAS = ['#0a1030','#16285c','#27509a','#4a8ccc','#8ccdf0','#d2f4ff','#ffffff'], GLAD = ['#080c24','#101d48','#1b3670','#2f5f9e','#5a96c8'], DEEP = ['#050818','#0a1230','#122250','#1c3a78'], LUNA = ['#a06820','#f0b840','#ffe890','#fffdf0'], LUNH = ['#8a1430','#f0404a','#ff9a80','#fff0e0'];
/* κρύσταλλο: δύο έδρες, μια φωτεινή ακμή */
function crystal(b,x,y,a,L,W,R=GLAS,add=0){ const dx = Math.cos(a), dy = Math.sin(a), n = Math.ceil(L*1.5), up = dx>0?1:-1; for(let i=0;i<=n;i++){ const u = i/n, w = W*(u<.3?.62+u*1.27:(1-u)/.7)+.2; for(let s=-w;s<=w;s+=.55){ const k = s/w*up, X = x+dx*u*L-dy*s, Y = y+dy*u*L+dx*s; if(Y>plume.floor) continue; tone(b,X,Y,(k<-.55?.96:k<.05?.72:k<.6?.4:.26)+add+u*.1-(u<.2?.14:0),R); } } return [x+dx*L,y+dy*L]; }
const glassTex = (sx,k=.24) => (x,y,v,u,s) => { const c = Math.abs(((x+sx)*.8+y*1.1+vnoise(x+sx,y,6)*9)%13+13)%13; return v-.04+(c<1.1?k:c<2.1?-k*.5:0)+(vnoise(x+sx,y,3)-.5)*.1; };
/* κεφάλι. r στροφή, o πόσο ανοίγει το σαγόνι */
/* η γωνία και το στόμα σε σκαλοπάτια, αλλιώς κάθε καρέ κρατούσε καινούρια εικόνα */
const wolfHead = (r0,o0) => wolfHead_(Math.round(r0*20)/20,Math.round(o0*8)/8), wolfHead_ = (r,o) => stamp('whead'+r+'_'+o,84,84,40,44,b => { const c = Math.cos(r), s = Math.sin(r), q = (x,y) => [x*c-y*s,x*s+y*c], P = L => L.map(e => q(...e)), ln = (x,y,X,Y,k,w) => b.line(...q(x,y),...q(X,Y),k,w), cr = (x,y,a,L,W,R,d) => crystal(b,...q(x,y),a+r,L,W,R,d);
  plume.floor = 1e9;
  /* πίσω αυτί, χαίτη στο μάγουλο */
  cr(0,-6,-1.75,13,2.8,GLAD,.02); for(const [x,y,a,l,w] of [[-7,-4,-2.7,13,3],[-8,0,3.0,15,3.2],[-7,4,2.6,14,3],[-4,7,2.2,11,2.6]]) cr(x,y,a,l,w,GLAS,-.16);
  /* κάτω σαγόνι */
  { const J = [[-1,4],[5,5],[12,5+o*5],[13.5,7+o*6],[11,8.6+o*6],[4,9+o*3.4],[-2,8]]; if(o) form(b,P([[0,3],[13,3],[12,6+o*5],[3,7+o*2]]),['#060a1c','#101a40','#2a2a68'],2,null,-.2); form(b,P(J),GLAS,3,glassTex(3,.1),-.2); for(let i=0;i<4;i++){ const u = i/3, x = 5.5+u*6, y = 5+u*o*5; ln(x,y,x+.3,y-2-(i===3?1.6:0),'#ffffff'); } for(let i=0;i<3;i++) cr(0+i*2.6,8+o*(1+i*1.1),1.95+i*.06,5-i,1.2,GLAS,-.05); if(o) ln(4,6.4+o*2,10,5.4+o*4,'#8a7cff',1); }
  /* κρανίο και μουσούδα */
  form(b,P([[-10,-2],[-6,-8],[1,-9],[6,-5.4],[13,-3],[18,-1],[18.6,2],[16,4.4],[6,5],[0,8],[-7,6]]),GLAS,5,(x,y,v,u,k) => { const g = glassTex(11,.14)(x,y,v,u,k); return g-.1-(k>.7?.12:0); });
  form(b,P([[1,-8],[6,-5],[14,-2.6],[13,-1.4],[5,-3],[0,-5]]),GLAS,1,null,.28);
  /* μύτη, ρουθούνι, χείλι, ραβδώσεις */
  b.ell(...q(17.6,-.6),1.8,1.5,'#0a1030'); ln(16.8,-1.6,18,-1.6,'#8ccdf0'); ln(5,4.4,16,3.8,'#0a1030'); ln(9,-1,14,.6,'#27509a'); ln(8.4,.6,13,2,'#27509a'); ln(-5,0,-1,5,'#16285c'); ln(-7,-3,-4,3,'#d2f4ff');
  /* πάνω δόντια */
  for(let i=0;i<5;i++) ln(6.5+i*2.2,4.6,6.7+i*2.2,6+(i===3?2.6:i&1?.4:1),'#ffffff');
  /* μπροστά αυτί, φρύδι */
  cr(-4,-6,-1.98,15,3.4,GLAS,-.02); ln(-4.4,-8,-7.4,-15,'#27509a'); cr(-1,-7,.25,8,1.5,GLAS,.16);
  b.ell(...q(4.6,-2.4),2.6,1.9,'#070b22'); });
const eyeAt = (r,x=4.8,y=-2.4) => [x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
LORDRIM.wolf = '#eafcff'; LORDLAMP.wolf = [96,112,146];
LORDART.wolf = (b,f,t) => {
  const M = f.rage?LUNH:LUNA, st = f.st, v = Math.abs(f.vx), ease = q => 1-(1-Math.max(0,Math.min(1,q)))**3; plume.floor = 0;
  /* στάση: μετατόπιση, κλίση σώματος, πόδια, κεφάλι, ουρά */
  let ox = 0, oy = Math.sin(t*2.6)*.5, pit = 0, F = [[14,0],[9,0],[-15,0],[-20,0]], hd = [26,-34], hr = 0, jaw = 0, tail = -2.65, tw = Math.sin(t*3)*.1, wet = Math.sin(t*2.2)*.05, glow = .5, stretch = 0;
  if(st==='rush'){ const a = t*21, g = Math.sin(a); stretch = g*2.4; pit = Math.cos(a)*.1; oy = 1-Math.abs(g)*2; const up = q => -Math.max(0,q)*6; F = [[17+g*13,up(Math.cos(a))],[13+Math.sin(a-.5)*13,up(Math.cos(a-.5))],[-17-g*11,up(-Math.cos(a))],[-21-Math.sin(a-.5)*11,up(-Math.cos(a-.5))]]; hd = [33+stretch,-27]; hr = .1; jaw = 1; tail = -3.05; tw = Math.sin(a)*.12; wet = -.34; glow = .9; }
  else if(st==='tel'){ const q = ease(f.tm/.25); oy = 1; pit = .2*q; ox = -5*q; F = [[21,0],[15,0],[-17,0],[-23,0]]; hd = [25,-20-6*(1-q)]; hr = .12; jaw = 1; tail = -2.2; tw = Math.sin(t*26)*.05; wet = .2*q; glow = .6+q*.4; if(q>.5) ox += Math.sin(t*55)*.5; const s = (f.tm*5)%1; F[0] = [23-s*8,s<.35?-4*(1-s*2.8):0]; }
  else if(st==='crouch'){ const q = ease(f.tm/.22); pit = -.12*q; oy = 9*q; ox = -4*q; F = [[17,0],[12,0],[-12,0],[-17,0]]; hd = [24,-24]; hr = -.35*q; tail = -2.95; tw = Math.sin(t*20)*.07; wet = -.12; glow = .8; }
  else if(st==='leap'){ if(f.vy<0){ pit = -.42; stretch = 4; F = [[29,-19],[22,-22],[-21,3],[-26,1]]; hd = [28,-41]; hr = -.35; tail = -3.5; wet = .36; } else { pit = .3; F = [[25,0],[19,-3],[-17,-25],[-24,-24]]; hd = [31,-22]; hr = .35; jaw = 1; tail = -2.1; wet = -.36; } glow = .9; }
  else if(st==='land'){ const q = ease(f.tm/.35); oy = 9*(1-q); pit = .14*(1-q); F = [[22-q*7,0],[17-q*7,0],[-19+q*3,0],[-24+q*3,0]]; hd = [28-q*2,-22-q*11]; hr = .2*(1-q); jaw = q<.6?1:0; tail = -2.2-q*.4; wet = Math.sin(f.tm*22)*.3*Math.exp(-f.tm*4); glow = .7; }
  else if(st==='howl'){ const q = ease(f.tm/.35); pit = -.3*q; oy = 1; F = [[14,0],[9,0],[-13,0],[-18,0]]; hd = [18,-45*q-34*(1-q)]; hr = q>.6?-1:-.5; jaw = q>.6?1:0; tail = -3.3; tw = Math.sin(t*2)*.08; glow = .8+Math.sin(t*14)*.2; wet = Math.sin(t*16)*.06; }
  else if(st==='tired'||st==='stun'){ const w = Math.sin(t*5.4); oy = 9+w*.7; pit = .06; F = [[20,0],[14,0],[-13,0],[-20,0]]; hd = [28,-15+w*.8]; hr = .35; jaw = 1; tail = -3.5; glow = .15; wet = 0; }
  else if(v>12){ const a = t*9; const st_ = q => [Math.cos(q)*7,-Math.max(0,Math.sin(q))*4.5]; [0,Math.PI,Math.PI*1.1,.1].forEach((o,i) => { const [x,y] = st_(a+o); F[i] = [F[i][0]+x+1,y]; }); oy = -Math.abs(Math.sin(a))*1; hd = [27,-32+Math.sin(a)*.8]; hr = .1; wet = Math.sin(a)*.12; tw = Math.sin(a*.5)*.14; }
  const cp = Math.cos(pit), sp = Math.sin(pit), T_ = (x,y) => { x += x>0?stretch:-stretch; y += 24; return [x*cp-y*sp+ox,x*sp+y*cp-24+oy]; }, TP = L => L.map(e => T_(...e));
  /* πόδια λύκου: μηρός, κνήμη, ταρσός, νύχια */
  const leg = (i,hind,near) => { const H = hind?T_(near?-17:-13,-22):T_(near?15:17,-20), f_ = F[i], R = near?GLAS:GLAD, d = near?-.1:-.06, air = f_[1]<-3||f_[1]>0, hk = hind?[f_[0]-3.4,Math.min(H[1]+4,f_[1]-8)]:[f_[0]-1.2,Math.min(H[1]+4,f_[1]-5.5)], [kx,ky,e] = joint(H,hk,hind?10:9.4,hind?9:8.4,hind?1:-1);
    tube(b,[H,[kx,ky]],u => (hind?5.6:4.6)-u*(hind?2.9:2),R,glassTex(i*7,.16),d); tube(b,[[kx,ky],e],u => 2.8-u*.8,R,glassTex(i*5,.14),d); tube(b,[e,[f_[0]-.6,f_[1]-1.6]],u => 2-u*.1,R,null,d+.04); if(!hind) crystal(b,kx-1,ky-1,2.7,6,1.5,R,-.02); else crystal(b,e[0]-.6,e[1],2.9,6,1.5,R,0);
    orb(b,f_[0]+.8,f_[1]-1.5,3.2,1.8,R,null,near?.02:-.12); for(let k=0;k<3;k++) b.line(f_[0]+1.6+k*1.1,f_[1]-1.4,f_[0]+3.4+k*1.1,Math.min(plume.floor,f_[1]+(air?1.6:0)),near?'#ffffff':'#8ccdf0'); };
  leg(3,true,false); leg(1,false,false);
  /* ουρά: ένα κύμα που πάγωσε */
  { let [x,y] = T_(-20,-28), a = tail+tw; for(let i=0;i<7;i++){ const w = 2+Math.sin((i+1)/8*3.14)*3.4, X = x+Math.cos(a)*5, Y = y+Math.sin(a)*4.4; crystal(b,x,y,a+.62,8+w*1.5,w*.8,GLAD,.02); crystal(b,x,y,a-.5,8+w*1.4,w*.8,GLAS,-.14); crystal(b,x,y,a,10+w,w*.8,GLAS,-.04); x = X; y = Y; a += .12+tw*.6; } }
  /* ράχη πίσω: κρύσταλλα πρώτη σειρά */
  for(let i=0;i<6;i++){ const u = i/5; crystal(b,...T_(-17+u*30,-29-Math.sin(u*3)*2),-2.35+u*.25+pit-(st==='rush'?.35:0),11+Math.sin(u*3)*7+hash(i,2)*3,3,GLAD,.04); }
  /* κορμός */
  form(b,TP([[-22,-25],[-18,-31],[-8,-32],[4,-34],[14,-33],[19,-26],[17,-17],[9,-12],[-2,-13],[-11,-17],[-19,-16]]),GLAS,6,glassTex(0,.12),-.16);
  /* η κοιλιά είναι ένα δοχείο: νερό, και μέσα η αντανάκλασή της */
  { const [cx,cy] = T_(1,-22), rx = 13.5+stretch*.5, ry = 8.6; b.ell(cx,cy,rx+1.4,ry+1.4,'#d2f4ff'); b.ell(cx,cy,rx+.5,ry+.5,'#27509a'); for(let y=-8;y<=8;y++) for(let x=-Math.ceil(rx);x<=rx;x++){ const q = x*x/rx/rx+y*y/ry/ry; if(q>1) continue; const lv = -3.2+x*(wet+pit)+Math.sin(x*.5+t*5)*.5; let c; if(y<lv-.5) c = q>.8?'#4a8ccc':'#1b3670'; else if(y<lv+.6) c = '#d2f4ff'; else { c = y>4?DEEP[0]:y>1?DEEP[1]:DEEP[2]; const mx = x-.5-Math.round(Math.sin(y*1.3+t*4)*(.7+Math.abs(wet)*.9))-wet*7, my = y-2.2, d = Math.hypot(mx,my), e = Math.hypot(mx-2.6,my+1.3); if(d<5&&e>=3.9) c = glow<.3?M[0]:d>4.2?M[1]:M[glow>.7?3:2]; else if(d<5) c = DEEP[3]; else if(glow>.4&&d<6.2&&(x+y+Math.floor(t*3))%3===0) c = M[1]; } b.px(cx+x,cy+y,c); }
    for(const [x,k] of [[-9,1],[9.5,1]]) for(let y=-7;y<=7;y++){ const X = x+(y*y)*-.035, q = X*X/rx/rx+y*y/ry/ry; if(q<1&&(y<-4||y>4||hash(x|0,y)>.62)) b.px(cx+X,cy+y,y<0?'#d2f4ff':'#8ccdf0'); } b.line(cx-9,cy-4,cx-5,cy-6.4,'#ffffff'); b.px(cx-10,cy-2,'#ffffff'); }
  leg(2,true,true);
  /* ράχη μπροστά */
  for(let i=0;i<6;i++){ const u = i/5; crystal(b,...T_(-20+u*30,-28.5-Math.sin(u*3)*3),-2.6+u*.3+pit-(st==='rush'?.35:0),8+Math.sin(u*3)*6+hash(i,8)*3,2.6,GLAS,-.02+(i&1)*.08); }
  /* λαιμός και χαίτη */
  const sh = T_(13,-27), hx = hd[0]+ox*.6, hy = hd[1]+(st==='walk'||st==='howl'?oy:0), na = Math.atan2(hy-sh[1],hx-sh[0]); tube(b,[sh,[(sh[0]+hx)/2-1,(sh[1]+hy)/2-1],[hx-3,hy+1]],u => 8.6-u*2,GLAS,glassTex(5,.14),-.2);
  for(let r=0;r<2;r++) for(let i=0;i<5;i++){ const u = i/4, X = sh[0]+(hx-sh[0])*(u*.8-.05), Y = sh[1]+(hy-sh[1])*(u*.8-.05); crystal(b,X+Math.sin(na)*(4-r*5),Y-Math.cos(na)*(4-r*5),na+Math.PI+.5-r*.75+Math.sin(t*5+i)*.03,14-r*2+hash(i,r)*5,3,GLAS,-.14+r*.14); }
  for(let i=0;i<4;i++) crystal(b,sh[0]+3+i*1.4,sh[1]+4+i*1.2,2.05-i*.2,8+hash(i,6)*4,2.2,GLAS,-.06+i*.05);
  leg(0,false,true);
  press_(b,wolfHead(hr,jaw),hx,hy); plume.floor = 0;
  /* μάτι: έχει ακόμα το φως της */
  { const [ex,ey] = eyeAt(hr), X = hx+ex, Y = hy+ey, dx = Math.cos(hr), dy = Math.sin(hr); if(st==='tired'||st==='howl') b.line(X-2*dx,Y-2*dy,X+2*dx,Y+2*dy,M[1]); else { b.line(X-2*dx,Y-2*dy-.6,X+2*dx,Y+2*dy+.2,M[2],2); b.rect(X,Y-1,1,2,'#fffdf0'); b.px(X+1,Y,'#0a1030'); if(glow>.7) for(let k=1;k<11;k++) b.px(X-3-k*1.1,Y-k*.35+Math.sin(t*16+k*.7)*.8,M[k<4?2:k<8?1:0]); } }
  /* ουρλιαχτό: κρύο που ανεβαίνει σε δαχτυλίδια */
  if(st==='howl'&&f.tm>.25){ const mx = hx+7, my = hy-17; for(let k=0;k<3;k++){ const q = (t*1.5+k/3)%1, r = 3+q*15; for(let a=-2.5;a<-.35;a+=.09) if(q<.55||(a*30|0)&1) b.rect(mx+Math.cos(a)*r+q*3,my+Math.sin(a)*r*.8,q<.4?2:1,1,q<.35?'#ffffff':q<.7?'#d2f4ff':'#8ccdf0'); } }
  /* εισβολή: μια πλώρη από πάγο και κρύσταλλα που φυτρώνουν πίσω του */
  if(st==='rush'){ const s = Math.floor(t*15); for(let i=0;i<5;i++) crystal(b,hx+13+Math.abs(i-2)*-4,hy+5+(i-2)*6.4,(i-2)*.24,7+hash(i,s)*4,1.8,GLAS,.16); for(let i=0;i<6;i++){ const y = -5-i*6, l = 10+hash(i,s)*20, x = -30-hash(i+4,s)*14; b.line(x,y,x-l,y,i&1?'#8ccdf0':'#ffffff'); } for(let i=0;i<6;i++) crystal(b,-24-i*7,0,-2.1+hash(i,s)*.5,(9-i*1.2)*(.6+hash(i,s+1)*.5),2,GLAS,0); }
  /* σκάψιμο πριν ορμήσει, ανάσα */
  if(st==='tel') for(let i=0;i<7;i++){ const q = (t*3+i*.17)%1; b.rect(F[0][0]-4-q*14,-1-q*8+q*q*6-(i%3)*2,q<.5?2:1,q<.5?2:1,i&1?'#ffffff':'#8ccdf0'); }
  if(jaw&&st!=='rush'&&st!=='howl') for(let i=0;i<5;i++){ const q = (t*1.6+i*.2)%1; b.rect(hx+17+q*11,hy+7-q*5+(i&1)*2,q<.5?2:1,1,q<.6?'#d2f4ff':'#5a96c8'); }
  /* προσγείωση: ο πάγος σηκώνεται γύρω από τα νύχια */
  if(st==='land'&&f.tm<.36){ const q = f.tm/.36, h = q<.2?q*5:1-(q-.2)/.8; for(const s of [-1,1]) for(let i=0;i<4;i++) crystal(b,2+s*(17+i*5.4),1,-1.57+s*(.24+i*.14),(17-i*3.4)*h,2.8,GLAS,.04); }
  /* μαζεύεται: το φεγγάρι μέσα του φωτίζει το πάτωμα */
  if(st==='crouch') for(let i=0;i<8;i++){ const q = (t*2.4+i*.125)%1; b.px(-14+hash(i,3)*30,-1-q*12,q<.5?M[3]:M[1]); }
};
/* --- οι σταλακτίτες του: πολύεδρα με ουρά κρύου --- */
SHOT.shard = () => { const k = Math.floor(t*12)%3; return sprite('gshard'+k,30,16,15,8,b => { plume.floor = 1e9; for(let i=0;i<5;i++) b.rect(-13+i*1.6+k*.6,-2+hash(i,k)*4,2,1,i&1?'#4a8ccc':'#8ccdf0'); crystal(b,-6,-1,-.5+Math.PI,6,1.4,GLAS,-.1); crystal(b,-6,1,.5+Math.PI,6,1.4,GLAS,-.2); crystal(b,-7,0,0,17,3.3,GLAS,.06); b.line(-3,-1,6,0,'#ffffff'); b.px(1+k*2,-1,'#fff0a0'); finish(b,null,'#080c24'); }); };
const WAKES = {runner:['#5fae4a','#ff6a4a'],wolf:['#6fb8f0','#ff8aa0']};
{ const L0 = lordStep; lordStep = dt => { L0(dt); for(const s of shots) if(s.k==='shard'&&Math.random()<dt*24) bits.push({x:s.x+rand(-3,3),y:s.y+rand(-3,3),vx:rand(-8,8),vy:rand(-10,20),life:rand(.2,.5),c:Math.random()<.4?'#ffffff':'#8ccdf0',s:1,g:0,dust:1}); const b = bosses.find(b => b.kind==='wolf'); if(b){ if(b.st==='rush'&&Math.random()<dt*50) bits.push({x:b.x-b.dir*rand(8,26),y:b.y-rand(0,6),vx:-b.dir*rand(20,90),vy:-rand(30,130),life:rand(.3,.6),c:['#ffffff','#d2f4ff','#8ccdf0'][Math.random()*3|0],s:rand(1,3)|0,g:380}); if(b.st==='howl'&&b.tm<2.3&&Math.random()<dt*26) bits.push({x:rand(b.L,b.R),y:b.T+rand(4,14),vx:0,vy:rand(10,40),life:rand(.4,.8),c:'#d2f4ff',s:1,g:60}); } }; }
