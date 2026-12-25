/* ============ ΤΟ ΘΡΑΥΣΜΑ (Sliver) ΚΑΙ Ο WREN ============
   Ο Wren άναβε τα ψηλά κεριά του Ναού πετώντας. Ευχήθηκε να μην αστοχήσει ποτέ. Από τότε ό,τι πετάει γυρνάει πίσω, και δεν μπορεί να το αφήσει.
   Το όπλο: το πετάς, κόβει στο πήγαινε και στο έλα, και όσο λείπει είσαι άδειος. Δεν δίνει φωτιά. */
put_(302,73,28,12); put_(330,81,4,4); zone_(298,70,36,16,1);
for(const [x,y,w] of [[305,80,4],[323,80,4]]) put_(x,y,w,1,2);
GATES.wren = {x:330,y:81,h:4};
BOSSES.splice(BOSSES.findIndex(b => b.id==='priest')+1,0,{id:'wren',kind:'thrower',name:'Wren, Who Never Missed',at:[[312,85]],hp:72,room:[302,329,73,85],gates:['wren'],music:'boss2'});
ITEMS.push({id:'sliver',x:315,y:84,need:'wren'});
BSIZE.thrower = [12,24]; BORG.thrower = [38,56]; BPAL.thrower = ['#e6f6ff','#6fb0dc','#2c5f8c']; PACE.thrower = 1.25; WIND_.thrower = [3,1.6]; CHARGE.thrower = ['aim',.52]; REACH.thrower = {tel:[.42,b => b.dir>0?[4,50]:[-50,-4]]};
EPI.wren = 'He never missed. That was the whole of it.';
FELL.wren = 'Every candle up here is lit. There is one mark on the wall, exactly in the middle, a hundred years deep.';
LORDS.wren = '“Let me never miss.” One of the hundred and twelve. He lit the high tapers by throwing fire at them, and the children used to clap. The moon gave him exactly what he asked for: nothing he throws is ever lost. It took him some time to notice that he couldn’t let go of anything.';
const WRENM = new Map([['#ff6a4d','#a8dcf8'],['#d8322f','#3f86b8'],['#8f1b2b','#1d466c'],['#fff0a8','#ffffff'],['#ffc84a','#d8e4f0'],['#c9822a','#8fa4b8'],['#140c14','#070c14'],['#fffbe0','#ffffff'],['#d5e6ea','#d5e6ea'],['#ffffff','#ffffff'],['#090b12','#070c14']].map(([a,b]) => [K(a),K(b)]));

/* --- το σχήμα: μια φέτα φεγγαριού --- */
const MOONC = ['#ffffff','#ece0fa','#a898d8'], shardIn = (b,cx,cy,R,A,C) => { const ox = Math.cos(A)*R*.52, oy = Math.sin(A)*R*.52; for(let y=-R-1;y<=R+1;y++) for(let x=-R-1;x<=R+1;x++){ const d = Math.hypot(x,y); if(d>R||Math.hypot(x-ox,y-oy)<R*.82) continue; { const e = Math.hypot(x-ox,y-oy), c1 = Math.hypot(x+ox*1.35,y+oy*1.35), c2 = Math.hypot(x+ox*1.3-oy*.8,y+oy*1.3+ox*.8); b.px(cx+x,cy+y,d>R-1.2?C[2]:e<R*.82+1.2?C[0]:R>6&&(c1<1.6||c2<1.1)?C[2]:x+y<-R*.7?C[0]:C[1]); } } };
const shardArt = (R,f,C,k) => sprite('shard'+R+f+k,R*2+6,R*2+6,R+3,R+3,b => { shardIn(b,0,0,R,f/12*6.283,C); });

