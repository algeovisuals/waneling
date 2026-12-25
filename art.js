/* ============ PIXEL ART: όλα ζωγραφίζονται pixel-pixel από κώδικα ============ */
/* το έτοιμο Math.hypot είναι πολύ αργό, και το ζωγράφισμα το ζητάει χιλιάδες φορές το δευτερόλεπτο */
Math.hypot = (a,b=0) => Math.sqrt(a*a+b*b);
const mk = (w,h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const hexc = new Map();
const K = h => { let v = hexc.get(h); if(v===undefined){ const n = parseInt(h.slice(1),16); v = (0xff000000|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0; hexc.set(h,v); } return v; };
const hash = (x,y=0) => { let h = (x*374761393+y*668265263)|0; h = Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967296; };
const BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v => (v+.5)/16);
const bay = (x,y) => BAYER[(x&3)+(y&3)*4];

class Pix {
  constructor(w,h,ox=0,oy=0){ this.w=w; this.h=h; this.ox=ox; this.oy=oy; this.cv=mk(w,h); this.g=this.cv.getContext('2d'); this.img=this.g.createImageData(w,h); this.d=new Uint32Array(this.img.data.buffer); }
  clear(){ this.d.fill(0); return this; }
  px(x,y,c){ x=Math.round(x+this.ox); y=Math.round(y+this.oy); if(x>=0&&y>=0&&x<this.w&&y<this.h) this.d[y*this.w+x]=K(c); }
  rect(x,y,w,h,c){ for(let j=0;j<h;j++) for(let i=0;i<w;i++) this.px(x+i,y+j,c); }
  ell(cx,cy,rx,ry,c){ for(let y=Math.floor(-ry);y<=ry;y++) for(let x=Math.floor(-rx);x<=rx;x++) if(x*x/(rx*rx)+y*y/(ry*ry)<=1.02) this.px(cx+x,cy+y,c); }
  line(x0,y0,x1,y1,c,w=1){ const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1)), o=(w-1)/2;
    for(let i=0;i<=n;i++){ const x=x0+(x1-x0)*i/n, y=y0+(y1-y0)*i/n; if(w===1) this.px(x,y,c); else for(let a=0;a<w;a++) for(let b=0;b<w;b++) this.px(x-o+a,y-o+b,c); } }
  poly(p,c){ let a=1e9,b=-1e9; for(const q of p){ a=Math.min(a,q[1]); b=Math.max(b,q[1]); }
    for(let y=Math.floor(a);y<=b;y++){ const xs=[]; const Y=y+.5;
      for(let i=0;i<p.length;i++){ const [x0,y0]=p[i],[x1,y1]=p[(i+1)%p.length]; if((y0<=Y)!==(y1<=Y)) xs.push(x0+(Y-y0)/(y1-y0)*(x1-x0)); }
      xs.sort((m,n)=>m-n); for(let i=0;i+1<xs.length;i+=2) for(let x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++) this.px(x,y,c); } }
  /* φως από πάνω, σκιά από κάτω, με βάση την παλέτα κάθε υλικού */
  shade(ramps){ const {w,h,d}=this, s=d.slice(); for(const [l,m,k] of ramps){ const L=K(l),M=K(m),D=K(k);
      for(let i=w;i<d.length-w;i++) if(s[i]===M){ if(!s[i-w]) d[i]=L; else if(!s[i+w]||!s[i+w-1]&&!s[i-1]) d[i]=D; } } }
  outline(c='#090b12'){ const {w,h,d}=this, s=d.slice(), O=K(c); for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ const i=y*w+x; if(!s[i]&&(s[i-1]||s[i+1]||s[i-w]||s[i+w])) d[i]=O; } }
  flat(c){ const v=K(c); for(let i=0;i<this.d.length;i++) if(this.d[i]) this.d[i]=v; }
  /* κάθε ζωγραφιά παίρνει δικό της καμβά: στο iPhone το drawImage γίνεται αργότερα, και με έναν κοινό καμβά όλα έπαιρναν τη μορφή του τελευταίου */
  done(){ const pool = this.pool ??= [{cv:this.cv,g:this.g,at:-9}]; let q = pool.find(o => o.at<Pix.now-5); if(!q){ const cv = mk(this.w,this.h); q = {cv,g:cv.getContext('2d')}; pool.push(q); } q.at = Pix.now; q.g.putImageData(this.img,0,0); this.cv = q.cv; this.g = q.g; return q.cv; }
}

/* ============ ΗΡΩΑΣ ============ */
Pix.now = 0;
const HR = [['#ff6a4d','#d8322f','#8f1b2b'],['#fff0a8','#ffc84a','#c9822a'],['#5a3a48','#38222e','#22131c'],['#ffffff','#d5e6ea','#8aa5b5']];
const heroPix = new Pix(80,72,38,56);
/* s: {lean,crouch,f1,f2 (πέλματα),cx,cy (κάπα),tx,ty (κουκούλα),hand,ang (σπαθί),blink,scarf[],sit,noBlade} */
function heroSprite(s){
  const b = heroPix.clear(), H = hoodNow(), [CL,CM,CD] = H.c, [GL,GM,GD] = H.g, l = s.lean||0, c = s.crouch||0, up = y => y+c;
  /* κασκόλ πίσω */
  const F = H.form&&FORM[H.form], sc = s.scarf; if(!H.quiet) for(let i=sc.length-1;i>0;i--) b.line(sc[i][0],sc[i][1],sc[i-1][0],sc[i-1][1],i%2?GM:GD,i>4?1:2);
  /* πίσω πόδι, κάπα, μπροστά πόδι */
  const leg = (f,x,col) => { const kx=(x+f[0])/2+1.5, ky=(-8+c+f[1])/2; b.line(x,-8+c,kx,ky,col,2); b.line(kx,ky,f[0],f[1]-1,col,2); b.rect(f[0]-1,f[1]-2,4,2,col); };
  if(!H.float) leg(s.f2,-2,F?H.glove:'#22131c');
  const cx=s.cx, cy=s.cy; if(F) F(b,s,{l,c,up,leg}); else {
  b.poly([[-5+l,up(-18)],[5+l,up(-18)],[7+l*.6,up(-10)],[6,up(-4)],[2,up(-5)],[-1,up(-3)],[-4+cx*.5,up(-5)+cy*.5],[-7+cx,up(-3)+cy],[-9+cx,up(-7)+cy],[-6+cx*.3,up(-12)+cy*.2]],CM);
  b.poly([[-5+l,up(-17)],[-1+l,up(-17)],[-2,up(-6)],[-7+cx,up(-3)+cy],[-9+cx,up(-7)+cy]],CD);
  b.line(3+l,up(-15),4,up(-6),CD);
  leg(s.f1,2,'#38222e');
  /* κεφάλι με κουκούλα */
  const hx=l*1.3, hy=c, tx=s.tx, ty=s.ty;
  b.poly([[-11+hx+tx,-26+hy+ty],[-4+hx,-29+hy],[2+hx,-30+hy],[7+hx,-27+hy],[9+hx,-21+hy],[7+hx,-16+hy],[-5+hx,-15+hy],[-7+hx,-20+hy],[-8+hx+tx*.5,-23+hy+ty*.5]],CM);
  b.poly([[-11+hx+tx,-26+hy+ty],[-6+hx,-25+hy],[-3+hx,-16+hy],[-5+hx,-15+hy],[-7+hx,-20+hy]],CD);
  b.ell(4+hx,-21+hy,4,4,'#140c14'); b.rect(1+hx,-18+hy,7,1,'#140c14');
  if(s.blink) b.rect(4+hx,-21+hy,3,1,GD); else { b.rect(4+hx,-23+hy,3,4,'#ffc84a'); b.rect(5+hx,-22+hy,2,2,'#fffbe0'); }
  b.rect(-5+l,up(-16),11,2,GM); b.rect(-5+l,up(-14),8,1,GD); }
  /* χέρι και σπαθί */
  const [ax,ay]=s.hand, a=s.ang, ca=Math.cos(a), sa=Math.sin(a);
  if(!s.noBlade&&!(s.arm&&s.arm!=='blade'&&armDraw(b,s,ax,ay,ca,sa))){
    b.line(ax-ca*3,ay-sa*3,ax+ca*2,ay+sa*2,'#38222e',2);
    b.line(ax+ca*3,ay+sa*3,ax+ca*15,ay+sa*15,s.fire?'#ff8a3c':'#d5e6ea',s.fire?3:2); b.line(ax+ca*4+sa,ay+sa*4-ca,ax+ca*18,ay+sa*18,s.fire?'#fff0a8':'#ffffff',1);
    if(s.fire) for(let i=0;i<4;i++){ const d=6+i*4, h=2+hash(i,s.t)*4; b.line(ax+ca*d,ay+sa*d-1,ax+ca*d-1,ay+sa*d-1-h,i&1?'#d8322f':'#ffc84a',1); }
    b.line(ax+ca*3-sa*3,ay+sa*3+ca*3,ax+ca*3+sa*3,ay+sa*3-ca*3,'#ffc84a',1);
  }
  b.line(1+l,up(-13),ax,ay,H.arm||CD,2); b.rect(ax-1,ay-1,3,3,H.glove||'#38222e');
  if(!F) hoodDress(b,H); if(!F) b.shade(H===COATS[0]?HR:[H.c,H.g,...HR]); b.outline();
  if(s.flash) b.flat('#ffffff');
  return b.done();
}

