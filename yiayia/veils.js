/* ============ ΤΟΙΧΟΙ ΠΟΥ ΔΕΝ ΕΙΝΑΙ ΤΟΙΧΟΙ ============
   Μέχρι να σπάσουν, το δωμάτιο δεν υπάρχει: στη θέση του είναι σκέτος βράχος. Άρα ούτε ο χάρτης, ούτε το φως, ούτε η πέτρα προδίδει τίποτα.
   Μόνο ο ήχος αλλάζει. x,y: το τελευταίο πλακίδιο που πατάς πριν τον τοίχο, s: προς τα πού είναι. */
const VEILS = [
  {id:'sv1',x:71,y:41,s:1,A:0,coin:1,say:['Ours. For after.','A hundred and twelve ladies put something in. Nobody has come back to divide it.']},
  {id:'sv2',x:230,y:47,s:-1,A:1,foe:'shield',gift:'xpin',say:['He was told to guard the collection plate until the service was over.','Nobody ever told him the service was over.']},
  {id:'sv3',x:97,y:133,s:1,A:2,gift:'k28',say:['She skated here, before it was a freezer. Before it was full of peas.','She fell every day for a year. Then one day she didn’t.']},
  {id:'sv4',x:341,y:105,s:1,A:3,coin:1,say:['WAGES. THIRD SHIFT.','To be collected at the end of the shift.']},
  {id:'sv5',x:94,y:32,s:-1,A:4,gift:'xhood',say:['I have carved everyone who climbed up here with a tupper. This one never came.','I left the face for last. I wanted to get the eyebrows right.']},
  {id:'sv6',x:230,y:165,s:-1,A:5,npc:'errata'},
  {id:'sv7',x:384,y:218,s:-1,A:6,gift:'k29',say:['It isn’t dark in here. It’s only that the light has already been.']},
  {id:'sv8',x:577,y:41,s:1,A:7,foe:'sailor',gift:'xcomp',say:['The ferry’s purser. He shut himself in with the money when they announced the strike.','He has counted it more often than he has slept.']},
  {id:'sv9',x:83,y:213,s:1,A:8,foe:'crab',gift:'xoil',say:['It wanted a house nobody could take away.','Then it grew. The house didn’t.']},
  {id:'sv10',x:503,y:161,s:1,A:9,coin:1,say:['The boss counts everything that is his.','He has not counted this. We did not tell him. We are sorry. We are not very sorry.']},
  {id:'sv11',x:462,y:217,s:-1,A:10,npc:'abel'},
  {id:'sv12',x:443,y:135,s:1,A:11,gift:'k30',say:['Dressing room thirteen. There are only twelve on the plan.','Hers. She said she could hear them clapping better through a wall.']},
  {id:'sv13',x:368,y:267,s:-1,A:12,coin:1,say:['For the band.','I said I’d pay them when they stopped playing.']}
];
const VDEEP = 11, VHIGH = 6, vx_ = (v,d) => v.x+v.s*d, vBox = v => ({x:Math.min(vx_(v,3),vx_(v,2+VDEEP)),y:v.y-VHIGH+1,w:VDEEP,h:VHIGH}), vWall = v => ({x:Math.min(vx_(v,1),vx_(v,2)),y:v.y-3,w:2,h:4});
/* μόλις ανοίξει, το δωμάτιο ανήκει στην περιοχή του τοίχου του. Πριν, ούτε η απόχρωση του βράχου δεν αλλάζει */
const vZone = (v,on) => { const b = vBox(v), x0 = Math.min(b.x-1,vx_(v,1)), x1 = Math.max(b.x+b.w,vx_(v,1)), n = x1-x0+1; if(!v.z0){ v.z0 = []; for(let y=b.y-1;y<=v.y+1;y++) for(let x=x0;x<=x1;x++) v.z0.push(zone[y*MW+x]); } for(let y=b.y-1,k=0;y<=v.y+1;y++) for(let x=x0;x<=x1;x++,k++) zone[y*MW+x] = on?v.A:v.z0[k]; };
/* επιγραφές, βάζα και πρόσωπα περιμένουν εκτός κόσμου μέχρι να ανοίξει */
for(const v of VEILS){ if(v.say){ v.stone = {x:-99,y:-99,s:v.say}; STONES.push(v.stone); } if(v.coin){ v.jar = [5,6.5,9.5,11].map(d => { const j = [-99,-99]; j.d = d; JARS.push(j); return j; }); } if(v.gift) ITEMS.push({id:v.gift,x:vx_(v,v.foe?11:9),y:v.y-(v.foe?0:1),need:v.foe?v.id+'f':v.id}); }
const veilOn = v => { const G = v.y+1; if(v.stone){ v.stone.x = vx_(v,v.coin?4:v.foe?5:6)+.5; v.stone.y = G; } if(v.jar) for(const j of v.jar){ j[0] = Math.floor(vx_(v,j.d)); j[1] = G; } if(v.npc){ const o = NPCS.find(n => n.id===v.npc); o.x = vx_(v,9)+.5; o.y = G; } };
const veilOff = v => { if(v.stone) v.stone.x = v.stone.y = -99; if(v.jar) for(const j of v.jar) j[0] = j[1] = -99; if(v.npc){ const o = NPCS.find(n => n.id===v.npc); o.x = o.y = -99; } };
const fillAt = (b,v) => { for(let y=b.y;y<b.y+b.h;y++) for(let x=b.x;x<b.x+b.w;x++) map[y*MW+x] = v; };
function veilSet(v,on){ fillAt(vWall(v),on?0:1); fillAt(vBox(v),on?0:1); vZone(v,on); (on?veilOn:veilOff)(v); }
/* στην αρχή κάθε παιχνιδιού: ανοιχτά όσα έχεις σπάσει, βράχος όλα τα άλλα */
function veilsReset(){ for(const v of VEILS){ v.n = 0; v.at = -9; veilSet(v,!!save[v.id]); } SPOTS = null; chunks.clear(); fieldMake(); }
const veilAt = (tx,ty) => VEILS.find(v => { if(save[v.id]||rush) return false; const b = vWall(v); return tx>=b.x&&tx<b.x+b.w&&ty>=b.y&&ty<b.y+b.h; });
/* επιστρέφει true αν ο τοίχος είναι κούφιος: τότε ο συνηθισμένος ήχος δεν παίζει */
function veilHit(tx,ty){ const v = veilAt(tx,ty); if(!v) return false; if(t-v.at<.15) return true; v.at = t; v.n = (v.n||0)+1; sfx('clank',{vary:.06,vol:.45,gap:0}); sfx('hollow',{vary:.02,k:Math.min(2,v.n-1),gap:0}); if(v.n>=3) veilOpen(v); return true; }
function veilOpen(v){ save[v.id] = true; store(); veilSet(v,true); SPOTS = null; fieldMake(); const b = vBox(v), w = vWall(v), R = ROCK[v.A].r; for(let y=b.y-3;y<=b.y+b.h+3;y+=2) for(let x=Math.min(b.x,w.x)-3;x<=Math.max(b.x+b.w,w.x+2)+3;x+=2) chunks.delete((x/CH|0)+(y/CH|0)*100);
  sfx('wall',{gap:0}); quake(7); stop = .09; for(let i=0;i<4;i++) bitsAt((w.x+1)*TS,(w.y+i+.5)*TS,15,R,150,60,5); dust(w.x*TS+16,(v.y+1)*TS,14); vaultSpawn(v); }
