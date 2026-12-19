const SKR={cs:[[43,112,74,33],[127,121,107,50],[246,102,102,47],[374,122,51,20]],cm:[[39,206,108,57],[169,204,113,62],[303,191,126,76]],cl:[[448,115,186,153],[646,140,183,128]],dr:[[39,546,133,80],[197,543,134,83],[350,550,142,76],[516,557,136,65]],sun:[204,324,87,88],rays:[24,281,163,170],bird:[[657,352,40,32],[712,383,38,27],[723,321,36,32],[777,356,38,28]],bush:[[39,1051,83,65],[135,1046,83,70],[232,1048,90,68]]};
const TRA=[0,1,2,3].map(i=>[Math.round(31+i*97.75),742,98,196]),TRB=[0,1,2,3].map(i=>[447+i*96,742,96,196]);
const WX={storm:[23,105,191,99],rain:[237,104,186,103],thunder:[445,102,186,96],dz2:[164,280,119,100],bolt:[446,280,137,100],rmoon:[30,684,82,84],rstar:[527,694,77,68],rcl:[[23,867,169,75],[219,890,126,53],[360,874,146,72]],ember:[463,1039,65,57]};
const CLD=[[SKR.cl[0],.1,5,0,40],[SKR.cm[1],.22,8,130,24],[SKR.cs[1],.06,11,260,18],[SKR.cm[0],.3,7,60,22],[SKR.cl[1],.16,4,200,38],[SKR.dr[2],.34,9,320,20],[SKR.cs[0],.04,13,90,14]];
EVN[1]={n:'Ливень самородков',d:'Пасмурно, самородки появляются каждые 8 секунд'};
EVN[2]={n:'Кровавая луна',d:'Небо багровое, шанс выпадения рун ×5'};
const hrs=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600};
function nightF(t){if(t>=21||t<=5)return 1;if(t>=19)return (t-19)/2;if(t>=7)return 0;return 1-(t-5)/2}
function mixc(a,b,t){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=p(a),y=p(b);return 'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(',')+')'}
const iw=im=>im.naturalWidth||im.width,ih=im=>im.naturalHeight||im.height;
function spn(r,x,y,h,fl,al,nf){al=al==null?1:al;if(SHT.sky){if(nf<.99)spr('sky',r,x,y,h,fl,al*(1-nf));if(nf>.01&&SHT.skyN)spr('skyN',r,x,y,h,fl,al*nf)}}
let RF={r:-1,s:'',o:-1};
const _act=act;act=async function(a,el){if(a.startsWith('rf:')){const p=a.split(':');RF[p[1]]=p[1]==='s'?p[2]:+p[2];render();return}
if(a==='afkx'){$('afk').style.display='none';sfx('close');return}
return _act(a,el)};
function fmtHMS(s){s=Math.max(0,s|0);return String(s/3600|0).padStart(2,'0')+':'+String((s%3600)/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function afkShow(v,away){const el=$('afk');if(!el)return;const rate=v/away*3600;$('afkv').textContent='+'+fmt(rate);$('afkt').textContent=fmtHMS(away);$('afkm').textContent='+'+fmt(rate/60);$('afkc').textContent='+'+fmt(v);$('afkbar').style.width=Math.min(100,away/144)+'%';el.style.display='flex';sfx('claim')}
function ibox(b,w,h,f){const bw=b[2]-b[0],bh=b[3]-b[1];return `left:${b[0]/w*100}%;top:${b[1]/h*100}%;width:${bw/w*100}%;height:${bh/h*100}%;background:url(${RAW}${f}) ${b[0]/(w-bw)*100}% ${b[1]/(h-bh)*100}%/${w/bw*100}% ${h/bh*100}% no-repeat`}
function imgOk(u){return new Promise(r=>{const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(false);i.src=u})}
const TBX=[[36,16,274,96],[284,20,534,94],[550,20,776,94],[790,20,1054,94]],NVX=[[48,4,238,114],[240,8,452,114],[456,8,632,114],[636,8,848,114],[850,8,1062,114]];
async function patchUI(){const V='',st=document.createElement('style');
st.textContent=`#clk .ic{width:24px;height:24px}.gearimg{width:100%;height:100%;object-fit:contain}.afkc{position:relative;width:100%;max-width:360px;background:linear-gradient(#18285a,#0e1838);border:3px solid #3d5190;border-radius:14px;padding:46px 12px 12px;box-shadow:0 0 0 2px #8a6a2a}.afkbn{position:absolute;top:-18px;left:50%;transform:translateX(-50%);width:78%}.afkx{position:absolute;top:-14px;right:-10px;width:38px}.afkbd{display:flex;align-items:center;gap:8px}.afka{width:38%}.afkr{flex:1;text-align:center}.afkv{font-size:28px;font-weight:900;color:#4ee59a}.afkbarw{height:12px;background:#0006;border:2px solid #3d5190;border-radius:8px;overflow:hidden;margin:8px 0}.afkbarw i{display:block;height:100%;background:linear-gradient(#ffd75a,#e09b00)}.afkl{display:flex;justify-content:space-between;font-size:12px;color:#a9b6e0;border-top:1px solid #3d5190;padding-top:6px}.afkcol{text-align:center;font-size:20px;margin:6px 0}.afkbtn{display:block;width:70%;margin:6px auto}`;document.head.appendChild(st);
for (const [id,file,boxes,width,height] of [
  ['subt','tabs_top.png',TBX,1080,108],
  ['nav','nav_bottom.png',NVX,1084,132]
]){
  if(!await imgOk(RAW+file))continue;
  const bar=$(id);
  bar.style.background=`url(${RAW}${file}) 0 0/100% 100%`;
  bar.classList.add('atlas');
  bar.querySelectorAll('button').forEach((button,i)=>{
    button.setAttribute('aria-label',button.textContent.trim());
    button.style.cssText=ibox(boxes[i],width,height,file);
  });
}
if(await imgOk(RAW+'gear.png'+V)){const g=document.querySelector('.gear');g.innerHTML=`<img class=gearimg src='${RAW}gear.png${V}'>`;g.style.border='0';g.style.background='none';g.style.width='44px';g.style.height='44px'}
if(await imgOk(RAW+'afk_banner.png'+V)){const d=document.createElement('div');d.id='afk';d.className='md';d.style.display='none';d.innerHTML=`<div class=afkc><img class=afkbn src='${RAW}afk_banner.png${V}'><img class=afkx role=button alt="Закрыть" data-a=afkx src='${RAW}afk_x.png${V}'><div class=afkbd><img class=afka src='${RAW}afk_art.png${V}'><div class=afkr><div class=afkv><span id=afkv></span> ${ic('coin')} / ч</div><div class=mu>Пассивный заработок</div></div></div><div class=afkbarw><i id=afkbar></i></div><div class=afkl><span>Время отсутствия: <b id=afkt></b></span><span><b id=afkm></b> / мин</span></div><div class=afkcol>Собрано: <b id=afkc style='color:#ffd75a'></b></div><img class=afkbtn role=button alt="Забрать" data-a=afkx src='${RAW}afk_btn.png${V}'><button class='btn g w' data-a='afk2'>${Ads.browserBonus()?'Удвоить доход':'Ещё ×2 за рекламу'}</button></div>`;document.body.appendChild(d)}
setCel();setInterval(setCel,30000)}
const _bu=buildUI;buildUI=function(){_bu();return patchUI()};
