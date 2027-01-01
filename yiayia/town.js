/* ============ ΦΑΝΑΡΟΥΠΟΛΗ: γεμίζει με όσους βοήθησες ============ */
const TOWN = {x:133,y:43,w:34,h:13};
const inTown = () => inQuarter() || p.x>TOWN.x*TS && p.x<(TOWN.x+TOWN.w)*TS && p.y>TOWN.y*TS && p.y<=(TOWN.y+TOWN.h)*TS+2;
/* σπίτια: x, δρόμος, ποιος μένει, πότε γυρίζει, πού στέκεται */
const HOMES = [
  {x:134,y:56,id:'martha',at:139,on:()=>save.r_martha},{x:140,y:56,id:'zach',at:145,on:()=>save.r_zach},
  {x:153,y:56,id:'snail',at:158,on:()=>save.r_snail},{x:159,y:56,id:'lazar',at:163,on:()=>save.sword>=2},
  {x:134,y:50,id:'monk',at:138.6,on:()=>save.r_monk},{x:140,y:50,id:'kleio',at:144,on:()=>save.r_kleio},
  {x:154,y:50,id:'nef',at:158.5,on:()=>save.r_nef},{x:160,y:50,id:'niko',at:163,on:()=>save.r_niko}
];
const back = h => !!save['in_'+h.id], townN = () => HOMES.filter(back).length;
function settle(far){ for(const h of HOMES){ const o = NPCS.find(n => n.id===h.id); o.x0 ??= o.x; o.y0 ??= o.y; if(!h.on()) save['in_'+h.id] = false; else if(!back(h) && far!==false && Math.hypot(p.x-o.x0*TS,p.y-o.y0*TS)>420 && !inTown()) save['in_'+h.id] = true; const b = back(h); o.x = b?h.at:o.x0; o.y = b?h.y:o.y0; } }
let wasTown = false;
function townStep(){ const n = inTown(); if(n&&!wasTown&&!dead&&!homeIn()) title('Kato Psomi'); wasTown = n; quarterStep(1/120); }

/* --- Φανή: το παιδί που έμεινε --- */
NPCS.push({id:'fani',x:151,y:56}); WHO.fani = ['Fani',4,1.25];
NPCART.fani = (b,t) => { const s=Math.round(Math.sin(t*2.4)); b.rect(-4,-5,3,5,'#40302a'); b.rect(2,-5,3,5,'#40302a'); b.poly([[-5,-16+s],[5,-16+s],[8,-4],[-8,-4]],'#4f5aa8'); b.rect(-7,-7,15,2,'#9aa8e0'); b.ell(1,-21+s,5.5,5.5,'#c49a78'); b.poly([[-6,-20+s],[-6,-27+s],[1,-29+s],[7,-25+s],[6,-23+s],[-2,-23+s],[-4,-17+s]],'#6a5240'); b.ell(-7,-24+s,2.5,2.5,'#6a5240'); b.rect(2,-22+s,2,2,'#1a1420'); b.rect(5,-22+s,1,2,'#1a1420'); b.line(5,-13+s,11,-15+s,'#c49a78',2); b.line(11,-15+s,11,-11+s,'#8b8f86'); b.rect(8,-11+s,7,8,'#8b8f86'); b.rect(9,-10+s,5,6,'#ffc84a'); b.rect(11,-9+s,1,3,'#ffffff'); };
DIALOG.fani = n => { const c = townN();
  if(save.tailor&&!save.s_mum){ save.s_mum = true; return ['My feet stopped hurting last night. Just like that, both of them. I thought, that’s it, she’s got to the top.','They’ve finished the jumper, haven’t they.','...I’ll leave the light on anyway.']; }
  if(save.k13&&c===HOMES.length) return save.eater?['We put the lamps out and brought the chairs outside. You can’t waste a moon like that.','She winked at me. I swear.']:['I counted them again. Eight. I keep counting, because I like the number.','If you get lost, look for a light. I’ll be underneath it.'];
  if(c===HOMES.length) return {lines:['Eight windows! Eight!','Nobody’s sleeping. Maria told Lazaros off for the noise, and then somebody brought out a guitar.','This is what I had so I wouldn’t be scared. Mum made it. I don’t need it now. You go to darker places.'],end:()=>{ save.k13 = true; store(); giveTo('k13',CHARMS.k13[0],'fani'); for(let i=0;i<5;i++) setTimeout(()=>mode==='play'&&bitsAt((138+i*6)*TS,46*TS,26,['#ffc84a','#ff8a6a','#8fe0cf','#c9b8d8'],150,60,3),i*260); }};
  if(!n) return ['Shh. I’m counting windows.','Eight houses. No lights. When the feasts stopped, everyone went out to find something to eat, each through a different door.','I hid under the stairs. There were biscuits under the stairs. Mum thought I’d gone too, so she went out to find me.','I stayed here so they’d know where to come back to.'];
  if(!c) return ['I light mine every night. It’s small, but you can see it from far off, if you look.','My gran went up the mountain with a tupper, like you. She was number ninety-six. She said she’d be back for the weekend.'];
  return [`${['','One window','Two windows','Three windows','Four windows','Five windows','Six windows','Seven windows'][c]}! Did you see? ${c===1?'It’s lit':'They’re lit'}!`,c<4?'It smells of soup. I’d forgotten what everyone smells like.':c<7?'Yesterday someone told me to go to bed. TO GO TO BED. It was wonderful.':'One’s missing. I try not to stare at it, so it won’t feel bad.']; };
