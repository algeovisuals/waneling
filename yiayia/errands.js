/* ============ ΤΕΣΣΕΡΙΣ ΧΑΡΕΣ ============
   Ο Ουότ περπατάει μόνο μέσα στο φως σου. Η Μελπώ ζητάει να μην πειράξεις καμία. Της Έρρατα της το έσκασε το μικρό. Ο Έιμπελ ζητάει να μην πεις τίποτα.
   Τρεις από αυτές χαρίζουν μία θέση για φυλαχτό. */

/* --- επιλογή μέσα στον διάλογο: δύο κουμπιά κάτω από την τελευταία φράση --- */
const askOn = () => !!talk&&!!talk.ask&&talk.ask.on;
const askTwo = (id,lines,L,fn) => { openTalk(id,lines); talk.ask = {L,fn,i:0,on:false}; };
const askMark = () => { [...$('ask').children].forEach((b,i) => { b.classList.toggle('hot',i===talk.ask.i); b.setAttribute('aria-pressed',i===talk.ask.i); }); };
const askMove = () => { if(!askOn()) return; talk.ask.i ^= 1; askMark(); SND.play('tab',{vol:.6}); };
function askGo(i){ if(!askOn()||performance.now()-talk.ask.at<260) return; const a = talk.ask; $('ask').hidden = true; talk.ask = null; talk.i = talk.lines.length-1; talk.n = 1e4; talk.at = -1e4; talk.end = () => a.fn(i); SND.play('ui'); talkNext(); }
const askShow = () => { const a = talk.ask; if(!a||a.on||talk.i<talk.lines.length-1||talk.n<talk.lines[talk.i].length) return; a.on = true; a.at = performance.now(); $('line').textContent = talk.lines[talk.i]; $('more').classList.remove('on'); $('ask').replaceChildren(...a.L.map((s,i) => { const b = document.createElement('button'); b.className = 'b'; b.textContent = s; b.tabIndex = -1; b.addEventListener('pointerdown',e => { e.preventDefault(); e.stopPropagation(); askGo(i); }); return b; })); $('ask').hidden = false; askMark(); };
{ const n0 = talkNext, s0 = talkStep; talkNext = function(){ if(!talk) return; if(askOn()){ askGo(talk.ask.i); return; } n0(); if(talk) askShow(); }; talkStep = function(dt){ s0(dt); if(talk) askShow(); }; }
$('talk').addEventListener('pointerdown',e => { if(askOn()&&!e.target.closest('#ask button')){ e.preventDefault(); e.stopImmediatePropagation(); } },true);
addEventListener('keydown',e => { if(!askOn()) return; const k = KEYS[e.code]; if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)||k==='left'||k==='right'){ e.preventDefault(); e.stopImmediatePropagation(); if(!e.repeat) askMove(); } },true);

