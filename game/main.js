function ldImg(n){return new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=RAW+n+'?v='+Math.floor(Date.now()/3600000)})}
function keyBg(im){const c=document.createElement('canvas'),w=c.width=im.naturalWidth,h=c.height=im.naturalHeight,x=c.getContext('2d');x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,w,h)}catch(e){return c}const a=d.data;if(a[3]<10)return c;
const ok=p=>{const i=p*4,r=a[i],g=a[i+1],b=a[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);return mn>=205&&mx-mn<=10};const seen=new Uint8Array(w*h),st=new Int32Array(w*h);let sp=0;const push=p=>{if(!seen[p]&&ok(p)){seen[p]=1;st[sp++]=p}};
for(let i=0;i<w;i++){push(i);push((h-1)*w+i)}for(let j=0;j<h;j++){push(j*w);push(j*w+w-1)}
while(sp){const p=st[--sp];a[p*4+3]=0;const px=p%w;if(px>0)push(p-1);if(px<w-1)push(p+1);if(p>=w)push(p-w);if(p<w*(h-1))push(p+w)}x.putImageData(d,0,0);return c}
async function loadAssets(){const L=[['sheet','sheet.png'],['crew','crew.png'],['ores','ores.png'],['light','light.png'],['creww','creww.png'],['Runs','Runs.png'],['Runes','Runes.png'],['RunsKnight','RunsKnight.png']];let n=0;
await Promise.all(L.map(async p=>{const im=await ldImg(p[1]);if(im)SHT[p[0]]=keyBg(im);n++;const b=$('boot');if(b)b.textContent='Загрузка картинок '+n+'/'+L.length}))}
function nugget(){const n=document.createElement('button');n.className='nug';n.innerHTML=ic('gem');n.style.left=(5+Math.random()*80)+'%';n.style.top=(25+Math.random()*50)+'%';n.onclick=()=>{n.remove();S.gc++;vib(40);sfx('nug');if(Math.random()<.55){S.fm=7;S.fe=Date.now()+30000;msg('Золотая лихорадка! ×7 на 30 сек',true)}else{const q=Math.max(ips(),1)*900;add(q);msg('Самородок! +'+fmt(q),true)}};$('mw').appendChild(n);setTimeout(()=>n.remove(),9000)}
function nx(){setTimeout(()=>{nugget();nx()},(evi()===1?8:(40+Math.random()*40))*1000)}
function dayKeys(){
  const now=new Date(),day=now.toDateString();
  const monday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+6)%7);
  if(S.dk!==day){S.dk=day;S.pt=0;S.dcl=[]}
  const week=monday.toDateString();
  if(S.wk!==week){
    const jan=new Date(now.getFullYear(),0,1);
    const legacy=now.getFullYear()+'-'+Math.floor(((now-jan)/864e5+jan.getDay())/7);
    if(S.wk!==legacy){S.ptw=0;S.wcl=[]}
    S.wk=week;
  }
  if(S.day!==day){
    const yesterday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1);
    S.streak=S.day===yesterday.toDateString()?Math.min(S.streak+1,7):1;
    S.day=day;
  }
}
let playStart=null;
function countPlayTime(){
  const now=performance.now();
  const day=S.dk,week=S.wk;
  dayKeys();
  if(playStart!==null){
    const elapsed=(now-playStart)/1000;
    if(day===S.dk)S.pt+=elapsed;
    if(week===S.wk)S.ptw+=elapsed;
  }
  playStart=document.hidden?null:now;
}
function canClaim(){const dm=S.pt/60,wm=S.ptw/60;return DAILY.some((r,i)=>dm>=r.m&&!S.dcl.includes(i))||WEEKLY.some((r,i)=>wm>=r.m&&!S.wcl.includes(i))}
async function main(){buildUI();
await loadAssets();await loadCust();refresh();ST.forEach(s=>{if(S.up[s[0]]==null)S.up[s[0]]=0});
while(S.ms.length<3)S.ms.push(newM(S.ms.map(m=>m.k)));
const dt0=Math.min((Date.now()-S.t)/1000,14400);OFF=ips()*dt0*afkRate();if(OFF>1){add(OFF);setTimeout(()=>msg('Пока вас не было: +'+fmt(OFF),true),500)}else OFF=0;
countPlayTime();
dayKeys();setTimeout(Ads.banner,6000);nx();render();loadTop();const b=$('boot');if(b)b.remove();
let last=0;function loop(t){const dt=Math.min((t-last)/1000||0,.05);last=t;if(document.hidden){requestAnimationFrame(loop);return}try{step(dt);drawScene(t)}catch(e){console.error(e);msg('Ошибка отрисовки шахты',false);return}requestAnimationFrame(loop)}requestAnimationFrame(loop);
let cn=0;setInterval(()=>{const d=new Date();$('clk').innerHTML=ic('clock')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');$('cn').innerHTML=ic('coin')+' '+fmt(S.c);$('sn').innerHTML=ic('gem')+' '+S.sp;
const mid=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d;$('gift').innerHTML=ic('gift')+fmtT(mid/1000)+(canClaim()?'<b class=dt>!</b>':'');
$('depth').textContent='Глубина '+S.sh.length+'/'+MAXS;
const lf=Math.max(0,(S.be-Date.now())/1000);$('x2').innerHTML=ic('tv')+' '+(lf>0?'×'+S.bm+' '+fmtT(lf):'×2');
if(R.v>0&&Date.now()-R.last>4000){R.v--;R.last=Date.now()}
countPlayTime();if(document.hidden)return;
if(++cn%10===0){if(cn%600===10)setCel();A.forEach((a,i)=>{if(!S.ac.includes(i)&&a.f()){S.ac.push(i);refresh();msg('Награда: '+a.n,true);PQ.push(['Достижение',esc7(a.n)+' · +1% к доходу']);sfx('claim');vib([20,40,20])}});render();save();if(cn%600===0){sub2();loadTop()}}
if(cn%10===0&&(MD==='sell'||MD==='gift')){const sc2=$('mb').scrollTop;const r=mdContent(MD);$('mb').innerHTML=r[1];$('mb').scrollTop=sc2}},1000/10);
document.addEventListener('visibilitychange',()=>{countPlayTime();if(document.hidden){save();sub2()}else{const dt=Math.min((Date.now()-S.t)/1000,14400);if(dt>10){OFF=ips()*dt*afkRate();add(OFF);msg('Пока вас не было: +'+fmt(OFF),true);save()}}})}
