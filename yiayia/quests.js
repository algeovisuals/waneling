/* ============ ΧΑΡΑΚΤΗΡΕΣ, ΔΙΑΛΟΓΟΙ, ΑΠΟΣΤΟΛΕΣ ============ */
const NPCOY = 78, npcPix = new Pix(80,90,40,NPCOY);
const NR = [['#ffe08a','#c99a3a','#8a6428'],['#a4886a','#6a5240','#40302a'],['#c9b8d8','#8a7a9e','#574a68'],['#e8a0a8','#b8606c','#743a48'],['#8fb0a0','#4f7468','#2c443e'],['#fff3cf','#ecc888','#b98a55'],['#d9dccb','#8b8f86','#4b4f55'],['#9aa8e0','#4f5aa8','#2c3268'],['#e8d0b0','#c49a78','#8a6448'],['#ff8a6a','#d8322f','#8f1b2b']];
const NPCART = {
  martha(b,t){ const s=Math.round(Math.sin(t*1.6)); b.poly([[-8,-20+s],[7,-20+s],[12,0],[-12,0]],'#c99a3a'); b.poly([[-3,-18+s],[4,-18+s],[5,0],[-4,0]],'#8a6428'); b.ell(1,-26+s,7,7,'#c49a78'); b.poly([[-9,-25+s],[-6,-34+s],[3,-36+s],[9,-30+s],[7,-28+s],[-3,-28+s],[-5,-20+s]],'#c99a3a'); b.rect(2,-27+s,2,2,'#2a1a14'); b.rect(6,-27+s,2,2,'#2a1a14'); b.line(2,-22+s,6,-22+s,'#8a6448'); b.rect(-5,-23+s,3,5,'#d9dccb'); b.line(14,0,14,-42,'#6a5240',2); b.line(14,-42,20,-40,'#6a5240'); b.rect(18,-39,5,7,'#4b4f55'); b.rect(19,-38,3,5,'#ffc84a'); b.line(6,-14+s,13,-17+s,'#c49a78',2); },
  zach(b,t){ const s=Math.round(Math.sin(t*2)); b.rect(-6,-4,4,4,'#40302a'); b.rect(2,-4,4,4,'#40302a'); b.poly([[-9,-24+s],[8,-24+s],[10,-4],[-10,-4]],'#6a5240'); b.poly([[-15,-26+s],[-7,-27+s],[-7,-8],[-14,-8]],'#4f7468'); for(const y of [-30,-28]) b.line(-16,y+s,-6,y-2+s,'#ecc888',2); b.ell(2,-31+s,9,8,'#6a5240'); b.poly([[7,-34+s],[18,-29+s],[8,-25+s]],'#c49a78'); b.ell(17,-29+s,2,2,'#b8606c'); b.ell(3,-33+s,4,4,'#d9dccb'); b.ell(3,-33+s,2.6,2.6,'#1a1420'); b.rect(2,-35+s,1,1,'#ffffff'); b.ell(10,-33+s,3,3,'#d9dccb'); b.ell(10,-33+s,1.8,1.8,'#1a1420'); b.rect(8,-17+s,11,8,'#ecc888'); b.line(10,-15+s,16,-13+s,'#b8606c'); b.line(10,-12+s,14,-11+s,'#4f7468'); },
  snail(b,t,k=1){ const s=Math.sin(t*1.8)*1.2; b.poly([[-22*k,0],[-20*k,-5*k],[12*k,-7*k],[20*k,-20*k+s],[27*k,-20*k+s],[24*k,-3*k],[18*k,0]],'#e8a0a8'); b.ell(-3*k,-15*k,14*k,13*k,'#8a7a9e'); b.ell(-3*k,-14*k,9*k,8*k,'#574a68'); b.ell(-4*k,-14*k,5.5*k,5*k,'#c9b8d8'); b.ell(-4*k,-13*k,2*k,2*k,'#574a68'); b.line(22*k,-20*k+s,19*k,-29*k+s,'#b8606c'); b.line(25*k,-20*k+s,27*k,-29*k+s,'#b8606c'); b.rect(18*k,-31*k+s,3,3,'#fff3cf'); b.rect(26*k,-31*k+s,3,3,'#fff3cf'); b.px(19*k+1,-30*k+s,'#1a1420'); b.px(27*k+1,-30*k+s,'#1a1420'); b.line(22*k,-13*k+s,25*k,-13*k+s,'#743a48'); if(k===1){ b.poly([[15,-24+s],[22,-33+s],[31,-25+s]],'#4f5aa8'); b.rect(15,-25+s,16,2,'#9aa8e0'); } },
  drop(b,t){ NPCART.snail(b,t*1.6,.5); b.rect(7,-12,2,2,'#ffe08a'); },
  lazar(b,t){ const h=Math.max(0,Math.sin(t*3.2)), s=h>.9?1:0; b.rect(12,-12,18,4,'#8b8f86'); b.rect(16,-8,10,8,'#4b4f55'); b.rect(12,-12,18,1,'#d9dccb'); b.rect(-9,-6,7,6,'#40302a'); b.rect(2,-6,7,6,'#40302a'); b.poly([[-14,-28+s],[13,-28+s],[12,-5],[-12,-5]],'#6a5240'); b.poly([[-6,-24+s],[8,-24+s],[8,-5],[-7,-5]],'#4b4f55'); b.ell(1,-35+s,9,8,'#c49a78'); b.poly([[-7,-34+s],[10,-34+s],[7,-22+s],[1,-17+s],[-5,-22+s]],'#8b8f86'); b.rect(3,-38+s,2,2,'#1a1420'); b.rect(8,-38+s,2,2,'#1a1420'); b.rect(-8,-43+s,18,4,'#8f1b2b'); const y=-26-h*18; b.line(11,-22+s,20,y+8,'#c49a78',4); b.line(20,y+10,20,y-4,'#6a5240',2); b.rect(15,y-9,11,6,'#8b8f86'); if(h<.12) for(let i=0;i<4;i++) b.px(18+i*4,-15-i%2*3,'#ffc84a'); },
  monk(b,t){ const s=Math.round(Math.sin(t*1.2)); b.poly([[-7,-20+s],[7,-20+s],[11,0],[-11,0]],'#743a48'); b.rect(-2,-19+s,4,19-s,'#b8606c'); b.rect(-6,-33+s,13,14,'#ecc888'); b.rect(-6,-33+s,13,2,'#fff3cf'); b.rect(-6,-22+s,2,5,'#ecc888'); b.rect(4,-21+s,2,6,'#ecc888'); b.line(-3,-28+s,-1,-28+s,'#40302a'); b.line(3,-28+s,5,-28+s,'#40302a'); b.line(0,-24+s,2,-24+s,'#8a6448'); b.rect(0,-37+s,1,4,'#2a1a14'); if(save.r_monk){ const f=Math.floor(t*9)%2; b.poly([[-3,-36+s],[0,-45+s-f],[4,-36+s]],'#ff8a6a'); b.poly([[-1,-36+s],[1,-41+s],[2,-36+s]],'#ffe08a'); } else { b.px(1,-39+s,'#8b8f86'); b.px(0,-41+s-Math.floor(t*2)%3,'#8b8f86'); } b.rect(-5,-13+s,10,3,'#8f1b2b'); },
  kleio(b,t){ const s=Math.round(Math.sin(t*1.4)); b.line(12,0,18,-20,'#6a5240',2); b.line(24,0,18,-20,'#6a5240',2); b.poly([[8,-20],[28,-36],[32,-31],[12,-15]],'#c99a3a'); b.poly([[27,-38],[33,-33],[35,-37],[30,-41]],save.r_kleio?'#c9b8d8':'#40302a'); b.poly([[-9,-24+s],[5,-24+s],[8,0],[-13,0]],'#4f5aa8'); for(const [x,y] of [[-6,-14],[0,-8],[-9,-5],[2,-18]]) b.px(x,y+s,'#ffe08a'); b.ell(-2,-31+s,7,7,'#e8d0b0'); b.poly([[-10,-30+s],[-9,-38+s],[0,-41+s],[6,-36+s],[3,-34+s],[-4,-33+s],[-6,-18+s],[-11,-16+s]],'#d9dccb'); b.rect(0,-32+s,2,2,'#1a1420'); b.rect(4,-32+s,1,2,'#1a1420'); b.line(3,-18+s,10,-19+s,'#e8d0b0',2); },
  flame(b,t){ const s=Math.sin(t*2.2)*2, w=Math.sin(t*7); b.poly([[-11,-10+s],[-9,-30+s],[-2,-42+s],[8,-34+s],[11,-20+s],[9,-6+s],[4+w,2+s],[0,-4+s],[-5-w,3+s]],'#574a68'); b.poly([[-14,-34+s],[-3,-44+s],[8,-36+s],[10,-26+s],[-6,-22+s]],'#8a7a9e'); b.ell(2,-28+s,6,6,'#140c14'); b.rect(1,-30+s,2,4,'#c9b8d8'); b.rect(5,-30+s,2,4,'#c9b8d8'); b.poly([[-3,-10+s],[0,-19+s+w],[3,-10+s],[0,-6+s]],'#ff8a6a'); },
};
/* η ίδια πόζα κρατάει 6 καρέ: ζωγραφίζεται μία φορά και ξαναχρησιμοποιείται */
const npcKept = {};
function npcSprite(id,tt,a){ const k = Math.floor(tt*10)+'|'+a+'|'+(waxK??''), o = npcKept[id]; if(o&&o.k===k&&o.q.key===o&&o.q.at>=Pix.now-5){ o.q.at = Pix.now; return o.q.cv; } const b=npcPix.clear(); NPCART[id](b,Math.floor(tt*10)/10,a); yLone(b); b.shade(NR); b.outline(); yHeal(b); const c = b.done(); npcPix.last.key = npcKept[id] = {k,q:npcPix.last}; return c; }

