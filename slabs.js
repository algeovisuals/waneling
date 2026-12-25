/* ============ ΠΛΑΤΦΟΡΜΕΣ ΜΕ ΟΓΚΟ ============ κάθε πλατφόρμα ζωγραφίζεται ολόκληρη, όχι πλακίδιο πλακίδιο. Το πάτημα μένει στο ίδιο ύψος */
const SLAB = {}, SOX = 24, SOY = 52, slabMap = new Map();
/* πόσο χώρο έχει από κάτω, σε πίξελ, ώστε να μένει πάντα άνοιγμα για τον ήρωα */
function slabRoom(x,y,L){ let d = 1; for(;d<9;d++){ let hit = false; for(let i=0;i<L;i++){ const v = at(x+i,y+d); if(v){ hit = true; break; } } if(hit) break; } return Math.max(9,d*TS-46); }
function slabOf(x,y){ let a = x; while(at(a-1,y)===2) a--; let e = x; while(at(e+1,y)===2) e++; const L = e-a+1, A = areaAt((a+e)>>1,y-1); return {x:a,y,L,A,wl:solid(at(a-1,y)),wr:solid(at(e+1,y)),seed:a*7+y*13,room:slabRoom(a,y,L)}; }
/* κρατάει μόνο τα πίξελ που χρειάζονται, και μόνο τις κοντινές */
function slabArt(s){ const k = s.x+'_'+s.y; let q = slabMap.get(k); if(q){ slabMap.delete(k); slabMap.set(k,q); return q; } while(slabMap.size>70) slabMap.delete(slabMap.keys().next().value);
  const W = s.L*TS, w = W+SOX*2, h = SOY+104, b = new Pix(w,h,SOX,SOY); SLAB[s.A](b,s,W,(i,n=0) => hash(s.seed+i*3,n+11)); b.outline(); let y0 = h, y1 = 0; for(let y=0;y<h;y++) for(let x=0;x<w;x++) if(b.d[y*w+x]){ y0 = Math.min(y0,y); y1 = y; break; } q = {d:b.d.slice(y0*w,(y1+1)*w),w,h:y1-y0+1,ox:SOX,oy:SOY-y0}; slabMap.set(k,q); return q; }
/* κάτω περίγραμμα: ασύμμετρο, με σκαλοπάτια σαν σπασμένη πέτρα. D(x) βάθος */
function belly(s,W,R,max,min=6){ const pk = s.wl&&!s.wr?0:s.wr&&!s.wl?1:s.wl&&s.wr?.5:R(1)<.5?.2+R(2)*.16:.64+R(2)*.18, D = Math.min(s.room,max*(.72+R(3)*.4)), p2 = pk<.5?pk+.3+R(4)*.12:pk-.3-R(4)*.12, n = Math.max(5,Math.round(W/9)), P = [];
  for(let i=0;i<=n;i++){ const u = i/n, bell = (c,w) => Math.exp(-(((u-c)/w)**2)), e = Math.min(1,(s.wl?1:u*5+.12),(s.wr?1:(1-u)*5+.12)); let d = min+(D-min)*Math.max(bell(pk,.2+R(5)*.06),.52*bell(p2,.15)); d = d*e*(.86+R(20+i)*.28)+(i&1?R(30+i)*3:0); P.push([u*W,Math.max(3,Math.min(s.room,d))]); } return P; }
const depthAt = (P,x) => { for(let i=0;i<P.length-1;i++) if(x<=P[i+1][0]) { const [a,c] = P[i], [e,f] = P[i+1]; return c+(f-c)*(x-a)/(e-a||1); } return P[P.length-1][1]; };
/* γεμίζει τον όγκο: φως πάνω και αριστερά, ραγισμένες πέτρες, σκοτάδι προς τα κάτω */
function mass(b,W,P,RP,o={}){ const cw = o.cw||13, ch = o.ch||10, sd = o.seed||0, r = RP.map(K), n = r.length-1; for(let x=-1;x<=W;x++){ const D = Math.round(depthAt(P,Math.max(0,Math.min(W,x)))), Dl = depthAt(P,Math.max(0,x-3)), Dr = depthAt(P,Math.min(W,x+3)), sl = (Dr-Dl)/6; for(let y=0;y<D;y++){
  let m1 = 99, m2 = 99, id = 0, ex = 0, ey = 0; const px = (x+sd*17)/cw, py = (y+sd*5)/ch; for(let j=-1;j<2;j++) for(let i=-1;i<2;i++){ const ix = Math.floor(px)+i, iy = Math.floor(py)+j, qx = ix+hash(ix,iy)*.9, qy = iy+hash(iy+99,ix)*.9, e = Math.hypot(qx-px,(qy-py)*1.05); if(e<m1){ m2 = m1; m1 = e; id = hash(ix+7,iy); ex = px-qx; ey = py-qy; } else if(e<m2) m2 = e; }
  const u = y/Math.max(12,D), edge = D-y; let v = .74-u*.5+(id-.5)*.2-ex*.16-ey*.3; if(sl>.2) v += .1; else if(sl<-.2) v -= .1; if(m2-m1<.1) v -= .3; else if(m2-m1<.22&&ey<0) v += .14; if(edge<3) v -= .12; if(x<1) v += .12; if(x>W-3) v -= .12;
  const f = Math.max(0,Math.min(.999,v))*(n+1), i = Math.min(n,f|0), q = f-i; b.px(x,y,'#000001'); b.d[(y+b.oy)*b.w+x+b.ox] = r[Math.min(n,i+(q>.8&&(x+y)&1?1:0))]; } } }

