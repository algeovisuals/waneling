/* ============ ΧΑΡΑΚΤΗΡΕΣ, ΔΙΑΛΟΓΟΙ, ΑΠΟΣΤΟΛΕΣ ============ */
const npcPix = new Pix(80,72,40,60);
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
  moth(b,t,awake){ b.rect(-2,-34,4,34,'#6a5240'); b.rect(-10,-34,20,3,'#6a5240'); b.rect(-7,-3,14,3,'#40302a'); const w=awake?Math.sin(t*2.4)*5:9; for(const s of [-1,1]){ b.poly([[s*2,-44],[s*18,-56+w],[s*27,-48+w],[s*20,-36+w*.4],[s*4,-36]],awake?'#c9b8d8':'#574a68'); b.poly([[s*3,-38],[s*17,-35+w*.4],[s*13,-27],[s*3,-33]],awake?'#8a7a9e':'#574a68'); b.ell(s*17,-46+w,3,3,awake?'#ffe08a':'#40302a'); } b.ell(0,-40,4,7,awake?'#fff3cf':'#8a7a9e'); b.ell(0,-49,4,4,awake?'#fff3cf':'#8a7a9e'); if(awake){ b.rect(-3,-50,2,2,'#1a1420'); b.rect(2,-50,2,2,'#1a1420'); } else { b.line(-3,-49,-2,-49,'#1a1420'); b.line(2,-49,3,-49,'#1a1420'); } b.line(-1,-53,-6,-59,'#c9b8d8'); b.line(1,-53,6,-59,'#c9b8d8'); }
};
function npcSprite(id,tt,a){ const b=npcPix.clear(); NPCART[id](b,Math.floor(tt*10)/10,a); b.shade(NR); b.outline(); return b.done(); }

const count = a => a.filter(k => save[k]).length;
const PAGES = ['g1','g2','g3','g4','g5'], ORES = ['o1','o2','o3','o4','o5','o6'], HEARTS = ['h1','h2','h3','h4','h5','h6','h7','h8','h9','h10'];
const fireMax = () => 8;
const damage = () => (1+(save.sword||0)*.5)*(has('k24')&&t-(p.hurtAt??-99)<4?1.5:1);
const gift = (key,name) => () => { save[key] = true; store(); sfx('quest'); title(name); p.hp = maxHp(); fx('parry',p.x,p.y+10); };

