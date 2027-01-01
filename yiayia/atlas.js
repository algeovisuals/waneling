/* ============ Ο ΧΑΡΤΗΣ: δική του οθόνη, ζουμ, σημάδια, υπόμνημα ============
   Τίποτα δεν φαίνεται πριν το βρεις: ούτε δωμάτιο, ούτε σημάδι, ούτε γραμμή στο υπόμνημα. */
const INK = [['#1c2f1e','#2f4f2c','#4f7a38','#b4d765'],['#3a1a1a','#5e2c28','#94503a','#ffb070'],['#16304a','#28527a','#4c86b4','#c3e8ff'],['#33190f','#5a2e1a','#8a4a28','#f0a050'],['#28224a','#453c7a','#6e62b0','#dcd0ff'],['#123230','#20544f','#358078','#9af0e0'],['#2a1022','#4a1c3a','#752f5a','#e070a8'],['#4a2c34','#7a4a50','#b07470','#ffd8c0'],['#0a2236','#123c58','#1f6484','#6ad0e8'],['#3a2408','#6a4410','#a06c1a','#ffd868']];
const PLACE = ['He came through here at nine. He said he wasn’t hungry. He is always hungry.','Two thousand years of offerings. Nobody ever offered them anything warm.','Boreas froze a little of everything, just in case. Then he lost the labels.','He has an oven that could do forty trays at once. He makes swords in it.','The stairs start here. There are nine thousand of them. There is also a lift, for gods.','Please take a number. The number being served is the one before yours. It is always the one before yours.','Somebody left the door open. He has been shouting about it since the Bronze Age.','All ferries are cancelled because of the strike. The strike is in its third millennium.','He has been in there since before the war. Do not ask which war.','Best honey in Greece. The bees unionised, and then the bears did.'];
const REST = [
  ['First Coffee','You sat down for one minute. You got up with a plan.'],['Bottom of the Well','People threw coins here. The coins are gone. The wishes aren’t.'],['Temple Porch','Visitors left their shoes here. Some of them are quite nice.'],['Inspector’s Threshold','Something heavy has walked past this table, many times, checking for dust.'],['Under the Extractor Fan','The seat is warm. It shouldn’t be.'],
  ['Windward Table','From here you can hear how far down it goes.'],['Snail’s Rest','The slime is dry. Mostly.'],['Thin Ice','Somebody has written “DEFROST ME” on it. In 1987.'],['The Forge Coffee Break','Black fingerprints on both arms. They’re his. There are also crumbs.'],['Waiting Area B','Three thousand people have sighed on this chair. It has sagged a little.'],
  ['Last Good Kiosk','After this one, coffee is a kind of rumour.'],['Bell Cellar','It still hums a little, if you sit very still. So does the wine.'],['Halfway Up','The wood is scratched with little slippers. A hundred and twelve.'],['Clio’s Step','A cup, a blanket, and a great many crossed out numbers.'],['The Pier','A pier with no ferry. There are still people in the queue.'],
  ['Top Deck','Somebody carved: “nearly there”. Somebody else carved it again.'],['Dry Pocket','The one bubble that never went up.'],['The Bath Mat','It was white once.'],['Ringside','The best seat in the house. The only one.'],['The Kafeneio','Small, and painted by a child.'],
  ['The Quiet Comb','Somebody filed the edges down, so nobody would get hurt.'],['Smoke Break','It smells of smoke and apology.'],['Before the Mirror','You sat here before. All of you did.']];
const KNOWN = {
  martha:'She sweeps the road, in case anyone’s coming.',zach:'Mapmaker. Mole. He is fairly sure which way north is.',snail:'She tells a story about a fridge, to someone who isn’t there.',drop:'Very small. Very sure she isn’t lost.',lazar:'He made the kitchen inspector. He hasn’t been allowed in the kitchen since.',monk:'He has been fasting for nine hundred years, by accident.',kleio:'She measured the moon every night, until there were tooth marks.',flame:'A wood stove. Someone’s grandmother left it here. It has opinions.',
  candle:'She burns so that people can carry a little of her home.',ippo:'She cleans the freezer, and writes down what everybody was hungry for.',violin:'He has been on ticket number nine for some time.',niko:'He came down for sponges. He says he’s going up tomorrow.',nef:'The ferry is named after her. She’d like it to leave.',kirix:'He announces everything. Nobody has answered since lunch.',fani:'She stayed, so that they’d know where to come back to.',skinos:'He taught the first of you, and the ninth, and the fortieth.',melpo:'Worker number forty thousand and twelve. Former.'};
const FELL = {boss:'The kitchen passed. He gave it a seven.',queen:'She had bread. She had bread with BUTTER.',priest:'He tasted one thing hot, and he went quiet.',wolf:'He had the meatballs. All of them. Nobody tell her.',gears:'They were passed at the same moment. That was all they wanted.',owl:'The window is closed. For once it’s because she’s having lunch.',shade:'She asked for the recipe.',eater:'He hiccuped. That was the moon.',captain:'The ferry sails at eight. He had two helpings first.',angler:'The plug is out. He had soup, in a towel.',keeper:'He is asleep on the sofa. He’s been promoted.',tailor:'The jumper is finished. It doesn’t fit anyone.'};

/* --- τι έχεις βρει --- */
let SPOTS = null, atlasT = 0;
const spots = () => SPOTS ??= [...BENCHES.map(([x,y],i) => ({id:'b'+i,x,y,i,type:'bench'})).filter(s => s.i!==HBED),...MOTHS.map(o => ({id:o.id,x:o.x,y:o.y,o,type:'moth'})),...LAMPS.map(o => ({id:o.id,x:o.x,y:o.y,type:'lamp'})),...BRAZ.map(o => ({id:o.id,x:o.x,y:o.y,type:'braz'})),...STONES.map((o,i) => ({id:'s'+i,x:o.x,y:o.y,o,type:'stone'})),{id:'bells',x:415,y:66,type:'bells'},{id:'town',x:150,y:50,type:'town'},
  ...['works','temple','moon','bells','lid','sky','vroot','varch','hive'].map(n => { const o = GATES[n]; return {id:'g_'+n,x:o.x+(o.w||1)/2-.5,y:o.y+o.h,n,type:'gate'}; }),...MINIS.map(d => ({id:'q_'+d.id,x:(d.L+d.R)/2|0,y:d.y,d,type:'near'})),...BOSSES.map(d => ({id:'k_'+d.id,x:(d.room[0]+d.room[1])/2,y:d.room[3],d,type:'boss'}))];
