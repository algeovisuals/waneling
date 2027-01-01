/* ============ ΦΩΣ ΠΟΥ ΤΑ ΚΡΑΤΑΕΙ ΜΑΚΡΙΑ ============ */
/* Παγκάκια και νυχτοπεταλούδες έχουν φως. Τα τέρατα δεν μπαίνουν μέσα του, και κανένα δεν γεννιέται δίπλα. */
const REFR = 7*TS, REFN = 11, REFE = 18;
const refuges = () => [...BENCHES,...MOTHS.map(m => [m.x,m.y])];
const refNear = (x,y,r) => refuges().find(([a,b]) => Math.abs(x-a)<r&&y-b>-11&&y-b<5);
const refOpen = (x,y) => at(x,y)===0, refFloor = (x,y) => at(x,y)===1||at(x,y)===2;
/* μετακινεί όποιο είναι πολύ κοντά, πάνω στο ίδιο έδαφος. Αν δεν χωράει πουθενά, λείπει */
function refugeSpawn(){ const L = refuges(); let gone = 0, moved = 0; const keep = []; for(const f of foes){ const x0 = Math.floor(f.x/TS), y0 = Math.round(f.y/TS), R = refNear(x0,y0,REFN); if(!R){ keep.push(f); continue; } let best = null; const air = FLY.has(f.k), s0 = x0>=R[0]?1:-1;
    for(const s of f.k==='drop'||f.k==='turret'?[]:[s0,-s0]){ let y = y0; for(let i=1;i<34;i++){ const x = x0+s*i; if(air){ if(!refOpen(x,y-1)) break; } else { if(!refOpen(x,y-1)&&refOpen(x,y-2)) y--; else if(refOpen(x,y)&&refFloor(x,y+1)) y++; if(!refFloor(x,y)||!refOpen(x,y-1)||!refOpen(x,y-2)) break; } if(!refNear(x,y,REFN)&&!foes.some(o => o!==f&&Math.abs(o.x/TS-x)<3&&Math.abs(o.y/TS-y)<2)&&!keep.some(o => Math.abs(o.x/TS-x)<3&&Math.abs(o.y/TS-y)<2)){ best = [x,y]; break; } } if(best) break; }
    if(best){ moved++; f.x = f.hx = best[0]*TS+8; f.y = f.hy = best[1]*TS; f.area = areaAt(best[0],best[1]-1); keep.push(f); } else gone++; } foes = keep; return [moved,gone]; }
/* κάθε βήμα: στην άκρη του φωτός γυρίζουν πίσω */
function refugeStep(dt){ if(rush||fight) return; const L = refuges().filter(([x,y]) => Math.abs(x*TS-cam.x)<560&&Math.abs(y*TS-cam.y)<420); if(!L.length) return;
  for(const f of foes){ if(f.dead||f.mini||f.hunt||f.trial||f.mine) continue; for(const [x,y] of L){ const X = x*TS, d = f.x-X, dy = f.y-y*TS; if(Math.abs(d)>=REFR||dy<-8*TS||dy>3*TS) continue; const s = d>=0?1:-1; f.x = Math.abs(d)>REFR-10?X+s*REFR:f.x+s*90*dt; if(f.vx*s<0) f.vx = -f.vx*.5; f.dir = s; } }
  /* κι ό,τι πετάνε σβήνει στην άκρη του */
  shots = shots.filter(q => { if(!L.some(([x,y]) => Math.hypot(q.x-x*TS,q.y-y*TS+16)<5*TS)) return true; bitsAt(q.x,q.y,5,['#ffc84a','#fff0a8'],40,20,1); return false; }); }
