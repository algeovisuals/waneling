/* ============ ΤΟ ΑΝΟΙΓΜΑ ΕΙΝΑΙ ΠΑΝΤΟΦΛΑ ============ η σκηνή ανοίγει και κλείνει μέσα από σιλουέτα παντόφλας, με το πον πον της.
   q: 0 κλειστό, 1 ανοιχτό. Πρώτα πετάγεται και στέκεται λίγο για να τη δεις, μετά ανοίγει ως έξω */
const IRP = [[-1.95,.62],[.95,.62],[1.14,.5],[1.2,.26],[1.12,0],[.93,-.24],[.64,-.42],[.3,-.53],[-.04,-.56],[-.3,-.5],[-.42,-.3],[-.47,0],[-.52,.3],[-1.2,.36],[-1.9,.3],[-2.04,.45]].map(([x,y]) => [x-.3,y-.1]);
let irG = new Uint8Array(0);
function slipIris(z,w,h,X,Y,q,col){ if(q>=1) return; const C = 3, W = Math.ceil(w/C)+2, H = Math.ceil(h/C)+2; if(irG.length<W*H) irG = new Uint8Array(W*H); irG.fill(0);
  const base = h*.4, far = Math.hypot(Math.max(X,w-X),Math.max(Y,h-Y))/.46, k = Math.max(0,q)/.5, S = k<1?base*(1+2.7*(k-1)**3+1.7*(k-1)**2):base*(far/base)**((k-1)**1.35);
  if(S>1) for(let j=0;j<H;j++){ const v = ((j-.5)*C-Y)/S, xs = []; for(let i=0,n=IRP.length;i<n;i++){ const [x0,y0] = IRP[i], [x1,y1] = IRP[(i+1)%n]; if((y0>v)!==(y1>v)) xs.push(x0+(v-y0)/(y1-y0)*(x1-x0)); } xs.sort((a,b) => a-b); const put = (a,b,c) => { const i0 = Math.max(0,Math.ceil((X+a*S)/C+.5)), i1 = Math.min(W-1,Math.floor((X+b*S)/C+.5)); for(let i=i0;i<=i1;i++) irG[j*W+i] = c; };
    for(let i=0;i+1<xs.length;i+=2) put(xs[i],xs[i+1],1); const blob = (x,y,R,c) => { const d = v-y, r = R, e = r*r-d*d; if(e>0){ const a = Math.sqrt(e); put(x-a,x+a,c); } }; for(let i=0;i<5;i++) blob(-.6-i*.03,-.5+i*.19,.12,4); blob(.06,-.8,.27,4); for(let i=0;i<9;i++) blob(.06+Math.cos(i*.698)*.24,-.8+Math.sin(i*.698)*.24,.09,4); if(v>.5&&v<.66) put(-2.26,.74,5); }
  for(let j=0;j<H;j++){ let s = 0, c0 = -1; for(let i=0;i<=W;i++){ let c = 9; if(i<W){ const o = j*W+i, m = irG[o]; c = !m?0:m===4?((j<H-1&&irG[o+W]!==4)||(i<W-1&&irG[o+1]!==4)?6:4):m>3?m:((i>0&&!irG[o-1])||(i<W-1&&!irG[o+1])||(j>0&&!irG[o-W])||(j<H-1&&!irG[o+W]))?m:3; } if(c!==c0){ if(c0!==-1&&c0!==3&&c0!==9){ z.fillStyle = c0===0?col:c0===2||c0===4?'#ffffff':c0===6?'#d4c4ec':c0===5?'#d84c90':'#ff8cc0'; z.fillRect((s-1)*C,(j-1)*C,(i-s)*C,C); } s = i; c0 = c; } } } }

window.yReady = 1; /* τελευταίο αρχείο: τώρα μπορεί να ξεκινήσει η εικόνα */
