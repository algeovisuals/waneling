/* ============ ΚΥΨΕΛΗ: μέλι, μεμβράνες, μέλισσες, ο Μελισσοκόμος, το Βάρος ============ */
SHELL[9] = ['#ffe08a','#f0a830','#8a5210'];
Object.assign(SIZE2,{bee:[16,14],grub:[24,14]}); Object.assign(HP2,{bee:4,grub:7}); FLY.add('bee');
/* μέλι στο πάτωμα: [x, πάτωμα, πλάτος] — βαραίνει τα πόδια. Μεμβράνες: σε πετάνε ψηλά */
const HONEY = [[551,108,7],[533,108,6],[552,142,6],[569,142,7],[484,110,8],[494,162,8]], PADS = [[509,142,3],[525,142,2],[573,108,2],[566,142,3],[498,110,3],[476,162,2]];
const onList = (L,x,y) => L.some(([a,b,w]) => x>=a*TS&&x<(a+w)*TS&&Math.abs(y-b*TS)<3);
function floorsReset(){ for(const c of FLOORS){ const open = save[c.id]&&!(c.boss&&!save[c.boss]), v = open?0:5; if(at(c.x,c.y)!==v){ if(open) breakWall(c); else { fill(c.x,c.y,c.w,c.h,5); chunks.clear(); } } } }
function hiveStep(dt,fall){
  if(p.floor && !p.dive){ const h = onList(HONEY,p.x,p.y); if(h){ if(!(p.sticky>0)) sfx('splat',{vol:.4,rate:.7}); p.sticky = .1; p.vx = Math.max(-58,Math.min(58,p.vx)); if(Math.abs(p.vx)>20&&Math.random()<dt*14) bits.push({x:p.x,y:p.y-1,vx:rand(-14,14),vy:rand(-50,-20),life:.4,c:'#ffc84a',s:2,g:260}); } }
  if(!p.floor && p.sticky>0 && p.vy<-250){ p.vy *= .8; p.sticky = 0; sfx('splat',{vol:.5,rate:1.2}); } p.sticky = Math.max(0,(p.sticky||0)-dt);
  if(p.dive && p.floor) diveLand();
  if(p.floor && onList(PADS,p.x,p.y)){ const o = PADS.find(([a,b,w]) => p.x>=a*TS&&p.x<(a+w)*TS&&Math.abs(p.y-b*TS)<3), big = p.bigPad; o.hit = t; p.vy = big?-700:-555; p.floor = false; p.coyote = p.buffer = 0; p.air = jumps(); p.airDash = true; sfx('flap',{rate:big?.45:.6,vol:1.2}); sfx('jump',{rate:.6,gap:0}); bitsAt(p.x,p.y-2,12,['#ffe08a','#f0a830','#ffffff'],110,70,2); } p.bigPad = false;
}
/* Βάρος: πέφτεις με όλη σου τη δύναμη */
function diveLand(){
  p.dive = 0; p.land = .2; p.inv = Math.max(p.inv,.3); p.bigPad = true; const R = has('k14')?80:54, dmg = 2.2*damage()*(has('k14')?1.5:1); quake(9); stop = .05; sfx('slam'); sfx('land',{rate:.6,gap:0}); fx('slam',p.x,p.y); dust(p.x,p.y,16);
  for(let i=0;i<26;i++){ const s = i&1?1:-1; bits.push({x:p.x+s*rand(4,R),y:p.y-2,vx:s*rand(20,110),vy:-rand(30,170),life:rand(.25,.55),c:['#ffe08a','#d9cfae','#ffffff'][i%3],s:rand(1,4)|0,g:420}); }
  for(const f of [...foes,...bosses]) if(Math.abs(f.x-p.x)<R+f.w/2 && f.y>p.y-34 && f.y-f.h<p.y+8){ const b = f.block; f.block = false; wound(f,dmg,Math.sign(f.x-p.x)||1,190); f.block = b; }
  const ty = Math.round(p.y/TS), c = FLOORS.find(c => !save[c.id] && ty===c.y && p.x+5>c.x*TS && p.x-5<(c.x+c.w)*TS && at(c.x,c.y)===5);
  if(c){ save[c.id] = true; store(); breakWall(c); sfx('wall'); sfx('crash',{gap:0}); quake(12); stop = .1; for(let i=0;i<c.w;i++) bitsAt((c.x+i+.5)*TS,c.y*TS+6,18,ROCK[areaAt(c.x,c.y)].r,170,60,5); p.floor = false; p.vy = 200; p.bigPad = false; }
}
BAG.dive = ['Weight','Somebody carried it once, so as not to float away.']; ICON.dive = b => { b.poly([[-6,-6],[6,-6],[8,5],[-8,5]],'#8b8f86'); b.poly([[-6,-6],[-2,-6],[-4,5],[-8,5]],'#d9dccb'); b.ell(0,-8,3,3,'#8b8f86'); b.rect(-1,-9,3,2,'#0a0c14'); b.poly([[-4,-2],[4,-2],[0,3]],'#ffc84a'); };
CHARMS.k14 = ['Brass Sole','The ground remembers you a little longer.']; CHARMS.k15 = ['Amber Drop','There’s an ant in it. The ant is in no hurry.'];
ICON.k14 = b => { b.poly([[-7,2],[-3,-5],[3,-5],[8,2],[8,6],[-7,6]],'#c9822a'); b.rect(-7,4,16,3,'#6a3c0c'); b.line(-4,-3,2,-3,'#ffe08a'); }; ICON.k15 = b => { b.poly([[0,-8],[5,0],[4,5],[0,7],[-4,5],[-5,0]],'#f0a830'); b.poly([[-1,-5],[1,-3],[-2,2],[-3,0]],'#ffe08a'); b.rect(-1,1,4,1,'#3a1c08'); b.rect(0,0,1,3,'#3a1c08'); };

