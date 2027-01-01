/* ============ Η ΓΙΑΓΙΑ ============ ίδιο φως με όλους τους άλλους: όγκοι αντί για επίπεδα χρώματα.
   Τα πόδια, τα χέρια και η παντόφλα πάνε ακριβώς εκεί που λέει η στάση του παιχνιδιού. */
const YH = {dress:R5('#1e1a30','#38304e','#564a78','#7c6ca4','#a898d4'),apron:R5('#c09c90','#e8d0c0','#fff0e0','#fffaf2','#ffffff'),hair:R5('#8c8ca8','#b8b8d0','#dcdcec','#f4f4fc','#ffffff'),stock:R5('#a08c7c','#ccb8a4','#ecdcc8','#fbf2e6','#ffffff'),up:null}, yScarfR = new Map();
const scarfR = c => { const k = c.join(); let r = yScarfR.get(k); if(!r) yScarfR.set(k,r = [yMix(c[2],'#1a0c1c',.4),c[2],yMix(c[2],c[1],.55),c[1],c[0]]); return r; };
let ySlipH = (b,x,y,a,fire) => { const q = P2(x,y,a), F = Math.cos(a)<-.01?-1:1, R = fire?R5('#a03818','#e0701c','#ffb03a','#ffe070','#fffbe0'):YR.pink; tube(b,[q(-2,1*F),q(7,1.2*F),q(15,1*F)],() => 1.3,R,null,-.3); tube(b,[q(5,-1*F),q(9.5,-3*F),q(14,-1*F)],u => 1.7+Math.sin(u*3.14)*1.6,R,null,.1); orb(b,...q(10,-6.4*F),2.4,2.4,YR.white,null,.2); if(fire) for(let i=0;i<5;i++){ const s = q(2+i*3,(-3-hash(i,Math.floor(t*12))*6)*F); b.rect(s[0],s[1],2,2,i&1?'#ffe070':'#ff7a3a'); } };
const yDressR = new Map(), yDress = H => { if(H.id==='red') return YH.dress; let r = yDressR.get(H.id); if(!r){ const g_ = H.g; yDressR.set(H.id,r = [yMix(g_[2],'#181430',.55),yMix(g_[2],'#181430',.2),yMix(g_[2],g_[1],.5),g_[1],yMix(g_[1],g_[0],.6)]); } return r; };
const heroOld = heroSprite, heroKept = new Map();
heroSprite = function(s){ /* ίδια στάση, ίδια εικόνα: δεν ξαναζωγραφίζεται */
  const H = hoodNow(), key = [H.id,s.lean,s.crouch,s.f1,s.f2,s.hand,(s.ang||0).toFixed(2),s.cx,s.cy,s.tx,s.ty,s.blink?1:0,s.noBlade?1:0,save.claws?1:0,save.sword||0,s.arm,biteN,s.fire?Math.floor(t*12):0,s.flash?1:0,H.form?Math.floor(t*6):0,s.arm&&s.arm!=='blade'?Math.floor(t*20):0,(s.scarf||[]).slice(0,7).map(q => Math.round(q[0])+','+Math.round(q[1])).join(';')].map(v => Array.isArray(v)?v.map(Math.round).join():typeof v==='number'?Math.round(v*2)/2:v).join('|'); const was = heroKept.get(key); if(was){ heroKept.delete(key); heroKept.set(key,was); return was; }
  const b = heroPix.clear(), R = scarfR(H.c), G_ = H.g, DR = yDress(H), l = s.lean||0, c = Math.max(-1,s.crouch||0), up = y => y+c, sc = s.scarf||[], sw = Math.max(-4,Math.min(3,(s.cx||0)*.45)), lift = Math.min(0,(s.cy||0)*.4), pf = plume.floor; plume.floor = 1e9;
  const leg = (f,x,far) => { const kx = (x+f[0])/2+1, ky = (-7+c+f[1])/2; tube(b,[[x,-8+c],[kx,ky],[f[0],f[1]-2]],u => 1.7-u*.2,YH.stock,null,far?-.34:.0); const bare = false; orb(b,f[0]+1,f[1]-1.2,3.6,1.7,bare?YH.stock:YR.pink,null,far?-.3:.04); if(!bare) b.rect(f[0]+1,f[1]-3,2,2,far?'#dce2f6':'#ffffff'); };
  for(let i=Math.min(6,sc.length-1);i>0;i--) tube(b,[[sc[i][0]-1,sc[i][1]-7+i*.5],[sc[i-1][0]-1,sc[i-1][1]-7+i*.5]],() => i>3?.9:1.5,R,null,i%2?0:-.12);
  leg(s.f2,-2,true);
  for(const [i,C,F] of [[0,YR.blue,YR.red],[1,YR.red,YR.gold]]){ const X = -9+l*.5+sw*.3, Y = up(-10-i*6); orb(b,X,Y,4.6,3,YR.sea,null,.3); b.rect(X-3,Y-1,6,2,F[2]); b.rect(X-3,Y-1,6,1,F[3]); tube(b,[[X-4.6,Y-3],[X+4.8,Y-3]],() => 1.2,C); b.px(X-3,Y,'#ffffff'); }
  /* φόρεμα και ποδιά */
  form(b,[[-5+l,up(-21)],[5+l,up(-21)],[7+l*.6,up(-13)],[8.6+sw,up(-5)+lift*.5],[-8.6+sw,up(-5)+lift],[-7+l*.4,up(-13)]],DR,5,(x,y,v) => hash((x+90)>>1,(y+90)>>1)>.88?v+.22:v,.04);
  form(b,[[1+l,up(-19)],[5.4+l,up(-19)],[7.4+l*.5,up(-13)],[8.6+sw,up(-7)+lift*.4],[0+sw,up(-7)+lift*.4],[0+l*.5,up(-13)]],YH.apron,2,null,.06); for(const [x,y] of [[3,-16],[5,-12],[2,-10],[6,-9]]){ const X = x+l*.5+(y>-11?sw*.5:0); b.px(X,up(y),'#e8452c'); b.px(X+1,up(y),'#4a9a3c'); } tube(b,[[-6+l*.5,up(-13.6)],[6+l*.5,up(-13.4)]],() => .8,YH.apron,null,-.3);
  leg(s.f1,2,false);
  /* κεφάλι */ const hx = l*1.2+1, hy = c-26+(s.ty||0)*.3;
  orb(b,hx-1.5,hy,8,8,R); for(const [x,y] of [[-6,-3],[-3,-6],[-7,2],[-5,5],[1,-7]]){ b.px(hx+x,hy+y,G_[1]); b.px(hx+x+1,hy+y,G_[0]); }
  orb(b,hx+2.5,hy+1,6,6,YR.skin,null,.06); tube(b,[[hx-2,hy-4],[hx+3,hy-5],[hx+6.6,hy-3.4]],() => 1.2,YH.hair); b.rect(hx-2,hy+2,3,2,'#f48a7c'); form(b,[[hx-5,hy+5],[hx+3,hy+6.4],[hx-1,hy+10]],R,1.4);
  for(const x of [hx+1,hx+7]){ for(let a=0;a<6.3;a+=.34) b.px(x+Math.cos(a)*2.7,hy+Math.sin(a)*2.7,'#a8641e'); b.ell(x,hy,1.8,1.8,s.fire?'#ffe9a0':'#e8faff'); if(s.blink) b.rect(x-1,hy,3,1,'#24182c'); else { b.rect(x,hy-1,2,2,'#24182c'); b.px(x-1,hy-1,'#ffffff'); } } orb(b,hx+9.6,hy+2,2.5,2,YR.skin,null,.16); b.rect(hx+4,hy+5,3,1,'#8a3a2c');
  if(typeof yHat==='function') yHat(b,H,hx,hy,s,R);
  const [ax,ay] = s.hand, a = s.ang, ca = Math.cos(a), sa = Math.sin(a); if(!s.noBlade&&!(s.arm&&s.arm!=='blade'&&armDraw(b,s,ax,ay,ca,sa))) ySlipH(b,ax,ay,a,s.fire);
  tube(b,[[-3+l,up(-18)],[(-3+l+ax)/2-.6,(up(-18)+ay)/2+1.4],[ax,ay]],u => 2-u*.4,DR,null,.16); orb(b,ax,ay,2,2,save.claws?YR.gold:YR.skin,null,.12);
  plume.floor = pf; yLone(b); b.outline('#22101c'); yHeal(b); if(s.flash) b.flat('#ffffff'); const k = b.done(), o = mk(k.width,k.height); o.getContext('2d').drawImage(k,0,0); heroKept.set(key,o); if(heroKept.size>90) heroKept.delete(heroKept.keys().next().value); return o; };