const cellSeen = (x,y) => seen.has((x/6|0)+(y/6|0)*100);
/* παλιές αποθηκεύσεις: ό,τι έδειχνε ήδη ο παλιός χάρτης μένει */
function foundOf(){ if(save.found) return save.found; const F = save.found = {}; for(const s of spots()) if(s.type==='boss'?save[s.d.id]:!['gate','near'].includes(s.type)&&cellSeen(s.x|0,s.y-1)) F[s.id] = 1; return F; }
function clearTo(x0,y0,x1,y1){ const n = Math.ceil(Math.hypot(x1-x0,y1-y0)/6); for(let i=1;i<n;i++){ const x = x0+(x1-x0)*i/n, y = y0+(y1-y0)*i/n; if(Math.hypot(x1-x,y1-y)<26) return true; const v = at(x/TS|0,y/TS|0); if(v===1||v===5||v===4) return false; } return true; }
function atlasStep(dt){
  if((atlasT -= dt)>0||dead||rush) return; atlasT = .2; const F = foundOf(), px = p.x, py = p.y-16; if(fight) F['k_'+fight.id] = 1;
  for(const s of spots()){ if(F[s.id]||s.type==='boss'||s.type==='near') continue; const X = s.x*TS+8, Y = s.y*TS-20; if(s.type==='town'){ if(inTown()) F.town = 1; continue; } if(Math.abs(X-px)<150&&Math.abs(Y-py)<96&&clearTo(px,py,X,Y)) F[s.id] = 1; }
}

/* --- σημάδια --- */
const KIND = {you:'You',town:'Village',bench:'Coffee stop',npc:'Someone you met',moth:'Pelican taxi',boss:'God',gate:'Shut gate',lamp:'Lamp',braz:'Barbecue',bells:'Bells',stone:'Blackboard',ember:'Your dropped dinner'};
const RANK = ['you','ember','town','boss','npc','bench','moth','bells','gate','lamp','braz','stone'];
const MARK = {
  you(b){ b.poly([[-7,6],[-7,-1],[-5,-6],[0,-9],[5,-7],[7,-2],[7,6],[3,8],[-4,8]],hoodNow().c[1]); b.poly([[-7,6],[-7,-1],[-5,-6],[-3,-6],[-4,0],[-3,8]],hoodNow().c[2]); b.line(-4,-6,1,-8,hoodNow().c[0]); b.ell(2,0,4.6,4.8,'#140c14'); b.rect(2,-2,3,4,'#ffc84a'); b.rect(3,-2,1,3,'#fff6d0'); b.line(-5,7,6,7,hoodNow().g[1]); },
  bench(b,on){ b.rect(-7,-1,11,2,'#c07a48'); b.rect(-7,-1,11,1,'#f0b878'); b.rect(-7,3,11,2,'#a0623c'); b.rect(-6,-1,2,9,'#6a3a2c'); b.rect(1,-1,2,9,'#6a3a2c'); b.rect(6,-5,1,13,'#8b8f86'); b.rect(4,-8,5,5,on?'#ffc84a':'#5a4a3a'); b.rect(5,-9,3,1,'#8b8f86'); if(on){ b.rect(5,-7,2,3,'#ffffff'); } },
  moth(b,on){ const c = on?['#fff3cf','#c9b8d8','#8a7a9e']:['#8a8694','#5e5a6c','#3e3a4c']; for(const k of [-1,1]){ b.poly([[k*1,-2],[k*8,-8],[k*9,-2],[k*4,2]],c[1]); b.poly([[k*1,1],[k*6,3],[k*5,8],[k*2,6]],c[2]); b.ell(k*6,-4,1.5,1.5,c[0]); b.line(k*1,-5,k*3,-9,c[1]); } b.rect(-1,-5,3,11,c[0]); if(on) b.px(0,-4,'#ffc84a'); },
  boss(b,beat){ const c = beat?['#a8a4b4','#6a6676','#403c4c']:['#ffffff','#f0dcb8','#a8805a']; for(const k of [-1,1]){ b.line(k*5,-3,k*8,-8,c[1],2); b.px(k*9,-9,c[0]); } b.ell(0,-1,6,5.4,c[1]); b.ell(-1,-3,4,2.6,c[0]); b.rect(-3,4,7,4,c[1]); b.rect(-3,7,7,1,c[2]); for(const x of [-1,1]) b.rect(x,5,1,3,c[2]); b.ell(-3,0,1.7,1.9,'#140c14'); b.ell(3,0,1.7,1.9,'#140c14'); b.px(0,3,'#140c14'); if(!beat){ b.px(-3,0,'#ff4a2a'); b.px(3,0,'#ff4a2a'); } else { b.line(-7,7,7,-7,'#8f1b2b',2); b.line(-7,6,6,-7,'#d8322f'); } },
  gate(b){ b.rect(-7,-7,15,15,'#38313e'); b.rect(-7,-7,15,2,'#a8a498'); b.rect(-7,6,15,2,'#6a6670'); for(let i=0;i<4;i++){ b.rect(-6+i*4,-5,2,11,'#8b8f86'); b.rect(-6+i*4,-5,1,11,'#dcd8bd'); } b.rect(-2,-1,5,4,'#c9822a'); b.rect(-2,-1,5,1,'#ffd070'); b.rect(0,0,1,2,'#140c14'); },
  lamp(b,on){ b.rect(-3,-9,7,2,'#8b8f86'); b.rect(0,-10,1,1,'#8b8f86'); b.rect(-4,-7,9,11,'#4b4f55'); b.rect(-3,-6,7,9,on?'#ffc84a':'#22202c'); if(on){ b.poly([[0,-5],[3,0],[1,3],[-1,3],[-2,0]],'#ffffff'); b.rect(0,0,1,2,'#ff8a3c'); } else b.line(-2,2,2,-4,'#4a4658'); b.rect(-5,4,11,2,'#8b8f86'); b.rect(-3,6,7,2,'#5a5f62'); },
  braz(b,on){ b.poly([[-8,1],[8,1],[5,6],[-5,6]],'#6a7078'); b.rect(-8,0,17,2,'#b8bcb4'); b.rect(-1,6,3,3,'#5a5f62'); if(on){ b.poly([[-5,0],[-4,-5],[0,-9],[3,-5],[6,-3],[5,0]],'#d8322f'); b.poly([[-3,0],[-1,-5],[1,-7],[4,-1],[3,0]],'#ff8a3c'); b.poly([[-1,0],[1,-4],[3,0]],'#ffe08a'); } else { b.rect(-5,-2,11,2,'#38313e'); b.px(-2,-3,'#6a6676'); b.px(3,-3,'#6a6676'); } },
  bells(b){ for(const [x,y,s] of [[-5,-3,3],[5,-3,3],[0,0,4]]){ b.poly([[x-s*.5,y-s],[x+s*.6,y-s],[x+s,y+s],[x-s,y+s]],'#c99a3a'); b.rect(x-s,y+s,s*2+1,1,'#ffe08a'); b.line(x-s*.4,y-s+1,x-s*.7,y+s-1,'#ffe08a'); b.rect(x,y+s+1,1,2,'#8a6428'); } b.rect(-8,-8,17,2,'#6a5240'); },
  stone(b,read){ b.poly([[-6,8],[-6,-4],[-3,-8],[3,-8],[6,-4],[6,8]],read?'#8a9298':'#5a6068'); b.poly([[-6,8],[-6,-4],[-3,-8],[-2,-8],[-4,-3],[-4,8]],read?'#c0c8cc':'#7a8288'); for(let i=0;i<4;i++) b.rect(-2,-4+i*3,i%2?4:6,1,read?'#2a3038':'#3c4248'); b.rect(-7,7,15,2,'#4b4f55'); },
  town(b,n){ b.poly([[-9,-1],[-4,-7],[1,-1]],'#d8322f'); b.poly([[-1,1],[4,-5],[10,1]],'#8f1b2b'); b.line(-9,-1,-4,-6,'#ff8a6a'); b.rect(-8,-1,8,9,'#c49a78'); b.rect(0,1,9,7,'#8a6448'); b.rect(-6,2,3,3,n>0?'#ffe08a':'#2a2430'); b.rect(3,3,3,3,n>3?'#ffe08a':'#2a2430'); b.rect(-10,8,21,1,'#6f9f45'); },
  ember(b){ b.poly([[0,-10],[4,-4],[6,1],[3,7],[-3,7],[-5,1],[-3,-4]],'#d8322f'); b.poly([[0,-5],[3,1],[2,6],[-2,6],[-3,1]],'#ff8a3c'); b.poly([[0,0],[1,3],[0,6],[-1,3]],'#ffffff'); }
};
const markArt = (type,on) => sprite('mark'+type+on+(type==='you'?hoodNow().id:''),26,26,12,13,b => MARK[type](b,on));
/* πρόσωπα: κομμένα από την ίδια τη φιγούρα, μέσα σε χρυσό δαχτυλίδι */
const HEADS = {martha:[33,26],zach:[36,20],snail:[54,27],drop:[38,43],lazar:[33,17],monk:[31,28],kleio:[30,21],flame:[32,24],candle:[30,36],ippo:[34,21],violin:[33,17],niko:[34,21],nef:[32,31],kirix:[32,17],skinos:[34,13],fani:[32,31],melpo:[24,31]}, faces = {};
function headArt(id){ if(faces[id]) return faces[id]; const c = mk(26,26), z = c.getContext('2d'), [x,y] = HEADS[id]||[33,20], im = npcSprite(id,1.2).getContext('2d').getImageData(x,y+NPCOY-60,17,17), b = new Pix(26,26,12,13), ring = (d,l) => d>8.4?'#090b12':l>.5?'#fff3c0':l>-.2?'#e8b858':'#8a5a24';
  for(let j=-10;j<=10;j++) for(let i=-10;i<=10;i++){ const d = Math.hypot(i,j); if(d>9.4) continue; if(d>7.4){ b.px(i,j,ring(d,(-i*.62-j*.78)/d)); continue; } const q = ((j+8)*17+i+8)*4, a = im.data[q+3]; b.px(i,j,a?'#'+[0,1,2].map(k => im.data[q+k].toString(16).padStart(2,'0')).join(''):j>2?'#33405e':'#222c46'); }
  z.drawImage(b.done(),0,0); return faces[id] = c; }