/* --- ROOTDEN: κομμάτι γης που κόπηκε. Χορτάρι που ξεχειλίζει, ρίζες που κρέμονται, πέτρες που πέφτουν --- */
const EARTH = ['#0c191b','#122426','#1b3533','#284b44','#3a6757','#558470'];
SLAB[0] = (b,s,W,R) => { const P = belly(s,W,R,46); 
  for(let i=0;i<Math.round(W/11);i++){ const x = 4+R(40+i)*(W-8), y0 = depthAt(P,x)-3, l = 7+R(60+i)*24*(y0>18?1.2:.8), k = R(80+i)*6; tube(b,[[x,y0],[x+Math.sin(k)*4,y0+l*.5],[x+Math.sin(k+1.7)*6,y0+l]],u => 1.5*(1-u*.75),['#0e1a18','#1c2f26','#35503a','#56744a'],null,-.05); }
  mass(b,W,P,EARTH,{seed:s.seed%19});
  /* χοντρή ρίζα που αγκαλιάζει τον βράχο */
  { const x0 = W*(.3+R(6)*.4), d = depthAt(P,x0), q = R(7)<.5?1:-1; if(d>14) tube(b,[[x0-q*13,1],[x0-q*6,d*.35],[x0+q*3,d*.62],[x0+q*5,d+2],[x0+q*2,d+13]],u => 2.8*(1-u*.62),['#1a1512','#33261c','#55402a','#7d6240','#a58858'],null,.04); }
  /* χορτάρι: κρέμεται στις άκρες, σηκώνεται λίγο πάνω από το πάτημα */
  for(let x=-2;x<W+2;x++){ const e = x<3?3-x:x>W-4?x-W+4:0, h = 4+Math.floor(hash(s.seed+x>>1,3)*4+(hash(s.seed+(x>>2),7)>.7?5:0)+e*1.2); for(let y=0;y<h;y++) b.px(x,y,y===0?'#b4d765':y<h*.45?'#6f9f45':y<h-1?'#3f6f3a':'#274d30'); }
  for(let i=0;i<W/6;i++){ const x = R(100+i)*W, h = 2+R(130+i)*4; b.line(x,0,x+(R(150+i)-.5)*3,-h,R(170+i)>.5?'#6f9f45':'#b4d765'); }
  if(R(8)>.45){ const x = W*(R(9)>.5?.1:.88), y = 9; for(const [dx,dy,r] of [[0,0,4],[5,4,3]]){ b.ell(x+dx,y+dy,r,1.6,'#d8703a'); b.rect(x+dx-r+1,y+dy-1,r,1,'#ffd9a0'); b.rect(x+dx-r+1,y+dy+2,r*2-1,1,'#7a3a2a'); } } };

/* --- TEMPLE OF TAPERS: κομμάτι από γείσο. Κερί που έλιωσε πάνω του, στήριγμα στη μία πλευρά, σπασμένο από την άλλη --- */
const STON = ['#1c0c13','#3a1a22','#5c2c32','#80443e','#a96a50','#d29a70'], WAXR = ['#8a5a3a','#b98a55','#ecc888','#fff3cf'];
SLAB[1] = (b,s,W,R) => { const q = s.wr&&!s.wl?1:s.wl&&!s.wr?0:hash(s.x,s.y*5+3)<.5?0:1, F = x => q?W-1-x:x, r = STON.map(K), put = (x,y,v) => { const X = F(x); b.px(X,y,'#000001'); if(X+b.ox>=0&&X+b.ox<b.w) b.d[(y+b.oy)*b.w+X+b.ox] = r[Math.max(0,Math.min(5,Math.round(v)))]; }, br = Math.max(1,.3+R(2)*.12)*W*.99, broke = W-10-R(3)*W*.16, H = Math.min(s.room,44+R(4)*12), Bw = Math.min(W*.6,44+R(5)*18);
  /* γείσο: τρεις ζώνες, η κάτω πιο μέσα. Στη σπασμένη άκρη κόβεται λοξά */
  const cut = y => y<6?W:Math.round(broke-(y-6)*.9+hash(s.seed+(y>>1),5)*5-2);
  for(let y=0;y<18;y++){ const x0 = y<8?0:y<13?3:6; for(let x=x0;x<cut(y);x++){ let v = y<8?(y===2?5:y===7?1:4-(y>5?1:0)):y<13?(y===8?1:y===12?1:3):(y===13?1:y===17?0:2.4); if(y>=8&&y<13){ const m = (x+(s.seed&3))%8; if(m<2) v = 1; else if(m===2) v = 4; } if(y>=13&&(x-6)%23===0) v = 0; if(x===x0) v += q?-1:1; if(x>cut(y)-3&&y>=6) v = hash(x,y+s.seed)>.4?1:3; if(hash(x>>1,(y>>1)+s.seed)>.93) v -= 1; put(x,y,v); } }
  /* στήριγμα: καμπύλη κονσόλα με έλικα */
  if(H>24){ for(let y=18;y<H;y++){ const u = (y-18)/(H-18), w = Bw*(1-u)**.62*(1-.16*Math.sin(u*3.14))+3; for(let x=6;x<6+w;x++){ const e = 6+w-x; let v = 3-u*1.4; if(e<2) v = 1; else if(e<4) v = 4.4-u; else if(e<5) v = 1; if(x<8) v = q?1:4; if(((y-18)%9)===8) v -= 1.4; put(x,y,v); } }
    const cx = 6+Bw*.52, cy = 26; if(Bw>24) for(let a=0;a<9.4;a+=.12){ const rr = 6.4-a*.62; put(Math.round(cx+Math.cos(a)*rr),Math.round(cy+Math.sin(a)*rr),a>4.5?4.5:5); put(Math.round(cx+Math.cos(a)*rr)+1,Math.round(cy+Math.sin(a)*rr)+1,.6); } }
  /* κομμάτια που λείπουν: μικρές πέτρες κάτω από το σπάσιμο */
  for(let i=0;i<3;i++){ const x = broke+2+i*4, y = 11+i*6+R(40+i)*4; if(y<s.room){ b.poly([[F(x)-2,y],[F(x)+1,y-2],[F(x)+3,y+1],[F(x),y+3]],STON[3]); b.px(F(x),y-1,STON[5]); } }
  /* κερί: παχύ πάνω, σταγόνες που κρέμονται άνισα */
  for(let x=-1;x<=W;x++){ const c = Math.floor((x+s.seed%7)/5), w = ((x+s.seed%7)%5+5)%5, big = hash(c+s.seed,2), L = 3+(big>.72?6+hash(c,4+s.seed)*17:big>.4?3+hash(c,9)*4:1), h = Math.round(L-(w===0||w===4?3:0)); for(let y=0;y<Math.max(3,h);y++) b.px(x,y,y===0?WAXR[3]:w===4||y===h-1?WAXR[1]:w===1&&y>1?WAXR[3]:WAXR[2]); }
  for(let i=0;i<4;i++){ const x = F(5+i*5), h = 5+R(60+i)*9|0; b.rect(x,-h,4,h,WAXR[2]); b.rect(x,-h,1,h,WAXR[3]); b.rect(x+3,-h,1,h,WAXR[1]); b.rect(x+1,-h-2,1,2,'#2a1a14'); if(i!==2){ b.rect(x+1,-h-5,2,3,'#ff8a3c'); b.px(x+1,-h-4,'#fff0a8'); b.px(x+1,-h-6,'#ffc84a'); } } };