/* Τόξο του σπαθιού: f καρέ 0..6, way φορά */
const slashPix = new Pix(112,112,56,56);
function slashSprite(f,way,big,fire){
  const b = slashPix.clear(), R0 = big?46:40, span = 2.5;
  const lead = [.55,1,1,1,1,1,1][f], tail = [0,0,.12,.32,.52,.7,.84][f], th = [15,17,14,10,7,4,2][f];
  for(let y=-50;y<=50;y++) for(let x=-12;x<=52;x++){
    const Y=y*1.32, r=Math.hypot(x,Y); if(r>R0||r<R0-19) continue;
    let u=(Math.atan2(Y,x)*way+span/2)/span; if(u<tail||u>lead) continue;
    const v=(u-tail)/(lead-tail||1), t=th*Math.pow(Math.sin(Math.min(1,v*.93+.07)*Math.PI*.82),.8)*(v>.9?(1-v)*7+.3:1), k=(R0-r)/Math.max(t,.1);
    if(k>1) continue;
    if(f>3 && bay(x+60,y+60)<(f-3)*.24) continue;
    b.px(x,y, fire ? (k<.3?'#fff0a8':k<.58?'#ffc84a':k<.82?'#ff8a3c':'#d8322f') : f<2 ? (k<.62?'#ffffff':k<.85?'#fff0a8':'#ffc84a') : f<4 ? (k<.4?'#ffffff':k<.7?'#ffe08a':'#ff8a3c') : (k<.5?'#ffc84a':'#d8322f'));
  }
  /* γραμμές αέρα */
  if(f>0&&f<5) for(let i=0;i<4;i++){ const a=(-.9+i*.55)*way, r=R0+3+f*2; for(let k=0;k<5-f;k++) b.px(Math.cos(a+k*.02*way)*(r+k),Math.sin(a)*(r+k)/1.32,'#fff0a8'); }
  return b.done();
}