function marksNow(){
  const F = foundOf(), L = []; for(const s of spots()){ if(!F[s.id]) continue; const m = {id:s.id,type:s.type,x:s.x+.5,y:s.y-1};
    if(s.type==='bench'){ const on = save.bench===s.i; Object.assign(m,{on,name:(REST[s.i]||['Bench'])[0],text:(REST[s.i]||['',''])[1]}); }
    if(s.type==='moth'){ const on = !!save[s.id]; Object.assign(m,{on,name:on?s.o.name:'A sleeping pelican',text:on?'He knows the way to every other taxi post that knows you.':'He’s off duty. He’s been off duty for a long while.'}); }
    if(s.type==='lamp'){ const on = !!save[s.id]; Object.assign(m,{on,name:on?'Lit lamp':'Dark lamp',text:on?'It burns with a fire that was earned.':'Cold. There’s a moth in it, asleep.'}); }
    if(s.type==='braz'){ const on = !!save[s.id]; Object.assign(m,{on,name:on?'Lit barbecue':'Cold barbecue',text:on?'The meatball came a long way to get here.':'Too far away for anyone’s hand.'}); }
    if(s.type==='bells') Object.assign(m,{on:false,name:'Three Bells',text:save.belldone?'They said what they had to say.':'One for the sky, one for the earth, one for whoever stands between.'});
    if(s.type==='town'){ const n = townN(); Object.assign(m,{x:150.5,y:49,on:n,name:'Kato Psomi',text:(n?`Eight houses. ${n===8?'Every window is lit.':n===1?'One window is lit.':n+' windows are lit.'}`:'Eight houses, and one small light.')+townLine()}); }
    if(s.type==='gate'){ if(!GATES[s.n].shut) continue; Object.assign(m,{on:false,y:s.y-GATES[s.n].h/2,name:'Shut gate',text:'Whoever closed it meant it.'}); }
    if(s.type==='stone'){ const r = !!F['r'+s.id]; Object.assign(m,{on:r,name:s.o.hat?'A straw hat':'Blackboard',text:r?s.o.s.join('\n'):s.o.hat?'Somebody put it down carefully.':'You walked past it.'}); }
    if(s.type==='near'){ const on = !!save[s.d.id]; Object.assign(m,{on,y:s.y-2,name:s.d.name,text:on?s.d.wish:'It’s still there. It’s still hungry.'}); }
    if(s.type==='boss'){ const on = !!save[s.d.id]; Object.assign(m,{on,y:s.y-3,name:s.d.name,text:on?FELL[s.d.id]:'You left. It didn’t.'}); }
    L.push(m); }
  for(const o of NPCS) if(save['t_'+o.id]&&!(o.id==='drop'&&save.child)) L.push({id:'n_'+o.id,type:o.id==='obol'?'shop':'npc',npc:o.id,x:o.x+.5,y:o.y-1,on:0,name:WHO[o.id][0],text:KNOWN[o.id]||''});
  if(save.ember) L.push({id:'ember',type:'ember',x:save.ember.x/TS,y:save.ember.y/TS-1,on:0,name:'Your dropped dinner',text:'It’s still warm where you left it. Nobody’s dared touch it.'+(save.ember.c?`\n${save.ember.c} ${save.ember.c===1?'coin lies':'coins lie'} beside it.`:'')});
  L.push(...pinMarks()); L.push({id:'you',type:'you',x:homeIn()?HOUT[0]:inSpine()?MX/TS:p.x/TS,y:(homeIn()?HOUT[1]:inSpine()?MF:p.y/TS)-1,on:0,name:'You',text:(save.hood||'red')==='red'?'Small, on foot, and not finished yet.':'Small, and not finished yet.'}); return L.sort((a,b) => RANK.indexOf(a.type)-RANK.indexOf(b.type));
}

