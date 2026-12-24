/* ============ ΑΕΡΑΣ, ΣΑΝΙΔΕΣ, ΑΝΕΛΚΥΣΤΗΡΕΣ, ΚΥΝΗΓΙ, ΔΑΣΚΑΛΟΣ, ΔΕΥΤΕΡΗ ΝΥΧΤΑ ============ */
/* ρεύματα: [x,y,πλάτος,ύψος] σε πλακίδια. Σε σηκώνουν όσο είσαι μέσα */
const WIND = [[477,22,4,38],[501,24,4,36],[572,12,4,30],[199,24,4,14],[346,150,4,20]];
/* ανελκυστήρες: [x, από y, μέχρι y, πλάτος, ταχύτητα] */
const LIFTS = [[372,147,74,4,46],[252,127,114,3,34],[526,71,57,3,30]].map(l => ({x:l[0]*TS,a:l[1]*TS,b:l[2]*TS,w:l[3]*TS,v:l[4],y:l[1]*TS,d:-1,wait:0}));
const planks = new Map();
function extrasStep(dt){
  /* αέρας */
  p.inWind = false; for(const [x,y,w,h] of WIND) if(p.x>x*TS&&p.x<(x+w)*TS&&p.y>y*TS&&p.y-10<(y+h)*TS&&p.dash<=0){ p.inWind = true; p.vy = Math.max(p.vy-(p.vy>-60?1750:1150)*dt,-215); p.airDash = true; if(!p.windy){ p.windy = 1; sfx('wing',{rate:.6,vol:.6}); } } if(!p.inWind) p.windy = 0;
  /* σανίδες που σπάνε όταν τις πατήσεις */
  if(p.floor && p.on===6){ const ty = Math.round(p.y/TS); for(const tx of [Math.floor((p.x-4)/TS),Math.floor((p.x+4)/TS)]) if(at(tx,ty)===6 && !planks.has(tx+ty*MW)){ planks.set(tx+ty*MW,{tx,ty,t:0}); sfx('crack',{vol:.5,rate:1.4,gap:.12}); } }
  for(const [k,o] of planks){ const was = o.t; o.t += dt; if(was<.42&&o.t>=.42){ map[k] = 0; sfx('wall',{x:o.tx*TS,y:o.ty*TS,vol:.45,rate:1.6,gap:.08}); bitsAt(o.tx*TS+8,o.ty*TS+3,9,['#c99a5e','#6a4c3c','#44302c'],70,10,3); } if(o.t>2.6 && !meet(box(p),[o.tx*TS,o.ty*TS-2,16,10])){ map[k] = 6; planks.delete(k); } }
  /* ανελκυστήρες */
  for(const l of LIFTS){ const y0 = l.y; if(l.wait>0) l.wait -= dt; else { l.y += l.d*l.v*dt; if(l.d<0&&l.y<=l.b||l.d>0&&l.y>=l.a){ l.y = l.d<0?l.b:l.a; l.d *= -1; l.wait = 1.3; } } l.dy = l.y-y0;
    if(p.x+p.w/2>l.x && p.x-p.w/2<l.x+l.w && p.vy>=0 && p.dropT<=0 && p.y>=l.y-5+Math.min(0,l.dy) && (p.py??p.y)<=y0+3){ p.y = l.y; p.vy = 0; if(!p.floor) dust(p.x,p.y,3); p.floor = true; p.on = 9; } }
  p.py = p.y;
}
function extrasDraw(cx,cy){
  for(const [x,y,w,h] of WIND){ if((x+w)*TS<cx||x*TS>cx+VW||(y+h)*TS<cy||y*TS>cy+VH) continue; for(let i=0;i<w*7;i++){ const H=h*TS, X=x*TS+hash(i,x)*w*TS+Math.sin(t*2+i)*2, Y=y*TS+H-((t*(130+hash(i,y)*120)+hash(i,3)*H)%H), L=6+hash(i,9)*14|0; g.globalAlpha=.3+.4*hash(i,4); g.fillStyle='#ffffff'; g.fillRect(Math.round(X),Math.round(Y),1+(i%4===0),L+4); if(i%9===0){ g.globalAlpha=.9; g.fillStyle='#c99a5e'; g.fillRect(Math.round(X)+(Math.floor(t*9+i)%3),Math.round(Y),3,2); } } g.globalAlpha=1; }
  for(let ty=cy/TS|0;ty<=(cy+VH)/TS;ty++) for(let tx=cx/TS|0;tx<=(cx+VW)/TS;tx++) if(at(tx,ty)===6){ const o=planks.get(tx+ty*MW), j=o?Math.round(Math.sin(t*70)):0; g.drawImage(sprite('plank',18,12,1,1,b=>{ b.rect(0,0,16,5,'#8a5a3a'); b.rect(0,0,16,1,'#e8b878'); b.rect(0,4,16,1,'#44302c'); b.rect(7,0,1,5,'#2a1c20'); b.rect(3,2,1,1,'#2a1c20'); b.rect(12,2,1,1,'#2a1c20'); b.line(2,5,1,8,'#a4886a'); b.line(13,5,14,8,'#a4886a'); }),tx*TS-1+j,ty*TS-1); }
  for(const l of LIFTS){ if(l.x+l.w<cx||l.x>cx+VW||l.a<cy-20||l.b>cy+VH+20) continue; const y=Math.round(l.y); g.fillStyle='#2a2430'; for(let k=Math.max(l.b-40,cy);k<Math.min(y,cy+VH);k+=6){ g.fillRect(l.x+3,k|0,1,4); g.fillRect(l.x+l.w-4,k|0,1,4); } g.drawImage(sprite('lift'+l.w,l.w+4,18,2,4,b=>{ b.rect(0,0,l.w,7,'#5a5f62'); b.rect(0,0,l.w,2,'#dcd8bd'); b.rect(0,5,l.w,2,'#2a2424'); for(let i=3;i<l.w;i+=9) b.rect(i,3,2,1,'#dcd8bd'); b.rect(1,-3,4,3,'#8b8f86'); b.rect(l.w-5,-3,4,3,'#8b8f86'); b.rect(l.w/2-3,7,6,3,'#b8642f'); }),l.x-2,y-4); }
}
/* --- Κυνήγι: πέντε σπάνια θηρία, εμφανίζονται αφού πάρεις τη ζώνη της Ιππολύτης --- */
SHELL.push(['#fffbe0','#ffc84a','#b8762a']);
const GOLD = 9, HUNT = [
  {id:'e1',k:'ram',x:36,y:76,name:'Red Knee'},{id:'e2',k:'shield',x:292,y:68,name:'The Last of the Shift'},{id:'e3',k:'hopper',x:84,y:134,name:'Madam Springheel'},{id:'e4',k:'crow',x:300,y:26,name:'She Who Remembers'},{id:'e5',k:'sailor',x:556,y:42,name:'The Captain’s Brother'},{id:'e6',k:'lurk',x:345,y:186,name:'Two Eyes Too Many'}
];
function spawnHunt(){ if(!save.r_ippo) return; for(const h of HUNT) if(!save[h.id]) foes.push(newFoe(h.k,h.x*TS+8,h.y*TS,{hunt:h,area:GOLD,hp:HP[h.k]+16,seed:3})); }
function huntDead(f){ const h = f.hunt; save[h.id] = true; store(); sfx('quest'); slowmo = .5; bitsAt(f.x,f.y-10,50,['#fffbe0','#ffc84a','#ff8a3c'],220,90,4); title(h.name); if(HUNT.every(o => save[o.id])){ save.k12 = true; store(); setTimeout(() => { title(CHARMS.k12[0]); sfx('item'); },2600); } }
CHARMS.k12 = ['Golden Tooth','Not gold. A crumb of moon, with somebody’s bite in it.'];
ICON.k12 = b => { b.poly([[-4,-7],[4,-7],[5,0],[0,8],[-3,1]],'#ffc84a'); b.line(-3,-6,-2,1,'#fffbe0'); };
const ippo0 = DIALOG.ippo;
DIALOG.ippo = n => { const c = HUNT.filter(h => save[h.id]).length; if(!save.r_ippo) return ippo0(n); if(c===6) return ['All six. I went looking for the first one and found retirement instead.','Keep the tooth. It’s hers, I think. Something bit down, and that’s what broke off.']; if(!save.t_hunt){ save.t_hunt = true; return ['There are six I never wrote down. They glow. When she broke, crumbs of her fell, and they swallowed them.','One bangs its head against things, near the roots. Another caws up high, and calls you by your name. By all of your names.','I’m not telling you to find them. I’m telling you I didn’t.']; } return [c?`${['','One','Two','Three','Four','Five'][c]}. I can see it under your nails. That isn’t gold dust.`:'The golden ones don’t hide. It’s only that nobody comes back to say where they were.','One of them wore a uniform. I thought he was waving to me.']; };
/* --- Δάσκαλος: η βαριά σπαθιά --- */
NPCS.push({id:'skinos',x:33,y:25}); WHO.skinos = ['Old Skinos',3,.75];
NPCART.skinos = (b,t) => { const s=Math.round(Math.sin(t*1.1)); for(const x of [-5,4]){ b.line(x,-10,x-3,-5,'#4f7468',2); b.line(x-3,-5,x,0,'#4f7468',2); } b.poly([[-8,-10],[-13,-22+s],[-7,-30+s],[4,-30+s],[8,-18+s],[6,-9]],'#8a6428'); b.poly([[-4,-29+s],[4,-29+s],[4,-10],[-3,-10]],'#c99a3a'); b.poly([[-5,-36+s],[0,-42+s],[8,-40+s],[10,-34+s],[4,-30+s],[-2,-31+s]],'#4f7468'); b.ell(6,-38+s,3,3,'#8fb0a0'); b.rect(6,-39+s,2,2,'#1a1420'); b.line(1,-41+s,-6,-50+s,'#8fb0a0'); b.line(4,-41+s,3,-52+s,'#8fb0a0'); b.line(3,-31+s,1,-22+s,'#d9dccb',2); b.line(5,-24+s,12,-20+s,'#4f7468',2); b.line(12,-20+s,16,-30+s,'#8fb0a0',2); b.line(16,-30+s,21,-20+s,'#d9dccb'); b.poly([[-14,-44+s],[2,-49+s],[16,-43+s],[1,-41+s]],'#c99a5e'); };
DIALOG.skinos = n => { const c = count(['boss','queen','priest','wolf','gears','owl','shade','captain','angler','keeper','tailor']);
  if(save.art) return ['Stop running after your sword. Let it wait with you.','I’ve been cutting the same grass for a hundred years. The grass is winning.'];
  if(c>=4) return {lines:['You stand differently. Four great ones have fallen in front of you, and you told no one. The others in red always told someone.','Look at the grass. I don’t cut when I’m ready. I cut when it is.','Gather your breath inside the blade. And then let it leave.'],end:() => { save.art = true; store(); sfx('item'); title('Held Breath'); p.hp = maxHp(); }};
  if(!n) return ['Shhhh. It’s growing.','...The grass. Every time someone talks, it loses a day.','Another red one. I taught the first of you, and the ninth, and the fortieth. After that I learned to teach only the ones who come back.','You hold that sword as if it had been lent to you. It was. Come back when you hold it as if you had been lent to it.']; return [c?'A great one fell. I heard it in the roots. One isn’t enough.':'You still hit first and think after.','See how water waits before it drips.']; };
