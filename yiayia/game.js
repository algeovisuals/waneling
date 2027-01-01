/* Εφέ χτυπημάτων (φάκελος fx): pixelfx, MIT License, Copyright (c) 2026 Patch, Copyright (c) 2026 Hugo Duprez */
const cv = $('c'), G = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)');

const FX = {spark:{w:105,h:63,px:18,py:55,n:14,cols:14,fps:30,cy:20},crit:{w:156,h:101,px:60,py:76,n:20,cols:12,fps:30,cy:26},poof:{w:82,h:71,px:37,py:62,n:36,cols:24,fps:36,cy:0},slam:{w:206,h:142,px:100,py:101,n:24,cols:5,fps:20,cy:0},parry:{w:160,h:80,px:84,py:73,n:18,cols:12,fps:34,cy:30},boom:{w:155,h:157,px:59,py:136,n:26,cols:7,fps:20,cy:0},hard:{w:159,h:91,px:63,py:63,n:18,cols:6,fps:30,cy:0},dark:{w:247,h:230,px:124,py:194,n:54,cols:7,fps:20,cy:0},grasp:{w:134,h:94,px:63,py:72,n:62,cols:8,fps:20,cy:0}};
for(const n in FX){ FX[n].img = new Image(); FX[n].img.src = 'fx/'+n+'.png?3'; FX[n].img.decode?.().catch(() => {}); }

/* ============ ΚΑΤΑΣΤΑΣΗ ============ */
const fresh = () => ({dash:false,wings:false,h1:false,h2:false,h3:false,h4:false,ice:false,wax:false,back:false,boss:false,end:false,v:3,spark:false,spark2:false,cand:0,waxed:0,eq:[],kills:{},claws:false,h5:false,sword:0,time:0,deaths:0,bench:-1,healed:false,started:false,ember:null,seen:''});
let save = fresh(), seen = new Set();
let p, foes, shots, bits, fxs, ghosts, bosses = [], cam = {x:0,y:0}, t = 0, shake = 0, stop = 0, paused = false, fade = 0, dead = 0, area = -1, areaMix = 1, lastArea = 0, fight = false, slowmo = 0, near = null, mode = 'menu';
const held = {}, pressed = {}, released = {};
const store = () => { if(rush) return; save.seen = [...seen].join(','); try{ localStorage.setItem(KEY,JSON.stringify(save)); }catch{} };
let press = a => { if(!held[a]) pressed[a] = true; held[a] = true; };
const release = a => { if(held[a]) released[a] = true; held[a] = false; };
function letGo(){ for(const a in held) release(a); touches.clear(); joy = null; }
/* Όταν χάνεις όλη τη ζωή, μια φλόγα σου μένει εκεί που έπεσες (save.ember). Μέχρι να τη βρεις έχεις μία λιγότερη. Πόσες ζωές έχεις: parts.js */
const maxHp = () => rush&&rush.test?rush.test.lives:Math.max(1,HP0+partNow().full-lostFlame()-(has('k11')?2:0)-(has('k42')?2:0));
const rand = (a,b) => a+Math.random()*(b-a);

/* ΖΩΗ: κάθε χτύπημα δίνει φωτιά. Κρατώντας το κουμπί heal γονατίζεις και healCost() φωτιές γίνονται 1 ζωή. Αν σε χτυπήσουν, κόβεται και χάνεις 1 φωτιά. Με γεμάτο σπαθί, χτύπημα προς τα κάτω = αμέσως +1. */
const healCost = () => save.r_martha?3:4, MEND = .6;
function mended(){ p.fire -= healCost(); p.hp++; p.lit = .5; save.healed = true; store(); fx('parry',p.x,p.y+18); bitsAt(p.x,p.y-10,26,['#ffc84a','#fff0a8','#ff8a3c'],130,70,3); sfx('heal'); }
const TRACK = ['roots','temple','ice','works','moon','archive','abyss','sky','sea','hive','far','stage','dusk','hours','glass','hours'];
const HP = {crawler:3,moth:2,hopper:3,spitter:3,ram:6,...HP2}, SIZE = {crawler:[20,14],moth:[14,14],hopper:[16,14],spitter:[14,24],ram:[30,20],...SIZE2};
const newFoe = (k,x,y,o={}) => tough({k,x,y,hx:x,hy:y,w:SIZE[k][0],h:SIZE[k][1],vx:0,vy:0,dir:1,hp:HP[k]+(o.area===6?2:(o.area===5||x>342*TS)&&HP[k]>1?1:0),flash:0,knock:0,turn:0,st:'idle',tm:rand(0,1),seed:Math.random()*9,area:0,...o});
const tough = f => { if(night()>1&&f.hp>1) f.hp = Math.round(f.hp*1.5); return f; };
function spawnFoes(){ settle();
  foes = FOES.map(([k,x,y],i) => newFoe(k,x*TS+8,y*TS,{dir:i%2?1:-1,seed:i*1.7,area:areaAt(x,y-1)}));
  shots = []; haz = []; sparks = []; seekers = []; blasts = []; blooms = []; puffs = []; cindrs = []; souls = []; if(!rush) refugeSpawn();
  spawnHunt(); spawnMinis(); vaultSpawn();
  bosses = BOSSES.filter(d => !save[d.id]).flatMap(d => d.at.map(([x,y],i) => { const [w,h] = BSIZE[d.kind], R = d.room; return {k:'boss',def:d,kind:d.kind,i,x:x*TS,y:y*TS,w,h,vx:0,vy:0,dir:i?1:-1,hp:bossLife(d),max:bossLife(d),flash:0,knock:0,st:'sleep',tm:0,floor:true,L:R[0]*TS,R:(R[1]+1)*TS,T:R[2]*TS,F:R[3]*TS}; }));
}
const alive = d => bosses.filter(b => b.def===d&&b.st!=='dead');
function gates(){
  setGate('works',!(save.ice&&save.wax)); setGate('temple',!save.back); setGate('bossR',!save.boss); setGate('lid',!save.claws); setGate('bells',!save.belldone); setGate('moon',SEALS.some(k=>!save[k])); for(const z of BRAZ) setGate(z.gate,!save[z.id]); setGate('trial',!!trial); setGate('hive',!save.captain); momentGates();
  for(const d of BOSSES) for(const n of d.gates) setGate(n,fight===d);
}
function newPlayer(x,y){
  p = {x,y,w:10,h:20,vx:0,vy:0,face:1,floor:false,hp:maxHp(),coyote:0,buffer:0,air:0,dash:0,dashCd:0,airDash:true,atk:0,atkCd:0,swing:0,way:1,dir:[1,0],hit:new Set(),inv:0,knock:0,ground:0,safe:[x,y],land:0,dropT:0,pogo:0,fire:0,lost:0,lit:0,run:0,cx:0,cy:0,cvx:0,cvy:0,flap:0,hurtT:0,sit:0,
    scarf:Array.from({length:9},(_,i) => ({x:x-i*2,y:y-15}))};
}
let areaTimer;
function title(s){ $('area').textContent = s; $('area').classList.add('on'); clearTimeout(areaTimer); areaTimer = setTimeout(() => $('area').classList.remove('on'),2400); }

/* ============ ΒΟΗΘΗΤΙΚΑ ============ */
const box = e => [e.x-e.w/2,e.y-e.h,e.w,e.h];
const meet = (a,b) => a[0]<b[0]+b[2] && a[0]+a[2]>b[0] && a[1]<b[1]+b[3] && a[1]+a[3]>b[1];
let sfx = (n,o={}) => { if(o.x!==undefined){ const d=Math.hypot(o.x-p.x,(o.y??p.y)-p.y); if(d>330) return; o.vol = (o.vol??1)*(1-d/360); o.pan = (o.x-p.x)/240; } SND.play(n,o); };
let fx = (n,x,y,flip,ang=0) => fxs.push({n,x:Math.round(x),y:Math.round(y),flip,ang,t:0});
function bitsAt(x,y,n,cols,sp=90,up=40,size=2){ for(let i=0;i<n;i++){ const a=rand(0,6.28), v=sp*rand(.3,1); bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up,life:rand(.35,.9),c:cols[i%cols.length],s:Math.random()<.4?size:1,g:420}); } }
function dust(x,y,n,dir=0){ for(let i=0;i<n;i++) bits.push({x:x+rand(-5,5),y:y-1,vx:dir*rand(10,50)+rand(-28,28),vy:rand(-26,-6),life:rand(.25,.5),c:ROCK[areaAt(x/TS|0,(y-4)/TS|0)].t[1],s:rand(1,4)|0,g:-10,dust:1}); }
let quake = v => shake = Math.max(shake,v);

/* ============ ΜΑΧΗ ============ */
function swingBox(){ const [dx,dy] = p.dir, L = (has('k1')?11:0)+(p.heavy?18:0); const AB = armBox(dx,dy,L); if(AB) return AB; if(dy<0) return [p.x-17-L/3,p.y-58-L,34+L*.66,38+L]; if(dy>0) return [p.x-16-L/3,p.y-6,32+L*.66,34+L]; return [dx>0?p.x-2:p.x-40-L,p.y-30-(p.heavy?10:0),42+L,p.heavy?46:32]; }
function charge(f){
  if(p.fire>=fireMax()){
    if(p.dir[1]>0 && p.hp<maxHp() && healFire()>=healCost()){ mended(); stop = .12; quake(4); return true; }
    return false;
  }
  const F1 = armFire(); if(!F1) return false; const F0 = p.fire; p.fire = Math.min(fireMax(),p.fire+F1);
  if(p.fire===fireMax()&&F0<p.fire){ p.lit = .5; bitsAt(p.x+p.face*10,p.y-14,20,['#ff8a3c','#ffc84a','#d8322f'],110,60,2); sfx('ignite'); } else sfx('tick',{rate:.8+p.fire*.09,vary:0});
  return false;
}
/* ζημιά από μακριά: σπίθα, ορμή, αγκάθια */
const blocks = (f,dx) => (f.k==='shield'&&f.st!=='open'||f.block) && dx===-f.dir;
function wound(f,d,dx,push=110){
  if(f.dead||f.st==='dead'||f.st==='sleep'||f.ghost||f.gone||f.safe) return false;
  if(blocks(f,dx)){ sfx('clank',{vary:.1}); fx('parry',f.x+f.dir*8,f.y-14+30); return true; }
  f.hp -= d; f.flash = .09; fedBite(f,f.x,f.y-f.h*.6,f.hp<=0); sfx('nom',{rate:.95,gap:0}); const S = f.k==='boss'?BPAL[f.kind]:SHELL[f.area]; bitsAt(f.x,f.y-f.h/2,8,[S[0],S[1],'#ffc84a'],120,50,3); quake(2.5);
  if(!f.mini&&!['boss','spitter','lurk','drop','turret'].includes(f.k)){ f.vx = dx*push; f.knock = .13; } if(f.hp<=0) f.k==='boss'?bossDead(f):kill(f); return true;
}
/* πόσο δυνατή είναι μία χτυπιά με όλα τα φυλαχτά. Ίδια για κάθε όπλο, και για ό,τι πετάς */
const blow = f => (damage()+paid()+firstBlow(f)+(has('k11')?.5:0)+(has('k12')?.5:0)+(has('k37')?1:0)+calmBlow())*heron()*(has('k40')?.6:1)*(has('k4')&&p.hp===1?2:1)*fifth();
function strike(f){
  if(p.dir[0] && blocks(f,p.dir[0]) && armId()==='clap'){ if(f.k==='shield'){ f.st = 'open'; f.tm = 0; } sfx('crash',{vol:.6}); bitsAt(f.x+f.dir*8,f.y-14,12,['#ecc888','#fff3cf','#ffe08a'],140,60,3); }
  else if(p.dir[0] && blocks(f,p.dir[0])){ p.hit.add(f); sfx('clank',{vary:.1}); stop = .04; quake(2); fx('parry',f.x+f.dir*8,f.y-14+30); p.vx = -p.dir[0]*150; p.knock = .1; if(f.st==='idle') f.tm += .4; return; }
  charge(f); p.hit.add(f); if(p.dir[1]>0) headHit(f); else if(f.hat) f.hat = Math.max(0,f.hat-.8); const A_ = arm(); f.hp -= blow(f)*(p.heavy?heavyMul(A_):A_.mul)+(stitchUp(f)+otherHalf(f))*damage(); f.flash = .09; const big = f.hp<=0, mx = p.dir[0]?f.x-p.dir[0]*f.w*.3:f.x, my = p.dir[0]?Math.max(f.y-f.h+4,Math.min(f.y-4,p.y-14)):p.dir[1]>0?f.y-f.h:f.y;
  sfx('nom',{rate:f.k==='boss'?.72:f.mini?.85:1.1,vary:.14,gap:0}); fedBite(f,mx,my,big); if(big) sfx('bubble',{rate:.42,vol:.9,gap:0});
  stop = A_.stop[big?1:0]; quake(armId()==='clap'?6:big?5:armId()==='pin'?1.4:2.5);
  if(p.heavy||big) fx(p.heavy?'hard':big?'crit':'spark',mx,my+FX[p.heavy?'hard':big?'crit':'spark'].cy,p.dir[0]?p.dir[0]<0:p.face<0);
  const S = f.k==='boss'?BPAL[f.kind]:SHELL[f.area]; bitsAt(mx,my,big?16:7,f.k==='boss'?[S[0],S[1],...FOOD]:FOOD,big?170:110,60,3);
  if(!f.mini&&!['boss','spitter','lurk','drop','turret'].includes(f.k)){ if(p.dir[0]){ f.vx = p.dir[0]*A_.push*(f.k==='ram'?.4:1); f.knock = .16; } if(FLY.has(f.k)){ f.vy = p.dir[1]*160; f.st = 'idle'; f.tm = 0; } }
  if(p.dir[0]&&!has('k19')){ p.vx = -p.dir[0]*A_.back; p.knock = .07; }
  if(big) f.k==='boss' ? bossDead(f) : kill(f);
}
function kill(f){
  f.dead = 1; save.kills[f.k] = (save.kills[f.k]||0)+1; if(f.hunt) huntDead(f); if(f.vault) vaultDead(f); if(f.elite||f.mini){ f.flash = 0; if(f.mini) soulUp(nearSprite(f,t+f.seed),f.x,f.y,80,104,f.dir<0,.35); else soulUp(foeSprite(f,t+f.seed,TWICE_C),f.x,f.y,36,50,f.dir<0,f.lit===t?.75:.5); f.flash = .09; } if(f.mini) miniDead(f); coinDrop(f); fireBack(f); if(f.k==='grub') grubPop(f); if(f.flash) sfx('kill',{vary:.1}); if(!f.mini&&f.lit===t) return cindr(f); if(!f.side&&!f.mini) return feedDown(f); fx('poof',f.x,f.y+4); bitsAt(f.x,f.y-f.h/2,14,FOOD,200,90,4);
}
function bossDead(b){
  b.st = 'dead'; b.tm = 0; b.vx = b.vy = 0; b.ghost = false; slowmo = .5; quake(8); if(alive(b.def).length) return;
  slowmo = 1; save[b.def.id] = true; bossDrop(b); for(const f of foes) if(f.mine) f.dead = 1; shots = []; haz = []; store(); fight = false; layout(); SND.music(null,.6); sfx('bossdie'); gates(); quake(10);
}
/* η φλόγα μένει στο πάτωμα κάτω από εκεί που έπεσες, ή στο τελευταίο ασφαλές σημείο αν από κάτω έχει αγκάθια */
function emberSpot(){ if(inSpine()) return {x:70*TS,y:MF*TS};
  const tx = p.x/TS|0; for(let y=(p.y-2)/TS|0,i=0;i<9;i++,y++){ const v = at(tx,y); if(v===3) break; if(v===1||v===2) return {x:Math.round(p.x),y:y*TS}; }
  return {x:Math.round(p.safe[0]),y:Math.round(p.safe[1])};
}
/* το τελευταίο ασφαλές σημείο (εκεί μένει η φλόγα σου αν πεθάνεις σε αγκάθια): στο ίδιο πάτωμα, αλλά μακριά από την άκρη που βγάζει σε αγκάθια. Αν το πάτωμα είναι στενό, στη μέση του */
const SPARE = 44;
function thorny(e,d,F){ for(let i=0;i<3;i++){ const x = e+d*i; if(at(x,F-1)===3||at(x,F-2)===3) return true; if(solid(at(x,F-1))) return false; for(let y=F;y<F+26;y++){ const v = at(x,y); if(v===3) return true; if(v) break; } } return false; }
function safeSpot(X,Y){ const F = Math.round(Y/TS), ok = x => at(x,F)===1&&[1,2].every(k => { const v = at(x,F-k); return v!==3&&!solid(v); }), c = X/TS|0; if(!ok(c)) return [X,Y]; let l = c, q = c; while(c-l<8&&ok(l-1)) l--; while(q-c<8&&ok(q+1)) q++;
  const a = l*TS+(!ok(l-1)&&thorny(l-1,-1,F)?SPARE:9), b = (q+1)*TS-(!ok(q+1)&&thorny(q+1,1,F)?SPARE:9); return [a>b?Math.max(l*TS+8,Math.min((q+1)*TS-8,(a+b)/2)):Math.max(a,Math.min(b,X)),Y]; }