CHARMS.k13 = ['Fani’s Little Lamp','Things you throw cost you less. There’s a sticker of a dolphin on the handle.'];
ICON.k13 = b => { b.line(-3,-7,3,-7,'#8b8f86'); b.rect(-5,-5,11,11,'#8b8f86'); b.rect(-3,-4,7,9,'#ffc84a'); b.rect(0,-2,1,5,'#ffffff'); b.rect(-6,6,13,2,'#8b8f86'); };

/* όταν γυρίσουν σπίτι, έχουν κάτι άλλο να πουν */
const HOMECOMING = {
  martha:['I swept the doorstep first. Then I remembered there’s no dust where nobody walks.','There will be now. Look at your shoes. Thank goodness.'],
  zach:['My house was two steps further left than I’d drawn it.','I corrected the house, not the map.'],
  snail:['We carry our house with us. But it’s nice to have somewhere to put it down.','Dewdrop made a friend. I can’t tell which one of them talks more.'],
  lazar:['They told me not to hammer at siesta time. I said it’s always siesta time.','They said, “Exactly.”'],
  monk:['They’ve given me a stall at the festival. It’s the first time anyone has looked at me without asking how long I’ve been in the fridge.'],
  kleio:['You can see people eating from here. I’ve never had data this good.','I’ve started a new graph. It goes up.'],
  nef:['The floor isn’t moving. I feel horribly seasick.','Nobody take me back.'],
  niko:['Listen. Nothing’s dripping.','I slept with my snorkel on the bedside table. On the bedside table!']
};
for(const id in HOMECOMING){ const old = DIALOG[id]; DIALOG[id] = n => { if(save['in_'+id]&&!save['s_'+id]){ save['s_'+id] = true; return HOMECOMING[id]; } return old(n); }; }
STONES.push({x:165,y:56,s:['KATO PSOMI','Residents: many, crossed out. Several, crossed out. In a child’s writing: “me”.']});

