/* ============ ΝΟΜΙΣΜΑΤΑ ΚΑΙ ΜΑΓΑΖΙ ============
   Κάθε ευχή προς το φεγγάρι είχε το νόμισμά της. Όποιο πλάσμα ευχήθηκε κάτι το έχει ακόμα μέσα του.
   Ο Όμπολ, ένας φρύνος στον πάτο του πηγαδιού, μάζεψε όσα έπεφταν. Η δική του ευχή: «να έχω αρκετά». Κανείς δεν του είπε πόσα είναι αυτά. */
let coins = [], coinShow = 0, coinBump = 0;
const JARS = [[143,158],[293,68],[534,142],[241,38],[80,104],[238,104],[486,162],[352,38],[139,194],[166,126],[41,214],[79,68],[319,38],[357,186],[238,20],[253,166],[263,186],[11,42],[200,104],[533,72],[142,82],[96,134],[194,158],[20,76],[211,20],[128,48],[432,74],[224,68],[461,54],[442,88],[150,66],[469,186],[544,42],[360,134],[164,212],[586,108],[488,56],[113,104],[504,110],[445,186],[299,160],[247,128],[226,158],[53,200],[124,123],[354,170],[171,192],[118,158],[96,186],[54,115],[157,102]];
const COINS = {crawler:1,moth:1,hopper:2,spitter:2,ram:3,shield:3,wisp:2,drop:1,crow:2,page:2,lurk:2,gull:2,sailor:3,turret:3,fish:2,jelly:2,crab:3,bee:1,grub:2};
const felled = () => BOSSES.filter(b => save[b.id]&&b.id!=='linnet'&&b.id!=='wren').length;
function spill(x,y,n,up=150){ if(rush||n<=0) return; while(n>0){ const v = n>=15&&Math.random()<.7?5:1; n -= v; coins.push({x:x+rand(-5,5),y:y+rand(-4,2),vx:rand(-75,75),vy:-rand(up*.55,up*1.25),v,age:0,seed:Math.random()*9}); } }
const coinDrop = f => { if(f.mine||trial) return; spill(f.x,f.y-f.h/2,f.hunt?25:(COINS[f.k]||1)*(f.elite?4:1)*(save.xcomp?1.5:1)+(save.xcomp?Math.random():0)|0); };
const bossDrop = b => { spill(b.x,b.y-b.h/2,24+felled()*5,230); sfx('spill',{gap:0}); };
/* στον θάνατο τα μισά μένουν δίπλα στη φλόγα σου */
function coinLoss(e){ const n = has('k18')?0:Math.floor((save.coin||0)/2); save.coin = (save.coin||0)-n; e.c = n; return e; }
function coinBack(e){ if(e.c) spill(e.x,e.y-12,e.c,170); }
function earn(v){ save.coin = (save.coin||0)+v; coinBump = .18; sfx('coin',{rate:v>1?.84:1,vary:.09,gap:.03}); }
function purseStep(dt){
  const lode = has('k17');
  for(const c of coins){ c.age += dt; const dx = p.x-c.x, dy = p.y-12-c.y, d = Math.hypot(dx,dy)||1;
    if(!dead&&c.age>(lode?.25:.55)&&(c.pull||d<(lode?300:c.age>1.1?84:46))){ c.pull = (c.pull||0)+dt; const v = 120+c.pull*560; c.vx += (dx/d*v-c.vx)*Math.min(1,dt*11); c.vy += (dy/d*v-c.vy)*Math.min(1,dt*11); c.x += c.vx*dt; c.y += c.vy*dt; }
    else { c.vy = Math.min(c.vy+620*dt,380); const nx = c.x+c.vx*dt, ny = c.y+c.vy*dt; if(solid(at(nx/TS|0,(c.y-1)/TS|0))) c.vx *= -.5; else c.x = nx; const v = at(c.x/TS|0,ny/TS|0); if(c.vy>0&&(solid(v)||v===3||(v===2||v===6)&&(ny%TS)<6)){ c.y = (ny/TS|0)*TS; if(c.vy>90&&c.age<2) sfx('coin',{x:c.x,y:c.y,vol:.18,rate:.7,gap:.09}); c.vy = c.vy>70?c.vy*-.42:0; c.vx *= .6; } else if(c.vy<0&&solid(v)) c.vy = 0; else c.y = ny; }
    if(!dead&&c.age>.3&&d<13){ c.gone = 1; earn(c.v); bits.push({x:c.x,y:c.y,vx:0,vy:-20,life:.2,c:'#fffbe0',s:2,g:0,dust:1}); } if(c.age>26) c.gone = 1; }
  if(coins.some(c => c.gone)) coins = coins.filter(c => !c.gone);
  const J = save.jars ??= {}, hits = p.atk>0?swingBox():null; JARS.forEach(([x,y],i) => { if(J[i]) return; const b = [x*TS+1,y*TS-17,14,17]; if(!(hits&&meet(hits,b)||sparks.some(s => meet([s.x-6,s.y-6,12,12],b))||shardMeets(b))) return; J[i] = 1; stop = .04; quake(2); sfx('jar'); sfx('spill',{vol:.7}); bitsAt(x*TS+8,y*TS-8,16,['#a4886a','#6a5240','#4f5aa8','#ffe08a'],120,50,3); spill(x*TS+8,y*TS-10,8+i*7%5); store(); });
  const C = save.coin||0; if(coinShow!==C){ const s = Math.max(1,Math.ceil(Math.abs(C-coinShow)*dt*9)); coinShow = Math.abs(C-coinShow)<=s?C:coinShow+Math.sign(C-coinShow)*s; } coinBump = Math.max(0,coinBump-dt);
}
const coinArt = (f,big) => sprite('coin'+f+big,14,14,6,7,b => { const w = [3,2,0,2][f], L = big?['#ffffff','#c8d0ff','#7d86c8']:['#fffbe0','#ffc84a','#b8762a'], h = big?4:3; for(let y=-h;y<=h;y++){ const W = Math.round((w+(big&&w?1:0))*Math.sqrt(Math.max(0,1-(y/(h+.6))**2))); for(let x=-W;x<=W;x++) b.px(x,y,x<=-W&&w||y===-h?L[0]:x>=W&&w||y===h?L[2]:L[1]); } if(w>2){ b.px(0,-1,L[2]); b.px(-1,0,L[2]); b.px(0,1,L[2]); b.px(1,1,L[2]); } });
const jarArt = i => sprite('jar'+i%3,26,28,13,24,b => { const c = [['#c9b090','#a4886a','#6a5240'],['#9aa8e0','#4f5aa8','#2c3268'],['#d8a890','#a0623c','#6a3a2c']][i%3]; b.poly([[-4,0],[-7,-6],[-6,-11],[-3,-14],[4,-14],[7,-11],[8,-6],[5,0]],c[1]); b.poly([[-4,0],[-7,-6],[-6,-11],[-3,-14],[-1,-14],[-4,-10],[-4,-5],[-2,0]],c[0]); b.poly([[8,-6],[5,0],[2,0],[5,-6],[5,-11],[7,-11]],c[2]); b.rect(-5,-17,11,3,c[1]); b.rect(-5,-17,11,1,c[0]); b.rect(-3,-18,7,1,'#1a1420'); b.ell(0,-7,2.5,2.5,'#ffe08a'); b.ell(1.4,-7.6,2,2,c[1]); b.px(-1,-19,'#ffc84a'); b.px(2,-18,'#ffe08a'); b.rect(1,-19,2,1,'#c9822a'); });
function purseDraw(vis){
  JARS.forEach(([x,y],i) => { if(save.jars?.[i]||!vis(x*TS,y*TS)) return; blit(jarArt(i),x*TS+8,y*TS,13,24); if((t*.7+i*.37)%2<.16){ g.fillStyle = '#ffffff'; g.fillRect(x*TS+10,y*TS-21,1,5); g.fillRect(x*TS+8,y*TS-19,5,1); } });
  for(const c of coins){ if(!vis(c.x,c.y)||c.age>22&&Math.floor(t*10)%2) continue; blit(coinArt(c.vy===0&&!c.pull?(Math.floor(t*5+c.seed)%8<4?Math.floor(t*5+c.seed)%4:0):Math.floor(t*12+c.seed)%4,c.v>1),c.x,c.y-3,6,7); if(c.v>1) lamp(c.x,c.y-3,16,PALE); }
}
/* αριθμοί 3×5 για το ταμπλό */
const DIG = [[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,3,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,2,2,2],[7,5,7,5,7],[7,5,7,1,7]];
const numArt = (n,hot) => sprite('num'+n+hot,String(n).length*8+4,16,2,2,b => { [...String(n)].forEach((d,i) => DIG[d].forEach((r,y) => { for(let x=0;x<3;x++) if(r>>(2-x)&1) b.rect(i*8+x*2,y*2,2,2,hot?'#ffffff':y<2?'#fff3c0':'#ffc84a'); })); });
function purseHud(x,y){ if(!save.coin&&!save.rich&&!coinShow) return; save.rich = true; const hot = coinBump>0; u.drawImage(coinArt(hot?Math.floor(t*16)%4:0,false),x-6,y-7-(hot?1:0)); if(cache.size>900) for(const k of [...cache.keys()]) if(k.startsWith('num')) cache.delete(k); u.drawImage(numArt(coinShow,hot),x+6,y-7); }

