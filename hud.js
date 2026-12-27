/* ============ ΣΤΟΛΙΔΙΑ ΤΗΣ ΟΘΟΝΗΣ: μετάλλια, κεριά ζωής, σπαθί της φωτιάς, μπάρα του boss ============ */
const GOLDR = ['#fff3c0','#e8b858','#b07a30','#6a431e','#38220f'];
/* μετάλλιο: χρυσό στεφάνι με φως από πάνω αριστερά, σκούρο γυαλί που ανάβει από κάτω. C: [βάθος, μέση, λάμψη, πετράδι] */
function medal(b,R,C,on,dy=0,gold=GOLDR){
  for(let y=-R;y<=R;y++) for(let x=-R;x<=R;x++){ const d=Math.hypot(x,y); if(d>R+.2) continue; let c; const l=(-x*.62-y*.78)/(d||1);
    if(d>R-1){ c=gold[4]; } else if(d>R-3){ const q=l*1.9+2.0+(d>R-2?.35:-.35); c=gold[q>3?0:q>2.1?1:q>1?2:3]; } else if(d>R-4){ c='#08070d'; }
    else { const r=R-4, k=(y+r)/(2*r)*.95+(1-d/r)*.18+(on?.42:0)+(bay(x+64,y+64)-.5)*.3; c=k>.98?C[2]:k>.55?C[1]:k>.24?C[0]:'#120e18'; if(!on&&d>r-1.6&&d<=r-.4&&l>.8) c=C[2]; }
    b.px(x,y+dy,c); }
  for(const [x,y] of [[0,-1],[1,0],[0,1],[-1,0]]){ const X=x*(R-1.5), Y=y*(R-1.5)+dy; b.rect(X-1.5,Y-1.5,4,4,gold[4]); b.rect(X-.5,Y-.5,2,2,y<0?C[3]:gold[1]); if(y<0) b.px(X-.5,Y-.5,'#ffffff'); }
}
const BTNC = {jump:['#171a3a','#2f3670','#6a78c0','#c8d0ff'],attack:['#1a2c3a','#33505f','#6f98a8','#d5f0ff'],dash:['#14301e','#2c5a34','#64a052','#c8f08a'],spark:['#46200c','#8a4418','#e08a34','#ffe08a'],heal:['#3a1230','#74285a','#c85a94','#ffc0e0'],off:['#1c1a24','#2c2a36','#403c4c','#6a6478']};
const DIMR = ['#8a8694','#6a6676','#4c4858','#322f3c','#1a1822'];
/* εικονίδια: μικρές ζωγραφιές, όχι σύμβολα */
const BICON = {
  jump(b,s,y){ const T=y-s, w=s-1, H=w+1, D='#0d1030';
    const row=k=>k<H?Math.min(w,k):k<H+2?w-2-(k-H)*2:Math.max(2,3-((k-H-2)>>2)), N=2*s-1;
    for(let k=-1;k<=N;k++) for(let x=-w-1;x<=w+1;x++){ let near=false; for(let a=-1;a<=1;a++) for(let c=-1;c<=1;c++){ const q=k+a; if(q>=0&&q<N&&Math.abs(x+c)<=row(q)) near=true; } if(near) b.px(x,T+k,D); }
    for(let k=0;k<N;k++){ const h=row(k); for(let x=-h;x<=h;x++){ const e=h-Math.abs(x), under=k+1>=N||Math.abs(x)>row(k+1); let c=x<0?'#ffd868':x===0?'#ffe9a0':'#e8a03c'; if(e===0) c=x<=0?'#fffbe0':'#c4782a'; if(under) c=x<0?'#c9822a':'#8a4a1e'; b.px(x,T+k,c); } }
    for(const [x,q,l] of [[-w+1,3,4],[w-1,2,4],[-w+3,6,2],[w-3,5,3]]){ b.rect(x,y+q,1,l,'#c8d0ff'); b.px(x,y+q+l,'#6a78c0'); } },
  attack(b,s,y){ const L=s; b.line(-L+4,y+L-4,L-1,y-L+1,'#5f7f8c',4); b.line(-L+4,y+L-5,L-1,y-L,'#d5e6ea',2); b.line(-L+5,y+L-6,L-1,y-L,'#ffffff'); b.px(L,y-L,'#ffffff'); b.line(-L+1,y+L-8,-L+8,y+L-1,'#6a431e',3); b.line(-L+1,y+L-9,-L+7,y+L-3,'#ffd070',2); b.line(-L+3,y+L-3,-L,y+L,'#8f1b2b',2); b.rect(-L-1,y+L-1,3,3,'#e8b858'); b.px(-L-1,y+L-1,'#fff3c0'); },
  dash(b,s,y){ for(const [oy,x0,x1] of [[-5,-s,1],[-1,-s-1,-1],[3,-s+1,0],[6,-s+4,2]]){ b.line(x0,y+oy,x1,y+oy,'#64a052',1); b.line(x0+3,y+oy,x1,y+oy,'#c8f08a',1); } b.poly([[-4,y-7],[2,y-7],[s+1,y],[2,y+7],[-4,y+7],[1,y]],'#3f7a3a'); b.poly([[-3,y-6],[2,y-6],[s,y],[3,y]],'#c8f08a'); b.poly([[3,y],[s,y],[2,y+6],[-2,y+6]],'#7fbf5a'); b.line(1,y-5,s-2,y-1,'#ffffff'); },
  spark(b,s,y){ b.poly([[-s+1,y+s-1],[-s+3,y+1],[-1,y-5],[3,y-1],[1,y+4],[-3,y+s-2]],'#d8322f'); b.poly([[-s+4,y+s-4],[-3,y],[1,y-4],[4,y],[0,y+4]],'#ff8a3c'); b.ell(2,y-2,4.4,4.4,'#ff8a3c'); b.ell(2,y-2,3.2,3.2,'#ffd060'); b.ell(3,y-3,1.7,1.7,'#ffffff'); for(const [x,q] of [[-s+2,-3],[-3,-s+2],[s-1,3],[4,s-3]]) b.px(x,y+q,'#ffe08a'); },
  heal(b,s,y,dim){ const f=dim?['#4c4858','#6a6676','#8a8694']:['#ff7a4a','#ffd060','#ffffff']; b.poly([[0,y-s-1],[3,y-4],[4,y-1],[2,y+2],[-2,y+2],[-4,y-1],[-2,y-4]],f[0]); b.poly([[0,y-5],[2,y-1],[1,y+2],[-1,y+2],[-2,y-1]],f[1]); b.rect(0,y-1,1,2,f[2]); const h=dim?['#6a6676','#4c4858']:['#ffe8d8','#d8a890']; for(const k of [-1,1]){ b.poly([[k*(s-1),y-2],[k*(s-3),y-1],[k*5,y+3],[k*1,y+4],[k*1,y+7],[k*5,y+6],[k*(s-1),y+2]],h[0]); b.line(k*(s-1),y+1,k*4,y+6,h[1]); b.px(k*3,y+3,h[1]); } }
};
const btnArt = (n,R,on,dim) => sprite('btn'+n+R+on+dim,R*2+10,R*2+12,R+5,R+5,b => { const dy=on?2:0, C=dim?BTNC.off:BTNC[n]; if(!on){ b.ell(0,2.5,R,R,'#07060b'); } medal(b,R,C,on,dy,dim?DIMR:GOLDR); const s=Math.max(6,Math.round((R-4)*.78)); BICON[n](b,s,dy,dim); });
function drawPad(k,X){ if(scene) return;
  const jr=X(JR), hx0=joy?joy.ox:joyHome[0], hy0=joy?joy.oy:joyHome[1], ox=X(hx0), oy=X(hy0), a=.8, act=!!joy;
  u.globalAlpha=a*(act?1:.86); u.drawImage(sprite('joybase'+jr,jr*2+8,jr*2+8,jr+4,jr+4,b=>{
    for(let y=-jr;y<=jr;y++) for(let x=-jr;x<=jr;x++){ const d=Math.hypot(x,y); if(d>jr+.2) continue; const l=(-x*.62-y*.78)/(d||1); let c=null; if(d>jr-1) c=GOLDR[4]; else if(d>jr-3){ const q=l*1.8+1.7; c=GOLDR[q>3?0:q>2.1?1:q>1?2:3]; } else if(d>jr-4) c='#08070d'; else { const v=.2+.35*(1-d/jr)+(bay(x+64,y+64)-.5)*.35; c=v>.42?'#2c2436':v>.2?'#1c1724':'#120e18'; if(d>jr-8&&d<jr-7) c='#3a3046'; } if(c) b.px(x,y,c); }
    for(const [x,y] of [[-1,0],[1,0],[0,-1],[0,1]]){ for(let i=0;i<4;i++) for(let j=-i;j<=i;j++) b.px(x*(jr-6-i)+(y?j:0),y*(jr-6-i)+(x?j:0),i===3?'#8a5a24':i?'#e8b858':'#fff3c0'); }
    for(let q=0;q<4;q++){ const A=Math.PI/4+q*Math.PI/2, X0=Math.cos(A)*(jr-1.5), Y0=Math.sin(A)*(jr-1.5); b.rect(X0-1.5,Y0-1.5,4,4,GOLDR[4]); b.rect(X0-.5,Y0-.5,2,2,'#d8322f'); b.px(X0-.5,Y0-.5,'#ffb0a0'); }
  }),ox-jr-4,oy-jr-4);
  if(act){ for(const [n,x,y] of [['left',-1,0],['right',1,0],['up',0,-1],['down',0,1]]) if(held[n]){ u.globalAlpha=a*.9; u.drawImage(sprite('joyhi'+n+jr,14,14,7,7,b=>{ for(let i=0;i<5;i++) for(let j=-i;j<=i;j++) b.px(-x*i+x*2+(y?j:0),-y*i+y*2+(x?j:0),i<2?'#ffffff':'#ffe08a'); }),ox+x*(jr-7)-7,oy+y*(jr-7)-7); } }
  /* σφραγίδα από κόκκινο βουλοκέρι με μισοφέγγαρο */
  const kn=X(19); u.globalAlpha=a; u.drawImage(sprite('joyknob'+kn+act,kn*2+8,kn*2+10,kn+4,kn+4,b=>{ if(!act) b.ell(0,2,kn,kn,'#07060b'); for(let y=-kn-1;y<=kn+1;y++) for(let x=-kn-1;x<=kn+1;x++){ const d=Math.hypot(x,y), w=kn+Math.sin(Math.atan2(y,x)*7)*.7; if(d>w) continue; const l=(-x*.62-y*.78)/(d||1); b.px(x,y,d>w-2?(l>.55?'#ff9a80':l>-.1?'#d8322f':'#741424'):d>w-3?'#741424':(bay(x+64,y+64)>.5+l*.4?'#a8222c':'#c42a30')); } const r=kn*.55; for(let y=-r;y<=r;y++) for(let x=-r;x<=r;x++) if(x*x+y*y<=r*r&&(x-r*.55)**2+(y+r*.15)**2>r*r*.72) b.px(x,y,x<-r*.45?'#fff3c0':'#ffc84a'); }),(joy?X(joy.x):ox)-kn-4,(joy?X(joy.y):oy)-kn-4);
  for(const n in btns){ if(n==='dash'&&!save.dash||n==='spark'&&!spells().length||n==='swap'&&!swapOn()) continue; const [x,y,r]=btns[n], R=X(r), on=!!held[n], can=n==='heal'?p.hp<maxHp()&&healFire()>=healCost():n==='spark'?p.fire>=spellCost():true;
    if(n==='heal'&&can&&!on){ const q=t*1.3%1, e=R+1+Math.round(q*5); u.globalAlpha=a*(1-q)*.9; u.drawImage(sprite('btnring'+e,e*2+4,e*2+4,e+2,e+2,b=>{ for(let k=0;k<240;k++){ const A=k/240*6.283; b.px(Math.cos(A)*e,Math.sin(A)*e,'#ffc0e0'); } }),X(x)-e-2,X(y)-e-2); }
    u.globalAlpha=can?a:a*.75; u.drawImage(n==='swap'?btnArt('swap'+nextArm(),R,on,!can):btnArt(n==='spark'?spellBtn():armBtn(n),R,on,!can),X(x)-R-5,X(y)-R-5); }
  u.globalAlpha=1;
}