/* ============ ΕΧΘΡΟΙ ============ */
/* χρώματα ανά περιοχή: [φως, βάση, σκιά] */
const SHELL = [['#c5d86a','#7d9a3c','#465c2a'],['#ffc07a','#c9653c','#7a2f33'],['#d3f4ff','#6fa8d6','#38598f'],['#ffb45e','#b8642f','#6a3424'],['#efe4ff','#9d8ad8','#574a92']];
const BODY = ['#6a5a6e','#3a2f42','#221a2a'], GLOW = '#ffb14a';
const foePix = new Pix(72,64,36,50);
const eye = (b,x,y,hot) => { b.rect(x,y,2,2,hot?'#ff4a3a':GLOW); b.px(x+1,y,hot?'#ffd0b0':'#fff3c0'); };
const FOEART = {
  crawler(b,f,S,t){
    const ph=t*9, sq=f.knock>0?2:0;
    for(let i=0;i<4;i++){ const x=-8+i*5, s=Math.sin(ph+i*1.6), h=Math.max(0,Math.cos(ph+i*1.6))*2; b.line(x,-5,x+s*2.5+1,-1-h,BODY[1],2); }
    b.ell(9,-6,4,3.6,BODY[1]); b.line(11,-9,14,-13+Math.sin(ph)*1,BODY[1]); b.line(9,-9,11,-14-Math.sin(ph)*1,BODY[1]);
    b.poly([[-12,-4],[-12-sq,-9],[-8,-14+sq],[-2,-16+sq],[4,-14+sq],[8,-9],[9,-4]],S[1]);
    b.line(-6,-13+sq,-7,-5,S[2]); b.line(0,-15+sq,1,-5,S[2]); b.line(-10,-6,7,-6,S[2]);
    for(const x of [-8,-3,3]) b.poly([[x-2,-13+sq],[x,-19+sq],[x+2,-13+sq]],S[0]);
    b.rect(-4,-12+sq,2,2,S[0]); eye(b,10,-8);
  },
  moth(b,f,S,t){
    const dive=f.st==='dive', aim=f.st==='aim', w=dive?-9:Math.sin(t*(aim?34:17))*9;
    for(const [s,c] of [[-1,S[2]],[1,S[1]]]){ const o=s<0?-3:2;
      b.poly([[o,-16],[o+s*6-3,-19-w],[o+s*15-3,-18-w*1.3],[o+s*14-3,-12-w*.8],[o+s*5,-11]],c);
      b.poly([[o,-12],[o+s*9-3,-9-w*.5],[o+s*7-3,-4-w*.3],[o,-8]],S[2]);
      b.rect(o+s*11-4,-17-w*1.1,3,2,S[0]); }
    b.ell(0,-12,4,6,BODY[1]); for(let i=0;i<3;i++) b.rect(-3,-11+i*3,6,1,S[0]);
    b.ell(2,-18,4,3.6,BODY[1]); b.line(3,-21,7,-25,S[0]); b.line(1,-21,2,-26,S[0]); eye(b,3,-20,aim||dive);
  },
  hopper(b,f,S,t){
    const air=!f.floor, sq=f.st==='crouch'?4:0, br=Math.round(Math.sin(t*4)*.8);
    if(air){ b.line(-5,-9,-11,-4,BODY[1],2); b.line(-11,-4,-13,3,BODY[1],2); b.line(3,-8,0,0,BODY[1],2); b.line(0,0,-4,5,BODY[1],2); }
    else { b.line(-5,-7+sq*.5,-11,-13+sq,BODY[1],2); b.line(-11,-13+sq,-8,-1,BODY[1],2); b.rect(-9,-2,6,2,BODY[1]); b.line(4,-6,6,-1,BODY[1],2); b.rect(5,-2,4,2,BODY[1]); }
    b.ell(0,-11+sq-br*.5,8+sq*.5,7-sq*.5+(air?1:0),S[1]);
    for(const [x,y] of [[-4,-15],[0,-13],[-5,-10]]) b.rect(x,y+sq,2,2,S[2]);
    b.ell(3,-7+sq,5,3,S[0]);
    b.ell(6,-16+sq-br,3,3,S[1]); eye(b,6,-17+sq-br,sq); b.line(3,-7+sq,9,-8+sq,BODY[2]);
  },
  spitter(b,f,S,t){
    const sw=f.st==='swell'?Math.min(1,f.tm/.5):0, sh=f.st==='shot'?1:0, s=Math.sin(t*2.2)*1.6;
    for(const x of [-9,-5,5,9]) b.line(0,-3,x,0,BODY[1],2);
    b.line(0,-2,s,-9,BODY[1],3); b.line(s,-9,s*1.4,-15,BODY[1],3);
    b.poly([[-3,-5],[-12,-9+s],[-10,-4]],S[2]); b.poly([[3,-5],[12,-8-s],[9,-4]],S[2]);
    const x=s*1.4+(sh?-2:0), y=-20+(sh?2:0), r=6.5+sw*3;
    b.ell(x,y,r,r*.92,S[1]); for(let i=-1;i<2;i++) b.line(x-3+i*3,y-r+2,x-2+i*2,y+r-3,S[2]);
    const m=1.5+sw*2.6+sh*2; b.ell(x+r*.75,y-1,m,m+.8,'#1a0d18'); if(sw>.3||sh) b.ell(x+r*.75,y-1,m*.55,m*.6,GLOW);
    for(const k of [-1,1]) b.poly([[x+r*.55,y-1+k*m],[x+r+4,y-1+k*(m+3)],[x+r*.9,y-1+k*(m-.5)]],S[0]);
    eye(b,x-1,y-r+3,sw>.4);
  },
  ram(b,f,S,t){
    const go=f.st==='go', tel=f.st==='tel', st=f.st==='stun', ph=t*(go?22:7);
    const dx=tel?-3+Math.round(Math.sin(t*40)):0, tilt=tel?3:go?-2:st?-3:0;
    for(let i=0;i<4;i++){ const x=-11+i*7+dx, s=Math.sin(ph+i*2.1)*(go?5:2.5); b.line(x,-8,x+s,-1-Math.max(0,Math.cos(ph+i*2.1))*(go?3:1),BODY[1],3); }
    b.poly([[-17+dx,-7],[-18+dx,-14],[-12+dx,-21-tilt*.4],[-2+dx,-23],[7+dx,-20+tilt*.5],[10+dx,-10],[8+dx,-6]],S[1]);
    b.line(-9+dx,-20,-11+dx,-8,S[2]); b.line(0+dx,-22,0+dx,-8,S[2]); b.rect(-15+dx,-9,23,1,S[2]);
    for(const x of [-13,-5,4]) b.rect(x+dx,-15,2,2,S[0]);
    const hy=-11-tilt; b.ell(12+dx,hy,6,5.5,BODY[1]); b.poly([[8+dx,hy-5],[15+dx,hy-6],[18+dx,hy-1],[12+dx,hy]],S[2]);
    b.poly([[15+dx,hy-3],[21+dx,hy-8-tilt],[27+dx,hy-7-tilt],[20+dx,hy-2],[17+dx,hy+2]],'#e6dcc0');
    if(st) { b.line(12+dx,hy+1,14+dx,hy+3,GLOW); b.line(14+dx,hy+1,12+dx,hy+3,GLOW); for(let i=0;i<3;i++){ const a=t*6+i*2.1; b.rect(10+Math.cos(a)*10,hy-13+Math.sin(a)*3,2,2,'#fff3a6'); } }
    else eye(b,13+dx,hy,tel||go);
  }
};
function foeSprite(f,t,area){
  const b=foePix.clear(), S=SHELL[area]; FOEART[f.k](b,f,S,Math.floor(t*15)/15); b.shade([S,BODY]); b.outline(); if(f.flash>0) b.flat('#ffffff'); return b.done();
}
/* --- Φύλακας της Σκουριάς --- */
const bossPix = new Pix(152,120,76,100), BR=[['#ffc27a','#b8642f','#6a3424'],['#d9dccb','#8b8f86','#4b4f55'],['#5a4650','#382a34','#201720']];
function bossSprite(f,t){
  const b=bossPix.clear(); t=Math.floor(t*15)/15;
  const walk=f.st==='walk'?Math.sin(t*8):0, air=!f.floor, c=f.st==='squat'?7:f.st==='land'?9:f.st==='dead'?12:Math.round(Math.sin(t*2.6)), l=f.st==='rush'?8:f.st==='raise'?-5:f.st==='smash'?8:0;
  let a=f.st==='raise'?-2.25:f.st==='smash'?.55:f.st==='rush'?-.15:air?-2.5:f.st==='squat'?-2.9:-1.15+Math.sin(t*2.6)*.05;
  const leg=(x,o)=>{ const fx=x+o*7, fy=air?-4:-Math.max(0,o)*3; b.line(x*.7,-22+c,x+2+o*3,-12+c*.4,'#382a34',6); b.line(x+2+o*3,-12+c*.4,fx,fy-4,'#8b8f86',6); b.rect(fx-5,fy-5,13,5,'#8b8f86'); b.rect(fx-5,fy-1,13,1,'#4b4f55'); };
  leg(-10,-walk);
  b.poly([[-14+l,-52+c],[-8+l*.5,-20+c],[-24-l*.6,-8+c*.5+Math.sin(t*5)*2],[-28-l*.8,-14+c],[-20+l*.4,-44+c]],'#382a34');       // μανδύας
  leg(9,walk);
  b.poly([[-19+l,-50+c],[-10+l,-57+c],[12+l,-57+c],[20+l,-49+c],[16+l*.5,-24+c],[9,-17+c],[-11,-17+c],[-17+l*.5,-26+c]],'#b8642f');
  b.poly([[-10+l,-46+c],[13+l,-46+c],[10+l*.7,-28+c],[-6+l*.7,-28+c]],'#6a3424');
  b.ell(2+l*.9,-38+c,6,6,'#201720'); const hot=f.rage?'#ff4a2a':'#ff9a3a'; b.ell(2+l*.9,-38+c,4,4,hot); b.ell(2+l*.9,-39+c,2+Math.sin(t*9)*.7,2,'#fff0a8');
  for(const [x,y] of [[-14,-46],[16,-45],[-12,-27],[12,-27]]) b.rect(x+l*.8,y+c,2,2,'#ffc27a');
  b.rect(-13+l*.4,-24+c,27,3,'#8b8f86');
  /* κεφάλι */
  const hx=5+l*1.25, hy=-63+c;
  b.poly([[hx-10,hy+8],[hx-11,hy-3],[hx-6,hy-10],[hx+5,hy-10],[hx+11,hy-2],[hx+11,hy+8]],'#8b8f86'); b.rect(hx-1,hy-14,3,8,'#b8642f');
  b.poly([[hx-10,hy-3],[hx-19,hy-10],[hx-20,hy-18],[hx-13,hy-12],[hx-6,hy-9]],'#b8642f'); b.poly([[hx+9,hy-4],[hx+18,hy-10],[hx+20,hy-18],[hx+12,hy-13],[hx+5,hy-9]],'#b8642f');
  b.rect(hx-2,hy-2,13,4,'#201720'); b.rect(hx+1,hy-1,3,2,hot); b.rect(hx+7,hy-1,3,2,hot); for(let i=0;i<4;i++) b.rect(hx-1+i*3,hy+4,1,4,'#4b4f55');
  /* σφυρί */
  const sx=14+l, sy=-47+c, hx2=sx+Math.cos(a+.5)*13, hy2=sy+Math.sin(a+.5)*13+6, L=36, ex=hx2+Math.cos(a)*L, ey=hy2+Math.sin(a)*L, nx=-Math.sin(a), ny=Math.cos(a);
  b.line(hx2-Math.cos(a)*12,hy2-Math.sin(a)*12,ex,ey,'#382a34',3);
  const q=(u,v)=>[ex+Math.cos(a)*u+nx*v,ey+Math.sin(a)*u+ny*v]; b.poly([q(-7,-14),q(8,-14),q(8,14),q(-7,14)],'#8b8f86'); b.poly([q(-4,-16),q(5,-16),q(5,-12),q(-4,-12)],'#b8642f'); b.poly([q(-4,12),q(5,12),q(5,16),q(-4,16)],'#b8642f'); b.poly([q(-2,-6),q(3,-6),q(3,6),q(-2,6)],hot);
  b.line(sx,sy,hx2,hy2,'#382a34',6); b.ell(sx,sy,7,6,'#b8642f'); b.ell(hx2,hy2,3.5,3.5,'#8b8f86'); b.ell(-15+l,-48+c,6,6,'#b8642f');
  b.shade(BR); b.outline(); if(f.flash>0) b.flat('#ffffff'); return b.done();
}

