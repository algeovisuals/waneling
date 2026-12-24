/* ============ ΟΙ ΦΥΛΑΚΕΣ, ΞΑΝΑ ============ */
/* --- Η Μητέρα των Ριζών: ένας κούφιος κορμός που περπατάει. Ευχήθηκε να μη φύγει κανένα παιδί της. Τα κρατάει μέσα της. --- */
const BARK = ['#120b10','#25161a','#3f2526','#603a30','#87573c','#b5814d','#e4bd7c'], MOSS = ['#0f2018','#1c3a22','#32602a','#568a34','#8cba42','#d2ea7c'], MASK = ['#2a1a1e','#533a36','#866750','#bd9d74','#e6d0a0','#fff4d4'], SAP = ['#6a1e08','#c44a14','#ff8e28','#ffd060','#fff8d8'], SAPR = ['#4a0616','#b01826','#ff4228','#ff9058','#fff0d8'], FUNG = ['#5a2418','#a84a24','#e8843a','#ffc07a','#fff0d0'];
const barkTex = (sx,sy,d=.5) => (x,y,v,u,s) => { const n = vnoise(x*1.7+y*.35+sx,y*.42+sy,2.6), c = vnoise(x*1.5+sx,y*.3+sy,3.4); let q = v+(n-.5)*.34; if(Math.abs(c-.5)<.045) q -= .26*d; return q; };
const mossy = (T_,k,sx=0) => (x,y,v,u,s) => { const q = T_(x,y,v,u,s), n = vnoise(x+sx,y*1.4,5)+vnoise(x*2+sx,y*2,2.2)*.4; return n>k?[(typeof q==='number'?q:q[0])+.12+(hash(x,y)-.5)*.16,MOSS]:q; };
const queenShell = () => stamp('qshell',128,96,64,78,b => {
  /* γλώσσες φλοιού από πίσω προς τα μπρος, η καθεμία πάνω στην προηγούμενη */
  const L = [[[-45,-7],[-51,-19],[-46,-33],[-35,-39],[-28,-29],[-30,-14]],[[-37,-12],[-41,-24],[-38,-40],[-26,-49],[-17,-41],[-14,-24],[-20,-16]],[[-25,-16],[-28,-26],[-25,-45],[-12,-55],[-1,-49],[4,-30],[-3,-18]],[[-9,-17],[-12,-28],[-9,-47],[3,-54],[14,-45],[18,-26],[9,-16]],[[7,-14],[5,-26],[7,-42],[17,-46],[27,-34],[29,-17],[20,-9]]];
  L.forEach((P,i) => { form(b,P.map(([x,y]) => [x-1.6,y+1]),BARK,3,null,-.5); const T_ = mossy(barkTex(i*31,i*17,.8),y_(i),i*23); form(b,P,BARK,7,(x,y,v,u,s) => { const q = T_(x,y,v,u,s), d = Math.max(0,(y+40)/30)*.36+Math.max(0,(-28-x)/26)*.16-.04; return typeof q==='number'?q-d:[q[0]-d*.9,q[1]]; }); });
  /* σχισμένες άκρες κάτω */
  for(let i=0;i<17;i++){ const x = -44+i*4+hash(i,2)*2, y = x<-32?-9:x>16?-11:-17, l = x<-30||x>14?7+hash(i,5)*4:3+hash(i,5)*4; tube(b,[[x,y],[x+hash(i,7)*3-1.5,y+l*.6],[x+hash(i,9)*4-2,y+l]],u => 1.7*(1-u*.8),BARK,null,-.2); }
  /* μανιτάρια-ράφια */
  for(const [x,y,r] of [[-40,-24,6],[-37,-18,4.5],[21,-30,5],[23,-24,3.6]]){ for(let k=0;k<3;k++) orb(b,x,y+1.4-k*.4,r-k*.3,2.6-k*.5,FUNG,(X,Y,v) => v-.1+k*.16); b.line(x-r+2,y+2,x+r-2,y+2,'#fff0d0'); }
  /* κουφάλες: μέσα κοιτάνε τα παιδιά */
  for(const [x,y,r] of QHOLE){ orb(b,x,y,r+2.4,r+2,BARK,(X,Y,v) => .95-v*.8+(vnoise(X,Y,2)-.5)*.2); b.ell(x,y,r,r-.4,'#0b0609'); b.ell(x,y+1,r-1.4,r-2,'#1c0d10'); }
  /* μικρά φύλλα και σταγόνες */
  for(let i=0;i<26;i++){ const x = -44+hash(i,31)*68, y = -46+hash(i,37)*30; if(b.d[(Math.round(y+b.oy))*b.w+Math.round(x+b.ox)]&&hash(i,41)>.35){ b.px(x,y,'#d2ea7c'); b.px(x+1,y,'#8cba42'); b.px(x,y+1,'#32602a'); } } });