/* --- φυλαχτά του μαγαζιού --- */
CHARMS.k17 = ['Lodestone','Small things come when it calls. It never says thank you.']; CHARMS.k18 = ['Toad’s Purse','It has a drawstring, a knot, and a bite. Nothing falls out.']; CHARMS.k19 = ['Anchor Knot','The blow goes out. You stay where you are.']; CHARMS.k20 = ['Paid Fork','Every blow costs something. This one tells you how much.'];
ICON.k17 = b => { b.poly([[-7,-6],[-3,-6],[-3,1],[0,4],[3,1],[3,-6],[7,-6],[7,2],[3,7],[-3,7],[-7,2]],'#d8322f'); b.rect(-7,-7,5,4,'#d9dccb'); b.rect(3,-7,5,4,'#d9dccb'); b.line(-6,-2,-6,2,'#ff8a6a'); }; ICON.k18 = b => { b.poly([[-3,-5],[4,-5],[8,2],[5,8],[-5,8],[-8,2]],'#6f9f45'); b.poly([[-3,-5],[-8,2],[-5,8],[-3,8],[-5,2]],'#b4d765'); b.rect(-4,-6,9,2,'#c99a3a'); b.poly([[-5,-9],[0,-6],[5,-9],[3,-5],[-3,-5]],'#4f7a38'); b.ell(-3,1,1.4,1.4,'#ffe08a'); b.ell(3,1,1.4,1.4,'#ffe08a'); b.line(-3,5,3,5,'#2f4f2c'); };
ICON.k19 = b => { b.ell(0,-6,2.4,2.4,'#c9d0d4'); b.ell(0,-6,1,1,'#22131c'); b.rect(-1,-4,3,11,'#8b9aa4'); b.rect(-4,-3,9,2,'#c9d0d4'); b.line(-7,2,-4,6,'#8b9aa4',2); b.line(-4,6,0,7,'#8b9aa4',2); b.line(7,2,4,6,'#8b9aa4',2); b.line(4,6,0,7,'#8b9aa4',2); b.line(-5,-1,5,4,'#d8322f',2); }; ICON.k20 = b => { b.line(-6,7,6,-6,'#8a6428',3); b.line(-5,6,7,-7,'#ffe08a',1); b.line(-7,2,-2,7,'#d8322f',2); b.ell(4,4,3.4,3.4,'#ffc84a'); b.ell(4,4,2,2,'#b8762a'); b.px(3,2,'#ffffff'); };
HEARTS.push('h11','h12'); WAX.push('w28','w29');
const paid = () => { if(!has('k20')||!(save.coin>0)) return 0; save.coin--; coinBump = .1; bits.push({x:p.x+p.face*20,y:p.y-16,vx:p.face*60,vy:-120,life:.4,c:'#ffc84a',s:2,g:500}); return .75; };

