// Ήχοι και μουσική, φτιαγμένα επί τόπου με WebAudio (κανένα αρχείο).
const Snd = (() => {
  let ac, out, mus, sfx, nz, on = true, mon = true, timer, nextT = 0, stp = 0, mood = 0;
  function start() {
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; out = ac.createGain(); out.gain.value = .9; out.connect(c).connect(ac.destination); mus = ac.createGain(); mus.gain.value = mon ? .34 : 0; mus.connect(out); sfx = ac.createGain(); sfx.gain.value = on ? 1 : 0; sfx.connect(out);
      nz = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; nextT = ac.currentTime + .1; timer = setInterval(sched, 60); }
    if (ac.state !== 'running') ac.resume().catch(() => {});
  }
  const env = (g, t, a, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  function noise(t, d, v, f, q = 1, ty = 'bandpass', f2, to = sfx) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; b.type = ty; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); b.Q.value = q; env(g, t, .004, v, d); s.connect(b).connect(g).connect(to); s.start(t, Math.random() * .5, d + .1); }
  function tone(t, d, v, f, f2, ty = 'sine', to = sfx, a = .003) { const o = ac.createOscillator(), g = ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); env(g, t, a, v, d); o.connect(g).connect(to); o.start(t); o.stop(t + d + .1); }
  function play(n, p = 0, c = 0) {
    if (!ac || ac.state !== 'running' || !on) return; const t = ac.currentTime + .002, r = .92 + Math.random() * .16;
    switch (n) {
      case 'hit': noise(t, .07 + p * .03, .9, 1500 * r, .7, 'bandpass', 300); tone(t, .12 + p * .06, .8 + p * .1, (190 - p * 25) * r, 46); noise(t, .025, .8, 4200 * r, .6); if (p > 1) { tone(t, .34, .8, 95, 30); noise(t + .02, .25, .35, 500, .5, 'lowpass', 90); } break;
      case 'block': noise(t, .05, .5, 2600 * r, 2); tone(t, .16, .22, 640 * r, 480, 'triangle'); tone(t, .1, .35, 170, 80); break;
      case 'armor': tone(t, .4, .3, 380 * r, 360, 'square'); tone(t, .5, .22, 911 * r, 900, 'triangle'); noise(t, .05, .6, 3200, 1); break;
      case 'swing': noise(t, .13 + p * .04, .16 + p * .07, (700 + p * 100) * r, 1.4, 'bandpass', 1900 - p * 400); break;
      case 'jump': case 'dash': noise(t, .16, .14, 500, .8, 'bandpass', 1300); break;
      case 'land': tone(t, .1, .3, 110, 50); noise(t, .05, .1, 400); break;
      case 'thud': case 'wall': tone(t, .28, .9, 100, 34); noise(t, .2, .5, 420, .5, 'lowpass', 90); break;
      case 'cast': case 'rise': if (c === 2) { noise(t, .5, .5, 400, .6, 'bandpass', 1500); tone(t, .35, .4, 120, 260, 'sawtooth'); } else if (c === 0) { tone(t, .5, 1, 90, 28); noise(t, .45, .6, 700, .5, 'lowpass', 80); } else if (c === 1) { tone(t, .3, .25, 1500, 420, 'sawtooth'); noise(t, .25, .4, 3000, 2, 'bandpass', 900); } else noise(t, .6, .6, 300, .9, 'bandpass', 1500); break;
      case 'blink': tone(t, .22, .25, 260, 1400, 'triangle'); noise(t, .22, .3, 900, 2, 'bandpass', 4000); break;
      case 'clash': noise(t, .4, .7, 1800, .5, 'bandpass', 200); tone(t, .4, .6, 300, 50); break;
      case 'grab': case 'tech': noise(t, .06, .5, 900, 1); tone(t, .1, .4, 200, 110); break;
      case 'super': noise(t, .8, .5, 200, .8, 'bandpass', 4200); tone(t, .8, .35, 70, 420, 'sawtooth'); tone(t + .1, 1, .8, 60, 40); break;
      case 'suphit': tone(t, .5, 1, 130, 30); noise(t, .3, .6, 1200, .5, 'bandpass', 200); break;
      case 'supend': tone(t, 1.1, 1, 110, 24); noise(t, 1, .8, 1400, .4, 'lowpass', 60); break;
      case 'ko': tone(t, 1.4, 1, 120, 26); noise(t, .9, .7, 1000, .4, 'lowpass', 60); for (const [i, f] of [196, 233, 294].entries()) tone(t, 1.6, .12, f, f * .99, 'sawtooth', sfx, .02 + i * .01); break;
      case 'round': tone(t, 1.5, .5, 98, 97, 'sawtooth', sfx, .02); tone(t, 1.6, .35, 147, 146, 'sawtooth', sfx, .02); tone(t, .5, .9, 90, 40); break;
      case 'go': tone(t, .9, .35, 392, 390, 'sawtooth', sfx, .01); tone(t, .9, .3, 294, 293, 'sawtooth', sfx, .01); tone(t, .5, 1, 110, 38); noise(t, .5, .3, 5000, .4, 'highpass'); break;
      case 'won': [294, 370, 440, 587].forEach((f, i) => tone(t + i * .11, .5, .2, f, f, 'triangle', sfx, .01)); break;
      case 'tap': tone(t, .07, .22, 520, 760, 'triangle'); break; case 'ok': tone(t, .1, .25, 440, 440, 'triangle'); tone(t + .08, .2, .25, 660, 660, 'triangle'); break;
    }
  }
  // μουσική: κρουστά + λύρα σε δρόμο χιτζάζ, παράγεται ζωντανά
  const SC = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16], RT = [[146.8, 104], [130.8, 112], [164.8, 98], [146.8, 82]];
  const K1 = 'x..x..x.x..xx.x.', K2 = 'x...x..xx.x.x..x', SN = '....x.......x..x', PH = [[0, 2, 4, 3, 2, 1], [4, 5, 4, 2, 3, 1], [7, 6, 5, 4, 5, 2], [2, 1, 0, 1, 2, 0]]; let ph = PH[0], pi = 0;
  function sched() {
    if (!ac || ac.state !== 'running' || !mon) { if (ac) nextT = ac.currentTime + .1; return; } if (nextT < ac.currentTime - .3) nextT = ac.currentTime + .05;
    const [root, bpm] = RT[mood], d = 60 / bpm / 4;
    while (nextT < ac.currentTime + .22) {
      const t = nextT, s = stp % 16, bar = Math.floor(stp / 16), hot = mood < 3;
      if ((hot ? (bar % 4 === 3 ? K2 : K1) : 'x.......x.......')[s] === 'x') { tone(t, .22, 1, s ? 105 : 125, 42, 'sine', mus); noise(t, .04, .3, 900, .7, 'bandpass', 200, mus); }
      if (hot && SN[s] === 'x') { noise(t, .09, .45, 1900, .9, 'bandpass', 900, mus); tone(t, .07, .3, 260, 180, 'triangle', mus); } if (hot && s % 2 === 0) noise(t, .025, s % 4 ? .13 : .2, 7000, .7, 'highpass', 0, mus);
      if (s === 0) { const n = [0, 0, 1, 0, 0, 5, 1, 0][bar % 8], f = root / 2 * Math.pow(2, SC[n] / 12); tone(t, d * 15, .3, f, f, 'sawtooth', dr(), .05); tone(t, d * 15, .22, f * 1.498, f * 1.498, 'sawtooth', dr(), .08); ph = PH[(Math.random() * PH.length) | 0]; pi = 0; }
      if ((hot ? 'x.xx.x.xx...x...' : 'x..x..x.........')[s] === 'x' && bar % 4 !== 3 && pi < ph.length) { const f = root * 2 * Math.pow(2, SC[ph[pi++]] / 12); tone(t, .28, .24, f, f, 'sawtooth', dr(), .004); tone(t, .3, .16, f * 2.003, f * 2, 'triangle', mus, .003); }
      stp++; nextT += d;
    }
  }
  let lp; const dr = () => { if (!lp) { lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 1; lp.connect(mus); } return lp; };
  return { start, play, music: m => { if (m !== mood) { mood = m; stp = 0; } }, set(a, b) { on = a; mon = b; if (ac) { sfx.gain.value = a ? 1 : 0; mus.gain.value = b ? .34 : 0; } }, sleep() { ac && ac.suspend().catch(() => {}); } };
})();
