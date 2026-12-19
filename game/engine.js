const RH=76,SH=150,MAXS=12,BP=.75,MAXLV=30,MAXM=5;
const uuid=()=>{try{return crypto.randomUUID()}catch(e){return String(Math.random()).slice(2)+String(Date.now())}};
const DEF=()=>({c:0,tot:0,all:0,sh:[{l:1,m:1,mg:0,st:0}],el:{l:1,mg:0},wh:{l:1,mg:0},ing:0,pc:0,tc:0,ore:0,upg:0,gc:0,mc:0,pf:0,ms:[],ac:[],bm:1,be:0,fm:1,fe:0,t:Date.now(),name:'',day:'',streak:0,dyn:0,sp:100,up:{},rn:{},eq:{},board:null,myth:[0,0,0,0,0,0],mcd:[0,0,0,0,0,0],mt:{},uq:0,top1:0,topName:'',pot:{},pe:{},bst:{},sell:{sp:[],eq:null,ph:Math.random()*6},pt:0,ptw:0,dk:'',wk:'',dcl:[],wcl:[],th:'twi',vm:.5,vs:.8,mute:0,trk:0,dev:uuid()});
let S;try{S={...DEF(),...JSON.parse(localStorage.getItem('rg_save3')||'{}')}}catch(e){S=DEF()}
try{const id=localStorage.getItem('rg_id');if(id&&id.length>=8)S.dev=id;else localStorage.setItem('rg_id',S.dev)}catch(e){}
ST.forEach(s=>{if(S.up[s[0]]==null)S.up[s[0]]=0});S.sh.forEach(s=>{s.m=Math.min(s.m,MAXM)});
let cv,cx,dpr=window.devicePixelRatio||1,W=360;
let GC={},R={v:0,last:0},E={y:0,d:1,o:0,v:0,w:0},WO=0,WV=0,FT=[],PT=[],acc=0,lastFT=0,CAS=0,SHK=0,FLASH=0,bph=0,lastB=0,CR=[];
const SHT={};
function refresh(){const g={};ST.forEach(s=>{g[s[0]]=(S.up[s[0]]||0)*(s[0]==='afe'?.02:.04)});BST.forEach((b,i)=>{if(S.bst[i])g[b.k]+=b.v});
Object.values(S.eq).concat([S.board]).filter(x=>x!=null).forEach(id=>{const q=rinfo(id);if(q.gs)g[q.gs]+=q.gv});
if(S.uq){const u=S.top1?.7:.3;ST.forEach(s=>{g[s[0]]+=u})}g.ac=1+.01*S.ac.length;GC=g}
const statG=k=>1+GC[k];
const pe=k=>Date.now()<(S.pe[k]||0);
const ev=()=>{const T=10800000,n=Date.now(),o=n%T;return o<1200000?{i:Math.floor(n/T)%4,left:(1200000-o)/1000}:null};
const evi=()=>{const e=ev();return e?e.i:-1};
const mult=()=>{const n=Date.now();return (n<S.be?S.bm:1)*(n<S.fe?S.fm:1)*(1+.12*R.v)*(pe(0)?2:1)*(evi()===0?2:1)*(n<(S.mt.zerk||0)?3:1)};
const lckM=()=>(pe(2)?5:1)*(evi()===2?5:1)*(Date.now()<(S.mt.dark||0)?10:1);
const clkM=()=>(pe(1)?5:1)*(evi()===3?5:1);
const vv=i=>Math.pow(3.2,i);
const sc=i=>capOf(i);
const ecap=()=>(15+10*(S.el.l-1))*(S.el.mg?2:1);
const espd=()=>90*(1+.12*(S.el.l-1))*(S.el.mg?2:1);
const lc=(b,r,l,k)=>Math.ceil(b*Math.pow(r,l-1)*(Math.pow(r,k)-1)/(r-1));
const mxk=(b,r,l)=>Math.max(0,Math.floor(Math.log(S.c*(r-1)/(b*Math.pow(r,l-1))+1)/Math.log(r)));
let mode=1;
const kf=(b,r,l)=>mode==='M'?Math.max(1,mxk(b,r,l)):mode;
const gain=()=>Math.max(0,Math.floor(Math.cbrt(S.tot/2e5)));
const add=x=>{S.c+=x;S.tot+=x;S.all+=x};
function sellQ(){const s=S.sell.sp.find(x=>x.id===S.sell.eq);return s?s.q:0}
function sellRange(){const q=sellQ();return [.1+q*1.4,1.5+q*2]}
function sellM(t){t=t||Date.now();const r=sellRange();return r[0]+(r[1]-r[0])*(.5+.5*Math.sin(t/90000+S.sell.ph+Math.sin(t/37000)*1.7))}
function ips(){let po=0,pv=0;S.sh.forEach((s,i)=>{const p=pr(i);po+=p;pv+=p*vv(i)*stat('mon',i)});if(!po)return 0;const T=2*S.sh.length*RH/espd()+.8;return Math.min(po,ecap()/T,wrate())*(pv/po)*glob()*mult()*sellM()}
// Weight personal bonuses by the shaft's share of production.
function productionBonus(key) {
  let weight=0, total=0;
  S.sh.forEach((_,i)=>{
    const value=pr(i)*vv(i)*stat('mon',i);
    weight+=value;
    total+=value*(stat(key,i)-1);
  });
  return weight ? total/weight : 0;
}
const afkRate=()=>Math.min(1,.5+productionBonus('afe'))*(1+productionBonus('afk'));
function burst(x,y,col,n,sp,life){if(PT.length>420)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.3+Math.random());PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,l:life||.7,t:0,c:col,s:2+Math.random()*2})}}
function stepPT(dt){PT=PT.filter(p=>(p.t+=dt)<p.l);PT.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt})}
function stepCR(dt){const nc=Math.min(1+((S.wh.l/5)|0),4),xa=80,xb=W-104;while(CR.length<nc)CR.push({x:xa+CR.length*14,st:0,t:CR.length*.5,f:0});
CR.forEach((c,k)=>{c.f+=dt;if(c.st===0){c.t-=dt;if(WO>.5&&c.t<=0)c.st=1}else if(c.st===1){c.x+=46*dt;if(c.x>=xb){c.x=xb;c.st=2;c.t=.5;burst(c.x+24,SH-26,'#ffd23f',6,90,.6);sfx('coin')}}else if(c.st===2){c.t-=dt;if(c.t<=0)c.st=3}else{c.x-=46*dt;if(c.x<=xa+k*14){c.x=xa+k*14;c.st=0;c.t=k*.4+.3}}})}
function drops(i,n){const L=stat('lck',i)*lckM();if(Math.random()<n*.002*L)grantRune(i);if(Math.random()<n*Math.pow(10,-13+9*(i/11))*L)grantMyth()}
function grantRune(i){const r=Math.random(),rk=r<.75?0:r<.97?1:2,id=i*3+rk;S.rn[id]=(S.rn[id]||0)+1;msg('Выпала '+rinfo(id).name+'!',true);sfx('rune');burst(W*.5,SH+(i+.5)*RH,RCOL[rk],24,140,1);FLASH=.5;vib([30,40,30])}
function grantMyth(){const k=Math.floor(Math.random()*6);S.myth[k]++;msg('МИФИЧЕСКАЯ РУНА: '+MYTH[k].n+'!',true);sfx('rune');FLASH=1;SHK=12;burst(W*.5,SH+60,MYTH[k].c,60,220,1.4);vib([60,40,60])}
function useMyth(k){const n=Date.now();if(!S.myth[k]||n<S.mcd[k])return sfx('err');S.mcd[k]=n+300000;sfx('rune');FLASH=.7;
if(k===0)S.sh.forEach((s,i)=>{s.st=sc(i)});else if(k===1)add(ips()*600);else if(k===2)S.mt.dark=n+300000;else if(k===3)S.mt.zerk=n+60000;else if(k===4)cascade();else S.mt.auto=n+30000;msg(MYTH[k].n+': применено',true)}
function cascade(){const q=Math.max(ips()*45,100)*(1+productionBonus('cas'));add(q);R.v=0;CAS=1.5;SHK=10;FLASH=.8;FT.push({x:W*.5-40,y:SH-70,t:0,s:'КАСКАД +'+fmt(q),c:'#7fffd4'});burst(W*.5,SH-60,'#ffd23f',50,200,1.2);msg('Каскад резонанса! +'+fmt(q),true);vib([30,50,30]);sfx('cas')}
function onBeat(){const n=Date.now();let first=1;S.sh.forEach((s,i)=>{if(s.st<sc(i)-1){const x=W-56-0,y=SH+i*RH+RH-30;burst(x,y,CL[i%12],3,60,.4);if(first){sfx('hit');first=0}}});if(n<(S.mt.auto||0)){S.pf++;R.v=Math.min(10,R.v+1);R.last=n;if(R.v>=10)cascade()}}
function tapAt(x,y,px,py){const ph=((Date.now()/1000)%BP)/BP,off=Math.min(ph,1-ph)*BP;let tx='',tc;
if(off<.1){S.pf++;R.v=Math.min(10,R.v+1);R.last=Date.now();tx='ИДЕАЛЬНО';tc='#7fffd4';sfx('perfect');if(R.v>=10)cascade()}else if(off<.18){R.last=Date.now();tx='хорошо';tc='#fff';sfx('good')}else sfx('tap');
if(y<SH){if(x>W-110){openM('sell');return}const q=Math.max(1,ips()*.05)*(1+productionBonus('clk'))*clkM();add(q);FT.push({x,y,t:0,s:'+'+fmt(q)})}
else{const i=Math.floor((y-SH)/RH);if(i<S.sh.length){const a=(pr(i)*1.5+1)*stat('yld',i)*stat('clk',i)*clkM();S.sh[i].st=Math.min(sc(i),S.sh[i].st+a);FT.push({x,y,t:0,s:'+'+fmt(a)+' руды'});burst(x,y,CL[i%12],6,90,.5)}else if(i===S.sh.length&&S.sh.length<MAXS){openM('i:ns');return}}
if(tx)FT.push({x:x-24,y:y-18,t:0,s:tx,c:tc});S.tc++;spark(px,py);vib(8)}
function step(dt){const n=S.sh.length,now=Date.now();S.sh.forEach((s,i)=>{s.st=Math.min(sc(i),s.st+pr(i)*dt)});
if(E.w>0)E.w-=dt;else{const ly=E.y;E.y+=E.d*espd()*dt;if(E.d>0&&E.y>=n*RH){E.y=n*RH;E.d=-1;E.w=.3}
else if(E.d<0){for(let i=n-1;i>=0;i--){const yi=(i+1)*RH;if(ly>=yi&&E.y<=yi){const tk=Math.min(S.sh[i].st,ecap()-E.o);if(tk>.5){S.sh[i].st-=tk;E.o+=tk;E.v+=tk*vv(i)*stat('mon',i);drops(i,tk);E.w=.25}}}
if(E.y<=0){E.y=0;WO+=E.o;WV+=E.v;E.o=0;E.v=0;E.d=1;E.w=.3}}}
if(WO>0){const mv=Math.min(WO,wrate()*dt),p=WV/WO;WO-=mv;WV-=mv*p;if(WO<1e-6){WO=0;WV=0}const g=mv*p*glob()*mult()*sellM();add(g);S.ore+=mv;acc+=g}
if(acc>0&&now-lastFT>700){FT.push({x:W-60,y:SH-100,t:0,s:'+'+fmt(acc)});acc=0;lastFT=now}
if(CAS>0)CAS-=dt*1.5;SHK*=.9;FLASH*=.9;stepPT(dt);stepCR(dt)}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function chipD(x,y,txt,col,fs){cx.font='bold '+(fs||11)+'px sans-serif';const w=cx.measureText(txt).width+12,h=(fs||11)+8;cx.fillStyle='rgba(8,14,40,.82)';rr(x,y,w,h,6);cx.fill();cx.strokeStyle=col||'#d9a93a';cx.lineWidth=1.5;cx.stroke();cx.fillStyle='#fff';cx.fillText(txt,x+6,y+h-5);return w}
function spr(sh,r,x,y,h,flip,al){const im=SHT[sh];if(!im)return false;const k=h/r[3],w=r[2]*k;cx.save();if(al!=null)cx.globalAlpha=al;if(flip){cx.translate(x,0);cx.scale(-1,1);cx.drawImage(im,r[0],r[1],r[2],r[3],-w/2,y-h,w,h)}else cx.drawImage(im,r[0],r[1],r[2],r[3],x-w/2,y-h,w,h);cx.restore();return true}
// Frames have different baselines and unequal transparent margins.
const minerFrames=[[76,9,161,193],[302,13,159,186],[551,1,163,197],
                   [816,3,203,196],[1075,36,175,166],[1332,27,165,180]];