/* --- οι φύλακες: κλεισμένοι εκεί από την τελευταία νύχτα --- */
function vaultSpawn(only){ if(rush) return; for(const v of only?[only]:VEILS) if(v.foe&&save[v.id]&&!save[v.id+'f']){ const x = vx_(v,9)*TS+8, f = newFoe(v.foe,x,(v.y+1)*TS,{area:v.A,dir:-v.s,vault:v}); f.elite = 1; f.et = 1.6; f.hp = Math.round(f.hp*2.4); foes.push(f); } }
function vaultStep(){ for(const f of foes) if(f.vault&&!f.dead){ const b = vBox(f.vault), l = b.x*TS+f.w/2+2, r = (b.x+b.w)*TS-f.w/2-2; if(f.x<l){ f.x = l; f.vx = Math.max(0,f.vx); f.dir = 1; } if(f.x>r){ f.x = r; f.vx = Math.min(0,f.vx); f.dir = -1; } } }
const vaultDead = f => { save[f.vault.id+'f'] = true; store(); quake(5); sfx('quest',{vol:.8}); };
/* --- σεντούκι: μια γενιά νομίσματα --- */
const chestX = v => vx_(v,8)*TS+8;
function chestStep(){ for(const v of VEILS) if(v.coin&&save[v.id]&&!save[v.id+'c']){ const X = chestX(v), Y = (v.y+1)*TS, b = [X-13,Y-18,26,18]; if(!(p.atk>0&&meet(swingBox(),b)||sparks.some(s => meet([s.x-6,s.y-6,12,12],b))||shardMeets(b))) continue; save[v.id+'c'] = true; store(); stop = .08; quake(4); sfx('jar',{rate:.7}); sfx('spill',{gap:0}); bitsAt(X,Y-12,26,['#8a5a34','#c99a5e','#ffc84a','#fff0a8'],150,60,3); spill(X,Y-16,45+felled()*3,210); } }
const chestArt = open => sprite('vchest'+open,40,36,20,30,b => { const W = ['#3a2218','#5f3a24','#8a5a34','#b07c48'], G = ['#7a4a18','#c08a34','#ffd878'];
  for(let y=-12;y<0;y++) for(let x=-13;x<=13;x++){ const u = x/13; b.px(x,y,W[Math.max(0,Math.min(3,Math.floor(2.2-u*1.2-(y+12)*.06+(hash(x>>2,y)>.7?.7:0)+(y%4===0?-1:0)+(bay(x+40,y+40)-.5)*.6)))]); }
  if(!open){ for(let y=-20;y<-12;y++){ const w = Math.round(13.5*Math.sqrt(1-((y+12)/9)**2*.45)); for(let x=-w;x<=w;x++) b.px(x,y,W[Math.max(0,Math.min(3,Math.floor(3-x/13*1.1-(y+20)*.12+(bay(x+40,y+40)-.5)*.7)))]); } }
  else { for(let y=-27;y<-14;y++) for(let x=-13;x<=13;x++) if(y<-24||y>-17||Math.abs(x)>10) b.px(x,y,W[y<-25?3:x<0?2:1]); else b.px(x,y,W[0]); b.rect(-11,-13,23,2,'#160c0a'); for(const [x,c] of [[-6,2],[-2,1],[5,2]]) b.rect(x,-13,2,1,G[c]); }
  for(const x of [-10,8]){ b.rect(x,open?-12:-19,3,open?12:19,G[1]); b.rect(x,open?-12:-19,1,open?12:19,G[2]); } b.rect(-13,-13,27,2,G[0]); b.rect(-13,-13,27,1,G[1]); b.rect(-13,-1,27,1,G[0]); if(!open){ b.rect(-3,-15,7,7,G[1]); b.rect(-3,-15,7,1,G[2]); b.rect(0,-12,1,3,'#1c1010'); } });
