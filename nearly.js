/* ============ NEARLIES: δέκα πλάσματα που η ευχή τους παραλίγο να βγει. Ένα σε κάθε περιοχή, χωρίς πύλες: φυλάνε το κομμάτι τους ============
   Κι όσα κοινά τέρατα ευχήθηκαν δύο φορές (elite): πιο γρήγορα, πιο ανθεκτικά, με δική τους επίθεση. */
/* L,R: μέχρι πού φτάνει, y: πάτωμα (πλακίδια) */
const MINIS = [
  {id:'q0',k:'nurse',top:54,area:0,L:56,R:69,y:54,hp:9,w:30,h:32,name:'Briar Nurse',moves:['creep','slap','creep'],wish:'“Let nothing hurt them.” She grew thorns to keep the little ones safe. She still holds them, very tight. She has not looked down in a while.'},
  {id:'q1',k:'snuffer',top:80,area:1,L:238,R:255,y:68,hp:12,w:22,h:38,name:'The Snuffer',moves:['pounce','snuff','slap'],wish:'“Let me rest when the candles rest.” They stopped letting the candles rest. He goes about it himself now.'},
  {id:'q2',k:'heron',top:62,area:2,L:79,R:95,y:104,hp:12,w:22,h:40,name:'Glass Heron',moves:['peck','plume','peck'],wish:'“Let me catch the one that got away.” The lake froze with the fish still in it. She can see it. It’s right there.'},
  {id:'q3',k:'foreman',top:64,area:3,L:241,R:254,y:128,hp:15,w:30,h:38,name:'The Foreman',moves:['cogs','steam','slap'],wish:'“Let us finish on time.” The clock stopped, so he is still on time. He is very strict about it.'},
  {id:'q4',k:'stag',top:74,area:4,L:318,R:333,y:38,hp:17,w:34,h:36,name:'Moonstruck Stag',moves:['charge','rays','charge'],wish:'“Let me carry her.” He got as far as the top. He has kept a little of her in his antlers, for proof.'},
  {id:'q5',k:'blot',top:54,area:5,L:172,R:195,y:158,hp:20,w:34,h:28,name:'The Blot',moves:['pounce','sink','pounce'],wish:'“Let me be the last word.” Somebody spilled it halfway through. It’s still trying to work out how it ended.'},
  {id:'q6',k:'choir',top:50,area:6,L:321,R:339,y:186,hp:20,w:32,h:32,name:'Choir of Eyes',fly:1,moves:['sing','blink','sing'],wish:'“Let us see her again.” They were given eyes. Nobody thought to give them a window.'},
  {id:'q7',k:'bosun',top:68,area:7,L:552,R:577,y:42,hp:21,w:26,h:42,name:'The Bosun',moves:['anchor','swing','anchor'],wish:'“Let me be the one who drops it.” A hundred years holding the anchor, waiting for the word. His arms never got tired. The rest of him did.'},
  {id:'q8',k:'clam',top:46,area:8,L:180,R:197,y:212,hp:15,w:36,h:26,name:'Old Barnacle',sit:1,moves:['pearls','snap','pearls'],wish:'“Let me keep one beautiful thing.” It shut on it at once. It has never dared to look.'},
  {id:'q9',k:'nanny',top:52,area:9,L:538,R:562,y:108,hp:22,w:30,h:26,name:'The Nursemaid',fly:1,moves:['sting','brood','sting'],wish:'“Let them stay small.” They did. There are nine thousand of them now, and she knows every name.'}
];
const MINI = Object.fromEntries(MINIS.map(d => [d.k,d]));
for(const d of MINIS){ SIZE2[d.k] = [d.w,d.h]; HP2[d.k] = d.hp; COINS[d.k] = 22+d.area*2; }
Object.assign(SHOT,{
  cog:()=>sprite('cog'+(Math.floor(t*16)%4),22,22,11,11,b=>{ const a=Math.floor(t*16)%4*.2; for(let y=-8;y<=8;y++) for(let x=-8;x<=8;x++){ const d=Math.hypot(x,y), R=5.4+(Math.cos((Math.atan2(y,x)-a)*8)>0?2.4:0); if(d<R&&d>1.6) b.px(x,y,d>5?'#8b8f86':x+y<0?'#ffc27a':'#b8642f'); } }),
  mote:()=>sprite('mote'+area+(Math.floor(t*12)%2),18,18,9,9,b=>{ const C=hotC()[0], r=Math.floor(t*12)%2; b.ell(0,0,5,5,'#1a1020'); b.ell(0,0,3.8,3.8,C); b.ell(0,0,1.8,1.8,'#ffffff'); b.px(-6+r,0,C); b.px(6-r,0,C); b.px(0,-6+r,C); b.px(0,6-r,C); }),
  plume:()=>sprite('plume',20,12,10,6,b=>{ b.poly([[-8,0],[0,-3],[8,0],[0,3]],'#dff6ff'); b.line(-8,0,8,0,'#6fa8d6'); b.px(7,0,'#ffffff'); })
});
/* --- επιθέσεις. tel: πόσο προειδοποιεί. zone: πού θα πέσει (το δείχνει η φωτεινή λωρίδα) --- */
const both = r => [[-r,r]], front = (a,b) => f => [f.dir>0?[a,b]:[-b,-a]];
const bump = (f,z,H,n=1) => { for(const [a,b] of z) if(touch([f.x+a,f.F-H,b-a,H])) hurt(Math.sign(p.x-f.x)||1); };
const MOVES = {
  slap:{tel:.62,rec:.6,zone:front(2,52),hit(f){ sfx('slam',{rate:1.5,vol:.6}); quake(4); bump(f,this.zone(f),36); dust(f.x+f.dir*32,f.F,8,f.dir); }},
  peck:{tel:.66,rec:.75,zone:front(4,84),hit(f){ sfx('ice',{rate:1.4}); quake(3); bump(f,this.zone(f),24); bitsAt(f.x+f.dir*74,f.F-4,12,['#ffffff','#b2e3f6'],120,70,3); }},
  anchor:{tel:.75,rec:.95,zone:front(4,116),hit(f){ sfx('clang',{rate:.6}); sfx('slam',{rate:1.2,gap:0}); quake(6); bump(f,this.zone(f),26); bitsAt(f.x+f.dir*108,f.F-3,14,['#8b8f86','#ffe08a'],130,90,3); }},
  swing:{tel:.6,rec:.7,zone:()=>both(62),hit(f){ sfx('slash3',{rate:.6}); quake(4); bump(f,both(62),40); }},
  steam:{tel:.72,rec:.8,zone:()=>both(58),hit(f){ sfx('fizzle',{rate:.6,vol:1.2}); quake(3); bump(f,both(58),34); for(let i=0;i<26;i++) bits.push({x:f.x+rand(-54,54),y:f.F-rand(0,8),vx:rand(-14,14),vy:rand(-90,-30),life:rand(.4,.8),c:i%3?'#d9dccb':'#ffffff',s:3,g:-30,dust:1}); }},
  snuff:{tel:.85,rec:.8,zone:()=>both(66),hit(f){ sfx('fizzle',{rate:.5}); sfx('warp',{rate:.7,gap:0}); quake(4); const h0 = p.hp; bump(f,both(66),36); if(p.hp<h0&&p.fire>0){ p.fire = Math.max(0,p.fire-2); p.lost = .5; } for(let i=0;i<30;i++){ const a = i*.21; bits.push({x:f.x+Math.cos(a)*66,y:f.F-14-Math.sin(a)*22,vx:-Math.cos(a)*170,vy:Math.sin(a)*50,life:.35,c:i&1?'#5a4a80':'#2a2040',s:3,g:0,dust:1}); } }},
  snap:{tel:.55,rec:.7,zone:()=>both(50),hit(f){ sfx('clank',{rate:.5}); quake(5); bump(f,both(50),34); for(let i=0;i<8;i++) bits.push({x:f.x+rand(-40,40),y:f.F-rand(4,30),vx:0,vy:-50,life:.8,c:'#9af0e0',s:2,g:-40,dust:1}); }},
  creep:{tel:.5,rec:1.15,hit(f){ sfx('rumble',{vol:.4,rate:1.7}); for(let i=0;i<5;i++){ const x = f.x+f.dir*(34+i*26); if(x>f.L-20&&x<f.R+20) addHaz('root',x,.42+i*.17,.4,f.F); } }},
  rays:{tel:.45,rec:1.3,hit(f){ sfx('orb',{rate:.8}); for(const [i,o] of [0,-52,52].entries()) addHaz('beam',Math.max(f.L+8,Math.min(f.R-8,p.x+o)),.72+(i?.28:0),.32,f.F); }},
  plume:{tel:.5,rec:.7,hit(f){ sfx('page',{rate:1.4}); const a = aim(f.x,f.y-34); for(let i=-1;i<2;i++) shoot('plume',f.x+f.dir*12,f.y-34,a+i*.36,128); }},
  cogs:{tel:.5,rec:.9,hit(f){ sfx('clang',{rate:1.3,vol:.6}); for(let i=0;i<2;i++) shots.push({k:'cog',x:f.x+f.dir*18,y:f.y-28,vx:f.dir*(95+i*62),vy:-170-i*20,g:460,life:2.8,bounce:1}); }},
  sing:{tel:.65,rec:.8,hit(f){ sfx('howl',{rate:1.6,vol:.6}); const n = f.hp<f.max/2?10:8, o = rand(0,.7); for(let i=0;i<n;i++) shoot('mote',f.x,f.y-16,i/n*6.283+o,78); }},
  pearls:{tel:.55,rec:1,open:1,hit(f){ sfx('bubble'); for(let i=0;i<5;i++) shoot('bub',f.x,f.y-18,-Math.PI/2+(i-2)*.52,rand(62,88),{life:3.2}); }},
  brood:{tel:.55,rec:.8,hit(f){ sfx('spit',{rate:1.6}); const a = aim(f.x,f.y-10); for(let i=-1;i<2;i++) shoot('bee',f.x,f.y-10,a+i*.42,120); }},
  charge:{tel:.6,run:1,speed:250,dur:.95,rec:.75},
  sting:{tel:.6,run:2,speed:250,dur:.62,rec:.95},
  pounce:{tel:.42,jump:1,rec:.7},
  sink:{tel:.4,sink:1,rec:.8},
  blink:{tel:.35,blink:1,rec:.55}
};
function miniAI(f,dt){
  const d = f.def, inside = !dead&&p.x>f.L-30&&p.x<f.R+30&&p.y>f.F-130&&p.y<f.F+30, go = s => { f.st = s; f.tm = 0; }, fly = d.fly, hover = f.F-(f.st==='tired'?4:40)+Math.sin(t*2.2+f.seed)*5, rage = f.hp<f.max/2?.85:1;
  f.calm = f.st==='tired'||!f.awake; f.ghosty = f.st==='under'||f.st==='away'; f.safe = f.ghosty; f.away = inside?0:(f.away||0)+dt;
  if(!f.awake){ if(inside&&Math.abs(p.x-f.x)<150){ f.awake = true; go('rouse'); f.dir = facing(f); sfx('roar',{rate:1.5-d.area*.05,vol:.7,x:f.x,y:f.y}); title(d.name); foundOf()['q_'+d.id] = 1; } else { f.vx = 0; if(f.tm>3.4){ f.tm = 0; f.dir *= -1; } } }
  else if(f.away>5){ f.awake = false; f.hp = f.max; f.c = 0; go('idle'); f.x = f.hx; }
  const M = MOVES[f.mv];
  if(f.awake) switch(f.st){
    case 'rouse': f.vx = 0; if(f.tm>.75) go('walk'); break;
    case 'walk': { f.dir = facing(f); const D = Math.abs(p.x-f.x); f.vx = d.sit?0:D>f.w/2+44?f.dir*(fly?64:42):D<f.w/2+16?-f.dir*22:0; if(f.tm>.62*rage){ f.vx = 0; if((f.c = (f.c||0)+1)>3){ f.c = 0; go('tired'); sfx('fizzle',{rate:.7}); break; } f.mv = d.moves[(f.c+(Math.random()<.35?1:0))%d.moves.length]; go('tel'); sfx('snort',{x:f.x,y:f.y,rate:1.2,vol:.6}); } } break;
    case 'tel': f.vx = M.run?-f.dir*12:0; if(!M.run&&!M.zone) f.dir = facing(f); if(f.tm>M.tel*rage){ if(M.run){ go('run'); sfx(M.run>1?'shriek':'charge'); f.ry = M.run>1?Math.max(-60,Math.min(190,(p.y-8-f.y)/.34)):0; } else if(M.jump){ go('air'); f.vy = -345; f.floor = false; f.vx = Math.max(-190,Math.min(190,(p.x-f.x)/.74)); sfx('hop',{rate:.7}); dust(f.x,f.y,8); } else if(M.sink){ go('under'); sfx('splash',{rate:1.2}); bitsAt(f.x,f.F-4,18,SHELL[f.area],110,60,3); } else if(M.blink){ go('away'); sfx('warp'); } else { go('hit'); M.hit(f); } } break;
    case 'run': f.vx = f.dir*M.speed; if(M.run>1){ f.vy = f.ry; f.ry *= 1-2*dt; } if(Math.random()<dt*40) dust(f.x-f.dir*16,M.run>1?f.y:f.F,1,-f.dir); if(f.tm>M.dur||f.x<f.L+8&&f.dir<0||f.x>f.R-8&&f.dir>0){ f.vx = 0; go('hit'); } break;
    case 'air': if(f.floor&&f.tm>.15){ f.vx = 0; quake(6); sfx('slam',{rate:1.3,vol:.7}); dust(f.x,f.F,12); if(d.k==='blot') for(const a of [-2.4,-1.95,-1.2,-.75]) shoot('ink',f.x,f.y-14,a,150,{g:360}); go('hit'); } break;
    case 'under': f.vx = Math.max(-150,Math.min(150,(p.x-f.x)*4)); if(Math.random()<dt*30) bits.push({x:f.x+rand(-12,12),y:f.F-1,vx:rand(-10,10),vy:-30,life:.4,c:SHELL[f.area][1],s:2,g:60}); if(f.tm>.95*rage){ f.vx = 0; go('rise'); } break;
    case 'rise': f.vx = 0; if(f.tm>.55*rage){ sfx('splash',{rate:.8}); quake(5); bump(f,both(26),52); bitsAt(f.x,f.F-10,24,SHELL[f.area],170,110,3); go('hit'); } f.ghosty = f.safe = f.st==='rise'; break;
    case 'away': if(f.tm>.35){ const s = Math.random()<.5?-1:1; f.x = Math.max(f.L+20,Math.min(f.R-20,p.x+s*46)); f.y = f.F-6; f.mv = 'swing'; f.dir = facing(f); go('tel'); f.tm = -.18; sfx('warp',{rate:1.4}); } break;
    case 'hit': f.vx = toward(f.vx,0,700*dt); if(f.tm>(M?.rec||.6)) go('walk'); break;
    case 'tired': f.vx = 0; if(Math.random()<dt*20) bits.push({x:f.x+f.dir*f.w*.4,y:f.y-f.h*.8,vx:f.dir*rand(6,22),vy:rand(-24,-6),life:.6,c:'#ffffff',s:2,g:30,dust:1}); if(f.tm>1.45) go('walk'); break;
  }
  f.block = !!d.sit&&f.awake&&['walk','rouse'].includes(f.st); if(d.sit&&f.awake&&f.st!=='tel') f.dir = facing(f);
  if(f.knock>0) f.knock -= dt; f.x = Math.max(f.L,Math.min(f.R,f.x));
  if(fly){ f.drop = true; if(f.st!=='run'&&f.st!=='away'&&f.mv!=='swing'||f.st==='walk'||f.st==='tired') f.vy = (hover-f.y)*4; else if(f.st!=='run') f.vy = (f.F-10-f.y)*5; f.x += f.vx*dt; f.y = Math.min(f.F-2,f.y+f.vy*dt); return; }
  f.vy = Math.min(f.vy+T.GRAVITY*dt,T.MAX_FALL); moveBody(f,dt); if(f.y>f.F+20){ f.y = f.F; f.vy = 0; f.x = f.hx; }
}
for(const d of MINIS) FOE2[d.k] = miniAI;
function spawnMinis(){
  if(rush) return; for(const d of MINIS) if(!save[d.id]){ foes = foes.filter(f => f.mini||f.hunt||f.x<(d.L-2)*TS||f.x>(d.R+3)*TS||f.y>d.y*TS+4||f.y<(d.y-9)*TS); const x = (d.L+d.R)/2*TS, hp = d.hp*(night()>1?1.5:1); foes.push(newFoe(d.k,x,d.y*TS,{mini:1,def:d,area:d.area,hp,max:hp,L:d.L*TS+d.w/2,R:(d.R+1)*TS-d.w/2,F:d.y*TS,hx:x,dir:-1,awake:false})); }
  /* όσα ευχήθηκαν δύο φορές: εμφανίζονται αφού πέσουν οι πρώτοι φύλακες */
  const n = felled(); if(n<2) return; foes.forEach((f,i) => { if(f.mini||f.hunt||!TWICE.has(f.k)||refNear(f.hx/TS|0,f.hy/TS|0,REFE)||hash(f.hx/16|0,f.hy/16|0)>(.13+Math.min(.12,n*.014)+(night()>1?.12:0))) return; f.elite = 1; f.hp = Math.round(f.hp*1.7); f.et = rand(1,3); });
}
const TWICE = new Set(['crawler','hopper','ram','shield','spitter','crow','sailor','crab','gull','moth','page','bee','fish']);
SHELL.push(['#ffffff','#b4bbd6','#6f7798'],['#ffd060','#b8283c','#5a1024'],['#ffd890','#a85074','#54284c'],['#ffe9a0','#7a4a9a','#3a1f5a']); const TWICE_C = SHELL.length-1;
function eliteStep(f,dt){
  if(f.tell>0){ f.tell -= dt; if(f.tell<=0){ sfx('orb',{x:f.x,y:f.y,rate:1.4,vol:.6}); const a = aim(f.x,f.y-f.h*.6); for(let i=-1;i<2;i++) shoot('mote',f.x,f.y-f.h*.6,a+i*.4,105); } return; }
  if((f.et -= dt)<=0){ f.et = 3.2; if(sees(f,170,90)&&f.knock<=0&&!f.safe){ f.tell = .6; sfx('charge',{x:f.x,y:f.y,rate:1.9,vol:.45}); } }
}
function miniStep(dt){ for(const f of foes) if(f.elite&&!f.dead&&Math.abs(f.x-cam.x)<360&&Math.abs(f.y-cam.y)<300) eliteStep(f,dt);
  for(const s of shots) if(s.bounce&&s.vy>0&&solid(at(s.x/TS|0,(s.y+s.vy*dt+6)/TS|0))){ s.vy *= -.72; s.vx *= .9; sfx('clank',{x:s.x,y:s.y,vol:.4,rate:1.4,gap:.08}); } }