/* --- ζωή: κεράκια σε μπρούντζινα πιατάκια --- */
const candleArt = (on,f) => sprite('life'+on+f,17,26,8,18,b => {
  b.rect(-4,3,9,1,'#e8b858'); b.rect(-5,2,11,1,'#fff3c0'); b.rect(-3,4,7,1,'#8a5a24'); b.rect(-1,5,3,1,'#6a431e');
  if(on){ b.rect(-2,-2,5,4,'#ecc888'); b.rect(-2,-2,1,4,'#fff3cf'); b.rect(2,-1,1,3,'#b98a55'); b.px(3,0,'#ecc888'); const w=[0,1,0,-1][f], h=[0,1,1,0][f];
    b.poly([[w+.5,-15-h],[3+w*.5,-10],[4.5,-6],[3,-2],[-2,-2],[-3.5,-6],[-2+w*.5,-10]],'#d8322f'); b.poly([[w+.5,-12-h],[2.6,-8],[3.4,-5],[2,-2],[-1,-2],[-2.4,-5],[-1.5,-8]],'#ff8a3c'); b.poly([[.5,-9],[2,-6],[2,-3],[0,-2],[-1,-3],[-1,-6]],'#ffd868'); b.rect(0,-5,1,3,'#ffffff'); }
  else { b.rect(-2,0,5,2,'#6a5a54'); b.rect(-2,0,1,2,'#8a7a70'); b.rect(0,-3,1,3,'#2a2028'); }
});
const smokeAt = (x,y,i) => { const a=(t*.45+i*.37)%1; if((t*.45+i*.37)%3>1) return; u.globalAlpha=.4*(1-a); u.fillStyle='#a8a0b0'; u.fillRect(Math.round(x+Math.sin(a*6+i)*1.5),Math.round(y-a*9),1,2); u.globalAlpha=1; };
/* πορτρέτο: η κουκούλα, που αντιδρά */
const faceArt = m => sprite('face'+m+hoodNow().id,32,32,15,15,b => { const R=13; medal(b,R,m==='hurt'?['#5a1420','#a8222c','#ff8a6a','#ffffff']:m==='warm'?['#4a2410','#a8602a','#ffd060','#ffe08a']:['#141c2c','#20304a','#48648a','#d8322f'],false); if(hoodNow().form){ headIn(b,R-3,m==='shut'||m==='warm'); return; } b.poly([[-7,6],[-7,-1],[-5,-6],[0,-9],[5,-7],[7,-2],[7,6],[3,8],[-4,8]],hoodNow().c[1]); b.poly([[-7,6],[-7,-1],[-5,-6],[-3,-6],[-4,0],[-3,8]],hoodNow().c[2]); b.line(-4,-6,1,-8,hoodNow().c[0]); b.line(1,-8,5,-6,hoodNow().c[0]); b.ell(2,0,4.6,4.8,'#140c14'); if(m==='warm'||m==='shut') b.rect(1,0,4,1,'#ffe08a'); else { b.rect(2,-2,3,4,m==='hurt'?'#ff4a2a':'#ffc84a'); b.rect(3,-2,1,3,'#fff6d0'); } b.line(-5,7,6,7,hoodNow().g[1]); b.line(-4,8,4,8,hoodNow().g[2]); });
/* η φωτιά: μια λεπίδα που πυρώνει */
const HOTC = [['#ff9a7a','#d8322f','#8f1b2b'],['#ffd868','#ff8a3c','#c4501e'],['#ffffff','#ffd060','#ff8a3c']];
function bladeDraw(x,y){
  const N=fireMax(), S=6, L=N*S, hc=healCost(), full=p.fire>=N, lost=p.lost>0; if(lost) x+=Math.round(Math.sin(t*70)*1.5);
  u.drawImage(sprite('blade'+L,L+26,16,12,8,b=>{ b.rect(-7,-1,6,3,'#5a2a30'); for(let i=0;i<3;i++) b.rect(-6+i*2,-1,1,3,'#8f4a48'); b.rect(-9,-2,3,5,'#b07a30'); b.rect(-9,-2,2,2,'#fff3c0'); b.rect(-1,-5,3,11,'#b07a30'); b.rect(-1,-5,1,10,'#fff3c0'); b.rect(0,-5,1,10,'#e8b858'); b.rect(-2,-6,3,2,'#e8b858'); b.rect(-2,5,3,2,'#8a5a24');
    b.rect(2,-3,L+1,7,'#4a5a68'); b.rect(2,-3,L+1,1,'#a8c0cc'); b.rect(2,-2,L+1,1,'#6f8896'); b.rect(2,3,L+1,1,'#26323c'); b.rect(2,0,L,1,'#33424e'); b.poly([[L+2,-3],[L+10,0],[L+2,4]],'#6f8896'); b.line(L+2,-3,L+9,0,'#d5e6ea'); }),x-12,y-8);
  for(let i=0;i<N;i++){ if(i>=p.fire) continue; const pale=i>=healFire(), hot=i<Math.floor(healFire()/hc)*hc, use=p.mend>.16&&i>=p.fire-hc, fl=(full||use)&&Math.floor(t*(use?18:9)-i*.8)%4===0, c=lost?['#8a8694','#6a6676','#4c4858']:pale?(fl?['#ffffff','#d8c8ff','#a88cff']:['#cdbcff','#8468e0','#4a34a0']):HOTC[fl?2:hot?1:0], X0=x+2+i*S; u.fillStyle=c[1]; u.fillRect(X0,y-3,S,7); u.fillStyle=c[0]; u.fillRect(X0,y-3,S,2); u.fillStyle=c[2]; u.fillRect(X0,y+3,S,1); u.fillRect(X0,y,S,1); }
  if(full&&!lost){ u.fillStyle='#ffd060'; u.fillRect(x+2+L,y-2,3,5); u.fillRect(x+5+L,y-1,3,2); u.fillStyle='#ffffff'; u.fillRect(x+2+L,y-1,4,1); }
  for(let i=hc;i<N;i+=hc){ u.fillStyle='#0a0c14'; u.fillRect(x+1+i*S,y-3,1,7); u.fillStyle='#e8b858'; u.fillRect(x+1+i*S,y-5,1,2); u.fillRect(x+1+i*S,y+5,1,1); }
  if(healFire()>=hc&&!lost) for(let i=0;i<healFire();i++){ const h=1+Math.round((Math.sin(t*11+i*2.3)+1)*(full?1.7:.9)); u.fillStyle='#ff8a3c'; u.fillRect(x+3+i*S+(Math.floor(t*8+i)%3),y-3-h,2,h); u.fillStyle='#ffd060'; u.fillRect(x+3+i*S+(Math.floor(t*8+i)%3),y-3-Math.max(1,h-1),1,1); }
}
/* --- boss --- */
let bossTrail = 1, trailHold = 0, trailT = 0;
function bossBar(X){
  const l=bosses.filter(b=>b.def===fight), hp=l.reduce((a,b)=>a+Math.max(0,b.hp),0), mx=fight.hp*fight.at.length*(night()>1?1.5:1), q=Math.max(0,Math.min(1,hp/mx)), w=Math.min(132,VW-46), x=(VW-w)/2|0, y=X(view)-10, dt=Math.min(.1,Math.max(0,t-trailT)); trailT=t;
  if(q>bossTrail||bossTrail-q>.98) bossTrail=q; if(trailHold!==q){ if(bossTrail-q<.001) bossTrail=Math.max(bossTrail,q); trailHold=q; bossBar.w=.35; } bossBar.w=(bossBar.w||0)-dt; if(bossBar.w<=0) bossTrail=Math.max(q,bossTrail-dt*.7);
  u.drawImage(sprite('bossbar'+w,w+44,28,22,14,b=>{
    b.rect(-3,-3,w+6,10,'#6a431e'); b.rect(-3,-3,w+6,1,'#fff3c0'); b.rect(-3,-2,w+6,1,'#d09a40'); b.rect(-3,6,w+6,1,'#8a5a24'); b.rect(-1,-1,w+2,7,'#08070d'); b.rect(0,0,w,5,'#1c1218');
    for(const s of [0,1]){ const f=v=>s?w-1-v:v; for(let i=0;i<9;i++){ const h=5.6-Math.abs(i-3)*1.05; if(h>0) for(let j=-Math.floor(h);j<=h;j++) b.px(f(-4-i),2+j,j<-h+1.6?'#fff3c0':j>h-1.6?'#6a431e':'#d09a40'); } b.ell(f(-7),2,2.6,2.6,'#38220f'); b.ell(f(-7),2,1.7,1.7,'#d8322f'); b.px(f(-7),1,'#ffb0a0'); b.line(f(-13),2,f(-16),2,'#e8b858'); b.px(f(-17),2,'#fff3c0'); }
    const c=w>>1; for(const k of [-1,1]) for(let i=0;i<9;i++){ b.px(c+k*(5+i),-4+(i>5?1:0)-(i<3?1:0),'#e8b858'); if(i<5) b.px(c+k*(5+i),-5-(i<3?1:0),'#fff3c0'); } b.poly([[c,-10],[c+5,-5],[c,1],[c-5,-5]],'#b07a30'); b.line(c-5,-5,c,-10,'#fff3c0'); b.poly([[c,-8],[c+3,-5],[c,-1],[c-3,-5]],'#8f1b2b'); b.poly([[c,-7],[c+1,-5],[c-1,-4],[c-2,-5]],'#ff6a4d'); b.px(c-1,-6,'#ffffff');
  }),x-22,y-14);
  const F=Math.round(w*q), T0=Math.round(w*bossTrail); if(T0>F){ u.fillStyle='#fff0c0'; u.fillRect(x+F,y,T0-F,5); u.fillStyle='#e8a050'; u.fillRect(x+F,y+3,T0-F,2); }
  const rage=l.some(b=>b.rage), C=rage?['#ffc0a0','#ff5a3a','#d8322f','#8f1b2b']:['#ff9a80','#d8322f','#b0242e','#6a1424']; if(F>0){ u.fillStyle=C[1]; u.fillRect(x,y,F,5); u.fillStyle=C[0]; u.fillRect(x,y,F,1); u.fillStyle=C[2]; u.fillRect(x,y+3,F,1); u.fillStyle=C[3]; u.fillRect(x,y+4,F,1); u.fillStyle='#ffffff'; u.fillRect(x+F-1,y,1,5); const sh=Math.round((t*46)%(w+60))-20; for(let i=0;i<5;i++){ const a=sh+i-(i>>1); if(a>0&&a<F-3){ u.globalAlpha=.35; u.fillRect(x+a,y+i,3,1); u.globalAlpha=1; } } }
  u.fillStyle='rgba(8,7,13,.5)'; for(let i=1;i<10;i++) if(i!==5) u.fillRect(x+Math.round(w*i/10),y,1,2);
}
function hudTop(X){ if(scene||dead>GONE-.25) return;
  const mh=maxHp(), lostE=lostFlame(), x0=X(safe.l+10), y0=X(safe.t+9), gap=mh>9?11:13, hx=i=>x0+37+(i%12)*gap, hy=i=>y0+17+(i/12|0)*19, rows=Math.ceil((mh+lostE)/12);
  if(!dead) for(let i=0;i<mh;i++){ const on=i<p.hp, last=on&&p.hp===1, f=Math.floor(t*(last?12:7)+i*1.7)%4; u.drawImage(candleArt(on,on?f:0),hx(i)-8,hy(i)-18); if(!on) smokeAt(hx(i),hy(i)-4,i); }
  if(lostE){ u.globalAlpha=.4+.2*Math.sin(t*3); u.drawImage(candleArt(false,0),hx(mh)-8,hy(mh)-18); u.globalAlpha=1; }
  if(!dead&&p.hp<mh&&healFire()>=healCost()){ const m=p.mend>.16?Math.min(1,(p.mend-.16)/MEND):0; u.globalAlpha=m?.35+m*.65:.24+.2*Math.sin(t*5); u.drawImage(candleArt(true,Math.floor(t*7)%4),hx(p.hp)-8,hy(p.hp)-18); u.globalAlpha=1; }
  partHud(hx(Math.min(11,mh+lostE-1))+27,y0+12,hx(mh-1),hy(mh-1)-6);
  const by=y0+19+rows*19-10; bladeDraw(x0+41,by+4); purseHud(x0+38,by+20);
  const m=p.hurtT>0||p.hp===1&&Math.floor(t*4)%2?'hurt':p.mend>.16?'warm':t%3.7<.12?'shut':'calm'; u.drawImage(faceArt(m),x0-1,y0);
}
/* το κουμπί της παύσης με το ίδιο στεφάνι */
{ const c=sprite('pausebtn',30,30,14,14,b=>{ medal(b,12,['#1c1724','#2c2436','#4a3e5c','#8fe0cf'],false); for(const x of [-4,2]){ b.rect(x,-4,3,9,'#fff3c0'); b.rect(x+2,-4,1,9,'#b07a30'); } }); $('menu').style.backgroundImage='url('+c.toDataURL()+')'; }

