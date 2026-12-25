/* ============ ΧΕΙΡΙΣΜΟΣ: κάθε κίνηση δένεται όπου θέλει ο παίκτης. Πληκτρολόγιο, ποντίκι, χειριστήριο ============
   Ο αριστερός μοχλός, το Esc και τα κουμπιά των μενού (A, B, σταυρός) μένουν πάντα ίδια, ώστε να μην κλειδωθεί κανείς έξω. */
const ACTS = [['left','Left'],['right','Right'],['up','Up'],['down','Down'],['jump','Jump'],['attack','Attack'],['dash','Dash'],['spark','Fire'],['heal','Heal'],['swap','Weapon'],['map','Map'],['pause','Pause']];
const KEYDEF = {
  key:{left:['ArrowLeft','KeyA'],right:['ArrowRight','KeyD'],up:['ArrowUp','KeyW'],down:['ArrowDown','KeyS'],jump:['Space','KeyZ'],attack:['KeyX','KeyJ'],dash:['KeyC','KeyK','ShiftLeft'],spark:['KeyV','KeyL','KeyF'],heal:['KeyQ','KeyH'],swap:['KeyE','KeyR'],map:['KeyM'],pause:['KeyP']},
  mouse:{attack:['m0'],dash:['m2'],spark:['m1']},
  pad:{left:['b14'],right:['b15'],up:['b12'],down:['b13'],jump:['b0'],attack:['b2'],dash:['b1','b7'],spark:['b3','b5'],heal:['b4','b6'],swap:['b10','b11'],map:['b8'],pause:['b9']}
};
const NSLOT = {key:3,mouse:2,pad:2}, CTLKEY = 'waneling-controls', RIGHTID = {key:/^\w{1,24}$/,mouse:/^(m[0-9]|w[ud])$/,pad:/^(b\d{1,2}|a[2-9][+-])$/};
const NOKEY = /^(Escape|Meta|OS|Control|F\d|ContextMenu|Unidentified$|$)/;
let BIND = null;
const bindDef = d => Object.fromEntries(ACTS.map(([a]) => [a,[...(KEYDEF[d][a]||[])]]));
function bindApply(){ for(const k of Object.keys(KEYS)) delete KEYS[k]; for(const [a] of ACTS) for(const c of BIND.key[a]) if(c) KEYS[c] = a; }
function bindLoad(){ let o = null; try{ o = JSON.parse(localStorage.getItem(CTLKEY)); }catch{} BIND = {}; for(const d in KEYDEF){ BIND[d] = bindDef(d); const q = o&&o[d]; if(!q||typeof q!=='object') continue; const used = new Set(); for(const [a] of ACTS) if(Array.isArray(q[a])) BIND[d][a] = q[a].slice(0,NSLOT[d]).map(c => typeof c==='string'&&RIGHTID[d].test(c)&&!(d==='key'&&NOKEY.test(c))&&!used.has(c)?(used.add(c),c):null); } if(!BIND.pad.pause.some(Boolean)) BIND.pad = bindDef('pad'); }
function bindSave(){ bindApply(); try{ localStorage.setItem(CTLKEY,JSON.stringify(BIND)); }catch{} }
const bound = (d,a,c) => BIND[d][a].includes(c);
/* Esc και ό,τι έχει δεθεί για παύση ή χάρτη: κλείνουν ό,τι είναι ανοιχτό */
const outKey = c => c==='Escape'||KEYS[c]==='pause'||KEYS[c]==='map';

/* --- ποντίκι μέσα στο παιχνίδι --- */
function mouseAct(id){ return ACTS.find(([a]) => bound('mouse',a,id))?.[0]; }
const mousePlay = () => mode==='play'&&!paused&&!travel&&!talk&&!A0&&!shop&&!touchUI, mouseOn = new Map(); let wheelT = 0;
function actOnce(a){ if(a==='map'){ openMap(); return true; } if(a==='pause'){ pause(true); return true; } return false; }
cv.addEventListener('mousedown',e => { if(!mousePlay()) return; const a = mouseAct('m'+e.button); if(e.button) e.preventDefault(); if(!a||actOnce(a)) return; mouseOn.set(e.button,a); press(a); });
addEventListener('mouseup',e => { if(e.button>2) e.preventDefault(); const a = mouseOn.get(e.button); if(a){ mouseOn.delete(e.button); if(![...mouseOn.values()].includes(a)) release(a); } });
addEventListener('blur',() => mouseOn.clear());
cv.addEventListener('wheel',e => { if(!mousePlay()||Math.abs(e.deltaY)<4) return; const n = performance.now(), a = mouseAct(e.deltaY<0?'wu':'wd'); if(!a||n-wheelT<170) return; wheelT = n; if(actOnce(a)) return; press(a); setTimeout(() => release(a),70); },{passive:true});