/* --- ευχές που βρήκε μαζί με τα νομίσματα --- */
const WISHES = ['“Let my brother win one race. Just one. I’ll pretend to be surprised.”','“Make the baby sleep.” And below, in the same hand: “Not like that. She’s fine. Sorry. Thank you.”','“I don’t need anything. I only came to see the well.”','“Could you be full on my birthday? It’s cloudy a lot, so I might not know.”','“Let her read this one last, so that it stays with her.”','“One more dog.”','“If you’re tired, skip mine.”','“Let me have enough.” The ink is green, and a little damp.'];
/* --- τι πουλάει. min: πόσοι φύλακες πρέπει να έχουν πέσει για να το βρει --- */
const GOODS = [
  {id:'wish',price:12,name:'A wish, unopened',text:'It was tied to a coin. The coin was more interesting.',open:() => (save.wish||0)<WISHES.length,icon:'letter'},
  {id:'k17',price:45,name:'Lodestone',text:'A shepherd dropped it. The freezer is full of nails now. Don’t ask.'},
  {id:'w28',price:70,name:'Wax drop',text:'It rolled down here on its own. It must have been looking for the bottom of something.'},
  {id:'k18',price:110,name:'Toad’s Purse',text:'I had two. I counted, and one of me is enough.'},
  {id:'h11',price:170,name:'A meatball',text:'It fell in hot. I’ve kept it hot. I live in a freezer. Think about that.'},
  {id:'k19',price:130,min:2,name:'Anchor Knot',text:'It’s off the ferry. They weren’t using it. They weren’t using any of it.'},
  {id:'w29',price:140,min:3,name:'Wax drop',text:'Another one. She does drip a lot, for a candle.'},
  {id:'k20',price:190,min:4,name:'Paid Fork',text:'A charm for people who like to know what things cost.'},
  {id:'h12',price:320,min:6,name:'A really good meatball',text:'I wasn’t going to sell this one. I said that about the others, too.'},
  {id:'ember',price:40,name:'Your dropped dinner',text:'It came down last night, in a tupper. I kept what was with it. Finder’s.',open:() => !!save.ember,icon:'ember'}
];
const STOCK = () => shop&&shop.kind==='yard'?WORKS:GOODS; const inStock = o => o.open?o.open():(!o.after||save[o.after])&&(!o.min||felled()>=o.min)||save[o.id], sold = o => !o.open&&!!save[o.id], allSold = () => GOODS.every(o => o.id==='ember'||(o.open?!o.open():save[o.id]));
ICON.letter = b => { b.rect(-7,-5,15,11,'#f0e4c4'); b.rect(-7,-5,15,1,'#ffffff'); b.line(-7,-4,0,1,'#b98a55'); b.line(7,-4,0,1,'#b98a55'); b.rect(-7,5,15,1,'#b98a55'); b.ell(0,1,2,2,'#d8322f'); b.px(-1,0,'#ff8a6a'); };
const goodIcon = o => o.id==='ember'?emberArt(0):o.id[0]==='h'?flickArt(0):icon(o.icon||(o.id[0]==='w'?'w':o.id));