/* --- σπίτια, το μεγάλο φανάρι, γιορτή --- */
const HC = [['#d8683a','#b04a28','#f09a60'],['#3a80e0','#2860b8','#78b0f8'],['#d8683a','#b04a28','#f09a60'],['#3a80e0','#2860b8','#78b0f8'],['#e08a3a','#b86428','#f8b868'],['#e84a98','#b82c74','#ff8ac4'],['#3a80e0','#2860b8','#78b0f8'],['#d8683a','#b04a28','#f09a60']];
const houseArt = (i,lit) => sprite('house'+i+lit,84,96,42,90,b => {
  const [r,rd,rl] = HC[i], tall = i%3===1?10:i%3===2?4:0, T0 = -44-tall, W='#f4f6ff', WD='#ccd4ec', WL='#ffffff', B='#7ba4dc';
  b.rect(-28,T0,56,-T0,W); for(let y=T0;y<0;y++) for(let x=-28;x<28;x++){ const n=hash((x+90)>>2,(y+200)>>1); if(n>.8) b.px(x,y,WL); else if(n<.2||y>-5) b.px(x,y,WD); if(x>20) b.px(x,y,WD); }
  for(const x of [-28,-1,25]) b.rect(x,T0,3,-T0,B); b.rect(-28,-24,56,2,B); if(i&1) b.line(-25,-24,-2,T0+2,B,2); else b.line(2,T0+2,25,-24,B,2);
  const R = i%2?[[-35,T0+3],[-20,T0-22],[14,T0-22],[35,T0+3]]:[[-35,T0+3],[0,T0-28],[35,T0+3]]; b.poly(R,r); for(let y=T0-28;y<T0+3;y++) for(let x=-35;x<35;x++){ const k=(y+99)*b.w; const c=b.d[(y+90)*b.w+x+42]; if(c===K(r)&&((y&3)===3)) b.px(x,y,rd); else if(c===K(r)&&((x+((y>>2)&1)*4)&7)===0) b.px(x,y,rd); else if(c===K(r)&&x<0&&hash(x>>1,y)>.86) b.px(x,y,rl); }
  b.rect(14,T0-24,7,14,WD); b.rect(13,T0-26,9,3,B);
  const win = (x,y,w,h) => { b.rect(x-1,y-1,w+2,h+2,B); b.rect(x,y,w,h,lit?'#ffc84a':'#3c6494'); if(lit){ b.rect(x+1,y+1,w-2,h>>1,'#fff0a8'); b.rect(x,y+h-2,w,2,'#e08a34'); } else { b.line(x+1,y+h-3,x+4,y+1,'#2c2a3a'); } b.rect(x+(w>>1),y,1,h,B); b.rect(x,y+(h>>1),w,1,B); b.rect(x-2,y+h+1,w+4,2,WL); };
  win(-20,T0+6,12,11); if(tall>5) win(8,T0+8,10,9); win(9,-19,11,10); if(!(i%2)) b.ell(0,T0-10,4,4,B),b.ell(0,T0-10,2.6,2.6,lit?'#ffc84a':'#3c6494');
  b.rect(-20,-21,13,21,B); b.rect(-19,-20,11,20,lit?'#5aa0ec':'#4478b8'); b.rect(-14,-20,1,20,B); b.rect(-10,-10,1,2,'#ffc84a'); if(!lit){ b.line(-21,-17,-7,-10,'#8a6448',2); b.line(-21,-8,-7,-14,'#6a5240',2); b.line(10,-18,20,-11,'#6a5240',2); } else { b.rect(8,-7,13,3,'#6a5240'); for(let k=0;k<6;k++) b.px(9+k*2,-8-(k&1),['#ff8a6a','#ffe08a','#c9b8d8'][k%3]); }
});
const bigLamp = n => sprite('biglamp'+n,64,140,32,134,b => {
  b.rect(-3,-88,7,88,'#4b4f55'); b.rect(-2,-88,2,88,'#8b8f86'); b.poly([[-14,0],[-8,-9],[8,-9],[14,0]],'#4b4f55'); b.rect(-9,-10,19,2,'#8b8f86'); for(const y of [-30,-56]) b.rect(-5,y,11,3,'#8b8f86');
  b.poly([[-12,-92],[12,-92],[17,-118],[-17,-118]],n?'#e08a34':'#1c1826'); const h=Math.round(24*n/8); if(n){ b.poly([[-9,-93],[9,-93],[9+h*.2,-94-h],[-9-h*.2,-94-h]],'#ffc84a'); b.poly([[-4,-94],[4,-94],[3,-94-h*.8],[0,-96-h],[-3,-94-h*.8]],'#fff6d0'); }
  for(const x of [-1,1]) b.line(x*12,-92,x*17,-118,'#8b8f86',2); b.line(0,-92,0,-118,'#4b4f55'); b.rect(-14,-93,29,3,'#8b8f86'); b.poly([[-21,-118],[0,-131],[21,-118]],'#4b4f55'); b.line(-19,-119,0,-131,'#8b8f86'); b.rect(-1,-134,3,4,'#ffc84a');
});
function townDraw(cx,cy){
  if((TOWN.x+TOWN.w)*TS<cx||TOWN.x*TS>cx+VW||(TOWN.y+TOWN.h)*TS<cy-20||TOWN.y*TS>cy+VH+20) return; const n = townN(), fest = n===HOMES.length;
  /* σκιές από άλλα σπίτια πιο πίσω */
  for(let i=0;i<9;i++){ const X=(133.5+i*3.4)*TS, Y=(i%2?56:50)*TS, w=26+hash(i,6)*16|0, h=52+hash(i,7)*26|0; g.globalAlpha=.55; g.fillStyle='#0c1a20'; g.fillRect(X|0,Y-h,w,h); g.beginPath(); g.moveTo((X|0)-5,Y-h); g.lineTo((X|0)+w/2,Y-h-18); g.lineTo((X|0)+w+5,Y-h); g.fill(); g.globalAlpha=1; }
  g.drawImage(bigLamp(n),149*TS-32,56*TS-134); if(n) lamp(149*TS,56*TS-104,60+n*16,WARM);
  HOMES.forEach((h,i) => { const on = back(h), X=(h.x+2)*TS, Y=h.y*TS; g.drawImage(houseArt(i,on),X-42,Y-90); if(on){ lamp(X+14,Y-14,46,WARM); lamp(X-14,Y-34,46,WARM); const T0=-44-(i%3===1?10:i%3===2?4:0); for(let k=0;k<5;k++){ const a=(t*.35+k*.2+i*.13)%1; g.globalAlpha=.4*(1-a); g.fillStyle='#b8b4c4'; const r=2+a*4|0; g.fillRect(Math.round(X+17+Math.sin(a*5+i)*4+a*7),Math.round(Y+T0-28-a*26),r,r); } g.globalAlpha=1; } });
  /* σκοινιά με φαναράκια: ένα για κάθε σπίτι που άναψε */
  const CO=['#ff8a6a','#ffc84a','#8fe0cf','#c9b8d8'];
  for(let s=0;s<4;s++){ const X0=[133,149,133,149][s]*TS+(s%2?6:4), X1=[149,163.8,149,163.8][s]*TS-6, Y0=(s<2?44.2:50.6)*TS; if(s>1) continue; for(let k=0;k<=60;k++){ const a=k/60; g.fillStyle='#2a2430'; g.fillRect(Math.round(X0+(X1-X0)*a),Math.round(Y0+Math.sin(a*Math.PI)*16),3,1); } for(let k=1;k<9;k++){ const a=k/9, id=s*8+k-1, lit=fest||id<n*2, x=Math.round(X0+(X1-X0)*a), y=Math.round(Y0+Math.sin(a*Math.PI)*16+Math.sin(t*1.6+id)*.8); g.fillStyle='#1a1420'; g.fillRect(x-4,y+1,9,9); g.fillStyle=lit?CO[id%4]:'#2f2a38'; g.fillRect(x-3,y+2,7,7); if(lit){ g.fillStyle='#fff6d0'; g.fillRect(x-1,y+4,3,3); lamp(x,y+5,26,WARM); } } }
  if(fest) for(let i=0;i<16;i++){ const a=(t*(.03+hash(i,2)*.03)+hash(i,1))%1, x=Math.round((134+hash(i,3)*29)*TS+Math.sin(t*.8+i)*7), y=Math.round((56-a*12.6)*TS); g.globalAlpha=Math.min(1,a*8,(1-a)*5); g.fillStyle='#e08a34'; g.fillRect(x-2,y-3,5,6); g.fillStyle='#ffe08a'; g.fillRect(x-1,y-1,3,3); g.globalAlpha=1; if(i%3===0) lamp(x,y,26,WARM); }
}