/* --- εικονίδια: μικρά πίξελ γράμματα, κουμπιά χειριστηρίου, ποντίκι --- */
const G35 = {A:[2,5,7,5,5],B:[6,5,6,5,6],X:[5,5,2,5,5],Y:[5,5,2,2,2],L:[4,4,4,4,7],R:[6,5,6,5,5],Z:[7,1,2,4,7],0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,3,1,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,1,2,2],8:[7,5,7,5,7],9:[7,5,7,1,7]};
const tiny = (b,s,x,y,c,k=1) => { for(const q of s){ G35[q].forEach((r,j) => { for(let i=0;i<3;i++) if(r>>(2-i)&1) b.rect(x+i*k,y+j*k,k,k,c); }); x += 4*k; } };
let padKind = 'xbox';
const padSort = id => /xbox|xinput|045e/i.test(id)?'xbox':/playstation|dualsense|dualshock|054c|wireless controller/i.test(id)?'ps':/nintendo|switch|joy-?con|057e|pro controller/i.test(id)?'nin':'xbox';
const arrowIn = (b,d,x,y,c) => { for(let i=0;i<4;i++){ if(d==='up') b.rect(x-i,y-3+i,i*2+1,1,c); if(d==='down') b.rect(x-i,y+3-i,i*2+1,1,c); if(d==='left') b.rect(x-3+i,y-i,1,i*2+1,c); if(d==='right') b.rect(x+3-i,y-i,1,i*2+1,c); } if(d==='up'||d==='down') b.rect(x-1,d==='up'?y+1:y-3,3,3,c); else b.rect(d==='left'?x+1:x-3,y-1,3,3,c); };
function ctlIcon(id){ return sprite('ctl'+padKind+id,26,22,13,11,b => {
  const lt = '#fff3c0', dk = '#1a1420', cap = (C,r=8) => { b.ell(0,1,r,r,'#0a0810'); b.ell(0,0,r,r,C[1]); b.ell(-1,-1,r-2,r-2,C[0]); b.ell(0,0,r-2,r-2,C[1]); b.rect(-3,-r+1,5,1,C[0]); }, n = +id.slice(1);
  if(/^Arrow/.test(id)) return arrowIn(b,id.slice(5).toLowerCase(),0,0,lt);
  if(id[0]==='m'||id[0]==='w'){ b.ell(0,-3,7,7,'#0a0810'); b.ell(0,3,7,7,'#0a0810'); b.rect(-7,-3,15,6,'#0a0810'); b.ell(0,-3,6,6,'#8a7c94'); b.ell(0,3,6,6,'#8a7c94'); b.rect(-6,-3,13,6,'#8a7c94'); b.rect(-5,1,2,5,'#b8aac0'); const H = '#ff6a4a'; for(let y=-9;y<0;y++) for(let x=-6;x<7;x++) if(Math.hypot(x,(y+3)*(y<-3?1:0))<6.3){ if(id==='m0'&&x<0||id==='m2'&&x>0) b.px(x,y,x<-3||y<-7?'#ff9a7a':H); } b.rect(0,-9,1,9,dk); b.rect(-6,0,13,1,dk); b.rect(-1,-7,3,5,dk); b.rect(0,-6,1,3,id==='m1'?'#ffffff':'#c8bcd0'); if(id==='m1'){ b.rect(-1,-7,3,5,H); b.rect(0,-6,1,3,'#ffffff'); } if(id[0]==='w'){ arrowIn(b,id==='wu'?'up':'down',10,-3,lt); } if(n===3||n===4){ b.rect(-9,n===3?1:-4,4,4,dk); b.rect(-8,n===3?2:-3,3,2,H); } if(n>4) tiny(b,String(n),-1,4,lt); return; }
  if(id[0]==='a'){ cap(['#7a7088','#4a4258']); const ax = +id[1], s = id[2]==='+'; arrowIn(b,ax%2?(s?'down':'up'):s?'right':'left',0,0,lt); return; }
  if(n<4){ const ps = [['#3a4a7a','#1c2444','#8ab0ff'],['#6a2c3c','#3a1420','#ff7a7a'],['#5a3060','#301638','#ff9ad8'],['#2c5a4c','#123228','#7ae8b0']][n], xb = [['#5ac04a','#2c7a2c'],['#e8503a','#9a2420'],['#4a8ae8','#2450a0'],['#ffc040','#b07a18']][n]; if(padKind==='ps'){ cap(ps); const c = ps[2]; if(n===0){ b.line(-3,-3,3,3,c); b.line(3,-3,-3,3,c); } if(n===1) for(let a=0;a<6.3;a+=.2) b.px(Math.cos(a)*3.6,Math.sin(a)*3.6,c); if(n===2){ b.rect(-3,-3,7,1,c); b.rect(-3,3,7,1,c); b.rect(-3,-3,1,7,c); b.rect(3,-3,1,7,c); } if(n===3){ b.line(0,-4,-4,2,c); b.line(0,-4,4,2,c); b.rect(-4,2,9,1,c); } } else { cap(padKind==='nin'?['#6a6478','#3a3448']:xb); const c = (padKind==='nin'?'BAYX':'ABXY')[n]; tiny(b,c,-1,-2,'#ffffff'); } return; }
  if(n<8){ const w = n>5?1:0; b.rect(-10,-6,21,13,'#0a0810'); b.rect(-9,-6-w,19,12+w,'#6a6078'); b.rect(-9,-6-w,19,1,'#b0a4bc'); b.rect(-9,4,19,2,'#423a50'); const s = padKind==='nin'?['L','R','ZL','ZR'][n-4]:padKind==='ps'?['L1','R1','L2','R2'][n-4]:['LB','RB','LT','RT'][n-4]; if(s==='LT'||s==='RT'){ tiny(b,s[0],-4,-3,lt); b.rect(0,-3,3,1,lt); b.rect(1,-3,1,5,lt); } else tiny(b,s,s.length>1?-4:-1,-3,lt); return; }
  if(n===8||n===9){ cap(['#7a7088','#4a4258']); if(n===9) for(const y of [-3,0,3]) b.rect(-3,y,7,1,lt); else if(padKind==='nin') b.rect(-3,0,7,1,lt); else { b.rect(-4,-3,5,5,lt); b.rect(-3,-2,3,3,'#4a4258'); b.rect(-1,-1,5,5,lt); b.rect(0,0,3,3,'#4a4258'); } return; }
  if(n===10||n===11){ b.ell(0,1,9,9,'#0a0810'); b.ell(0,0,9,9,'#38304a'); b.ell(0,0,7,7,'#7a7088'); b.ell(0,0,5.4,5.4,'#544a64'); tiny(b,(n===10?'L':'R')+'3',-3,-2,lt); return; }
  if(n>11&&n<16){ for(const [x,y,w,h] of [[-3,-9,7,19],[-9,-3,19,7]]) b.rect(x-1,y-1,w+2,h+2,'#0a0810'); for(const [x,y,w,h] of [[-3,-9,7,19],[-9,-3,19,7]]) b.rect(x,y,w,h,'#5a5068'); const [x,y] = [[-3,-9],[-3,4],[-9,-3],[4,-3]][n-12]; b.rect(x,y,7-(n>13?1:0),n<14?6:7,'#ff6a4a'); b.rect(x,y,n<14?7:6,1,'#ffb098'); return; }
  cap(['#7a7088','#4a4258']); tiny(b,String(n),n>9?-4:-1,-2,lt); }); }
