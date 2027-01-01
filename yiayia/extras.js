/* ============ ΑΕΡΑΣ, ΣΑΝΙΔΕΣ, ΑΝΕΛΚΥΣΤΗΡΕΣ, ΚΥΝΗΓΙ, ΔΑΣΚΑΛΟΣ, ΔΕΥΤΕΡΗ ΝΥΧΤΑ ============ */
/* ρεύματα: [x,y,πλάτος,ύψος] σε πλακίδια. Σε σηκώνουν όσο είσαι μέσα */
const WIND = [[477,22,4,38],[501,24,4,36],[572,12,4,30],[199,24,4,14],[346,150,4,20]];
/* ανελκυστήρες: [x, από y, μέχρι y, πλάτος, ταχύτητα] */
const LIFTS = [[372,147,74,4,46],[252,127,114,3,34],[524,71,56,3,30]].map(l => ({x:l[0]*TS,a:l[1]*TS,b:l[2]*TS,w:l[3]*TS,v:l[4],y:l[1]*TS,d:-1,wait:0}));
const planks = new Map();
function extrasStep(dt){
  /* αέρας */
  p.inWind = false; for(const [x,y,w,h] of WIND) if(p.x>x*TS&&p.x<(x+w)*TS&&p.y>y*TS&&p.y-10<(y+h)*TS&&p.dash<=0){ p.inWind = true; p.vy = Math.max(p.vy-(p.vy>-60?1750:1150)*dt,-215); p.airDash = true; if(!p.windy){ p.windy = 1; sfx('wing',{rate:.6,vol:.6}); } } if(!p.inWind) p.windy = 0;
  /* σανίδες που σπάνε όταν τις πατήσεις */
  if(p.floor && p.on===6){ const ty = Math.round(p.y/TS); for(const tx of [Math.floor((p.x-4)/TS),Math.floor((p.x+4)/TS)]) if(at(tx,ty)===6 && !planks.has(tx+ty*MW)){ planks.set(tx+ty*MW,{tx,ty,t:0}); sfx('crack',{vol:.5,rate:1.4,gap:.12}); } }
  for(const [k,o] of planks){ const was = o.t; o.t += dt; if(was<.42&&o.t>=.42){ map[k] = 0; sfx('wall',{x:o.tx*TS,y:o.ty*TS,vol:.45,rate:1.6,gap:.08}); bitsAt(o.tx*TS+8,o.ty*TS+3,9,['#c99a5e','#6a4c3c','#44302c'],70,10,3); } if(o.t>2.6 && !meet(box(p),[o.tx*TS,o.ty*TS-2,16,10])){ map[k] = 6; planks.delete(k); } }
  /* ανελκυστήρες */
  for(const l of LIFTS){ const y0 = l.y; if(l.wait>0) l.wait -= dt; else { l.y += l.d*l.v*dt; if(l.d<0&&l.y<=l.b||l.d>0&&l.y>=l.a){ l.y = l.d<0?l.b:l.a; l.d *= -1; l.wait = 1.3; } } l.dy = l.y-y0;
    if(p.x+p.w/2>l.x && p.x-p.w/2<l.x+l.w && p.vy>=0 && p.dropT<=0 && p.y>=l.y-5+Math.min(0,l.dy) && (p.py??p.y)<=y0+3){ p.y = l.y; p.vy = 0; /* σκόνη μόνο όταν πατάς πάνω του, όχι όσο σε κουβαλάει */ if(!p.floor&&!l.ride) dust(p.x,p.y,3); p.carried = l.ride?1:0; l.ride = 1; p.floor = true; p.on = 9; } else l.ride = 0; }
  titanRide(); p.py = p.y;
}
function extrasDraw(cx,cy){
  for(const [x,y,w,h] of WIND){ if((x+w)*TS<cx||x*TS>cx+VW||(y+h)*TS<cy||y*TS>cy+VH) continue; for(let i=0;i<w*7;i++){ const H=h*TS, X=x*TS+hash(i,x)*w*TS+Math.sin(t*2+i)*2, Y=y*TS+H-((t*(130+hash(i,y)*120)+hash(i,3)*H)%H), L=6+hash(i,9)*14|0; g.globalAlpha=.3+.4*hash(i,4); g.fillStyle='#ffffff'; g.fillRect(Math.round(X),Math.round(Y),1+(i%4===0),L+4); if(i%9===0){ g.globalAlpha=.9; g.fillStyle='#c99a5e'; g.fillRect(Math.round(X)+(Math.floor(t*9+i)%3),Math.round(Y),3,2); } } g.globalAlpha=1; }
  planksDraw(cx,cy);
  for(const l of LIFTS){ if(l.x+l.w<cx||l.x>cx+VW||l.a<cy-20||l.b>cy+VH+20) continue; liftDraw(l,cx,cy); }
}
/* --- Κυνήγι: πέντε σπάνια θηρία, εμφανίζονται αφού πάρεις τη ζώνη της Ιππολύτης --- */
SHELL.push(['#fffbe0','#ffc84a','#b8762a']);
const GOLD = 9, HUNT = [
  {id:'e1',k:'ram',x:36,y:76,name:'Bowl the Breaker'},{id:'e2',k:'shield',x:292,y:68,name:'The Last of the Lunch Shift'},{id:'e3',k:'hopper',x:84,y:134,name:'Madam Springheel'},{id:'e4',k:'crow',x:300,y:26,name:'She Who Remembers What You Said'},{id:'e5',k:'sailor',x:556,y:42,name:'The Captain’s Brother-in-Law'},{id:'e6',k:'lurk',x:345,y:186,name:'Two Eyes Too Many'}
];
function spawnHunt(){ if(!save.r_ippo) return; for(const h of HUNT) if(!save[h.id]) foes.push(newFoe(h.k,h.x*TS+8,h.y*TS,{hunt:h,area:GOLD,hp:HP[h.k]+16,seed:3})); }
function huntDead(f){ const h = f.hunt; save[h.id] = true; store(); sfx('quest'); slowmo = .5; bitsAt(f.x,f.y-10,50,['#fffbe0','#ffc84a','#ff8a3c'],220,90,4); title(h.name); if(HUNT.every(o => save[o.id])){ save.k12 = true; store(); setTimeout(() => { title(CHARMS.k12[0]); sfx('item'); },2600); } }
CHARMS.k12 = ['Golden Tooth','Not gold. A crumb of moon, with somebody’s bite in it. He really did think it was a cheese.'];
ICON.k12 = b => { b.poly([[-4,-7],[4,-7],[5,0],[0,8],[-3,1]],'#ffc84a'); b.line(-3,-6,-2,1,'#fffbe0'); };
const ippo0 = DIALOG.ippo;
DIALOG.ippo = n => { const c = HUNT.filter(h => save[h.id]).length; if(!save.r_ippo) return ippo0(n); if(c===6) return ['All six. I went looking for the first one and found my pension instead.','Keep the tooth. It’s from the night itself, I think. He bit down, and that’s what broke off.']; if(!save.t_hunt){ save.t_hunt = true; return ['There are six I never wrote down. They glow. When he bit the moon, crumbs fell, and they ate them. They’ve been unbearable since.','One bangs its bowl against things, near the olives. Another shouts up high, and calls you by your name. Your full name.','I’m not telling you to find them. I’m telling you I didn’t.']; } return [c?`${['','One','Two','Three','Four','Five'][c]}. I can see it under your nails. That isn’t gold dust.`:'The golden ones don’t hide. It’s only that nobody comes back to say where they were.','One of them wore a uniform. I thought he was waving to me.']; };
/* --- Δάσκαλος: η βαριά σπαθιά --- */
NPCS.push({id:'skinos',x:33,y:25}); WHO.skinos = ['Barba-Skinos',3,.75];
NPCART.skinos = (b,t) => { const s=Math.round(Math.sin(t*1.1)); for(const x of [-5,4]){ b.line(x,-10,x-3,-5,'#4f7468',2); b.line(x-3,-5,x,0,'#4f7468',2); } b.poly([[-8,-10],[-13,-22+s],[-7,-30+s],[4,-30+s],[8,-18+s],[6,-9]],'#8a6428'); b.poly([[-4,-29+s],[4,-29+s],[4,-10],[-3,-10]],'#c99a3a'); b.poly([[-5,-36+s],[0,-42+s],[8,-40+s],[10,-34+s],[4,-30+s],[-2,-31+s]],'#4f7468'); b.ell(6,-38+s,3,3,'#8fb0a0'); b.rect(6,-39+s,2,2,'#1a1420'); b.line(1,-41+s,-6,-50+s,'#8fb0a0'); b.line(4,-41+s,3,-52+s,'#8fb0a0'); b.line(3,-31+s,1,-22+s,'#d9dccb',2); b.line(5,-24+s,12,-20+s,'#4f7468',2); b.line(12,-20+s,16,-30+s,'#8fb0a0',2); b.line(16,-30+s,21,-20+s,'#d9dccb'); b.poly([[-14,-44+s],[2,-49+s],[16,-43+s],[1,-41+s]],'#c99a5e'); };
DIALOG.skinos = n => { const c = count(['boss','queen','priest','wolf','gears','owl','shade','captain','angler','keeper','tailor']);
  if(save.art) return ['Stop running after them with it. Let them come to the fork.','I’ve been cutting the same grass for a hundred years. The grass is winning.'];
  if(c>=4) return {lines:['You stand differently. Four gods have been fed, and you told no one. All the others told everyone. One of them had cards printed.','Look at the grass. I don’t cut when I’m ready. I cut when it is.','Hold it up. Higher. Wait. Let them think about what they’ve done. And then.'],end:() => { save.art = true; store(); p.hp = maxHp(); giveTo('art','The Long Wait','skinos'); }};
  if(!n) return ['Shhhh. It’s growing.','...The grass. Every time someone talks, it loses a day.','Another grandmother. I taught the first of you, and the ninth, and the fortieth. After that I only teach the ones who come back.','You hold that fork as if it were cutlery. Come back when it’s a decision.']; return [c?'One god’s had his dinner. I heard it in the roots. One isn’t enough.':'You still hit first and shout after.','See how water waits before it drips.']; };