/* ============ ΠΛΑΚΙΔΙΑ ============ */
/* r: βράχος σκούρο→ανοιχτό, t: επιφάνεια, v: βάθος */
const ROCK = [
  {v:'#0a1315',r:['#101f21','#18302f','#234641','#346359'],t:['#3f6f3a','#6f9f45','#b4d765'],p:'#7a4f3a'},
  {v:'#130a10',r:['#211019','#3a1a24','#5a2930','#82403c'],t:['#b98a55','#ecc888','#fff3cf'],p:'#8a4a38'},
  {v:'#0a1022',r:['#111c38','#1b3058','#2a4b80','#4574a8'],t:['#6fa9d6','#b2e3f6','#ffffff'],p:'#5a83b0'},
  {v:'#120c0b',r:['#1f1513','#38241c','#5a3826','#875433'],t:['#5a5f62','#9a9d92','#dcd8bd'],p:'#75706a'},
  {v:'#0f0c20',r:['#191534','#2b2453','#453b7c','#6b5fa8'],t:['#7f78c0','#c3bcee','#ffffff'],p:'#8a80c0'},
  {v:'#071214',r:['#0f2226','#1a363a','#2a5254','#4a7c78'],t:['#6a5a40','#b09a6a','#f0e4c4'],p:'#6a5a40'},
  {v:'#0a050c',r:['#160a18','#2a1228','#46203c','#6e3454'],t:['#5a1a3a','#a83a62','#ff9ab8'],p:'#6e3454'},
  {v:'#160f16',r:['#2a1c20','#44302c','#6a4c3c','#946c4c'],t:['#8a5a3a','#c99a5e','#ffe0b0'],p:'#a4886a'},
  {v:'#050c18',r:['#0a1a2a','#12303e','#1e4c58','#35767a'],t:['#8a7a5a','#c9b98a','#f4ecc8'],p:'#35767a'},
  {v:'#120b05',r:['#211405','#40280a','#6e4512','#a87226'],t:['#c98a24','#f0b93c','#fff0a8'],p:'#8a5a1c'}
];
/* οι νεότερες περιοχές φέρνουν τα δικά τους σχέδια: υφή, πάτωμα, ταβάνι, πλατφόρμα, αγκάθια, φόντο */
const AREAART = {};
const CH = 16, chunks = new Map();
function chunk(cx,cy){
  const k=cx+cy*100; let c=chunks.get(k); if(c){ chunks.delete(k); chunks.set(k,c); return c; } while(chunks.size>44) chunks.delete(chunks.keys().next().value);      // κρατάμε μόνο τα κοντινά κομμάτια
  const N=CH*TS, b=new Pix(N,N), X0=cx*N, Y0=cy*N;
  const get=(x,y)=>{ const v=at(x,y); return v===5?1:v; };
  for(let ty=0;ty<CH;ty++) for(let tx=0;tx<CH;tx++){
    const wx=cx*CH+tx, wy=cy*CH+ty, v=get(wx,wy);
    if(v!==1) continue;
    const open=[]; for(let j=-2;j<=2;j++) for(let i=-2;i<=2;i++) if((i||j)&&get(wx+i,wy+j)!==1) open.push([(wx+i)*TS,(wy+j)*TS]);
    /* περιοχή από το πιο κοντινό ανοιχτό πλακίδιο */
    let A=areaAt(wx,wy); if(0){ let o=open[0],bd=9e9; for(const q of open){ const dd=Math.abs(q[0]-wx*TS)+Math.abs(q[1]-wy*TS); if(dd<bd){bd=dd;o=q;} } A=areaAt(o[0]/TS,o[1]/TS); }
    const FI=fidx(wx,wy), A0=A=open.length?zA[FI]:A, M0=rockMix(A,FI), bl=zW[FI]>0&&zA[FI]!==zB[FI], hi=bl?Math.max(zA[FI],zB[FI]):0, lo=bl?Math.min(zA[FI],zB[FI]):0, fh=bl?share(FI,hi):0, Mh=bl?rockMix(hi,FI):0, Ml=bl?rockMix(lo,FI):0, air=(i,j)=>get(wx+i,wy+j)!==1;
    if(!open.length){ b.rect(tx*TS,ty*TS,TS,TS,M0.v); continue; }
    for(let y=0;y<TS;y++) for(let x=0;x<TS;x++){
      const gx=wx*TS+x, gy=wy*TS+y; let d=99, A=A0, M=M0, seam=0; if(bl){ const q=blot(gx,gy); if(q<fh){ A=hi; M=Mh; } else { A=lo; M=Ml; } seam=Math.abs(q-fh)<.022; }
      for(const [ox,oy] of open){ const dx=gx<ox?ox-gx:gx>=ox+TS?gx-ox-TS+1:0, dy=gy<oy?oy-gy:gy>=oy+TS?gy-oy-TS+1:0, q=Math.max(dx,dy)+Math.min(dx,dy)*.4; if(q<d) d=q; }
      const n=hash(gx>>2,gy>>2)*3, dd=d+n; let c;
      if(dd>30||dd>24&&bay(gx,gy)<(dd-24)/6) c=M.v; else {
        let s=dd<9?2:dd<17?1:0; if(dd>5&&bay(gx,gy)>.5&&(dd>7&&dd<9||dd>15&&dd<17)) s=Math.max(0,s-1);
        /* υφή: τούβλα, μεταλλικές πλάκες ή ακανόνιστη πέτρα */
        if(A===1||A===4||A===5){ const row=gy>>3, ox=(row&1)*8, bx=(gx+ox)&15, by=gy&7; if(by===7||bx===15) s=Math.max(0,s-1); else if((by===0||bx===0)&&s>0&&hash((gx+ox)>>4,row)>.35) s++; else if(hash((gx+ox)>>4,row)<.18) s=Math.max(0,s-1); }
        else if(AREAART[A]) s = AREAART[A].rock(gx,gy,s,dd);
        else if(A===7){ const by=gy&7, bx=(gx+((gy>>3)&1)*19)&39; if(by===7||bx===0) s=Math.max(0,s-1); else if(by===0) s=Math.min(3,s+1); else if((bx===2||bx===37)&&by===3) s=0; else if(hash(gx>>3,gy>>1)>.8) s=Math.max(0,s-1); }
        else if(A===9){ let m1=99,m2=99; const R0=Math.floor(gy/13); for(let j=-1;j<2;j++) for(let i=-1;i<2;i++){ const r=R0+j, X=(Math.floor(gx/16)+i)*16+((r&1)?8:0)+4, e=Math.hypot(X-gx,(r*13+6-gy)*1.08); if(e<m1){m2=m1;m1=e;} else if(e<m2) m2=e; } if(m2-m1<2.2) s=Math.min(3,s+1); else if(m2-m1<4.4) s=Math.max(0,s-1); else if(hash(Math.floor(gx/16)+(R0&1)*.5,R0)>.8&&dd<16&&s>0) s=3; }
        else if(A===3){ const bx=gx&31, by=gy&15; if(bx===0||by===0) s=Math.max(0,s-1); else if(by===1||bx===1) s=Math.min(3,s+1); else if((bx===4||bx===28)&&(by===4||by===12)) s=Math.min(3,s+1); else if(hash(gx>>1,gy>>3)>.86) s=Math.max(0,s-1); }
        else { let m1=99,m2=99; const px=gx/11, py=gy/9; for(let j=-1;j<2;j++) for(let i=-1;i<2;i++){ const ix=Math.floor(px)+i, iy=Math.floor(py)+j, e=Math.hypot(ix+hash(ix,iy)-px,iy+hash(iy+99,ix)-py); if(e<m1){m2=m1;m1=e;} else if(e<m2) m2=e; }
          if(m2-m1<.13) s=Math.max(0,s-1); else if(m2-m1<.3&&bay(gx,gy)>.4) s=Math.min(3,s+1); }
        if(seam) s=Math.max(0,s-1); c=M.r[s];
      }
      if(d<=1) c=air(0,1)&&y===15?M.v:M.r[3];
      b.d[(ty*TS+y)*N+tx*TS+x]=K(c);
    }
    /* επιφάνεια */
    if(air(0,-1)&&get(wx,wy-1)!==4){
      for(let x=0;x<TS;x++){ const g=wx*TS+x, sp=bl?blot(g,wy*TS):0, A=bl?(sp<fh?hi:lo):A0, M=bl?(sp<fh?Mh:Ml):M0, h=3+Math.floor(hash(g>>1,wy)*4+(A===1?hash(g>>2,wy+7)*(hash(g>>2,wy+3)>.7?9:1):0));
        const flat=A===3?4:h; for(let y=0;y<flat;y++) b.d[(ty*TS+y)*N+tx*TS+x]=K(y===0?M.t[2]:y<flat*.55?M.t[1]:M.t[0]);
        if(A===3&&(g&7)===3) b.d[(ty*TS+2)*N+tx*TS+x]=K(M.r[0]); }
    }
  }
  /* διακόσμηση πάνω στον αέρα */
  for(let ty=0;ty<CH;ty++) for(let tx=0;tx<CH;tx++){
    const wx=cx*CH+tx, wy=cy*CH+ty, v=get(wx,wy), FI=fidx(wx,wy); let A=pickA(FI,hash(wx*3+1,wy+57)); if(v===2&&zW[FI]){ let s0=wx; while(get(s0-1,wy)===2) s0--; A=pickA(fidx(s0,wy),hash(s0*3+1,wy+57)); } const M=rockMix(A,FI), x=tx*TS, y=ty*TS, h=hash(wx,wy*3+1);
    if(v===2&&slabSkip(wx,wy)) continue; if(v===2){ platform(b,x,y,A,M,get(wx-1,wy)!==2,get(wx+1,wy)!==2,wx); continue; }
    if(v===3&&AREAART[A]){ AREAART[A].spike(b,x,y,wx,wy); continue; }
    if(v===3){ for(let i=0;i<3;i++){ const sx=x+1+i*5, H=9+Math.floor(hash(wx*3+i,wy)*5); b.poly([[sx,y+16],[sx+2.5,y+15-H],[sx+5,y+16]],['#d9cfae','#f0d9a0','#dff6ff','#b9b6a4','#e6dcff','#cfe0c8','#ff9ab8','#b9b6a4','#ff8a9a','#fff0a8','#ffffff'][A]); b.line(sx+3,y+18-H,sx+4,y+15,['#8a7a5c','#a5764a','#7fb4d8','#6b655c','#8d80c4','#5f8a80','#7a2a4c','#6b655c','#a83a5a','#a87226','#8d95b6'][A]); b.px(sx+2,y+15-H,'#ffffff'); } continue; }
    if(v!==0) continue;
    if(get(wx,wy+1)===1){                                   // πάτωμα
      if(AREAART[A]) AREAART[A].floor(b,x,y,h,wx,wy,M);
      if(A===0||A===4) for(let i=0;i<5;i++) if(hash(wx*5+i,wy)>.35){ const gx=x+i*3+1, H=2+hash(wx*7+i,wy)*6, s=hash(i,wx)>.5?1:-1; b.line(gx,y+15,gx+(H>5?s:0),y+15-H,M.t[H>5?1:0]); b.px(gx+(H>5?s:0),y+15-H,M.t[2]); }
      if(A===0&&h>.86){ b.rect(x+7,y+8,2,8,'#8a7a5c'); b.ell(x+8,y+8,5,3,'#d8703a'); b.rect(x+5,y+6,2,1,'#ffd9a0'); b.rect(x+9,y+7,2,1,'#ffd9a0'); }
      if(A===1&&h>.55){ const n=1+Math.floor(h*9)%3; for(let i=0;i<n;i++){ const H=4+hash(wx+i,wy)*7|0; b.rect(x+2+i*5,y+16-H,3,H,'#ecc888'); b.rect(x+4+i*5,y+16-H,1,H,'#b98a55'); b.rect(x+2+i*5,y+16-H,3,1,'#fff3cf'); } }
      if(A===2&&h>.7){ b.poly([[x+3,y+16],[x+5,y+4+h*4],[x+8,y+16]],'#6fa9d6'); b.poly([[x+7,y+16],[x+11,y+8],[x+13,y+16]],'#b2e3f6'); b.line(x+5,y+6+h*4,x+4,y+15,'#ffffff'); }
      if(A===5&&h>.5){ const n=1+Math.floor(h*13)%4; for(let i=0;i<n;i++){ const w=10+Math.floor(hash(wx,i)*5), c=['#8a3a3a','#3f8f88','#c99a3a','#574a68'][Math.floor(hash(wx*3+i,wy)*4)]; b.rect(x+2+Math.floor(hash(i,wx)*3),y+13-i*3,w,3,c); b.rect(x+2+Math.floor(hash(i,wx)*3)+w-2,y+13-i*3,2,3,'#f0e4c4'); } }
      if(A===6){ for(let i=0;i<4;i++) if(hash(wx*5+i,wy)>.45){ const gx=x+i*4+1, H=3+hash(wx*7+i,wy)*9; for(let q=0;q<H;q++) b.px(gx+Math.sin(q*.6+i)*1.5,y+15-q,q>H-3?'#ff9ab8':'#6e3454'); } if(h>.9){ b.ell(x+8,y+9,5,4,'#2a1228'); b.ell(x+8,y+9,3,2.4,'#ff9ab8'); b.rect(x+8,y+8,1,3,'#160a18'); } }
      if(A===7&&h>.68){ if(h>.86){ b.rect(x+3,y+5,10,11,'#6a4c3c'); b.rect(x+3,y+5,10,1,'#c99a5e'); b.rect(x+3,y+8,10,1,'#4b4f55'); b.rect(x+3,y+13,10,1,'#4b4f55'); b.rect(x+6,y+5,1,11,'#44302c'); } else { b.ell(x+8,y+13,5,3,'#a4886a'); b.ell(x+8,y+13,2.4,1.3,'#6a5240'); b.ell(x+8,y+11,4,2.4,'#c99a5e'); } }
      if(A===8){ for(let i=0;i<3;i++) if(hash(wx*5+i,wy)>.4){ const gx=x+i*5+2, H=6+hash(wx*7+i,wy)*22; for(let q=0;q<H;q++){ b.px(gx+Math.sin(q*.35+i+wx)*1.6,y+15-q,q>H*.6?'#5fc49a':'#1e6a5a'); if(q%4===1) b.px(gx+Math.sin(q*.35+i+wx)*1.6+(q%8===1?1:-1),y+15-q,'#35967a'); } } if(h>.8){ const c=h>.9?['#ff8a9a','#ffd0c8']:['#c98ae0','#f0d0ff']; for(let i=0;i<4;i++){ b.line(x+8,y+15,x+3+i*3.4,y+7+(i&1)*2,c[0],2); b.px(x+3+i*3.4,y+6+(i&1)*2,c[1]); } } }
      if(A===9&&h>.62){ if(h>.82){ b.poly([[x+2,y+16],[x,y+11],[x+3,y+7],[x+8,y+7],[x+11,y+11],[x+9,y+16]],'#8a5a1c'); b.poly([[x+3,y+16],[x+2,y+11],[x+4,y+8],[x+8,y+8],[x+9,y+11],[x+8,y+16]],'#f0b93c'); b.rect(x+4,y+9,2,2,'#fff0a8'); } else { b.ell(x+8,y+16,6,3,'#c98a24'); b.rect(x+5,y+14,3,1,'#fff0a8'); } }
      if(A===10&&h>.5){ if(h>.84){ const s=h>.92?1:-1; b.poly([[x+3,y+16],[x+4-s,y+6],[x+13-s,y+8],[x+12,y+16]],'#f4ecd8'); b.line(x+4-s,y+6,x+8,y+11,'#b8a888'); b.line(x+13-s,y+8,x+8,y+11,'#b8a888'); b.rect(x+7,y+10,3,3,'#c8322f'); } else if(h>.72){ b.line(x+8,y+15,x+8,y+9,'#8d95b6'); b.ell(x+8,y+8,3,2.4,'#ffffff'); b.px(x+8,y+8,'#e8b858'); } else { b.ell(x+8,y+16,6,2.6,'#dfe4f4'); b.rect(x+4,y+14,4,1,'#ffffff'); } }
      if(A===3&&h>.8){ b.rect(x+2,y+9,11,7,'#5a3826'); b.rect(x+2,y+9,11,1,'#9a9d92'); b.rect(x+4,y+11,2,2,'#dcd8bd'); b.rect(x+9,y+11,2,2,'#dcd8bd'); }
    }
    if(get(wx,wy-1)===1){                                   // ταβάνι
      const L=6+h*26|0; if(AREAART[A]) AREAART[A].ceil(b,x,y,h,wx,wy,M);
      if(A===0) for(let i=0;i<2;i++){ const l=hash(wx*2+i,wy+5)*30, X=x+3+i*8; for(let k=0;k<l;k++) b.px(X+Math.sin(k*.22+wx+i)*2,y+k,k>l-4?M.t[1]:'#3f5a34'); }
      if(A===1) for(let i=0;i<4;i++){ const l=2+hash(wx*4+i,wy)*9; b.rect(x+i*4,y,3,l,M.t[1]); b.rect(x+i*4+2,y,1,l,M.t[0]); }
      if(A===2) for(let i=0;i<3;i++){ const l=4+hash(wx*3+i,wy)*18; b.poly([[x+i*5,y],[x+i*5+5,y],[x+i*5+2,y+l]],i&1?'#b2e3f6':'#6fa9d6'); b.line(x+i*5+1,y,x+i*5+2,y+l*.7,'#ffffff'); }
      if(A===5&&h>.5) for(let k=0;k<L;k++){ b.px(x+5+Math.sin(k*.3+wx)*2,y+k,'#2a5254'); if(k%6===3) b.rect(x+3+Math.sin(k*.3+wx)*2,y+k,2,1,'#4a7c78'); }
      if(A===7) for(let i=0;i<2;i++){ const l=8+hash(wx*2+i,wy+3)*22; if(hash(wx+i,wy)>.45){ for(let k=0;k<l;k++) b.px(x+4+i*7+Math.sin(k*.16+wx)*1.4,y+k,k%3?'#a4886a':'#6a5240'); if(l>20) b.rect(x+2+i*7,y+l,5,3,'#6a5240'); } }
      if(A===8) for(let i=0;i<2;i++){ const l=4+hash(wx*2+i,wy)*13; for(let k=0;k<l;k++) b.px(x+3+i*8+Math.sin(k*.4+wx+i),y+k,k>l-3?'#5fc49a':'#1e4c58'); }
      if(A===6) for(let i=0;i<2;i++){ const l=6+hash(wx*2+i,wy)*26; for(let k=0;k<l;k++) b.rect(x+3+i*8+Math.sin(k*.3+wx+i)*2,y+k,k<l*.5?2:1,1,k>l-3?'#ff9ab8':'#46203c'); }
      if(A===9) for(let i=0;i<2;i++){ const l=3+hash(wx*2+i,wy)*(h>.7?34:11); for(let k=0;k<l;k++) b.rect(x+3+i*8-(k<3?1:0),y+k,k<3?4:k>l-4?3:2,1,k>l-3?'#fff0a8':k&1?'#f0b93c':'#d8982a'); }
      if(A===10) for(let i=0;i<2;i++){ if(hash(wx*2+i,wy+3)<.35) continue; const l=8+hash(wx*2+i,wy)*46, X=x+4+i*8; for(let k=0;k<l;k++) b.px(X,y+k,k%3?'#8d95b6':'#dfe4f4'); if(hash(wx+i,wy+9)>.4){ b.rect(X-4,y+l,9,6,'#f4ecd8'); b.rect(X-4,y+l+5,9,1,'#b8a888'); b.line(X-4,y+l,X,y+l+3,'#b8a888'); b.line(X+4,y+l,X,y+l+3,'#b8a888'); b.px(X,y+l+3,'#c8322f'); } else b.rect(X-1,y+l,3,3,'#e8b858'); }
      if((A===3||A===4)&&h>.72) for(let k=0;k<L*1.6;k+=4){ b.rect(x+7,y+k,2,3,A===3?'#75706a':'#6b5fa8'); b.px(x+6,y+k+1,'#2a2430'); b.px(x+9,y+k+1,'#2a2430'); }
    }
  }
  slabsIn(b,cx,cy);
  c=b.done(); b.d=b.img=null; chunks.set(k,c); return c;
}
function platform(b,x,y,A,M,l,r,wx){
  if(AREAART[A]){ AREAART[A].plat(b,x,y,M,l,r,wx); return; }
  if(A===7){ b.rect(x,y,16,6,'#6a4c3c'); b.rect(x,y,16,1,'#ffe0b0'); b.rect(x,y+3,16,1,'#44302c'); b.px(x+2,y+2,'#2a1c20'); b.px(x+13,y+2,'#2a1c20'); if(l) b.line(x+1,y,x+1,y+12,'#a4886a'); if(r) b.line(x+14,y,x+14,y+12,'#a4886a'); return; }
  if(A===3){ b.rect(x,y,16,5,'#5a5f62'); b.rect(x,y,16,1,'#dcd8bd'); b.rect(x,y+4,16,1,'#2a2424'); for(let i=0;i<4;i++) b.line(x+i*4,y+5,x+i*4+3,y+8,'#38241c'); b.rect(x+7,y+2,2,1,'#dcd8bd'); }
  else { const H=A===2?8:7; for(let i=0;i<16;i++){ const e=(l&&i<2?2-i:0)+(r&&i>13?i-13:0), t=H-e*2-Math.floor(hash(wx*16+i>>1,3)*3); for(let k=0;k<t;k++) b.px(x+i,y+k+(k?0:0),k===0?M.t[2]:k<3?M.t[1]:k<5?M.r[3]:M.r[1]); }
    if(A===0) for(let i=0;i<3;i++){ const n=hash(wx*3+i,9)*13; for(let k=0;k<n;k++) b.px(x+3+i*5+Math.sin(k*.4+i),y+6+k,'#3f5a34'); }
    if(A===2) b.poly([[x+4,y+6],[x+9,y+6],[x+6,y+11+hash(wx)*6]],'#6fa9d6'); if(A===1&&hash(wx)>.4) b.rect(x+6,y+5,2,4+hash(wx,2)*6,M.t[1]); }
}