ARMS.sliver = {cd:.16,fast:.08,atk:.08,mul:.48,heavy:1,wind:0,fire:0,len:.2,push:60,back:0,stop:[.02,.08],pogo:1};
{ const O0 = ownArms; ownArms = () => save.sliver?[...O0(),'sliver']:O0(); const B0 = armBox; armBox = function(dx,dy,L){ return armId()==='sliver'?(dy<0?[p.x-10,p.y-50,20,32]:dy>0?[p.x-11,p.y-6,22,28]:[dx>0?p.x-2:p.x-28,p.y-28,30,28]):B0(dx,dy,L); };
  const G0 = armGo; armGo = function(dt){ if(armId()!=='sliver'||pressed.swap&&p.swing<=0) return G0(dt); p.armT = Math.max(0,(p.armT||0)-dt); p.wind = 0; p.abuf = pressed.attack?.2:Math.max(0,(p.abuf||0)-dt); if(p.dash>0||p.dive) return false;
    const mine = shards.find(s => s.o===p); if(mine){ if(pressed.attack&&!mine.back&&mine.t>.1){ mine.back = 1; mine.hit.clear(); p.abuf = 0; } return false; }
    if(p.abuf>0&&p.atkCd<=0){ p.abuf = 0; const h = p.heavy; p.heavy = false; p.swing = .001; p.way *= -1; p.hit.clear(); p.atk = .08; p.atkCd = has('k2')?ARMS.sliver.fast:ARMS.sliver.cd; p.dir = held.up?[0,-1]:held.down&&!p.floor?[0,1]:[p.face,0];
      shards.push({o:p,x:p.x+p.dir[0]*8,y:p.y-14+p.dir[1]*8,dx:p.dir[0],dy:p.dir[1],t:0,back:0,hit:new Set(),big:h,far:(has('k1')?.5:.4)+(h?.06:0),v:560}); sfx('wing',{rate:h?1.1:1.7,vol:.7}); sfx('slash2',{rate:1.5,vol:.5,gap:0}); if(p.dir[1]>0) p.vy = Math.min(p.vy,-40); }
    return false; };
  const T0 = armTrail; armTrail = function(){ return armId()==='sliver'?true:T0(); };
  const D0 = armDraw; armDraw = function(b,s,ax,ay,ca,sa){ if(s.arm!=='sliver') return D0(b,s,ax,ay,ca,sa); if(!s.gone) shardIn(b,Math.round(ax+ca*4),Math.round(ay+sa*4),8,s.aim?2.6:-.5,MOONC); return true; };
  const P0 = armPose; armPose = function(s,run){ if(p.mirror!=='sliver'&&(p.mirror||armId()!=='sliver')) return P0(s,run); s.arm = 'sliver'; s.gone = p.mirror?p.empty:shards.some(q => q.o===p); s.aim = p.aim; if(p.sit||p.dash>0||p.cling||p.mend>.16||p.swing>0||p.hurtT>0||p.cast>0) return; if(p.aim||(p.hold||0)>.2){ s.hand = [-10,-21]; s.ang = -2.6; s.lean = -4; s.f1 = [7,0]; s.f2 = [-6,0]; s.crouch = 2; return; } s.hand = run?[-4,-11]:[6,-10]; s.ang = run?2.6:.2; }; }
const noBite = () => armId()==='sliver';