function hurt(dir,trap){
  if(dead||p.sit) return;
  if(p.guard||save.soup&&!rush){ if(p.guard) p.guard = 0; else save.soup = 0; p.inv = T.INVULN; sfx('clang'); quake(4); fx('parry',p.x,p.y+16); bitsAt(p.x,p.y-12,14,['#d8322f','#ff8a6a'],130,50,3); return; }
  if(has('k26')&&!trap&&t-(p.whis??-99)>16){ p.whis = t; p.inv = .8; sfx('page',{rate:1.5}); sfx('talk1',{gap:0,rate:1.4}); bitsAt(p.x,p.y-20,10,['#f4ecd8','#ffd060'],60,40,2); return; }
  if(has('k27')&&!trap) p.slow = 2.2;
  if(gilded(dir,trap)) return;
  if(has('k3')){ sfx('nova'); for(let i=0;i<18;i++) bits.push({x:p.x,y:p.y-12,vx:Math.cos(i*.349)*190,vy:Math.sin(i*.349)*190,life:.28,c:'#c5d86a',s:3,g:0,dust:1}); for(const f of [...foes,...bosses]) if(Math.hypot(f.x-p.x,f.y-f.h/2-p.y+12)<62+f.w/2) wound(f,2,Math.sign(f.x-p.x)||1); }
  if(p.hp===1&&has('k16')&&!p.thread&&!trap){ p.thread = 1; p.inv = 1.6; sfx('clang',{rate:1.5}); sfx('quest',{vol:.5}); stop = .2; quake(5); bitsAt(p.x,p.y-12,30,['#d8322f','#ff8a6a','#ffffff'],150,60,3); return; }
  if(rush) rush.hits = (rush.hits||0)+1; if(!(rush&&rush.test&&rush.test.god)) p.hp = Math.max(0,p.hp-(has('k37')?2:1)); p.hurtAt = t; sfx(p.hp<=0?'death':'hurt'); p.inv = T.INVULN*(save.r_snail?1.6:1)*(has('k15')?1.5:1)*(trap&&has('k28')?2:1); p.ovat = 0; p.dash = 0; p.dive = 0; p.atk = 0; p.swing = 0; p.hurtT = .28; p.mend = 0; quake(6); stop = .1; p.sit = 0;
  if(p.fire){ p.lost = .5; bitsAt(p.x,p.y-14,6,['#6a5a6e','#3a2f42','#8b8f86'],80,40,2); sfx('fizzle',{vol:p.fire>=fireMax()?1:.5}); p.fire = Math.max(0,p.fire-(has('k7')?0:1)); }
  fx('spark',p.x,p.y-12+20,dir>0); bitsAt(p.x,p.y-12,12,['#d8322f','#ff6a4d','#ffc84a'],130,50,2);
  if(p.hp<=0){
    deathWas(trap); dead = .001; p.vx = 0; stop = .35; save.deaths++; if(!rush) save.ember = coinLoss(bellSpot(emberSpot())); store(); SND.music(null,.25); letGo();
    p.fall = {x:p.x,y:p.y,vy:-60,cx:p.x,cy:p.y-20}; bitsAt(p.x,p.y-14,34,['#d8322f','#8f1b2b','#ffc84a','#ffffff'],170,70,3); quake(8); return;
  }
  if(trap){ p.vy = Math.min(p.vy,-150); p.floor = false; p.coyote = Math.max(p.coyote,.12); } else { p.vx = dir*175; p.vy = -180; p.knock = .2; }
}
function respawn(){ const from_ = p.fall?[p.fall.x,p.fall.y]:[p.x,p.y];
  if(rush){ dead = 0; rushEnd(false); return; }
  fight = false; layout(); gates(); const b = BENCHES[save.bench]; newPlayer(...(b?[b[0]*TS,b[1]*TS]:[START[0]*TS+8,START[1]*TS])); spawnFoes(); coins = []; bits = []; fxs = []; husks=[]; plates=[]; fedUp=[]; noms=[]; ghosts = []; trial = null; gates(); momentReset(); dead = 0; fade = 1; sparkHome(from_); if(b){ p.sit = 1; p.face = 1; p.upUsed = 1; near = 'b'+save.bench; } snap();
}
const snap = () => { cam.x = p.x; cam.y = p.y-26; homeCam(); };

/* ============ ΒΗΜΑ ============ */
function step(dt){
  t += dt;
  if(dead){ dead += dt; const f = p.fall;
    if(!f.set){ f.vy = Math.min(f.vy+700*dt,400); const e = {x:f.x,y:f.y,w:4,h:6,vx:0,vy:f.vy}; if(moveBody(e,dt)){ f.set = 1; sfx('clank',{vol:.7}); } f.y = e.y; if(onSpikes(f.x-2,f.y-6,4,6)) f.set = 1; }
    if(f.cy<f.y-3){ f.cy += 15*dt; f.cx = f.x+Math.sin(dead*3.4)*9; }
    if(dead>2.15 && !f.out){ f.out = 1; sfx('out'); } if(dead>GONE && !f.txt){ f.txt = 1; sfx('ignite',{rate:.7,vol:.5}); }
    if(dead>4.7 || dead>1.2 && (pressed.jump||pressed.attack)) respawn(); effects(dt); clearKeys(); return; }
  if(p.slow>0) p.slow -= dt; const wt = pipS.daze>0?dt*.05:p.slow>0?dt*.42:dt;
  titanStep(wt); hero(dt); for(const f of foes) if(!f.dead && Math.abs(f.x-cam.x)<360 && Math.abs(f.y-cam.y)<300) foe(f,f.elite?wt*1.22:wt); crawlStep(wt); fedStep(wt); nomStep(wt); refugeStep(dt); vaultStep(); chestStep(); tendStep(dt); soulStep(dt);
  foes = foes.filter(f => !f.dead); for(const b of [...bosses]) bossRun(b,wt); lordStep(dt); buckStep(dt); hazStep(wt); sparkStep(dt); spellStep(dt); trialStep(dt); save.time += dt; if(rush){ rush.t += dt; rushStep(); }
  world(dt); skyStep(dt); pipStep(dt); hoursStep(dt); glassStep(dt); effects(dt); clearKeys();
}
const clearKeys = () => { for(const o of [pressed,released]) for(const k in o) o[k] = false; };

/* Σπίθα: ξοδεύει φωτιά από τη μπάρα */
let sparks = [];
const sparkCost = () => (save.r_nef?2:3)-(has('k13')?1:0);
function castSpark(){
  if(p.sparkCd>0) return; p.sparkCd = .32; const c = spellCost(); if(p.fire<c){ sfx('fizzle',{vol:.45,rate:1.5}); bitsAt(p.x+p.face*10,p.y-13,4,['#6a5a6e','#8b8f86'],40,20,1); return; }
  if(spellId()!=='spark') return castSpell(spellId());
  spend(c); const up = held.up, dn = held.down&&!p.floor, a = up?-Math.PI/2:dn?Math.PI/2:p.face>0?0:Math.PI, n = has('k9')?2:1; p.cast = .22;
  for(let i=0;i<n;i++){ const A = a+(n>1?(i?.13:-.13):0); sparks.push({x:p.x+Math.cos(a)*10,y:p.y-13+Math.sin(a)*8,vx:Math.cos(A)*265,vy:Math.sin(A)*265,life:save.r_nef?.86:.745,hit:new Set(),big:!!save.spark2,a:A,a0:A}); }
  ballCast(n,a); if(!up&&!dn){ p.vx -= p.face*60; } if(dn){ p.vy = Math.min(p.vy,-150); }
}
function sparkStep(dt){
  for(const s of sparks){ s.life -= dt; ballMove(s,dt);
    const R = s.big?12:8, b = [s.x-R,s.y-R,R*2,R*2], end = () => { if(s.done) return; s.life = 0; s.done = 1; ballBurst(s); };
    for(const z of BRAZ) if(!save[z.id] && Math.hypot(z.x*TS+8-s.x,z.y*TS+4-s.y)<16){ save[z.id] = true; store(); gates(); sfx('brazier'); quake(6); fx('parry',z.x*TS+8,z.y*TS+30); setTimeout(() => sfx('gate'),500); end(); }
    for(const f of [...foes,...bosses]) if(s.life>0 && !s.hit.has(f) && !f.dead && f.st!=='dead' && f.st!=='sleep' && !f.safe && !f.ghost && !f.gone && meet(b,box(f))){ s.hit.add(f); const block = blocks(f,Math.sign(s.vx)); f.lit = t; wound(f,(s.big?2.5:1.5)*damage()*spellMul(),Math.sign(s.vx)||1,150); if(!s.big||block||f.k==='boss') end(); else { blooms.push({x:f.x,y:f.y-f.h/2,t:0,big:0}); sfx('burn',{x:f.x,y:f.y,rate:.9,gap:0}); stop = .04; quake(4); } }
    for(const o of shots) if(s.life>0 && o.k!=='wave' && meet(b,[o.x-5,o.y-5,10,10])){ o.life = 0; bitsAt(o.x,o.y,8,['#ffc84a','#ffffff'],90,20,2); if(!s.big) end(); }
    const v = at(s.x/TS|0,s.y/TS|0); if(s.life>0 && solid(v)){ veilHit(s.x/TS|0,s.y/TS|0); s.x -= s.vx*dt; s.y -= s.vy*dt; end(); }
  }
  for(const s of sparks) if(s.life<=0&&!s.done){ s.done = 1; sfx('fizzle',{x:s.x,y:s.y,vol:.4}); for(let i=0;i<4;i++) puffs.push({x:s.x+rand(-9,9),y:s.y+rand(-7,7),t:0,r:s.big?11:8,vx:s.vx*.12,vy:rand(-26,4)}); }
  sparks = sparks.filter(s => s.life>0); ballFx(dt);
}
function hero(dt){
  const w0 = p.wet; p.wet = wet(p.x,p.y-10); if(p.wet!==w0 && w0!==undefined){ sfx('splash',{vol:Math.min(1,.4+Math.abs(p.vy)/400)}); bitsAt(p.x,WATER*TS,18,['#b0f0d8','#3a9a9e','#ffffff'],110,110,2); }
  p.sparkCd = Math.max(0,(p.sparkCd||0)-dt); p.cast = Math.max(0,(p.cast||0)-dt); if(spells().length && pressed.spark && !p.sit && !(p.trap>0)) castSpark();
  for(const k of ['coyote','buffer','dash','dashCd','atk','atkCd','inv','knock','land','dropT','flap','hurtT','lost','lit','pogo']) p[k] = Math.max(p[k]-dt,0);
  if(p.swing>0){ p.swing += dt; if(p.swing>(p.heavy?.27:arm().len)) p.swing = 0; }
  /* κουμπί heal: όσο το κρατάς, το χειριστήριο δεν μετράει */
  const ready = p.hp<maxHp() && healFire()>=healCost(), kneel = held.heal && ready && p.floor && !p.sit && !p.dive && p.knock<=0 && p.dash<=0 && !pressed.jump && !pressed.attack && !pressed.dash;
  if(pressed.heal && !ready && p.hp<maxHp()) sfx('fizzle',{vol:.4,rate:1.5});
  const ix = kneel?0:(held.right?1:0)-(held.left?1:0);
  /* γονατίζει: η φωτιά της λεπίδας περνάει στο στήθος */
  if(kneel){ const m0 = p.mend||0; p.mend = m0+dt; if(m0<.16&&p.mend>=.16) sfx('slurp',{vol:.9});
    if(p.mend>.16&&Math.random()<dt*70){ const A = rand(0,6.28), R = rand(16,30); bits.push({x:p.x+Math.cos(A)*R,y:p.y-11+Math.sin(A)*R*.8,vx:-Math.cos(A)*R*3,vy:-Math.sin(A)*R*2.4,life:.3,c:['#ffffff','#d8a070','#f4e0c8'][Math.random()*3|0],s:rand(1,3)|0,g:0,dust:1}); }
    if(p.mend>=.16+MEND*(has('k22')?.62:1)){ p.mend = .1; mended(); stop = .05; quake(3); } } else p.mend = 0;
  if(p.sit && (ix||pressed.jump||pressed.attack||save.dash&&pressed.dash)) p.sit = 0;
  if(p.floor){ p.coyote = T.COYOTE*(has('k23')?2.2:1); p.air = jumps(); p.airDash = true; }
  if(pressed.jump) p.buffer = T.BUFFER;
  if(p.dash>0){ p.vx = p.face*T.DASH*(p.wet?.75:1); p.vy = 0; if(has('k8')) for(const f of [...foes,...bosses]) if(!p.dhit.has(f) && meet(box(p),box(f))){ p.dhit.add(f); if(wound(f,1.5,p.face)) p.inv = Math.max(p.inv,.25); } if((p.gt=(p.gt||0)-dt)<=0){ p.gt = .028; ghosts.push({c:null,x:p.x,y:p.y,f:p.face,l:.2}); } }
  else {
    if(p.knock<=0){ p.vx = toward(p.vx,ix*T.RUN,(ix?T.ACCEL:T.FRICTION)*dt); if(ix && p.swing<=0 && ix!==p.face){ p.face = ix; if(p.floor) dust(p.x,p.y,3,-ix); } }
    p.vy = p.wet ? Math.min(p.vy+T.GRAVITY*.34*dt,held.down?175:95) : Math.min(p.vy+T.GRAVITY*dt,has('k5')&&held.jump&&p.vy>50?84:T.MAX_FALL);
    if(p.wet){ p.vx = toward(p.vx,Math.max(-1,Math.min(1,p.vx/118))*(save.r_niko?150:112),260*dt); if(Math.random()<dt*3){ bits.push({x:p.x+p.face*6,y:p.y-20,vx:rand(-6,6),vy:-30,life:1,c:'#b0f0d8',s:rand(1,3)|0,g:-14,dust:1}); } }
    if(p.buffer>0 && held.down && p.floor && (p.on===2||p.on===6||p.on===9)){ p.dropT = .16; p.buffer = p.coyote = 0; p.floor = false; }
    else if(p.buffer>0 && p.wet){ const top = !wet(p.x,p.y-30); p.vy = top?-T.JUMP*.94:-(save.r_niko?250:205); p.buffer = p.coyote = 0; p.air = jumps(); p.airDash = true; sfx('swim'); for(let i=0;i<6;i++) bits.push({x:p.x+rand(-6,6),y:p.y-2,vx:rand(-20,20),vy:rand(10,40),life:.6,c:'#b0f0d8',s:rand(1,3)|0,g:-60,dust:1}); }
    else if(p.buffer>0 && (p.coyote>0||p.air>0&&!(save.claws&&[1,-1].some(s=>solid(at((p.x+s*(p.w/2+1.5))/TS|0,(p.y-5)/TS|0))&&solid(at((p.x+s*(p.w/2+1.5))/TS|0,(p.y-17)/TS|0)))))){
      if(p.coyote<=0){ p.air--; beatGo(); sfx('wing'); } else { dust(p.x,p.y,6); sfx('jump'); }
      p.vy = -T.JUMP; p.buffer = p.coyote = 0; if(!held.jump) p.vy *= .7;
    } else if(released.jump && p.vy<0) p.vy *= T.JUMP_CUT;
    if(save.dive && pressed.dash && held.down && !p.floor && !p.wet && !p.dive){ p.dive = .001; p.swing = p.atk = 0; sfx('wing',{rate:.7}); }
    else if(save.dash && pressed.dash && p.dashCd<=0 && (p.floor||p.airDash)){ if(ix) p.face = ix; sfx('dash'); p.dash = T.DASH_TIME; p.dashAt = t; p.dhit = new Set(); p.dashCd = save.r_monk?.24:T.DASH_CD; if(!p.floor) p.airDash = false; dust(p.x,p.y,8,-p.face); p.swing = 0; p.gt = 0; }
    /* κομμένη ανάσα: κρατάς το σπαθί και το αφήνεις */
    if(pressed.attack) p.heavy = false;
    chargeStep(dt);
    if(armGo(dt)){
      sfx(p.fire>=fireMax()?'fslash':['slash1','slash2','slash3'][Math.random()*3|0],{vary:.07}); p.swing = .001; p.way *= -1; p.hit.clear();
      p.dir = held.up ? [0,-1] : held.down&&!p.floor ? [0,1] : [p.face,0]; armSwing();
      if(p.heavy) heavyGone();
      if(p.dir[1]>0) p.atk = armId()==='pin'?.14:.22;                   // προς τα κάτω το σπαθί μένει ενεργό όσο φαίνεται
      if(p.dir[0] && p.floor && ix && armId()==='blade') p.vx = p.face*T.RUN*1.25;
    }
  }
  /* νύχια: κρατιέσαι στον τοίχο και πηδάς από πάνω του */
  p.cling = 0; p.wj = Math.max(0,(p.wj||0)-dt);
  if(save.claws && !p.floor && p.dash<=0 && !p.sit && !p.wet){
    const side = s => solid(at((p.x+s*(p.w/2+1.5))/TS|0,(p.y-5)/TS|0)) && solid(at((p.x+s*(p.w/2+1.5))/TS|0,(p.y-17)/TS|0)), s = ix&&side(ix)?ix:p.buffer>0?(side(1)?1:side(-1)?-1:0):0;
    if(s){ if(p.vy>0 && ix===s){ p.cling = s; p.vy = Math.min(p.vy,58); p.face = -s; if(!p.was){ sfx('cling'); p.was = 1; } if(Math.random()<dt*22) bits.push({x:p.x+s*5,y:p.y-rand(0,14),vx:-s*rand(4,20),vy:rand(-20,6),life:.3,c:'#8fe0cf',s:1,g:120}); if(Math.random()<dt*7) sfx('slide'); p.airDash = true; p.air = jumps(); }
      if(p.buffer>0 && p.coyote<=0){ p.vy = -T.JUMP*.92; p.vx = -s*T.RUN*1.05; p.buffer = 0; p.wj = .12; p.knock = .12; p.face = -s; p.cling = 0; sfx('jump',{rate:1.12}); bitsAt(p.x+s*5,p.y-6,8,['#8fe0cf','#ffffff'],70,20,2); } }
  }
  if(!p.cling) p.was = 0;
  p.py = p.y;
  if(p.dive){ p.dive += dt; p.vx = 0; p.inv = Math.max(p.inv,.12); p.vy = p.dive<.13?-46:590; if((p.gt=(p.gt||0)-dt)<=0){ p.gt = .024; ghosts.push({c:null,x:p.x,y:p.y,f:p.face,l:.18}); } if(p.wet||p.knock>0) p.dive = 0; }
  const fall = p.vy; p.drop = p.dropT>0;
  if(moveBody(p,dt)){ p.land = fall>300?.16:.09; if(fall>130) sfx('land',{vol:Math.min(1.3,fall/320)}); dust(p.x,p.y,fall>300?12:5); if(fall>400) quake(2); }
  { const f0 = p.floor; extrasStep(dt); if(p.floor&&!f0&&p.on===9&&!p.carried) p.land = .06; hiveStep(dt,fall); }
  /* κάπα: ελατήριο */
  const wantX = -p.vx*p.face*.045-(p.dash>0?4:0), wantY = Math.max(-11,Math.min(3,-p.vy*.03));
  p.cvx += ((wantX-p.cx)*260-p.cvx*17)*dt; p.cx += p.cvx*dt; p.cvy += ((wantY-p.cy)*260-p.cvy*17)*dt; p.cy += p.cvy*dt;
  if(p.floor && Math.abs(p.vx)>20){ const o = Math.floor(p.run*2); p.run += Math.abs(p.vx)*dt/34; if(Math.floor(p.run*2)!==o){ dust(p.x-p.face*3,p.y,1,-p.face); sfx(o&1?'step1':'step2',{vary:.14}); } } else p.run = 0;
  /* κασκόλ: αλυσίδα */
  const s = p.scarf; s[0].x = p.x-p.face*4; s[0].y = p.y-15; for(let i=1;i<s.length;i++){ const a=s[i-1], b=s[i]; b.y += (9+Math.sin(t*7+i*.9)*13)*dt; b.x -= p.face*(10+Math.sin(t*5+i)*5)*dt; const dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy)||1; if(d>2.6){ b.x=a.x+dx/d*2.6; b.y=a.y+dy/d*2.6; } }
  /* χτύπημα */
  if(p.atk>0){
    const b = swingBox(); let hitAny = false;
    if(!noBite()) for(const f of foes) if(!f.dead && !f.safe && !p.hit.has(f) && meet(b,box(f))){ strike(f); hitAny = true; }
    if(!noBite()) for(const o of bosses) if(o.st!=='sleep' && o.st!=='dead' && !o.ghost && !o.gone && !p.hit.has(o) && meet(b,box(o))){ strike(o); hitAny = true; }
    for(const s of shots) if(['glob','orb','page','ink','cres','cold','ball','bub','bee','ndl','rag','tear','cup','card','sun','numr'].includes(s.k) && meet(b,[s.x-5,s.y-5,10,10])){ s.life = 0; sfx('splat'); sfx('hit',{vol:.6}); fx('spark',s.x,s.y+20,p.face<0); hitAny = true; }
    if(p.dir[1]>0){ if(!hitAny && onSpikes(b[0]+8,b[1],b[2]-16,b[3])){ hitAny = true; wishBounce(); sfx('ping'); fx('parry',p.x,p.y+8+30); stop = .03; } if(hitAny){ p.vy = -T.POGO*arm().pogo; p.pogo = .2; p.airDash = true; p.air = jumps(); p.atk = 0; } }
    for(const w of SAWS_) if(p.dir[1]>0 && Math.hypot(w.x-p.x,w.y-p.y-12)<26 && p.vy!==-T.POGO){ sfx('ping'); fx('parry',w.x,w.y-8+30); p.vy = -T.POGO; p.pogo = .25; p.airDash = true; p.air = jumps(); p.atk = 0; }
    if(p.dir[1]<=0 && !p.clank && p.dir[0]){ const X=p.x+p.face*34, tx=X/TS|0, ty=(p.y-14)/TS|0; if(solid(at(tx,ty)) && !hitAny && p.hit.size===0){ p.clank = 1; if(at(tx,ty)===5) crackHit(tx,ty); const wx=(p.face>0?tx:tx+1)*TS; if(Math.abs(wx-p.x)<36){ bitsAt(wx,p.y-14,7,['#ffffff','#ffc84a',ROCK[areaAt(tx,ty)].r[3]],120,20,2); quake(1); if(!veilHit(tx,ty)) sfx('clank',{vary:.1}); } } }
  } else p.clank = 0;
  /* ζημιά */
  if(p.pogo<=0 && onSpikes(p.x-4,p.y-17,8,17)){ p.ground = 0; if(p.inv<=0) hurt(0,true); }
  else if(p.inv<=0){
    const me = [p.x-4,p.y-18,8,17];
    const f = foes.find(f => !f.dead && !f.safe && !f.calm && meet(me,[f.x-f.w/2+2,f.y-f.h+2,f.w-4,f.h-3])) || bosses.find(b => b.st!=='sleep' && b.st!=='dead' && b.st!=='tired' && !b.soft && !(pipS.daze>0) && !b.ghost && !b.gone && (meet(me,[b.x-b.w/2+5,b.y-b.h+5,b.w-10,b.h-6])||b.kind==='guard'&&meet(me,hammer(b)))) || p.pogo<=0&&SAWS_.find(w => Math.hypot(w.x-p.x,w.y-p.y+10)<sawR(w));
    if(f) hurt(Math.sign(p.x-f.x)||1); else { const s = shots.find(s => meet(me,s.k==='wave'?[s.x-8,s.y-18,16,18]:[s.x-4,s.y-4,8,8])); if(s){ if(s.k!=='wave') s.life = 0; hurt(Math.sign(s.vx)||1); } }
  }
  if(p.floor && p.on===1 && p.inv<=0 && !onSpikes(p.x-4,p.y-17,8,17)){ p.ground += dt; if(p.ground>.15 && solid(at((p.x-9)/TS|0,p.y/TS|0)) && solid(at((p.x+9)/TS|0,p.y/TS|0))) p.safe = safeSpot(p.x,p.y); } else p.ground = 0;
}

