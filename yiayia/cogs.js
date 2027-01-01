/* ============ ΓΡΑΝΑΖΙΑ ============ τα μεγάλα στο φόντο γυρίζουν αργά και πιάνουν το ένα το άλλο· οι λεπίδες που κόβουν έχουν μέταλλο και βάθος */
/* γρανάζι με n δόντια και k ακτίνες, γυρισμένο κατά ph (0..1 μιας συμμετρίας). R5: πέντε τόνοι, από σκιά σε φως */
const cogArt = (tag,r,n,k,f,N,R5) => plain('cog'+tag+r+'_'+f,r*2+16,r*2+16,r+8,r+8,b => { const rot = f/N*(Math.PI*2/k), T_ = Math.max(4,r*.14), r1 = r*.79, r2 = r*.7, hub = r*.25, put = (x,y,v) => { v = Math.max(0,Math.min(4,v)); const i = v|0; b.px(x,y,R5[Math.min(4,i+(v-i>bay(x+64,y+64)?1:0))]); };
  for(let y=-r-6;y<=r+6;y++) for(let x=-r-6;x<=r+6;x++){ const d = Math.hypot(x,y); if(d>r+T_) continue; const a = Math.atan2(y,x)-rot, L = d?(-x*.6-y*.8)/d:0; 
    /* δόντια: τραπέζια με στρογγυλεμένη ρίζα */
    const c = Math.cos(a*n), w = (d-r)/T_, tooth = c>-.15+Math.max(0,w)*.75; if(d>r&&!tooth) continue;
    if(d>r-1.5){ const s = Math.sin(a*n)*(L>0?1:-1); put(x,y,1.9+L*1.1+(w>.72?.9*Math.max(0,L)+.2:0)-(Math.abs(s)>.82?.7:0)); continue; }
    if(d>r1){ put(x,y,d>r-3?1.2+L*.4:d<r1+1.2?1.1-L*.9:1.9+L*.75); continue; } if(d>r2){ put(x,y,d<r2+1?.5:1.05-L*.35); if(Math.abs(Math.sin(a*k*1.0))<2.2/d&&d>r2+1.6&&d<r1-1) put(x,y,2.6+L*.6); continue; }
    if(d<hub){ put(x,y,d<hub*.34?0:d<hub*.46?.6-L*1.2:d>hub-1.3?2.2+L*1.4:1.7+L*.8); if(d>hub*.6&&d<hub*.8&&Math.abs(Math.sin(a*k*.5))<.24) put(x,y,.4); continue; }
    /* ακτίνες που στενεύουν προς τα έξω */
    const q = Math.abs(Math.sin(a*k*.5))*d*2/k, W = r*.115*(1.5-d/r2*.6); if(q<W){ const e = q/W, side = Math.sin(a*k*.5)*Math.cos(a*k*.5)>0?1:-1, sx = -Math.sin(Math.atan2(y,x))*side*-.6+Math.cos(Math.atan2(y,x))*side*-.8; put(x,y,e<.3?1.05:1.75+(e>.66?sx*.9:0)); } else if(d>r2-1.6) put(x,y,.5-L*.5); else if(d<hub+1.4) put(x,y,.6); }
});
const COGN = 20, COGP = {2:['#0c0707','#160d0d','#22120f','#331b15','#4a281b'],1:['#2c1511','#43211a','#552a1d','#6c3621','#8c4826']};
/* το ζευγάρι: μεγάλο με 12 δόντια, μικρό με 8 που γυρίζει ανάποδα */
function cogsDraw(g,layer,o,Y){ const near2 = layer===2, n = near2?4:6, off = near2?40:0, P = COGP[layer], r = near2?35:27, r_ = near2?21:16, mesh = r+r_+Math.max(4,r*.14)*.55; for(let i=0;i<n;i++){ const x = off+i*BGW/n+hash(i,3+off)*26+(near2?62:46), y = near2?220+hash(i)*60:250, dir = i&1?-1:1, a = calm.matches?0:t*(near2?.16:.12)*dir, A2 = near2?(i&1?-.6:-2.4):(i&1?-.5:-2.7), duo_ = near2?i%2===0:i%3!==1;
    const step = (ang,k) => { const s = Math.PI*2/k; return Math.floor((((ang%s)+s)%s)/s*COGN)%COGN; }; for(let m=-1;m<=Math.ceil(VW/BGW)+1;m++){ const X = Math.round(x+m*BGW-o); if(X<-90||X>VW+90) continue; if(duo_){ /* ώστε τα δόντια του μικρού να πέφτουν στα κενά του μεγάλου */ const b_ = -(a-A2)*12/8+A2+Math.PI+Math.PI/8, bx = Math.round(X+Math.cos(A2)*mesh), by = Math.round(Y+y+Math.sin(A2)*mesh); g.drawImage(cogArt('s'+layer,r_,8,4,step(b_,4),COGN,P),bx-r_-8,by-r_-8); } g.drawImage(cogArt('b'+layer,r,12,6,step(a,6),COGN,P),X-r-8,Math.round(Y+y)-r-8); } } }
/* --- η λεπίδα που κόβει: δόντια με κλίση, βουρτσισμένο ατσάλι, σχισμές, μπρούντζινο κέντρο. Το φως μένει ακίνητο ενώ γυρίζει --- */
const SAWST = ['#20222a','#3c414c','#646b76','#929aa2','#c4cacc','#f4f6ee'], SAWBR = ['#2a140c','#5e2f18','#985326','#cf8440','#f8cc84'];
const sawBlade = f => sprite('blade'+f,44,44,22,22,b => { const rot = f/8*Math.PI/2, S = SAWST.map(K); for(let y=-18;y<=18;y++) for(let x=-18;x<=18;x++){ const d = Math.hypot(x,y), a0 = Math.atan2(y,x), a = a0+rot, u = ((a*12/6.2832)%1+1)%1, R = 12.6+Math.pow(1-u,1.5)*4.6; if(d>R) continue; const L = Math.cos((a0+2.2)*2)*.5+(-x*.5-y*.8)/18, put = v => { v = Math.max(0,Math.min(5,v)); const i = v|0; b.px(x,y,SAWST[Math.min(5,i+(v-i>bay(x+64,y+64)?1:0))]); };
    if(d>12.4){ put(u<.16?5:d>R-1.2?4.4:3.1+L*.6-u*1.1); continue; } if(d>11){ put(1.7+L*.6); continue; }
    if(d>5.2){ const s = ((a*4/6.2832+d*.045)%1+1)%1; if(d>6.6&&d<10&&s<.14){ b.px(x,y,d>9.2||s>.11?'#11131a':'#1c1f28'); continue; } put(2.7+L*1.5+(Math.floor(d*1.4)&1?.18:-.18)+(s>.14&&s<.19?.6:0)); continue; }
    const q = (-x*.6-y*.8)/5, v = d>4.3?1.1+q:d>1.7?2.6+q*1.5:0; b.px(x,y,SAWBR[Math.max(0,Math.min(4,Math.round(v)))]); if(d>2.4&&d<3.8&&Math.abs(Math.sin(a*2))<.3) b.px(x,y,SAWBR[0]); } });
