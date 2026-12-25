/* ============ ΔΙΠΛΟ ΑΛΜΑ: φτερά από φως που ανοίγουν ψηλά, κατεβαίνουν με δύναμη και σκορπάνε ============ */
const BEAT = .44, BEAT_AT = [0,.035,.07,.1,.135,.175,.225,.285,.35];
/* γωνία μπράτσου (μοίρες, 0 μπροστά, -90 πάνω, -180 πίσω), άνοιγμα, πόσο μένουν πίσω οι άκρες, φτερά που μένουν */
const BEAT_POSE = [[-112,.55,14,9],[-128,.9,20,9],[-152,1.06,34,9],[-184,1.12,46,9],[-214,1.04,38,9],[-234,.92,20,9],[-242,.84,6,7],[-246,.78,-4,5],[-248,.72,-10,3]];
const WC = ['#ffffff','#e9fff8','#a9e6dc','#4fc4b0','#2a7f7c'], WF = ['#a9e6dc','#6fd0c0','#3fa598','#2a7f7c','#1d5a60'];
function beatWing(b,sx,sy,ang,k,lag,left,L,col,dir,f){
  const R = Math.PI/180, A = ang*R, e = [sx+Math.cos(A)*L*.36*k*dir,sy+Math.sin(A)*L*.36*k], B = A-lag*.35*R, w = [e[0]+Math.cos(B)*L*.34*k*dir,e[1]+Math.sin(B)*L*.34*k], N = 9;
  for(let i=0;i<N;i++){ const q = i/(N-1); if(f>5&&(i*5+2)%N>=left) continue;
    /* ρίζα πάνω στο κόκαλο, κατεύθυνση που γυρίζει σαν βεντάλια προς το σώμα */
    const u = 1-q, r = u>.5?[e[0]+(w[0]-e[0])*(u-.5)*2,e[1]+(w[1]-e[1])*(u-.5)*2]:[sx+(e[0]-sx)*u*2,sy+(e[1]-sy)*u*2];
    const D = A-(lag*(.4+u*.6)+q*62*(1-.25*(f<2)))*R*1, l = L*(.36+.34*Math.sin(u*2.2+.35))*(.6+.4*k), x1 = r[0]+Math.cos(D)*l*dir, y1 = r[1]+Math.sin(D)*l, mx = r[0]+(x1-r[0])*.55, my = r[1]+(y1-r[1])*.55, n = [-(y1-r[1])/l,(x1-r[0])/l], h = f>6?1:2.1;
    b.poly([[r[0]+n[0]*1.2,r[1]+n[1]*1.2],[mx+n[0]*h,my+n[1]*h],[x1,y1],[mx-n[0]*h,my-n[1]*h],[r[0]-n[0]*1.2,r[1]-n[1]*1.2]],col[i%2?2:1]);
    b.line(r[0],r[1],x1,y1,col[i%2?1:0]); b.line(mx-n[0]*h*dir,my-n[1]*h*dir,x1,y1,col[3]); }
  if(f<7){ b.line(sx,sy,e[0],e[1],col[2],2); b.line(e[0],e[1],w[0],w[1],col[1],2); b.line(sx,sy-1,e[0],e[1]-1,col[0]); b.line(e[0],e[1]-1,w[0],w[1]-1,col[0]); }
}
/* far: το μακρινό φτερό, πίσω από τον ήρωα και προς τα μπροστά */
const beatArt = (f,far) => plain('beat'+f+(far?'f':'n'),112,112,60,62,b => { const [a,k,lag,left] = BEAT_POSE[f];
  if(far) beatWing(b,1,-15,a+4,k*.86,lag,left,27,WF,-1,f); else beatWing(b,-3,-15,a,k,lag,left,36,WC,1,f); });