function vaultDraw(vis){ for(const v of VEILS) if(save[v.id]){ const G = (v.y+1)*TS; if(v.coin&&vis(chestX(v),G)){ blit(chestArt(save[v.id+'c']?1:0),chestX(v),G,20,30); lamp(chestX(v),G-14,save[v.id+'c']?36:70,WARM); } const X = vx_(v,5)*TS+8; if(vis(X,G)) lamp(X,G-30,76,v.A===6||v.A===8||v.A===2?COLD:WARM); } }

/* ============ ΤΑ ΕΠΑΘΛΑ ============ */
const VGIFT = {xpin:'A Spare Safety Pin',xcomp:'The Purser’s Scales',xoil:'Extra Virgin',xhood:''};
BAG.xpin = ['A Spare Safety Pin','Room for one more charm. Every grandmother has one. Nobody has ever seen her put it there.']; ICON.xpin = b => { b.line(-6,7,5,-4,'#8b8f86',2); b.line(-6,6,5,-5,'#ffffff'); b.ell(5,-5,3.6,3.6,'#a82430'); b.ell(4,-6,2.2,2.2,'#f06a5a'); b.px(3,-7,'#ffffff'); };
BAG.xcomp = ['The Purser’s Scales','They come down a little on your side. Anyone who’s had seconds tips better.']; ICON.xcomp = b => { b.rect(-1,-7,2,13,'#c08a34'); b.rect(-1,-7,1,13,'#ffd878'); b.rect(-4,6,9,2,'#8a5a24'); b.line(-8,-3,8,-6,'#ffd878'); for(const [x,y] of [[-7,-3],[7,-6]]){ b.line(x,y,x-3,y+5,'#8b8f86'); b.line(x,y,x+3,y+5,'#8b8f86'); b.rect(x-3,y+5,7,2,'#c08a34'); b.rect(x-3,y+5,7,1,'#ffe8a0'); } b.ell(-7,1,1.5,1.2,'#ffc84a'); };
BAG.xoil = ['Extra Virgin','From a cousin in Kalamata. You get up from your coffee already warmed up.']; ICON.xoil = b => { b.poly([[-5,7],[-6,-1],[-2,-4],[3,-4],[6,-1],[5,7]],'#3f7a8a'); b.poly([[-5,7],[-6,1],[6,1],[5,7]],'#e0a030'); b.rect(-4,1,8,1,'#fff0a8'); b.line(-4,-1,-4,5,'#c8f0f0'); b.rect(-2,-7,5,3,'#8a5a34'); b.rect(-2,-7,5,1,'#c99a5e'); };
ICON.xhood = b => { b.ell(0,-1,6,7,'#d8d2c8'); b.ell(-2,-2,3.4,5,'#ffffff'); b.line(1,-8,-1,-3,'#ffc84a'); b.line(-1,-3,3,1,'#ffc84a'); b.line(3,1,1,5,'#ffc84a'); b.rect(-4,6,9,2,'#a49c94'); };
CHARMS.k28 = ['Frost Heel','You still fall. It just doesn’t cut so deep, or so often.']; ICON.k28 = b => { b.poly([[-4,-8],[2,-8],[2,0],[7,2],[7,4],[-5,4]],'#4a78a8'); b.poly([[-4,-8],[-1,-8],[-1,3],[-5,4]],'#a8d8f0'); b.rect(-5,-8,8,2,'#ffffff'); b.rect(-7,6,16,1,'#ffffff'); b.rect(-7,7,15,1,'#8aa8c0'); b.rect(-3,4,1,2,'#c0d8e8'); b.rect(4,4,1,2,'#c0d8e8'); b.px(8,5,'#ffffff'); };
CHARMS.k29 = ['Borrowed Dark','Move quickly enough and you arrive before you do. They’re still chewing the first one.']; ICON.k29 = b => { b.poly([[-8,4],[-5,-5],[0,-8],[4,-4],[8,-5],[5,2],[7,7],[1,4],[-3,7]],'#2c1a3a'); b.poly([[-8,4],[-5,-5],[0,-8],[-1,-2],[-4,3]],'#6a3f7a'); b.rect(-1,-2,3,3,'#ff9ab8'); b.px(0,-1,'#ffffff'); b.line(-7,3,-5,-4,'#b080c0'); };
CHARMS.k30 = ['Curtain Call','Five in a row, and not one of them missed. They always stand for the fifth.']; ICON.k30 = b => { for(let i=0;i<5;i++){ const x = -8+i*3.6, h = i===4?13:7+i%2; b.rect(x,7-h,2.4,h,i===4?'#ffc84a':'#c83038'); b.rect(x,7-h,1,h,i===4?'#fff3c0':'#ff7a6a'); } b.rect(-9,7,18,1,'#e0a838'); for(const [x,y] of [[7,-9],[4,-8],[9,-6]]) b.px(x,y,'#ffffff'); };
const dashEdge = () => has('k29')&&t-(p.dashAt??-9)<.6?1.35:1, fifth = () => { if(!has('k30')) return 1; p.ovat = (p.ovat||0)+1; if(p.ovat<5) return 1; p.ovat = 0; fx('hard',p.x+p.face*24,p.y-14,p.face<0); sfx('ping',{rate:1.5,vol:.5}); return 1.8; };