/* --- ο Όμπολ --- */
NPCS.push({id:'obol',x:168,y:104}); WHO.obol = ['The Kiosk',3,.55];
NPCART.obol = (b,t) => { const s = Math.round(Math.sin(t*1.5)), bl = t%4.3<.14, c = Math.floor(t*4)%4;
  /* το καλάμι με την πραμάτεια */
  b.line(-26,0,-24,-46,'#6a5240',2); b.line(27,0,25,-46,'#6a5240',2); b.line(-27,-44,28,-45,'#a4886a',2); b.poly([[-29,-46],[-24,-54],[26,-54],[31,-46]],'#8f1b2b'); for(let i=0;i<5;i++) b.poly([[-28+i*12,-46],[-25+i*12,-54],[-19+i*12,-54],[-17+i*12,-46]],i%2?'#ecc888':'#d8322f'); for(let i=0;i<10;i++) b.rect(-28+i*6,-46,4,2,i%2?'#ecc888':'#d8322f');
  const sw = Math.sin(t*1.7)*1.4; b.line(-19,-43,-19+sw,-36,'#8b8f86'); b.poly([[-22+sw,-36],[-16+sw,-36],[-15+sw,-29],[-23+sw,-29]],'#ffc84a'); b.rect(-20+sw,-34,2,3,'#ffffff'); b.line(20,-43,20-sw,-35,'#8b8f86'); b.poly([[17-sw,-35],[23-sw,-35],[24-sw,-31],[20-sw,-27],[16-sw,-31]],'#4f5aa8');
  /* σώμα */
  b.ell(0,-13+s*.5,15,12,'#5f8a3a'); b.ell(1,-10+s*.5,10,9,'#d9d08a'); b.ell(0,-26+s,12,8.5,'#6f9f45'); b.ell(-7,-33+s,4,4,'#6f9f45'); b.ell(8,-33+s,4,4,'#6f9f45'); b.poly([[-11,-25+s],[12,-25+s],[8,-19+s],[-7,-19+s]],'#a8c46a'); b.line(-9,-25+s,10,-25+s,'#2f4f2c'); b.px(-10,-26+s,'#2f4f2c'); b.px(11,-26+s,'#2f4f2c');
  for(const x of [-7,8]){ if(bl) b.line(x-2,-33+s,x+2,-33+s,'#2f4f2c'); else { b.ell(x,-33+s,2.4,2.4,'#ffc84a'); b.rect(x-1,-34+s,3,2,'#1a1420'); } } for(const [x,y] of [[-9,-15],[-12,-10],[11,-16],[3,-30],[-3,-30]]) b.px(x,y+s,'#3f6f2a');
  b.poly([[-5,-38+s],[5,-38+s],[7,-35+s],[-7,-35+s]],'#4f5aa8'); b.rect(-3,-43+s,7,5,'#4f5aa8'); b.rect(-3,-39+s,7,1,'#ffc84a');
  /* η σκάφη με τα νομίσματα */
  b.poly([[-24,-9],[25,-9],[22,0],[-21,0]],'#8a5a3a'); b.rect(-25,-10,51,2,'#c99a5e'); b.rect(-12,-8,1,8,'#40302a'); b.rect(12,-8,1,8,'#40302a'); for(let i=0;i<22;i++) b.rect(-21+i*2,-12-((i*7)%4)-(i>6&&i<15?1:0),2,3,(i+c)%7===0?'#fffbe0':i%3?'#ffc84a':'#c9822a'); b.ell(-14,-13+s*.5,3,2,'#6f9f45'); b.ell(15,-13+s*.5,3,2,'#6f9f45'); };