/* --- όσα πετάνε --- */
let shards = [];
const shardBox = s => { const R = s.big?14:10; return [s.x-R,s.y-R,R*2,R*2]; }, shardMeets = b => shards.some(s => s.o===p&&meet(b,shardBox(s)));
function shardStep(dt){
  for(const s of shards){ s.t += dt; const boss = s.o!==p, o = s.o; if(boss?!bosses.includes(o)||['dead','sleep'].includes(o.st):dead||o!==p){ s.end = 1; continue; } const ox = o.x, oy = o.y-13;
    if(s.flung){ const a = Math.atan2(oy-s.y,ox-s.x); s.x += Math.cos(a)*540*dt; s.y += Math.sin(a)*540*dt; if(Math.hypot(ox-s.x,oy-s.y)<16){ s.end = 1; o.out = Math.max(0,(o.out||1)-1); wound(o,2.5*damage(),s.x<ox?1:-1); if(o.st!=='dead'){ o.st = 'tired'; o.tm = 0; o.vx = 0; stop = .1; quake(7); sfx('crash'); fx('crit',o.x,o.y+8); } } }
    else if(!s.back){ const q = Math.min(1,s.t/s.far), v = s.v*(1-q*q); const nx = s.x+s.dx*v*dt, ny = s.y+s.dy*v*dt, wall = solid(at(nx/TS|0,ny/TS|0))||boss&&(nx<o.L+8||nx>o.R-8); if(wall){ s.back = 1; s.hit.clear(); if(boss||!veilHit(nx/TS|0,ny/TS|0)) sfx('ping',{x:s.x,y:s.y,vol:.6}); bitsAt(s.x,s.y,7,MOONC,100,20,2); } else { s.x = nx; s.y = ny; } if(q>=1){ if(s.big&&s.t<s.far+.75){ s.saw = (s.saw||0)-dt; if(s.saw<=0){ s.saw = .17; s.hit.clear(); sfx('wing',{rate:2.2,vol:.4}); } } else { s.back = 1; s.hit.clear(); } } }
    else { s.back += dt; const d = Math.hypot(ox-s.x,oy-s.y), v = boss?Math.min(330,90+s.back*620):Math.min(560,120+s.back*1300); s.x += (ox-s.x)/(d||1)*v*dt; s.y += (oy-s.y)/(d||1)*v*dt; if(d<13||d<v*dt+4){ s.end = 1; if(boss) o.out = Math.max(0,(o.out||1)-1); else { p.armT = .1; } sfx('tick',{x:s.x,y:s.y,rate:1.6,vol:.6}); bitsAt(s.x,s.y,4,MOONC,50,10,1); } }
    if(Math.random()<dt*60) bits.push({x:s.x+rand(-5,5),y:s.y+rand(-5,5),vx:0,vy:rand(-8,8),life:.28,c:boss?hotC()[0]:'#d8c9f0',s:1,g:0,dust:1});
    if(s.end) continue; const B = shardBox(s);
    if(!boss){ for(const f of [...foes,...bosses]) if(!s.hit.has(f)&&!f.dead&&f.st!=='dead'&&f.st!=='sleep'&&!f.safe&&!f.ghost&&!f.gone&&meet(B,box(f))){ s.hit.add(f); const dx = s.back?Math.sign(p.x-s.x)||1:s.dx||Math.sign(f.x-p.x)||1, bl = blocks(f,dx); wound(f,(bl?damage():blow(f))*ARMS.sliver.mul*(s.big?s.pow>1?1.5:1.1:1),dx,60); if(bl&&!s.back){ s.back = .001; s.hit = new Set([f]); } }
      for(const q of shots) if(q.life>0&&['glob','orb','page','ink','cres','cold','ball','bub','bee','ndl','rag','tear','cup','card','sun'].includes(q.k)&&meet(B,[q.x-5,q.y-5,10,10])){ q.life = 0; sfx('splat'); bitsAt(q.x,q.y,6,MOONC,80,20,1); }
      for(const q of shards) if(q.o!==p&&!q.end&&!q.flung&&!q.met&&Math.hypot(q.x-s.x,q.y-s.y)<20){ q.met = 1; q.back = q.back||.001; if(!s.back){ s.back = .001; s.hit.clear(); } sfx('ping',{rate:1.3}); fx('parry',s.x,s.y+30); stop = .05; } }
    else if(!s.flung){ /* το σπαθί το στέλνει πίσω */
      if(p.atk>0&&s.t>.12&&meet(swingBox(),B)){ s.flung = 1; stop = .08; quake(4); sfx('clang',{rate:1.4}); fx('parry',s.x,s.y+30); if(p.dir[1]>0){ p.vy = -T.POGO; p.pogo = .2; p.air = jumps(); p.airDash = true; } }
      else if(p.inv<=0&&!dead&&!s.hit.has(p)&&meet([p.x-4,p.y-18,8,17],[s.x-7,s.y-7,14,14])){ s.hit.add(p); hurt(Math.sign(p.x-s.x)||1); } } }
  if(shards.length) shards = shards.filter(s => !s.end);
}
function shardDraw(){ const HC = hotC(); for(const s of shards){ const boss = s.o!==p; if(dead&&!boss) continue; const C = boss&&!s.flung?['#ffffff',HC[1],HC[0]]:MOONC, R = s.big?13:9, f = Math.floor(s.t*(s.flung?40:28))%12, wh = boss&&!s.flung?HC[0]:'m'; if(boss) wrenThread(s); g.drawImage(whirlArt(R,f,C,wh),Math.round(s.x)-R-7,Math.round(s.y)-R-7); for(let k=2;k>0;k--){ if(s.px===undefined) break; g.globalAlpha = .2*k; const q = (3-k)*.5; g.drawImage(shardArt(R,(f+12-k*2)%12,C,boss&&!s.flung?HC[0]:'m'),Math.round(s.x+(s.px-s.x)*q)-R-3,Math.round(s.y+(s.py-s.y)*q)-R-3); } g.globalAlpha = 1; g.drawImage(shardArt(R,f,C,boss&&!s.flung?HC[0]:'m'),Math.round(s.x)-R-3,Math.round(s.y)-R-3); s.px = (s.px??s.x)+(s.x-(s.px??s.x))*.35; s.py = (s.py??s.y)+(s.y-(s.py??s.y))*.35; lamp(s.x,s.y,s.big?70:46,boss?[255,170,200]:[225,215,255]); }
  /* πριν σε δει, το πετάει ψηλά και το πιάνει. Ξανά και ξανά */
  const b = bosses.find(b => b.kind==='thrower'&&b.st==='sleep'); if(b&&Math.abs(p.x-b.x)<420){ const q = (t*.8)%1, y = b.y-24-Math.sin(q*Math.PI)*62; g.drawImage(shardArt(9,Math.floor(t*22)%12,MOONC,'m'),Math.round(b.x+6)-12,Math.round(y)-12); lamp(b.x,y,50,[225,215,255]); } }

