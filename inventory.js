/* ============ ΣΑΚΟΣ, ΦΥΛΑΧΤΑ, ΘΗΡΙΟΛΟΓΙΟ ============ */
const WAX = ITEMS.filter(i => /^w\d+$/.test(i.id)).map(i => i.id), STRINGS = ['v1','v2','v3'];
const CHARMS = {
  k1:['Long Shadow','A blade doesn’t end where the steel does.'],
  k2:['The Carpenter’s Wrist','He made the benches. He never could wait for the glue to dry.'],
  k3:['Thorn Button','From a coat whose owner was tired of being hugged.'],
  k4:['Last Breath','It grows warm when you have nothing left to lose.'],
  k5:['Gull Feather','It doesn’t fly. It’s just in no hurry to fall.'],
  k6:['Homeward Knot','What you leave behind stays tied to you.'],
  k7:['Ember in a Handkerchief','Keeps a little heat, even when they knock you down.'],
  k8:['Edge of the Wind','The air you leave behind you cuts.'],
  k9:['Twin Match','It never lights alone.'],
  k10:['Crab Shell','It takes one hit. Then it needs a rest.'],
  k11:['Arena Mask','Makes you fiercer. And more fragile. Those used to be one word.']
};
const has = k => !!save.eq && save.eq.includes(k);
const slots = () => 2+(save.r_ippo?1:0)+(save.r_violin?1:0)+(save.xpin?1:0)+(save.r_wat?1:0)+(save.r_melpo?1:0)+(save.r_errata?1:0);
/* τα δυνατά πιάνουν δύο θέσεις */
const HEAVY = new Set(['k2','k4','k9','k12','k16','k26']), costOf = c => HEAVY.has(c)?2:1, usedSlots = () => save.eq.reduce((a,c) => a+costOf(c),0), fits = c => usedSlots()+costOf(c)<=slots(), putOn = c => { if(!has(c)&&fits(c)) save.eq.push(c); };
function trimEq(){ save.eq = [...new Set(save.eq||[])]; while(usedSlots()>slots()) save.eq.pop(); }
const waxLeft = () => count(WAX)-(save.waxed||0);
const BAG = {
  dash:['Rush','An arrow that has forgotten who loosed it.'], wings:['Wings','Your feet are not the only thing holding you.'], claws:['Claws','The stone didn’t want to hold you. You talked it round, without a word.'],
  spark:['Spark','Fire that leaves the hand. What you earned up close, you spend from afar.'], spark2:['Flamecast','It doesn’t stop at the first one it finds.'],
  flick:['Flicker','Too small to burn alone. They find each other in the dark.'],
  sword:['Blade','The same sword, every time. A hundred and twelve hands wore the grip smooth.'], cand:['Tear of the Great Candle','It burns inside you, slowly.'],
  r_martha:['Martha’s Wick','It catches at the smallest thing. So do you, now.'], r_zach:['Zachary’s Map','Smells of blackberry and nerves.'], r_snail:['The Old Shell','Inside it, someone is saying “hush, hush”.'], r_monk:['Breath of Wind','The air comes back to you sooner.'], r_kleio:['Clio’s Flame','She was saving it for winter.'],
  r_ippo:['The Hunter’s Belt','There’s room on it for one more.'], r_violin:['Violin Case','Empty, but something small would fit.'], r_niko:['The Diver’s Fins','Water steps aside.'], r_nef:['Nephele’s Whistle','One small breath is enough.'],
  seed:['Seed of Fire','All the nights he refused to give back. It beats, as if looking for a wick.'], lens:['Cracked Lens','There’s still dark in it.'], hat:['A Straw Hat','You didn’t take it. You just remember it.'],
  g:['Map Pages','The lines carry on past the paper.'], o:['Black Iron','A piece of the moon’s far side. It fell the night she went out.'], w:['Wax Tears','Still warm. Somewhere, something melted so that you could see.'], v:['Strings','Touch them with a fingernail and they weep.']
};
const BEASTS = {
  crawler:['Root Beetle','The Mother’s child. It walks to the end of the tunnel, remembers it may not leave, and walks back.'], moth:['Moth','It used to drink moonlight. It has been thirsty for a hundred years, and you glow.'], hopper:['Springer','It wished to jump as high as the moon. She gave it the legs. She forgot to give it an end.'], spitter:['Spitter','A flower that opened only for the moon. It opened, and she wasn’t there. It hasn’t swallowed that yet.'], ram:['Hornhead','It was sent straight to the temple to fetch help. Nobody mentioned that the road has a corner.'],
  shield:['Wax Guard','The Chandler shaped them from what dripped off his brothers. He ran out of wax before he got to their backs.'], wisp:['Wisp','A wish that was still on its way up when the moon went out. It is looking for someone to grant it.'], drop:['Icicle','The lake held its breath when it got what it wanted. This is some of the breath.'], crow:['Crown Crow','They carried wishes the last stretch, for those who couldn’t climb. They remember every face. Yours, a hundred and twelve times.'], page:['Living Page','A wish that was written down but never read out. It’s looking for its book. It takes you for a shelf.'], lurk:['Lurker','People went under the ground to hide from the night. The night went with them. These are their eyes.'],
  gull:['Cloudgull','It followed the fleet for the bread. The bread ran out ninety-nine years ago. It’s sure there’s more.'], sailor:['Sailor','“We don’t turn back,” said the Captain, and they swore it. They were not told that dying counts as turning back.'], turret:['Cannon','Loaded to salute the moon on arrival. It won’t be made to wait any longer.'], fish:['Toothfish','When the moon stopped pulling the tide, the sea shrank and the fish didn’t. There’s one meal left, and it’s each other.'], jelly:['Jellyfish','The moon’s reflection, broken on the water. The pieces sank, and went on dancing.'], crab:['Ironcrab','It lives in what’s left of the seventh bell. If you put your ear to it, it’s still ringing.']
};
const LORDS = {
  boss:'“Let no one pass.” Lazarus asked it of iron, not of the moon, and iron keeps its word longer. It guards an empty belfry.', queen:'“Let none of my children leave me.” None can. They all say one word when they’re afraid. It’s her name.', priest:'“Let me not burn down.” One small, frightened wish, and the first that nobody paid for. He kept the fire, and the fire kept him.', wolf:'“Let me catch her.” He chased the moon over the ice, and caught her reflection. He froze so as not to spill it.', gears:'“Let us not be parted.” Two apprentices on the last shift. Neither can bear to be the one who stops first.', owl:'“Let nothing be forgotten.” He read everything there was, and flooded the place with ink. He forgot only to live through any of it.', shade:'It wished for nothing. It’s what was left each time one of you went out: a hundred and twelve beginnings, standing up. It doesn’t hate you. It remembers you.', eater:'It isn’t evil. It’s owed. One wish was never paid, and a hole was left where the price should be, and a hole gets hungry.', captain:'“Let us not turn back.” He had promised his daughter the moon. They never turned back. They never got there, either.', angler:'“Let someone come.” It learned to glow like the moon, because everyone went to her. They came. It doesn’t know how to let them stay.'
};
Object.assign(ICON,{
  spark:b=>{ b.poly([[-7,0],[-1,-5],[6,-2],[7,2],[0,5]],'#ff8a3c'); b.poly([[-3,0],[1,-3],[6,0],[1,3]],'#ffc84a'); b.rect(3,-1,3,2,'#ffffff'); }, spark2:b=>{ for(const y of [-4,3]){ b.poly([[-7,y],[0,y-4],[7,y],[0,y+4]],'#d8322f'); b.poly([[-3,y],[2,y-2],[7,y],[2,y+2]],'#ffc84a'); } },
  w:b=>{ b.poly([[0,-7],[5,1],[3,5],[-3,5],[-5,1]],'#ecc888'); b.poly([[-1,-4],[1,0],[-1,4],[-4,2]],'#fff3cf'); }, v:b=>{ for(let i=0;i<14;i++) b.rect(-7+i,Math.sin(i*.8)*4,2,1,i%3?'#d9dccb':'#ffffff'); b.ell(-6,0,2,2,'#ffc84a'); }, cand:b=>{ b.rect(-3,-1,7,8,'#ecc888'); b.rect(-3,-1,2,8,'#fff3cf'); b.poly([[0,-9],[3,-3],[0,-1],[-2,-3]],'#ff8a3c'); b.rect(0,-5,1,3,'#fff0a8'); },
  r_ippo:b=>{ b.rect(-8,-2,16,5,'#6a5240'); b.rect(-2,-3,5,7,'#ffc84a'); b.rect(0,-1,1,3,'#6a5240'); }, r_violin:b=>{ b.ell(-3,2,4,4,'#a0623c'); b.ell(2,-1,3,3,'#a0623c'); b.line(3,-2,8,-7,'#40302a',2); b.line(-4,3,6,-5,'#ffffff'); }, r_niko:b=>{ b.poly([[-6,-6],[-1,-6],[2,5],[-8,6]],'#2f8fa0'); b.poly([[1,-6],[5,-6],[9,5],[0,6]],'#9af0e0'); }, r_nef:b=>{ b.rect(-6,-2,9,5,'#c9b8d8'); b.ell(4,1,4,4,'#c9b8d8'); b.ell(4,1,1.6,1.6,'#574a68'); b.line(-5,-3,-2,-8,'#d8322f'); }, hat:b=>{ b.ell(0,3,8,2,'#c99a3a'); b.poly([[-4,3],[-3,-3],[4,-3],[5,3]],'#ffe08a'); b.rect(-4,1,9,1,'#8f1b2b'); },
  k1:b=>{ b.line(-6,6,6,-6,'#2f2244',3); b.line(-4,4,7,-7,'#c9b8d8'); }, k2:b=>{ for(let i=0;i<3;i++) b.line(-6+i*4,-6,-2+i*4,6,i===1?'#ffffff':'#c99a5e',2); }, k3:b=>{ b.ell(0,0,4,4,'#8a5a3a'); for(let i=0;i<8;i++) b.line(Math.cos(i*.785)*4,Math.sin(i*.785)*4,Math.cos(i*.785)*8,Math.sin(i*.785)*8,'#c5d86a'); }, k4:b=>{ flame(b,0,0,true); b.rect(-1,-1,3,3,'#d8322f'); }, k5:b=>{ b.poly([[-6,6],[-2,-4],[6,-8],[4,0]],'#f4f8f4'); b.line(-7,7,4,-5,'#8b8f86'); }, k6:b=>{ b.ell(-3,0,4,4,'#d8322f'); b.ell(3,0,4,4,'#d8322f'); b.ell(-3,0,2,2,'#40101a'); b.ell(3,0,2,2,'#40101a'); b.rect(-1,-1,3,3,'#ff6a4d'); }, k7:b=>{ b.poly([[-7,1],[0,-5],[7,1],[0,7]],'#4f5aa8'); b.ell(0,0,3.4,3,'#2a2430'); b.rect(-1,-1,3,2,'#ff8a3c'); }, k8:b=>{ for(let i=0;i<3;i++){ b.line(-7,-4+i*4,3,-5+i*4,'#9af0e0'); b.line(3,-5+i*4,7,-2+i*4,'#ffffff'); } }, k9:b=>{ for(const x of [-3,3]){ b.line(x,7,x,-2,'#ecc888',2); b.ell(x,-4,2,3,'#d8322f'); b.px(x,-5,'#ffc84a'); } }, k10:b=>{ b.poly([[-7,3],[-5,-4],[0,-6],[5,-4],[7,3],[0,6]],'#d8322f'); b.line(-3,-3,-3,3,'#8f1b2b'); b.line(3,-3,3,3,'#8f1b2b'); }, k11:b=>{ b.poly([[-6,-6],[6,-6],[5,3],[0,8],[-5,3]],'#ecc888'); b.rect(-4,-3,3,3,'#1a1420'); b.rect(2,-3,3,3,'#1a1420'); b.line(0,-6,0,2,'#d8322f'); }
});

