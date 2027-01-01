/* ============ ΤΟ ΣΠΙΤΙ ΜΕ ΤΗΝ ΚΟΚΚΙΝΗ ΠΟΡΤΑ, ΑΠΟ ΜΕΣΑ ============
   Ένα δωμάτιο σκαμμένο σε βράχο που δεν τον φτάνει κανείς. Γεμίζει με ό,τι έχεις κάνει. */
const HX = 152, HY = 5, HW_ = 24, HH_ = 10, HRX = HX*TS, HRY = (HY+HH_)*TS, HOUT = [208,QF];
put_(HX,HY,HW_,HH_,0); zone_(HX-2,HY-2,HW_+4,HH_+4,0);
BENCHES.push([(HRX+346)/TS,HY+HH_]); REST.push(['The Red Door','Your own bed. The left side has gone soft already.']); const HBED = BENCHES.length-1;
const homeIn = () => p.x>=HRX&&p.x<=HRX+HW_*TS&&p.y>=HY*TS&&p.y<=HRY+2;
const HSPOT = {hin:[HOUT[0],HOUT[1],52],hout:[HX+24/TS,HY+HH_,54],hood:[HX+88/TS,HY+HH_,78],hpost:[HX+150/TS,HY+HH_,44],hmoon:[HX+198/TS,HY+HH_,44],hshelf:[HX+296/TS,HY+HH_,52]};
const homeReach = reach => { if(homeIn()){ for(const k in HSPOT) if(k!=='hin') reach(k,HSPOT[k][0],HSPOT[k][1],k==='hout'?17:20); } else if(built('yh')) reach('hin',HOUT[0],HOUT[1],15); };
function homeGo(in_){ sfx('lever',{rate:.7,vol:.5}); sfx('stomp',{rate:1.5,vol:.35}); fade = 1; p.x = in_?HRX+30:HOUT[0]*TS; p.y = in_?HRY:HOUT[1]*TS; p.vx = p.vy = 0; p.face = 1; p.safe = [p.x,p.y]; p.upUsed = 1; near = null; bits = []; shots = []; snap(); homeCam(); if(in_) title('The Red Door'); }
function homeCam(){ if(!homeIn()) return; const w = HW_*TS; cam.x = VW>=w?HRX+w/2:Math.max(HRX-10+VW/2,Math.min(HRX+w+10-VW/2,cam.x)); cam.y = HRY+22-Math.min(VH,198)/2-Math.max(0,(VH-198)/2-8); }