function drawMiner(x,fl,i,s,wk,fr,height=54){
  if(!SHT.creww)return;
  const [sx,sy,w,h]=minerFrames[fr];
  const row=[0,206,412,618,823][tierOf(s.l)];
  spr('creww',[sx,sy+row,w,h],x,fl+2,height*h/197);
}
function draw(t){const n=S.sh.length,rows=n+(n<MAXS?1:0),H=SH+rows*RH,ts=t/1000,now=Date.now();W=$('mine').clientWidth||360;
if(cv._h!==H||cv._w!==W){cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';cv._h=H;cv._w=W}
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.save();if(SHK>.3)cx.translate((Math.random()-.5)*SHK,(Math.random()-.5)*SHK);
bph=((now/1000)%BP)/BP;if(bph<lastB)onBeat();lastB=bph;
let g=cx.createLinearGradient(0,0,0,SH);g.addColorStop(0,'#2f6fd0');g.addColorStop(1,'#cfeaff');cx.fillStyle=g;cx.fillRect(-10,-10,W+20,SH+10);
cx.fillStyle='#fff6b0';cx.beginPath();cx.arc(W*.5,38,15,0,7);cx.fill();cx.strokeStyle='rgba(255,246,176,.8)';cx.lineWidth=3;cx.beginPath();cx.arc(W*.5,38,22+Math.sin(ts*2)*2,0,7);cx.stroke();
cx.fillStyle='rgba(255,255,255,.85)';[0,1,2,3].forEach(k=>{const x=((ts*7*(k%3+1)+k*110)%(W+90))-45,y=16+k*14;cx.beginPath();cx.arc(x,y,9,0,7);cx.arc(x+11,y+2,7,0,7);cx.arc(x-9,y+3,6,0,7);cx.fill()});
cx.fillStyle='#4f6fa8';cx.beginPath();cx.moveTo(0,SH-14);cx.lineTo(W*.18,SH-52);cx.lineTo(W*.34,SH-20);cx.lineTo(W*.55,SH-62);cx.lineTo(W*.78,SH-22);cx.lineTo(W,SH-44);cx.lineTo(W,SH);cx.lineTo(0,SH);cx.fill();
cx.fillStyle='#3f9b4a';cx.beginPath();cx.moveTo(0,SH);cx.lineTo(0,SH-22);cx.quadraticCurveTo(W*.3,SH-40,W*.55,SH-18);cx.quadraticCurveTo(W*.8,SH-6,W,SH-24);cx.lineTo(W,SH);cx.fill();cx.fillStyle='#4caf50';cx.fillRect(0,SH-12,W,12);cx.fillStyle='#2e7d32';cx.fillRect(0,SH-12,W,3);
for(let i=0;i<n;i++){const s=S.sh[i],y0=SH+i*RH,fl=y0+RH-8,wk=s.st<sc(i)-1;
let gr=cx.createLinearGradient(0,y0,0,y0+RH);gr.addColorStop(0,'#3a2716');gr.addColorStop(1,'#241709');cx.fillStyle=gr;cx.fillRect(0,y0,W,RH);
cx.fillStyle='rgba(0,0,0,.25)';for(let j=0;j<16;j++)cx.fillRect((i*53+j*97)%W,y0+(i*31+j*53)%RH,4,3);
cx.fillStyle='#6b4423';cx.fillRect(0,y0,W,5);cx.fillRect(0,y0+RH-5,W,5);cx.fillStyle='#8a5a2e';cx.fillRect(0,y0,W,2);
cx.fillStyle='#14100a';cx.fillRect(26,y0,38,RH);cx.strokeStyle='#6d4c2f';cx.lineWidth=2;cx.beginPath();cx.moveTo(31,y0);cx.lineTo(31,y0+RH);cx.moveTo(59,y0);cx.lineTo(59,y0+RH);for(let ry=y0+6;ry<y0+RH;ry+=10){cx.moveTo(8,ry);cx.lineTo(20,ry)}cx.moveTo(10,y0);cx.lineTo(10,y0+RH);cx.moveTo(18,y0);cx.lineTo(18,y0+RH);cx.stroke();
cx.fillStyle='#1c130a';cx.fillRect(66,y0+6,W-68,RH-12);cx.fillStyle='#6b4423';for(let x=110;x<W-30;x+=80){cx.fillRect(x,y0+5,6,RH-10)}
const tf=(Math.floor(ts*5+i)%2)?1:0,tx=[150,W-130];tx.forEach((xx,q)=>{const lg=cx.createRadialGradient(xx,fl-34,2,xx,fl-34,46);lg.addColorStop(0,'rgba(255,190,80,.42)');lg.addColorStop(1,'rgba(255,190,80,0)');cx.fillStyle=lg;cx.fillRect(xx-50,y0,100,RH);spr('light',LIGHT[(tf+q)%2],xx,fl-14,30)});
const f=s.st/sc(i);if(SHT.ores&&f>.02){spr('ores',ORES[i%12],100,fl,12+22*f)}
if(s.mg)spr('crew',CREW[5],72,fl+2,40);
if(f>.02){chipD(76,y0+RH-62-22*f,'x'+fmt(s.st),'#8a6a2a',10)}
const fr=wk?(Math.floor(bph*6)+4)%6:0;for(let k=0;k<s.m;k++){const mx=W-56-k*44;if(SHT.ores)spr('ores',ORES[i%12],mx+27,fl,24);drawMiner(mx,fl,i,s,wk,fr)}
const lab=(i+1)+'. '+NM[i%12]+' ур.'+s.l;const iw=chipD(72,y0+8,'    '+lab,'#d9a93a',11);const im=SHT.ores;if(im)spr('ores',ORES[i%12],86,y0+22,16);
if(!wk){cx.fillStyle='#ffd23f';cx.font='bold 10px sans-serif';cx.fillText('куча полна',72+iw+6,y0+20)}}
if(n<MAXS){const y0=SH+n*RH,cost=120*Math.pow(5,n);cx.fillStyle='#1a1410';cx.fillRect(0,y0,W,RH);cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(0,y0,W,RH);cx.fillStyle='#8a8a9a';rr(W*.5-12,y0+14,24,20,4);cx.fill();cx.strokeStyle='#8a8a9a';cx.lineWidth=3;cx.beginPath();cx.arc(W*.5,y0+14,8,Math.PI,0);cx.stroke();cx.font='bold 12px sans-serif';cx.fillStyle='#cfd6ee';const tt=(n+1)+'. '+NM[n%12]+' — '+fmt(cost)+' монет';cx.fillText(tt,W*.5-cx.measureText(tt).width/2,y0+54)}
if(!spr('sheet',SHR.hf,45,SH-4,128)){cx.strokeStyle='#5d4037';cx.lineWidth=4;cx.beginPath();cx.moveTo(24,SH-12);cx.lineTo(45,SH-62);cx.lineTo(66,SH-12);cx.stroke()}
cx.strokeStyle='#222';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(45,SH-100);cx.lineTo(45,SH+E.y-66);cx.stroke();
if(!spr('sheet',SHR.el,45,SH+E.y-4,62)){cx.fillStyle='#78909c';cx.fillRect(28,SH+E.y-38,34,34)}
const dn=Math.ceil(E.o/ecap()*8);for(let k=0;k<dn;k++){cx.fillStyle=CL[3];cx.fillRect(38+(k%4)*5,SH+E.y-16-((k/4)|0)*6,4,4)}
if(S.el.mg)spr('crew',CREW[6],14,SH-4,34);
if(!spr('sheet',SHR.wh,W-50,SH-4,104)){cx.fillStyle='#8d6e63';cx.fillRect(W-92,SH-52,70,40)}
if(S.wh.mg)spr('crew',CREW[6],W-100,SH-4,34);
const sm=sellM();chipD(W-104,SH-142,'Продажа ×'+sm.toFixed(2)+' ›',sm>=1?'#35d07f':'#ff9a3c',11);
CR.forEach((c,k)=>{const fi=c.st===1||c.st===3?Math.floor(c.f*6)%2:0;spr('crew',CREW[7+fi],c.x,SH-4,36,c.st===3)});
const rx=W*.5,ry=SH-62,fl2=Math.max(0,1-bph*5);cx.fillStyle='rgba(255,200,61,'+(.25+fl2*.5)+')';cx.beginPath();cx.arc(rx,ry,9+fl2*5,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(rx,ry,15,0,7);cx.stroke();cx.strokeStyle='rgba(255,200,61,'+(.3+.7*bph)+')';cx.lineWidth=3;cx.beginPath();cx.arc(rx,ry,15+30*(1-bph),0,7);cx.stroke();
for(let k=0;k<10;k++){cx.fillStyle=k<R.v?'#ffc83d':'rgba(0,0,0,.4)';cx.fillRect(rx-50+k*10,SH-10,7,5)}
if(CAS>0){cx.strokeStyle='rgba(255,255,255,'+Math.min(CAS,1)+')';cx.lineWidth=4;cx.beginPath();cx.arc(rx,ry,(1.5-CAS)*W*.8,0,7);cx.stroke()}
PT.forEach(p=>{cx.globalAlpha=Math.max(0,1-p.t/p.l);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s)});cx.globalAlpha=1;
cx.font='bold 12px sans-serif';FT=FT.filter(f=>f.t<1);FT.forEach(f=>{cx.globalAlpha=1-f.t;cx.fillStyle=f.c||'#ffc83d';cx.strokeStyle='#000';cx.lineWidth=3;cx.strokeText(f.s,f.x,f.y-f.t*30);cx.fillText(f.s,f.x,f.y-f.t*30);f.t+=.017});cx.globalAlpha=1;
if(FLASH>.03){cx.fillStyle='rgba(255,255,255,'+Math.min(FLASH,.6)+')';cx.fillRect(0,0,W,H)}cx.restore()}
