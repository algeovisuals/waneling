/* ============ ΗΧΟΣ: μουσική ανά περιοχή και εφέ. Πρωτότυπα, φτιαγμένα με κώδικα για αυτό το παιχνίδι ============ */
const SFX = {"coin": [103.0176, 0.3], "buy": [103.3676, 0.75], "jar": [104.1675, 0.5], "spill": [104.7175, 0.7], "slash1": [0.0, 0.2], "slash2": [0.25, 0.2], "slash3": [0.5, 0.22], "fslash": [0.7699, 0.3], "hit": [1.1199, 0.22], "kill": [1.3899, 1.3], "clang": [2.7398, 0.5], "clank": [3.2898, 0.22], "ping": [3.5598, 0.9], "jump": [4.5098, 0.2], "wing": [4.7597, 0.42], "land": [5.2297, 0.16], "step1": [5.4397, 0.07], "step2": [5.5596, 0.07], "dash": [5.6796, 0.32], "hurt": [6.0496, 1.0], "death": [7.0995, 5.2], "out": [12.3495, 0.7], "bench": [13.0995, 3.72], "lever": [16.8694, 1.26], "rumble": [18.1794, 3.6], "gate": [21.8294, 1.82], "item": [23.6994, 5.12], "relic": [28.8693, 3.56], "ignite": [32.4793, 0.8], "fizzle": [33.3293, 0.4], "heal": [33.7793, 2.73], "tick": [36.5592, 0.14], "flap": [36.7492, 0.24], "hop": [37.0392, 0.16], "spit": [37.2492, 0.28], "splat": [37.5791, 0.24], "snort": [37.8691, 0.55], "crash": [38.4691, 1.1], "roar": [39.619, 2.9], "slam": [42.569, 2.2], "stomp": [44.819, 0.25], "charge": [45.119, 0.7], "bossdie": [45.8689, 4.9], "ui": [50.8189, 0.12], "ok": [50.9888, 1.5699], "talk1": [52.6088, 0.055], "talk2": [52.7137, 0.055], "talk3": [52.8186, 0.055], "talk4": [52.9236, 0.055], "wall": [53.0285, 1.4], "crack": [54.4785, 0.14], "lantern": [54.6685, 2.5], "belln": [57.2185, 5.4], "cling": [62.6684, 0.12], "slide": [62.8384, 0.16], "warp": [63.0484, 1.2], "howl": [64.2983, 3.1], "page": [67.4483, 0.18], "orb": [67.6783, 0.35], "shriek": [68.0782, 1.9], "ice": [70.0282, 1.1], "saw": [71.1782, 0.4], "quest": [71.6282, 4.18], "moth": [75.8581, 3.1], "dawn": [79.0081, 8.1], "spark": [87.158, 0.32], "burn": [87.528, 0.45], "brazier": [88.028, 3.3099], "splash": [91.3879, 0.6], "swim": [92.0379, 0.26], "cannon": [92.3478, 2.1], "grow": [94.4978, 6.25], "equip": [100.7978, 0.65], "tab": [101.4977, 0.09], "bubble": [101.6377, 0.23], "nova": [101.9176, 1.0]};
/* διάρκεια λούπας σε δευτερόλεπτα· κάθε αρχείο έχει λίγο ακόμα στο τέλος, για να μην ακούγεται ένωση */
const mouthBuf = (c,n) => { const R = c.sampleRate, D = n==='nom'?.26:.62, b = c.createBuffer(1,R*D|0,R), d = b.getChannelData(0); let y1 = 0, y2 = 0, ph = 0; for(let i=0;i<d.length;i++){ const s = i/R, u = s/D, N_ = Math.random()*2-1; let x, f, q; if(n==='nom'){ const g1 = Math.exp(-s*34), g2 = s>.1?Math.exp(-(s-.1)*26)*Math.min(1,(s-.1)*90):0; ph += (190-u*80)/R; const v = (ph%1)*2-1; x = N_*(g1*.55+g2*.3)*(Math.random()<.5?1:.3)+v*(g1*.25+g2*.6); f = 420+900*Math.exp(-s*26)+(s>.1?500*Math.exp(-(s-.1)*20):0); q = .22; } else { const e = Math.sin(Math.min(1,u/.7)*3.14)*(.6+.4*Math.sin(s*150)); x = N_*(u<.7?e:0)+(u>.78?Math.sin(6.283*(190-240*(u-.78))*s)*Math.exp(-(u-.78)*26)*.9:0); f = 900+u*1700; q = .14; } const k = 2*Math.sin(Math.PI*Math.min(.16,f/R)); y1 += k*y2; const h_ = x-y1-q*3*y2; y2 += k*h_; d[i] = Math.tanh((y2*.9+y1*.35)*1.7)*.7*Math.min(1,(d.length-i)/300); } return b; };
SFX.nom = [0,.26]; SFX.slurp = [0,.62];
let LOOPS = {roots:57.6,menu:44.8,ice:48.0,temple:49.0909,works:43.6364,moon:53.3333,archive:48.9796,abyss:47.25,sky:46.08,hive:40.678,sea:46.4516,stage:48.8889,far:43.2727,dusk:45.7143,hours:48.0,glass:46.9565,boss:43.6364,boss2:33.75,act:42.8571,suitor:43.2,final:52.6027,vesper:50.5263,morrow:53.3333};
const SND = (() => {
  let ctx, made = {}, mus, sfx, low, bank, want = null, cur = null, fadeT = 1.5, bufs = new Map(), last = {};
  const vol = {music:3,sfx:3};
  try{ Object.assign(vol,JSON.parse(localStorage.getItem('yiayia-snd')||'{}')); }catch{}
  const lv = v => (v/4)**1.6;
  const load = u => fetch(u).then(r => { if(!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok,no) => ctx.decodeAudioData(b,ok,no)));
  function start(){                                   // μόνο μετά από άγγιγμα: έτσι το θέλουν τα κινητά
    if(ctx){ if(ctx.state!=='running' && !document.hidden) ctx.resume().catch(() => {}); return; }
    const A = window.AudioContext||window.webkitAudioContext; if(!A) return; ctx = new A();
    low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 18000; mus = ctx.createGain(); mus.gain.value = lv(vol.music); sfx = ctx.createGain(); sfx.gain.value = lv(vol.sfx)*.85;
    const c = ctx.createDynamicsCompressor(); c.threshold.value = -10; c.ratio.value = 5; low.connect(mus); mus.connect(c); sfx.connect(c); c.connect(ctx.destination);
    ctx.resume?.().catch(() => {}); load('snd/sfx.flac').catch(() => load('snd/sfx.wav')).then(b => bank = b).catch(() => {}); for(const k of [0,1,2]) setTimeout(() => { made[k] ??= hollowBuf(ctx,k); },2500+k*400);      // ίδιος ήχος, το ένα τρίτο σε μέγεθος· το wav μόνο αν ο browser δεν διαβάζει flac
    if(want){ const w = want; want = null; music(w,.4); }
  }
  function music(n,f=1.6){
    if(n===want) return; want = n; if(!ctx) return;
    if(cur){ const o = cur; cur = null; const now = ctx.currentTime; o.g.gain.cancelScheduledValues(now); o.g.gain.setValueAtTime(o.g.gain.value,now); o.g.gain.linearRampToValueAtTime(0,now+f); o.s.stop(now+f+.1); }
    if(!n) return;
    if(!bufs.has(n)) bufs.set(n,load('snd/'+n+'.mp3'));
    const job = bufs.get(n); bufs.delete(n); bufs.set(n,job); while(bufs.size>3) bufs.delete(bufs.keys().next().value);      // κρατάμε λίγα στη μνήμη
    job.then(b => { if(want!==n||cur) return; const s = ctx.createBufferSource(), g = ctx.createGain(), now = ctx.currentTime; s.buffer = b; s.loop = true; s.loopStart = .25; s.loopEnd = .25+LOOPS[n]; g.gain.setValueAtTime(0,now); g.gain.linearRampToValueAtTime(1,now+Math.max(.05,f)); s.connect(g); g.connect(low); s.start(now,.06); cur = {s,g,n}; }).catch(() => bufs.delete(n));
  }
  function play(n,o={}){
    played.push(n); if(played.length>60) played.shift();
    if(!ctx||!bank||ctx.state!=='running'||!vol.sfx) return; const now = ctx.currentTime; if(now-(last[n]||-1)<(o.gap??.04)) return; last[n] = now;
    const s = ctx.createBufferSource(), g = ctx.createGain(), m = SFX[n], r = (o.rate||1)*(1+(o.vary??.05)*(Math.random()*2-1)); s.buffer = n==='nom'||n==='slurp'?(made[n] ??= mouthBuf(ctx,n)):n==='hollow'?made[o.k||0] ??= hollowBuf(ctx,o.k||0):bank; s.playbackRate.value = r; g.gain.value = o.vol??1; s.connect(g);
    if(o.pan && ctx.createStereoPanner){ const p = ctx.createStereoPanner(); p.pan.value = Math.max(-.8,Math.min(.8,o.pan)); g.connect(p); p.connect(sfx); } else g.connect(sfx);
    s.start(now,m[0],m[1]);
  }
  const played = [];
  /* βροχή και αέρας: ένα κομμάτι θόρυβος που γυρίζει, περασμένο από φίλτρο */
  const airs_ = {}; let hissB = null;
  function air(k,v,f){ let o = airs_[k]; if(!ctx||ctx.state!=='running'||!o&&v<=.01) return; const now = ctx.currentTime;
    if(!hissB){ const n = ctx.sampleRate*3|0, F = 4000; hissB = ctx.createBuffer(1,n,ctx.sampleRate); const d = hissB.getChannelData(0); for(let i=0;i<n;i++) d[i] = Math.random()*2-1; for(let i=0;i<F;i++){ const u = i/F; d[i] = d[i]*Math.sqrt(u)+d[n-F+i]*Math.sqrt(1-u); } hissB.end_ = (n-F)/ctx.sampleRate; }
    if(!o){ const s = ctx.createBufferSource(), a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = hissB; s.loop = true; s.loopStart = 0; s.loopEnd = hissB.end_; a.type = k==='rain'?'highpass':'bandpass'; a.frequency.value = k==='rain'?700:380; a.Q.value = k==='rain'?.3:.9; b.type = 'lowpass'; b.frequency.value = f; g.gain.value = 0; s.connect(a); a.connect(b); b.connect(g); g.connect(sfx); s.start(); o = airs_[k] = {s,a,b,g,z:0}; }
    if(v<=.01){ o.z += .09; o.g.gain.setTargetAtTime(0,now,.2); if(o.z>2.5){ o.s.stop(); o.g.disconnect(); delete airs_[k]; } return; } o.z = 0; o.g.gain.setTargetAtTime(v*(k==='rain'?.11:.42),now,.25); (k==='rain'?o.b:o.a).frequency.setTargetAtTime(f,now,.3); if(k==='wind') o.b.frequency.setTargetAtTime(1500,now,.3); }
  function muffle(on,t=.5){ if(!ctx) return; const now = ctx.currentTime; low.frequency.cancelScheduledValues(now); low.frequency.setValueAtTime(low.frequency.value,now); low.frequency.exponentialRampToValueAtTime(on?420:18000,now+t); }
  function setVol(k,v){ vol[k] = v; try{ localStorage.setItem('yiayia-snd',JSON.stringify(vol)); }catch{} if(ctx){ mus.gain.setTargetAtTime(lv(vol.music),ctx.currentTime,.05); sfx.gain.setTargetAtTime(lv(vol.sfx)*.85,ctx.currentTime,.05); } }
  document.addEventListener('visibilitychange',() => { if(ctx) document.hidden ? ctx.suspend() : ctx.resume().catch(() => {}); });
  for(const e of ['pointerup','touchend','click','keydown']) addEventListener(e,start,{capture:true,passive:true});
  return {music,play,air,muffle,setVol,vol,played,get want(){return want},get cur(){return cur&&cur.n},get ctx(){return ctx},get ready(){return !!bank},get out(){return mus}};
})();
