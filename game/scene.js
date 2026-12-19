function plank(x,y,w,h){cx.fillStyle='#7a4f2a';cx.fillRect(x,y,w,h);cx.fillStyle='#9a6a38';cx.fillRect(x,y,w,2);cx.fillStyle='#4e3118';cx.fillRect(x,y+h-2,w,2);cx.fillStyle='#c9c9d6';for(let xx=x+14;xx<x+w;xx+=40)cx.fillRect(xx,y+Math.floor(h/2)-1,3,3)}
function drawScene(t){const n=S.sh.length,rows=n+(n<MAXS?1:0),H=SH+rows*RH,ts=t/1000,now=Date.now();W=$('mine').clientWidth||360;
if(cv._h!==H||cv._w!==W){cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';cv._h=H;cv._w=W}
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.save();if(SHK>.3)cx.translate((Math.random()-.5)*SHK,(Math.random()-.5)*SHK);
bph=((now/1000)%BP)/BP;if(bph<lastB)onBeat();lastB=bph;
let g=cx.createLinearGradient(0,0,0,SH);g.addColorStop(0,'#1a56c0');g.addColorStop(.55,'#4f9fe8');g.addColorStop(1,'#d3ecff');cx.fillStyle=g;cx.fillRect(-10,-10,W+20,SH+10);
const sx=W*.5,sy=42,pul=Math.sin(ts*2)*2;const sg=cx.createRadialGradient(sx,sy,6,sx,sy,64);sg.addColorStop(0,'rgba(255,240,150,.9)');sg.addColorStop(1,'rgba(255,240,150,0)');cx.fillStyle=sg;cx.fillRect(sx-64,sy-64,128,128);
cx.strokeStyle='#ffd23f';cx.lineWidth=6;cx.beginPath();cx.arc(sx,sy,24+pul*.5,0,7);cx.stroke();cx.strokeStyle='#fff6b0';cx.lineWidth=2;cx.beginPath();cx.arc(sx,sy,24+pul*.5,0,7);cx.stroke();
[0,1,2,3,4].forEach(k=>{const x=((ts*(5+k*2)+k*97)%(W+120))-60,y=10+((k*23)%58);cx.fillStyle='rgba(255,255,255,.93)';[[0,6,36,10],[6,0,22,10],[20,3,24,10]].forEach(r=>cx.fillRect(x+r[0],y+r[1],r[2],r[3]));cx.fillStyle='rgba(165,198,240,.95)';cx.fillRect(x,y+14,36,2)});
for(let k=0;k<3;k++){const bx=((ts*22+k*130)%(W+60))-30,by=44+k*16+Math.sin(ts*3+k)*4,fl=Math.sin(ts*9+k)>0?3:-3;cx.strokeStyle='#1d2540';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(bx-5,by-fl);cx.lineTo(bx,by);cx.lineTo(bx+5,by-fl);cx.stroke()}
cx.fillStyle='#7f9dcf';cx.beginPath();cx.moveTo(0,SH-20);cx.lineTo(W*.12,SH-58);cx.lineTo(W*.26,SH-24);cx.lineTo(W*.42,SH-70);cx.lineTo(W*.6,SH-28);cx.lineTo(W*.78,SH-74);cx.lineTo(W,SH-30);cx.lineTo(W,SH);cx.lineTo(0,SH);cx.fill();
cx.fillStyle='#fff';[[W*.42,SH-70],[W*.78,SH-74],[W*.12,SH-58]].forEach(p=>{cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(p[0]-10,p[1]+13);cx.lineTo(p[0]+10,p[1]+13);cx.fill()});
cx.fillStyle='#5b7ab2';cx.beginPath();cx.moveTo(0,SH-12);cx.lineTo(W*.2,SH-40);cx.lineTo(W*.4,SH-16);cx.lineTo(W*.62,SH-46);cx.lineTo(W*.85,SH-18);cx.lineTo(W,SH-34);cx.lineTo(W,SH);cx.lineTo(0,SH);cx.fill();
const kx=W*.7,kb=SH-46;cx.fillStyle='#8f9ac4';cx.fillRect(kx-14,kb-30,28,30);cx.fillRect(kx-23,kb-22,10,22);cx.fillRect(kx+13,kb-22,10,22);cx.fillStyle='#5b66a0';[[kx,kb-30,9],[kx-18,kb-22,6],[kx+18,kb-22,6]].forEach(p=>{cx.beginPath();cx.moveTo(p[0]-p[2],p[1]);cx.lineTo(p[0],p[1]-15);cx.lineTo(p[0]+p[2],p[1]);cx.fill()});cx.fillStyle='#ffd77a';cx.fillRect(kx-2,kb-18,4,6);
cx.fillStyle='#3f9b4a';cx.beginPath();cx.moveTo(0,SH);cx.lineTo(0,SH-22);cx.quadraticCurveTo(W*.3,SH-38,W*.55,SH-18);cx.quadraticCurveTo(W*.8,SH-6,W,SH-24);cx.lineTo(W,SH);cx.fill();cx.fillStyle='#4caf50';cx.fillRect(0,SH-12,W,12);cx.fillStyle='#2e7d32';cx.fillRect(0,SH-12,W,3);
for(let k=0;k<20;k++){cx.fillStyle=['#ff7aa8','#fff','#ffd23f','#b58cff'][k%4];cx.fillRect((k*53)%W,SH-9-(k*5)%7,3,3)}
cx.fillStyle='#8a5a2e';for(let x=112;x<W-124;x+=22)cx.fillRect(x,SH-27,4,17);cx.fillRect(112,SH-23,W-236,3);cx.fillRect(112,SH-17,W-236,3);
for(let i=0;i<n;i++){const s=S.sh[i],y0=SH+i*RH,fl=y0+RH-8,wk=s.st<sc(i)-1;
const gr=cx.createLinearGradient(0,y0,0,y0+RH);gr.addColorStop(0,'#3b2a1c');gr.addColorStop(1,'#1d130a');cx.fillStyle=gr;cx.fillRect(0,y0,W,RH);
for(let j=0;j<9;j++){const rx=(i*71+j*83)%W,ry=y0+12+((i*37+j*29)%(RH-26)),rw=13+(j*7)%16;cx.fillStyle=j%3?'#2a2a34':'#363642';cx.beginPath();cx.ellipse(rx,ry,rw,rw*.55,0,0,7);cx.fill()}
plank(0,y0,W,7);plank(0,y0+RH-7,W,7);
cx.fillStyle='#14100a';cx.fillRect(26,y0+7,38,RH-14);cx.strokeStyle='#6d4c2f';cx.lineWidth=2;cx.beginPath();cx.moveTo(31,y0+7);cx.lineTo(31,y0+RH-7);cx.moveTo(59,y0+7);cx.lineTo(59,y0+RH-7);cx.stroke();
cx.strokeStyle='#7a4f2a';cx.lineWidth=2;cx.beginPath();cx.moveTo(9,y0+7);cx.lineTo(9,y0+RH-7);cx.moveTo(20,y0+7);cx.lineTo(20,y0+RH-7);for(let ry=y0+12;ry<y0+RH-7;ry+=9){cx.moveTo(9,ry);cx.lineTo(20,ry)}cx.stroke();cx.fillStyle='#ffc83d';cx.save();cx.translate(14.5,y0+RH/2);cx.rotate(.785);cx.fillRect(-4,-4,8,8);cx.restore();
cx.fillStyle='rgba(8,6,4,.78)';cx.fillRect(66,y0+9,W-68,RH-18);cx.fillStyle='#6b4423';for(let x=116;x<W-30;x+=84){cx.fillRect(x,y0+7,7,RH-14);cx.fillStyle='#c9c9d6';cx.fillRect(x+2,y0+RH/2,3,3);cx.fillStyle='#6b4423'}
const tf=(Math.floor(ts*5+i)%2)?1:0,txs=[150,W-130];txs.forEach((xx,q)=>{const lg=cx.createRadialGradient(xx,fl-34,2,xx,fl-34,48);lg.addColorStop(0,'rgba(255,190,80,.45)');lg.addColorStop(1,'rgba(255,190,80,0)');cx.fillStyle=lg;cx.fillRect(xx-52,y0+7,104,RH-14);spr('light',LIGHT[(tf+q)%2],xx,fl-14,30)});
const f=s.st/sc(i);if(SHT.ores&&f>.02)spr('ores',ORES[i%12],100,fl,12+22*f);
if(s.mg)spr('crew',CREW[5],72,fl+2,40);
if(f>.02)chipD(76,y0+RH-64-22*f,'x'+fmt(s.st),'#8a6a2a',10);
const fr=wk?(Math.floor(bph*6)+4)%6:0;for(let k=0;k<s.m;k++){const mx=W-56-k*44;if(SHT.ores)spr('ores',ORES[i%12],mx+27,fl,24);drawMiner(mx,fl,i,s,wk,fr)}
const lab=(i+1)+'. '+NM[i%12]+' ур.'+s.l;const iw=chipD(72,y0+10,'    '+lab,'#d9a93a',11);if(SHT.ores)spr('ores',ORES[i%12],86,y0+25,16);
if(!wk){cx.fillStyle='#ffd23f';cx.font='bold 10px sans-serif';cx.fillText('куча полна',72+iw+6,y0+22)}}
if(n<MAXS){const y0=SH+n*RH,cost=120*Math.pow(5,n);cx.fillStyle='#1a1410';cx.fillRect(0,y0,W,RH);plank(0,y0,W,7);cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(0,y0+7,W,RH-7);cx.fillStyle='#8a8a9a';rr(W*.5-12,y0+20,24,20,4);cx.fill();cx.strokeStyle='#8a8a9a';cx.lineWidth=3;cx.beginPath();cx.arc(W*.5,y0+20,8,Math.PI,0);cx.stroke();cx.font='bold 12px sans-serif';cx.fillStyle='#cfd6ee';const tt=(n+1)+'. '+NM[n%12]+' — '+fmt(cost)+' монет';cx.fillText(tt,W*.5-cx.measureText(tt).width/2,y0+58)}
if(!spr('sheet',SHR.hf,45,SH-4,128)){cx.strokeStyle='#5d4037';cx.lineWidth=4;cx.beginPath();cx.moveTo(24,SH-12);cx.lineTo(45,SH-62);cx.lineTo(66,SH-12);cx.stroke()}
cx.strokeStyle='#222';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(45,SH-100);cx.lineTo(45,SH+E.y-66);cx.stroke();
if(!spr('sheet',SHR.el,45,SH+E.y-4,62)){cx.fillStyle='#78909c';cx.fillRect(28,SH+E.y-38,34,34)}
const dn=Math.ceil(E.o/ecap()*8);for(let k=0;k<dn;k++){cx.fillStyle=CL[3];cx.fillRect(38+(k%4)*5,SH+E.y-16-((k/4)|0)*6,4,4)}
if(S.el.mg)spr('crew',CREW[6],14,SH-4,34);
if(!spr('sheet',SHR.wh,W-50,SH-4,104)){cx.fillStyle='#8d6e63';cx.fillRect(W-92,SH-52,70,40)}
if(S.wh.mg)spr('crew',CREW[6],W-100,SH-4,34);
const sm=sellM();chipD(W-104,SH-142,'Продажа ×'+sm.toFixed(2)+' ›',sm>=1?'#35d07f':'#ff9a3c',11);
CR.forEach(c=>{const fi=c.st===1||c.st===3?Math.floor(c.f*6)%2:0;spr('crew',CREW[7+fi],c.x,SH-4,36,c.st===3)});
const rx=W*.5,ry=SH-62,fl2=Math.max(0,1-bph*5);cx.fillStyle='rgba(255,200,61,'+(.25+fl2*.5)+')';cx.beginPath();cx.arc(rx,ry,9+fl2*5,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(rx,ry,15,0,7);cx.stroke();cx.strokeStyle='rgba(255,200,61,'+(.3+.7*bph)+')';cx.lineWidth=3;cx.beginPath();cx.arc(rx,ry,15+30*(1-bph),0,7);cx.stroke();
for(let k=0;k<10;k++){cx.fillStyle=k<R.v?'#ffc83d':'rgba(0,0,0,.4)';cx.fillRect(rx-50+k*10,SH-10,7,5)}
if(CAS>0){cx.strokeStyle='rgba(255,255,255,'+Math.min(CAS,1)+')';cx.lineWidth=4;cx.beginPath();cx.arc(rx,ry,(1.5-CAS)*W*.8,0,7);cx.stroke()}
PT.forEach(p=>{cx.globalAlpha=Math.max(0,1-p.t/p.l);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s)});cx.globalAlpha=1;
cx.font='bold 12px sans-serif';FT=FT.filter(f=>f.t<1);FT.forEach(f=>{cx.globalAlpha=1-f.t;cx.fillStyle=f.c||'#ffc83d';cx.strokeStyle='#000';cx.lineWidth=3;cx.strokeText(f.s,f.x,f.y-f.t*30);cx.fillText(f.s,f.x,f.y-f.t*30);f.t+=.017});cx.globalAlpha=1;
if(FLASH>.03){cx.fillStyle='rgba(255,255,255,'+Math.min(FLASH,.6)+')';cx.fillRect(0,0,W,H)}cx.restore()}