const count = a => a.filter(k => save[k]).length;
const PAGES = ['g1','g2','g3','g4','g5'], ORES = ['o1','o2','o3','o4','o5','o6'], HEARTS = ['h1','h2','h3','h4','h5','h6','h7','h8','h9','h10'];
const fireMax = () => has('k42')?12:8;
const damage = () => (1+(save.sword||0)*.5)*(has('k24')&&t-(p.hurtAt??-99)<4?1.5:1)*dashEdge();
const gift = (key,name) => () => { save[key] = true; store(); p.hp = maxHp(); giveTo(key,name); };

/* Κάθε χαρακτήρας απαντά ανάλογα με το τι έχει συμβεί. n: πόσες φορές έχετε μιλήσει */
const DIALOG = {
  martha(n){
    const L=count(LAMPS.map(l=>l.id));
    if(save.eater&&save.r_martha) return ['You know what I did last night? Nothing. I sat outside with a little plate of watermelon.','Sixty years I’ve left the light on for people. Do you know what that costs?'];
    if(save.r_martha&&save.hat&&n%2) return ['...You found it. I can tell by the way you’re not talking.','Folded? He always folded it. He never once folded a towel, mind. Leave it where it is.'];
    if(save.r_martha) return ['All six are lit. From here it looks like somebody’s expecting guests.','My husband used to say a lamp remembers who lit it. My husband said a lot of things.'];
    if(L===6) return {warm:warmAt(LAMPS),lines:['I saw them. One after the other, all along the road. I put the coffee on without thinking.','The last one was his. He went down to light it, and then it was dark, and he never could find his way home from anywhere. Now he can.','Take his matches. They catch on the smallest thing. So did he.'],end:() => { save.r_martha = true; store(); p.hp = maxHp(); lampsTour(() => giveTo('r_martha','Maria’s Matches')); }};
    if(!n) return ['Don’t mind the broom. It’s for the street. And for people who walk on the street.','I’m Maria, from number two. Your boy came by this morning. I said, “Will you have something?” He said, “I’m fine.” I had to sit down.','It’s not only him. There used to be a feast, every full moon, one long table, gods and all. Then somebody ate the moon.','No moon, no feast. No feast, and everyone’s been eating on their own, standing up, over the sink. Look at the state of them.','My husband hung six lamps along the road. They’ve gone out. A match won’t take on those. They want an angry fire.'];
    if(L) return [`${['','One','Two','Three','Four','Five'][L]}. I feel it in my knees when one comes on.`,'He used to say, if you’re hurt, stop a minute. Kneel down. Have something hot. Then you go back and you shout.'];
    return ['An angry fire, I said. Somebody has to really have got on your nerves.','If you see a hat anywhere, leave it where it is. He’ll be back for it. He’s only two thousand years late.'];
  },
  zach(n){
    const c=count(PAGES);
    if(save.owl&&save.r_zach&&n%2) return ['You’ve been to the Public Service? And you got OUT? With a stamp?','Deborah was nice, once. Then somebody handed her a form that was filled in properly, and she had nothing to do for a whole afternoon.'];
    if(save.r_zach) return ['Look at it! Every tunnel, every hole. The longer I look, the more it looks like a pie.','It IS a pie. We’ve been living in somebody’s spanakopita this whole time.'];
    if(c===5) return {lines:['Give. Give, give, give! One, two... five! Five!','It closes. The lines actually meet. Do you know how rare that is, in my line?','Keep a copy. I can’t see past my own nose, and it’s a good nose.'],end:gift('r_zach','Zacharias’s Map')};
    if(!n) return ['Stop! You’re standing on north.','...All right, that wasn’t north. Zachary, mapmaker. Mole, in case you missed it.','I had the whole mountain drawn. Then somebody up there sneezed, and five pages went.','No “excuse me”. No “bless you”. That’s what happens when you live alone for two thousand years.'];
    if(c) return [`${c===1?'One page':c+' pages'}! Let me smell... yes, that’s my ink. Blackberry and nerves.`,'I leave the missing ones blank. A blank page is also a place. That’s what I tell people who want their money back.'];
    return ['I think one went behind a stone. How does paper get behind a stone? I’d have dug.','Walls lie. We learn that in the first year.'];
  },
  snail(n){
    if(save.r_snail) return ['She’s asleep. Finally. She talked about you all night.','“There was a lady, and she gave me a biscuit.” That was all of it. She said it forty times.'];
    if(save.child) return {lines:['Shh, shh... she’s only just dropped off.','She came home by herself! Two days on her belly. She wants to know if there’s any more of that biscuit.','My mother wore this shell. I don’t fit in it any more. Don’t say anything. You might.'],end:gift('r_snail','The Old Shell')};
    if(!n) return ['Softer steps, please. Oh, it’s you. You don’t do softer steps.','My Dewdrop. This big. I told her there’s a place where it’s always cold and everything in it is food.','It was a story. She wasn’t supposed to go and check.'];
    return ['When she was a baby she’d stick to the highest shelf and refuse to come down. For hours.','When it’s very cold, a shell whistles. Did you know? I sit and listen.'];
  },
  drop(n){
    return {lines:!n?['Aaah! ...Oh. You’re not an icicle. Have you got a biscuit?','I came to see the peas. There are so many peas. There’s a big dog who says they’re his. He doesn’t even look happy about it.','Is mum angry?','...She’s crying? Then I’m going now. You go ahead, I’ll be a while.']:['I’m going, I’m going! This is me going fast.'],end:()=>{ if(!save.child){ save.child=true; store(); sfx('relic'); } }};
  },
  lazar(n){
    const c=count(ORES), s=save.sword||0;
    if(save.gears&&save.boss&&n%3===1) return ['It stopped. The ovens, the gears, and the big one with the hairnet. Thirty years of noise, and now I can hear my beard grow.','I built that inspector. The boss wanted someone to check the kitchen. I told him: let nothing through unless it’s spotless. I never told him what spotless was.'];
    if(s>=2) return ['There’s nothing more I can do to it. One more layer of iron and it’ll start ordering for people.','At night I hear it waiting for you. Clink. Clink. I shouldn’t have told you that, but there it is.'];
    if(s===1&&c>=6) return {warm:smithWarm(2),lines:['Six pieces. So, all of them. So you went down there and came back up. In those.','Sit. This isn’t work you talk through.'],end:()=>smithWork(2,'Here. Don’t try it on your hand. I tried it on my hand.')};
    if(!s&&c>=2) return {warm:smithWarm(1),lines:['What you’re carrying is the wrong weight, isn’t it? That’s black iron. Fell off Hephaestus’s own grill. They don’t make it any more.','Give me the fork. I won’t steal it. I eat with my hands.'],end:()=>smithWork(1,'There. It’s less of a fork now, and more of an opinion.')};
    if(!n) return ['Don’t touch anything. That’s hot. So is that. That one isn’t, but it’s my sandwich.','Lazaros. This place used to bake. Forty trays at once, for the full-moon feast. You could smell it from the sea.','Then there was no moon, so there was no feast, so he started making swords. Nobody even ordered them.','A fork, with something on it. My grandmother had one like that. You never saw it coming. You just had a mouthful.','It’s a disgrace, that fork. Not your fault. Good iron is black, and it doesn’t come from a shop.'];
    if(s===1) return ['It’s holding. But it could be angrier.','It fell all over the mountain. On the highest places, and the lowest.'];
    return ['One piece is a keepsake. Two is a job.','Shh. Listen. Down in the back, the salt and the pepper are still going round, and nobody’s even cooking.'];
  },
  monk(n){
    if(save.r_monk) return ['Well! It’s bright in here. I can see the dust. I liked it better before.','There were seven of us, in one temple. People brought offerings. We said thank you, and then we put them in the fridge.','The High Priest said, “It would be a shame to throw it out.” That’s how it started. Not with a monster. With a lid that didn’t quite fit.'];
    if(save.seed) return {lines:['What you’re holding... that’s his. So he’s eaten something fresh. God bless you.','Bend down. I’ll say something short.','Ah. Smell that. That’s lemon. That’s TODAY’S lemon.','I feel ten years younger. I’m four hundred. Here, take a little of my breath, I’ve had mints.'],end:gift('r_monk','A Deep Breath')};
    if(!n) return ['I sit in the dark because the electric company wants a form, and the form is at the Public Service.','We fast on Mondays. And Wednesdays. And then we looked up and it had been nine hundred years.','We had three bells here. We didn’t ring them any old way.','“First the sky speaks. Then the earth replies. Last, the one who stands between.”','That’s how the cellar opens. My predecessor wrote it down so he could find the wine.'];
    if(save.belldone) return ['I heard them. In order, one by one. He’d have cried. He’d have gone straight to the cellar, and he’d have cried.','The High Priest is down there, under the great temple. He’s reheating something. He’s always reheating something.'];
    return ['“First the sky speaks. Then the earth replies. Last, the one who stands between.”','I say it every night. It helps with the digestion.'];
  },
  kleio(n){
    const c=count(SEALS);
    if(save.eater&&save.r_kleio) return ['I count her every night. She’s still there. I’ve put it in a graph.','And I found a new star beside her. Small and round. I’m calling it the Meatball. It’s provisional.'];
    if(save.eater&&!save.lens&&n) return ['She’s back. I can see that without the numbers. A fool could see that.','I’d still like to measure her. My glasses went down the freezer. I’ve got my pencil ready.'];
    if(save.lens&&!save.r_kleio) return {lines:['My glasses! Where... no, don’t tell me. They smell of peas.',save.eater?'Hold still. Hold still... There. One moon. A hundred per cent. I’ve never had a hundred per cent before.':'So now I can see it. She isn’t gone. She’s in Zeus. He thought she was a cheese.','I was saving this for winter. It’s always winter, in statistics.'],end:gift('r_kleio','Clio’s Hot Water Bottle')};
    if(!n) return ['Don’t stand on that pile. That’s ninety years of Tuesdays.','Clio, from Statistics. I measured the moon every night. One night it was ninety-one per cent. There were tooth marks. I put it in a footnote.','Then it was nought per cent. I asked my supervisor what to do. He said, “Round it up.” And my glasses fell down the freezer, which has no bottom. Only older peas.'];
    if(save.shade&&n%2&&c<7) return ['You’ve put on weight since last time. Good. I’ve put it in the graph.','Note: appetite on this mountain has gone up every year for two thousand years. Nobody reads my notes.'];
    if(c===7) return ['All seven. The stone in the east is warm. I checked it twice and then I had it checked.'];
    return [`The way up to him has seven seals. He had seven people bring him seven courses, and he locked the door so he wouldn’t have to share. ${c?['','One','Two','Three','Four','Five','Six'][c]+(c===1?' is back':' are back')+' in '+(c===1?'its place':'their places')+'.':'They’ve each still got one. They’re all a bit ashamed of it.'}`,'You can’t lose a moon. You can only misfile it.'];
  },
  flame(n){
    if(night()>1&&!save.s_again){ save.s_again = true; return ['...red.','They’ve started another row. Even after you brought the light back. Nobody’s told them the jumper’s long enough.','You’ve stood here before. Or it was me, and you were the one whose feet hurt.']; }
    if(save.tailor&&!save.s_tail){ save.s_tail = true; return ['The needles stopped. I’d been hearing them so long I thought it was my knees.','Whatever happens up there, somebody’s had a hot meal down here. First time since the Trojan War.','...Thank you. For coming down.']; }
    if(save.eater) return ['...warm.','I can switch off now. For twenty minutes. Then I have a chicken to see to.'];
    if(save.shade) return ['You met her. The one who says hers comes out softer. I never could shut her up either.','A hundred and twelve grandmothers have come up this road with a tupper. We all went for the top. Nobody thought to start with the basement.','You came down.'];
    if(!n) return ['...red. I remember red.','I used to be somebody’s kitchen. The one before you cooked on me. She made a pastitsio that got a door open.','A little further on there’s a woman who looks like you and does everything you do, only with a comment.','Don’t hate her. She’s just you, without anyone to cook for.'];
    return ['Every time a grandmother turned back, a little bit of criticism stayed down here. It added up.'];
  }
};
const WHO = {martha:['Maria',2,.8],zach:['Zacharias',1,1.15],snail:['Mother Snail',3,.9],drop:['Dewdrop',4,1.35],lazar:['Lazaros',3,.62],monk:['Papa-Anselm',1,.85],kleio:['Clio',2,1.1],flame:['The Old Stove',3,.5],stone:['',3,.4]};
/* Στήλες με γραφή */
const STONES = [
  {x:181,y:104,s:['They used to come down here on a rope. Then without a rope. Then somebody fitted a handrail, and they stopped coming.']},
  {x:212,y:68,s:['Seven priests, seven seals, seven courses.','On the eighth day there was only fruit.']},
  {x:146,y:104,s:['IF YOU TAKE THE LAST ICE CUBE, REFILL THE TRAY. Signed, Boreas.']},
  {x:290,y:106,s:['THIRD SHIFT. The inspector is to be wound every morning.','Below, in another hand: “He winds ME up.”']},
  {x:232,y:38,s:['She looked bigger from here. Like a good graviera.']},
  {x:187,y:158,s:['Register of Complaints, volume S:','Salt (not enough). Salt (too much). Service. Soup.','Beside it, in fresh ink: “Your complaint is important to us. Your complaint is number 4,000,117.”']},
  {x:340,y:186,s:['Silence, please. People are pretending to work.']},
  {x:40,y:42,s:['Olives don’t grow towards the sun. They grow towards whoever’s shouting at them.']},
  {x:244,y:166,hat:1,s:['A straw hat, folded with care. Inside it, six unburnt matches, and half a koulouri.','Stitched on the brim: “M. loves S. Bring bread.”']},
  {x:88,y:134,s:['If you can read this, you’re cold. If you’re not cold, close the door.']},
  {x:253,y:128,s:['Order no. 7: one baking tray, large enough for the moon.','Status: he ate her first.']},
  {x:398,y:34,s:['Don’t look up. He’ll think you’ve brought something.']},
  {x:516,y:56,s:['Ferry to Piraeus: DELAYED. Expected: Thursday. Which Thursday: see desk.']},
  {x:572,y:42,s:['The clouds end here. From this point on it’s just height.']},
  {x:128,y:194,s:['Depth: you’ll need a towel.']},
  {x:458,y:186,s:['The roots of this mountain go all the way down to someone’s basement. He’s been complaining about it.']},
  {x:318,y:68,s:['An offering that is eaten is a blessing. An offering in the fridge is a Tuesday.']}
];

