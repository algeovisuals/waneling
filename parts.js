/* ============ ΚΟΜΜΑΤΙΑ ΦΛΟΓΑΣ: ξεκινάς με 3 ζωές, κάθε 2-3 κομμάτια ανάβουν καινούργια, μέχρι τις 12 ============ */
const PARTS = [2,2,2,3,3,3,3,3,3], HP0 = 3;
const partCount = () => count(HEARTS)+(save.r_kleio?1:0)+(save.cand||0);
function partNow(n=partCount()){ let full = 0; while(full<PARTS.length&&n>=PARTS[full]) n -= PARTS[full++]; return {full,have:full<PARTS.length?n:0,need:PARTS[full]||0}; }
/* η φλόγα που άφησες πίσω σου λείπει, αλλά ποτέ δεν πέφτεις κάτω από τις ζωές που ξεκινάς */
const lostFlame = () => save.ember&&!has('k6')&&partNow().full>0?1:0;
/* μετά από κάθε κομμάτι: αν άναψε καινούργια ζωή, τη γεμίζει */
function partUp(m0){ p.hp = Math.min(maxHp(),p.hp+Math.max(0,maxHp()-m0)); }
/* το κομμάτι στον κόσμο: μια σπίθα μέσα σε μισό δαχτυλίδι */
const flickArt = f => sprite('flick'+f,24,26,12,16,b => { const w = [0,1,0,-1][f]; for(let i=0;i<26;i++){ const a = .5+i/25*2.2; b.px(Math.cos(a)*8,Math.sin(a)*8-1,i%6?'#c9822a':'#ffe08a'); b.px(Math.cos(a)*7,Math.sin(a)*7-1,'#ffc84a'); } b.poly([[w,-9],[3,-4],[4,0],[2,3],[-2,3],[-4,0],[-3,-3]],'#d8322f'); b.poly([[w*.5,-6],[2,-2],[2,1],[0,3],[-2,1],[-2,-2]],'#ff8a3c'); b.rect(-1,-1,2,3,'#fff0a8'); });
/* δαχτυλίδι με τόσα κομμάτια όσα θέλει η επόμενη ζωή· όσα έχεις είναι αναμμένα */
const partArt = (have,need,f=0) => sprite('part'+have+'_'+need+'_'+f,40,40,20,20,b => { b.ell(0,0,15,15,'#07060b'); b.ell(0,0,14,14,'#2a1c22'); for(let y=-14;y<=14;y++) for(let x=-14;x<=14;x++){ const d = Math.hypot(x,y); if(d<9.6||d>13.6) continue; const a = ((Math.atan2(y,x)+1.5708+6.2832)%6.2832)/6.2832*need, i = Math.floor(a), e = Math.min(a-i,1-(a-i)); if(e<.055){ b.px(x,y,'#07060b'); continue; } const on = i<have; b.px(x,y,on?(d>12.4?'#fff0a8':d>11?'#ffc84a':'#e8843a'):(d>12.4?'#5a4650':'#3a2c36')); } b.ell(0,0,9,9,'#07060b'); b.ell(0,0,8,8,'#140c14');
  const q = have/need, H = 4+q*5, W = 2+q*3, w = [0,1,0,-1][f]; if(!have) return; b.poly([[w,-H],[W,-H*.2],[W,3],[W*.5,6],[-W*.5,6],[-W,3],[-W,-H*.1]],'#d8322f'); b.poly([[w*.5,-H*.55],[W*.6,1],[W*.4,5],[-W*.4,5],[-W*.6,1]],'#ff8a3c'); b.rect(-1,2,2,3,'#fff0a8'); });
/* εμφανίζεται για λίγο δίπλα στις ζωές όταν βρίσκεις κομμάτι */
let partSave = null, partN = 0, partT = 0, partOld = null, partSeen = 0;
function partHud(x,y,lx,ly){ const n = partCount(); if(save!==partSave){ partSave = save; partN = n; partT = 0; } if(n>partN){ partOld = partNow(n-1); partT = 3.4; } partN = n; const dt = Math.min(.05,Math.max(0,t-partSeen)); partSeen = t; if(partT<=0) return; partT -= dt; const e = 3.4-partT, c = partOld, lit = e>.45, have = c.have+(lit?1:0), done = have>=c.need; if(!c.need) return;
  const pop = lit&&e<.75?Math.round(Math.sin((e-.45)/.3*3.14)*3):0; u.globalAlpha = Math.max(0,Math.min(1,e*5,partT*2.5)); if(done&&e>1){ const k = Math.min(1,(e-1)/.35); if(k<1){ const X = Math.round(x+(lx-x)*k), Y = Math.round(y+(ly-y)*k-Math.sin(k*3.14)*14); u.drawImage(emberArt(Math.floor(t*14)%4),X-14,Y-20); } else if(e<1.9){ const R = Math.round((e-1.35)*46); u.globalAlpha = Math.max(0,1-(e-1.35)*1.8); u.fillStyle = '#fff0a8'; for(let i=0;i<12;i++){ const a = i*.5236; u.fillRect(Math.round(lx+Math.cos(a)*R),Math.round(ly-4+Math.sin(a)*R),2,2); } } u.globalAlpha = 1; return; }
  u.drawImage(partArt(have,c.need,Math.floor(t*9)%4),x-20,y-20-pop); u.globalAlpha = 1; }
