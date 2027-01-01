/* ============ ΝΕΟΙ ΕΧΘΡΟΙ ΚΑΙ BOSS: σχέδια και συμπεριφορές ============ */
SHELL.push(['#8fe0cf','#3f8f88','#1f4a50'],['#e08ab8','#8a3a68','#451a3a']);

Object.assign(FOEART,{
  /* Κηροφύλακας: η ασπίδα κρύβει την μπροστινή πλευρά */
  shield(b,f,S,t){
    const tel=f.st==='tel', stab=f.st==='stab', op=f.st==='open', w=Math.abs(f.vx)>5?Math.sin(t*9)*3:0, l=stab?5:tel?-3:0, c=op?3:0;
    b.line(-3,-8+c,-3-w,-1,BODY[2],3); b.line(3,-8+c,3+w,-1,BODY[1],3); b.rect(-5-w,-2,5,2,BODY[1]); b.rect(1+w,-2,5,2,BODY[1]);
    b.poly([[-7+l*.4,-22+c],[5+l,-22+c],[7+l*.6,-8+c],[-8,-7+c]],S[1]); b.rect(-6+l*.5,-13+c,12,2,S[2]);
    b.ell(1+l,-27+c,5,5,BODY[1]); b.rect(-3+l,-33+c,8,4,'#ecc888'); b.rect(-1+l,-36+c,3,3,'#fff3cf'); const fl=Math.sin(t*14); b.rect(l,-40+c+(fl>0?1:0),1,3,'#ffc84a'); b.rect(l,-38+c,1,1,'#ffffff'); eye(b,3+l,-28+c,tel);
    const sx=stab?22:tel?-8:7; b.line(-6+l+(stab?6:0),-15+c,sx+10,-15+c,'#a0623c',1); b.poly([[sx+9,-18+c],[sx+17,-15+c],[sx+9,-12+c]],'#d9dccb');
    if(!op){ const x=stab?-4:9+l; b.poly([[x,-25],[x+5,-23],[x+6,-12],[x+4,-3],[x,-1]],'#8b8f86'); b.line(x+1,-22,x+1,-4,'#d9dccb'); b.rect(x+2,-15,2,4,'#ffc84a'); } else { b.poly([[-12,-9],[-4,-4],[-6,0],[-15,-3]],'#8b8f86'); }
  },
  /* Πνεύμα: περνάει μέσα από τοίχους */
  wisp(b,f,S,t){
    const s=Math.sin(t*5)*2; for(let i=0;i<4;i++){ const y=-4+i*4; b.ell(-i*2.4+Math.sin(t*6-i)*2,y-2,6-i*1.3,4,i>1?S[2]:S[1]); }
    b.ell(0,-12,8,8,S[1]); b.ell(1,-13,6,6,S[0]); b.ell(3,-12,4,3.4,'#140c1c'); b.rect(1,-14,2,3,'#ffffff'); b.rect(5,-14,2,3,'#ffffff'); if(sees(f,60)) b.ell(3,-8,2,2,'#140c1c');
    b.poly([[-3,-19],[-1+s,-26],[2,-20]],S[1]); b.poly([[1,-20],[5+s,-24],[5,-18]],S[0]);
  },
  drop(b,f,S,t){ const j=f.st==='tel'?Math.round(Math.sin(t*60)):0; b.poly([[-6+j,-16],[6+j,-16],[3+j,-6],[j,3],[-3+j,-6]],'#6fa9d6'); b.poly([[-4+j,-16],[1+j,-16],[-1+j,-3]],'#b2e3f6'); b.line(-3+j,-15,-1+j,-5,'#ffffff'); },
  /* Κόρακας της κορυφής */
  crow(b,f,S,t){
    const d=f.st==='dive', w=d?-10:Math.sin(t*(f.st==='aim'?20:11))*11;
    b.poly([[-4,-14],[-14,-17-w],[-22,-13-w*1.2],[-13,-9-w*.4],[-3,-9]],S[2]); b.poly([[-2,-14],[6,-20-w],[14,-22-w*1.3],[12,-15-w*.8],[4,-9]],S[2]);
    b.poly([[-11,-10],[-19,-6],[-18,-11]],BODY[2]); b.ell(-1,-11,8,5,BODY[1]); b.ell(7,-15,4.5,4,BODY[1]); b.poly([[10,-16],[17,-14],[10,-12]],'#e6dcc0'); eye(b,7,-17,f.st==='aim'||d); b.line(-6,-8,3,-8,S[2]);
  },
  /* Ζωντανές σελίδες */
  page(b,f,S,t){ const a=Math.sin(t*13+f.seed)*7; b.poly([[0,-10],[10,-14-a],[11,-6-a],[1,-2]],'#f0e4c4'); b.poly([[0,-10],[-10,-14-a],[-11,-6-a],[-1,-2]],'#cdb98c'); for(let i=0;i<3;i++){ b.line(3,-9+i*2,8,-11-a*.8+i*2,'#6a5a4a'); b.line(-3,-9+i*2,-8,-11-a*.8+i*2,'#6a5a4a'); } b.rect(-1,-7,2,2,'#d8322f'); },
  /* Παραμονευτής: δύο μάτια στο πάτωμα */
  lurk(b,f,S,t){
    if(f.st==='idle'||f.st==='hide'){ if(t%3>.15){ b.rect(-4,-3,2,2,'#ff4a3a'); b.rect(2,-3,2,2,'#ff4a3a'); } b.rect(-8,-1,16,1,BODY[2]); return; }
    const h=f.st==='tel'?6+Math.sin(t*50)*2:f.st==='bite'?Math.min(34,f.tm*320):26, sw=Math.sin(t*4)*2;
    b.poly([[-9,0],[-6,-h*.6],[-7+sw,-h],[7+sw,-h],[6,-h*.6],[9,0]],S[1]); for(let i=1;i<4;i++) if(h>i*7) b.line(-7+i,-i*7,6-i,-i*7,S[2]);
    if(h>12){ const m=f.st==='bite'?6:2; b.ell(sw,-h,9,5,S[1]); b.ell(sw,-h-1,7,2+m*.4,'#1a0a14'); for(let i=-2;i<3;i++) b.poly([[sw+i*3-1,-h-m*.3],[sw+i*3,-h-4-m*.7],[sw+i*3+1,-h-m*.3]],'#e6dcc0'); eye(b,sw-6,-h+3,1); eye(b,sw+4,-h+3,1); }
  }
});

