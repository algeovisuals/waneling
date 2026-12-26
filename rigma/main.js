// Ροή παιχνιδιού: μενού, επιλογή μαχητή, αγώνας, online.
{
  const $ = s => document.querySelector(s), app = $('#app'), ui = $('#ui'), S = Sim;
  const store = { get(k, d) { try { const v = localStorage.getItem('rhgma.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('rhgma.' + k, JSON.stringify(v)); } catch {} } };
  const INFO = ['Αργός αλλά ασταμάτητος. Αντέχει ένα χτύπημα ενώ ορμάει.', 'Η πιο γρήγορη. Εξαφανίζεται και χτυπά από πίσω.', 'Ισορροπημένη. Φωτιά από μακριά, άπερκατ από κοντά.', 'Σπρώχνει με ανεμοστρόβιλο, στριφογυρίζει με κλωτσιές.'];
  let snd = store.get('snd', true), mus = store.get('mus', true), myC = store.get('c', 2), myS = store.get('s', 0), lvl = store.get('l', 1);
  Snd.set(snd, mus);

  // ---------- οθόνη ----------
  let rot = false, W = 0, H = 0, world;
  function layout() { const w = innerWidth, h = innerHeight; rot = h > w; W = rot ? h : w; H = rot ? w : h; app.classList.toggle('rot', rot); app.style.width = W + 'px'; app.style.height = H + 'px'; app.style.setProperty('--u', H / 100 + 'px'); world && world.size(); }
  addEventListener('resize', layout); addEventListener('orientationchange', () => setTimeout(layout, 250)); layout();
  try { world = new Stage.World($('#gl')); } catch (e) { ui.innerHTML = '<div class="mid"><div class="card"><h2>Δεν ανοίγουν τα 3D γραφικά</h2><p>Δοκίμασε από Safari ή Chrome.</p></div></div>'; throw e; }
  layout();
  let F = [], fc = [-1, -1];
  const cast = (a, b) => [a, b].forEach((c, i) => { if (fc[i] !== c) { F[i] && F[i].dispose(); F[i] = new Fighters.Fighter(world.scene, c); fc[i] = c; } });

  // ---------- χειριστήριο: κάθε touch event ξαναδιαβάζει ΟΛΑ τα δάχτυλα, ώστε τίποτα να μην «κολλάει» ----------
  let touchBits = 0; const keys = new Set(), pad = $('#pad'), stick = $('#stick'), knob = $('#stick i'), ks = [...document.querySelectorAll('.k')]; let geo = null;
  const centre = e => { let x = e.offsetLeft + e.offsetWidth / 2, y = e.offsetTop + e.offsetHeight / 2; return { x, y, r: e.offsetWidth / 2 }; };
  const measure = () => { geo = { st: centre(stick), k: ks.map(e => ({ ...centre(e), e, b: +e.dataset.b })) }; };
  let sid = null, so = null;
  function touches(e) {
    if (e.cancelable) e.preventDefault(); if (!geo) measure(); let bits = 0, kx = 0, ky = 0, have = false; const on = new Set();
    for (const t of e.touches) {
      const x = rot ? t.clientY : t.clientX, y = rot ? innerWidth - t.clientX : t.clientY;
      if (x < W * .45) {
        if (have) continue; have = true; if (sid !== t.identifier) { sid = t.identifier; const d = Math.hypot(x - geo.st.x, y - geo.st.y); so = d < geo.st.r * 1.25 ? { x: geo.st.x, y: geo.st.y } : { x: x, y: y }; }
        const dx = x - so.x, dy = y - so.y, d = Math.hypot(dx, dy), R = geo.st.r * .62, m = Math.min(1, R / (d || 1)); kx = dx * m; ky = dy * m;
        if (d > geo.st.r * .24) { const ax = Math.abs(dx), ay = Math.abs(dy); if (ax > ay * .5) bits |= dx > 0 ? S.R : S.L; if (ay > ax * .62) bits |= dy > 0 ? S.D : S.U; }
      } else { let b = null, bd = 1.45; for (const k of geo.k) { const d = Math.hypot(x - k.x, y - k.y) / k.r; if (d < bd) { bd = d; b = k; } } if (b) { bits |= b.b; on.add(b.e); } }
    }
    if (!have) sid = null; touchBits = bits; knob.style.transform = `translate(${kx}px,${ky}px)`; ks.forEach(k => k.classList.toggle('on', on.has(k)));
  }
  for (const t of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) pad.addEventListener(t, touches, { passive: false });
  const calm = () => { touchBits = 0; keys.clear(); sid = null; knob.style.transform = ''; ks.forEach(k => k.classList.remove('on')); };
  document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => e.preventDefault());
  const KEY = { ArrowLeft: S.L, ArrowRight: S.R, ArrowUp: S.U, ArrowDown: S.D, KeyA: S.L, KeyD: S.R, KeyW: S.U, KeyS: S.D, KeyJ: S.P, KeyK: S.K, KeyL: S.S, KeyU: S.G, KeyI: S.X };
  addEventListener('keydown', e => { if (KEY[e.code] && game) { keys.add(KEY[e.code]); hasKb = true; pad.style.opacity = 0; e.preventDefault(); } if (e.code === 'Escape' && game && !e.repeat) pause(); Snd.start(); });
  addEventListener('keyup', e => keys.delete(KEY[e.code])); addEventListener('blur', calm); addEventListener('pointerdown', () => Snd.start(), true); addEventListener('touchend', () => Snd.start(), true);
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') pad.style.opacity = 1; }, true);
  let hasKb = false, gpStart = false;
  function gamepad() {
    let g; try { g = [...navigator.getGamepads()].find(p => p && p.connected); } catch { return 0; } if (!g) return 0; const b = i => g.buttons[i] && g.buttons[i].pressed; let o = 0; const [x = 0, y = 0] = g.axes;
    if (x < -.4 || b(14)) o |= S.L; if (x > .4 || b(15)) o |= S.R; if (y < -.55 || b(12)) o |= S.U; if (y > .5 || b(13)) o |= S.D; if (b(2)) o |= S.P; if (b(0)) o |= S.K; if (b(3)) o |= S.S; if (b(1)) o |= S.G; if (b(5) || b(7)) o |= S.X;
    if (o) pad.style.opacity = 0; if (b(9)) { if (!gpStart) { gpStart = true; game && pause(); } } else gpStart = false; return o;
  }
  const input = () => { let b = touchBits | gamepad(); for (const k of keys) b |= k; return b; };

  // ---------- μηνύματα ----------
  let sayT; const say = (t, d = 1.2) => { const e = $('#say'); e.textContent = t; e.style.setProperty('--d', d + 's'); e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
  let toT; const toast = (t, d = 2600) => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toT); toT = setTimeout(() => e.classList.remove('on'), d); };
  const el = (html) => { ui.innerHTML = html; ui.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { Snd.start(); Snd.play('tap'); acts[b.dataset.a](b.dataset.v); })); };

  // ---------- HUD ----------
  const hb = ['a', 'b'].map(k => ({ hp: $(`.bar.${k} .hp`), lag: $(`.bar.${k} .lag`), n: $(`.bar.${k} b`), me: $(`.me.${k}`), mi: $(`.me.${k} i`), p: $(`.pips.${k}`), c: $(`.combo.${k}`) })), old = {};
  const upd = (k, v, f) => { if (old[k] !== v) { old[k] = v; f(v); } };
  function hud(s) {
    s.p.forEach((p, i) => {
      const h = hb[i], r = Math.max(0, p.hp / S.CH[p.c].hp); upd('h' + i, r, v => { h.hp.style.transform = h.lag.style.transform = `scaleX(${v})`; h.hp.classList.toggle('low', v < .28); });
      upd('m' + i, Math.round(p.me), v => { h.mi.style.transform = `scaleX(${v / 100})`; h.me.classList.toggle('full', v >= 100); }); upd('w' + i, p.win, v => { h.p.innerHTML = [0, 1].map(k => `<i class="${k < v ? 'on' : ''}"></i>`).join(''); });
      const o = s.p[1 - i]; upd('c' + i, o.cb > 1 ? o.cb + '|' + o.cd : '', v => { if (v) { const [n, d] = v.split('|'); h.c.innerHTML = `<em>${+n}</em>χτυπήματα`; h.c.classList.add('on'); } else h.c.classList.remove('on'); });
    });
    upd('t', Math.ceil(s.tm / 60), v => $('#clock').textContent = v); upd('x', s.p[game ? game.me : 0].me >= 100, v => $('#kX').classList.toggle('rdy', v));
  }
  const title = (g) => { ['a', 'b'].forEach((k, i) => { hb[i].n.textContent = S.CH[g.c[i]].n + (g.online ? (i === g.me ? ' (εσύ)' : '') : i === 1 ? ' (CPU)' : ''); }); };

  // ---------- αγώνας ----------
  let game = null, mode = 'menu', demo = S.init(myC, 1), scr = '', paused = false; demo.p[0].x = -.95; demo.p[1].x = .95;
  const ev = (t, w, x, y, p, d, n) => {
    if (t === 'round') { say(p === 3 || game && game.sim().p[0].win + game.sim().p[1].win === 2 ? 'ΤΕΛΙΚΟΣ' : 'ΓΥΡΟΣ ' + p); Snd.play('round'); return; } if (t === 'go') { say('ΠΑΜΕ!', .8); Snd.play('go'); return; }
    if (t === 'time') { say('ΤΕΛΟΣ ΧΡΟΝΟΥ', 1.5); Snd.play('round'); return; } if (t === 'won') { if (w === 2) say('ΙΣΟΠΑΛΙΑ', 1.6); else { say(S.CH[game.c[w]].n + ' ΝΙΚΑ', 1.9); Snd.play('won'); } return; } if (t === 'over') return;
    if (t === 'ko') { say('K.O.', 1.6); } world.event(t, w, x, y, p, d, F, null); Snd.play(t, p, F[w] ? F[w].c : 0); if (t === 'hit' && p > 1 && navigator.vibrate) try { navigator.vibrate(18); } catch {}
  };
  function begin(g) {
    game = g; mode = 'fight'; paused = false; scr = ''; ui.innerHTML = ''; cast(g.c[0], g.c[1]); F.forEach(f => { f.cur = null; f.ribs.forEach(r => r.p = null); }); world.load(g.stage); Snd.music(g.stage); for (const k in old) delete old[k];
    $('#hud').hidden = pad.hidden = $('#pause').hidden = false; $('#ping').textContent = ''; title(g); geo = null; calm(); acc = 0; g.done = false;
  }
  function leaveFight() { game = null; mode = 'menu'; $('#hud').hidden = pad.hidden = $('#pause').hidden = true; $('#say').classList.remove('on'); calm(); }
  function startCPU(c1) { const s = S.init(myC, c1), ai = S.makeAI(lvl); begin({ c: [myC, c1], me: 0, stage: myS, online: false, sim: () => s, tick: () => S.step(s, input(), ai(s, 1), ev) }); }

  // ---------- μενού ----------
  function show(n) {
    scr = n; paused = false;
    if (n === 'menu') { if (game) leaveFight(); mode = 'menu'; Snd.music(3); demo = S.init(myC, (myC + 1) % 4); demo.p[0].x = .55; demo.p[1].x = 2.0; el(`<div class="menu"><h1>ΡΗΓΜΑ</h1><button class="btn r" data-a="friend">Με φίλο, σε 2 κινητά</button><button class="btn" data-a="cpu">Μόνος, με CPU</button><div class="row"><button class="ic" data-a="help">Κινήσεις</button><button class="ic" data-a="snd">Ήχος: ${snd ? 'ναι' : 'όχι'}</button><button class="ic" data-a="mus">Μουσική: ${mus ? 'ναι' : 'όχι'}</button></div></div>`); }
    if (n === 'friend') el(`<div class="mid"><div class="card"><h2>Ποιος ανοίγει το δωμάτιο;</h2><p>Ο ένας φτιάχνει δωμάτιο και λέει τον κωδικό. Ο άλλος τον γράφει στο δικό του κινητό.</p><div class="row"><button class="btn r" data-a="host">Φτιάχνω δωμάτιο</button><button class="btn" data-a="join">Έχω κωδικό</button></div><button class="ic" data-a="menu">Πίσω</button></div></div>`);
    if (n === 'join') { typed = ''; el(`<div class="mid"><div class="card"><div class="code" id="cd">·····</div><div class="keys">${[1, 2, 3, 4, 5, '⌫', 6, 7, 8, 9, 0, '✕'].map(k => `<button data-a="key" data-v="${k}" aria-label="${k === '⌫' ? 'Σβήσιμο' : k === '✕' ? 'Πίσω' : k}">${k === '⌫' ? '←' : k === '✕' ? '×' : k}</button>`).join('')}</div><p id="jm">Γράψε τον κωδικό του φίλου σου</p></div></div>`); }
    if (n === 'help') el(`<div class="mid"><div class="card"><h2>Κινήσεις</h2><div class="help">
      <span><b>Άμυνα</b>: κράτα πίσω</span><span><b>Χαμηλή άμυνα</b>: πίσω και κάτω</span><span><b>Combo</b>: Γροθιά, Γροθιά, Γροθιά ή Κλωτσιά</span><span><b>Διπλή κλωτσιά</b>: Κλωτσιά, Κλωτσιά</span>
      <span><b>Άπερκατ που σηκώνει</b>: κάτω + Γροθιά</span><span><b>Σκούπα</b>: κάτω + Κλωτσιά</span><span><b>Δυνατή κλωτσιά</b>: μπροστά + Κλωτσιά</span><span><b>Σφυρί</b>: πίσω + Γροθιά (σπάει τη χαμηλή άμυνα)</span>
      <span><b>Λαβή</b>: περνάει την άμυνα. Ξεφεύγεις με Λαβή</span><span><b>Τρέξιμο</b>: δύο φορές μπροστά ή πίσω</span><span><b>Ειδικό</b>: από μακριά</span><span><b>Ειδικό 2</b>: μπροστά + Ειδικό</span>
      <span><b>Ρήγμα</b>: υπερεπίθεση όταν γεμίσει η μπάρα</span><span><b>Στον αέρα</b>: Γροθιά ή Κλωτσιά</span></div><button class="btn" data-a="closeHelp">Εντάξει</button></div></div>`);
    if (n === 'select') { mode = 'select'; Snd.music(3); world.load(myS); drawSelect(); }
  }
  let typed = '', vsC = 1;
  function drawSelect() {
    const on = !!link, me = on ? link.me : 0, his = on ? link.peer.c : vsC, c = me ? [his, myC] : [myC, his], hisOk = on && link.peer.rn >= link.rn + 1, meOk = on && link.mine.rn >= link.rn + 1, canStage = !on || link.host, stg = canStage ? myS : link.peer.s;
    demo = S.init(c[0], c[1]); demo.p[0].x = -1.15; demo.p[1].x = 1.15; world.load(stg);
    const who = i => { const mine = i === me; return `<div class="who ${i ? 'b' : 'a'}"><div class="nm">${S.CH[c[i]].n}</div><small>${mine ? INFO[c[i]] : on ? 'Ο φίλος σου' : 'Αντίπαλος CPU'}</small>${on ? `<small class="${(mine ? meOk : hisOk) ? 'ok' : ''}">${(mine ? meOk : hisOk) ? 'Έτοιμος' : 'Διαλέγει…'}</small>` : ''}</div>`; };
    el(`<div class="sel"><div class="top"><h2>Διάλεξε μαχητή</h2>${on ? `<p>${meOk ? 'Περιμένουμε τον φίλο σου' : hisOk ? 'Ο φίλος σου είναι έτοιμος' : 'Δωμάτιο ' + link.code}</p>` : ''}</div>${who(0)}${who(1)}<button class="ic back" data-a="quit">Έξοδος</button>
      <div class="dock">${S.CH.map((k, i) => `<button class="ch ${i === myC ? 'on' : ''}" data-a="pick" data-v="${i}" ${meOk ? 'disabled' : ''} style="background:linear-gradient(160deg,${Fighters.DEF[i].fx},${Fighters.DEF[i].pants})"><span>${k.n}</span></button>`).join('')}
      <button class="st" data-a="stage" ${canStage && !meOk ? '' : 'disabled'}><u>Αρένα</u>${Stage.LIST[stg].n}</button>${on ? '' : `<button class="st" data-a="lvl" style="width:calc(var(--u)*22)"><u>CPU</u>${['Εύκολος', 'Κανονικός', 'Δύσκολος'][lvl]}</button>`}
      <button class="btn r" data-a="ready">${on ? (meOk ? 'Άλλαξα γνώμη' : 'Έτοιμος') : 'Μάχη'}</button></div></div>`);
  }
  const acts = {
    menu() { drop(); show('menu'); }, friend() { show('friend'); }, cpu() { drop(); vsC = (myC + 1 + (Math.random() * 3 | 0)) % 4; show('select'); }, help() { show('help'); }, closeHelp() { if (game) { paused = false; pause(); } else show('menu'); },
    snd() { snd = !snd; store.set('snd', snd); Snd.set(snd, mus); game ? (paused = false, pause()) : show('menu'); }, mus() { mus = !mus; store.set('mus', mus); Snd.set(snd, mus); game ? (paused = false, pause()) : show('menu'); },
    pick(v) { myC = +v; store.set('c', myC); if (link) { link.mine.c = myC; } drawSelect(); }, stage() { myS = (myS + 1) % Stage.LIST.length; store.set('s', myS); if (link) link.mine.s = myS; drawSelect(); }, lvl() { lvl = (lvl + 1) % 3; store.set('l', lvl); drawSelect(); },
    ready() { Snd.play('ok'); if (link) { link.mine.rn = link.mine.rn > link.rn ? link.rn : link.rn + 1; drawSelect(); } else startCPU(vsC); }, quit() { drop(); show('menu'); },
    host() { open(String(10000 + Math.floor(Math.random() * 90000)), true); }, join() { show('join'); },
    key(v) { if (v === '✕') return show('friend'); if (v === '⌫') typed = typed.slice(0, -1); else if (typed.length < 5) typed += v; $('#cd').textContent = typed.padEnd(5, '·'); if (typed.length === 5) open(typed, false); },
    copy() { const u = link && link.url; if (u) navigator.clipboard.writeText(u).then(() => toast('Αντιγράφηκε. Στείλ’ το στον φίλο σου.'), () => toast(u, 7000)); },
    share() { const u = link && link.url; if (u) navigator.share({ title: 'ΡΗΓΜΑ', text: 'Έλα για μάχη! Κωδικός ' + link.code, url: u }).catch(() => {}); },
    resume() { paused = false; scr = ''; ui.innerHTML = ''; calm(); }, again() { if (link) { link.mine.rn = link.rn + 1; ov(); } else startCPU(game.c[1]); }, change() { const l = !!link; if (!l) vsC = game.c[1]; leaveFight(); if (l) link.rb = null; show('select'); }
  };
  function pause() {
    if (paused || !game || game.done) return; paused = true; scr = 'pause'; calm();
    el(`<div class="mid"><div class="card"><h2>${link ? 'Ο αγώνας συνεχίζεται!' : 'Παύση'}</h2><div class="row"><button class="btn r" data-a="resume">Συνέχεια</button><button class="btn g" data-a="quit">Έξοδος</button></div><div class="row">${link ? '' : '<button class="ic" data-a="help">Κινήσεις</button>'}<button class="ic" data-a="snd">Ήχος: ${snd ? 'ναι' : 'όχι'}</button><button class="ic" data-a="mus">Μουσική: ${mus ? 'ναι' : 'όχι'}</button></div></div></div>`);
  }
  $('#pause').addEventListener('click', pause);
  function ov() {
    const s = game.sim(), w = s.wn, mine = w === game.me, r = link && link.mine.rn > link.rn, h = link && link.peer.rn > link.rn; scr = 'over';
    el(`<div class="mid" style="background:linear-gradient(0deg,#1a0912e6,#1a091200 75%);place-items:end center"><div class="card"><h2>${mine ? 'Νίκησες!' : 'Έχασες'}</h2>${link ? `<p>${r ? 'Περιμένουμε τον φίλο σου…' : h ? 'Ο φίλος σου θέλει ρεβάνς' : 'Σκορ: εσύ ' + link.w[0] + ', φίλος ' + link.w[1]}</p>` : ''}<div class="row"><button class="btn r" data-a="again" ${r ? 'disabled' : ''}>Ρεβάνς</button><button class="btn" data-a="change" ${r ? 'disabled' : ''}>Αλλαγή μαχητή</button><button class="btn g" data-a="quit">Έξοδος</button></div></div></div>`);
  }

  // ---------- online ----------
  let link = null, joinNo = 0;
  function drop(msg) { joinNo++; if (link) { const l = link; link = null; try { l.net && l.net.close(); } catch {} } if (msg) toast(msg, 4200); }
  const int = (v, a, b, d) => Number.isInteger(v) && v >= a && v <= b ? v : d;
  async function open(code, host) {
    drop(); const no = joinNo, L = link = { code, host, me: host ? 0 : 1, rn: 0, w: [0, 0], peer: { c: 1, s: 0, rn: 0 }, mine: { c: myC, s: myS, rn: 0 }, rtt: 80, ok: false, last: 0, rb: null, url: Net.hasClaude() ? '' : location.href.split('#')[0] + '#' + code };
    el(`<div class="mid"><div class="card"><h2>${host ? 'Κωδικός δωματίου' : 'Συνδέομαι…'}</h2><div class="code">${code}</div><p id="wt">${host ? 'Ετοιμάζω το δωμάτιο…' : 'Ψάχνω τον φίλο σου'}</p>${host && L.url ? `<div class="row">${navigator.share ? '<button class="btn r" data-a="share">Στείλε σύνδεσμο</button>' : ''}<button class="btn" data-a="copy">Αντιγραφή</button></div>` : ''}<button class="ic" data-a="menu">Άκυρο</button></div></div>`); scr = 'wait';
    const mine = () => no === joinNo && link === L, wt = t => { const e = $('#wt'); if (e && mine()) e.textContent = t; };
    const h = {
      open() { if (!mine() || L.ok) return; L.ok = true; L.last = performance.now(); Snd.play('ok'); toast('Συνδεθήκατε!'); show('select'); },
      full() { if (mine() && !L.ok) { drop('Το δωμάτιο έχει ήδη δύο παίκτες.'); show('friend'); } },
      left() { if (mine() && L.ok) { drop('Ο φίλος σου έφυγε από το δωμάτιο.'); show('menu'); } },
      msg(o) {
        if (!mine() || !o || typeof o !== 'object') return; const now = performance.now(); L.last = now; if (typeof o.t === 'number') { L.pt = o.t; L.pa = now; } if (typeof o.e === 'number' && typeof o.w === 'number') { const r = now - o.e - o.w; if (r >= 0 && r < 3000) L.rtt = L.rtt * .9 + r * .1; }
        const p = L.peer, was = p.c + '|' + p.s + '|' + p.rn; p.c = int(o.c, 0, 3, p.c); p.s = int(o.s, 0, 2, p.s); p.rn = int(o.rn, 0, 1e6, p.rn); if (o.g && L.rb && o.m === L.rn) L.rb.take(o.g);
        if (was !== p.c + '|' + p.s + '|' + p.rn) { if (scr === 'select') drawSelect(); else if (scr === 'over') ov(); }
      }
    };
    try { const n = await Net.connect(code, host, h); if (!mine()) { n.close(); return; } L.net = n; wt(host ? 'Πες τον στον φίλο σου. Περιμένω να μπει…' : 'Ψάχνω τον φίλο σου…'); if (!host) setTimeout(() => { if (mine() && !L.ok) wt('Δεν τον βρίσκω ακόμα. Σίγουρα άνοιξε δωμάτιο με αυτόν τον κωδικό;'); }, 7000); }
    catch (e) { if (mine()) { drop(e.message === 'noroom' ? 'Εδώ δεν ανοίγει δωμάτιο. Συνδεθείτε και οι δύο στο Claude και ανοίξτε το ξανά.' : 'Δεν βρήκα σύνδεση. Έλεγξε το ίντερνετ και ξαναδοκίμασε.'); show('friend'); } }
  }
  let sendN = 0;
  function pump() { // κάθε 1/60: στείλε κατάσταση, ξεκίνα αγώνα όταν είστε και οι δύο έτοιμοι
    const L = link; if (!L || !L.net || !L.ok) return; const now = performance.now(), every = L.rb && !game?.done ? L.net.every : 10;
    if (++sendN % every === 0) { const m = { ...L.mine, m: L.rn, t: Math.round(now) }; if (L.pt !== undefined) { m.e = L.pt; m.w = Math.round(now - L.pa); } if (L.rb) m.g = L.rb.pack(); L.net.send(m); }
    if (L.mine.rn === L.rn + 1 && L.peer.rn >= L.rn + 1) { L.rn++; L.mine.rn = L.rn; const c = L.me ? [L.peer.c, L.mine.c] : [L.mine.c, L.peer.c], rb = L.rb = new Net.Rollback(c[0], c[1], L.me, ev); begin({ c, me: L.me, stage: L.host ? L.mine.s : L.peer.s, online: true, sim: () => rb.s, tick: () => rb.tick(paused ? 0 : input(), L.rtt / 2) }); }
    const quiet = now - L.last; if (quiet > 14000) { drop('Χάθηκε η σύνδεση με τον φίλο σου.'); show('menu'); } else if (quiet > 1800 && L.rb) $('#ping').textContent = 'Περιμένω τον φίλο σου…'; else if (game && sendN % 40 === 0) $('#ping').textContent = Math.round(L.rtt) + ' ms';
    if (L.rb && L.rb.desync > 3) { drop('Οι δύο συσκευές έχασαν τον συγχρονισμό. Ξανανοίξτε δωμάτιο.'); show('menu'); }
  }

  // ---------- βρόχος ----------
  let last = performance.now(), acc = 0, slowF = 0, frames = 0;
  function sim1() { pump(); if (!game) { demo.fr++; demo.p.forEach(p => p.f++); return; } if (paused && !link) return; game.tick(); const s = game.sim(); if (s.ph === 'over' && s.pt > 40 && !game.done && (!link || link.rb.lastHis >= link.rb.f - 1 || s.pt > 90)) { game.done = true; pad.hidden = $('#pause').hidden = true; paused = false; if (link) link.w[s.wn === game.me ? 0 : 1]++; ov(); } }
  function loop(t) {
    requestAnimationFrame(loop); const dt = Math.min(.1, (t - last) / 1000); last = t; acc += dt; let n = 0; while (acc >= 1 / 60 - .0005 && n < 6) { sim1(); acc = Math.max(0, acc - 1 / 60); n++; } if (n === 6) acc = 0;
    if (!game && mode !== 'fight') cast(demo.p[0].c, demo.p[1].c); const s = game ? game.sim() : demo; if (game) hud(s);
    world.frame(s, F, paused && !link ? 0 : Math.min(dt, .05), mode === 'fight' ? 'fight' : mode);
    // αν το κινητό ζορίζεται, κατεβάζει ανάλυση
    if (++frames > 60) { slowF = slowF * .97 + (dt > .0215 ? .03 : 0); if (slowF > .55 && (world.maxPR || 2) > 1) { world.maxPR = Math.max(1, (world.maxPR || 2) - .35); world.size(); slowF = 0; frames = 0; } }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { calm(); Snd.sleep(); if (game && !link) pause(); } else { last = performance.now(); acc = 0; Snd.start(); } });
  addEventListener('pagehide', () => link && link.net && link.net.close());
  world.load(myS); if (Net.hasClaude()) Net.lobby(); show('menu'); requestAnimationFrame(loop);
  const hs = location.hash.slice(1); if (/^\d{5}$/.test(hs)) { try { history.replaceState(null, '', location.pathname); } catch {} open(hs, false); }
  window.RG = { get game() { return game; }, get link() { return link; }, world, F, begin, ev, S, show, acts, cast, get scr() { return scr; }, set bits(v) { touchBits = v; }, step: sim1 };
}
