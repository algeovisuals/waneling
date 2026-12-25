/* ============ ΔΥΝΑΤΟ ΧΤΥΠΗΜΑ: κρατάς το χτύπημα πατημένο και το αφήνεις ============
   Κάθε όπλο κάνει κάτι δικό του. Με το Held Breath του Skinos κρατιέται κι άλλο, και γίνεται διπλό.
   blade: κόψιμο που φεύγει. clap: καμπανιά που τρέχει στο χώμα. pin: βροχή από βελονιές. sliver: το φεγγάρι ολόκληρο. */
const CH1 = .5, CH2 = 1.15, chStage = h => h>=CH2&&save.art?2:h>=CH1?1:0;
const CHC = {blade:['#ffffff','#ffe08a','#ff8a3c'],clap:['#ffffff','#ffd060','#c9822a'],pin:['#ffffff','#ff8a6a','#d8322f'],sliver:['#ffffff','#ece0fa','#a898d8']};
let cuts = [], tolls = [], stabs = [];
/* πόσο δυνατό είναι το ίδιο το χτύπημα */
const heavyMul = A => p.flurry?A.mul:(p.hs===2?5:2.8)*(armId()==='clap'?.86:1)*A.heavy;
function chargeStep(dt){
  p.pulse = Math.max(0,(p.pulse||0)-dt);
  if(p.hurtT>0||p.dive||p.sit||p.trap>0){ p.hold = 0; p.flurry = null; }
  if(p.plunge){ if(p.floor){ p.plunge = 0; toll(p.x,p.y,p.hs); } else if(p.pogo>0||p.wet||p.hurtT>0||p.dash>0) p.plunge = 0; else { p.vy = Math.max(p.vy,430); p.atk = Math.max(p.atk,.05); p.swing = Math.max(.12,Math.min(p.swing,.2)); } }
  if(p.flurry) flurry(dt);
  if(p.flurry) pressed.attack = false; else if(held.attack&&!p.heavy&&!(p.wind>0)&&!(armId()==='sliver'&&shards.some(s => s.o===p))){
    const h0 = p.hold||0, C = CHC[armId()]; p.hold = h0+dt; const a = chStage(h0), b = chStage(p.hold);
    if(b>a){ p.pulse = .3; sfx(b>1?'nova':'ignite',{rate:b>1?1.5:1.5,vol:b>1?.45:.6}); if(b>1) sfx('belln',{rate:1.6,vol:.4,gap:0}); bitsAt(p.x+p.face*4,p.y-15,b>1?24:14,C,b>1?130:90,30,2); }
    if(p.hold>.16&&Math.random()<dt*(b>1?70:46)){ const A = rand(0,6.28), R = rand(18,27); bits.push({x:p.x+Math.cos(A)*R,y:p.y-14+Math.sin(A)*R,vx:-Math.cos(A)*R*3.6,vy:-Math.sin(A)*R*3.6,life:.25,c:C[b?Math.random()*2|0:2],s:b>1&&Math.random()<.4?2:1,g:0,dust:1}); }
  } else { if(released.attack&&!p.sit&&chStage(p.hold||0)) unleash(chStage(p.hold)); if(!held.attack) p.hold = 0; }
}
function unleash(s){ p.hold = 0; p.hs = s; p.heavy = true; p.wdir = null; const k = armId();
  if(k==='pin'){ p.heavy = false; p.flurry = {n:s>1?9:5,t:0,D:held.up?[0,-1]:held.down&&!p.floor?[0,1]:[p.face,0],s}; pressed.attack = false; return; }
  pressed.attack = true; p.atkCd = 0; }
/* τρέχει τη στιγμή που φεύγει το δυνατό χτύπημα (σπαθί, γλωσσίδι) */
function heavyGone(){ const s = p.hs||1, k = armId(), D = p.dir; p.atk = .16; quake(s>1?7:4); sfx('slam',{rate:1.9,vol:.45}); sfx('fslash',{rate:s>1?.55:.7,gap:0}); if(D[0]) p.vx = p.face*(s>1?290:230);
  if(k==='blade') cuts.push({x:p.x+D[0]*18,y:p.y-14+D[1]*18,dx:D[0],dy:D[1],t:0,far:s>1?.42:.26,s,v:s>1?470:420,hit:p.hit});
  if(k==='clap'){ p.boom = 0; if(D[1]>0&&!p.floor) p.plunge = 1; else if(D[0]&&p.floor) p.toll = .07; } }
