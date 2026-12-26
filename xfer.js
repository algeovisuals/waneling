/* ============ ΜΕΤΑΦΟΡΑ ΠΡΟΟΔΟΥ: η θέση που έχεις διαλέξει γίνεται κωδικός, και ο κωδικός ξαναγίνεται θέση ============ */
const XHEAD = 'WANELING1', xsum = s => { let h = 2166136261; for(let i=0;i<s.length;i++) h = Math.imul(h^s.charCodeAt(i),16777619)>>>0; return h.toString(16).padStart(8,'0'); };
const x64 = a => { let s = ''; for(const v of a) s += String.fromCharCode(v); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const xun = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c => c.charCodeAt(0));
const xpipe = async (a,S) => new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(S)).arrayBuffer());
async function xpack(o){ const s = JSON.stringify(o), a = new TextEncoder().encode(s); let k = 'p', b = a; try{ b = await xpipe(a,new CompressionStream('deflate')); k = 'z'; }catch{} return XHEAD+k+'.'+xsum(s)+'.'+x64(b); }
/* δέχεται μόνο απλά δεδομένα: αριθμούς, ναι/όχι, σύντομες λέξεις */
const xclean = (v,d=0) => { if(v===null||typeof v==='boolean') return v; if(typeof v==='number') return Number.isFinite(v)?v:0; if(typeof v==='string') return /^[\w,.\- ]*$/.test(v)&&v.length<4e5?v:''; if(d>3||typeof v!=='object') return null; if(Array.isArray(v)) return v.slice(0,5000).map(q => xclean(q,d+1)); const o = {}; for(const k of Object.keys(v)) if(/^\w{1,24}$/.test(k)&&k!=='__proto__') o[k] = xclean(v[k],d+1); return o; };
async function xopen(text){ const m = String(text).replace(/\s+/g,'').match(/WANELING1([zp])\.([0-9a-f]{8})\.([\w-]+)/); if(!m) return null;
  try{ let a = xun(m[3]); if(m[1]==='z') a = await xpipe(a,new DecompressionStream('deflate')); const s = new TextDecoder().decode(a); if(xsum(s)!==m[2]) return null; const o = grow(xclean(JSON.parse(s))); return o&&typeof o==='object'&&!Array.isArray(o)&&'dash' in o?o:null; }catch{ return null; } }
const xinfo = o => { const keep = save; save = {...fresh(),...o}; const b = BENCHES[save.bench], s = Math.floor(save.time||0), r = hasSave()?(save.bench===19||save.bench===QBENCH||save.bench===HBED?'Lanternholm':b?AREAS[areaAt(b[0],b[1]-1)]:AREAS[0])+'  '+percent()+'%  '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0'):''; save = keep; return r; };

let xcode = '', xgot = null, xn = 0;
const xsay = s => { $('xmsg').textContent = s; };
function xshow(on){ if(on&&mode!=='menu') return; const e = $('xfer'); if(e.hidden===!on) return; e.hidden = !on; SND.play('ui'); xgot = null; xcode = ''; $('xtext').hidden = true; $('xtext').value = ''; $('xload').hidden = true; if(!on){ document.activeElement?.blur(); return; }
  const v = xinfo(save), n = ++xn; $('xslot').textContent = 'Save '+(SLOT+1); xsay(v||'Empty'); $('xout').disabled = !v; $('xout').textContent = 'Export progress';
  /* ο κωδικός ετοιμάζεται από πριν: το iPhone αφήνει αντιγραφή μόνο τη στιγμή που πατάς */
  if(v) xpack(JSON.parse(localStorage.getItem(KEY)||JSON.stringify(save))).then(c => { if(n===xn) xcode = c; }); }
async function xexport(){ if(!xcode) return; xgot = null; $('xload').hidden = true; const T_ = $('xtext'); T_.hidden = false; T_.readOnly = true; T_.value = xcode; let ok = false; try{ await navigator.clipboard.writeText(xcode); ok = true; }catch{ T_.focus({preventScroll:true}); T_.setSelectionRange(0,xcode.length); try{ ok = document.execCommand('copy'); }catch{} }
  SND.play(ok?'relic':'ui'); $('xout').textContent = ok?'Copied':'Export progress'; xsay(ok?'The code is copied.':'Copy this code.'); }
async function ximport(){ SND.play('ui'); xgot = null; $('xload').hidden = true; $('xout').textContent = 'Export progress'; const T_ = $('xtext'); T_.hidden = false; T_.readOnly = false; T_.value = ''; xsay('Paste the code here.'); let s = ''; try{ s = await navigator.clipboard.readText(); }catch{} if(/WANELING1/.test(s)){ T_.value = s.trim(); xcheck(); } else T_.focus({preventScroll:true}); }
async function xcheck(){ if($('xtext').readOnly) return; const s = $('xtext').value, n = ++xn; $('xload').hidden = true; xgot = null; if(!s.trim()){ xsay('Paste the code here.'); return; } const o = await xopen(s); if(n!==xn) return; const v = o&&xinfo(o); if(!v){ xsay('This code is not whole.'); return; } xgot = o; const old = xinfo(save); xsay(v+(old?'\nIt replaces save '+(SLOT+1)+':  '+old:'')); $('xload').textContent = old?'Replace save '+(SLOT+1):'Load into save '+(SLOT+1); $('xload').hidden = false; }
function xapply(){ const o = xgot; if(!o) return; let ok = true; try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch{ ok = false; } if(!ok){ xsay('There was no room to keep it.'); return; }
  xshow(false); save = {...fresh(),...o}; if(save.wings&&!save.boss) save.wings = false; seen = new Set((save.seen||'').split(',').filter(Boolean).map(Number)); resumeAt = null; const m0 = mt; hoodsCheck(true); home(); mt = Math.max(m0,4); fade = 0; SND.play('quest'); }
$('xbtn').onclick = () => xshow(true); $('xout').onclick = xexport; $('xin').onclick = ximport; $('xload').onclick = xapply; $('xclose').onclick = () => xshow(false); $('xtext').addEventListener('input',xcheck);
$('xfer').addEventListener('keydown',e => { e.stopPropagation(); if(e.key==='Escape') xshow(false); });

/* μετάλλιο: δύο βέλη, ένα που φεύγει κι ένα που έρχεται */
const xArt = R => sprite('btnxfer'+R,R*2+8,R*2+10,R+4,R+4,b => { b.ell(0,2,R,R,'#07060b'); medal(b,R,['#0e2420','#1c4a40','#3f8a74','#c0ffe8'],false,0,GOLDR); const a = (x,s) => { b.rect(x-1,s>0?-6:-3,3,9,'#fff3c0'); b.rect(x+1,s>0?-6:-3,1,9,'#b07a30'); for(let i=0;i<4;i++) b.rect(x-i,s>0?6-i:-6+i,i*2+1,1,'#fff3c0'); }; a(-4,-1); a(4,1); });
function xDraw(r,hot){ const R = Math.min(r.w,r.h)/2-1|0, X = r.x+(r.w>>1), Y = r.y+(r.h>>1)-1; u.drawImage(xArt(R),X-R-4,Y-R-4); }