BAG.art = ['Held Breath','The longer you wait, the heavier it gets. Once it leaves, it doesn’t come back.']; ICON.art = b => { b.line(-6,6,5,-5,'#d5e6ea',3); b.line(-5,5,7,-7,'#ffffff'); for(let i=0;i<5;i++) b.px(-7+i*3,-6+(i%2)*2,'#ffc84a'); b.ell(5,-5,2,2,'#ffc84a'); };
STONES.push({x:27,y:25,s:['My teacher’s teacher never cut a thing. That’s why everyone was afraid of him.']});
/* --- Δεύτερη νύχτα: ο κόσμος ξαναρχίζει, πιο άγριος. Κρατάς ό,τι σε έκανε εσένα --- */
const night = () => save.night||1;
function secondNight(){ const o = save, k = fresh(); for(const a of [...HEARTS,...WAX,...ORES,...Object.keys(CHARMS),'waxed','cand','sword','clap','pin','arm','eq','kills','art','r_martha','r_snail','r_monk','r_kleio','r_ippo','r_violin','r_niko','r_nef','best','time','deaths',...LAMPS.map(l=>l.id),...HUNT.map(h=>h.id)]) if(o[a]!==undefined) k[a] = o[a]; k.coin = o.coin||0; k.wish = o.wish||0; k.child = !!o.r_snail; k.hood = o.hood; k.hd = o.hd; k.pins = o.pins; k.night = night()+1; k.healed = true; return k; }
/* --- χειριστήριο, αν υπάρχει συνδεδεμένο --- */
const padWas = {}; let padOn = false, padDir = '', padNext = 0;
/* όσο παίζεις με χειριστήριο τα κουμπιά αφής κρύβονται· με το πρώτο άγγιγμα γυρίζουν */
function padSeen(on){ if(padOn===on) return; padOn = on; document.documentElement.classList.toggle('pad',on); }
for(const n of ['touchstart','mousedown']) addEventListener(n,() => padSeen(false),{capture:true,passive:true});
/* μενού με χειριστήριο: ο σταυρός πάει στο κοντινότερο κουμπί προς τα εκεί που δείχνεις */
function padMenu(S,b){
  const box = shop?'#shop':travel?'#travel':mode==='menu'?'#home':mode==='end'?'#credits':paused&&mode==='play'&&!A0?'#pause':null;
  if(mode==='intro'&&S.jump&&!padWas.jump&&tale&&tale.t>.7) return taleNext();
  const dir = box?['up','down','left','right'].find(k => S[k])||'':''; if(!dir) padDir = ''; if(!box) return;
  const all = [...document.querySelectorAll(box+' button')].filter(q => !q.disabled&&q.getClientRects().length), at = all.includes(document.activeElement)?document.activeElement:null, now = performance.now();
  if(dir&&(dir!==padDir||now>padNext)){ padNext = now+(dir===padDir?130:360); padDir = dir; let to_ = at?null:all.find(q => q.classList.contains('hot'))||all[0], bd = 1e9;
    if(at){ const A = rectOf(at), x = (A.left+A.right)/2, y = (A.top+A.bottom)/2; for(const q of all) if(q!==at){ const R = rectOf(q), dx = (R.left+R.right)/2-x, dy = (R.top+R.bottom)/2-y, side = dir==='left'||dir==='right', f = {left:-dx,right:dx,up:-dy,down:dy}[dir];
      const gap = side?Math.max(0,R.top-A.bottom,A.top-R.bottom):Math.max(0,R.left-A.right,A.left-R.right), d = f+gap*4+Math.abs(side?dy:dx)*.6; if(f>4&&d<bd){ bd = d; to_ = q; } } }
    if(to_){ to_.focus({preventScroll:true}); to_.scrollIntoView({block:'nearest',inline:'nearest'}); SND.play('ui'); } }
  if(S.jump&&!padWas.jump){ if(at) at.click(); else (all.find(q => q.classList.contains('hot'))||all[0])?.focus({preventScroll:true}); }
  if(box==='#pause'){ const n = b(5)&&!padWas.r1?1:b(4)&&!padWas.l1?-1:0, T = [...$('tabs').children]; if(n){ const i = T.findIndex(q => q.dataset.t===tab); T[(i+n+T.length)%T.length].click(); } else if(b(1)&&!padWas.dash) pause(false); }
  if(box==='#travel'&&b(1)&&!padWas.dash) closeTravel();
}
/* το iPhone ξυπνάει το χειριστήριο πιο σίγουρα όταν η σελίδα ακούει τα events και έχει το focus */
let padRef = null, padErr = '', padEvt = 0, padHits = 0, padWasLive = false, padText = '';
addEventListener('gamepadconnected',e => { padRef = e.gamepad; padEvt++; }); addEventListener('gamepaddisconnected',() => { padRef = null; });
/* Στην εφαρμογή της αρχικής οθόνης το iOS στέλνει το χειριστήριο μόνο στη σελίδα που «κρατάει το πληκτρολόγιο». Ένα αόρατο πεδίο
   χωρίς πληκτρολόγιο (inputmode none) παίρνει το focus με το πρώτο άγγιγμα και την ξυπνάει */