/* ============ ΕΙΣΑΓΩΓΗ: πέντε εικόνες ============ */
const TALE = ['This morning, her grandson left for the top of Mount Olympus.','He forgot his lunch.','Nobody up there has had a home-cooked meal in two thousand years.','Everything between here and the summit is starving.','Yiayia put on her good slippers.'];
let tale = null;
function startTale(done){ tale = {i:-1,t:0,done}; mode = 'intro'; $('home').hidden = true; $('tale').hidden = false; SND.music('menu',1.5); taleNext(); }
function taleNext(){ if(!tale||tale.out) return; tale.i++; tale.t = 0; $('told').classList.remove('on'); if(tale.i>=TALE.length){ tale.out = true; SND.music(null,.8); setTimeout(() => { const d = tale.done; tale = null; $('tale').hidden = true; d(); },600); return; } const i = tale.i; setTimeout(() => { if(tale&&tale.i===i&&!tale.out){ $('told').textContent = TALE[i]; $('told').classList.add('on'); if(i===2) sfx('roar',{rate:.5,vol:.35}); } },450); }
$('tale').addEventListener('pointerdown',e => { e.preventDefault(); if(tale&&tale.t>.7) taleNext(); });
addEventListener('keydown',e => { if(mode==='intro'&&!e.repeat&&tale&&tale.t>.7){ e.preventDefault(); taleNext(); } });
const PW = 440, PH = 240;
function moonFace(b,x,y,r,shut){ for(let j=-r;j<=r;j++) for(let k=-r;k<=r;k++){ const d=Math.hypot(k,j); if(d<r) b.px(x+k,y+j,d>r-2?'#d8c9f0':hash((k+99)>>3,(j+99)>>3)>.84?'#d8cdf0':(k+j)>r*.7+bay(k+64,j+64)*14?'#cdbfe8':'#f6eeff'); } for(const s of [-1,1]) for(let q=0;q<=12;q++){ const a=Math.PI*q/12; b.rect(x+s*r*.38+Math.cos(a)*r*.17,y-r*.02+Math.sin(a)*r*(shut?.09:.12),2,2,'#7d6fb5'); } for(let q=0;q<=10;q++) b.rect(x-r*.1+q*r*.02,y+r*.42+Math.sin(q/10*Math.PI)*2,2,1,'#9d8ad8'); }
const taleArt = i => sprite('tale'+i,PW,PH,PW/2,PH/2,b => {
  const sky=(a,c,d)=>{ for(let y=-120;y<120;y++) for(let x=-220;x<220;x++){ const k=(y+120)/240+(bay(x+256,y+128)-.5)*.22; b.px(x,y,k<.34?a:k<.67?c:d); } }, stars=(n,c)=>{ for(let k=0;k<n;k++) b.px(hash(k,i+20)*440-220,hash(k,i+40)*150-120,c); };
  const hill=(y0,a,c,s)=>{ for(let x=-220;x<220;x++){ const y=y0+Math.sin(x*.021+s)*a+Math.sin(x*.057+s*3)*a*.4+hash(x>>1,s)*2; b.rect(x,Math.round(y),1,130-Math.round(y),c); } };
  const huts=(y0,lit,c)=>{ for(let k=0;k<15;k++){ const x=-205+k*29+hash(k,3)*8|0, w=15+hash(k,4)*9|0, h=13+hash(k,5)*14|0, y=y0+Math.sin(x*.021+1)*6|0; b.rect(x,y-h,w,h+14,c); b.poly([[x-4,y-h],[x+w/2,y-h-11],[x+w+4,y-h]],c); const f=lit?'#ffc84a':'#1c1836'; b.rect(x+3,y-h+4,3,4,f); b.rect(x+w-6,y-h+4,3,4,f); if(k%4===1){ b.rect(x+w+5,y-24,1,26,c); b.rect(x+w+3,y-28,5,5,lit?'#ffe08a':'#1c1836'); } } };
  if(i===0){ sky('#141034','#231c52','#3a2f74'); stars(90,'#d8c9f0'); moonFace(b,0,-48,46,false); hill(30,9,'#1f1a4a',4); hill(52,6,'#171238',1); huts(58,true,'#0f0c28'); hill(68,5,'#0a0820',1.4); }
  if(i===1){ sky('#160a16','#2c1220','#4a1c28'); for(const x of [-150,-88,88,150]){ b.rect(x-9,-120,18,220,'#1d0c18'); b.rect(x-9,-120,3,220,'#43202c'); b.rect(x-13,62,26,8,'#2a1220'); } b.poly([[-26,-120],[26,-120],[50,80],[-50,80]],'#5a2832'); for(let y=-120;y<80;y++) for(let x=-50;x<50;x++) if(bay(x+64,y+128)>.72&&Math.abs(x)<24+(y+120)*.12) b.px(x,y,'#8a4a4a'); b.rect(-220,78,440,50,'#120810'); b.rect(-220,78,440,2,'#5a2832'); for(const [x,h] of [[-70,22],[-56,15],[-44,27],[46,18],[58,30],[72,13]]){ b.rect(x,78-h,6,h,'#ecc888'); b.rect(x,78-h,2,h,'#fff3cf'); } }
  if(i===2){ sky('#0a0716','#150c22','#26102c'); stars(24,'#574a92'); for(let y=-104;y<12;y++) for(let x=-60;x<60;x++){ const d=Math.hypot(x,y+46); if(d<46) b.px(x,y,d>43&&x<-10?'#f6eeff':d>41&&x<-22&&bay(x+64,y+128)>.4?'#9d8ad8':'#0a0614'); } hill(34,9,'#110a20',4); hill(56,6,'#0c0718',1); huts(60,false,'#07040f'); hill(70,5,'#040208',1.4); }
  if(i===3){ sky('#0f0c28','#1a1540','#2a2158'); stars(50,'#7d6fb5'); for(let y=-40;y<40;y++) for(let x=-40;x<40;x++){ const d=Math.hypot(x,y); if(d<30) b.px(x+110,y-78,d>28?'#9d8ad8':'#0d0920'); } hill(20,14,'#17123a',2); for(let x=-220;x<220;x++){ const y=Math.round(62-x*.34+hash(x>>2,1)*3); b.rect(x,y,1,150,'#0a0820'); if(hash(x,2)>.6) b.rect(x,y-2,1,2,'#2a2158'); } }
  if(i===4){ sky('#05070a','#071014','#0a1a1c'); for(let k=0;k<11;k++){ let x=-210+k*42,y=-120; for(let q=0;q<60+hash(k,9)*70;q++){ b.rect(x,y,3-(q>50),1,'#0f2624'); y++; x+=hash(q,k)*2.2-1.1; } } b.rect(-220,58,440,70,'#04080a'); for(let x=-220;x<220;x++) if(hash(x,3)>.4) b.rect(x,58-hash(x,4)*5,1,5,Math.abs(x)<50?'#4f8a4a':'#16302a'); }
});
function taleScene(dt){ Pix.now++;
  if(!tale) return; tale.t += dt; mt += dt; const i=Math.min(tale.i,TALE.length-1), T=tale.t, w=ui.width, h=ui.height, wide=w>h, X=Math.round(w/2), Y=Math.round(wide?h/2+[4,-20,4,-26,-10][i]:h*.42), f=n=>Math.floor(mt*n);
  u.globalAlpha=1; u.fillStyle=['#141034','#160a16','#0a0716','#0f0c28','#05070a'][i]; u.fillRect(0,0,w,h); u.fillStyle=['#0a0820','#120810','#040208','#0a0820','#04080a'][i]; u.fillRect(0,Y,w,h); const dx=Math.round(Math.sin(T*.18)*4), dy=Math.round(-Math.min(6,T*1.1)); u.drawImage(taleArt(i),X-PW/2+dx,Y-PH/2+dy); const x0=X+dx, y0=Y+dy;
  const glow=(x,y,r,a=.35,c=WARM)=>{ u.globalCompositeOperation='lighter'; u.globalAlpha=a; u.drawImage(lightStamp(r,c),Math.round(x-r),Math.round(y-r)); u.globalAlpha=1; u.globalCompositeOperation='source-over'; };
  if(i===0){ glow(x0,y0-48,120,.22+.04*Math.sin(mt),PALE); for(let k=0;k<14;k++){ const a=(mt*.07+hash(k,1))%1; u.globalAlpha=(1-a)*.8; u.fillStyle='#ffc84a'; u.fillRect(Math.round(x0-200+hash(k,2)*400+Math.sin(mt+k)*5),Math.round(y0+50-a*96),2,2); } u.globalAlpha=1; }
  if(i===1){ const q=f(9)%2; for(const [x,H] of [[-67,22],[-53,15],[-41,27],[49,18],[61,30],[75,13]]){ u.fillStyle='#ff8a3c'; u.fillRect(x0+x-1,y0+74-H-q,3,4); u.fillStyle='#ffe08a'; u.fillRect(x0+x,y0+75-H,1,2); } u.imageSmoothingEnabled=false; u.drawImage(npcSprite('monk',mt),x0-80,y0+79-NPCOY*2,160,180); u.drawImage(emberArt(f(9)%4),x0-14,y0-14); glow(x0,y0-4,90,.4+.04*Math.sin(mt*8)); }
  if(i===2){ const o=Math.min(1,Math.max(0,(T-1)/1.4)); u.globalAlpha=o; for(const s of [-1,1]){ const ex=x0+s*17, ey=y0-50+Math.round(Math.sin(mt*1.3)); u.fillStyle='#d8322f'; u.fillRect(ex-6,ey,12,4); u.fillStyle='#ff8a6a'; u.fillRect(ex-3+Math.round(Math.sin(mt*.7)*2),ey+1,5,2); } for(let k=0;k<9;k++){ u.fillStyle='#f6eeff'; const x=x0-24+k*6, z=Math.round(Math.sin(k/8*Math.PI)*8); u.fillRect(x,y0-34+z,3,4+(k&1)*2); } u.globalAlpha=1; }
  if(i===3) for(let k=0;k<6;k++){ const a=((T*7+k*62)%372)-186, x=x0+a, y=y0+62-a*.34, out=a>40+k%3*22; const bob=Math.abs(Math.sin(mt*5+k))*2|0; u.fillStyle='#8f1b2b'; u.fillRect(Math.round(x)-4,Math.round(y)-13-bob,8,12); u.fillStyle='#d8322f'; u.fillRect(Math.round(x)-4,Math.round(y)-18-bob,8,8); u.fillRect(Math.round(x)-6,Math.round(y)-15-bob,3,4); u.fillStyle='#0a0c14'; u.fillRect(Math.round(x),Math.round(y)-15-bob,4,4); if(!out){ u.fillStyle='#ffe08a'; u.fillRect(Math.round(x)+6,Math.round(y)-15-bob,2,4); glow(x+7,y-13,26,.5); } else { u.fillStyle='#574a92'; u.fillRect(Math.round(x)+6,Math.round(y)-15-bob-f(5)%5,1,3); } }
  if(i===4){ const wake=T>2.2; for(let k=0;k<mscarf.length;k++) mscarf[k]={x:-4-k*2.4,y:wake?-13+Math.sin(mt*3+k*.6)*1.5:-9+k*.7}; u.drawImage(heroSprite({lean:wake?0:6,crouch:wake?3:7,f1:[9,0],f2:[6,0],cx:-1,cy:0,tx:-1,ty:wake?0:3,hand:[6,-7],ang:.25,blink:!wake||mt%3<.14,scarf:mscarf.map(o=>[o.x,o.y+4]),t:0}),x0-38,y0+2); glow(x0,y0+46,wake?64:40,wake?.4:.2); mscarf.forEach(o=>{o.x=-4;o.y=-15;}); }
  const n=Math.max(0,1-T*1.6, tale.out?Math.min(1,T*2):0); if(n>0){ u.fillStyle='#0a0c14'; u.globalAlpha=Math.ceil(n*8)/8; u.fillRect(0,0,w,h); u.globalAlpha=1; }
  G.imageSmoothingEnabled=false; G.drawImage(ui,0,0,ui.width*Z,ui.height*Z);
}
