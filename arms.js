/* ============ ΟΠΛΑ ============
   blade: το σπαθί των 112. clap: το γλωσσίδι της έβδομης καμπάνας, που ακούστηκε ως το φεγγάρι. pin: η βελόνα που έραψε τις κουκούλες.
   cd: πόσο συχνά, atk: πόσο μένει ενεργό, mul: δύναμη, wind: πόσο το σηκώνεις πριν πέσει, fire: φωτιά ανά χτύπημα */
const ARMS = {
  blade:{cd:.30,fast:.21,atk:.10,mul:1,heavy:1,wind:0,fire:1,len:.27,push:150,back:95,stop:[.06,.11],pogo:1},
  clap:{cd:.46,fast:.34,atk:.13,mul:2.1,heavy:1.3,wind:.16,fire:2,len:.38,push:250,back:50,stop:[.1,.15],pogo:1.12},
  pin:{cd:.2,fast:.15,atk:.08,mul:.68,heavy:.95,wind:0,fire:.7,len:.17,push:55,back:45,stop:[.025,.09],pogo:.94}
};
let ownArms = () => ['blade','clap','pin'].filter(k => k==='blade'||save[k]); const armId = () => save.arm&&save.arm!=='blade'&&save[save.arm]?save.arm:'blade', arm = () => ARMS[armId()];
function setArm(k,quiet){ if(armId()===k) return; save.arm = k; p.wind = 0; p.abuf = 0; p.swing = p.atk = 0; p.stitch = null; p.armT = .22; if(!quiet) sfx(k==='clap'?'clank':'equip',{rate:k==='clap'?.6:k==='pin'?1.7:1,vol:.8,gap:0}); bitsAt(p.x+p.face*8,p.y-14,9,k==='clap'?['#ffe08a','#c9822a']:k==='pin'?['#ffffff','#d8322f']:['#d5e6ea','#ffc84a'],70,30,2); }
const nextArm = () => { const L = ownArms(); return L[(L.indexOf(armId())+1)%L.length]; };
/* πού πιάνει το κάθε όπλο */
function armBox(dx,dy,L){
  if(armId()==='clap') return dy<0?[p.x-25-L/3,p.y-66-L,50+L*.66,50+L]:dy>0?[p.x-24-L/3,p.y-8,48+L*.66,40+L]:[dx>0?p.x-6:p.x-50-L,p.y-46,56+L,49];
  if(armId()==='pin'&&!p.heavy) return dy<0?[p.x-8,p.y-80-L,16,62+L]:dy>0?[p.x-9,p.y-4,18,46+L]:[dx>0?p.x-2:p.x-60-L,p.y-22,62+L,15];
  return null;
}
/* επιστρέφει true τη στιγμή που φεύγει το χτύπημα */
function armGo(dt){
  p.armT = Math.max(0,(p.armT||0)-dt); if(pressed.swap&&ownArms().length>1&&p.swing<=0&&!(p.wind>0)) setArm(nextArm());
  const A = arm(); if(p.hurtT>0||p.dash>0||p.dive) p.wind = 0;
  if(!A.wind||p.heavy&&pressed.attack){ p.wind = 0; return pressed.attack&&p.atkCd<=0; }
  p.abuf = pressed.attack?.22:Math.max(0,(p.abuf||0)-dt);
  if(p.wind>0){ p.wind -= dt; if(p.wind<=0){ p.wind = 0; p.atkCd = 0; return true; } return false; }
  if(p.abuf>0&&p.atkCd<=0){ p.abuf = 0; p.wind = A.wind*(has('k2')?.75:1); p.wdir = held.up?[0,-1]:held.down&&!p.floor?[0,1]:[p.face,0]; sfx('wing',{rate:.55,vol:.7}); } return false;
}
function armSwing(){ const A = arm(), k = armId(); p.atkCd = has('k2')?A.fast:A.cd; p.atk = A.atk; if(k==='clap'){ p.way = 1; if(p.wdir&&!p.heavy) p.dir = p.wdir; p.boom = p.dir[0]&&p.floor?.07:0; if(p.dir[0]&&p.floor) p.vx = p.face*90; } if(k==='pin'&&p.dir[0]&&!p.heavy) p.vx = p.floor?p.face*T.RUN*1.35:p.vx+p.face*40; }
/* το γλωσσίδι σκάει στο χώμα */
let booms = [];
function armStep(dt){ if(p.boom>0){ p.boom -= dt; if(p.boom<=0&&p.floor){ const x = p.x+p.face*36; if(solid(at(x/TS|0,(p.y+3)/TS|0))||at(x/TS|0,(p.y+3)/TS|0)===2){ booms.push({x,y:p.y,t:0}); quake(4); sfx('slam',{rate:1.5,vol:.55}); sfx('belln',{rate:.5,vol:.5,gap:0,vary:.04}); bitsAt(x,p.y-3,12,[ROCK[areaAt(x/TS|0,(p.y-4)/TS|0)].r[3],ROCK[areaAt(x/TS|0,(p.y-4)/TS|0)].t[1],'#ffe08a'],120,110,3); dust(x,p.y,8); } } } if(p.stitch&&((p.stitch.t -= dt)<=0||p.stitch.f.dead)) p.stitch = null; for(const o of booms) o.t += dt; if(booms.length) booms = booms.filter(o => o.t<.3); }
const armFire = () => { if(armId()==='staff') return matchFire(); const f = arm().fire; if(f>=1) return f; p.half = (p.half||0)+f; if(p.half>=1){ p.half -= 1; return 1; } return 0; };
/* η βελόνα: κάθε τέταρτο χτύπημα στον ίδιο εχθρό σφίγγει την κλωστή */
function stitchUp(f){ if(armId()!=='pin') return 0; if(p.stitch?.f!==f) p.stitch = {f,n:0}; p.stitch.n++; p.stitch.t = 1.1; if(p.stitch.n<4) return 0; p.stitch.n = 0; sfx('nova',{rate:1.8,vol:.45}); sfx('slash3',{rate:1.6,gap:0}); f.snap = .22; bitsAt(f.x,f.y-f.h/2,14,['#d8322f','#ff8a6a','#ffffff'],170,50,2); return 1; }

