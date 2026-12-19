const HZ=[0.32,0.37,0.35,0.37,0.39,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.3,0.26,0.17,0.16,0.16,0.21,0.23,0.23,0.12,0.12,0.38,0.4,0.38,0.17,0.11,0.08,0.07,0.06,0.06,0.07,0.07,0.09,0.18,0.29,0.38,0.38,0.35,0.34,0.34,0.36,0.36,0.29,0.29,0.29,0.4,0.4,0.4,0.4,0.36,0.35,0.32,0.28,0.28,0.27,0.23,0.23,0.19,0.15,0.15,0.15];
const SKR={cs:[[43,112,74,33],[127,121,107,50],[246,102,102,47],[374,122,51,20]],cm:[[39,206,108,57],[169,204,113,62],[303,191,126,76]],cl:[[448,115,186,153],[646,140,183,128]],dr:[[39,546,133,80],[197,543,134,83],[350,550,142,76],[516,557,136,65]],sun:[204,324,87,88],rays:[24,281,163,170],bird:[[657,352,40,32],[712,383,38,27],[723,321,36,32],[777,356,38,28]],bush:[[39,1051,83,65],[135,1046,83,70],[232,1048,90,68]]};
const TRA=[0,1,2,3].map(i=>[Math.round(31+i*97.75),742,98,196]),TRB=[0,1,2,3].map(i=>[447+i*96,742,96,196]);
const WX={storm:[23,105,191,99],rain:[237,104,186,103],thunder:[445,102,186,96],dz2:[164,280,119,100],bolt:[446,280,137,100],rmoon:[30,684,82,84],rstar:[527,694,77,68],rcl:[[23,867,169,75],[219,890,126,53],[360,874,146,72]],ember:[463,1039,65,57]};
const CLD=[[SKR.cl[0],.1,5,0,40],[SKR.cm[1],.22,8,130,24],[SKR.cs[1],.06,11,260,18],[SKR.cm[0],.3,7,60,22],[SKR.cl[1],.16,4,200,38],[SKR.dr[2],.34,9,320,20],[SKR.cs[0],.04,13,90,14]];
EVN[1]={n:'\u041b\u0438\u0432\u0435\u043d\u044c \u0441\u0430\u043c\u043e\u0440\u043e\u0434\u043a\u043e\u0432',d:'\u041f\u0430\u0441\u043c\u0443\u0440\u043d\u043e, \u0441\u0430\u043c\u043e\u0440\u043e\u0434\u043a\u0438 \u043f\u043e\u044f\u0432\u043b\u044f\u044e\u0442\u0441\u044f \u043a\u0430\u0436\u0434\u044b\u0435 8 \u0441\u0435\u043a\u0443\u043d\u0434'};
EVN[2]={n:'\u041a\u0440\u043e\u0432\u0430\u0432\u0430\u044f \u043b\u0443\u043d\u0430',d:'\u041d\u0435\u0431\u043e \u0431\u0430\u0433\u0440\u043e\u0432\u043e\u0435, \u0448\u0430\u043d\u0441 \u0432\u044b\u043f\u0430\u0434\u0435\u043d\u0438\u044f \u0440\u0443\u043d \u00d75'};
const hrs=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600};
function nightF(t){if(t>=21||t<=5)return 1;if(t>=19)return (t-19)/2;if(t>=7)return 0;return 1-(t-5)/2}
function mixc(a,b,t){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=p(a),y=p(b);return 'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(',')+')'}
const iw=im=>im.naturalWidth||im.width,ih=im=>im.naturalHeight||im.height;
function spn(r,x,y,h,fl,al,nf){al=al==null?1:al;if(SHT.sky){if(nf<.99)spr('sky',r,x,y,h,fl,al*(1-nf));if(nf>.01&&SHT.skyN)spr('skyN',r,x,y,h,fl,al*nf)}}
async function loadAssets(){const L=[['sheet','sheet.png',1],['crew','crew.png',1],['ores','ores.png',1],['light','light.png',1],['creww','creww.png',1],['Runs','Runs.png',1],['Runes','Runes.png',1],['RunsKnight','RunsKnight.png',1],['sky','sky.png',0],['weather','weather.png',0],['push','push.png',0],['moon','moon.png',0],['bgd','bg_day.jpg',0],['bgn','bg_night.jpg',0],['mine_l','mine_left.png',0],['mine_b','mine_bay.png',0],['mine_r','mine_right.png',0]];let n=0;
await Promise.all(L.map(async p=>{const im=await ldImg(p[1]);if(im)SHT[p[0]]=p[2]?keyBg(im):im;n++;const b=$('boot');if(b)b.textContent='\u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430 \u043a\u0430\u0440\u0442\u0438\u043d\u043e\u043a '+n+'/'+L.length}));
if(SHT.sky){const c=document.createElement('canvas');c.width=iw(SHT.sky);c.height=ih(SHT.sky);const x=c.getContext('2d');x.drawImage(SHT.sky,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(18,28,80,.6)';x.fillRect(0,0,c.width,c.height);SHT.skyN=c}}
function refresh(){const g={};ST.forEach(s=>{g[s[0]]=(S.up[s[0]]||0)*(s[0]==='afe'?.02:.04)});BST.forEach((b,i)=>{if(S.bst[i])g[b.k]+=b.v});
Object.values(S.eq).concat([S.board]).filter(x=>x!=null).forEach(id=>{const q=rinfo(id);if(q.gs)g[q.gs]+=q.gv});
if(S.uq){const u=S.top1?.7:.3;ST.forEach(s=>{g[s[0]]+=u})}g.ac=(1+.01*S.ac.length)*.25;GC=g}
function drops(i,n){const L=stat('lck',i)*lckM();if(Math.random()<n*.0004*L)grantRune(i);if(Math.random()<n*Math.pow(10,-13+9*(i/11))*L)grantMyth()}
let RF={r:-1,s:'',o:-1};
function chips(key,items,cur){return '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0">'+items.map(it=>`<button class='btn ${String(cur)===String(it[0])?'p':''}' style='padding:4px 8px;font-size:11px' data-a='rf:${key}:${it[0]}'>${it[1]}</button>`).join('')+'</div>'}
function vRunes(){const eqc={};Object.values(S.eq).concat([S.board]).filter(x=>x!=null).forEach(id=>{eqc[id]=(eqc[id]||0)+1});
let h=`<div class='row v'><b>\u0420\u0443\u043d\u044b</b>${btn('info:run','!',0,'i')}<small>\u0412\u044b\u043f\u0430\u0434\u0430\u044e\u0442 \u043f\u0440\u0438 \u0434\u043e\u0431\u044b\u0447\u0435 \u0440\u0443\u0434\u044b. \u041d\u0430\u0434\u0435\u0432\u0430\u0439\u0442\u0435 \u043d\u0430 \u0448\u0430\u0445\u0442\u044b \u0438 \u043d\u0430 \u0414\u043e\u0441\u043a\u0443 \u0423\u0434\u0430\u0447\u0438 (\u043a\u043d\u043e\u043f\u043a\u0430 \u00ab\u0420\u0443\u043d\u0430\u00bb \u0432 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430\u0445 \u043d\u0430 \u0432\u043a\u043b\u0430\u0434\u043a\u0435 \u0428\u0430\u0445\u0442\u0430).</small></div>`;
h+=`<div class='row v'><b>\u041c\u0438\u0444\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u0440\u0443\u043d\u044b</b><small>\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0435 \u0443\u043c\u0435\u043d\u0438\u044f, \u043f\u0435\u0440\u0435\u0437\u0430\u0440\u044f\u0434\u043a\u0430 5 \u043c\u0438\u043d\u0443\u0442</small><div class=grid style='margin-top:6px'>${MYTH.map((m,k)=>{const cdn=Math.max(0,(S.mcd[k]-Date.now())/1000);return `<div class=tile><img src='${mythImg(k)}'><div style='color:${m.c}'><b>${m.n}</b></div><div>x${S.myth[k]}</div>${btn('my:'+k,cdn>0?fmtT(cdn):'\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c',!S.myth[k]||cdn>0,'p w')}</div>`}).join('')}</div></div>`;
h+=`<div class='row'><div class=ci><img src='${uniqImg()}'></div><div class=cb><b>\u0420\u0443\u043d\u0430 ${S.topName||'\u041b\u0438\u0434\u0435\u0440\u0430'}</b><small>${S.uq?(S.top1?'\u0412\u044b \u21161: +70% \u043a\u043e \u0432\u0441\u0435\u043c\u0443':'+30% \u043a\u043e \u0432\u0441\u0435\u043c\u0443'):'\u041d\u0435 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0430. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u0434 RUNE \u0432 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u0445.'}</small></div></div>`;
h+=`<div class='row v'><b>\u0424\u0438\u043b\u044c\u0442\u0440</b><small>\u0420\u0430\u043d\u0433</small>${chips('r',[[-1,'\u0412\u0441\u0435'],[0,'\u041c\u0430\u0433.'],[1,'\u0420\u0435\u0434\u043a.'],[2,'\u041b\u0435\u0433.']],RF.r)}<small>\u042d\u0444\u0444\u0435\u043a\u0442</small>${chips('s',[['','\u0412\u0441\u0435']].concat(ST),RF.s)}<small>\u0420\u0443\u0434\u0430</small>${chips('o',[[-1,'\u0412\u0441\u0435']].concat(NM.map((n,i)=>[i,n])),RF.o)}</div>`;
let ids=Object.keys(S.rn).map(Number).filter(id=>S.rn[id]>0).sort((a,b)=>b-a);const tot=ids.length;
ids=ids.filter(id=>{const q=rinfo(id);return (RF.r<0||q.r===RF.r)&&(RF.o<0||q.o===RF.o)&&(!RF.s||q.ps===RF.s||q.gs===RF.s)});
if(!tot)h+=`<div class='row v'><b>\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c</b><small>\u041f\u043e\u043a\u0430 \u043f\u0443\u0441\u0442\u043e \u2014 \u0434\u043e\u0431\u044b\u0432\u0430\u0439\u0442\u0435 \u0440\u0443\u0434\u0443</small></div>`;
else if(!ids.length)h+=`<div class='row v'><b>\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e</b><small>\u0421\u043c\u0435\u043d\u0438\u0442\u0435 \u0444\u0438\u043b\u044c\u0442\u0440</small></div>`;
[2,1,0].forEach(rk=>{const L=ids.filter(id=>id%3===rk);if(!L.length)return;h+=`<div class='row v'><b style='color:${RCOL[rk]}'>${RANKS[rk]} (${L.length})</b><div class=grid style='margin-top:6px'>${L.map(id=>{const q=rinfo(id);return `<div class=tile data-a='ri:${id}'><img src='${runeImg(id)}'><div>${NM[q.o]} x${S.rn[id]-(eqc[id]||0)}</div><div class=mu>+${Math.round(q.pv*100)}% ${STN[q.ps]}</div></div>`}).join('')}</div></div>`});return h}
const _act=act;act=async function(a,el){if(a.startsWith('rf:')){const p=a.split(':');RF[p[1]]=p[1]==='s'?p[2]:+p[2];render();return}
if(a==='afkx'){$('afk').style.display='none';sfx('close');return}
if(a==='afk2'){$('afk').style.display='none';add(OFF);OFF=0;if(await Ads.rewarded())msg('\u041d\u0430\u0433\u0440\u0430\u0434\u0430 \u0443\u0434\u0432\u043e\u0435\u043d\u0430!',true);return}
return _act(a,el)};
function fmtHMS(s){s=Math.max(0,s|0);return String(s/3600|0).padStart(2,'0')+':'+String((s%3600)/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function afkShow(v){const el=$('afk');if(!el)return;const away=Math.min((Date.now()-S.t)/1000,14400),rate=ips()*afkRate()*3600;$('afkv').textContent='+'+fmt(rate);$('afkt').textContent=fmtHMS(away);$('afkm').textContent='+'+fmt(rate/60);$('afkc').textContent='+'+fmt(v);$('afkbar').style.width=Math.min(100,away/144)+'%';el.style.display='flex';sfx('claim')}
const _msg=msg;msg=function(t,ok){if(t&&String(t).indexOf('\u041f\u043e\u043a\u0430 \u0432\u0430\u0441 \u043d\u0435 \u0431\u044b\u043b\u043e')===0&&$('afk')){afkShow(OFF);return}_msg(t,ok)};
function ibox(b,w,h,f){const bw=b[2]-b[0],bh=b[3]-b[1];return `left:${b[0]/w*100}%;top:${b[1]/h*100}%;width:${bw/w*100}%;height:${bh/h*100}%;background:url(${RAW}${f}) ${b[0]/(w-bw)*100}% ${b[1]/(h-bh)*100}%/${w/bw*100}% ${h/bh*100}% no-repeat`}
function imgOk(u){return new Promise(r=>{const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(false);i.src=u})}
const TBX=[[36,16,274,96],[284,20,534,94],[550,20,776,94],[790,20,1054,94]],NVX=[[48,4,238,114],[240,8,452,114],[456,8,632,114],[636,8,848,114],[850,8,1062,114]];
function setCel(){const s=document.getElementById('i-clock');if(!s)return;const t=hrs(),night=t>=20||t<6;if(night&&SHT.moon){s.setAttribute('viewBox','0 0 128 128');s.innerHTML=`<image href='${RAW}moon.png' width=128 height=128 />`}else if(SHT.sky){s.setAttribute('viewBox','204 324 87 88');s.innerHTML=`<image href='${RAW}sky.png' width=864 height=1152 />`}}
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
if(await imgOk(RAW+'afk_banner.png'+V)){const d=document.createElement('div');d.id='afk';d.className='md';d.style.display='none';d.innerHTML=`<div class=afkc><img class=afkbn src='${RAW}afk_banner.png${V}'><img class=afkx data-a=afkx src='${RAW}afk_x.png${V}'><div class=afkbd><img class=afka src='${RAW}afk_art.png${V}'><div class=afkr><div class=afkv><span id=afkv></span> ${ic('coin')} / \u0447</div><div class=mu>\u041f\u0430\u0441\u0441\u0438\u0432\u043d\u044b\u0439 \u0437\u0430\u0440\u0430\u0431\u043e\u0442\u043e\u043a</div></div></div><div class=afkbarw><i id=afkbar></i></div><div class=afkl><span>\u0412\u0440\u0435\u043c\u044f \u043e\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u044f: <b id=afkt></b></span><span><b id=afkm></b> / \u043c\u0438\u043d</span></div><div class=afkcol>\u0421\u043e\u0431\u0440\u0430\u043d\u043e: <b id=afkc style='color:#ffd75a'></b></div><img class=afkbtn data-a=afkx src='${RAW}afk_btn.png${V}'><button class='btn g w' data-a='afk2'>${Ads.browserBonus()?'Удвоить доход':'Ещё ×2 за рекламу'}</button></div>`;document.body.appendChild(d)}
setCel();setInterval(setCel,30000)}
const _bu=buildUI;buildUI=function(){_bu();setTimeout(patchUI,0)};
function drawScene(t){const n=S.sh.length,rows=n+(n<MAXS?1:0),H=SH+rows*RH,ts=t/1000,now=Date.now();W=$('mine').clientWidth||360;
if(cv._h!==H||cv._w!==W){cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';cv._h=H;cv._w=W}
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.save();if(SHK>.3)cx.translate((Math.random()-.5)*SHK,(Math.random()-.5)*SHK);
bph=((now/1000)%BP)/BP;if(bph<lastB)onBeat();lastB=bph;
const hr=hrs(),e=evi(),nf0=nightF(hr),nf=e===2?Math.max(nf0,.85):nf0;
const g=cx.createLinearGradient(0,0,0,SH);g.addColorStop(0,mixc('#1a56c0','#070b25',nf));g.addColorStop(1,mixc('#cfeaff','#1a2a55',nf));cx.fillStyle=g;cx.fillRect(-10,-10,W+20,SH+10);
const bd=SHT.bgd,bn=SHT.bgn;let bx=0,by=0,bw=W,bh=SH;
cx.save();
if(bd){const s=Math.max(SH/ih(bd),W/iw(bd));bw=iw(bd)*s;bh=ih(bd)*s;bx=(bw-W)/2;by=SH-bh;cx.drawImage(bd,-bx,by,bw,bh);if(bn&&nf>.01){cx.globalAlpha=nf;cx.drawImage(bn,-bx,by,bw,bh);cx.globalAlpha=1}
cx.beginPath();cx.moveTo(-20,-20);cx.lineTo(W+20,-20);const yy=k=>by+HZ[k]*bh,xx=k=>k/63*bw-bx;cx.lineTo(W+20,yy(63));for(let k=63;k>=0;k--)cx.lineTo(xx(k),yy(k));cx.lineTo(-20,yy(0));cx.closePath();cx.clip()}
for(let k=0;k<45;k++){const a=nf*(.3+.7*Math.abs(Math.sin(ts*1.4+k)));if(a>.02){cx.fillStyle='rgba(255,255,230,'+a+')';cx.fillRect((k*97)%W,(k*53)%(SH*.55),1.6,1.6)}}
if(hr>=6&&hr<=20&&e!==2){const p=(hr-6)/14,sx=W*(.06+.88*p),sy=SH*(.52-.44*Math.sin(Math.PI*p));cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.55*(1-nf);spr('sky',SKR.rays,sx,sy+50,100);cx.restore();spn(SKR.sun,sx,sy+19,38,false,1,nf)}
if((hr>=20||hr<6)&&e!==2&&SHT.moon){const p=(hr>=20?hr-20:hr+4)/10,mx=W*(.06+.88*p),my=SH*(.52-.44*Math.sin(Math.PI*p));spr('moon',[0,0,128,128],mx,my+19,38,false,nf)}
if(e===2)spr('weather',WX.rmoon,W*.5,SH*.3+24,48);
CLD.forEach((c,k)=>{const x=((ts*c[2]+c[3])%(W+200))-100;spn(c[0],x,SH*c[1]+c[4],c[4],false,e===1?.5:.95,nf)});
for(let k=0;k<3;k++){const bx2=((ts*(18+k*5)+k*140)%(W+80))-40,by2=SH*.2+k*14+Math.sin(ts*2+k)*5,fr=Math.floor(ts*7+k)%4;if(nf<.8&&e!==1)spn(SKR.bird[fr],bx2,by2+7,12,false,1-nf,nf)}
if(e===1){[[WX.storm,.06,5,20,34],[WX.thunder,.16,4,200,32],[WX.rain,.1,3.5,330,36]].forEach(c=>{const x=((ts*c[2]+c[3])%(W+220))-110;spr('weather',c[0],x,SH*c[1]+c[4],c[4],false,.95)})}
if(e===2){WX.rcl.forEach((c,k)=>{const x=((ts*(3+k)+k*150)%(W+200))-100;spr('weather',c,x,SH*(.12+k*.1)+26,26,false,.8)});const q=(ts%14)/2.2;if(q<1)spr('weather',WX.rstar,W*(.9-q*.6),SH*(.05+q*.35)+14,28,false,1-q)}
cx.restore();
const tw=Math.max(0,1-Math.min(Math.abs(hr-6),Math.abs(hr-20))/1.5)*.5;if(tw>.01){const q=cx.createLinearGradient(0,0,0,SH);q.addColorStop(0,'rgba(120,60,150,'+tw*.5+')');q.addColorStop(1,'rgba(255,130,50,'+tw+')');cx.fillStyle=q;cx.fillRect(0,0,W,SH)}
if(e===1){cx.fillStyle='rgba(60,72,95,.42)';cx.fillRect(0,0,W,SH);for(let xx=-20;xx<W;xx+=100)for(let yy=-((ts*220)%100);yy<SH;yy+=100)spr('weather',WX.dz2,xx+60,yy+100,100,false,.45);const lp=ts%9;if(lp<.25){spr('weather',WX.bolt,W*.32,SH*.62,SH*.6,false,1-lp*3);cx.fillStyle='rgba(255,255,255,'+(.4*(1-lp/.25))+')';cx.fillRect(0,0,W,SH)}}
if(e===2){cx.fillStyle='rgba(140,10,30,.3)';cx.fillRect(0,0,W,SH);for(let k=0;k<14;k++){cx.fillStyle='rgba(255,120,40,.6)';cx.fillRect((k*53+ts*8)%W,SH-((ts*14+k*17)%SH),2,2)}}
[[20,70,0],[46,54,1]].forEach(a=>{const fr=[0,1,2,3,2,1][Math.floor(ts*2.2+a[2])%6];spn(TRA[fr],a[0],SH-4,a[1],false,1,nf)});[[W-20,72,2],[W-46,56,3]].forEach(a=>{const fr=[0,1,2,3,2,1][Math.floor(ts*2.2+a[2])%6];spn(TRB[fr],a[0],SH-4,a[1],false,1,nf)});
[W*.22,W*.4,W*.62,W*.8].forEach((x,k)=>{spn(SKR.bush[Math.floor(ts*2+k)%3],x,SH-2,14,false,1,nf)});
const tl=SHT.mine_l,tb=SHT.mine_b,tr=SHT.mine_r;
for(let i=0;i<n;i++){const s=S.sh[i],y0=SH+i*RH,fl=y0+RH-8,wk=s.st<sc(i)-1;
if(tl&&tb&&tr){const k=RH/126,lw=iw(tl)*k,bw2=iw(tb)*k,rw=iw(tr)*k;cx.drawImage(tl,0,y0,lw,RH);for(let x=lw;x<W-rw;x+=bw2){const w=Math.min(bw2,W-rw-x);cx.drawImage(tb,0,0,w/k,126,x,y0,w,RH)}cx.drawImage(tr,W-rw,y0,rw,RH)}
else{const gr=cx.createLinearGradient(0,y0,0,y0+RH);gr.addColorStop(0,'#3b2a1c');gr.addColorStop(1,'#1d130a');cx.fillStyle=gr;cx.fillRect(0,y0,W,RH);plank(0,y0,W,7);plank(0,y0+RH-7,W,7)}
const tf=(Math.floor(ts*5+i)%2)?1:0;[150,W-130].forEach((xx,q)=>{const lg=cx.createRadialGradient(xx,fl-34,2,xx,fl-34,48);lg.addColorStop(0,'rgba(255,190,80,.45)');lg.addColorStop(1,'rgba(255,190,80,0)');cx.fillStyle=lg;cx.fillRect(xx-52,y0+7,104,RH-14);spr('light',LIGHT[(tf+q)%2],xx,fl-14,30)});
const f=s.st/sc(i);if(SHT.ores&&f>.02)spr('ores',ORES[i%12],112,fl,12+22*f);
if(s.mg)spr('crew',CREW[5],84,fl+2,40);
const l1=NM[i%12]+' \u0443\u0440.'+s.l,l2=wk?'x'+fmt(s.st):'\u043f\u043e\u043b\u043d\u0430\u044f x'+fmt(s.st);cx.font='bold 11px sans-serif';const pw=Math.max(cx.measureText(l1).width,cx.measureText(l2).width)+30;cx.fillStyle='rgba(8,14,40,.85)';rr(74,y0+6,pw,30,6);cx.fill();cx.strokeStyle='#d9a93a';cx.lineWidth=1.5;cx.stroke();if(SHT.ores)spr('ores',ORES[i%12],88,y0+24,16);cx.fillStyle='#fff';cx.fillText(l1,100,y0+19);cx.fillStyle=wk?'#ffd75a':'#ff9a3c';cx.font='bold 10px sans-serif';cx.fillText(l2,100,y0+31);
const fr=wk?(Math.floor(bph*6)+4)%6:0;for(let k=0;k<s.m;k++){const mx=W-56-k*44;if(SHT.ores)spr('ores',ORES[i%12],mx+27,fl,24);drawMiner(mx,fl,i,s,wk,fr)}}
if(n<MAXS){const y0=SH+n*RH,cost=120*Math.pow(5,n);cx.fillStyle='#1a1410';cx.fillRect(0,y0,W,RH);plank(0,y0,W,7);cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(0,y0+7,W,RH-7);cx.fillStyle='#8a8a9a';rr(W*.5-12,y0+20,24,20,4);cx.fill();cx.strokeStyle='#8a8a9a';cx.lineWidth=3;cx.beginPath();cx.arc(W*.5,y0+20,8,Math.PI,0);cx.stroke();cx.font='bold 12px sans-serif';cx.fillStyle='#cfd6ee';const tt=(n+1)+'. '+NM[n%12]+' \u2014 '+fmt(cost)+' \u043c\u043e\u043d\u0435\u0442';cx.fillText(tt,W*.5-cx.measureText(tt).width/2,y0+58)}
if(!spr('sheet',SHR.hf,45,SH-4,128)){cx.strokeStyle='#5d4037';cx.lineWidth=4;cx.beginPath();cx.moveTo(24,SH-12);cx.lineTo(45,SH-62);cx.lineTo(66,SH-12);cx.stroke()}
cx.strokeStyle='#222';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(45,SH-100);cx.lineTo(45,SH+E.y-66);cx.stroke();
if(!spr('sheet',SHR.el,45,SH+E.y-4,62)){cx.fillStyle='#78909c';cx.fillRect(28,SH+E.y-38,34,34)}
const dn=Math.ceil(E.o/ecap()*8);for(let k=0;k<dn;k++){cx.fillStyle=CL[3];cx.fillRect(38+(k%4)*5,SH+E.y-16-((k/4)|0)*6,4,4)}
if(S.el.mg)spr('crew',CREW[6],14,SH-4,34);
if(!spr('sheet',SHR.wh,W-50,SH-4,104)){cx.fillStyle='#8d6e63';cx.fillRect(W-92,SH-52,70,40)}
if(S.wh.mg)spr('crew',CREW[6],W-100,SH-4,34);
const sm=sellM();cx.font='bold 11px sans-serif';const st2='\u041f\u0440\u043e\u0434\u0430\u0436\u0430 \u00d7'+sm.toFixed(2)+' \u203a',sw2=cx.measureText(st2).width+12;cx.fillStyle='rgba(8,14,40,.85)';rr(W-sw2-4,SH-142,sw2,19,6);cx.fill();cx.strokeStyle=sm>=1?'#35d07f':'#ff9a3c';cx.lineWidth=1.5;cx.stroke();cx.fillStyle='#fff';cx.fillText(st2,W-sw2+2,SH-128);
CR.forEach(c=>{const mv=c.st===1||c.st===3,fi=mv?Math.floor(c.f*7)%4:0;spr('push',[fi*298,0,298,279],c.x,SH-4,38,c.st===3)});
const rx=W*.5,ry=SH-62,fl2=Math.max(0,1-bph*5);cx.fillStyle='rgba(255,200,61,'+(.25+fl2*.5)+')';cx.beginPath();cx.arc(rx,ry,9+fl2*5,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(rx,ry,15,0,7);cx.stroke();cx.strokeStyle='rgba(255,200,61,'+(.3+.7*bph)+')';cx.lineWidth=3;cx.beginPath();cx.arc(rx,ry,15+30*(1-bph),0,7);cx.stroke();
for(let k=0;k<10;k++){cx.fillStyle=k<R.v?'#ffc83d':'rgba(0,0,0,.4)';cx.fillRect(rx-50+k*10,SH-10,7,5)}
if(CAS>0){cx.strokeStyle='rgba(255,255,255,'+Math.min(CAS,1)+')';cx.lineWidth=4;cx.beginPath();cx.arc(rx,ry,(1.5-CAS)*W*.8,0,7);cx.stroke()}
PT.forEach(p=>{cx.globalAlpha=Math.max(0,1-p.t/p.l);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s)});cx.globalAlpha=1;
cx.font='bold 12px sans-serif';FT=FT.filter(f=>f.t<1);FT.forEach(f=>{cx.globalAlpha=1-f.t;cx.fillStyle=f.c||'#ffc83d';cx.strokeStyle='#000';cx.lineWidth=3;cx.strokeText(f.s,f.x,f.y-f.t*30);cx.fillText(f.s,f.x,f.y-f.t*30);f.t+=.017});cx.globalAlpha=1;
if(FLASH>.03){cx.fillStyle='rgba(255,255,255,'+Math.min(FLASH,.6)+')';cx.fillRect(0,0,W,H)}cx.restore()}