/* ============ Η ΕΡΡΑΤΑ: το σκουλήκι των βιβλίων, πίσω από τη βιβλιοθήκη ============ */
const WORMC = ['#6a4a52','#a87a78','#d8ac9a','#f2d4bc','#fff0dc'];
NPCS.push({id:'errata',x:-99,y:-99}); WHO.errata = ['Errata',2,1.45]; KNOWN.errata = 'She eats mistakes. Deborah never made any, so she lives in the wall, and has never been hungry.'; HEADS.errata = [38,17];
NPCART.errata = (b,t) => { const s = Math.sin(t*1.8), n = Math.sin(t*.9);
  /* στοίβα βιβλία */ [[-16,0,32,6,'#7a2c34','#b84a48'],[-13,-6,27,5,'#2c5a5a','#4a8f88'],[-15,-11,29,5,'#8a6428','#c99a4a']].forEach(([x,y,w,h,d,c]) => { b.rect(x,y-h,w,h,d); b.rect(x,y-h,w,1,c); b.rect(x+2,y-h+2,w-3,h-3,'#f0e4c4'); for(let i=0;i<w-5;i+=2) b.px(x+3+i,y-h+3,'#c8b48c'); b.rect(x,y-h,3,h,c); });
  /* σώμα σε καμπύλη, με δαχτυλίδια */ const P = [[-15,-18],[-8,-19-s*.4],[-1,-17],[5,-20],[5,-28+s*.6],[2,-35+s],[5+n,-41+s]]; tube(b,P,u => 3.2+Math.sin(u*2.6)*2.8+(u>.8?1:0),WORMC,(x,y,v,u) => (u*17%1)<.2?v-.22:v+.04); for(let i=0;i<4;i++) b.line(-9+i*4,-15,-10+i*4,-13,WORMC[1]);
  /* κεφάλι */ const X = 7+n, Y = -43+s; orb(b,X,Y,7,6.4,WORMC,null,.06); b.ell(X+1,Y+4,3,1.6,WORMC[1]); b.line(X,Y+4,X+4,Y+3,'#5a2c34'); for(const e of [-1,5]){ b.ell(X+e,Y-1,3,3,'#c08a34'); b.ell(X+e,Y-1,2,2,'#dff4ff'); if(t%3.7>.14) b.rect(X+e,Y-1,2,2,'#1a1420'); } b.rect(X+2,Y-1,1,1,'#c08a34'); b.ell(X-4,Y+2,1.4,1,'#f0a0a0');
  /* σκουφάκι ύπνου */ form(b,[[X-7,Y-3],[X+7,Y-5],[X+3,Y-11],[X-5,Y-13],[X-13,Y-9+s*.6],[X-11,Y-7+s*.6],[X-6,Y-8]],['#2c3268','#4f5aa8','#8a96d8','#c4ccf4'],3); b.rect(X-7,Y-4,14,2,'#f0ecff'); b.ell(X-13,Y-7+s*.6,2.2,2.2,'#fff0dc');
  /* κεράκι στα πόδια της */ b.line(6,-30+s*.6,13,-28+s*.5,WORMC[2],2); b.rect(12,-34+s*.5,3,7,'#fff0d0'); b.rect(10,-27+s*.5,7,2,'#c08a34'); const f = Math.floor(t*8)%3; b.poly([[12,-34+s*.5],[13+(f-1)*.7,-39+s*.5],[15,-34+s*.5]],'#ff9a3c'); b.rect(13,-36+s*.5,1,2,'#fff3c0'); };
