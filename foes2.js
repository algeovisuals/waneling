/* ============ ΣΥΝΝΕΦΑ ΚΑΙ ΒΥΘΟΣ: εχθροί και boss ============ */
SHELL.push(['#ffe0c0','#c98a6a','#7a4a4a'],['#9af0e0','#2f8fa0','#1a4a6a']);
Object.assign(SIZE2,{gull:[16,12],sailor:[14,26],turret:[20,18],fish:[18,12],jelly:[16,18],crab:[24,14]});
Object.assign(HP2,{gull:4,sailor:7,turret:6,fish:4,jelly:4,crab:7});
for(const k of ['gull','fish','jelly']) FLY.add(k);
Object.assign(FOEART,{
  gull(b,f,S,t){
    const d=f.st==='dive', w=d?-9:Math.sin(t*(f.st==='aim'?18:9))*9;
    b.poly([[-3,-13],[-15,-17-w],[-24,-12-w*1.1],[-13,-9]],'#cfd8d8'); b.poly([[-1,-13],[8,-19-w],[17,-20-w*1.2],[11,-13],[4,-9]],'#f4f8f4'); b.poly([[14,-20-w*1.1],[17,-20-w*1.2],[12,-14]],'#4b4f55'); b.poly([[-24,-12-w*1.1],[-20,-14-w],[-19,-11-w*.8]],'#4b4f55');
    b.poly([[-10,-10],[-17,-8],[-12,-13]],'#cfd8d8'); b.ell(0,-10,9,5,'#f4f8f4'); b.ell(8,-14,4.5,4,'#f4f8f4'); b.poly([[11,-15],[19,-13],[11,-11]],'#ff8a3c'); eye(b,8,-16,f.st==='aim'||d); b.line(-1,-5,-3,-2,'#ff8a3c');
  },
  sailor(b,f,S,t){
    const tel=f.st==='tel', shot=f.st==='shot', w=Math.abs(f.vx)>5?Math.sin(t*8)*3:0, s=Math.round(Math.sin(t*2)), G='#a8c0c8', D='#5a7484';
    b.line(-3,-8,-3-w,-1,D,3); b.line(3,-8,3+w,-1,G,3); b.poly([[-7,-23+s],[6,-23+s],[8,-7],[-8,-7]],'#4f5aa8'); b.rect(-1,-22+s,2,14,'#ffc84a'); b.rect(-7,-12+s,14,2,'#2c3268'); for(let i=0;i<3;i++) b.line(-3,-19+s+i*3,3,-19+s+i*3,G);
    b.ell(1,-28+s,5,5.5,G); b.rect(1,-30+s,3,3,'#141a24'); b.rect(5,-30+s,2,3,'#141a24'); b.rect(0,-25+s,6,1,'#141a24'); b.poly([[-7,-31+s],[9,-31+s],[6,-36+s],[1,-38+s],[-5,-35+s]],'#2c3268'); b.rect(0,-35+s,3,2,'#ffc84a');
    const a=tel?-3:shot?3:0; b.line(4,-19+s,12-a*.4,-17+s+a,G,3); b.rect(11-a*.4,-20+s+a,10,3,'#6a5240'); b.rect(17-a*.4,-21+s+a,6,2,'#8b8f86'); if(tel&&t*20%2<1) b.rect(23,-21+s+a,2,2,'#ffc84a');
  },
  turret(b,f,S,t){
    const k=f.st==='tel'?Math.round(Math.sin(t*50)):0, r=f.st==='shot'?-4:0; b.rect(-11,-5,22,5,'#6a5240'); b.rect(-11,-5,22,1,'#a4886a'); b.ell(-6,-3,4,4,'#4b4f55'); b.ell(6,-3,4,4,'#4b4f55'); b.ell(-6,-3,1.5,1.5,'#d9dccb'); b.ell(6,-3,1.5,1.5,'#d9dccb');
    b.poly([[-10+r+k,-16],[8+r+k,-20],[14+r+k,-18],[14+r+k,-9],[8+r+k,-8],[-10+r+k,-7]],'#4b4f55'); b.rect(6+r+k,-20,3,12,'#8b8f86'); b.rect(12+r+k,-18,3,9,'#8b8f86'); b.ell(14+r+k,-13.5,2,3.4,'#120a0a'); eye(b,-4+r+k,-14,f.st==='tel'); b.line(-9+r,-16,-12+r,-21,'#6a5240'); if(f.st==='tel') b.rect(-13+r,-23,3,3,'#ffc84a');
  },
  fish(b,f,S,t){
    const d=f.st==='dive', s=Math.sin(t*(d?22:8))*3, m=f.st==='aim'||d?3:1; b.poly([[-9,-7],[-18,-13+s],[-15,-7+s*.6],[-18,-1+s]],S[2]); b.ell(-1,-7,11,6,S[1]); b.poly([[-4,-12],[2,-19],[6,-12]],S[2]); b.poly([[-3,-3],[1,3],[4,-2]],S[2]); b.line(-8,-8,4,-9,S[0]);
    b.poly([[6,-7-m],[13,-8-m],[11,-7],[13,-5+m],[6,-5+m]],BODY[2]); for(let i=0;i<3;i++){ b.px(7+i*2,-7-m+1,'#ffffff'); b.px(7+i*2,-5+m-1,'#ffffff'); } eye(b,4,-11,d);
  },
  jelly(b,f,S,t){
    const p1=Math.sin(t*3+f.seed), z=f.st==='zap'; for(let i=-2;i<3;i++) for(let k=0;k<13+i%2*3;k++) b.px(i*3+Math.sin(k*.5+t*4+i)*1.8,-9+k-p1*1.5,k%4===3&&z?'#ffffff':S[k>8?2:1]);
    b.poly([[-9-p1,-9],[-8-p1,-16],[-3,-21+p1],[3,-21+p1],[8+p1,-16],[9+p1,-9]],z?'#e8fffa':S[1]); b.ell(-2,-16,3,2.4,S[0]); b.rect(-9-p1,-10,19+p1*2,2,S[0]); eye(b,-3,-14,z); eye(b,2,-14,z);
    if(z) for(let i=0;i<8;i++){ const a=i*.785+t*9; b.line(Math.cos(a)*11,-13+Math.sin(a)*10,Math.cos(a+.2)*17,-13+Math.sin(a+.2)*15,'#e8fffa'); }
  },
  crab(b,f,S,t){
    const g=f.st==='guard', a=f.st==='tel', sn=f.st==='snap', w=Math.abs(f.vx)>4?Math.sin(t*14)*2:0; for(const s of [-1,1]) for(let i=0;i<3;i++){ const x=s*(5+i*4); b.line(x,-6,x+s*4,-8+(i+w)%2,'#8f1b2b',2); b.line(x+s*4,-8,x+s*5+w*(i%2?1:-1),-1,'#8f1b2b'); }
    b.poly([[-12,-6],[-10,-13],[-4,-16],[5,-16],[11,-13],[13,-6],[8,-3],[-8,-3]],'#d8322f'); for(const x of [-6,0,6]) b.ell(x,-11,1.5,1.5,'#ff8a6a'); b.line(-3,-15,-4,-20,'#8f1b2b'); b.line(4,-15,5,-20,'#8f1b2b'); eye(b,-5,-22,a); eye(b,4,-22,a);
    const cx=g?10:sn?21:a?6:15, cy=g?-14:sn?-9:a?-17:-10; b.line(9,-9,cx-2,cy,'#8f1b2b',3); b.poly([[cx-4,cy-5],[cx+4,cy-7],[cx+9,cy-3],[cx+3,cy-1]],'#d8322f'); b.poly([[cx-4,cy+4],[cx+4,cy+5],[cx+9,cy+(sn?-1:2)],[cx+2,cy]],'#d8322f'); if(g){ b.poly([[8,-22],[15,-20],[17,-8],[12,-1],[8,-3]],'#d8322f'); b.line(12,-19,13,-4,'#ff8a6a'); }
  }
});
const swimStep = (f,dt) => { const x=f.x, y=f.y; f.drop=true; moveBody(f,dt); if(!wet(f.x,f.y-f.h)){ f.y=Math.max(y,(WATER+1)*TS+f.h); f.vy=Math.abs(f.vy)*.4; } };
Object.assign(FOE2,{
  gull:FOE2.crow,
  sailor(f,dt,go){
    f.vy=Math.min(f.vy+T.GRAVITY*dt,T.MAX_FALL); const see=sees(f,190,44);
    if(f.knock>0){ f.knock-=dt; f.vx=toward(f.vx,0,700*dt); if(edgeAt(f,Math.sign(f.vx))) f.vx=0; }
    else if(f.st==='idle'){ const d=Math.abs(p.x-f.x); if(see) f.dir=facing(f); f.vx=see?(d<64?-f.dir*34:0):f.dir*18; if(edgeAt(f,Math.sign(f.vx))||f.wall){ if(see) f.vx=0; else if(f.turn<=0){ turnBack(f); } } if(see&&f.tm>1.25){ go('tel'); f.vx=0; sfx('crack',{x:f.x,y:f.y}); } }
    else if(f.st==='tel'){ f.vx=0; if(f.tm>.5){ go('shot'); shoot('ball',f.x+f.dir*22,f.y-17,f.dir>0?0:Math.PI,235); sfx('cannon',{x:f.x,y:f.y,vol:.45,rate:1.9}); bitsAt(f.x+f.dir*22,f.y-17,8,['#fff0a8','#8b8f86'],80,10,2); f.vx=-f.dir*60; } }
    else { f.vx=toward(f.vx,0,300*dt); if(edgeAt(f,Math.sign(f.vx))) f.vx=0; if(f.tm>.35) go('idle'); }
    moveBody(f,dt);
  },
  turret(f,dt,go){
    f.vx=0; const see=sees(f,230,110); if(f.st==='idle'){ if(see) f.dir=facing(f); if(see&&f.tm>1.7){ go('tel'); sfx('fizzle',{x:f.x,y:f.y,vol:.4}); } }
    else if(f.st==='tel'){ if(f.tm>.6){ go('shot'); const T0=.8, g=420; shots.push({k:'ball',x:f.x+f.dir*14,y:f.y-14,vx:Math.max(-260,Math.min(260,(p.x-f.x)/T0)),vy:(p.y-8-f.y+14)/T0-g*T0/2,g,life:3}); sfx('cannon',{x:f.x,y:f.y,vol:.6,rate:1.4}); bitsAt(f.x+f.dir*18,f.y-14,12,['#fff0a8','#8b8f86','#ff8a3c'],110,20,3); } }
    else if(f.tm>.4) go('idle');
  },
  fish(f,dt,go){
    if(f.knock>0){ f.knock-=dt; f.vx*=1-4*dt; f.vy*=1-4*dt; }
    else if(f.st==='idle'){ const see=sees(f,140,90)&&wet(p.x,p.y-8), tx=f.hx+Math.sin(t*.6+f.seed)*54, ty=f.hy+Math.sin(t*1.1+f.seed)*12; f.vx=toward(f.vx,Math.max(-46,Math.min(46,(tx-f.x)*1.6)),150*dt); f.vy=toward(f.vy,Math.max(-40,Math.min(40,(ty-f.y)*1.6)),150*dt); f.dir=see?facing(f):heading(f); if(see&&f.tm>1) go('aim'); }
    else if(f.st==='aim'){ f.vx=-f.dir*22; f.vy=0; f.dir=facing(f); if(f.tm>.42){ go('dive'); sfx('swim',{x:f.x,y:f.y}); const a=aim(f.x,f.y-6); f.vx=Math.cos(a)*225; f.vy=Math.sin(a)*225; } }
    else if(f.tm>.6||f.wall) go('idle'); swimStep(f,dt);
  },
  jelly(f,dt,go){
    if(f.knock>0) f.knock-=dt; const see=sees(f,120,100); if(f.st==='zap'){ f.vx*=1-3*dt; f.vy*=1-3*dt; if(f.tm>.25&&f.tm<.9&&touch([f.x-19,f.y-30,38,36])) hurt(Math.sign(p.x-f.x)||1); if(f.tm>1){ go('idle'); } }
    else { const tx=see?p.x:f.hx+Math.sin(t*.5+f.seed)*20, ty=see?p.y+4:f.hy, k=Math.max(0,Math.sin(t*3+f.seed)); f.vx=toward(f.vx,Math.sign(tx-f.x)*26*k,80*dt); f.vy=toward(f.vy,Math.sign(ty-f.y)*34*k,90*dt); if(see&&f.tm>1.6&&Math.hypot(p.x-f.x,p.y-f.y)<44){ go('zap'); sfx('orb',{x:f.x,y:f.y,rate:1.7}); } } swimStep(f,dt);
  },
  crab(f,dt,go){
    f.vy=Math.min(f.vy+300*dt,160); const see=sees(f,130,50), d=Math.abs(p.x-f.x); if(see&&f.st!=='snap') f.dir=facing(f); f.block=f.st==='guard';
    if(f.knock>0){ f.knock-=dt; f.vx=toward(f.vx,0,500*dt); } else if(f.st==='idle'){ f.vx=see?f.dir*30:Math.sin(t*.6+f.seed)*22; if(edgeAt(f,Math.sign(f.vx))) f.vx=0; if(see&&f.tm>.8) go(d<44?'tel':'guard'); }
    else if(f.st==='guard'){ f.vx=f.dir*24; if(edgeAt(f,f.dir)||d<34) f.vx=0; if(d<40&&f.tm>.5) go('tel'); if(f.tm>2.4) go('idle'); }
    else if(f.st==='tel'){ f.vx=0; if(f.tm>.36){ go('snap'); sfx('clank',{x:f.x,y:f.y,rate:.7}); } } else { f.vx=0; if(f.tm<.14&&touch([f.x+(f.dir>0?4:-32),f.y-18,28,16])) hurt(f.dir); if(f.tm>.7) go('idle'); }
    moveBody(f,dt);
  }
});
Object.assign(SHOT,{
  ball:()=>sprite('ball',14,14,7,7,b=>{ b.ell(0,0,4,4,'#4b4f55'); b.ell(-1,-1,2,2,'#8b8f86'); b.px(-2,-2,'#ffffff'); }),
  bub:()=>sprite('bub'+(Math.floor(t*6)%2),18,18,9,9,b=>{ const r=5+Math.floor(t*6)%2; for(let i=0;i<30;i++) b.px(Math.cos(i*.21)*r,Math.sin(i*.21)*r,'#9af0e0'); b.rect(-3,-3,2,2,'#ffffff'); b.ell(0,0,2,2,'#ffc84a'); })
});
Object.assign(BSIZE,{captain:[22,40],angler:[56,42]});
Object.assign(BPAL,{captain:['#a8c0c8','#4f5aa8','#ffc84a'],angler:['#9af0e0','#1a4a6a','#ffc84a']}); flying.add('angler');
BRAMP.push(['#d8ecf0','#a8c0c8','#5a7484'],['#6a78c8','#4f5aa8','#2c3268'],['#fff0a8','#ffc84a','#c9822a'],['#2f8fa0','#1a4a6a','#0f2a44']);
Object.assign(BOSSAI,{
  captain(b,dt,go,k){
    const mid=(b.L+b.R)/2;
    if(b.st==='walk'){ b.dir=facing(b); const d=Math.abs(p.x-b.x); b.vx=b.dir*(d>66?56:-30); if(b.tm>.7*k){ b.vx=0; b.n=0; const r=Math.random(); go(d<62&&r<.5?'tel':r<.34?'pist':r<.62?'jump':r<.84?'call':'ready'); } }
    else if(b.st==='tel'){ b.vx=0; if(b.tm>.3*k){ go('cut'); b.vx=b.dir*210; sfx('slash3',{rate:.7}); } }
    else if(b.st==='cut'){ b.vx=toward(b.vx,0,700*dt); if(b.tm<.16&&touch([b.dir>0?b.x:b.x-54,b.y-40,54,38])) hurt(b.dir); if(b.tm>.42&&b.n<1){ b.n++; b.dir=facing(b); b.tm=0; b.vx=b.dir*170; sfx('slash1',{rate:.7}); } if(b.tm>.55*k) go('walk'); }
    else if(b.st==='pist'){ b.dir=facing(b); const N=b.rage?4:3; if(b.tm>.35+b.n*.45&&b.n<N){ b.n++; shoot('ball',b.x+b.dir*24,b.y-26,aim(b.x,b.y-26),160); sfx('cannon',{rate:1.7,vol:.6}); bitsAt(b.x+b.dir*24,b.y-26,8,['#fff0a8','#8b8f86'],90,10,2); } if(b.tm>.35+N*.45+.4) go('walk'); }
    else if(b.st==='jump'){ if(b.tm>.25&&!b.done){ b.done=1; b.vy=-400; b.floor=false; b.vx=Math.max(-220,Math.min(220,(p.x-b.x)/.8)); sfx('jump',{rate:.6}); } if(b.done&&b.floor&&b.tm>.4){ b.done=0; b.vx=0; go('land'); quake(8); sfx('slam',{rate:1.2,vol:.8}); fx('slam',b.x,b.y); for(const s of [-1,1]) shots.push({k:'wave',x:b.x+s*14,y:b.y,vx:s*130,vy:0,g:0,life:2}); } }
    else if(b.st==='land'){ if(b.tm>.6*k) go('walk'); }
    else if(b.st==='ready'){ b.vx=-b.dir*16; if(b.tm>.42*k){ go('rush'); sfx('dash',{rate:.7}); } }
    else if(b.st==='rush'){ b.vx=b.dir*290; ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:b.dir,l:.14}); if(b.wall||b.tm>.75){ b.vx=0; go('land'); if(b.wall){ quake(6); sfx('crash'); } } }
    else if(b.st==='call'){ const N=b.rage?5:4; if(b.tm<.1&&!b.done){ b.done=1; sfx('roar',{rate:1.3,vol:.7}); } if(b.tm>.7+b.n*.36&&b.n<N){ b.n++; const x=b.n%2?p.x:rand(b.L+14,b.R-14); shoot('ball',x,b.T+8,Math.PI/2,40,{g:300,fall:1}); sfx('cannon',{rate:1.2,vol:.4}); } if(b.tm>.7+N*.36+.6){ b.done=0; go('walk'); } }
  },
  angler(b,dt,go,k){
    const hov=(x,y,v)=>{ b.vx=toward(b.vx,Math.max(-v,Math.min(v,(x-b.x)*2)),v*2.6*dt); b.vy=toward(b.vy,Math.max(-v,Math.min(v,(y-b.y)*2)),v*2.6*dt); }, mid=(b.L+b.R)/2;
    b.gone=b.st==='lure'&&b.tm>.5; if(b.st!=='rush') b.dir=facing(b);
    if(b.st==='walk'){ hov(p.x-b.dir*120,Math.max(b.T+90,Math.min(b.F-40,p.y+4)),84); if(b.tm>1*k){ b.n=0; const r=Math.random(); go(r<.34?'tel':r<.62?'bub':r<.82?'lure':'suck'); if(b.st==='tel') sfx('snort',{rate:.6}); } }
    else if(b.st==='tel'){ hov(b.x-b.dir*20,p.y+8,120); if(b.tm>.55*k){ go('rush'); sfx('charge'); b.sx=b.dir*(b.rage?300:255); } }
    else if(b.st==='rush'){ b.vx=b.sx; b.vy=toward(b.vy,0,300*dt); if(Math.random()<dt*50) bits.push({x:b.x-b.dir*20,y:b.y-rand(5,35),vx:0,vy:-40,life:.6,c:'#9af0e0',s:2,g:-40,dust:1}); if(b.wall||b.tm>1){ if(b.wall){ quake(9); sfx('crash'); for(let i=0;i<(b.rage?7:4);i++) shoot('ball',rand(b.L+10,b.R-10),b.T+8,Math.PI/2,20,{g:140,fall:1}); go('stun'); } else go('walk'); b.vx=0; } }
    else if(b.st==='stun'){ hov(b.x,b.F-30,60); if(b.tm>1.1*k) go('walk'); }
    else if(b.st==='bub'){ hov(b.x,b.y,20); const N=b.rage?7:5; if(b.tm>.4+b.n*.24&&b.n<N){ b.n++; shoot('bub',b.x+b.dir*26,b.y-20,aim(b.x,b.y-20)+rand(-.55,.55),rand(60,100),{life:3}); sfx('bubble',{gap:.1}); } if(b.tm>.4+N*.24+.5) go('walk'); }
    else if(b.st==='lure'){ hov(b.x,b.y,30); if(b.tm>1.5*k){ b.x=Math.max(b.L+34,Math.min(b.R-34,p.x+(p.face>0?-1:1)*96)); b.y=Math.min(b.F-6,p.y+12); b.tm=0; b.st='tel'; b.gone=false; sfx('roar',{rate:.9,vol:.6}); } }
    else if(b.st==='suck'){ hov(b.x,b.y,20); const a=Math.atan2(b.y-20-p.y+8,b.x-p.x); if(b.tm>.3&&b.tm<1.9&&!dead){ p.vx+=Math.cos(a)*560*dt; p.vy+=Math.sin(a)*300*dt; if(Math.random()<dt*60){ const q=rand(60,130), A=rand(-1,1); bits.push({x:b.x+b.dir*q,y:b.y-20+A*q*.6,vx:-b.dir*q*2.4,vy:-A*q*1.4,life:.4,c:'#9af0e0',s:1,g:0,dust:1}); } } if(b.tm>.3&&!b.done){ b.done=1; sfx('rumble',{vol:.6,rate:1.5}); } if(b.tm>2.2){ b.done=0; go('walk'); } }
  }
});
Object.assign(BOSSART,{
  captain(b,f,t){
    const w=Math.abs(f.vx)>20?Math.sin(t*10)*5:0, l=f.st==='rush'?7:f.st==='cut'?6:f.st==='ready'||f.st==='tel'?-4:0, s=Math.round(Math.sin(t*2.4)), G='#a8c0c8', D='#5a7484', C='#4f5aa8', N='#2c3268';
    b.line(-5,-16,-6-w,-4,D,5); b.rect(-10-w,-4,9,4,'#40302a'); b.line(5,-16,7+w,-8,G,4); b.line(7+w,-8,7+w,0,'#a4886a',2);
    b.poly([[-12+l*.5,-46+s],[-16-l,-10],[-24-l*1.4,-3+Math.sin(t*5)*2],[-8,-6],[0,-14],[10,-6],[15,-10],[12+l,-46+s]],C); b.poly([[-4+l*.8,-44+s],[7+l*.8,-44+s],[5,-14],[-3,-14]],'#d8322f'); for(let i=0;i<5;i++) b.rect(0+l*.6,-41+s+i*6,2,2,'#ffc84a'); b.rect(-12+l*.3,-22+s,25,3,'#40302a'); b.rect(-1+l*.3,-23+s,5,5,'#ffc84a');
    b.rect(-15+l,-47+s,9,4,'#ffc84a'); b.rect(7+l,-47+s,9,4,'#ffc84a'); const hx=2+l*1.2, hy=-55+s; b.ell(hx,hy,8,8,G); b.rect(hx-1,hy-3,4,4,'#141a24'); b.rect(hx,hy-2,2,2,f.rage?'#ff4a2a':'#8fe0ff'); b.rect(hx+5,hy-4,3,5,'#141a24'); for(let i=0;i<6;i++){ const x=hx-5+i*2.4, L=8+(i*5)%6; for(let q=0;q<L;q++) b.px(x+Math.sin(q*.5+t*4+i)*1.4,hy+5+q,i&1?D:'#d8ecf0'); }
    b.poly([[hx-17,hy-6],[hx-9,hy-16],[hx+2,hy-21],[hx+12,hy-15],[hx+18,hy-6],[hx+2,hy-9]],N); b.line(hx-16,hy-6,hx+17,hy-6,'#ffc84a'); b.ell(hx+2,hy-13,3,3,'#d8ecf0'); b.rect(hx+1,hy-14,1,1,'#141a24'); b.rect(hx+3,hy-14,1,1,'#141a24'); b.poly([[hx-9,hy-15],[hx-20,hy-24+Math.sin(t*4)*2],[hx-14,hy-11]],'#d8322f');
    const cut=f.st==='cut', a=cut?-.9+Math.min(1,f.tm/.12)*1.9:f.st==='tel'?-2.3:f.st==='rush'?-.05:-1.1, sx=11+l, sy=-40+s, ex=sx+Math.cos(a+.4)*11, ey=sy+Math.sin(a+.4)*11+4; b.line(sx,sy,ex,ey,C,5); b.line(ex,ey,ex+Math.cos(a)*30,ey+Math.sin(a)*30,'#d9dccb',3); b.line(ex+Math.cos(a)*28,ey+Math.sin(a)*28,ex+Math.cos(a-.2)*36,ey+Math.sin(a-.2)*36,'#d9dccb',2); b.ell(ex,ey,4,4,'#ffc84a');
    if(cut&&f.tm<.18) for(let i=0;i<34;i++){ const A=a-1.6+i*.05, r=44+Math.sin(i)*2; b.line(sx+Math.cos(A)*(r-8*i/34),sy+Math.sin(A)*(r-8*i/34),sx+Math.cos(A)*r,sy+Math.sin(A)*r,i>20?'#ffffff':'#8fe0ff',2); }
    const pt=f.st==='pist'; b.line(-10+l,-40+s,pt?14:-14,pt?-28+s:-26+s,C,4); if(pt){ b.rect(13,-31+s,13,4,'#6a5240'); b.rect(20,-32+s,8,3,'#8b8f86'); }
  },
  angler(b,f,t){
    const op=f.st==='tel'?9:f.st==='rush'||f.st==='suck'||f.st==='bub'?13:4, s=Math.sin(t*3)*2, B='#1a4a6a', L='#2f8fa0';
    b.poly([[-26,-24],[-46,-40+s*2],[-41,-23+s],[-48,-6-s*2],[-26,-14]],L); for(let i=0;i<4;i++) b.line(-30,-19,-44,-34+i*9+s,B); b.poly([[-14,-40],[-4,-56+s],[10,-50],[14,-40]],L); b.poly([[-8,-4],[-2,8-s],[8,-3]],L);
    b.poly([[-30,-20],[-24,-36],[-8,-45],[12,-44],[26,-34],[32,-24-op*.3],[20,-20],[32,-12+op*.7],[22,-3+op*.3],[2,0],[-20,-6]],B); b.poly([[12,-24],[32,-25-op*.35],[30,-12+op*.7],[14,-13]],'#0a0c18');
    for(let i=0;i<6;i++){ b.poly([[14+i*3,-25-op*.06*i],[17+i*3,-25-op*.06*i],[15.5+i*3,-17-(i&1)*2]],'#e8fffa'); b.poly([[14+i*3,-12+op*.13*i],[17+i*3,-12+op*.13*i],[15.5+i*3,-19+op*.13*i+(i&1)*2]],'#e8fffa'); }
    b.ell(12,-34,5,5,'#0a0c18'); b.ell(12,-34,3.4,3.4,f.rage?'#ff4a2a':'#ffc84a'); b.rect(12,-36,1,4,'#0a0c18'); for(const [x,y] of [[-16,-30],[-10,-20],[-20,-16],[-2,-12],[0,-36]]) b.ell(x,y,1.6,1.6,'#9af0e0'); b.poly([[-6,-22],[-14,-10+s],[4,-14]],L);
    const lx=34+s, ly=-58+Math.sin(t*2)*4; b.line(4,-45,14,-62,L,2); b.line(14,-62,lx,ly,L); b.ell(lx,ly+2,5,5,'#ffc84a'); b.ell(lx,ly+2,3,3,'#fff0a8');
  }
});
