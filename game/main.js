function ldImg(n){return new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=RAW+n+'?v='+Math.floor(Date.now()/3600000)})}
function keyBg(im){const c=document.createElement('canvas'),w=c.width=im.naturalWidth,h=c.height=im.naturalHeight,x=c.getContext('2d');x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,w,h)}catch(e){return c}const a=d.data;if(a[3]<10)return c;
const ok=p=>{const i=p*4,r=a[i],g=a[i+1],b=a[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);return mn>=205&&mx-mn<=10};const seen=new Uint8Array(w*h),st=new Int32Array(w*h);let sp=0;const push=p=>{if(!seen[p]&&ok(p)){seen[p]=1;st[sp++]=p}};
for(let i=0;i<w;i++){push(i);push((h-1)*w+i)}for(let j=0;j<h;j++){push(j*w);push(j*w+w-1)}
while(sp){const p=st[--sp];a[p*4+3]=0;const px=p%w;if(px>0)push(p-1);if(px<w-1)push(p+1);if(p>=w)push(p-w);if(p<w*(h-1))push(p+w)}x.putImageData(d,0,0);return c}
async function loadAssets(){const L=[['sheet','sheet.png'],['crew','crew.png'],['ores','ores.png'],['light','light.png'],['creww','creww.png'],['Runs','Runs.png'],['Runes','Runes.png'],['RunsKnight','RunsKnight.png']];let n=0;
await Promise.all(L.map(async p=>{const im=await ldImg(p[1]);if(im)SHT[p[0]]=keyBg(im);n++;const b=$('boot');if(b)b.textContent='Загрузка картинок '+n+'/'+L.length}))}
function nugget(){const n=document.createElement('button');n.className='nug';n.innerHTML=ic('gem');n.style.left=(5+Math.random()*80)+'%';n.style.top=(25+Math.random()*50)+'%';n.onclick=()=>{n.remove();S.gc++;vib(40);sfx('nug');if(Math.random()<.55){S.fm=7;S.fe=Date.now()+30000;msg('Золотая лихорадка! ×7 на 30 сек',true)}else{const q=Math.max(ips(),1)*900;add(q);msg('Самородок! +'+fmt(q),true)}};$('mw').appendChild(n);setTimeout(()=>n.remove(),9000)}
function nx(){setTimeout(()=>{nugget();nx()},(evi()===1?8:(40+Math.random()*40))*1000)}
function dayKeys(){const d=new Date(),dk=d.toDateString(),t=new Date(d.getFullYear(),0,1),wk=d.getFullYear()+'-'+Math.floor(((d-t)/864e5+t.getDay())/7);if(S.dk!==dk){S.dk=dk;S.pt=0;S.dcl=[]}if(S.wk!==wk){S.wk=wk;S.ptw=0;S.wcl=[]}}
function canClaim(){const dm=S.pt/60,wm=S.ptw/60;return DAILY.some((r,i)=>dm>=r.m&&!S.dcl.includes(i))||WEEKLY.some((r,i)=>wm>=r.m&&!S.wcl.includes(i))}
async function main(){buildUI();
await loadAssets();await loadCust();refresh();ST.forEach(s=>{if(S.up[s[0]]==null)S.up[s[0]]=0});
while(S.ms.length<3)S.ms.push(newM(S.ms.map(m=>m.k)));
const dt0=Math.min((Date.now()-S.t)/1000,14400);OFF=ips()*dt0*afkRate();if(OFF>1){add(OFF);setTimeout(()=>msg('Пока вас не было: +'+fmt(OFF),true),500)}else OFF=0;
const td=new Date().toDateString();if(S.day!==td){S.streak=S.day===new Date(Date.now()-864e5).toDateString()?Math.min(S.streak+1,7):1;S.day=td}
dayKeys();Ads.banner();nx();render();loadTop();const b=$('boot');if(b)b.remove();
let last=0;function loop(t){const dt=Math.min((t-last)/1000||0,.05);last=t;try{step(dt);draw(t)}catch(e){window.onerror&&window.onerror(String(e.message||e),'engine.js',0)}requestAnimationFrame(loop)}requestAnimationFrame(loop);
let cn=0;setInterval(()=>{const d=new Date();$('clk').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');$('cn').innerHTML=ic('coin')+' '+fmt(S.c);$('sn').innerHTML=ic('gem')+' '+S.sp;
const nm=Math.floor((Date.now()%86400000));const left=(864e5-((Date.now()-d.getTimezoneOffset()*-60000)%864e5)+0)/1000;$('gt').innerHTML=canClaim()?'<b class=dt>!</b>':'';const mid=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d;$('gift').childNodes.forEach(()=>{});
$('depth').innerHTML='Глубина:<br><b>'+S.sh.length+'/'+MAXS+'</b>';
const lf=Math.max(0,(S.be-Date.now())/1000);$('x2').innerHTML=lf>0?'×'+S.bm+' '+fmtT(lf):'Реклама ×2';
if(R.v>0&&Date.now()-R.last>4000){R.v--;R.last=Date.now()}
if(document.visibilityState==='visible'){S.pt++;S.ptw++;dayKeys()}
if(++cn%10===0){A.forEach((a,i)=>{if(!S.ac.includes(i)&&a.f()){S.ac.push(i);refresh();msg('Награда: '+a.n,true);sfx('claim');vib([20,40,20])}});render();save();if(cn%600===0){sub2();loadTop()}}
if(cn%10===0&&(MD==='sell'||MD==='gift')){const sc2=$('mb').scrollTop;const r=mdContent(MD);$('mb').innerHTML=r[1];$('mb').scrollTop=sc2}},100);
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();sub2()}else{const dt=Math.min((Date.now()-S.t)/1000,14400);if(dt>10){OFF=ips()*dt*afkRate();add(OFF);msg('Пока вас не было: +'+fmt(OFF),true)}}})}
main().catch(e=>{const b=$('boot');if(b){b.style.display='flex';b.textContent='Ошибка запуска: '+(e&&e.message||e)}});