DIALOG.obol = n => { const r = l => ({lines:l,end:openShop});
  if(!n) return r(['Splash. ...No? You landed. Most of them splash.','Charon’s Kiosk. I’m not Charon. He went for cigarettes in 300 BC and asked me to mind it for five minutes.','Everybody paid him a coin for the boat. Nobody ever asked for change. So I kept it tidy.','I said I’d stop when I had enough. Nobody told me how much that is.','You’re jingling. Everyone up there has a coin on them, for the boat, just in case. And they drop it when they’re full.']);
  if(save.eater) return r(allSold()?['I threw them back. All of them, the night the moon came out. It took until morning.','It turns out that was the number. None.']:['She’s up there again. I threw one back. She didn’t catch it.','I’ll try a heavier one.']);
  if(allSold()) return r(['The shelf’s empty. I thought I’d mind.','I counted what you gave me. Then I counted it again, slower, in case it was enough.','...Not yet. But I slept.']);
  if(save.ember&&!save.o_ember){ save.o_ember = true; return r(['A tupper came down here last night. It had your name on it, on tape.','I said I’d see what I could do.']); }
  const L = [['People drop other things down here, too. By accident, mostly.'],['Don’t lean on the crisps. They’re load-bearing.'],['I counted while you were out. Then I lost count, so I had to start wanting again.'],['Zacharias fell in once. He sold me a map of the fall.'],['There’s a candle, right at the top. When she’s warm, it rains wax down here.'],['Ladies like you used to come. Same slippers. They all told me to wear a vest.']]; return r(L[(n-1)%L.length]); };
KNOWN.obol = 'He is minding the kiosk. It has been five minutes for quite some time.'; HEADS.obol = [32,23]; KIND.shop = 'Shop'; RANK.splice(RANK.indexOf('boss'),0,'shop');
MARK.shop = b => { b.poly([[-4,-5],[4,-5],[8,1],[6,8],[-6,8],[-8,1]],'#a4784a'); b.poly([[-4,-5],[-8,1],[-6,8],[-4,8],[-5,1]],'#d8b078'); b.poly([[-6,-9],[0,-7],[6,-9],[4,-5],[-4,-5]],'#8a5a3a'); b.rect(-5,-6,11,2,'#d8322f'); b.ell(0,2,3.6,3.6,'#ffc84a'); b.ell(1,3,2,2,'#c9822a'); b.px(-2,0,'#ffffff'); };