/* γυρνάει μόνο αν έχει πού να πάει· αλλιώς στέκεται ήσυχο */
function turnBack(f){ f.turn = .4; const d = -f.dir, tx = Math.floor((f.x+d*(f.w/2+2))/TS); if(edgeAt(f,d) || solid(at(tx,(f.y-2)/TS|0))){ f.vx = 0; f.stay = .5; return; } f.dir = d; if(Math.abs(f.x-(f.tx??-999))<26){ f.stay = 1.2; f.turn = 1.6; } f.tx = f.x; }
/* πού κοιτάει: όταν ο ήρωας είναι ακριβώς από πάνω ή από κάτω, κρατάει την κατεύθυνσή του αντί να στριφογυρίζει */
function facing(f){ const d = p.x-f.x; return Math.abs(d)<(f.k==='boss'?12:9) ? f.dir : Math.sign(d); }
function heading(f){ return Math.abs(f.vx)<14 ? f.dir : Math.sign(f.vx); }
function sees(f,r,ry=r){ const k = 1-.42*skyA('fog'); r *= k; ry *= k; return !dead && !p.sit && Math.abs(p.x-f.x)<r && Math.abs(p.y-f.y)<ry; }
function foe(f,dt){
  f.flash = Math.max(f.flash-dt,0); f.turn -= dt; f.tm += dt; const go = (s) => { f.st = s; f.tm = 0; };
  if(FOE2[f.k]) return FOE2[f.k](f,dt,go);
  if(f.k==='moth'){
    f.drop = true;
    if(f.knock>0){ f.knock -= dt; f.vx *= 1-4*dt; f.vy *= 1-4*dt; }
    else if(f.st==='idle'){ const tx=f.hx+Math.sin(t*.8+f.seed)*34, ty=f.hy+Math.sin(t*1.7+f.seed)*10; f.vx = toward(f.vx,Math.max(-55,Math.min(55,(tx-f.x)*2)),200*dt); f.vy = toward(f.vy,Math.max(-55,Math.min(55,(ty-f.y)*2)),200*dt); f.dir = sees(f,150)?facing(f):heading(f); if(f.tm>1.1 && sees(f,125,105)) go('aim'); }
    else if(f.st==='aim'){ f.vx = toward(f.vx,-f.dir*24,300*dt); f.vy = toward(f.vy,-26,300*dt); f.dir = facing(f); if(f.tm>.5){ go('dive'); sfx('flap',{x:f.x,y:f.y}); const dx=p.x-f.x, dy=p.y-10-f.y, d=Math.hypot(dx,dy)||1; f.vx=dx/d*215; f.vy=dy/d*215; } }
    else if(f.tm>.55||f.wall||f.floor) go('idle');
    moveBody(f,dt); return;
  }
  f.vy = Math.min(f.vy+T.GRAVITY*dt,T.MAX_FALL); f.drop = false;
  const edge = () => edgeAt(f,f.dir);
  if(f.knock>0){ f.knock -= dt; f.vx = toward(f.vx,0,700*dt); if(f.floor){ const s=Math.sign(f.vx); if(edgeAt(f,s)) f.vx = 0; } }
  else if(f.k==='crawler'){ f.stay = (f.stay||0)-dt; f.vx = f.stay>0?0:f.dir*28; if(f.floor && f.turn<=0 && (f.wall||edge())){ turnBack(f); } }
  else if(f.k==='hopper'){
    if(f.floor){ f.vx = 0; if(f.st==='air'){ go('idle'); dust(f.x,f.y,6); } const near = sees(f,150,90); if(near) f.dir = facing(f); if(f.st==='idle' && f.tm>(near?.75:1.9)) go('crouch'); if(f.st==='crouch' && f.tm>.3){ if(!near && Math.random()<.5) f.dir *= -1; go('air'); sfx('hop',{x:f.x,y:f.y}); f.vy = -285; f.floor = false; const land = v => { for(let y=0;y<5;y++){ const q=at((f.x+f.dir*v*.6)/TS|0,(f.y+4)/TS+y|0); if(q===3) return false; if(q) return true; } return false; }; f.vx = f.dir*(near?Math.min(125,Math.abs(p.x-f.x)*1.5+20):55); if(!land(Math.abs(f.vx))) f.vx = 0; dust(f.x,f.y,5); } }
    else if(f.wall) f.vx = 0;
  }
  else if(f.k==='spitter'){
    f.vx = 0; if(sees(f,190,130)) f.dir = facing(f);
    if(f.st==='idle' && f.tm>1.5 && sees(f,190,130)) go('swell');
    if(f.st==='swell' && f.tm>.55){ go('shot'); sfx('spit',{x:f.x,y:f.y}); const T0=.85, g=480; shots.push({k:'glob',x:f.x+f.dir*8,y:f.y-22,vx:Math.max(-190,Math.min(190,(p.x-f.x)/T0)),vy:(p.y-10-f.y+22)/T0-g*T0/2,g,life:3}); bitsAt(f.x+f.dir*10,f.y-22,6,['#ff8a3c','#fff0a8'],70,20,2); }
    if(f.st==='shot' && f.tm>.25) go('idle');
  }
  else if(f.k==='ram'){
    if(f.st==='idle'){ f.stay = (f.stay||0)-dt; f.vx = f.stay>0?0:f.dir*18; if(f.floor && f.turn<=0 && (f.wall||edge())){ turnBack(f); } if(f.tm>.8 && sees(f,150,26)){ f.dir = facing(f); go('tel'); sfx('snort',{x:f.x,y:f.y}); f.vx = 0; } }
    else if(f.st==='tel'){ f.vx = 0; if(Math.random()<dt*22) dust(f.x-f.dir*10,f.y,2,-f.dir); if(f.tm>.6) go('go'); }
    else if(f.st==='go'){ f.vx = f.dir*215; if(Math.random()<dt*30) dust(f.x-f.dir*12,f.y,1,-f.dir); if(f.wall){ go('stun'); sfx('crash',{x:f.x,y:f.y}); f.vx = -f.dir*50; f.vy = -110; quake(4); bitsAt(f.x+f.dir*16,f.y-12,14,[...ROCK[f.area].r.slice(2),'#ffffff'],150,60,3); } else if(edge()||f.tm>1.3){ go('idle'); f.vx = 0; } }
    else { f.vx = toward(f.vx,0,200*dt); if(f.tm>1.3) go('idle'); }
  }
  moveBody(f,dt);
}