/* --- RUSTWORKS: κομμάτι από γερανογέφυρα. Δοκός με ζευκτό, μοτέρ στη μία άκρη, αλυσίδα και γάντζος στην άλλη --- */
const IRON = ['#0f0b0b','#1f1716','#38302e','#5a5452','#8b8680','#c4c0b0'], RUST = ['#1a0c08','#3a1a10','#6a3018','#a0501e','#d07a30'];
SLAB[3] = (b,s,W,R) => { const q = s.wr&&!s.wl?1:s.wl&&!s.wr?0:hash(s.x,s.y*5+3)<.5?0:1, F = (x,w=1) => q?W-x-w:x, rc = (x,y,w,h,c) => b.rect(Math.round(F(x,w)),y,Math.round(w),h,c), H = Math.min(s.room,19);
  /* ζευκτό */
  if(H>12){ b.rect(1,H-4,W-2,4,IRON[2]); b.rect(1,H-4,W-2,1,IRON[4]); b.rect(1,H-1,W-2,1,IRON[0]); const n = Math.max(2,Math.round(W/18)), w = W/n; for(let i=0;i<n;i++){ const x = i*w, up = i&1; b.line(x+1,up?6:H-5,x+w-2,up?H-5:6,IRON[1],3); b.line(x+1,up?6:H-5,x+w-2,up?H-5:6,RUST[3],1); } for(let i=0;i<=n;i++){ const x = Math.min(W-5,Math.max(1,i*w-2)); b.rect(x,5,4,H-6,IRON[2]); b.rect(x,5,1,H-6,IRON[4]); b.rect(x+3,5,1,H-6,IRON[0]); b.px(x+1,H-3,IRON[5]); } }
  /* κατάστρωμα */
  b.rect(0,0,W,7,IRON[3]); b.rect(0,0,W,1,IRON[5]); b.rect(0,1,W,1,IRON[4]); b.rect(0,5,W,2,IRON[1]); for(let x=0;x<W;x++){ if((x+2)%16===0) b.rect(x,1,1,5,IRON[1]); if((x+2)%16===4||(x+2)%16===12){ b.rect(x,3,2,1,IRON[5]); b.px(x+1,4,IRON[1]); } if(hash(s.seed+(x>>1),4)>.7){ const h = 2+hash(x>>1,8+s.seed)*8; for(let y=5;y<5+h;y++) if(y<7||hash(x,y)>.3) b.px(x,y,RUST[y<7?3:2]); } }
  /* μοτέρ: κουτί, μισό γρανάζι, σωλήνας */
  const D = Math.min(s.room,34+R(3)*12), mw = Math.min(W*.44,30+R(4)*8), mx = 5+R(5)*5; if(D>22){ const gx = F(mx+mw+1), gy = Math.min(D-9,20), gr = Math.min(12,D-gy); for(let y=-gr;y<=gr;y++) for(let x=-gr;x<=gr;x++){ const d = Math.hypot(x,y), a = Math.atan2(y,x), tooth = Math.cos(a*9)>.05?gr:gr-3; if(d>tooth||gy+y<8) continue; b.px(gx+x,gy+y,d<2.5?IRON[0]:d<4.5?IRON[4]:d>tooth-1.2?(y<0?RUST[4]:RUST[1]):d<gr-4&&Math.abs(Math.sin(a*2))>.45?IRON[1]:x+y<0?RUST[3]:RUST[2]); }
    rc(mx,7,mw,D-9,IRON[2]); rc(mx,7,mw,1,IRON[0]); rc(mx,8,mw,1,IRON[4]); rc(mx,D-3,mw,2,IRON[0]); b.rect(F(mx,mw),8,1,D-11,IRON[4]); b.rect(F(mx,mw)+mw-1|0,8,1,D-11,IRON[0]); for(let y=12;y<D-6;y+=4){ rc(mx+4,y,mw*.42,2,IRON[0]); rc(mx+4,y+2,mw*.42,1,IRON[3]); } for(const [x,y] of [[2,10],[mw-4,10],[2,D-6],[mw-4,D-6]]){ rc(mx+x,y,2,2,IRON[4]); } { const lx = F(mx+mw*.74,4), ly = 15; b.rect(lx-1,ly-1,6,6,IRON[0]); b.rect(lx,ly,4,4,'#ef9f45'); b.rect(lx,ly,2,2,'#ffe0a0'); } rc(mx+mw*.2,D-2,5,Math.min(9,s.room-D+4),RUST[2]); rc(mx+mw*.2,D-2,1,Math.min(9,s.room-D+4),RUST[4]); for(let i=0;i<5;i++) b.rect(F(mx+3+i*mw*.18),9+R(20+i)*3,1,4+R(30+i)*12,RUST[2]); }
  /* αλυσίδα */
  const L = Math.min(s.room-2,26+R(6)*26), cx = F(W-12-R(7)*10); if(L>16){ for(let y=H-1,i=0;y<L-7;y+=3,i++){ if(i&1){ b.rect(cx,y,1,4,IRON[4]); } else { b.rect(cx-1,y,3,4,IRON[3]); b.rect(cx,y+1,1,2,IRON[0]); b.px(cx-1,y,IRON[5]); } } b.rect(cx-2,L-7,5,3,RUST[3]); b.rect(cx-2,L-7,5,1,RUST[4]); for(let a=-.4;a<3.9;a+=.2){ const x = cx+Math.cos(a)*4, y = L-1+Math.sin(a)*4; b.rect(x,y,2,2,IRON[a<1.4?3:4]); } } };