const y_ = i => [.86,.8,.74,.8,.92][i], QHOLE = [[-30,-24,4.4],[-11,-33,5.6],[6,-27,4.2]];
const queenHorn = (i,rage) => stamp('qhorn'+i,60,64,30,60,b => { const H = [[[0,0],[-5,-10],[-3,-20],[-11,-30]],[[0,0],[-3,-13],[2,-26],[-6,-40]],[[0,0],[1,-14],[7,-26],[3,-38]],[[0,0],[4,-11],[9,-20],[8,-30]]][i], w = [3.4,4.4,4,3][i]; for(const [q,dx,dy] of [[1,-9,-5],[2,8,-6],[2,-6,-8]]){ const [x,y] = H[q]; tube(b,[[x,y],[x+dx*.5,y+dy*.35],[x+dx,y+dy]],u => (w*.55)*(1-u*.75),BARK,barkTex(i*7,q*5)); } tube(b,H,u => w*(1-u*.78),BARK,mossy(barkTex(i*13,i*5),.95,i*9)); });
const queenHead = open => stamp('qhead'+open,72,72,30,42,b => {
  /* κόμη από ψιλές ρίζες */
  for(let i=0;i<9;i++){ const x = -9+i*1.7, l = 12+hash(i,61)*13; tube(b,[[x,-6],[x-3-hash(i,3)*3,l*.4],[x-2+hash(i,5)*4,l]],u => 1.5*(1-u*.7),BARK,null,-.08); }
  /* στέμμα-κέρατα */
  for(const [P,w] of [[[[-3,-10],[-9,-18],[-7,-26],[-14,-33]],3],[[[2,-12],[1,-21],[5,-29],[1,-38]],3.2],[[[8,-10],[13,-18],[12,-25],[19,-32]],2.6]]){ tube(b,P,u => w*(1-u*.75),BARK,barkTex(w*9,3)); const [x,y] = P[2]; tube(b,[[x,y],[x+(P[3][0]>x?-5:5),y-5]],u => 1.3*(1-u*.7),BARK); }
  /* δαγκάνες */
  for(const [P,w] of [[[[6,10],[17,open?17:15],[22,open?8:9],[18,open?1:4]],3],[[[0,10],[5,open?22:19],[13,open?23:19],[17,open?17:14]],2.6]]) tube(b,P,u => w*(1-u*.7),BARK,barkTex(5,w)); b.px(18,open?1:4,'#fff4d4');
  /* το πρόσωπο: μια ξύλινη μάσκα μητέρας, ραγισμένη */
  orb(b,0,-1,13,14,BARK,barkTex(3,9),-.2);
  form(b,[[-7,-9],[-1,-15],[7,-15],[14,-9],[15,0],[13,8],[8,15],[4,16],[-2,11],[-7,2]],MASK,6,(x,y,v) => v-.06+(vnoise(x*.5,y*2.4,2.4)-.5)*.2-(y>4?.08:0));
  for(const [a,c,e,f] of [[4,-15,6,-10],[6,-10,4,-7],[12,3,14,-3],[9,10,12,5],[-6,2,-2,6]]) b.line(a,c,e,f,'#533a36'); b.line(-4,-7,3,-8,'#533a36'); b.line(-3,-8,2,-9,'#fff4d4'); b.line(8,-8,13,-6,'#533a36'); b.line(8,-9,12,-7,'#fff4d4');
  /* μύτη και ζυγωματικά */
  b.line(6,-4,7,2,'#fff4d4'); b.line(8,-3,8,2,'#bd9d74'); b.px(6,3,'#533a36'); b.px(8,3,'#533a36'); b.line(-2,3,1,4,'#866750'); b.line(11,3,13,1,'#866750');
  /* κόγχες */
  for(const [x,y,r,s] of [[0,-3,3.6,1.9],[11,-3,2.8,1.9],[5,-11,1.4,1.6]]){ b.ell(x,y,r+.9,s+.9,'#866750'); b.ell(x,y,r,s,'#0b0609'); }
  /* στόμα από ραφές ρίζας */
  if(open){ b.ell(6,8.5,4.4,4.6,'#0b0609'); b.ell(6,11,2.4,1.6,'#6a1e08'); for(let i=0;i<4;i++){ b.rect(2.5+i*2.1,5,1,2,'#fff4d4'); b.rect(3.5+i*1.8,12,1,1,'#e6d0a0'); } } else { b.line(2,8,11,7,'#2a1a1e'); for(let i=0;i<5;i++){ b.line(2+i*2,6,3+i*2,9,'#87573c'); b.px(2+i*2,6,'#e4bd7c'); } } });