let padWake = 0; const padKey = document.createElement('input'); padKey.setAttribute('inputmode','none'); padKey.setAttribute('aria-hidden','true'); padKey.tabIndex = -1; padKey.autocomplete = 'off'; padKey.setAttribute('autocorrect','off'); padKey.spellcheck = false;
padKey.style.cssText = 'position:absolute;left:50%;top:50%;width:1px;height:1px;padding:0;border:0;outline:0;opacity:0;font-size:16px;caret-color:transparent;pointer-events:none;-webkit-user-select:text;user-select:text'; $('stage').append(padKey);
padKey.addEventListener('input',() => { padKey.value = ''; });
function wakePad(){ try{ window.focus(); }catch{} if(APP&&!padOn&&!padRef&&document.activeElement!==padKey&&(mode==='menu'||mode==='go'||paused)){ padKey.focus({preventScroll:true}); if(document.activeElement===padKey) padWake++; } }
for(const n of ['touchend','click']) addEventListener(n,wakePad,{passive:true}); if(navigator.standalone===true) addEventListener('mousedown',e => e.preventDefault(),{capture:true});
/* ΠΡΟΣΩΡΙΝΟ: γραμμή ελέγχου στο αρχικό μενού, φεύγει μόλις δουλέψει το χειριστήριο */
const padLine = document.createElement('div'); padLine.id = 'padline'; padLine.style.cssText = 'position:absolute;right:calc(var(--sr) + 10px);top:calc(var(--st) + 6px);font-size:9px;line-height:1.6;color:#fff3cf;background:#07060fd9;padding:6px 8px;text-align:right;pointer-events:none;white-space:pre'; $('home').append(padLine);
function padTell(l){ const live = l.some(q => q.buttons.some(o => o.pressed)||q.axes.some(v => Math.abs(v)>.35)); if(live&&!padWasLive) padHits++; padWasLive = live; if(mode!=='menu') return;
  const s = 'test 2 / '+(navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches?'app':'browser')+'\npad: '+(padErr||(l[0]?(l[0].id||'unnamed').slice(0,24)+' '+(l[0].mapping||'custom'):'none'))+'\nevents '+padEvt+'  presses '+padHits+'  wake '+padWake+(document.activeElement===padKey?' on':'')+'  '+innerHeight+'/'+screen.height; if(s!==padText) padLine.textContent = padText = s; }