/* --- σχέδια στο χέρι --- */
function armDraw(b,s,ax,ay,ca,sa){
  if(s.arm==='clap'){ const L = 17, hot = s.fire, C = hot?['#ffe08a','#ff8a3c','#c4501e']:['#ffe9a0','#c9922e','#7a4c16'], hx = ax+ca*(L+3), hy = ay+sa*(L+3);
    b.line(ax-ca*6,ay-sa*6,ax+ca*L,ay+sa*L,'#4a2c20',3); b.line(ax-ca*5-sa*.6,ay-sa*5+ca*.6,ax+ca*(L-3),ay+sa*(L-3),'#8a5a3a',1); b.line(ax-ca*2,ay-sa*2,ax+ca*3,ay+sa*3,'#d8322f',3); b.ell(ax-ca*7,ay-sa*7,1.6,1.6,C[1]);
    b.ell(hx,hy,7,7,C[2]); b.ell(hx-.6,hy-.8,6,6,C[1]); b.ell(hx-1.8,hy-2.2,3,2.6,C[0]); b.ell(hx+ca*8,hy+sa*8,3,3,C[2]); b.ell(hx+ca*8-.6,hy+sa*8-.6,2,2,C[1]); b.line(hx-sa*6,hy+ca*6,hx+sa*6,hy-ca*6,save.sword&&!hot?edgeNow()[0]:C[2],save.sword?2:1); b.px(hx-2,hy-3,'#ffffff'); b.px(hx-1,hy-3,'#ffffff');
    if(hot) for(let i=0;i<5;i++){ const h = 2+hash(i,s.t)*5; b.line(hx-5+i*2.4,hy-5,hx-5+i*2.4,hy-5-h,i&1?'#ff8a3c':'#ffd060',1); } return true; }
  if(s.arm==='pin'){ const hot = s.fire, L = 27; for(let i=0;i<13;i++){ const q = i/12, w = Math.sin(q*7-(s.t||0)*.55)*2.4*q; b.px(ax-ca*(4+i*1.1)-sa*w,ay-sa*(4+i*1.1)+ca*w+q*q*5,i%4===3?'#ff8a6a':'#d8322f'); }
    b.line(ax-ca*5,ay-sa*5,ax+ca*L,ay+sa*L,hot?'#ff8a3c':save.sword?edgeNow()[0]:'#8fa4b0',2); b.line(ax-ca*4,ay-sa*4,ax+ca*(L+2),ay+sa*(L+2),hot?'#fff0a8':'#ffffff',1); b.ell(ax-ca*5,ay-sa*5,2.4,2.4,hot?'#ffc84a':'#d5e6ea'); b.px(ax-ca*5,ay-sa*5,'#140c14'); b.line(ax+ca*2-sa*2,ay+sa*2+ca*2,ax+ca*2+sa*2,ay+sa*2-ca*2,'#d8322f',2); return true; }
  return false;
}
const ease3 = x => 1-(1-Math.min(1,Math.max(0,x)))**3;
/* στάσεις του σώματος για κάθε όπλο. s: η στάση που βγήκε για το σπαθί */
function armPose(s,run){
  s.arm = p.mirror?'blade':armId(); if(s.arm==='blade'||p.sit||p.dash>0||p.cling||p.mend>.16) return;
  const base = p.dir&&p.dir[1]<0?-1.57:p.dir&&p.dir[1]>0?1.57:0;
  if(s.arm==='clap'){
    if(p.wind>0){ const k = 1-p.wind/(ARMS.clap.wind*(has('k2')?.75:1)), e = ease3(k), D = p.wdir||[1,0], up = D[1]<0, dn = D[1]>0; s.lean = up?1:-3-e*2; s.crouch = 2+Math.round(e*3); s.hand = up?[-3,-6+e*3]:dn?[-1,-25-e*3]:[-6-e*3,-20-e*4]; s.ang = up?2.4-e*.5:dn?-1.57:-1.9-e*.55; s.blink = false; if(p.floor){ s.f1 = [5,0]; s.f2 = [-8,0]; } s.ty = -2; return; }
    if(p.swing>0){ const e = ease3((p.swing+.045)/.1), late = p.swing>.2?(p.swing-.2)/.18:0; s.blink = false;
      if(p.dir[1]<0){ s.ang = 1.9-e*3.9; s.hand = [Math.cos(s.ang)*7+1,-14+Math.sin(s.ang)*9]; s.crouch = 0; s.lean = 2; }
      else if(p.dir[1]>0){ s.ang = -1.2+e*2.8; s.hand = [Math.cos(s.ang)*5+2,-13+Math.sin(s.ang)*8]; s.lean = 2; }
      else { s.ang = -2.4+e*3.05-late*.35; s.hand = [Math.cos(s.ang)*10+3,-13+Math.sin(s.ang)*9]; s.lean = 7-late*3; if(p.floor){ s.f1 = [11,0]; s.f2 = [-8,0]; s.crouch = 5-Math.round(late*2); } } return; }
    if((p.hold||0)>.2){ s.hand = [-8,-22]; s.ang = -2.4+(p.hold>CH1?Math.sin(t*40)*.05:0); return; }
    if(p.hurtT>0||p.cast>0) return; s.hand = [-3,-15]; s.ang = -2.45+(run?Math.sin(t*16)*.07:Math.sin(t*2.6)*.03); if(!run&&p.floor) s.lean = Math.max(s.lean,1); return; }
  if(p.swing>0&&!p.heavy){ const k = p.swing/ARMS.pin.len, e = ease3(k/.35), r = k>.55?(k-.55)/.45:0, q = 4+e*13-r*9; s.blink = false; s.ang = base+(p.way>0?-.05:.05); s.hand = p.dir[1]?[2,-12+Math.sin(base)*q]:[q,-14+(p.way>0?-2:1)]; if(p.dir[0]){ s.lean = 3+e*5-r*4; if(p.floor){ s.f1 = [6+e*7,0]; s.f2 = [-6-e*5,0]; s.crouch = 3; } } return; }
  if(p.swing>0||(p.hold||0)>.2||p.hurtT>0||p.cast>0) return; if(p.floor&&!run){ s.hand = [7,-10]; s.ang = -.42+Math.sin(t*2.4)*.05; } else if(run){ s.hand = [-5,-11]; s.ang = 2.95; }
}
/* --- ίχνη --- */
const thrustPix = new Pix(120,40,20,20);
function thrustSprite(f,way,fire,long){ const b = thrustPix.clear(), L = long?82:70, a = [0,0,18,40,58][f], z = [44,L,L+4,L+6,L+6][f], th = [5,5,3.6,2.4,1.4][f], C = fire?['#fff0a8','#ffc84a','#ff8a3c','#d8322f']:['#ffffff','#e8f4fa','#a8c4d4','#6f8fa4'];
  for(let x=a;x<z;x++){ const u = (x-a)/(z-a), w = th*Math.sin(Math.min(1,u*1.06)*Math.PI*.78+.35)*(u>.9?(1-u)*10:1); for(let y=-Math.ceil(w);y<=w;y++){ const k = Math.abs(y)/Math.max(.5,w); if(f>2&&bay(x+40,y+60)<(f-2)*.3) continue; b.px(x,y,k<.35?C[0]:k<.65?C[1]:k<.9?C[2]:C[3]); } }
  for(let i=0;i<z-a-6;i++){ const x = a+i, y = Math.sin(i*.22+f*1.3)*way*(6-f*.5)*Math.min(1,i/14); if(f<4||i%2) b.px(x,y,i%5?'#d8322f':'#ff8a6a'); } if(f===1||f===2) for(const [dx,dy] of [[3,-4],[6,0],[3,4],[-1,-7],[-1,7]]) b.px(z+dx-2,dy,C[0]); return b.done(); }
