/* ============ ΜΕΓΑΛΕΣ ΣΤΙΓΜΕΣ: σκηνές γνωριμίας, καταδίωξη, πλημμύρα, γέφυρα ============ */
/* --- νέοι χώροι --- */
const put_ = (x,y,w,h,v=0) => { for(let j=y;j<y+h;j++) for(let i=x;i<x+w;i++) map[j*MW+i] = v; }, zone_ = (x,y,w,h,z) => { for(let j=y;j<y+h;j++) for(let i=x;i<x+w;i++) zone[j*MW+i] = z; };
/* 1. Κάτω από την Υπονύχτα: ο διάδρομος αυτού που περιμένει να πληρωθεί */
const RUN = {x0:262,x1:372,top:194,F:204,go:281,end:357};
put_(262,186,4,8); put_(262,194,111,10); put_(262,190,3,1,2); put_(262,198,4,1,2);
{ const pit = (x,w) => { put_(x,204,w,3); put_(x,206,w,1,3); }, up = (x,w,h) => put_(x,204-h,w,h,1);
  pit(288,3); up(295,4,2); pit(301,3); up(308,3,1); up(311,3,3); pit(316,5); put_(327,194,3,7,1); up(332,2,2); pit(336,7); put_(339,204,2,1,6); up(347,3,2); pit(352,3); }
put_(362,187,4,8); for(const y of [191,195,199]) put_(362,y,4,1,2);
/* 2. Κυψέλη: ο πύργος που ξεχείλισε */
const CELL = {x0:447,x1:465,top:71,F:114}; put_(466,106,10,4); put_(447,71,19,43); put_(466,106,10,1,1); put_(466,107,10,3);
for(const [x,y,w] of [[458,110,4],[449,107,5],[458,103,5],[450,99,4],[459,95,4],[452,91,4],[447,87,4],[455,84,3],[462,81,4],[453,78,5]]) put_(x,y,w,1,2); put_(447,95,3,1,1); put_(463,99,3,1,1); put_(463,88,3,1,1); zone_(445,68,32,48,9);
/* 3. Στέμμα: η γέφυρα των προσκυνητών */
const SPAN = {x0:247,x1:322,y:12,go:251}; put_(240,8,7,4); put_(247,3,76,16); put_(247,18,76,1,3); put_(323,5,11,7);
for(const [x,w,y] of [[247,12,12],[262,7,12],[274,6,11],[283,8,12],[295,5,11],[303,4,10],[310,5,12],[319,4,12]]) put_(x,y,w,1,6); put_(329,12,3,12);
Object.assign(GATES,{owing:{x:362,y:186,w:4,h:1,open:0},span:{x:329,y:12,w:3,h:1,open:0}});
const momentGates = () => { setGate('owing',!save.m_run); setGate('span',!save.m_span); };
ITEMS.push({id:'h14',x:368,y:204},{id:'k22',x:455,y:77},{id:'k23',x:326,y:12}); HEARTS.push('h14');
{ const i = JARS.findIndex(([x,y]) => x===263&&y===186); if(i>=0) JARS[i] = [286,182]; }
CHARMS.k22 = ['Queen’s Spoon','Healing comes quicker to those who have nearly drowned in something sweet.']; ICON.k22 = b => { b.line(-7,7,3,-3,'#8a5210',2); b.ell(4,-4,4.4,5,'#f0a830'); b.ell(3,-5,2,2.4,'#ffe08a'); b.line(4,1,4,6,'#ffc84a',2); b.px(4,8,'#ffe08a'); };
CHARMS.k23 = ['Courier’s Insole','The ground waits a moment before it notices you’ve gone.']; ICON.k23 = b => { b.poly([[-5,-7],[2,-7],[2,2],[8,4],[8,7],[-5,7]],'#8a5a3a'); b.poly([[-5,-7],[-2,-7],[-2,6],[-5,7]],'#c99a5e'); b.rect(-6,5,15,3,'#40302a'); b.poly([[-5,-2],[-12,-7],[-9,1]],'#ffffff'); b.poly([[-5,1],[-11,-1],[-8,4]],'#d8c9f0'); };
STONES.push({x:267,y:204,s:['NO RUNNING, said the sign.','So it learned what running looks like.']},{x:472,y:110,s:['Cell 0. Do not open.','We kept making it. Nobody told us to stop. Nobody could. There’s a lot of it.']},{x:244,y:12,s:['They used to cross in their thousands, with casserole dishes.','The bridge asked for one thing: one at a time, please.']});