const hammer = b => b.st==='smash'&&b.tm<.12 ? [b.x+(b.dir>0?18:-62),b.y-34,44,34] : b.st==='rush' ? [b.x+(b.dir>0?10:-54),b.y-50,44,26] : [0,0,0,0];
function startFight(d){ if(has('k35')) p.fire = fireMax(); fight = d; layout(); gates(); sfx('gate'); sfx('roar',{rate:{guard:1,queen:1.2,priest:1.5,wolf:1.4,gear:1.1,owl:1.3,shade:1.7,eater:.75,keeper:.8,tailor:.55}[d.kind]}); SND.music(d.music,.3); quake(5); for(const b of bosses) if(b.def===d){ const m = bossLife(d); b.hp *= m/b.max; b.max = m; b.st = 'walk'; b.tm = 0; } if(d.id==='morrow') morrowStart(); bossIntro(d); }
function bossRun(b,dt){
  const R = b.def.room;
  if(b.st==='sleep'){ b.tm += dt; if(!dead && !fight && p.x>(R[0]+1)*TS && p.x<R[1]*TS && p.y>R[2]*TS && p.y<=R[3]*TS+2 && (p.floor||flying.has(b.kind))) startFight(b.def); return; }
  if(b.st==='dead'){
    const dark_ = b.kind==='shade'||b.kind==='eater'; if(dark_&&b.tm<1.13&&b.tm+dt>=1.13){ const E = b.kind==='eater'; fxs.push({n:'dark',x:Math.round(b.x),y:Math.round(E?b.y-b.h/2+40:b.F),flip:false,ang:0,t:0,cut:E?FX.dark.py-12:0}); sfx('nova',{rate:.6,gap:0}); }
    b.tm += dt; if(!(dark_&&b.tm>1.1)&&Math.random()<dt*14){ const x=b.x+rand(-b.w*.7,b.w*.7), y=b.y-rand(4,b.h); fx(Math.random()<.5?'crit':'poof',x,y+20); quake(3); bitsAt(x,y,8,BPAL[b.kind],160,60,4); }
    if(b.tm>1.9){ sfx('gate'); if(!dark_){ fx('slam',b.x,b.y); const S = drawBoss(b), q = BORG[b.kind]||[76,100]; soulUp(S,b.x,b.y,q[0],q[1],!(b.kind==='gear'||b.kind==='tailor')&&b.dir<0,.25); } bitsAt(b.x,b.y-b.h/2,50,BPAL[b.kind],240,120,5); quake(12); bosses = bosses.filter(o => o!==b); if(b.def.id==='eater'&&!rush) setTimeout(() => mode==='play'&&moonScene(),2600); } return;
  }
  if(winded(b,dt)){ if(flying.has(b.kind)){ b.x += b.vx*dt; b.y += b.vy*dt; b.x = Math.max(b.L+b.w/2,Math.min(b.R-b.w/2,b.x)); b.y = Math.max(b.T+b.h,Math.min(b.F,b.y)); } else { b.vy = Math.min(b.vy+T.GRAVITY*dt,T.MAX_FALL); moveBody(b,dt); } return; }
  dt *= QUICK[b.kind]||1;
  if(b.kind==='guard'){ bossStep(b,dt); return; }
  b.flash = Math.max(b.flash-dt,0); b.tm += dt; const go = s => { b.st = s; b.tm = 0; };
  if(!b.rage && !['gear','eater','tailor'].includes(b.kind) && b.hp<=b.max/2){ b.rage = true; sfx('roar',{rate:1.4}); quake(6); bitsAt(b.x,b.y-b.h/2,24,['#ff4a2a','#ffc84a'],180,60,3); }
  BOSSAI[b.kind](b,dt,go,(b.rage?.74:1)*(night()>1?.86:1)*pace(b));
  if(flying.has(b.kind)){ if(b.kind!=='priest'){ b.x += b.vx*dt; b.y += b.vy*dt; } b.wall = b.x<b.L+b.w/2||b.x>b.R-b.w/2 ? Math.sign(b.x-(b.L+b.R)/2) : 0; b.x = Math.max(b.L+b.w/2,Math.min(b.R-b.w/2,b.x)); b.y = Math.max(b.T+b.h,Math.min(b.F,b.y)); }
  else { if(!(b.kind==='shade'&&b.st==='dash')) b.vy = Math.min(b.vy+T.GRAVITY*dt,T.MAX_FALL); moveBody(b,dt); }
}
function bossStep(b,dt){
  b.flash = Math.max(b.flash-dt,0); b.tm += dt; const go = s => { b.st = s; b.tm = 0; }, k = (b.rage?.72:1)*pace(b);
  if(!b.rage && b.hp<=b.max/2){ b.rage = true; sfx('roar',{rate:1.18}); quake(6); bitsAt(b.x,b.y-40,24,['#ff4a2a','#ffc84a'],180,60,3); }
  b.vy = Math.min(b.vy+T.GRAVITY*dt,T.MAX_FALL); const dx = p.x-b.x;
  const wave = () => { for(const d of [-1,1]) shots.push({k:'wave',x:b.x+d*(b.st==='smash'?0:14)+(b.st==='smash'?b.dir*40:0),y:b.y,vx:d*(b.rage?140:118),vy:0,g:0,life:2.4}); };
  if(b.st==='walk'){ if((b.stp=(b.stp||0)+dt)>.39){ b.stp = 0; sfx('stomp'); } b.dir = Math.sign(dx)||1; b.vx = stalk(b,b.dir*(b.rage?46:32)); if(b.tm>.95*k){ const r=Math.random(); b.vx = 0; go(Math.abs(dx)<70 ? (r<.65?'raise':'squat') : r<.45?'squat':r<.8?'ready':'raise'); } }
  else if(b.st==='raise'){ b.vx = 0; if(b.tm>.62*k){ go('smash'); b.vx = b.dir*60; } }
  else if(b.st==='smash'){ if(!b.done && b.tm>.03){ b.done = 1; sfx('slam'); quake(8); stop = .05; fx('slam',b.x+b.dir*42,b.y); wave(); } b.vx = 0; if(b.tm>.75*k){ b.done = 0; go('walk'); } }
  else if(b.st==='squat'){ b.vx = 0; if(b.tm>.45*k){ go('air'); sfx('charge',{rate:1.3}); b.vy = -400; b.vx = Math.max(-190,Math.min(190,dx/.86)); b.floor = false; dust(b.x,b.y,16); } }
  else if(b.st==='air'){ if(b.floor){ go('land'); b.vx = 0; sfx('slam',{rate:.88}); quake(10); stop = .06; fx('slam',b.x,b.y); wave(); } }
  else if(b.st==='land'){ if(b.tm>.65*k) go('walk'); }
  else if(b.st==='ready'){ b.vx = -b.dir*14; if(b.tm>.5*k){ go('rush'); sfx('charge'); } }
  else if(b.st==='rush'){ b.vx = b.dir*230; if(Math.random()<dt*50) dust(b.x-b.dir*16,b.y,3,-b.dir); if(b.wall||b.tm>1){ if(b.wall){ quake(7); sfx('crash'); } b.vx = 0; go('land'); } }
  moveBody(b,dt);
}

/* πόσο κοντά στο κέντρο του ήρωα φτάνει η λεπίδα πριν τον χτυπήσει. Τα δαχτυλίδια της Άλλης Πλευράς μένουν πιο επιεική */
const sawR = w => areaAt(w.x/TS|0,w.y/TS|0)===10?17:22;
const SAWS_ = SAWS.map(s => ({x:s[0]*TS,y:s[1]*TS})); let bellSeq = [];
function crackHit(tx,ty){ const c = CRACKS.find(c => tx>=c.x&&tx<c.x+c.w&&ty>=c.y&&ty<c.y+c.h); if(!c) return; c.n = (c.n||0)+(armId()==='clap'?3:1); sfx(c.n<3?'crack':'wall'); quake(c.n<3?2:7); bitsAt((c.x+.5)*TS,(ty+.5)*TS,c.n<3?8:40,ROCK[areaAt(tx,ty)].r,150,50,4); if(c.n>=3){ save[c.id] = true; store(); breakWall(c); } }
function breakWall(c){ fill(c.x,c.y,c.w,c.h,0); for(let j=-2;j<=c.h+1;j++) for(let i=-2;i<=c.w+1;i++) chunks.delete(((c.x+i)/CH|0)+((c.y+j)/CH|0)*100); }
function world(dt){ purseStep(dt); armStep(dt); miniStep(dt); momentTick(dt); runnerStep(dt); shardStep(dt); hoodStep(dt); crStep(dt); wishStep(dt); farStep(dt); errandStep(dt); deathStep(dt);
  for(const s of shots){ s.life -= dt; s.vy += s.g*dt; s.x += s.vx*dt; s.y += s.vy*dt; const v = at(s.x/TS|0,(s.y-(s.k==='wave'?4:0))/TS|0);
    if(solid(v)||(s.k==='wave'&&!solid(at(s.x/TS|0,(s.y+2)/TS|0)))){ s.life = 0; if(s.k==='glob'){ sfx('splat',{x:s.x,y:s.y}); bitsAt(s.x-s.vx*dt,s.y-s.vy*dt,10,['#ff8a3c','#ffc84a','#d8322f'],90,40,2); } } }
  shots = shots.filter(s => s.life>0);
  /* παγκάκια, μοχλοί, αντικείμενα */
  /* αυτό που είναι πιο κοντά κερδίζει, με άνετο περιθώριο */
  let n = null, nd = 99; const reach = (id,x,y,r,dy=1) => { const d = Math.abs(p.x-x*TS); if(p.floor && d<r && d<nd && Math.abs(p.y-y*TS)<dy){ n = id; nd = d; } };
  BENCHES.forEach(([x,y],i) => reach('b'+i,x,y,30));
  NPCS.forEach(o => { if(!(o.id==='drop'&&save.child)&&!o.busy) reach('n'+o.id,o.x,o.y,38,20); }); MOTHS.forEach((o,i) => reach('m'+i,o.x,o.y,30)); STONES.forEach((o,i) => reach('s'+i,o.x,o.y,22)); homeReach(reach);
  /* κάθεσαι μόνο αν κρατήσεις «πάνω» για λίγο, χωρίς να κινείσαι */
  if(!held.up) p.upUsed = 0;
  p.still = n && n[0]==='b' && held.up && !held.left && !held.right && !p.upUsed && !p.sit && p.swing<=0 ? (p.still||0)+dt : 0;
  if(p.still>.15){ const i=+n.slice(1); p.sit = 1; p.face = 1; p.upUsed = 1; p.x = BENCHES[i][0]*TS; p.vx = 0; save.bench = i; wStat().b[i] = 1; p.hp = maxHp(); p.guard = has('k10')?1:0; p.thread = 0; p.gild = 0; if(has('k7')) p.fire = Math.max(p.fire,3); if(save.xoil) p.fire = Math.max(p.fire,4); store(); spawnFoes(); bitsAt(p.x,p.y-16,18,['#ffc84a','#fff0a8'],80,50,2); sfx('bench'); }
  if(n && n[0]!=='b' && !fight && held.up && !held.left && !held.right && !held.attack && !p.upUsed && p.swing<=0){ p.still2 = (p.still2||0)+dt; if(p.still2>.12){ p.still2 = 0; p.upUsed = 1; const o = NPCS.find(o => 'n'+o.id===n); if(o){ p.face = Math.sign(o.x*TS-p.x)||1; openTalk(o.id); } else if(n[0]==='h') homeUse(n); else if(n[0]==='m') useMoth(MOTHS[+n.slice(1)]); else { const S = STONES[+n.slice(1)]; if(S.hat) save.hat = true; { const F = foundOf(); F[n] = F['r'+n] = 1; } openTalk('stone',S.s); } } } else p.still2 = 0;
  if(p.atk>0){
    const b = swingBox();
    for(const l of LAMPS) if(!save[l.id] && !p.clank && meet(b,[l.x*TS-6,l.y*TS-40,14,40])){ if(p.fire>=fireMax()){ save[l.id] = true; p.fire = 0; store(); stop = .1; quake(4); sfx('lantern'); fx('parry',l.x*TS,l.y*TS-34+30); bitsAt(l.x*TS,l.y*TS-34,24,['#ffc84a','#fff0a8','#ff8a3c'],110,50,3); } else { p.clank = 1; sfx('clank',{rate:.8}); } }
    BELLS.forEach((l,i) => { if(!p.bell && meet(b,[l.x*TS-8,l.y*TS-34,18,24])){ p.bell = .5; l.sw = 1; quake(2); sfx('belln',{rate:[.75,1,1.34][i],vary:0,gap:0}); if(!save.belldone){ bellSeq.push(i); const W=[2,0,1]; if(bellSeq.some((v,k)=>v!==W[k])) bellSeq = i===2?[2]:[]; else if(bellSeq.length===3){ save.belldone = true; store(); gates(); quake(8); setTimeout(() => sfx('rumble'),700); } } } });
  }
  p.bell = Math.max(0,(p.bell||0)-dt)||0; for(const l of BELLS) l.sw = Math.max(0,(l.sw||0)-dt*.6);
  SAWS_.forEach((w,i) => { const [ax,ay,bx,by,v] = SAWS[i], L = Math.hypot(bx-ax,by-ay)*TS, k = (Math.sin(t*v*2/L+i)+1)/2; w.x = (ax+(bx-ax)*k)*TS; w.y = (ay+(by-ay)*k)*TS; if(Math.random()<dt*.7) sfx('saw',{x:w.x,y:w.y,vol:.35}); });
  near = n;
  for(const l of LEVERS) if(!save[l.id] && p.atk>0 && meet(swingBox(),[l.x*TS-6,l.y*TS-24,28,24])){
    save[l.id] = true; store(); gates(); stop = .08; quake(5); fx('parry',l.x*TS+8,l.y*TS+18);
    sfx('lever'); if(l.id==='back'||save.ice&&save.wax){ quake(9); setTimeout(() => sfx('rumble'),350); }
  }
  for(const k of ITEMS) if(!save[k.id] && !trial && (!k.need||save[k.need]&&!bosses.some(b=>b.def.id===k.need)) && meet(box(p),[k.x*TS-6,k.y*TS-18,28,34])){
    save[k.id] = true; p.claimed = 1; store(); fx('parry',k.x*TS+8,k.y*TS+30); quake(4); stop = .15; p.hp = maxHp();
    if(k.id in VGIFT){ sfx('item'); if(k.id==='xhood'||k.id==='xnight') hoodsCheck(false); else title(VGIFT[k.id]); }
    else if(k.id==='dash'){ gainScene('dash','Rush'); }
    else if(k.id==='wings'){ p.air = 1; gainScene('wings','Umbrella'); } else if(k.id==='spark'){ gainScene('spark','Meatball'); p.fire = fireMax(); } else if(k.id==='spark2'){ gainScene('spark2','Hot Meatball'); p.fire = fireMax(); } else if(k.id==='dive'){ gainScene('dive','The Full Handbag'); } else if(k.id==='blast'){ if(!save.spell) save.spell = 'spark'; giveTo('blast',BAG.blast[0],'none'); } else if(k.id[0]==='w'){ title('Wax drop'); sfx('relic',{rate:.9}); } else if(k.id[0]==='k'){ title(CHARMS[k.id][0]); sfx('relic',{rate:1.12}); putOn(k.id); } else if(k.id[0]==='v'){ title('String'); sfx('relic',{rate:1.3}); } else if(k.id==='step'){ p.air = jumps(); gainScene('step','Moonstep'); } else if(ARMNAME[k.id]){ title(ARMNAME[k.id]); sfx('item'); setArm(k.id,true); if(k.id==='pin'){ sfx('ice'); bitsAt(k.x*TS+8,k.y*TS-20,30,['#9ad4f0','#ffffff','#3f7aa8'],150,80,3); } } else if(k.id==='claws'){ gainScene('claws','Rubber Gloves'); gates(); } else if(k.id[0]==='g'){ title('Page'); sfx('page'); sfx('relic',{gap:0}); } else if(k.id[0]==='o'){ title('Black iron'); sfx('relic',{rate:.8}); } else if(k.id==='seed'){ title('Fresh lemon'); sfx('relic'); } else if(k.id[0]==='t'){ title('Ticket stub'); sfx('page'); sfx('relic',{gap:0,rate:1.2}); } else if(k.id==='lens'){ title('Clio’s glasses'); sfx('relic'); } else { title('Meatball'); sfx('relic'); }
  }
  if(save.ember && !dead && meet(box(p),[save.ember.x-9,save.ember.y-22,18,22])){ const e = save.ember; save.ember = null; coinBack(e); p.hp = Math.min(maxHp(),p.hp+1); store(); sfx('heal'); quake(2); fx('parry',e.x,e.y+18); bitsAt(e.x,e.y-10,26,['#ffc84a','#fff0a8','#d8322f'],120,60,3); }
  if(!save.end && Math.abs(p.x-END[0]*TS)<26 && p.y<=END[1]*TS+2 && p.y>END[1]*TS-40){ save.end = true; store(); fx('crit',END[0]*TS,END[1]*TS-60+26); sfx('item'); quake(3); }
  /* περιοχή και εξερεύνηση */
  const A = areaAt(p.x/TS|0,(p.y-8)/TS|0); if(A!==area){ lastArea = area<0?A:area; area = A; areaMix = 0; } placeStep(dt);
  townStep(); atlasStep(dt);
  if(juke && (A!==5||p.y>164*TS)) juke = null;
  if(!fight && !trial && !juke && !momentOn() && !bosses.some(b=>b.st==='dead')) SND.music(wasTown?(townN()>3?'menu':'roots'):TRACK[Math.max(0,place)],3.4);
  areaMix = Math.min(1,areaMix+dt*1.4);
  const cx=p.x/TS/6|0, cy=p.y/TS/6|0; if(!homeIn()&&!inSpine()) for(let j=-1;j<2;j++) for(let i=-1;i<2;i++) seen.add((cx+i)+(cy+j)*100);
}
function effects(dt){
  for(const b of bits){ b.life -= dt; b.vy += b.g*dt; b.x += b.vx*dt; const ny=b.y+b.vy*dt; if(!b.dust && b.vy>0 && solid(at(b.x/TS|0,ny/TS|0))){ b.vy *= -.45; b.vx *= .6; } else b.y = ny; }
  bits = bits.filter(b => b.life>0); if(bits.length>320) bits.splice(0,bits.length-320);
  for(const g of ghosts) g.l -= dt; ghosts = ghosts.filter(g => g.l>0);
}