DIALOG.errata = n => {
  if(!n) return ['Mind the shelf. That was the shelf. Never mind.','Errata. I’m a bookworm, before you say it. I eat mistakes. A wrong date, a misspelt name. They’re sweeter than the rest.','Deborah found me in the tax returns. She was very calm. She said there were no mistakes in her department. Then she had this wall built.','I’ve been here for a hundred years with everything she didn’t want counted. I’m the only one on this mountain who’s had three meals a day.'];
  if(!save.s_er1){ save.s_er1 = true; return ['Would you like to know what she hid? It isn’t much. It’s one line.','“I would like to apply for a lunch break. Just one, so that I know what it’s like.” It’s in her own handwriting. It was refused. Also in her own handwriting.','I couldn’t eat it. It isn’t a mistake.']; }
  if(save.owl&&!save.s_er2){ save.s_er2 = true; return ['It’s very quiet out there. She’d usually be stamping something by now.','...Oh.','Then she got her lunch. I hope it was a long one. I hope somebody brought her a coffee that was still hot.']; }
  if(save.eater) return ['There’s light coming in through the hole you made. I can see the spines.','There are such a lot of mistakes out there. I might go for a walk.'];
  return [['There’s a page here that says the moon is made of cheese. I’m saving it. I think it started all this.'],['You’re in here, all of you. A hundred and twelve forms. “Purpose of visit: lunch.” Every one of them was told to come back tomorrow.','I wouldn’t call that a mistake. I’d call it bad manners.'],['Leave the wall as it is, would you? There’s a draught. I’d forgotten about draughts.']][n%3]; };