/* --- σκηνές: η κάμερα φεύγει, μπαίνουν οι δύο λωρίδες, και μετά ο έλεγχος γυρίζει σε σένα --- */
let scene = null, barK = 0;
function play_(o){ letGo(); $('area').classList.remove('on'); scene = {t:0,i:0,...o}; p.vx = 0; }
function sceneStep(dt){ const S = scene; S.t += dt; t += dt; effects(dt); for(const f of fxs) f.t += dt; fxs = fxs.filter(f => f.t*FX[f.n].fps<FX[f.n].n); shake = Math.max(shake-dt*22,0); fade = Math.max(fade-dt*1.6,0);
  while(S.on&&S.i<S.on.length&&S.t>=S.on[S.i][0]) S.on[S.i++][1](); if(S.each) S.each(dt); const k = 1-Math.exp(-6*dt), c = typeof S.cam==='function'?S.cam():S.cam; cam.x += (c[0]-cam.x)*k; cam.y += (c[1]-cam.y)*k;
  if(S.t>S.T||S.t>.45&&(pressed.jump||pressed.attack||pressed.dash)){ while(S.on&&S.i<S.on.length) S.on[S.i++][1](true); scene = null; $('plate').classList.remove('on'); S.end?.(); } clearKeys(); }
function sceneBars(){ barK = toward(barK,scene?1:0,.09); if(barK<=0) return; const e = 1-(1-barK)**3, h = Math.round(cv.width/Z*.0+VH*.12*e)*Z; G.fillStyle = '#05060b'; G.fillRect(0,0,cv.width,h); G.fillRect(0,VH*Z-h,cv.width,h); G.fillStyle = '#b07a30'; G.fillRect(0,h,cv.width,Z); G.fillRect(0,VH*Z-h-Z,cv.width,Z); }
const EPI = {boss:'Gloves. Hairnet. Permit.',queen:'She is off bread. It’s day four.',priest:'He’s just going to warm it up.',wolf:'He had a salad for lunch. He is not himself.',gears:'Neither of them will be the one to stop.',owl:'You are missing a form.',captain:'Not one step until he gets his biscuits.',angler:'He’ll be out in a minute.',keeper:'Quiet, now. He’s in a meeting.',shade:'Hers comes out softer.',eater:'He says he’s already eaten.',tailor:'One more row, and then they’ll stop.'};
function plate(a,b){ $('plate').firstElementChild.textContent = a; $('plate').lastElementChild.textContent = b||''; $('plate').classList.remove('on'); void $('plate').offsetWidth; $('plate').classList.add('on'); }
function bossIntro(d){ if(d.id==='morrow') return morrowIntro(d); const L = bosses.filter(b => b.def===d); if(rush||!L.length) return title(d.name); if(save['met_'+d.id]) return title(d.name); save['met_'+d.id] = true; store(); for(const b of L){ b.dark = 1; b.vx = 0; if(flying.has(b.kind)&&b.kind!=='angler'){ b.iy = b.y; b.y = Math.min(b.F-60,b.y)-0; } b.dir = facing(b); }
  const c = L.reduce((a,b) => a+b.x,0)/L.length, y = Math.min(L[0].y,L[0].F)-30; SND.music(null,.3);
  play_({T:3.1,cam:[c,Math.min(y,d.room[3]*TS-VH*.22)],on:[[.75,q => { if(!q){ quake(3); sfx('rumble',{vol:.5}); } }],[1.15,q => { for(const b of L){ b.dark = 0; b.flash = .16; b.wake = .5; if(!q) bitsAt(b.x,b.y-b.h/2,34,[...BPAL[b.kind],'#ffffff'],230,90,3); } if(!q){ quake(10); sfx('roar',{rate:{guard:1,queen:1.2,priest:1.5,wolf:1.4,gear:1.1,owl:1.3,shade:1.7,eater:.75,keeper:.8,tailor:.55}[d.kind]}); fx('crit',c,y+26); plate(d.name,EPI[d.id]); } SND.music(d.music,.2); }]],
    each(dt){ for(const b of L){ b.flash = Math.max(0,b.flash-dt); if(scene&&scene.t>1.15){ b.wake = Math.max(0,(b.wake||0)-dt); } } },end(){ for(const b of L){ b.dark = 0; b.tm = 0; b.wake = 0; } } }); }
