// Οι μαχητές: σώμα με skinning, IK για χέρια/πόδια, στάσεις για κάθε κίνηση, ρούχα που ανεμίζουν.
const Fighters = (() => {
  const T = THREE, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion();
  const LU = .29, LF = .27, LT = .44, LS = .42;

  // ---------- στάσεις: h γοφοί, yw στροφή λεκάνης, ln κλίση μπροστά, tw στροφή στήθους, hd κεφάλι,
  // rl πτώση, sy στροφή όλου του σώματος, oy ύψος, χέρια/πόδια = στόχοι [μπροστά, ύψος, πλάι]
  const ID = { h: [0, .87], yw: -.75, ln: .14, tw: -.1, hd: .05, rl: 0, sy: 0, oy: 0, LH: [.44, 1.36, -.1], RH: [.2, 1.3, .17], LF: [.3, .08, -.15], RF: [-.34, .08, .16], kn: .3 };
  const P = o => ({ ...ID, ...o });
  const PO = {
    idle: ID,
    crouch: P({ h: [-.04, .5], ln: .42, LH: [.42, .98, -.1], RH: [.2, .92, .17], LF: [.3, .08, -.17], RF: [-.32, .1, .18] }),
    jumpU: P({ h: [0, .92], ln: .2, LH: [.35, 1.5, -.2], RH: [.05, 1.35, .3], LF: [.22, .42, -.12], RF: [-.2, .18, .12] }),
    jumpD: P({ h: [0, .92], ln: .1, LH: [.35, 1.25, -.35], RH: [-.1, 1.3, .4], LF: [.2, .2, -.12], RF: [-.15, .3, .12] }),
    pre: P({ h: [0, .62], ln: .4, LH: [-.1, .8, -.3], RH: [-.25, .8, .3] }),
    dash: P({ h: [.12, .74], ln: .6, LH: [.42, 1.2, -.1], RH: [-.25, .9, .25], LF: [.42, .08, -.12], RF: [-.55, .16, .14] }),
    bdash: P({ h: [-.12, .8], ln: -.12, LH: [.4, 1.35, -.1], RH: [.25, 1.3, .15], LF: [.32, .16, -.13], RF: [-.35, .08, .14] }),
    blk: P({ h: [-.08, .82], ln: .02, yw: -.95, hd: .25, LH: [.3, 1.52, .04], RH: [.24, 1.4, .13], LF: [.26, .08, -.16], RF: [-.4, .08, .18] }),
    blkC: P({ h: [-.08, .48], ln: .25, yw: -.95, hd: .2, LH: [.3, 1.05, .02], RH: [.24, .92, .12], RF: [-.4, .1, .18] }),
    hitH: P({ h: [-.1, .84], ln: -.42, yw: -.2, tw: .5, hd: -.7, LH: [.2, 1.2, -.42], RH: [-.12, 1.05, .42], LF: [.34, .08, -.14], RF: [-.42, .08, .18] }),
    hitM: P({ h: [-.2, .76], ln: .72, yw: -.5, hd: .5, LH: [.28, .82, -.1], RH: [.22, .86, .14], LF: [.24, .08, -.15], RF: [-.45, .08, .18] }),
    hitO: P({ h: [-.05, .6], ln: .95, hd: .7, LH: [.35, .5, -.3], RH: [.2, .45, .3], LF: [.25, .08, -.18], RF: [-.4, .1, .2] }),
    airUp: P({ h: [0, .9], rl: .95, oy: .1, ln: -.35, hd: -.5, yw: -.4, LH: [.35, 1.85, -.35], RH: [.15, 1.8, .4], LF: [.45, .3, -.18], RF: [.1, .12, .2] }),
    airDn: P({ h: [0, .9], rl: 1.45, oy: -.35, ln: -.1, hd: -.2, yw: -.3, LH: [.55, 1.5, -.35], RH: [.4, 1.6, .4], LF: [.55, .38, -.18], RF: [.3, .2, .2] }),
    down: P({ h: [0, .9], rl: 1.55, oy: -.75, ln: 0, hd: .1, yw: -.1, LH: [.02, 1.0, -.5], RH: [-.02, 1.65, .5], LF: [.12, .06, -.16], RF: [.02, .1, .2] }),
    up: P({ h: [-.05, .42], ln: .8, hd: .3, LH: [.3, .35, -.15], RH: [-.1, .3, .3], LF: [.3, .08, -.15], RF: [-.35, .12, .16] }),
    win: P({ h: [0, .94], yw: -1.25, ln: -.06, hd: -.12, LH: [.05, .98, -.3], RH: [.12, 2.02, .22], LF: [.16, .08, -.16], RF: [-.16, .08, .16] }),
    thrV: P({ h: [0, 1.0], rl: .5, oy: .45, ln: .3, hd: .4, LH: [.3, 1.1, -.35], RH: [.2, 1.0, .4], LF: [.1, .15, -.14], RF: [-.2, .3, .16] })
  };
  // κάθε επίθεση: w = φόρτιση, s = χτύπημα, l = μέλος που αφήνει ίχνος
  const AT = {
    jab: { l: 'LH', w: P({ yw: -.6, LH: [.22, 1.34, -.16] }), s: P({ h: [.14, .85], yw: -1.05, ln: .22, LH: [1.02, 1.5, .02], RH: [.24, 1.38, .16], LF: [.42, .08, -.14] }) },
    cross: { l: 'RH', w: P({ yw: -1, RH: [.02, 1.32, .26], LH: [.4, 1.4, -.08] }), s: P({ h: [.2, .84], yw: .45, tw: .25, ln: .27, RH: [1.08, 1.47, .02], LH: [.24, 1.42, -.16], LF: [.42, .08, -.14], RF: [-.36, .12, .14] }) },
    hook: { l: 'LH', w: P({ h: [.05, .78], yw: .2, tw: .5, ln: .3, LH: [-.12, 1.2, -.5], RH: [.25, 1.4, .12] }), s: P({ h: [.24, .86], yw: -1.35, tw: -.45, ln: .22, LH: [.8, 1.5, .22], RH: [.18, 1.35, .2], LF: [.46, .08, -.12], RF: [-.32, .13, .1] }) },
    kick: { l: 'RF', w: P({ h: [.04, .92], yw: -.1, ln: -.05, RF: [.22, .72, .22], LF: [.12, .08, -.08], kn: .7 }), s: P({ h: [.12, .96], yw: .5, ln: -.38, RF: [1.12, 1.12, .02], LF: [.1, .08, -.06], LH: [.3, 1.4, -.2], RH: [-.3, 1.1, .4], kn: .4 }) },
    high: { l: 'RF', w: P({ h: [.05, .82], yw: -1.4, sy: 3.0, ln: .15, RF: [.05, .5, .3], LF: [.05, .08, -.05], LH: [.2, 1.3, -.2], RH: [.2, 1.3, .2] }), s: P({ h: [.12, .97], yw: .35, sy: 6.283, ln: -.62, RF: [1.06, 1.55, .03], LF: [.08, .08, -.04], LH: [.25, 1.45, -.25], RH: [-.5, 1.15, .4], kn: .5 }) },
    side: { l: 'RF', w: P({ h: [.02, .9], yw: .5, ln: -.2, RF: [.25, .95, .12], LF: [.1, .08, -.06], kn: .5 }), s: P({ h: [.26, .92], yw: .95, ln: -.85, RF: [1.28, 1.08, .02], LF: [.12, .08, -.04], LH: [-.2, 1.5, -.3], RH: [.1, 1.3, .35], kn: .4 }) },
    upper: { l: 'RH', w: P({ h: [.05, .56], yw: -1.15, ln: .5, RH: [.12, .55, .3], LH: [.4, 1.1, -.1] }), s: P({ h: [.18, .98], yw: .5, tw: .2, ln: -.12, hd: -.25, RH: [.52, 1.98, .06], LH: [.1, 1.1, -.3], LF: [.36, .08, -.14], RF: [-.25, .16, .12] }) },
    sweep: { l: 'RF', w: P({ h: [0, .48], yw: -1.3, ln: .5, RF: [-.35, .1, .35], LH: [.35, .7, -.2], RH: [-.1, .5, .4], LF: [.12, .1, -.12] }), s: P({ h: [-.05, .4], yw: .4, ln: .1, RF: [1.12, .1, .02], LF: [-.02, .1, -.14], LH: [.2, .95, -.35], RH: [-.42, .3, .35] }) },
    hammer: { l: 'RH', w: P({ h: [-.05, .95], yw: -.4, ln: -.38, hd: -.1, LH: [-.08, 1.95, -.08], RH: [-.1, 1.97, .08], LF: [.28, .16, -.14] }), s: P({ h: [.26, .72], yw: -.2, ln: .8, LH: [.84, .82, -.05], RH: [.84, .86, .08], LF: [.52, .08, -.14], RF: [-.36, .1, .15] }) },
    airP: { l: 'RH', w: P({ h: [0, .95], yw: -.9, ln: .1, RH: [-.15, 1.7, .25], LF: [.2, .5, -.12], RF: [-.2, .4, .14] }), s: P({ h: [0, .95], yw: .3, ln: .6, RH: [.8, .9, .04], LH: [-.1, 1.3, -.4], LF: [.15, .5, -.12], RF: [-.3, .35, .14] }) },
    airK: { l: 'RF', w: P({ h: [0, .95], yw: 0, ln: .1, RF: [.2, .8, .15], LF: [.05, .5, -.1] }), s: P({ h: [0, .95], yw: .5, ln: -.25, RF: [1.0, .52, .02], LF: [.05, .55, -.1], LH: [.2, 1.5, -.35], RH: [-.35, 1.2, .4] }) },
    grab: { l: '', w: P({ h: [0, .82], ln: .2, LH: [.2, 1.2, -.35], RH: [.2, 1.2, .35] }), s: P({ h: [.2, .82], yw: -.1, ln: .45, LH: [.85, 1.3, -.14], RH: [.85, 1.3, .14], LF: [.42, .08, -.16] }) },
    slam: { l: 'RH', w: P({ h: [-.05, .98], yw: -.3, ln: -.4, LH: [-.05, 2.0, -.1], RH: [-.05, 2.0, .1] }), s: P({ h: [.12, .46], yw: -.2, ln: 1.05, hd: -.3, LH: [.66, .16, -.14], RH: [.66, .16, .14], LF: [.42, .08, -.2], RF: [-.4, .1, .2] }) },
    blade: { l: 'RH', w: P({ h: [-.02, .8], yw: -1.5, tw: -.6, ln: .1, RH: [.1, 1.3, -.32], LH: [.4, 1.2, .1] }), s: P({ h: [.18, .82], yw: .4, tw: .5, ln: .25, RH: [.82, 1.3, .45], LH: [-.25, 1.2, -.35], LF: [.45, .08, -.14] }) },
    fire: { l: '', w: P({ h: [-.12, .78], yw: -1.2, tw: -.4, ln: .1, LH: [-.18, 1.0, .22], RH: [-.26, .95, .3] }), s: P({ h: [.2, .78], yw: -.1, ln: .4, LH: [.86, 1.2, -.08], RH: [.86, 1.16, .1], LF: [.46, .08, -.15], RF: [-.42, .08, .16] }) },
    gust: { l: '', w: P({ h: [-.06, .88], yw: -.5, ln: -.2, LH: [.1, 1.75, -.35], RH: [.05, 1.75, .35] }), s: P({ h: [.12, .8], yw: 0, ln: .35, LH: [.78, 1.0, -.3], RH: [.78, 1.0, .3], LF: [.4, .08, -.16] }) },
    charge: { l: '', w: P({ h: [-.14, .72], yw: -1, ln: .35, LH: [.3, 1.15, -.05], RH: [-.1, 1.0, .3] }), s: P({ h: [.1, .74], yw: -1.35, ln: 1.0, hd: -.45, LH: [.35, 1.0, .05], RH: [-.1, .9, .3], run: 1 }) },
    blink: { l: 'LF', w: P({ h: [0, .55], ln: .6, LH: [.2, .7, -.2], RH: [0, .7, .2] }), s: P({ h: [.1, 1.02], yw: -1.6, ln: -.45, LF: [1.02, 1.32, 0], RF: [.02, .1, .06], LH: [.3, 1.6, -.2], RH: [-.45, 1.3, .3] }) },
    rise: { l: 'RH', w: P({ h: [.05, .5], yw: -1.2, ln: .55, RH: [.1, .5, .28], LH: [.4, .95, -.1] }), s: P({ h: [.08, 1.0], yw: .4, ln: -.12, hd: -.35, RH: [.4, 2.06, .04], LH: [-.05, 1.0, -.3], LF: [.0, .1, -.1], RF: [.3, .55, .12], turn: .24 }) },
    spin: { l: 'RF', w: P({ h: [0, .7], yw: -1.3, ln: .2, RF: [-.3, .1, .3], LH: [.3, 1.2, -.3], RH: [.1, 1.2, .4] }), s: P({ h: [0, 1.0], yw: .3, ln: -.3, RF: [1.0, 1.08, .05], LF: [.02, .14, -.02], LH: [.1, 1.45, -.5], RH: [-.55, 1.3, .3], turn: .55 }) },
    sup: { l: '', w: P({ h: [-.1, .72], ln: .4, LH: [-.1, 1.0, -.35], RH: [-.2, 1.0, .35] }), s: P({ h: [.15, .72], ln: .75, hd: -.35, LH: [.5, 1.2, -.1], RH: [-.3, .9, .3], run: 1 }) }
  };
  const FURY = [[0, 'jab'], [11, 'cross'], [22, 'kick'], [33, 'hook'], [44, 'high'], [58, 'upper']];

  const lerp = (a, b, t) => a + (b - a) * t, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  const KEYS = ['yw', 'ln', 'tw', 'hd', 'rl', 'oy', 'kn'], VK = ['h', 'LH', 'RH', 'LF', 'RF'];
  function mix(a, b, t) {
    const o = { sy: lerp(a.sy, b.sy, t) };
    for (const k of KEYS) o[k] = lerp(a[k], b[k], t);
    for (const k of VK) o[k] = a[k].map((v, i) => lerp(v, b[k][i], t));
    return o;
  }
  const cp = p => mix(p, p, 0);
  const stepFeet = (o, ph, amp, lift) => {
    const s = Math.sin(ph), c = Math.cos(ph);
    o.LF = [.06 + s * amp, .08 + Math.max(0, c) * lift, -.13]; o.RF = [-.06 - s * amp, .08 + Math.max(0, -c) * lift, .14];
    o.h = [o.h[0], o.h[1] + Math.abs(c) * .02];
  };
  function attackPose(m, f, mv) {
    const A = AT[m], M = mv, a = Math.max(2, M.su * .55), end = M.su + M.ac, tot = end + M.rc, hold = M.rc * .22;
    let o;
    if (f < a) { const t = f / a; o = mix(M.air ? PO.jumpU : ID, A.w, 1 - (1 - t) * (1 - t)); }
    else if (f < M.su) { const t = (f - a) / (M.su - a); o = mix(A.w, A.s, t * t * (3 - 2 * t)); }
    else if (f < end + hold) { o = cp(A.s); const k = Math.min(1, (f - M.su) / 5); o.ln += .05 * k; }
    else { const t = cl((f - end - hold) / (M.rc - hold)); o = mix(A.s, M.air ? PO.jumpD : { ...ID, sy: A.s.sy }, t * t * (3 - 2 * t)); }
    if (f >= M.su && f < end) {
      if (A.s.run) stepFeet(o, f * .55, .42, .3);
      if (A.s.turn) o.sy = (f - M.su) * -A.s.turn;
    }
    return o;
  }
  // από την κατάσταση της μάχης στη στάση
  function pose(p, s, time) {
    const f = p.f; let o;
    switch (p.st) {
      case 'idle': {
        o = cp(p.cr ? (p.bk && p.near ? PO.blkC : PO.crouch) : p.bk && p.near ? PO.blk : ID);
        const b = Math.sin(time * 4.2 + p.c * 2); o.h[1] += b * .012; o.LH[1] += b * .02; o.RH[1] += Math.sin(time * 4.2 + p.c * 2 + .7) * .02;
        if (p.wk && !p.cr) { stepFeet(o, p.x * p.fc * 4.4, .3, .13); o.ln += p.wk * .06; }
        return o;
      }
      case 'jump': return f < 4 ? cp(PO.pre) : mix(PO.jumpU, PO.jumpD, cl(.5 - p.vy * 5));
      case 'dash': return cp(PO.dash);
      case 'bdash': return cp(PO.bdash);
      case 'atk': return attackPose(p.mv, f, Sim.MV[p.mv]);
      case 'hit': { const h = p.hk === 'H' ? PO.hitH : p.hk === 'O' ? PO.hitO : PO.hitM; return mix(h, ID, cl((f / p.stun - .45) / .55)); }
      case 'blk': { o = cp(p.cr ? PO.blkC : PO.blk); const k = Math.max(0, 1 - f / 7); o.h[0] -= k * .1; o.ln -= k * .14; return o; }
      case 'air': return mix(PO.airUp, PO.airDn, cl(.45 - p.vy * 7));
      case 'down': return cp(PO.down);
      case 'up': return mix(PO.down, f < 11 ? PO.up : ID, f < 11 ? f / 11 : 1);
      case 'thrA': return f < 12 ? mix(AT.grab.s, PO.win, 0) : f < 28 ? mix(AT.grab.s, P({ h: [-.02, .92], ln: -.3, LH: [.25, 1.95, -.16], RH: [.25, 1.95, .16] }), cl((f - 12) / 12)) : mix(AT.hammer.s, ID, cl((f - 40) / 12));
      case 'thrD': return mix(PO.hitM, PO.thrV, cl((f - 10) / 12));
      case 'supA': {
        if (f > 70) { const q = attackPose('upper', 13, Sim.MV.upper); return mix(q, PO.win, cl((f - 78) / 14)); }
        let k = 0; while (k < FURY.length - 1 && f >= FURY[k + 1][0]) k++;
        const m = FURY[k][1], M = Sim.MV[m], next = k < 5 ? FURY[k + 1][0] : 72, t = (f - FURY[k][0]) / (next - FURY[k][0]);
        return attackPose(m, t * (M.su + M.ac + 1) * 1.02, M);
      }
      case 'supD': return cp(Math.floor(f / 11) % 2 ? PO.hitM : PO.hitH);
      case 'win': { o = mix(ID, PO.win, cl(f / 16)); o.h[1] += Math.sin(time * 3) * .008; return o; }
    }
    return cp(ID);
  }

  // ---------- υλικά ----------
  const rims = [];
  function rim(m, col, k = 1) {
    const u = { uRim: { value: new T.Color(col) }, uK: { value: k }, uHit: { value: 0 }, uTint: { value: new T.Color(1, 1, 1) } };
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, u);
      sh.fragmentShader = 'uniform vec3 uRim;uniform float uK;uniform float uHit;uniform vec3 uTint;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
        `float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);
         outgoingLight+=uRim*fr*uK*(.35+.65*smoothstep(-.3,.8,normal.y));
         outgoingLight=mix(outgoingLight,uTint*1.6,uHit);
         #include <opaque_fragment>`);
    };
    m.userData.u = u; return m;
  }
  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .6, metalness: 0, ...o });

  // ---------- σώμα ----------
  const BN = ['hips', 'spine', 'chest', 'head', 'uL', 'fL', 'hL', 'uR', 'fR', 'hR', 'tL', 'sL', 'fL2', 'tR', 'sR', 'fR2'];
  const REST = {
    hips: [0, .92, 0], spine: [0, 1.02, 0], chest: [0, 1.2, 0], head: [0, 1.5, 0],
    uL: [0, 1.42, -.19], fL: [0, 1.13, -.19], hL: [0, .86, -.19], uR: [0, 1.42, .19], fR: [0, 1.13, .19], hR: [0, .86, .19],
    tL: [0, .89, -.095], sL: [0, .45, -.095], fL2: [0, .03, -.095], tR: [0, .89, .095], sR: [0, .45, .095], fR2: [0, .03, .095]
  };
  function tubes(list) {
    const pos = [], si = [], sw = [], col = [], idx = [], c = new T.Color(), N = 14;
    for (const rings of list) {
      const base = pos.length / 3;
      rings.forEach((r, j) => {
        c.set(r.col);
        for (let i = 0; i <= N; i++) {
          const a = i / N * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), e = r.sq || 1, px = Math.sign(ca) * Math.pow(Math.abs(ca), e), pz = Math.sign(sa) * Math.pow(Math.abs(sa), e);
          pos.push(r.x + px * r.rx, r.y, r.z + pz * r.rz);
          const w = r.w; si.push(w[0], w[2] || 0, 0, 0); sw.push(w[1], w[3] || 0, 0, 0); col.push(c.r, c.g, c.b);
        }
        if (j) for (let i = 0; i < N; i++) { const a = base + (j - 1) * (N + 1) + i, b = a + N + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
      });
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4));
    g.setIndex(idx); g.computeVertexNormals();
    // ενώνει τις normals στη ραφή
    const n = g.attributes.normal, S = N + 1;
    for (let r = 0; r < pos.length / 3 / S; r++) { const a = r * S, b = a + N, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; for (const k of [a, b]) n.setXYZ(k, x / l, y / l, z / l); }
    return g;
  }
  const smooth = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  function body(D) {
    const B = n => BN.indexOf(n), m = D.bulk, L = [];
    const pro = (tab, t) => { let i = 0; while (i < tab.length - 2 && t > tab[i + 1][0]) i++; const a = tab[i], b = tab[i + 1], k = smooth(a[0], b[0], t); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; };
    // κορμός
    const TT = D.fem ? [[.8, .05, .05], [.86, .115, .165], [.93, .125, .172], [1.06, .092, .118], [1.18, .112, .14], [1.3, .142, .163], [1.4, .11, .17], [1.455, .068, .1], [1.5, .05, .052], [1.6, .048, .05]]
      : [[.8, .05, .05], [.86, .115, .155], [.93, .122, .16], [1.05, .108, .138], [1.18, .13, .168], [1.32, .152, .2], [1.41, .122, .2], [1.46, .08, .12], [1.5, .06, .064], [1.6, .056, .06]];
    const rings = [];
    for (let i = 0; i <= 26; i++) {
      const y = .8 + i / 26 * .8; let [rx, rz] = pro(TT, y); const k = y > 1.47 ? 1 + (m - 1) * .5 : m; rx *= k; rz *= y > 1.2 ? k * (D.sh || 1) : k;
      const w = y < 1.06 ? [B('hips'), 1 - smooth(.95, 1.06, y), B('spine'), smooth(.95, 1.06, y)] : y < 1.42 ? [B('spine'), 1 - smooth(1.08, 1.26, y), B('chest'), smooth(1.08, 1.26, y)] : [B('chest'), 1 - smooth(1.47, 1.56, y), B('head'), smooth(1.47, 1.56, y)];
      rings.push({ x: (y > 1.2 && y < 1.4 ? .012 : 0) + (D.fem && y > 1.2 && y < 1.4 ? .012 : 0), y, z: 0, rx, rz, w, col: y < .97 ? D.pants : y > D.neck ? D.skin : y < 1.12 && D.belly ? D.belly : D.top, sq: .85 });
    }
    L.push(rings);
    // χέρια
    const AT_ = [[0, .02, .02], [.04, .06, .062], [.12, .074, .076], [.3, .06, .056], [.5, .046, .046], [.56, .05, .048], [.66, .056, .05], [.9, .036, .034], [1, .034, .034]];
    for (const [sd, u, f] of [[-1, 'uL', 'fL'], [1, 'uR', 'fR']]) {
      const a = [], z = sd * .19 * (D.sh || 1);
      for (let i = 0; i <= 22; i++) {
        const t = i / 22, y = 1.485 - t * .625; let [rx, rz] = pro(AT_, t); rx *= m * D.arm; rz *= m * D.arm; const w = smooth(1.19, 1.07, y);
        a.push({ x: 0, y, z: z - sd * .02 * smooth(.2, 0, t), rx, rz, w: [B(u), 1 - w, B(f), w], col: t < D.slv ? D.top : t > .6 && D.wrap ? D.wrap : D.skin });
      } L.push(a);
    }
    // πόδια
    const LG = D.wide ? [[0, .06, .05], [.06, .105, .1], [.25, .108, .1], [.5, .095, .092], [.75, .105, .1], [.86, .098, .094], [.9, .05, .05], [1, .042, .042]]
      : [[0, .06, .05], [.06, .102, .098], [.25, .095, .09], [.47, .062, .06], [.53, .064, .06], [.66, .068, .06], [.9, .042, .04], [1, .042, .042]];
    for (const [sd, u, f] of [[-1, 'tL', 'sL'], [1, 'tR', 'sR']]) {
      const a = [];
      for (let i = 0; i <= 26; i++) {
        const t = i / 26, y = .93 - t * .87; let [rx, rz] = pro(LG, t); rx *= m; rz *= m; const w = smooth(.53, .37, y);
        a.push({ x: t > .5 && !D.wide ? -.012 : 0, y, z: sd * .095, rx, rz, w: [B(u), 1 - w, B(f), w], col: t > .62 && D.boot ? D.boot : t > .88 && D.wide ? D.boot || D.skin : D.pants });
      } L.push(a);
    }
    return tubes(L);
  }

  // βοηθητικά σχήματα
  const M = (g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); if (s) o.scale.set(...s); o.castShadow = true; return o; };
  const sph = (r, a = 16, b = 12) => new T.SphereGeometry(r, a, b), box = (x, y, z) => new T.BoxGeometry(x, y, z), cone = (r, h, n = 8) => new T.ConeGeometry(r, h, n), cyl = (a, b, h, n = 14, o) => new T.CylinderGeometry(a, b, h, n, 1, !!o), tor = (r, t, a) => new T.TorusGeometry(r, t, 8, 20, a);

  const DEF = [
    { // ΤΑΛΩΣ: μπρούντζινος γίγαντας με φωτιά στις αρθρώσεις
      sc: 1.1, bulk: 1.28, sh: 1.14, arm: 1.32, slv: 0, skin: '#a8643a', top: '#b87342', belly: '#6d3b24', pants: '#4a2a1f', neck: 1.47, boot: '#a8643a', met: .85, ro: .36, rim: '#ffb070', fx: '#ff9a3c',
      wear(b, m) {
        const br = m('#c98a4c', { metalness: .9, roughness: .3 }), dk = m('#4b2a1e', { metalness: .8, roughness: .5 }), gl = new T.MeshBasicMaterial({ color: '#ffc24a' });
        b.head.add(M(sph(.135, 20, 16), br, .01, .13, 0, 0, 0, 0, [1.05, 1.15, .95]), M(cyl(.128, .1, .17, 18), br, .018, .03, 0), M(box(.03, .024, .19), gl, .134, .12, 0), M(box(.05, .2, .03), br, .135, .07, 0), M(box(.028, .12, .026), dk, .14, .0, .05), M(box(.028, .12, .026), dk, .14, .0, -.05));
        for (let i = 0; i < 9; i++) { const a = -.7 + i * .3; b.head.add(M(box(.075, .11, .03), dk, -Math.sin(a) * .17, .14 + Math.cos(a) * .19, 0, 0, 0, a)); }
        b.chest.add(M(sph(.055), gl, .185, .09, 0, 0, 0, 0, [.5, 1, 1]), M(tor(.075, .018), br, .19, .09, 0, 0, Math.PI / 2));
        for (const [s, u, f, h] of [[-1, 'uL', 'fL', 'hL'], [1, 'uR', 'fR', 'hR']]) {
          b[u].add(M(sph(.135), br, 0, .0, s * .035, 0, 0, 0, [1, .85, .95]), M(tor(.118, .02), dk, 0, -.05, s * .02, Math.PI / 2));
          b[f].add(M(sph(.07), gl, -.01, 0, 0), M(cyl(.1, .078, .2, 10), br, 0, -.14, 0));
          b[h].add(M(box(.16, .16, .15), br, .01, -.06, 0), M(box(.05, .13, .15), dk, .085, -.065, 0));
        }
        for (const s of ['sL', 'sR']) b[s].add(M(sph(.078), gl, 0, 0, 0), M(cyl(.105, .085, .26, 10), br, 0, -.2, 0), M(sph(.07), br, .06, .01, 0));
        b.hips.add(M(cyl(.19, .21, .09, 18), br, 0, .02, 0, 0, 0, 0, [.85, 1, 1.05])); for (let i = 0; i < 7; i++) { const a = -1.5 + i * .5; b.hips.add(M(box(.02, .2, .085), dk, Math.cos(a) * .185, -.1, Math.sin(a) * .22, 0, -a)); }
      }, foot: ['#8a5230', 1.35], rib: []
    },
    { // ΝΥΞ: κουκουλοφόρα της νύχτας, μακρύ κασκόλ
      sc: .97, bulk: .94, fem: 1, sh: .92, arm: .86, slv: .52, skin: '#c99a86', top: '#2c2352', pants: '#1f1a3a', neck: 1.9, wrap: '#8f86c9', boot: '#3a3068', met: .1, ro: .55, rim: '#9f8cff', fx: '#a98bff',
      wear(b, m) {
        const h = m('#33295f', { roughness: .75, side: T.DoubleSide }), k = m('#17132b'), sv = m('#d9d4f2', { metalness: .8, roughness: .3 }), gl = new T.MeshBasicMaterial({ color: '#d8ccff' });
        b.head.add(M(sph(.098, 18, 14), k, .01, .1, 0, 0, 0, 0, [1, 1.2, .88]), M(new T.SphereGeometry(.13, 20, 16, 0, Math.PI * 2, 0, 1.95), h, -.018, .115, 0, 0, 0, .55, [1.05, 1.15, .95]), M(cone(.08, .2, 10), h, -.13, .17, 0, 0, 0, 1.25));
        for (const s of [-1, 1]) b.head.add(M(box(.012, .015, .044), gl, .104, .125, s * .04, s * .35, s * -.25, 0));
        b.head.add(M(sph(.09, 14, 10), k, .024, .06, 0, 0, 0, 0, [1, .75, .9]));
        b.chest.add(M(tor(.1, .045), h, .0, .265, 0, Math.PI / 2, 0, 0, [1, 1.1, 1]), M(box(.02, .34, .035), sv, .135, .06, 0, .75, 0, 0));
        b.hips.add(M(cyl(.145, .16, .06, 16), sv, 0, .06, 0, 0, 0, 0, [.8, 1, 1.05]));
        for (const f of ['fL', 'fR']) b[f].add(M(cyl(.052, .044, .15, 10), sv, 0, -.16, 0)); for (const s of ['uL', 'uR']) b[s].add(M(sph(.078), sv, 0, .0, 0, 0, 0, 0, [1, .7, 1]));
        for (const s of ['sL', 'sR']) b[s].add(M(cyl(.066, .052, .2, 10), sv, .006, -.18, 0, 0, 0, 0, [1, 1, .9]));
        for (const f of ['hL', 'hR']) b[f].add(M(box(.075, .09, .075), k, .005, -.045, 0));
      }, foot: ['#2a2250', .95], rib: [{ b: 'chest', o: [-.09, .25, -.05], n: 11, l: .115, w: .085, c: '#7c5cff' }, { b: 'chest', o: [-.09, .25, .06], n: 9, l: .11, w: .07, c: '#5a3fe0' }, { b: 'hips', o: [-.1, .02, 0], n: 6, l: .09, w: .2, c: '#2c2352' }]
    },
    { // ΦΛΟΓΑ: πυρωμένη πυγμάχος
      sc: 1, bulk: .98, fem: 1, sh: .98, arm: .98, slv: .0, skin: '#b9795a', top: '#d63a24', belly: '#b9795a', pants: '#2b1a22', neck: 1.4, wide: 1, wrap: '#f1dfc6', boot: '#f1dfc6', met: 0, ro: .6, rim: '#ffae5e', fx: '#ff6a24',
      wear(b, m) {
        const sk = m('#b9795a'), hr = m('#ff5a1f', { emissive: '#b32400', emissiveIntensity: .7 }), ht = m('#ffb43d', { emissive: '#e07a00', emissiveIntensity: .8 }), wh = m('#fff'), dk = m('#1c0f12'), gd = m('#e8b04a', { metalness: .85, roughness: .3 }), rd = m('#d63a24');
        b.head.add(M(sph(.1, 20, 16), sk, .008, .1, 0, 0, 0, 0, [1, 1.22, .88]), M(sph(.07, 14, 10), sk, .03, .035, 0, 0, 0, 0, [.95, .8, .85]), M(cone(.014, .04, 6), sk, .107, .09, 0, 0, 0, -.3), M(box(.012, .008, .04), m('#8a3b30'), .097, .035, 0));
        for (const s of [-1, 1]) b.head.add(M(sph(.017, 10, 8), wh, .09, .115, s * .037, 0, 0, 0, [.7, .75, 1.15]), M(sph(.009, 8, 6), dk, .103, .115, s * .037), M(box(.012, .01, .046), dk, .1, .142, s * .038, s * -.3), M(sph(.022, 8, 6), sk, 0, .09, s * .09));
        b.head.add(M(new T.SphereGeometry(.108, 18, 12, 0, Math.PI * 2, 0, 1.5), hr, -.012, .125, 0, 0, 0, .42, [1.02, 1.15, .95]), M(tor(.104, .014), rd, .005, .152, 0, Math.PI / 2 - .0, .12, 0, [1, .92, 1]));
        b.head.add(M(sph(.05, 12, 10), hr, -.1, .215, 0), M(tor(.042, .014), gd, -.115, .225, 0, 0, Math.PI / 2 - .5, 0)); for (const s of [-1, 1]) b.head.add(M(cone(.026, .19, 7), hr, .055, .06, s * .088, s * -.12, 0, Math.PI - .12), M(cone(.03, .13, 7), ht, .06, .2, s * .035, s * .3, 0, -.9));
        b.hips.add(M(cyl(.14, .165, .075, 18), gd, 0, .07, 0, 0, 0, 0, [.82, 1, 1.05]));
        b.chest.add(M(cyl(.128, .11, .03, 18), gd, .008, -.03, 0, 0, 0, 0, [.95, 1, 1.12])); b.uR.add(M(sph(.088), gd, 0, .0, .012, 0, 0, 0, [1, .75, 1])); b.uL.add(M(tor(.066, .012), gd, 0, -.12, 0, Math.PI / 2));
        for (const f of ['hL', 'hR']) b[f].add(M(sph(.066, 14, 10), rd, .008, -.05, 0, 0, 0, 0, [1.05, 1.1, .95]), M(cyl(.05, .046, .05, 12), gd, 0, .015, 0));
      }, foot: ['#b9795a', .95], rib: [{ b: 'head', o: [-.13, .23, 0], n: 9, l: .075, w: .13, c: '#ff5a1f' }, { b: 'head', o: [-.13, .22, .03], n: 7, l: .075, w: .1, c: '#ffb43d' }, { b: 'hips', o: [.05, .06, .15], n: 6, l: .085, w: .07, c: '#e8b04a' }, { b: 'hips', o: [-.02, .06, .16], n: 7, l: .09, w: .07, c: '#d63a24' }]
    },
    { // ΒΟΡΕΑΣ: τυφλός ασκητής του ανέμου
      sc: 1.03, bulk: 1.04, sh: 1.04, arm: 1.02, slv: .0, skin: '#e0b79a', top: '#e0b79a', pants: '#e9eef2', neck: 1.2, wide: 1, wrap: '#2f7f94', boot: '#2f7f94', met: 0, ro: .7, rim: '#a8f3ff', fx: '#7fe9ff',
      wear(b, m) {
        const sk = m('#e0b79a'), wh = m('#f6fbff', { roughness: .85 }), bl = m('#2f7f94'), nv = m('#174a5c'), wd = m('#6a4027');
        b.head.add(M(sph(.102, 20, 16), sk, .008, .105, 0, 0, 0, 0, [1, 1.2, .9]), M(cone(.017, .05, 6), sk, .108, .085, 0, 0, 0, -.3), M(cyl(.107, .107, .042, 20, 1), bl, .008, .12, 0, 0, 0, 0, [1, 1, .9]));
        b.head.add(M(cone(.078, .3, 10), wh, .068, -.075, 0, 0, 0, Math.PI + .22, [.75, 1, 1]), M(sph(.07, 12, 8), wh, .055, .03, 0, 0, 0, 0, [.9, .6, 1.05])); for (const s of [-1, 1]) { b.head.add(M(cone(.02, .13, 6), wh, .115, .035, s * .04, s * 1.9, 0, .2), M(box(.02, .018, .055), wh, .1, .155, s * .04, s * -.3), M(sph(.024, 8, 6), sk, 0, .09, s * .095)); }
        b.head.add(M(sph(.046, 10, 8), wh, -.05, .245, 0), M(new T.SphereGeometry(.106, 16, 10, 0, Math.PI * 2, 0, 1.2), wh, -.018, .12, 0, 0, 0, .75, [1, 1.12, .92]));
        b.hips.add(M(cyl(.155, .18, .12, 18), bl, 0, .05, 0, 0, 0, 0, [.82, 1, 1]), M(box(.03, .3, .16), nv, .15, -.13, 0, 0, 0, .08));
        b.chest.add(M(tor(.2, .03), nv, .0, .06, 0, .85, Math.PI / 2, 0, [1, 1.12, 1])); for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2; b.chest.add(M(sph(.021, 8, 6), wd, .02 + Math.cos(a) * .125, .225 - Math.max(0, Math.cos(a)) * .07, Math.sin(a) * .13)); }
        for (const f of ['hL', 'hR']) b[f].add(M(sph(.054, 12, 10), sk, .008, -.045, 0, 0, 0, 0, [1.05, 1.15, .9]));
      }, foot: ['#e0b79a', .98], rib: [{ b: 'head', o: [-.1, .13, .02], n: 8, l: .09, w: .045, c: '#2f7f94' }, { b: 'head', o: [-.1, .12, -.02], n: 7, l: .09, w: .045, c: '#3fa3bb' }, { b: 'hips', o: [-.13, .02, 0], n: 6, l: .1, w: .22, c: '#e9eef2' }]
    }
  ];

  const _q = Q(), _m = new T.Matrix4(), X = V(), Y = V(), Zz = V(), AX = V(1, 0, 0), AY = V(0, 1, 0), AZ = V(0, 0, 1);
  const basis = (dir, fwd, q) => { Y.copy(dir).negate().normalize(); X.copy(fwd).addScaledVector(Y, -fwd.dot(Y)); if (X.lengthSq() < 1e-5) X.set(.01, .02, 1); X.normalize(); Zz.crossVectors(X, Y); return q.setFromRotationMatrix(_m.makeBasis(X, Y, Zz)); };

  class Fighter {
    constructor(scene, c) {
      this.c = c; this.D = DEF[c]; this.root = new T.Group(); this.g = new T.Group(); this.root.add(this.g); scene.add(this.root); this.scene = scene;
      this.mats = []; const D = this.D, mk = (col, o) => { const m = rim(mat(col, o), D.rim, 1); this.mats.push(m); return m; };
      this.b = {}; const bones = BN.map(n => { const b = new T.Bone(); b.position.set(...REST[n]); if (/^[ufh][LR]$/.test(n)) b.position.z *= D.sh || 1; this.g.add(b); this.b[n] = b; return b; });
      this.root.updateMatrixWorld(true);
      const bm = mk('#fff', { vertexColors: true, metalness: D.met, roughness: D.ro });
      const sk = this.skin = new T.SkinnedMesh(body(D), bm); this.g.add(sk); sk.bind(new T.Skeleton(bones), new T.Matrix4()); sk.frustumCulled = false; sk.castShadow = true;
      D.wear(this.b, mk);
      const fm = mk(D.foot[0], { metalness: D.met, roughness: .5 }), k = D.foot[1];
      for (const f of ['fL2', 'fR2']) { const sh = M(sph(.07, 14, 10), fm, .055, -.03, 0, 0, 0, 0, [1.9 * k, .75 * k, .85 * k]); this.b[f].add(sh, M(sph(.055, 10, 8), fm, -.005, .0, 0, 0, 0, 0, [k, k, k])); }
      this.ribs = D.rib.map(r => this.ribbon(r)); this.cur = null; this.face = 1; this.hit = 0; this.op = 1;
      this.w = { LH: V(), RH: V(), LF: V(), RF: V(), chest: V(), head: V() };
    }
    ribbon(r) {
      const g = new T.BufferGeometry(), n = r.n, idx = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } g.setIndex(idx); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 6), 3));
      const m = rim(mat(r.c, { side: T.DoubleSide, roughness: .8 }), this.D.rim, .5); this.mats.push(m); const me = new T.Mesh(g, m); me.frustumCulled = false; me.castShadow = true; this.scene.add(me);
      return { ...r, me, p: null, a: V(...r.o) };
    }
    dispose() { this.scene.remove(this.root); this.root.traverse(o => o.geometry && o.geometry.dispose()); this.ribs.forEach(r => { this.scene.remove(r.me); r.me.geometry.dispose(); }); this.mats.forEach(m => m.dispose()); }
    ik(sh, tg, l1, l2, pole, sd, u, f, e, fwdSign) {
      const b = this.b, d = V().subVectors(tg, sh); let L = d.length(); const mx = (l1 + l2) * .998; if (L > mx) { d.multiplyScalar(mx / L); L = mx; } L = Math.max(L, .12); d.normalize();
      const p = pole.clone().addScaledVector(d, -pole.dot(d)); if (p.lengthSq() < 1e-4) p.set(.1, .1, sd); p.normalize();
      const ca = cl((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), k = V().copy(sh).addScaledVector(d, l1 * ca).addScaledVector(p, l1 * Math.sqrt(1 - ca * ca)), en = V().copy(sh).addScaledVector(d, L);
      const fw = p.multiplyScalar(fwdSign); b[u].position.copy(sh); basis(V().subVectors(k, sh), fw, b[u].quaternion); b[f].position.copy(k); basis(V().subVectors(en, k), fw, b[f].quaternion); b[e].position.copy(en); b[e].quaternion.copy(b[f].quaternion);
    }
    apply(o) {
      const b = this.b, H = V(o.h[0], o.h[1], 0), rz = (ang, yaw, q) => q.setFromAxisAngle(AZ, ang).multiply(_q.setFromAxisAngle(AY, yaw));
      b.hips.position.copy(H); rz(-o.ln * .35, o.yw, b.hips.quaternion);
      b.spine.position.copy(H).add(V(0, .1, 0).applyQuaternion(b.hips.quaternion)); rz(-o.ln * .7, o.yw + o.tw * .5, b.spine.quaternion);
      b.chest.position.copy(b.spine.position).add(V(0, .18, 0).applyQuaternion(b.spine.quaternion)); rz(-o.ln, o.yw + o.tw, b.chest.quaternion);
      b.head.position.copy(b.chest.position).add(V(0, .3, 0).applyQuaternion(b.chest.quaternion)); rz(-o.hd - o.ln * .25, o.yw * .35, b.head.quaternion);
      const S = .19 * (this.D.sh || 1);
      for (const [s, h, f, u, fa, ha, th, shn, ft] of [[-1, 'LH', 'LF', 'uL', 'fL', 'hL', 'tL', 'sL', 'fL2'], [1, 'RH', 'RF', 'uR', 'fR', 'hR', 'tR', 'sR', 'fR2']]) {
        const sp = V(0, .22, s * S).applyQuaternion(b.chest.quaternion).add(b.chest.position); this.ik(sp, V(...o[h]), LU, LF, V(-.35, -1, s * .55), s, u, fa, ha, -1);
        const hp = V(0, -.03, s * .095).applyQuaternion(b.hips.quaternion).add(b.hips.position), t = V(...o[f]); this.ik(hp, t, LT, LS, V(1, .15, s * o.kn), s, th, shn, ft, 1);
        const q = b[ft].quaternion, air = cl((t.y - .1) / .25); q.multiply(_q.setFromAxisAngle(AZ, -.45)); _q.setFromAxisAngle(AY, s < 0 ? 0 : -.5); q.slerp(_q, 1 - air);
      }
      // πτώση / στροφή γύρω από τους γοφούς
      const g = this.g; g.rotation.set(0, o.sy, o.rl, 'ZYX'); const pv = V(o.h[0], o.h[1], 0), r = pv.clone().applyQuaternion(g.quaternion); g.position.set(pv.x - r.x, pv.y - r.y + o.oy, pv.z - r.z);
    }
    update(p, s, time, dt, stop) {
      const t = pose(p, s, time), fast = p.st === 'atk' || p.st === 'supA' ? .72 : p.st === 'hit' || p.st === 'supD' || p.st === 'air' ? .5 : p.st === 'blk' ? .5 : .26;
      if (!this.cur) this.cur = t; else if (!stop) {
        const k = 1 - Math.pow(1 - fast, dt * 60); const c = this.cur; let d = (t.sy - c.sy) % 6.28318; if (d > 3.3) d -= 6.28318; if (d < -3.3) d += 6.28318; const sy = c.sy + d * k; this.cur = mix(c, t, k); this.cur.sy = sy;
      }
      const vib = stop && (p.st === 'hit' || p.st === 'air' || p.st === 'supD') ? Math.sin(time * 190) * .035 : 0;
      this.apply(this.cur); const sc = this.D.sc; this.root.position.set(p.x + vib, p.y, 0); this.root.scale.set(sc * p.fc, sc, sc);
      let vis = 1; if (p.st === 'atk' && p.mv === 'blink') { if (p.f >= 7 && p.f <= 15) vis = 0; } this.root.visible = !!vis;
      this.hit = Math.max(0, this.hit - dt * 11); const arm = p.st === 'atk' && p.ar && p.f % 8 < 4 ? .25 : 0, h = Math.max(this.hit > .5 ? .5 : this.hit * .6, arm);
      for (const m of this.mats) m.userData.u.uHit.value = h;
      this.root.updateMatrixWorld(true);
      for (const [k, n] of [['LH', 'hL'], ['RH', 'hR'], ['LF', 'fL2'], ['RF', 'fR2'], ['chest', 'chest'], ['head', 'head']]) this.w[k].setFromMatrixPosition(this.b[n].matrixWorld);
      this.ribs.forEach(r => this.simRib(r, p, dt, time, vis));
    }
    simRib(r, p, dt, time, vis) {
      const A = r.a.clone().applyMatrix4(this.b[r.b].matrixWorld), n = r.n, back = -p.fc; r.me.visible = !!vis;
      if (!r.p || r.p[0].distanceTo(A) > 1.2) { r.p = [...Array(n)].map((_, i) => A.clone().add(V(back * i * r.l * .5, -i * r.l * .8, 0))); r.o_ = r.p.map(v => v.clone()); }
      const P_ = r.p, O = r.o_, k = Math.min(2, dt * 60), wd = V(back * .0011, 0, Math.sin(time * 3.1 + r.o[2] * 20) * .0006);
      for (let i = 1; i < n; i++) { const v = P_[i], x = v.x, y = v.y, z = v.z; v.x += (v.x - O[i].x) * .93 + (wd.x + Math.sin(time * 5 + i * .7) * .0007) * k; v.y += (v.y - O[i].y) * .93 - .0019 * k + Math.sin(time * 4.3 + i) * .0005; v.z += (v.z - O[i].z) * .9 + wd.z; O[i].set(x, y, z); }
      P_[0].copy(A); const d = V();
      for (let it = 0; it < 4; it++) for (let i = 1; i < n; i++) { d.subVectors(P_[i], P_[i - 1]); const L = d.length() || 1, e = (L - r.l) / L; if (i === 1) P_[i].addScaledVector(d, -e); else { P_[i].addScaledVector(d, -e * .5); P_[i - 1].addScaledVector(d, e * .5); } if (P_[i].y < .03) P_[i].y = .03; }
      P_[0].copy(A);
      const a = r.me.geometry.attributes.position, nn = r.me.geometry.attributes.normal;
      for (let i = 0; i < n; i++) { const w = r.w * (.5 + .5 * Math.min(1, i / 2)) * (i === n - 1 ? .55 : 1) * .5, tw = i * .16 + Math.sin(time * 2 + i * .5) * .3, sz = Math.cos(tw) * w, sy = Math.sin(tw) * w; a.setXYZ(i * 2, P_[i].x, P_[i].y + sy + w * .4, P_[i].z - sz); a.setXYZ(i * 2 + 1, P_[i].x, P_[i].y - sy - w * .4, P_[i].z + sz); const N = V(-back * .4, .5, .75).normalize(); nn.setXYZ(i * 2, N.x, N.y, N.z); nn.setXYZ(i * 2 + 1, N.x, N.y, N.z); }
      a.needsUpdate = nn.needsUpdate = true;
    }
    limb(p) { if (p.st === 'supA') { let k = 0; while (k < 5 && p.f >= FURY[k + 1][0]) k++; return p.f < 72 ? AT[FURY[k][1]].l : ''; } if (p.st !== 'atk') return ''; const m = Sim.MV[p.mv]; return p.f >= m.su - 5 && p.f <= m.su + m.ac + 2 ? AT[p.mv].l : ''; }
  }
  return { Fighter, DEF };
})();