/* ============ Ο ΟΥΟΤ: νυχτοφύλακας που φοβάται το σκοτάδι ============ */
const WAT0 = [21,100], WATPOST = [135.4,56], SPINE = ['#2a1c22','#4a3230','#765040','#a87c58','#dcb888'], COATW = ['#141c38','#26356a','#3f56a0','#7088cc'], FACEW = ['#8a6450','#c89a78','#ecc8a0','#fff0d4'];
/* κουλουριάστηκε στη φωλιά της Μητέρας και τον βλέπεις μόνο όταν εκείνη λείψει */ NPCS.push({id:'wat',x:-99,y:-99}); WHO.wat = ['Wat',1,1.05]; HEADS.wat = [36,37]; KNOWN.wat = 'The night watchman of Kato Psomi. There used to be a moon.';
/* στάση: 0 όρθιος, 1-4 περπατάει, 5 κουβάρι, 6 στον αέρα, 7 στη θέση του με αναμμένο φανάρι */
const watPose = () => save.r_wat?7:watS&&watS.st==='ball'||!save.wat||watS&&watS.st==='lost'?5:0;
NPCART.wat = (b,tt,a) => { const q = a??watPose();
  if(q===5){ const s = Math.sin(tt*2.2), peek = tt%4.2<3.4; /* κουβάρι με αγκάθια, δυο μάτια μέσα */
    for(let i=0;i<22;i++){ const an = 3.3+i*.165, R = 14.5+(i%2)*2.4+s*.4, x = Math.cos(an)*R, y = -11+Math.sin(an)*R*.86; if(y>-1) continue; b.line(Math.cos(an)*9,-11+Math.sin(an)*8,x,y,SPINE[i%3===0?4:3]); }
    orb(b,0,-10,13,10.6,SPINE,(x,y,v,u,w) => { const k = hash(Math.round(x)>>1,(Math.round(y)+99)>>1); return k>.78?v+.26:k<.2?v-.2:v; }); for(let i=0;i<11;i++){ const x = -9+(i*7)%19, y = -17+(i*5)%12; b.line(x,y,x-2,y-3,SPINE[i%2?4:3]); }
    b.ell(7,-6,5,4.4,FACEW[1]); b.ell(8,-6,4,3.4,FACEW[2]); b.ell(12,-5,1.6,1.4,'#1a1016'); if(peek){ b.rect(6,-8,2,2,'#1a1016'); b.rect(9,-8,2,2,'#1a1016'); b.px(6,-8,'#ffffff'); b.px(9,-8,'#ffffff'); } else { b.rect(6,-7,2,1,'#5a3a30'); b.rect(9,-7,2,1,'#5a3a30'); }
    b.rect(-9,-1,20,1,COATW[1]); b.rect(1,-2,5,2,FACEW[1]); b.rect(8,-2,4,2,FACEW[1]);
    /* καπέλο στο πάτωμα, φανάρι σβηστό */ b.rect(-26,-2,11,2,COATW[1]); b.rect(-24,-9,7,7,COATW[1]); b.rect(-24,-9,2,7,COATW[2]); b.rect(-24,-4,7,1,'#c9822a'); b.rect(17,-10,7,9,'#4b4f55'); b.rect(18,-9,5,6,'#1c1826'); b.rect(17,-11,7,1,'#8b8f86'); b.rect(16,-1,9,1,'#8b8f86'); b.line(18,-12,22,-12,'#8b8f86'); return; }
  const w = q>0&&q<5, s = q===6?-1:w?(q&1?-1:0):Math.round(Math.sin(tt*1.7)), L = q===6?[-4,3,5,-2]:w?[[-5,0,4,-1],[-2,-2,2,0],[4,-1,-4,0],[1,0,-1,-2]][q-1]:[-3,0,4,0], lit = q===7;
  /* πόδια */ for(const [x,y] of [[L[0],L[1]],[L[2],L[3]]]){ b.rect(x-1,-6+y,3,5,FACEW[1]); b.rect(x-1,-2+y,6,2,'#3a2418'); b.rect(x-1,-2+y,6,1,'#6a4630'); }
  /* πλάτη με αγκάθια */ for(let i=0;i<15;i++){ const u = i/14, x = -7-Math.sin(u*2.7)*5, y = -6-u*24+s; b.line(x+3,y,x-4-(i%2)*2,y-4,SPINE[i%3===0?4:i%3===1?3:2],i%2?1:2); } form(b,[[-4,-31+s],[-10,-24+s],[-12,-14+s],[-8,-6+s],[2,-6+s],[3,-28+s]],SPINE,4,(x,y,v) => hash(Math.round(x)>>1,(Math.round(y)+99)>>1)>.75?v+.24:v);
  /* παλτό */ form(b,[[-5,-24+s],[6,-24+s],[9,-14+s],[10,-4+s],[-9,-4+s],[-8,-14+s]],COATW,5); b.rect(2,-22+s,1,17,COATW[0]); for(const y of [-20,-15,-10]) b.rect(4,y+s,2,2,'#ffc84a'); b.rect(-8,-6+s,18,1,COATW[3]); b.poly([[-5,-24+s],[7,-24+s],[5,-19+s],[-3,-20+s]],COATW[2]);
  /* κεφάλι, μύτη */ orb(b,2,-28+s,7,6,FACEW); b.poly([[6,-31+s],[14,-27+s],[14,-25+s],[6,-23+s]],FACEW[2]); b.ell(14,-27+s,2,1.8,'#1a1016'); b.px(13,-28+s,'#ffffff'); b.rect(5,-30+s,2,q===6?3:tt%4.1<.14?1:3,'#1a1016'); b.px(5,-30+s,'#ffffff'); b.ell(3,-25+s,1.6,1.2,'#e8a088'); b.line(9,-24+s,12,-24+s,'#7a5040'); b.ell(-4,-31+s,2.6,2.6,FACEW[1]); b.px(-4,-31+s,'#c87a68');
  /* ψηλό καπέλο */ b.rect(-7,-35+s,17,2,COATW[0]); b.rect(-7,-35+s,17,1,COATW[2]); form(b,[[-4,-35+s],[7,-35+s],[6,-46+s],[-3,-46+s]],COATW,4); b.rect(-4,-38+s,11,2,'#c9822a'); b.rect(3,-39+s,3,4,'#ffe08a');
  /* κοντάρι με φανάρι */ const X = 17, Y = -30+s+(w&&q&1?1:0); b.line(13,-4+s,X-1,Y-11,'#6a4630',2); tube(b,[[4,-20+s],[9,-16+s],[14,-17+s]],() => 2.4,COATW); b.ell(14,-17+s,2,2,FACEW[2]); b.line(X-1,Y-11,X+5,Y-10,'#8b8f86'); b.line(X+4,Y-10,X+4,Y-7,'#8b8f86'); b.rect(X,Y-6,9,2,'#8b8f86'); b.rect(X+1,Y-4,7,8,lit?'#ffc84a':'#1c1826'); if(lit){ b.rect(X+3,Y-3,3,6,'#fff3c0'); b.px(X+4,Y-2,'#ffffff'); } else b.line(X+2,Y+2,X+5,Y-3,'#3a3648'); b.rect(X,Y-4,1,8,'#4b4f55'); b.rect(X+8,Y-4,1,8,'#4b4f55'); b.rect(X,Y+4,9,2,'#8b8f86'); };