/* ============ Ο ΕΪΜΠΕΛ: ήρθε να ζητήσει συγγνώμη ============ */
const SUITC = ['#4a5068','#7a829c','#a8b0c8','#d4daea','#ffffff'], PATCH = ['#7a3a2c','#c8664a','#f0a078'];
NPCS.push({id:'abel',x:-99,y:-99}); WHO.abel = ['Abel',3,.7]; KNOWN.abel = 'He came to the wedding a hundred years early, on the wrong side, with a flower. He’s too polite to ask.'; HEADS.abel = [35,19];
NPCART.abel = (b,t) => { const s = Math.sin(t*1.3), l = Math.sin(t*.7);
  /* βαλίτσα */ form(b,[[-15,-13],[11,-13],[12,0],[-16,0]],['#3a2218','#6a4028','#9a6540','#c89060'],3); b.rect(-10,-13,3,13,'#c99a3a'); b.rect(4,-13,3,13,'#c99a3a'); b.rect(-10,-13,1,13,'#ffe08a'); b.rect(4,-13,1,13,'#ffe08a');
  /* πόδια */ for(const [x,k] of [[-2,0],[4,1]]){ tube(b,[[x-3,-15],[x+7,-15],[x+9,-7],[x+9,-2]],() => 3.4,SUITC,(X,Y,v) => k?v:v-.2); b.rect(x+6,-3,9,3,'#3c4258'); b.rect(x+6,-3,9,1,'#8a92ac'); }
  /* κορμός με μπαλώματα, σωλήνας */ tube(b,[[-13,-32+s],[-17,-24],[-14,-16]],() => 1.6,['#2c3040','#5a6078','#9098b0']); form(b,[[-10,-14],[-11,-30+s],[-6,-36+s],[5,-36+s],[9,-30+s],[8,-14]],SUITC,5); b.rect(-7,-24+s*.5,6,6,PATCH[1]); b.rect(-7,-24+s*.5,6,1,PATCH[2]); for(let i=0;i<4;i++) b.px(-8+i*2,-25+s*.5,'#f4ecd8'); b.rect(3,-28+s,4,4,'#4a5068'); b.px(4,-27+s,'#ff8a5a'); b.px(6,-27+s,'#9af0a0');
  /* γυάλα */ const X = 1+l*.6, Y = -45+s; b.rect(X-7,Y+8,15,3,'#c99a3a'); b.rect(X-7,Y+8,15,1,'#ffe08a'); b.ell(X,Y,10,9.6,'#5a7a98'); b.ell(X,Y,9,8.6,'#22304a'); orb(b,X+1,Y+2,6,6,['#7a4a3a','#b87a5c','#e0a884','#f8d4b0'],null,.05); b.poly([[X-4,Y+4],[X+7,Y+3],[X+5,Y+9],[X,Y+10],[X-3,Y+8]],'#e8e4dc'); b.rect(X-1,Y+5,6,1,'#c8c0b8'); b.rect(X-4,Y-3,5,1,'#e8e4dc'); b.rect(X+3,Y-3,5,1,'#e8e4dc'); if(t%4.6>.16){ b.rect(X-1,Y-1,2,2,'#1a1420'); b.rect(X+4,Y-1,2,2,'#1a1420'); } b.rect(X+2,Y+1,3,2,'#e09a7a'); for(let a=0;a<7;a++) b.px(X-8+a*.6,Y-1-a,'#dff4ff'); b.rect(X-5,Y-7,3,1,'#ffffff');
  /* λουλούδι που μαράθηκε */ tube(b,[[7,-29+s],[13,-24+s*.6],[17,-26+s*.5]],() => 2.8,SUITC); b.line(17,-26+s*.5,19,-37+s*.5,'#5a7a44'); b.line(19,-37+s*.5,22,-39+s*.5+l,'#5a7a44'); b.line(18,-31+s*.5,21,-30+s*.5,'#7a9a58'); b.ell(24,-37+l,2.6,2.4,'#c08a9a'); b.px(24,-37+l,'#ffe08a'); b.rect(27,-1,2,1,'#c08a9a'); };