/* πέτρα με αρμούς, για χτιστά κομμάτια */
function bricks(b,W,P,RP,bw,bh,sd=0,k=.72){ const r = RP.map(K), n = r.length; for(let x=0;x<W;x++){ const D = Math.round(depthAt(P,x)); for(let y=0;y<D;y++){ const row = Math.floor(y/bh), X = x+(row&1)*(bw>>1)+sd, c = Math.floor(X/bw), bx = X-c*bw, by = y%bh, u = y/Math.max(12,D); let v = k-u*.42+(hash(c,row+sd)-.5)*.22; if(by===bh-1||bx===bw-1) v -= .34; else if(by===0||bx===0) v += .14; if(D-y<3) v -= .12; if(x<1) v += .1; if(x>W-3) v -= .1; const f = Math.max(0,Math.min(.999,v))*n, i = f|0; b.px(x,y,'#000001'); b.d[(y+b.oy)*b.w+x+b.ox] = r[Math.min(n-1,i+(f-i>.8&&(x+y)&1?1:0))]; } } }
/* κρόσσι που κρέμεται: μικρά νήματα από το κάτω μέρος */
const strands = (b,P,W,R,n,len,RP,w=1.4,k0=0) => { for(let i=0;i<n;i++){ const x = 3+R(40+i,k0)*(W-6), y0 = depthAt(P,x)-3, l = len*(.35+R(60+i,k0)), q = R(80+i,k0)*6; tube(b,[[x,y0],[x+Math.sin(q)*4,y0+l*.5],[x+Math.sin(q+1.7)*6,y0+l]],u => w*(1-u*.75),RP,null,0); } };
const loose = (b,s,P,W,R,RP,n=3) => { for(let i=0;i<n;i++){ const x = 6+R(200+i)*(W-12), y = depthAt(P,x)+5+R(210+i)*9, r = 1.6+R(220+i)*2.6; if(y+r<s.room+12) b.poly([[x-r,y],[x-r*.2,y-r],[x+r,y-r*.3],[x+r*.5,y+r],[x-r*.5,y+r*.8]],RP[3]), b.px(x-r*.3,y-r*.5,RP[5]), b.px(x+r*.4,y+r*.5,RP[1]); } };

/* --- THE FROZEN CISTERN: ογκόπαγος. Χιόνι από πάνω, κρύσταλλοι από κάτω, περισσότεροι στη μία πλευρά --- */
const ICEB = ['#12224a','#1f3a70','#30609c','#5490c4','#8cc4e8','#d2f0ff'];
SLAB[2] = (b,s,W,R) => { const P = belly(s,W,R,42,7), sd = R(1)<.5?.28:.72; for(let i=0;i<Math.round(W/7);i++){ const u = R(40+i), x = 4+u*(W-8), near_ = Math.exp(-(((x/W-sd)/.26)**2)), L = Math.min(s.room+8-depthAt(P,x),6+R(60+i)*8+near_*20); if(L>4) for(let y=0;y<L;y++){ const w = (1-y/L)*(1.6+near_*1.8), Y = depthAt(P,x)-3+y; b.rect(x-w,Y,w*2+1,1,ICEB[3]); b.px(x-w,Y,ICEB[5]); b.px(x+w,Y,ICEB[2]); } }
  mass(b,W,P,ICEB,{cw:19,ch:16,seed:s.seed%23}); for(let i=0;i<W/15;i++){ const x = 6+R(90+i)*(W-12), y = 8+R(95+i)*Math.max(2,depthAt(P,x)-14); b.line(x,y,x-4,y+7,'#eafaff'); b.px(x+1,y-1,'#ffffff'); }
  for(let x=-2;x<W+2;x++){ const e = x<3?3-x:x>W-4?x-W+4:0, h = 4+Math.round(Math.sin((x+s.seed)*.21)*1.6+Math.sin((x+s.seed)*.077)*2.4+e*.7), up = x>3&&x<W-4?Math.max(0,Math.round(Math.sin((x+s.seed)*.13)*1.3)):0; for(let y=-up;y<h;y++) b.px(x,y,y<h*.5?'#ffffff':y<h-1?'#cfe8fa':'#8cbce0'); } };