let watS = null; const FARW = 150, RESTT = new Set([1,2]);
const restable = (x,y) => RESTT.has(at(Math.floor(x/TS),Math.floor((y+3)/TS)))&&Math.abs(y/TS-Math.round(y/TS))<.13&&!solid(at(Math.floor(x/TS),Math.floor((y-6)/TS)));
const clearLine = (x0,y0,x1,y1) => { const n = Math.ceil(Math.hypot(x1-x0,y1-y0)/8); for(let i=1;i<n;i++) if(solid(at(Math.floor((x0+(x1-x0)*i/n)/TS),Math.floor((y0+(y1-y0)*i/n)/TS)))) return false; return true; };
const watNew = () => { const x = save.wx??WAT0[0]*TS, y = save.wy??WAT0[1]*TS; return {x,y,rx:x,ry:y,tr:[],st:'lost',dir:1,go:0,air:0,k:0,ox:p.x,oy:p.y,kept:0}; };
const watKeep = W => { save.wx = Math.round(W.x); save.wy = Math.round(W.y); };
const inHolm = (x,y) => x>128*TS&&x<167*TS&&y>49*TS&&y<=56*TS+2;
function watStep(dt){
  if(rush||save.r_wat||!save.wat) return; const W = watS ??= watNew(), O = NPCS.find(n => n.id==='wat'), d = Math.hypot(p.x-W.x,p.y-W.y), was = W.st, rest = restable(W.x,W.y);
  if(Math.hypot(p.x-W.ox,p.y-W.oy)>70||dead){ if(W.st!=='lost'){ W.x = W.rx; W.y = W.ry; W.tr = []; W.st = 'lost'; watKeep(W); store(); } } W.ox = p.x; W.oy = p.y;
  if(rest){ W.rx = W.x; W.ry = W.y; }
  if(W.st==='lost'){ W.go = 0; if(!dead&&d<44&&Math.abs(p.y-W.y)<34&&clearLine(W.x,W.y-8,p.x,p.y-8)&&!watFear(W,80)){ W.st = 'walk'; W.tr = [[p.x,p.y]]; sfx('hop',{x:W.x,y:W.y,vol:.5}); } }
  else {
    const e = W.tr[W.tr.length-1]; if(!e||Math.hypot(e[0]-p.x,e[1]-p.y)>3) W.tr.push([p.x,p.y]);
    if(W.st==='ball'){ if(d>FARW) W.st = 'lost'; else if(!watFear(W,82)) W.st = 'walk'; }
    else {
      let len = 0, X = W.x, Y = W.y; for(const [x,y] of W.tr){ len += Math.hypot(x-X,y-Y); X = x; Y = y; }
      const lag = rest?28:0, falling = !rest; let m = len>lag?Math.min(len-lag,(falling?420:Math.min(230,70+(len-lag)*3.2))*dt):0; W.go = m/dt;
      while(m>0&&W.tr.length){ const [x,y] = W.tr[0], q = Math.hypot(x-W.x,y-W.y); if(Math.abs(x-W.x)>.4) W.dir = Math.sign(x-W.x); if(q<=m){ W.x = x; W.y = y; W.tr.shift(); m -= q; len -= q; if(falling&&len<34&&restable(x,y)) break; } else { W.x += (x-W.x)*m/q; W.y += (y-W.y)*m/q; m = 0; } }
      if(rest&&!m&&len<20&&p.floor&&Math.abs(p.vx)<6&&Math.abs(p.y-W.y)<4&&Math.abs(p.x-W.x)<22){ const s = Math.sign(W.x-p.x)||-p.face, nx = W.x+s*46*dt; if(restable(nx+s*5,W.y)){ W.x = nx; W.tr = [[p.x,p.y]]; W.go = 46; W.dir = s; } }
      if(restable(W.x,W.y)){ if(watFear(W,68)) W.st = 'ball'; else if(d>FARW) W.st = 'lost'; }
      if(W.go<4&&Math.abs(p.x-W.x)>6) W.dir = Math.sign(p.x-W.x); }
    W.k += dt*Math.min(12,W.go*.09); }
  if(W.st!==was){ if(W.st==='ball'||W.st==='lost'){ sfx('step',{x:W.x,y:W.y,vol:.6,rate:.7}); dust(W.x,W.y,5); watKeep(W); store(); } else sfx('hop',{x:W.x,y:W.y,vol:.4,rate:1.2}); }
  if(rest&&(W.kept += dt)>5){ W.kept = 0; watKeep(W); store(); }
  O.x = W.x/TS; O.y = W.y/TS; O.busy = 1;
  if(W.st==='walk'&&rest&&p.floor&&inHolm(W.x,W.y)&&inTown()&&d<90&&!fight&&!scene&&!talk&&!dead){ save.r_wat = true; watKeep(W); O.busy = 0; store(); p.vx = 0; p.face = Math.sign(W.x-p.x)||1; openTalk('wat',['...That’s my step. I know that step. I trip over it every evening.','Eight houses. Who’s in? Is somebody in?','I should tell you, I wasn’t really on duty. I had my eyes shut the whole way.','This was for the keys. Nobody’s locked a door since the last feast, so it’s only been jingling. Hang something on it.']); talk.end = () => giveTo('r_wat','The Watchman’s Ring','wat'); }
}
/* κάτι ζωντανό και εχθρικό, κοντά, χωρίς τοίχο ανάμεσα */
const watFear = (W,r) => fight||foes.some(f => !f.dead&&!f.gone&&Math.abs(f.x-W.x)<r+8&&Math.abs(f.y-W.y)<r&&Math.hypot(f.x-W.x,f.y-f.h/2-W.y+10)<r&&clearLine(W.x,W.y-10,f.x,f.y-f.h/2));
function watDraw(vis){ const W = watS; if(rush||!W||save.r_wat||!save.wat||!vis(W.x,W.y)) return; const q = W.st!=='walk'?5:!restable(W.x,W.y)?6:W.go>8?1+Math.floor(W.k)%4:0; blit(npcSprite('wat',t,q),W.x,W.y,40,NPCOY,W.dir<0); if(W.st==='walk') lamp(W.x,W.y-16,40,WARM); }
DIALOG.wat = n => {
  if(!save.wat) return {lines:['Has it gone? The big one? Or is it only being clever?','Then halt! Who goes... no. You go. You’re going. I’ll stay here.','Wat. Night watchman of Kato Psomi. Thirty years. There used to be a moon.','That night I told everybody, “Stay in, I’ll go and look.” I got as far as here, and my lantern went out. Then something moved in.','I’m not lost. I know exactly where I am. I’m in the dark.','...You give off a bit of a glow, did you know that? I could walk behind that. Close behind.','If it gets dark, I sit down. If something growls, I sit down. Lately it’s mostly been my stomach.'],end:() => { save.wat = 1; save.wx = WAT0[0]*TS; save.wy = WAT0[1]*TS; watS = watNew(); store(); sfx('quest',{vol:.7}); }};
  if(save.eater&&!save.s_wt){ save.s_wt = true; return ['The moon’s back. They’ve told me I can have the night off.','What do people do with one?']; }
  return [['I do the rounds now. From here to there. “There” is Fani’s lamp.'],['Evening. It’s always evening. It suits me.','Nothing to report. I went and looked. With my eyes open.'],['Somebody has to stay up, so that everyone else can not think about it.']][n%3]; };
{ const F0 = DIALOG.fani; DIALOG.fani = n => { if(n&&save.r_wat&&!save.s_fw){ save.s_fw = true; return ['Wat’s back! He asked me if it was dark out. I said yes.','He said, “Good. That means I’m working.”']; } return F0(n); }; }