const boomArt = f => sprite('boom'+f,92,52,46,44,b => { const q = f/8, R = 10+ease3(q)*30, th = Math.max(1,6*(1-q)); for(let a=0;a<=60;a++){ const A = -Math.PI*a/60, c = Math.cos(A), s = Math.sin(A)*.42; for(let k=0;k<th;k++) if(bay(a,k+f)>q*.9-.15) b.px(c*(R-k),s*(R-k),k<th*.35?'#ffffff':k<th*.7?'#ffe08a':'#c9822a'); } for(let i=0;i<9;i++){ const x = (i-4)*(4+ease3(q)*4.6), H = (15-Math.abs(i-4)*2.4)*Math.sin(Math.min(1,q*1.25)*Math.PI); for(let y=0;y<H;y++) if(bay(i*3,y+f)>q*.8-.2) b.rect(x-(y<H*.5?1:0),-y,y<H*.5?3:1,1,y>H*.7?'#fff3c0':y>H*.35?'#d8a050':'#7a5430'); } if(f<4) for(let i=-5;i<6;i++) b.rect(i*4,0,3,1,'#ffffff'); });
function armTrail(){ const k = armId(), fire = p.fire>=fireMax()||p.lit>0; if(k==='blade'||p.heavy&&k==='pin') return false;
  if(k==='pin'){ const f = Math.min(5,Math.floor(p.swing/.03)); if(f<5){ const s = thrustSprite(f,p.way,fire,has('k1')); g.save(); g.translate(Math.round(p.x),Math.round(p.y-14+(p.dir[1]?0:p.way>0?-1:2))); if(p.dir[1]) g.rotate(p.dir[1]*Math.PI/2); else if(p.face<0) g.scale(-1,1); g.drawImage(s,-20,-20); g.restore(); lamp(p.x+p.dir[0]*40,p.y-14+p.dir[1]*36,44,fire?[255,170,90]:[215,235,255]); } return true; }
  const f = Math.min(6,Math.floor(p.swing/.036)); if(p.swing<.25){ const s = slashSprite(f,1*(p.dir[1]<0?-p.face:p.dir[1]>0?p.face:1),true,true), z = p.heavy?1.6:1.22; g.save(); g.translate(Math.round(p.x),Math.round(p.y-15)); if(p.dir[1]) g.rotate(p.dir[1]*Math.PI/2); else if(p.face<0) g.scale(-1,1); g.scale(z,z); g.drawImage(s,-56,-56); g.restore(); lamp(p.x+p.dir[0]*28,p.y-13+p.dir[1]*28,76,[255,210,130]); } return true; }