/* ============ ΟΘΟΝΗ ============ */
let W,H,dpr,Z,VW,VH,view,safe={t:0,r:0,b:0,l:0},btns;
const low = mk(2,2), g = low.getContext('2d'), dark = mk(2,2), dg = dark.getContext('2d'), ui = mk(2,2), u = ui.getContext('2d');
let touchUI = matchMedia('(pointer:coarse)').matches, joy = null, joyHome = [0,0]; const touches = new Map(), JR = 44;
/* TURN: η οθόνη είναι όρθια, άρα η σκηνή είναι γυρισμένη 90 μοίρες. Τα δάχτυλα και τα ορθογώνια μεταφράζονται εδώ και πουθενά αλλού */
let TURN = false; const ptX = e => TURN?e.clientY:e.clientX, ptY = e => TURN?innerWidth-e.clientX:e.clientY;
const rectOf = e => { const r = e.getBoundingClientRect(); return TURN?{left:r.top,right:r.bottom,top:innerWidth-r.right,bottom:innerWidth-r.left,width:r.height,height:r.width}:r; };
/* Εφαρμογή από την αρχική οθόνη του iPhone: το innerHeight βγαίνει κοντύτερο κατά την πάνω μπάρα και έμενε άδεια λωρίδα κάτω */
const APP = navigator.standalone===true;
function fullH(){ const s = Math.max(screen.width,screen.height); return APP&&innerHeight>innerWidth&&s>innerHeight&&s-innerHeight<110?s:innerHeight; }
function layout(){
  const IH = fullH(); document.documentElement.style.setProperty('--full',IH===innerHeight?'100%':IH+'px');
  TURN = touchUI&&innerHeight>innerWidth; document.documentElement.classList.toggle('turn',TURN); W = TURN?IH:innerWidth; H = TURN?innerWidth:innerHeight; $('stage').style.width = TURN?W+'px':''; $('stage').style.height = TURN?H+'px':''; dpr = Math.min(devicePixelRatio||1,3); cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr);
  const s = getComputedStyle($('safe')); safe = {t:parseFloat(s.paddingTop)||0,r:parseFloat(s.paddingRight)||0,b:parseFloat(s.paddingBottom)||0,l:parseFloat(s.paddingLeft)||0};
  view = H; Z = Math.max(1,Math.round(Math.min(H*dpr/208,W*dpr/300)));
  /* μεγάλη οθόνη: τα κουμπιά και τα κείμενα μεγαλώνουν μαζί με τα pixel. Στο κινητό βγαίνει 1 */
  { const k = Math.max(1,Z/dpr/2), q = Math.max(1,Math.min(k,H/590,W/900)), R_ = document.documentElement; R_.classList.toggle('big',k>1.05); R_.style.setProperty('--k',k.toFixed(3)); R_.style.setProperty('--q',q.toFixed(3)); }
  VW = Math.ceil(cv.width/Z); VH = Math.ceil(view*dpr/Z); low.width = dark.width = VW; low.height = dark.height = VH; ui.width = VW; ui.height = Math.ceil(cv.height/Z);
  const R = W-safe.r, B = H-safe.b;
  btns = {jump:[R-60,B-62,35],attack:[R-143,B-50,33],dash:[R-74,B-144,28],spark:[R-154,B-128,27],heal:[R-222,B-54,27],swap:[R-206,B-112,19]}; joyHome = [safe.l+84,B-80];
  for(const k of [...cache.keys()]) if(k.startsWith('btn')||k.startsWith('joy')) cache.delete(k);
}
/* κύλισμα με το δάχτυλο όταν η σκηνή είναι γυρισμένη: ο browser θα κυλούσε προς τη λάθος μεριά */
{ let d = null, glide = 0; const box_ = e => { for(;e&&e!==$('stage');e=e.parentElement) if(e.scrollHeight>e.clientHeight+2&&/auto|scroll/.test(getComputedStyle(e).overflowY)) return e; };
  $('stage').addEventListener('pointerdown',e => { cancelAnimationFrame(glide); const b = TURN&&box_(e.target); d = b?{id:e.pointerId,b,y:ptY(e),y0:ptY(e),v:0,t:e.timeStamp,on:0}:null; });
  addEventListener('pointermove',e => { if(!d||d.id!==e.pointerId) return; const y = ptY(e); if(!d.on&&Math.abs(y-d.y0)<7) return; d.on = 1; d.v = d.v*.5+(d.y-y)/Math.max(4,e.timeStamp-d.t)*8; d.b.scrollTop += d.y-y; d.y = y; d.t = e.timeStamp; });
  const end = e => { if(!d||d.id!==e.pointerId) return; const {b,on} = d; let v = e.timeStamp-d.t<90?d.v:0; d = null; if(!on) return; addEventListener('click',q => { q.stopPropagation(); q.preventDefault(); },{capture:true,once:true,signal:AbortSignal.timeout(60)}); const run = () => { if(Math.abs(v)<.3) return; b.scrollTop += v; v *= .94; glide = requestAnimationFrame(run); }; run(); };
  addEventListener('pointerup',end); addEventListener('pointercancel',end); }
/* ============ ΑΦΗ ============ */
function steer(){ let dx=joy.x-joy.ox, dy=joy.y-joy.oy; const d=Math.hypot(dx,dy); if(d>JR){ joy.ox=joy.x-dx/d*JR; joy.oy=joy.y-dy/d*JR; dx*=JR/d; dy*=JR/d; }
  for(const [a,on] of [['left',dx/JR<-.3],['right',dx/JR>.3],['up',dy/JR<-.6],['down',dy/JR>.5]]) on?press(a):release(a); }
/* Τα δάχτυλα διαβάζονται από τα touch events, που λένε κάθε φορά ΠΟΙΑ δάχτυλα είναι ακόμα στην οθόνη. Αν το iPhone «φάει» ένα σήκωμα,
   το επόμενο άγγιγμα το διορθώνει. Τα pointer events μένουν για ποντίκι και πένα */
