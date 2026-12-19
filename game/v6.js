const SHEETS=[['sheet','sheet.png',1],['crew','crew.png',1],['ores','ores.png',1],['light','light.png',1],['creww','creww.png',0],['Runs','Runs.png',0],['Runes','Runes.png',0],['RunsKnight','RunsKnight.png',0],['sky','sky.png',0],['weather','weather.png',0],['push','push.png',0],['moon','moon.png',0],['bgd','bg_day.jpg',0],['bgn','bg_night.jpg',0],['mbg','Mine_background.jpg',0],['adb','Ad_bonus.jpg',2],['evb','Events.jpg',2],['upi','Icon_improvements.jpg',2],['uim','Sistem_Improvements_miner.jpg',2],['vat','Value_and_time.jpg',2],['upn','update_panels.jpg',0],['spn','Sistem_Panels.jpg',0],['stp','Sistem_top.jpg',0]];
const VIM={st:[100,346,204,335],coin:[394,393,236,243],watch:[694,292,254,422]},UIM=[[93,73,161,160],[353,73,158,159],[612,73,158,159]];
const EVB=[[40,60,168,108],[243,60,173,108],[465,60,142,100],[676,60,131,108]];
const UPI=[[[71,118,110,110],[254,110,131,126]],[[478,119,139,114],[661,110,155,128]],[[60,290,127,106],[249,278,138,130]],[[495,290,105,112],[661,281,150,125]],[[54,462,147,102],[234,454,170,128]],[[499,463,100,107],[677,454,122,128]],[[64,632,123,118],[240,623,151,133]],[[494,627,115,120],[668,610,142,140]]];
const ADB={gem:[[43,126,172,116],[245,129,173,114],[448,126,169,117],[648,114,175,124]],coin:[[73,397,184,130],[320,412,224,116],[595,412,206,116]],pick:[[81,676,169,133],[326,683,212,126],[601,683,194,125]]};
const STPR=[[35,90,794,97],[35,199,794,112],[35,323,794,112],[37,448,790,109]],SPNR=[264,62,336,159],UPNR=[115,221,1018,390];
const RAR=[['\u041e\u0431\u044b\u0447\u043d\u043e\u0435',[.1,3.5],'#9aa6c8'],['\u0420\u0435\u0434\u043a\u043e\u0435',[.5,4],'#6fa8ff'],['\u042d\u043f\u0438\u0447\u0435\u0441\u043a\u043e\u0435',[1,5],'#c06bff'],['\u041b\u0435\u0433\u0435\u043d\u0434\u0430\u0440\u043d\u043e\u0435',[1.2,7],'#ffb12b']];
// Load local assets directly in Safari and in the Capacitor WebView. The
// service worker owns persistence, so no object URLs or duplicate caches.
function ldImg(file) {
  return new Promise(resolve=>{
    const image=new Image();
    image.onload=()=>resolve(image);
    image.onerror=()=>resolve(null);
    image.src=RAW+file;
  });
}
function setProg(n,total) {
  const bar=$('progress');
  if(!bar)return;
  bar.max=total;
  bar.value=n;
  $('loading').textContent='Загрузка шахты · '+Math.round(n/total*100)+'%';
}
async function loadSheet([key,file,mode]){
  const image=await ldImg(file);
  if(!image)throw new Error('Не найден ресурс '+file);
  SHT[key]=mode===1?keyBg(image):mode===2?keyDark(image):image;
}
function cropC(sh,r,mx){const im=SHT[sh];if(!im)return null;const s=mx?Math.min(1,mx/Math.max(r[2],r[3])):1,c=document.createElement('canvas');c.width=Math.max(1,Math.round(r[2]*s));c.height=Math.max(1,Math.round(r[3]*s));c.getContext('2d').drawImage(im,r[0],r[1],r[2],r[3],0,0,c.width,c.height);return c}
function cu(sh,r,key,mx){if(IMG[key])return IMG[key];const c=cropC(sh,r,mx||96);return c?(IMG[key]=c.toDataURL()):''}
function symC(id,c){const s=document.getElementById('i-'+id);if(!s||!c)return;s.setAttribute('viewBox','0 0 '+c.width+' '+c.height);s.innerHTML="<image href='"+c.toDataURL()+"' width="+c.width+" height="+c.height+" />"}
function postAssets(){if(SHT.sky){const c=document.createElement('canvas');c.width=iw(SHT.sky);c.height=ih(SHT.sky);const x=c.getContext('2d');x.drawImage(SHT.sky,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(18,28,80,.6)';x.fillRect(0,0,c.width,c.height);SHT.skyN=c}
if(SHT.mbg){SHT.mine_l=cropC('mbg',[38,146,152,150]);SHT.mine_b=cropC('mbg',[343,146,154,150]);SHT.mine_r=cropC('mbg',[792,146,44,150])}
symC('coin',cropC('vat',VIM.coin,64));symC('gem',cropC('vat',VIM.st,64));symC('clock',cropC('vat',VIM.watch,64));symC('up',cropC('uim',UIM[0],64));symC('lift',cropC('uim',UIM[1],64));symC('box',cropC('uim',UIM[2],64));
const st=document.createElement('style');let css='.ci .ic{width:44px;height:44px}';
if(SHT.spn){const u=cropC('spn',SPNR).toDataURL();css+='.mc{background:none!important;border:14px solid transparent!important;border-image:url('+u+') 16 fill/14px stretch!important;border-radius:0!important}'}
if(SHT.stp){STPR.forEach((r,i)=>{css+='.t'+i+'{background:url('+cropC('stp',r).toDataURL()+') 0 0/100% 100% no-repeat}'});css+='.tprow{display:flex;align-items:center;gap:8px;padding:6px 10px 6px 15%;margin:4px 0;position:relative;min-height:46px}.tpn{position:absolute;left:4.4%;top:50%;transform:translateY(-50%);font-weight:900;font-size:15px}'}
st.textContent=css;document.head.appendChild(st);setCel()}
async function loadAssets(){
  const pending=SHEETS.slice();
  let loaded=0;
  setProg(0,SHEETS.length);
  async function loadNext(){
    while(pending.length){
      const sheet=pending.shift();
      await loadSheet(sheet);
      setProg(++loaded,SHEETS.length);
    }
  }
  await Promise.all(Array.from({length:4},loadNext));
  postAssets();
}
function setCel(){let s=document.getElementById('celst');if(!s){s=document.createElement('style');s.id='celst';document.head.appendChild(s)}const t=hrs(),night=t>=20||t<6;let u='';if(night&&SHT.moon)u=cropC('moon',[0,0,128,128],40).toDataURL();else if(SHT.sky)u=cropC('sky',SKR.sun,40).toDataURL();s.textContent=u?'#clk::after{content:"";display:inline-block;width:22px;height:22px;margin-left:6px;vertical-align:middle;background:url('+u+') center/contain no-repeat}':''}
document.addEventListener('visibilitychange',()=>{if(document.hidden){MU._w=!MU.paused;MU.pause();try{AU.ctx&&AU.ctx.suspend()}catch(e){}}else{if(MU._w&&MU._on)MU.play().catch(()=>{});try{AU.ctx&&AU.ctx.resume()}catch(e){}}});
window.addEventListener('pagehide',()=>{MU.pause()});
try{const CA=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(CA&&CA.addListener)CA.addListener('appStateChange',s=>{if(!s.isActive){MU._w=!MU.paused;MU.pause()}else if(MU._w)MU.play().catch(()=>{})})}catch(e){}
MU.onerror=()=>{const u=MU.src;if(u&&u.indexOf('raw.githubusercontent.com')>=0){MU.src=u.replace('https://raw.githubusercontent.com/dxdnnnd-collab/rezonans-glubin/main/','https://cdn.jsdelivr.net/gh/dxdnnnd-collab/rezonans-glubin@main/');MU.play().catch(()=>{})}};
const capOf=i=>Math.floor((100+60*(S.sh[i].sw||0))*stat('yld',i));


function refresh(){const g={};ST.forEach(s=>{g[s[0]]=(S.up[s[0]]||0)*(s[0]==='afe'?.02:.04)});BST.forEach((b,i)=>{if(S.bst[i])g[b.k]+=b.v});
Object.values(S.eq).concat([S.board]).filter(x=>x!=null).forEach(id=>{const q=rinfo(id);if(q.gs)g[q.gs]+=q.gv});
if(S.uq){const u=S.top1?.7:.3;ST.forEach(s=>{g[s[0]]+=u})}if(Date.now()<(S.mt.pick||0))g.eff+=1;g.ac=(1+.01*S.ac.length)*.25;GC=g}
setInterval(refresh,1000);
function spotR(s){if(s.r==null)s.r=s.q<.4?0:s.q<.7?1:s.q<.9?2:3;return s.r}
function sellRange(){const s=S.sell.sp.find(x=>x.id===S.sell.eq);return s?RAR[spotR(s)][1]:RAR[0][1]}
function sellM(t){t=t||Date.now();const r=sellRange();return (r[0]+(r[1]-r[0])*(.5+.5*Math.sin(t/90000+S.sell.ph+Math.sin(t/37000)*1.7)))*(t<(S.mt.sell2||0)?2:1)}
function sellHTML(){const r=sellRange(),m=sellM(),list=S.sell.sp.slice().sort((a,b)=>spotR(b)-spotR(a)||b.q-a.q),cost=S.rc||50000;
let h=`<p>\u041a\u0443\u0440\u0441 \u043f\u0440\u043e\u0434\u0430\u0436\u0438 \u043f\u043b\u0430\u0432\u043d\u043e \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f \u043c\u0435\u0436\u0434\u0443 \u00d7${r[0]} \u0438 \u00d7${r[1]}. \u0421\u0435\u0439\u0447\u0430\u0441: <b style='font-size:20px;color:var(--ac)'>\u00d7${m.toFixed(2)}</b></p><p class=mu>\u041e\u0431\u044b\u0447\u043d\u043e\u0435 \u00d70.1\u20133.5, \u0420\u0435\u0434\u043a\u043e\u0435 \u00d70.5\u20134, \u042d\u043f\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u00d71\u20135, \u041b\u0435\u0433\u0435\u043d\u0434\u0430\u0440\u043d\u043e\u0435 \u00d71.2\u20137. \u0428\u0430\u043d\u0441\u044b: 70% / 22% / 7.5% / 1.5%.</p><p class=mu>\u041a\u0430\u0436\u0434\u0430\u044f \u043a\u0440\u0443\u0442\u043a\u0430 \u043f\u043e\u0434\u043d\u0438\u043c\u0430\u0435\u0442 \u0446\u0435\u043d\u0443 \u043d\u0430 0.5% \u043e\u0442 \u0432\u0441\u0435\u0433\u043e \u0437\u0430\u0440\u0430\u0431\u043e\u0442\u0430\u043d\u043d\u043e\u0433\u043e \u0432 \u0437\u0430\u0431\u0435\u0433\u0435. \u041f\u043e\u0441\u043b\u0435 \u043f\u0435\u0440\u0435\u0440\u043e\u0436\u0434\u0435\u043d\u0438\u044f \u0446\u0435\u043d\u0430 \u0441\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0434\u043e 50K.</p>${btn('reroll','\u0418\u0441\u043a\u0430\u0442\u044c \u043c\u0435\u0441\u0442\u043e \u043f\u0440\u043e\u0434\u0430\u0436 \u00b7 '+fmt(cost),S.c<cost,'p w')}<p><b>\u0412\u0430\u0448\u0438 \u043c\u0435\u0441\u0442\u0430:</b></p>`;
list.forEach((s,i)=>{const on=s.id===S.sell.eq,q=RAR[spotR(s)];h+=`<div class=row><div class=cb><b>${i+1}. ${s.n}</b><small style='color:${q[2]}'>${q[0]} \u00b7 \u00d7${q[1][0]} \u2013 \u00d7${q[1][1]}</small></div>${btn('se:'+s.id,on?'\u041d\u0430\u0434\u0435\u0442\u043e':'\u041d\u0430\u0434\u0435\u0442\u044c',on,'g')}</div>`});if(!list.length)h+='<p class=mu>\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 \u043c\u0435\u0441\u0442. \u0411\u0430\u0437\u043e\u0432\u044b\u0435 \u043f\u0440\u0435\u0434\u0435\u043b\u044b \u00d70.1 \u2013 \u00d73.5.</p>';return ['\u0418\u043d\u0434\u0435\u043a\u0441 \u043f\u0440\u043e\u0434\u0430\u0436',h]}
function chips2(key,items,cur){return '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0">'+items.map(it=>`<button class='btn ${String(cur)===String(it[0])?'p':''}' style='padding:4px 8px;font-size:11px' data-a='rf:${key}:${it[0]}'>${it[1]}</button>`).join('')+'</div>'}
let RV='inv',RS='rank';
function vRunes(){const eqc={};Object.values(S.eq).concat([S.board]).filter(x=>x!=null).forEach(id=>{eqc[id]=(eqc[id]||0)+1});
let h=`<div class='row v'><b>\u0420\u0443\u043d\u044b</b>${btn('info:run','!',0,'i')}<small>\u0412\u044b\u043f\u0430\u0434\u0430\u044e\u0442 \u043f\u0440\u0438 \u0434\u043e\u0431\u044b\u0447\u0435 \u0440\u0443\u0434\u044b. \u041d\u0430\u0434\u0435\u0432\u0430\u0439\u0442\u0435 \u043d\u0430 \u0448\u0430\u0445\u0442\u044b \u0438 \u043d\u0430 \u0414\u043e\u0441\u043a\u0443 \u0423\u0434\u0430\u0447\u0438.</small></div>`;
h+=`<div class='row v'><b>\u041c\u0438\u0444\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u0440\u0443\u043d\u044b</b><small>\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0435 \u0443\u043c\u0435\u043d\u0438\u044f, \u043f\u0435\u0440\u0435\u0437\u0430\u0440\u044f\u0434\u043a\u0430 5 \u043c\u0438\u043d\u0443\u0442</small><div class=grid style='margin-top:6px'>${MYTH.map((m,k)=>{const cdn=Math.max(0,(S.mcd[k]-Date.now())/1000);return `<div class=tile><img src='${mythImg(k)}'><div style='color:${m.c}'><b>${m.n}</b>${btn('info:mk:'+k,'!',0,'i')}</div><div>x${S.myth[k]}</div>${btn('my:'+k,cdn>0?fmtT(cdn):'\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c',!S.myth[k]||cdn>0,'p w')}</div>`}).join('')}</div></div>`;
h+=`<div class='row'><div class=ci><img src='${uniqImg()}'></div><div class=cb><b>\u0420\u0443\u043d\u0430 ${S.topName||'\u041b\u0438\u0434\u0435\u0440\u0430'}</b><small>${S.uq?(S.top1?'\u0412\u044b \u21161: +70% \u043a\u043e \u0432\u0441\u0435\u043c\u0443':'+30% \u043a\u043e \u0432\u0441\u0435\u043c\u0443'):'\u041d\u0435 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0430. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u0434 RUNE \u0432 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u0445.'}</small></div></div>`;
h+=`<div class=seg><button data-a='rv:inv' class='${RV==='inv'?'on':''}'>\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c</button><button data-a='rv:cat' class='${RV==='cat'?'on':''}'>\u041a\u0430\u0442\u0430\u043b\u043e\u0433</button></div>`;
h+=`<div class='row v'><b>\u0424\u0438\u043b\u044c\u0442\u0440</b>${btn('info:rc','!',0,'i')}${btn('rf:x:0','\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c',RF.r<0&&!RF.s&&RF.o<0,'r')}<small>\u0420\u0430\u043d\u0433</small>${chips2('r',[[-1,'\u0412\u0441\u0435'],[0,'\u041c\u0430\u0433.'],[1,'\u0420\u0435\u0434\u043a.'],[2,'\u041b\u0435\u0433.']],RF.r)}<small>\u042d\u0444\u0444\u0435\u043a\u0442</small>${chips2('s',[['','\u0412\u0441\u0435']].concat(ST),RF.s)}<small>\u0420\u0443\u0434\u0430</small>${chips2('o',[[-1,'\u0412\u0441\u0435']].concat(NM.map((n,i)=>[i,n])),RF.o)}</div>`;
const all=[];for(let id=0;id<36;id++)all.push(id);let ids=RV==='cat'?all:all.filter(id=>(S.rn[id]||0)>0);const tot=ids.length;
ids=ids.filter(id=>{const q=rinfo(id);return (RF.r<0||q.r===RF.r)&&(RF.o<0||q.o===RF.o)&&(!RF.s||q.ps===RF.s||q.gs===RF.s)});
if(RV==='inv'&&!tot)h+=`<div class='row v'><b>\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c</b><small>\u041f\u043e\u043a\u0430 \u043f\u0443\u0441\u0442\u043e \u2014 \u0434\u043e\u0431\u044b\u0432\u0430\u0439\u0442\u0435 \u0440\u0443\u0434\u0443</small></div>`;else if(!ids.length)h+=`<div class='row v'><b>\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e</b><small>\u0421\u043c\u0435\u043d\u0438\u0442\u0435 \u0444\u0438\u043b\u044c\u0442\u0440</small></div>`;
[2,1,0].forEach(rk=>{const L=ids.filter(id=>id%3===rk).sort((a,b)=>b-a);if(!L.length)return;h+=`<div class='row v'><b style='color:${RCOL[rk]}'>${RANKS[rk]} (${L.length})</b><div class=grid style='margin-top:6px'>${L.map(id=>{const q=rinfo(id),n=S.rn[id]||0;return `<div class=tile data-a='ri:${id}' style='${n?'':'opacity:.4'}'><img src='${runeImg(id)}'><div>${NM[q.o]} ${n?'x'+(n-(eqc[id]||0)):''}</div><div class=mu>+${Math.round(q.pv*100)}% ${STN[q.ps]}</div></div>`}).join('')}</div></div>`});return h}
const _ih2=infoHTML;infoHTML=function(k){
if(k==='rc')return ['\u0427\u0442\u043e \u0434\u0430\u044e\u0442 \u044d\u0444\u0444\u0435\u043a\u0442\u044b',ST.map(s=>`<p><b>${s[1]}</b> \u2014 ${STD[s[0]]}.</p>`).join('')+`<p class=mu>\u041b\u0438\u0447\u043d\u044b\u0439 \u044d\u0444\u0444\u0435\u043a\u0442 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043d\u0430 \u0448\u0430\u0445\u0442\u0435 \u0441 \u0440\u0443\u043d\u043e\u0439 (\u043d\u0430 \u0414\u043e\u0441\u043a\u0435 \u0423\u0434\u0430\u0447\u0438 \u2014 60% \u043d\u0430 \u0432\u0441\u0435\u0445). \u041e\u0431\u0449\u0438\u0439 \u0435\u0441\u0442\u044c \u0442\u043e\u043b\u044c\u043a\u043e \u0443 \u041b\u0435\u0433\u0435\u043d\u0434\u0430\u0440\u043d\u044b\u0445 \u0438 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043d\u0430 \u0432\u0441\u044e \u0438\u0433\u0440\u0443. \u0420\u0430\u043d\u0433\u0438: \u041c\u0430\u0433\u0438\u0447\u0435\u0441\u043a\u0430\u044f 75%, \u0420\u0435\u0434\u043a\u0430\u044f 22%, \u041b\u0435\u0433\u0435\u043d\u0434\u0430\u0440\u043d\u0430\u044f 3%.</p>`];
if(k.startsWith('mk:')){const i=+k.slice(3),m=MYTH[i];return [m.n,`<p>${m.d}.</p><p><b>\u041f\u0435\u0440\u0435\u0437\u0430\u0440\u044f\u0434\u043a\u0430:</b> 5 \u043c\u0438\u043d\u0443\u0442.</p><p><b>\u0423 \u0432\u0430\u0441:</b> ${S.myth[i]} \u0448\u0442.</p><p class=mu>\u0412\u044b\u043f\u0430\u0434\u0430\u0435\u0442 \u0441 \u043b\u044e\u0431\u043e\u0439 \u0440\u0443\u0434\u044b. \u0428\u0430\u043d\u0441 \u043e\u0442 0.00000000001% \u043d\u0430 \u0443\u0433\u043b\u0435 \u0434\u043e 0.01% \u043d\u0430 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0435\u0439 \u0448\u0430\u0445\u0442\u0435.</p>`]}
const r=_ih2(k);if(Array.isArray(r)&&k.startsWith('s:')){r[1]=r[1].replace(/\u0432\u043c\u0435\u0449\u0430\u0435\u0442 ([0-9.A-Za-z]+) \u0440\u0443\u0434\u044b/,(m)=>'\u0432\u043c\u0435\u0449\u0430\u0435\u0442 '+fmt(capOf(+k.slice(2)))+' \u0440\u0443\u0434\u044b')}return r};
const _act2=act;act=async function(a,el){const x=a.split(':'),i=+x[1];
if(a==='rv:inv'||a==='rv:cat'){RV=x[1];render();return}
if(x[0]==='rf'&&x[1]==='x'){RF={r:-1,s:'',o:-1};render();return}
if(x[0]==='sw'){const s=S.sh[i],c=Math.ceil(30*Math.pow(4,i)*Math.pow(1.5,s.sw||0));if((s.sw||0)<60&&pay(c))s.sw=(s.sw||0)+1;save();render();return}
if(a==='reroll'){const cost=S.rc||50000;if(pay(cost)){const q=Math.random(),r=q<.7?0:q<.92?1:q<.985?2:3,nm=['\u041b\u0430\u0432\u043a\u0430','\u0420\u044b\u043d\u043e\u043a','\u0411\u0438\u0440\u0436\u0430','\u041f\u043e\u0440\u0442','\u0413\u0438\u043b\u044c\u0434\u0438\u044f','\u041a\u0430\u0440\u0430\u0432\u0430\u043d','\u0422\u043e\u0440\u0433\u043e\u0432\u044b\u0439 \u0434\u043e\u043c','\u042f\u0440\u043c\u0430\u0440\u043a\u0430'],s={id:'p'+Date.now(),q:Math.random(),r,n:nm[Math.floor(Math.random()*nm.length)]+' '+Math.floor(Math.random()*90+10)};S.sell.sp.push(s);const cur=S.sell.sp.find(v=>v.id===S.sell.eq);if(!cur||spotR(cur)<r)S.sell.eq=s.id;S.rc=cost+S.tot*.005;msg('\u041d\u0430\u0439\u0434\u0435\u043d\u043e: '+s.n+' ('+RAR[r][0]+')',true)}openM('sell');save();return}
const pc=S.pc;await _act2(a,el);if(S.pc!==pc)S.rc=50000};
function vMine(){let h=`<div class=seg>${[1,10,'M'].map(m=>`<button data-a='md${m}' class='${mode===m?'on':''}'>${m==='M'?'\u041c\u0430\u043a\u0441':'\u00d7'+m}</button>`).join('')}</div>`;
h+=cd(ic('lift'),'\u041b\u0438\u0444\u0442','\u0443\u0440.'+S.el.l+' \u00b7 '+fmt(ecap())+' \u0440\u0443\u0434\u044b \u0437\u0430 \u0440\u0435\u0439\u0441','el',lvB('el',30,1.5,S.el.l,99)+btn('eg',S.el.mg?ic('tie')+' \u00d72 '+ic('check'):ic('tie')+' \u00d72 \u00b7 2.5K',S.el.mg||S.c<2500,'g')+slotB('b'));
h+=cd(ic('box'),'\u0421\u043a\u043b\u0430\u0434','\u0443\u0440.'+S.wh.l+' \u00b7 \u043f\u0435\u0440\u0435\u0432\u043e\u0437\u043a\u0430 '+fmt(wrate())+'/\u0441','wh',lvB('wl',25,1.5,S.wh.l,99)+btn('wg',S.wh.mg?ic('tie')+' \u00d72 '+ic('check'):ic('tie')+' \u00d72 \u00b7 2K',S.wh.mg||S.c<2000,'g'));
S.sh.forEach((s,i)=>{const hc=40*Math.pow(4,i)*Math.pow(2.5,s.m-1),mc=400*Math.pow(6,i),swc=Math.ceil(30*Math.pow(4,i)*Math.pow(1.5,s.sw||0));h+=cd(`<img src='${oreImg(i)}'>`,(i+1)+'. '+NM[i%12],'\u0443\u0440.'+s.l+' \u00b7 '+TIERS[tierOf(s.l)]+' \u043a\u0438\u0440\u043a\u0430 \u00b7 \u0448\u0430\u0445\u0442\u0451\u0440\u044b '+s.m+'/'+MAXM+' \u00b7 '+fmt(pr(i))+' \u0440\u0443\u0434\u044b/\u0441 \u00b7 \u043a\u0443\u0447\u0430 '+fmt(capOf(i)),'s:'+i,lvB('sl:'+i,10*Math.pow(4,i),1.3,s.l,MAXLV)+btn('sm:'+i,s.m<MAXM?ic('miner')+' '+fmt(hc):ic('miner')+' \u043c\u0430\u043a\u0441',s.m>=MAXM||S.c<hc,'p')+btn('sg:'+i,s.mg?ic('tie')+' \u00d73 '+ic('check'):ic('tie')+' \u00d73 \u00b7 '+fmt(mc),s.mg||S.c<mc,'g')+btn('sw:'+i,ic('box')+' '+(s.sw||0)+' \u00b7 '+fmt(swc),(s.sw||0)>=60||S.c<swc,'p')+slotB(i))});
const n=S.sh.length,nc=120*Math.pow(5,n);if(n<MAXS)h+=cd(`<div class=ci style='border:0'>${ic('plus')}</div>`,'\u041d\u043e\u0432\u0430\u044f \u0448\u0430\u0445\u0442\u0430','\u0413\u043b\u0443\u0431\u0436\u0435 \u2014 \u0431\u043e\u0433\u0430\u0447\u0435 \u0440\u0443\u0434\u0430: '+NM[n%12],'ns',btn('ns','\u041f\u043e\u0441\u0442\u0440\u043e\u0438\u0442\u044c \u00b7 '+fmt(nc),S.c<nc,'g'));return h}
function vUpg(){let h=`<div class='row v'><b>\u041e\u0431\u0449\u0438\u0435 \u0443\u043b\u0443\u0447\u0448\u0435\u043d\u0438\u044f</b><small>\u041f\u043e\u043a\u0443\u043f\u0430\u044e\u0442\u0441\u044f \u0437\u0430 \u043c\u043e\u043d\u0435\u0442\u044b. \u041a\u0430\u0436\u0434\u044b\u0439 \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u0434\u0430\u0451\u0442 \u0431\u043e\u043d\u0443\u0441 \u043a\u043e \u0432\u0441\u0435\u043c \u0448\u0430\u0445\u0442\u0430\u043c. \u041c\u0430\u043a\u0441\u0438\u043c\u0443\u043c 50 \u0443\u0440\u043e\u0432\u043d\u0435\u0439. \u041f\u043e\u0441\u043b\u0435 25 \u0443\u0440\u043e\u0432\u043d\u044f \u0438\u043a\u043e\u043d\u043a\u0430 \u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u0441\u044f \u0443\u043b\u0443\u0447\u0448\u0435\u043d\u043d\u043e\u0439.</small></div>`;
ST.forEach((s,i)=>{const k=s[0],l=S.up[k]||0,c=Math.ceil(UPB[k]*Math.pow(1.6,l)),per=k==='afe'?2:4,u=cu('upi',UPI[i][l>=25?1:0],'u'+i+(l>=25?'s':'w'),72);h+=cd(u?`<img src='${u}'>`:ic('up'),s[1]+' \u0443\u0440.'+l,'+'+l*per+'% \u00b7 '+STD[k]+(k==='lck'?' (\u043e\u0431\u0449\u0438\u0439 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c \u0443\u0434\u0430\u0447\u0438 \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430)':''),'u:'+k,btn('ug:'+k,l>=50?'\u041c\u0410\u041a\u0421':ic('up')+' +'+per+'% \u00b7 '+fmt(c),l>=50||S.c<c))});return h}
function vEvents(){const e=ev(),T=10800000,n=Date.now(),next=T-(n%T);let h=`<div class='row v'><b>\u0418\u0433\u0440\u043e\u0432\u044b\u0435 \u0441\u043e\u0431\u044b\u0442\u0438\u044f</b><small>\u041a\u0430\u0436\u0434\u044b\u0435 3 \u0447\u0430\u0441\u0430 \u043d\u0430 20 \u043c\u0438\u043d\u0443\u0442 \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f \u0441\u043e\u0431\u044b\u0442\u0438\u0435. \u041e\u043d\u0438 \u043c\u0435\u043d\u044f\u044e\u0442\u0441\u044f \u043f\u043e \u043a\u0440\u0443\u0433\u0443.</small></div>`;
if(e)h+=`<div class='row v' style='border-color:var(--ok)'><b>\u0421\u0435\u0439\u0447\u0430\u0441: ${EVN[e.i].n}</b><small>${EVN[e.i].d}. \u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c ${fmtT(e.left)}</small></div>`;else h+=`<div class='row v'><b>\u0421\u0435\u0439\u0447\u0430\u0441 \u0441\u043e\u0431\u044b\u0442\u0438\u0439 \u043d\u0435\u0442</b><small>\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0435: ${EVN[Math.floor((n+next)/T)%4].n} \u0447\u0435\u0440\u0435\u0437 ${fmtT(next/1000)}</small></div>`;
EVN.forEach((x,i)=>{const u=cu('evb',EVB[i],'e'+i,80);h+=`<div class=row><div class=ci>${u?`<img src='${u}'>`:ic('scroll')}</div><div class=cb><b>${x.n}</b><small>${x.d}</small></div></div>`});return h}
function vTop(){let h=`<div class='row v'><b>\u0412\u0430\u0448\u0435 \u0438\u043c\u044f \u0432 \u0440\u0435\u0439\u0442\u0438\u043d\u0433\u0435</b><input type=text id=nm maxlength=16 value='${S.name.replace(/[^0-9A-Za-z\u0410-\u042f\u0430-\u044f\u0401\u0451 _.-]/g,'')}' placeholder='\u0418\u043c\u044f (\u043e\u0442 2 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432)'>${btn('name','\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c',0,'g w')}</div>`;
TOP.forEach(r=>{const idm='*'.repeat(Math.max(5,Math.min((r.idlen||10)-5,10)))+r.tail,k=Math.min(r.rank,4)-1;h+=`<div class='tprow t${k}' style='${r.me?'filter:brightness(1.3)':''}'><span class=tpn>${r.rank>3?r.rank:''}</span><div class=cb><b>${String(r.name).replace(/[<>&]/g,'')}</b><small>${idm}</small></div><b>${fmt(r.score)}</b></div>`});if(!TOP.length)h+='<div class=row>\u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430...</div>';return h}
function nugget(){const types=['gem','coin','pick'],ty=types[Math.random()<.4?0:Math.random()<.58?1:2],fr=ADB[ty],cvn=document.createElement('canvas');cvn.className='nug';cvn.width=64;cvn.height=64;cvn.style.cssText='width:58px;height:58px;left:-70px;top:'+(18+Math.random()*50)+'%;transition:left 9s linear;filter:drop-shadow(0 0 8px #fff8)';
const g=cvn.getContext('2d');let k=0;const seq=ty==='gem'?[0,1,2,3]:[0,1,2,1],iv=setInterval(()=>{const r=fr[seq[k++%seq.length]];g.clearRect(0,0,64,64);if(SHT.adb){const s=Math.min(60/r[2],60/r[3]);g.drawImage(SHT.adb,r[0],r[1],r[2],r[3],32-r[2]*s/2,32-r[3]*s/2,r[2]*s,r[3]*s)}},140);
cvn.onclick=async()=>{cvn.remove();clearInterval(iv);if(await Ads.rewarded()){S.gc++;sfx('nug');vib(40);if(ty==='gem'){S.sp+=1;S.c+=S.c*.01;S.mt.sell2=Date.now()+10000;msg('\u0411\u043e\u043d\u0443\u0441: +1 \u0434\u0443\u0445\u043e\u0432\u043d\u044b\u0439 \u043a\u0430\u043c\u0435\u043d\u044c, +1% \u0431\u0430\u043b\u0430\u043d\u0441\u0430, \u043f\u0440\u043e\u0434\u0430\u0436\u0438 \u00d72 \u043d\u0430 10 \u0441\u0435\u043a',true)}else if(ty==='coin'){S.c+=S.c*.1;S.mt.sell2=Date.now()+60000;msg('\u0411\u043e\u043d\u0443\u0441: +10% \u0431\u0430\u043b\u0430\u043d\u0441\u0430, \u043f\u0440\u043e\u0434\u0430\u0436\u0438 \u00d72 \u043d\u0430 60 \u0441\u0435\u043a',true)}else{S.mt.pick=Date.now()+300000;refresh();msg('\u0411\u043e\u043d\u0443\u0441: \u00d72 \u0434\u043e\u0431\u044b\u0447\u0430 \u0438 \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u044c \u0440\u0430\u0431\u043e\u0447\u0438\u0445 \u043d\u0430 5 \u043c\u0438\u043d\u0443\u0442',true)}}};
$('mw').appendChild(cvn);requestAnimationFrame(()=>{cvn.style.left='100%'});setTimeout(()=>{cvn.remove();clearInterval(iv)},9500)}
function orePlate(x,y,w,i,s,full){const im=SHT.upn,h=w*UPNR[3]/UPNR[2];if(im)cx.drawImage(im,UPNR[0],UPNR[1],UPNR[2],UPNR[3],x,y,w,h);else{cx.fillStyle='rgba(8,14,40,.85)';rr(x,y,w,h,6);cx.fill()}
const is=w*.193;if(SHT.ores)spr('ores',ORES[i%12],x+w*.049+is/2,y+h*.115+is,is);cx.fillStyle='#fff';cx.font='bold '+Math.round(h*.2)+'px sans-serif';cx.fillText(NM[i%12],x+w*.29,y+h*.28);cx.fillStyle=full?'#ff9a3c':'#ffd75a';cx.font='bold '+Math.round(h*.24)+'px sans-serif';cx.fillText('x'+fmt(s.st)+'/'+fmt(capOf(i)),x+w*.29,y+h*.66);cx.fillStyle='#cfd6ee';cx.font='bold '+Math.round(h*.15)+'px sans-serif';cx.fillText('\u0443\u0440.'+s.l,x+w*.07,y+h*.88)}
function drawScene(t){const n=S.sh.length,rows=n+(n<MAXS?1:0),H=SH+rows*RH,ts=t/1000,now=Date.now();W=$('mine').clientWidth||360;
if(cv._h!==H||cv._w!==W){cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';cv._h=H;cv._w=W}
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.save();if(SHK>.3)cx.translate((Math.random()-.5)*SHK,(Math.random()-.5)*SHK);
bph=((now/1000)%BP)/BP;if(bph<lastB)onBeat();lastB=bph;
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

for(let k=0;k<45;k++){const a=nf*(.3+.7*Math.abs(Math.sin(ts*1.4+k)));if(a>.02){cx.fillStyle='rgba(255,255,230,'+a+')';cx.fillRect((k*97)%W,(k*53)%(SH*.55),1.6,1.6)}}


if(e===2)spr('weather',WX.rmoon,W*.5,SH*.3+24,48);
CLD.forEach((c,k)=>{const x=((ts*c[2]+c[3])%(W+200))-100;spn(c[0],x,SH*c[1]+c[4],c[4],false,e===1?.5:.95,nf)});
for(let k=0;k<3;k++){const bx2=((ts*(18+k*5)+k*140)%(W+80))-40,by2=SH*.2+k*14+Math.sin(ts*2+k)*5,fr=Math.floor(ts*7+k)%4;if(nf<.8&&e!==1)spn(SKR.bird[fr],bx2,by2+7,12,false,1-nf,nf)}
if(e===1){[[WX.storm,.06,5,20,34],[WX.thunder,.16,4,200,32],[WX.rain,.1,3.5,330,36]].forEach(c=>{const x=((ts*c[2]+c[3])%(W+220))-110;spr('weather',c[0],x,SH*c[1]+c[4],c[4],false,.95)})}
if(e===2){WX.rcl.forEach((c,k)=>{const x=((ts*(3+k)+k*150)%(W+200))-100;spr('weather',c,x,SH*(.12+k*.1)+26,26,false,.8)});const q=(ts%14)/2.2;if(q<1)spr('weather',WX.rstar,W*(.9-q*.6),SH*(.05+q*.35)+14,28,false,1-q)}
// Draw celestial bodies last inside the clear band between the HUD buttons.
if(e!==2){
  const day=hr>=6&&hr<20;
  const progress=day?(hr-6)/14:(hr>=20?hr-20:hr+4)/10;
  const x=98+Math.max(0,W-238)*progress;
  const y=49-24*Math.sin(Math.PI*progress);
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
const tl=SHT.mine_l,tb=SHT.mine_b,tr=SHT.mine_r;
for(let i=0;i<n;i++){const s=S.sh[i],y0=SH+i*RH,fl=y0+RH-8,cap=capOf(i),wk=s.st<cap-1;
if(tl&&tb&&tr){const k=RH/150,lw=tl.width*k,bw2=tb.width*k,rw=tr.width*k;cx.drawImage(tl,0,y0,lw,RH);for(let x=lw;x<W-rw;x+=bw2){const w=Math.min(bw2,W-rw-x);cx.drawImage(tb,0,0,w/k,150,x,y0,w,RH)}cx.drawImage(tr,W-rw,y0,rw,RH)}
else{const gr=cx.createLinearGradient(0,y0,0,y0+RH);gr.addColorStop(0,'#3b2a1c');gr.addColorStop(1,'#1d130a');cx.fillStyle=gr;cx.fillRect(0,y0,W,RH);plank(0,y0,W,7);plank(0,y0+RH-7,W,7)}
const tf=(Math.floor(ts*5+i)%2)?1:0;[W-105].forEach((xx,q)=>{const lg=cx.createRadialGradient(xx,fl-34,2,xx,fl-34,48);lg.addColorStop(0,'rgba(255,190,80,.45)');lg.addColorStop(1,'rgba(255,190,80,0)');cx.fillStyle=lg;cx.fillRect(xx-52,y0+7,104,RH-14);spr('light',LIGHT[(tf+q)%2],xx,fl-43,18)});


const plateWidth=Math.min(116,W*.28);
orePlate(62,y0+3,plateWidth,i,s,!wk);
const start=66+plateWidth,space=(W-start-4)/s.m;
const height=Math.min(53,space*.86);
if(s.mg)spr('crew',CREW[5],80,fl+3,23);
if(SHT.ores&&s.st>0)spr('ores',ORES[i%12],122,fl+2,8+13*s.st/cap);
for(let k=0;k<s.m;k++){
  const x=W-4-(k+.5)*space;
  const frame=wk?(Math.floor(bph*6)+4+k)%6:0;
  drawMiner(x,fl,i,s,wk,frame,height);
}}
if(n<MAXS){const y0=SH+n*RH,cost=shaftPrice(n);cx.fillStyle='#1a1410';cx.fillRect(0,y0,W,RH);plank(0,y0,W,7);cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(0,y0+7,W,RH-7);cx.fillStyle='#8a8a9a';rr(W*.5-12,y0+20,24,20,4);cx.fill();cx.strokeStyle='#8a8a9a';cx.lineWidth=3;cx.beginPath();cx.arc(W*.5,y0+20,8,Math.PI,0);cx.stroke();cx.font='bold 12px sans-serif';cx.fillStyle='#cfd6ee';const tt=(n+1)+'. '+NM[n%12]+' \u2014 '+fmt(cost)+' \u043c\u043e\u043d\u0435\u0442';cx.fillText(tt,W*.5-cx.measureText(tt).width/2,y0+58)}
if(!spr('sheet',SHR.hf,45,SH-4,128)){cx.strokeStyle='#5d4037';cx.lineWidth=4;cx.beginPath();cx.moveTo(24,SH-12);cx.lineTo(45,SH-62);cx.lineTo(66,SH-12);cx.stroke()}
cx.strokeStyle='#222';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(45,SH-100);cx.lineTo(45,SH+E.y-66);cx.stroke();
if(!spr('sheet',SHR.el,45,SH+E.y-4,62)){cx.fillStyle='#78909c';cx.fillRect(28,SH+E.y-38,34,34)}
const dn=Math.ceil(E.o/ecap()*8);for(let k=0;k<dn;k++){cx.fillStyle=CL[3];cx.fillRect(38+(k%4)*5,SH+E.y-16-((k/4)|0)*6,4,4)}
if(S.el.mg)spr('crew',CREW[6],14,SH-4,34);
if(!spr('sheet',SHR.wh,W-50,SH-4,104)){cx.fillStyle='#8d6e63';cx.fillRect(W-92,SH-52,70,40)}
if(S.wh.mg)spr('crew',CREW[6],W-100,SH-4,34);
const sm=sellM();cx.font='bold 11px sans-serif';const st2='\u041f\u0440\u043e\u0434\u0430\u0436\u0430 \u00d7'+sm.toFixed(2)+' \u203a',sw2=cx.measureText(st2).width+12;cx.fillStyle='rgba(8,14,40,.85)';rr(W-sw2-4,SH-142,sw2,19,6);cx.fill();cx.strokeStyle=sm>=1?'#35d07f':'#ff9a3c';cx.lineWidth=1.5;cx.stroke();cx.fillStyle='#fff';cx.fillText(st2,W-sw2+2,SH-128);
CR.forEach(c=>{
  const moving=c.st===1||c.st===3,fi=moving?Math.floor(c.f*7)%4:0;
  spr('push',carrierFrames[fi],c.x,SH-4-c.lane*(CR.length>3?19:0),Math.min(36,(W-178)/CR.length*1.45),c.st===3);
});
const rx=W*.5,ry=SH-62,fl2=Math.max(0,1-bph*5);cx.fillStyle='rgba(255,200,61,'+(.25+fl2*.5)+')';cx.beginPath();cx.arc(rx,ry,9+fl2*5,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(rx,ry,15,0,7);cx.stroke();cx.strokeStyle='rgba(255,200,61,'+(.3+.7*bph)+')';cx.lineWidth=3;cx.beginPath();cx.arc(rx,ry,15+30*(1-bph),0,7);cx.stroke();
for(let k=0;k<10;k++){cx.fillStyle=k<R.v?'#ffc83d':'rgba(0,0,0,.4)';cx.fillRect(rx-50+k*10,SH-10,7,5)}
if(CAS>0){cx.strokeStyle='rgba(255,255,255,'+Math.min(CAS,1)+')';cx.lineWidth=4;cx.beginPath();cx.arc(rx,ry,(1.5-CAS)*W*.8,0,7);cx.stroke()}
PT.forEach(p=>{cx.globalAlpha=Math.max(0,1-p.t/p.l);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s)});cx.globalAlpha=1;
cx.font='bold 12px sans-serif';FT=FT.filter(f=>f.t<1);FT.forEach(f=>{cx.globalAlpha=1-f.t;cx.fillStyle=f.c||'#ffc83d';cx.strokeStyle='#000';cx.lineWidth=3;cx.strokeText(f.s,f.x,f.y-f.t*30);cx.fillText(f.s,f.x,f.y-f.t*30);f.t+=.017});cx.globalAlpha=1;
if(FLASH>.03){cx.fillStyle='rgba(255,255,255,'+Math.min(FLASH,.6)+')';cx.fillRect(0,0,W,H)}cx.restore()}