function armFx(){ for(const o of booms){ blit(boomArt(Math.min(8,Math.floor(o.t/.034))),o.x,o.y+1,46,44); lamp(o.x,o.y-8,60*(1-o.t/.3)+10,[255,220,140]); }
  /* κλωστές πάνω στον εχθρό, όσο μαζεύονται οι βελονιές */
  const S = p.stitch; if(S&&S.n>0&&!S.f.dead&&S.f.st!=='dead'){ for(let i=0;i<S.n;i++){ const x = Math.round(S.f.x+(i-1)*7), y = Math.round(S.f.y-S.f.h*.55+(i&1)*4); for(const [c,o] of [['#07080f',1],['#ff4a3a',0]]){ g.fillStyle = c; for(let k=-3;k<4;k++){ g.fillRect(x+k-o,y+k-o,1+o*2,1+o*2); g.fillRect(x+k-o,y-k-o,1+o*2,1+o*2); } } g.fillStyle = '#ffffff'; g.fillRect(x,y,1,1); } } }

/* --- πού βρίσκονται --- */
ITEMS.push({id:'clap',x:216,y:124},{id:'pin',x:126,y:123}); JARS_MOVE();
function JARS_MOVE(){ const i = JARS.findIndex(([x,y]) => x===124&&y===123); if(i>=0) JARS[i] = [143,126]; }
ICON.clap = b => { b.line(-7,7,1,-1,'#4a2c20',3); b.line(-7,6,0,-1,'#8a5a3a',1); b.line(-4,4,-2,2,'#d8322f',3); b.ell(3,-3,5.4,5.4,'#7a4c16'); b.ell(2.6,-3.4,4.4,4.4,'#c9922e'); b.ell(1.6,-4.6,2,1.8,'#ffe9a0'); b.ell(8,-8,2,2,'#c9922e'); b.px(1,-5,'#ffffff'); };
ICON.pin = b => { b.line(-7,8,8,-9,'#8fa4b0',2); b.line(-6,7,9,-9,'#ffffff',1); b.ell(-6,7,2.4,2.4,'#d5e6ea'); b.px(-6,7,'#140c14'); for(let i=0;i<12;i++) b.px(-7+i*1.1,3-Math.sin(i*.75)*3-i*.4,i%4===3?'#ff8a6a':'#d8322f'); };
BAG.clap = ['The Clapper','The tongue of the seventh bell. It has one word in it, and she heard it.']; BAG.pin = ['The Needle','A hundred and twelve hoods. It never pricked a finger it didn’t mean to.'];
const ARMNAME = {clap:'The Clapper',pin:'The Needle'};
/* η σπασμένη καμπάνα και ο πάγος που τα κρατούσαν */
const bellWreck = () => sprite('bell7',84,58,42,54,b => { b.poly([[-34,0],[-30,-20],[-20,-36],[-6,-43],[4,-40],[-2,-26],[4,-14],[-4,0]],'#8a5a1e'); b.poly([[-31,-2],[-27,-20],[-18,-34],[-7,-40],[-12,-26],[-18,-2]],'#c9922e'); b.poly([[-28,-4],[-24,-20],[-17,-31],[-20,-16],[-23,-4]],'#ffe08a'); b.rect(-36,-3,34,4,'#6a431e'); b.rect(-36,-3,34,1,'#e8b858'); b.poly([[12,0],[10,-12],[16,-24],[26,-28],[33,-14],[36,0]],'#8a5a1e'); b.poly([[24,-26],[31,-14],[34,-2],[28,-2],[24,-14]],'#c9922e'); b.rect(10,-3,28,4,'#6a431e'); b.rect(10,-3,28,1,'#e8b858'); for(const [x,y] of [[-9,-34],[-5,-24],[-8,-14],[16,-18],[14,-8]]) b.line(x,y,x+4,y+5,'#38220f'); b.ell(-14,-44,4,4,'#6a431e'); b.ell(-14,-44,2,2,'#0a0c14'); });
const iceWreck = open => sprite('icepin'+open,64,64,32,58,b => { b.poly([[-22,0],[-17,-20],[-10,-26],[-8,-42],[0,-50],[7,-40],[9,-24],[16,-18],[22,0]],open?'#28527a':'#3f7aa8'); b.poly([[-18,0],[-13,-18],[-7,-24],[-5,-40],[0,-48],[-1,-26],[-6,-10],[-8,0]],open?'#4c86b4':'#9ad4f0'); b.line(1,-46,4,-4,'#dff6ff'); b.line(-13,-16,-9,-2,'#ffffff'); b.line(12,-15,16,-3,'#6fb4dc'); for(const x of [-24,23]) b.poly([[x-4,0],[x,-9],[x+4,0]],'#6fb4dc'); });
function armProps(vis){ if(vis(250*TS,128*TS)) blit(bellWreck(),250*TS+8,128*TS,42,54); if(vis(92*TS,104*TS)){ const X = 92*TS+8, Y = 104*TS; if(save.pin) for(const [x,w,h] of [[-14,7,10],[-4,9,6],[9,8,13]]){ g.fillStyle = '#090b12'; g.fillRect(X+x-1,Y-h-1,w+2,h+1); g.fillStyle = '#3f7aa8'; g.fillRect(X+x,Y-h,w,h); g.fillStyle = '#9ad4f0'; g.fillRect(X+x,Y-h,3,h); g.fillStyle = '#ffffff'; g.fillRect(X+x,Y-h,w,1); } else { g.globalAlpha = .82; blit(iceWreck(0),X,Y,32,58); g.globalAlpha = 1; } } }
/* --- κουμπιά --- */
Object.assign(BTNC,{attackclap:['#33200c','#6a4418','#c9922e','#ffe9a0'],attackpin:['#2a1a2c','#5a2c44','#b85a6a','#ffd0c8'],swap:['#1c1724','#352c46','#5e5078','#d8c9f0']});
BICON.attackclap = (b,s,y) => { b.line(-s+1,y+s-1,1,y-1,'#38220f',4); b.line(-s+1,y+s-2,1,y-2,'#8a5a3a',2); b.line(-s+4,y+s-4,-s+6,y+s-6,'#d8322f',4); const r = s*.52; b.ell(s*.3,y-s*.3,r+1,r+1,'#5a3610'); b.ell(s*.3-.5,y-s*.3-.6,r,r,'#c9922e'); b.ell(s*.3-1.6,y-s*.3-2,r*.5,r*.42,'#ffe9a0'); b.ell(s*.86,y-s*.86,2,2,'#e8b858'); b.px(s*.3-2,y-s*.3-3,'#ffffff'); };
BICON.attackpin = (b,s,y) => { for(let i=0;i<s*2-1;i++) b.rect(-s+1+i,y+3-Math.sin(i*.62)*3.4-i*.35,1,2,i%4===3?'#ff8a6a':'#d8322f'); b.line(-s+2,y+s-2,s,y-s,'#5f7f8c',3); b.line(-s+2,y+s-3,s,y-s,'#ffffff',1); b.ell(-s+3,y+s-3,2.6,2.6,'#d5e6ea'); b.rect(-s+3,y+s-3,1,1,'#140c14'); };
for(const [k,f] of [['blade','attack'],['clap','attackclap'],['pin','attackpin']]){ BTNC['swap'+k] = BTNC.swap; BICON['swap'+k] = (b,s,y) => BICON[f](b,Math.max(4,s-1),y); }
const armBtn = n => n==='attack'&&armId()!=='blade'?'attack'+armId():n;
const swapOn = () => ownArms().length>1;
/* --- όσοι τα αναγνωρίζουν --- */
{ const L0 = DIALOG.lazar, F0 = DIALOG.fani, S0 = DIALOG.skinos;
  DIALOG.lazar = n => { if(save.clap&&!save.s_clap&&n){ save.s_clap = true; return ['Put that down. ...No. Don’t. Hold it higher.','That’s the seventh’s tongue. I cast it on a Tuesday. She rang once, and the whole sky leaned over to listen.','I looked for it for a hundred years so I could melt it. Hit something with it instead. Something that deserves it.']; } return L0(n); };
  DIALOG.fani = n => { if(save.pin&&!save.s_pin&&n){ save.s_pin = true; return ['That’s Mum’s! That’s the thin one!','She took her basket when she went out to find me. She must have dropped it.','She’ll be using the big one, then. She only uses the big one when she’s in a hurry.']; } return F0(n); };
  DIALOG.skinos = n => { if(save.art&&save.arm==='clap'&&!save.s_sk){ save.s_sk = true; return ['You’ve brought a bell to cut grass.','...Do it once. I want to see the grass’s face.']; } return S0(n); }; }