function padStep(){
  let l; padErr = ''; try{ l = navigator.getGamepads?.(); if(!l) padErr = 'no api'; }catch(e){ padErr = e.name; } l = l?[...l].filter(q => q&&q.connected!==false):[]; if(!l.length&&padRef&&padRef.connected) l = [padRef]; padTell(l); if(!l.length) return;
  const live = q => q.buttons.some(o => o.pressed)||q.axes.slice(0,2).some(v => Math.abs(v)>.35), c = l.find(live)||l.find(q => q.mapping==='standard')||l[0]; if(live(c)) padSeen(true); const b = i => !!c.buttons[i]?.pressed, X = c.axes[0]||0, Y = c.axes[1]||0;
  const S = {left:X<-.35||b(14),right:X>.35||b(15),up:Y<-.55||b(12),down:Y>.55||b(13),jump:b(0),attack:b(2),dash:b(1)||b(7),spark:b(3)||b(5),heal:b(4)||b(6),swap:b(10)||b(11)};
  if(talk){ if((S.jump&&!padWas.jump)||(S.attack&&!padWas.attack)) talkNext(); } else if(mode==='play'&&!paused&&!travel) for(const a in S) if(S[a]!==!!padWas[a]) S[a]?press(a):release(a);
  if(b(8)&&!padWas.map&&mode==='play') A0?closeMap():openMap(); if(A0){ if(b(1)&&!padWas.dash) closeMap(); if(Math.hypot(X,Y)>.2){ to = inert = null; vw.x += X*7*mD/vw.s; vw.y += Y*7*mD/vw.s; clampView(); } if(b(5)||b(7)) zoomAt(1.03); if(b(4)||b(6)) zoomAt(1/1.03); }
  padMenu(S,b); if(shop){ if(b(1)&&!padWas.dash) closeShop(); Object.assign(padWas,S,{start:b(9),map:b(8),l1:b(4),r1:b(5)}); return; }
  if(b(9)&&!padWas.start&&mode==='play') pause(!paused); Object.assign(padWas,S,{start:b(9),map:b(8),l1:b(4),r1:b(5)});
}