/* ============ ΚΟΥΤΙ ΔΙΑΛΟΓΟΥ ============ */
let talk = null, travel = null;
function openTalk(id,lines){
  let end; if(!lines){ const n = save['t_'+id]||0, d = DIALOG[id](n); save['t_'+id] = n+1; lines = d.lines||d; end = d.end; }
  letGo(); talk = {id,lines,end,i:0,n:0,c:0}; $('who').textContent = WHO[id][0]; $('talk').hidden = false; $('face').hidden = id==='stone'; showLine(); SND.muffle(true,.6);
}
const showLine = () => { talk.n = 0; $('line').textContent = ''; $('more').classList.remove('on'); };
function talkStep(dt){
  t += dt; const s = talk.lines[talk.i]; if(talk.n<s.length){ const was = Math.floor(talk.n); talk.n = Math.min(s.length,talk.n+dt*(s[was]==='.'||s[was]===','?9:38)); const n = Math.floor(talk.n); if(n!==was){ $('line').textContent = s.slice(0,n); if(++talk.c%2===0&&/[^\s.,;]/.test(s[n-1])){ const w = WHO[talk.id]; SND.play('talk'+w[1],{rate:w[2],vary:.16}); } } if(talk.n>=s.length) $('more').classList.add('on'); }
  if(talk.id!=='stone'){ const f = $('face').getContext('2d'); f.imageSmoothingEnabled = false; f.clearRect(0,0,52,52); f.drawImage(npcSprite(talk.id,t+(talk.n<s.length?t:0)),talk.id==='snail'?24:14,(talk.id==='drop'?26:10)+NPCOY-60,52,52,0,0,52,52); }
}
function talkNext(){
  if(!talk||performance.now()-(talk.at||0)<140) return; talk.at = performance.now(); const s = talk.lines[talk.i];
  if(talk.n<s.length){ talk.n = s.length; $('line').textContent = s; $('more').classList.add('on'); return; }
  if(++talk.i<talk.lines.length){ SND.play('ui',{vol:.6}); showLine(); return; }
  const e = talk.end; talk = null; $('talk').hidden = true; SND.muffle(false,.5); letGo(); p.upUsed = 1; store(); e?.();
}
$('talk').addEventListener('pointerdown',e => { e.preventDefault(); talkNext(); });