/* ============ ΦΟΝΤΑ (τρία επίπεδα βάθους ανά περιοχή) ============ */
const BGW = 512, BGH = 360;
const BGC = [
  ['#0d2427','#143538','#1f4c4a','#33695c','#5b8f70','#a8c98a'],
  ['#1c0b16','#33121f','#551f28','#813830','#b8623e','#f0ad62'],
  ['#0a1230','#122048','#1d3768','#30598c','#5a8fbb','#b4e2f0'],
  ['#160d0d','#2a1613','#48241a','#733a20','#a85c2a','#ef9f45'],
  ['#0d0b26','#1a1642','#2d2663','#4c4189','#7d6fb5','#d8c9f0'],
  ['#081a1e','#102c30','#1c464a','#31706c','#5fa294','#c8e0b8'],
  ['#07040a','#140a18','#271230','#451c44','#742c58','#d8607a'],
  ['#3a2a4a','#6a4460','#a86470','#dc9478','#f6c898','#fff0cc'],
  ['#04101e','#08203a','#0e3a58','#18607a','#3a9a9e','#b0f0d8'],
  ['#170d05','#331c07','#5e350b','#9a5c16','#d49430','#ffe08a']
];
const bgs = [];
function backdrops(A){
  if(bgs[A]) return bgs[A];
  const C5=BGC[A], sky=new Pix(BGW,BGH), far=new Pix(BGW,BGH), near=new Pix(BGW,BGH);
  const wr=(b)=>{ const q=b.px.bind(b); b.px=(x,y,c)=>q(((Math.round(x)%BGW)+BGW)%BGW,y,c); };
  wr(far); wr(near);
  const gx=A===4?330:256, gy=A===4?110:A===3?290:A===6?330:A===7?210:A===8?-20:A===10?120:170;
  for(let y=0;y<BGH;y++) for(let x=0;x<BGW;x++){
    const dx=Math.min(Math.abs(x-gx),BGW-Math.abs(x-gx)); let v=3.7-Math.hypot(dx*.8,(y-gy)*1.15)/62; if(A===4) v=v*.6+.6; if(A===7) v=3.9-Math.abs(y-gy)/72-dx/420; if(A===8) v=3.6-y/110+Math.max(0,Math.sin(x*TAU2*5+y*.012))*Math.max(0,1-y/250)*1.1-dx/500;
    v+=Math.sin(x*TAU2*3+y*.05)*.18; v=Math.max(0,Math.min(3.99,v)); const i=Math.floor(v); sky.d[y*BGW+x]=K(C5[Math.min(4,i+(v-i>bay(x,y)?1:0))]); }
  if(A===4){ for(let i=0;i<140;i++) sky.px(hash(i)*BGW,hash(i,2)*240,hash(i,3)>.7?'#ffffff':'#a99be0'); sky.ell(gx,gy,40,40,'#d8c9f0'); sky.ell(gx-3,gy-3,36,36,'#f6eeff'); for(const [x,y,r] of [[-14,-8,8],[10,6,11],[-4,18,6],[16,-16,5]]){ sky.ell(gx+x,gy+y,r,r,'#d8c9f0'); sky.ell(gx+x+1,gy+y+1,r-2,r-2,'#e6daf8'); } }
  if(A===10){ for(let i=0;i<190;i++) sky.px(hash(i,3)*BGW,hash(i,2)*BGH*.8,hash(i,4)>.72?'#ffffff':'#7a86b8'); /* ο κόσμος από τον οποίο έπεσες */ const X=256,Y=112; for(let y=-58;y<=58;y++) for(let x=-58;x<=58;x++){ const d=Math.hypot(x,y); if(d>58) continue; const q=hash((x+90)>>3,(y+90)>>3)*.5+hash((x+90)>>2,(y+90)>>2)*.3+Math.sin(x*.08+y*.05)*.3+Math.sin(y*.11-x*.03)*.25, L=(-x*.6-y*.7)/58+bay(x+64,y+64)*.4; let c=q>.55?(L>.35?'#8fcf7a':L>-.2?'#4f8a5a':'#24483e'):(L>.35?'#5fa8b8':L>-.2?'#2a6480':'#143048'); if(d>56) c=L>0?'#dff6ff':'#2a4a68'; if(L<-.25&&hash(x+200,y+200)>.985) c='#ffc84a'; sky.px(X+x,Y+y,c); } }
  if(AREAART[A]){ AREAART[A].back(sky,far,near,C5); return bgs[A]=[sky.done(),far.done(),near.done()]; }
  const cols=[[far,C5[2],C5[3],6,0],[near,C5[0],C5[1],4,40]];
  for(const [b,c,hi,n,o] of cols){ const near2=b===near;
    for(let i=0;i<n;i++){ const x=o+i*BGW/n+hash(i,A+o)*26, w=(near2?20:13)+hash(i,A)*10;
      if(A===0){ for(let y=0;y<BGH;y++){ const m=x+Math.sin(y*.018+i*2)*16, ww=w*(.6+Math.pow(Math.abs(y-170)/190,2)*1.7); b.rect(m-ww/2,y,ww,1,c); b.px(m-ww/2,y,hi); b.px(m-ww/2+1,y,hi); if(hash(y>>2,i)>.8) b.rect(m-ww*.1,y,4,1,hi); }
        for(let k=0;k<4;k++){ const vx=x+30+k*16; for(let y=0;y<60+hash(k,i)*130;y++) b.px(vx+Math.sin(y*.05+k)*4,y,c); } 
        for(let k=0;k<3;k++){ let a=x,yy=230+k*26; for(let q=0;q<46;q++) b.rect(a+q*(k&1?-1:1),yy+q*q*.03,3,4,c); } }
      if(A===10){ const Y=near2?236:196; for(let q=-70;q<70;q++){ const h=Math.sqrt(Math.max(0,1-(q/70)**2))*34+Math.sin(q*.09+i)*4; b.rect(x+q,Y+30-h+hash(i,o)*30,1,BGH,near2?C5[0]:C5[2]); b.rect(x+q,Y+30-h+hash(i,o)*30,1,2,near2?C5[2]:C5[4]); } if(near2){ /* καμάρα γάμου με κορδέλες */ const m=x+34, T0=122+hash(i,7)*24; for(const s of [-1,1]){ b.rect(m+s*30-3,T0,7,BGH,c); b.rect(m+s*30-3,T0,1,BGH,hi); } for(let a=0;a<=40;a++){ const A2=Math.PI*a/40, X=m+Math.cos(A2)*30, Y2=T0-Math.sin(A2)*30; b.ell(X,Y2,4,4,c); if(a%3===0){ b.ell(X,Y2-3,2.4,2.4,C5[3]); b.px(X,Y2-4,C5[4]); } } } for(let k=0;k<(near2?3:4);k++){ const vx=x+(near2?74:14)+k*19, L=30+hash(k*3+i,o)*(near2?130:110); for(let y=0;y<L;y+=1) b.px(vx,y,y%4?c:hi); b.rect(vx-5,L,11,7,near2?C5[1]:C5[3]); b.rect(vx-5,L,11,1,near2?C5[3]:C5[5]); b.line(vx-5,L,vx,L+4,near2?C5[0]:C5[2]); b.line(vx+5,L,vx,L+4,near2?C5[0]:C5[2]); } }
      if(A===1){ const s=BGW/n; b.rect(x-w/2,0,w,BGH,c); b.rect(x-w/2,0,2,BGH,hi); b.rect(x-w/2-4,186,w+8,6,c); b.rect(x-w/2-4,186,w+8,1,hi); b.rect(x-w/2-5,300,w+10,60,c);
        for(let q=0;q<s;q++){ const u=(q/s-.5)*2, top=186-Math.pow(1-Math.pow(Math.abs(u),1.6),.6)*92; b.rect(x+q,0,1,top,c); b.px(x+q,top,hi); b.px(x+q,top-1,hi); }
        if(!near2){ const m=x+s/2; b.rect(m-1,96,2,40,hi); b.rect(m-14,136,29,3,hi); for(let k=-2;k<3;k++){ b.rect(m+k*6,129,2,7,'#ecc888'); b.rect(m+k*6,126,2,3,'#fff3cf'); } } }
      if(A===2){ for(let k=0;k<5;k++){ const sx=x+k*BGW/n/5, L=40+hash(i*5+k,A+o)*(near2?150:120), ww=8+hash(k,i)*14; b.poly([[sx-ww,-1],[sx+ww,-1],[sx,L]],c); b.line(sx-ww+2,0,sx-1,L-4,hi); const H=30+hash(i*7+k,o)*90; b.poly([[sx+10-ww,BGH],[sx+10,BGH-60-H],[sx+10+ww,BGH]],c); b.line(sx+10,BGH-58-H,sx+4,BGH,hi); } }
      if(A===3){ const top=60+hash(i,o)*70; if(near2){ b.rect(x,0,8,BGH,c); b.rect(x+1,0,1,BGH,hi); for(let y=20;y<BGH;y+=54){ b.rect(x-3,y,14,5,c); b.rect(x-3,y,14,1,hi); } b.rect(x-60,top,130,7,c); b.rect(x-60,top,130,1,hi); gear(b,x+62,220+hash(i)*60,34,c,hi); }
        else { b.poly([[x-22,BGH],[x-14,top],[x+14,top],[x+22,BGH]],c); b.rect(x-17,top-6,34,8,c); b.rect(x-17,top-6,34,1,hi); for(let y=top+24;y<BGH;y+=26) for(const q of [-6,3]) if(hash(y,i+q)>.4){ b.rect(x+q,y,4,7,'#ef9f45'); b.rect(x+q,y,4,2,'#ffe0a0'); } gear(b,x+46,250,26,c,hi); } }
      if(A===4){ const top=(near2?210:170)+hash(i,o)*60; for(let q=-60;q<60;q++){ const h=Math.abs(q)*.5+hash(q>>3,i)*8; b.rect(x+q,top+50+h,1,BGH,c); b.px(x+q,top+50+h,hi); }
        b.rect(x-w/2,top-20,w,120,c); b.poly([[x-w/2-3,top-20],[x,top-70],[x+w/2+3,top-20]],c); b.line(x,top-70,x-w/2-3,top-20,hi); b.rect(x-w/2,top-20,1,90,hi); b.rect(x-1,top-4,3,8,near2?'#4c4189':'#f0ad62');
        for(let k=0;k<3;k++) b.ell(x+60+k*14,150+hash(i,k)*50,22-k*4,4,near2?C5[1]:C5[3]); }
      if(A===5){ const s=BGW/n; b.rect(x-w/2,0,w,BGH,c); b.rect(x-w/2,0,2,BGH,hi); for(let y=6;y<BGH;y+=near2?40:30){ b.rect(x,y,s,3,c); b.rect(x,y,s,1,hi); let q=x+w/2+1; while(q<x+s-w/2-3){ const bw=3+Math.floor(hash(q|0,y)*4), bh=(near2?30:21)-Math.floor(hash(y,q|0)*10); if(hash(q|0,y+7)>.22){ b.rect(q,y-bh,bw,bh,c); b.rect(q,y-bh,1,bh,hi); if(!near2&&hash(q|0,y+3)>.9) b.rect(q+1,y-bh+3,bw-1,2,'#c99a3a'); } q+=bw+1; } } }
      if(A===9){ const s=near2?30:19; for(let r=0;r<(near2?6:9);r++) for(let q=0;q<(near2?3:4);q++){ if(hash(r*7+q,i+o)<(near2?.5:.34)) continue; const X=x+q*s*1.74+((r&1)?s*.87:0), Y=(near2?20:10)+r*s*1.5+hash(i,o)*20, H=(R,cc)=>b.poly([[X,Y-R],[X+R*.87,Y-R*.5],[X+R*.87,Y+R*.5],[X,Y+R],[X-R*.87,Y+R*.5],[X-R*.87,Y-R*.5]],cc); H(s,hi); H(s-2,c); if(hash(r,q+i*5+o)>.5) H(s*.62,near2?C5[0]:hash(q,r+i)>.62?C5[4]:C5[1]); }
        for(let k=0;k<3;k++){ const vx=x+20+k*34, L=40+hash(k,i+o)*(near2?150:90); for(let y=0;y<L;y++) b.rect(vx-(y>L-7?3:1),y,y>L-7?6:3,1,y>L-4?hi:c); } }
      if(A===7){ const Y=near2?232:170; for(let q=-70;q<70;q++){ const h=Math.sqrt(Math.max(0,1-(q/70)**2))*26+Math.sin(q*.16+i)*5; b.rect(x+q,Y+34-h+hash(i,o)*26,1,h+BGH,near2?C5[1]:C5[3]); b.rect(x+q,Y+34-h+hash(i,o)*26,1,2,near2?C5[2]:C5[4]); }
        if(i%2===0){ const sx=x+30, sy=(near2?205:128)+hash(i,5)*30, W=near2?64:42; b.poly([[sx-W,sy-10],[sx+W,sy-14],[sx+W*.72,sy+14],[sx-W*.66,sy+14]],c); b.line(sx-W,sy-10,sx+W,sy-14,hi); for(const [mx,mh] of [[-W*.35,W*1.5],[W*.3,W*1.2]]){ b.rect(sx+mx-1,sy-mh,3,mh,c); b.line(sx+mx-W*.32,sy-mh*.8,sx+mx+W*.32,sy-mh*.84,c,2); b.poly([[sx+mx-W*.3,sy-mh*.78],[sx+mx+W*.3,sy-mh*.82],[sx+mx+W*.22,sy-mh*.36],[sx+mx,sy-mh*.5],[sx+mx-W*.24,sy-mh*.3]],near2?C5[1]:C5[3]); } b.line(sx+W,sy-14,sx+W*1.4,sy-30,c,2); } }
      if(A===8){ for(let y=0;y<BGH;y++){ const ww=w*(.8+Math.pow(y/BGH,2)*2.4)+Math.sin(y*.07+i*2)*5, m=x+Math.sin(y*.02+i)*8; if(y>(near2?150:90)+hash(i,3)*80){ b.rect(m-ww/2,y,ww,1,c); b.px(m-ww/2,y,hi); } } for(let k=0;k<(near2?3:5);k++){ const vx=x+26+k*15, H=90+hash(i*3+k,A)*170; for(let y=0;y<H;y++){ const q=vx+Math.sin(y*.045+k+i)*6; b.rect(q,BGH-y,near2?3:2,1,c); if(y%11===4) b.rect(q+(y%22===4?2:-5),BGH-y,5,2,c); } } }
      if(A===6){ for(let y=0;y<BGH;y++){ const m=x+Math.sin(y*.026+i*2.4)*22+Math.sin(y*.07+i)*5, ww=w*(.35+.65*Math.abs(Math.sin(y*.012+i))); b.rect(m-ww/2,y,ww,1,c); b.px(m-ww/2,y,hi); if(y%23===i%23&&!near2) b.rect(m+ww/2,y,8+hash(y,i)*18,2,c); }
        if(!near2) for(let k=0;k<3;k++){ const ex=x+26+k*21, ey=60+hash(i,k+5)*230; b.ell(ex,ey,6,3.4,'#d8607a'); b.ell(ex,ey,2,3,'#140a18'); b.rect(ex-6,ey-4,13,1,c); } }
    } }
  return bgs[A]=[sky.done(),far.done(),near.done()];
}
const TAU2=Math.PI*2/BGW;
function gear(b,cx,cy,r,c,hi){ for(let y=-r-5;y<=r+5;y++) for(let x=-r-5;x<=r+5;x++){ const d=Math.hypot(x,y), a=Math.atan2(y,x), R=r+(Math.cos(a*10)>.1?5:0); if(d<R&&d>r*.66||d<r*.26||d<r&&Math.abs(Math.sin(a*2))<.13) b.px(cx+x,cy+y,d>R-1.5&&y<0?hi:c); } }