const SIZE2 = {shield:[14,26],wisp:[14,14],drop:[10,16],crow:[16,12],page:[14,10],lurk:[16,26]}, HP2 = {shield:5,wisp:3,drop:1,crow:4,page:1,lurk:4};
const FLY = new Set(['moth','wisp','crow','page','drop']);
const FOE2 = {
  shield(f,dt,go){
    f.vy=Math.min(f.vy+T.GRAVITY*dt,T.MAX_FALL); const see=sees(f,130,40);
    if(f.knock>0){ f.knock-=dt; f.vx=toward(f.vx,0,700*dt); if(edgeAt(f,Math.sign(f.vx))) f.vx=0; }
    else if(f.st==='idle'){ if(see && f.turn<=0 && Math.sign(p.x-f.x)!==f.dir){ f.dir*=-1; f.turn=.7; } const d=Math.abs(p.x-f.x); f.vx=f.dir*(see?(d>40?26:0):16); if(edgeAt(f,f.dir)||f.wall){ if(see) f.vx=0; else if(f.turn<=0){ turnBack(f); } } if(see&&d<48&&f.tm>.7){ go('tel'); f.vx=0; } }
    else if(f.st==='tel'){ f.vx=0; if(f.tm>.42){ go('stab'); sfx('slash3',{x:f.x,y:f.y,rate:.8}); } }
    else if(f.st==='stab'){ f.vx=0; if(f.tm<.14&&touch([f.x+(f.dir>0?4:-34),f.y-20,30,10])) hurt(f.dir); if(f.tm>.2) go('open'); }
    else if(f.tm>.75) go('idle');
    moveBody(f,dt);
  },
  wisp(f,dt,go){
    if(f.knock>0){ f.knock-=dt; f.x+=f.vx*dt; f.y+=f.vy*dt; f.vx*=1-5*dt; f.vy*=1-5*dt; return; }
    const see=sees(f,170,120), tx=see?p.x:f.hx+Math.sin(t*.5+f.seed)*30, ty=see?p.y-6:f.hy+Math.sin(t*.9+f.seed)*14, d=Math.hypot(tx-f.x,ty-f.y)||1, v=see?36+Math.sin(t*2+f.seed)*14:18;
    f.vx=toward(f.vx,(tx-f.x)/d*v,90*dt); f.vy=toward(f.vy,(ty-f.y)/d*v,90*dt); f.x+=f.vx*dt; f.y+=f.vy*dt; f.dir=facing(f); if(see&&!f.cry){ f.cry=1; sfx('howl',{x:f.x,y:f.y,vol:.35,rate:1.9}); } if(!see) f.cry=0;
  },
  drop(f,dt,go){
    if(f.st==='idle'){ f.y=f.hy+16; f.vy=0; if(!dead&&Math.abs(p.x-f.x)<15&&p.y>f.y&&p.y-f.y<230) go('tel'); }
    else if(f.st==='tel'){ if(f.tm>.28) go('fall'); }
    else { f.vy=Math.min(f.vy+900*dt,380); if(moveBody(f,dt)){ f.dead=1; sfx('ice',{x:f.x,y:f.y}); bitsAt(f.x,f.y-4,12,['#b2e3f6','#ffffff','#6fa9d6'],110,60,3); } }
  },
  crow(f,dt,go){
    f.drop=true; f.side??=1;
    if(f.knock>0){ f.knock-=dt; f.vx*=1-4*dt; f.vy*=1-4*dt; }
    else if(f.st==='idle'){ const see=sees(f,180,130), tx=see?p.x+f.side*66:f.hx+Math.sin(t*.7+f.seed)*50, ty=see?p.y-74:f.hy+Math.sin(t*1.4+f.seed)*8; f.vx=toward(f.vx,Math.max(-110,Math.min(110,(tx-f.x)*2.4)),340*dt); f.vy=toward(f.vy,Math.max(-90,Math.min(90,(ty-f.y)*2.4)),340*dt); f.dir=see?facing(f):heading(f); if(see&&f.tm>1.2) go('aim'); }
    else if(f.st==='aim'){ f.vx=toward(f.vx,0,500*dt); f.vy=toward(f.vy,-30,300*dt); f.dir=facing(f); if(f.tm>.36){ go('dive'); sfx('shriek',{x:f.x,y:f.y,vol:.4,rate:1.6}); const dx=p.x-f.x, dy=p.y-10-f.y, d=Math.hypot(dx,dy)||1; f.vx=dx/d*265; f.vy=dy/d*265; } }
    else if(f.tm>.5||f.wall||f.floor){ f.side=-(f.side||1); go('idle'); }
    f.side??=1; moveBody(f,dt);
  },
  page(f,dt,go){
    f.drop=true; if(f.knock>0) f.knock-=dt; const see=sees(f,150,110), k=t*3+f.seed*2, tx=see?p.x+Math.cos(k)*34:f.hx+Math.cos(k*.4)*26, ty=see?p.y-14+Math.sin(k*1.7)*26:f.hy+Math.sin(k*.6)*12;
    f.vx=toward(f.vx,Math.max(-96,Math.min(96,(tx-f.x)*3)),420*dt); f.vy=toward(f.vy,Math.max(-96,Math.min(96,(ty-f.y)*3)),420*dt); f.dir=heading(f); if(see&&Math.random()<dt*.8) sfx('page',{x:f.x,y:f.y}); moveBody(f,dt);
  },
  lurk(f,dt,go){
    f.vx=0; f.safe=f.st==='idle'||f.st==='hide';
    if(f.st==='idle'){ if(f.tm>.6&&sees(f,30,46)){ go('tel'); sfx('snort',{x:f.x,y:f.y,rate:1.4,vol:.7}); } }
    else if(f.st==='tel'){ if(Math.random()<dt*40) dust(f.x,f.y,2); if(f.tm>.4){ go('bite'); sfx('crash',{x:f.x,y:f.y,vol:.5,rate:1.4}); dust(f.x,f.y,12); } }
    else if(f.st==='bite'){ if(f.tm>.35) go('up'); }
    else if(f.st==='up'){ if(f.tm>1.3){ go('hide'); dust(f.x,f.y,8); } }
    else if(f.tm>.8) go('idle');
  }
};
const edgeAt = (f,d) => { if(!d) return false; const v = at((f.x+d*(f.w/2+3))/TS|0,(f.y+4)/TS|0); return !(solid(v)||v===2||v===6); };
const touch = b => !dead && p.inv<=0 && meet([p.x-4,p.y-18,8,17],b);