DIALOG.abel = n => {
  if(!n) return ['Oh! Is she in? Did she send you?','...No. No, of course. You’ve come through the wall.','Abel. I’ve come to apologise. I walked. It’s further than it looks, and it looks quite far.','I had the address right. I just came up on the wrong side.'];
  if(!save.s_ab1){ save.s_ab1 = true; return ['I was there, you see. That night. Zeus looked up and he said, “Is that a cheese?”','And I thought it was a joke. So I said, “Go on, then.”','You can laugh. I would.']; }
  if(save.eater&&!save.s_ab2){ save.s_ab2 = true; return ['It got warm, a little while ago. The whole floor. Like when somebody turns over in bed.','She’s out?','...No, don’t tell her I’m here. Let her have her breakfast first.']; }
  if(save.eater) return ['I’ve been practising. “I’m sorry you were eaten.” It’s a bit short, isn’t it?','I’ll go tomorrow. I’ve packed.'];
  return [['I brought her a flower. It was a very good flower when I set out.'],['It isn’t lonely. I can hear her breathing, if I put the bowl against the wall.'],['The bird next door asked me which table I’m on. I said I don’t think I’m invited.','She said, “Nobody is, dear. That’s the trouble with it.”']][n%3]; };

/* ============ ΤΟ ΑΓΑΛΜΑ: σώμα από μάρμαρο, κολλημένο με χρυσό ============ */
FORM.kint = (b,s,{l,up,leg}) => { const M = ['#ffffff','#e4ded4','#b4aca8','#7c7682'], Au = ['#fff3b8','#ffc84a','#b87a24'], cx = s.cx*.6, cy = s.cy*.6, hx = l*1.3, X = 2+hx, Y = up(-23), g_ = .5+.5*Math.sin(t*2.2);
  leg(s.f1,2,M[2]); b.rect(s.f1[0]-1,s.f1[1]-2,4,1,Au[1]);
  /* πέτρινο ύφασμα: βαριές πτυχές */ b.poly([[-6+l,up(-17)],[6+l,up(-17)],[8,up(-7)],[7,up(-3)],[3,up(-4)],[0,up(-2)],[-4+cx*.5,up(-4)+cy*.4],[-8+cx,up(-2)+cy],[-10+cx,up(-6)+cy],[-7+cx*.4,up(-12)]],M[1]); b.poly([[-6+l,up(-17)],[-2+l,up(-17)],[-3,up(-6)],[-8+cx,up(-2)+cy],[-10+cx,up(-6)+cy],[-7+cx*.4,up(-12)]],M[2]); for(const [a,q] of [[-4,-7],[0,-2],[4,4]]){ b.line(a*.7+l,up(-15),q+(a<0?cx*.6:0),up(-5)+(a<0?cy*.4:0),M[a<0?3:2]); b.line(a*.7+1+l,up(-15),q+1+(a<0?cx*.6:0),up(-6)+(a<0?cy*.4:0),M[0]); }
  b.poly([[-7+l,up(-18)],[7+l,up(-18)],[5+l,up(-13)],[-1+l,up(-12)],[-6+l,up(-14)]],M[0]); b.line(-6+l,up(-14),4+l,up(-13),M[2]); b.rect(3+l,up(-16),3,3,Au[1]); b.px(3+l,up(-16),Au[0]);
  /* κεφάλι χωρίς πρόσωπο */ for(let j=-8;j<=7;j++) for(let i=-7;i<=7;i++){ const u = i/7.4, v = j/(j<0?8.4:7.4), q = u*u+v*v; if(q>1) continue; const L_ = .62-u*-.12-v*.42-q*.38-(i<-3?.3:0)+(bay(i+20,j+20)-.5)*.16; b.px(X+i,Y+j,M[L_>.6?0:L_>.3?1:L_>.05?2:3]); }
  for(let i=0;i<5;i++){ const a = -7+i*3; b.ell(X+a,Y-7+Math.abs(i-2)*.8,2.4,2,M[i%2?0:1]); b.px(X+a,Y-7+Math.abs(i-2)*.8,M[2]); }
  /* ραγισμένο και κολλημένο */ const C = g_>.6?Au[0]:Au[1]; for(const [x0,y0,x1,y1] of [[3,-8,1,-4],[1,-4,4,-1],[4,-1,2,3],[2,3,3,7],[4,-1,7,-2],[1,-4,-4,-2]]) b.line(X+x0,Y+y0,X+x1,Y+y1,x0<2?Au[2]:C); b.line(-2+l,up(-12),1,up(-8),Au[1]); b.line(1,up(-8),-1,up(-5),Au[2]);
  if(!s.blink){ b.rect(X+3,Y-2,3,3,'#3a2c34'); b.rect(X+4,Y-2,1,2,Au[0]); }
  /* η σμίλη έμεινε εκεί */ b.line(X-6,Y-3,X-11+s.tx*.3,Y-7,'#8b8f98',2); b.line(X-11+s.tx*.3,Y-7,X-14+s.tx*.4,Y-9,'#9a6540',3); b.px(X-15+s.tx*.4,Y-10,'#d8a878'); };
