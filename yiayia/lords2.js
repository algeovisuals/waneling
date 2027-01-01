/* ============ Η ΛΙΝΕΤ, ΞΑΝΑ: ένα πουλί που δεν κατέβηκε ποτέ. Μανδύας από φύλλα-φτερά, οστέινη μάσκα, πόδια δεμένα με πανί που έλιωσαν ώσπου να φέγγουν ============ */
const PLUM = ['#0b1a14','#14322a','#235238','#3f7c3c','#74ae46','#b8e268','#f0ffc0'], PLUD = ['#08120f','#0e241f','#173a2e','#24543a','#3a7044'], LINEN = ['#26272c','#4c4d48','#868770','#c4c29c','#f4f0cc'], BONE = ['#2e2a38','#6a6472','#aca6a4','#dcd6c4','#fffdf0'], HIDE = ['#0a0d12','#161f26','#26363a','#40584e'], STEEL = ['#1e2c36','#446070','#84a8b0','#c8e2de','#ffffff'], RUNG = ['#2c6a1c','#78d238','#ccff6a','#ffffff'], RUNH = ['#6a1220','#e8383a','#ff9468','#fff4dc'];
/* ένα φτερό: κοτσάνι, γένια, σκιά από κάτω. a γωνία, c πόσο λυγίζει */
function plume(b,x,y,a,L,W,R,add=0,c=0,tip){ const n = Math.ceil(L*1.5); for(let i=0;i<=n;i++){ const u = i/n, q = a+c*u, w = W*Math.pow(Math.sin(Math.PI*Math.min(1,.12+u*.86)),.7)*(u>.8?(1-u)*4+.2:1), nx = -Math.sin(q), ny = Math.cos(q), up = ny>0?1:-1; for(let s=-w;s<=w;s+=.55){ const k = s/(w+.01)*up, barb = (i*.7+Math.abs(s)*1.3)%4<1.1; let v = .5-k*.24+add+u*.1; if(Math.abs(s)<.5) v += .2; else if(barb) v -= .15; if(k>.7) v -= .12; if(y+ny*s<=plume.floor) tone(b,x+nx*s,y+ny*s,v,tip&&u>.8?tip:R); } x += Math.cos(q)*L/n; y += Math.sin(q)*L/n; } return [x,y]; }
plume.floor = 1e9;
/* άρθρωση δύο κομματιών. side: προς τα πού λυγίζει */
const joint = (a,c,l1,l2,side) => { let dx = c[0]-a[0], dy = c[1]-a[1], d = Math.hypot(dx,dy)||1; const m = Math.min(d,l1+l2-.2), h = (l1*l1-l2*l2+m*m)/(2*m), k = Math.sqrt(Math.max(0,l1*l1-h*h))*side; dx /= d; dy /= d; return [a[0]+dx*h+dy*k,a[1]+dy*h-dx*k,[a[0]+dx*m,a[1]+dy*m]]; };
const linHead = tilt => stamp('lhead'+tilt,56,48,30,28,b => { const r = tilt*.22, R_ = P => P.map(([x,y]) => [x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]), L_ = (x1,y1,x2,y2,c,w) => { const [p1,p2] = R_([[x1,y1],[x2,y2]]); b.line(...p1,...p2,c,w); };
  /* λοφίο */
  for(const [x,y,a,l] of [[1,-9,-2.62,13],[-2,-8,-2.86,17],[-5,-6,-3.04,14],[-7,-3,-3.26,10]]){ const [[X,Y]] = R_([[x,y]]); plume(b,X,Y,a+r,l,2.1,PLUM,-.1,-.35); }
  /* κουκούλα */
  form(b,R_([[-5,8],[-9,3],[-12,-3],[-8,-8],[-2,-12],[5,-11],[10,-7],[11,-2],[8,5],[3,9]]),PLUM,6,(x,y,v,u,s) => { const n = Math.sin(x*.9+y*.55+vnoise(x,y,3)*4); return v-.17+(n>.72?.13:n<-.6?-.16:0)-(s>.6?.12:0); });
  form(b,R_([[0,7],[-2,1],[0,-5],[5,-8],[10,-5],[11,1],[7,8]]),['#060a0c','#0b1514','#12221e'],2,null,-.1);
  /* μάσκα με ράμφος */
  form(b,R_([[1,-3],[4,-7],[9,-7],[12,-3],[18,1],[19,3],[13,3.5],[10,7],[6,9],[3,6],[1,2]]),BONE,4,(x,y,v,u,s) => v-.02+(vnoise(x*1.4,y*1.4,2)-.5)*.14-(s>.72?.12:0));
  L_(12,2,18,2.4,BONE[1]); L_(9,-7,10,-4,BONE[1]); L_(10,-4,8.6,-3,BONE[1]); L_(3,4,5,6,BONE[1]); L_(5,6,4.4,8,BONE[1]);
  for(const i of [0,1,2]) L_(4.5+i*2,5.4,4.9+i*2,7,PLUM[3]);
  for(const [x,y,q] of [[5.4,-1,2.6],[11.4,-1.4,1.5]]){ const [[X,Y]] = R_([[x,y]]); b.ell(X,Y,q+.8,q+.9,BONE[1]); b.ell(X,Y,q,q+.2,'#070b0c'); } });