/* --- τι έφερες από τον καθένα τους, στη σειρά που στέκονται στα ράφια --- */
const TROPH = {
  linnet:['“We missed you.” The card. He signed it with a kiss.',(b) => { b.line(-3,-1,2,-10,'#6fa84a'); b.line(-2,-1,3,-9,'#c8ee7a'); b.rect(-4,-2,8,2,'#c9a06a'); }],
  boss:['Talos’s rubber stamp. It says PASSED. It’s never been used before.',b => { b.ell(0,-5,4,4,'#b8642f'); b.ell(-1,-6,2,2,'#ffc27a'); b.rect(-2,-1,5,1,'#6f3c22'); }],
  queen:['A piece of string from Demeter’s pig. It’s tied in a bow. You didn’t tie it.',b => { b.ell(-3,-5,2.4,2,'#8a5a3a'); b.ell(3,-5,2.4,2,'#8a5a3a'); b.px(-3,-5,'#33222a'); b.px(3,-5,'#33222a'); b.rect(-1,-6,3,3,'#c5d86a'); b.line(-1,-3,-4,0,'#7d9a3c'); b.line(1,-3,4,0,'#7d9a3c'); }],
  priest:['A tupper lid that doesn’t fit anything. He’s written the date on it.',b => { b.rect(-1,-9,4,8,'#ecc888'); b.rect(-1,-9,1,8,'#fff3cf'); b.rect(0,-11,1,2,'#33222a'); b.rect(-4,-1,9,1,'#d8322f'); }],
  wren:['A signed photograph of Apollo. You didn’t ask for it.',b => { b.line(-4,-1,4,-9,'#6fb0dc'); b.line(-3,-1,4,-8,'#e6f6ff'); b.rect(-5,-2,3,2,'#2c5f8c'); }],
  wolf:['A stick. The dog gave it to you. It’s the best thing he owns.',b => { b.poly([[-4,0],[-2,-8],[1,-11],[4,-4],[3,0]],'#6fa8d6'); b.poly([[-2,-1],[-1,-8],[1,-10],[1,-2]],'#b2e3f6'); b.px(0,-8,'#ffffff'); }],
  gears:['One grain of salt and one of pepper. They’re in the same jar.',b => { b.rect(-4,-5,4,5,'#8b8f86'); b.rect(-3,-7,2,2,'#dcd8bd'); b.rect(1,-6,4,6,'#b8642f'); b.rect(2,-8,2,2,'#e8a060'); }],
  owl:['Deborah’s “BACK IN 5 MINUTES” sign. She says she won’t be needing it. She’s taking an hour.',b => { b.line(-3,0,3,-11,'#cdb98c'); b.poly([[-1,-4],[-1,-9],[3,-12],[3,-7]],'#8fe0cf'); b.rect(-5,-2,5,2,'#2c5a5a'); }],
  shade:['There’s nothing in this spot. Your koumbara says she’d have dusted it.',b => { b.ell(0,-3,4,3,'#120a18'); b.px(-1,-4,'#ff4a3a'); b.px(2,-4,'#ff4a3a'); }],
  eater:['A crumb of moon, with a tooth mark. She said you could keep it.',b => { b.ell(0,-5,4,4,'#d8ccf4'); b.ell(-1,-6,2.4,2.4,'#ffffff'); b.ell(3,-7,2,2,'#28263a'); }],
  captain:['The Captain’s strike badge. It says BISCUITS NOW.',b => { b.ell(0,-5,4,4,'#c9822a'); b.ell(-.5,-5.5,3,3,'#ffc84a'); b.rect(0,-7,1,5,'#7a4e1c'); b.rect(-2,-4,5,1,'#7a4e1c'); }],
  angler:['A rubber duck. It’s been through a lot.',b => { b.line(-4,0,-3,-10,'#1a4a6a'); b.line(-3,-10,2,-10,'#1a4a6a'); b.ell(2,-6,2.6,2.6,'#9af0e0'); b.px(1,-7,'#ffffff'); }],
  keeper:['A jar of honey. The label says “for later”, in very large pawprints.',b => { b.rect(-3,-8,7,8,'#f0a830'); b.rect(-3,-8,2,8,'#ffe08a'); b.rect(-4,-10,9,2,'#c9a06a'); b.rect(0,-6,4,3,'#f4ecd0'); }],
  tailor:['One sleeve. They’re working on the other one.',b => { b.poly([[-4,0],[-3,-8],[4,-8],[5,0]],'#9aa0b0'); b.rect(-3,-8,2,7,'#e4e8f0'); for(let i=0;i<4;i++) b.px(1+i%2*2,-6+i,'#5a6070'); b.rect(-4,-1,10,1,'#d8322f'); }],
  suitor:['Table card number nineteen. Somebody’s crossed it out and put “one”.',b => { for(let i=0;i<24;i++) b.px(Math.cos(i*.26)*3.4,-4+Math.sin(i*.26)*3.4,i>11?'#ffe9a0':'#c9822a'); b.rect(-1,-10,3,3,'#ffffff'); b.px(1,-8,'#9ac4e8'); }],
  playact:['Half a mask, and a cork. He says you were a wonderful audience.',b => { b.poly([[-4,-9],[1,-10],[1,0],[-2,-1],[-4,-5]],'#fff8e0'); b.rect(-3,-6,2,1,'#33222a'); b.line(-1,-3,1,-2,'#c83038'); b.line(1,-10,1,0,'#c83038'); }],
  vesper:['The bill. It’s four metres long. At the bottom it says “on the house”.',b => { b.ell(0,-4,4,4,'#7a2f6a'); b.ell(0,-3,3,3,'#ff8a5a'); b.px(-2,-5,'#fff2c4'); b.rect(-1,-10,3,3,'#b88aa8'); b.rect(-1,-12,3,2,'#c9a06a'); }]
};
const tropAt = i => [HRX+272+i%7*15.5|0,HRY-38-(2-(i/7|0))*19], tropGot = () => BOSSES.filter(b => save[b.id]&&TROPH[b.id]);
/* --- γράμματα: έρχεται ένα για κάθε έναν που βοήθησες --- */
const POSTS = [
  ['p0',() => 1,['“The door sticks when it rains. Give it a push. It only wants to be asked. Hodge.”']],
  ['r_martha',() => save.r_martha,['“Don’t sit up knitting by one candle. I’ve sent two. And a lemon. Maria.”']],
  ['r_zach',() => save.r_zach,['“I’ve put your house on the map. It’s the only one I’ve coloured in. Zacharias.”']],
  ['r_snail',() => save.r_snail,['“Dewdrop asks if your house goes along with you when you walk. I said no. There were tears.”']],
  ['r_monk',() => save.r_monk,['An empty envelope, from Papa-Anselm.','When you open it, it smells of mint.']],
  ['r_kleio',() => save.r_kleio,['“I’ve started a graph about you. How tall are you? Don’t write ‘I used to be taller’. Clio.”']],
  ['r_ippo',() => save.r_ippo,['“Found crumbs by your door. Followed them for an hour. They were yours. Ippolyti.”']],
  ['r_violin',() => save.r_violin,['Five lines, and some notes on them. At the top: “Hum this when it’s too quiet. Arion.”']],
  ['r_niko',() => save.r_niko,['The paper’s still wet.','“Nice house. Very dry. Not for me. Nikos.”']],
  ['r_nef',() => save.r_nef,['“If something big goes past your round window and hoots, wave. It’s us. We’re only four hours late. Nephele.”']],
  ['r_wat',() => save.r_wat,['“Checked your door at one, at two and at three. Shut, shut, and at three you were standing in it. With a plate. Wat.”']],
  ['r_melpo',() => save.r_melpo,['“They wanted to sign it themselves.” Under that, five very small footprints, in honey.']],
  ['r_errata',() => save.r_errata,['“Dear frend. That wasn’t me, that was the worm. He’s sorry. He ate the other e. Errata.”']],
  ['s_hm',() => save.s_hm,['It’s a drawing. There’s you, and the house, and something with four legs.','On the back: “the stove. love, Fani.”']],
  ['luna',() => save.eater,['No name, no stamp. The paper gives off a little light of its own.','“I can see your lamp from here. What are you cooking?”']]
];
const postGot = () => POSTS.filter(q => q[1]()), postNew = () => { const R = save.hpost||''; return postGot().filter(q => !R.split(' ').includes(q[0])); };
let homeLit = -1, homeLitT = 0, homeBlow = 0, homeWasIn = false;
function homeUse(k){
  if(k==='hin') return homeGo(true); if(k==='hout') return homeGo(false);
  if(k==='hood'){ pause(true); showTab('hood'); return; }
  if(k==='hpost'){ const N = postNew(), G = postGot(); let q = N[0]; if(q) save.hpost = ((save.hpost||'')+' '+q[0]).trim(); else { save.hpi = ((save.hpi??-1)+1)%G.length; q = G[save.hpi]; } store(); sfx('page'); if(q[0]==='r_monk') homeBlow = 5; openTalk('stone',q[2]); return; }
  if(k==='hmoon'){ openTalk('stone',save.eater?[['There she is. She’s got the whole sky to look at, and she’s looking in here.'],['She’s fogged up the glass a little, on her side.'],['You wave. The light on the floor moves, very slightly.']][(save.hmn = ((save.hmn??-1)+1)%3)]:['A round window, and nothing in it.','Somebody measured it very carefully. It’s exactly as big as it needs to be.']); store(); return; }
  if(k==='hshelf'){ const T = tropGot(); if(!T.length){ openTalk('stone',['Three shelves. Hodge must have thought you’d have more things. He hasn’t seen the tuppers.']); return; } save.hsi = ((save.hsi??-1)+1)%T.length; store(); homeLit = BOSSES.indexOf(T[save.hsi]); homeLitT = 1; openTalk('stone',[TROPH[T[save.hsi].id][0]]); }
}