const queenLeg = (b,hx,hy,fx,fy,near) => { const mx = (hx+fx)/2+(fx>hx?5:-5), my = Math.min(hy,fy)-7; tube(b,[[hx,hy],[mx,my],[fx+(fx>hx?1:-1),fy-6],[fx,fy]],u => near?4.4-u*2.4:3.6-u*2,BARK,near?mossy(barkTex(hx,3),1.02,hx):null,near?0:-.2); for(const d of [-3.4,0,3.4]) tube(b,[[fx,fy-2],[fx+d*.8,fy-1.4],[fx+d*1.3,fy]],() => 1,BARK,null,near?.1:-.12); };
LORDART.queen = (b,f,t) => {
  const go = f.st==='rush', tel = f.st==='tel', dig = f.st==='dig', call = f.st==='call', st = f.st==='stun'||f.st==='tired', S = f.rage?SAPR:SAP, ph = t*(go?19:Math.abs(f.vx)>8?7:0), br = Math.round(Math.sin(t*2.4)*1), d = (tel?4:st?6:dig?(f.tm<.3?-4:3):br)+0, pul = .5+.5*Math.sin(t*(f.rage?9:3.4));
  const foot = (x,i) => { const a = ph+i*2.1, L = go?8:5; return ph?[x+Math.cos(a)*L,-Math.max(0,Math.sin(a))*(go?7:4)]:[x,0]; };
  /* μακρινά πόδια */
  for(const [hx,x,i] of [[-30,-40,0],[-10,-14,1.4],[12,16,2.8]]){ const [fx,fy] = foot(x+5,i+1); queenLeg(b,hx+5,-13+d,fx,fy,false); }
  /* το κλουβί: ρίζες που κρατάνε τα παιδιά */
  form(b,[[-38,-20+d],[20,-20+d],[17,-7+d],[4,-1],[-24,-1],[-35,-7+d]],['#0b0609','#1c0d10','#2c1512'],3,null,-.1); for(const [x,q] of [[-23,0],[-8,2],[7,4]]){ const w = Math.sin(t*2+q)*.8, on = call?1:.35+.4*Math.max(0,Math.sin(t*1.3+q)); orb(b,x,-9+d+w,6,5.4,['#1c1210','#3a2418','#6a4a22','#a88034','#ecc85c'],null,on*.25-.08); const bl = !call&&Math.sin(t*.9+q*3)>.88; b.rect(x-1,-10+d+w,2,bl?1:call?3:2,bl?'#3a2418':S[4]); b.rect(x+3,-10+d+w,2,bl?1:call?3:2,bl?'#3a2418':S[4]); if(call) b.ell(x+2,-5.5+d+w,1.4,1,'#1c1210'); }
  for(let i=0;i<8;i++){ const x = -31+i*6.6, s = Math.sin(t*1.7+i)*.7; tube(b,[[x,-19+d],[x-2.2+s,-9+d],[x+2.4,-1+Math.min(d,1)]],() => 1.25,BARK,null,.02+(i&1)*.12); } tube(b,[[-33,-3+d*.4],[-12,-.6+d*.2],[16,-4+d*.4]],() => 1.5,BARK,barkTex(3,3),.02);
  /* κέρατα ράχης, κέλυφος */
  [[-34,-34],[-20,-46],[-3,-50],[13,-42]].forEach(([x,y],i) => press_(b,queenHorn(i),x+(tel?-2:go?-3:0),y+d+(i&1?br:0)));
  press_(b,queenShell(),0,d);
  /* ρετσίνι που λάμπει στις ρωγμές */
  const crack = (P,k) => { for(let i=0;i<P.length-1;i++) b.line(P[i][0],P[i][1]+d,P[i+1][0],P[i+1][1]+d,S[k],1); }; const C = [[[-20,-38],[-22,-31],[-18,-25],[-21,-17],[-19,-9]],[[-1,-44],[2,-37],[-2,-31]],[[-2,-20],[1,-14],[-2,-7]],[[15,-39],[12,-32],[15,-24],[12,-15],[14,-8]],[[-38,-30],[-40,-23]]]; C.forEach((P,i) => { crack(P,1); if(pul>.25+i*.1) for(let k=0;k<P.length-1;k++) b.px((P[k][0]+P[k+1][0])/2,(P[k][1]+P[k+1][1])/2+d,S[3]); const drip = (t*.6+i*.37)%1, [x,y] = P[P.length-1]; if(drip<.8) b.rect(x,y+d+drip*7,1,2,S[2]); }); if(f.rage) for(const P of C) for(let i=0;i<P.length-1;i++){ b.line(P[i][0],P[i][1]+d,P[i+1][0],P[i+1][1]+d,S[1],3); b.line(P[i][0],P[i][1]+d,P[i+1][0],P[i+1][1]+d,S[pul>.5?3:2],1); }
  /* μάτια στις κουφάλες */
  QHOLE.forEach(([x,y,r],i) => { const lk = Math.sin(t*.8+i*2)*1.4, shut = Math.sin(t*1.1+i*4)>.93&&!call; if(!shut) for(const s of [-1.6,1.6]){ b.rect(x+s+lk*.5-.5,y+d-(call?1:0),call?2:1.6,call?3:2,call?'#fff8d8':S[3]); } if(call&&f.tm>.25) b.ell(x,y+d+2.5,1.4,1,'#ffd060'); });
  /* κεφάλι */
  const hx = 32+(go?7:tel?-6:call?1:0), hy = -23+d+(go?6:call?-6:st?6:0)+(st?0:Math.round(Math.sin(t*2.4+.8))); tube(b,[[18,-24+d],[24,-25+d],[hx-4,hy+1]],u => 8-u*1.5,BARK,barkTex(4,8),-.1); press_(b,queenHead(tel||go||call?1:0),hx,hy);
  const E = [[0,-3,1.7],[11,-3,1.5],[5,-11,.8]]; if(!st) for(const [x,k] of [[0,0],[11,1.7]]){ b.line(hx+x-1,hy-1,hx+x-2+k*.4,hy+5,S[1]); const q = (t*.5+k)%1; b.rect(hx+x-1-q,hy+q*8,1,2,S[3]); } if(st){ for(const [x,y] of E) b.line(hx+x-1,hy+y,hx+x+1,hy+y,S[1]); for(let i=0;i<4;i++){ const a = t*5+i*1.57; b.rect(hx+4+Math.cos(a)*15,hy-20+Math.sin(a)*4,2,2,i&1?'#fff3a6':'#ffffff'); } } else for(const [x,y,r] of E){ b.ell(hx+x,hy+y,r+(tel||f.rage?.5:0),r,S[2]); b.rect(hx+x,hy+y-.4,r>1?2:1,r>1?2:1,S[4]); }
  /* μπροστινά πόδια */
  for(const [hx2,x,i] of [[-32,-44,.4],[-6,-9,1.8],[17,27,3.2]]){ let [fx,fy] = foot(x,i); if(dig&&x>20){ const q = Math.min(1,f.tm/.3); fx += 3; fy = f.tm<.3?-q*20:0; } queenLeg(b,hx2,-14+d,fx,fy,true); }
};
/* --- οι ρίζες της: πλεξούδα με αγκάθια, χώμα που σηκώνεται, μια σταγόνα ρετσίνι στην κορυφή --- */
const rootArt = (v,k) => sprite('qroot'+v+'_'+k,48,70,24,62,b => { const H = [0,14,30,46,52][k], s = v?1:-1; if(!H) return; const P = o => Array.from({length:7},(_,i) => { const u = i/6; return [Math.sin(u*7+o)*3.6*(1-u)*s+Math.sin(u*2.2)*4*s,-u*H+2]; }); for(const o of [3.1,0]) tube(b,P(o),u => (5-u*3.8)*(H/52*.4+.6),BARK,mossy(barkTex(v*9,o*7),1,v*13),o?-.18:.04); for(let i=1;i<6;i++){ const u = i/6.4, x = Math.sin(u*7)*3.6*(1-u)*s+Math.sin(u*2.2)*4*s, y = -u*H, q = i&1?1:-1; tube(b,[[x+q*2,y],[x+q*6,y-2],[x+q*8,y-6]],w => 1.5*(1-w*.7),MASK); } const x = Math.sin(7)*0+Math.sin(2.2)*4*s; b.ell(x,-H+1,2,2.4,SAP[2]); b.px(x,-H,SAP[4]); b.px(x-1,-H+1,SAP[3]);
  for(let i=0;i<8;i++){ const X = -11+i*3.2, r = 1+hash(i,v+3)*1.8; orb(b,X,-r*.3+1,r+.6,r,BARK,null,-.02); } for(let i=0;i<5;i++) b.line(-13+i*6,-3,-14+i*6+hash(i,v)*3,-7-hash(i,k)*3,MOSS[3+(i&1)]); finish(b,null); });
