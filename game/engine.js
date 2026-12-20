const RH=76,SH=150,MAXS=12,BP=.75,MAXLV=30,MAXM=5;
const uuid=()=>{try{return crypto.randomUUID()}catch(e){return String(Math.random()).slice(2)+String(Date.now())}};
const DEF=()=>({c:0,tot:0,all:0,sh:[{l:1,m:1,mg:0,st:0}],el:{l:1,mg:0},wh:{l:1,mg:0},ing:0,pc:0,tc:0,ore:0,upg:0,gc:0,mc:0,pf:0,ms:[],ac:[],bm:1,be:0,fm:1,fe:0,t:Date.now(),name:'',day:'',streak:0,dyn:0,sp:100,up:{},rn:{},eq:{},board:null,myth:[0,0,0,0,0,0],mcd:[0,0,0,0,0,0],mt:{},uq:0,top1:0,topName:'',pot:{},pe:{},bst:{},sell:{sp:[],eq:null,ph:Math.random()*6},pt:0,ptw:0,dk:'',wk:'',dcl:[],wcl:[],th:'twi',vm:.5,vs:.8,mute:0,trk:0,eco:0,vibration:1,rewardNotices:{seen:[],hidden:[]},dev:uuid()});
let S=readProgress();
try{
  const device=localStorage.getItem('rg_id');
  if(device && devicePattern.test(device))S.dev=device;
  else localStorage.setItem('rg_id',S.dev);
}catch{}
ST.forEach(s=>{if(S.up[s[0]]==null)S.up[s[0]]=0});S.sh.forEach(s=>{s.m=Math.min(s.m,MAXM)});
let cv,cx,W=360;
let GC={},R={v:0,last:0,beat:null},E={y:0,d:1,o:0,v:0,w:0},WO=0,WV=0,FT=[],PT=[],acc=0,lastFT=0,CAS=0,SHK=0,FLASH=0,bph=0,lastB=0,CR=[];
const SHT={};
const pe=k=>Date.now()<(S.pe[k]||0);
const ev=(n=Date.now())=>{const T=10800000,o=n%T;return o<1200000?{i:Math.floor(n/T)%4,left:(1200000-o)/1000}:null};
const evi=()=>{const e=ev();return e?e.i:-1};
function mult(time=Date.now(),resonance=R.v){
  return (time<S.be?S.bm:1)*(time<S.fe?S.fm:1)*(1+.12*resonance)*
    (time<S.pe[0]?2:1)*(ev(time)?.i===0?2:1)*(time<S.mt.zerk?3:1);
}
const lckM=()=>(pe(2)?5:1)*(evi()===2?5:1)*(Date.now()<(S.mt.dark||0)?10:1);
const clkM=()=>(pe(1)?5:1)*(evi()===3?5:1);
const vv=i=>Math.pow(3.2,i);
const sc=i=>capOf(i);
const ecap=()=>(15+10*(S.el.l-1))*(S.el.mg?2:1);
const espd=()=>90*(1+.12*(S.el.l-1))*(S.el.mg?2:1);
function lc(b,r,l,k){
  if(k<=0)return 0;
  const first=b*Math.pow(r,l-1);
  const cost=k===1?first:first*(Math.pow(r,k)-1)/(r-1);
  return Math.ceil(cost);
}
function mxk(b,r,l){
  let count=Math.max(0,Math.floor(Math.log1p(S.c*(r-1)/(b*Math.pow(r,l-1)))/Math.log(r)));
  // Verify the logarithmic estimate against the same whole-coin purchase cost.
  if(count&&lc(b,r,l,count)>S.c)count--;
  if(lc(b,r,l,count+1)<=S.c)count++;
  return count;
}
let mode=1;
const kf=(b,r,l)=>mode==='M'?Math.max(1,mxk(b,r,l)):mode;
const add=x=>{S.c+=x;S.tot+=x;S.all+=x};
// Estimate a complete trip. The elevator collects the deepest, most valuable
// ore first, waits only when loading, and cannot empty an oversized pile.
function throughput(boost=pickBoost()){
  const capacity=ecap(),warehouse=wrate(boost);
  const mines=S.sh.map((s,i)=>({rate:pr(i,boost),limit:sc(i),price:vv(i)*stat('mon',i)}));
  const production=mines.reduce((sum,m)=>sum+m.rate,0);
  const travel=2*mines.length*RH/espd()+.6;
  let trip=travel+.25*mines.length,ore=0,value=0;
  for(let pass=0;pass<4;pass++){
    ore=value=0;
    let stops=0;
    for(let i=mines.length-1;i>=0&&ore<capacity;i--){
      const m=mines[i],amount=Math.min(m.limit,m.rate*trip,capacity-ore);
      ore+=amount;
      value+=amount*m.price;
      if(amount>1e-8)stops++;
    }
    const next=travel+.25*stops;
    if(Math.abs(next-trip)<.001||pass===3)break;
    trip=next;
  }
  const delivered=ore/trip, sold=Math.min(delivered,warehouse);
  const base=ore>0?sold*value/ore*glob():0;
  return {production,trip,delivered,warehouse,sold,base,capacity,lift:capacity/trip};
}
function ips(){return throughput().base*mult()*sellM()}
function offlineIncome(start,seconds){
  const end=start+seconds*1000;
  const normal=throughput(1).base,boosted=throughput(2).base,rate=afkRate();
  // Include the exact end of every short-lived effect and the event boundaries.
  const cuts=[S.be,S.fe,S.pe[0],S.mt.zerk,S.mt.sell2,S.mt.pick];
  for(let t=Math.floor(start/10800000)*10800000;t<end;t+=10800000)cuts.push(t,t+1200000);
  const times=cuts.filter(t=>t>start&&t<end).sort((a,b)=>a-b);
  let total=0;
  for(const until of [...times,end]){
    while(start<until){
      const dt=Math.min(10000,until-start),middle=start+dt/2;
      total+=(middle<S.mt.pick?boosted:normal)*mult(middle,0)*sellM(middle)*dt/1000;
      start+=dt;
    }
  }
  return total*rate;
}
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
function burst(x,y,col,n,sp,life){
  const cap=S.eco?60:260;
  n=Math.min(cap-PT.length,S.eco?Math.ceil(n/3):n);
  if(n<=0)return;
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.3+Math.random());PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,l:life||.7,t:0,c:col,s:2+Math.random()*2})}}
function stepPT(dt){PT=PT.filter(p=>(p.t+=dt)<p.l);PT.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt})}
function useMyth(k){const n=Date.now();if(!S.myth[k]||n<S.mcd[k])return sfx('err');S.mcd[k]=n+300000;sfx('rune');FLASH=.7;
if(k===0)S.sh.forEach((s,i)=>{s.st=sc(i)});else if(k===1)add(ips()*600);else if(k===2)S.mt.dark=n+300000;else if(k===3)S.mt.zerk=n+60000;else if(k===4)cascade();else S.mt.auto=n+30000;msg(MYTH[k].n+': применено',true)}
function cascade(){const q=Math.max(ips()*45,100)*(1+productionBonus('cas'));add(q);R.v=0;CAS=1.5;SHK=10;FLASH=.8;FT.push({x:W*.5-40,y:SH-70,t:0,s:'КАСКАД +'+fmt(q),c:'#7fffd4'});burst(W*.5,SH-60,'#ffd23f',50,200,1.2);msg('Каскад резонанса! +'+fmt(q),true);vib([30,50,30]);sfx('cas')}
const beatMs=BP*1000;
function fadeResonance(now){
  // Consume one level per four seconds of inactivity, even after a slow frame.
  const count=Math.floor((now-R.last)/4000);
  if(count<=0||!R.v)return;
  R.v=Math.max(0,R.v-count);
  R.last+=count*4000;
}
function rhythmHit(now,automatic=false){
  fadeResonance(now);
  const beat=Math.round(now/beatMs);
  const offset=Math.abs(now-beat*beatMs);
  if(automatic||now<S.mt.auto||offset<100){
    if(R.beat===beat)return null;
    R.beat=beat;
    R.last=now;
    R.v++;
    S.pf++;
    const combo=R.v;
    sfx('perfect');
    if(combo===10)cascade();
    return {text:'Идеально '+combo+'/10',color:'#7fffd4'};
  }
  const lost=R.v>0;
  R.v=0;
  R.last=now;
  sfx(offset<180?'good':'tap');
  if(lost)return {text:'Серия сброшена',color:'#ffb77d'};
  return offset<180?{text:'Хорошо',color:'#fff'}:null;
}
function onBeat(now){
  // Automatic hits use the same beat index as a finger tap.
  if(now<S.mt.auto)rhythmHit(now,true);
  if(S.sh.some((s,i)=>s.st<sc(i)))sfx('hit');
}
function tapAt(x,y,px,py){
  if(y<SH&&x>W-110)return openM('sell');
  if(y>=SH+S.sh.length*RH){
    if(S.sh.length<MAXS)openM('i:ns');
    return;
  }
  const hit=rhythmHit(Date.now());
if(y<SH){const q=Math.max(1,ips()*.05)*(1+productionBonus('clk'))*clkM();add(q);FT.push({x,y,t:0,s:'+'+fmt(q)})}
else{
  const i=Math.floor((y-SH)/RH),shaft=S.sh[i];
  if(shaft){
    const potential=(pr(i)*1.5+1)*stat('yld',i)*stat('clk',i)*clkM();
    const stored=Math.min(potential,Math.max(0,sc(i)-shaft.st));
    shaft.st+=stored;
    const amount=stored<.01?'<0,01':stored.toLocaleString('ru-RU',{maximumFractionDigits:2});
    FT.push({x,y,t:0,s:stored?'+'+amount+' руды':'Куча полна'});
    if(stored)burst(x,y,CL[i%12],6,90,.5);
  }
}
if(hit)FT.push({x:x-24,y:y-18,t:0,s:hit.text,c:hit.color});
S.tc++;
if(!S.eco)spark(px,py);
vib(8)}
function produceAndSell(dt){
  S.sh.forEach((s,i)=>{s.st=Math.min(sc(i),s.st+pr(i)*dt)});
  if(WO<=0)return;
  const moved=Math.min(WO,wrate()*dt),value=WV*(moved/WO);
  WO-=moved;WV-=value;
  if(WO<1e-8){WO=0;WV=0}
  const revenue=value*glob()*mult()*sellM();
  add(revenue);S.ore+=moved;acc+=revenue;
}
function serviceStop(){
  if(E.y===0){
    WO+=E.o;WV+=E.v;
    E.o=E.v=0;
    E.d=1;E.w=.3;
    return;
  }
  if(E.d===1){E.d=-1;E.w=.3}
  const i=E.y/RH-1;
  const amount=Math.min(S.sh[i].st,ecap()-E.o);
  if(amount<=1e-8)return;
  S.sh[i].st-=amount;
  E.o+=amount;
  E.v+=amount*vv(i)*stat('mon',i);
  E.w+=.25;
  drops(i,amount);
}
function step(dt){
  // Spend the entire frame, including any fraction left after reaching a floor
  // or ending a wait. An exact stop boundary must never load the same ore twice.
  let left=dt;
  while(left>1e-9){
    if(E.w>1e-9){
      const waiting=Math.min(left,E.w);
      produceAndSell(waiting);
      left-=waiting;E.w-=waiting;
      continue;
    }
    E.w=0;
    const speed=espd();
    const target=E.d===1?S.sh.length*RH:Math.max(0,(Math.ceil(E.y/RH)-1)*RH);
    const travel=Math.abs(target-E.y)/speed;
    if(travel>left+1e-9){
      E.y+=E.d*speed*left;produceAndSell(left);
      break;
    }
    produceAndSell(travel);
    E.y=target;left-=travel;
    serviceStop();
  }
  const now=Date.now();
  if(acc>0&&now-lastFT>700){FT.push({x:W-60,y:SH-12,t:0,s:'+'+fmt(acc),sale:true});acc=0;lastFT=now}
  if(CAS>0)CAS-=dt*1.5;
  const fade=Math.pow(.9,dt*60);
  SHK*=fade;FLASH*=fade;
  stepPT(dt);stepCR(dt);
}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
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