/* ============ ΑΝΤΙΚΕΙΜΕΝΑ ============ */
const cache = new Map();
function sprite(name,w,h,ox,oy,paint){ let c=cache.get(name); if(!c){ const b=new Pix(w,h,ox,oy); paint(b); b.outline(); c=b.done(); cache.set(name,c); } return c; }
const benchArt = lit => sprite('bench'+lit,72,56,36,52,b => {
  b.rect(-16,-10,32,3,'#a0623c'); b.rect(-16,-10,32,1,'#d99a5e'); b.rect(-15,-20,30,3,'#a0623c'); b.rect(-15,-20,30,1,'#d99a5e'); for(const x of [-14,-1,12]){ b.rect(x,-20,2,20,'#6a3a2c'); } b.rect(-16,-2,4,2,'#6a3a2c'); b.rect(11,-2,4,2,'#6a3a2c');
  b.rect(24,-42,2,42,'#4b4f55'); b.rect(21,-2,8,2,'#8b8f86'); b.line(25,-43,19,-45,'#4b4f55'); b.rect(18,-45,2,4,'#4b4f55'); b.rect(15,-41,8,2,'#8b8f86'); b.rect(16,-39,6,8,lit?'#ffc84a':'#4a3a30'); if(lit) b.rect(18,-37,2,4,'#ffffff'); b.rect(15,-31,8,2,'#8b8f86');
});
const leverArt = on => sprite('lever'+on,32,32,16,28,b => { b.rect(-7,-4,14,4,'#8b8f86'); b.rect(-7,-4,14,1,'#dcd8bd'); b.rect(-3,-7,6,3,'#5a5f62'); b.line(0,-6,on?9:-9,-18,'#a0623c',2); b.ell(on?9:-9,-19,3,3,on?'#7fe0b8':'#d8322f'); b.px(on?8:-10,-20,'#ffffff'); });
const heartArt = () => sprite('heart',20,24,10,16,b => { flame(b,0,0,true); });
function flame(b,x,y,on,s=1){ const p=[[x,y-8],[x+3,y-3],[x+5,y+1],[x+3,y+5],[x-3,y+5],[x-5,y+1],[x-3,y-3]]; b.poly(p,on?'#ff8a3c':'#2a2430'); if(on){ b.poly([[x,y-4],[x+3,y+1],[x+2,y+5],[x-2,y+5],[x-3,y+1]],'#ffc84a'); b.rect(x-1,y+1,2,3,'#ffffff'); } }
const flameArt = on => sprite('flame'+on,14,18,7,10,b => flame(b,0,0,on));
const emberArt = f => sprite('ember'+f,28,34,14,20,b => { const w=[0,1,0,-1][f]; b.poly([[w*2,-13],[4,-6],[7,1],[4,8],[-4,8],[-7,1],[-4,-5+w]],'#d8322f'); b.poly([[w,-7],[3,-1],[4,3],[2,7],[-2,7],[-4,3],[-3,-1]],'#ff8a3c'); b.poly([[0,-2],[2,2],[1,6],[-1,6],[-2,2]],'#fff0a8'); b.rect(-3,1,2,2,'#140c14'); b.rect(2,1,2,2,'#140c14'); });
const wingArt = f => sprite('wing'+f,64,40,32,24,b => { const a=[0,4,7,3][f]; for(const s of [-1,1]) for(let i=0;i<4;i++){ const L=20-i*4, e=-10-a+i*5; b.line(s*4,i*2-2,s*(4+L*.6),e-2,i%2?'#a9e6dc':'#e9fff8',2); b.line(s*(4+L*.6),e-2,s*(4+L),e+3+i,i%2?'#a9e6dc':'#e9fff8',2); } b.poly([[0,-8],[5,0],[0,9],[-5,0]],'#4fc4b0'); b.poly([[0,-6],[3,-1],[0,2],[-2,-1]],'#ffffff'); });
const dashArt = f => sprite('dash'+f,48,28,24,14,b => { for(let i=0;i<3;i++){ const L=[14,18,11][(i+f)%3]; b.rect(-L,-4+i*4,L,2,'#6f9f45'); b.rect(-L+4,-4+i*4,L-4,1,'#b4d765'); } b.poly([[-2,-8],[11,0],[-2,8],[2,0]],'#6f9f45'); b.poly([[0,-6],[9,0],[2,0]],'#b4d765'); b.rect(4,-1,3,1,'#ffffff'); });
const endArt = () => sprite('end',80,96,40,92,b => { b.rect(-22,-6,44,6,'#6b5fa8'); b.rect(-22,-6,44,1,'#ffffff'); b.rect(-16,-12,32,6,'#8a80c0'); b.rect(-16,-12,32,1,'#ffffff'); for(let y=-82;y<-12;y++){ const w=6+(y+82)*.05; b.rect(-w,y,w*2,1,'#8a80c0'); b.rect(-w,y,2,1,'#d8c9f0'); b.rect(w-3,y,3,1,'#453b7c'); } for(let y=-24;y<=24;y++) for(let x=-24;x<=24;x++) if(x*x+y*y<400&&(x-8)**2+(y+3)**2>270) b.px(x+4,y-64,x<-13?'#ffffff':'#ffe08a'); });
const gateArt = h => sprite('gate'+h,20,h*16+4,2,2,b => { for(let i=0;i<3;i++){ b.rect(1+i*5,0,3,h*16,'#75706a'); b.rect(1+i*5,0,1,h*16,'#dcd8bd'); } for(let y=6;y<h*16;y+=20){ b.rect(0,y,16,4,'#5a3826'); b.rect(0,y,16,1,'#b8642f'); b.rect(7,y+1,2,2,'#ffc27a'); } });
const globArt = () => sprite('glob',14,14,7,7,b => { b.ell(0,0,4,4,'#ff8a3c'); b.ell(-1,-1,2,2,'#fff0a8'); });
function waveArt(f){ return sprite('wave'+f,36,32,18,28,b => { for(let i=0;i<4;i++){ const h=[8,18,24,14][i]+((f+i)%2)*4, x=-12+i*7; b.poly([[x-5,0],[x+2,-h],[x+5,0]],i>1?'#ffc84a':'#ff8a3c'); b.poly([[x-2,0],[x+2,-h*.6],[x+3,0]],'#fff0a8'); } }); }