const hx = (b,x,y,r,c) => b.poly([[x,y-r],[x+r*.87,y-r*.5],[x+r*.87,y+r*.5],[x,y+r],[x-r*.87,y+r*.5],[x-r*.87,y-r*.5]],c);
const padArt = (w,k) => sprite('pad'+w+k,w*TS+8,24,4,14,b => { const W=w*TS, d=[0,5,-4,2][k]; b.rect(0,-1,3,6,'#8a5210'); b.rect(W-3,-1,3,6,'#8a5210'); b.rect(0,-2,3,2,'#ffe08a'); b.rect(W-3,-2,3,2,'#ffe08a'); for(let x=2;x<W-2;x++){ const y=Math.round(Math.sin((x-2)/(W-4)*Math.PI)*(d-2)); b.rect(x,y,1,3,x%5===0?'#c9822a':'#f0b93c'); b.px(x,y,'#fff6d0'); } });
function hiveDraw(cx,cy){
  const vis = (x,y,w) => x+w>cx-20&&x<cx+VW+20&&y>cy-40&&y<cy+VH+40;
  for(const [x,y,w] of HONEY){ if(!vis(x*TS,y*TS,w*TS)) continue; g.drawImage(sprite('honey'+w,w*TS+8,22,4,6,b => { const W=w*TS; for(let i=-2;i<W+2;i++){ const h=3+Math.round(hash(i>>2,w)*2), dr=hash(i>>2,w+9)>.6?5+hash(i>>2,3)*7|0:3; b.rect(i,-h,1,h+dr,'#d8902a'); b.px(i,-h,'#fff0a8'); b.rect(i,-h+1,1,2,'#f0b93c'); } for(let k=0;k<w;k++) b.rect(6+k*TS+hash(k,1)*6,-2,3,1,'#fff6d0'); }),x*TS-4,y*TS-6); for(let k=0;k<2;k++){ const a=(t*.5+k*.5+hash(x,k))%1; g.fillStyle='#ffe08a'; g.fillRect(Math.round((x+hash(x,Math.floor(t*.5+k*.5+hash(x,k)))*w)*TS),y*TS-3-(a>.8?0:Math.round(a*4)),a>.8?5:3,a>.8?1:2); } lamp((x+w/2)*TS,y*TS-4,50,[255,190,60]); }
  for(const o of PADS){ const [x,y,w]=o; if(!vis(x*TS,y*TS,w*TS)) continue; const a=t-(o.hit??-9); g.drawImage(padArt(w,a<.07?1:a<.16?2:a<.26?3:0),x*TS-4,y*TS-15); lamp((x+w/2)*TS,y*TS-6,34,[255,200,80]); }
  for(const c of FLOORS) if(at(c.x,c.y)===5&&vis(c.x*TS,c.y*TS,c.w*TS)) for(let i=0;i<c.w;i++) g.drawImage(sprite('fl'+i%3+(c.w>3),16,20,0,2,b => { b.line(2+i%3*3,3,7,9,'#07080c'); b.line(7,9,4+i%3*2,16,'#07080c'); b.line(7,9,14,6+i%3*2,'#07080c'); b.rect(0,1,16,1,'#07080c'); if(i%3===1) b.rect(6,3,3,2,'#07080c'); }),(c.x+i)*TS,c.y*TS-2);
  if(p.dive>.13){ g.globalAlpha=.75; for(let i=0;i<5;i++){ g.fillStyle=['#ffe08a','#ffffff'][i&1]; const L=16+hash(i,Math.floor(t*30))*26; g.fillRect(Math.round(p.x-8+i*4),Math.round(p.y-24-L),1+(i===2),L); } g.globalAlpha=1; lamp(p.x,p.y-10,56,[255,220,120]); }
}