/* --- τέλος --- */
const nearCount = () => count(MINIS.map(d => d.id));
function miniDead(f){ const d = f.def; save[d.id] = true; store(); slowmo = .7; stop = .14; quake(9); sfx('bossdie',{rate:1.3,vol:.8}); fx('crit',f.x,f.y-10); bitsAt(f.x,f.y-f.h/2,60,[...SHELL[d.area],'#ffffff','#ffe08a'],230,110,4); const n = nearCount();
  if(n===5||n===10){ const k = n===5?'k21':'h13'; if(!save[k]) setTimeout(() => { if(mode!=='play') return; save[k] = true; if(k==='k21'&&save.eq.length<slots()) save.eq.push(k); p.hp = maxHp(); store(); sfx('item'); title(k==='k21'?CHARMS.k21[0]:'Flicker'); fx('parry',p.x,p.y+14); },2300); } }
CHARMS.k21 = ['Nearly There','The first blow lands as if it were the last.']; ICON.k21 = b => { b.ell(0,0,7,7,'#c9b8d8'); b.ell(3,-2,6,6,'#231a40'); b.line(-7,5,-1,-1,'#ffe08a',2); b.line(-7,5,-2,0,'#ffffff'); b.px(4,-3,'#ffe08a'); b.px(2,2,'#ffe08a'); b.px(6,1,'#ffffff'); };
HEARTS.push('h13');
const firstBlow = f => { if(f.touched) return 0; f.touched = 1; return has('k21')?1.5:0; };