/* φως με κουκκίδες (dither). Οι ακτίνες πάνε με σκαλοπάτια: ένα φως που μεγαλώνει σιγά σιγά δεν φτιάχνει καινούργια ζωγραφιά σε κάθε καρέ */
const lampR = r => r<20?Math.max(2,Math.round(r)):r<40?Math.round(r/2)*2:Math.round(r/4)*4, stampK = new WeakMap();
function lightStamp(r,rgb){ let m = stampK.get(rgb); if(!m) stampK.set(rgb,m = new Map()); let c = m.get(r); if(c) return c; const k = 'L'+r+rgb; c = cache.get(k); if(c){ m.set(r,c); return c; }
  const n = r*2, g = (c = mk(n,n)).getContext('2d'), im = g.createImageData(n,n), d = new Uint32Array(im.data.buffer), C = (rgb[2]<<16|rgb[1]<<8|rgb[0])>>>0, A = [0,1,2,3,4,5,6].map(i => ((Math.round(Math.min(1,i/5*1.25)*255)<<24)|C)>>>0);
  for(let y=0;y<n;y++){ const Y = (y-r+.5)**2; for(let x=0;x<n;x++){ const X = x-r+.5, q = X*X+Y; if(q>=r*r) continue; const v = (1-Math.sqrt(q)/r)*5, i = v|0; d[y*n+x] = A[i+(v-i>BAYER[(x&3)+(y&3)*4]?1:0)]; } }
  g.putImageData(im,0,0); cache.set(k,c); m.set(r,c); return c; }