/* πριν βγουν: το χώμα ραγίζει και φουσκώνει κάτω από τη λωρίδα */
function rootWarn(h,x,y,q){ const n = 3+Math.round(q*6); for(let i=0;i<n;i++){ const X = x+(i&1?-1:1)*(8+hash(i,x&15)*7), r = .6+q*2.2*hash(i,5); g.fillStyle = '#07080f'; g.fillRect(Math.round(X-r-1),Math.round(y-r-1),Math.round(r*2+3),Math.round(r+2)); g.fillStyle = i&1?'#87573c':'#603a30'; g.fillRect(Math.round(X-r),Math.round(y-r),Math.round(r*2+1),Math.round(r+1)); } g.fillStyle = '#d8ff6a'; for(let i=-2;i<=2;i++){ const L = Math.round(q*(7-Math.abs(i)*2)); g.fillRect(x+i*4,y+1,1,Math.max(1,L)); g.fillRect(x+i*4+1,y+1+L,2,1); } }
function rootDraw(h,x,y){ const on = h.t-h.wait, out = Math.max(0,(on-h.live)/.15), k = out?Math.max(0,3-Math.floor(out*4)):on<.035?1:on<.07?2:on<.1?3:4; blit(rootArt((h.x|0)&1,k),x,y,24,62); lamp(x,y-k*11,34,[255,190,90]); if(!h.pop){ h.pop = 1; for(let i=0;i<14;i++) bits.push({x:x+rand(-9,9),y:y-2,vx:rand(-90,90),vy:-rand(90,250),life:rand(.4,.8),c:['#87573c','#603a30','#8cba42','#d2ea7c','#b5814d'][i%5],s:rand(1,4)|0,g:520}); } }
/* όσο ορμάει σηκώνει φύλλα και αφήνει χαρακιές */
function lordStep(dt){ for(const b of bosses) if(b.kind==='queen'&&b.st==='rush'){ if(Math.random()<dt*60) bits.push({x:b.x-b.dir*rand(10,44),y:b.y-rand(2,46),vx:-b.dir*rand(30,110),vy:-rand(10,70),life:rand(.4,.9),c:['#d2ea7c','#8cba42','#568a34','#ff8e28'][Math.random()*4|0],s:2,g:90}); } else if(b.kind==='queen'&&b.st==='call'&&b.tm<.5&&Math.random()<dt*50) bits.push({x:b.x+rand(-30,20),y:b.y-rand(4,20),vx:rand(-14,14),vy:-rand(30,70),life:.8,c:Math.random()<.5?'#ffd060':'#fff8d8',s:rand(1,3)|0,g:-20,dust:1}); }
/* 15 εικόνες το δευτερόλεπτο: ανάμεσα κρατάει την τελευταία */
function lordBoss(b){ const k = Math.floor(t*15)+b.st+(b.flash>0)+(b.rage?1:0)+(b.dir<0); if(b.lk===k&&b.lc) return b.lc; const B = bossPix.clear(); LORDART[b.kind](B,b,Math.floor(t*15)/15); finish(B,LORDRIM[b.kind]); if(b.flash>0) B.flat('#ffffff'); const c = b.lcv ??= [mk(B.w,B.h),mk(B.w,B.h),mk(B.w,B.h),mk(B.w,B.h)], q = c[b.li = ((b.li||0)+1)%4]; q.getContext('2d').putImageData(B.img,0,0); b.lk = k; return b.lc = q; }
const LORDRIM = {queen:'#a8b868'}, LORDLAMP = {queen:[230,225,150]};