const DIRS = ['left','right','up','down'], TOUCH = 'ontouchstart' in window;
function dropJoy(){ joy = null; for(const d of DIRS) release(d); }
function down(id,e){
  if(mode!=='play'||talk||travel||paused) return;
  let best=null, bd=1.6; for(const a in btns){ if((a==='dash'||a==='spark')&&!save[a]||a==='swap'&&!swapOn()) continue; const [x,y,r]=btns[a], d=Math.hypot(ptX(e)-x,ptY(e)-y)/r; if(d<bd){ bd=d; best=a; } }
  if(best){ touches.set(id,best); held[best]=false; press(best); }
  else if(ptX(e)<W/2){ if(joy) dropJoy(); joy={id,ox:ptX(e),oy:ptY(e),x:ptX(e),y:ptY(e)}; steer(); }
}
function move(id,e){ if(joy&&joy.id===id){ joy.x=ptX(e); joy.y=ptY(e); steer(); } }
function up(id){ const a=touches.get(id); if(a){ touches.delete(id); if(![...touches.values()].includes(a)) release(a); } if(joy&&joy.id===id) dropJoy(); }
const byTouch = e => TOUCH&&e.pointerType==='touch';
cv.addEventListener('pointerdown',e => { if(byTouch(e)||e.pointerType==='mouse'&&!touchUI) return; if(!touchUI){ touchUI = true; layout(); } e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch{} down(e.pointerId,e); });
cv.addEventListener('pointermove',e => { if(!byTouch(e)) move(e.pointerId,e); });
for(const n of ['pointerup','pointercancel']) cv.addEventListener(n,e => { if(!byTouch(e)) up(e.pointerId); });
function fingers(e){
  const on = new Set([...e.touches].map(q => 't'+q.identifier));
  for(const id of [joy&&joy.id,...touches.keys()]) if(typeof id==='string'&&!on.has(id)) up(id);
  if(e.type==='touchstart'){ if(!touchUI){ touchUI = true; layout(); } for(const q of e.changedTouches) if(q.target===cv){ up('t'+q.identifier); down('t'+q.identifier,q); } }
  else if(e.type==='touchmove') for(const q of e.changedTouches) move('t'+q.identifier,q);
}
for(const n of ['touchstart','touchmove','touchend','touchcancel']) addEventListener(n,fingers,{capture:true,passive:true});
for(const n of ['touchstart','touchmove']) cv.addEventListener(n,e => { if(mode==='play'||n==='touchmove') e.preventDefault(); },{passive:false});
for(const n of ['gesturestart','contextmenu','dblclick']) document.addEventListener(n,e => { if(e.target.id!=='xtext') e.preventDefault(); });
const KEYS = {ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',Space:'jump',KeyZ:'jump',KeyX:'attack',KeyJ:'attack',KeyC:'dash',KeyK:'dash',ShiftLeft:'dash',KeyV:'spark',KeyL:'spark',KeyF:'spark',KeyQ:'heal',KeyH:'heal',KeyE:'swap',KeyR:'swap'};
addEventListener('keydown',e => { if(outKey(e.code)){ if(travel) closeTravel(); else if(!e.repeat&&!talk) pause(!paused); return; } if(talk){ if(!e.repeat&&(KEYS[e.code]==='jump'||KEYS[e.code]==='attack'||e.code==='Enter'||e.code==='ArrowUp')){ e.preventDefault(); talkNext(); } return; } if(travel||mode!=='play'||paused||!KEYS[e.code]||e.metaKey||e.ctrlKey) return; e.preventDefault(); if(!e.repeat) press(KEYS[e.code]); });
addEventListener('keyup',e => { if(KEYS[e.code]) release(KEYS[e.code]); });
function pause(on){
  if(shop) return; if(A0){ if(!on) closeMap(); return; }
  if(mode!=='play'||dead||talk||travel) return;
  paused = on; letGo(); $('pause').hidden = !on; SND.muffle(on,.3); SND.play('ui');
  if(on){ showTab(tab); $('resume').focus({preventScroll:true}); } else document.activeElement?.blur();
}
$('menu').onclick = () => pause(true); $('resume').onclick = () => pause(false);
addEventListener('blur',letGo); addEventListener('pagehide',letGo); addEventListener('orientationchange',letGo); document.addEventListener('visibilitychange',() => { if(document.hidden) pause(true); }); addEventListener('resize',layout);

/* ============ ΖΩΓΡΑΦΙΚΗ ============ */
function blit(c,x,y,ox,oy,flip){ x=Math.round(x); y=Math.round(y); if(flip){ g.save(); g.translate(x,y); g.scale(-1,1); g.drawImage(c,-ox,-oy); g.restore(); } else g.drawImage(c,x-ox,y-oy); }
function heroPose(){
  const q=Math.floor(t*15)/15, s={lean:0,crouch:0,f1:[4,0],f2:[-4,0],cx:p.cx,cy:p.cy,tx:Math.max(-3,Math.min(2,p.cx*.35)),ty:Math.max(-3,Math.min(3,-p.vy*.012)),hand:[-3,-10],ang:2.5,blink:t%3.7<.12};
  const run=Math.abs(p.vx)>20&&p.floor;
  if(p.sit){ s.crouch=2; s.f1=[9,0]; s.f2=[6,0]; s.hand=sipping()?[8,-20]:[7,-12]; s.noBlade=true; s.cx=-1; s.cy=0; s.blink=Math.sin(t*.8)>-.3; s.ty=1; }
  else if(p.dash>0){ s.lean=5; s.crouch=3; s.f1=[-4,-2]; s.f2=[-10,-3]; s.hand=[-6,-10]; s.ang=3.3; s.tx=-4; }
  else if(p.hurtT>0){ s.lean=-4; s.f1=[7,-2]; s.f2=[1,-1]; s.hand=[-7,-16]; s.ang=-2.4; s.blink=true; }
  else if(p.cling){ s.f1=[-6,-3]; s.f2=[-7,-9]; s.lean=-2; s.hand=[-8,-18]; s.ang=1.2; s.cx=2; s.cy=-4; }
  else if(!p.floor){ const up=p.vy<-60, dn=p.vy>80; s.lean=1; s.f1=up?[5,-5]:dn?[4,-1]:[5,-4]; s.f2=up?[-3,0]:dn?[-5,-3]:[-4,-3]; s.hand=up?[-5,-8]:[-6,-14]; s.ang=up?2.2:3.5; if(p.flap>0) beatPose(s); }
  else if(run){ const f=Math.floor(p.run*8)%8, a=f/8*Math.PI*2, ft=o=>[Math.cos(a+o)*8,Math.min(0,-Math.sin(a+o)*5)]; s.lean=3; s.f1=ft(0); s.f2=ft(Math.PI); s.crouch=f%4<2?0:1; s.hand=[-4+Math.cos(a+Math.PI)*3,-10]; s.ang=2.75; }
  else { s.crouch=Math.sin(q*2.6)>.2?1:0; s.cx+=Math.sin(q*2.1)*.8; }
  if(p.mend>.16){ const m=Math.min(1,(p.mend-.16)/MEND); s.noBlade=true; s.crouch=4; s.f1=[7,0]; s.f2=[-6,0]; s.lean=0; s.hand=[8,-17-Math.round(m*2)]; s.ang=1.57; s.blink=true; s.ty=2; s.tx=0; s.cy=-3*m; }
  else if(p.land>0&&p.floor&&!run){ s.crouch=p.land>.08?5:3; s.f1=[6,0]; s.f2=[-6,0]; }
  if((p.hold||0)>.2&&p.swing<=0){ s.hand=[-8,-17]; s.ang=-2.5+(p.hold>CH1?Math.sin(t*40)*.05:0); s.lean=-3; s.crouch=2; if(p.hold>CH1) s.fire=true; }
  if(p.swing>0){ const k=Math.min(1,p.swing/.09), e=1-(1-k)**3, w=p.way, base=p.dir[1]<0?-1.57:p.dir[1]>0?1.57:0; s.ang=base+w*(-1.9+e*3.1); s.hand=[Math.cos(base+w*(-1+e*1.7))*9+2,-13+Math.sin(base+w*(-1+e*1.7))*7]; if(p.dir[0]){ s.lean=5-(p.swing>.18?3:0); if(p.floor&&!run){ s.f1=[9,0]; s.f2=[-7,0]; s.crouch=2; } } s.blink=false; }
  if(p.cast>0&&p.swing<=0){ s.hand=held.up?[2,-24]:[9,-15]; s.ang=held.up?-1.57:.1; s.lean=-2; }
  armPose(s,run); s.scarf=p.scarf.map(o=>[(o.x-p.x)*p.face,o.y-p.y+s.crouch]); s.flash=p.hurtT>.2; s.fire=p.fire>=fireMax()||p.mend>.16; s.t=Math.floor(t*12); return s;
}
let lights=[], prep=0; /* στο φως της μέρας οι λάμπες ανάβουν λιγότερο, αλλιώς ασπρίζουν όλα */ const dayK = () => Math.min(1,.28+(AMB[area]||0)*1.7);
/* φώτα που δεν φτάνουν στην οθόνη δεν μπαίνουν καν στη λίστα */
let eyeX=0, eyeY=0;
const lamp=(x,y,r,rgb)=>{ const R=lampR(r)+1; if(x+R>eyeX&&x-R<eyeX+VW&&y+R>eyeY&&y-R<eyeY+VH) lights.push([x,y,R-1,rgb]); };
const WARM=[255,190,90], COLD=[150,220,255], PALE=[210,200,255];
const AMB=[.5,.42,.4,.55,.3,.5,.72,.16,.4,.4,.3,.5,.1,.66,.26,.4], TINT=['5,14,18','18,6,12','5,10,30','14,8,8','10,8,34','4,16,20','8,2,12','60,30,50','2,10,26','24,12,2','8,10,26','14,4,10','60,20,50','5,6,26','6,14,26','8,8,30'];

function bitsDraw(){ for(const b of bits){ g.globalAlpha=b.dust?Math.min(.7,b.life*2.5):1; g.fillStyle=b.c; g.fillRect(Math.round(b.x),Math.round(b.y),b.s,b.s); } g.globalAlpha=1; }
function fxDraw(cx,cy){ for(const f of fxs){ const m=FX[f.n], i=Math.floor(f.t*m.fps); if(i>=m.n||!m.img.complete||!m.img.naturalWidth) continue; g.save(); g.translate(f.x-cx,f.y-cy); if(f.flip) g.scale(-1,1); const H_ = f.cut||m.h; g.drawImage(m.img,(i%m.cols)*m.w,(i/m.cols|0)*m.h,m.w,H_,-m.px,-m.py,m.w,H_); g.restore(); } }
function draw(){ Pix.now++; if(inSky()){ skyRide(); wingWipe(wipeAt(scene)); G.imageSmoothingEnabled = false; G.drawImage(low,0,0,VW*Z,VH*Z); sceneBars(); return; }
  if(scene&&scene.full){ scene.full(); G.imageSmoothingEnabled = false; G.drawImage(low,0,0,VW*Z,VH*Z); sceneBars(); return; }
  if(scene&&scene.forge){ smithDraw(); G.imageSmoothingEnabled = false; G.drawImage(low,0,0,VW*Z,VH*Z); sceneBars(); return; }
  lights=[]; if(area<0) area = lastArea = areaAt(p.x/TS|0,(p.y-8)/TS|0);
  const q=calm.matches?0:shake, cx=Math.round(Math.max(VW/2,Math.min(MW*TS-VW/2,cam.x))-VW/2+rand(-q,q)), cy=Math.round(Math.max(VH/2,Math.min(MH*TS-VH/2,cam.y))-VH/2+rand(-q,q)); eyeX=cx; eyeY=cy;
  const bg=(g,A,i)=>{ const L=backdrops(A), [k,ky]=[[.03,.02],[.14,.08],[.32,.18]][i]; const o=Math.floor(cx*k)%BGW, mid=[64,62,100,100,30,150,170,44,196,118,206,126,250,248,256,258][A]*TS, y=Math.round((VH-BGH)/2-Math.max(-60,Math.min(60,(cy+VH/2-mid)*ky))*(i?1:.4)); for(let x=-((o+BGW)%BGW);x<VW;x+=BGW) { const Y=Math.min(0,Math.max(VH-BGH,y)); g.drawImage(L[i],x,Y); if(A===4&&i===0&&!save.eater) g.drawImage(sprite('eclipse',92,92,46,46,b=>{ for(let i=0;i<16;i++){ const a=i*.3927; b.line(Math.cos(a)*30,Math.sin(a)*30,Math.cos(a)*(i&1?38:44),Math.sin(a)*(i&1?38:44),'#ffe070',3); } b.ell(0,0,27,27,'#ffd040'); b.ell(-1,-1,24,24,'#fff0a0'); b.rect(-15,-8,13,8,'#3a2a5c'); b.rect(3,-8,13,8,'#3a2a5c'); b.rect(-18,-8,36,2,'#3a2a5c'); b.rect(-12,-6,4,2,'#ffffff'); b.rect(6,-6,4,2,'#ffffff'); b.line(-7,9,0,12,'#c87820',2); b.line(0,12,8,8,'#c87820',2); }),x+330-46,Y+110-46); } if(A===3&&i) cogsDraw(g,i,((o+BGW)%BGW),Math.min(0,Math.max(VH-BGH,y))); };
  g.globalAlpha=1; backs(cx,cy,bg); g.globalAlpha=1;
  airs(cx,cy,false); const HI=here();
  /* σωματίδια στον αέρα */
  for(let i=0;i<34;i++){ const area=pickA(HI,hash(i,77)), k=.5+hash(i)*.4, sp=[-7,-11,16,-15,5,-5,-9,-4,-16,-6,6,-4,-5,-7,-3,-9][area], x=((hash(i,1)*VW*2-cx*k+Math.sin(t*.7+i)*14)%VW+VW)%VW, y=((hash(i,2)*VH*2-cy*k+t*sp*(1+hash(i,3)))%VH+VH)%VH; g.fillStyle=['#b4d765','#ffc84a','#ffffff','#ff8a3c','#d8c9f0','#8fe0cf','#e08ab8','#fff0cc','#b0f0d8','#ffe08a','#ffffff','#ffd890','#ffd070','#a4b0e8','#e8fbff','#ffd8a8'][area]; g.globalAlpha=.25+.45*Math.abs(Math.sin(t*1.3+i)); g.fillRect(x|0,y|0,hash(i,4)>.75?2:1,hash(i,4)>.75?2:1); } g.globalAlpha=1;
  g.save(); g.translate(-cx,-cy);
  const vis=(x,y,m=60)=>x>cx-m&&x<cx+VW+m&&y>cy-m&&y<cy+VH+m;
  /* χάρτης */
  const N=CH*TS; if(!inSpine()) for(let y=Math.floor(cy/N);y<=Math.floor((cy+VH)/N);y++) for(let x=Math.floor(cx/N);x<=Math.floor((cx+VW)/N);x++) if(x>=0&&y>=0&&x*CH<MW&&y*CH<MH) g.drawImage(chunk(x,y),x*N,y*N); else { g.fillStyle='#0a0c14'; g.fillRect(x*N,y*N,N,N); }
  for(let ty=cy/TS|0;ty<=(cy+VH)/TS;ty++) for(let tx=cx/TS|0;tx<=(cx+VW)/TS;tx++) if(at(tx,ty)===0){ const A=areaAt(tx,ty), h=hash(tx,ty*3+1);     // φλόγες κεριών, μανιτάρια
      if(A===1&&h>.55&&at(tx,ty+1)===1){ const n=1+Math.floor(h*9)%3; for(let i=0;i<n;i++){ const HH=4+hash(tx+i,ty)*7|0, X=tx*TS+3+i*5, Y=ty*TS+15-HH, f=Math.floor(t*9+tx*3+i)%3; g.fillStyle='#ff8a3c'; g.fillRect(X-1,Y-2,3,3); g.fillStyle='#ffc84a'; g.fillRect(X+(f-1)*.5|0,Y-4,1,4); g.fillStyle='#fff'; g.fillRect(X,Y-1,1,1); } lamp(tx*TS+8,ty*TS+6,40,WARM); }
      if(A===0&&h>.86&&at(tx,ty+1)===1) lamp(tx*TS+8,ty*TS+8,30,WARM); if(A===2&&h>.7&&at(tx,ty+1)===1) lamp(tx*TS+8,ty*TS+8,30,COLD); if(A===3&&h>.93&&at(tx,ty-1)===1) lamp(tx*TS+8,ty*TS+8,56,[255,130,50]); }
  townDraw(cx,cy); quarterDraw(cx,cy); extrasDraw(cx,cy); hiveDraw(cx,cy); threadDraw(); homeDraw(cx,cy); craftDraw(cx,cy); spineDraw(cx,cy,vis);
  for(const n in GATES){ const o=GATES[n]; o.a=toward(o.a??(o.shut?1:0),o.shut?1:0,.06); if(o.w){ if(o.a>0&&vis(o.x*TS,o.y*TS,160)) for(let i=0;i<o.w;i++) g.drawImage(sprite('lid',18,20,1,1,b=>{ b.rect(0,0,16,14,'#5a3a46'); b.rect(0,0,16,2,'#c9786a'); b.rect(0,12,16,2,'#2a161e'); b.rect(2,5,12,3,'#3a1a24'); b.rect(7,4,2,5,'#ecc888'); }),(o.x+i)*TS-1,o.y*TS-1); } else if(o.a>0&&vis(o.x*TS,o.y*TS,460)){ const h=Math.round(o.h*TS*o.a); g.drawImage(gateArt(o.h),0,o.h*TS-h,20,h+4,o.x*TS-2,o.y*TS-2,20,h+4); } }
  BENCHES.forEach(([x,y],i)=>{ if(i!==HBED&&vis(x*TS,y*TS)){ blit(benchArt(save.bench===i&&!lampDark(i),save.bench===i?Math.floor(t*6)%4:0),x*TS,y*TS,36,52); lamp(x*TS+21,y*TS-25,lampDark(i)?0:save.bench===i?64:near==='b'+i?46:30,WARM); } }); sparkDraw();
  LEVERS.forEach(l=>{ if(vis(l.x*TS,l.y*TS)){ blit(leverArt(!!save[l.id]),l.x*TS+8,l.y*TS,16,28); lamp(l.x*TS+8,l.y*TS-14,40,save[l.id]?[120,230,190]:[255,90,70]); } });
  for(const c of CRACKS) if(!save[c.id]&&vis(c.x*TS,c.y*TS,90)) for(let i=0;i<c.h;i++) g.drawImage(plain('crk'+(c.n||0)+i,16,16,0,0,b=>{ const n=(c.n||0)+1; for(let q=0;q<n+1;q++){ let x=4+hash(q,i)*8,y=0; for(let k=0;k<16;k++){ b.px(x,k,'#3a2018'); b.px(x+1,k,'#d8a878'); if(k%5===2) b.px(x-1,k,'#3a2018'); x+=hash(k+q*9,i)*3-1.5; } } }),c.x*TS,(c.y+i)*TS);
  STONES.forEach(o=>{ if(o.bare) return; if(o.hat){ if(vis(o.x*TS,o.y*TS)) blit(sprite('hat',28,14,14,11,b=>{ b.ell(0,-1,10,2,'#c99a3a'); b.poly([[-5,-1],[-4,-7],[5,-7],[6,-1]],'#ffe08a'); b.rect(-5,-3,11,1,'#8f1b2b'); }),o.x*TS,o.y*TS,14,11); return; } if(vis(o.x*TS,o.y*TS)){ blit(sprite('ystele',36,44,18,40,b=>{ for(const s of [-1,1]) tube(b,[[s*9,0],[s*7,-32]],() => 1.6,YR.brown); form(b,[[-10,-33],[10,-33],[11,-7],[-11,-7]],YR.brown,2,null,.06); b.rect(-8,-31,17,22,'#24403c'); b.rect(-8,-31,17,1,'#3c6058'); b.rect(-5,-29,11,2,'#ffe9a0'); for(let k=0;k<4;k++){ b.rect(-6,-25+k*4,5+hash(k,3)*4,1,'#f4f6ff'); b.rect(4,-25+k*4,3,1,['#ff8c84','#a0d460','#ffe070','#8cd4f4'][k]); } b.rect(-9,-6,7,2,'#ffffff'); orb(b,7,-34,2.4,2.2,YR.pink); orb(b,4,-35,2,1.8,YR.green); }),o.x*TS,o.y*TS,18,40); } });
  LAMPS.forEach(o=>{ if(vis(o.x*TS,o.y*TS)){ const on=!!save[o.id]&&!(scene&&scene.dim===o.id); blit(sprite('lamp'+on,28,56,14,52,b=>{ b.rect(-1,-38,3,38,'#4b4f55'); b.rect(-5,-3,11,3,'#8b8f86'); b.rect(-6,-41,13,3,'#8b8f86'); b.rect(-5,-38,11,11,on?'#ffc84a':'#2a2430'); b.rect(-5,-38,1,11,'#8b8f86'); b.rect(5,-38,1,11,'#8b8f86'); b.poly([[-7,-41],[0,-48],[8,-41]],'#8b8f86'); if(on){ b.rect(-1,-35,3,7,'#ffffff'); } else b.line(-3,-36,3,-30,'#4b4f55'); }),o.x*TS,o.y*TS,14,52); if(on) lamp(o.x*TS,o.y*TS-33,100,WARM); } });
  BELLS.forEach(o=>{ if(vis(o.x*TS,o.y*TS)){ const a=Math.round(Math.sin(t*9)*(o.sw||0)*4); blit(sprite('bell'+a,40,56,20,52,b=>{ b.rect(-13,-40,2,40,'#6a5240'); b.rect(12,-40,2,40,'#6a5240'); b.rect(-15,-42,31,3,'#a4886a'); b.line(0,-39,a*.4,-34,'#4b4f55'); b.poly([[-4+a*.5,-34],[5+a*.5,-34],[7+a,-22],[10+a,-15],[-9+a,-15],[-6+a,-22]],'#c99a3a'); b.poly([[-4+a*.5,-34],[-1+a*.5,-34],[-3+a,-15],[-9+a,-15],[-6+a,-22]],'#ffe08a'); b.rect(-9+a,-16,20,2,'#8a6428'); b.rect(a*2,-14,2,4,'#4b4f55'); }),o.x*TS,o.y*TS,20,52); } });
  MOTHS.forEach(o=>{ if(vis(o.x*TS,o.y*TS)){ blit(npcSprite('moth',t+o.x,mothAway===o.id?2:save[o.id]?1:0),o.x*TS,o.y*TS,40,NPCOY); if(mothAway!==o.id) lamp(o.x*TS,o.y*TS-44,save[o.id]?64:30,PALE); } });
  NPCS.forEach(o=>{ if(o.id==='drop'&&save.child||o.busy||o.glass) return; if(vis(o.x*TS,o.y*TS)){ blit(npcSprite(o.id,t+o.x),o.x*TS,o.y*TS,40,NPCOY,p.x<o.x*TS&&!['lazar','kleio'].includes(o.id)); lamp(o.x*TS+(o.id==='martha'?(p.x<o.x*TS?-20:20):0),o.y*TS-34,o.id==='martha'||o.id==='monk'&&save.r_monk?64:o.id==='fani'?58:40,o.id==='flame'?[190,150,220]:WARM); if(o.id==='snail'&&save.child) blit(npcSprite('drop',t),(o.x-3)*TS,o.y*TS,40,NPCOY); } });
  BRAZ.forEach(z=>{ const X=z.x*TS+8, Y=z.y*TS+8; if(!vis(X,Y)) return; const on=!!save[z.id]; blit(sprite('braz'+on,36,46,18,36,b=>{ b.line(-9,-1,-4,-34,'#4b4f55'); b.line(9,-1,4,-34,'#4b4f55'); b.rect(-5,-35,11,2,'#8b8f86'); b.poly([[-12,-3],[12,-3],[7,6],[-7,6]],'#8b8f86'); b.rect(-12,-3,25,2,'#d9dccb'); b.rect(-6,-5,13,2,on?'#ff8a3c':'#2a2430'); for(let i=0;i<3;i++) b.rect(-6+i*5,2,2,2,'#4b4f55'); }),X,Y,18,36); if(on){ const f=Math.floor(t*11)%4; blit(emberArt(f),X,Y-9,14,20); lamp(X,Y-8,100,WARM); } });
  errandDraw(vis); pipDraw(vis); hoursDraw(vis); tendDraw(vis); cindrDraw(vis); soulDraw(vis); ballDraw();
  SAWS_.forEach((w,i)=>{ if(vis(w.x,w.y)){ if(areaAt(w.x/TS|0,w.y/TS|0)===10){ blit(farRing(Math.floor(t*5+i)%4),w.x,w.y,22,26); lamp(w.x,w.y,40,WARM); return; } blit(sawBlade(Math.floor(t*24+i*3)%8),w.x,w.y,22,22); } });
  if(vis(END[0]*TS,END[1]*TS,100)){ SEALS.forEach((k,i)=>{ const a=Math.PI*(1+i/6), x=END[0]*TS+Math.cos(a)*34, y=END[1]*TS-60+Math.sin(a)*34; g.fillStyle=save[k]?'#ffe08a':'#2a2450'; g.fillRect(Math.round(x)-2,Math.round(y)-2,5,5); if(save[k]){ g.fillStyle='#ffffff'; g.fillRect(Math.round(x)-1,Math.round(y)-1,2,2); lamp(x,y,24,WARM); } }); blit(endArt(),END[0]*TS,END[1]*TS,40,92); lamp(END[0]*TS,END[1]*TS-62,save.end?100:64,PALE); }
  runnerDraw(vis); wrenDraw(vis); armProps(vis); vaultDraw(vis); ITEMS.forEach(k=>{ if(save[k.id]||trial&&k.x>280&&k.x<326&&k.y>140||k.need&&(!save[k.need]||bosses.some(b=>b.def.id===k.need))||!vis(k.x*TS,k.y*TS)) return; const X=k.x*TS+8,Y=k.y*TS+Math.round(Math.sin(t*2.5)*3); if(k.id==='wings') blit(wingItem(Math.floor(t*6)%4),X,Y-6,42,36); else if(k.id==='dash') blit(dashArt(Math.floor(t*9)%3),X,Y-6,24,14); else if(k.id[0]==='h') blit(flickArt(Math.floor(t*8)%4),X,Y,12,16); else blit(icon(ICON[k.id]?k.id:k.id[0]),X,Y-2,12,12); lamp(X,Y-3,k.id[0]==='h'?40:64,k.id==='wings'?COLD:WARM); if(Math.random()<.12) bits.push({x:X+rand(-10,10),y:Y+4,vx:0,vy:-22,life:.7,c:k.id==='wings'?'#e9fff8':k.id==='dash'?'#b4d765':'#ffc84a',s:1,g:0,dust:1}); });
  purseDraw(vis);
  if(save.ember && !dead && vis(save.ember.x,save.ember.y)){ const e=save.ember, y=e.y-9+Math.round(Math.sin(t*2.2)*2); blit(lostTup(Math.floor(t*6)%4),e.x,y+6,14,24); lamp(e.x,y,64,[255,110,80]); if(Math.random()<.2) bits.push({x:e.x+rand(-5,5),y:y-4,vx:rand(-5,5),vy:rand(-26,-12),life:.7,c:Math.random()<.5?'#ff6a4d':'#ffc84a',s:1,g:0,dust:1}); }
  glassDraw(cx,cy,vis); titanDraw(cx,cy,vis);
  /* εχθροί */
  for(const f of foes) if(!f.side&&vis(f.x,f.y)){ if(f.hunt){ lamp(f.x,f.y-12,64,[255,200,80]); if(!paused&&Math.random()<.2) bits.push({x:f.x+rand(-10,10),y:f.y-rand(0,20),vx:0,vy:-16,life:.6,c:'#ffe08a',s:1,g:0,dust:1}); } if(f.k==='wisp') g.globalAlpha=.82; if(f.mini) fatBlit(nearSprite(f,t+f.seed),f.x,f.y,80,104,f.dir<0,f); else fatBlit(foeSprite(f,t+f.seed,f.elite?TWICE_C:f.area),f.x,f.y,36,50,f.dir<0,f); g.globalAlpha=1; if(f.k==='wisp') lamp(f.x,f.y-10,40,area===6?[230,120,190]:COLD); if(f.k==='spitter'&&f.st==='swell') lamp(f.x+f.dir*6,f.y-20,30,WARM); }
  crawlDraw(vis); fedDraw(vis); momentDraw(cx,cy,vis); duelDraw(); nearDraw(); armFx(); hazDraw();
  for(const b of bosses) if(vis(b.x,b.y,120)){ const o=BORG[b.kind]||[76,100], z=b.st==='dead'?rand(-2,2):0; if(b.st==='sleep'&&(b.kind==='priest'||b.kind==='eater'||b.kind==='owl')) b.tm+=0; if(b.ghost) g.globalAlpha=.14; else if(b.kind==='priest'&&(b.st==='out'||b.st==='in')) g.globalAlpha=.55; { const q=slump(b), S=drawBoss(b), fl=b.kind==='gear'||b.kind==='tailor'?false:b.dir<0; if(darkDraw(b,S,o[0],o[1],fl)); else if(q&&b.kind!=='gear'){ const X=Math.round(b.x), Y=Math.round(b.y); g.save(); g.translate(X,Y); g.scale((fl?-1:1)*(1+q*.4),1-q); g.drawImage(S,-o[0],-o[1]); g.restore(); } else fatBlit(S,b.x+z,b.y,o[0],o[1],fl,b); } g.globalAlpha=1; if(!b.ghost) lamp(b.x,b.y-b.h*.6,b.kind==='eater'?130:b.rage?100:64,LORDLAMP[b.kind]?b.rage?[150,62,40]:LORDLAMP[b.kind]:b.kind==='eater'?[200,190,255]:b.kind==='wolf'?COLD:b.kind==='runner'?[190,255,130]:b.kind==='shade'?[255,70,110]:[255,120,50]); if(b.kind==='angler'&&b.st!=='tired') lamp(b.x+b.dir*38,b.y-56,b.gone?84:56,b.rage?[230,90,80]:[230,200,130]); if(b.kind==='owl'&&b.st!=='perch'&&b.st!=='tired') for(const k of [-1,1]) lamp(b.x+k*44,b.y-42,46,b.rage?[110,52,36]:[96,92,74]); if(b.kind==='priest'&&!b.ghost&&b.st!=='tired') lamp(b.x,b.y-60,46,[66,120,150]); }
  for(const s of shots){ if(s.side) continue; if(s.k==='glob'){ blit(globGold(),s.x,s.y,11,11); lamp(s.x,s.y,30,WARM); if(Math.random()<.5) bits.push({x:s.x,y:s.y,vx:0,vy:8,life:.25,c:'#ff8a3c',s:2,g:0,dust:1}); } else if(SHOT[s.k]){ const c=SHOT[s.k](), h=c.width>>1, v=c.height>>1; if(s.k==='shard'){ g.save(); g.translate(Math.round(s.x),Math.round(s.y)); g.rotate(Math.round(Math.atan2(s.vy,s.vx)*4/Math.PI)*Math.PI/4); g.drawImage(c,-h,-v); g.restore(); } else blit(c,s.x,s.y,h,v,s.vx<0); lamp(s.x,s.y,30,s.k==='orb'||s.k==='cres'?WARM:COLD); } else { blit(waveArt(Math.floor(t*16)%2),s.x,s.y,18,28,s.vx<0); lamp(s.x,s.y-8,40,WARM); } }
  buckDraw(); shardDraw(); mothDraw();
  /* ήρωας */
  if(!dead&&!(p.trap>0)){
    const pose=heroPose(), c=heroSprite(pose);
    if(pose.fire&&!pose.noBlade){ const d=rand(6,18), X=p.x+p.face*(pose.hand[0]+Math.cos(pose.ang)*d), Y=p.y+pose.hand[1]+Math.sin(pose.ang)*d; lamp(p.x+p.face*pose.hand[0],p.y-12,64,[255,130,50]); if(!paused&&Math.random()<.6) bits.push({x:X,y:Y,vx:rand(-8,8),vy:rand(-34,-14),life:rand(.2,.45),c:['#ffc84a','#ff8a3c','#d8322f'][Math.random()*3|0],s:Math.random()<.4?2:1,g:-30,dust:1}); }
    for(const o of ghosts){ if(o.boss&&!o.c){ const S=drawBoss(o.boss), q=BORG[o.boss.kind]||[76,100]; o.c=mk(S.width,S.height); o.o=q; const z=o.c.getContext('2d'); z.drawImage(S,0,0); z.globalCompositeOperation='source-in'; z.fillStyle=BPAL[o.boss.kind][2]; z.fillRect(0,0,S.width,S.height); } if(!o.c){ o.c=mk(80,72); const z=o.c.getContext('2d'); z.drawImage(c,0,0); z.globalCompositeOperation='source-in'; z.fillStyle=hoodNow().c[0]; z.fillRect(0,0,80,72); } g.globalAlpha=Math.ceil(o.l*15)/6; blit(o.c,o.x,o.y,...(o.o||[38,56]),o.f<0); } g.globalAlpha=1;
    gustDraw(); beatDraw(1); beatDraw(0);
    if(p.inv<=0||p.hurtT>0||calm.matches||Math.floor(t*14)%2) { blit(c,p.x,p.y-(p.sit?6:0),38,56,p.face<0); if(p.sit&&!scene) blit(cupArt(Math.floor(t*5)%4),p.x+p.face*(sipping()?10:9),p.y-(sipping()?25:17),6,14); }
    if(p.mend>.16){ const m=Math.min(1,(p.mend-.16)/MEND); lamp(p.x,p.y-12,40+m*60,[255,170,70]); lamp(p.x,p.y-12,24+m*20,[255,235,180]); blit(cupArt(Math.floor(t*7)%4),p.x+p.face*10,p.y-15-Math.round(m*2),6,14); }
    if(p.swing>0&&!armTrail()){ const f=Math.min(6,Math.floor(p.swing/.034)); if(p.swing<.238){ const s=slashSprite(f,p.way*(p.dir[1]?p.face:1),has('k1')||p.heavy,p.fire>=fireMax()||p.lit>0||p.heavy); g.save(); g.translate(Math.round(p.x),Math.round(p.y-13)); if(p.dir[1]) g.rotate(p.dir[1]*Math.PI/2); else if(p.face<0) g.scale(-1,1); if(p.heavy) g.scale(1.42,1.42); g.drawImage(s,-56,-56); g.restore(); lamp(p.x+p.dir[0]*24,p.y-13+p.dir[1]*24,64,[255,235,190]); } }
  }
  bitsDraw();
  /* νερό */
  if(cx<256*TS && cy+VH>WATER*TS && area===8 || area===5 && cy+VH>WATER*TS && cx<200*TS){ const Y=Math.max(cy,WATER*TS); g.fillStyle='rgba(24,110,130,.24)'; g.fillRect(cx,Y,VW,cy+VH-Y); for(let tx=cx/TS|0;tx<=(cx+VW)/TS;tx++) if(at(tx,WATER)===0&&at(tx,WATER-1)===0) for(let i=0;i<4;i++){ const y=WATER*TS+Math.round(Math.sin(t*2+tx*1.3+i*.7)*1.4); g.fillStyle='#b0f0d8'; g.fillRect(tx*TS+i*4,y,4,1); g.fillStyle='#3a9a9e'; g.fillRect(tx*TS+i*4,y+1,4,2); }
    for(let i=0;i<5;i++){ const x=Math.round(((i*97-cx*.3+Math.sin(t*.4+i)*20)%(VW+80)+VW+80)%(VW+80))-40+cx; g.globalAlpha=.07; g.fillStyle='#b0f0d8'; for(let k=0;k<VH;k+=6) g.fillRect(x-k*.35|0,Math.max(Y,cy+k),16+k*.12|0,6); } g.globalAlpha=1; }
  momentFront(cx,cy);
  if((p.guard||save.soup)&&!dead){ g.globalAlpha=.5+.3*Math.sin(t*5); g.drawImage(sprite('grd',34,34,17,17,b=>{ for(let i=0;i<46;i++) if(i%4) b.px(Math.cos(i*.1366)*14,Math.sin(i*.1366)*14,'#ff8a6a'); }),Math.round(p.x)-17,Math.round(p.y)-29); g.globalAlpha=1; }
  /* φωτισμός */
  lamp(p.x,p.y-12,130,PALE); for(const f of fxs) if(f.t<.2) lamp(f.x,f.y-FX[f.n].cy,f.n==='slam'||f.n==='boom'?130:64,[255,220,150]); for(const f of fxs) if(f.n==='dark'&&f.t<1.9) lamp(f.x,f.y-40,f.t>.7?150:90,[190,140,255]);
  dg.globalCompositeOperation='source-over'; dg.clearRect(0,0,VW,VH); gloom(cx,cy); dg.globalCompositeOperation='destination-out';
  for(const [x,y,r,c] of lights) dg.drawImage(lightStamp(r,c),Math.round(x-cx-r),Math.round(y-cy-r));
  g.restore(); g.drawImage(dark,0,0);
  g.globalCompositeOperation='lighter'; for(const [x,y,r,c] of lights) if(c!==PALE){ g.globalAlpha=(.17+(c===WARM?.03*Math.sin(t*9+x):0))*dayK(); g.drawImage(lightStamp(r,c),Math.round(x-cx-r),Math.round(y-cy-r)); } g.globalAlpha=1; g.globalCompositeOperation='source-over';
  /* εφέ, πάνω από το σκοτάδι */
  fxDraw(cx,cy); g.save(); g.translate(-cx,-cy); nomDraw(); g.restore();
  if(!homeIn()) airs(cx,cy,true); skyDraw(cx,cy); fgDraw(cx,cy);
  if(dead) deathScene(cx,cy);
  /* κύκλος που κλείνει και ανοίγει */
  const f=dead?0:fade; if(f>0){ const R=Math.max(0,(1-f))*Math.hypot(VW,VH)*.6, X=p.x-cx, Y=p.y-12-cy; g.fillStyle='#0a0c14'; for(let y=0;y<VH;y+=4){ const d=R*R-(y+2-Y)**2, w=d>0?Math.floor(Math.sqrt(d)/4)*4:0; if(w){ g.fillRect(0,y,X-w,4); g.fillRect(X+w,y,VW,4); } else g.fillRect(0,y,VW,4); } }
  if(scene&&scene.moth) wingWipe(wipeAt(scene));
  if(scene&&scene.over) scene.over(cx,cy);
  hud(); sceneBars();
  /* ετοίμασε από πριν τα γειτονικά κομμάτια του χάρτη, ένα κάθε φορά */
  if(++prep%5===0&&!inSpine()){ const N=CH*TS; find: for(let y=Math.floor((cy-90)/N);y<=Math.floor((cy+VH+90)/N);y++) for(let x=Math.floor((cx-150)/N);x<=Math.floor((cx+VW+150)/N);x++) if(x>=0&&y>=0&&x*CH<MW&&y*CH<MH&&!chunks.has(x+y*100)){ if(!slabWarm(x,y)) chunk(x,y); break find; } }
}
/* Θάνατος: ο κόσμος χάνει το χρώμα του, το πανί πέφτει, το σπαθί μένει όρθιο και η φλόγα σβήνει */
function deathScene(cx,cy){
  const f=p.fall, k=Math.min(1,dead/.9), X=Math.round(f.x-cx), Y=Math.round(f.y-cy);
  g.globalCompositeOperation='saturation'; g.globalAlpha=k; g.fillStyle='#808080'; g.fillRect(0,0,VW,VH); g.globalCompositeOperation='source-over';
  const R=Math.round(Math.max(0,dead<2.15?170-k*96+Math.sin(dead*13)*2:74*(1-(dead-2.15)/.3))); dg.globalCompositeOperation='source-over'; dg.globalAlpha=1; dg.clearRect(0,0,VW,VH); dg.fillStyle='#07080d'; dg.fillRect(0,0,VW,VH); if(R>2){ dg.globalCompositeOperation='destination-out'; const r=[24,40,56,74,100,130,170].find(v=>v>=R)||170; dg.drawImage(lightStamp(r,PALE),X-r,Y-14-r); dg.globalCompositeOperation='source-over'; }
  g.globalAlpha=k; g.drawImage(dark,0,0); g.globalAlpha=1; deathHoods(cx,cy);
  if(dead<2.45){ g.save(); g.translate(-cx,-cy);
    blit(sprite('grave',16,30,8,27,b=>{ forkPix(b,0,-3,-1.57,false,0); b.outline('#22101c'); }),f.x,f.y,8,27);
    const s=Math.floor(dead*6)%2; blit(sprite('cloth'+hoodNow().id+s+(f.cy>=f.y-3),32,20,16,14,b=>{ if(f.cy>=f.y-3) b.poly([[-10,4],[-7,0],[-1,-2],[6,0],[11,4]],hoodNow().c[1]); else b.poly(s?[[-10,-4],[0,-1],[9,-5],[6,2],[-3,4]]:[[-9,-1],[-1,-5],[10,-2],[5,4],[-5,2]],hoodNow().c[1]); b.shade([hoodNow().c]); }),f.cx-5,f.cy,16,14);
    if(dead<2.2){ const y=f.y-20-Math.min(20,dead*16)-Math.sin(dead*4)*2; blit(emberArt(Math.floor(dead*9)%4),f.x,y,14,20); g.globalCompositeOperation='lighter'; g.globalAlpha=.3; g.drawImage(lightStamp(40,WARM),Math.round(f.x)-40,Math.round(y)-44); g.globalAlpha=1; g.globalCompositeOperation='source-over'; }
    g.restore(); }
  deathWords(cx,cy);
}
/* ============ ΑΡΧΙΚΟ ΜΕΝΟΥ ============ */
const mscarf=Array.from({length:11},()=>({x:0,y:0})); let mt=0;
/* τα φόντα ετοιμάζονται όσο κοιτάς το μενού ή κάθεσαι, για να μην κολλάει το παιχνίδι στα περάσματα */
let warmT = 0;
function warm(dt){ warmT += dt; if(warmT<.5) return; warmT = 0; for(let a=0;a<ROCK.length;a++) if(!bgs[a]){ backdrops(a); return; } }
const hasSave = () => save.started||save.bench>=0||save.dash||save.ice||save.wax||save.h1;
let resumeAt, sure = 0;
/* Μετά το τέλος: όλα τα boss στη σειρά, με όσα έχεις μαζέψει. Δεν αλλάζει την αποθήκευση */
let rush = null, armN = 0;
$('night').onclick = () => { if(mode!=='menu') return; if(!armN){ armN = 1; SND.play('ui'); $('night').textContent = 'The day begins again. Sure?'; return; } save = secondNight(); seen = new Set(); resumeAt = null; enter(); };
function rushNext(){ const d = rush.list[rush.i]; for(const b of BOSSES) save[b.id] = b!==d; gates(); floorsReset(); spawnFoes(); foes = []; const x = (d.room[0]+2)*TS+8; Object.assign(p,{x,y:d.room[3]*TS,vx:0,vy:0,safe:[x,d.room[3]*TS],inv:1}); near = null; snap(); fade = 1; }
$('rush').onclick = () => { if(mode!=='menu') return; const keep = JSON.stringify(save); resumeAt = null; rush = {i:0,keep,t:0,list:[...BOSSES.filter(b => b.id!=='eater'&&save[b.id]),BOSSES.find(b => b.id==='eater')]}; enter(); setTimeout(() => { if(rush) rushNext(); },760); };
function rushStep(){ if(fight||bosses.length||dead||fade>.2) return; if(rush.i<rush.list.length-1){ rush.i++; p.hp = Math.min(maxHp(),p.hp+1); rushNext(); } else rushEnd(true); }
function rushEnd(win){ if(rush.test) return testEnd(win); const T0 = Math.floor(rush.t), keep = JSON.parse(rush.keep); rush = null; save = keep; if(win&&(!save.best||T0<save.best)) save.best = T0; store(); for(const c of CRACKS) if(save[c.id]) breakWall(c); home(); }
function home(){
  if(A0) closeMap(); if(shop) closeShop(); scene = null; wQ.length = 0; wSay = 0; $('wished').classList.remove('on'); waxK = null; shopBack = 0; rideOver(); $('plate').classList.remove('on'); mode = 'menu'; paused = false; letGo(); $('pause').hidden = true; $('menu').hidden = true; $('home').hidden = false; $('home').classList.remove('off'); $('area').classList.remove('on'); $('dead').classList.remove('on'); clearTimeout(areaTimer);
  sure = 0; $('new').textContent = 'New game'; $('cont').hidden = !hasSave(); $('rush').hidden = $('night').hidden = !save.eater; armN = 0; $('night').textContent = night()>1?'Next day':'Second day'; $('rush').textContent = 'Every god, one lunch'+(save.best?'   '+Math.floor(save.best/60)+':'+String(save.best%60).padStart(2,'0'):''); $('new').classList.toggle('hot',!hasSave()); menuInfo(); slotPeek(); mt = 0; fade = 1; dead = 0; SND.muffle(false); SND.music('menu',1.2);
}
function enter(at,intro){ if(mode!=='menu') return; mode = 'go'; SND.play('ok',{vary:0}); $('home').classList.add('off'); SND.music(null,.7);
  setTimeout(() => { if(intro){ startTale(() => go(at)); return; } go(at); },750); }
function go(at){ mode = 'play'; $('home').hidden = true; $('menu').hidden = false; save.started = true; store(); begin(at); if(night()>1&&save.nseen!==night()) nightScene(); document.activeElement?.blur(); }
$('cont').onclick = () => { const at = resumeAt; resumeAt = null; enter(at); };
$('new').onclick = () => { if(hasSave() && !sure){ sure = 1; SND.play('ui'); $('new').textContent = 'This erases what you have. Sure?'; return; } save = fresh(); hoodsCheck(true); seen = new Set(); resumeAt = null; enter(undefined,true); };
$('quit').onclick = () => { SND.play('ui'); if(rush){ rushEnd(false); return; } store(); fight = false; home(); };
const bars = () => { for(const b of document.querySelectorAll('.vol')){ const v = SND.vol[b.dataset.v]; b.querySelector('i').innerHTML = [0,1,2,3].map(i => `<b class="${i<v?'on':''}"></b>`).join(''); b.setAttribute('aria-label',(b.dataset.v==='music'?'Music':'Sound')+' '+v+' of 4'); } };
for(const b of document.querySelectorAll('.vol')) b.onclick = () => { const k = b.dataset.v; SND.setVol(k,(SND.vol[k]+1)%5); bars(); SND.play('ui',{vary:0}); };
bars();
addEventListener('keydown',e => { if(mode==='play'&&!paused&&!travel) return; const d = {ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.code]; if(!d) return; e.preventDefault(); if(travel&&!travel.juke){ focusGo('#travel',{ArrowDown:'down',ArrowRight:'right',ArrowUp:'up',ArrowLeft:'left'}[e.code]); return; } const l = [...document.querySelectorAll((travel?'#travel':mode==='menu'?'#home':mode==='end'?'#credits':'#pause')+' .b')].filter(b => !b.hidden), i = l.indexOf(document.activeElement); l[i<0?0:(i+d+l.length)%l.length].focus(); SND.play('ui'); });

/* Καιρός και κομμάτια μπροστά από την κάμερα, διαφορετικά σε κάθε περιοχή */
const frontArt = (A,i) => sprite('front'+A+i,150,110,75,0,b => { const c=['#050b0c','#0c0508','#060a18','#0a0605','#080617','#040a0b','#050207','#3a2530','#020810','#0d0703','#04050c','#0c0308','#2a1030','#05061a','#060c14','#07061a'][A]; if(AREAART[A]) AREAART[A].front(b,i,c); if(A===10) for(let k=0;k<5;k++){ const x=-60+k*30, L=22+hash(k,i)*62; for(let y=0;y<L;y++) b.rect(x,y,1,1,c); b.rect(x-10,L,21,13,c); b.rect(x-10,L,21,1,'#1a2038'); b.line(x-10,L,x,L+7,'#1a2038'); b.line(x+10,L,x,L+7,'#1a2038'); }
  if(A===0||A===6) for(let k=0;k<5;k++){ const x=-60+k*28+hash(k,i)*14, L=30+hash(i,k)*70; for(let y=0;y<L;y++){ const w=Math.max(1,(1-y/L)*7); b.rect(x+Math.sin(y*.07+k)*5-w/2,y,w,1,c); if(y%13===6) b.rect(x+Math.sin(y*.07+k)*5+(k%2?1:-5),y,5,2,c); } }
  if(A===1||A===5||A===4){ const L=46+hash(i,2)*46; for(let y=0;y<L;y+=5){ b.rect(-1,y,3,4,c); b.rect(-2,y+1,5,2,c); } if(A===5){ b.rect(-26,L,52,5,c); for(let k=0;k<9;k++) b.rect(-24+k*5.4,L-12-hash(k,i)*8,4,20,c); } else { b.poly([[-22,L+14],[-16,L],[16,L],[22,L+14],[0,L+22]],c); for(let k=-2;k<3;k++) b.rect(k*8-1,L-8,3,10,c); } }
  if(A===9) for(let k=0;k<6;k++){ const x=-60+k*24, L=14+hash(k,i)*52; b.poly([[x-15,-2],[x+15,-2],[x+15,L*.4],[x,L*.4+9],[x-15,L*.4]],c); for(let y=0;y<L;y++) b.rect(x-(y>L-6?3:1),L*.4+y,y>L-6?6:3,1,c); }
  if(A===2) for(let k=0;k<6;k++){ const x=-62+k*25, L=26+hash(k,i)*72; b.poly([[x-9,0],[x+9,0],[x+1,L]],c); }
  if(A===8) for(let k=0;k<6;k++){ const x=-62+k*25, L=30+hash(k,i)*66; for(let y=0;y<L;y++){ b.rect(x+Math.sin(y*.09+k)*5,y,y<L*.5?4:2,1,c); if(y%9===4) b.rect(x+Math.sin(y*.09+k)*5+(k%2?3:-5),y,5,2,c); } }
  if(A===7){ for(let k=0;k<4;k++){ const x=-60+k*38; for(let y=0;y<46+hash(k,i)*30;y++) b.rect(x+y*.5,y,2,1,c); } b.poly([[-50,0],[34,0],[20,34+hash(i,3)*20],[-8,20],[-34,40]],c); }
  if(A===3){ b.rect(-75,0,150,9,c); for(let k=0;k<3;k++){ const x=-46+k*46, L=28+hash(k,i)*50; b.rect(x-3,0,7,L,c); b.rect(x-6,L-5,13,7,c); } } });
function weather(cx,cy,front,area,wk){
  if(0&&front){ const o=cx*1.45, G0=430; for(let i=Math.floor((o-90)/G0);i*G0<o+VW+90;i++){ if(hash(i,area+40)<.42) continue; const Y=-6-Math.max(0,Math.min(60,((cy+VH/2)/TS%30)*2)); const fa=Math.max(0,Math.min(1,(Math.min(1,wk*2)-hash(i,5)*.6)/.4)); if(!fa) continue; g.globalAlpha=.92*fa; g.drawImage(frontArt(area,((i%3)+3)%3),Math.round(i*G0+hash(i,7)*160-o)-75,Math.round(Y)); } g.globalAlpha=1; }
  const N={0:front?0:0,1:0,2:46,3:front?0:26,4:40,5:front?0:22,6:front?18:0,7:30,8:front?16:0,10:front?14:30,11:front?0:26,12:front?12:30}[area]; if(!N||calm.matches) return;
  for(let i=0;i<N;i++){ if(hash(i,91)>wk) continue; if((i%3===0)!==front&&![6,3,5,8,10,11,12].includes(area)) continue; const z=front?1.25:.7, h1=hash(i,area*9+1), h2=hash(i,area*9+2);
    let vx=0,vy=0,w=1,h=1,c='#ffffff',a=.7; if(area===2){ vx=-14-h2*16; vy=26+h1*26; w=h=front?2:1; c='#dff6ff'; } if(area===4){ vx=-120-h1*90; vy=10; w=9+h2*14|0; c='#8a80c0'; a=.35; } if(area===3){ vx=6; vy=170+h1*70; h=5; c='#7a4a2a'; a=.55; } if(area===5){ vy=120+h1*60; h=4; c='#5fa294'; a=.45; } if(area===6){ vx=Math.sin(t*.6+i)*9; vy=-16-h1*18; w=h=2; c='#ff9ab8'; a=.35+.3*Math.sin(t*2+i); }
    if(area===11){ vx=Math.sin(t*.3+i)*5; vy=3+h1*5; c='#ffd890'; a=.18+.2*Math.sin(t+i*2); } if(area===12){ vx=-16-h2*18; vy=10+h1*14+Math.sin(t*1.4+i)*10; w=front?3:2; h=front?2:1; c=i%3?'#ffd070':'#ff9a80'; a=.7; }
    if(area===10){ vx=5+h2*7; vy=7+h1*9; w=h=front?2:1; c='#ffffff'; a=.5; } if(area===7){ vx=-40-h1*50; vy=0; w=30+h2*60|0; h=front?4:3; c='#fff0cc'; a=.13; } if(area===8){ vx=Math.sin(t+i)*8; vy=-26-h1*22; w=h=1+(i%3===0); c='#b0f0d8'; a=.5; }
    const x=(((h1*997+vx*t-cx*z)%(VW+30))+VW+30)%(VW+30)-15, y=(((h2*883+vy*t-cy*z)%(VH+20))+VH+20)%(VH+20)-10; g.globalAlpha=Math.max(0,a); g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); } g.globalAlpha=1;
}
function hud(){
  u.clearRect(0,0,ui.width,ui.height); const k=dpr/Z, X=v=>Math.round(v*k);
  hudTop(X); if(fight&&!scene) bossBar(X); askDraw(); if(touchUI&&!padOn) drawPad(k,X);
  /* όλα πέφτουν πρώτα στον μικρό καμβά και μεγαλώνουν μία φορά, όχι δύο */
  const one=ui.height===VH; if(one) g.drawImage(ui,0,0); G.imageSmoothingEnabled=false; G.drawImage(low,0,0,VW*Z,VH*Z); if(!one) G.drawImage(ui,0,0,ui.width*Z,ui.height*Z);
}