/* --- το μελάνι: δύο εικόνες, μία για μακριά και μία για κοντά --- */
let A0 = null;
function inkMap(){
  const N = MW*MH, V = new Uint8Array(N), Q = [], go = (x,y) => { x|=0; y|=0; if(x<0||y<0||x>=MW||y>=MH) return; const i = y*MW+x; if(V[i]||map[i]===1||map[i]===5||!cellSeen(x,y)) return; V[i] = 1; Q.push(i); };
  /* ξεκινά από όπου έχεις πατήσει και απλώνεται, άρα ένα κρυφό δωμάτιο δεν φαίνεται πίσω από τον τοίχο του */
  const drop = (x,y) => { for(let j=-3;j<2;j++) for(let i=-1;i<2;i++) go(x+i,y+j); }; drop(p.x/TS,p.y/TS); drop(START[0],START[1]); const F = foundOf(); for(const s of spots()) if(F[s.id]&&s.type!=='gate') drop(s.x,s.y); for(const o of NPCS) if(save['t_'+o.id]) drop(o.x,o.y); if(save.ember) drop(save.ember.x/TS,save.ember.y/TS); for(const o of ITEMS) if(save[o.id]) drop(o.x,o.y);
  for(let h=0;h<Q.length;h++){ const i = Q[h], x = i%MW, y = i/MW|0; go(x+1,y); go(x-1,y); go(x,y+1); go(x,y-1); }
  let x0=1e9,y0=1e9,x1=0,y1=0; for(const i of Q){ const x = i%MW, y = i/MW|0; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
  const far = mk(MW,MH), near4 = mk(MW*4,MH*4), fz = far.getContext('2d'), nz = near4.getContext('2d'), a = fz.createImageData(MW,MH), b = nz.createImageData(MW*4,MH*4), fa = new Uint32Array(a.data.buffer), fb = new Uint32Array(b.data.buffer), W4 = MW*4;
  const C = INK.map(r => r.map(c => K(c))), rock = ['#22301f','#36211c','#20344c','#33221a','#2c2748','#1a3532','#321a2a','#4c3436','#152c40','#3c2a10','#343a54','#3a1c1c','#4a2c48','#22265a','#24364c','#282650'].map(c => K(c)), edge = K('#07080f'), bar = K('#dcd8bd'), bar2 = K('#6a6670'), spike = K('#f0e4d0'), spikeD = K('#a04a48'), wood = K('#e8b878'), hz = K('#1d2238'), hz2 = K('#141828');
  const vis = (x,y) => x>=0&&y>=0&&x<MW&&y<MH&&V[y*MW+x]===1, rk = (x,y) => { const v = x<0||y<0||x>=MW||y>=MH?1:map[y*MW+x]; return v===1||v===5; }, open = (x,y) => !rk(x,y)&&!vis(x,y);
  const put = (x,y,i,j,c) => { fb[(y*4+j)*W4+x*4+i] = c; };
  for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){ const i = y*MW+x;
    if(V[i]){ const v = map[i], R = areaAt(x,y), c = C[R], u0 = rk(x,y-1), d0 = rk(x,y+1), l0 = rk(x-1,y), r0 = rk(x+1,y), sea = R===8&&y>=WATER; let f = 0; for(let k=1;k<4&&!f;k++) if(open(x+k,y)||open(x-k,y)||open(x,y+k)||open(x,y-k)) f = (4-k)/4;
      let h = 0; for(let k=1;k<5;k++) if(rk(x,y+k)){ h = (5-k)/5; break; } const n = hash(x>>2,y>>2)*.3;
      for(let j=0;j<4;j++) for(let q=0;q<4;q++){ const X = x*4+q, Y = y*4+j, B = bay(X,Y); if(f&&B<f) { if(B>f-.18) put(x,y,q,j,c[0]); continue; } let k = h*.75+n+(sea?.18:0)>B?c[1]:c[0];
        if(d0&&j===3||u0&&j===0||l0&&q===0||r0&&q===3) k = d0&&j===3?c[3]:c[2]; else if(d0&&j===2&&B>.4) k = c[2]; put(x,y,q,j,k); }
      if(sea&&y===WATER){ for(let q=0;q<4;q++) put(x,y,q,(x+q>>1)&1,c[3]); } if(v===2||v===6) for(let q=0;q<4;q++) if(v===2||q!==1){ put(x,y,q,0,v===6?wood:c[3]); put(x,y,q,1,c[2]); } if(v===3){ for(const [q,j] of [[1,1],[1,2],[0,3],[1,3],[2,3]]) put(x,y,q,j,j===1?spike:spikeD); } if(v===4) for(let j=0;j<4;j++){ put(x,y,1,j,bar); put(x,y,2,j,bar2); }
      if(f<.7) fa[i] = v===4?bar:v===3?spikeD:v===2?c[3]:d0?c[3]:u0||l0||r0?c[2]:c[1]; else fa[i] = (x+y)&1?c[0]:0; continue; }
    if(rk(x,y)){ let D = 9; for(let j=-3;j<4;j++) for(let q=-3;q<4;q++) if(vis(x+q,y+j)) D = Math.min(D,Math.max(Math.abs(q),Math.abs(j))); if(D<9){ const c = rock[areaAt(x,y)]; if(D===1) fa[i] = c;
        for(let j=0;j<4;j++) for(let q=0;q<4;q++){ let e = 99; for(let m=-1;m<2;m++) for(let n=-1;n<2;n++) if(vis(x+n,y+m)) e = Math.min(e,Math.max(n<0?q+1:n>0?4-q:0,m<0?j+1:m>0?4-j:0)); if(e===1){ put(x,y,q,j,edge); continue; } if(e===99) e = D*4-1; const B = bay(x*4+q,y*4+j); if(1.15-e/11>B) put(x,y,q,j,c); } } }
    else if(save.r_zach){ fa[i] = (x+y)&1?hz:hz2; for(let j=0;j<4;j++) for(let q=0;q<4;q++) put(x,y,q,j,(x*4+q+y*4+j)%6<1?hz:hz2); } }
  fz.putImageData(a,0,0); nz.putImageData(b,0,0); if(save.r_zach){ x0=0; y0=0; x1=MW; y1=MH; }
  /* ονόματα περιοχών: στη μέση του κομματιού που ξέρεις */
  const S = AREAS.map(() => [0,0,0]); for(const i of Q){ const x = i%MW, y = i/MW|0, s = S[areaAt(x,y)]; s[0] += x; s[1] += y; s[2]++; } const areas = []; S.forEach(([sx,sy,n],k) => { if(n<120) return; const mx = sx/n, my = sy/n; let bd = 1e9, B = null; for(const i of Q){ const x = i%MW, y = i/MW|0; if(areaAt(x,y)!==k) continue; const d = (x-mx)**2+(y-my)**2; if(d<bd){ bd = d; B = [x,y]; } } areas.push({k,x:B[0]+.5,y:B[1]+.5}); });
  return {V,far,near4,box:[x0,y0,x1+1,y1+1],areas};
}