/* ============ ΟΙ ΚΟΙΜΙΣΜΕΝΕΣ: πέντε εργάτριες που δουλεύουν όρθιες στον ύπνο τους ============ */
const DOZE = [[577,142],[489.5,110],[541.6,142],[503.5,142],[487,162]], BEEC = ['#5a3208','#a8661a','#e8a032','#ffd878','#fff6d0'], BEED = ['#1a1016','#35242c','#5a4048'];
const DOZEW = [['...forty-one, forty-two, forty-three...','...What? Is it morning? Is it a morning?'],['Mm. I’m working. I’m working.','...What am I making?'],['Shh, you’ll wake the... oh. It’s me. I’m the one.'],['I dreamt I was sitting down.','Is that allowed?'],['Nobody’s ever said anything to me before.','What did you say? Say it again.']];
const dozeArt = (b,tt,i,up) => { const s = up?Math.round(Math.sin(tt*3+i)):Math.round(Math.sin(tt*1.1+i)*1.2), fl = up?Math.round(Math.sin(tt*40)*3):0;
  for(const k of [0,1]) b.poly([[-3+k*2,-20+s],[-13+k*5,-29+s-fl],[-9+k*6,-34+s-fl],[1+k*2,-22+s]],k?'#ffffff':'#b8ccd8');
  for(const x of [-4,3]){ b.line(x,-6,x,-1,BEED[1],2); b.rect(x-1,-1,4,1,BEED[1]); }
  form(b,[[-6,-20+s],[4,-20+s],[6,-11+s],[3,-4+s],[-4,-3+s],[-9,-10+s]],BEEC,4,(x,y,v) => ((Math.round(y)-s+99)%6)<2?[v,BEED]:v);
  orb(b,2,-25+s,6.4,5.8,BEEC); b.line(0,-30+s,-2,-36+s,BEED[1]); b.line(4,-30+s,6,-36+s,BEED[1]); b.px(-2,-37+s,BEEC[3]); b.px(6,-37+s,BEEC[3]);
  if(up){ b.rect(3,-27+s,2,3,'#1a1016'); b.rect(6,-27+s,2,3,'#1a1016'); b.px(3,-27+s,'#ffffff'); b.px(6,-27+s,'#ffffff'); b.rect(4,-22+s,3,1,'#7a3a18'); } else { b.rect(3,-25+s,2,1,'#5a2c10'); b.rect(6,-25+s,2,1,'#5a2c10'); b.px(5,-22+s,'#7a3a18'); }
  /* το κερί που πλάθει */ if(!up){ b.line(3,-16+s,9,-14+s,BEED[1],2); b.rect(8,-18+s,7,6,'#e8c878'); b.rect(8,-18+s,7,1,'#fff6d0'); b.rect(10,-16+s,3,2,'#a87a34'); }
  if(!up) for(let k=0;k<3;k++){ const u = (tt*.3+k*.33+i*.2)%1, x = 7+u*9+Math.sin(u*6)*2, y = -33+s-u*15, z = u<.4?2:3; if(u>.92) continue; b.rect(x,y,z,1,'#dfe8ff'); b.px(x+z-1-(z>2?1:0),y+1,'#dfe8ff'); if(z>2) b.px(x,y+2,'#dfe8ff'); b.rect(x,y+z,z,1,'#dfe8ff'); } };
DOZE.forEach((q,i) => { const id = 'doze'+i; NPCS.push({id,x:-99,y:-99}); WHO[id] = ['Worker',2,1.5+i*.06]; HEADS[id] = [33,44]; NPCART[id] = (b,tt) => dozeArt(b,tt,i,talk&&talk.id===id); DIALOG[id] = () => ({lines:DOZEW[i],end:() => { delete save['t_'+id]; save['mz'+i] = true; flown.push({i,x:q[0]*TS,y:q[1]*TS,t:0}); sfx('relic',{rate:1.2}); sfx('flap',{rate:1.6,gap:0}); bitsAt(q[0]*TS,q[1]*TS-20,16,['#ffe08a','#ffffff','#f0a830'],80,50,2); errandPlace(); store(); }}); });
let flown = [], beeK = 0; const wokeN = () => DOZE.filter((_,i) => save['mz'+i]).length;
/* μία να πονέσει, το νιώθουν όλες από το πάτωμα */
function hiveFeel(){ if(save.mq!==1||save.r_melpo) return; const k = (save.kills||{}).bee||0, bad = k>beeK||foes.some(f => f.k==='bee'&&f.area===9&&f.flash>0); beeK = k; if(!bad||!wokeN()) return; for(let i=0;i<DOZE.length;i++) delete save['mz'+i]; flown = []; errandPlace(); store(); title('They all felt that'); sfx('rumble',{vol:.45,rate:1.5}); quake(3); }
{ const M0 = DIALOG.melpo; DIALOG.melpo = n => {
  if(!n||save.r_melpo&&save.s_mp) return M0(n); if(save.r_melpo){ save.s_mp = true; return ['They still sit like that. In a row. I haven’t told them that counts as a row.']; }
  if(!save.mq) return {lines:['I don’t ask for things. That’s how you’ll know this is serious.','Five from my floor are still working. On their feet, fast asleep. Walk up to them and say something. “Have you eaten,” anything. Nobody ever has.','But don’t you lay a finger on the ones in the air. Hurt one, and the rest feel it through the floor, and they go straight back under. It’s the only place it doesn’t hurt.'],end:() => { save.mq = 1; beeK = (save.kills||{}).bee||0; errandPlace(); store(); sfx('quest',{vol:.7}); }};
  const c = wokeN(); if(c===5) return {lines:['Five. That’s all of them. Look, their legs are dangling. I never taught them that.','They asked me what they’re meant to do now. I said, “This.”','I made one of these on my last shift. A cell with nothing in it. We weren’t allowed. Put whatever you like in there.'],end:() => { save.r_melpo = true; store(); giveTo('r_melpo','The Empty Cell','melpo'); }};
  return [c?`${['','One’s','Two are','Three are','Four are'][c]} up. ${c===1?'She came by. She asked me what day it was. I said no.':'They keep asking me who’s in charge. I keep looking behind me.'}`:'They’re still under. I can hear them counting.','Mind the ones in the air. They don’t mean it. They’re dreaming you’re late.']; }; }
function flownDraw(vis){
  for(const f of flown){ const k = f.t/1.7, x = f.x+Math.sin(k*5)*14-k*k*60, y = f.y-k*k*150; if(vis(x,y,90)){ blit(sprite('dzf'+f.i+Math.floor(t*16)%4,80,90,40,78,b => dozeArt(b,Math.floor(t*16)%4*.047,f.i,1)),x,y,40,78,true); lamp(x,y-16,46,[255,210,110]); } }
  if(save.mq||save.r_melpo) for(let i=0;i<5;i++) if(save['mz'+i]||save.r_melpo){ const x = (483.6+i*1.45)*TS, y = 110*TS; if(!vis(x,y)||flown.some(f => f.i===i)) continue; const f = Math.floor(t*2.4+i*1.3)%4; blit(sprite('dzs'+i+f,44,48,22,44,b => sitArt(b,i,f)),x,y,22,44); } }
const sitArt = (b,i,f) => { const s = f===1?-1:0; b.poly([[-3,-16+s],[-11,-22+s],[-8,-27+s],[1,-18+s]],'#cfdde6'); form(b,[[-6,-16+s],[4,-16+s],[6,-8],[3,-2],[-6,-2],[-9,-7]],BEEC,4,(x,y,v) => ((Math.round(y)+99)%6)<2?[v,BEED]:v); for(const [x,k] of [[1,0],[4,2]]){ b.line(x,-3,x+5,-3,BEED[1],2); b.line(x+5,-3,x+5+(f===k?1:0),0,BEED[1],2); } orb(b,2,-21+s,6,5.4,BEEC); b.line(0,-26+s,-2,-31+s,BEED[1]); b.line(4,-26+s,6,-31+s,BEED[1]); const e = f===3&&i%2; b.rect(3,-22+s,2,e?1:3,'#1a1016'); b.rect(6,-22+s,2,e?1:3,'#1a1016'); b.rect(4,-18+s,3,1,'#7a3a18'); };