let autoTap = false, tab = 'bag', picked = null;
const cvs = (src,w=24,h=24,sx=0,sy=0) => { const c = mk(w,h); c.getContext('2d').drawImage(src,-sx,-sy); return c; };
function cell(src,name,on,fn,n){ const b = document.createElement('button'); b.className = 'cell'+(on?' on':''); b.setAttribute('aria-label',name); if(src) b.append(src); if(n){ const i = document.createElement('i'); i.textContent = n; b.append(i); } b.onclick = () => { for(const o of $('grid').querySelectorAll('.pick')) o.classList.remove('pick'); b.classList.add('pick'); fn(b); }; return b; }
const tell = (a,b,fact) => {  $('desc').scrollTop = 0; $('desc').replaceChildren(); const h = document.createElement('b'); h.textContent = a; $('desc').append(h); plainIn($('desc'),fact,b); };
function showTab(k){
  if(k==='map'){ openMap(); return; }
  tab = k; for(const b of $('tabs').children) b.classList.toggle('hot',b.dataset.t===k); $('book').hidden = false; $('row').hidden = k!=='bag'; statLine();
  const G = $('grid'), L = []; $('desc').textContent = ''; G.className = k;
  if(k==='bag'){
    for(const i of ['dash','wings','claws','spark','seek','blast','spark2','art','dive','step','r_martha','r_zach','r_snail','r_monk','r_kleio','r_ippo','r_violin','r_niko','r_nef','r_wat','r_melpo','r_errata','xpin','xcomp','xoil']) if(save[i]) L.push([i,0]); if(ownArms().length>1||save.sword) L.push(['sword',save.sword||0]); for(const i of ['clap','pin','sliver','lure','halves','staff']) if(save[i]) L.push([i,0]); if(save.cand) L.push(['cand',save.cand]);
    { const q = partNow(); if(q.have) L.unshift(['flick',0,q]); } if(save.seed&&!save.r_monk) L.push(['seed',0]); if(save.lens&&!save.r_kleio) L.push(['lens',0]); if(save.hat) L.push(['hat',0]); if(save.l_mum&&!save.r_letter) L.push(['lmum',0]); { const n = count(STUBS); if(n&&!save.r_cue) L.push(['t',n]); }
    for(const m in MATS){ const n = matN(m); if(n>0) L.push([m,n]); }
    const pg = count(PAGES), or = count(ORES)-(save.sword===2?6:save.sword===1?2:0), w = waxLeft(), v = count(STRINGS); if(pg&&!save.r_zach) L.push(['g',pg]); if(or>0) L.push(['o',or]); if(w) L.push(['w',w]); if(v&&!save.r_violin) L.push(['v',v]);
    G.replaceChildren(...L.map(([i,n,q]) => cell(q?cvs(partArt(q.have,q.need),40,40):cvs(icon(i)),BAG[i][0],swapOn()&&(i==='sword'?'blade':i)===armId()||spells().length>1&&i===spellId()&&!!save[i],e => { SND.play('ui'); tell(...BAG[i],factOf(i)); if(!autoTap&&SPELLS.includes(i)&&spells().length>1&&i!==spellId()){ const o = [...G.children].find(c => c.dataset.sp===spellId()); o?.classList.remove('on'); save.spell = i; store(); SND.play('ignite',{vol:.6}); e.classList.add('on'); } const w = i==='sword'?'blade':i; if(swapOn()&&ARMS[w]&&!autoTap&&w!==armId()){ setArm(w,true); SND.play('equip'); store(); for(const o of G.querySelectorAll('.on')) if(!o.dataset.sp) o.classList.remove('on'); e.classList.add('on'); }},n))); L.forEach(([i],j) => { if(SPELLS.includes(i)) G.children[j].dataset.sp = i; }); for(let i=L.length;i<18;i++){ const e = document.createElement('span'); e.className = 'cell void'; G.append(e); } if(L.length){ autoTap = true; G.firstChild.click(); autoTap = false; } else $('desc').textContent = '';
  }
  $('pause').firstElementChild.classList.toggle('charming',k==='charm'); $('hang').hidden = k!=='charm';
  if(k==='charm'){
    G.replaceChildren(...Object.keys(CHARMS).map(c => { if(!save[c]) return Object.assign(document.createElement('span'),{className:'cell void'}); const b = cell(cvs(icon(c)),CHARMS[c][0],has(c),() => charmTap(c),costOf(c)>1?'2':''); b.dataset.c = c; return b; }));
    picked = null; hangGo(true); if(save.eq[0]){ picked = save.eq[0]; charmSay(picked); }
  }
  if(k==='hood') hoodTab(G); else hoodDot(); if(k==='wish') wishTab(G); else wishDot();
  if(k==='beast'){
    const seenK = save.kills||{}, look = {crawler:0,moth:0,hopper:2,spitter:4,ram:1,shield:1,wisp:6,drop:2,crow:4,page:5,lurk:6,gull:7,sailor:7,turret:7,fish:8,jelly:8,crab:8,bee:9,grub:9,guest:10,hush:10,dune:10,marion:11,visage:11,trunk:11,swift:12,gnomon:12,tock:12,coat:14,singe:14,splint:14,glance:14};
    G.replaceChildren(...Object.keys(BEASTS).map(b => { const n = seenK[b]||0, f = newFoe(b,0,0,{st:b==='lurk'?'up':'idle',tm:1,floor:true,seed:1}), c = cvs(foeSprite(f,1.3,look[b]),52,46,b==='ram'?12:10,10); if(!n){ const z = c.getContext('2d'); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#22131c'; z.fillRect(0,0,52,46); } return cell(c,n?BEASTS[b][0]:'Unknown',false,() => { SND.play('ui'); n ? tell(BEASTS[b][0]+'   '+n,n>4?BEASTS[b][1]:'...') : tell('?'); }); }),
      ...BOSSES.map(d => { const n = save[d.id], e = {kind:d.kind,def:d,st:'walk',x:0,y:0,vx:0,vy:0,dir:1,hp:9,max:9,flash:0,tm:0,floor:true,ph:1,i:1}; const S = drawBoss(e), c = d.kind==='runner'?cvs(S,68,56,44,51):d.kind==='thrower'?cvs(S,76,68,40,36):d.kind==='shade'?cvs(S,72,62,40,46):cvs(S,132,117,d.kind==='angler'?20:10,d.kind==='eater'?-10:-4); if(!n){ const z = c.getContext('2d'); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#22131c'; z.fillRect(0,0,c.width,c.height); } const x = cell(c,n?d.name:'Unknown',false,() => { SND.play('ui'); n ? tell(d.name,LORDS[d.id]) : tell('?'); }); x.classList.add('lord'); return x; }),
      ...MINIS.map(d => { const n = save[d.id], c = nearFace(d); if(!n){ const z = c.getContext('2d'); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#22131c'; z.fillRect(0,0,c.width,c.height); } const x = cell(c,n?d.name:'Unknown',false,() => { SND.play('ui'); n ? tell(d.name,d.wish) : tell('?'); }); x.classList.add('lord'); return x; }));
  }
}
const charmSay = c => { tell(...CHARMS[c],factOf(c)); for(const o of $('grid').querySelectorAll('.cell')) o.classList.toggle('pick',o.dataset.c===c); };
/* πρώτο πάτημα σε κρεμασμένο: το διαβάζεις. Δεύτερο: το κατεβάζεις. Όσα δεν φοράς κρεμιούνται αμέσως, αν χωράνε */
function charmTap(c){ const was = picked===c; picked = c; if(has(c)){ if(was) wear(c); else SND.play('ui'); } else if(fits(c)) wear(c); else { SND.play('clank',{vol:.6}); hangNo(); } charmSay(c); }
function wear(c){ const i = save.eq.indexOf(c); if(i>=0) save.eq.splice(i,1); else if(fits(c)) save.eq.push(c); else { SND.play('clank',{vol:.6}); return; } p.hp = Math.min(p.hp,maxHp()); store(); SND.play(i>=0?'tab':'equip'); const o = $('grid').querySelector('[data-c='+c+']'); if(o) o.classList.toggle('on',has(c)); if(tab==='charm'&&!$('pause').hidden) hangGo(false); }
for(const b of $('tabs').children) b.onclick = () => { SND.play('tab'); showTab(b.dataset.t); };

/* ============ ΝΕΟΙ ΧΑΡΑΚΤΗΡΕΣ ============ */
NR.push(['#f4f8f4','#cfd8d8','#8a9aa0'],['#9af0e0','#2f8fa0','#1a4a6a'],['#ffe0b0','#c99a5e','#8a5a3a']);
const CANDLE = [2,3,4,6,8];
Object.assign(NPCART,{
  candle(b,t){ const L=waxK??(save.cand||0), H=14+L*6, W=9+L*1.6; b.rect(-W-6,-4,W*2+12,4,'#6a5240'); b.rect(-W-6,-4,W*2+12,1,'#a4886a'); b.poly([[-W,-4],[-W+1,-4-H],[W-1,-4-H],[W,-4]],'#ecc888'); for(let i=0;i<6;i++){ const x=-W+1+i*(W*2-3)/5; b.rect(x,-4-H-1,3,5+(i*7)%Math.max(4,H*.6),i%2?'#fff3cf':'#ecc888'); } b.rect(-W+2,-2-H,2,H-3,'#fff3cf'); b.rect(0,-9-H,1,5,'#2a1a14'); const f=Math.sin(t*9), F=6+L*2.4; b.poly([[-3-L*.4,-7-H],[f,-9-H-F],[4+L*.4,-7-H],[0,-5-H]],'#ff8a6a'); b.poly([[-1.5,-7-H],[f*.6,-8-H-F*.55],[2.5,-7-H]],'#ffe08a'); const e=t%4<.14; b.rect(-5,-H*.62-4,3,e?1:3,'#40302a'); b.rect(3,-H*.62-4,3,e?1:3,'#40302a'); b.line(-1,-H*.62+2,2,-H*.62+2,'#8a6448'); },
  ippo(b,t){ const s=Math.round(Math.sin(t*1.7)); b.rect(-6,-7,4,7,'#40302a'); b.rect(3,-7,4,7,'#40302a'); b.poly([[-9,-26+s],[8,-26+s],[9,-7],[-10,-7]],'#4f7468'); b.poly([[-12,-27+s],[10,-28+s],[6,-20+s],[-11,-17+s]],'#8b8f86'); for(let i=0;i<4;i++) b.poly([[-10+i*5,-26+s],[-8+i*5,-32+s],[-6+i*5,-26+s]],'#d9dccb'); b.ell(1,-33+s,6.5,7,'#c49a78'); b.poly([[-6,-32+s],[-6,-41+s],[2,-43+s],[8,-38+s],[7,-35+s],[-2,-36+s],[-4,-26+s],[-8,-22+s]],'#d8322f'); b.rect(2,-34+s,2,2,'#1a1420'); b.line(-1,-38+s,5,-30+s,'#8a6448'); b.line(13,0,13,-46,'#6a5240',2); b.poly([[10,-44],[13,-56],[17,-44]],'#d9dccb'); b.line(8,-20+s,13,-23+s,'#c49a78',3); b.rect(-10,-12+s,19,3,'#6a5240'); b.rect(-2,-13+s,4,5,'#ffe08a'); },
  violin(b,t){ const s=Math.round(Math.sin(t*2.2)), a=Math.sin(t*(save.r_violin?5:0))*6; b.line(-3,-12,-4,0,'#2c443e',3); b.line(3,-12,4,0,'#2c443e',3); b.poly([[-7,-28+s],[6,-28+s],[8,-10],[3,-4],[0,-11],[-5,-3],[-9,-10]],'#2c3268'); b.rect(-1,-27+s,3,9,'#f4f8f4'); b.ell(1,-34+s,6,6.5,'#8fb0a0'); b.poly([[-7,-36+s],[-3,-43+s],[7,-42+s],[9,-37+s],[2,-38+s]],'#40302a'); b.line(-1,-34+s,1,-34+s,'#1a1420'); b.line(4,-34+s,6,-34+s,'#1a1420'); b.poly([[5,-29+s],[14,-30+s],[17,-25+s],[13,-21+s],[6,-24+s]],'#a4886a'); b.line(14,-26+s,23,-30+s,'#40302a',2); if(save.r_violin) b.line(6,-26+s,23,-30+s,'#ffffff'); b.line(9+a,-38+s,18+a*.4,-17+s,'#ecc888'); b.line(6,-24+s,12,-22+s,'#8fb0a0',2); },
  niko(b,t){ const s=Math.sin(t*1.4)*2; b.rect(-8,-5,7,5,'#40302a'); b.rect(2,-5,7,5,'#40302a'); b.poly([[-10,-24+s*.5],[9,-24+s*.5],[10,-5],[-10,-5]],'#8a6428'); b.rect(-10,-13+s*.5,20,3,'#40302a'); b.ell(0,-32+s*.5,10,10,'#c99a5e'); b.ell(0,-32+s*.5,8,8,'#c99a5e'); b.ell(3,-32+s*.5,6,6,'#8a5a3a'); b.ell(3,-32+s*.5,4.5,4.5,'#1a4a6a'); b.rect(1,-34+s*.5,2,3,'#9af0e0'); b.rect(5,-34+s*.5,2,3,'#9af0e0'); b.ell(-7,-32+s*.5,2.5,2.5,'#ffe0b0'); for(let i=0;i<5;i++) b.px(-2+Math.sin(t*3+i*2)*3,-44-((t*9+i*6)%14),'#9af0e0'); b.line(-8,-38+s*.5,-16,-54,'#8a5a3a',2); },
  nef(b,t){ const s=Math.sin(t*2)*2; b.poly([[-6,-16+s],[5,-16+s],[8,-4+s],[3,-1+s],[0,-5+s],[-4,0+s],[-8,-5+s]],'#cfd8d8'); b.ell(0,-21+s,5.5,6,'#f4f8f4'); b.poly([[-6,-20+s],[-7,-27+s],[0,-30+s],[7,-26+s],[6,-22+s],[2,-25+s],[-3,-24+s],[-5,-14+s]],'#8a7a9e'); b.rect(1,-22+s,2,3,'#574a68'); b.rect(4,-22+s,2,3,'#574a68'); b.poly([[-7,-27+s],[8,-28+s],[4,-33+s],[-4,-32+s]],'#4f5aa8'); b.rect(-7,-28+s,15,1,'#ffe08a'); b.line(4,-13+s,9,-16+s,'#f4f8f4',2); if(!save.captain) b.line(9,-16+s,9,-24+s,'#d8322f'); },
  kirix(b,t){ const s=Math.round(Math.sin(t*2.6)), T=trial?1:0; b.rect(-7,-6,5,6,'#40302a'); b.rect(3,-6,5,6,'#40302a'); b.poly([[-12,-25+s],[11,-25+s],[13,-6],[-13,-6]],'#8f1b2b'); for(let i=0;i<4;i++) b.poly([[-12+i*6,-25+s],[-9+i*6,-15+s],[-6+i*6,-25+s]],i%2?'#ffe08a':'#d8322f'); b.ell(0,-32+s,8,8,'#c49a78'); b.poly([[-5,-29+s],[6,-29+s],[10,-26+s],[0,-24+s],[-9,-26+s]],'#40302a'); b.rect(-4,-35+s,2,2,'#1a1420'); b.rect(3,-35+s,2,2,'#1a1420'); b.poly([[-9,-38+s],[9,-38+s],[6,-49+s],[-5,-49+s]],'#40302a'); b.rect(-7,-41+s,14,3,'#d8322f'); b.line(10,-20+s,17,-28-T*6+s,'#c49a78',3); b.poly([[15,-29-T*6+s],[26,-38-T*6+s],[29,-30-T*6+s],[17,-25-T*6+s]],'#ffe08a'); }
});
Object.assign(WHO,{candle:['The Great Candle',3,.42],ippo:['Hippolyta',2,.95],violin:['Arion',1,1.25],niko:['Nikos the Diver',3,.7],nef:['Nephele',4,1.15],kirix:['The Herald',1,.72]});
Object.assign(DIALOG,{
  candle(n){
    const L=save.cand||0, need=CANDLE[L], have=waxLeft();
    if(L>=5) return ['There’s no room for more light on me. Only in you.','When I was small I thought I’d burn down to nothing. Nobody told me you grow from what you’re given.'];
    if(have>=need) return {lines:[['Ah. I can smell them. Little pieces of me.','Leave them at the base. Like that.'],['More. I remember all of them, one by one. That last one was a tear.'],['I’m getting heavy. A good heavy. Like being held.'],['From up here I can see to the bottom of the well. Something is moving down there.'],['Once more. Then I’ll be whole, and you’ll be a little more than that.']][L],end:()=>{ save.waxed=(save.waxed||0)+need; save.cand=L+1; store(); p.hp=maxHp(); candleScene(L,need,['First tear','Second tear','Third tear','Fourth tear','Whole'][L]); }};
    if(!n) return ['Lower your flame. You’ll melt me faster.','They call me Great. I was. The seven burned for the moon. I burned for the road, so that people could find their way home from asking.','I dripped everywhere, from the highest place to the lowest.','Now my tears have gone cold, and this is all that’s left.','Whoever gives me back a little of myself, I give them back a little of theirs.'];
    return [have?`${have===1?'One tear':have+' tears'}. A good start. I’d like to feel more of them together.`:'I’m cold. Somewhere there are pieces of me still burning.',L?'The flame I gave you, can you feel it? I can feel it walking about.':'I dripped most behind cracked walls. There was a draught there.'];
  },
  ippo(n){
    const c=Object.keys(BEASTS).filter(k=>(save.kills||{})[k]).length;
    if(save.r_ippo) return c>=17?['All of them. You’ve seen them all. At fifty I had seen eleven.','So what do you hunt now?']:['Keep writing. Once you’ve written a beast down, it isn’t a monster any more. It’s somebody who wanted something.'];
    if(c>=11) return {lines:[`${c} beasts. And still on two feet.`,'I stopped at eleven. After that I started asking what they’d wished for, and you can’t hunt a thing once you’ve asked it that.','Take my belt. I don’t fill it any more.'],end:gift('r_ippo','The Hunter’s Belt')};
    if(!n) return ['Shh. ...No, never mind, it’s gone. Because of you.','Hippolyta. Hunter. I keep a book of everything that bites down here. They weren’t here before the last night. Not like this.','Keep one too. Not for me. For when someone asks you what it was you were afraid of.'];
    return [c?`You have ${c} in your book. I can tell by how you look at corners.`:'An empty book. A clean sword. I’m a little jealous.','The one with the shield? Nobody ever gave it a friendly pat on the back.'];
  },
  violin(n){
    const c=count(STRINGS);
    if(save.r_violin) return {lines:['What shall I play you?'],end:openJuke};
    if(c===3) return {lines:['All three. Don’t talk. Don’t talk, I’m tuning.','...','Do you hear? That’s what’s missing down here. Not the light. This.','Take the case. I don’t plan to put the violin back in it.'],end:()=>{ gift('r_violin','Violin Case')(); SND.music('menu',1); juke='menu'; }};
    if(!n) return ['Arion. I used to play while people made their wishes, so nobody would overhear. I overheard all of it.','Now I play every night. Tonight I’m playing silence, in three movements.','My strings flew off when the moon went out. The high one went high. The low one, low.','The middle one always did as it pleased. It’ll be hiding somewhere it can’t be seen.'];
    return [c?`${c===1?'One string. With one string you can only play questions.':'Two strings. Now I have answers too, but none of the right ones.'}`:'A bow with no strings is just a very polite piece of wood.','They say the sailors still sing, up in the clouds. Off key.'];
  },
  niko(n){
    if(save.r_niko) return ['You swim like you owe somebody money. Good.','I’m going up. Tomorrow. Every day I say tomorrow, but there are no days here, so I’m not lying.'];
    if(save.angler) return {lines:['It went out. The light went out. Twenty years I watched it from here and thought it was a harbour.','My brother swam to it so it wouldn’t be alone. I think he’d want it to rest.','I owe you my feet. Literally. Take the fins.'],end:gift('r_niko','The Diver’s Fins')};
    if(!n) return ['Bloop. Sorry, habit. Nikos.','We came down for sponges. Then the sea fell on top of us, all of it, the night nothing was holding it up. And there was a light at the bottom, warm, like a window.','My brother swam towards it. I said, “I’ll just tie up the boat.”'];
    return ['Don’t look at the light. Look at what moves around it.','Water holds you up if you push it. Stop, and it remembers you.'];
  },
  nef(n){
    if(save.r_nef) return ['Now the clouds can go where they like. So can I.','Want to hear a secret? I never liked ships. I liked that he was the one steering.'];
    if(save.captain) return {lines:['I heard him say “we’re here”. Then it got very quiet.','Don’t be sad. We’d been sailing a hundred years. He was tired, but he didn’t know how to drop an anchor.','This whistle called the wind. Take it. The wind came.'],end:gift('r_nef','Nephele’s Whistle')};
    if(!n) return ['A passenger! We don’t have passengers any more. Or a floor, in places.','My dad’s the captain. He named the ship after me. He promised to sail me to the moon.','When she went out, everyone wanted to go home. He made a wish instead: “Let us not turn back.” So we didn’t. We didn’t get there, either.'];
    return ['If you see him, tell him it’s all right.','I’m a bit scared of the cannons. Don’t tell the sailors, they’ll laugh. They have a lovely laugh. No lips, though.'];
  },
  kirix(n){
    const k=save.trial3?3:save.trial2?2:save.trial1?1:0;
    if(k===3) return {lines:['LADIES AND GENTLEMEN! ...There’s no one there. They all went off after the moon, a hundred years ago. I stayed, in case someone came back for the ending. And you made it worth it.','Again? Just for the honour of it?'],end:()=>startTrial(2)};
    return {lines:[...(!n?['LADIES AND GENTLEMEN! Here, where the red hoods once trained for the climb! Tonight, for the first time in... quite some time...','...a challenger! Short, red and silent!']:[]),['Round one! An easy one! That’s a lie!','Round two! The crowd falls silent! Mainly because it’s absent!','Third and last! Survive, and I’ll make you a present of my own face!'][k]],end:()=>startTrial(k)};
  }
});

/* ============ ΔΟΚΙΜΑΣΙΑ ΤΗΣ ΑΡΕΝΑΣ ============ */
let trial = null;
const WAVES = [
  [['crawler','crawler','hopper'],['ram','moth','moth'],['shield','hopper','hopper','moth']],
  [['shield','shield','crow'],['ram','ram','page','page','page'],['sailor','sailor','wisp'],['lurk','lurk','shield','crow','crow']],
  [['sailor','sailor','gull','gull'],['ram','ram','shield','shield'],['wisp','wisp','wisp','lurk','lurk'],['turret','turret','sailor','crow'],['ram','ram','ram','gull','gull','wisp']]
];
function startTrial(k){ trial = {k,w:-1,t:1.2}; gates(); sfx('gate'); SND.music(k===2?'boss2':'boss',.4); title(['Round one','Round two','Round three'][k]); foes = foes.filter(f => !(f.x>280*TS&&f.x<326*TS&&f.y>140*TS&&f.y<=162*TS)); }
function trialStep(dt){
  if(!trial) return; if(foes.some(f => f.trial&&!f.dead)) return; trial.t -= dt; if(trial.t>0) return; trial.w++; const W = WAVES[trial.k][trial.w];
  if(!W){ const k = trial.k+1, first = !save['trial'+k]; save['trial'+k] = true; trial = null; gates(); store(); sfx('quest'); SND.music(null,.8); quake(5); if(first) bitsAt(308*TS,150*TS,50,['#ffc84a','#fff0a8','#d8322f'],180,80,3); title('Victory'); return; }
  W.forEach((k,i) => { let x = (289+i*30/Math.max(1,W.length-1))*TS+8; if(Math.abs(x-p.x)<50) x += x>p.x?60:-60; x = Math.max(284*TS,Math.min(323*TS,x)); const y = FLY.has(k)?150*TS:160*TS; foes.push(newFoe(k,x,y,{trial:1,area:[0,1,3,7][(i+trial.w)%4],dir:x>p.x?-1:1,tm:-.4})); fx('poof',x,y+4); }); sfx('warp',{rate:.8}); trial.t = 1;
}

/* ============ ΤΟ ΒΙΟΛΙ: διαλέγεις μουσική ============ */
let juke = null;
const SONGS = [['menu','Waneling'],['roots','Roots'],['temple','Waltz of the Tapers'],['ice','The Lake That Asked'],['works','Third Shift'],['moon','Higher'],['archive','Lost Pages'],['abyss','Undernight'],['sky','Sailors in the Clouds'],['sea','A Light at the Bottom'],['hive','Workers'],['boss','The Warden'],['boss2','Teeth of Glass'],['final','The Mooneater'],['stage','The Empty House'],['act','All Parts'],['dusk','Ten to Nine'],['vesper','One More Hour']];
function openJuke(){ letGo(); travel = {juke:1}; $('dest').replaceChildren(...SONGS.map(([k,n]) => { const b = document.createElement('button'); b.className = 'b'; b.textContent = n; b.onclick = () => { closeTravel(); juke = k; SND.music(k,1); }; return b; })); $('travel').hidden = false; }