/* --- η οθόνη --- */
const mc = $('mapc'), mz = mc.getContext('2d'); let mD = 1, mW = 0, mH = 0, vw = {x:0,y:0,s:4}, to = null, marks = [], pick = null, hidden = new Set(), fromPause = false, inert = null, mTouch = new Map(), pinch = null, tapAt = null, boxes = [], aLast = 0, shown = '';
function sizeMap(){ if(!A0) return; mD = Math.min(devicePixelRatio||1,3); mW = Math.round(W*mD); mH = Math.round(H*mD); mc.width = mW; mc.height = mH; clampView(); }
const sMax = () => 14*mD, sMin = () => { const [a,b,c,d] = A0.box; return Math.max(.42*mD,Math.min(3*mD,Math.min(mW/(c-a),mH*.8/(d-b))*.88)); };
function clampView(v=vw){ v.s = Math.max(sMin(),Math.min(sMax(),v.s)); const [a,b,c,d] = A0.box; const fit = (x,lo,hi,view) => { const w = (hi-lo)/2, q = Math.min(1,view/v.s/2/w)**3*(.95-.6*Math.min(1,Math.max(0,v.s/sMin()-1)*2))*w; return Math.max(lo+q,Math.min(hi-q,x)); }; v.x = fit(v.x,a,c,mW); v.y = fit(v.y,b,d,mH*.8); return v; }
function zoomAt(k,X=mW/2,Y=mH/2,v=vw){ const wx = v.x+(X-mW/2)/v.s, wy = v.y+(Y-mH/2)/v.s; v.s = Math.max(sMin(),Math.min(sMax(),v.s*k)); v.x = wx-(X-mW/2)/v.s; v.y = wy-(Y-mH/2)/v.s; return clampView(v); }
function flyMap(x,y,s){ inert = null; to = clampView({x,y,s:s??vw.s}); if(calm.matches){ vw = to; to = null; } }
const nudge = k => { const g0 = to||{...vw}; inert = null; to = zoomAt(k,mW/2,mH/2,{...g0}); };
function openMap(){
  if(A0||shop||mode!=='play'||dead||talk||travel) return; fromPause = paused; paused = true; letGo(); store(); pinMode(false); $('pause').hidden = true; $('atlas').hidden = false; SND.muffle(true,.3); SND.play('tab');
  A0 = inkMap(); marks = marksNow(); mTouch.clear(); pinch = inert = to = null; pick = null; sizeMap(); const m = marks.find(o => o.type==='you'); vw = clampView({x:m.x,y:m.y,s:4*mD}); $('mcard').hidden = true; $('mkey').hidden = true; $('mlegend').classList.remove('hot'); statLine(); shown = ''; legend(); aLast = 0; requestAnimationFrame(mapFrame); if(!touchUI) $('mclose').focus({preventScroll:true}); }
function closeMap(){ if(!A0) return; A0 = null; mc.width = mc.height = 1; $('atlas').hidden = true; SND.play('tab'); if(fromPause){ $('pause').hidden = false; return; } paused = false; letGo(); SND.muffle(false,.3); document.activeElement?.blur(); }

