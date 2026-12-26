// Σύνδεση δύο παικτών. Δύο δρόμοι με το ίδιο API:
//  α) μέσα στο Claude: το "room" της σελίδας  β) σε κανονικό site: WebRTC (κινητό με κινητό) + εφεδρικό relay μέσω MQTT
// Κάθε μήνυμα είναι ΟΛΟΚΛΗΡΗ η κατάσταση του αποστολέα, οπότε ένα χαμένο μήνυμα δεν πειράζει.
const Net = (() => {
  const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  const uid = () => Math.random().toString(36).slice(2, 10);
  let roomApi; // promise
  const hasClaude = () => !!(window.claude && window.claude.use);
  const lobby = () => roomApi || (roomApi = hasClaude() ? window.claude.use('room').catch(() => null) : Promise.resolve(null));

  async function viaRoom(code, host, h) {
    const api = await Promise.race([lobby(), new Promise(r => setTimeout(r, 12000, null))]);
    if (!api) throw new Error('noroom');
    const t0 = Date.now(); while (!api.connected() && Date.now() - t0 < 8000) await new Promise(r => setTimeout(r, 200));
    const room = await api.join('match-' + code); let peer = null, closed = false, seen = '';
    const me = uid(); await room.presence({ r: host ? 'h' : 'g', id: me });
    room.onPeers(ch => {
      if (closed) return;
      const others = ch.peers.filter(p => !p.sameTab && p.kind === 'viewer' && p.presence && p.presence.id);
      if (!peer) { const p = others.find(q => q.presence.r === (host ? 'g' : 'h') && (!q.presence.w || q.presence.w === me)); if (p) { peer = p.peer; room.presence({ w: p.presence.id }); h.open(); } else if (!host && others.some(q => q.presence.r === 'h')) h.full(); }
      const p = peer && others.find(q => q.peer === peer);
      if (p && p.presence.s && p.presence.s !== seen) { seen = p.presence.s; let o; try { o = JSON.parse(seen); } catch { return; } h.msg(o); }
      if (peer && ch.left.some(q => q.peer === peer)) h.left();
    }, () => { if (!closed) h.left(); });
    return { kind: 'room', every: 2, send: o => { room.presence({ s: JSON.stringify(o) }).catch(() => {}); }, close() { closed = true; room.leave().catch(() => {}); } };
  }

  // μικρός MQTT client (QoS 0), ό,τι χρειάζεται για τη γνωριμία και το relay
  function mqtt(url, sub, onmsg, onup) {
    let ws, up = false, dead = false, tries = 0, ka; const te = new TextEncoder(), td = new TextDecoder();
    const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
    const pkt = (h, body) => { const L = []; let n = body.length; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; L.push(d); } while (n); return new Uint8Array([h, ...L, ...body]); };
    const open = () => {
      if (dead) return; try { ws = new WebSocket(url, 'mqtt'); } catch { return; } ws.binaryType = 'arraybuffer';
      ws.onopen = () => ws.send(pkt(0x10, [...str('MQTT'), 4, 2, 0, 50, ...str('rg' + uid() + uid())]));
      let buf = new Uint8Array(0);
      ws.onmessage = e => {
        const a = new Uint8Array(e.data), b = new Uint8Array(buf.length + a.length); b.set(buf); b.set(a, buf.length); buf = b;
        for (;;) {
          if (buf.length < 2) return; let n = 0, m = 1, i = 1, d; do { if (i >= buf.length) return; d = buf[i++]; n += (d & 127) * m; m *= 128; } while (d & 128); if (buf.length < i + n) return;
          const t = buf[0] >> 4, p = buf.subarray(i, i + n); buf = buf.slice(i + n);
          if (t === 2) { if (p[1] === 0) ws.send(pkt(0x82, [0, 1, ...str(sub), 0])); } else if (t === 9) { up = true; tries = 0; clearInterval(ka); ka = setInterval(() => ws.readyState === 1 && ws.send(new Uint8Array([0xC0, 0])), 30000); onup(); }
          else if (t === 3) { const l = p[0] << 8 | p[1]; let o; try { o = JSON.parse(td.decode(p.subarray(2 + l))); } catch { continue; } onmsg(o); }
        }
      };
      ws.onclose = () => { up = false; clearInterval(ka); if (!dead && tries++ < 6) setTimeout(open, 700 * tries); }; ws.onerror = () => {};
    }; open();
    return { get up() { return up; }, pub(topic, o) { if (up && ws.readyState === 1) ws.send(pkt(0x30, [...str(topic), ...te.encode(JSON.stringify(o))])); }, close() { dead = true; clearInterval(ka); try { ws.close(); } catch {} } };
  }
  function viaWeb(code, host, h) {
    return new Promise((res, rej) => {
      const me = uid(), base = 'rhgma-duel/v1/' + code + '/', mine = base + (host ? 'h' : 'g'), its = base + (host ? 'g' : 'h'), ids = new Set(); let peer = null, pc = null, dc = null, closed = false, n = 0, done = false, cs = [], last = null, lastPub = 0;
      const pub = (k, d) => { const o = { f: me, to: peer, n: ++n, k, d }; cs.forEach(c => c.pub(its, o)); };
      const live = () => dc && dc.readyState === 'open';
      const wire = c => { dc = c; c.onmessage = e => { let o; try { o = JSON.parse(e.data); } catch { return; } h.msg(o); }; };
      const mk = () => { try { pc && pc.close(); } catch {} pc = new RTCPeerConnection({ iceServers: ICE }); pc.ondatachannel = e => wire(e.channel); return pc; };
      const sdp = async p => { if (p.iceGatheringState !== 'complete') await new Promise(r => { p.addEventListener('icegatheringstatechange', () => p.iceGatheringState === 'complete' && r()); setTimeout(r, 1800); }); return p.localDescription; };
      const offer = async () => { if (!window.RTCPeerConnection || closed) return; try { const p = mk(); wire(p.createDataChannel('g', { ordered: false, maxRetransmits: 0 })); await p.setLocalDescription(await p.createOffer()); pub('o', await sdp(p)); } catch {} };
      const on = async o => {
        if (closed || !o || typeof o !== 'object' || o.f === me) return; const key = o.f + o.n; if (ids.has(key)) return; ids.add(key); if (ids.size > 4000) ids.clear();
        if (o.k === 'hi') { if (host) { if (!peer) { peer = o.f; pub('ok'); h.open(); offer(); } else if (peer === o.f) pub('ok'); else { cs.forEach(c => c.pub(its, { f: me, to: o.f, n: ++n, k: 'full' })); } } return; }
        if (o.to !== me) return;
        if (o.k === 'full') { if (!peer) h.full(); return; }
        if (o.k === 'ok') { if (!peer) { peer = o.f; clearInterval(hello); h.open(); } return; }
        if (o.f !== peer) return;
        try {
          if (o.k === 'o') { const p = mk(); await p.setRemoteDescription(o.d); await p.setLocalDescription(await p.createAnswer()); pub('a', await sdp(p)); }
          else if (o.k === 'a') { if (pc && pc.signalingState === 'have-local-offer') await pc.setRemoteDescription(o.d); }
          else if (o.k === 's') h.msg(o.d); else if (o.k === 'bye') h.left();
        } catch {}
      };
      const up = () => { if (!done) { done = true; res(api); } if (!host && !peer) pub('hi'); };
      const hello = host ? 0 : setInterval(() => { if (!peer && !closed) pub('hi'); }, 900);
      const re = setInterval(() => { if (host && peer && !live() && !closed) offer(); }, 9000);
      const api = { get kind() { return live() ? 'p2p' : 'relay'; }, get every() { return live() ? 1 : 3; }, send(o) { if (closed || !peer) return; if (live()) { if (dc.bufferedAmount < 20000) dc.send(JSON.stringify(o)); } else pub('s', o); }, close() { if (peer) pub('bye'); closed = true; clearInterval(hello); clearInterval(re); setTimeout(() => { cs.forEach(c => c.close()); try { pc && pc.close(); } catch {} }, 250); } };
      cs = (window.RG_BROKERS || BROKERS).map(u => mqtt(u, mine, on, up));
      setTimeout(() => { if (!done) { closed = true; clearInterval(hello); clearInterval(re); cs.forEach(c => c.close()); rej(new Error('offline')); } }, 12000);
    });
  }
  const connect = (code, host, h) => hasClaude() ? viaRoom(code, host, h) : viaWeb(code, host, h);

  // ---------- rollback: κάθε κινητό παίζει αμέσως, μαντεύει τον άλλον και διορθώνει ----------
  class Rollback {
    constructor(c0, c1, me, ev) { this.s = Sim.init(c0, c1); this.me = me; this.ev = ev; this.f = 0; this.mine = {}; this.his = {}; this.used = {}; this.st = {}; this.lastMine = -1; this.lastHis = -1; this.ackd = -1; this.dl = 3; this.bad = Infinity; this.seen = new Map(); this.wait = 0; this.adv = 0; this.pAdv = 0; this.pf = 0; this.skip = 0; this.stall = 0; this.rolls = 0; this.hs = {}; this.desync = 0; for (let i = 0; i < this.dl; i++) { this.mine[i] = 0; this.lastMine = i; } }
    sim(f, fire) {
      this.st[f] = Sim.clone(this.s); const h = f <= this.lastHis ? this.his[f] : (this.his[this.lastHis] || 0); this.used[f] = h; const m = this.mine[f] || 0;
      Sim.step(this.s, this.me ? h : m, this.me ? m : h, (...a) => { const k = f + a[0] + a[1]; if (!this.seen.has(k)) { this.seen.set(k, f); this.ev(...a); } });
    }
    roll() { if (this.bad >= this.f) { this.bad = Infinity; return; } this.rolls++; const to = this.f; this.s = Sim.clone(this.st[this.bad]); for (let f = this.bad; f < to; f++) this.sim(f); this.bad = Infinity; }
    tick(inp, owd) {
      this.roll();
      const ow = owd / 16.67, est = this.pf + ow; this.adv = this.f - est;
      const want = Math.max(2, Math.min(5, Math.ceil(ow * .55) + 1));
      if (this.f - this.lastHis > 14) { this.stall++; return false; }
      if (++this.skip > 12) { const d = (this.adv - this.pAdv) / 2; if (d > .9) { this.skip = d > 3 ? 8 : 0; return false; } }
      this.stall = 0; const tg = this.f + want; for (let k = this.lastMine + 1; k <= tg; k++) { this.mine[k] = inp; this.lastMine = k; }
      this.sim(this.f); this.f++;
      const c = Math.min(this.lastHis, this.f - 1); if (c > 30) { const q = c - c % 60; if (this.st[q] && !this.hs[q] && q <= this.lastHis) { this.hs[q] = Sim.hash(this.st[q]); this.hk = [q, this.hs[q]]; } }
      const old = this.f - 90; delete this.st[old]; delete this.his[old - 60]; delete this.mine[old - 200]; delete this.used[old]; if (this.f % 120 === 0) for (const [k, f] of this.seen) if (f < old) this.seen.delete(k);
      return true;
    }
    pack() { const a = Math.max(0, Math.min(this.ackd + 1, this.lastMine), this.lastMine - 70), l = []; for (let k = a; k <= this.lastMine; k++) l.push((this.mine[k] || 0).toString(36)); return { a, i: l.join('.'), k: this.lastHis, f: this.f, v: Math.round(this.adv * 10) / 10, h: this.hk }; }
    take(g) {
      if (!g || typeof g.i !== 'string' || !Number.isInteger(g.a) || g.i.length > 400) return; const l = g.i.split('.');
      for (let j = 0; j < l.length; j++) { const f = g.a + j; if (f !== this.lastHis + 1) continue; const v = parseInt(l[j], 36) & 511; this.his[f] = v; this.lastHis = f; if (f < this.f && this.used[f] !== v && f < this.bad) this.bad = f; }
      if (Number.isInteger(g.k) && g.k > this.ackd && g.k <= this.lastMine) this.ackd = g.k; if (+g.f >= this.pf) { this.pf = +g.f; this.pAdv = +g.v || 0; }
      if (Array.isArray(g.h) && this.hs[g.h[0]] !== undefined && this.hs[g.h[0]] !== g.h[1]) this.desync++;
    }
  }
  return { connect, Rollback, hasClaude, lobby };
})();