/* --- Wren --- */
BOSSAI.thrower = (b,dt,go,k) => {
  const d = Math.abs(p.x-b.x), away = -Math.sign(p.x-b.x)||1, cast = (dy,aimed) => { let x = b.dir, y = 0; if(aimed){ const a = Math.atan2(p.y-10-(b.y-14),p.x-b.x); x = Math.cos(a); y = Math.sin(a); } shards.push({o:b,x:b.x+b.dir*8,y:b.y+dy,dx:x,dy:y,t:0,back:0,hit:new Set(),far:.72,v:430}); b.out = (b.out||0)+1; b.swing = .001; b.way = -(b.way||1); sfx('wing',{rate:1.3}); sfx('slash2',{rate:1.2,gap:0}); };
  b.swing = b.swing>0?b.swing+dt:0; if(b.swing>.27) b.swing = 0; if(!shards.some(s => s.o===b)) b.out = 0;
  if(b.st==='walk'){ b.dir = facing(b); b.vx = toward(b.vx,d<78?away*96:d>168?b.dir*88:0,800*dt); if(b.tm>.5*k){ b.vx = 0; b.n = 0; b.c = (b.c||0)+1; if(d<44&&b.c%2) go('tel'); else if(b.c%3===0){ go('leap'); sfx('jump',{rate:.9}); b.vy = -405; b.floor = false; b.shot = 0; b.vx = Math.max(-200,Math.min(200,((p.x<(b.L+b.R)/2?b.R-60:b.L+60)-b.x)/.86)); } else go('aim'); } }
  else if(b.st==='aim'){ b.vx = 0; if(b.tm<.12) b.dir = facing(b); if(b.tm>.52*k){ cast(b.n?-30:-9); go('empty'); } }
  /* άδειος: κρατάει απόσταση ώσπου να γυρίσει */
  else if(b.st==='empty'){ if(b.rage&&!b.n&&b.tm>.34*k){ b.n = 1; b.dir = facing(b); cast(-30); } b.vx = toward(b.vx,d<58?away*104:0,700*dt); if(!b.out&&b.tm>.3||b.tm>2.6){ b.vx = 0; go('walk'); } }
  else if(b.st==='leap'){ b.dir = facing(b); if(!b.shot&&b.vy>-60){ b.shot = 1; cast(-12,true); } if(b.floor&&b.tm>.1){ b.vx = 0; b.n = 1; sfx('land'); dust(b.x,b.y,8); go('empty'); } }
  else if(b.st==='tel'){ b.vx = 0; if(b.tm>.42*k){ b.swing = .001; b.way = -(b.way||1); sfx('slash3',{rate:1.1}); if(p.inv<=0&&meet([p.x-4,p.y-18,8,17],[b.dir>0?b.x:b.x-46,b.y-30,46,30])) hurt(b.dir); go('hop'); b.vy = -230; b.floor = false; b.vx = away*170; } }
  else if(b.st==='hop'){ if(b.floor&&b.tm>.12){ b.vx = 0; if(b.tm>.35) go('walk'); } }
  else go('walk');
};
/* το δωμάτιο: κεριά ψηλά, και ένα σημάδι στον τοίχο */
function wrenDraw(vis){ if(!vis(316*TS,80*TS,320)) return; for(let i=0;i<9;i++){ const x = (304+i*3)*TS+4, y = 74.6*TS+(i%3)*7|0, on = save.wren||hash(i,3)>.35; g.fillStyle = '#3a1c18'; g.fillRect(x-4,y+9,9,2); g.fillStyle = '#ecc888'; g.fillRect(x-2,y,5,9); g.fillStyle = '#fff3cf'; g.fillRect(x-2,y,2,9); if(on){ const f = Math.floor(t*9+i*2)%3; g.fillStyle = '#ff8a3c'; g.fillRect(x-1,y-5-f%2,3,5); g.fillStyle = '#ffe08a'; g.fillRect(x,y-4,1,3); lamp(x,y-4,38,WARM); } }
  const X = 302*TS, Y = 82*TS; g.fillStyle = '#1a0c0e'; g.fillRect(X-3,Y-7,3,14); g.fillRect(X-6,Y-4,3,8); g.fillStyle = '#ece0fa'; g.fillRect(X-1,Y-2,1,4); }