/* --- εχθροί --- */
function grubPop(f){ if(night()<1) return; for(let i=0;i<3;i++) shots.push({k:'glob',x:f.x,y:f.y-10,vx:(i-1)*80+rand(-15,15),vy:-190-rand(0,40),g:480,life:2.4}); sfx('spit',{x:f.x,y:f.y,rate:.7}); }
Object.assign(FOEART,{
  bee(b,f,S,t){
    const a=f.st==='aim', d=f.st==='dive', k=f.st==='stuck', w=k?2:Math.round(Math.sin(t*46))*5, tl=d||k?6:a?-3:0;
    for(const s of [0,1]) b.poly([[-1+s*4,-12],[-9+s*6,-23-w+s*2],[-3+s*7,-25-w],[4+s*2,-13]],s?'#ffffff':'#c8d8e0');
    b.poly([[-4,-12],[-12,-9+tl*.5],[-15,-4+tl],[-10,-2+tl],[-3,-3]],S[1]); b.line(-8,-11+tl*.3,-7,-2+tl*.4,'#3a2f42',2); b.line(-12,-8+tl*.6,-11,-2+tl*.8,'#3a2f42',2); b.line(-15,-4+tl,-20,-1+tl*1.4,'#ffffff',a?2:1);
    b.ell(1,-8,6,5.5,'#6a5a6e'); b.ell(1,-10,5,3,S[0]); b.ell(8,-9,4.5,4.5,'#3a2f42'); eye(b,8,-11,a||d); b.line(9,-13,13,-18,'#3a2f42'); b.line(7,-13,9,-19,'#3a2f42'); b.line(0,-3,-1,1,'#3a2f42'); b.line(3,-3,4,1,'#3a2f42');
  },
  grub(b,f,S,t){
    const q=f.st==='swell'?3:0, s=t*(Math.abs(f.vx)>3?7:2); for(let i=4;i>=0;i--){ const y=Math.max(0,Math.sin(s-i*.9))*3, x=-13+i*6; b.ell(x,-6-y-q*.5,5.5+q*.5+(i===3?1:0),6+q*.7,i&1?'#fff0c8':'#f0d090'); b.rect(x-3,-2-y*.4,2,2,'#8a5210'); b.px(x-1,-10-y,'#ffffff'); }
    b.ell(14,-7,5,5,S[1]); b.ell(13,-9,3,2,S[0]); eye(b,14,-9,q>0); b.poly([[17,-6],[21,-4],[17,-2]],'#8a5210'); if(q) b.ell(20,-5,3,3,'#ffc84a');
  }
});
Object.assign(FOE2,{
  bee(f,dt,go){
    f.drop=true; if(f.knock>0){ f.knock-=dt; f.vx*=1-4*dt; f.vy*=1-4*dt; if(f.st==='stuck') go('idle'); }
    else if(f.st==='idle'){ const see=sees(f,170,120), A=t*1.9+f.seed, tx=see?p.x+Math.cos(A)*70:f.hx+Math.cos(A*.6)*34, ty=see?p.y-52+Math.sin(A*1.7)*18:f.hy+Math.sin(A)*14; f.vx=toward(f.vx,Math.max(-120,Math.min(120,(tx-f.x)*3)),420*dt); f.vy=toward(f.vy,Math.max(-100,Math.min(100,(ty-f.y)*3)),420*dt); f.dir=see?facing(f):heading(f); if(see&&f.tm>1.5) go('aim'); }
    else if(f.st==='aim'){ f.vx=-f.dir*26; f.vy=-22; f.dir=facing(f); if(f.tm>.4){ go('dive'); sfx('dash',{x:f.x,y:f.y,vol:.5,rate:1.5}); const a=aim(f.x,f.y-6); f.vx=Math.cos(a)*290; f.vy=Math.sin(a)*290; f.drop=false; } }
    else if(f.st==='dive'){ f.drop=false; if(f.floor||f.wall){ go('stuck'); f.vx=f.vy=0; sfx('clank',{x:f.x,y:f.y,vol:.5,rate:1.6}); bitsAt(f.x,f.y,6,['#ffe08a','#ffffff'],80,40,2); } else if(f.tm>.7) go('idle'); }
    else { f.vx=0; f.vy=20; f.drop=false; if(f.tm>1.1){ go('idle'); f.vy=-90; } }
    moveBody(f,dt);
  },
  grub(f,dt,go){
    f.vy=Math.min(f.vy+T.GRAVITY*dt,T.MAX_FALL); if(f.knock>0){ f.knock-=dt; f.vx=toward(f.vx,0,700*dt); if(edgeAt(f,Math.sign(f.vx))) f.vx=0; }
    else if(f.st==='idle'){ const see=sees(f,150,60); if(see) f.dir=facing(f); f.vx=f.dir*(see?20:12)*(1+Math.sin(t*7)*.6); if(edgeAt(f,f.dir)||f.wall){ if(see) f.vx=0; else if(f.turn<=0){ turnBack(f); } } if(see&&f.tm>1.6){ go('swell'); f.vx=0; } }
    else if(f.st==='swell'){ f.vx=0; if(f.tm>.5){ go('idle'); sfx('spit',{x:f.x,y:f.y}); for(const q of [.75,1.05]){ const G=480; shots.push({k:'glob',x:f.x+f.dir*16,y:f.y-10,vx:Math.max(-200,Math.min(200,(p.x-f.x)/q)),vy:-G*q/2,g:G,life:3}); } } }
    moveBody(f,dt);
  }
});
BEASTS.bee = ['Worker','She made the wax the temple burned. She’s still making it, in her sleep, for candles that aren’t there.']; BEASTS.grub = ['Honeygrub','One day it will be something. The one who was supposed to tell it when to stop eating is asleep.'];
Object.assign(SHOT,{
  bee:()=>sprite('sbee'+(Math.floor(t*24)%2),18,16,9,8,b=>{ const w=Math.floor(t*24)%2; b.poly([[-1,-2],[-5,-7+w*3],[1,-7+w*3],[2,-2]],'#ffffff'); b.ell(0,1,5,3,'#f0a830'); b.rect(-2,-1,2,5,'#3a1c08'); b.rect(2,-1,1,5,'#3a1c08'); b.px(-6,1,'#ffffff'); }),
  smog:()=>sprite('smog'+(Math.floor(t*7)%3),34,34,17,17,b=>{ const k=Math.floor(t*7)%3; for(const [x,y,r] of [[-5,2,8],[5,3,7],[0,-4,8]]) b.ell(x+(k===1?1:0),y-(k===2?1:0),r,r,'#6a6270'); for(const [x,y,r] of [[-6,0,5],[3,-5,5]]) b.ell(x,y-(k===2?1:0),r,r,'#a49aa8'); b.ell(-2,-6,3,2,'#d8d0d8'); })
});