/* ένα βελάκι πάνω από ό,τι μπορείς να χρησιμοποιήσεις, μόνο όταν στέκεσαι αρκετά κοντά */
let askA = 0, askN = null, askT = 0; const askTop = {};
function askSpot(n){ const i = +n.slice(1); if(n[0]==='b') return [BENCHES[i][0],BENCHES[i][1],38]; if(n[0]==='h') return HSPOT[n]; if(n[0]==='s') return [STONES[i].x,STONES[i].y,STONES[i].hat?32:STONES[i].bare?44:38];
  const o = n[0]==='m'?MOTHS[i]:NPCS.find(o => 'n'+o.id===n); if(!o) return null; const id = n[0]==='m'?'moth':o.id;
  if(!askTop[id]){ npcSprite(id,0,n[0]==='m'&&save[o.id]); let k = 0; while(k<npcPix.d.length&&!npcPix.d[k]) k++; askTop[id] = Math.max(30,npcPix.oy-(k/npcPix.w|0)); } return [o.x,o.y,askTop[id]]; }
const askArt = on => sprite('ask'+on,17,19,8,9,b => { const S = (o,c) => { for(let i=0;i<7;i++) b.rect(-i-o,-7+i-o,i*2+1+o*2,1+o*2,c); b.rect(-2-o,-1-o,5+o*2,7+o*2,c); }; S(1,'#07060b'); S(0,on?'#fff6d0':'#ffc84a'); for(let i=0;i<7;i++) b.px(-i,-7+i,'#fff6d0'); b.rect(-2,0,1,6,'#fff6d0'); b.rect(2,0,1,6,'#c9822a'); for(let i=1;i<7;i++) b.px(i,-7+i,'#ffe08a'); b.rect(-6,-1,4,1,'#c9822a'); b.rect(3,-1,4,1,'#c9822a'); b.rect(-2,5,5,1,'#c9822a'); });
function askDraw(){ const on = mode==='play'&&near&&!p.sit&&!talk&&!travel&&!shop&&!scene&&!dead&&!trial&&!momentOn()&&!(fight&&near[0]!=='b'), dt = Math.min(.05,Math.max(0,t-askT)); askT = t; if(on) askN = near; askA = Math.max(0,Math.min(1,askA+(on?dt*7:-dt*7))); if(askA<=0||!askN) return; const s = askSpot(askN); if(!s) return;
  const cx = Math.round(Math.max(VW/2,Math.min(MW*TS-VW/2,cam.x))-VW/2), cy = Math.round(Math.max(VH/2,Math.min(MH*TS-VH/2,cam.y))-VH/2), x = Math.round(s[0]*TS)-cx, y = Math.round(s[1]*TS)-cy-s[2]-13+Math.round(Math.sin(t*5)*1.6)+Math.round((1-askA)*5); u.globalAlpha = askA; u.drawImage(askArt(held.up?1:0),x-8,Math.max(2,y-9)); u.globalAlpha = 1; }