BAG.art = ['The Long Wait','The longer you hold it up, the worse it is for everybody.']; ICON.art = b => { b.line(-6,6,5,-5,'#d5e6ea',3); b.line(-5,5,7,-7,'#ffffff'); for(let i=0;i<5;i++) b.px(-7+i*3,-6+(i%2)*2,'#ffc84a'); b.ell(5,-5,2,2,'#ffc84a'); };
STONES.push({x:27,y:25,s:['My teacher’s teacher never chased anybody with a fork in her life. She only ever lifted it, and looked.']});
/* --- Δεύτερη νύχτα: ο κόσμος ξαναρχίζει, πιο άγριος. Κρατάς ό,τι σε έκανε εσένα --- */
const night = () => save.night||1;
function secondNight(){ const o = save, k = fresh(); for(const a of [...HEARTS,...WAX,...ORES,...Object.keys(CHARMS),'waxed','cand','sword','clap','pin','sliver','spell','arm','eq','kills','art','r_martha','r_snail','r_monk','r_kleio','r_ippo','r_violin','r_niko','r_nef','r_wat','r_melpo','r_errata','r_abel','ab','xpin','xcomp','xoil','xhood','xnight','best','time','deaths','wg','ws',...LAMPS.map(l=>l.id),...HUNT.map(h=>h.id)]) if(o[a]!==undefined) k[a] = o[a]; k.coin = o.coin||0; k.wish = o.wish||0; k.child = !!o.r_snail; k.hood = o.hood; k.hd = o.hd; k.pins = o.pins; k.night = night()+1; crNight(o,k); k.healed = true; return k; }
/* --- χειριστήριο, αν υπάρχει συνδεδεμένο --- */
const padWas = {}; let padOn = false, padDir = '', padNext = 0;
/* όσο παίζεις με χειριστήριο τα κουμπιά αφής κρύβονται· με το πρώτο άγγιγμα γυρίζουν */
function padSeen(on){ if(padOn===on) return; padOn = on; document.documentElement.classList.toggle('pad',on); }
for(const n of ['touchstart','mousedown']) addEventListener(n,() => padSeen(false),{capture:true,passive:true});
/* μενού με χειριστήριο: ο σταυρός πάει στο κοντινότερο κουμπί προς τα εκεί που δείχνεις */
const focusAll = box => [...document.querySelectorAll(box+' button')].filter(q => !q.disabled&&q.getClientRects().length);
function focusGo(box,dir){ const all = focusAll(box), at = all.includes(document.activeElement)?document.activeElement:null; let to_ = at?null:all.find(q => q.classList.contains('hot'))||all[0], bd = 1e9;
    if(at){ const A = rectOf(at), x = (A.left+A.right)/2, y = (A.top+A.bottom)/2; for(const q of all) if(q!==at){ const R = rectOf(q), dx = (R.left+R.right)/2-x, dy = (R.top+R.bottom)/2-y, side = dir==='left'||dir==='right', f = {left:-dx,right:dx,up:-dy,down:dy}[dir];
      const gap = side?Math.max(0,R.top-A.bottom,A.top-R.bottom):Math.max(0,R.left-A.right,A.left-R.right), d = f+gap*4+Math.abs(side?dy:dx)*.6; if(f>4&&d<bd){ bd = d; to_ = q; } } }
    if(to_){ to_.focus({preventScroll:true}); to_.scrollIntoView({block:'nearest',inline:'nearest'}); SND.play('ui'); } }