/* ============ ΤΟ ΣΚΟΥΛΗΚΑΚΙ ΠΟΥ ΤΟ ΕΣΚΑΣΕ ============
   Ο Εράτουμ τρυπώνει από τρύπα σε τρύπα στο Αρχείο. Τα ψίχουλα δείχνουν πού πάει. Τον πιάνεις τρεις φορές, σε τρία δωμάτια, και κάθε φορά είναι πιο γρήγορος. */
const BURROW = [
  {go:150,stay:1.7,shy:.72,at:[[232.5,166],[237.5,166],[242,166],[247,166]]},
  {go:172,stay:1.5,shy:.5,at:[[128,158],[133,158],[138.5,154],[143.5,158],[148,151],[152,158]]},
  {go:195,stay:1.35,shy:.4,at:[[78.5,164],[83.5,164],[88.5,164],[96.5,164],[101,164]]}
];
const caughtN = () => save.ew||0, chasing = () => !!save.er&&!save.r_errata&&caughtN()<3, LETTERS = [[7,5,7,5],[4,6,5,6],[7,4,4,7],[7,2,2,7],[5,7,5,5],[7,4,6,7]], LETC = ['#f4ecd8','#c8b48c','#8a6a4a'];
let wormS = null, letters = [];
WHO.worm = ['Erratum',4,1.7]; HEADS.worm = [34,24]; KNOWN.worm = 'Errata’s littlest. He has never had a whole word that was right before.'; NPCS.push({id:'worm',x:-99,y:-99});
NPCART.worm = (b,tt) => { const s = Math.sin(tt*5), Y = -34; b.ell(1,Y+15,13,5,'#8f1b2b'); b.ell(1,Y+14,12,4,'#d8322f'); tube(b,[[-9,Y+13],[-6,Y+6-s],[-1,Y+9],[3,Y+3+s*.5],[4,Y-3]],u => 3+Math.sin(u*2.6)*2,WORMC,(x,y,v,u) => (u*13%1)<.22?v-.22:v+.05); orb(b,5,Y-6+s*.5,6,5.6,WORMC,null,.08); for(const e of [3,7]){ b.rect(e,Y-8+s*.5,2,3,'#1a1016'); b.px(e,Y-8+s*.5,'#ffffff'); } b.rect(4,Y-3+s*.5,3,s>0?2:1,'#7a2c34'); b.ell(0,Y-4+s*.5,1.4,1,'#f0a0a0'); b.rect(9,Y-3+s*.5,1,1,'#fff0dc'); };
const hop_ = (x,y,n=3) => { for(let i=0;i<n;i++) letters.push({x:x+rand(-7,7),y:y-rand(2,12),vx:rand(-26,26),vy:rand(-70,-34),t:0,l:rand(.8,1.4),g:Math.random()*LETTERS.length|0}); };
function wormNew(){ const R = BURROW[caughtN()], q = R.at[Math.random()*R.at.length|0]; return {n:caughtN(),st:'up',t:0,at:q,to:q,x:q[0]*TS,y:q[1]*TS,dir:1}; }
function wormStep(dt){
  for(const o of letters){ o.t += dt; o.x += o.vx*dt; o.y += o.vy*dt; o.vy += 60*dt; } if(letters.length) letters = letters.filter(o => o.t<o.l);
  if(!chasing()){ wormS = null; return; } if(!wormS||wormS.n!==caughtN()) wormS = wormNew(); const w = wormS, R = BURROW[w.n], N = NPCS.find(n => n.id==='worm'); N.x = w.x/TS; N.y = w.y/TS; N.busy = 1;
  if(Math.abs(w.x-p.x)>620||Math.abs(w.y-p.y)>420) return; w.t += dt; const go = s => { w.st = s; w.t = 0; };
  if(w.st==='run'){ const X = w.to[0]*TS, Y = w.to[1]*TS, d = Math.hypot(X-w.x,Y-w.y), m = R.go*dt; w.dir = Math.sign(X-w.x)||1; if(d<=m){ w.x = X; w.y = Y; w.at = w.to; go('up'); sfx('hop',{x:X,y:Y,rate:1.5}); sfx('page',{x:X,y:Y,vol:.7,gap:0}); dust(X,Y,7); hop_(X,Y,3); } else { w.x += (X-w.x)*m/d; w.y += (Y-w.y)*m/d; if(Math.random()<dt*60) bits.push({x:w.x+rand(-7,7),y:w.y-1,vx:rand(-24,24)-w.dir*20,vy:rand(-70,-26),life:rand(.3,.6),c:LETC[Math.random()*3|0],s:Math.random()<.4?2:1,g:260}); if(Math.random()<dt*5){ hop_(w.x,w.y,1); sfx('step',{x:w.x,y:w.y,vol:.35,rate:1.7}); } } return; }
  if(w.st==='up'){ w.dir = Math.sign(p.x-w.x)||1;
    if(w.t>.12&&!dead&&!talk&&!scene&&!fight&&Math.abs(p.x-w.x)<15&&p.y>w.y-34&&p.y-20<w.y+2){ const c = save.ew = caughtN()+1; store(); stop = .08; sfx('quest',{vol:.8}); sfx('talk4',{rate:2,gap:0}); fx('parry',w.x,w.y+18); hop_(w.x,w.y,12); wormS = null; errandPlace(); p.vx = 0; openTalk('worm',[['Hee! Got me! Again! By the music!'],['Hee hee! Again! Past the music, by the coffee!'],['...I’m tired now.','I ate a “the”. A whole one. It was all right.']][c-1]); return; }
    /* σε βλέπει να έρχεσαι: έχει λίγο χρόνο και ξαναχώνεται. Κερδίζεις όταν είσαι ήδη εκεί που θα βγει */
    if(!dead&&Math.hypot(p.x-w.x,p.y-w.y)<92) w.saw = (w.saw||0)+dt;
    if(w.t>R.stay||w.saw>R.shy){ w.saw = 0; const D = q => Math.hypot(q[0]*TS-p.x,q[1]*TS-p.y), L = R.at.filter(q => q!==w.at).sort((a,b) => D(b)-D(a)); w.to = L[Math.random()*Math.min(3,L.length)|0]; go('run'); sfx('hop',{x:w.x,y:w.y,rate:.8,vol:.7}); dust(w.x,w.y,5); } }
}
/* το σκουληκάκι στην τρύπα του. k: πόσο έχει βγει */
const popArt = (f,k,z) => sprite('erpop'+f+k+(z||''),40,40,20,34,b => { const s = Math.sin(f*1.571), H = 6+k*5; b.ell(0,-1,9,2.6,'#0a070c'); for(let i=0;i<9;i++){ const x = -9+i*2.3; b.rect(x,-1+(i%3===0?1:0),2,2,i&1?'#6a4c3c':'#a48462'); }
  tube(b,[[0,1],[-1.5-s,-H*.45],[1+s*.6,-H]],u => 3.4+Math.sin(u*2.4)*1.6,WORMC,(x,y,v,u) => (u*7%1)<.24?v-.2:v+.06); const X = 2+s, Y = -H-4; orb(b,X,Y,6,5.4,WORMC,null,.1); if(z){ b.line(X,Y,X+2,Y,'#5a2c34'); b.line(X+4,Y,X+5,Y,'#5a2c34'); } else for(const e of [0,4]){ b.rect(X+e,Y-2,2,3,'#1a1016'); b.px(X+e,Y-2,'#ffffff'); } b.rect(X+1,Y+2,3,f&1&&!z?2:1,'#7a2c34'); b.ell(X-3,Y+1,1.4,1,'#f0a0a0'); b.line(X-1,Y-5,X-3,Y-9,WORMC[1]); b.line(X+3,Y-5,X+4,Y-9,WORMC[1]); b.px(X-3,Y-10,WORMC[4]); b.px(X+4,Y-10,WORMC[4]); });