/* --- MOON’S CROWN: κομμάτι από ναό που αιωρείται. Λεία πέτρα, ασημένια γραμμή, μισοφέγγαρο σκαλισμένο --- */
const MARB = ['#17122e','#2c2454','#463b7e','#6e62ac','#a499d8','#dcd4f8'];
SLAB[4] = (b,s,W,R) => { const P = belly(s,W,R,44,9); bricks(b,W,P,MARB,17,9,s.seed%17); loose(b,s,P,W,R,MARB,5); b.rect(-2,0,W+4,6,MARB[4]); b.rect(-2,0,W+4,2,'#ffffff'); b.rect(-2,5,W+4,1,MARB[1]); for(let x=2;x<W-3;x+=8){ b.rect(x,3,4,1,MARB[2]); b.px(x+1,3,'#ffe08a'); } b.rect(-2,6,3,3,MARB[3]); b.rect(W-1,6,3,3,MARB[2]);
  let X = W/2, m = 0; for(let x=12;x<W-12;x+=2){ const d = depthAt(P,x); if(d>m){ m = d; X = x; } } if(m>25){ const Y = 8+(m-8)*.42; for(let j=-7;j<=7;j++) for(let i=-7;i<=7;i++) if(Math.hypot(i,j)<7&&Math.hypot(i-3,j-1)>5.6) b.px(X+i,Y+j,i<-4?'#ffffff':'#c9bcf4'); b.px(X+3,Y,'#ffe08a'); b.px(X+4,Y,'#ffe08a'); }
  for(let i=0;i<3;i++){ const x = 6+R(120+i)*(W-12), d = depthAt(P,x); if(d>14) b.line(x,7,x+R(130+i)*8-4,d*.7,'#17122e'); } };

/* --- THE DROWNED ARCHIVE: κομμάτι από βιβλιοθήκη. Ράφια με βιβλία, κάποια γέρνουν, σελίδες που κρέμονται --- */
const WOOD = ['#120d0c','#2a1d16','#47331f','#6e5230','#a0804e','#e0c890'], BOOKS = [['#5a2226','#8a3a3a','#c0605a'],['#1f5450','#3f8f88','#7cc8bc'],['#7a5a1e','#c09a3a','#f0d080'],['#362c4a','#5c4e78','#9080b0'],['#2a4a30','#4c7a4c','#88b478']];
SLAB[5] = (b,s,W,R) => { const rows = s.room>=40?2:s.room>=22?1:0, q = s.wr&&!s.wl?1:s.wl&&!s.wr?0:R(1)<.5?0:1; let x0 = 3, x1 = W-3, y = 7; for(let r=0;r<rows;r++){ if(r){ const c = Math.round(W*(.34+R(2)*.18)); if(q) x0 += c; else x1 -= c; } else { const c = Math.round(R(3)*W*.12); if(q) x0 += c; else x1 -= c; } const H = 16; b.rect(x0,y,x1-x0,H,WOOD[0]); b.rect(x0,y,x1-x0,2,'#080606');
    for(let x=x0+3,i=0;x<x1-5;i++){ const h0 = hash(s.seed+i*7,r+3), w = 2+Math.floor(hash(i+s.seed,r+9)*3), h = 8+Math.floor(hash(i*3+s.seed,r)*5), C = BOOKS[Math.floor(hash(i+s.seed*3,r+5)*5)]; if(h0<.1){ x += 5; continue; } if(h0>.9&&x<x1-12){ b.poly([[x,y+H-2],[x+5,y+H-2-h],[x+8,y+H-h],[x+4,y+H-2]],C[1]); b.line(x,y+H-2,x+5,y+H-2-h,C[2]); x += 9; continue; } b.rect(x,y+H-2-h,w,h,C[1]); b.rect(x,y+H-2-h,1,h,C[2]); b.rect(x+w-1,y+H-2-h,1,h,C[0]); if(w>2) b.rect(x+1,y+H-h,w-2,1,'#f0e4c4'); x += w; }
    b.rect(x0-1,y+H-2,x1-x0+2,3,WOOD[3]); b.rect(x0-1,y+H-2,x1-x0+2,1,WOOD[4]); b.rect(x0-1,y+H,x1-x0+2,1,WOOD[1]); for(const x of [x0-1,x1-2]){ b.rect(x,y,3,H+1,WOOD[3]); b.rect(x,y,1,H+1,WOOD[4]); b.rect(x+2,y,1,H+1,WOOD[1]); } y += H; }
  if(rows){ const X = q?x0+6:x1-10; for(let i=0;i<3;i++){ const x = X+(q?1:-1)*i*7, l = 5+R(30+i)*10; if(x<x0||x>x1-5) continue; b.poly([[x,y],[x+5,y],[x+6-i,y+l],[x+1-i,y+l+1]],'#e8dcb8'); for(let k=2;k<l-1;k+=2) b.rect(x+1-(i*k/l|0),y+k,3,1,'#9a8c6a'); } const cx = q?W-8:7; for(let k=8;k<18+R(5)*Math.max(4,s.room-22);k++){ b.px(cx+Math.sin(k*.3)*1.6,k,'#35706a'); if(k%5===2) b.rect(cx+Math.sin(k*.3)*1.6+(k%2?1:-2),k,2,1,'#5fa294'); } }
  b.rect(-1,0,W+2,7,WOOD[3]); b.rect(-1,0,W+2,1,WOOD[5]); b.rect(-1,1,W+2,1,WOOD[4]); b.rect(-1,5,W+2,2,WOOD[1]); for(let i=0;i<W/7;i++){ const x = R(70+i)*W; b.rect(x,3,4+R(75+i)*6,1,WOOD[2]); } for(const x of [2,W-4]){ b.rect(x,2,2,2,'#c99a3a'); } };