const KNAME = {Space:'Space',ShiftLeft:'Shift',ShiftRight:'R Shift',AltLeft:'Alt',AltRight:'R Alt',Enter:'Enter',Tab:'Tab',Backspace:'Back',CapsLock:'Caps',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:'\'',BracketLeft:'[',BracketRight:']',Backslash:'\\',Minus:'-',Equal:'=',Backquote:'`',IntlBackslash:'<',PageUp:'Pg Up',PageDown:'Pg Dn',Insert:'Ins',Delete:'Del',NumpadAdd:'Num +',NumpadSubtract:'Num -',NumpadMultiply:'Num *',NumpadDivide:'Num /',NumpadEnter:'Num En',NumpadDecimal:'Num .'};
const keyName = c => KNAME[c]||c.replace(/^(Key|Digit|Arrow)/,'').replace(/^Numpad/,'Num ').slice(0,7);
const padName = c => c[0]==='a'?'Right stick '+c.slice(1):['A','B','X','Y','Left bumper','Right bumper','Left trigger','Right trigger','View','Menu','Left stick press','Right stick press','D-pad up','D-pad down','D-pad left','D-pad right'][+c.slice(1)]||'Button '+c.slice(1);
const mouseName = c => ({m0:'Left button',m1:'Middle button',m2:'Right button',wu:'Wheel up',wd:'Wheel down'})[c]||'Button '+c.slice(1);