/* ============ ΠΑΓΙΔΕΣ ΤΩΝ BOSS ============ */
let haz = [];
const addHaz = (k,x,wait,live,y) => haz.push({k,x,y:y??floorBelow(x,p.y-20),wait,live,t:0});
function floorBelow(x,y){ const tx=x/TS|0; for(let j=y/TS|0,i=0;i<40;i++,j++) if(solid(at(tx,j))) return j*TS; return y; }
const HZ = {root:[14,42],pillar:[20,120],beam:[24,420]};
function hazStep(dt){
  for(const h of haz){ const was=h.t<h.wait; h.t+=dt; const on=h.t>=h.wait&&h.t<h.wait+h.live;
    if(was&&!on&&Math.random()<dt*24) dust(h.x,h.y,1);
    if(was&&h.t>=h.wait){ sfx(h.k==='root'?'crash':h.k==='pillar'?'ignite':'orb',{x:h.x,y:h.y,vol:.55,rate:h.k==='root'?1.3:.8}); quake(2); }
    if(on){ const [w,H]=HZ[h.k]; if(touch([h.x-w/2+2,h.y-H,w-4,H])) hurt(Math.sign(p.x-h.x)||1); } }
  haz=haz.filter(h=>h.t<h.wait+h.live+.15);
}
/* προειδοποίηση που ξεχωρίζει από κάθε φόντο: ανοιχτόχρωμη λωρίδα στο ακριβές πλάτος του χτυπήματος, που γεμίζει όσο πλησιάζει η ώρα */
const WARN = {root:['#d8ff6a','#ffffff'],pillar:['#5fe0ff','#ffffff'],beam:['#ffe08a','#ffffff']};
function hazDraw(){
  for(const b of bosses) if(b.kind==='priest'&&b.mark&&(b.st==='gone'||b.st==='in')){ meltDraw(b); }
  for(const h of haz){ const x=Math.round(h.x), y=Math.round(h.y), on=h.t>=h.wait, k=on?Math.min(1,(h.t-h.wait)/.08):0, out=Math.max(0,(h.t-h.wait-h.live)/.15);
    if(h.k==='root'){ if(!on){ rootWarn(h,x,y,Math.min(1,h.t/h.wait)); warnDraw(h,x,y); } else rootDraw(h,x,y); if(0){ const H=Math.round(42*k*(1-out)); g.fillStyle='#2a1a14'; for(let i=0;i<H;i++){ const w=Math.max(1,(1-i/42)*8); g.fillRect(Math.round(x-w/2+Math.sin(i*.35)*2)-1,y-i,Math.round(w)+2,1); } g.fillStyle='#8a5a3a'; for(let i=0;i<H-2;i++){ const w=Math.max(1,(1-i/42)*6); g.fillRect(Math.round(x-w/2+Math.sin(i*.35)*2),y-i,Math.round(w),1); if(i%9===4) g.fillRect(x+(i%2?4:-6),y-i,3,1); } g.fillStyle='#c99a5e'; for(let i=0;i<H-3;i+=2) g.fillRect(Math.round(x-1+Math.sin(i*.35)*2),y-i,1,2); } }
    if(h.k==='pillar'&&!on) warnDraw(h,x,y); else if(h.k==='pillar') pyreDraw(h,x,y);
    if(h.k==='beam'&&!on) warnDraw(h,x,y); else if(h.k==='beam'&&on) beamDraw(h,x,y,k,out); else if(h.k==='beam'){ const W=on?Math.round(24*k*(1-out)):1; g.globalAlpha=on?.85:.5; g.fillStyle='#b8a8ff'; g.fillRect(x-W/2|0,y-420,W||1,420); if(on){ g.fillStyle='#f6eeff'; g.fillRect(x-W*.3|0,y-420,W*.6|0,420); g.fillStyle='#ffffff'; g.fillRect(x-W*.12|0,y-420,Math.max(1,W*.24|0),420); lamp(x,y-20,100,PALE); lamp(x,y-120,100,PALE); } g.globalAlpha=1; }
  }
}
/* βλήματα: orb φωτιά, ink μελάνι, page σελίδα, shard πάγος, star αστέρι, cres φλόγα σπαθιού */
const SHOT = {
  orb:()=>sprite('orb'+(Math.floor(t*12)%2),14,14,7,7,b=>{ b.ell(0,0,4,4,'#d8322f'); b.ell(0,0,3,3,'#ff8a3c'); b.ell(0,0,1.4,1.4,'#fff0a8'); }),
  cold:()=>sprite('cold'+(Math.floor(t*12)%2),20,20,10,10,b=>{ b.ell(0,0,6,6,'#1f7fd0'); b.ell(0,0,4.6,4.6,'#5fe0ff'); b.ell(0,0,2.6,2.6,'#ffffff'); const k=Math.floor(t*12)%2; b.px(-6+k,-5,'#5fe0ff'); b.px(5,5-k,'#5fe0ff'); }),
  ink:()=>sprite('ink',14,16,7,9,b=>{ b.poly([[0,-7],[4,0],[3,4],[-3,4],[-4,0]],'#1f4a50'); b.ell(0,1,3,3,'#3f8f88'); b.rect(-2,-1,1,2,'#8fe0cf'); }),
  page:()=>sprite('spage'+(Math.floor(t*16)%2),18,14,9,7,b=>{ const f=Math.floor(t*16)%2; b.poly(f?[[-6,-3],[6,-5],[7,3],[-5,5]]:[[-7,-1],[5,-3],[6,1],[-6,3]],'#f0e4c4'); b.line(-3,0,3,-1,'#6a5a4a'); }),
  shard:()=>sprite('shard',18,10,9,5,b=>{ b.poly([[-7,0],[2,-3],[7,0],[2,3]],'#b2e3f6'); b.line(-5,0,5,0,'#ffffff'); }),
  star:()=>sprite('star'+(Math.floor(t*10)%2),16,16,8,8,b=>{ const r=Math.floor(t*10)%2?6:5; b.line(-r,0,r,0,'#b8a8ff'); b.line(0,-r,0,r,'#b8a8ff'); b.ell(0,0,2.4,2.4,'#f6eeff'); }),
  cres:()=>sprite('cres',22,34,11,17,b=>{ b.poly([[-4,-14],[4,-8],[7,0],[4,8],[-4,14],[1,6],[2,0],[1,-6]],'#d8322f'); b.poly([[-1,-10],[4,-4],[5,0],[4,4],[-1,10],[3,0]],'#ffc84a'); })
};
const shoot = (k,x,y,a,v,o={}) => shots.push({k,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:0,life:4,...o});
const aim = (x,y) => Math.atan2(p.y-10-y,p.x-x);

