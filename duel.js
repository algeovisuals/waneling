/* ============ ΜΟΝΟΜΑΧΙΕΣ: ρυθμός, κούραση και προειδοποιήσεις για όλους τους φύλακες ============
   Κάθε φύλακας λαχανιάζει μετά από μερικές επιθέσεις. Κάθε χτύπημα φαίνεται πριν πέσει, με την ίδια γλώσσα: φωτεινή γραμμή στο πάτωμα που γεμίζει. */
/* ΖΩΗ: το hp κάθε φύλακα ισχύει για το σπαθί που έχει συνήθως ο παίκτης όταν φτάνει εκεί (BLADE_AT: 0 παλιό, 1 μαύρο σίδερο, 2 το τρίτο).
   Με άλλο σπαθί αλλάζει κι αυτή, αλλά μόνο τη μισή διαδρομή (LIFE_K): η αναβάθμιση βοηθάει, χωρίς να διαλύει τη μάχη. 0 = σταθερή ζωή, 1 = πάντα τα ίδια χτυπήματα */
const BLADE_AT = {linnet:0,queen:0,priest:0,wolf:0,boss:1,wren:1,gears:1,owl:1,captain:1,angler:1,keeper:1,shade:2,eater:2,tailor:2,suitor:2,playact:2,vesper:2}, LIFE_K = .5;
const bossLife = d => { const m = s => 1+(s||0)*.5; return d.hp*(night()>1?1.5:1)*(m(save.sword)/m(BLADE_AT[d.id]))**LIFE_K; };
/* PACE: πόσο πιο αργός είναι ο ρυθμός. WIND: [κάθε πόσες επιθέσεις κουράζεται, πόσα δευτερόλεπτα] */
const PACE = {guard:1.35,queen:1.35,wolf:1.5,gear:1.1,owl:1.2,captain:1.6,angler:1.35,keeper:1.7,shade:1.5,eater:1,tailor:1};
const WIND_ = {guard:[3,1.5],queen:[3,1.5],wolf:[3,1.6],gear:[2,1.2],owl:[4,1.3],captain:[3,1.5],angler:[3,1.4],keeper:[3,1.6],shade:[3,1.25]};
/* όσο περπατάει δεν πέφτει πάνω σου: σταματάει σε απόσταση σπαθιού */
const stalk = (b,v) => Math.abs(p.x-b.x)<b.w/2+36?0:v;
const pace = b => PACE[b.kind]||1;
/* true όσο είναι κουρασμένος: τότε δεν κάνει τίποτα και δεν πονάει το άγγιγμα */
function winded(b,dt){
  const W = WIND_[b.kind]; if(!W) return false; const was = b.was_||'walk';
  if(b.st==='tired'){
    b.flash = Math.max(b.flash-dt,0); b.tm += dt; b.vx = toward(b.vx,0,900*dt); if(flying.has(b.kind)) b.vy = b.kind==='angler'?Math.sin(t*2)*8:toward(b.vy,(b.F-b.y)*4,900*dt);
    if(Math.random()<dt*22) bits.push({x:b.x+b.dir*b.w*.4+rand(-4,4),y:b.y-b.h*.85,vx:b.dir*rand(8,26),vy:rand(-26,-8),life:.6,c:Math.random()<.5?'#ffffff':'#b8c4d8',s:2,g:30,dust:1});
    if(b.tm>W[1]*(b.rage?.85:1)*(night()>1?.8:1)){ b.st = b.was_ = 'walk'; b.tm = 0; } return true; }
  if(b.st==='walk'&&was!=='walk'&&++b.puff_>=W[0]){ b.puff_ = 0; b.st = 'tired'; b.tm = 0; b.vx = 0; b.done = 0; b.n = 0; b.twice = 0; sfx('fizzle',{rate:.6}); }
  b.puff_ ??= 0; b.was_ = b.st; return b.st==='tired';
}
/* --- πού θα πέσει το χτύπημα --- */
/* το χρώμα αλλάζει ανά περιοχή, ώστε να μη χάνεται ποτέ μέσα στο φόντο */
const PINK = ['#ff5c8a','#ffffff'], CYAN = ['#4ff0ff','#ffffff'], AMBER = ['#ffd23c','#ffffff'], hotC = () => [4,6,7,11,12].includes(area)?CYAN:PINK, goC = () => [4,7,9,10,11,12].includes(area)?CYAN:AMBER;
/* λωρίδα στο πάτωμα που γεμίζει όσο πλησιάζει η ώρα */
function floorBar(x0,x1,y,q,C){ x0 = Math.round(x0); x1 = Math.round(x1); const w = x1-x0, f = Math.round(w*Math.min(1,q)/2), m = x0+w/2; g.fillStyle = '#07080f'; g.fillRect(x0-1,y-4,w+2,6); g.fillStyle = C[0]; g.fillRect(x0,y-3,w,4); g.fillStyle = C[1]; g.fillRect(Math.round(m-f),y-2,f*2,2); g.globalAlpha = .16+.2*q; g.fillStyle = C[0]; g.fillRect(x0,y-32,w,29); g.globalAlpha = 1; if(q>.7&&Math.floor(t*24)%2){ g.fillStyle = C[1]; g.fillRect(x0,y-3,w,4); } }
/* βέλη προς τα εκεί που θα ορμήσει */
function rushMarks(b,q){ const GO = goC(); const y = flying.has(b.kind)?Math.round(b.y-b.h/2):b.F-3; for(let i=0;i<6;i++){ const X = Math.round(b.x+b.dir*(b.w/2+10+i*15)); if(X<b.L+4||X>b.R-4) break; const on = (i+1)/6<=q+.17, s = on&&Math.floor(t*14-i)%3===0; g.fillStyle = '#07080f'; for(let k=0;k<5;k++) g.fillRect(X+b.dir*(k<3?k:4-k)*2-2,y-10+k*4-1,6,6); g.fillStyle = on?(s?GO[1]:GO[0]):'#5a5a66'; for(let k=0;k<5;k++) g.fillRect(X+b.dir*(k<3?k:4-k)*2-1,y-10+k*4,4,4); } }
const REACH = {guard:{raise:[.62,b=>[b.dir>0?18:-62,b.dir>0?62:-18]]},captain:{tel:[.3,b=>b.dir>0?[4,72]:[-72,-4]]},shade:{tel:[.24,b=>b.dir>0?[4,54]:[-54,-4]]},keeper:{tel:[.46,b=>b.dir>0?[4,68]:[-68,-4]]},tailor:{open:[.86,b=>b.dir>0?[-4,60]:[-60,4]],over:[.62,()=>[-17,17]]}};
const CHARGE = {queen:['tel',.55],guard:['ready',.5],wolf:['tel',.36],captain:['ready',.42],angler:['tel',.55],shade:['ready',.22]};
const beat = b => (b.rage?(b.kind==='guard'?.72:.74):1)*(night()>1&&b.kind!=='guard'?.86:1)*pace(b);
function duelDraw(){ const HOT = hotC();
  for(const b of bosses){ if(b.st==='sleep'||b.st==='dead'||b.ghost||b.gone) continue; const R = REACH[b.kind]?.[b.st], c = CHARGE[b.kind]; if(R){ const [a,z] = R[1](b); floorBar(Math.max(b.L,b.x+a),Math.min(b.R,b.x+z),b.F,b.tm/(R[0]*beat(b)),HOT); } if(c&&b.st===c[0]) rushMarks(b,b.tm/(c[1]*beat(b))); }
  /* όποιος πηδάει δείχνει πού θα προσγειωθεί */
  for(const b of bosses){ if(b.floor||flying.has(b.kind)||!['leap','air','jump'].includes(b.st)) continue; const T0 = (-b.vy+Math.sqrt(b.vy*b.vy+2*T.GRAVITY*Math.max(0,b.F-b.y)))/T.GRAVITY, x = Math.max(b.L+b.w/2,Math.min(b.R-b.w/2,b.x+b.vx*T0)); if(b.y<b.F-3) floorBar(x-b.w/2-2,x+b.w/2+2,b.F,1-T0/.85,HOT); }
  /* όσα πέφτουν από ψηλά δείχνουν πού θα σκάσουν */
  if(fight) for(const s of shots){ if(!s.fall) continue; const F = fight.room[3]*TS, q = Math.max(0,Math.min(1,(s.y-fight.room[2]*TS)/(F-fight.room[2]*TS))), w = Math.round(13-q*7), x = Math.round(s.x); fallMark(x,F,q,HOT); }
}
/* κουρασμένος: σκύβει και ανασαίνει βαριά */
function slump(b){ if(b.st!=='tired'||b.kind==='priest') return 0; return Math.min(1,b.tm*6)*(.13+.04*Math.sin(b.tm*9)); }
/* ============ ΤΙΝΑΓΜΑ: κανείς φύλακας δεν κάθεται να τον πατάς ============
   Κάθε χτύπημα από πάνω τον ενοχλεί λίγο ακόμα (hat). Λίγα στη σειρά περνάνε. Αν επιμένεις, αγκάθια φωτός γεμίζουν πάνω από το κεφάλι του
   και σκάνε. Όσο είναι λαχανιασμένος δεν τον νοιάζει: εκεί το κερδίζεις. */
