/* ============ Ο ΑΡΧΕΙΟΦΥΛΑΚΑΣ, ΞΑΝΑ: «να μην ξεχαστεί τίποτα». Διάβασε τα πάντα και δεν μπορεί να αφήσει τίποτα κάτω. Φτερά από σελίδες, στο στήθος μια συρταριέρα με καρτέλες, για λοφία δύο πένες που στάζουν ============ */
const PAGR = ['#2e1c16','#6a4a30','#ab8a5c','#d8c294','#f3e8c8','#fffdf2'], PAGD = ['#1c1212','#43302a','#75593f','#a48a62'], TEAL = ['#06141a','#0f2e36','#1c5056','#32827e','#66c0ae','#c0f2e0'], TEAD = ['#040e12','#0a2028','#143a40','#23605f'], INKR = ['#02080e','#08202a','#165058','#37a096','#9af4e0'], WOOD_ = ['#1c0e0e','#43241a','#74422a','#a86c40','#d8a066'];
/* σελίδα-φτερό: ίσια, με γραμμές που κάποτε διαβάζονταν */
function leaf_(b,x,y,a,L,W,R,add=0,c=0,seed=0){ const n = Math.ceil(L*1.5); for(let i=0;i<=n;i++){ const u = i/n, q = a+c*u, w = W*(u<.14?.5+u*3.6:u>.92?.72:1), dx = Math.cos(q), dy = Math.sin(q), up = dx>0?1:-1, ln = Math.floor(u*L); for(let s=-w;s<=w;s+=.55){ const k = s/w*up; if(y+dx*s>plume.floor) continue; let v = .74-k*.2+add-u*.06; if(k>.72) v -= .2; if(Math.abs(s)<.45) v -= .1; if(ln%3===1&&u>.16&&u<.9&&Math.abs(k)<.72&&Math.abs(k)>.14&&hash((s*2|0)+seed*7,ln+seed)>.24) v -= .34; tone(b,x-dy*s,y+dx*s,v,R); } x += dx*L/n; y += dy*L/n; } return [x,y]; }
/* πένα: καλάμι, γένια, μύτη με μελάνι */
function pen(b,x,y,a,L,W,R=PAGR,add=0,c=0){ const e = plume(b,x,y,a,L,W,R,add,c); const q = a+c; b.line(e[0],e[1],e[0]+Math.cos(q)*4,e[1]+Math.sin(q)*4,INKR[1],2); b.px(e[0]+Math.cos(q)*4,e[1]+Math.sin(q)*4,INKR[4]); return e; }
const owlHead = r => stamp('ohd'+Math.round(r*20),84,72,42,42,b => { const c = Math.cos(r), s = Math.sin(r), q = (x,y) => [x*c-y*s,x*s+y*c], P = L => L.map(e => q(...e)), ln = (x,y,X,Y,k,w) => b.line(...q(x,y),...q(X,Y),k,w); plume.floor = 1e9;
  /* λοφία: δύο φτερά γραφής */
  for(const d of [-1,1]){ for(const [x,y,a,l,w] of [[11,-9,-.95,20,3],[13,-6,-.62,15,2.6],[9,-11,-1.25,15,2.4]]) plume(b,...q(d*x,y),(d>0?a:Math.PI-a)+r,l,w,PAGR,d>0?-.16:-.06,d*-.25); }
  form(b,P([[-17,4],[-18,-5],[-13,-13],[-5,-16],[6,-16],[14,-13],[19,-5],[18,4],[12,12],[1,15],[-11,12]]),TEAL,7,(x,y,v,u,k) => { const g_ = ((Math.floor((x+100)/3)+Math.floor((y+100)/3)*2)%4); return v-.08+(g_===0?.12:g_===2?-.1:0); });
  /* δίσκοι προσώπου: ακτίνες από φτερά */
  for(const [x,w] of [[-8,9.6],[9,9.2]]){ for(let Y=-11;Y<=11;Y++) for(let X=-10;X<=10;X++){ const d = Math.hypot(X/w,Y/10.4); if(d>1) continue; const th = Math.atan2(Y,X), k = Math.sin(th*13); tone(b,...q(x+X,Y-1),.72+(d>.86?-.36:0)+(k>.5&&d>.45?-.16:0)-(X*.3+Y*.6)/14*.25,PAGR); } }
  /* γυαλιά από μπρούντζο */
  for(const [x,R] of [[-7.6,7.4],[9,7]]) for(let a=0;a<6.283;a+=.05) for(const o of [0,1]) { const p_ = q(x+Math.cos(a)*(R-o),-1.6+Math.sin(a)*(R-o)); tone(b,p_[0],p_[1],.62-Math.sin(a+.9)*.36-o*.16,AURU); } tube(b,P([[-1,-3],[1,-4.4],[3,-3]]),() => 1,AURU,null,.1); ln(16,-2,19,-3,AURU[2],2); ln(-15,-2,-18,-3,AURU[2],2);
  for(const [x,R] of [[-7.6,5.6],[9,5.2]]) b.ell(...q(x,-1.6),R,R,'#140a0c');
  /* βαριά φρύδια, ράμφος */
  for(const d of [-1,1]) for(let i=0;i<4;i++) plume(b,...q(1+d*(1+i*2.6),-7+i*-.9),(d>0?-.32:Math.PI+.32)+r,9,1.9,TEAL,.1-i*.05); form(b,P([[-2.4,2],[4,2],[4.4,7],[1.4,13],[-1.6,7]]),['#4a2210','#9a5418','#e09a34','#ffd880','#fff6d0'],2,null,.02); ln(-1,6,3,6.4,'#4a2210'); b.px(...q(0,4),'#4a2210'); });