/* --- Μελισσοκόμος --- */
Object.assign(BSIZE,{keeper:[24,48]}); BPAL.keeper = ['#f4ecd0','#f0a830','#8a5210']; BRAMP.push(['#fffaf0','#e8dcc0','#a8987a'],['#ffe08a','#f0a830','#8a5210']);
LORDS.keeper = '“Let them rest.” They were working themselves to death for the temple’s wax, so he smoked them to sleep. No wax, no candles. He never found out what it cost.';
Object.assign(BOSSAI,{
  keeper(b,dt,go,k){
    if(b.st==='walk'){ b.dir=facing(b); const d=Math.abs(p.x-b.x); b.vx=b.dir*(d>78?46:-26); if(b.tm>.8*k){ b.vx=0; b.n=0; const r=Math.random(); go(d<76&&r<.55?'tel':r<.36?'puff':r<.66?'swarm':r<.86?'leap':'drip'); if(b.st==='tel') sfx('snort',{rate:.9}); } }
    else if(b.st==='tel'){ b.vx=0; if(b.tm>.46*k){ go('smash'); sfx('slam'); quake(8); const X=b.x+b.dir*46; fx('slam',X,b.y); if(touch([b.dir>0?b.x+4:b.x-68,b.y-44,64,46])) hurt(b.dir); for(let i=0;i<(b.rage?4:3);i++) shots.push({k:'glob',x:X,y:b.y-8,vx:b.dir*(30+i*58)-20,vy:-230+i*14,g:480,life:2.6}); } }
    else if(b.st==='smash'){ b.vx=0; if(b.tm>.7*k){ if(b.rage&&b.n<1&&Math.abs(p.x-b.x)<110){ b.n++; b.dir=facing(b); go('tel'); b.tm=.12; } else go('walk'); } }
    else if(b.st==='puff'){ b.vx=0; const N=b.rage?5:3; if(b.tm>.35+b.n*.3&&b.n<N){ b.n++; shoot('smog',b.x+b.dir*30,b.y-(b.n&1?12:34),b.dir>0?0:Math.PI,b.n&1?82:104,{life:3.4}); sfx('fizzle',{rate:.7}); } if(b.tm>.35+N*.3+.45) go('walk'); }
    else if(b.st==='swarm'){ b.vx=0; const N=b.rage?6:4; if(b.tm<.1&&!b.done){ b.done=1; sfx('roar',{rate:.8,vol:.6}); } if(b.tm>.5+b.n*.2&&b.n<N){ b.n++; const x=b.x-b.dir*8, y=b.y-54; shoot('bee',x,y,aim(x,y)+(b.n-(N+1)/2)*.22,145); sfx('spit',{rate:1.7,gap:.05}); } if(b.tm>.5+N*.2+.5){ b.done=0; go('walk'); } }
    else if(b.st==='leap'){ if(b.tm>.32&&!b.done){ b.done=1; b.vy=-430; b.floor=false; b.vx=Math.max(-210,Math.min(210,(p.x-b.x)/.9)); sfx('jump',{rate:.5}); } if(!b.done) b.vx=0; if(b.done&&b.floor&&b.tm>.5){ b.done=0; b.vx=0; go('smash'); b.n=1; quake(10); sfx('slam'); fx('slam',b.x,b.y); for(const s of [-1,1]) shots.push({k:'wave',x:b.x+s*16,y:b.y,vx:s*125,vy:0,g:0,life:2.2}); } }
    else if(b.st==='drip'){ b.vx=0; const N=b.rage?9:7; if(b.tm<.1&&!b.done){ b.done=1; quake(6); sfx('rumble',{vol:.5,rate:1.6}); } if(b.tm>.6+b.n*.17&&b.n<N){ b.n++; shoot('glob',b.n%3?rand(b.L+12,b.R-12):p.x,b.T+6,Math.PI/2,25,{g:230,fall:1}); } if(b.tm>.6+N*.17+.5){ b.done=0; go('walk'); } }
  }
});
Object.assign(BOSSART,{
  keeper(b,f,t){
    const w=Math.abs(f.vx)>10?Math.sin(t*7)*4:0, s=Math.round(Math.sin(t*2)), l=f.st==='tel'?-5:f.st==='smash'?6:0, C='#e8dcc0', D='#a8987a';
    b.line(-6,-16,-7-w,-3,D,7); b.line(6,-16,7+w,-3,C,7); b.rect(-13-w,-5,12,5,'#4a3020'); b.rect(3+w,-5,12,5,'#4a3020');
    b.poly([[-14+l*.6,-46+s],[13+l*.6,-46+s],[17+l*.2,-26],[14,-11],[-15,-11],[-17,-26]],C); b.poly([[-6+l*.5,-44+s],[8+l*.5,-44+s],[10,-13],[-7,-13]],'#8a5210'); hx(b,2+l*.4,-29,7,'#f0a830'); hx(b,2+l*.4,-29,4,'#ffe08a'); b.line(-16,-18,15,-18,'#4a3020',2);
    /* καλαθάκι με κυψέλη στην πλάτη */
    b.ell(-17+l*.3,-38+s,8,11,'#c9822a'); for(let i=-2;i<3;i++) b.line(-24+l*.3,-38+s+i*4,-11+l*.3,-38+s+i*4,'#8a5210'); b.ell(-18+l*.3,-33+s,2,2,'#2a1408');
    /* κεφάλι: καπέλο με δίχτυ */
    const X=3+l, Y=-56+s; b.ell(X,Y,9,9,'#3a2f42'); for(let j=-7;j<8;j+=3) for(let i=-7;i<8;i+=3) if(i*i+j*j<60) b.px(X+i+((j/3)&1),Y+j,'#8a7a6a'); b.rect(X+1,Y-3,3,3,f.rage?'#ff4a2a':'#ffe08a'); b.rect(X+6,Y-3,2,3,f.rage?'#ff4a2a':'#ffe08a'); b.poly([[X-19,Y-7],[X+20,Y-7],[X+16,Y-10],[X-15,Y-10]],'#f0a830'); b.poly([[X-10,Y-10],[X-8,Y-19],[X+9,Y-19],[X+11,Y-10]],'#f0a830'); b.rect(X-10,Y-12,21,2,'#8f1b2b'); b.poly([[X-11,Y+6],[X+11,Y+6],[X+14,Y+12],[X-14,Y+12]],'#a8987a');
    /* κουτάλα του μελιού */
    const a=f.st==='tel'?-2.35:f.st==='smash'?Math.min(.62,-1.4+f.tm*24):f.st==='drip'?-1.57:-1.15+s*.03, sx=13+l*.8, sy=-40+s, hxx=sx+Math.cos(a)*10, hyy=sy+Math.sin(a)*10+3; b.line(sx,sy,hxx,hyy,C,6); const ex=hxx+Math.cos(a)*36, ey=hyy+Math.sin(a)*36; b.line(hxx-Math.cos(a)*9,hyy-Math.sin(a)*9,ex,ey,'#6a3c1c',3); for(let i=0;i<5;i++){ const q=i*3.4-3, r=[4,7,8,7,4][i]; b.line(ex+Math.cos(a)*q-Math.sin(a)*r,ey+Math.sin(a)*q+Math.cos(a)*r,ex+Math.cos(a)*q+Math.sin(a)*r,ey+Math.sin(a)*q-Math.cos(a)*r,i&1?'#f0a830':'#ffe08a',2); } b.line(ex,ey+5,ex+1,ey+10+Math.abs(Math.sin(t*3))*4,'#ffe08a',2);
    /* καπνιστήρι */
    const pf=f.st==='puff', ax=pf?20:-14+l, ay=pf?-26+s:-20+s; b.line(-12+l*.7,-41+s,ax-(pf?6:0),ay,D,6); b.rect(ax-4,ay-3,10,11,'#8b8f86'); b.rect(ax-4,ay-3,3,11,'#d9dccb'); b.poly([[ax-4,ay-3],[ax+6,ay-3],[ax+11,ay-9],[ax+7,ay-11]],'#8b8f86'); if(Math.floor(t*4)%3) b.ell(ax+11,ay-14-Math.floor(t*8)%4,3,3,'#a49aa8');
  }
});