const toll = (x,y,s) => { quake(s>1?10:7); stop = .05; sfx('slam',{rate:1.2}); sfx('belln',{rate:s>1?.38:.5,vol:.8,gap:0}); dust(x,y,14); booms.push({x,y,t:0}); const hit = new Set(); for(const d of [-1,1]) tolls.push({x:x+d*10,y,d,t:0,far:s>1?.85:.48,s,hit}); };
function flurry(dt){ const F = p.flurry; F.t -= dt; p.hold = 0; if(F.t>0) return; if(F.n<=0){ p.flurry = null; p.atkCd = Math.max(p.atkCd,.16); if(F.D[0]&&F.s>1){ p.vx = p.face*330; } return; }
  F.n--; F.t = .062; p.dir = F.D; p.swing = .001; p.way *= -1; p.hit.clear(); p.atk = .05; p.atkCd = .1; sfx(['slash1','slash2','slash3'][Math.random()*3|0],{rate:1.35+Math.random()*.3,vol:.7,gap:0}); if(F.D[0]&&p.knock<=0) p.vx = p.face*(p.floor?70:40); if(!p.floor&&F.D[1]<=0) p.vy = Math.min(p.vy,14);
  stabs.push({x:p.x,y:p.y-14,D:F.D,f:p.face,o:rand(-9,9),a:rand(-.16,.16),t:0,w:p.way}); }
/* όσα πετάνε από το χτύπημα */
const chHit = (o,B,m,dx) => { for(const f of [...foes,...bosses]) if(!o.hit.has(f)&&!f.dead&&f.st!=='dead'&&f.st!=='sleep'&&!f.safe&&!f.ghost&&!f.gone&&meet(B,box(f))){ o.hit.add(f); fx('hard',f.x,Math.max(f.y-f.h+4,Math.min(f.y-6,o.y||f.y-f.h/2)),dx<0); wound(f,damage()*m,dx||Math.sign(f.x-p.x)||1,190); } for(const s of shots) if(s.life>0&&['glob','orb','page','ink','cres','cold','ball','bub','bee','ndl','rag','petal','rice','tear','cup','card','sun'].includes(s.k)&&meet(B,[s.x-5,s.y-5,10,10])){ s.life = 0; sfx('splat',{vol:.6}); bitsAt(s.x,s.y,6,['#ffffff','#ffe08a'],80,20,1); } };
{ const A0 = armStep; armStep = function(dt){ A0(dt);
  if(p.toll>0&&(p.toll -= dt)<=0&&p.floor) toll(p.x+p.face*34,p.y,p.hs||1);
  for(const o of cuts){ o.t += dt; const v = o.v*(1-.45*o.t/o.far); o.x += o.dx*v*dt; o.y += o.dy*v*dt; const R = o.s>1?24:17; chHit(o,o.dx?[o.x-12,o.y-R,24,R*2]:[o.x-R,o.y-12,R*2,24],o.s>1?2.2:1.3,o.dx); if(Math.random()<dt*70) bits.push({x:o.x+rand(-6,6),y:o.y+rand(-R,R),vx:-o.dx*20,vy:-o.dy*20,life:.3,c:CHC.blade[Math.random()*3|0],s:1,g:0,dust:1}); const X = o.x/TS|0, Y = o.y/TS|0; if(solid(at(X,Y))){ if(at(X,Y)===5) crackHit(X,Y); o.t = 9; if(!veilHit(X,Y)) sfx('clank',{x:o.x,y:o.y,vol:.6}); bitsAt(o.x,o.y,14,CHC.blade,130,20,2); } }
  if(cuts.length) cuts = cuts.filter(o => o.t<o.far);
  for(const o of tolls){ o.t += dt; o.x += o.d*(o.s>1?250:215)*dt; const tx = o.x/TS|0, ty = (o.y-4)/TS|0, un = at(tx,(o.y+3)/TS|0); if(solid(at(tx,ty))) veilHit(tx,ty); if(solid(at(tx,ty))||!(solid(un)||[2,6,9].includes(un))){ o.t = 9; continue; } chHit(o,[o.x-12,o.y-(o.s>1?44:32),24,o.s>1?46:34],o.s>1?2.4:1.5,o.d); if(Math.random()<dt*60) bits.push({x:o.x+rand(-7,7),y:o.y-2,vx:rand(-20,20),vy:-rand(40,150),life:rand(.25,.5),c:Math.random()<.5?ROCK[areaAt(tx,ty)].t[1]:'#ffe08a',s:rand(1,3)|0,g:420}); }
  if(tolls.length) tolls = tolls.filter(o => o.t<o.far); for(const o of stabs) o.t += dt; if(stabs.length) stabs = stabs.filter(o => o.t<.13); }; }