/* --- ζωγραφική --- */
const HWL = ['#1b1016','#2a1a20','#3a2429','#4c3030','#603e36','#7a5040'], HFL = ['#241318','#4a2c26','#6e4430','#95613e','#c08850'];
/* το δωμάτιο μια φορά: τοίχος, στέγη, πάτωμα, έπιπλα που δεν κουνιούνται */
const homeRoom = () => plain('homeroom',HW_*TS+48,232,24,196,b => { const W = HW_*TS, roofY = x => -118-Math.min(38,Math.min(x+6,W+6-x)*.62);
  for(let y=-196;y<36;y++) for(let x=-24;x<W+24;x++){ const B = bay(x+24,y+196);
    if(y>=0){ /* πάτωμα */ if(y<13&&x>=-9&&x<W+9){ const row = y<2?0:y<7?1:2, o = [0,21,44][row], s = (x+400+o)%58, q = .62-y*.035+vnoise(x*.35,y*3+row*30,3)*.3-.12+(hash((x+400+o)/58|0,row)-.5)*.16; b.px(x,y,y===0?HFL[4]:s===0||y===6||y===12?HFL[0]:HFL[Math.max(1,Math.min(3,Math.floor(q*4+B*.8)))]); } else if(y<30&&x>=-14&&x<W+14){ const r = (y-13)/8|0, m = (x+300+r%2*9)%18; b.px(x,y,(y-13)%8===7||m===17?'#120c12':(y-13)%8===0?'#4a3c42':hash((x+300+r%2*9)/18|0,r+7)>.6?'#372c34':'#2a2129'); } continue; }
    if(y<roofY(x)-9) continue;
    if(y<roofY(x)||x<0||x>=W){ /* στέγη κομμένη, τοίχος κομμένος */ if(x<-9||x>=W+9) continue; const top = y<roofY(x); if(top){ const d = roofY(x)-y; b.px(x,y,d>7?'#e8604a':d>5?'#a82a2c':d>4?'#5a1220':d>2?HWL[4]:HWL[2]); } else { const e = x<0?-x:x-W+1, r = (y+400)/8|0; b.px(x,y,(y+400)%8===7||e===9?'#120c12':(y+400)%8===0?'#5a4a50':hash(r,x<0?3:9)>.5?'#40343c':'#352b33'); } continue; }
    /* σανίδες στον τοίχο, πιο ζεστές κοντά στη σόμπα και στη λάμπα */ const k = x/16|0, L = Math.max(.98-Math.hypot((x-246)/190,(y+26)/130)*.85,.7-Math.hypot((x-30)/110,(y+66)/90)*.7,.62-Math.hypot((x-150)/90,(y+36)/80)*.7,.12), q = L*.8+vnoise(x*2.4,y*.22,6)*.2-.08+(hash(k,3)-.5)*.1; b.px(x,y,x%16===0?HWL[0]:x%16===1&&B>.4?HWL[Math.min(5,1+Math.floor(q*4+B*.6))]:HWL[Math.max(0,Math.min(4,Math.floor(q*4+B*.75)))]);
    if(y>-7) b.px(x,y,y===-7||y===-6?HWL[5]:HWL[2]); }
  /* δοκάρια: ένα οριζόντιο, δύο λοξά */
  for(let x=0;x<W;x++) for(let y=0;y<7;y++) b.px(x,-117+y,y===0?'#a87448':y===6?HWL[0]:HWL[Math.max(2,Math.min(5,4-(y>>1)+Math.floor(vnoise(x*.4,y*4,4)*2)))]);
  for(const x of [128,256]){ for(let y=-150;y<-117;y++) for(let i=0;i<6;i++) b.px(x+i,y,i===0?HWL[5]:i===5?HWL[0]:HWL[3]); }
  /* στρογγυλό παράθυρο: η κορνίζα, ο ουρανός μπαίνει ζωντανός */
  for(let y=-31;y<=31;y++) for(let x=-31;x<=31;x++){ const d = Math.hypot(x,y); if(d>31) continue; b.px(198+x,-74+y,d>30?'#120a0e':d>27?(x+y<-12?'#d8a468':x+y>14?'#55352a':'#8f5e3c'):d>26?'#2a161a':'#12102c'); }
  /* πόρτα */ b.rect(8,-54,34,54,'#1a0c12'); b.rect(9,-53,3,53,'#8f5e3c'); b.rect(38,-53,3,53,'#5a3a2a'); b.rect(9,-54,32,3,'#a87448'); for(let y=-51;y<0;y++) for(let x=12;x<38;x++){ const s = (x-12)%7, q = .6+vnoise(x*2,y*.3,3)*.4-(x-12)*.012; b.px(x,y,s===6?'#5a0f1c':s===0?'#e0503c':q>bay(x,y+99)*.5+.45?'#c8322f':'#a02428'); } for(const y of [-44,-14]){ b.rect(12,y,20,3,'#3a3c46'); b.rect(12,y,20,1,'#8b8f98'); b.px(29,y+1,'#d5dae2'); } b.rect(33,-26,3,3,'#ffc84a'); b.px(33,-26,'#fff6d0'); b.rect(33,-23,2,3,'#8a5a1c');
  /* ράγα για τις κουκούλες, δύο σειρές */
  for(const y of [-66,-40]){ b.rect(48,y,82,4,HWL[5]); b.rect(48,y,82,1,'#c08850'); b.rect(48,y+3,82,1,HWL[0]); for(let i=0;i<12;i++) b.rect(Math.round(52+i*6.4),y+2,2,3,'#d8a468'); }
  /* μπαούλο από κάτω */ b.rect(60,-15,48,15,'#5a3a2a'); b.rect(60,-15,48,2,'#a87448'); b.rect(60,-9,48,1,'#33222a'); b.rect(60,-1,48,1,'#241318'); for(const x of [64,101]){ b.rect(x,-15,3,15,'#3a3c46'); b.rect(x,-15,1,15,'#7a7e88'); } b.rect(82,-11,5,5,'#c9822a'); b.rect(82,-11,5,1,'#ffe08a'); b.rect(84,-9,1,2,'#33222a');
  /* μπότες που δεν είναι δικές σου */ for(const x of [113,121]){ b.rect(x,-9,4,7,'#4a3040'); b.rect(x,-9,4,1,'#7a5868'); b.rect(x,-3,6,3,'#4a3040'); b.rect(x,-1,6,1,'#1b1016'); }
  /* γραφείο */ b.rect(134,-24,40,3,'#a87448'); b.rect(134,-24,40,1,'#e0b078'); b.rect(134,-21,40,1,'#33222a'); b.rect(137,-20,3,20,'#6e4430'); b.rect(168,-20,3,20,'#55352a'); b.rect(141,-20,26,6,'#6e4430'); b.rect(141,-20,26,1,'#8f5e3c'); b.rect(153,-18,3,2,'#ffc84a');
  /* ράφια */ for(const i of [0,1,2]){ const y = -38-i*19; b.rect(263,y,112,3,'#8f5e3c'); b.rect(263,y,112,1,'#d8a468'); b.rect(263,y+3,112,1,HWL[0]); for(const x of [268,318,368]) b.poly([[x,y+3],[x+3,y+3],[x,y+8]],'#55352a'); }
  /* σόμπα */ b.rect(234,-156,7,116,'#2a2c36'); b.rect(234,-156,2,116,'#5c606c'); for(const y of [-104,-66]) b.rect(233,y,9,3,'#4b4f5a'); b.rect(222,-40,31,34,'#23242e'); b.rect(222,-40,3,34,'#4b4f5a'); b.rect(250,-40,3,34,'#15151c'); b.rect(219,-43,37,4,'#4b4f5a'); b.rect(219,-43,37,1,'#8b8f98'); b.rect(220,-7,35,2,'#4b4f5a'); for(const x of [223,248]) b.rect(x,-5,4,5,'#23242e'); b.rect(227,-31,21,16,'#0c0a10'); b.rect(226,-32,23,1,'#6a6e7a'); b.rect(226,-15,23,1,'#15151c');
  /* ξύλα */ for(const [x,y] of [[208,-3],[214,-3],[211,-8]]){ b.ell(x,y,3,3,'#6e4430'); b.ell(x,y,1.6,1.6,'#d8a468'); }
  /* κρεβάτι */ b.rect(376,-34,5,34,'#6e4430'); b.rect(376,-34,5,2,'#d8a468'); b.rect(318,-20,4,20,'#6e4430'); b.rect(318,-20,4,2,'#d8a468'); b.rect(322,-8,54,5,'#55352a'); b.rect(322,-8,54,1,'#8f5e3c'); b.rect(322,-14,54,6,'#e4d6c0'); b.rect(322,-10,54,2,'#b8a488'); b.ell(368,-16,7,4,'#f4ecd8'); b.rect(362,-14,14,2,'#c9b89c');
  /* το χαλί */ for(let y=0;y<5;y++) for(let x=0;x<92;x++){ if(x+y*0<y||x>91-y) continue; b.px(168+x,1+y,x<4+y||x>87-y?'#e8c08a':y===2&&x%8<4?'#ffc84a':(x>>3)%2?'#7a2c34':'#9a3a3c'); }
});
/* πάπλωμα: ένα μπάλωμα για κάθε μικρή ευχή */
const HQC = ['#6f9a4a','#e8b04a','#8fc4e0','#b8642f','#c9b8d8','#2c5a6a','#b05a8a','#d8b060','#4f7f78','#d8766a'];
const homeQuilt = () => { const n = MINIS.map(m => save[m.id]?1:0).join(''); return plain('hquilt'+n,42,16,0,16,b => { for(let i=0;i<10;i++){ const x = (i%5)*8, y = i<5?-15:-9, on = n[i]==='1', c = on?HQC[i]:i%2?'#4a3a44':'#54424c'; b.rect(x,y,8,i<5?6:9,c); if(on){ b.rect(x,y,8,1,'#ffffff44'.slice(0,7)==='#ffffff'?HQC[i]:c); b.px(x+3,y+2,'#fff3cf'); b.px(x+4,y+3,'#fff3cf'); b.px(x+4,y+2,HQC[(i+3)%10]); } for(let k=0;k<8;k+=2) b.px(x+k,y,'#33222a'); } b.rect(0,-1,40,1,'#33222a'); b.rect(0,-16,40,1,'#8a6a6a'); }); };
const hoodPeg = H => sprite('hpeg'+H.id,12,20,6,2,b => { const [a,m,d] = H.c; b.poly([[0,0],[2,0],[4,4],[3,8],[-2,8],[-3,4]],m); b.poly([[-1,1],[1,0],[0,8],[-2,8],[-3,4]],a); b.rect(-1,4,3,3,'#1a0c14'); b.rect(-2,8,5,4,m); b.rect(-2,8,1,5,a); b.rect(2,8,1,5,d); b.rect(-1,12,2,2,d); b.rect(-2,8,5,1,H.g[1]); });
const tropArt = id => sprite('trop_'+id,20,18,9,15,TROPH[id][1]);
/* το φεγγάρι στο τζάμι: κοιτάζει εσένα */
function homeMoon(X,Y){ const R = 26, sky = plain('hsky',54,54,27,27,b => { for(let y=-R;y<=R;y++) for(let x=-R;x<=R;x++){ if(Math.hypot(x,y)>R) continue; const v = (y+R)/(2*R); b.px(x,y,v+bay(x+32,y+32)*.3>.92?'#3a3f86':v+bay(x+32,y+32)*.3>.6?'#28296a':'#191945'); if(hash(x+40,y+40)>.985) b.px(x,y,hash(x,y)>.5?'#ffffff':'#8f8ad0'); } }); g.drawImage(sky,X-27,Y-27);
  if(save.eater){ const dx = Math.max(-2,Math.min(2,Math.round((p.x-X)/45))), up = Math.round(Math.sin(t*.5)*1), bl = t%5.3<.16;
    g.drawImage(plain('hmoonface',54,54,27,27,b => { for(let y=-R;y<=R;y++) for(let x=-R;x<=R;x++){ if(Math.hypot(x,y)>R||Math.hypot(x-5,y-10)>22) continue; const e = Math.hypot(x-5,y-10), l = 1-Math.hypot(x+3,y+2)/40, q = l*1.1+(vnoise(x+40,y+40,5)-.5)*.3; b.px(x,y,e>21?'#ffffff':q+bay(x+32,y+32)*.22>.92?'#fbf6ff':q+bay(x+32,y+32)*.22>.7?'#e6dcf8':'#c8baea'); } b.ell(-6,17,3,1.6,'#e8b8d8'); b.ell(16,17,3,1.6,'#e8b8d8'); }),X-27,Y-27+up);
    for(const s of [-2,12]){ g.fillStyle = '#3a2f6a'; if(bl) g.fillRect(X+s-2,Y+11+up,5,1); else { g.fillRect(X+s-1+dx,Y+7+up,3,6); g.fillStyle = '#ffffff'; g.fillRect(X+s-1+dx,Y+8+up,1,2); } } g.fillStyle = '#8a74b8'; g.fillRect(X+4,Y+17+up,3,1); g.fillRect(X+3,Y+16+up,1,1); g.fillRect(X+7,Y+16+up,1,1);
    if(save.r_nef&&t%34<4){ const u = (t%34)/4; g.fillStyle = '#ffe08a'; const x = -R+u*R*2; if(Math.hypot(x,-15)<R-2){ g.fillRect(Math.round(X+x),Y-15,2,1); g.fillStyle = '#c9822a'; g.fillRect(Math.round(X+x)-2,Y-14,5,1); } } }
  skyPane(X,Y); g.fillStyle = '#55352a'; g.fillRect(X-26,Y-1,53,2); g.fillRect(X-1,Y-26,2,53); g.fillStyle = '#a87448'; g.fillRect(X-26,Y-1,53,1); g.fillRect(X-1,Y-26,1,53); }