ARMNAME.sliver = 'The Sliver'; BAG.sliver = ['The Sliver','A piece she dropped. It has been trying to go back ever since. For now, back is you.'];
ICON.sliver = b => { shardIn(b,0,0,8,-.6,MOONC); b.px(-6,-6,'#ffffff'); b.px(7,7,'#a898d8'); };
Object.assign(BTNC,{attacksliver:['#1a1634','#3a3068','#8a7ac8','#ffffff'],swapsliver:BTNC.swap});
BICON.attacksliver = (b,s,y) => { shardIn(b,0,Math.round(y),Math.max(5,s-1),-.6,MOONC); }; BICON.swapsliver = (b,s,y) => BICON.attacksliver(b,Math.max(4,s-1),y);
{ const F0 = DIALOG.fani, L0 = DIALOG.lazar; DIALOG.fani = n => { if(save.sliver&&!save.s_sl&&n){ save.s_sl = true; return ['Wren used to throw me apples. From the other side of the square!','I never had to move my hands. They just arrived.','...Did he get to put it down?']; } return F0(n); };
  DIALOG.lazar = n => { if(save.sliver&&!save.s_sl2&&n){ save.s_sl2 = true; return ['I’m not sharpening that. That’s not metal. That’s HER.','Doesn’t want fire, does it? No. She was never warm.']; } return L0(n); }; }