let card = function(m){ pick = m; $('mcard').hidden = !m; if(!m) return; $('mkey').hidden = true; $('mlegend').classList.remove('hot'); $('mname').textContent = m.name; $('mkind').textContent = m.type==='area'||m.type==='pin'?'':KIND[m.type]===m.name?'':KIND[m.type]+((m.type==='boss'||m.type==='near')&&m.on?', fallen':''); $('mtext').textContent = m.text; $('mcard').scrollTop = 0;
  const c = $('mpic'), z = c.getContext('2d'); c.width = c.height = 52; z.imageSmoothingEnabled = false; z.fillStyle = '#22131c'; z.fillRect(0,0,52,52);
  if(m.npc) z.drawImage(npcSprite(m.npc,t),m.npc==='snail'?24:14,m.npc==='drop'?26:10,52,52,0,0,52,52);
  else if(m.type==='near'){ const S = nearFace(MINIS.find(q => 'q_'+q.id===m.id)); c.width = c.height = S.width; z.fillStyle = '#22131c'; z.fillRect(0,0,c.width,c.height); z.drawImage(S,0,0); }
  else if(m.type==='area'){ const r = INK[m.k]; for(let y=0;y<13;y++) for(let x=0;x<13;x++){ const h = 6+Math.sin(x*.7+m.k)*2.4+hash(x,m.k)*2; z.fillStyle = y<h?(bay(x,y)>.5+y*.05?r[1]:r[0]):y<h+1?r[3]:r[2]; z.fillRect(x*4,y*4,4,4); } }
  else if(m.type==='boss'){ const d = BOSSES.find(q => 'k_'+q.id===m.id), e = {kind:d.kind,def:d,st:'walk',x:0,y:0,vx:0,vy:0,dir:1,hp:9,max:9,flash:0,tm:0,floor:true,ph:1,i:1}, S = drawBoss(e), D = S.getContext('2d').getImageData(0,0,S.width,S.height).data; let x0=999,y0=999,x1=0,y1=0; for(let y=0;y<S.height;y++) for(let x=0;x<S.width;x++) if(D[(y*S.width+x)*4+3]){ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); } const n = Math.max(52,x1-x0+5,y1-y0+5); c.width = c.height = n; z.imageSmoothingEnabled = false; z.fillStyle = '#22131c'; z.fillRect(0,0,n,n); z.drawImage(S,Math.round(n/2-(x0+x1)/2),Math.round(n/2-(y0+y1)/2)); }
  else z.drawImage(markArt(m.type,m.on),0,0,26,26,0,0,52,52);
}
function legend(){
  const n = {}; for(const m of marks) (n[m.type] ??= []).push(m); const rows = RANK.filter(k => n[k]).map(k => { const b = document.createElement('button'), e = document.createElement('span'), i = document.createElement('i'), m = n[k]; b.className = 'lg'+(hidden.has(k)?' off':''); b.append(cvs(k==='npc'?headArt(m[0].npc):markArt(k,k==='bench'||k==='moth'||k==='lamp'||k==='braz'||k==='stone'?m.some(o => o.on):k==='boss'||k==='near'?m.every(o => o.on):m[0].on),26,26)); e.textContent = KIND[k]; i.textContent = m.length>1?m.length:''; b.append(e,i); b.setAttribute('aria-pressed',!hidden.has(k)); b.onclick = () => { hidden.has(k)?hidden.delete(k):hidden.add(k); b.classList.toggle('off',hidden.has(k)); b.setAttribute('aria-pressed',!hidden.has(k)); SND.play('ui'); }; return b; });
  const h = s => { const e = document.createElement('b'); e.textContent = s; return e; }, places = A0.areas.map(a => { const b = document.createElement('button'), c = mk(26,26), z = c.getContext('2d'), r = INK[a.k], e = document.createElement('span'); z.fillStyle = '#090b12'; z.fillRect(3,5,20,16); z.fillStyle = r[1]; z.fillRect(4,6,18,14); z.fillStyle = r[2]; z.fillRect(4,6,18,2); z.fillRect(4,6,2,14); z.fillStyle = r[3]; z.fillRect(4,18,18,2); b.className = 'lg'; e.textContent = AREAS[a.k]; b.append(c,e); b.onclick = () => { SND.play('ui'); flyMap(a.x,a.y,Math.max(2.4*mD,Math.min(vw.s,5*mD))); }; return b; });
  $('mkey').replaceChildren(h('Marks'),...rows,h('Places'),...places); }
function keyOpen(on){ $('mkey').hidden = !on; $('mlegend').classList.toggle('hot',on); if(on){ pick = null; $('mcard').hidden = true; } }