const BUCK = {need:2.4,cool:.36,tel:.46,out:.2};
const buckBox = f => ({w:f.w/2+24,t:f.y-f.h-76,b:f.y-f.h*.45});
function headHit(f){ if(!(f.k==='boss'||f.mini)||f.st==='tired'||f.buck>0||f.hp<=0) return; f.hat = (f.hat||0)+1; if(f.hat<BUCK.need) return; f.hat = 0; f.buck = .001; f.bucked = 0; sfx('charge',{rate:1.5,vol:.8}); }
function buckStep(dt){ for(const f of [...bosses,...foes]){ if(!f.hat&&!f.buck) continue; f.hat = Math.max(0,(f.hat||0)-BUCK.cool*dt); if(!f.buck) continue; if(f.dead||['dead','sleep'].includes(f.st)||f.ghost||f.gone||f.ghosty){ f.buck = 0; continue; }
  f.buck += dt; const tel = BUCK.tel*(night()>1?.85:1); if(f.buck<tel) continue; const B = buckBox(f); if(!f.bucked){ f.bucked = 1; sfx('slam',{rate:1.7,vol:.7}); quake(4); const C = hotC(); for(let i=0;i<16;i++) bits.push({x:f.x+rand(-B.w,B.w),y:f.y-f.h,vx:rand(-60,60),vy:-rand(140,330),life:.35,c:C[i&1],s:2,g:300}); }
  if(p.inv<=0&&!dead&&Math.abs(p.x-f.x)<B.w&&p.y>B.t&&p.y<B.b) hurt(Math.sign(p.x-f.x)||p.face); if(f.buck>tel+BUCK.out) f.buck = 0; } }
function buckDraw(){ for(const f of [...bosses,...foes]){ if(!f.buck) continue; const C = hotC(), tel = BUCK.tel*(night()>1?.85:1), q = Math.min(1,f.buck/tel), pop = f.buck>=tel, B = buckBox(f), N = 7, top = f.y-f.h+4;
  for(let i=0;i<N;i++){ const a = (i-(N-1)/2)/((N-1)/2), x = f.x+a*(B.w-5), y = top+a*a*9, L = pop?62-Math.abs(a)*18:6+q*18-Math.abs(a)*4, lean = a*.34; for(const o of [1,0]) for(let k=0;k<L;k+=1){ const w = Math.max(0,Math.round((1-k/L)*(pop?3.4:2.6)))+o; g.fillStyle = o?'#07080f':(pop||k/L<q*.9||q>.75&&Math.floor(t*24)%2)?C[k<L*.4?0:1]:C[0]; g.fillRect(Math.round(x+k*lean)-w,Math.round(y-k)-o,w*2+1,1+o); } } } }