function wormDraw(vis){
  const w = wormS, f = Math.floor(t*7)%4; if(w&&chasing()&&vis(w.x,w.y)){ for(const q of BURROW[w.n].at) if(vis(q[0]*TS,q[1]*TS)){ g.fillStyle = '#0a070c'; g.fillRect(q[0]*TS-8|0,q[1]*TS-1,16,3); g.fillStyle = '#6a4c3c'; g.fillRect(q[0]*TS-9|0,q[1]*TS-1,2,2); g.fillRect(q[0]*TS+7|0,q[1]*TS-1,2,2); }
    if(w.st==='up'){ const u = Math.min(1,w.t/.12,Math.max(0,(BURROW[w.n].stay-w.t)/.12),Math.max(0,(BURROW[w.n].shy-(w.saw||0))/.1)), k = Math.max(0,Math.min(3,Math.floor(u*3.99))); blit(popArt(f,k),w.x,w.y,20,34,w.dir<0); lamp(w.x,w.y-12,56,[255,214,170]); } else { blit(sprite('mound'+Math.floor(t*14)%3,34,16,17,11,b => { const k = Math.floor(t*14)%3; for(let x=-12;x<=12;x++){ const h = Math.round(Math.sqrt(1-(x/12.6)**2)*(6+(hash(x,k)>.6?1:0))); b.rect(x,-h,1,h+1,'#6a4c3c'); b.px(x,-h,'#d8c09a'); if(hash(x,k+5)>.6) b.px(x,-h+2,'#a48462'); } b.rect(-6+k*4,-9,2,2,'#f4ecd8'); }),w.x,w.y,17,11); lamp(w.x,w.y-6,46,[255,214,170]); } }
  if(save.er&&caughtN()>=3&&!save.r_errata&&!dead&&!scene) blit(popArt(Math.floor(t*3)%4,0),p.x-p.face*2,p.y-23,20,34,p.face<0);
  if(save.r_errata){ const E = NPCS.find(n => n.id==='errata'), X = E.x*TS+38, Y = E.y*TS; if(E.x>0&&vis(X,Y)) blit(popArt(Math.floor(t*1.6)%4,1,1),X,Y,20,34,true); }
  for(const o of letters) if(vis(o.x,o.y)){ g.globalAlpha = Math.min(1,(o.l-o.t)*3); const L = LETTERS[o.g]; for(let r=0;r<4;r++) for(let c=0;c<3;c++) if(L[r]>>(2-c)&1){ g.fillStyle = '#1a1016'; g.fillRect(Math.round(o.x)+c+1,Math.round(o.y)+r+1,1,1); g.fillStyle = '#fff3cf'; g.fillRect(Math.round(o.x)+c,Math.round(o.y)+r,1,1); } g.globalAlpha = 1; } }
{ const E0 = DIALOG.errata; DIALOG.errata = n => {
  if(save.r_errata){ if(!save.s_eb){ save.s_eb = true; return ['He’s asleep. He talks. He says the same word over and over, and it’s spelt right every time. It’s “meatball”.','I’m trying not to be proud.']; } return E0(n); } if(!n||!save.s_er1) return E0(n);
  const c = caughtN(); if(!save.er) return {lines:['You haven’t seen a small one, have you? About so big. Erratum. He’s my littlest.','You left a hole in the wall, and he went straight out through it. He’s never been anywhere with whole words before. It’ll have gone to his head.','I’m too wide for the holes he makes. Would you? Only don’t hit him. Just get hold of him. He’ll think it’s a game.','Watch the crumbs. Wherever they stop, that’s where he comes up.'],end:() => { save.er = 1; save.ew = 0; errandPlace(); store(); sfx('quest',{vol:.7}); }};
  if(c>=3) return {lines:['There you are. There you ARE. Look at you, you’ve got half an alphabet down your front.','He says it was the best day he’s ever had. He says you’re slow.','This is a ribbon. It keeps your place. It’s the only thing in here I’ve never wanted to eat.'],end:() => { save.r_errata = true; store(); giveTo('r_errata','The Bookmark','errata'); }};
  return [c?['','Once? Then he’s only started. He’ll be further off by now.','Twice! He’ll be getting hungry. He slows down when he’s... no. No, he doesn’t.'][c]:'I can hear him in the shelves next door. He’s giggling. He gets that from the dictionary.','Watch the crumbs. Wherever they stop, that’s where he comes up.']; }; }