function mapFrame(now){
  if(!A0) return; requestAnimationFrame(mapFrame); if(now-aLast<15) return; const dt = Math.min(.05,(now-aLast)/1000); aLast = now; t += dt;
  if(to){ const k = 1-Math.exp(-11*dt); vw.s *= Math.pow(to.s/vw.s,k); vw.x += (to.x-vw.x)*k; vw.y += (to.y-vw.y)*k; if(Math.abs(to.s/vw.s-1)<.002&&Math.hypot(to.x-vw.x,to.y-vw.y)*vw.s<.5){ vw = to; to = null; } }
  else if(inert&&!mTouch.size){ vw.x -= inert[0]*dt/vw.s; vw.y -= inert[1]*dt/vw.s; const k = Math.exp(-4.5*dt); inert[0] *= k; inert[1] *= k; if(Math.hypot(...inert)<12) inert = null; clampView(); }
  drawAtlas();
}
function label(s,x,y,size,c,al=1){ mz.globalAlpha = al; mz.font = size+'px Pixel, "Press Start 2P", monospace'; mz.textAlign = 'center'; mz.textBaseline = 'middle'; const o = Math.max(1,Math.round(size/8)); mz.fillStyle = '#07080f'; for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[1,-1],[-1,1],[0,2]]) mz.fillText(s,x+a*o,y+b*o); mz.fillStyle = c; mz.fillText(s,x,y); mz.globalAlpha = 1; return mz.measureText(s).width; }
function drawAtlas(){
  const {s} = vw, ox = Math.round(mW/2-vw.x*s), oy = Math.round(mH/2-vw.y*s), css = s/mD, P = (x,y) => [ox+x*s,oy+y*s]; mz.imageSmoothingEnabled = false;
  mz.fillStyle = '#1c4480'; mz.fillRect(0,0,mW,mH); const q = Math.max(2,Math.round(mD));
  for(let i=0;i<150;i++){ const X = ((hash(i,3)*mW*1.2-vw.x*s*.06)%mW+mW)%mW, Y = ((hash(i,8)*mH*1.2-vw.y*s*.06)%mH+mH)%mH, h = hash(i,5); mz.globalAlpha = .28+.5*h*(.6+.4*Math.sin(t*1.4+i)); mz.fillStyle = h>.8?'#d8f4ff':'#5c9cd8'; const Z_ = X/q*q|0, V_ = Y/q*q|0; mz.fillRect(Z_,V_,q*3,q); mz.fillRect(Z_+q*3,V_-q,q*3,q); mz.fillRect(Z_+q*6,V_,q*3,q); }
  mz.globalAlpha = .5; mz.fillStyle = '#2c60a4'; let st = 12; while(st*s<44*mD) st *= 2; for(let x=Math.floor((-ox/s)/st)*st;x*s+ox<mW;x+=st) mz.fillRect(Math.round(ox+x*s),0,q>>1||1,mH); for(let y=Math.floor((-oy/s)/st)*st;y*s+oy<mH;y+=st) mz.fillRect(0,Math.round(oy+y*s),mW,q>>1||1); mz.globalAlpha = 1;
  mz.drawImage(s<3.6*Math.max(1,mD*.75)?A0.far:A0.near4,ox,oy,Math.round(MW*s),Math.round(MH*s));
  /* σημάδια: τα σημαντικά πρώτα, κι όσα δεν χωράνε φαίνονται όταν πλησιάσεις */
  const k = Math.max(1,Math.round(mD*1.34)), B = [], hit = (a,b,c,d) => B.some(o => a<o[2]&&c>o[0]&&b<o[3]&&d>o[1]), list = [], F = 8*k; boxes = [];
  for(const m of marks){ if(hidden.has(m.type)&&m!==pick) continue; const [X,Y] = P(m.x,m.y); if(X<-40*mD||Y<-40*mD||X>mW+40*mD||Y>mH+40*mD) continue; const r = m.type==='stone'||m.type==='lamp'||m.type==='braz'?9*k:8*k; if(m!==pick&&m.type!=='you'&&m.type!=='pin'&&hit(X-r,Y-r,X+r,Y+r)) continue; if(m.type!=='you'||css>1) B.push([X-r,Y-r,X+r,Y+r]); list.push([m,Math.round(X),Math.round(Y)]); boxes.push([m,X,Y]); }
  for(const [m,X,Y] of list.reverse()){ const you = m.type==='you', dy = you||m===pick?Math.round(Math.abs(Math.sin(t*3.2))*2)*k:0; if(you){ const g0 = t*.8%1, R = (9+g0*12)*k; mz.globalAlpha = (1-g0)*.8; mz.fillStyle = '#ffc84a'; for(let i=0;i<28;i++){ const a = i/28*6.283; mz.fillRect(Math.round((X+Math.cos(a)*R)/k)*k,Math.round((Y+Math.sin(a)*R)/k)*k,k,k); } mz.globalAlpha = 1; }
    if(m===pick){ const e = (12+(Math.sin(t*5)>0?1:0))*k; mz.fillStyle = '#ffc84a'; for(const a of [-1,1]) for(const b of [-1,1]){ mz.fillRect(X+a*e-(a>0?4*k:0),Y+b*e-(b>0?k:0),5*k-(a>0?k:0),k); mz.fillRect(X+a*e-(a>0?k:0),Y+b*e-(b>0?4*k:0),k,5*k-(b>0?k:0)); } }
    mz.drawImage(m.type==='npc'?headArt(m.npc):markArt(m.type,m.on),X-12*k,Y-13*k-(m===pick?0:dy),26*k,26*k); }
  /* κείμενα */
  mz.font = F+'px Pixel, monospace';
  if(css>=5) for(const [m,X,Y] of list.reverse()){ if(['you','pin','gate','lamp','braz','stone'].includes(m.type)) continue; const w = m.name.length*F/2, y = Y+14*k+F/2; if(hit(X-w,y-F*.7,X+w,y+F*.7)) continue; B.push([X-w,y-F*.7,X+w,y+F*.7]); label(m.name,X,y,F,m.type==='boss'?'#ff9a80':m.type==='near'?'#d8b8ff':m.type==='npc'?'#ffe0a0':'#fff3cf',Math.min(1,(css-5)*3+.55)); }
  mz.font = F+'px Pixel, monospace'; const big = F+(css>2.2?k*4:0); for(const a of A0.areas){ let [X,Y] = P(a.x,a.y); const w = mz.measureText(AREAS[a.k]).width/2*big/F; if(X<0||X>mW||Y<0||Y>mH) continue; X = Math.max(w+16*mD+safe.l*mD,Math.min(mW-w-16*mD-safe.r*mD,X)); let y = Y, ok = false; for(const d of [0,-22,22,-40,40,-60,60]){ y = Y+d*k*.8; if(!hit(X-w,y-big*.8,X+w,y+big*.8)){ ok = true; break; } } if(!ok) continue; B.push([X-w,y-big*.8,X+w,y+big*.8]); label(AREAS[a.k],X,y,big,INK[a.k][3]); boxes.push([{type:'area',k:a.k,x:a.x,y:a.y,name:AREAS[a.k],text:PLACE[a.k]},X,y,w,big]); }
  /* κορνίζα */
  const sf = safe, L = (sf.l+6)*mD|0, T = (sf.t+6)*mD|0, R = mW-((sf.r+6)*mD|0), D = mH-((Math.max(sf.b-8,0)+6)*mD|0), f = Math.max(2,Math.round(mD*1.34)), box4 = (o,w,c) => { mz.fillStyle = c; mz.fillRect(L+o,T+o,R-L-2*o,w); mz.fillRect(L+o,D-o-w,R-L-2*o,w); mz.fillRect(L+o,T+o,w,D-T-2*o); mz.fillRect(R-o-w,T+o,w,D-T-2*o); };
  box4(-f,f*4,'#07080f'); box4(0,f,'#ffffff'); box4(f*2,f>>1||1,'#8cc4f0'); const cn = sprite('mapcorner',22,22,2,2,b => { b.poly([[0,0],[12,0],[0,12]],'#6a431e'); b.rect(0,0,13,2,'#e8b858'); b.rect(0,0,2,13,'#e8b858'); b.rect(0,0,12,1,'#fff3c0'); b.rect(0,0,1,12,'#fff3c0'); b.line(13,2,16,5,'#e8b858'); b.line(2,13,5,16,'#e8b858'); b.ell(5,5,2.6,2.6,'#38220f'); b.ell(5,5,1.7,1.7,'#d8322f'); b.px(4,4,'#ffb0a0'); });
  for(const [x,y,a,b] of [[L,T,1,1],[R,T,-1,1],[L,D,1,-1],[R,D,-1,-1]]){ mz.save(); mz.translate(x,y); mz.scale(a*f,b*f); mz.drawImage(cn,-3,-3); mz.restore(); }
  const tx = Math.floor(vw.x), ty = Math.floor(vw.y); let near0 = null, bd = 14; for(let j=-14;j<=14;j+=2) for(let i=-14;i<=14;i+=2){ const d = Math.hypot(i,j); if(d<bd&&tx+i>=0&&ty+j>=0&&tx+i<MW&&ty+j<MH&&A0.V[(ty+j)*MW+tx+i]===1){ bd = d; near0 = areaAt(tx+i,ty+j); } } if(near0!==null&&shown!==AREAS[near0]) $('mplace').textContent = shown = AREAS[near0];
}
/* --- δάχτυλα --- */
const mXY = e => [ptX(e)*mD,ptY(e)*mD];
mc.addEventListener('pointerdown',e => { e.preventDefault(); if(mTouch.size>1) return; try{ mc.setPointerCapture(e.pointerId); }catch{} mTouch.set(e.pointerId,mXY(e)); to = inert = null; tapAt = mTouch.size===1?[...mXY(e),performance.now(),0,0,performance.now()]:null; pinch = null; });
mc.addEventListener('pointermove',e => { const o = mTouch.get(e.pointerId); if(!o||!A0) return; const n = mXY(e);
  if(mTouch.size===1){ const dx = n[0]-o[0], dy = n[1]-o[1]; if(tapAt&&Math.hypot(n[0]-tapAt[0],n[1]-tapAt[1])<8*mD) return; if(tapAt){ tapAt = null; mc.mv = [0,0,performance.now()]; } const now = performance.now(), q = Math.max(.004,(now-(mc.mv?.[2]||now))/1000), a = mc.mv||[0,0]; mc.mv = [a[0]*.6+dx/q*.4,a[1]*.6+dy/q*.4,now]; vw.x -= dx/vw.s; vw.y -= dy/vw.s; mTouch.set(e.pointerId,n); clampView(); return; }
  mTouch.set(e.pointerId,n); const [a,b] = [...mTouch.values()], d = Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])), X = (a[0]+b[0])/2, Y = (a[1]+b[1])/2; if(pinch){ vw.x -= (X-pinch[1])/vw.s; vw.y -= (Y-pinch[2])/vw.s; zoomAt(d/pinch[0],X,Y); } pinch = [d,X,Y]; });