function padMenu(S,b){
  const box = testShown()?'#test':keysOn()?'#keys':!$('xfer').hidden?'#xfer':shop?'#shop':travel?'#travel':mode==='menu'?'#home':mode==='end'?'#credits':paused&&mode==='play'&&!A0?'#pause':null;
  if(mode==='intro'&&S.A&&!padWas.A&&tale&&tale.t>.7) return taleNext();
  const dir = box?['up','down','left','right'].find(k => S[k])||'':''; if(!dir) padDir = ''; if(!box) return;
  const now = performance.now(), all = focusAll(box), at = all.includes(document.activeElement)?document.activeElement:null;
  if(dir&&(dir!==padDir||now>padNext)){ padNext = now+(dir===padDir?130:360); padDir = dir; focusGo(box,dir); }
  if(S.A&&!padWas.A){ if(at) at.click(); else (all.find(q => q.classList.contains('hot'))||all[0])?.focus({preventScroll:true}); }
  if(box==='#pause'){ const n = b(5)&&!padWas.r1?1:b(4)&&!padWas.l1?-1:0, T = [...$('tabs').children]; if(n){ const i = T.findIndex(q => q.dataset.t===tab); T[(i+n+T.length)%T.length].click(); } else if(b(1)&&!padWas.B) pause(false); }
  if(box==='#test'&&b(1)&&!padWas.B) testShow(false);
  if(box==='#keys'){ const n = b(5)&&!padWas.r1?1:b(4)&&!padWas.l1?-1:0, T = [...$('ktabs').children]; if(n) T[(T.findIndex(q => q.dataset.d===kdev)+n+T.length)%T.length].click(); else if(b(1)&&!padWas.B) keysShow(false); }
  if(box==='#xfer'&&b(1)&&!padWas.B) xshow(false); if(box==='#travel'&&b(1)&&!padWas.B) closeTravel();
}
/* το iPhone ξυπνάει το χειριστήριο πιο σίγουρα όταν η σελίδα ακούει τα events και έχει το focus */
let padRef = null;
addEventListener('gamepadconnected',e => { padRef = e.gamepad; }); addEventListener('gamepaddisconnected',() => { padRef = null; });
function padStep(){
  let l; try{ l = navigator.getGamepads?.(); }catch{ return; } l = l?[...l].filter(q => q&&q.connected!==false):[]; if(!l.length&&padRef&&padRef.connected) l = [padRef]; if(!l.length) return;
  const live = q => q.buttons.some(o => o.pressed)||q.axes.slice(0,2).some(v => Math.abs(v)>.35), c = l.find(live)||l.find(q => q.mapping==='standard')||l[0]; if(live(c)) padSeen(true); const b = i => !!c.buttons[i]?.pressed, X = c.axes[0]||0, Y = c.axes[1]||0;
  padNow = c; padKind = padSort(c.id||''); 
  /* στα μενού: πάντα σταυρός ή μοχλός, A για ναι, B για πίσω. Στο παιχνίδι: ό,τι έχει δέσει ο παίκτης */
  const Q = {left:X<-.35,right:X>.35,up:Y<-.55,down:Y>.55}, M = {left:Q.left||b(14),right:Q.right||b(15),up:Q.up||b(12),down:Q.down||b(13),A:b(0)}, S = {}; for(const [a] of ACTS) S[a] = !!Q[a]||BIND.pad[a].some(id => id&&padRaw(c,id));
  const was = a => S[a]&&!padWas[a], keep = () => Object.assign(padWas,S,{A:b(0),B:b(1),l1:b(4),r1:b(5)}); if(padAsk()){ keep(); return; }
  if(talk){ if(askOn()&&(was('left')||was('right')||was('up')||was('down'))) askMove(); else if(was('jump')||was('attack')||b(0)&&!padWas.A) talkNext(); } else if(mode==='play'&&!paused&&!travel) for(const a in S) if(a!=='map'&&a!=='pause'&&S[a]!==!!padWas[a]) S[a]?press(a):release(a);
  const A1 = A0; if(was('map')&&mode==='play') A0?closeMap():openMap(); if(A0){ if(A1&&(b(1)&&!padWas.B||was('pause'))) closeMap(); if(Math.hypot(X,Y)>.2){ to = inert = null; vw.x += X*7*mD/vw.s; vw.y += Y*7*mD/vw.s; clampView(); } if(b(5)||b(7)) zoomAt(1.03); if(b(4)||b(6)) zoomAt(1/1.03); }
  padMenu(M,b); if(shop){ if(b(1)&&!padWas.B||was('pause')) closeShop(); keep(); return; }
  if(was('pause')&&mode==='play'&&!A1) pause(!paused); keep();
}
