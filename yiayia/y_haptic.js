/* ============ ΔΟΝΗΣΗ ============
   Χειριστήριο: dual-rumble όπου το δίνει ο browser. Android: navigator.vibrate. iPhone: το μικρό «τακ» του διακόπτη (input switch), το μόνο που αφήνει το Safari.
   Κάθε πράγμα έχει δικό του: μπουκιά, γουλιά, προσγείωση, ζημιά, κουτάλα. [δυνατό μοτέρ, αδύναμο μοτέρ, ms, τακ στο κινητό] */
const HAPK = 'yiayia-haptic'; let hapOn = 1, hapEnd = 0, hapPow = 0, tapAt_ = 0; try{ hapOn = localStorage.getItem(HAPK)==='0'?0:1; }catch{}
const hapPhone = matchMedia('(pointer:coarse)').matches, hapSw = $('hsw');
const hapTap = n => { const now = performance.now(); if(!hapPhone||now<tapAt_) return; tapAt_ = now+45; if(navigator.vibrate){ navigator.vibrate(n>2?[28,24,40]:n>1?22:11); return; } for(let i=0;i<Math.min(3,n);i++) i?setTimeout(() => hapSw.click(),i*60):hapSw.click(); };
function haptic(s,w,ms,tap=0){ if(!hapOn||document.hidden) return; const now = performance.now(), pow = s+w; if(now<hapEnd&&pow<hapPow*.9){ return; } hapEnd = now+ms; hapPow = pow; let done = 0; if(padOn) try{ for(const q of navigator.getGamepads?.()||[]){ const v = q&&q.vibrationActuator; if(v&&v.playEffect){ v.playEffect('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:Math.min(1,s),weakMagnitude:Math.min(1,w)})?.catch?.(() => {}); done = 1; } } }catch{} if(tap&&!done) hapTap(tap); }
const HAPS = {nom:[.16,.42,55,1],land:[.14,.1,45,0],dash:[.1,.5,90,1],cling:[0,.3,40,0],wing:[0,.34,80,0],slurp:[.05,.35,260,1],heal:[.25,.6,200,2],charge:[.05,.3,180,0],ignite:[.2,.5,110,1],slam:[.9,.5,190,2],splash:[.35,.5,130,1],ping:[.1,.7,50,1],clank:[.4,.3,80,1],relic:[.2,.5,160,1],quest:[.2,.6,260,2],item:[.2,.6,200,2],equip:[.1,.4,50,1],kill:[.35,.4,90,1],lever:[.5,.3,120,1],gate:[.5,.2,300,0],bossdie:[1,1,700,3],ui:[0,.18,25,1],tab:[0,.22,30,1]};
sfx = (S0 => (n,o={}) => { const h = HAPS[n]; if(h&&(o.vol??1)>.3&&!(o.x!==undefined&&Math.hypot(o.x-p.x,(o.y??p.y)-p.y)>110)) haptic(...h); return S0(n,o); })(sfx);
quake = (Q0 => v => { if(v>=3) haptic(Math.min(1,v*.085),Math.min(1,v*.06),70+v*24,v>6?2:1); return Q0(v); })(quake);
hurt = (H0 => function(...a){ const h = p.hp, r = H0(...a); if(p.hp<h) haptic(1,.85,p.hp<=1?420:240,3); return r; })(hurt);
const hapShow = () => { const i = $('hap').querySelector('i'); i.textContent = hapOn?'On':'Off'; i.className = hapOn?'':'off'; $('hap').setAttribute('aria-pressed',!!hapOn); };
$('hap').onclick = () => { hapOn ^= 1; try{ localStorage.setItem(HAPK,hapOn); }catch{} hapShow(); SND.play('ui'); haptic(.5,.8,160,2); }; hapShow();
/* στα χειριστήρια αφής: ένα «τακ» όταν πατάς κουμπί */
press = (P0 => a => { if(!held[a]&&!padOn&&mode==='play'&&['jump','attack','dash','spark','heal'].includes(a)) haptic(0,.15,20,1); return P0(a); })(press);
