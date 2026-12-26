// Η μάχη: καθαρή, ντετερμινιστική προσομοίωση (60 βήματα/δευτ.).
// Ίδια inputs => ίδιο αποτέλεσμα σε κάθε συσκευή. Γι' αυτό εδώ ΔΕΝ μπαίνουν Math.sin/pow/random, μόνο + - * /.
const Sim = (() => {
  const L = 1, R = 2, U = 4, D = 8, P = 16, K = 32, G = 64, S = 128, X = 256;
  const WALL = 6, G0 = 0.007, INTRO = 130, ROUND = 60 * 60, WINS = 2;

  const CH = [
    { id: 'talos',  n: 'ΤΑΛΩΣ',   hp: 108, w: 0.85, dm: 1.06, s1: 'slam', s2: 'charge' },
    { id: 'nyx',    n: 'ΝΥΞ',     hp: 98,  w: 1.25, dm: 1.0, s1: 'blade', s2: 'blink' },
    { id: 'phloga', n: 'ΦΛΟΓΑ',   hp: 100, w: 1.05, dm: 1.0, s1: 'fire', s2: 'rise' },
    { id: 'voreas', n: 'ΒΟΡΕΑΣ',  hp: 100, w: 1.0,  dm: 1.0, s1: 'gust', s2: 'spin' }
  ];

  // su: ξεκίνημα, ac: ενεργά, rc: επαναφορά, d: ζημιά, lv: H ψηλά / M μέση / L χαμηλά / O από πάνω
  // b: κουτί χτυπήματος [x0,x1,y0,y1], kb: σπρώξιμο, la: εκτόξευση, kd: πέφτει κάτω, nx: συνέχεια combo
  const MV = {
    jab:   { su: 6, ac: 3, rc: 10, d: 5, lv: 'H', hs: 18, bs: 12, kb: .035, b: [.2, 1.02, 1.25, 1.65], vx: .022, nx: { P: 'cross', K: 'kick' }, w: 0 },
    cross: { su: 7, ac: 3, rc: 13, d: 6, lv: 'H', hs: 20, bs: 13, kb: .04, b: [.2, 1.1, 1.2, 1.65], vx: .03, nx: { P: 'hook', K: 'high' }, w: 0 },
    hook:  { su: 10, ac: 4, rc: 20, d: 10, lv: 'M', hs: 26, bs: 14, kb: .085, b: [.2, 1.08, 1.1, 1.7], vx: .035, kd: 1, w: 1 },
    kick:  { su: 10, ac: 4, rc: 16, d: 9, lv: 'M', hs: 21, bs: 14, kb: .05, b: [.2, 1.25, .8, 1.35], vx: .02, nx: { K: 'high', P: 'cross' }, w: 1 },
    high:  { su: 13, ac: 4, rc: 20, d: 12, lv: 'M', hs: 26, bs: 15, kb: .1, b: [.2, 1.22, 1.1, 1.85], vx: .03, kd: 1, w: 2 },
    side:  { su: 14, ac: 4, rc: 20, d: 13, lv: 'M', hs: 26, bs: 16, kb: .125, b: [.2, 1.42, .8, 1.35], vx: .045, kd: 1, w: 2 },
    upper: { su: 9, ac: 5, rc: 20, d: 10, lv: 'M', hs: 30, bs: 14, kb: .011, b: [.05, .95, .8, 2.1], vx: .025, la: .142, w: 2 },
    sweep: { su: 11, ac: 4, rc: 21, d: 8, lv: 'L', hs: 24, bs: 13, kb: .03, b: [.2, 1.3, 0, .4], vx: .015, kd: 1, cr: 1, w: 1 },
    hammer:{ su: 19, ac: 4, rc: 20, d: 12, lv: 'O', hs: 30, bs: 16, kb: .04, b: [.2, 1.05, .5, 1.8], vx: .025, w: 2 },
    airP:  { su: 6, ac: 12, rc: 6, d: 8, lv: 'O', hs: 22, bs: 13, kb: .04, b: [.05, .95, .5, 1.4], air: 1, w: 1 },
    airK:  { su: 8, ac: 12, rc: 6, d: 10, lv: 'O', hs: 24, bs: 14, kb: .055, b: [.05, 1.15, .2, 1.1], air: 1, w: 1 },
    grab:  { su: 6, ac: 3, rc: 22, d: 0, lv: 'T', b: [0, .98, .3, 1.7], vx: .03, w: 0 },
    // ειδικά
    slam:  { su: 22, ac: 1, rc: 26, d: 0, lv: '-', pr: 'wave', sp: 1 },
    blade: { su: 13, ac: 1, rc: 20, d: 0, lv: '-', pr: 'moon', sp: 1 },
    fire:  { su: 16, ac: 1, rc: 24, d: 0, lv: '-', pr: 'fire', sp: 1 },
    gust:  { su: 15, ac: 1, rc: 22, d: 0, lv: '-', pr: 'gust', sp: 1 },
    charge:{ su: 17, ac: 18, rc: 28, d: 12, lv: 'M', hs: 30, bs: 18, kb: .14, b: [.1, .9, .4, 1.7], run: .095, kd: 1, ar: 1, sp: 1, w: 2 },
    blink: { su: 21, ac: 4, rc: 20, d: 12, lv: 'M', hs: 26, bs: 14, kb: .06, b: [.1, 1.15, .7, 1.8], inv: [7, 17], la: .1, sp: 1, w: 2 },
    rise:  { su: 6, ac: 16, rc: 26, d: 14, lv: 'M', hs: 30, bs: 16, kb: .03, b: [0, .9, .5, 2.2], inv: [1, 9], la: .15, up: .125, sp: 1, w: 2 },
    spin:  { su: 12, ac: 36, rc: 18, d: 4, lv: 'M', hs: 20, bs: 12, kb: .06, b: [-.7, 1.12, .7, 1.5], run: .055, mh: 9, sp: 1, w: 1 },
    sup:   { su: 9, ac: 16, rc: 30, d: 0, lv: 'M', bs: 26, kb: .06, b: [0, 1.1, .1, 1.9], run: .15, inv: [0, 12], sp: 1, w: 2 }
  };
  const PR = {
    wave: { v: .085, y: .25, r: .34, h: .3, d: 8, hs: 26, bs: 16, kb: .05, la: .085, life: 70 },
    moon: { v: .135, y: 1.2, r: .3, h: .3, d: 7, hs: 20, bs: 12, kb: .05, life: 80 },
    fire: { v: .088, y: 1.15, r: .3, h: .35, d: 10, hs: 24, bs: 15, kb: .06, life: 110 },
    gust: { v: .062, y: 1.05, r: .5, h: .8, d: 7, hs: 26, bs: 20, kb: .125, life: 70 }
  };
  const SUPT = [8, 19, 30, 41, 52], SUPEND = 70;

  const fighter = (c, x, f) => ({ c, x, y: 0, vx: 0, vy: 0, fc: f, hp: CH[c].hp, me: 0, st: 'idle', f: 0, mv: '', con: 0, stun: 0, hk: 'H',
    cr: 0, wk: 0, pi: 0, bf: 0, bt: 0, td: 0, tt: 0, cb: 0, cd: 0, jg: 0, wb: 0, ar: 0, win: 0, bk: 0 });

  function init(c0, c1) {
    return { fr: 0, ph: 'intro', pt: 0, tm: ROUND, rd: 1, hs: 0, frz: 0, who: 0, slow: 0, wn: -1, p: [fighter(c0, -1.35, 1), fighter(c1, 1.35, -1)], pr: [] };
  }
  const clone = s => ({ ...s, p: [{ ...s.p[0] }, { ...s.p[1] }], pr: s.pr.map(o => ({ ...o })) });
  function hash(s) {
    let h = s.fr | 0;
    for (const p of s.p) for (const v of [p.x, p.y, p.vx, p.hp, p.me, p.f, p.stun, p.cb]) h = (Math.imul(h, 31) + Math.round(v * 1000)) | 0;
    return h;
  }
  const set = (p, st) => { p.st = st; p.f = 0; p.mv = ''; p.con = 0; };
  const mir = (p, v) => p.fc * v;
  const gain = (p, v) => { p.me = Math.min(100, p.me + v); };

  function startMove(s, p, m, ev, i) {
    set(p, 'atk'); p.mv = m; p.bf = 0; p.bt = 0; p.ar = MV[m].ar ? 1 : 0; p.cr = MV[m].cr ? 1 : 0;
    if (!MV[m].air) p.vx = 0;
    if (m === 'sup') { p.me = 0; s.frz = 48; s.who = i; ev('super', i, p.x, 1.2); }
  }
  function pick(p, bt, fwd, back, down) {
    if (bt === X) return p.me >= 100 ? 'sup' : '';
    if (bt === S) return fwd || down ? CH[p.c].s2 : CH[p.c].s1;
    if (bt === G) return 'grab';
    if (bt === P) return down ? 'upper' : back ? 'hammer' : 'jab';
    return down ? 'sweep' : fwd ? 'side' : 'kick';
  }
  const canBlock = p => p.y === 0 && (p.st === 'idle' || p.st === 'blk') && p.bk;

  function toAir(d, vx, vy) { set(d, 'air'); d.vx = vx; d.vy = vy; if (d.y <= 0) d.y = .01; d.cr = 0; }

  function hurt(s, ai, d, m, dir, ev, hx, hy) {
    const a = s.p[ai], di = 1 - ai;
    let sc = 1; for (let k = 0; k < d.cb && k < 9; k++) sc *= .88;
    const dmg = Math.max(1, Math.round(m.d * CH[a.c].dm * sc));
    d.hp = Math.max(0, d.hp - dmg); d.cb++; d.cd += dmg;
    gain(a, m.d * 1.25); gain(d, m.d * .8);
    const heavy = m.w === undefined ? 1 : m.w;
    s.hs = 5 + heavy * 4;
    ev('hit', di, hx, hy, heavy, dir, d.cb);
    if (d.hp <= 0) {
      ko(s, ev); toAir(d, dir * .075, .115); d.jg = 9; return;
    }
    if (d.y > 0 || d.st === 'air') {
      d.jg++; const v = m.la ? m.la * .8 : .088 - d.jg * .007;
      toAir(d, dir * (m.kd ? m.kb * .8 : .028), Math.max(.03, v)); return;
    }
    if (m.la) { d.jg = 0; toAir(d, dir * m.kb, m.la); return; }
    if (m.kd) { d.jg = 1; toAir(d, dir * m.kb * .75, m.lv === 'L' ? .055 : .078); return; }
    set(d, 'hit'); d.stun = m.hs; d.vx = dir * m.kb; d.hk = m.lv === 'O' ? 'O' : m.lv === 'H' ? 'H' : hy > 1.3 ? 'H' : 'M';
  }
  function blocked(s, ai, d, m, dir, ev, hx, hy, chip) {
    set(d, 'blk'); d.stun = m.bs; d.vx = dir * m.kb * 1.1;
    if (chip) d.hp = Math.max(1, d.hp - 1 - Math.round(m.d * .1));
    s.hs = 4; gain(s.p[ai], 2); gain(d, 3);
    ev('block', 1 - ai, hx, hy, 0, dir);
  }
  function ko(s, ev) { s.ph = 'ko'; s.pt = 0; s.slow = 66; ev('ko', 0, 0, 0); }

  const hurtTop = d => d.y + (d.st === 'atk' && d.mv === 'sweep' || d.cr && d.y === 0 ? 1.15 : d.st === 'air' ? 1.2 : 1.78);
  const invul = d => d.st === 'down' || d.st === 'up' || d.st === 'thrA' || d.st === 'thrD' || d.st === 'supA' || d.st === 'supD' ||
    (d.st === 'air' && d.jg > 6) || (d.st === 'atk' && MV[d.mv].inv && d.f >= MV[d.mv].inv[0] && d.f <= MV[d.mv].inv[1]);

  function attack(s, i, ev) {
    const a = s.p[i], d = s.p[1 - i];
    if (a.st !== 'atk') return;
    const m = MV[a.mv];
    if (m.lv === '-' || a.f < m.su || a.f >= m.su + m.ac) return;
    if (a.con && !(m.mh && a.f >= a.con + m.mh)) return;
    if (invul(d)) return;
    const x0 = a.x + mir(a, a.fc > 0 ? m.b[0] : m.b[1]), x1 = a.x + mir(a, a.fc > 0 ? m.b[1] : m.b[0]);
    const y0 = a.y + m.b[2], y1 = a.y + m.b[3], top = hurtTop(d), hw = .26;
    if (x1 < d.x - hw || x0 > d.x + hw || y1 < d.y || y0 > top) return;
    const dir = m.mh ? (d.x >= a.x ? 1 : -1) : a.fc;
    const hx = (Math.max(x0, d.x - hw) + Math.min(x1, d.x + hw)) / 2, hy = Math.min(top - .15, Math.max(d.y + .15, (y0 + y1) / 2));
    if (m.lv === 'T') {
      if (d.y > 0 || d.st === 'hit' || d.st === 'blk' || d.st === 'air') return;
      a.con = a.f;
      if (d.bt === G && d.bf > 0 || d.st === 'atk' && d.mv === 'grab') {
        ev('tech', i, (a.x + d.x) / 2, 1.3); set(a, 'hit'); set(d, 'hit'); a.stun = d.stun = 14; a.hk = d.hk = 'H'; a.vx = -a.fc * .07; d.vx = a.fc * .07; return;
      }
      set(a, 'thrA'); set(d, 'thrD'); d.fc = -a.fc; d.cr = 0; d.x = a.x + a.fc * .62; a.vx = d.vx = 0; ev('grab', i, d.x, 1.2); return;
    }
    a.con = a.f || 1;
    if (canBlock(d) && (m.lv === 'L' ? d.cr : m.lv === 'O' ? !d.cr : 1)) { blocked(s, i, d, m, dir, ev, hx, hy, m.sp); return; }
    if (d.st === 'atk' && d.ar) {
      d.ar = 0; d.hp = Math.max(1, d.hp - Math.round(m.d * .5)); s.hs = 7; ev('armor', 1 - i, hx, hy); return;
    }
    if (a.mv === 'sup') {
      set(a, 'supA'); set(d, 'supD'); d.fc = -a.fc; d.y = 0; d.vy = 0; d.cr = 0; a.vx = d.vx = 0;
      d.x = a.x + a.fc * .85; ev('suphit', i, d.x, 1.2); return;
    }
    hurt(s, i, d, m, dir, ev, hx, hy);
  }

  function control(s, i, inp, ev) {
    const p = s.p[i], o = s.p[1 - i], press = inp & ~p.pi;
    p.pi = inp;
    const fl = p.fc > 0 ? R : L, bl = p.fc > 0 ? L : R;
    if (p.bf > 0 && --p.bf === 0) p.bt = 0;
    for (const b of [P, K, G, S, X]) if (press & b) { p.bt = b; p.bf = 9; }
    if ((press & (P | K)) && (inp & P) && (inp & K)) { p.bt = G; p.bf = 9; }
    if (p.tt > 0) p.tt--;
    let dash = 0;
    if (press & (L | R)) { const d = press & R ? 1 : -1; if (p.tt > 0 && p.td === d) { dash = d; p.tt = 0; } else { p.td = d; p.tt = 13; } }
    const fwd = !!(inp & fl) && !(inp & bl), back = !!(inp & bl) && !(inp & fl), down = !!(inp & D);
    p.bk = back ? 1 : 0;

    if (p.st === 'idle') {
      p.fc = o.x > p.x ? 1 : o.x < p.x ? -1 : p.fc;
      p.cr = down ? 1 : 0; p.wk = 0; p.vx = 0;
      if (p.bt) { const m = pick(p, p.bt, fwd, back, down); if (m) { startMove(s, p, m, ev, i); return; } p.bt = 0; }
      if (inp & U && !down) { set(p, 'jump'); p.cr = 0; p.vx = (inp & R ? 1 : inp & L ? -1 : 0) * .05 * CH[p.c].w; return; }
      if (dash && !down) { const f = dash === p.fc; set(p, f ? 'dash' : 'bdash'); p.vx = dash * (f ? .115 : .12) * CH[p.c].w; ev('dash', i, p.x, 0, 0, dash); return; }
      if (!down) { const w = CH[p.c].w; if (fwd) { p.wk = 1; p.vx = p.fc * .043 * w; } else if (back) { p.wk = -1; p.vx = -p.fc * .032 * w; } }
    } else if (p.st === 'jump') {
      if (p.y > 0 && p.bt && (p.bt === P || p.bt === K)) { const vx = p.vx; startMove(s, p, p.bt === P ? 'airP' : 'airK', ev, i); p.vx = vx; }
    } else if (p.st === 'dash') {
      if (p.bt && p.f > 3) { const m = pick(p, p.bt, true, false, down); if (m) { const v = p.vx; startMove(s, p, m, ev, i); p.vx = v * .5; } }
    } else if (p.st === 'atk' && p.bt) {
      const m = MV[p.mv];
      if (m.nx && p.f >= m.su + m.ac - 1 && !down) {
        const n = p.bt === P ? m.nx.P : p.bt === K ? m.nx.K : 0;
        if (n) { startMove(s, p, n, ev, i); return; }
      }
      if (p.con && !m.sp && p.f >= m.su + 2) {
        if (p.bt === S || p.bt === X) { const n = pick(p, p.bt, fwd, back, down); if (n && !m.air) startMove(s, p, n, ev, i); }
      }
    }
  }

  function advance(s, i, ev) {
    const p = s.p[i], o = s.p[1 - i]; p.f++;
    switch (p.st) {
      case 'idle': if (p.cb) { p.cb = 0; p.cd = 0; } p.wb = 0; p.jg = 0; break;
      case 'jump':
        if (p.f === 4) { p.vy = .128; p.y = .01; ev('jump', i, p.x, 0); }
        if (p.f < 4) return;
        break;
      case 'dash': if (p.f > 14) { set(p, 'idle'); p.vx = 0; } break;
      case 'bdash': p.vx *= .93; if (p.f > 17) { set(p, 'idle'); p.vx = 0; } break;
      case 'atk': {
        const m = MV[p.mv], tot = m.su + m.ac + m.rc;
        if (p.f === Math.max(1, m.su - 4) && m.lv !== '-') ev('swing', i, p.x, 1.2, m.w);
        if (m.run) p.vx = p.f >= m.su && p.f < m.su + m.ac && !(p.con && !m.mh) ? p.fc * m.run : p.vx * .8;
        else if (m.vx && !m.air) p.vx = p.f >= m.su - 5 && p.f < m.su + 2 ? p.fc * m.vx : p.vx * .7;
        if (m.up && p.f === m.su) { p.vy = m.up; p.y = .01; p.vx = p.fc * .028; ev('rise', i, p.x, 0); }
        if (p.mv === 'blink') {
          if (p.f === 7) ev('blink', i, p.x, 1);
          if (p.f === 14) {
            let side = o.x - p.x >= 0 ? 1 : -1, nx = o.x + side * .85;
            if (nx > WALL || nx < -WALL) nx = o.x - side * .85;
            p.x = nx; p.fc = o.x > nx ? 1 : -1; ev('blink', i, p.x, 1);
          }
        }
        if (m.pr && p.f === m.su) {
          s.pr = s.pr.filter(q => q.o !== i);
          s.pr.push({ o: i, k: m.pr, x: p.x + p.fc * .75, y: PR[m.pr].y, d: p.fc, t: 0 }); ev('cast', i, p.x + p.fc * .7, PR[m.pr].y);
        }
        if (p.f >= tot && p.y <= 0) { set(p, 'idle'); p.vx = 0; }
        break;
      }
      case 'hit': case 'blk': p.vx *= .86; if (p.f >= p.stun) { set(p, 'idle'); p.vx = 0; } break;
      case 'down': p.vx *= .8; if (p.f > 26 && p.hp > 0 && s.ph === 'fight') { set(p, 'up'); p.vx = 0; } break;
      case 'up': if (p.f > 22) set(p, 'idle'); break;
      case 'thrA':
        if (p.f === 30 && o.st === 'thrD') { set(o, 'air'); hurt(s, i, o, { d: 15, kd: 1, kb: .1, w: 2, lv: 'M', hs: 20 }, p.fc, ev, o.x, 1); }
        if (p.f > 50) set(p, 'idle'); break;
      case 'supA': {
        const k = SUPT.indexOf(p.f);
        if (k >= 0) { const d = Math.max(1, Math.round(4 * CH[p.c].dm)); o.hp = Math.max(1, o.hp - d); o.cb++; o.cd += d; s.hs = 4; ev('hit', 1 - i, o.x, k % 2 ? 1.1 : 1.45, 1, p.fc, o.cb); }
        if (p.f === SUPEND) { const c = o.cb; o.cb = 0; set(o, 'air'); hurt(s, i, o, { d: 16, la: .15, kb: .07, w: 3, lv: 'M', hs: 30 }, p.fc, ev, o.x, 1.3); o.cb = c + 1; o.jg = 7; ev('supend', i, o.x, 1); }
        if (p.f > SUPEND + 26) set(p, 'idle'); break;
      }
    }
    // φυσική
    if (p.y > 0) { p.vy -= G0; p.y += p.vy; if (p.y <= 0) land(s, p, i, ev); }
    p.x += p.vx;
    if (p.x > WALL || p.x < -WALL) {
      const w = p.x > 0 ? 1 : -1; p.x = w * WALL;
      if (p.st === 'air' && !p.wb && p.vx * w > .05) { p.wb = 1; p.vx = -w * .022; p.vy = .075; s.hs = 6; ev('wall', i, p.x, p.y + 1, 2, -w); }
      else if ((p.st === 'hit' || p.st === 'blk') && o.y === 0) o.x -= w * Math.abs(p.vx) * .9;
    }
  }
  function land(s, p, i, ev) {
    p.y = 0; p.vy = 0;
    if (p.st === 'air') { set(p, 'down'); p.vx *= .5; ev('thud', i, p.x, 0); }
    else if (p.st === 'jump') { set(p, 'idle'); p.vx = 0; ev('land', i, p.x, 0); }
    else if (p.st === 'atk') { if (MV[p.mv].air) { set(p, 'idle'); p.vx = 0; } else p.vx = 0; ev('land', i, p.x, 0); }
  }

  function projectiles(s, ev) {
    for (const q of s.pr) { const m = PR[q.k]; q.t++; q.x += q.d * m.v; if (q.t > m.life || q.x > WALL + 1.5 || q.x < -WALL - 1.5) q.t = 999; }
    if (s.pr.length === 2 && s.pr[0].t < 999 && s.pr[1].t < 999) {
      const [a, b] = s.pr; if (Math.abs(a.x - b.x) < .5 && a.d !== b.d && Math.abs(a.y - b.y) < .6) { a.t = b.t = 999; ev('clash', 0, (a.x + b.x) / 2, 1.1); }
    }
    for (const q of s.pr) {
      if (q.t === 999) continue;
      const m = PR[q.k], d = s.p[1 - q.o]; if (invul(d)) continue;
      if (Math.abs(d.x - q.x) > m.r + .24 || q.y + m.h < d.y || q.y - m.h > hurtTop(d)) continue;
      q.t = 999; const mm = { ...m, lv: 'M', w: 1 };
      if (canBlock(d)) blocked(s, q.o, d, mm, q.d, ev, q.x, q.y, 1);
      else if (d.st === 'atk' && d.ar) { d.ar = 0; d.hp = Math.max(1, d.hp - 4); ev('armor', 1 - q.o, q.x, q.y); }
      else hurt(s, q.o, d, mm, q.d, ev, q.x, q.y);
    }
    if (s.pr.length) s.pr = s.pr.filter(q => q.t < 999);
  }
  function push(s) {
    const [a, b] = s.p;
    for (const [p, o] of [[a, b], [b, a]]) if (p.x > WALL || p.x < -WALL) { const e = p.x > 0 ? p.x - WALL : p.x + WALL; p.x -= e; if (p.st === 'thrD' || p.st === 'supD') o.x -= e; }
    for (const p of s.p) if (p.st === 'thrD' || p.st === 'supD') return;
    if (Math.abs(a.y - b.y) > .95 || a.st === 'down' || b.st === 'down') return;
    const dx = b.x - a.x, min = .56, ad = Math.abs(dx);
    if (ad >= min) return;
    const dir = dx > 0 ? 1 : dx < 0 ? -1 : a.fc, k = (min - ad) / 2;
    a.x -= dir * k; b.x += dir * k;
    for (const [p, o, sg] of [[a, b, -1], [b, a, 1]]) { if (p.x > WALL) { o.x -= p.x - WALL; p.x = WALL; } if (p.x < -WALL) { o.x += -WALL - p.x; p.x = -WALL; } }
  }
  function nextRound(s) {
    const [a, b] = s.p, na = fighter(a.c, -1.35, 1), nb = fighter(b.c, 1.35, -1);
    na.win = a.win; nb.win = b.win; na.me = a.me; nb.me = b.me; na.pi = a.pi; nb.pi = b.pi;
    s.p = [na, nb]; s.pr = []; s.ph = 'intro'; s.pt = 0; s.tm = ROUND; s.rd++; s.hs = 0; s.slow = 0; s.wn = -1;
  }

  // ένα βήμα. ev(type, who, x, y, power, dir, n): ειδοποιήσεις μόνο για εικόνα/ήχο
  function step(s, i0, i1, ev) {
    s.fr++;
    const inp = [i0, i1];
    if (s.ph === 'over') { s.pt++; for (const p of s.p) p.f++; return s; }
    if (s.ph === 'intro') {
      s.pt++; for (const p of s.p) p.f++;
      if (s.pt === 20) ev('round', 0, 0, 0, s.rd); if (s.pt === INTRO - 30) ev('go', 0, 0, 0);
      if (s.pt >= INTRO) { s.ph = 'fight'; s.p[0].pi = i0; s.p[1].pi = i1; } return s;
    }
    if (s.frz > 0) { s.frz--; for (let i = 0; i < 2; i++) s.p[i].pi = inp[i]; return s; }
    if (s.slow > 0) { s.slow--; if (s.slow % 3) return s; }
    if (s.hs > 0) {
      s.hs--;
      for (let i = 0; i < 2; i++) { const p = s.p[i], pr = inp[i] & ~p.pi; for (const b of [P, K, G, S, X]) if (pr & b) { p.bt = b; p.bf = 9; } p.pi = inp[i]; }
      return s;
    }
    const fight = s.ph === 'fight';
    // εναλλάξ σειρά, ώστε να μην ευνοείται πάντα ο ίδιος παίκτης
    const o = s.fr % 2;
    for (const i of [o, 1 - o]) if (fight) control(s, i, inp[i], ev); else { s.p[i].bk = 0; if (s.p[i].st === 'idle') { s.p[i].vx = 0; s.p[i].wk = 0; s.p[i].cr = 0; } }
    for (const i of [o, 1 - o]) advance(s, i, ev);
    push(s);
    if (s.ph === 'fight') { const a = o; attack(s, a, ev); if (s.ph === 'fight') attack(s, 1 - a, ev); }
    if (s.ph === 'fight') projectiles(s, ev);
    if (s.ph === 'fight') {
      const locked = s.p.some(p => p.st === 'supA' || p.st === 'thrA');
      if (!locked && --s.tm <= 0) { s.tm = 0; s.ph = 'ko'; s.pt = 0; ev('time', 0, 0, 0); }
    } else if (s.ph === 'ko') {
      s.pt++;
      if (s.pt === 60) {
        const [a, b] = s.p, ra = a.hp / CH[a.c].hp, rb = b.hp / CH[b.c].hp;
        s.wn = ra > rb ? 0 : rb > ra ? 1 : 2;
        if (s.wn < 2) { s.p[s.wn].win++; const w = s.p[s.wn]; if (w.y <= 0) { set(w, 'win'); w.vx = 0; } }
        ev('won', s.wn, 0, 0, s.wn < 2 && s.p[s.wn].win >= WINS ? 1 : 0);
      }
      if (s.pt >= 190) { if (s.wn < 2 && s.p[s.wn].win >= WINS) { s.ph = 'over'; s.pt = 0; ev('over', s.wn, 0, 0); } else nextRound(s); }
    }
    return s;
  }

  // Αντίπαλος CPU (τρέχει μόνο τοπικά, δεν χρειάζεται ντετερμινισμό)
  function makeAI(lv) {
    const T = [{ r: 34, b: .22, a: .25, c: .3 }, { r: 19, b: .55, a: .5, c: .65 }, { r: 9, b: .86, a: .8, c: .95 }][lv];
    let hold = 0, dir = 0, q = [], last = '', guard = 0, gl = 0;
    return (s, i) => {
      if (s.ph !== 'fight') { q = []; return 0; }
      const p = s.p[i], o = s.p[1 - i], d = Math.abs(o.x - p.x), F = o.x > p.x ? R : L, B = F === R ? L : R, rnd = Math.random;
      // άμυνα: αντιδρά όταν ξεκινά επίθεση
      const thr = o.st === 'atk' ? o.mv + (o.con ? 1 : 0) : '';
      if (thr && thr !== last && o.f > 3 && d < 2.1) { last = thr; if (rnd() < T.b) { guard = 22; gl = MV[o.mv].lv === 'L' ? 1 : 0; q = []; } }
      if (!thr) last = '';
      const pj = s.pr.find(z => z.o !== i && Math.abs(z.x - p.x) < 1.7); if (pj && !guard && rnd() < T.b * .3) guard = 16;
      if (guard > 0) { guard--; return B | (gl ? D : 0); }
      if (q.length) { const e = q[0]; if (--e[1] <= 0) q.shift(); return e[0] < 0 ? 0 : (e[0] & 1024 ? F : 0) | (e[0] & 2048 ? B : 0) | (e[0] & 511); }
      const seq = (...a) => { q = a.map(e => [e[0], e[1]]); };
      const f = 1024, bk = 2048;
      if (p.st === 'atk' || p.st === 'hit' || p.st === 'air' || p.st === 'down') return 0;
      if (hold > 0) { hold--; return dir; }
      hold = (T.r * (.5 + rnd())) | 0; dir = 0;
      if (o.st === 'air' && o.jg < 4 && d < 1.3 && rnd() < T.c) { seq([P, 3], [-1, 6], [P, 3], [-1, 7], [lv ? K : P, 3], [-1, 10]); return 0; }
      if (p.me >= 100 && d < 2.2 && rnd() < .3 + lv * .15) { seq([X, 3], [-1, 6]); return 0; }
      const r = rnd();
      if (d < 1.3) {
        if (r < T.a) {
          const c = rnd();
          if (o.st === 'blk' || (o.bk && c < .3)) seq(c < .5 ? [G, 3] : [D | K, 4], [-1, 12]);
          else if (c < .4) seq([P, 3], [-1, 7], [P, 3], [-1, 8], [rnd() < .5 ? P : K, 3], [-1, 14]);
          else if (c < .55) seq([K, 3], [-1, 12], [K, 3], [-1, 12]);
          else if (c < .7) seq([D, 2], [D | P, 3], [-1, 14]);
          else if (c < .82) seq([D, 2], [D | K, 3], [-1, 14]);
          else if (c < .9) seq([bk | P, 3], [-1, 20]);
          else seq([f | S, 3], [-1, 14]);
        } else dir = rnd() < .5 ? B : 0;
      } else if (d < 2.6) {
        if (r < T.a * .55) seq(rnd() < .6 ? [f | K, 4] : [f | S, 4], [-1, 12]);
        else if (r < .75) dir = F; else if (r < .85) seq([f | U, 4], [-1, 20], [K, 3], [-1, 8]); else dir = B;
      } else {
        if (r < T.a * .45) seq([S, 3], [-1, 20]); else if (r < .5 && lv) seq([f, 2], [-1, 2], [f, 2], [-1, 4]); else dir = F;
      }
      return dir;
    };
  }
  return { L, R, U, D, P, K, G, S, X, CH, MV, PR, WALL, INTRO, WINS, ROUND, init, clone, hash, step, makeAI };
})();
if (typeof module !== 'undefined') module.exports = Sim;