LORDRIM.owl = '#fff2d0'; LORDLAMP.owl = [132,122,96];
LORDART.owl = (b,f,t) => {
  const st = f.st, ease = q => 1-(1-Math.max(0,Math.min(1,q)))**3, E = f.rage?RUNH:['#8a4a10','#f0a828','#ffe07a','#ffffff'], hung = st==='tired'||st==='stun', perch = st==='perch'; plume.floor = perch||hung?0:1e9;
  let ph = t*7, up = Math.sin(ph), lag = Math.sin(ph-.9), fold = 0, op = .06+.05*Math.sin(t*2), hr = Math.sin(t*.7)>.86?.35:0, bob = -up*2, look = Math.sin(t*1.1)*.8, hot = .3, tal = 0, sp = 1, lx = 0, ly = 0;
  if(st==='fan'){ const q = (f.tm-.5+.62)%.62/.62, near = f.tm<.5?ease(f.tm/.4):q; op = .3+near*.7; up = .55+near*.35; lag = up-.2; bob = -2; hr = 0; hot = .4+near*.6; }
  else if(st==='rain'){ const q = ease(f.tm/.4); up = .4+q*.6+Math.sin(t*16)*.06; lag = up-.1; ly = -3*q; hot = 1; hr = 0; bob = -3*q; op = .1; }
  else if(st==='aim'){ const q = Math.min(1,f.tm/.6); up = .3+q*.65+Math.sin(t*20)*.05; lag = up; tal = q; hot = .4+q*.6; hr = q>.5?.35:0; bob = -4*q; }
  else if(st==='swoop'){ fold = .18; up = 1.12+Math.sin(t*22)*.06; lag = up+.2; tal = 1.5; hot = 1; lx = 5; ly = 5; hr = .15; bob = 0; }
  else if(perch){ const q = ease(f.tm/.25); fold = q; up = -.5; lag = -.5; bob = 1+Math.sin(t*4)*.5; op = .1; hot = .2; }
  else if(hung){ fold = 1; up = -.5; lag = -.5; bob = 7+Math.sin(t*4.6)*.8; op = .5; hot = .05; hr = .35; ly = 2; }
  const Y = y => y+bob, bx = st==='swoop'?-3:0;
  /* ουρά: φύλλα που ξέφυγαν από το βιβλίο */
  for(let i=0;i<5;i++) leaf_(b,bx+(i-2)*3.4,Y(-11),1.57+(2-i)*.16*(st==='swoop'?.4:1)+(st==='swoop'?.55:0)+Math.sin(t*5+i)*.05,17-Math.abs(i-2)*2,2.7,PAGD,.04,0,i+30);
  /* φτερά */
  const wing = d => { const A = a => d>0?a:Math.PI-a, sx = bx+d*12, sy = Y(-34);
    if(fold>.9){ for(let i=0;i<6;i++) leaf_(b,sx+d*(3-i*.6),sy+4+i*2.6,A(1.28+i*.05+Math.sin(t*4+i)*.02),27-i*2.4,3.1,i&1?PAGR:PAGD,-.02+(d<0?.04:-.06),d*.12,i+3); for(let r=0;r<3;r++) for(let i=0;i<4;i++) plume(b,sx+d*(2.6-i*.8),sy-1+r*4+i*1.4,A(1.25),9,2.4,TEAL,(d<0?.02:-.1)-r*.03); return; }
    const a1 = -.25-up*.72+fold*1.05, a2 = -.05-lag*.62+fold*1.5, L1 = 19-fold*5, L2 = 18.5-fold*4, ex = sx+d*Math.cos(a1)*L1, ey = sy+Math.sin(a1)*L1, wx = ex+d*Math.cos(a2)*L2, wy = ey+Math.sin(a2)*L2, lit = d<0?.03:-.07;
    /* πίσω σειρά */
    for(let i=0;i<7;i++){ const u = i/6, x = ex+(wx-ex)*u, y = ey+(wy-ey)*u; leaf_(b,x,y,A(1.42-u*1.0+a2*.62+Math.sin(t*8+i)*.03+fold*.5),(18+u*7)*(1-fold*.1),3,PAGD,.02,d*-.14,i+11); }
    for(let i=0;i<5;i++){ const u = i/4; leaf_(b,sx+(ex-sx)*u,sy+(ey-sy)*u,A(1.62-u*.2+a1*.3),17+u*3,3.1,PAGD,.06,0,i+20); }
    /* μπροστά: σελίδες, και οι τρεις τελευταίες πένες */
    for(let i=0;i<6;i++){ const u = i/5; leaf_(b,sx+(ex-sx)*u,sy+(ey-sy)*u+1,A(1.55-u*.16+a1*.3),12+u*3,3,PAGR,lit+(i&1?-.07:0),0,i); }
    for(let i=0;i<8;i++){ const u = i/7, x = ex+(wx-ex)*u, y = ey+(wy-ey)*u, a = A(1.36-u*1.12+a2*.64+Math.sin(t*8+i)*.03+fold*.5); if(i>4) pen(b,x,y,a,(18.5+u*5)*(1-fold*.12),2.7,PAGR,lit+(i&1?-.08:.02),d*-.12); else leaf_(b,x,y,a,15+u*6,3,PAGR,lit+(i&1?-.08:0),d*-.1,i+5); }
    /* καλύπτρια, μπράτσο */
    for(let i=0;i<7;i++){ const u = i/6; plume(b,sx+(ex-sx)*u,sy+(ey-sy)*u,A(1.35+a1*.3),8,2.4,TEAL,lit-.02+(i&1)*.07); } for(let i=0;i<7;i++){ const u = i/6; plume(b,ex+(wx-ex)*u,ey+(wy-ey)*u,A(1.2-u*.7+a2*.6),8.4-u*2,2.2,TEAL,lit-.02+(i&1)*.07); }
    tube(b,[[sx,sy],[ex,ey],[wx,wy]],u => 3.8-u*2,TEAL,(x,y,v,u) => (u*17|0)%2?v-.1:v+.04,lit); const p_ = .5; b.ell(wx,wy,2,2,AURU[2]); b.px(wx-1,wy-1,AURU[4]);
    /* μελάνι που στάζει από τις πένες */
    for(let i=0;i<2;i++){ const q = (t*.8+i*.5+(d>0?.25:0))%1; b.rect(wx+d*(6+i*7),wy+15+q*16,1,2,INKR[q<.5?3:2]); } };
  wing(-1); wing(1);
  /* πόδια */
  for(const d of [-1,1]){ const x0 = bx+d*6, y0 = Y(-6), fx = x0+(tal?tal*6:0)+d*tal*1.4, fy = perch||hung?-1:Y(0)-1+tal*4; tube(b,[[x0,y0-3],[(x0+fx)/2,(y0+fy)/2],[fx,fy-1]],u => 3.4-u*1.9,TEAL,null,d>0?-.1:0); for(let k=-1;k<2;k++){ const a = 1.57-k*.62-(tal?.5:0), l = 4+tal*2.6; const X = fx+Math.cos(a)*l, Y_ = Math.min(plume.floor,fy+Math.sin(a)*l*.7); b.line(fx,fy,X,Y_,'#e09a34',2); b.line(X,Y_,X+Math.cos(a-.5)*(1.6+tal*1.6),Math.min(plume.floor,Y_+1.4+tal),tal>.6?'#ffffff':'#1c1212',tal>.6?2:1); } if(tal>.6&&Math.sin(t*22+d)>0){ b.line(fx-3,fy+3,fx+7,fy+3,E[2]); b.line(fx+2,fy-2,fx+2,fy+8,E[2]); } }
  /* σώμα: πούπουλα γύρω από τη συρταριέρα */
  form(b,[[bx-13,Y(-37)],[bx-17,Y(-26)],[bx-15,Y(-13)],[bx-8,Y(-4)],[bx+8,Y(-4)],[bx+15,Y(-13)],[bx+17,Y(-26)],[bx+13,Y(-37)]],TEAL,6,null,-.14);
  for(let r=0;r<6;r++) for(const d of [-1,1]) for(let i=0;i<3;i++) plume(b,bx+d*(16.4-i*2.6-Math.max(0,r-2)*1.7),Y(-36+r*5+i*.6),d>0?1.32:1.82,8,2.3,TEAL,(d<0?.02:-.12)+(r&1)*.05);
  { const x0 = bx-9, y0 = Y(-34), W = 18, H = 26; form(b,[[x0-2,y0-2],[x0+W+2,y0-2],[x0+W+1,y0+H],[x0+W-3,y0+H+3],[x0+3,y0+H+3],[x0-1,y0+H]],WOOD_,2,(x,y,v) => v-.03+(vnoise(x*.5,y*3,2)-.5)*.22); b.line(x0-2,y0-2,x0+W+2,y0-2,AURU[3]); const D = [0,3,1,4,2,5]; for(let i=0;i<6;i++){ const o = Math.round(Math.max(0,Math.min(1,op*1.5-D[i]*.1*(1-op)))*4), cx = x0+(i&1?W/2+1:0), cy = y0+1+(i>>1)*8.6, w = W/2-1; b.rect(cx,cy,w,7,WOOD_[0]); if(o){ b.rect(cx,cy,w,3,'#120808'); for(let k=0;k<4;k++){ const h = 2+hash(i,k+Math.floor(t*6))*3*o*.4; b.rect(cx+1+k*1.8,cy+2-h,1.4,h+1,PAGR[3+(k&1)]); } } const yy = cy+o; b.rect(cx,yy+(o?2:0),w,7-(o?1:0),WOOD_[o?3:2]); b.line(cx,yy+(o?2:0),cx+w-1,yy+(o?2:0),WOOD_[4]); b.rect(cx+2,yy+2,w-4,2,PAGR[4]); b.rect(cx+2,yy+3,w-4,1,PAGR[3]); b.rect(cx+w/2-1,yy+5,2,2,AURU[2]); b.px(cx+w/2-1,yy+5,AURU[4]); } }
  /* λουριά, βιβλίο και πάπυροι που δεν αφήνει κάτω */
  { const w = Math.sin(t*2.4)*.14+(st==='swoop'?-.7:0)-lx*.01, hang = (x,y,l,k) => { const a = 1.57+w*(1+k*.3)+k*.05, X = x+Math.cos(a)*l, Y_ = Math.min(plume.floor-6,y+Math.sin(a)*l); for(let i=0;i<=5;i++) b.px(x+(X-x)*i/5,y+(Y_-y)*i/5,i&1?AURU[3]:AURU[1]); return [X,Y_]; }; const A = hang(bx-14,Y(-12),9,0), B = hang(bx+15,Y(-13),7,1);
    form(b,[[A[0]-5,A[1]],[A[0]+5,A[1]],[A[0]+5,A[1]+8],[A[0]-5,A[1]+8]],['#2a0c14','#6a1c2c','#a83a44','#e07a6a'],2,null,.02); b.rect(A[0]-4,A[1]+7,9,1,PAGR[4]); b.rect(A[0]-2,A[1]+2,4,3,AURU[2]); b.px(A[0]-1,A[1]+2,AURU[4]); b.line(A[0]-4,A[1],A[0]-4,A[1]+7,'#2a0c14');
    for(const k of [0,1]){ const x = B[0]-2+k*4, y = B[1]+k; tube(b,[[x,y],[x-1,y+9]],() => 2,PAGR,(X,Y_,v,u) => u>.42&&u<.56?[.6,['#6a1c2c','#a83a44','#e07a6a']]:v,-.06-k*.08); b.ell(x,y,1.8,1.2,PAGR[2]); b.px(x,y,PAGR[0]); } }
  /* κεφάλι */
  const hx = bx+1+lx, hy = Y(-46)+ly; for(let i=0;i<7;i++) plume(b,bx-12+i*4,Y(-39)+Math.abs(i-3)*.8,1.57+(3-i)*.13,8,2.5,PAGR,-.06+(i&1)*.08); const br = Math.max(0,look)*0; press_(b,owlHead(hr),hx,hy+br);
  const rot = (x,y) => [hx+x*Math.cos(hr)-y*Math.sin(hr),hy+x*Math.sin(hr)+y*Math.cos(hr)], bl = !hung&&(t%3.3<.12); for(const [x,R] of [[-7.6,5],[9,4.7]]){ const [X,Y_] = rot(x,-1.6); if(bl||hung){ orb(b,X,Y_,R,R,TEAL,null,.04); b.line(X-R+1,Y_+(hung?2:0),X+R-1,Y_+(hung?2:0),TEAL[0]); b.line(X-R+2,Y_+(hung?3:1),X+R-2,Y_+(hung?3:1),TEAL[5]); if(hung) b.line(X-2,Y_+3,X+2,Y_+3,E[1]); } else { b.ell(X,Y_,R,R,E[0]); b.ell(X,Y_,R-.8,R-.8,E[1]); b.ell(X-.4,Y_-.6,R-2.2,R-2.2,E[2]); const w = hot>.7?.8:1.9; b.ell(X+look+1,Y_,w,R-1.4,'#0c0608'); b.rect(X-2,Y_-3,2,2,'#ffffff'); for(let i=0;i<3;i++) b.px(X+2.4-i,Y_+2+i*.4,E[3]); } if(hot>.7&&!hung) for(let k=0;k<6;k++) b.px(X+(x>0?1:-1)*(R+2+k),Y_-1-k*.4+Math.sin(t*18+k)*.7,E[k<3?2:1]); }
  /* αλυσίδα του μονόκλ */
  { const p0 = rot(16,2), p1 = [bx+10,Y(-31)]; for(let i=0;i<=7;i++){ const u = i/7; b.px(p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u+Math.sin(u*3.14)*3,i&1?AURU[4]:AURU[2]); } }
  /* σελίδες σε τροχιά πριν τις πετάξει */
  if(st==='fan') for(let i=0;i<6;i++){ const a = t*7+i*1.047, r = 25-op*8, X = bx+Math.cos(a)*r, Y_ = -18+Math.sin(a)*r*.55; if(Math.sin(a)<-.2&&op<.8) continue; leaf_(b,X,Y_,a+1.4,8,2.6,PAGR,.12,.3,i); }
  /* μελάνι που ανεβαίνει στο ταβάνι */
  if(st==='rain') for(let i=0;i<16;i++){ const q = (t*1.4+i*.0625)%1, x = bx+(hash(i,3)-.5)*88*(1-q*.3); const y = -30-q*66; b.rect(x,y,q<.6?2:1,q<.5?4:2,INKR[q<.3?4:q<.7?3:2]); }
  if(st==='swoop'){ const s = Math.floor(t*15); for(let i=0;i<8;i++){ const x = -22-hash(i,s)*16, y = -56+i*7-hash(i,s+1)*4; b.line(x,y,x-9-hash(i,s+2)*16,y-5-hash(i,s+3)*7,i&1?PAGR[4]:INKR[4]); } }
  if(hung) for(let i=0;i<5;i++){ const a = t*4+i*1.257; b.rect(hx+1+Math.cos(a)*19,hy-18+Math.sin(a)*4,2,2,i&1?'#fff3a6':'#ffffff'); }
};
/* --- βλήματα: σελίδα που κόβει, σταγόνα μελάνι --- */
SHOT.page = () => { const k = Math.floor(t*16)%6; return sprite('gpage'+k,28,22,14,11,b => { plume.floor = 1e9; const a = k*1.047, w = Math.abs(Math.cos(a))*3.4+2.4, th = .5*Math.sin(a); const c = Math.cos(th), s = Math.sin(th), q = (x,y) => [x*c-y*s,x*s+y*c]; for(let x=-8;x<=8;x+=.5) for(let y=-w;y<=w;y+=.5){ const bend = Math.sin(x*.3+a)*.9, v = .8-(y/w)*.16+Math.cos(x*.32+a)*.14; const ln = Math.abs(Math.round(y))%2===1&&Math.abs(y)<w-1&&x>-6&&x<(Math.round(y)>1?2:6); tone(b,...q(x,y+bend),v-(ln?.46:-.06),PAGR); } for(const s_ of [-1,1]){ const p_ = q(s_*8.5,Math.sin(s_*8*.3+a)*.9); b.rect(p_[0],p_[1]-1,1,3,'#ffffff'); } finish(b,null,'#1a0c0a'); }); };
SHOT.ink = () => { const k = Math.floor(t*12)%3; return sprite('gink'+k,18,28,9,16,b => { for(let y=-13;y<=6;y+=.5){ const w = y<0?Math.pow((y+13)/13,1.5)*4.4:Math.sqrt(Math.max(0,1-(y/6)**2))*4.6; const o = y<-3?Math.sin(y*.8+k*2)*.8:0; for(let x=-w;x<=w;x+=.5){ const e = Math.abs(x)/(w+.01); b.px(x+o,y,e>.72?INKR[4]:x<-.4&&y<3?INKR[3]:y>3?INKR[1]:INKR[2]); } } b.rect(-2,-1,1,3,'#ffffff'); b.px(-1,3,'#ffffff'); b.px(3-k,-10,INKR[3]); finish(b,null,'#02080e'); }); };
/* --- φύλλα που του πέφτουν --- */
WAKES.owl = ['#4a9a92','#ff7a6a'];
let folios = []; const folioArt = k => sprite('folio'+k,16,14,8,7,b => { const a = k*.785, w = Math.abs(Math.cos(a))*2.4+.8, c = Math.cos(a*.5-.6), n = Math.sin(a*.5-.6)*.7; for(let x=-4.4;x<=4.4;x+=.5) for(let y=-w;y<=w;y+=.5){ const ln = w>1.6&&Math.round(y)===0&&Math.abs(x)<3; b.px(x*c-y*n,x*n+y*c,ln?PAGR[2]:y<-w+1?PAGR[5]:PAGR[4]); } finish(b,null,'#1a0c0a'); });
{ const drop = (b,n) => { for(let i=0;i<n&&folios.length<24;i++) folios.push({x:b.x+rand(-34,34),y:b.y-rand(10,46),vx:rand(-50,50),vy:-rand(10,70),l:rand(1.6,3),p:rand(0,6),F:b.F}); };
  const L0 = lordStep; lordStep = dt => { L0(dt); const b = bosses.find(b => b.kind==='owl'); if(b&&b.st!=='sleep'){ if(b.st!==b.lst){ if(b.st==='swoop'||b.st==='perch') drop(b,5); b.lst = b.st; } if(b.flash>0&&!b.lfl) drop(b,3); b.lfl = b.flash>0; if(Math.random()<dt*1.6) drop(b,1); if(b.st==='swoop') ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:b.dir,l:.2}); }
    for(const s of shots) if(s.k==='ink'&&Math.random()<dt*20) bits.push({x:s.x+rand(-2,2),y:s.y-6,vx:0,vy:rand(0,30),life:.3,c:Math.random()<.5?INKR[4]:INKR[3],s:1,g:60});
    if(folios.length){ for(const q of folios){ q.l -= dt; if(q.y<q.F-2){ q.vx += (-q.vx*1.6+Math.sin(t*3.4+q.p)*90)*dt; q.vy += (30-q.vy)*3*dt; q.x += q.vx*dt; q.y += q.vy*dt; } } folios = folios.filter(q => q.l>0); } };
  const D0 = runnerDraw; runnerDraw = vis => { D0(vis); for(const q of folios) if(vis(q.x,q.y)&&!(q.l<.4&&(q.l*30|0)&1)) blit(folioArt(q.y<q.F-2?Math.floor(t*7+q.p)%8:2),q.x,q.y,7,6); }; }