/* --- η οθόνη --- */
let kdev = 'key', ask = null, eat = 0, askW = 0; const ksay = s => { $('kmsg').textContent = s; };
const KASK = {key:'Press a key.',mouse:'Click a button, or turn the wheel.',pad:'Press a button.'};
function keysDraw(){ for(const b of $('ktabs').children){ const on = b.dataset.d===kdev; b.classList.toggle('hot',on); b.setAttribute('aria-pressed',on); } const G_ = $('kgrid'), at = document.activeElement?.dataset?.at; G_.textContent = ''; G_.className = kdev==='pad'?'pad_':kdev;
  for(const [a,name] of ACTS){ const r = document.createElement('div'); r.className = 'kr'; const n = document.createElement('span'); n.textContent = name; r.append(n);
    for(let i=0;i<NSLOT[kdev];i++){ const c = BIND[kdev][a][i], q = document.createElement('button'), esc = kdev==='key'&&a==='pause'&&i===NSLOT.key-1; q.className = 'kc'; q.dataset.at = a+i;
      if(esc){ q.textContent = 'Esc'; q.disabled = true; } else { q.onclick = () => askFor(a,i); const on = ask&&ask.a===a&&ask.i===i; if(on){ q.classList.add('ask'); q.textContent = '...'; } else if(!c) q.classList.add('none'); else if(kdev==='key'&&!/^Arrow/.test(c)) q.textContent = keyName(c); else { const s = ctlIcon(c), v = document.createElement('canvas'); v.width = s.width; v.height = s.height; v.getContext('2d').drawImage(s,0,0); q.append(v); } }
      q.setAttribute('aria-label',name+': '+(esc?'Escape':!c?'none':kdev==='key'?keyName(c):kdev==='mouse'?mouseName(c):padName(c))); r.append(q); } G_.append(r); }
  if(at) G_.querySelector('[data-at="'+at+'"]')?.focus({preventScroll:true}); }
function keysShow(on){ if(on&&mode!=='menu') return; const e = $('keys'); if(e.hidden===!on) return; ask = null; e.hidden = !on; SND.play('ui'); if(!on){ $('kbtn').focus({preventScroll:true}); if(!padOn) document.activeElement?.blur(); return; } kdev = padOn?'pad':'key'; ksay(''); keysDraw(); $('kgrid').scrollTop = 0; if(padOn) $('kgrid').querySelector('button')?.focus({preventScroll:true}); }
function askFor(a,i){ if(performance.now()<eat) return; if(ask){ askEnd(); return; } ask = {d:kdev,a,i,held:new Set()}; if(kdev==='pad') for(const id of padHeld()) ask.held.add(id); clearTimeout(askW); askW = setTimeout(askEnd,8000); SND.play('ui'); ksay(KASK[kdev]+(BIND[kdev][a][i]?' The same one clears it.':'')); keysDraw(); }
function askEnd(){ if(!ask) return; ask = null; clearTimeout(askW); ksay(''); keysDraw(); }
function askNo(){ const q = $('kgrid').querySelector('.ask'); if(q){ q.classList.remove('no'); void q.offsetWidth; q.classList.add('no'); } SND.play('clank',{vol:.5}); }
/* το ίδιο κουμπί ξανά το σβήνει. Αν το είχε άλλη κίνηση, παίρνει αυτό που αφήνουμε */
function askGot(c){ const {d,a,i} = ask, B = BIND[d], old = B[a][i]||null; if(c===old){ if(d==='pad'&&a==='pause'&&B[a].filter(Boolean).length<2){ askNo(); return; } B[a][i] = null; }
  else { let who = null; for(const [q] of ACTS) B[q].forEach((v,k) => { if(v===c) who = [q,k]; }); if(who&&!old&&d==='pad'&&who[0]==='pause'&&a!=='pause'&&B.pause.filter(Boolean).length<2){ askNo(); return; } if(who) B[who[0]][who[1]] = old; while(B[a].length<i) B[a].push(null); B[a][i] = c; }
  eat = performance.now()+350; bindSave(); SND.play('tab'); askEnd(); }
