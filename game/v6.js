const SHEETS=[['sheet','sheet.png',1],['crew','crew.png',1],['ores','ores.png',1],['light','light.png',1],['creww','creww.png',0],['Runs','Runs.png',0],['Runes','Runes.png',0],['RunsKnight','RunsKnight.png',0],['sky','sky.png',0],['weather','weather.png',0],['push','push.png',0],['moon','moon.png',0],['bgd','bg_day.jpg',0],['bgn','bg_night.jpg',0],['mbg','Mine_background.jpg',0],['adb','Ad_bonus.jpg',2],['evb','Events.jpg',2],['upi','Icon_improvements.jpg',2],['uim','Sistem_Improvements_miner.jpg',2],['vat','Value_and_time.jpg',2],['upn','update_panels.jpg',0],['spn','Sistem_Panels.jpg',0],['stp','Sistem_top.jpg',0]];
const VIM={st:[100,346,204,335],coin:[394,393,236,243],watch:[694,292,254,422]},UIM=[[93,73,161,160],[353,73,158,159],[612,73,158,159]];
const EVB=[[40,60,168,108],[243,60,173,108],[465,60,142,100],[676,60,131,108]];
const UPI=[[[71,118,110,110],[254,110,131,126]],[[478,119,139,114],[661,110,155,128]],[[60,290,127,106],[249,278,138,130]],[[495,290,105,112],[661,281,150,125]],[[54,462,147,102],[234,454,170,128]],[[499,463,100,107],[677,454,122,128]],[[64,632,123,118],[240,623,151,133]],[[494,627,115,120],[668,610,142,140]]];
const ADB={gem:[[43,126,172,116],[245,129,173,114],[448,126,169,117],[648,114,175,124]],coin:[[73,397,184,130],[320,412,224,116],[595,412,206,116]],pick:[[81,676,169,133],[326,683,212,126],[601,683,194,125]]};
// Clip to the four metal frames. The source sheet has a bilingual caption above each one.
const STPR=[[35,99,794,88],[35,223,794,89],[35,348,794,88],[36,473,792,86]];
const SPNR=[264,62,336,159],UPNR=[115,221,1018,390];
const RAR=[['Обычное',[.1,3.5],'#9aa6c8'],['Редкое',[.5,4],'#6fa8ff'],['Эпическое',[1,5],'#c06bff'],['Легендарное',[1.2,7],'#ffb12b']];
// Load local assets directly in Safari and in the Capacitor WebView. The
// service worker owns persistence, so no object URLs or duplicate caches.
async function ldImg(file) {
  // A failed HTTP response can be kept in an image cache. Change only the
  // retry URL and keep the original path for offline and packaged assets.
  for(let attempt=0;attempt<3;attempt++){
    if(attempt)await new Promise(resolve=>setTimeout(resolve,attempt===1?300:900));
    const image=await new Promise(resolve=>{
      const asset=new Image();
      asset.onload=()=>resolve(asset);
      asset.onerror=()=>resolve(null);
      asset.src=RAW+file+(attempt?'?retry='+attempt:'');
    });
    if(image)return image;
  }
  return null;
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
  if(!image)throw Object.assign(new Error('Не найден ресурс '+file),{asset:file});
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
if(SHT.stp)STPR.forEach((r,i)=>{css+='.tprow.t'+i+'{background:url('+cropC('stp',r).toDataURL()+') 0 0/100% 100% no-repeat}'});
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
const capOf=i=>Math.floor((100+60*(S.sh[i].sw||0))*stat('yld',i));
function spotR(s){if(s.r==null)s.r=s.q<.4?0:s.q<.7?1:s.q<.9?2:3;return s.r}
function sellRange(){const s=S.sell.sp.find(x=>x.id===S.sell.eq);return s?RAR[spotR(s)][1]:RAR[0][1]}
function sellM(t){t=t||Date.now();const r=sellRange();return (r[0]+(r[1]-r[0])*(.5+.5*Math.sin(t/90000+S.sell.ph+Math.sin(t/37000)*1.7)))*(t<(S.mt.sell2||0)?2:1)}
function sellHTML(){const r=sellRange(),m=sellM(),list=S.sell.sp.slice().sort((a,b)=>spotR(b)-spotR(a)||b.q-a.q),cost=S.rc||50000;
let h=`<p>Курс продажи плавно меняется между ×${r[0]} и ×${r[1]}. Сейчас: <b style='font-size:20px;color:var(--ac)'>×${m.toFixed(2)}</b></p><p class=mu>Обычное ×0.1–3.5, Редкое ×0.5–4, Эпическое ×1–5, Легендарное ×1.2–7. Шансы: 70% / 22% / 6.5% / 1.5%.</p><p class=mu>Каждая крутка поднимает цену на 0.5% от всего заработанного в забеге. После перерождения цена сбрасывается до 50K.</p>${btn('reroll','Искать место продаж · '+fmt(cost),S.c<cost,'p w')}<p><b>Ваши места:</b></p>`;
list.forEach((s,i)=>{const on=s.id===S.sell.eq,q=RAR[spotR(s)];h+=`<div class=row><div class=cb><b>${i+1}. ${esc7(s.n)}</b><small style='color:${q[2]}'>${q[0]} · ×${q[1][0]} – ×${q[1][1]}</small></div>${btn('se:'+s.id,on?'Надето':'Надеть',on,'g')}</div>`});if(!list.length)h+='<p class=mu>Пока нет мест. Базовые пределы ×0.1 – ×3.5.</p>';return ['Индекс продаж',h]}
function chips2(key,items,cur){return '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0">'+items.map(it=>`<button class='btn ${String(cur)===String(it[0])?'p':''}' style='padding:4px 8px;font-size:11px' data-a='rf:${key}:${it[0]}'>${it[1]}</button>`).join('')+'</div>'}
const _ih2=infoHTML;infoHTML=function(k){
if(k==='rc')return ['Что дают эффекты',ST.map(s=>`<p><b>${s[1]}</b> — ${STD[s[0]]}.</p>`).join('')+`<p class=mu>Личный эффект работает на шахте с руной (на Доске Рун — ${+(boardPower()*100).toFixed(1)}% на всех). Общий есть только у Легендарных и работает на всю игру. Ранги: Магическая 75%, Редкая 22%, Легендарная 3%.</p>`];
if(k.startsWith('mk:')){const i=+k.slice(3),m=MYTH[i];return [m.n,`<p>${m.d}.</p><p><b>Перезарядка:</b> 5 минут.</p><p><b>У вас:</b> ${S.myth[i]} шт.</p><p class=mu>Выпадает с любой руды. Базовый шанс от ${chancePercent(mythBase(0))} на угле до ${chancePercent(mythBase(MAXS-1))} на последней шахте.</p>`]}
const r=_ih2(k);if(Array.isArray(r)&&k.startsWith('s:')){r[1]=r[1].replace(/вмещает ([0-9.A-Za-z]+) руды/,(m)=>'вмещает '+fmt(capOf(+k.slice(2)))+' руды')}return r};
const _act2=act;act=async function(a,el){const x=a.split(':'),i=+x[1];
if(x[0]==='rf'&&x[1]==='x'){RF={r:-1,s:'',o:-1};render();return}
if(x[0]==='sw'){const s=S.sh[i],c=Math.ceil(30*Math.pow(4,i)*Math.pow(1.5,s.sw||0));if((s.sw||0)<60&&pay(c))s.sw=(s.sw||0)+1;save();render();return}
if(a==='reroll'){const cost=S.rc||50000;if(pay(cost)){const q=Math.random(),r=q<.7?0:q<.92?1:q<.985?2:3,nm=['Лавка','Рынок','Биржа','Порт','Гильдия','Караван','Торговый дом','Ярмарка'],s={id:'p'+Date.now(),q:Math.random(),r,n:nm[Math.floor(Math.random()*nm.length)]+' '+Math.floor(Math.random()*90+10)};S.sell.sp.push(s);const cur=S.sell.sp.find(v=>v.id===S.sell.eq);if(!cur||spotR(cur)<r)S.sell.eq=s.id;S.rc=cost+S.tot*.005;msg('Найдено: '+s.n+' ('+RAR[r][0]+')',true)}openM('sell');save();return}
const pc=S.pc;await _act2(a,el);if(S.pc!==pc)S.rc=50000};
function vUpg(){let h=`<div class='row v'><b>Общие улучшения</b><small>Покупаются за монеты. Каждый уровень даёт бонус ко всем шахтам. Максимум 50 уровней. После 25 уровня иконка становится улучшенной.</small></div>`;
ST.forEach((s,i)=>{const k=s[0],l=S.up[k]||0,c=Math.ceil(UPB[k]*Math.pow(1.6,l)),per=k==='afe'?2:4,u=cu('upi',UPI[i][l>=25?1:0],'u'+i+(l>=25?'s':'w'),72);h+=cd(u?`<img src='${u}'>`:ic('up'),s[1]+' ур.'+l,'+'+l*per+'% · '+STD[k]+(k==='lck'?' (общий множитель удачи аккаунта)':''),'u:'+k,btn('ug:'+k,l>=50?'МАКС':ic('up')+' +'+per+'% · '+fmt(c),l>=50||S.c<c))});return h}
function vEvents(){const e=ev(),T=10800000,n=Date.now(),next=T-(n%T);let h=`<div class='row v'><b>Игровые события</b><small>Каждые 3 часа на 20 минут запускается событие. Они меняются по кругу.</small></div>`;
if(e)h+=`<div class='row v' style='border-color:var(--ok)'><b>Сейчас: ${EVN[e.i].n}</b><small>${EVN[e.i].d}. Осталось ${fmtT(e.left)}</small></div>`;else h+=`<div class='row v'><b>Сейчас событий нет</b><small>Следующее: ${EVN[Math.floor((n+next)/T)%4].n} через ${fmtT(next/1000)}</small></div>`;
EVN.forEach((x,i)=>{const u=cu('evb',EVB[i],'e'+i,80);h+=`<div class=row><div class=ci>${u?`<img src='${u}'>`:ic('scroll')}</div><div class=cb><b>${x.n}</b><small>${x.d}</small></div></div>`});return h}