/* ============ ΤΟ ΦΕΓΓΑΡΙ, ΚΑΙ Ο ΕΪΜΠΕΛ ============ */
const LUNAC = ['#5a4c94','#8f80c8','#c4b6ea','#ece4fc','#ffffff'], LUNAX = [428,34];
NPCS.push({id:'luna',x:-99,y:-99}); WHO.luna = ['The Moon',2,.72]; HEADS.luna = [32,23]; KNOWN.luna = 'She leans down sometimes, to see what smells so good.';
NPCART.luna = (b,tt) => { const s = Math.round(Math.sin(tt*.9)*1.5), Y = -36+s, bl = tt%5.2<.2; /* λίμνη από φως */ b.ell(0,-1,30,2.6,LUNAC[2]); b.ell(0,-1,23,2,LUNAC[3]); b.ell(0,-1,13,1.3,LUNAC[4]);
  orb(b,0,Y,19,19,LUNAC,(x,y,v,u,w) => { let q = v+.16; for(const [cx,cy,r] of [[-11,-9,4],[12,8,3.4],[-9,11,3],[10,-13,2.4]]){ const d = Math.hypot(x-cx,y-Y-cy); if(d<r) q -= .2; else if(d<r+1.2) q += .1; } return q; });
  for(const x of [-8,7]){ if(bl) b.line(x-3,Y-1,x+3,Y-1,'#3a2c64'); else { b.ell(x,Y-1,3.2,3.6,'#ffffff'); b.ell(x+.6,Y,2.2,2.8,'#3a2c64'); b.px(x,Y-2,'#ffffff'); } b.line(x-4,Y-5,x+3,Y-6,'#8f80c8'); } b.ell(-12,Y+5,2.6,1.6,'#e8b0d8'); b.ell(12,Y+5,2.6,1.6,'#e8b0d8'); b.line(-3,Y+7,0,Y+9,'#5a4c94'); b.line(0,Y+9,4,Y+7,'#5a4c94'); };
DIALOG.luna = n => {
  if(save.abq&&!save.ab) return {lines:[...(n?[]:['Oh. It’s you. You’re smaller than you sounded from in there.']),'I keep having this tickle. On the far side, where I never look. As if somebody was walking up and down, practising something.'],end:() => askTwo('luna',['Is there somebody there?'],['Point down','Shrug'],i => { save.ab = i?2:1; store(); sfx(i?'step':'relic'); openTalk('luna',i?['No? Then I must have dreamt it.','It’s a nice tickle, though. I’ll leave it where it is.']:['There is? What does he want?','...Sorry? For THAT? It’s the only kind thing anybody ever wished me.','I’m coming round. Don’t tell him. Let him have a minute.']); errandPlace(); })};
  if(!n) return ['Oh. It’s you. You’re smaller than you sounded from in there.','Two thousand years in Zeus. It was dark, and nobody came down. Not so much as an olive. He really hadn’t eaten.','Do I look like a cheese to you? No, be honest. ...A bit?'];
  if(save.ab===2&&save.r_abel) return ['Have you met Abel? He came up the stairs. He said, “Nice weather.”','There isn’t any weather up here. I haven’t told him.'];
  if(save.ab===1&&save.r_abel) return ['I look at the other side now, some nights. There’s a man there. He waves with his whole arm.'];
  return [['They’ve set the long table again. I can see it from here. Somebody’s put a candle in a bottle.'],['They still look up. They don’t want anything. They just look. One of them looks at me with a fork, and I do keep an eye on him.'],['Your headscarf’s on crooked. No, leave it.']][n%3]; };
{ const A0_ = DIALOG.abel; DIALOG.abel = n => {
  if(!n||!save.eater||!save.s_ab2) return A0_(n);
  if(save.r_abel) return save.ab===2?[['I had it all ready. A hundred years of it. And I said, “Nice weather.”','She said, “Isn’t it?” We’ve been talking ever since.'],['I did say it, in the end. She said, “What for?”']][n%2]:[['She comes round most nights. We don’t say much.','I’ve unpacked.'],['Do you know how big she is? You don’t, from the front.']][n%2];
  if(!save.abq) return {lines:['If she asks, you haven’t seen me.','She will ask. She’s up at the top of everything, where you had that lunch. She’ll have felt me walking about.','I’ll tell her myself. I’ve only got the beginning, the middle and the end left to do.'],end:() => { save.abq = true; store(); sfx('quest',{vol:.7}); }};
  if(save.ab===1) return {lines:['You told her.','I was very cross with you, for about a minute.','Then the whole sky turned round. She said, “It was quite roomy, actually.” That’s all. All those years, and it was quite roomy.','I haven’t got anything to practise any more. You’d better have this.'],end:() => { save.r_abel = true; store(); abelGift(); }};
  if(save.ab===2) return {lines:['You saw her. And you didn’t say. I’d know. She laughs, and it comes up through the floor.','That was good of you.','...It means I’ll have to go myself, doesn’t it.','Right. Here, hold this. I’ll need both hands for the stairs.'],end:() => { save.r_abel = true; store(); abelGift(() => { fade = 1; errandPlace(); }); }};
  return ['You haven’t been up there, have you? You’d tell me if you had.','No. Don’t tell me.']; }; }
const abelGift = then => { save.k31 = true; putOn('k31'); store(); giveTo('k31',CHARMS.k31[0],'abel',then); };
/* το δωμάτιό του, όταν εκείνη κοιτάζει πια κι από εδώ */
function lunaDraw(vis){ const v = VEILS.find(v => v.npc==='abel'); if(save.ab!==1||!save[v.id]) return; const X = (vx_(v,9)+.5)*TS, Y = (v.y+1)*TS; if(!vis(X,Y,120)) return; g.fillStyle = '#d8ccf8'; for(let k=0;k<3;k++){ g.globalAlpha = .07+.02*Math.sin(t*1.3+k); for(let y=-88;y<0;y++){ const w = Math.round((16+(y+88)*.34)*(1-k*.27)); g.fillRect(Math.round(X-(y+88)*.12-w),Y+y,w*2,1); } } g.globalAlpha = 1; lamp(X,Y-40,100,[205,195,255]); lamp(X,Y-12,70,[205,195,255]); }