/* Κάθε χαρακτήρας απαντά ανάλογα με το τι έχει συμβεί. n: πόσες φορές έχετε μιλήσει */
const DIALOG = {
  martha(n){
    const L=count(LAMPS.map(l=>l.id));
    if(save.eater) return ['You know what I did last night? Nothing. I sat outside and I looked up.','Sixty years I lit lanterns so that nobody would see how empty the sky was.'];
    if(save.r_martha&&save.hat&&n%2) return ['...You found it. I can tell by the way you’re not talking.','Folded? He always folded it. Even in a hurry. It’s fine where it is.'];
    if(save.r_martha) return ['All six are burning. Can you hear them? Lanterns hum when they’re happy.','My husband used to say a wick remembers the first hand that lit it.'];
    if(L===6) return {lines:['I saw them. One by one, from far away. I thought my eyes were being kind to me.','The last one was his. He lit it, and then there was no one to light the way back. Now there is.','Take his wick. It catches at the smallest thing, just like he did.'],end:gift('r_martha','Martha’s Wick')};
    if(!n) return ['Don’t be scared of me. I’m the least frightening thing down here.','Martha. I lit the lanterns, back when there were people to walk under them.','On the last night everybody wished for something. I didn’t. I had lamps to see to.','Six went dark. My husband went down to light them, and he hasn’t come up.','A match won’t take on those. They want an angry fire. One that was earned, not asked for.'];
    if(L) return [`${['','One','Two','Three','Four','Five'][L]}. I feel it in my knees when one comes on.`,'He used to say a flame isn’t lost when the wind hits it. Only smaller. He’d kneel down and keep it company until it came back.'];
    return ['An angry fire, I said. Not like mine. Mine got tired.','If you see his hat anywhere, don’t bring it to me. Leave it where he chose.'];
  },
  zach(n){
    const c=count(PAGES);
    if(save.owl&&save.r_zach&&n%2) return ['You came out of the Archive? And you saw him? He gave me my first pen.','He was kind, before he got scared of forgetting. He wished to keep everything. Now he can’t put anything down.'];
    if(save.r_zach) return ['Look at it! Every tunnel, every hole. Only... the longer I look, the more it looks like a face.','She fell asleep on her side, I think. We’ve been living in the crook of her arm.'];
    if(c===5) return {lines:['Give. Give, give, give! One, two... five! Five!','The world closes. Literally, the lines join up.','Keep a copy. I can’t see past my own nose anyway.'],end:gift('r_zach','Zachary’s Map')};
    if(!n) return ['Stop! You’re standing on north.','...All right, that wasn’t north. Zachary, mapmaker. Mole, in case you missed it.','I had drawn the whole world. Then a wind blew up from below, for the first time in my life, and took five pages.','From below, you understand? Something swallowed the moon, and it’s still breathing.'];
    if(c) return [`${c===1?'One page':c+' pages'}! Let me smell... yes, that’s my ink. Blackberry and nerves.`,'I keep the missing ones blank. A blank page is also a place.'];
    return ['I think one went behind a stone. How does paper get behind a stone? I’d have dug.','Walls lie. We learned that in first year.'];
  },
  snail(n){
    if(save.r_snail) return ['She’s asleep. Finally. She talked about you all night.','“He was red and he didn’t say anything.” That was all of it. She said it forty times.'];
    if(save.child) return {lines:['Hush, hush... she’s only just dropped off.','She came back by herself. Two days on her belly, with a little light on her head.','My mother wore this shell. I don’t fit in it any more. You might.'],end:gift('r_snail','The Old Shell')};
    if(!n) return ['Softer steps, please. She walked like that too, all noise.','My Dewdrop. This big. I told her stories, about a lake that asked to keep the moon, and froze so it would never have to give her back.','It was a story. She wasn’t supposed to go and check.'];
    return ['When she was a baby she’d stick to the highest place and refuse to come down. For hours.','When it’s very cold, a shell whistles. Did you know? I sit and listen.'];
  },
  drop(n){
    return {lines:!n?['Aaah! ...Oh. You’re not an icicle.','I came to see the moon in the ice. She’s not here. There’s a wolf who thinks she’s his.','Is mum angry?','...She’s crying? Then I’m going now. You go ahead, I’ll be a while.']:['I’m going, I’m going! This is me going fast.'],end:()=>{ if(!save.child){ save.child=true; store(); sfx('relic'); } }};
  },
  lazar(n){
    const c=count(ORES), s=save.sword||0;
    if(save.gears&&save.boss&&n%3===1) return ['They stopped. The gears. And the big one. Thirty years of noise, and now I can hear my beard grow.','I built that warden. The others asked the moon for things. I asked a machine. I told it to let no one pass. I never told it when to stop.'];
    if(s>=2) return ['There’s nothing more I can do to it. One more fold and it’ll start choosing who it cuts.','At night I hear it waiting for you. I shouldn’t have told you that, but there it is.'];
    if(s===1&&c>=6) return {lines:['Six pieces. So, all of them. So you went down there and came back up.','Sit. This isn’t work you talk through.','...','Here. Don’t look at the edge too long. It’s her dark side, and it looks back.'],end:()=>{ save.sword=2; store(); sfx('quest'); title('Night’s Edge'); quake(5); }};
    if(!s&&c>=2) return {lines:['What you’re carrying has the wrong weight, doesn’t it? Black iron. It fell when the moon went out. It’s her, a little.','Give me the sword. Don’t worry, I won’t steal it. Where would I go?','...','There. It’s less of an ornament now.'],end:()=>{ save.sword=1; store(); sfx('quest'); title('Black Edge'); quake(4); }};
    if(!n) return ['Don’t touch anything. That’s hot. So is that. That one isn’t, but it cuts.','Lazarus. This place made bells, so prayers would carry. The seventh carried all the way up. She heard everyone at once, after that.','Then we made a warden for the bells. Then only the warden was left.','I know that sword. It’s been through here a hundred times, in a hundred different hands. Always red to the elbow.','It’s a disgrace. Not your fault. Good iron is black, and it doesn’t come out of the ground.'];
    if(s===1) return ['It’s holding. But it’s still hungry.','Black iron fell everywhere that night. On the highest places, and the lowest.'];
    return ['One piece is a keepsake. Two is a job.','Shh. Listen. Down in the holds two gears are still turning, and nobody winds them.'];
  },
  monk(n){
    if(save.r_monk) return ['Light. I’d forgotten I have a shadow.','There were seven of us, candles in one temple. Every night we burned down a little, and that paid for what people had asked of her.','One of us didn’t want to melt. That’s how it started. Not with a monster. With someone who was scared.'];
    if(save.seed) return {lines:['What you’re holding... it’s the Chandler’s seed. So it doesn’t hurt him any more.','Bend down. Touch it to the top of my head.','Ah. It burns. How lovely it burns.','The wind doesn’t frighten me now. Take a little of its breath.'],end:gift('r_monk','Breath of Wind')};
    if(!n) return ['I sit in the dark because I’m a candle that isn’t lit. Don’t laugh, it’s sad.','On the seventh night there was a draught, and I went out. I was relieved. I’ve been ashamed of that for a hundred years.','We had three bells here. We didn’t ring them any old way.','“First the sky speaks. Then the earth replies. Last, the one who stands between.”','That’s how the crypt opened. Nobody remembers the sky now, let alone the order.'];
    if(save.belldone) return ['I heard them. In order, one by one. I cried a little wax.','My brother made candles, under the great temple. Then he kept all the fire for himself.'];
    return ['“First the sky speaks. Then the earth replies. Last, the one who stands between.”','I say it every night. Meaning always. It’s always night.'];
  },
  kleio(n){
    const c=count(SEALS);
    if(save.eater) return ['I count her every night. She’s still there. Every night.','And I found a new star beside her. Small and red. I won’t tell you what I named it.'];
    if(save.lens&&!save.r_kleio) return {lines:['My lens! Where... no, don’t say. I can see it in the glass. There’s still dark in it.','Now I see. She isn’t gone. She’s right there, and something is sitting on her, eating. Slowly. Like someone collecting what they’re owed.','I was saving this flame for winter. Winter’s here.'],end:gift('r_kleio','Clio’s Flame')};
    if(!n) return ['Don’t stand in front of the telescope. Although, what am I saying, it has no lens. Stand where you like.','Clio. I measured the moon. Every wish made her a little thinner, every candle made her whole again. One night I measured, and it didn’t come out even.','The lens fell down the well, and the well has no bottom. Only a place where you stop hearing.'];
    if(save.shade&&n%2&&c<7) return ['You have a different shadow from last time. A lighter one.','Note: the night down there isn’t empty. It’s full of everyone who didn’t make it across.'];
    if(c===7) return ['All seven. The stone in the east is warm. My hand says so, not the instruments.'];
    return [`When the dark came, seven wardens took seven lights and locked the door behind her. They thought they were keeping it out. It was already inside. ${c?['','One','Two','Three','Four','Five','Six'][c]+(c===1?' is back':' are back')+' in '+(c===1?'its place':'their places')+'.':'Now the wardens only guard themselves.'}`,'You don’t lose a moon. You can only lock her up.'];
  },
  flame(n){
    if(night()>1&&!save.s_again){ save.s_again = true; return ['...red.','She threaded the needle again. Even after you brought the light back. She doesn’t know, down there. Nobody told her.','You’ve stood here before. Or it was me, and you were the one who was tired.']; }
    if(save.tailor&&!save.s_tail){ save.s_tail = true; return ['It stopped. The needle. I’d been hearing it so long I thought it was my heart.','Whatever happens up there, no one will come after you.','...Thank you. For coming down.']; }
    if(save.eater) return ['...warm.','I can sleep now.'];
    if(save.shade) return ['You met it. Yours. I never beat mine. That’s why you see me like this.','A hundred and twelve of us wore the hood, and we all climbed for the moon. Nobody thought to go down first.','You came down.'];
    if(!n) return ['...red. I remember red.','I wore one of those. I was the one before you. The same hand sewed us all, out of a flame that had gone out, and a bit of cloth.','A little further on stands what we leave behind when we fade. It learned to move the way we do.','Don’t hate a thing for looking like you.'];
    return ['Every time one of us went out, something stayed down here. Little by little, it stood up.'];
  }
};
const WHO = {martha:['Martha',2,.8],zach:['Zachary',1,1.15],snail:['Mother Snail',3,.9],drop:['Dewdrop',4,1.35],lazar:['Lazarus',3,.62],monk:['Anselm',1,.85],kleio:['Clio',2,1.1],flame:['Old Flame',3,.5],stone:['',3,.4]};
/* Στήλες με γραφή */
const STONES = [
  {x:181,y:104,s:['They used to come down here on a rope. Then without a rope. Then they stopped coming up.']},
  {x:212,y:68,s:['Seven candles, seven wardens, seven nights.','On the eighth night there was no wax to change them with.']},
  {x:146,y:104,s:['The lake asked to keep the moon. The moon did not refuse. So they both froze.']},
  {x:290,y:106,s:['THIRD SHIFT. Wardens are to be wound every morning.','Below, in another hand: “What morning?”']},
  {x:232,y:38,s:['She looked bigger from here.']},
  {x:187,y:158,s:['Register of losses, volume S:','Shadow (see: Self). Silence. Sky. Song.','Beside it, in fresh ink: “I will remember all of it. I asked, and she said yes.”']},
  {x:340,y:186,s:['Don’t read down here. Down here, you’re the one being read.']},
  {x:40,y:42,s:['Roots don’t look for water. They look for light. Someone lied to them about the direction.']},
  {x:244,y:166,hat:1,s:['A straw hat, folded with care. Inside it, six unburnt matches.','Stitched on the brim: “M.”']},
  {x:88,y:134,s:['If you can read this, you’re cold. If you’re not cold, don’t go on.']},
  {x:253,y:128,s:['Order no. 7: one bell, to be heard as far as the moon.','Status: heard.']},
  {x:398,y:34,s:['Don’t look up. It has already seen you.']},
  {x:516,y:56,s:['Ship’s log, day 36,500: fair wind. Still.']},
  {x:572,y:42,s:['The clouds end here. From this point on it’s just height.']},
  {x:128,y:194,s:['Depth: enough.']},
  {x:458,y:186,s:['The roots of the world don’t hold the world up. They listen to it.']},
  {x:318,y:68,s:['A candle that melts is a wish paid for. A candle that doesn’t is a debt.']}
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
  if(talk.id!=='stone'){ const f = $('face').getContext('2d'); f.imageSmoothingEnabled = false; f.clearRect(0,0,52,52); f.drawImage(npcSprite(talk.id,t+(talk.n<s.length?t:0)),talk.id==='snail'?24:14,talk.id==='drop'?26:10,52,52,0,0,52,52); }
}
function talkNext(){
  if(!talk||performance.now()-(talk.at||0)<140) return; talk.at = performance.now(); const s = talk.lines[talk.i];
  if(talk.n<s.length){ talk.n = s.length; $('line').textContent = s; $('more').classList.add('on'); return; }
  if(++talk.i<talk.lines.length){ SND.play('ui',{vol:.6}); showLine(); return; }
  const e = talk.end; talk = null; $('talk').hidden = true; SND.muffle(false,.5); letGo(); p.upUsed = 1; store(); e?.();
}
$('talk').addEventListener('pointerdown',e => { e.preventDefault(); talkNext(); });