/* ο αέρας που σπρώχνουν τα φτερά: μένει εκεί που πήδηξες */
const beatRing = f => plain('bring'+f,72,26,36,13,b => { const r = [9,16,22,27,31][f], h = r*.24, col = [WC[0],WC[1],WC[2],WC[3],WC[4]][f]; for(let i=0;i<120;i++){ const a = i/120*6.2832, back = Math.sin(a)<0; if(f>1&&Math.sin(a*3+1.3)>[1,1,.55,.1,-.35][f]) continue; const x = Math.cos(a)*r, y = Math.sin(a)*h; b.px(x,y,back?WC[Math.min(4,f+2)]:col); if(!back&&f<3) b.px(x,y+1,WC[Math.min(4,f+1)]); } });
const beatPlume = f => plain('bplume'+f,11,9,5,4,b => { const q = [[-4,-1,4,1],[-3,-2,3,2],[-1,-3,1,3],[-3,2,3,-2]][f]; b.line(q[0],q[1],q[2],q[3],WC[2],2); b.line(q[0],q[1],q[2],q[3],WC[0]); b.px(q[2],q[3],WC[3]); });
let gusts = [];
function beatGo(){ p.flap = BEAT; gust(p.x,p.y); }
function gust(x,y){ const o = {x,y,t:t,L:[]}; for(let i=0;i<7;i++) o.L.push([rand(-15,15),rand(-24,-8),rand(-46,46),rand(8,46),rand(0,6),rand(.55,1),.09+i*.018]); if(gusts.length>3) gusts.shift(); gusts.push(o); }
const beatF = (a=BEAT-p.flap) => { let f = 0; while(f<8&&a>=BEAT_AT[f+1]) f++; return f; };
function gustDraw(){ for(let i=gusts.length;i--;){ const o = gusts[i], a = t-o.t; if(a>1.2||a<0){ gusts.splice(i,1); continue; }
  if(a<.3) blit(beatRing(Math.min(4,a/.06|0)),o.x,o.y+2+a*26,36,13);
  for(const [x,y,vx,vy,ph,life,d] of o.L){ const s = a-d; if(s<0||s>life) continue; const e = (1-Math.exp(-5*s))/5; if(s>life*.72&&Math.floor(t*30)%2) continue; blit(beatPlume(Math.floor(s*7+ph)%4),o.x+x+vx*e*2.4+Math.sin(s*6+ph)*3,o.y+y+vy*e*2.4+s*15,5,4); } } }
function beatDraw(far,x=p.x,y=p.y,left=p.face<0,age=BEAT-p.flap){ if(!(age<BEAT)) return; const f = beatF(age); if(far) lamp(x,y-14,[34,48,56,60,52,42,32,24,18][f],[120,230,210]); g.globalAlpha = [1,1,1,1,1,.9,.75,.55,.35][f]; blit(beatArt(f,far),x,y,60,62,left); g.globalAlpha = 1; }
/* το σώμα: μαζεύεται όσο ανοίγουν τα φτερά, τεντώνεται όταν κατεβαίνουν */
function beatPose(s,f=beatF()){ if(f<3){ s.crouch = [3,2,1][f]; s.f1 = [5,-7]; s.f2 = [-1,-5]; s.lean = 2; s.hand = [-5,-9]; } else if(f<7){ s.f1 = [2,1]; s.f2 = [-4,2]; s.lean = 1; s.hand = [-7,-13]; s.ang = 2.9; s.cy = (s.cy||0)-1; } }
/* το αντικείμενο στον κόσμο: τα ίδια φτερά, ανοιχτά και ήσυχα */
const wingItem = f => sprite('witem'+f,84,64,42,36,b => { const [a,k,lag] = [[-140,1,24],[-154,1.04,32],[-168,1.04,34],[-154,1,22]][f]; for(const d of [1,-1]) beatWing(b,-3*d,0,a,k,lag,9,26,WC,d,1); b.poly([[0,-8],[5,0],[0,9],[-5,0]],'#2a7f7c'); b.poly([[0,-7],[4,0],[0,7],[-4,0]],'#4fc4b0'); b.poly([[0,-6],[3,-1],[0,2],[-2,-1]],'#ffffff'); });