/* χειριστήριο: ποια κουμπιά είναι κάτω τώρα */
const padRaw = (c,id) => id[0]==='b'?!!(c.buttons[+id.slice(1)]&&(c.buttons[+id.slice(1)].pressed||c.buttons[+id.slice(1)].value>.5)):(c.axes[+id[1]]||0)*(id[2]==='+'?1:-1)>.6;
let padNow = null;
const padHeld = () => { const c = padNow, o = []; if(c){ c.buttons.forEach((_,i) => { if(padRaw(c,'b'+i)) o.push('b'+i); }); if(c.mapping==='standard') for(const a of [2,3]) for(const s of '+-') if(padRaw(c,'a'+a+s)) o.push('a'+a+s); } return o; };
/* επιστρέφει true όσο η οθόνη περιμένει κουμπί, για να μην κουνηθεί τίποτε άλλο */
function padAsk(){ if(!ask) return false; const l = padHeld(); if(ask.d!=='pad'){ if(l.includes('b1')&&!ask.b1) askEnd(); return true; } for(const id of [...ask.held]) if(!l.includes(id)) ask.held.delete(id); const n = l.find(id => !ask.held.has(id)); if(n){ ask.held = new Set(l); askGot(n); if(ask) ask.held.add(n); } return true; }
$('kbtn').onclick = () => keysShow(true); $('kdone').onclick = () => keysShow(false);
$('kreset').onclick = () => { if(performance.now()<eat) return; ask = null; BIND[kdev] = bindDef(kdev); bindSave(); SND.play('relic'); ksay('Back to the start.'); keysDraw(); };
for(const b of $('ktabs').children) b.onclick = () => { if(performance.now()<eat) return; ask = null; clearTimeout(askW); kdev = b.dataset.d; SND.play('tab'); ksay(''); keysDraw(); };
const keysOn = () => !$('keys').hidden;
addEventListener('keydown',e => { if(!keysOn()) return; e.stopImmediatePropagation();
  if(ask){ e.preventDefault(); if(e.repeat) return; if(e.code==='Escape'){ askEnd(); return; } if(ask.d!=='key') return; NOKEY.test(e.code)?askNo():askGot(e.code); return; }
  if(e.code==='Escape'){ if(!e.repeat) keysShow(false); return; } const d = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.code]; if(d){ e.preventDefault(); focusGo('#keys',d); } },true);
addEventListener('keyup',e => { if(keysOn()&&performance.now()<eat) e.preventDefault(); },true);
$('keys').addEventListener('pointerdown',e => { if(!ask) return; e.preventDefault(); e.stopPropagation(); if(e.pointerType!=='mouse'||ask.d!=='mouse'){ if(!e.target.closest?.('.ask,#ktabs,#kreset,#kdone')) askEnd(); return; } askGot('m'+e.button); },true);
$('keys').addEventListener('mousedown',e => { if(e.button) e.preventDefault(); });
$('keys').addEventListener('click',e => { if(performance.now()<eat){ e.preventDefault(); e.stopPropagation(); } },true);
$('keys').addEventListener('wheel',e => { if(!ask||ask.d!=='mouse') return; e.preventDefault(); if(Math.abs(e.deltaY)>=4) askGot(e.deltaY<0?'wu':'wd'); },{passive:false});
bindLoad(); bindApply();

/* μετάλλιο στο αρχικό μενού: ένα χειριστήριο */
const kArt = R => sprite('btnkeys'+R,R*2+8,R*2+10,R+4,R+4,b => { b.ell(0,2,R,R,'#07060b'); medal(b,R,['#241430','#46285a','#8a5aa8','#e8c8ff'],false,0,GOLDR); const L = '#fff3c0', D = '#b07a30'; b.rect(-6,-4,13,6,L); b.ell(-6,1,3,4,L); b.ell(6,1,3,4,L); b.rect(-3,2,7,2,'#46285a'); b.rect(-8,4,3,1,D); b.rect(6,4,3,1,D); b.rect(-6,-1,4,1,'#46285a'); b.rect(-5,-2,1,3,'#46285a'); b.px(4,-2,'#d8322f'); b.px(6,-1,'#d8322f'); b.px(4,0,'#46285a'); b.px(2,-1,'#46285a'); b.rect(-5,-5,3,1,D); b.rect(3,-5,3,1,D); });
function kDraw(r){ const R = Math.min(r.w,r.h)/2-1|0, X = r.x+(r.w>>1), Y = r.y+(r.h>>1)-1; u.drawImage(kArt(R),X-R-4,Y-R-4); }