/* ============ ΝΥΧΤΟΠΕΤΑΛΟΥΔΕΣ: ταξίδι ============ */
function useMoth(m){
  if(!save[m.id]){ save[m.id] = true; store(); sfx('moth'); bitsAt(m.x*TS,m.y*TS-44,26,['#fff3cf','#c9b8d8','#ffe08a'],80,30,2); return; }
  const l = MOTHS.filter(o => save[o.id]&&o!==m); if(!l.length){ sfx('flap',{rate:.7}); return; }
  letGo(); travel = m; $('dest').replaceChildren(...l.map(o => { const b = document.createElement('button'); b.className = 'b'; b.textContent = o.name; b.onclick = () => fly(o); return b; })); $('travel').hidden = false; $('dest').firstChild.focus({preventScroll:true}); sfx('flap',{rate:.7});
}
function closeTravel(){ travel = null; $('travel').hidden = true; p.upUsed = 1; letGo(); }
function fly(o){ closeTravel(); sfx('moth'); fade = 1; p.x = o.x*TS; p.y = o.y*TS; p.vx = p.vy = 0; p.safe = [p.x,p.y]; p.inv = 1; near = null; snap(); spawnFoes(); }
$('stay').onclick = closeTravel;

/* ============ ΠΟΣΟΣΤΟ ΚΑΙ ΣΑΚΟΣ ============ */
const GOALS = () => ['dash','wings','claws','ice','wax','back','lens','seed','r_martha','r_zach','r_snail','r_monk','r_kleio','belldone','eater','spark','spark2','r_ippo','r_violin','r_niko','r_nef','captain','angler','keeper','tailor','playact','vesper','r_cue','dive','trial1','trial2','trial3','art','clap','pin','sliver',...MINIS.map(d=>d.id),'m_run','m_cell','m_span',...HUNT.map(h=>h.id),'z1','z2','z3',...WAX,...Object.keys(CHARMS),...STRINGS,...HEARTS,...PAGES,...ORES,...SEALS,...LAMPS.map(l=>l.id),...MOTHS.map(m=>m.id)];
const percent = () => { const g = GOALS(); return Math.floor((count(g)+(save.sword||0)+(save.cand||0))/(g.length+7)*100); };
const ICON = {
  dash:b=>{ b.poly([[-6,-4],[1,0],[-6,4]],'#6f9f45'); b.poly([[0,-4],[7,0],[0,4]],'#b4d765'); }, wings:b=>{ for(const s of [-1,1]) for(let i=0;i<3;i++) b.line(s,i*2,s*(7-i*2),-5+i*3,'#a9e6dc',2); }, claws:b=>{ for(let i=0;i<3;i++) b.line(-5+i*5,-6,-7+i*5,6,i%2?'#ffffff':'#8fe0cf',2); },
  r_martha:b=>{ b.line(0,6,1,-1,'#ecc888',2); b.poly([[-3,0],[0,-8],[4,0],[1,2]],'#ff8a3c'); b.rect(0,-3,1,3,'#fff0a8'); }, r_zach:b=>{ b.rect(-6,-5,12,10,'#ecc888'); b.line(-4,2,0,-2,'#8f1b2b'); b.line(0,-2,4,1,'#8f1b2b'); }, r_snail:b=>{ b.ell(0,0,7,6,'#8a7a9e'); b.ell(0,0,4,3.5,'#574a68'); b.ell(0,0,1.6,1.6,'#c9b8d8'); }, r_monk:b=>{ for(let i=0;i<3;i++){ b.line(-6+i,-4+i*4,4+i,-4+i*4,'#c3e8ff',1); b.px(5+i,-5+i*4,'#ffffff'); } }, r_kleio:b=>flame(b,0,1,true),
  sword:b=>{ const c=save.sword===2?['#6b4a8a','#d8c9f0']:['#33454f','#d5e6ea']; b.line(-5,5,5,-6,c[0],3); b.line(-4,4,6,-7,c[1]); b.line(-6,1,-1,6,'#ffc84a'); }, seed:b=>{ b.poly([[0,-6],[5,2],[0,6],[-5,2]],'#d8322f'); b.rect(-1,-1,2,4,'#ffc84a'); }, lens:b=>{ b.ell(0,0,6,6,'#c99a3a'); b.ell(0,0,4,4,'#c3e8ff'); b.rect(-2,-2,2,1,'#ffffff'); },
  g:b=>{ b.poly([[-5,-6],[4,-5],[5,6],[-4,5]],'#f0e4c4'); for(let i=0;i<3;i++) b.line(-2,-2+i*3,2,-2+i*3,'#6a5a4a'); }, o:b=>{ b.poly([[-6,2],[-2,-6],[4,-4],[6,3],[0,6]],'#2a2438'); b.poly([[-2,-5],[3,-3],[0,0]],'#6b5a8a'); }
};
const icon = k => sprite('i_'+k+(k==='sword'?save.sword:''),24,24,12,12,ICON[k]);
function statLine(){ const s = Math.floor(save.time||0); $('mpct').textContent = percent()+'%  '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0'); $('stat').textContent = percent()+'%   '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }

/* ============ ΤΕΛΟΣ ============ */
function ending(){
  mode = 'end'; letGo(); $('menu').hidden = true; $('area').classList.remove('on'); fade = 1; SND.music('menu',3); sfx('dawn');
  const s = Math.floor(save.time||0), L = ['The moon opened her eyes.',save.r_martha?'Below, six lanterns went out by themselves. Nobody needed them any more.':'Below, an old woman walked out without a lantern, for the first time in her life.',save.r_snail?'A very small snail saw it first. She woke her mother.':'Somewhere on the ice, something small looked up.',save.r_kleio?'Clio measured it. It came out whole.':'A telescope with no lens turned towards the sky.',...(save.tailor?['The one in the red hood pulled at a loose thread. It didn’t hurt. The debt was paid, by the only one who never asked for anything.','Nobody will be sewn again.']:['And the one in the red hood sat down, at last, on a bench.','Far below, someone put a new thread through the needle.'])];
  $('credits').hidden = false; $('credits').replaceChildren(...L.map((x,i) => { const e = document.createElement('p'); e.textContent = x; e.style.animationDelay = (2+i*3.6)+'s'; return e; }));
  const f = document.createElement('p'); f.className = 'fin'; f.style.animationDelay = (3+L.length*3.6)+'s'; f.textContent = 'The End'; const d = document.createElement('p'); d.style.animationDelay = (4+L.length*3.6)+'s'; d.textContent = percent()+'%   '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+'   went out '+(save.deaths||0)+(save.deaths===1?' time':' times');
  const b = document.createElement('button'); b.className = 'b hot'; b.textContent = 'Main menu'; b.style.animationDelay = (5.5+L.length*3.6)+'s'; b.onclick = () => { $('credits').hidden = true; home(); }; $('credits').append(f,d,b);
}
