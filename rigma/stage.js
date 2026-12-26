// Αρένες, σωματίδια, κάμερα.
const Stage = (() => {
  const T = THREE, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * rnd();
  const LIST = [
    { n: 'ΝΑΟΣ ΤΟΥ ΡΗΓΜΑΤΟΣ', sky: ['#3a1440', '#b23a4a', '#ff9a5a'], fog: '#a2465a', fd: .03, key: '#ffd2a0', ki: 2.5, back: '#ff6a5a', bi: 2.6, amb: ['#c78bb0', '#5a2a3a', 1.35], floor: ['#8c6a68', '#5d3f48'], mote: '#ffc48a', crack: '#35f0c8' },
    { n: 'ΚΑΜΙΝΙ', sky: ['#2a0c14', '#8a2414', '#ff7a2a'], fog: '#7a2414', fd: .03, key: '#ffb27a', ki: 2.2, back: '#ff4a1a', bi: 3.6, amb: ['#a86a5a', '#5a1a0a', 1.25], floor: ['#4a3a3c', '#241a1e'], mote: '#ff7a2a', crack: '#ff7a1a' },
    { n: 'ΚΟΡΥΦΗ ΤΟΥ ΒΟΡΙΑ', sky: ['#0a1236', '#24407c', '#7fb4d8'], fog: '#5b7fb0', fd: .035, key: '#dfeaff', ki: 1.75, back: '#6ab8ff', bi: 2, amb: ['#8aa6e0', '#2c3a68', .85], floor: ['#93a8c8', '#5f76a0'], mote: '#ffffff', crack: '#8fe9ff' }
  ];
  const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  const dot = cv(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.3, 'rgba(255,255,255,.75)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });

  // σωματίδια: ένα mesh για όλα (γρήγορο στο κινητό)
  class Parts {
    constructor(scene, n, add) {
      this.n = n; this.i = 0; this.a = [...Array(n)].map(() => ({ l: 0 }));
      const g = this.g = new T.BufferGeometry(), idx = [], uv = []; for (let i = 0; i < n; i++) { const k = i * 4; idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); uv.push(0, 0, 1, 0, 0, 1, 1, 1); }
      this.p = new Float32Array(n * 12); this.c = new Float32Array(n * 16); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('color', new T.BufferAttribute(this.c, 4)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const m = this.m = new T.Mesh(g, new T.MeshBasicMaterial({ map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending, side: T.DoubleSide, fog: false })); m.frustumCulled = false; m.renderOrder = add ? 5 : 4; scene.add(m); this.col = new T.Color();
    }
    add(x, y, z, vx, vy, vz, life, size, col, o = {}) { const p = this.a[this.i]; this.i = (this.i + 1) % this.n; this.col.set(col); Object.assign(p, { x, y, z, vx, vy, vz, l: life, L: life, s: size, r: this.col.r, g: this.col.g, b: this.col.b, gr: 0, dr: .96, st: 0, gw: 0, al: 1, bo: 0 }, o); }
    update(dt, right, up) {
      const P = this.p, C = this.c, k = dt * 60;
      for (let i = 0; i < this.n; i++) {
        const p = this.a[i], a = i * 12, q = i * 16; if (p.l <= 0) { if (!p.z0) { P.fill(0, a, a + 12); p.z0 = 1; } continue; } p.z0 = 0;
        p.l -= dt; const D = Math.pow(p.dr, k); p.vx *= D; p.vy = p.vy * D - p.gr * k; p.vz *= D; p.x += p.vx * k; p.y += p.vy * k; p.z += p.vz * k; if (p.bo && p.y < .03) { p.y = .03; p.vy *= -.4; }
        const t = Math.max(0, p.l / p.L), s = p.s * (p.gw ? 1 + (1 - t) * p.gw : t * .7 + .3), al = p.al * (t < .5 ? t * 2 : 1);
        let ax, ay, az, bx, by, bz;
        if (p.st) { const v = Math.hypot(p.vx, p.vy, p.vz) || 1, L = s * .5 + v * p.st; ax = p.vx / v * L; ay = p.vy / v * L; az = p.vz / v * L; const nx = -p.vy / v, ny = p.vx / v; bx = nx * s * .5; by = ny * s * .5; bz = 0; }
        else { ax = right.x * s; ay = right.y * s; az = right.z * s; bx = up.x * s; by = up.y * s; bz = up.z * s; }
        for (let j = 0; j < 4; j++) { const u = j & 1 ? 1 : -1, w = j & 2 ? 1 : -1; P[a + j * 3] = p.x + ax * u + bx * w; P[a + j * 3 + 1] = p.y + ay * u + by * w; P[a + j * 3 + 2] = p.z + az * u + bz * w; C[q + j * 4] = p.r; C[q + j * 4 + 1] = p.g; C[q + j * 4 + 2] = p.b; C[q + j * 4 + 3] = al; }
      }
      this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true;
    }
  }

  function floorTex(st) {
    return cv(1024, 512, (g, w, h) => {
      g.fillStyle = st.floor[1]; g.fillRect(0, 0, w, h); const c0 = new T.Color(st.floor[0]), c = new T.Color();
      for (let y = 0; y < 8; y++) for (let x = -1; x < 12; x++) { const X = x * 88 + (y % 2) * 44, k = rr(.72, 1.05); c.copy(c0).multiplyScalar(k); g.fillStyle = '#' + c.getHexString(); g.beginPath(); g.roundRect(X + 2, y * 64 + 2, 84, 60, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(X + 5, y * 64 + 3, 78, 2); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(X + 4, y * 64 + 57, 80, 4); }
      for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < .5 ? 'rgba(0,0,0,.09)' : 'rgba(255,255,255,.06)'; g.fillRect(rnd() * w, rnd() * h, rr(1, 4), rr(1, 3)); }
      g.strokeStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 16; i++) { let x = rnd() * w, y = rnd() * h; g.lineWidth = rr(1, 2.4); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo(x += rr(-26, 26), y += rr(-16, 16)); g.stroke(); }
    });
  }
  function column(h, r, m, broken) {
    const g = new T.Group(), N = 40, geo = new T.CylinderGeometry(r * .84, r, h, N, 6), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), R = Math.hypot(x, z); if (R > .01) { const k = 1 - .07 * Math.abs(Math.sin(a * 8)); p.setX(i, x * k); p.setZ(i, z * k); } if (broken && p.getY(i) > h / 2 - .01) p.setY(i, p.getY(i) + Math.sin(a * 2 + h) * .25 + Math.cos(a * 5) * .08); }
    geo.computeVertexNormals(); const c = new T.Mesh(geo, m); c.position.y = h / 2; g.add(c); const b = new T.Mesh(new T.CylinderGeometry(r * 1.15, r * 1.25, .16, 24), m); b.position.y = .08; g.add(b);
    if (!broken) { const e = new T.Mesh(new T.CylinderGeometry(r * 1.3, r * .86, .22, 24), m); e.position.y = h + .1; const q = new T.Mesh(new T.BoxGeometry(r * 2.8, .2, r * 2.8), m); q.position.y = h + .3; g.add(e, q); } return g;
  }
  const rock = (r, m) => { const g = new T.IcosahedronGeometry(r, 1), p = g.attributes.position, mem = {}; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(), s = mem[k] || (mem[k] = rr(.75, 1.2)); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * .8, p.getZ(i) * s); } g.computeVertexNormals(); return new T.Mesh(g, m); };
  function ridge(w, h, n, col, z, y = 0, sharp = 1) { const s = new T.Shape(); s.moveTo(-w / 2, -4); let ph = rr(0, 9); for (let i = 0; i <= n; i++) { const x = -w / 2 + i / n * w; s.lineTo(x, (Math.abs(Math.sin(i * .9 + ph)) * .55 + rnd() * .45 * sharp) * h); } s.lineTo(w / 2, -4); const m = new T.Mesh(new T.ShapeGeometry(s), new T.MeshBasicMaterial({ color: col, fog: false })); m.position.set(0, y, z); return m; }

  class World {
    constructor(canvas) {
      const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
      this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(34, 2, .1, 120); this.cam.position.set(0, 1.6, 8); this.look = V(0, 1.1, 0);
      this.hemi = new T.HemisphereLight(); this.key = new T.DirectionalLight(); this.back = new T.DirectionalLight(); this.back2 = new T.DirectionalLight();
      const k = this.key; k.castShadow = true; k.shadow.mapSize.set(1024, 1024); Object.assign(k.shadow.camera, { left: -4.5, right: 4.5, top: 4, bottom: -2, near: .5, far: 22 }); k.shadow.bias = -.0006; k.shadow.normalBias = .02;
      this.pt = new T.PointLight('#fff', 0, 9, 1.6); this.scene.add(this.hemi, k, k.target, this.back, this.back2, this.pt);
      this.fx = new Parts(this.scene, 420, true); this.sm = new Parts(this.scene, 120, false); this.shake = 0; this.time = 0; this.set = null; this.trails = [this.mkTrail(), this.mkTrail()]; this.rings = [...Array(6)].map(() => this.mkRing()); this.pj = {}; this.zoom = 0; this.dark = 0;
      this.shade = new T.Mesh(new T.PlaneGeometry(80, 40), new T.MeshBasicMaterial({ color: '#07030c', transparent: true, opacity: 0, depthWrite: false, fog: false })); this.shade.position.z = -1.2; this.shade.renderOrder = 2; this.scene.add(this.shade);
      this.size();
    }
    size() { const c = this.r.domElement, w = c.clientWidth || 800, h = c.clientHeight || 400; this.r.setPixelRatio(Math.min(this.maxPR || 2, devicePixelRatio || 1)); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
    load(i) {
      if (this.set === i) return; this.set = i; const S = this.S = LIST[i], sc = this.scene; seed = 11 + i * 97; if (this.w) { sc.remove(this.w); this.w.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { o.material.map && o.material.map !== dot && o.material.map.dispose(); o.material.dispose(); } }); } const w = this.w = new T.Group(); sc.add(w); this.anim = [];
      sc.fog = new T.FogExp2(S.fog, S.fd); this.hemi.color.set(S.amb[0]); this.hemi.groundColor.set(S.amb[1]); this.hemi.intensity = S.amb[2];
      this.key.color.set(S.key); this.key.intensity = S.ki; this.back.color.set(S.back); this.back.intensity = S.bi; this.back.position.set(-4, 4, -6); this.back2.color.set(S.crack); this.back2.intensity = S.bi * .55; this.back2.position.set(5, 2.5, -5);
      const sky = new T.Mesh(new T.PlaneGeometry(150, 60), new T.ShaderMaterial({ depthWrite: false, fog: false, uniforms: { a: { value: new T.Color(S.sky[0]) }, b: { value: new T.Color(S.sky[1]) }, c: { value: new T.Color(S.sky[2]) }, t: { value: 0 }, k: { value: i } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 v;uniform vec3 a,b,c;uniform float t,k;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.1)*.28+n(p*4.3)*.15;}
        void main(){float y=clamp((v.y-.42)*3.,0.,1.);vec3 q=mix(c,b,smoothstep(0.,.42,y));q=mix(q,a,smoothstep(.3,1.,y));vec2 p=(v-vec2(.5,.52))*vec2(150.,60.);
        if(k<.5){float d=length(p-vec2(-3.,4.6));q=mix(q,vec3(1.,.86,.62),smoothstep(3.7,3.6,d));q+=vec3(1.,.5,.25)*.55*exp(-d*.16);}
        else if(k>1.5){float d=length(p-vec2(8.,9.));q=mix(q,vec3(.95,.98,1.),smoothstep(1.7,1.6,d));q+=vec3(.5,.7,1.)*.35*exp(-d*.35);float s=step(.9975,h(floor(p*5.)));q+=s*y*.8;float au=fb(vec2(p.x*.13+t*.05,1.))*9.+3.;float g=exp(-pow((p.y-au)*.28,2.))*(.5+.5*n(vec2(p.x*1.6+t*.4,p.y*.1)));q+=mix(vec3(.1,.9,.6),vec3(.45,.3,1.),clamp((p.y-au)*.2+.5,0.,1.))*g*.75;}
        float cl=fb(vec2(p.x*.09+t*.012,p.y*.34));q=mix(q,mix(q*1.25+.06*c,q*.55,step(1.5,k+1.)*.0+.35),smoothstep(.45,.72,cl)*(k>1.5?.25:.6)*(1.-y*.5));gl_FragColor=vec4(q,1.);
        #include <colorspace_fragment>
        }` })); sky.position.set(0, 1.2, -46); sky.renderOrder = -5; w.add(sky); this.anim.push(t => sky.material.uniforms.t.value = t);
      const ft = floorTex(S); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(3, 2); ft.anisotropy = 4; const fl = new T.Mesh(new T.PlaneGeometry(26, 12), new T.MeshStandardMaterial({ map: ft, roughness: i === 1 ? .55 : .85, metalness: i === 1 ? .2 : 0 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0); fl.receiveShadow = true; w.add(fl);
      const st = new T.MeshStandardMaterial({ color: S.floor[0], roughness: .9 }), dk = new T.MeshStandardMaterial({ color: S.floor[1], roughness: .9, flatShading: true });
      const edge = new T.Mesh(new T.BoxGeometry(26, .28, .5), st); edge.position.set(0, .06, -5.6); edge.receiveShadow = true; w.add(edge);
      // ρωγμή που λάμπει
      const cr = new T.Shape(), pts = []; let z = 0; for (let k = 0; k <= 26; k++) pts.push([-10 + k * .77, z += rr(-.28, .28) - z * .25]); pts.forEach((p, k) => k ? cr.lineTo(p[0], p[1] + .02 + rnd() * .11 * Math.sin(k / 26 * 3.14)) : cr.moveTo(p[0], p[1])); pts.reverse().forEach((p, k) => cr.lineTo(p[0], p[1] - .02 - rnd() * .1 * Math.sin(k / 26 * 3.14)));
      const cm = new T.MeshBasicMaterial({ color: S.crack, fog: false }), ck = new T.Mesh(new T.ShapeGeometry(cr), cm); ck.rotation.x = -Math.PI / 2; ck.position.set(0, .012, -2.7); w.add(ck); const gl = new T.Mesh(new T.PlaneGeometry(22, 2.6), new T.MeshBasicMaterial({ map: dot, color: S.crack, transparent: true, opacity: .4, blending: T.AdditiveBlending, depthWrite: false, fog: false })); gl.rotation.x = -Math.PI / 2; gl.position.set(0, .02, -2.7); w.add(gl); this.crack = [cm, gl.material, new T.Color(S.crack)];
      this.anim.push(t => { const k = .8 + Math.sin(t * 2) * .2; gl.material.opacity = .32 * k + this.dark * .5; });
      if (i === 0) {
        w.add(ridge(110, 7, 26, '#8a3450', -40, 0), ridge(100, 4.5, 34, '#5e2442', -34, -.5));
        for (const [x, z, h, b] of [[-8.4, -7, 4.6, 0], [-5.6, -7.2, 4.6, 0], [-2.8, -7.4, 2.6, 1], [2.6, -7.4, 1.5, 1], [5.4, -7.2, 4.6, 0], [8.2, -7, 4.6, 0], [-9.6, -3.4, 3.4, 1], [9.7, -3.4, 4, 1]]) { const c = column(h, .42, st, b); c.position.set(x, 0, z); w.add(c); }
        for (const x of [-7, 6.8]) { const e = new T.Mesh(new T.BoxGeometry(4, .5, 1.1), st); e.position.set(x, 5.25, -7.1); w.add(e); const tr = new T.Shape(); tr.moveTo(-2, 0); tr.lineTo(2, 0); tr.lineTo(x < 0 ? 2 : -2, 1.1); const q = new T.Mesh(new T.ExtrudeGeometry(tr, { depth: .8, bevelEnabled: false }), st); q.position.set(x, 5.5, -7.5); w.add(q); }
        const fr = column(2.4, .4, st, 1); fr.rotation.z = 1.52; fr.position.set(1.2, .42, -6.2); w.add(fr);
        for (let k = 0; k < 9; k++) { const o = rock(rr(.3, 1.1), dk), y = rr(3, 7.5), p = rr(0, 6); o.position.set(rr(-13, 13), y, rr(-17, -10)); w.add(o); this.anim.push(t => { o.position.y = y + Math.sin(t * .6 + p) * .25; o.rotation.y = t * .1 + p; }); }
        this.torch(-4.2, -5.2); this.torch(4.1, -5.2);
      } else if (i === 1) {
        w.add(ridge(110, 11, 40, '#4a1410', -38, 0)); const lt = cv(512, 256, (g, W, H) => { g.fillStyle = '#ff5a12'; g.fillRect(0, 0, W, H); for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(${60 + rnd() * 60},12,4,${rr(.5, .95)})`; g.beginPath(); const x = rnd() * W, y = rnd() * H, R = rr(12, 40); for (let a = 0; a < 7; a++) g.lineTo(x + Math.cos(a) * R * rr(.7, 1.3), y + Math.sin(a) * R * .5 * rr(.7, 1.2)); g.fill(); } }); lt.wrapS = lt.wrapT = T.RepeatWrapping; lt.repeat.set(5, 3);
        const lv = new T.Mesh(new T.PlaneGeometry(90, 30), new T.MeshBasicMaterial({ map: lt, fog: false, color: '#ffc8a0' })); lv.rotation.x = -Math.PI / 2; lv.position.set(0, -.55, -21); w.add(lv); for (const x of [-9, 0, 10]) { const q = new T.Mesh(new T.PlaneGeometry(1.5, 9), new T.MeshBasicMaterial({ map: lt, fog: false, color: '#ffd0a0' })); q.position.set(x, 3.6, -27); w.add(q); this.glow(x, 2.5, -26, 6, '#ff5a1a', .5); } this.anim.push(t => { lt.offset.x = t * .012; });
        for (let k = 0; k < 34; k++) { const h = rr(1, 7), a = k < 17 ? -1 : 1, x = a * rr(3.5, 14), z = rr(-15, -7), o = new T.Mesh(new T.CylinderGeometry(rr(.4, .75), .8, h, 6), dk); o.position.set(x, h / 2 - 1.2, z); w.add(o); }
        const an = new T.MeshStandardMaterial({ color: '#33262a', metalness: .8, roughness: .4 }); const av = new T.Group(); for (const [bx, by, bz, y] of [[2.4, .5, 1, 1.75], [1.1, .7, .7, 1.2], [1.9, .4, 1, .7]]) { const o = new T.Mesh(new T.BoxGeometry(bx, by, bz), an); o.position.y = y; av.add(o); } const hn = new T.Mesh(new T.ConeGeometry(.42, 1.3, 12), an); hn.rotation.z = Math.PI / 2; hn.position.set(-1.75, 1.75, 0); av.add(hn); av.position.set(0, 0, -7); av.scale.setScalar(1.25); w.add(av);
        for (const x of [-7.5, -3.6, 3.6, 7.5]) for (let k = 0; k < 13; k++) { const o = new T.Mesh(new T.TorusGeometry(.13, .035, 6, 12), an); o.position.set(x, 7.8 - k * .21, -6.4); o.rotation.y = k % 2 ? 0 : Math.PI / 2; w.add(o); this.anim.push(t => { o.position.x = x + Math.sin(t * .9 + x) * k * .012; }); }
        this.torch(-5.6, -5.2, 1); this.torch(5.6, -5.2, 1);
      } else {
        w.add(ridge(110, 13, 24, '#39598c', -40, 0, 1.4), ridge(100, 8, 30, '#27426f', -34, -.5, 1.3)); const pn = new T.MeshStandardMaterial({ color: '#1d3f4a', flatShading: true, roughness: 1 }), sn = new T.MeshStandardMaterial({ color: '#e8f2ff', flatShading: true, roughness: 1 });
        for (let k = 0; k < 22; k++) { const g = new T.Group(), h = rr(1, 1.9), sd = k % 2 ? 1 : -1; for (let j = 0; j < 4; j++) { const c = new T.Mesh(new T.ConeGeometry((1.05 - j * .22) * h * .6, h * .85, 8), pn); c.position.y = h * (.7 + j * .5); c.rotation.y = j; const s = new T.Mesh(new T.ConeGeometry((1.05 - j * .22) * h * .44, h * .5, 8), sn); s.position.y = h * (.9 + j * .5); s.rotation.y = j; g.add(c, s); } g.position.set(sd * rr(2.6, 14), -.2, rr(-14, -7)); w.add(g); }
        for (const x of [-3.2, 3.2, -7.4, 7.4]) { const g = new T.Group(), a = new T.Mesh(new T.CylinderGeometry(.16, .22, 1.1, 8), st), b = new T.Mesh(new T.BoxGeometry(.5, .42, .5), new T.MeshBasicMaterial({ color: '#ffd98a', fog: false })), c = new T.Mesh(new T.ConeGeometry(.52, .36, 4), sn), e = new T.Mesh(new T.BoxGeometry(.6, .1, .6), st); a.position.y = .55; e.position.y = 1.12; b.position.y = 1.36; c.position.y = 1.74; c.rotation.y = .785; g.add(a, b, c, e); g.position.set(x, .1, -5.4); w.add(g); this.glow(x, 1.45, -5.1, 1.8, '#ffb85a', .5); }
        for (let k = 0; k < 14; k++) { const o = rock(rr(.25, .6), sn); o.position.set(rr(-12, 12), .05, rr(-6.4, -5)); o.scale.y = .5; w.add(o); }
      }
      const env = new T.Scene(); env.add(new T.Mesh(new T.SphereGeometry(5, 16, 12), new T.ShaderMaterial({ side: T.BackSide, uniforms: { a: { value: new T.Color(S.sky[0]) }, c: { value: new T.Color(S.sky[2]) }, k: { value: new T.Color(S.key) } }, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 v;uniform vec3 a,c,k;void main(){vec3 q=mix(c,a,smoothstep(-.05,.7,v.y));q=mix(q,a*.4,smoothstep(0.,-.4,v.y));q+=k*2.6*smoothstep(.8,.95,dot(v,normalize(vec3(.4,.7,.6))));gl_FragColor=vec4(q,1.);}' })));
      const pm = new T.PMREMGenerator(this.r); if (sc.environment) sc.environment.dispose(); sc.environment = pm.fromScene(env, .04).texture; pm.dispose();
    }
    glow(x, y, z, s, c, o) { const g = new T.Mesh(new T.PlaneGeometry(s * 2, s * 2), new T.MeshBasicMaterial({ map: dot, color: c, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, fog: false })); g.position.set(x, y, z); this.w.add(g); return g; }
    torch(x, z, big) { const m = new T.MeshStandardMaterial({ color: '#3a2a2c', metalness: .7, roughness: .4 }), a = new T.Mesh(new T.CylinderGeometry(.06, .1, 1.5, 8), m), b = new T.Mesh(new T.CylinderGeometry(.34, .16, .26, 12), m); a.position.set(x, .75, z); b.position.set(x, 1.6, z); this.w.add(a, b); const g = this.glow(x, 2, z + .3, 1.9, '#ff8a3a', .5); let n = 0; this.anim.push((t, dt) => { g.material.opacity = .42 + Math.sin(t * 13 + x) * .06 + Math.sin(t * 7.3) * .05; n += dt; if (n > .05) { n = 0; this.fx.add(x + (Math.random() - .5) * .3, 1.75, z, 0, .022 + Math.random() * .012, 0, .6, .3, Math.random() < .5 ? '#ff7a24' : '#ffb84a', { al: .75, dr: 1 }); } }); }
    mkTrail() { const n = 10, g = new T.BufferGeometry(), i = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 8), 4)); for (let k = 0; k < n - 1; k++) { const a = k * 2; i.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } g.setIndex(i); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.frustumCulled = false; m.renderOrder = 5; this.scene.add(m); return { m, n, p: [], lb: '' }; }
    trail(i, f, p, dt) {
      const t = this.trails[i], l = f.limb(p); if (l !== t.lb) { if (l) t.p = []; t.lb = l; } if (l) { t.p.unshift({ a: f.w[l].clone(), c: f.w.chest.clone() }); } else t.p.pop(); if (t.p.length > t.n) t.p.length = t.n; if (l === '' && t.p.length) t.p.pop();
      const a = t.m.geometry.attributes, c = new T.Color(f.D.fx), K = t.p.length; t.m.visible = K > 1; if (K < 2) return;
      for (let k = 0; k < t.n; k++) { const q = t.p[Math.min(k, K - 1)], al = Math.max(0, 1 - k / (K - 1)) * .8, d = q.a.clone().sub(q.c).multiplyScalar(.34); a.position.setXYZ(k * 2, q.a.x + d.x * .22, q.a.y + d.y * .22, q.a.z + .02); a.position.setXYZ(k * 2 + 1, q.a.x - d.x, q.a.y - d.y, q.a.z); a.color.setXYZW(k * 2, c.r + .3, c.g + .3, c.b + .3, al); a.color.setXYZW(k * 2 + 1, c.r, c.g, c.b, 0); } a.position.needsUpdate = a.color.needsUpdate = true;
    }
    mkRing() { const m = new T.Mesh(new T.RingGeometry(.8, 1, 40), new T.MeshBasicMaterial({ color: '#fff', transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.visible = false; m.renderOrder = 6; this.scene.add(m); return { m, t: 1, d: 1 }; }
    ring(x, y, z, r, c, d = .25, flat) { const q = this.rings.find(k => k.t >= 1) || this.rings[0]; q.t = 0; q.d = d; q.r = r; q.m.position.set(x, y, z); q.m.rotation.x = flat ? -Math.PI / 2 : 0; q.m.material.color.set(c); q.m.visible = true; }
    burst(x, y, n, col, sp, size, o = {}) { for (let i = 0; i < n; i++) { const a = o.dir !== undefined ? (o.dir > 0 ? 0 : Math.PI) + (Math.random() - .5) * 2.1 : Math.random() * 6.28, v = sp * (.35 + Math.random() * .9); this.fx.add(x, y, .25 + Math.random() * .2, Math.cos(a) * v, Math.sin(a) * v + sp * .25, (Math.random() - .3) * v * .5, .22 + Math.random() * .3, size * (.6 + Math.random() * .7), i % 3 ? col : '#ffffff', { st: 1.1, gr: .0035, dr: .92, bo: 1, ...o.p }); } }
    dust(x, n, dir = 0, s = .28) { for (let i = 0; i < n; i++) this.sm.add(x + (Math.random() - .5) * .5, .08, (Math.random() - .3) * .7, (Math.random() - .5) * .05 + dir * .035, .006 + Math.random() * .014, 0, .5 + Math.random() * .4, s, this.S.floor[0], { gw: 1.6, al: .4, dr: .92 }); }
    event(t, w, x, y, pw, dir, F, s) {
      const f = F[w], z = .35;
      if (t === 'hit') { const c = F[1 - w].D.fx; f.hit = 1; this.burst(x, y, 9 + pw * 8, c, .07 + pw * .03, .045 + pw * .012, { dir }); this.fx.add(x, y, z, 0, 0, 0, .08 + pw * .015, .26 + pw * .13, '#ffffff', { dr: 1 }); this.fx.add(x, y, z, 0, 0, 0, .17, .42 + pw * .2, c, { dr: 1, al: .5 }); for (let i = 0; i < 4 + pw * 2; i++) { const a = i / (4 + pw * 2) * 6.28 + Math.random(); this.fx.add(x, y, z, Math.cos(a) * .035, Math.sin(a) * .035, 0, .12, .07 + pw * .03, '#fff', { st: 9 + pw * 4, dr: 1 }); } if (pw > 0) this.ring(x, y, z, .55 + pw * .35, c, .22); this.shake = Math.max(this.shake, .025 + pw * .04); this.lit(x, y, c, 2.5 + pw * 2); }
      else if (t === 'block' || t === 'armor') { const c = t === 'block' ? '#bfe6ff' : '#ffd27a'; this.burst(x, y, 9, c, .06, .035, { dir }); this.fx.add(x, y, z, 0, 0, 0, .12, .5, c, { dr: 1, al: .8 }); this.ring(x, y, z, .4, c, .16); this.shake = Math.max(this.shake, .015); }
      else if (t === 'thud') { this.dust(x, 9, 0, .34); this.shake = Math.max(this.shake, .05); this.ring(x, .04, 0, 1, this.S.floor[0], .3, 1); }
      else if (t === 'dash') this.dust(x, 5, -dir); else if (t === 'jump' || t === 'land') this.dust(x, 4, 0, .2);
      else if (t === 'wall') { this.burst(x, y, 20, '#ffffff', .08, .05, { dir }); this.dust(x, 8); this.shake = .13; this.ring(x, y, .2, 1.4, '#fff', .3); }
      else if (t === 'blink') { for (let i = 0; i < 26; i++) this.sm.add(x + (Math.random() - .5) * .5, Math.random() * 1.7, (Math.random() - .5) * .5, (Math.random() - .5) * .04, .012, 0, .45, .26, i % 2 ? '#3a2a80' : '#120c2a', { gw: .7, al: .75 }); this.burst(x, 1, 12, '#a98bff', .05, .04); }
      else if (t === 'cast' || t === 'rise') { const c = f.D.fx; this.burst(x, Math.max(.3, y), 14, c, .06, .05); this.ring(x, Math.max(.2, y), z, .8, c, .25); this.lit(x, 1, c, 4); if (t === 'rise' || f.c === 0) { this.dust(x, 8); this.shake = .07; } }
      else if (t === 'clash') { this.burst(x, y, 30, '#fff', .1, .05); this.ring(x, y, z, 1.4, '#fff', .3); this.shake = .08; }
      else if (t === 'tech') { this.burst(x, y, 14, '#fff', .06, .04); this.ring(x, y, z, .6, '#fff', .2); }
      else if (t === 'super') { this.sup = w; this.supT = .85; this.ring(x, 1, z, 2.6, f.D.fx, .6); this.burst(x, 1.1, 34, f.D.fx, .09, .06); }
      else if (t === 'suphit') { this.dark = 1; this.shake = .1; this.ring(x, 1, z, 1.8, f.D.fx, .4); }
      else if (t === 'supend') { this.shake = .24; this.ring(x, 1, z, 3.2, '#fff', .45); this.ring(x, .05, 0, 3, f.D.fx, .6, 1); this.burst(x, 1.1, 60, f.D.fx, .14, .07); for (let i = 0; i < 26; i++) this.fx.add(x + (Math.random() - .5) * .9, Math.random() * .4, (Math.random() - .5) * .6, 0, .05 + Math.random() * .09, 0, .6, .22, f.D.fx, { dr: .97 }); this.dust(x, 14, 0, .4); }
      else if (t === 'ko') { this.koT = 1.3; this.shake = .2; }
    }
    lit(x, y, c, i) { this.pt.position.set(x, y, 1); this.pt.color.set(c); this.pt.intensity = i; }
    projectiles(s) {
      const live = {}; for (const q of s.pr) { live[q.o + q.k] = 1; let o = this.pj[q.o + q.k]; if (!o) o = this.pj[q.o + q.k] = this.mkPj(q.k); const t = this.time; o.visible = true; o.position.set(q.x, q.y, .05); o.scale.x = q.d; o.userData.f(t);
        if (q.k === 'fire') { for (let i = 0; i < 2; i++) this.fx.add(q.x - q.d * .1, q.y + (Math.random() - .5) * .3, .1, -q.d * .01, .012, 0, .35, .22, Math.random() < .5 ? '#ff5a1a' : '#ffb13a', { al: .8 }); }
        else if (q.k === 'gust') { const a = Math.random() * 6.28; this.fx.add(q.x + Math.cos(a) * .3, q.y + (Math.random() - .5) * 1.5, .2, q.d * .06, Math.sin(a) * .03, 0, .3, .05, '#d8f8ff', { st: 5, al: .7 }); }
        else if (q.k === 'wave') { this.dust(q.x, 1, 0, .3); this.fx.add(q.x, .1, .1, (Math.random() - .5) * .04, .06 + Math.random() * .05, 0, .3, .1, '#ff9a3c', { gr: .004 }); }
        else this.fx.add(q.x, q.y + (Math.random() - .5) * .4, .1, -q.d * .02, 0, 0, .3, .07, '#a98bff'); this.lit(q.x, q.y, { fire: '#ff7a2a', gust: '#a8f3ff', wave: '#ff9a3c', moon: '#a98bff' }[q.k], 3); }
      for (const k in this.pj) if (!live[k]) this.pj[k].visible = false;
    }
    mkPj(k) {
      const g = new T.Group(), A = (geo, c, o = 1, map) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: c, map: map || null, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.renderOrder = 5; g.add(m); return m; };
      if (k === 'fire') { A(new T.PlaneGeometry(1.7, 1.7), '#ff5a14', .8, dot); const a = A(new T.IcosahedronGeometry(.2, 1), '#ffb03a'), b = A(new T.IcosahedronGeometry(.13, 1), '#fff2c8'); g.userData.f = t => { a.rotation.set(t * 7, t * 9, 0); b.scale.setScalar(1 + Math.sin(t * 30) * .15); }; }
      else if (k === 'moon') { const s = new T.Shape(); s.absarc(0, 0, .48, -1.35, 1.35, false); s.absarc(-.17, 0, .48, 1.1, -1.1, true); A(new T.ShapeGeometry(s, 20), '#c9b4ff'); A(new T.PlaneGeometry(1.5, 1.7), '#7c5cff', .7, dot); g.userData.f = t => { g.children[0].scale.y = 1 + Math.sin(t * 30) * .06; }; }
      else if (k === 'gust') { const r = [0, 1, 2, 3, 4].map(i => { const m = A(new T.TorusGeometry(.2 + i * .09, .022, 5, 26, 4.6), '#c8f6ff', .75); m.position.y = -.75 + i * .38; m.rotation.x = Math.PI / 2 - .15; return m; }); A(new T.PlaneGeometry(1.7, 2.6), '#5fd8f0', .4, dot); g.userData.f = t => r.forEach((m, i) => { m.rotation.z = -t * (16 - i * 2) + i; }); }
      else { const m = [0, 1, 2, 3, 4].map(i => { const c = A(new T.ConeGeometry(.1, .7 - Math.abs(i - 2) * .14, 5), i % 2 ? '#ff7a2a' : '#ffc46a', .95); c.position.set((i - 2) * .17, 0, 0); return c; }); A(new T.PlaneGeometry(1.8, 1.3), '#ff7a2a', .7, dot); g.userData.f = t => m.forEach((c, i) => { c.scale.y = .7 + Math.abs(Math.sin(t * 22 + i * 1.7)) * .6; }); }
      this.scene.add(g); return g;
    }
    camera(s, F, dt, mode) {
      const c = this.cam, [a, b] = s.p, asp = c.aspect, k = 1 - Math.pow(.88, dt * 60); let P, L, fast = k;
      const mid = (a.x + b.x) / 2, sep = Math.abs(a.x - b.x), hi = Math.max(a.y, b.y);
      if (mode === 'menu') { const t = this.time * .12; P = V(Math.sin(t) * 1.3, 1.25, 5.6); L = V(0, 1.12, 0); fast = 1; }
      else if (mode === 'select') { P = V(0, 1.3, 5.9); L = V(0, .86, 0); }
      else {
        const dist = Math.max(4.7, Math.min(9.5, (sep + 2.1) / (2 * Math.tan(c.fov * Math.PI / 360) * asp) + .8)) + hi * .45, cx = Math.max(-4.4, Math.min(4.4, mid)); P = V(cx, 1.2 + dist * .055 + hi * .25, dist); L = V(cx, 1.06 + hi * .3, 0);
        if (s.ph === 'intro' && s.rd === 1) { const t = Math.min(1, s.pt / 95), e = 1 - (1 - t) ** 3; P = V((1 - e) * -4.5 + cx, .5 + e * (P.y - .5), 3 + e * (dist - 3)); L = V(cx * e - (1 - e) * 1.2, 1.15, 0); fast = .3; }
        if (s.frz > 0) { const p = s.p[s.who]; P = V(p.x + p.fc * 1.5, 1.05, 2.7); L = V(p.x + p.fc * .15, 1.22, 0); fast = .22; }
        else if (a.st === 'supA' || b.st === 'supA') { P = V(mid + Math.sin(s.fr * .03) * 1, 1.0, 3.9); L = V(mid, 1.1, 0); fast = .12; }
        else if (s.ph === 'ko' && s.pt < 60) { P = V(mid + .8, .75, 4.1 + sep * .3); L = V(mid, 1 + hi * .4, 0); fast = .08; }
        else if (s.ph !== 'fight' && s.wn >= 0 && s.wn < 2 && (s.ph === 'ko' || s.ph === 'over')) { const p = s.p[s.wn]; P = V(p.x + p.fc * .7, 1.1, 3.5); L = V(p.x, 1.12, 0); fast = .06; }
      }
      c.position.lerp(P, fast); this.look.lerp(L, fast); const sh = this.shake; c.position.x += (Math.random() - .5) * sh; c.position.y += (Math.random() - .5) * sh; this.shake *= Math.pow(.86, dt * 60); c.lookAt(this.look);
      this.key.position.set(mid + 3, 7, 6); this.key.target.position.set(mid, .5, 0);
    }
    frame(s, F, dt, mode) {
      this.time += dt; const t = this.time, stop = s.hs > 0 || s.frz > 0;
      F.forEach((f, i) => { const p = s.p[i], o = s.p[1 - i]; const near = o.st === 'atk' && Math.abs(o.x - p.x) < 2.4 || s.pr.some(q => q.o !== i && Math.abs(q.x - p.x) < 2); f.update({ ...p, near }, s, t, dt, stop); if (mode === 'fight') this.trail(i, f, p, dt); else this.trails[i].m.visible = false; });
      this.projectiles(s); this.anim.forEach(f => f(t, dt)); this.camera(s, F, dt, mode);
      const lock = s.p.find(p => p.st === 'supA' && p.f < 78), want = s.frz > 0 ? .78 : lock ? .6 : 0; this.dark += (want - this.dark) * Math.min(1, dt * 9); this.shade.material.opacity = this.dark; this.shade.position.x = this.cam.position.x; this.shade.visible = this.dark > .01;
      if (s.frz > 0 || lock) { const i = s.frz > 0 ? s.who : s.p.indexOf(lock), p = s.p[i], c = F[i].D.fx; for (let k = 0; k < 2; k++) this.fx.add(p.x + (Math.random() - .5) * 1.1, Math.random() * .5, (Math.random() - .5) * .7, 0, .03 + Math.random() * .05, 0, .5, .16, c, { dr: 1, al: .8 }); this.lit(p.x, 1.2, c, 4); }
      s.p.forEach((p, i) => { if (p.me >= 100 && Math.random() < .4 && mode === 'fight') this.fx.add(p.x + (Math.random() - .5) * .6, Math.random() * 1.4, .1, 0, .02, 0, .5, .06, F[i].D.fx); if (p.st === 'atk' && (p.mv === 'rise' || p.mv === 'spin' || p.mv === 'charge') && p.f > 5) for (let k = 0; k < 2; k++) { const w = F[i].w[p.mv === 'spin' ? 'RF' : p.mv === 'rise' ? 'RH' : 'chest']; this.fx.add(w.x + (Math.random() - .5) * .2, w.y + (Math.random() - .5) * .2, w.z, 0, .01, 0, .35, .17, F[i].D.fx, { al: .8 }); } });
      this.mo = (this.mo || 0) + dt; if (this.mo > .06) { this.mo = 0; const sn = this.set === 2; this.fx.add(this.cam.position.x + (Math.random() - .5) * 13, sn ? 5 : Math.random() * 1.2, -4 + Math.random() * 5.5, sn ? -.012 : .006, sn ? -.02 : .009 + Math.random() * .01, 0, 4.5, sn ? .035 : .028, this.S.mote, { dr: 1, al: .8 }); }
      for (const q of this.rings) if (q.t < 1) { q.t += dt / q.d; const e = 1 - (1 - q.t) ** 2; q.m.scale.setScalar(Math.max(.01, q.r * e)); q.m.material.opacity = Math.max(0, 1 - q.t) * .8; if (q.t >= 1) q.m.visible = false; }
      this.pt.intensity *= Math.pow(.86, dt * 60); const r = V(1, 0, 0).applyQuaternion(this.cam.quaternion), u = V(0, 1, 0).applyQuaternion(this.cam.quaternion); this.fx.update(dt, r, u); this.sm.update(dt, r, u);
      this.r.render(this.scene, this.cam);
    }
  }
  return { World, LIST };
})();