/* --- THE UNDERNIGHT: σάρκα από ρίζες με μάτια. Κάτι ζει μέσα --- */
const SINEW = ['#0d0610','#1f0d22','#371838','#5a2850','#86406c','#c06a94'];
SLAB[6] = (b,s,W,R) => { const P = belly(s,W,R,44,7); strands(b,P,W,R,Math.round(W/8),26,['#1a0a1a','#3a1832','#64284e','#a04a74'],1.8); mass(b,W,P,SINEW,{cw:9,ch:15,seed:s.seed%29}); for(let i=0;i<Math.round(W/26);i++){ const x0 = 6+R(20+i)*(W-12), d = depthAt(P,x0), q = R(25+i)<.5?1:-1; if(d>12) tube(b,[[x0-q*12,2],[x0-q*4,d*.4],[x0+q*5,d*.7],[x0+q*2,d+5],[x0+q*8,d+11]],u => 2.6*(1-u*.7),SINEW,null,.1); }
  const eyes = []; for(let i=0,n=0;i<14&&n<1+W/50;i++){ const x = 10+R(140+i)*(W-20), d = depthAt(P,x); if(d<20) continue; const y = 9+R(150+i)*(d-18), r = 3+R(160+i)*1.6; if(eyes.some(e => Math.abs(e[0]-x)<16&&Math.abs(e[1]-y)<9)) continue; eyes.push([x,y]); n++; b.ell(x,y,r+2,r*.7+1.6,'#0d0610'); b.ell(x,y,r+.6,r*.62,'#ff9ab8'); b.ell(x+.5,y,1.4,r*.55,'#2a0818'); b.px(x-1,y-1,'#ffffff'); }
  for(let x=-2;x<W+2;x++){ const e = x<3?3-x:x>W-4?x-W+4:0, h = 3+Math.floor(hash((s.seed+x)>>1,3)*4+e*1.2); for(let y=0;y<h;y++) b.px(x,y,y===0?'#ff9ab8':y<h*.5?'#a83a62':'#5a1a3a'); } for(let i=0;i<W/8;i++){ const x = R(100+i)*W, h = 3+R(130+i)*6; for(let q=0;q<h;q++) b.px(x+Math.sin(q*.7+i)*1.4,-q,q>h-3?'#ff9ab8':'#6e3454'); } };

/* --- THE CLOUDWRECKS: κομμάτι από κύτος. Σανίδες που καμπυλώνουν, φινιστρίνι, σπασμένη άκρη, σκοινί --- */
const HULL = ['#1c1216','#38242a','#5c3e34','#8a6044','#ba8a5c','#f0c890'];
SLAB[7] = (b,s,W,R) => { const q = s.wr&&!s.wl?1:s.wl&&!s.wr?0:R(1)<.5?0:1, D = Math.min(s.room,38+R(2)*10), X = x => q?W-1-x:x, r = HULL.map(K), bd = y => W-6-(y>9?R(3)*W*.2+Math.floor(hash(s.seed,Math.floor((y-1)/6))*16):0), put = (x,y,v) => { b.px(X(x),y,'#000001'); const Z = X(x)+b.ox; if(Z>=0&&Z<b.w) b.d[(y+b.oy)*b.w+Z] = r[Math.max(0,Math.min(5,Math.round(v)))]; };
  for(let y=5;y<D;y++){ const u = (y-5)/(D-5), x0 = Math.round((1-Math.sqrt(1-u*u*.96))*W*.42), x1 = bd(y); for(let x=x0;x<x1;x++){ const row = Math.floor((y-1)/6), by = (y-1)%6, c = Math.floor((x+row*23)/37), bx = (x+row*23)%37; let v = 3.6-u*2.1+(hash(c+s.seed,row)-.5)*1.2; if(by===5) v = .6; else if(by===0) v += .9; if(bx===0) v = .8; if((bx===3||bx===34)&&by===2) v = 5; if(hash((x+row*5)>>2,y+s.seed)>.86) v -= .8; if(x<x0+2) v += q?-.8:.8; if(x>x1-3) v = by===5?0:4.6-u; put(x,y,v); } }
  for(let i=0;i<3;i++){ const x = Math.round(W*(.24+i*.24)); if(D>20&&x<W-22) for(let y=6;y<D*(.9-i*.12);y++){ const u = (y-5)/(D-5); if(x<(1-Math.sqrt(1-u*u*.96))*W*.42) continue; put(x,y,1); put(x+1,y,3.4-u*2); put(x+2,y,2.4-u*2); put(x+3,y,.4); } }
  if(D>30&&W>70){ const cx = X(W*.42|0), cy = 18; b.ell(cx,cy,6.4,6.4,'#3a2418'); b.ell(cx,cy,5.6,5.6,'#d8a848'); b.ell(cx,cy,3.8,3.8,'#16202c'); b.line(cx-2,cy+1,cx+1,cy-2,'#8ab4c8'); b.px(cx-4,cy-4,'#fff0b0'); }
  { const cx = X(W-9), l = Math.min(s.room,20+R(7)*26); for(let k=6;k<l;k++) b.rect(cx+Math.sin(k*.14)*2,k,2,1,k%3?'#c0a070':'#7a5c40'); b.rect(cx+Math.sin(l*.14)*2-1,l,4,4,'#8a6a48'); }
  b.rect(-2,0,W+4,6,HULL[3]); b.rect(-2,0,W+4,1,'#ffe8c0'); b.rect(-2,1,W+4,1,HULL[4]); b.rect(-2,5,W+4,1,HULL[0]); for(let x=(s.seed%11);x<W;x+=19+(x%5)){ b.rect(x,0,1,6,HULL[1]); b.px(x+2,3,HULL[1]); b.px(x-2,3,HULL[1]); } };

/* --- THE DEEP: ύφαλος. Στρείδια, κοράλλια, φύκια που κρέμονται --- */
const REEF = ['#071826','#0e2c3e','#174858','#256c74','#3f9890','#84d0b8'];
SLAB[8] = (b,s,W,R) => { const P = belly(s,W,R,44,8); strands(b,P,W,R,Math.max(3,Math.round(W/9)),30,['#0c2e30','#1c5a50','#35967a','#7ad8ac'],1.6); mass(b,W,P,REEF,{cw:10,ch:10,seed:s.seed%31}); for(let i=0;i<W/9;i++){ const x = 4+R(90+i)*(W-8), y = 6+R(95+i)*Math.max(1,depthAt(P,x)-11); b.ell(x,y,2,1.8,'#b8b09a'); b.ell(x,y,1,.8,'#2a2430'); b.px(x-1,y-1,'#fff8e0'); }
  for(const [u,C] of [[R(5)<.5?.1:.86,['#c83c5c','#ff8a9a','#ffd0c8']],[.3+R(6)*.4,['#8a4aa8','#c98ae0','#f0d0ff']]]){ const x = u*W, d = depthAt(P,x); for(let i=-2;i<=2;i++){ const X = x+i*3, Y = d+3+(2-Math.abs(i))*3; b.line(x,d-3,X,Y,C[0],3); b.line(x,d-3,X,Y,C[1],1); b.rect(X-1,Y,2,2,C[2]); } }
  for(let x=-1;x<=W;x++){ const h = 3+Math.floor(hash((s.seed+x)>>1,3)*3); for(let y=0;y<h;y++) b.px(x,y,y===0?'#f4ecc8':y<2?'#c9b98a':'#8a7a5a'); } };