let lastTap = [0,0,0];
function mUp(e){ if(!mTouch.delete(e.pointerId)||!A0) return; if(e.type==='pointercancel'){ tapAt = pinch = null; return; } if(pinch){ pinch = null; mc.mv = null; for(const [i,q] of mTouch) mTouch.set(i,q); return; } const now = performance.now();
  if(!tapAt){ if(mc.mv&&now-mc.mv[2]<70&&!calm.matches) inert = [mc.mv[0],mc.mv[1]].map(v => Math.max(-2600*mD,Math.min(2600*mD,v))); mc.mv = null; return; }
  const [X,Y] = tapAt; tapAt = null; if(pinning){ pinDrop(X,Y); return; } if(now-lastTap[2]<320&&Math.hypot(X-lastTap[0],Y-lastTap[1])<30*mD){ lastTap = [0,0,0]; to = zoomAt(2,X,Y,{...vw}); return; } lastTap = [X,Y,now];
  let best = null, bd = 25*mD; for(const [m,x,y,w,h] of boxes){ const d = w?(Math.abs(X-x)<w&&Math.abs(Y-y)<Math.max(h,16*mD)?14*mD:1e9):Math.hypot(X-x,Y-y); if(d<bd){ bd = d; best = m; } }
  if(best){ SND.play('ui'); card(best); const q = rectOf($('mcard')), bx = mW/2+(best.x-vw.x)*vw.s, by = mH/2+(best.y-vw.y)*vw.s; if(by>(q.top-24)*mD&&bx<(q.right+20)*mD) flyMap(best.x-(q.right+90-W/2)*mD/vw.s,vw.y); } else { if(pick) card(null); keyOpen(false); } }
mc.addEventListener('pointerup',mUp); mc.addEventListener('pointercancel',mUp);
$('atlas').addEventListener('wheel',e => { if(e.target!==mc) return; e.preventDefault(); to = inert = null; zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),...mXY(e)); },{passive:false});
for(const n of ['gesturestart','gesturechange']) document.addEventListener(n,e => e.preventDefault());
$('chart').onclick = openMap; $('mclose').onclick = closeMap; $('mplus').onclick = () => { SND.play('ui'); nudge(1.6); }; $('mminus').onclick = () => { SND.play('ui'); nudge(1/1.6); }; $('mme').onclick = () => { SND.play('ui'); const m = marks.find(o => o.type==='you'); flyMap(m.x,m.y,Math.max(vw.s,4*mD)); };
$('mlegend').onclick = () => { SND.play('tab'); keyOpen($('mkey').hidden); }; addEventListener('resize',() => setTimeout(sizeMap)); 
addEventListener('keydown',e => { if(!A0){ if(KEYS[e.code]==='map'&&mode==='play'&&!talk&&!travel&&!e.repeat){ e.stopImmediatePropagation(); openMap(); } return; } if(e.code==='Tab'||e.code==='Enter'||e.code==='Space') return; e.stopImmediatePropagation(); const k = 90*mD/vw.s, g0 = to||{...vw}, mv = {ArrowLeft:[-k,0],ArrowRight:[k,0],ArrowUp:[0,-k],ArrowDown:[0,k]}[e.code];
  if(mv){ e.preventDefault(); flyMap(g0.x+mv[0],g0.y+mv[1],g0.s); } else if(['Equal','NumpadAdd'].includes(e.code)) nudge(1.6); else if(['Minus','NumpadSubtract'].includes(e.code)) nudge(1/1.6); else if(e.code==='KeyL') $('mlegend').click(); else if(outKey(e.code)&&!e.repeat) closeMap(); },true);
/* κουμπιά με το ίδιο στεφάνι */
{ const G0 = ['#1c1724','#2c2436','#4a3e5c','#8fe0cf'], L = '#fff3c0', D = '#b07a30', set = (id,R,f,C=G0) => { const c = sprite('mapbtn'+id,R*2+6,R*2+6,R+2,R+2,b => { medal(b,R,C,false); f(b); }); $(id).style.backgroundImage = 'url('+c.toDataURL()+')'; };
  set('chart',12,b => { b.poly([[-6,-4],[-2,-6],[2,-4],[7,-6],[7,4],[2,6],[-2,4],[-6,6]],'#ecc888'); b.poly([[-2,-6],[2,-4],[2,6],[-2,4]],'#c99a5e'); b.line(-5,2,-3,0,'#6a431e'); b.px(-1,1,'#6a431e'); b.px(1,-1,'#6a431e'); b.line(3,-1,5,1,'#d8322f'); b.line(5,-1,3,1,'#d8322f'); });
  set('mclose',12,b => { for(const o of [1,0]){ const c = o?D:L; b.line(-4,-4+o,4,4+o,c,2); b.line(4,-4+o,-4,4+o,c,2); } },['#4a1420','#8f1b2b','#d8483a','#ffb0a0']);
  set('mplus',12,b => { b.rect(-5,-1,11,3,L); b.rect(-1,-5,3,11,L); b.rect(-5,1,4,1,D); b.rect(2,1,4,1,D); b.rect(-1,5,3,1,D); });
  set('mminus',12,b => { b.rect(-5,-1,11,3,L); b.rect(-5,1,11,1,D); });
  set('mme',12,b => { b.poly([[-5,4],[-5,-1],[-3,-5],[0,-7],[4,-5],[5,-1],[5,4],[2,6],[-3,6]],'#d8322f'); b.poly([[-5,4],[-5,-1],[-3,-5],[-2,-4],[-3,6]],'#8f1b2b'); b.ell(1,0,3.4,3.6,'#140c14'); b.rect(1,-1,3,3,'#ffc84a'); },['#141c2c','#20304a','#48648a','#d8322f']); }
