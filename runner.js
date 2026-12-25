/* ============ Η ΛΙΝΕΤ: το Rush δεν βρίσκεται, κερδίζεται ============
   Μία από τις εκατόν δώδεκα. Ευχήθηκε να είναι πιο γρήγορη από το σκοτάδι, και ήταν. Δεν της είπε κανείς πώς σταματάει. */
put_(62,81,26,11); put_(88,88,2,4); put_(90,88,8,2); put_(90,92,9,1,2); put_(66,87,4,1,2); put_(80,87,4,1,2); zone_(58,78,40,15,2);
GATES.linnet = {x:88,y:88,h:4};
BOSSES.unshift({id:'linnet',kind:'runner',name:'Linnet, Still Running',at:[[72,92]],hp:32,room:[62,87,82,92],gates:['linnet'],music:'boss2'});
Object.assign(ITEMS.find(k => k.id==='dash'),{x:74,y:91,need:'linnet'});
/* τα δύο όπλα τα φυλάνε αυτοί που τα έφεραν ως εκεί */
Object.assign(ITEMS.find(k => k.id==='clap'),{x:250,y:127,need:'q3'}); Object.assign(ITEMS.find(k => k.id==='pin'),{x:92,y:103,need:'q2'});
/* πόσο πιο γρήγορα κυλάει ο χρόνος για έναν φύλακα όταν παλεύει. Όταν λαχανιάζει ξεκουράζεται όσο και πριν */
const QUICK = {runner:1.5,wolf:1.3,guard:1.5};
BSIZE.runner = [12,24]; BORG.runner = [38,56]; BPAL.runner = ['#e8ffb0','#9fcf5a','#4f8a3a']; PACE.runner = 1.3; WIND_.runner = [3,1.7]; CHARGE.runner = ['ready',.5]; REACH.runner = {tel:[.4,b => b.dir>0?[4,52]:[-52,-4]]};
EPI.linnet = 'She was faster than the dark. She still is.';
FELL.linnet = 'There is a groove worn into the floor, wall to wall. It has started to fill with snow.';
LORDS.linnet = '“Let me be faster than the dark.” One of the hundred and twelve, and the quickest of them. The dark never caught her. Neither did anybody who came to bring her home.';
const RUNM = new Map([['#ff6a4d','#c8ee7a'],['#d8322f','#6fa84a'],['#8f1b2b','#355c34'],['#fff0a8','#ffffff'],['#ffc84a','#e8ffb0'],['#c9822a','#9fcf5a'],['#140c14','#0a120e'],['#fffbe0','#ffffff'],['#d5e6ea','#c8dcd0'],['#ffffff','#ffffff'],['#090b12','#0a120e']].map(([a,b]) => [K(a),K(b)]));
BOSSAI.runner = (b,dt,go,k) => {
  const d = Math.abs(p.x-b.x), slash = () => { b.swing = .001; b.way = -(b.way||1); b.sdir = 0; sfx('slash2',{rate:1.2}); if(touch([b.dir>0?b.x:b.x-42,b.y-30,42,30])) hurt(b.dir); }; b.swing = b.swing>0?b.swing+dt:0; if(b.swing>.27) b.swing = 0;
  if(b.st==='walk'){ b.dir = facing(b); b.vx = toward(b.vx,d>64?b.dir*130:d<34?-b.dir*90:0,900*dt); if(b.tm>.55*k){ b.c = (b.c||0)+1; b.n = 0; b.twice = 0; const r = b.c%3; if(d<50&&r!==1) go('tel'); else if(r===2){ go('leap'); sfx('jump',{rate:.9}); b.vy = -400; b.floor = false; b.vx = Math.max(-190,Math.min(190,(p.x-b.x)/.8)); } else go('ready'); } }
  /* παίρνει φόρα, και μετά δεν σταματάει μέχρι τον τοίχο */
  else if(b.st==='ready'){ b.vx = -b.dir*16; if(Math.random()<dt*40) dust(b.x-b.dir*6,b.y,2,-b.dir); if(b.tm>.5*k){ go('dash'); sfx('dash',{rate:1.1}); } }
  else if(b.st==='dash'){ b.vx = b.dir*300; b.gt = (b.gt||0)-dt; if(b.gt<=0){ b.gt = .035; ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:b.dir,l:.2}); } if(Math.random()<dt*50) bits.push({x:b.x-b.dir*8,y:b.y-rand(4,20),vx:-b.dir*rand(20,70),vy:0,life:.35,c:Math.random()<.5?'#e8ffb0':'#9fcf5a',s:2,g:0,dust:1}); if(b.wall||b.tm>1.4){ b.vx = 0; quake(4); sfx('stomp',{rate:1.2}); dust(b.x,b.y,8,-b.dir); b.dir = facing(b); if(b.rage&&!b.twice){ b.twice = 1; go('ready'); b.tm = .12*k; } else go('skid'); } }
  else if(b.st==='skid'){ b.vx = toward(b.vx,0,900*dt); if(b.tm>.55*k) go('walk'); }
  else if(b.st==='leap'){ if(b.floor&&b.tm>.1){ b.vx = 0; quake(4); sfx('land'); dust(b.x,b.y,10); go('skid'); } }
  else if(b.st==='tel'){ b.vx = 0; if(b.tm>Math.max(.4*k,.45)){ slash(); go('slash'); b.vx = b.dir*120; } }
  else if(b.st==='slash'){ b.vx = toward(b.vx,0,900*dt); if(b.tm>.55) go('walk'); }
  else go('walk');
};
/* πριν σε δει τρέχει πέρα δώθε. Τη βλέπεις από την πόρτα */
function runnerStep(dt){ const b = bosses.find(b => b.kind==='runner'); if(!b||b.st!=='sleep'||scene) return; if(Math.abs(p.x-b.x)>520) return; b.dir ||= 1; b.x += b.dir*210*QUICK.runner*dt; b.vx = b.dir*210; b.y = b.F; b.floor = true; if(b.x>b.R-20){ b.dir = -1; } if(b.x<b.L+20) b.dir = 1; b.gt = (b.gt||0)-dt; if(b.gt<=0){ b.gt = .06; ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:b.dir,l:.16}); } if(Math.random()<dt*9) sfx('step'+(Math.random()<.5?1:2),{x:b.x,y:b.y,vol:.5,rate:1.3}); }
/* μια γραμμή στο πάτωμα, φθαρμένη από τα βήματά της */
function runnerDraw(vis){ if(!vis(75*TS,92*TS,300)) return; g.fillStyle = '#1b3a58'; for(let x=64*TS;x<86*TS;x+=3) if(hash(x,5)>.25) g.fillRect(x,92*TS+1+(hash(x,6)*2|0),3,1); for(let i=0;i<11;i++) for(const s of [0,1]){ const x = s?87*TS+13:62*TS, h = 3+hash(i,s)*9|0; g.fillStyle = '#0c2036'; g.fillRect(x,(83.5+i*.75)*TS|0,3,h); } lamp(75*TS,86*TS,90,COLD); }
{ const F0 = DIALOG.fani; DIALOG.fani = n => { if(save.linnet&&!save.s_lin&&n){ save.s_lin = true; return ['You’re wearing it like she did. The green.','There were two Linnets. They used to race to the well and back, and one of them always let the other one win.','I never found out which one went first.']; } return F0(n); }; }
/* ============ ΔΡΟΜΟΙ ΠΙΣΩ: όπου κατεβαίνεις χωρίς ικανότητες, ανεβαίνεις κιόλας χωρίς ικανότητες ============ */
/* το πηγάδι ανάμεσα στο Εργοστάσιο και το Αρχείο: πατήματα κάθε 3-4 πλακίδια */
for(const [x,y,w] of [[171,124,3],[183,124,3],[189,124,3],[177,134,3],[174,141,3],[177,148,3],[177,155,3]]) put_(x,y,w,1,2);
/* από το νερό του Βυθού πίσω στο Αρχείο */
put_(103,173,2,1,2); put_(106,170,2,1,2);
/* Αρχείο, ανατολικός γκρεμός: από δεξιά προς τα αριστερά δεν περνούσες με σκέτο Rush */
put_(217,154,3,1,2); put_(204,155,2,1,2);
/* Κάτω Νύχτα: πάνω από την κολόνα γυρνάς και πίσω, όχι μόνο μέσα από την καταδίωξη */
put_(348,178,4,1,2); put_(348,174,4,1,2);