/* --- THE HIVE: κομμάτι κερήθρας. Κελιά γεμάτα μέλι, σταγόνες που τεντώνονται --- */
const COMB = ['#2a1706','#5a360c','#8e5a14','#c48a22','#eebb44','#fff0a8'];
SLAB[9] = (b,s,W,R) => { const P = belly(s,W,R,44,9).map(([x,y]) => [x,y]), r = COMB.map(K), cells = new Map(), hw = 13, hh = 11, cell = (x,y) => { let m = 99, m2 = 99, I = 0, J = 0, X = 0, Y = 0; const j0 = Math.round(y/hh); for(let j=j0-1;j<=j0+1;j++){ const o = (j&1)*hw/2, i0 = Math.round((x-o)/hw); for(let i=i0-1;i<=i0+1;i++){ const d = Math.hypot(x-(i*hw+o),(y-j*hh)*1.06); if(d<m){ m2 = m; m = d; I = i; J = j; X = i*hw+o; Y = j*hh; } else if(d<m2) m2 = d; } } return [I,J,m2-m,X,Y]; };
  for(let x=0;x<W;x++) for(let y=0;y<64;y++){ const [i,j,e,X,Y] = cell(x,y); let on = cells.get(i*99+j); if(on===undefined){ on = Y+3<depthAt(P,Math.max(0,Math.min(W,X))); cells.set(i*99+j,on); } if(!on&&y>5||y>s.room) continue; const f = hash(i+s.seed,j+7), u = y/50; let v; if(e<1.7) v = 4.4-u*1.4; else if(e<3) v = y>Y?3.4-u:1; else v = f>.62?(y<Y-1?.4:.9):f>.2?(y<Y-2?4.6:3.5)-u*.8:2.6-u; if(f>.2&&f<=.62&&Math.hypot(x-X+2,y-Y+2)<1.3) v = 5; b.px(x,y,'#000001'); b.d[(y+b.oy)*b.w+x+b.ox] = r[Math.max(0,Math.min(5,Math.round(v)))]; }
  for(let i=0;i<W/13;i++){ const x = 5+R(40+i)*(W-10), l = 4+R(50+i)*R(55+i)*26; let y0 = 4; while(y0<64&&b.d[(y0+1+b.oy)*b.w+Math.round(x)+b.ox]) y0++; if(y0+l>s.room+10) continue; for(let y=-3;y<l;y++){ const w = y<2?2:y>l-4?1.6:.6; b.rect(x-w,y0+y,w*2+1,1,'#f0b030'); b.px(x-w,y0+y,'#fff0a8'); } }
  for(let x=-1;x<=W;x++){ const c = Math.floor((x+s.seed)/6), h = 4+Math.floor(hash(c,3)*hash(c,8)*9)-(((x+s.seed)%6+6)%6===0?2:0); for(let y=0;y<Math.max(3,h);y++) b.px(x,y,y===0?'#fff8d0':y<h*.5?'#ffd050':'#e0982a'); } };

/* --- THE FAR SIDE: κομμάτι φεγγαριού. Κρατήρες, σκόνη, γράμματα που δεν έφτασαν --- */
const REGOL = ['#1a1d30','#33395a','#586088','#8791b8','#bcc6e2','#f2f5ff'];
SLAB[10] = (b,s,W,R) => { const P = belly(s,W,R,40,9); for(let i=0;i<3;i++){ const x = 8+R(20+i)*(W-16), d = depthAt(P,x), l = 8+R(25+i)*18; if(d+l>s.room+14) continue; for(let k=-2;k<l;k++) b.px(x,d+k,k%3?'#8d95b6':'#dfe4f4'); const Y = d+l; b.rect(x-5,Y,11,7,'#f4ecd8'); b.rect(x-5,Y+6,11,1,'#b8a888'); b.line(x-5,Y,x,Y+4,'#b8a888'); b.line(x+5,Y,x,Y+4,'#b8a888'); b.rect(x-1,Y+3,2,2,'#c8322f'); }
  mass(b,W,P,REGOL,{cw:24,ch:18,seed:s.seed%37}); for(let i=0;i<W/14;i++){ const x = 7+R(90+i)*(W-14), d = depthAt(P,x), rr = 2+R(97+i)*3.4, y = 7+rr+R(95+i)*Math.max(0,d-14-rr*2); if(y+rr>d-2) continue; b.ell(x,y,rr+1,rr*.8+1,REGOL[4]); b.ell(x,y,rr,rr*.8,REGOL[1]); b.ell(x+.8,y+1,rr*.7,rr*.5,REGOL[2]); } loose(b,s,P,W,R,REGOL,4);
  for(let x=-2;x<W+2;x++){ const h = 4+Math.round(Math.sin((x+s.seed)*.17)*1.4+Math.sin((x+s.seed)*.06)*1.4); for(let y=0;y<h;y++) b.px(x,y,y<2?'#ffffff':y<h-1?'#dfe4f4':'#8d95b6'); } };