function homeDraw(cx,cy){ if(!homeIn()) return; const X = HRX, Y = HRY; homeBlow = Math.max(0,homeBlow-.016); g.fillStyle = '#07060b'; g.fillRect(cx,cy,VW,VH);
  g.drawImage(homeRoom(),X-24,Y-196); homeMoon(X+198,Y-74);
  /* κουρτίνα */ { const w = Math.sin(t*1.1)*1.2+(homeBlow>0?Math.sin(t*7)*Math.min(1,homeBlow)*7:0); g.fillStyle = '#55352a'; g.fillRect(X+160,Y-108,77,2); g.fillStyle = '#d8a468'; g.fillRect(X+160,Y-108,77,1); for(const s of [-1,1]) for(let y=0;y<62;y++){ const k = y/62, n = Math.round(9-Math.sin(k*3.14)*3), o = Math.round(w*k*k*1.4), x = s<0?X+162+o:X+235-n+o; g.fillStyle = '#7a1f2c'; g.fillRect(x,Y-106+y,n,1); g.fillStyle = '#b83a3c'; g.fillRect(x+1,Y-106+y,2,1); g.fillRect(x+5,Y-106+y,1,1); if(y>59){ g.fillStyle = '#ffc84a'; g.fillRect(x,Y-106+y,n,1); } } }
  /* κουκούλες που έχεις */ { const D = save.hd||{red:1}; COATS.forEach((h,i) => { if(!D[h.id]||hoodNow()===h) return; const a = i%12, x = Math.round(X+53+a*6.4), y = Y-(i<12?66:40)+4; g.drawImage(hoodPeg(h),x-6,y-2+(Math.sin(t*1.2+i)>.93?1:0)); }); }
  /* κρεμασμένα από το δοκάρι: ένα πράγμα από τον καθένα */ KEEPS.forEach((k,i) => { if(!save[k]) return; const x = i<5?52+i*23:i<7?151+(i-5)*98:262+(i-7)*23, L = i>5?3+i%2*3:9+(i*7)%5*2, a = Math.sin(t*.9+i*1.9)*.07+(homeBlow>0?Math.sin(t*6+i)*.2*Math.min(1,homeBlow):0); const ex = Math.round(X+x+Math.sin(a)*L), ey = Y-110+L; hangRope(g,X+x,Y-111,ex,ey); g.drawImage(icon(k),ex-12,ey-3); });
  /* τρόπαια */ BOSSES.forEach((b,i) => { if(!save[b.id]||!TROPH[b.id]) return; const [x,y] = tropAt(i); g.drawImage(tropArt(b.id),x-9,y-15); if(i===homeLit&&talk) lamp(x,y-6,22,[255,230,170]); else if(b.id==='angler') lamp(x+2,y-6,14,COLD); else if(b.id==='eater') lamp(x,y-5,14,PALE); });
  /* κεριά, γράμματα */ { for(const x of save.r_martha?[138,144]:[138]){ const h = x===138?9:6; g.fillStyle = '#ecc888'; g.fillRect(X+x,Y-24-h,3,h); g.fillStyle = '#fff3cf'; g.fillRect(X+x,Y-24-h,1,h); const f = Math.floor(t*9+x)%3-1; g.fillStyle = '#ff8a3c'; g.fillRect(X+x,Y-27-h,3,3); g.fillStyle = '#fff0a8'; g.fillRect(X+x+1+(f>0?1:0),Y-29-h,1,4); } lamp(X+141,Y-36,58,WARM);
    const n = Math.min(9,postGot().length-postNew().length); for(let i=0;i<n;i++){ const o = hash(i,8)*4|0; g.fillStyle = i%2?'#e4d6b8':'#f4ecd0'; g.fillRect(X+150+o,Y-26-i,11,1); g.fillStyle = '#a89470'; g.fillRect(X+150+o+(i*3)%9,Y-26-i,1,1); }
    if(postNew().length){ const y = Y-32+Math.round(Math.sin(t*2)*.6); g.drawImage(sprite('henv',18,14,2,2,b => { b.rect(0,0,12,8,'#f4ecd0'); b.rect(0,7,12,1,'#c9b48c'); b.line(0,0,5,4,'#b8a07a'); b.line(11,0,6,4,'#b8a07a'); b.rect(5,3,3,3,'#d8322f'); b.px(5,3,'#ff8a6a'); }),X+161,y-1); }
    if(save.s_hm) g.drawImage(plain('hfay',16,13,0,0,b => { b.rect(0,0,16,13,'#f0e6cc'); b.rect(0,12,16,1,'#b8a07a'); b.rect(2,6,2,4,'#d8322f'); b.px(2,5,'#d8322f'); b.rect(7,5,6,5,'#6fa8d6'); b.line(6,5,9,2,'#d8322f'); b.line(9,2,13,5,'#d8322f'); b.rect(9,7,2,3,'#c8322f'); b.px(13,1,'#ffc84a'); b.rect(1,10,13,1,'#6fa84a'); b.px(7,0,'#8b8f98'); }),X+144,Y-60); }
  /* σόμπα: φωτιά, ανταύγεια, βραστήρας */ { for(let i=0;i<9;i++){ const h = 4+Math.round((Math.sin(t*7+i*2.1)+Math.sin(t*11.3+i*1.3)+2)*1.9), x = X+228+i*2; g.fillStyle = '#d8462a'; g.fillRect(x,Y-16-h,2,h); g.fillStyle = '#ff8a3c'; g.fillRect(x,Y-16-(h*.7|0),2,h*.7|0); g.fillStyle = '#ffe08a'; g.fillRect(x,Y-16-(h*.35|0),2,h*.35|0); } g.fillStyle = '#3a2018'; g.fillRect(X+229,Y-17,17,2); g.fillStyle = '#4b4f5a'; for(const x of [233,240]) g.fillRect(X+x,Y-31,1,16); lamp(X+238,Y-22,96,[255,150,70]); lamp(X+238,Y-14,56,WARM);
    g.drawImage(sprite('hkettle',22,18,10,15,b => { b.ell(0,-5,6,5,'#4f7f78'); b.ell(-2,-7,2.4,2,'#8fc0b0'); b.rect(-5,-1,11,1,'#2c4a4c'); b.rect(-1,-11,3,1,'#c9822a'); b.line(5,-5,9,-8,'#4f7f78',2); b.line(-5,-9,0,-13,'#33222a'); b.line(0,-13,5,-9,'#33222a'); }),X+235,Y-58); for(let k=0;k<3;k++){ const a = (t*.4+k/3)%1; g.globalAlpha = .35*(1-a); g.fillStyle = '#e8e4f0'; g.fillRect(Math.round(X+254+Math.sin(a*6+k)*2+a*3),Math.round(Y-53-a*20),2,2); } g.globalAlpha = 1; }
  /* το ρεύμα κάτω από την πόρτα, και το φίδι που το κρατάει έξω */ g.drawImage(sprite('hdraft',40,10,2,7,b => { for(let i=0;i<30;i++){ const y = Math.round(Math.sin(i*.5)*.7); b.rect(i,-4+y,1,4,i%8<4?'#4f7f78':'#e8b04a'); } b.ell(31,-3,3,3,'#4f7f78'); b.px(32,-4,'#fff6d0'); b.px(35,-2,'#d8322f'); }),X+8,Y-7);
  /* φανάρι δίπλα στην πόρτα */ g.drawImage(sprite('hlant',14,20,6,2,b => { b.rect(0,-1,1,4,'#8b8f98'); b.rect(-3,3,7,2,'#4b4f5a'); b.rect(-2,5,5,7,'#ffc84a'); b.rect(-1,6,2,4,'#ffffff'); b.rect(-3,12,7,2,'#4b4f5a'); }),X+20,Y-84); lamp(X+27,Y-74,70,WARM);
  /* πάπλωμα */ g.drawImage(homeQuilt(),X+320+2,Y-17); lamp(X+350,Y-30,46,WARM);
  if(save.eater){ lamp(X+198,Y-68,60,PALE); lamp(X+186,Y-4,44,PALE); g.globalAlpha = .09; g.fillStyle = '#e8e0ff'; for(let y=0;y<46;y++){ const w = 40+y*.55; g.fillRect(Math.round(X+198-w/2-y*.35),Y-46+y,w|0,1); } g.globalAlpha = 1; } else lamp(X+198,Y-74,34,[90,96,190]);
  if(!paused&&Math.random()<.03) bits.push({x:X+rand(170,230),y:Y-rand(20,80),vx:rand(-3,3),vy:rand(-3,2),life:2.4,c:save.eater?'#d8ccf4':'#c9a06a',s:1,g:0,dust:1});
}
const KEEPS = ['r_martha','r_zach','r_snail','r_monk','r_kleio','r_ippo','r_violin','r_niko','r_nef','r_wat','r_melpo','r_errata'];