/* --- Μελπώ, η μέλισσα που παραιτήθηκε --- */
NPCS.push({id:'melpo',x:480,y:110}); WHO.melpo = ['Melpo',2,1.4];
NPCART.melpo = (b,t) => { const s=Math.round(Math.sin(t*1.3)); b.line(-14,0,-6,-13,'#6a5240',2); b.line(12,0,3,-13,'#6a5240',2); b.poly([[-17,-22],[-14,-23],[10,-6],[8,-3]],'#8f1b2b'); b.poly([[-9,-24+s],[-17,-34+s],[-9,-36+s],[-4,-26+s]],'#cfd8d8'); b.poly([[-7,-19+s],[4,-13+s],[12,-7],[7,-3],[-6,-10]],'#ffc84a'); b.line(1,-16+s,-3,-8,'#40302a',2); b.line(7,-12,3,-5,'#40302a',2); b.ell(-8,-22+s,6.5,6,'#c99a3a'); b.rect(-8,-25+s,9,4,'#1a1420'); b.rect(-7,-24+s,2,1,'#ffffff'); b.rect(-3,-24+s,2,1,'#ffffff'); b.line(-10,-27+s,-13,-33+s,'#40302a'); b.line(-7,-28+s,-7,-34+s,'#40302a'); b.line(4,-15+s,10,-19+s,'#40302a'); b.rect(9,-24+s,6,7,'#9af0e0'); b.line(12,-24+s,15,-30+s,'#d8322f'); b.rect(8,-25+s,8,2,'#fff3cf'); };
DIALOG.melpo = n => {
  if(save.eater) return ['There’s light. So, in theory, it’s day. So, in theory, I have work.','...In theory.'];
  if(save.keeper) return n%2?['Hear that? They’re humming slightly wrong. Somebody’s doing as she pleases. I’m so proud.','I built every floor in this place. I’ll tell you a secret: I was bored.']:['They woke up. They don’t know what to do. I told them, “Sit down.” They looked at me as if I’d spoken Flower.','He wasn’t bad. He was sorry for us. He just thought quiet was the same thing as peace.'];
  if(!n) return ['You’re standing in my light. ...All right, there isn’t any. You’re standing in my shade.','Melpo. Worker number forty thousand and twelve. Former.','We made wax for the temple. The bigger the wishes got, the more wax they wanted. One day I flew out, came back, and realised it made no difference which of us had. So I sat down.'];
  return ['His smoke keeps them half asleep. They work in their dreams. I just held my breath.','The membranes are so we don’t break our legs. Some of us used them for fun. One of us. Me.']; };
STONES.push({x:528,y:142,s:['Cell 1: honey. Cell 2: honey. Cell 3: honey.','Cell 40,012: “popped out”.']},{x:499,y:162,s:['Whoever got this far fell. And whoever fell on purpose knew something.']});
