function plank(x,y,w,h){cx.fillStyle='#7a4f2a';cx.fillRect(x,y,w,h);cx.fillStyle='#9a6a38';cx.fillRect(x,y,w,2);cx.fillStyle='#4e3118';cx.fillRect(x,y+h-2,w,2);cx.fillStyle='#c9c9d6';for(let xx=x+14;xx<x+w;xx+=40)cx.fillRect(xx,y+Math.floor(h/2)-1,3,3)}
function orePlate(x,y,w,i,s,full){const im=SHT.upn,h=w*UPNR[3]/UPNR[2];if(im)cx.drawImage(im,UPNR[0],UPNR[1],UPNR[2],UPNR[3],x,y,w,h);else{cx.fillStyle='rgba(8,14,40,.85)';rr(x,y,w,h,6);cx.fill()}
const is=w*.193;if(SHT.ores)spr('ores',ORES[i%12],x+w*.049+is/2,y+h*.115+is,is);cx.fillStyle='#fff';cx.font='bold '+Math.round(h*.2)+'px sans-serif';cx.fillText(NM[i%12],x+w*.29,y+h*.28,w*.67);cx.fillStyle=full?'#ff9a3c':'#ffd75a';cx.font='bold '+Math.round(h*.24)+'px sans-serif';cx.fillText('x'+fmt(s.st)+'/'+fmt(capOf(i)),x+w*.29,y+h*.66,w*.67);cx.fillStyle='#cfd6ee';cx.font='bold '+Math.round(h*.15)+'px sans-serif';cx.fillText('ур.'+s.l,x+w*.07,y+h*.88)}
// The steel cage on the sheet has a 10 × 11 window at the gameplay scale.
function liftCargo(base,load,capacity){
  if(load<=0||capacity<=0)return;
  const levels=Math.min(4,Math.ceil(load/capacity*4));
  cx.save();
  cx.beginPath();cx.rect(40,base-25,10,11);cx.clip();
  for(let row=0;row<levels;row++){
    const y=base-17-row*2.6;
    for(let col=0;col<3;col++){
      const x=40+3.4*col+(row%2)*.4;
      cx.fillStyle='#be6d0b';cx.fillRect(x,y,3.1,2.5);
      cx.fillStyle='#ffd252';cx.fillRect(x,y,2.8,1.65);
      cx.fillStyle='#fff0a7';cx.fillRect(x+.4,y,.9,.8);
    }
  }
  cx.restore();
}
// Cache the static timber and the glow once per canvas width and pixel ratio.
let tunnelTexture=null;
function tunnelStrip(ratio){
  const width=Math.ceil(W*ratio),height=Math.ceil(RH*ratio);
  if(tunnelTexture?.width===width && tunnelTexture?.height===height && tunnelTexture.scale===ratio)return tunnelTexture;
  const strip=document.createElement('canvas');
  strip.width=width;strip.height=height;strip.scale=ratio;
  const g=strip.getContext('2d');
  g.scale(width/W,height/RH);
  const {mine_l:left,mine_b:bay,mine_r:right}=SHT;
  const scale=RH/150,lw=left.width*scale,rw=right.width*scale,bw=bay.width*scale;
  g.drawImage(left,0,0,lw,RH);
  for(let x=lw;x<W-rw;x+=bw){
    const w=Math.min(bw,W-rw-x);
    g.drawImage(bay,0,0,w/scale,150,x,0,w,RH);
  }
  g.drawImage(right,W-rw,0,rw,RH);
  const lampX=W-105, lampY=RH-42;
  const glow=g.createRadialGradient(lampX,lampY,2,lampX,lampY,48);
  glow.addColorStop(0,'rgba(255,190,80,.45)');glow.addColorStop(1,'rgba(255,190,80,0)');
  g.fillStyle=glow;g.fillRect(lampX-52,7,104,RH-14);
  tunnelTexture=strip;
  return strip;
}
function drawScene(t,elapsed=1/60){const n=S.sh.length,rows=n+(n<MAXS?1:0),H=SH+rows*RH,ts=t/1000,now=Date.now();const mine=$('mine'),width=mine.clientWidth||360,height=mine.clientHeight||260;
const zoom=Math.max(.58,Math.min(1,height/(height>=246?SH+2*RH:SH+RH)));
W=width/zoom;
const ratio=zoom*Math.min(S.eco?1.25:2.5,window.devicePixelRatio||1);
const top=mine.scrollTop/zoom;
const firstY=Math.max(0,top-RH),lastY=Math.min(H,top+height/zoom+RH);
const surfaceVisible=firstY<SH;
const firstShaft=Math.max(0,Math.floor((firstY-SH)/RH));
const endShaft=Math.min(n,Math.ceil((lastY-SH)/RH));
if(cv._h!==H||cv._w!==W||cv._ratio!==ratio){
  cv.width=Math.ceil(W*ratio);cv.height=Math.ceil(H*ratio);
  cv.style.width=width+'px';cv.style.height=H*zoom+'px';
  cv._h=H;cv._w=W;cv._ratio=ratio;
}
cx.setTransform(ratio,0,0,ratio,0,0);cx.clearRect(0,firstY,W,lastY-firstY);cx.save();if(SHK>.3)cx.translate((Math.random()-.5)*SHK,(Math.random()-.5)*SHK);
bph=(now%beatMs)/beatMs;
const beatChanged=bph<lastB;
if(beatChanged)onBeat(now);
lastB=bph;
if(surfaceVisible){
const hr=hrs(),e=evi(),nf0=nightF(hr),nf=e===2?Math.max(nf0,.85):nf0;
const g=cx.createLinearGradient(0,0,0,SH);g.addColorStop(0,mixc('#1a56c0','#070b25',nf));g.addColorStop(1,mixc('#cfeaff','#1a2a55',nf));cx.fillStyle=g;cx.fillRect(-10,-10,W+20,SH+10);
// A single opaque landscape prevents the other sky bleeding through.
const landscape=nf<.5 ? SHT.bgd||SHT.bgn : SHT.bgn||SHT.bgd;
if(landscape){
  const scale=Math.max(SH/ih(landscape),W/iw(landscape));
  const width=iw(landscape)*scale,height=ih(landscape)*scale;
  cx.drawImage(landscape,(W-width)/2,SH-height,width,height);
}
cx.save();
cx.beginPath();cx.rect(0,0,W,SH);cx.clip();

for(let k=0;k<(S.eco?14:45);k++){const a=nf*(.3+.7*Math.abs(Math.sin(ts*1.4+k)));if(a>.02){cx.fillStyle='rgba(255,255,230,'+a+')';cx.fillRect((k*97)%W,(k*53)%(SH*.55),1.6,1.6)}}


if(e===2)spr('weather',WX.rmoon,W*.5,SH*.3+24,48);
CLD.forEach((c,k)=>{const x=((ts*c[2]+c[3])%(W+200))-100;spn(c[0],x,SH*c[1]+c[4],c[4],false,e===1?.5:.95,nf)});
for(let k=0;k<3;k++){const bx2=((ts*(18+k*5)+k*140)%(W+80))-40,by2=SH*.2+k*14+Math.sin(ts*2+k)*5,fr=Math.floor(ts*7+k)%4;if(nf<.8&&e!==1)spn(SKR.bird[fr],bx2,by2+7,12,false,1-nf,nf)}
if(e===1){[[WX.storm,.06,5,20,34],[WX.thunder,.16,4,200,32],[WX.rain,.1,3.5,330,36]].forEach(c=>{const x=((ts*c[2]+c[3])%(W+220))-110;spr('weather',c[0],x,SH*c[1]+c[4],c[4],false,.95)})}
if(e===2){WX.rcl.forEach((c,k)=>{const x=((ts*(3+k)+k*150)%(W+200))-100;spr('weather',c,x,SH*(.12+k*.1)+26,26,false,.8)});const q=(ts%14)/2.2;if(q<1)spr('weather',WX.rstar,W*(.9-q*.6),SH*(.05+q*.35)+14,28,false,1-q)}
// Draw celestial bodies last inside the clear band between the HUD buttons.
if(e!==2){
  const day=hr>=6&&hr<20;
  const progress=day?(hr-6)/14:(hr>=20?hr-20:hr+4)/10;
  const start=66/zoom+26,finish=W-110/zoom-26;
  const x=start+Math.max(0,finish-start)*progress;
  const y=49-21*Math.sin(Math.PI*progress);
  if(day){
    spr('sky',SKR.rays,x,y+26,52,false,.45);
    spr('sky',SKR.sun,x,y+18,36);
  }else spr('moon',[0,0,128,128],x,y+18,36);
}
cx.restore();
const tw=Math.max(0,1-Math.min(Math.abs(hr-6),Math.abs(hr-20))/1.5)*.5;if(tw>.01){const q=cx.createLinearGradient(0,0,0,SH);q.addColorStop(0,'rgba(120,60,150,'+tw*.5+')');q.addColorStop(1,'rgba(255,130,50,'+tw+')');cx.fillStyle=q;cx.fillRect(0,0,W,SH)}
if(e===1){cx.fillStyle='rgba(60,72,95,.42)';cx.fillRect(0,0,W,SH);for(let xx=-20;xx<W;xx+=100)for(let yy=-((ts*220)%100);yy<SH;yy+=100)spr('weather',WX.dz2,xx+60,yy+100,100,false,.45);const lp=ts%9;if(lp<.25){spr('weather',WX.bolt,W*.32,SH*.62,SH*.6,false,1-lp*3);cx.fillStyle='rgba(255,255,255,'+(.4*(1-lp/.25))+')';cx.fillRect(0,0,W,SH)}}
if(e===2){cx.fillStyle='rgba(140,10,30,.3)';cx.fillRect(0,0,W,SH);for(let k=0;k<14;k++){cx.fillStyle='rgba(255,120,40,.6)';cx.fillRect((k*53+ts*8)%W,SH-((ts*14+k*17)%SH),2,2)}}
[[20,70,0],[46,54,1]].forEach(a=>{const fr=[0,1,2,3,2,1][Math.floor(ts*2.2+a[2])%6];spn(TRA[fr],a[0],SH-4,a[1],false,1,nf)});[[W-20,72,2],[W-46,56,3]].forEach(a=>{const fr=[0,1,2,3,2,1][Math.floor(ts*2.2+a[2])%6];spn(TRB[fr],a[0],SH-4,a[1],false,1,nf)});
[W*.22,W*.4,W*.62,W*.8].forEach((x,k)=>{spn(SKR.bush[Math.floor(ts*2+k)%3],x,SH-2,14,false,1,nf)});
}
const tunnel=SHT.mine_l&&SHT.mine_b&&SHT.mine_r?tunnelStrip(ratio):null;
for(let i=firstShaft;i<endShaft;i++){
const s=S.sh[i],y0=SH+i*RH,fl=y0+RH-8,cap=capOf(i),wk=s.st<cap;
if(tunnel)cx.drawImage(tunnel,0,y0,W,RH);
else{cx.fillStyle='#271d15';cx.fillRect(0,y0,W,RH);plank(0,y0,W,7);plank(0,y0+RH-7,W,7)}
spr('light',LIGHT[(Math.floor(ts*5+i)%2)],W-105,fl-43,18);
const plateWidth=Math.min(116,W*.28);
orePlate(62,y0+3,plateWidth,i,s,!wk);
const start=66+plateWidth,space=(W-start-4)/s.m;
const height=Math.min(53,space*.73);
if(s.mg)spr('crew',CREW[5],80,fl+3,23);
if(SHT.ores&&s.st>0)spr('ores',ORES[i%12],122,fl+2,8+13*s.st/cap);
for(let k=0;k<s.m;k++){
  const x=W-4-(k+.59)*space;
  const frame=wk?(Math.floor(bph*6)+4+k)%6:0;
  // A vein at the pick and the pile by the lift have separate lifetimes.
  const rockX=x+height*.48;
  const rockH=height*(frame===4?.27:.32);
  spr('ores',ORES[i],rockX,fl+3,rockH);
  drawMiner(x,fl,i,s,wk,frame,height);
  if(beatChanged&&wk&&k===0)burst(rockX,fl-3,CL[i],3,55,.32);
}}
if(n<MAXS&&lastY>SH+n*RH){const y0=SH+n*RH,cost=shaftPrice(n);cx.fillStyle='#1a1410';cx.fillRect(0,y0,W,RH);plank(0,y0,W,7);cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(0,y0+7,W,RH-7);cx.fillStyle='#8a8a9a';rr(W*.5-12,y0+20,24,20,4);cx.fill();cx.strokeStyle='#8a8a9a';cx.lineWidth=3;cx.beginPath();cx.arc(W*.5,y0+20,8,Math.PI,0);cx.stroke();cx.font='bold 12px sans-serif';cx.fillStyle='#cfd6ee';const tt=(n+1)+'. '+NM[n%12]+' — '+fmt(cost)+' монет';cx.fillText(tt,W*.5-cx.measureText(tt).width/2,y0+58)}
if(surfaceVisible&&!spr('sheet',SHR.hf,45,SH-4,128)){cx.strokeStyle='#5d4037';cx.lineWidth=4;cx.beginPath();cx.moveTo(24,SH-12);cx.lineTo(45,SH-62);cx.lineTo(66,SH-12);cx.stroke()}
cx.strokeStyle='#222';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(45,SH-100);cx.lineTo(45,SH+E.y-66);cx.stroke();
if(!spr('sheet',SHR.el,45,SH+E.y-4,62)){cx.fillStyle='#78909c';cx.fillRect(28,SH+E.y-38,34,34)}
liftCargo(SH+E.y,E.o,ecap());
if(surfaceVisible){
if(S.el.mg)spr('crew',CREW[6],14,SH-4,34);
if(!spr('sheet',SHR.wh,W-50,SH-4,104)){cx.fillStyle='#8d6e63';cx.fillRect(W-92,SH-52,70,40)}
if(S.wh.mg)spr('crew',CREW[6],W-100,SH-4,34);
const sm=sellM();cx.font='bold 11px sans-serif';const st2='Продажа ×'+sm.toFixed(2)+' ›',sw2=cx.measureText(st2).width+12;cx.fillStyle='rgba(8,14,40,.85)';rr(W-sw2-4,SH-142,sw2,19,6);cx.fill();cx.strokeStyle=sm>=1?'#35d07f':'#ff9a3c';cx.lineWidth=1.5;cx.stroke();cx.fillStyle='#fff';cx.fillText(st2,W-sw2+2,SH-128);
CR.forEach(c=>{
  const moving=c.st===1||c.st===3,fi=moving?Math.floor(c.f*7)%4:0;
  const size=CR.length===1?36:Math.min(25,(W-178)/CR.length*1.38);
  const lane=CR.length>1&&c.lane?size+2:0;
  spr('push',carrierFrames[fi],c.x,SH-4-lane,size,c.st===3);
});
const rx=W*.5,ry=SH-62,fl2=Math.max(0,1-bph*5);cx.fillStyle='rgba(255,200,61,'+(.25+fl2*.5)+')';cx.beginPath();cx.arc(rx,ry,9+fl2*5,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(rx,ry,15,0,7);cx.stroke();cx.strokeStyle='rgba(255,200,61,'+(.3+.7*bph)+')';cx.lineWidth=3;cx.beginPath();cx.arc(rx,ry,15+30*(1-bph),0,7);cx.stroke();
for(let k=0;k<10;k++){cx.fillStyle=k<R.v?'#ffc83d':'rgba(0,0,0,.4)';cx.fillRect(rx-50+k*10,SH-10,7,5)}
if(R.v>0){
  cx.font='bold 11px system-ui';cx.textAlign='center';cx.strokeStyle='#251600';cx.lineWidth=3;
  cx.strokeText(R.v+'/10',rx,ry+30);cx.fillStyle='#ffe484';cx.fillText(R.v+'/10',rx,ry+30);
  cx.textAlign='start';
}
}
if(CAS>0){cx.strokeStyle='rgba(255,255,255,'+Math.min(CAS,1)+')';cx.lineWidth=4;cx.beginPath();cx.arc(W*.5,SH-62,(1.5-CAS)*W*.8,0,7);cx.stroke()}
PT.forEach(p=>{cx.globalAlpha=Math.max(0,1-p.t/p.l);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s)});cx.globalAlpha=1;
cx.font='bold 12px sans-serif';
FT=FT.filter(f=>f.t<1);
for(const f of FT){
  // Keep income below the ×2 control and fit tap labels inside the canvas.
  const labelWidth=cx.measureText(f.s).width;
  const x=Math.max(4,Math.min(f.sale?W-48-labelWidth/2:f.x,W-labelWidth-4));
  const y=Math.max(14,f.y-f.t*(f.sale?18:30));
  cx.globalAlpha=1-f.t;
  cx.fillStyle=f.c||'#ffc83d';cx.strokeStyle='#000';cx.lineWidth=3;
  cx.strokeText(f.s,x,y);cx.fillText(f.s,x,y);
  f.t+=elapsed;
}
cx.globalAlpha=1;
if(FLASH>.03){cx.fillStyle='rgba(255,255,255,'+Math.min(FLASH,.6)+')';cx.fillRect(0,0,W,H)}cx.restore()}