/* ============ BOSS: κινήσεις ============ */
const BSIZE = {guard:[34,58],queen:[46,34],priest:[18,38],wolf:[36,24],gear:[30,32],owl:[38,40],shade:[12,24],eater:[56,40]};
const BPAL = {guard:['#ffc27a','#b8642f','#8b8f86'],queen:['#c5d86a','#7d9a3c','#8a5a3a'],priest:['#fff3cf','#ecc888','#d8322f'],wolf:['#ffffff','#b2e3f6','#6fa8d6'],gear:['#dcd8bd','#8b8f86','#b8642f'],owl:['#8fe0cf','#cdb98c','#3f8f88'],shade:['#8a3a68','#2a1a34','#ff4a3a'],eater:['#f6eeff','#9d8ad8','#574a92']};
const flying = new Set(['priest','owl','eater']);
const BOSSAI = {
  queen(b,dt,go,k){
    if(b.st==='walk'){ b.dir=facing(b); b.vx=stalk(b,b.dir*(b.rage?52:34)); if(b.tm>.9*k){ b.vx=0; const r=Math.random(), n=foes.filter(f=>f.mine&&!f.dead).length; go(r<.42?'tel':r<.8||n>1?'dig':'call'); sfx('snort',{rate:.7}); } }
    else if(b.st==='tel'){ b.vx=-b.dir*10; if(b.tm>.55*k){ go('rush'); sfx('charge'); } }
    else if(b.st==='rush'){ b.vx=b.dir*225; if(Math.random()<dt*50) dust(b.x-b.dir*20,b.y,2,-b.dir); if(b.wall||b.tm>1.3){ if(b.wall){ quake(8); sfx('crash'); for(let i=0;i<(b.rage?4:2);i++) addHaz('root',b.L+rand(30,b.R-b.L-30),.7+i*.14,.5,b.F); } b.vx=0; go('stun'); } }
    else if(b.st==='stun'){ if(b.tm>1*k) go('walk'); }
    else if(b.st==='dig'){ if(!b.done&&b.tm>.3){ b.done=1; const n=b.rage?3:2; for(let i=-n;i<=n;i++){ const x=p.x+i*50; if(x>b.L&&x<b.R) addHaz('root',x,.75+Math.abs(i)*.16,.45,b.F); } quake(4); sfx('rumble',{vol:.4,rate:1.6}); } if(b.tm>1.35*k){ b.done=0; go('walk'); } }
    else if(b.st==='call'){ if(!b.done&&b.tm>.4){ b.done=1; sfx('roar',{rate:1.5,vol:.7}); for(const s of [-1,1]){ const x=Math.max(b.L+20,Math.min(b.R-20,b.x+s*70)); foes.push(newFoe('crawler',x,b.F,{mine:1,hp:2,area:0,dir:-s})); dust(x,b.F,12); } } if(b.tm>1){ b.done=0; go('walk'); } }
  },
  priest(b,dt,go,k){
    b.dir=facing(b); const tired=b.st==='tired', hy=tired?b.F:b.F-22+Math.sin(t*2.4)*5; b.y+=(hy-b.y)*Math.min(1,dt*(tired?9:14)); b.ghost=b.st==='gone'||b.st==='out'&&b.tm>.2||b.st==='in'&&b.tm<.12;
    if(b.st==='walk'){ if(b.tm>.75*k){ if((b.c=(b.c||0)+1)%3===0){ go('tired'); sfx('fizzle',{rate:.7}); } else { go('out'); sfx('warp',{rate:1.2}); } } }
    /* κουρασμένος: το κερί λυγίζει, και για λίγο δεν μπορεί να φύγει */
    else if(tired){ if(Math.random()<dt*16) bits.push({x:b.x+rand(-8,8),y:b.y-rand(20,44),vx:0,vy:10,life:.7,c:Math.random()<.5?'#ecc888':'#fff3cf',s:2,g:260}); if(b.tm>1.35*(b.rage?.85:1)){ go('out'); sfx('warp',{rate:1.2}); } }
    else if(b.st==='out'){ if(b.tm>.35){ go('gone'); let x; for(let i=0;i<20;i++){ x=rand(b.L+24,b.R-24); const d=Math.abs(x-p.x); if(d>64&&d<150) break; } b.mark=x; sfx('ignite',{rate:1.5,vol:.5}); } }
    /* γαλάζιες φλόγες στο πάτωμα δείχνουν πού θα βγει */
    else if(b.st==='gone'){ if(b.tm>.55*k){ b.x=b.mark; go('in'); } }
    else if(b.st==='in'){ if(b.tm>.4){ const r=Math.random(); go(r<.42?'fan':r<.78?'pil':b.rage?'ring':'fan'); b.n=0; } }
    else if(b.st==='fan'){ if(b.tm>.5&&!b.done){ b.done=1; const a=aim(b.x,b.y-24), n=b.rage?2:1; for(let i=-n;i<=n;i++) shoot('cold',b.x+b.dir*12,b.y-24,a+i*.32,126); sfx('orb'); } if(b.tm>1.05*k){ b.done=0; go('walk'); } }
    else if(b.st==='pil'){ const N=b.rage?6:4; if(b.tm>.3+b.n*.42&&b.n<N){ b.n++; addHaz('pillar',Math.max(b.L+8,Math.min(b.R-8,p.x+p.vx*.2)),.85,.4,b.F); sfx('orb',{rate:1.5,vol:.5}); } if(b.tm>.3+N*.42+.5) go('walk'); }
    else if(b.st==='ring'){ if(b.tm>.6+b.n*.6&&b.n<2){ for(let i=0;i<8;i++) shoot('cold',b.x,b.y-22,i*.7854+b.n*.39,80); b.n++; sfx('ignite'); quake(3); } if(b.tm>2.2) go('walk'); }
  },
  wolf(b,dt,go,k){
    if(b.st==='walk'){ b.dir=facing(b); b.vx=b.dir*(Math.abs(p.x-b.x)<60?-60:78); if(b.tm>.6*k){ b.vx=0; const r=Math.random(); go(r<.4?'crouch':r<.76?'tel':'howl'); if(b.st==='howl') sfx('howl'); } }
    else if(b.st==='crouch'){ if(b.tm>.3*k){ go('leap'); b.vy=-345; b.floor=false; b.vx=Math.max(-200,Math.min(200,(p.x-b.x)/.74)); sfx('hop',{rate:.7}); dust(b.x,b.y,8); } }
    else if(b.st==='leap'){ if(b.floor){ b.vx=0; go('land'); quake(5); sfx('ice'); bitsAt(b.x,b.y-4,14,['#b2e3f6','#ffffff'],140,70,3); const n=2; for(const s of [-1,1]) for(let i=0;i<n;i++) shoot('shard',b.x+s*14,b.y-7,s>0?-i*.6:Math.PI+i*.6,125); if(b.rage&&!b.twice){ b.twice=1; go('crouch'); } else b.twice=0; } }
    else if(b.st==='land'){ if(b.tm>.5*k) go('walk'); }
    else if(b.st==='tel'){ b.vx=-b.dir*20; if(b.tm>.36*k){ go('rush'); sfx('dash',{rate:.8}); } }
    else if(b.st==='rush'){ b.vx=b.dir*300; ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:b.dir,l:.12}); if(b.wall||b.tm>.55){ b.vx=0; go('land'); if(b.wall){ quake(5); sfx('crash',{vol:.6}); } } }
    else if(b.st==='howl'){ if(b.tm>.4+(b.n||0)*.26&&(b.n||0)<(b.rage?6:4)){ b.n=(b.n||0)+1; const x=b.n%2?p.x+rand(-14,14):rand(b.L+12,b.R-12); shoot('shard',Math.max(b.L+6,Math.min(b.R-6,x)),b.T+10,Math.PI/2,20,{g:330,fall:1}); } if(b.tm>2.5){ b.n=0; go('walk'); } }
  },
  gear(b,dt,go,k){
    const alone=bosses.filter(o=>o.def===b.def&&o.st!=='dead').length<2, v=(alone?146:98)+(1-b.hp/b.max)*30; b.rage=alone; b.spin=(b.spin||0)+b.vx*dt/15;
    if(b.st==='walk'){ b.vx=b.dir*v; if(b.wall){ b.dir=-b.wall; quake(2); sfx('clank',{vol:.7,rate:.6}); } if(b.floor&&Math.random()<dt*26){ bits.push({x:b.x-b.dir*8,y:b.y-1,vx:-b.dir*rand(40,120),vy:rand(-90,-20),life:.4,c:'#ffc84a',s:1,g:400}); } if(b.tm>(alone?1.6:2.4)+b.i*.7){ go('tel'); b.vx=0; } if(Math.random()<dt*2.2) sfx('saw',{x:b.x,y:b.y,vol:.6}); }
    else if(b.st==='tel'){ b.vx=0; b.spin+=dt*26*b.dir; if(b.tm>.42){ go('leap'); b.vy=-350; b.floor=false; b.vx=Math.max(-210,Math.min(210,(p.x-b.x)/.75)); sfx('charge',{rate:1.5}); } }
    else if(b.st==='leap'){ if(b.wall) b.vx=0; if(b.floor){ b.dir=facing(b); go('walk'); quake(6); sfx('slam',{rate:1.3,vol:.7}); if(alone) for(const s of [-1,1]) shots.push({k:'wave',x:b.x+s*16,y:b.y,vx:s*150,vy:0,g:0,life:1.6}); } }
  },
  owl(b,dt,go,k){
    const hov=(x,y,v)=>{ b.vx=toward(b.vx,Math.max(-v,Math.min(v,(x-b.x)*2.2)),v*3*dt); b.vy=toward(b.vy,Math.max(-v,Math.min(v,(y-b.y)*2.2)),v*3*dt); };
    if(b.st!=='swoop') b.dir=facing(b);
    if(b.st==='walk'){ hov((b.L+b.R)/2+Math.sin(t*.9)*150,b.F-92+Math.sin(t*2)*10,120); if(b.tm>1.1*k){ const r=Math.random(); b.n=0; go(r<.36?'fan':r<.7?'aim':'rain'); } }
    else if(b.st==='fan'){ hov(b.x,b.F-92,60); const N=2; if(b.tm>.5+b.n*.62&&b.n<N){ b.n++; const a=aim(b.x,b.y-18); for(let i=-2;i<=2;i++) shoot('page',b.x,b.y-18,a+i*.34,122); sfx('page'); sfx('page',{rate:.7,gap:0}); } if(b.tm>.5+N*.62+.4) go('walk'); }
    else if(b.st==='rain'){ hov((b.L+b.R)/2,b.F-104,150); const N=b.rage?16:11; if(b.tm>.5+b.n*.11&&b.n<N){ b.n++; shoot('ink',b.n%3?rand(b.L+8,b.R-8):p.x,b.T+8,Math.PI/2,30,{g:250,fall:1}); if(b.n%3===0) sfx('splat',{vol:.5,rate:1.3}); } if(b.tm>2.5) go('walk'); }
    else if(b.st==='aim'){ hov(p.x-b.dir*90,b.F-98,190); if(b.tm>.65*k){ go('swoop'); sfx('shriek'); b.sx=b.dir*225; b.vy=235; } }
    else if(b.st==='swoop'){ b.vx=b.sx; b.vy=toward(b.vy,b.y>b.F-16?-20:b.vy-520*dt,900*dt); if(b.y>b.F) b.y=b.F; if(b.tm>.95||b.wall){ if(b.wall){ go('perch'); quake(7); sfx('crash'); b.vx=0; } else go('perch'); } }
    else if(b.st==='perch'){ b.vx=toward(b.vx,0,900*dt); b.vy=Math.min(b.vy+700*dt,300); if(b.tm>1.35*k) go('walk'); }
  },
  shade(b,dt,go,k){
    const d=Math.abs(p.x-b.x); b.swing=b.swing>0?b.swing+dt:0; if(b.swing>.27) b.swing=0;
    const slash=(w)=>{ b.swing=.001; b.way=-(b.way||1); b.sdir=w; sfx(b.rage?'fslash':'slash2',{rate:.85}); if(touch(w?[b.x-18,b.y-8,36,34]:[b.dir>0?b.x:b.x-44,b.y-32,44,32])) hurt(b.dir); };
    if(b.st==='walk'){ b.dir=facing(b); b.vx=toward(b.vx,d>46?b.dir*110:0,900*dt); if(b.tm>.5*k){ if(d<48) go('tel'); else { const r=Math.random(); if(r<.4){ go('ready'); } else if(r<.75){ go('jump'); b.vy=-385; b.floor=false; b.vx=Math.max(-170,Math.min(170,(p.x-b.x)/.6)); sfx('jump',{rate:.8}); } else if(b.rage) go('cast'); } } }
    else if(b.st==='tel'){ b.vx=0; if(b.tm>.24*k){ slash(); go('slash'); b.vx=b.dir*150; b.n=0; } }
    else if(b.st==='slash'){ b.vx=toward(b.vx,0,900*dt); if(b.tm>.36&&b.n<(b.rage?2:1)){ b.n++; b.dir=facing(b); b.tm=0; slash(); b.vx=b.dir*150; } else if(b.tm>.5) go('walk'); }
    else if(b.st==='ready'){ b.vx=0; if(b.tm>.22*k){ go('dash'); sfx('dash',{rate:.85}); } }
    else if(b.st==='dash'){ b.vx=b.dir*340; b.vy=0; ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:b.dir,l:.16}); if(b.tm>.26||b.wall){ b.vx=0; b.dir=facing(b); if(b.rage&&!b.twice){ b.twice=1; go('ready'); } else { b.twice=0; go('tel'); } } }
    else if(b.st==='jump'){ if(b.vy>60&&!b.done&&d<30){ b.done=1; b.vx=0; b.vy=330; slash(1); } if(b.done&&!b.floor&&touch([b.x-14,b.y-6,28,24])) hurt(Math.sign(p.x-b.x)||1); if(b.floor){ if(b.done){ quake(4); sfx('land'); if(b.rage) for(const s of [-1,1]) shots.push({k:'wave',x:b.x+s*10,y:b.y,vx:s*165,vy:0,g:0,life:1.2}); } b.done=0; b.vx=0; go('rest'); } }
    else if(b.st==='rest'){ if(b.tm>.42*k) go('walk'); }
    else if(b.st==='cast'){ b.vx=0; if(b.tm>.32&&!b.done){ b.done=1; slash(); shoot('cres',b.x+b.dir*16,b.y-13,b.dir>0?0:Math.PI,215); } if(b.tm>.62&&b.done===1){ b.done=2; slash(); shoot('cres',b.x+b.dir*16,b.y-13,b.dir>0?0:Math.PI,255); } if(b.tm>1){ b.done=0; go('walk'); } }
  },
  eater(b,dt,go,k){
    const ph=b.hp>b.max*.66?1:b.hp>b.max*.33?2:3, mid=(b.L+b.R)/2; if(ph!==b.ph){ if(b.ph){ sfx('roar',{rate:.8}); quake(9); shots=[]; bitsAt(b.x,b.y-30,40,BPAL.eater,220,80,4); go('walk'); } b.ph=ph; } b.rage=ph===3; const q=[1,1,.86,.7][ph];
    const hov=(x,y,v)=>{ b.vx=toward(b.vx,Math.max(-v,Math.min(v,(x-b.x)*2)),v*3*dt); b.vy=toward(b.vy,Math.max(-v,Math.min(v,(y-b.y)*2)),v*3*dt); };
    if(b.st!=='swoop') b.dir=facing(b);
    if(b.st==='walk'){ hov(mid+Math.sin(t*.7)*180,b.F-96+Math.sin(t*1.8)*14,130); if(b.tm>1*q){ b.c=(b.c||0)+1; b.n=0; const r=Math.random(); go(b.c%3===0?'low':ph>1&&r<.34?'beam':r<.56?'rain':r<.8?'aim':'ring'); if(ph===3&&b.c%5===2&&foes.filter(f=>f.mine&&!f.dead).length<2){ for(const s of [-1,1]) foes.push(newFoe('moth',b.x+s*50,b.y-10,{mine:1,hp:1,area:4})); sfx('flap'); } } }
    else if(b.st==='rain'){ hov(mid,b.F-106,160); const N=8+ph*3; if(b.tm>.4+b.n*.12&&b.n<N){ b.n++; const x=b.L+((b.n*97+b.c*53)%(b.R-b.L-20))+10; shoot('star',x,b.T+6,Math.PI/2,b.n%4?105:135,{fall:1}); if(b.n%4===0) shoot('star',p.x,b.T+6,Math.PI/2,125,{fall:1}); sfx('tick',{rate:1+b.n*.04}); } if(b.tm>.4+N*.12+.5) go('walk'); }
    else if(b.st==='ring'){ hov(b.x,b.y,20); if(b.tm>.5+b.n*.5&&b.n<ph){ const N=9+ph; for(let i=0;i<N;i++) shoot('star',b.x,b.y-24,i/N*6.283+b.n*.25,84); b.n++; sfx('orb',{rate:.7}); quake(3); } if(b.tm>.8+ph*.5) go('walk'); }
    else if(b.st==='beam'){ hov(mid,b.F-108,160); const N=ph===3?7:4; if(b.tm>.3+b.n*.3&&b.n<N){ const s=b.c%2?1:-1; const x=b.n%2?p.x:mid+s*(b.n-N/2)*(b.R-b.L-60)/N; addHaz('beam',Math.max(b.L+12,Math.min(b.R-12,x)),.7,.34,b.F); b.n++; } if(b.tm>.3+N*.3+1) go('walk'); }
    else if(b.st==='aim'){ const s=p.x<mid?1:-1; hov(mid+s*(b.R-b.L)*.42,p.y+6,260); b.dir=-s; if(b.tm>.75*q){ go('swoop'); sfx('shriek',{rate:.7}); b.sx=b.dir*(280+ph*25); } }
    else if(b.st==='swoop'){ b.vx=b.sx; b.vy=Math.sin(b.tm*7)*40; if(ph>1&&Math.random()<dt*9) shoot('star',b.x,b.y-14,-Math.PI/2+rand(-.4,.4),120,{g:260}); if(b.tm>1.3||b.sx>0&&b.x>b.R-40||b.sx<0&&b.x<b.L+40) go('low'); }
    else if(b.st==='low'){ hov(Math.max(b.L+50,Math.min(b.R-50,b.x)),b.F-26,170); if(b.tm>1.7*q) go('walk'); }
  }
};

/* ============ BOSS: σχέδια ============ */
const BRAMP = [['#c5d86a','#7d9a3c','#465c2a'],['#c99a5e','#8a5a3a','#5a3a2a'],['#fff3cf','#ecc888','#b98a55'],['#a4585a','#6a2a34','#3a1420'],['#ffffff','#b2e3f6','#6fa8d6'],['#dcd8bd','#8b8f86','#4b4f55'],['#f0e4c4','#cdb98c','#8a7a5c'],['#8fe0cf','#3f8f88','#1f4a50'],['#efe4ff','#9d8ad8','#574a92'],['#6b5a8a','#3a2f56','#1f1834']];
const drawBoss = b => lordBoss(b);
/* Η Σκιά έχει τις κινήσεις του ήρωα και άλλα χρώματα */
const BORG = {guard:[76,100],shade:[38,56]};