/* --- η οθόνη του μαγαζιού --- */
let shop = null; const QUIP = {hi:['Look with your eyes. Then look with your purse.','Everything here fell. Nothing here jumped.','I remember every one of these going “plop”.'],poor:['That isn’t enough. I’d know. It’s the only thing I think about.','Short. So am I. It doesn’t get you a discount.','Come back jingling.'],buy:['Gone. ...Give me a moment.','I’ll miss it. I’ll count something.','That’s one less thing. I feel lighter. I don’t like it.'],own:['I can’t sell it to you twice. I did think about it.']}, quip = k => { const L = (shop&&shop.kind==='yard'?QUIY:shop&&shop.kind==='craft'?QUIC:QUIP)[k]; $('squip').textContent = L[Math.random()*L.length|0]; };
const yardBack = (w,h) => sprite('yardback',w,h,0,0,b => { for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const L = 1-Math.hypot((x-w/2)/(w*.55),(y-h*.6)/(h*.8)), B = bay(x,y), pl = x%22, q = pl===0?'#1c1218':(y+(x/22|0)*13)%31===0&&pl<20?'#22161c':L>B*.7+.25?'#6a4630':L>B*.6?'#4a3026':'#33222a'; b.px(x,y,y>h-11?(y===h-11?'#c99a5e':B>.6?'#5a3a2a':'#46302a'):q); } /* σχέδια στον τοίχο */ for(const [x,y,W,H,k] of [[16,12,46,32,0],[w-60,10,44,30,1]]){ b.rect(x,y,W,H,'#ecd8a8'); b.rect(x,y+H-2,W,2,'#b98a55'); b.rect(x+W/2-1,y-1,3,3,'#d8322f'); const c = '#5a6aa0'; if(k){ b.line(x+8,y+16,x+22,y+6,c); b.line(x+22,y+6,x+36,y+16,c); b.rect(x+11,y+16,1,9,c); b.rect(x+33,y+16,1,9,c); b.rect(x+11,y+25,23,1,c); b.rect(x+18,y+18,5,7,'#d8322f'); } else { for(let i=0;i<30;i++) b.px(x+8+i,y+12+Math.sin(i/29*3.14)*7,c); b.rect(x+7,y+7,1,18,c); b.rect(x+38,y+7,1,18,c); for(let i=0;i<30;i+=3) b.rect(x+8+i,y+21,2,2,c); } } for(let i=0;i<6;i++){ b.rect(18+i*9-(i>2?22:0),h-18-(i>2?7:0),9,7,'#6b5a58'); b.rect(18+i*9-(i>2?22:0),h-18-(i>2?7:0),8,1,'#9a8a80'); } for(let i=0;i<4;i++){ b.rect(w-60,h-14-i*4,44,3,i%2?'#8a5a3a':'#a4704a'); b.rect(w-60,h-14-i*4,44,1,'#c99a5e'); } });
const QUIY = {hi:['I’ve got it all drawn up. The back of the paper’s soup.','Measure twice. Then measure the soup.','It all goes on the pile. Then it goes on the other pile. Then it’s a house.'],poor:['Can’t be done. I could do you half a wall. Nobody likes half a wall.','Not yet. It’ll keep. Holes are patient.'],buy:['Right. Mind your head for a bit.','That’ll do it. Go for a walk.','I’ll start before you’ve changed your mind.'],own:['That one’s seen to.']};
function openShop(kind){ if(mode!=='play'||dead||shop) return; shop = {pick:null,t:0,kind}; paused = true; letGo(); $('shop').hidden = false; $('shop').classList.toggle('craft',kind==='craft'); SND.muffle(true,.3); SND.play('tab'); quip('hi'); shelf(); shopFrame(); }
function closeShop(){ if(!shop) return; shop = null; $('shop').hidden = true; paused = false; p.upUsed = 1; letGo(); SND.play('tab'); SND.muffle(false,.3); store(); document.activeElement?.blur(); }
function shelf(){ if(shop.kind==='craft') return crShelf();
  const Y = shop.kind==='yard', L = STOCK().filter(inStock), G = $('goods'); $('spurse').textContent = save.coin||0;
  G.replaceChildren(...L.map(o => { const s = sold(o), b = cell(cvs(goodIcon(o),24,24,o.id==='ember'?2:0,o.id==='ember'?6:o.id[0]==='h'?5:0),o.name+(s?', sold':', '+o.price+' coins'),false,() => { SND.play('ui'); choose(o); }); const e = document.createElement('em'); e.textContent = s?(Y?(save[o.id]===1?'soon':'built'):'sold'):o.price; if(!s&&(save.coin||0)<o.price) e.className = 'no'; b.append(e); if(s) b.classList.add('gone'); b.dataset.g = o.id; b.onfocus = () => shop&&shop.pick!==o&&choose(o); return b; }));
  for(let i=L.length;i<STOCK().length;i++){ const e = document.createElement('span'); e.className = 'cell void'; G.append(e); }
  const o = L.find(o => o===shop.pick)||L.find(o => !sold(o))||L[0]; if(o) choose(o); }