/* --- THE EMPTY HOUSE: κομμάτι σκηνής. Κρέμεται με σκοινιά, χρυσή κορνίζα, βελούδο μαζεμένο άνισα --- */
SLAB[11] = (b,s,W,R) => { for(const [x,w] of [[2,s.wl],[W-4,s.wr]]) if(!w) for(let k=1;k<48;k++){ b.px(x,-k,k%3?'#c09a60':'#6a4424'); b.px(x+1,-k,k%3===1?'#8a6438':'#4a2c1c'); }
  const n = Math.max(2,Math.round(W/34)), pk = Math.floor(R(1)*n), w = W/n; for(let i=0;i<n;i++){ const D = Math.min(s.room,(i===pk?34:16)+R(10+i)*10), x0 = i*w; for(let x=0;x<w;x++){ const u = x/w, d = 8+(D-8)*Math.sin(u*3.1416)**.7, fold = Math.sin(u*3.1416*5+i); for(let y=7;y<d;y++){ const q = y/d, v = .5+fold*.3*(1-q*.3)-q*.18+(d-y<4?.0:0); b.px(x0+x,y,d-y<2?'#8a5a1c':d-y<4?'#f0c050':v>.68?'#d84a48':v>.46?'#a82834':v>.26?'#741a28':'#430f1a'); } if((x&1)&&d>9) b.rect(x0+x,d,1,2,'#e0a838'); } }
  for(let i=0;i<=n;i++){ const x = Math.min(W-5,Math.max(4,i*w)), l = Math.min(s.room,14+R(30+i)*14); b.rect(x,6,1,l-8,'#e0a838'); b.ell(x,l-6,2,2,'#ffe08a'); b.poly([[x-2,l-4],[x+2,l-4],[x+3,l+3],[x-3,l+3]],'#c88a28'); b.px(x-1,l-3,'#fff0b0'); }
  b.rect(-2,0,W+4,9,'#6a321f'); b.rect(-2,0,W+4,2,'#fff0b0'); b.rect(-2,2,W+4,2,'#e0a838'); b.rect(-2,4,W+4,1,'#8a5a1c'); b.rect(-2,8,W+4,1,'#e0a838'); for(let x=5;x<W-3;x+=9){ b.ell(x,6,1.6,1,'#e0a838'); b.px(x,6,'#fff0b0'); } };

/* --- THE LONG EVENING: κομμάτι κήπου. Ζεστή γη, χρυσά στάχυα, φαναράκια σε σκοινί --- */
const LOAM = ['#22122c','#40204a','#6c3658','#a05860','#d88a68','#ffc890'];
SLAB[12] = (b,s,W,R) => { const P = belly(s,W,R,42,8); strands(b,P,W,R,Math.round(W/12),16,['#3a1c38','#64304a','#8a5050'],1.4); mass(b,W,P,LOAM,{cw:14,ch:10,seed:s.seed%41}); { const n = Math.max(1,Math.round(W/42)); for(let i=0;i<n;i++){ const a = i*W/n+2, c = (i+1)*W/n-2, dp = 9+R(20+i)*8; for(let x=a;x<=c;x++){ const u = (x-a)/(c-a), y = 7+Math.sin(u*3.1416)*dp; b.px(x,y,'#3a1c30'); b.px(x,y+1,'#8a5a50'); } for(const u of [.28,.72]){ const x = a+(c-a)*u, y = 9+Math.sin(u*3.1416)*dp; b.rect(x-1,y,3,1,'#6a3a44'); b.ell(x,y+4,3.4,3.6,'#ff9a40'); b.ell(x,y+4,2.2,2.6,'#ffd880'); b.px(x,y+4,'#ffffff'); b.rect(x-1,y+8,3,1,'#6a3a44'); } } }
  for(let x=-2;x<W+2;x++){ const e = x<3?3-x:x>W-4?x-W+4:0, h = 4+Math.floor(hash((s.seed+x)>>1,3)*4+e); for(let y=0;y<h;y++) b.px(x,y,y===0?'#fff0a8':y<h*.5?'#ffb048':'#c07038'); } for(let i=0;i<W/5;i++){ const x = R(100+i)*W, h = 3+R(130+i)*6, l = R(150+i)*4-2; b.line(x,0,x+l,-h,'#e09040'); if(h>5) b.rect(x+l,-h-2,1,3,'#ffe8a0'); } for(let i=0;i<W/30;i++){ const x = 5+R(170+i)*(W-10); b.line(x,0,x,-5,'#7a5a3a'); b.ell(x,-6,2,1.6,'#ff6a70'); b.px(x,-6,'#fff0a8'); } };

/* μπαίνει στη θέση της παλιάς γραμμής. Δεν πατάει ποτέ πάνω σε τοίχο */
const slabSkip = (x,y) => at(x,y)===2&&!!SLAB[slabOf(x,y).A];
function slabList(cx,cy){ const seen_ = new Set(), L = []; for(let y=cy*CH-7;y<=cy*CH+CH+3;y++) for(let x=cx*CH-2;x<cx*CH+CH+2;x++) if(at(x,y)===2){ const s = slabOf(x,y), k = s.x+'_'+s.y; if(seen_.has(k)||!SLAB[s.A]) continue; seen_.add(k); L.push(s); } return L; }
/* ένα κάθε φορά, πριν χρειαστεί το κομμάτι του χάρτη: έτσι δεν κολλάει το παιχνίδι. true αν έφτιαξε κάτι */
function slabWarm(cx,cy){ for(const s of slabList(cx,cy)) if(!slabMap.has(s.x+'_'+s.y)){ slabArt(s); return true; } return false; }
function slabsIn(b,cx,cy){ for(const s of slabList(cx,cy)){ const c = slabArt(s), S = c.d, ox = s.x*TS-c.ox-cx*CH*TS, oy = s.y*TS-c.oy-cy*CH*TS; for(let j=0;j<c.h;j++){ const Y = oy+j; if(Y<0||Y>=b.h) continue; for(let i=0;i<c.w;i++){ const v = S[j*c.w+i], X = ox+i; if(!v||X<0||X>=b.w) continue; const q = at(cx*CH+(X>>4),cy*CH+(Y>>4)); if(q===1||q===4||q===5) continue; b.d[Y*b.w+X] = v; } } } }