/* ============ ΤΑ ΕΠΑΘΛΑ ============ */
BAG.r_wat = ['The Watchman’s Ring','Eight hooks for eight keys. Nobody has locked a door since.']; BAG.r_melpo = ['The Empty Cell','It was the only one in the whole hive with nothing in it. She was very proud of it.']; BAG.r_errata = ['The Bookmark','A ribbon. It has kept the same place for a hundred years, in a book that isn’t there any more.'];
for(const k of ['r_wat','r_melpo','r_errata']) PLAIN[k] = 'Room for one more charm.';
ICON.r_wat = b => { for(let i=0;i<40;i++){ const a = i*.157; b.rect(Math.cos(a)*5.4-.5,-2+Math.sin(a)*5.4-.5,2,2,i>18&&i<34?'#ffe08a':'#b87a24'); } for(const [x,c,d] of [[-4,'#8b8f86','#d9dccb'],[2,'#c9822a','#ffd878']]){ b.line(x,3,x-1,9,c,2); b.px(x-1,4,d); b.rect(x+1,8,2,1,c); b.rect(x+1,6,2,1,c); } };
ICON.r_melpo = b => { hx(b,0,0,9,'#8a5210'); hx(b,0,0,8,'#f0a830'); hx(b,-.6,-.6,7,'#ffd878'); hx(b,0,0,5.6,'#3a1c08'); hx(b,.6,1,4,'#1a0e08'); b.line(-5,-5,-1,-7,'#fff6d0'); };
ICON.r_errata = b => { b.poly([[-3,-9],[4,-9],[4,8],[0,4],[-3,8]],'#a82430'); b.rect(-3,-9,2,16,'#f06a5a'); b.rect(-3,-9,8,1,'#ffb0a0'); b.rect(-2,-5,6,1,'#ffc84a'); b.rect(-2,-3,6,1,'#c9822a'); b.ell(1,1,1.6,1.6,'#ffc84a'); };
CHARMS.k31 = ['Somebody’s Good Wish','He only ever wanted to say sorry. He’s carried it a very long way.']; PLAIN.k31 = 'Stand still for 4 seconds and you get one life back. Once between rests.';
ICON.k31 = b => { b.ell(0,0,8,8,'#c4b6ea'); b.ell(-1,-1,6.6,6.6,'#ece4fc'); b.ell(4,-3,6,6,'#2c2450'); b.line(-5,1,-2,2,'#5a4c94'); b.px(-6,0,'#5a4c94'); b.px(-1,1,'#5a4c94'); b.rect(3,-5,3,1,'#ffffff'); b.px(4,-4,'#ffffff'); b.rect(3,-3,3,1,'#ffffff'); b.px(7,0,'#ffe08a'); };
function restWish(dt){ if(p.sit){ p.dozed = 0; p.doze = 0; return; } if(!has('k31')||p.dozed||dead||!p.floor||Math.abs(p.vx)>4||p.atk>0||p.swing>0||p.hurtT>0||p.hp>=maxHp()){ p.doze = 0; return; } p.doze = (p.doze||0)+dt; if(p.doze>1&&Math.random()<dt*9) bits.push({x:p.x+rand(-12,12),y:p.y-2,vx:0,vy:rand(-34,-16),life:.7,c:Math.random()<.5?'#ece4fc':'#c4b6ea',s:1,g:0,dust:1}); if(p.doze>=4){ p.dozed = 1; p.doze = 0; p.hp++; p.lit = .5; sfx('heal'); fx('parry',p.x,p.y+18); bitsAt(p.x,p.y-10,22,['#ffffff','#ece4fc','#c4b6ea'],110,60,2); } }

/* ============ ΠΟΥ ΣΤΕΚΕΤΑΙ Ο ΚΑΘΕΝΑΣ ============ */
function errandPlace(far){ const o = id => NPCS.find(n => n.id===id), W = o('wat'); W.busy = 0;
  if(save.r_wat){ if(far||save.wx===undefined||save.wat===2){ save.wat = 2; [W.x,W.y] = WATPOST; } else { W.x = save.wx/TS; W.y = save.wy/TS; } } else if(!save.wat) [W.x,W.y] = save.queen?WAT0:[-99,-99]; else { W.x = (save.wx??WAT0[0]*TS)/TS; W.y = (save.wy??WAT0[1]*TS)/TS; W.busy = 1; }
  DOZE.forEach((q,i) => { const D = o('doze'+i), on = save.mq===1&&!save.r_melpo&&!save['mz'+i]; D.x = on?q[0]:-99; D.y = on?q[1]:-99; });
  { const M = o('worm'), on = chasing(); M.busy = 1; if(on){ save.t_worm = 1; const q = BURROW[caughtN()].at[2]; M.x = q[0]; M.y = q[1]; } else { delete save.t_worm; M.x = M.y = -99; } }
  const L = o('luna'); L.x = save.eater?LUNAX[0]:-99; L.y = save.eater?LUNAX[1]:-99; if(save.r_abel&&save.ab===2&&save.eater){ const A = o('abel'); A.x = LUNAX[0]+5.4; A.y = LUNAX[1]; } }
function errandReset(){ wormS = null; letters = []; watS = null; flown = []; beeK = (save.kills||{}).bee||0; errandPlace(true); if(save.wat===1&&!save.r_wat) watS = watNew(); }
function errandStep(dt){ if(rush) return; watStep(dt); hiveFeel(); restWish(dt); wormStep(dt); for(const f of flown) f.t += dt; if(flown.length) flown = flown.filter(f => f.t<1.7);
  if(save.r_wat&&save.wat===1){ const W = NPCS.find(n => n.id==='wat'); if(!inTown()&&Math.hypot(p.x-W.x*TS,p.y-W.y*TS)>420) errandPlace(true); } const L = NPCS.find(n => n.id==='luna'); if(!!save.eater!==(L.x>0)||!save.wat&&!save.r_wat&&!!save.queen!==(NPCS.find(n => n.id==='wat').x>0)) errandPlace(); }
function errandDraw(vis){ if(rush) return; if(save.eater){ const X = LUNAX[0]*TS, Y = LUNAX[1]*TS; if(vis(X,Y,80)){ g.fillStyle = '#d8ccf8'; for(let k=0;k<3;k++){ g.globalAlpha = .1+.03*Math.sin(t*1.7+k); for(let y=-22;y<-1;y++){ const w = Math.round((13+(y+22)*.5)*(1-k*.27)); g.fillRect(X-w,Y+y,w*2,1); } } g.globalAlpha = 1; lamp(X,Y-34,130,[205,195,255]); } } watDraw(vis); flownDraw(vis); lunaDraw(vis); wormDraw(vis); const W = NPCS.find(n => n.id==='wat'); if(save.r_wat&&vis(W.x*TS,W.y*TS)) lamp(W.x*TS+(p.x<W.x*TS?-20:20),W.y*TS-30,76,WARM); }