COATS.push({id:'kint',form:'kint',c:['#ffffff','#e4ded4','#b4aca8'],g:['#fff3b8','#ffc84a','#b87a24'],glove:'#7c7682',arm:'#b4aca8',quiet:1,name:'The One Who Never Came',text:'He carved it for you before you got here. He must have got tired of waiting. He never did the eyebrows.',on:() => save.xhood});

/* ήχος: χτύπημα σε πέτρα με άδειο χώρο πίσω της */
SFX.hollow = [0,1.2];
/* πέτρες που μετακινούνται μέσα στον τοίχο: χτυπάνε η μία την άλλη, σέρνονται, και κάτι ψιλά πέφτουν από πίσω. k: 0-2, κάθε χτυπιά τις κουνάει περισσότερο */
const hollowBuf = (ctx,k=0) => { const R = ctx.sampleRate, n = Math.floor(R*1.2), B = ctx.createBuffer(1,n,R), d = B.getChannelData(0), dry = new Float32Array(n), W2 = 6.2832; let sd = 977+k*3571; const rnd = () => (sd = sd*16807%2147483647)/2147483647, nz = () => rnd()*2-1;
  /* μία πέτρα πάνω σε άλλη: στεγνό, κοφτό, χωρίς νότα */
  const stone = (at,f,g,len) => { const o = Math.floor(at*R), m = [1,1.47,2.09,2.83,3.71].map((q,i) => [f*q*(.96+rnd()*.08),(1/(1+i*.55))*(.6+rnd()*.5),(58+i*34)/len,rnd()*6]); let y = 0; for(let i=0;i<R*.14*len&&o+i<n;i++){ const q = i/R; let v = 0; for(const [F,G,D,P] of m) v += Math.sin(W2*F*q+P)*G*Math.exp(-q*D); y += (nz()-y)*.45; dry[o+i] += (v*.42+y*1.3*Math.exp(-q*210/len))*g*Math.min(1,q/.0006); } };
  stone(0,420,.62,1.5); stone(.012,690,.4,1.1); const big = [[.07,510,.4],[.128,370,.46],[.2,620,.32],[.265,450,.34]]; for(const [a,f,g] of big) stone(a+rnd()*.018,f*(.9+rnd()*.25),g*(.85+k*.16),1.25); for(let i=0;i<5+k*4;i++) stone(.09+rnd()*rnd()*(.55+k*.1),850+rnd()*1500,.09+rnd()*.13,.55+rnd()*.3);
  /* σύρσιμο: κολλάει και γλιστράει */
  { let a = 0, b = 0, e = 0, w = 0, nx = 0; const L = .3+k*.09; for(let i=Math.floor(.03*R);i<R*(L+.14);i++){ const q = i/R-.03; if(i>=nx){ w = .3+rnd()*.9; nx = i+R*(.012+rnd()*.03); } w *= 1-26/R; e += (w-e)*.02; a += (nz()-a)*.26; b += (a-b)*.05; dry[i] += (a-b)*e*(.46+k*.12)*Math.max(0,Math.sin(Math.min(1,q/L)*3.1416))**.7; } }
  /* ψιλά που κυλάνε κάτω */
  for(let i=0;i<9+k*7;i++) stone(.3+rnd()*.62,2100+rnd()*2300,(.028+rnd()*.045)*(1.1-i*.02),.32);
  /* λίγος χώρος από πίσω */
  for(let i=0;i<n;i++) d[i] = dry[i]; for(const [s,g,c] of [[.047,.24,.4],[.089,.18,.32],[.143,.13,.26],[.211,.09,.2],[.307,.06,.16]]){ const o = Math.floor(s*R); let y = 0; for(let i=o;i<n;i++){ y += (dry[i-o]-y)*c; d[i] += y*g; } }
  let pk = 0; for(let i=0;i<n;i++) pk = Math.max(pk,Math.abs(d[i])); for(let i=0;i<n;i++) d[i] *= .66/pk*Math.min(1,(n-i)/(R*.15)); return B; };