/* --- το θραύσμα: φεύγουν τρία μαζί στο διπλό --- */
{ const G0 = armGo; armGo = function(dt){ const n = shards.length, h = p.heavy&&armId()==='sliver', r = G0(dt); if(h&&shards.length>n){ const s = shards[shards.length-1]; s.pow = p.hs||1; if(p.hs>1) for(const a of [-.42,.42]){ const c = Math.cos(a), q = Math.sin(a); shards.push({...s,hit:new Set(),dx:s.dx*c-s.dy*q,dy:s.dx*q+s.dy*c,far:s.far*.92}); } } return r; }; }

/* ============ ΣΧΕΔΙΑ ============ */
/* το κόψιμο που φεύγει: φέτα με ραχοκοκαλιά από φως, ουρές που σκίζονται */
const cutArt = (s,f) => sprite('cut'+s+f,76,84,46,42,b => { const R = s>1?36:26, C = s>1?['#ffffff','#fff8dc','#ffe08a','#ff9a3c','#d8322f']:['#ffffff','#fff0b0','#ffc84a','#ff8a3c','#b8302a']; for(let y=-R;y<=R;y++){ const u = y/R, arc = Math.sqrt(1-u*u*.98), th = Math.pow(arc,1.5)*(s>1?17:12)*(1-f*.1), X = arc*R*.62-R*.3; for(let i=0;i<th+7;i++){ const k = i/th; if(k>1){ if((y*3+i*2+f*5)%7<2&&Math.abs(u)<.9&&(i+f)%2) b.px(X-i-2,y,C[3]); continue; } if(k>.72&&bay(i+f*3,y+60)>.72) continue; b.px(X-i,y,k<.16?C[0]:k<.36?C[1]:k<.6?C[2]:k<.84?C[3]:C[4]); } } for(let i=0;i<6;i++){ const y = (hash(i,f)*2-1)*R*.8, L = 6+hash(f,i)*14; for(let k=0;k<L;k++) if(k%3) b.px(-14-k-hash(i,3)*8,y,k<L*.4?C[2]:C[3]); } if(s>1) for(const [x,y] of [[R*.34,0],[R*.24,-R*.5],[R*.24,R*.5]]) { b.line(x-4,y,x+5,y,'#ffffff'); b.line(x,y-4,x,y+4,'#ffffff'); } });
/* καμπανιά: κύμα που σηκώνεται, με σχήμα χείλους καμπάνας, και πέτρες */
const tollArt = (s,f) => sprite('toll'+s+f,64,72,28,62,b => { const H = s>1?48:34, C = ['#ffffff','#ffe9a0','#ffc040','#c9822a','#6a431e']; for(let r=0;r<3;r++){ const L = H*(1-r*.24), o = -r*9; for(let i=0;i<=L;i++){ const u = i/L, X = o+14+Math.sin(u*2.2+f*.5)*4-u*u*15, w = (1-u)*(6-r)+1; for(let k=-w;k<=w;k+=.8){ if(r&&bay(i+f*2,k+30|0)>.9-r*.24) continue; b.px(X+k,-i,k>w*.45?C[0]:k>w*.05?C[1]:k>-w*.45?C[2]:C[3]); } } } for(let i=0;i<8;i++){ const q = (hash(i,2)+f*.25)%1, x = -20+i*6, y = -q*26*(1-q)*2.4; b.rect(x,y-2,3,3,C[4]); b.rect(x,y-2,2,1,C[3]); } for(let a=0;a<3.2;a+=.1){ const R = 11+f*2; if((a*10|0)%3) b.px(16+Math.cos(a)*R*.4,-H*.45-Math.sin(a)*R+4,C[1]); } b.rect(-18,-2,42,2,C[1]); });
const ringArt2 = (k,f,on) => sprite('chg'+k+f+on,72,72,36,36,b => { const C = CHC[k], R = on>1?21:19; for(let i=0;i<(on>1?40:26);i++){ const a = i/(on>1?40:26)*6.283+f*.13*(on>1?-1:1), w = Math.sin(i*1.3+f*.8)*1.6; if((i+f)%(on>1?5:3)===0) continue; b.px(Math.cos(a)*(R+w),Math.sin(a)*(R+w),C[i%3===0?0:1]); if(on>1) b.px(Math.cos(a)*(R-4-w),Math.sin(a)*(R-4-w),C[2]); } for(let i=0;i<(on>1?4:3);i++){ const a = f*.26+i*6.283/(on>1?4:3); for(let q=0;q<9;q++) b.px(Math.cos(a-q*.07)*(R+2),Math.sin(a-q*.07)*(R+2),C[q<3?0:q<6?1:2]); const X = Math.cos(a)*(R+2), Y = Math.sin(a)*(R+2); b.rect(X-1,Y-1,3,3,C[0]); } });
function chargeDraw(){ for(const o of cuts){ const q = o.t/o.far; g.save(); g.globalAlpha = q>.7?(1-q)/.3:1; g.translate(Math.round(o.x),Math.round(o.y)); if(o.dy) g.rotate(o.dy*Math.PI/2); else if(o.dx<0) g.scale(-1,1); g.drawImage(cutArt(o.s,Math.floor(o.t*24)%5),-46,-42); g.restore(); lamp(o.x,o.y,o.s>1?90:66,[255,220,140]); }
  for(const o of tolls){ const q = o.t/o.far; g.globalAlpha = q>.7?(1-q)/.3:1; blit(tollArt(o.s,Math.floor(o.t*20)%4),o.x,o.y+1,28,62,o.d<0); g.globalAlpha = 1; lamp(o.x,o.y-14,70,[255,210,120]); }
  for(const o of stabs){ const f = Math.min(4,Math.floor(o.t/.026)); g.save(); g.translate(Math.round(o.x),Math.round(o.y)); if(o.D[1]) g.rotate(o.D[1]*Math.PI/2); else if(o.f<0) g.scale(-1,1); g.translate(0,Math.round(o.o)); g.rotate(o.a); g.drawImage(thrustSprite(f,o.w,false,true),-20,-20); g.restore(); lamp(o.x+o.D[0]*44,o.y+o.D[1]*40,50,[255,170,150]); }
  if(!dead&&p.swing<=0&&(p.hold||0)>.16){ const s = chStage(p.hold), k = armId(), C = CHC[k]; if(s){ g.globalAlpha = .9; blit(ringArt2(k,Math.floor(t*20)%48,s),p.x,p.y-13,36,36); g.globalAlpha = 1; lamp(p.x,p.y-13,s>1?96:70,k==='sliver'?[210,200,255]:[255,200,120]); } else { const u = p.hold/CH1, n = 12; for(let i=0;i<n;i++){ const a = i/n*6.283+t*3, R = 34-u*14; g.fillStyle = C[i%3]; g.fillRect(Math.round(p.x+Math.cos(a)*R),Math.round(p.y-13+Math.sin(a)*R),1+(u>.6&&i%2),1); } } }
  if(p.pulse>0){ const q = 1-p.pulse/.3, R = 12+q*30, C = CHC[armId()]; for(let i=0;i<48;i++){ const a = i/48*6.283; if(hash(i,7)<q*.9) continue; g.fillStyle = C[i%3?1:0]; g.fillRect(Math.round(p.x+Math.cos(a)*R),Math.round(p.y-13+Math.sin(a)*R),q<.4?2:1,q<.4?2:1); } } }
{ const F0 = armFx; armFx = function(){ F0(); chargeDraw(); }; }