/* ============ ΚΥΚΛΟΣ ============ */
let last=0, acc=0, prepF=0, lookT=0;
function tick(dt){
  if(paused||travel||talk||p.sit) warm(dt); if(paused||travel) return;
  if(save.spark&&flareWarm.length&&(++prepF&1)) flareWarm.shift()();
  if(talk){ talkStep(dt); return; }
  lifeStep(); if(scene){ sceneStep(dt); return; }
  if(slowmo>0){ slowmo-=dt; dt*=.35; }
  for(const f of fxs) f.t+=dt; fxs=fxs.filter(f=>f.t*FX[f.n].fps<FX[f.n].n);
  if(stop>0) stop-=dt; else { acc+=dt; while(acc>=1/120&&stop<=0){ step(1/120); acc-=1/120; } }
  shake=Math.max(shake-dt*22,0); fade=Math.max(fade-dt*1.6,0);
  /* κοίταγμα πάνω-κάτω: λίγο αμέσως, και πιο μακριά αν το κρατήσεις */ const look=p.floor&&!p.sit&&!talk&&Math.abs(p.vx)<9&&!(p.mend>0)?(held.down?1:held.up?-1:0):0; lookT=look?lookT+dt:0; const far_=lookT>.22?look*VH*(look>0?.17:.12):0;
  const k=1-Math.exp(-7*dt), lx=p.x+(act&&act.k==='run'?-VW*.07:p.face*22), ly=p.y-26+(p.mend>0?0:held.down&&p.floor?34:held.up&&p.floor&&Math.abs(p.vx)<9?-34:0)+far_+(p.vy>300?20:0)+(act&&act.k==='cell'&&!act.full?26:0); const was=cam.y, wasX=cam.x; cam.x+=(lx-cam.x)*k; cam.y+=(ly-cam.y)*k;
  if(fight&&fight.id!=='morrow'){ const R=fight.room, F=R[3]*TS, top=flying.has(fight.kind)||fight.kind==='guard'; const l=alive(fight), bx=l.length?l.reduce((a,b)=>a+b.x,0)/l.length:p.x, m=VW*.31; cam.x=wasX+(p.x+Math.max(-m,Math.min(m,(bx-p.x)*.5))-wasX)*k*.8; if(top) cam.y=was+(Math.min(p.y-30,F+14-VH/2)-was)*k; }
  homeCam(); glassCam(); titanCam();
}
function frame(now){ requestAnimationFrame(frame); padStep(); skySound(); if(A0||shop){ last=now; return; } const dt=Math.min((now-last)/1000,.1); last=now; if(manual) return; if(mode==='intro'){ taleScene(dt); return; } if(mode!=='play'){ if(mode==='end'&&fade>0) fade=Math.max(0,fade-dt*.35); else fade = mode==='go'?Math.min(1,fade+dt*1.7):Math.max(0,fade-dt*1.1); menuScene(dt); return; } tick(dt); draw(); }
let manual=false;
function begin(at){ titanReset(); quarterMap(); veilsReset(); errandReset(); hoursReset(); pipReset(); place = -1; folk = null; hush(); for(const [k] of planks) map[k]=6; planks.clear(); trial=juke=null; shards=[]; trimEq(); fight=false; layout(); talk=travel=null; $('talk').hidden=$('travel').hidden=true; bellSeq=[]; floorsReset(); for(const c of CRACKS){ c.n=0; if(save[c.id]) breakWall(c); else if(map[c.y*MW+c.x]!==5){ fill(c.x,c.y,c.w,c.h,5); chunks.clear(); } } gates(); momentReset(); coins=[]; booms=[]; coinShow=save.coin||0; bits=[]; fxs=[]; husks=[]; plates=[]; fedUp=[]; noms=[]; ghosts=[]; dead=0; area=-1; areaMix=1; near=null; const b=BENCHES[save.bench]; newPlayer(at?.x??(b?b[0]*TS:START[0]*TS+8),at?.y??(b?b[1]*TS:START[1]*TS)); spawnFoes(); if(b&&!at){ p.sit=1; p.upUsed=1; near='b'+save.bench; } snap(); fade=1; if(mode==='play') title(homeIn()?'The Red Door':AREAS[areaAt(p.x/TS|0,(p.y-8)/TS|0)]);
}
/* αποθηκεύσεις από τον μικρό χάρτη: όλα μετακινήθηκαν 84 δεξιά και 18 κάτω */
function grow(o){ if(!o||o.v===3) return o; o.v = 3; if(o.ember) o.ember = {x:o.ember.x+84*TS,y:o.ember.y+18*TS}; o.seen = (o.seen||'').split(',').filter(Boolean).map(n => (n%60+14)+((n/60|0)+3)*100).join(','); return o; }
function start(state){
  let old=false; if(state&&(state.slot||0)!==SLOT) state=null; try{ const o=JSON.parse(localStorage.getItem(KEY)||'null'); if(o){ old=!('dash' in o); save={...save,...grow(o)}; } }catch{} if(!state?.save||!('ice' in state.save)) state=null; if(state&&state.save.v!==3){ grow(state.save); state.at=null; }      // κατάσταση από την παλιά έκδοση: άλλος χάρτης, δεν ισχύει
  if(state) save={...fresh(),...save,...state.save,dash:!!state.save.dash};
  if(old||state&&!('dash' in state.save)){ save.dash=false; if(save.bench>2) save.bench=-1; state=null; }      // αποθήκευση από πριν γίνει το dash αντικείμενο
  if(save.wings&&!save.boss){ save.wings=false; if(save.bench>3) save.bench=-1; state=null; }      // το διπλό άλμα υπάρχει μόνο μετά τον Φύλακα
  seen=new Set((save.seen||'').split(',').filter(Boolean).map(Number)); layout(); hoodsCheck(true); resumeAt=state?.at; begin(resumeAt); store(); home();
  window.claude?.hot?.snapshot?.(()=>{ save.seen=[...seen].join(','); return {save,slot:SLOT,at:{x:p.safe[0],y:p.safe[1]}}; });
  requestAnimationFrame(n=>{ last=n; frame(n); });
}
window.proto={get mode(){return mode},get dead(){return dead},sfx:SND,play(){ mode='play'; $('home').hidden=true; $('menu').hidden=false; begin(); },get p(){return p},get foes(){return foes},get bosses(){return bosses},get fight(){return fight},get talk(){return talk},get trial(){return trial},get sparks(){return sparks},talkNext,ending,get save(){return save},get btns(){return btns},get cam(){return cam},get paused(){return paused},gates,snap,step(n,d=1/60){ manual=true; for(let i=0;i<n;i++) tick(d); draw(); },free(){ manual=false; },held,press,release,tp(x,y){ Object.assign(p,{x:x*TS+8,y:y*TS,vx:0,vy:0}); snap(); }};   // για δοκιμές
for(const c of [$('face')]){ c.width=c.height=52; }
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data??{});