function choose(o,read){ if(shop.kind==='craft') return crChoose(o); shop.pick = o; for(const b of $('goods').children) b.classList.toggle('pick',b.dataset.g===o.id); const d = $('sdesc'), h = document.createElement('b'), s = sold(o); d.scrollTop = 0; h.textContent = read?'The wish':o.name; d.replaceChildren(h); plainIn(d,read?'':factOf(o.id),read||o.text); $('sbuy').disabled = s; { const Y = shop.kind==='yard'; $('sbuy').textContent = s?(Y?(save[o.id]===1?'Being built':'Built'):'Sold'):(Y?'Build   ':'Buy   ')+o.price; } $('sbuy').classList.toggle('low',!s&&(save.coin||0)<o.price); }
function buy(){ if(shop&&shop.kind==='craft') return crBuy();
  const o = shop&&shop.pick; if(!o) return; if(sold(o)||!inStock(o)){ SND.play('clank',{vol:.5}); quip('own'); return; }
  if((save.coin||0)<o.price){ SND.play('clank',{vol:.6}); quip('poor'); const e = $('scoins'); e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); return; }
  save.coin -= o.price; if(shop.kind==='yard'){ $('scoins').classList.remove('no'); SND.play('buy',{vary:0}); quip('buy'); shop.t = .6; payWork(o); if(shop) shelf(); return; } if(!save.coin) wStat().broke = 1; $('scoins').classList.remove('no'); shop.t = .6; SND.play('buy',{vary:0}); quip('buy'); let read = null;
  if(o.id==='wish'){ read = WISHES[save.wish||0]; save.wish = (save.wish||0)+1; } else if(o.id==='ember'){ save.ember = null; p.hp = Math.min(maxHp(),p.hp+1); } else { const m0 = maxHp(); save[o.id] = true; if(o.id[0]==='h') partUp(m0); if(o.id[0]==='k') putOn(o.id); }
  store(); if(!read&&o.id!=='ember'){ closeShop(); giveScene({who:'obol',name:o.name,fact:factOf(o.id),then:reShop,draw:(X,Y) => { const c = goodIcon(o); blit(c,X,Y,c.width>>1,c.height>>1); }}); return; }
  shelf(); if(read){ choose(o,read); if(!inStock(o)){ $('sbuy').disabled = true; $('sbuy').textContent = 'Sold'; } } }
