/* ============ ΤΟ ΧΕΡΙ ΠΟΥ ΡΑΒΕΙ: ο κρυφός φύλακας ============ δύο χέρια: 0 βελόνα, 1 ψαλίδι */
CHARMS.k16 = ['Red Thread','It doesn’t snap the first time.'];
ICON.k16 = b => { b.ell(0,0,6,7,'#8a5a3a'); b.rect(-5,-4,11,8,'#d8322f'); for(let i=0;i<4;i++) b.line(-5,-3+i*2,5,-4+i*2,'#ff8a6a'); b.rect(-6,-7,13,3,'#c99a5e'); b.rect(-6,5,13,3,'#c99a5e'); b.line(5,2,9,8,'#d8322f'); };
LORDS.tailor = '“Let someone bring her home.” She meant her daughter. The moon thought she meant the moon. For as long as she sews, someone will get up and go. Only her hands were needed, so only her hands were left.';
Object.assign(BSIZE,{tailor:[34,34]}); BPAL.tailor = ['#f4ecd0','#d8322f','#8f1b2b']; flying.add('tailor');
Object.assign(SHOT,{ rag:()=>sprite('rag'+(Math.floor(t*12)%2),20,18,10,9,b=>{ const f=Math.floor(t*12)%2; b.poly(f?[[-7,-4],[6,-6],[8,3],[1,6],[-6,4]]:[[-6,-6],[7,-3],[6,5],[-2,4],[-8,5]],'#d8322f'); b.line(-4,-2,4,f?-3:0,'#ff8a6a'); for(let i=0;i<4;i++) b.px(-5+i*3,3-(i&1),'#ffc84a'); }), ndl:()=>sprite('ndl',8,30,4,15,b=>{ b.line(0,-11,0,10,'#d9dccb',2); b.px(0,12,'#ffffff'); b.rect(-1,-12,3,3,'#8b8f86'); b.px(0,-11,'#0a0c14'); }) });
const duo = {turn:0,clap:0};
Object.assign(BOSSAI,{
  tailor(b,dt,go,k){
    const o = bosses.find(q => q.def===b.def&&q!==b&&q.st!=='dead'), mid=(b.L+b.R)/2, side=b.i?1:-1; if(!o&&!b.rage){ b.rage=true; b.done=0; go('walk'); shots=[]; sfx('roar',{rate:.6}); quake(10); bitsAt(b.x,b.y-16,40,['#d8322f','#ff8a6a','#ffffff'],220,80,4); }
    const q=(o?.8:.6)*(night()>1?.86:1), hov=(x,y,v)=>{ b.vx=toward(b.vx,Math.max(-v,Math.min(v,(x-b.x)*3)),v*4*dt); b.vy=toward(b.vy,Math.max(-v,Math.min(v,(y-b.y)*3)),v*4*dt); };
    const busy=o&&o.st!=='walk'&&o.st!=='rest', free=()=>{ b.done=0; b.n=0; b.vx=b.vy=0; duo.turn=b.i^1; go('rest'); };
    if(!['stitch','snip','stab'].includes(b.st)) b.dir=facing(b);
    if(b.st==='walk'){ hov(o?mid+side*(90+Math.sin(t*1.1)*34):p.x+Math.sin(t*1.4)*90,b.F-88+Math.sin(t*2+b.i*2)*12,170);
      if(b.tm>.75*q&&!busy&&(!o||duo.turn===b.i)){ b.n=0; b.done=0; if(o&&++duo.clap%4===0&&o.st==='walk'){ for(const h of [b,o]){ h.st='clapA'; h.tm=0; h.done=0; } sfx('charge'); return; } const r=Math.random(); if(b.i) go(r<.5?'open':r<.78?'rags':'pins'); else go(r<.46?'over':r<.8?'line':'pins'); if(b.st==='line'){ b.sx=p.x<mid?-1:1; } } }
    else if(b.st==='rest'){ hov(b.x,b.F-34,130); if(b.tm>1*q) go('walk'); }
    /* βελόνα: καρφώνει από πάνω */
    else if(b.st==='over'){ hov(p.x,b.F-128,360); if(b.tm>.62*q){ b.vx=0; go('stab'); sfx('dash',{rate:.6}); } }
    else if(b.st==='stab'){ if(!b.done){ b.vx=0; b.vy=b.tm<.1?-40:620; if(b.y>=b.F-2){ b.done=1; b.vy=0; quake(7); sfx('slam',{rate:1.5}); fx('slam',b.x,b.F); for(const s of [-1,1]) shots.push({k:'wave',x:b.x+s*14,y:b.F,vx:s*(o?130:165),vy:0,g:0,life:1.7}); b.tm=0; } } else { b.vy=0; if(b.tm>.7*q){ if(!o&&++b.n<3){ const n=b.n; go('over'); b.n=n; b.done=0; b.tm=.2; } else free(); } } }
    /* βελόνα: ράβει κατά μήκος */
    else if(b.st==='line'){ hov(b.sx<0?b.L+20:b.R-20,b.F-20,420); if(b.tm>.8*q){ b.dir=b.sx<0?1:-1; b.y0=b.F-22; go('stitch'); sfx('fslash',{rate:.6}); } }
    else if(b.st==='stitch'){ b.vx=b.dir*(o?250:310); b.vy=0; b.y=b.y0-Math.abs(Math.sin(b.tm*7))*44; ghosts.push({c:null,boss:b,x:b.x,y:b.y,f:1,l:.12}); if(b.tm>.2&&(b.dir>0?b.x>b.R-24:b.x<b.L+24)) free(); }
    /* ψαλίδι */
    else if(b.st==='open'){ hov(p.x-(Math.sign(p.x-b.x)||1)*46,Math.min(b.F-4,p.y+8),o?230:300); if(b.tm>.7*q){ b.vx=b.vy=0; go('snip'); } }
    else if(b.st==='snip'){ if(!b.done&&b.tm>.16){ b.done=1; sfx('slash3',{rate:.6}); sfx('clang',{rate:.7,vol:.6}); quake(4); if(touch([b.dir>0?b.x-4:b.x-60,b.y-32,64,32])) hurt(b.dir); shoot('cres',b.x+b.dir*30,b.y-16,b.dir>0?0:Math.PI,210); } if(b.tm>.16) b.vx=0; if(b.tm>.62*q){ if(!o&&++b.n<2){ const n=b.n; go('open'); b.n=n; b.done=0; b.tm=.25; } else free(); } }
    else if(b.st==='rags'){ hov(mid,b.F-122,200); const N=o?7:11; if(b.tm>.45+b.n*.15&&b.n<N){ b.n++; shoot('rag',b.x,b.y-16,-Math.PI/2+(b.n-(N+1)/2)*.3,150,{g:210}); sfx('page',{gap:.06}); } if(b.tm>.45+N*.15+.5) free(); }
    /* και τα δύο: βροχή από καρφίτσες, με μια κλωστή να δείχνει πού */
    else if(b.st==='pins'){ hov(b.x,b.F-120,80); const N=o?6:9; if(b.tm<.1&&!b.done){ b.done=1; b.at=Array.from({length:N},(_,i)=>i%3===0?p.x+rand(-14,14):rand(b.L+14,b.R-14)); sfx('tick',{rate:1.4}); } if(b.tm>.75+b.n*.12&&b.n<N){ shoot('ndl',b.at[b.n],b.T+14,Math.PI/2,330); b.n++; sfx('ping',{rate:1.6,vol:.35,gap:.05}); } if(b.tm>.75+N*.12+.5) free(); }
    /* παλαμάκι */
    else if(b.st==='clapA'){ hov(side<0?b.L+24:b.R-24,b.F-8,460); if(b.tm>.95*q){ go('clapB'); b.vx=-side*430; b.vy=0; if(b.i) sfx('dash',{rate:.5}); } }
    else if(b.st==='clapB'){ b.vy=0; b.vx=-side*430; if(!o||side*(b.x-mid)<20||b.tm>1.2){ b.vx=0; if(b.i||!o){ quake(11); stop=.06; sfx('slam'); sfx('crash',{gap:0}); fx('slam',mid,b.F); for(let i=0;i<8;i++) shoot('rag',mid,b.F-24,-Math.PI*(i+.5)/8,170,{g:260}); } go('clapC'); } }
    else if(b.st==='clapC'){ b.vx=b.vy=0; if(b.tm>.8*q) free(); }
  }
});
Object.assign(BOSSART,{
  tailor(b,f,t){
    const G='#e8dcc0', D='#a8987a', s=Math.round(Math.sin(t*2.6+f.i*2)), st=f.st, d=f.dir>0?1:-1, X=v=>v*d, fist=st==='clapA'||st==='clapB'||st==='clapC', stab=st==='stab'||st==='over'||st==='rest'||st==='walk'||st==='pins';
    /* μανίκι που χάνεται στο σκοτάδι */
    for(let i=0;i<9;i++){ const w=15-i*.6, y=-34-i*5+s*(1-i/9), x=Math.sin(t*1.7+i*.5)*i*.8; if(i<6||i%2) b.rect(x-w/2-2,y,w+4,5-(i>5?2:0),i%3===1?'#8f1b2b':'#d8322f'); if(i<7) b.rect(x+w/2-2,y+1,2,2,'#ffc84a'); } b.rect(-12,-37+s,25,5,'#f4ecd0'); b.rect(-12,-33+s,25,1,D);
    if(fist){ b.poly([[-9,-32+s],[10,-32+s],[12,-14],[9,-2],[-8,-2],[-11,-14]],G); const sd=f.i?-1:1; for(let i=0;i<4;i++) b.rect(sd>0?9:-14,-29+i*6,6,5,i&1?G:'#f4ecd0'); b.line(-6*sd,-26,-10*sd,-36+s,G,5); return; }
    b.ell(0,-20+s,13,12,G); b.line(-6,-14+s,-2,-26+s,D); b.rect(-3,-22+s,7,6,'#f4ecd0');
    if(!f.i){ /* βελόνα στα δάχτυλα */
      const hor=st==='line'||st==='stitch', a=hor?(d>0?0:Math.PI):Math.PI/2; const gx=hor?X(12):1, gy=hor?-16+s:-8+s; for(let i=0;i<3;i++){ const q=(i-1)*7; b.line(hor?X(8):q,hor?-20+q*.9+s:-14+s,hor?X(17):q*.45+(i-1),hor?-16+q*.35+s:-4+s,i===1?'#f4ecd0':G,4); } b.line(X(-9),-24+s,X(-15),-15+s,G,5); b.line(X(-15),-15+s,X(-9),-8+s,G,4);
      const L=hor?44:30, sx=gx-Math.cos(a)*16, sy=gy-Math.sin(a)*(hor?0:16); b.line(sx,sy,gx+Math.cos(a)*L,gy+Math.sin(a)*Math.min(L,hor?0:16),'#d9dccb',3); b.line(sx,sy-1,gx+Math.cos(a)*(L-6),gy-1+Math.sin(a)*Math.min(L-6,hor?0:12),'#ffffff'); b.rect(sx-1,sy-1,3,3,'#0a0c14');
    } else { /* ψαλίδι */
      const op=st==='open'?.55+Math.sin(t*20)*.04:st==='snip'?(f.tm<.16?.6:.03):.22+Math.sin(t*3)*.06; for(const q of [-1,1]){ const a=q*op, cx=X(15), cy=-16+s; b.line(cx,cy,cx+X(Math.cos(a)*36),cy+Math.sin(a)*36,'#8b8f86',4); b.line(cx,cy-1,cx+X(Math.cos(a)*35),cy-1+Math.sin(a)*35,'#ffffff'); const hx0=cx-X(Math.cos(a)*13), hy=cy-Math.sin(a)*13; b.ell(hx0,hy,6,5,'#8f1b2b'); b.ell(hx0,hy,3,2.4,G); b.line(X(-2),-19+s+q*6,hx0,hy,q>0?'#f4ecd0':G,4); } b.ell(X(15),-16+s,2,2,'#ffc84a'); b.line(X(-9),-24+s,X(-14),-14+s,G,5);
    }
  }
});
/* η κόκκινη κλωστή που ενώνει τα χέρια, και οι κλωστές που δείχνουν πού θα πέσουν οι καρφίτσες */
function threadDraw(){
  const l = bosses.filter(b => b.kind==='tailor'&&b.st!=='dead'); if(!l.length||Math.abs(l[0].x-p.x)>700||Math.abs(l[0].y-p.y)>500) return;
  if(l.length===2){ const [a,b]=l, d=Math.abs(a.x-b.x), sag=Math.max(8,70-d*.18); for(let i=0;i<=60;i++){ const k=i/60; g.fillStyle=i%8<6?'#d8322f':'#ff8a6a'; g.fillRect(Math.round(a.x+(b.x-a.x)*k),Math.round(a.y-14+(b.y-a.y)*k+Math.sin(k*Math.PI)*sag+Math.sin(k*9+t*4)*2),2,1); } }
  for(const b of l) if(b.st==='pins'&&b.at) b.at.forEach((x,i) => { if(i<b.n) return; g.globalAlpha=.35+.35*Math.sin(t*22+i); g.fillStyle='#ff8a6a'; for(let y=b.T;y<b.F;y+=6) g.fillRect(Math.round(x),y,1,4); g.globalAlpha=1; });
}
/* το εργαστήρι: κουκούλες κρεμασμένες στο βάθος, μία για καθέναν πριν από σένα */
STONES.push({x:393,y:219,s:['Measurements: height, small. Shoulders, narrow. Head: never looks back.','In the margin, much older: “for Fay, so I can see her in the dark.”','Pieces made: 112. Returned: none.']});
const hoods0 = hiveDraw;
hiveDraw = function(cx,cy){ hoods0(cx,cy); if(390*TS>cx+VW||432*TS<cx||197*TS>cy+VH||219*TS<cy) return;
  for(let i=0;i<13;i++){ const X=(392.5+i*2.8)*TS, L=36+hash(i,3)*74|0, a=Math.round(Math.sin(t*.9+i*1.3)*2), Y=197*TS+L; g.fillStyle='#46203c'; g.fillRect(X|0,197*TS,1,L); g.globalAlpha=.8; g.drawImage(sprite('hood'+i%3,24,34,12,4,b=>{ const c=['#6a1c2c','#54182a','#7a2230'][i%3], d='#38101c'; b.poly([[-2,0],[4,1],[7,7],[6,12],[9,26],[-9,26],[-6,12],[-6,6]],c); b.ell(2,8,3.6,4,'#0a050c'); b.line(-5,14,-7,25,d); b.line(2,15,2,25,d); b.line(-6,12,6,12,'#a86a2a'); }),Math.round(X)-12+a,Y-4); g.globalAlpha=1; } };