/* πριν ξυπνήσει είναι μια μαύρη φιγούρα με φως από πίσω */
function darkDraw(b,S,ox,oy,flip){ if(!b.dark){ b.dc = null; return false; } if(!b.dc){ const c = mk(S.width,S.height), z = c.getContext('2d'); z.drawImage(S,0,0); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#07060d'; z.fillRect(0,0,c.width,c.height); b.dc = c; } const k = scene?Math.min(1,scene.t/.9):0; lamp(b.x,b.y-b.h*.6,Math.round(60+k*50),[255,120,90]); g.globalAlpha = .5*k; g.globalCompositeOperation = 'lighter'; g.drawImage(lightStamp(100,WARM),Math.round(b.x)-100,Math.round(b.y-b.h*.6)-100); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; blit(b.dc,b.x+(k>.8?rand(-1,1):0),b.y,ox,oy,flip); return true; }

/* --- κοινά --- */
let act = null; const inBox = (x0,x1,y0,y1) => p.x>x0*TS&&p.x<x1*TS&&p.y>y0*TS&&p.y<=y1*TS;
function momentReset(){ act = null; scene = null; barK = 0; $('plate').classList.remove('on'); for(let x=SPAN.x0;x<=SPAN.x1;x++) for(const y of [10,11,12]) if(spanWas.has(x+y*MW)) map[x+y*MW] = 6; momentGates(); }
const spanWas = new Set(); for(let x=SPAN.x0;x<=SPAN.x1;x++) for(const y of [10,11,12]) if(map[x+y*MW]===6) spanWas.add(x+y*MW);
const prize = (key,name) => { save[key] = true; store(); momentGates(); sfx('quest'); title(name); act = null; };
function momentStep(dt){
  if(rush||dead) return;
  if(!act&&!fight){
    if(!save.m_run&&inBox(RUN.go,RUN.end-10,RUN.top,RUN.F+3)){ act = {k:'run',x:RUN.x0*TS-30,v:0,t:0,go:!!save.ms_run}; const start = () => { act.go = true; act.x = Math.max(act.x,p.x-190); }; if(save.ms_run){ act.x = p.x-190; sfx('roar',{rate:.6}); quake(6); } else { save.ms_run = true; act.x = (RUN.x0+3)*TS; play_({T:2.5,cam:[(RUN.x0+8)*TS,(RUN.F-4)*TS],on:[[.5,() => { sfx('rumble'); quake(5); }],[1.05,q => { act.open = 1; if(!q){ sfx('roar',{rate:.5}); quake(12); plate('Seconds','You didn’t say stop.'); } }]],end:start}); } }
    else if(!save.m_cell&&inBox(CELL.x0,CELL.x1+1,80,111)&&p.floor){ act = {k:'cell',y:CELL.F*TS+20,t:0,go:!!save.ms_cell}; if(!save.ms_cell){ save.ms_cell = true; play_({T:2.3,cam:[456*TS,(CELL.F-4)*TS],on:[[.35,() => { sfx('crack'); quake(4); }],[.85,q => { act.go = true; if(!q){ sfx('splash',{rate:.5}); sfx('rumble',{gap:0}); quake(10); plate('The Overflow','Nobody told them to stop.'); bitsAt(456*TS,(CELL.F-1)*TS,60,['#ffe08a','#f0a830','#c9822a'],260,190,5); } }]],each(dt){ if(act&&act.go) act.y = Math.max((CELL.F-1.4)*TS,act.y-60*dt); }}); } }
    else if(!save.m_span&&p.x>SPAN.go*TS&&p.x<SPAN.x1*TS&&p.y<=SPAN.y*TS+2&&p.floor){ act = {k:'span',x:SPAN.x0*TS-10,t:0,go:!!save.ms_span}; if(!save.ms_span){ save.ms_span = true; play_({T:1.9,cam:[(SPAN.x0+4)*TS,(SPAN.y-2)*TS],on:[[.3,() => { sfx('crack'); quake(3); }],[.7,q => { act.go = true; if(!q){ sfx('wall'); quake(8); plate('The Casserole Bridge','It held for as long as it was needed.'); } }]],end(){ act.go = true; }}); } else { sfx('wall'); quake(6); } }
    if(act) SND.music('boss2',.3); }
  if(!act) return; act.t += dt;
  if(act.k==='run'&&act.go){ const d = p.x-act.x, v = d>175?172:d>118?143:d>64?124:106; act.v = toward(act.v,v,260*dt); act.x += act.v*dt; if(Math.random()<dt*7) quake(1.6); if(Math.random()<dt*2.4) sfx('stomp',{rate:.55,vol:.7});
    for(let i=0;i<2;i++) if(Math.random()<dt*40){ const y = rand(RUN.top,RUN.F)*TS, x = act.x+rand(60,190); bits.push({x,y,vx:-rand(120,260),vy:((RUN.F-5)*TS-y)*1.2,life:.5,c:Math.random()<.5?'#e070a8':'#752f5a',s:2,g:0,dust:1}); }
    if(!inBox(RUN.x0-1,RUN.x1+1,RUN.top-1,RUN.F+3)){ act = null; return; }
    if(p.x>RUN.end*TS){ act.done = (act.done||0)+dt; act.go = false; act.x = Math.min(act.x,(RUN.end-3)*TS); act.end = 1; sfx('howl',{rate:.5}); quake(9); lanternLit = t; } 
    else if(d<16){ if(p.inv<=0) hurt(1); if(!dead){ fade = 1; p.x = (RUN.x0+5)*TS; p.y = RUN.F*TS; p.vx = p.vy = 0; p.safe = [p.x,p.y]; p.inv = 1.2; snap(); act = null; } } }
  else if(act.k==='run'&&act.end){ act.done += dt; act.x -= 150*dt*Math.min(1,act.done); if(act.done>1.4) prize('m_run','It turned back'); }
  else if(act.k==='cell'&&act.go){ const d = act.y-p.y, v = act.full?-190:act.t<2?14:Math.max(30,Math.min(80,d*.52)); act.y -= v*dt; if(!act.full) act.y = Math.max(act.y,81.6*TS); if(Math.random()<dt*16) bits.push({x:rand(CELL.x0,CELL.x1+1)*TS,y:act.y+rand(0,20),vx:0,vy:-rand(20,46),life:.6,c:'#ffe08a',s:rand(1,4)|0,g:-10,dust:1}); if(Math.random()<dt*1.4) sfx('bubble',{rate:.5,vol:.5});
    if(!act.full){ if(!inBox(CELL.x0-1,CELL.x1+12,CELL.top-2,CELL.F+3)){ act = null; return; } if(p.y>act.y+5){ hurt(0); if(!dead){ p.vy = -455; p.floor = false; p.air = jumps(); p.airDash = true; p.knock = 0; sfx('splat'); bitsAt(p.x,act.y,20,['#ffe08a','#f0a830','#ffffff'],150,120,4); } } if(save.k22||p.y<79*TS&&p.floor&&act.y<96*TS){ act.full = 1; sfx('gate',{rate:.7}); quake(5); } }
    else if(act.y>(CELL.F+2)*TS) prize('m_cell','It has stopped'); }
  else if(act.k==='span'&&act.go){ const d = p.x-act.x; act.x += (d>190?176:d>90?137:115)*dt; const x = act.x/TS|0; for(const y of [10,11,12]) if(at(x,y)===6){ map[x+y*MW] = 0; planks.delete(x+y*MW); (act.f ??= []).push({x:x*TS,y:y*TS,vy:0,r:rand(-3,3),t:0}); sfx('crack',{vol:.5,rate:rand(1.1,1.6),gap:.06}); if(Math.random()<.4) quake(2.4); bitsAt(x*TS+8,y*TS+3,6,['#c99a5e','#6a4c3c','#d8c9f0'],70,20,3); }
    if(p.x>(SPAN.x1+1)*TS&&p.floor){ sfx('crash',{rate:.6}); quake(12); prize('m_span','Nothing left behind'); for(const i of spanWas) map[i] = 0; spanBack = 4; }
    else if(p.x<SPAN.x0*TS&&p.floor){ act = null; for(const i of spanWas) map[i] = 6; } }
  if(act?.f){ for(const o of act.f){ o.t += dt; o.vy += 620*dt; o.y += o.vy*dt; } act.f = act.f.filter(o => o.t<1.4); }
}
let lanternLit = -9, spanBack = 0;
const momentTick = dt => { if(spanBack>0&&(spanBack -= dt)<=0) for(const i of spanWas) map[i] = 6; momentStep(dt); };

/* --- σχέδια --- */
const mawArt = f => sprite('maw'+f,120,208,30,104,b => { const op = [9,15,21,15][f];
  for(let y=-100;y<=100;y++){ const e = 34+Math.sin(y*.11+f*1.5)*5+Math.sin(y*.29)*3-Math.max(0,1-Math.abs(y)/(52+op))*(26+op*.6); for(let x=-30;x<e;x++){ const d = e-x, B = bay(x+40,y+110); b.px(x,y,d<2?'#ff8ac0':d<4?'#e070a8':d<9?'#752f5a':d<18?(B>.5?'#4a1c3a':'#752f5a'):d<34?(B>.6?'#2a1022':'#4a1c3a'):'#0a040c'); } }
  /* δόντια πάνω κάτω, και άλλη μια σειρά μέσα */
  for(const s of [-1,1]) for(let i=0;i<6;i++){ const y = s*(op+10+i*8), x = 6+i*5.4, L = 19-i*1.6; b.poly([[x-7,y-s*3],[x+9,y+s*5],[x+7+L*.75,y-s*L*.75]],'#f6eeff'); b.line(x-5,y-s*2,x+6+L*.72,y-s*L*.72,'#ffffff'); b.line(x+8,y+s*4,x+7+L*.72,y-s*L*.7,'#b88ab0'); } for(const s of [-1,1]) for(let i=0;i<4;i++){ const y = s*(op+4+i*6); b.poly([[-18+i*4,y],[-10+i*4,y+s*4],[-6+i*5,y-s*7]],'#c9a0c8'); }
  for(const [x,y,r,o] of [[22,-60,7,0],[10,-78,5,1],[30,-84,4,2],[24,62,6,3],[8,80,5,4],[30,88,3.4,5],[-4,-58,4,6],[-2,64,4,7]]){ b.ell(x,y,r+1.6,r+1.4,'#140812'); if((f+o)%5===4) b.line(x-r,y,x+r,y,'#ff8ac0',2); else { b.ell(x,y,r,r,'#fff3f8'); b.ell(x+r*.35,y,r*.55,r*.62,'#ff2a5a'); b.ell(x+r*.45,y,r*.24,r*.42,'#140812'); b.px(x-1,y-r*.5,'#ffffff'); } } });
const fallPlank = () => sprite('plankf',18,12,1,1,b=>{ b.rect(0,0,16,5,'#8a5a3a'); b.rect(0,0,16,1,'#e8b878'); b.rect(0,4,16,1,'#44302c'); b.rect(7,0,1,5,'#2a1c20'); b.line(2,5,1,8,'#a4886a'); b.line(13,5,14,8,'#a4886a'); });
const waxLamp = on => sprite('endlamp'+on,40,72,20,68,b => { b.rect(-2,-50,5,50,'#4b4f55'); b.rect(-1,-50,1,50,'#8b8f86'); b.rect(-7,-3,15,3,'#8b8f86'); b.poly([[-9,-52],[9,-52],[7,-66],[-7,-66]],on?'#ffc84a':'#22202c'); if(on){ b.ell(0,-59,5,5,'#fff3c0'); b.ell(0,-58,2.6,3.4,'#ffffff'); } b.rect(-10,-53,21,3,'#8b8f86'); b.rect(-8,-68,17,3,'#8b8f86'); for(const x of [-8,0,8]) b.line(x,-52,x*.8,-66,'#4b4f55'); });
function momentDraw(cx,cy,vis){
  if(vis((RUN.end+1)*TS,RUN.F*TS)){ const on = save.m_run||t-lanternLit<9&&lanternLit>0; blit(waxLamp(on),(RUN.end+1)*TS,RUN.F*TS,20,68); lamp((RUN.end+1)*TS,RUN.F*TS-59,on?130:30,WARM); }
  if(act?.f) for(const o of act.f){ g.save(); g.translate(Math.round(o.x+8),Math.round(o.y+3)); g.rotate(Math.round(o.r*o.t*4)/4); g.drawImage(fallPlank(),-9,-3); g.restore(); }
  if(vis(SPAN.x0*TS,SPAN.y*TS,1300)&&cy<20*TS){ for(let i=0;i<12;i++){ const X = (SPAN.x0+i*7)*TS; if(!vis(X,SPAN.y*TS,40)) continue; const has6 = at(SPAN.x0+i*7,12)===6||at(SPAN.x0+i*7,11)===6||at(SPAN.x0+i*7,10)===6; if(!has6) continue; const y = [12,11,10].find(q => at(SPAN.x0+i*7,q)===6)*TS; blit(sprite('spanpost',20,52,10,46,b => { b.rect(-2,-40,4,40,'#6a4c3c'); b.rect(-2,-40,1,40,'#a4886a'); b.rect(-4,-42,8,3,'#8a5a3a'); b.poly([[2,-38],[9,-36],[8,-28],[2,-30]],'#d8322f'); b.poly([[2,-38],[9,-36],[9,-34],[2,-35]],'#ff8a6a'); }),X,y,10,46); } }
}
/* πάνω απ' όλα: μέλι και στόμα */
function momentFront(cx,cy){
  if(act?.k==='cell'){ const Y = Math.round(act.y), x0 = CELL.x0*TS, w = (CELL.x1-CELL.x0+1)*TS, H = (CELL.F+1)*TS-Y; if(H>0&&Y<cy+VH+10){ g.fillStyle = '#c9822a'; g.globalAlpha = .9; g.fillRect(x0,Y+4,w,H); if(Y<110*TS) g.fillRect(x0+w,Math.max(Y+4,107*TS),10*TS,110*TS-Math.max(Y+4,107*TS)); g.globalAlpha = 1; const top = Math.max(Y+10,cy); for(let y=top-(top-Y)%14;y<Math.min(cy+VH,Y+H);y+=14) for(let i=0;i<19;i++){ const q = hash(i,(y-Y)/14|0); if(q>.72){ g.fillStyle = '#f0a830'; g.fillRect(x0+i*16+((t*6+q*30)%12|0),y,6,3); } else if(q<.16){ g.fillStyle = '#8a5210'; g.fillRect(x0+i*16,y,10,5); } }
      for(let x=0;x<w;x+=2){ const h = Math.round(Math.sin(x*.07+t*3)*2.4+Math.sin(x*.19-t*2.1)*1.6); g.fillStyle = '#f0a830'; g.fillRect(x0+x,Y+h,2,9); g.fillStyle = '#ffe08a'; g.fillRect(x0+x,Y+h,2,3); g.fillStyle = '#fffbe0'; g.fillRect(x0+x,Y+h,2,1); } for(let i=0;i<7;i++){ const a = (t*.7+i*.37)%1, r = Math.round(2+a*4), x = x0+hash(i,Math.floor(t*.7+i*.37))*w; g.fillStyle = '#ffe08a'; g.fillRect(x-r|0,Y-r*.6|0,r*2,Math.max(1,r|0)); g.fillStyle = '#ffffff'; g.fillRect(x-r+1|0,Y-r*.6|0,2,1); } lamp(p.x,Y,90,[255,190,80]); lamp(x0+40,Y,70,[255,190,80]); lamp(x0+w-40,Y,70,[255,190,80]); }
    for(let i=0;i<9;i++){ const X = x0+20+i*33, L = 10+((t*30+i*47)%90); g.fillStyle = '#f0a830'; g.fillRect(X,CELL.top*TS,2,L|0); g.fillStyle = '#ffe08a'; g.fillRect(X-1,CELL.top*TS+L|0,4,4); } }
  if(act?.k==='run'){ const X = Math.round(act.x), mid = (RUN.top+RUN.F)/2*TS+Math.round(Math.sin(t*7)*2), f = act.go||act.open?Math.floor(t*(act.go?11:6))%4:0; g.save(); g.beginPath(); g.rect(cx-20,(RUN.top-8)*TS,VW+40,(RUN.F-RUN.top+11)*TS); g.clip(); g.fillStyle = '#0a040c'; g.fillRect(cx-20,(RUN.top-8)*TS,Math.max(0,X-26-cx+20),(RUN.F-RUN.top+12)*TS); g.drawImage(mawArt(f),X-30,mid-104); for(let i=0;i<7;i++){ const y = (RUN.top+1+i*1.5)*TS, L = 26+Math.sin(t*6+i*1.7)*18; g.fillStyle = i&1?'#752f5a':'#4a1c3a'; for(let k=0;k<L;k+=3) g.fillRect(X+24+k,Math.round(y+Math.sin(k*.14+t*8+i)*5),4,3); } g.restore(); lamp(X+30,mid,130,[255,110,170]); }
}
const momentOn = () => !!act;