$('sbuy').onclick = buy; $('sclose').onclick = closeShop;
/* η σκηνή: ο Όμπολ στον πάτο του πηγαδιού */
function shopFrame(now=0){
  if(!shop) return; requestAnimationFrame(shopFrame); const dt = Math.min(.05,(now-(shop.last||now))/1000); shop.last = now; if(!paused||document.hidden) return; t += dt; shop.t = Math.max(0,shop.t-dt); const c = $('scene'), w = c.width, h = c.height, z = c.getContext('2d'); z.imageSmoothingEnabled = false;
  const Y = shop.kind==='yard', Cr = shop.kind==='craft'; if(Cr) crScene(z,w,h); else z.drawImage(Y?yardBack(w,h):sprite('shopback',w,h,0,0,b => { /* λαϊκή: τέντα, γλάστρες, καφάσια */ const T0 = h-12; for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const B = bay(x,y), q = y/T0+(B-.5)*.18; b.px(x,y,y>=T0?(y===T0?'#fff0d0':((x+(y-T0>>2)*9)%18===0||(y-T0)%4===0)?'#a88c78':B>.7?'#dcc4a0':'#ccb08c'):q<.34?'#58b8ec':q<.6?'#8cd4f4':q<.86?'#c0ecf8':'#ecfcfc'); } for(const [x,y,s] of [[38,30,9],[150,24,11],[96,18,7]]) for(const [i,j,r] of [[-1,0,.8],[0,-.3,1],[1,.1,.7]]) b.ell(x+i*s,y+j*s,s*r,s*r*.55,'#ffffff');
    for(const [x,W,H,d] of [[2,34,46,0],[40,28,34,1],[w-64,26,36,0],[w-36,36,50,1]]){ b.rect(x,T0-H,W,H,'#ffffff'); b.rect(x+W-5,T0-H,5,H,'#ccd8f0'); if(d){ for(let k=-7;k<=0;k++){ const q = Math.sqrt(49-k*k); b.rect(x+W/2-q,T0-H+k,q*2,1,k<-4?'#6ca4f0':'#3468c8'); } } for(let k=0;k<W/12-1;k++){ b.rect(x+4+k*12,T0-H+7,5,7,'#3468c8'); b.rect(x+5+k*12,T0-H+8,3,5,'#8cc4f0'); b.rect(x+3+k*12,T0-H+14,7,1,'#a8b8dc'); } b.rect(x+W/2-3,T0-13,7,13,'#3468c8'); b.rect(x+W/2-3,T0-13,1,13,'#6ca4f0'); }
    for(const [x,s] of [[20,1],[w-22,2]]){ for(let i=0;i<12;i++) orb(b,x+hash(i,s)*18-9,T0-34+hash(i,s+4)*16,4,3.2,i%4?YR.pink:YR.green); }
    for(const [x,F] of [[12,YR.red],[34,YR.gold],[w-44,YR.green],[w-20,YR.red]]){ b.rect(x-9,T0-7,19,8,'#8c5428'); b.rect(x-9,T0-7,19,1,'#e0a060'); b.rect(x-9,T0-3,19,1,'#5c3018'); for(let i=0;i<5;i++) orb(b,x-6+i*3.4,T0-8-(i&1)*2,2.6,2.4,F,null,.06); }
    for(let x=0;x<w;x++){ const c = (x/10|0)%2, L = 7+(Math.abs(x%10-4.5)<3?3:Math.abs(x%10-4.5)<4?2:1); b.rect(x,0,1,L,c?'#ffffff':'#e84850'); b.rect(x,L,1,1,c?'#b8b0c8':'#a02038'); b.rect(x,0,1,1,c?'#dcd8ec':'#b82c40'); }
    for(let i=0;i<20;i++){ const x = hash(i,2)*w; b.rect(x,T0+2+hash(i,5)*7,2,1,i%3?'#ffc84a':'#fff3c0'); } }),0,0);
  if(!Cr){ z.globalCompositeOperation = 'lighter'; z.globalAlpha = .16; const st = lightStamp(60,WARM); z.drawImage(st,w/2-60,h-104); z.globalAlpha = .4;  z.globalAlpha = 1; z.globalCompositeOperation = 'source-over';
  }
  const hop = shop.t>0?Math.round(Math.abs(Math.sin(shop.t*15))*4):0; z.drawImage(npcSprite(Cr?'tup':Y?'hodge':'obol',t),w/2-40|0,h-8-NPCOY-hop); if(0) for(let i=0;i<5;i++){ const a = (t*.22+i*.21)%1; z.globalAlpha = .5*(1-a); z.fillStyle = '#9ad0e8'; z.fillRect(hash(i,9)*w|0,a*(h-12)|0,1,3); } z.globalAlpha = 1;
  if(shop.t>0) for(let i=0;i<9;i++){ const a = .6-shop.t; z.drawImage(coinArt(Math.floor(t*14+i)%4,false),w/2+(hash(i,3)-.5)*70-6|0,h-20-Math.sin(Math.min(1,a*1.7)*3.14)*(24+hash(i,6)*22)-7|0); } }
addEventListener('keydown',e => { if(!shop) return; if(outKey(e.code)){ e.stopImmediatePropagation(); if(!e.repeat) closeShop(); return; } const d = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.code]; if(d){ e.preventDefault(); const l = [...$('shop').querySelectorAll('button:not(:disabled)')], i = l.indexOf(document.activeElement); l[(i+d+l.length)%l.length].focus(); } e.stopImmediatePropagation(); },true);
{ const z = $('scoin').getContext('2d'); z.drawImage(coinArt(0,false),0,0); }