const linEye = (tilt,i) => { const r = tilt*.22, [x,y] = [[5.6,-1],[11.6,-1.4]][i]; return [x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]; };
LORDRIM.runner = '#d8ff8a'; LORDLAMP.runner = [62,92,58]; delete BORG.runner;
LORDART.runner = (b,f,t) => {
  plume.floor = 0; const S = f.rage?RUNH:RUNG, st = f.st, v = Math.abs(f.vx), ease = q => 1-(1-Math.max(0,Math.min(1,q)))**3, W_ = WIND_.runner, breath = Math.sin(t*3.2);
  /* σκελετός: γοφός, λαιμός, πόδια, χέρια, γωνία λάμας, πόσο τραβιέται ο μανδύας */
  let hip = [-1,-16+breath*.4], neck = [1,-28+breath*.7], tilt = 0, A = [6,0], B = [-5,0], hn = [9,-15], hf = [7,-19], ba = .55, flow = .1, hot = .35, glint = 0, blade = 1;
  const run = (amp,sp,lean) => { const a = t*sp; const F = q => { const c = Math.cos(q), s = Math.sin(q); return [c*amp+lean*.3,-Math.max(0,s)*amp*.62]; }; A = F(a); B = F(a+Math.PI); hip = [-1,-16-Math.abs(Math.sin(a))*1.6]; neck = [hip[0]+lean,hip[1]-11.4]; hf = [neck[0]+3+Math.cos(a)*7,neck[1]+8-Math.max(0,Math.cos(a))*4]; hn = [neck[0]-4-Math.cos(a)*4,neck[1]+10]; ba = 2.8+Math.cos(a)*.14; };
  if(st==='dash'){ run(14,30,10); hip = [-3,hip[1]+2.5]; neck = [hip[0]+14,hip[1]-5]; hn = [neck[0]-12,neck[1]+4]; hf = [neck[0]-8,neck[1]+7]; ba = 3.05; flow = 1; tilt = 1; hot = 1; }
  else if(st==='ready'){ const q = ease(f.tm/.3); hip = [-3-q*3,-15-q*1]; neck = [5+q*2,-22+q*4]; A = [3,0]; B = [-13-q*3,0]; hf = [15,-1]; hn = [-9,-22-q*4]; ba = 3.5+q*.5; flow = .3+q*.2; tilt = 0; hot = .4+q*.6; if(q>.6){ hip[0] += Math.sin(t*60)*.6; glint = 1; } }
  else if(st==='skid'){ const q = ease(f.tm/.12), e = Math.max(0,1-f.tm/.5); hip = [-4,-12-(1-e)*3]; neck = [-6+(1-e)*5,-24-(1-e)*3]; A = [10,0]; B = [-9,0]; hf = [-13,-24]; hn = [6,-14]; ba = 1.1; flow = -.55*e+.1; tilt = -1; hot = .5; }
  else if(st==='leap'){ const up = f.vy<0; hip = [0,-19]; neck = [5,-30]; if(up){ A = [8,-10]; B = [-8,-3]; hn = [-7,-31]; ba = -2.5; flow = .55; } else { A = [7,-5]; B = [-9,-12]; hn = [-2,-39]; ba = -2.2; flow = 1.35; tilt = 1; glint = 1; } hf = [14,-24]; hot = .9; }
  else if(st==='tel'){ const q = ease(f.tm/.25); hip = [-3-q*2,-14]; neck = [-3-q*2,-26]; A = [8,0]; B = [-10,0]; hn = [-13*q-1,-31-q*2]; hf = [9,-22]; ba = -2.4-q*.5; flow = .3; glint = q>.7; hot = .6; }
  else if(st==='slash'){ const q = ease(f.tm/.12), r = Math.max(0,(f.tm-.25)/.3); hip = [3-r*2,-13-r*2]; neck = [9-r*5,-24-r*2]; A = [14-r*5,0]; B = [-11+r*3,0]; hn = [15-r*3,-24+q*13]; hf = [-4,-20]; ba = -1.2+q*1.9; flow = .85-r*.5; tilt = r>.5?0:1; hot = .7; }
  else if(st==='tired'||st==='stun'){ const w = Math.sin(t*6); hip = [-5,-9]; neck = [1,-19+w*.8]; A = [7,0]; B = [-13,0]; hn = [11,-14+w*.4]; hf = [4,-6]; ba = 1.5; flow = 0; tilt = 1; hot = .1; }
  else if(v>150){ run(12,24,8); flow = .95; tilt = 0; hot = .8; }
  else if(v>12){ run(8,16,5); flow = .55; hot = .5; }
  const sh = [neck[0]-.6,neck[1]+3];
  /* ταινίες του κασκόλ */
  const back = Math.PI-(flow>1?-(flow-1)*1.6:(1-Math.max(-.2,flow))*1.05);
  for(const [k,L,c] of [[0,40,LINEN],[1,31,PLUM]]){ const P = [], fw = flow<0?-1:1, a = flow<0?.5:back; for(let i=0;i<7;i++){ const u = i/6, w = Math.sin(t*(9+flow*7)-u*6+k*2)*(1+u*4.5); P.push([neck[0]-2*fw+Math.cos(a)*L*u*(.72+.28*Math.abs(flow))-Math.sin(a)*w*.5,neck[1]+1+k*2+Math.sin(a)*L*u*.62+Math.cos(a)*w*-1]); } for(const q of P) q[1] = Math.min(q[1],-1); tube(b,P,u => 1.7-u*.5,c,(x,y,v,u) => (u*L|0)%7<1?v-.25:v,.04); const e = P[6]; for(const s of [-1,1]) b.line(e[0],e[1],e[0]-3*fw,Math.min(0,e[1]+s*2),c[c.length-2]); }
  /* μακρινό χέρι και πόδι */
  const leg = (F,near) => { const h = [hip[0]+(near?1:-1),hip[1]], [kx,ky,e] = joint(h,[F[0]-1,F[1]-2.4],8.4,8.6,1), R = near?LINEN:['#16181d','#2b2f33','#4a4f4c','#6f7462'], d = near?0:-.1; tube(b,[h,[kx,ky]],u => 2.9-u*1.1,near?HIDE:HIDE.slice(0,3),null,near?.1:-.1); tube(b,[[kx,ky],[(kx+e[0])/2-.6,(ky+e[1])/2],e],u => 2-u*.7,R,(x,y,v,u) => ((u*9|0)&1?v-.2:v+.06),d); b.ell(kx+.6,ky,1.6,1.7,near?PLUM[4]:PLUM[2]);
    /* πατούσα που φέγγει */ const x = e[0], y = Math.min(0,e[1]+2); const lift = F[1]<-3; tube(b,lift?[[x-1,y-1],[x-1.6,y+1.6],[x-2.6,y+3.4]]:[[x-1.4,y-1],[x+1,y-.8],[x+4.6,y-.2]],u => 1.7-u*.8,R,null,d); if(hot>.3){ b.line(x-1,y+(lift?2:0),x+(lift?-2:4),y+(lift?4:0),S[near?1:0]); if(near&&hot>.55) b.line(x,y+(lift?2:0),x+(lift?-1:3),y+(lift?3:0),S[2]); } b.line(x-1,y-3,x-4-flow*3,y-3+Math.sin(t*12)*1.4,LINEN[near?3:2]); };
  leg(B,false); { const [ex,ey,h] = joint(sh,hf,7,7.4,-1); tube(b,[sh,[ex,ey]],u => 1.9-u*.4,HIDE.slice(0,3)); tube(b,[[ex,ey],h],u => 1.6-u*.3,['#1a1c22','#3a3c3c','#5e6054'],(x,y,v,u) => (u*7|0)&1?v-.2:v); b.ell(h[0],h[1],1.6,1.5,HIDE[3]); }
  /* μανδύας: τρεις σειρές φτερά, οι μακρινές πρώτα */
  const cloak = (n,L,W,R,add,dx,dy,o) => { for(let i=0;i<n;i++){ const u = i/(n-1), wv = Math.sin(t*(6+Math.abs(flow)*9)-u*2.2+o)*(.09+Math.abs(flow)*.07); let a; if(flow<0) a = 1.75-(.35+u*1.0)*-flow*1.6-u*.1; else a = back+(1-Math.min(1,flow))*(-.38+u*.85-.42)+(u-.5)*(.5+.25*flow)+wv; const l = L*(.8+hash(i,o|0)*.35)*(flow>.8?1.12:1); let x = sh[0]+dx+(u-.5)*-3, y = sh[1]+dy+u*3*(1-flow*.4); plume(b,x,y,a,Math.min(l,a>.5&&a<2.6?Math.max(6,(-1-y)/Math.max(.35,Math.sin(a))):l),W,R,add+(.5-u)*.12,(flow>.5?-.16:.12)+wv*1.4); } };
  cloak(7,31,3.2,PLUD,.06,-2,1,1); cloak(6,25,2.9,PLUM,-.2,-2,0,4);
  /* κορμός */
  leg(A,true);
  tube(b,[[hip[0],hip[1]+1],[(hip[0]+sh[0])/2+1,(hip[1]+sh[1])/2],[sh[0]+.6,sh[1]]],u => 3.5+Math.sin(u*2.6)*1.1,HIDE,(x,y,v,u) => u>.3&&((u*8|0)&1)?[v+.05,LINEN.slice(0,4)]:v+.02,.04);
  for(let i=0;i<5;i++){ const u = i/4; plume(b,hip[0]-3+u*6.5,hip[1]-1,1.75-u*.5+flow*.55+Math.sin(t*9+i)*.09,5.5+hash(i,3)*3,1.9,PLUM,-.06+u*.1,.1); } b.line(hip[0]-3.6,hip[1]-1.4,hip[0]+4,hip[1]-.8,'#e8c06a',2); b.rect(hip[0]+1,hip[1]-2,2,3,'#fff3b0');
  /* φτερωτοί ώμοι */
  cloak(5,16,2.7,PLUM,.04,-1,-1,7); cloak(4,9.5,2.4,PLUM,.16,.6,-1.6,9);
  /* χορτάρι στον ποδόγυρο */
  for(let i=0;i<4;i++) b.line(hip[0]-3+i*2,hip[1]+6,hip[0]-4+i*2-flow*2,hip[1]+9-(i&1),i&1?'#b8e268':'#74ae46');
  /* κεφάλι */
  const H = [neck[0]+1,neck[1]-3]; press_(b,linHead(tilt),H[0],H[1]); for(let i=0;i<4;i++) orb(b,neck[0]-3+i*2.3,neck[1]+3+(i&1)*.6,2.1,1.8,LINEN,null,.02); const shut = st==='tired'||(t%3.1<.1&&st==='walk'); for(const i of [0,1]){ const [x,y] = linEye(tilt,i), X = H[0]+x, Y = H[1]+y; if(shut) b.line(X-1,Y+1,X+1,Y+1,S[1]); else { b.ell(X,Y,i?1.2:2,i?1.6:2.2,S[1]); b.rect(X-(i?0:.6),Y-1,i?1:2,2,S[3]); if(i===0&&hot>.7) for(let k=1;k<9;k++) b.px(X-2-k,Y-.5-k*.12+Math.sin(t*20+k)*.6,S[k<4?2:k<7?1:0]); } }
  /* κοντινό χέρι και η λάμα: ένα ατσάλινο φτερό */
  { const [ex,ey,h] = joint(sh,hn,7.2,7.6,-1), dx = Math.cos(ba), dy = Math.sin(ba); const dirt = st==='tired'; const L = dirt?Math.min(25,(1-h[1])/Math.max(.3,dy)):27;
    plume(b,h[0]+dx*3,h[1]+dy*3,ba,L,2.5,STEEL,.08,st==='slash'?-.22:.1); b.line(h[0]-dx*4,h[1]-dy*4,h[0]+dx*3,h[1]+dy*3,'#7a4a2a',2); b.line(h[0]+dx*3-dy*3,h[1]+dy*3+dx*3,h[0]+dx*3+dy*3,h[1]+dy*3-dx*3,'#e8c06a',2); b.line(h[0]-dx*4,h[1]-dy*4,h[0]-dx*5-3-flow*3,h[1]-dy*5+3,PLUM[5]);
    tube(b,[sh,[ex,ey]],u => 2.3-u*.4,PLUM,null,-.08); tube(b,[[ex,ey],h],u => 1.9-u*.3,LINEN,(x,y,v,u) => (u*7|0)&1?v-.22:v); b.ell(h[0],h[1],1.9,1.8,HIDE[3]); b.px(h[0],h[1]-1,LINEN[4]);
    if(glint){ const X = h[0]+dx*28, Y = h[1]+dy*28, r = 2+Math.round((Math.sin(t*24)+1)*1.6); b.line(X-r,Y,X+r,Y,S[2]); b.line(X,Y-r,X,Y+r,S[2]); b.rect(X-.5,Y-.5,2,2,S[3]); } }
  /* ανάσα */
  if(st==='tired'){ const q = (t*1.2)%1; for(let i=0;i<4;i++) b.rect(neck[0]+17+q*8+i*2,neck[1]+3-q*5-(i&1)*2,i<2?2:1,1,q<.6?'#dcefe8':'#84a8b0'); }
  if(st==='skid'&&f.tm<.36) for(let i=0;i<9;i++){ const q = (t*4+i*.21)%1; b.rect(A[0]+2+q*17,-1-q*(4+i%4*3),q<.4?2:1,q<.4?2:1,i&1?S[2]:'#dcefe8'); }
  /* εκκίνηση: το πάτωμα ανάβει κάτω από τα πόδια */
  if(st==='ready') for(let i=0;i<8;i++){ const q = (t*3+i*.13)%1; b.rect(B[0]-2-q*20,-1-q*q*9-(i%3),q<.5?2:1,q<.5?2:1,S[q<.3?3:q<.6?2:1]); }
  /* έφοδος: ο αέρας σκίζεται μπροστά της */
  if(st==='dash'){ const cx = neck[0]+8, cy = neck[1]+4; for(let k=0;k<3;k++){ const r = 11+k*3.4+Math.sin(t*50+k)*.8; for(let a=-1.25+k*.14;a<1.25-k*.14;a+=.05){ const X = cx+Math.cos(a)*r-Math.abs(a)*k*5+4, Y = cy+Math.sin(a)*r*.95; if(k<2||(a*20|0)&1) b.rect(X,Y,k?1:2,1,S[k===0?(Math.abs(a)<.6?3:2):k===1?2:1]); } } for(let i=0;i<7;i++){ const y = -4-i*4.4, l = 13+hash(i,Math.floor(t*15))*26, x = -20-hash(i+3,Math.floor(t*15))*22; b.line(x,y,x-l,y,S[i%3?1:2]); } }
  plume.floor = 1e9;
  /* σπαθιά: τόξο από φτερά φωτός, όσο φτάνει το χτύπημα */
  if(st==='slash'&&f.tm<.24){ const q = f.tm/.24, cx = 2, cy = -17, a0 = -1.75+ease(q*1.5)*1.1, a1 = -1.3+ease(q*2.6)*2.35; for(let a=a0;a<a1;a+=.018){ const u = (a-a0)/(a1-a0), R = 40, th = Math.pow(Math.sin(Math.PI*Math.min(1,u*.93+.05)),.8)*13*(1-q*.72); for(let r=R-th;r<=R;r+=.7){ const k = (R-r)/th, X = cx+Math.cos(a)*r, Y = Math.min(0,cy+Math.sin(a)*r*.62); if(k>.72&&((a*46|0)%3)) continue; b.px(X,Y,k<.22?'#ffffff':k<.42?(f.rage?'#ffe0c0':'#f0ffc0'):k<.72?S[2]:S[1]); } } const X = cx+Math.cos(a1)*40, Y = Math.min(0,cy+Math.sin(a1)*25); for(let i=0;i<4;i++) plume(b,cx+Math.cos(a1-.3-i*.32)*36,Math.min(-1,cy+Math.sin(a1-.3-i*.32)*23),a1-.6-i*.32,8,1.3,f.rage?RUNH:RUNG,.2); if(q<.6){ b.line(X-4,Y,X+4,Y,'#ffffff'); b.line(X,Y-4,X,Y+4,'#ffffff'); } }
};
/* --- φτερά που της πέφτουν και κατεβαίνουν αργά --- */
/* τα είδωλα της φόρας μένουν πίσω της, όχι πάνω της */
let quills = [], wake = []; const quillArt = (k,c) => sprite('quill'+k+c,16,16,8,8,b => { const a = k*.4, R = c?RUNH:PLUM.slice(2), n = R.length-1, dx = Math.cos(a), dy = Math.sin(a); for(let i=-4;i<=4;i+=.5){ const w = i<-2.6?.3:i>3?.5:1.15, y = i*i*.05, X = dx*i-dy*y, Y = dy*i+dx*y; b.px(X-dy*w,Y+dx*w,R[1]); if(w>.5) b.px(X+dy*w,Y-dx*w,R[Math.min(n,2)]); b.px(X,Y,R[i<-2.6?n-1:Math.min(n,3)]); } });
const shed = (b,n,s=1) => { for(let i=0;i<n&&quills.length<26;i++) quills.push({x:b.x-b.dir*rand(0,16),y:b.y-rand(8,34),vx:(-b.dir*rand(20,90)+rand(-40,40))*s,vy:-rand(20,120)*s,l:rand(1,2.1),p:rand(0,6),F:b.F,c:b.rage&&Math.random()<.4?1:0}); };
{ const L0 = lordStep; lordStep = dt => { L0(dt); const b = bosses.find(b => b.kind==='runner'); if(b){ if(b.st!==b.lst){ if(b.st==='dash') shed(b,4,1.4); else if(b.lst==='leap') shed(b,5,1.2); else if(b.st==='slash') shed(b,2); b.lst = b.st; } if(b.flash>0&&!b.lfl) shed(b,3); b.lfl = b.flash>0; if(Math.random()<dt*(b.st==='dash'?14:b.st==='sleep'?3:.8)) shed(b,1,.6); }
  for(const o of ghosts) if(o.boss&&WAKES[o.boss.kind]){ const e = wake[wake.length-1]; o.l0 = o.l = o.boss.kind==='wolf'?.17:o.l; if(e&&e.boss===o.boss&&Math.abs(e.x-o.x)<10&&e.f===o.f) o.drop = 1; else wake.push(o); } if(wake.length){ ghosts = ghosts.filter(o => !o.drop&&!wake.includes(o)); for(const o of wake) o.l -= dt; wake = wake.filter(o => o.l>0); }
  for(const q of quills){ q.l -= dt; if(q.y<q.F-2){ q.vx += (-q.vx*1.8+Math.sin(t*4+q.p)*60)*dt; q.vy += (26-q.vy)*3*dt; q.x += q.vx*dt; q.y += q.vy*dt; } } if(quills.length) quills = quills.filter(q => q.l>0); };
  const D0 = runnerDraw; runnerDraw = vis => { D0(vis); for(const o of wake){ if(!o.c){ const S = drawBoss(o.boss); o.c = mk(S.width,S.height); const z = o.c.getContext('2d'); z.drawImage(S,0,0); z.globalCompositeOperation = 'source-in'; z.fillStyle = WAKES[o.boss.kind][o.boss.rage?1:0]; z.fillRect(0,0,S.width,S.height); } if(Math.abs(o.x-o.boss.x)<6&&o.boss.st!=='sleep') continue; g.globalAlpha = .55*o.l/o.l0; blit(o.c,o.x,o.y,76,100,o.f<0); } g.globalAlpha = 1; for(const q of quills) if(vis(q.x,q.y)){ if(q.l<.35&&(q.l*30|0)&1) continue; const r = q.y<q.F-2?Math.round(Math.sin(t*4+q.p)*2+q.p)&7:0; blit(quillArt(r,q.c),q.x,q.y,8,8); } }; }