/* ============ ΝΥΧΤΟΠΕΤΑΛΟΥΔΕΣ: ταξίδι ============ */
function closeTravel(){ travel = null; $('travel').hidden = true; p.upUsed = 1; letGo(); }
$('stay').onclick = closeTravel;

/* ============ ΠΟΣΟΣΤΟ ΚΑΙ ΣΑΚΟΣ ============ */
const GOALS = () => ['dash','wings','claws','ice','wax','back','lens','seed','r_martha','r_zach','r_snail','r_monk','r_kleio','belldone','eater','spark','spark2','r_ippo','r_violin','r_niko','r_nef','captain','angler','keeper','tailor','playact','vesper','mirr','morrow','r_cue','r_wat','r_melpo','r_errata','r_abel','nod','xnight','dive','trial1','trial2','trial3','art','clap','pin','sliver','lure','halves','staff','seek','blast',...MINIS.map(d=>d.id),'m_run','m_cell','m_span',...HUNT.map(h=>h.id),'z1','z2','z3',...WAX,...Object.keys(CHARMS),...STRINGS,...HEARTS,...PAGES,...ORES,...SEALS,...LAMPS.map(l=>l.id),...MOTHS.map(m=>m.id)];
const percent = () => { const g = [...GOALS(),...VEILS.map(v => v.id)]; return Math.floor((count(g)+(save.sword||0)+(save.cand||0))/(g.length+7)*100); };
const ICON = {
  dash:b=>{ b.poly([[-6,-4],[1,0],[-6,4]],'#6f9f45'); b.poly([[0,-4],[7,0],[0,4]],'#b4d765'); }, wings:b=>{ for(const s of [-1,1]) for(let i=0;i<3;i++) b.line(s,i*2,s*(7-i*2),-5+i*3,'#a9e6dc',2); }, claws:b=>{ for(let i=0;i<3;i++) b.line(-5+i*5,-6,-7+i*5,6,i%2?'#ffffff':'#8fe0cf',2); },
  r_martha:b=>{ b.line(0,6,1,-1,'#ecc888',2); b.poly([[-3,0],[0,-8],[4,0],[1,2]],'#ff8a3c'); b.rect(0,-3,1,3,'#fff0a8'); }, r_zach:b=>{ b.rect(-6,-5,12,10,'#ecc888'); b.line(-4,2,0,-2,'#8f1b2b'); b.line(0,-2,4,1,'#8f1b2b'); }, r_snail:b=>{ b.ell(0,0,7,6,'#8a7a9e'); b.ell(0,0,4,3.5,'#574a68'); b.ell(0,0,1.6,1.6,'#c9b8d8'); }, r_monk:b=>{ for(let i=0;i<3;i++){ b.line(-6+i,-4+i*4,4+i,-4+i*4,'#c3e8ff',1); b.px(5+i,-5+i*4,'#ffffff'); } }, r_kleio:b=>flame(b,0,1,true),
  sword:b=>{ forkPix(b,-6,5,-.75,false,save.sword===2?0:1); }, seed:b=>{ b.poly([[0,-6],[5,2],[0,6],[-5,2]],'#d8322f'); b.rect(-1,-1,2,4,'#ffc84a'); }, lens:b=>{ b.ell(0,0,6,6,'#c99a3a'); b.ell(0,0,4,4,'#c3e8ff'); b.rect(-2,-2,2,1,'#ffffff'); },
  g:b=>{ b.poly([[-5,-6],[4,-5],[5,6],[-4,5]],'#f0e4c4'); for(let i=0;i<3;i++) b.line(-2,-2+i*3,2,-2+i*3,'#6a5a4a'); }, o:b=>{ b.poly([[-6,2],[-2,-6],[4,-4],[6,3],[0,6]],'#2a2438'); b.poly([[-2,-5],[3,-3],[0,0]],'#6b5a8a'); }
};
const icon = k => sprite('i_'+k+(k==='sword'?save.sword:''),24,24,12,12,ICON[k]);
function statLine(){ const s = Math.floor(save.time||0); $('mpct').textContent = percent()+'%  '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0'); $('stat').textContent = percent()+'%   '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }

/* ============ ΤΕΛΟΣ ============ */
function ending(){
  mode = 'end'; letGo(); $('menu').hidden = true; $('area').classList.remove('on'); fade = 1; SND.music('menu',3); sfx('dawn');
  const s = Math.floor(save.time||0), L = ['Zeus hiccuped, and the moon came out. She was sticky, and very offended.',save.r_martha?'Below, six lamps went out by themselves. Nobody needed them any more.':'Below, a woman put down her broom and started carrying chairs outside.',save.r_snail?'A very small snail smelled it first. She woke her mother.':'Down in the freezer, something small looked up from the peas.',save.r_kleio?'Clio measured it. It came out at a hundred per cent.':'Somebody put a tablecloth over the whole road, from the grove to the gate.',...(save.tailor?['The old lady in the headscarf counted heads. She counted them twice. There was enough. There was always going to be enough.','Nobody ate standing up that night.']:['And when everyone had been served, twice, she sat down at last, with a coffee, and took off her slippers.','Far above, a boy with a backpack was still climbing. He’d had a phone signal the whole time.'])];
  $('credits').hidden = false; $('credits').replaceChildren(...L.map((x,i) => { const e = document.createElement('p'); e.textContent = x; e.className = 'ln'; e.style.animationDelay = (2+i*4.8)+'s'; return e; }));
  const f = document.createElement('p'); f.className = 'fin'; f.style.animationDelay = (3+L.length*4.8)+'s'; f.textContent = 'The End'; const d = document.createElement('p'); d.style.animationDelay = (4+L.length*4.8)+'s'; d.textContent = percent()+'%   '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+'   back to the kitchen '+(save.deaths||0)+(save.deaths===1?' time':' times');
  const b = document.createElement('button'); b.className = 'b hot'; b.textContent = 'Main menu'; b.style.animationDelay = (5.5+L.length*4.8)+'s'; b.onclick = () => { $('credits').hidden = true; home(); }; $('credits').append(f,d,b);
}
