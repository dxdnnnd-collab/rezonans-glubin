const ICONS={coin:"<circle cx=12 cy=12 r=10 fill='#ffc83d' stroke='#b8860b' stroke-width=2 /><path d='M12 6v12M9 9h5a2 2 0 010 3h-4a2 2 0 000 3h5' stroke='#8a5a00' fill=none stroke-width=1.8 />",lift:"<path d='M5 3h14v18H5z' fill=none stroke=currentColor stroke-width=2 /><path d='M12 7v10M8 13l4 4 4-4' fill=none stroke=currentColor stroke-width=2 />",box:"<path d='M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10' fill=none stroke=currentColor stroke-width=2 />",plus:"<path d='M12 5v14M5 12h14' stroke=currentColor stroke-width=3 />",up:"<path d='M12 19V5M6 11l6-6 6 6' stroke=currentColor stroke-width=3 fill=none />",miner:"<path d='M4 15a8 8 0 0116 0z' fill='#ffd23f' /><rect x=3 y=15 width=18 height=3 rx=1 fill='#e0a800' /><circle cx=12 cy=8 r=1.6 fill='#fff' />",tie:"<path d='M9 3h6l-1.5 4 2 11-3.5 3-3.5-3 2-11z' fill=currentColor />",gem:"<path d='M6 4h12l4 6-10 11L2 10z' fill='#5ec8ff' stroke='#1b7fb5' stroke-width=1.5 /><path d='M2 10h20M9 4l3 17M15 4l-3 17' stroke='#1b7fb5' fill=none />",bomb:"<circle cx=11 cy=14 r=7 fill='#222' stroke='#777' /><path d='M16 8l3-3M19 3v3M17 5h4' stroke='#ffc83d' stroke-width=2 />",trophy:"<path d='M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 21h8' fill=none stroke=currentColor stroke-width=2 />",lock:"<rect x=5 y=11 width=14 height=10 rx=2 fill=currentColor /><path d='M8 11V8a4 4 0 018 0v3' fill=none stroke=currentColor stroke-width=2 />",star:"<path d='M12 2l3 7 7 .6-5.3 4.6 1.7 7.3L12 17.8 5.6 21.5l1.7-7.3L2 9.6 9 9z' fill='#ffc83d' />",clock:"<circle cx=12 cy=12 r=9 fill=none stroke=currentColor stroke-width=2 /><path d='M12 7v5l3 2' stroke=currentColor stroke-width=2 fill=none />",tv:"<rect x=3 y=5 width=18 height=12 rx=2 fill=none stroke=currentColor stroke-width=2 /><path d='M10 8l5 3-5 3z' fill=currentColor /><path d='M8 21h8' stroke=currentColor stroke-width=2 />",gift:"<rect x=3 y=9 width=18 height=12 rx=1 fill=currentColor /><path d='M12 9v12M3 13h18' stroke='#241640' stroke-width=2 /><path d='M12 9C9 3 5 6 8 9zM12 9c3-6 7-3 4 0z' fill=none stroke=currentColor stroke-width=2 />",tool:"<path d='M14 4a5 5 0 00-4 7L3 18l3 3 7-7a5 5 0 007-4l-3 3-3-1-1-3z' fill=currentColor />",fire:"<path d='M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 2-4 3-7 1 1 2 2 2 3 1-2 1-5 1-8z' fill='#ff7a3d' />",check:"<path d='M4 12l5 5L20 6' stroke=currentColor stroke-width=3 fill=none />",wave:"<path d='M2 12h3l2-6 3 12 3-12 2 6h7' stroke=currentColor stroke-width=2.5 fill=none />",gear:"<circle cx=12 cy=12 r=3.2 fill=none stroke=currentColor stroke-width=2 /><path d='M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1' stroke=currentColor stroke-width=2.4 />",pick:"<path d='M3 9Q12 1 21 9' fill=none stroke=currentColor stroke-width=2.6 /><path d='M12 5v17' stroke=currentColor stroke-width=3 />",rune:"<path d='M12 2l8 10-8 10-8-10z' fill=none stroke=currentColor stroke-width=2 /><path d='M12 7l3 5-3 5-3-5z' fill=currentColor />",scroll:"<path d='M6 3h12v15a3 3 0 01-3 3H6a3 3 0 003-3V6a3 3 0 00-3-3z' fill=none stroke=currentColor stroke-width=2 /><path d='M10 8h5M10 12h5' stroke=currentColor stroke-width=2 />",chest:"<path d='M3 10h18v10H3zM3 10a9 5 0 0118 0' fill=none stroke=currentColor stroke-width=2 /><rect x=10 y=12 width=4 height=4 fill=currentColor />",x:"<path d='M5 5l14 14M19 5L5 19' stroke=currentColor stroke-width=3 />",music:"<path d='M9 18V5l11-2v13' fill=none stroke=currentColor stroke-width=2 /><circle cx=7 cy=18 r=2.5 fill=currentColor /><circle cx=18 cy=16 r=2.5 fill=currentColor />"};
const ic=n=>`<svg class=ic><use href='#i-${n}'/></svg>`;
let tab='m',sub='b',ADM='',TOP=[],OFF=0,MD=null,MPICK=null,GT='d',dg=null;
const btn=(a,t,d,c)=>`<button class='btn ${c||''}' data-a='${a}' ${d?'disabled':''}>${t}</button>`;
const IMG={};
function crop(sh,r,key,mx){if(IMG[key])return IMG[key];const im=SHT[sh];if(!im)return '';const s=(mx||96)/Math.max(r[2],r[3]),c=document.createElement('canvas');c.width=Math.max(1,Math.round(r[2]*s));c.height=Math.max(1,Math.round(r[3]*s));c.getContext('2d').drawImage(im,r[0],r[1],r[2],r[3],0,0,c.width,c.height);return IMG[key]=c.toDataURL()}
const oreImg=i=>crop('ores',ORES[i%12],'o'+i);
const runeImg=id=>{const o=id/3|0,r=id%3;return o<6?crop('Runs',RUNS[r*6+o],'r'+id,72):crop('Runes',RUNES[r*6+o-6],'r'+id,72)};
const mythImg=k=>crop('RunsKnight',MYR[k],'m'+k,80);
const uniqImg=()=>crop('RunsKnight',UNIQ,'uq',80);
const crewImg=k=>crop('crew',CREW[k],'c'+k,80);
function buildUI(){document.documentElement.dataset.th=S.th;
$('app').innerHTML=`<svg width=0 height=0 style='position:absolute'>${Object.keys(ICONS).map(k=>`<symbol id=i-${k} viewBox='0 0 24 24'>${ICONS[k]}</symbol>`).join('')}</svg>
<div id=top><button class=gear data-a=set aria-label="Настройки">${ic('gear')}</button><div id=clk></div><div class=sp1></div><div class=chip data-a='nv:s'><span id=cn></span><button class=pl data-a='nv:s'>+</button></div><div class=chip data-a='nv:s'><span id=sn></span><button class=pl data-a='nv:s'>+</button></div></div>
<div id=mw><button id=gift class=ov data-a=gift>${ic('gift')}<span id=gt></span></button><div id=depth class=ov></div><button id=x2 class=ov data-a=ad></button><div id=mine><canvas id=cv></canvas></div></div>
<div class=tabs id=subt><button data-a='sb:b' class=on>Шахта</button><button data-a='sb:q'>Миссии</button><button data-a='sb:t'>Топ</button><button data-a='sb:o'>Ещё</button></div>
<div id=msg></div><div id=panel></div>
<nav id=nav aria-label="Основное меню">${[['m','Шахта','pick'],['u','Улучшения','up'],['r','Руны','rune'],['e','События','scroll'],['s','Магазин','chest']].map(n=>`<button data-a='nv:${n[0]}' id=nv${n[0]}>${ic(n[2])}${n[1]}</button>`).join('')}</nav>
<div id=md class=md><div class=mc><div class=mh><b id=mt></b><button class=xb data-a=close aria-label="Закрыть">${ic('x')}</button></div><div id=mb></div></div></div>
<div id=mg><div class=bx><b id=mgt></b><small style='display:block;opacity:.7'>Нажми, когда белая полоска в зелёной зоне</small><div id=bar><div id=zone></div><div id=ptr></div></div><button class='btn g w' id=bm>ВЗРЫВ</button></div></div>
<input type=file id=fi accept='audio/*' style='display:none'>`;
cv=$('cv');cx=cv.getContext('2d');
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();tapAt(e.clientX-r.left,e.clientY-r.top,e.clientX,e.clientY)});
$('bm').onclick=boom;
$('fi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f){const ok=await addCust(f);msg(ok?'Трек добавлен':'Не удалось добавить (максимум 3)',ok);if(MD==='set')openM('set')}};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(el&&!el.disabled)act(el.dataset.a,el)});
document.addEventListener('input',e=>{const k=e.target.dataset.r;if(k){S[k]=+e.target.value/100;setVol();if(k==='vs')sfx('buy')}});
document.addEventListener('pointerdown',()=>{musicOn();actx()},{once:true})}
function msg(t,ok){const m=$('msg');if(!m)return;m.textContent=t;m.style.color=ok===false?'var(--bad)':'var(--ok)';clearTimeout(msg.t);msg.t=setTimeout(()=>m.textContent='',4500)}
const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
function spark(x,y){for(let i=0;i<4;i++){const s=document.createElement('i');s.className='sparkp';s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',(Math.random()*100-50)+'px');s.style.setProperty('--dy',(-Math.random()*70-10)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),700)}}
function cd(icon,title,subt,info,acts){return `<div class=row><div class=ci>${icon}</div><div class=cb><b>${title}</b>${info?btn('info:'+info,'!',0,'i'):''}<small>${subt}</small></div><div class=ca>${acts}</div></div>`}
function lvB(a,b,r,l,cap){if(l>=cap)return btn(a,'МАКС',1);let k=Math.min(kf(b,r,l),cap-l);const c=lc(b,r,l,k);return btn(a,ic('up')+' '+(k>1?'+'+k+' · ':'')+fmt(c),S.c<c)}
function slotB(sl){const id=sl==='b'?S.board:S.eq[sl];return btn('rs:'+sl,id!=null?`<img src='${runeImg(id)}' style='height:18px;vertical-align:middle'>`:ic('rune')+' Руна',0,'p')}
function vMine(){let h=`<div class=seg>${[1,10,'M'].map(m=>`<button data-a='md${m}' class='${mode===m?'on':''}'>${m==='M'?'Макс':'×'+m}</button>`).join('')}</div>`;
const T=2*S.sh.length*RH/espd()+.8;
h+=cd(ic('lift'),'Лифт','ур.'+S.el.l+' · '+fmt(ecap())+' руды за рейс','el',lvB('el',30,1.5,S.el.l,99)+btn('eg',S.el.mg?ic('tie')+' ×2 '+ic('check'):ic('tie')+' ×2 · 2.5K',S.el.mg||S.c<2500,'g')+slotB('b'));
h+=cd(ic('box'),'Склад','ур.'+S.wh.l+' · перевозка '+fmt(wrate())+'/с','wh',lvB('wl',25,1.5,S.wh.l,99)+btn('wg',S.wh.mg?ic('tie')+' ×2 '+ic('check'):ic('tie')+' ×2 · 2K',S.wh.mg||S.c<2000,'g'));
S.sh.forEach((s,i)=>{const hc=40*Math.pow(4,i)*Math.pow(2.5,s.m-1),mc=400*Math.pow(6,i);h+=cd(`<img src='${oreImg(i)}'>`,(i+1)+'. '+NM[i%12],'ур.'+s.l+' · '+TIERS[tierOf(s.l)]+' кирка · шахтёры '+s.m+'/'+MAXM+' · '+fmt(pr(i))+' руды/с','s:'+i,lvB('sl:'+i,10*Math.pow(4,i),1.3,s.l,MAXLV)+btn('sm:'+i,s.m<MAXM?ic('miner')+' '+fmt(hc):ic('miner')+' макс',s.m>=MAXM||S.c<hc,'p')+btn('sg:'+i,s.mg?ic('tie')+' ×3 '+ic('check'):ic('tie')+' ×3 · '+fmt(mc),s.mg||S.c<mc,'g')+slotB(i))});
const n=S.sh.length,nc=120*Math.pow(5,n);if(n<MAXS)h+=cd(`<div class=ci style='border:0'>${ic('plus')}</div>`,'Новая шахта','Глубже — богаче руда: '+NM[n%12],'ns',btn('ns','Построить · '+fmt(nc),S.c<nc,'g'));return h}
function vMiss(){let h=`<div class='row v'><b>${ic('wave')} Резонанс: +${R.v*12}%</b><small>Тапай по шахте, когда кольцо касается белого круга. 10 идеальных ударов подряд запускают Каскад.</small></div>`;
S.ms.forEach((m,i)=>{const p=Math.min(S[m.k]-m.p0,m.tg),ok=p>=m.tg,rw=Math.max(ips()*240,200);h+=`<div class='row v'><b>${m.n}</b><small>${fmt(p)} / ${fmt(m.tg)} · награда ${fmt(rw)}</small><div class=bar><i style='width:${p/m.tg*100}%'></i></div>${btn('qc:'+i,ok?'Забрать награду':'В процессе',!ok,'g w')}</div>`});
const rd=Date.now()>=S.dyn;h+=`<div class='row v'><b>${ic('bomb')} Динамит</b><small>${rd?'Попади в зелёную зону — получи кучу монет':'Перезарядка: '+Math.ceil((S.dyn-Date.now())/1000)+' с'}</small>${btn('dyn','Взорвать',!rd,'p w')}</div>`;return h}
function maskId(r){const k=Math.max(5,Math.min((r.idlen||10)-5,10));return '*'.repeat(k)+'#####'.replace(/#/g,'#')+''}
function vTop(){let h=`<div class='row v'><b>Ваше имя в рейтинге</b><input type=text id=nm maxlength=16 value='${S.name.replace(/[^0-9A-Za-zА-Яа-яЁё _.-]/g,'')}' placeholder='Имя (от 2 символов)'>${btn('name','Сохранить',0,'g w')}</div>`;
TOP.forEach(r=>{const idm='*'.repeat(Math.max(5,Math.min((r.idlen||10)-5,10)))+r.tail;h+=`<div class=row style='${r.me?'border-color:var(--ac)':''}'><b style='width:26px'>${r.rank}</b><div class=cb><b>${String(r.name).replace(/[<>&]/g,'')}</b><small>${idm}</small></div><b>${fmt(r.score)}</b></div>`});if(!TOP.length)h+='<div class=row>Загрузка...</div>';return h}
function vMore(){const q=gain();let h=cd(ic('star'),'Инвесторы','Сброс шахты ради бонуса +8% за каждого. Сейчас: '+S.ing,null,btn('pres',q<1?'Нужно 200K за забег':'Получить: '+q,q<1,'p'));
if(OFF>0)h+=cd(ic('clock'),'Оффлайн: +'+fmt(OFF),'Удвоить за рекламу',null,btn('off','Ещё ×2',0,'g'));
h+=cd(ic('tv'),'Смотреть рекламу','Бонус ×2 на 2 минуты',null,btn('ad','Смотреть',0,'g'));
h+=`<div class='row v'><b>${ic('trophy')} Достижения ${S.ac.length}/${A.length}</b><small>Каждое даёт +1% ко всему</small></div>`;A.forEach((a,i)=>{h+=`<div class=row><div>${ic(S.ac.includes(i)?'trophy':'lock')} ${a.n}</div><small>+1%</small></div>`});return h}
const A=[];[1e3,1e5,1e7,1e9].forEach(v=>A.push({n:'Накопить '+fmt(v)+' монет',f:()=>S.all>=v}));[100,1000].forEach(v=>A.push({n:v+' тапов',f:()=>S.tc>=v}));[3,6,10].forEach(v=>A.push({n:'Шахт: '+v,f:()=>S.sh.length>=v}));[10,100].forEach(v=>A.push({n:'Идеальных ударов: '+v,f:()=>S.pf>=v}));A.push({n:'Первое перерождение',f:()=>S.pc>=1});
function vUpg(){let h=`<div class='row v'><b>Общие улучшения</b><small>Покупаются за монеты. Каждый уровень даёт бонус ко всем шахтам. Максимум 50 уровней.</small></div>`;ST.forEach(s=>{const k=s[0],l=S.up[k]||0,c=Math.ceil(UPB[k]*Math.pow(1.6,l)),per=k==='afe'?2:4;h+=cd(ic('up'),s[1]+' ур.'+l,'+'+l*per+'% · '+STD[k],'u:'+k,btn('ug:'+k,l>=50?'МАКС':ic('up')+' +'+per+'% · '+fmt(c),l>=50||S.c<c))});return h}
function vRunes(){const eqc={};Object.values(S.eq).concat([S.board]).filter(x=>x!=null).forEach(id=>{eqc[id]=(eqc[id]||0)+1});
let h=`<div class='row v'><b>Руны</b>${btn('info:run','!',0,'i')}<small>Выпадают при добыче руды. Надевайте на шахты и на Доску Удачи (кнопка «Руна» в карточках на вкладке Шахта).</small></div>`;
h+=`<div class='row v'><b>Мифические руны</b><small>Активные умения, перезарядка 5 минут</small><div class=grid style='margin-top:6px'>${MYTH.map((m,k)=>{const cdn=Math.max(0,(S.mcd[k]-Date.now())/1000);return `<div class=tile><img src='${mythImg(k)}'><div style='color:${m.c}'><b>${m.n}</b></div><div>x${S.myth[k]}</div>${btn('my:'+k,cdn>0?fmtT(cdn):'Применить',!S.myth[k]||cdn>0,'p w')}</div>`}).join('')}</div></div>`;
h+=`<div class='row'><div class=ci><img src='${uniqImg()}'></div><div class=cb><b>Руна ${S.topName||'Лидера'}</b><small>${S.uq?(S.top1?'Вы №1: +70% ко всему':'+30% ко всему'):'Не получена. Введите код RUNE в настройках.'}</small></div></div>`;
const ids=Object.keys(S.rn).map(Number).filter(id=>S.rn[id]>0).sort((a,b)=>b-a);
h+=`<div class='row v'><b>Инвентарь</b><small>${ids.length?'Нажмите на руну, чтобы увидеть эффект':'Пока пусто — добывайте руду'}</small><div class=grid style='margin-top:6px'>${ids.map(id=>{const q=rinfo(id);return `<div class=tile data-a='ri:${id}'><img src='${runeImg(id)}'><div><span class=pill style='background:${RCOL[q.r]}'>${RANKS[q.r]}</span></div><div>${NM[q.o]} x${S.rn[id]-(eqc[id]||0)}</div></div>`}).join('')}</div></div>`;return h}
function vEvents(){const e=ev(),T=10800000,n=Date.now(),next=T-(n%T);let h=`<div class='row v'><b>Игровые события</b><small>Каждые 3 часа на 20 минут запускается событие. Они меняются по кругу.</small></div>`;
if(e)h+=`<div class='row v' style='border-color:var(--ok)'><b>Сейчас: ${EVN[e.i].n}</b><small>${EVN[e.i].d}. Осталось ${fmtT(e.left)}</small></div>`;else h+=`<div class='row v'><b>Сейчас событий нет</b><small>Следующее: ${EVN[Math.floor((n+next)/T)%4].n} через ${fmtT(next/1000)}</small></div>`;
EVN.forEach((x,i)=>{h+=`<div class=row><div class=ci>${ic('scroll')}</div><div class=cb><b>${x.n}</b><small>${x.d}</small></div></div>`});return h}
function vShop(){let h=`<div class='row v'><b>${ic('gem')} Духовные камни: ${S.sp}</b><small>Донат-валюта. Пополняется только по кодам.</small></div>`;
h+=`<div class='row v'><b>Зелья</b>`;POT.forEach((p,i)=>{h+=`<div class=row style='margin:6px 0 0'><div class=cb><b>${p.n}</b><small>${p.d} · у вас: ${S.pot[i]||0}</small></div><div class=ca>${btn('pb:'+i,ic('gem')+' '+p.p,S.sp<p.p,'p')}${btn('pu:'+i,'Выпить',!(S.pot[i]>0),'g')}</div></div>`});h+=`</div><div class='row v'><b>Постоянные бустеры</b>`;
BST.forEach((b,i)=>{h+=`<div class=row style='margin:6px 0 0'><div class=cb><b>${b.n}</b><small>${b.d}</small></div><div class=ca>${S.bst[i]?btn('x','Куплено',1):btn('bb:'+i,ic('gem')+' '+b.p,S.sp<b.p,'p')}</div></div>`});
h+=`</div><div class='row v'><b>Скины</b><small>Скоро появятся скины шахтёров и шахт.</small></div>`;return h}
function view(){if(tab==='m'){if(sub==='b')return vMine();if(sub==='q')return vMiss();if(sub==='t')return vTop();return vMore()}return {u:vUpg,r:vRunes,e:vEvents,s:vShop}[tab]()}
function render(){const P=$('panel');if(!P)return;const h=view();if(P._h!==h && !(tab==='m'&&sub==='t'&&document.activeElement?.id==='nm')){P._h=h;P.innerHTML=h}
$('subt').style.display=tab==='m'?'flex':'none';
document.querySelectorAll('#nav button,#subt button').forEach(b=>{
  const active=b.id==='nv'+tab || b.dataset.a==='sb:'+sub;
  b.classList.toggle('on',active);
  b.setAttribute('aria-pressed',String(active));
});
}
function openM(k){MD=k;const r=mdContent(k);$('mb').scrollTop=0;$('mt').innerHTML=r[0];$('mb').innerHTML=r[1];$('md').style.display='flex';sfx('open')}
function closeM(){MD=null;$('md').style.display='none';sfx('close')}
function runeText(id){const q=rinfo(id);let t=`<p><b>Личный эффект:</b> +${Math.round(q.pv*100)}% к «${STN[q.ps]}» (${STD[q.ps]}) на шахте, где надета руна. На Доске Рун — ${+(boardPower()*100).toFixed(1)}% от этого на все шахты.</p>`;if(q.gs)t+=`<p><b>Общий эффект:</b> +${(q.gv*100).toFixed(1)}% к «${STN[q.gs]}» для всей игры, пока руна надета где угодно.</p>`;return t}
function mdContent(k){
if(k==='set')return settingsHTML();
if(k==='adm')return adminHTML();
if(k==='sell')return sellHTML();
if(k==='gift')return giftHTML();
if(k.startsWith('i:'))return infoHTML(k.slice(2));
if(k.startsWith('rp:'))return runePickHTML(k.slice(3));
return ['','']}
function infoHTML(k){const T=2*S.sh.length*RH/espd()+.8;
if(k==='el')return ['Лифт',`<p>Возит руду из шахт на склад.</p><p><b>Вместимость:</b> ${fmt(ecap())} руды за рейс<br><b>Скорость:</b> ${fmt(espd())} пикс/с<br><b>Рейс:</b> ~${T.toFixed(1)} с<br><b>Пропускная способность:</b> ${fmt(ecap()/T)} руды/с</p><p><b>Улучшение уровня:</b> +10 к вместимости и +12% к скорости. Сейчас ур. ${S.el.l}.</p><p><b>Менеджер ×2:</b> удваивает вместимость и скорость лифта навсегда. ${S.el.mg?'Куплен — стоит наверху у лифта.':'Стоит 2.5K.'}</p><p><b>Доска Рун:</b> руна на доске действует на все шахты на ${+(boardPower()*100).toFixed(1)}% силы.</p>`];
if(k==='wh')return ['Склад',`<p>Принимает руду от лифта и продаёт её по индексу продаж.</p><p><b>Перевозка:</b> ${fmt(wrate())} руды/с (6 за уровень). Перевозчиков: ${S.cr.n}.</p><p><b>Текущий курс продажи:</b> ×${sellM().toFixed(2)} (диапазон ×${sellRange()[0].toFixed(2)} – ×${sellRange()[1].toFixed(2)}). Нажмите на склад в шахте, чтобы открыть индекс продаж.</p><p><b>Менеджер ×2:</b> удваивает скорость перевозки навсегда. ${S.wh.mg?'Куплен.':'Стоит 2K.'}</p>`];
if(k==='ns'){const n=S.sh.length;return ['Новая шахта',`<p>Следующая шахта: <b>${NM[n%12]}</b>. Руда стоит в ${(vv(n)/vv(0)).toFixed(0)} раз дороже угля.</p><p>Цена постройки: ${fmt(shaftPrice(n))} монет. Максимум шахт: ${MAXS}.</p><p>Базовый шанс мифической руны здесь: ${(mythBase(n)*100).toExponential(2)}% на каждую руду. Чем глубже — тем выше.</p>`]}
if(k.startsWith('s:')){const i=+k.slice(2),s=S.sh[i],t=tierOf(s.l),per=pr(i),val=vv(i)*stat('mon',i)*glob()*mult()*sellM(),L=stat('lck',i)*lckM();return [(i+1)+'. '+NM[i%12],`<p>Добывает <b>${NM[i%12]}</b>. Цена руды: ${fmt(vv(i))} × бонусы = ${fmt(val)} монет.</p><p><b>Добыча:</b> ${fmt(per)} руды/с → до ${fmt(per*val)} монет/с (если лифт и склад успевают).</p><p><b>Кирка:</b> ${TIERS[t]} (уровни ${TRANGE[t]}). +${Math.round(TINC[t]*100)}% к добыче за каждый уровень, сейчас множитель ×${lvMult(s.l).toFixed(2)}. Новая кирка даёт бонус за уровень выше. Максимум ур. ${MAXLV}.</p><p><b>Шахтёры:</b> ${s.m}/${MAXM}. Каждый добывает 0.5 руды/с без усилений.</p><p><b>Менеджер ×2:</b> удваивает добычу этой шахты навсегда. Стоит ${fmt(mgrC(i))}. ${s.mg?'Куплен — стоит у входа к лифту.':''}</p><p><b>Куча у лифта:</b> вмещает ${fmt(sc(i))} руды, сейчас ${fmt(s.st)}. Полная куча останавливает добычу.</p><p><b>Руны:</b> шанс обычной руны ${(dropRates(i)[0]*100).toFixed(3)}% на руду; шанс мифической ${(dropRates(i)[1]*100).toExponential(2)}%.</p>`]}
if(k.startsWith('u:')){const s=k.slice(2),l=S.up[s]||0;return [STN[s],`<p>Увеличивает: ${STD[s]}.</p><p>Уровень ${l}/50. Каждый уровень даёт +${s==='afe'?2:4}% ко всем шахтам. Сейчас +${l*(s==='afe'?2:4)}%.</p>`]}
if(k==='run')return ['Руны — подробности',`<p><b>Как выпадают:</b> при добыче руды. Руда определяет вид руны: всего 3 руны на каждую из 12 руд.</p><p><b>Ранги и шансы:</b> Магическая 75%, Редкая 22%, Легендарная 3% (шанс на руду ≈ 0.04%, растёт от Удачи).</p><p><b>Эффекты:</b> Личный действует только на шахте, где надета руна. Общий есть только у Легендарных и действует на всю игру, пока руна надета где угодно.</p><p><b>Доска Рун:</b> обе характеристики действуют на все шахты на ${+(boardPower()*100).toFixed(1)}% силы.</p><p><b>Что усиливают:</b> Эффективность, Добычу, Удачу, Деньги, Каскад, Клик, AFK доход, AFK эффективность.</p><p><b>Мифические:</b> 6 штук, выпадают с любой руды. Базовый шанс от 10⁻¹³% на угле до 0.00001% на последней шахте.</p><p><b>Руна Лидера:</b> одна на всех, по коду RUNE. +30% ко всему, а у игрока №1 по деньгам +70%.</p>`];
return ['','']}
function runePickHTML(sl){MPICK=sl;const eqc={};Object.values(S.eq).concat([S.board]).filter(x=>x!=null).forEach(id=>{eqc[id]=(eqc[id]||0)+1});const cur=sl==='b'?S.board:S.eq[sl];const ids=Object.keys(S.rn).map(Number).filter(id=>S.rn[id]-(eqc[id]||0)>0&&id!==cur).sort((a,b)=>b-a);
let h=cur!=null?`<div class=tile style='margin-bottom:6px'><img src='${runeImg(cur)}'><div><b>${rinfo(cur).name}</b></div>${runeText(cur)}${btn('ru:'+sl,'Снять',0,'r w')}</div>`:'<p class=mu>Слот пуст</p>';
h+=ids.length?`<p class=mu>Выберите руну:</p><div class=grid>${ids.map(id=>{const q=rinfo(id);return `<div class=tile data-a='re:${id}'><img src='${runeImg(id)}'><div><span class=pill style='background:${RCOL[q.r]}'>${RANKS[q.r]}</span></div><div>${NM[q.o]}</div><div class=mu>+${Math.round(q.pv*100)}% ${STN[q.ps]}</div></div>`}).join('')}</div>`:'<p class=mu>Нет свободных рун.</p>';return [sl==='b'?'Доска Удачи':'Руна для шахты '+(+sl+1),h]}
function sellHTML(){const r=sellRange(),m=sellM(),q=sellQ();const list=S.sell.sp.slice().sort((a,b)=>b.q-a.q);
let h=`<p>Курс продажи руды плавно меняется между ×${r[0].toFixed(2)} и ×${r[1].toFixed(2)}. Сейчас: <b style='font-size:20px;color:var(--ac)'>×${m.toFixed(2)}</b></p><p class=mu>Лучшие Места Продаж поднимают и нижний, и верхний предел. Минимум ×0.1, максимум ×3.5.</p>${btn('reroll','Искать место продаж · 50K',S.c<50000,'p w')}<p><b>Ваши места:</b></p>`;
list.forEach((s,i)=>{const on=s.id===S.sell.eq;h+=`<div class=row><div class=cb><b>${i+1}. ${s.n}</b><small>Качество ${Math.round(s.q*100)}% · пределы ×${(.1+s.q*1.4).toFixed(2)} – ×${(1.5+s.q*2).toFixed(2)}</small></div>${btn('se:'+s.id,on?'Надето':'Надеть',on,'g')}</div>`});if(!list.length)h+='<p class=mu>Пока нет мест. Базовые пределы ×0.10 – ×1.50.</p>';return ['Индекс продаж',h]}
function giftHTML(){const dm=S.pt/60,wm=S.ptw/60;let h=`<div class=seg><button data-a='gt:d' class='${GT==='d'?'on':''}'>Ежедневная</button><button data-a='gt:w' class='${GT==='w'?'on':''}'>Еженедельная</button></div>`;
const L=GT==='d'?DAILY:WEEKLY,cl=GT==='d'?S.dcl:S.wcl,mn=GT==='d'?dm:wm;h+=`<p class=mu>Время в игре ${GT==='d'?'сегодня':'на этой неделе'}: ${fmtT(mn*60)}</p>`;
L.forEach((r,i)=>{const ok=mn>=r.m,got=cl.includes(i),txt=[r.c?'монеты на '+fmtT(r.c)+' дохода':'',r.p?POT[r.p[0]].n+' ×'+r.p[1]:''].filter(Boolean).join(' + ');h+=`<div class='row'><div class=cb><b>${r.m>=60?(r.m/60)+' ч':r.m+' мин'} в игре</b><small>${txt}</small><div class=bar><i style='width:${Math.min(100,mn/r.m*100)}%'></i></div></div>${btn('gc:'+i,got?'Получено':ok?'Забрать':'Ещё нет',got||!ok,'g')}</div>`});return [GT==='d'?'Ежедневная награда':'Еженедельная награда',h]}
function settingsHTML(){const tl=trackList();let h=`${webApp.settings()}<p><b>Оформление</b></p><div class=seg><button data-a='th:twi' class='${S.th==='twi'?'on':''}'>Сумерки</button><button data-a='th:sys' class='${S.th==='sys'?'on':''}'>Системное</button></div>
<p><b>${ic('music')} Звук</b></p><p class=mu>Музыка</p><input type=range data-r=vm min=0 max=100 value=${Math.round(S.vm*100)}><p class=mu>Звуковые эффекты</p><input type=range data-r=vs min=0 max=100 value=${Math.round(S.vs*100)}>${btn('mute',S.mute?'Включить звук':'Выключить звук',0,'p w')}
<p><b>Плейлист</b></p>`;
tl.forEach((t,i)=>{h+=`<div class=row><div class=cb><b>${esc7(t.n)}</b><small>${t.u?'Системный':'Ваш трек'}${i===curTr&&MU._on?' · играет':''}</small></div>${btn('tr:'+i,'Играть',0,'g')}${t.u?'':btn('td:'+t.id,'Удалить',0,'r')}</div>`});
h+=btn('ta','Добавить свой трек ('+CUST.length+'/3)',CUST.length>=3,'p w');
h+=`<p><b>Айди</b></p><p class=mu>Хранится на устройстве. В рейтинге показывается публичный ID или последние 5 символов. Не делитесь личным ID.</p><input type=text readonly value='${esc7(S.dev)}'>${btn('idc','Скопировать',0,'g w')}<input type=text id=idi placeholder='Введите ID рейтинга'>${btn('idr','Восстановить',0,'p w')}
<p><b>Гифт-код</b></p><input type=text id=ci placeholder='Введите код' autocapitalize=characters>${btn('redeem','Активировать',0,'g w')}
<p><b>Аккаунт</b></p><p class=mu>Прогресс хранится на устройстве. ID используется для рейтинга и гифт-кодов, он не восстанавливает шахты.</p>${btn('adm','Админ-панель',0,'w')}`;return ['Настройки',h]}
function adminHTML(){return ['Админ-панель',`<p class=mu>Создание кода активации. Раздайте код игрокам — они вводят его в Настройках.</p><input type=text id=ac placeholder='Код активации (например SUMMER24)'>${btn('rnd','Случайный код',0,'w')}<select id=ak><option value=money>Деньги (значение = секунд дохода)</option><option value=boost>Бонус-множитель (значение = ×, доп. = секунд)</option><option value=stones>Духовные камни (значение = количество)</option><option value=potion>Зелье (значение = номер 0-4, доп. = штук)</option><option value=rune>Руна Лидера (значение = 1)</option></select><input type=number id=av placeholder='Значение'><input type=number id=ad placeholder='Дополнительно (секунды / штук)'><input type=number id=am placeholder='Сколько игроков' value=100><input type=number id=ay placeholder='Срок жизни, дней (пусто = бессрочно)'>${btn('mk','Создать код',0,'g w')}<p class=mu>Зелья: 0 дохода, 1 клика, 2 удачи, 3 мешок монет, 4 каскада.</p>`]}
const POTN=0;
function pay(c){if(S.c>=c){S.c-=c;S.upg++;sfx('buy');return true}sfx('err');return false}
function giveR(r){
  const rewards=[];
  if(r.c){const amount=Math.max(ips()*r.c,500);add(amount);rewards.push('Монеты: +'+fmt(amount))}
  if(r.p){
    const [id,count]=r.p;
    S.pot[id]=(S.pot[id]||0)+count;
    rewards.push(POT[id].n+' ×'+count);
  }
  return rewards.join('<br>');
}
async function act(a,el){const [x,y,z]=a.split(':'),i=+y;
if(a==='close')return closeM();
if(a.startsWith('md')){mode=a==='mdM'?'M':+a.slice(2)}
else if(x==='nv'){tab=y;sfx('tap')}else if(x==='sb'){sub=y;sfx('tap');if(y==='t')loadTop()}
else if(x==='info')openM('i:'+a.slice(5));
else if(a==='set')openM('set');else if(a==='gift')openM('gift');else if(a==='sell')openM('sell');
else if(x==='gt'){GT=y;openM('gift')}
else if(x==='gc'){const L=GT==='d'?DAILY:WEEKLY,cl=GT==='d'?S.dcl:S.wcl,r=L[i],mn=(GT==='d'?S.pt:S.ptw)/60;if(r&&mn>=r.m&&!cl.includes(i)){cl.push(i);const reward=giveR(r);sfx('claim');save();msg('Награда получена!',true);PQ.push(['Награда получена',reward])}openM('gift')}
else if(a==='th:twi'||a==='th:sys'){S.th=y;document.documentElement.dataset.th=S.th;openM('set')}
else if(a==='mute'){S.mute=S.mute?0:1;setVol();openM('set')}
else if(x==='tr'){playTr(i);openM('set')}
else if(x==='td'){await delCust(y);openM('set')}
else if(a==='ta'){$('fi').click()}
else if(a==='idc'){try{await navigator.clipboard.writeText(S.dev);msg('Айди скопирован',true)}catch(e){msg('Не удалось скопировать',false)}}
else if(a==='idr'){const v=($('idi').value||'').trim();if(/^[a-zA-Z0-9_-]{8,64}$/.test(v)){S.dev=v;try{localStorage.setItem('rg_id',v)}catch(e){}msg('Айди восстановлен',true);openM('set')}else msg('Неверный Айди',false)}
else if(a==='redeem')return redeem();else if(a==='mk')return mkc();else if(a==='rnd')return rnd();
else if(a==='adm'){const p=prompt('Админ-пароль:');if(p){ADM=p;openM('adm')}}
else if(a==='reroll'){if(pay(50000)){const q=Math.pow(Math.random(),2.2),nm=['Лавка','Рынок','Биржа','Порт','Гильдия','Караван','Торговый дом','Ярмарка'];const s={id:'p'+Date.now(),q,n:nm[Math.floor(Math.random()*nm.length)]+' '+Math.floor(Math.random()*90+10)};S.sell.sp.push(s);const best=S.sell.sp.reduce((m,v)=>v.q>m.q?v:m,S.sell.sp[0]);if(!S.sell.eq||sellQ()<best.q)S.sell.eq=best.id;msg('Найдено: '+s.n+' ('+Math.round(q*100)+'%)',true)}openM('sell')}
else if(x==='se'){S.sell.eq=y;openM('sell')}
else if(x==='rs')openM('rp:'+y);
else if(x==='re'){if(MPICK==='b')S.board=i;else S.eq[MPICK]=i;refresh();sfx('claim');closeM()}
else if(x==='ru'){if(y==='b')S.board=null;else delete S.eq[y];refresh();closeM()}
else if(x==='ri'){const id=i,q=rinfo(id);$('mt').innerHTML=q.name;$('mb').innerHTML=`<div class=tile><img src='${runeImg(id)}'></div>${runeText(id)}`;$('md').style.display='flex';MD='ri'}
else if(x==='my')useMyth(i);
else if(x==='ug'){const k=y,l=S.up[k]||0;if(l<50&&pay(Math.ceil(UPB[k]*Math.pow(1.6,l)))){S.up[k]=l+1;refresh()}}
else if(x==='pb'){const p=POT[i];if(S.sp>=p.p){S.sp-=p.p;S.pot[i]=(S.pot[i]||0)+1;sfx('buy')}else sfx('err')}
else if(x==='pu'){if(S.pot[i]>0){S.pot[i]--;const p=POT[i];if(i<3)S.pe[i]=Math.max(Date.now(),S.pe[i]||0)+p.t*1000;else if(i===3)add(ips()*3600);else cascade();sfx('claim')}}
else if(x==='bb'){const b=BST[i];if(!S.bst[i]&&S.sp>=b.p){S.sp-=b.p;S.bst[i]=1;refresh();sfx('claim')}else sfx('err')}
else if(x==='el'){const l=S.el.l,k=kf(30,1.5,l);if(pay(lc(30,1.5,l,k)))S.el.l+=k}
else if(x==='wl'){const l=S.wh.l,k=kf(25,1.5,l);if(pay(lc(25,1.5,l,k)))S.wh.l+=k}
else if(x==='eg'){if(!S.el.mg&&pay(2500))S.el.mg=1}else if(x==='wg'){if(!S.wh.mg&&pay(2000))S.wh.mg=1}
else if(x==='sl'){const s=S.sh[i],b=10*Math.pow(4,i),k=Math.min(kf(b,1.3,s.l),MAXLV-s.l);if(k>0&&pay(lc(b,1.3,s.l,k)))s.l+=k}
else if(x==='sm'){const s=S.sh[i];if(s.m<MAXM&&pay(40*Math.pow(4,i)*Math.pow(2.5,s.m-1)))s.m++}
else if(x==='sg'){const s=S.sh[i];if(!s.mg&&pay(400*Math.pow(6,i)))s.mg=1}
else if(a==='ns'){const n=S.sh.length;if(n<MAXS&&pay(120*Math.pow(5,n))){S.sh.push({l:1,m:1,mg:0,st:0});msg('Новая шахта: '+NM[n%12],true);if(MD)closeM()}}
else if(x==='qc'){const m=S.ms[i];if(S[m.k]-m.p0>=m.tg){const q=Math.max(ips()*240,200);add(q);S.mc++;PQ.push(["Миссия выполнена","Монеты: +"+fmt(q)]);S.ms[i]=newM(S.ms.map(z=>z.k));msg('Миссия выполнена! +'+fmt(q),true);sfx('claim');vib([20,40,20])}}
else if(a==='dyn')dyn();
else if(a==='pres'){const q=gain();if(q>=1&&confirm('Сбросить шахту и получить инвесторов: '+q+'?')){S.ing+=q;S.pc++;S.c=0;S.tot=0;S.sh=[{l:1,m:1,mg:0,st:0}];S.el={l:1,mg:0};S.wh={l:1,mg:0};S.eq={};E={y:0,d:1,o:0,v:0,w:0};WO=0;WV=0;refresh();msg('Бонус инвесторов: +'+S.ing*8+'%',true)}}
else if(a==='off'){add(OFF);OFF=0;if(await Ads.rewarded())msg('Награда удвоена!',true)}
else if(a==='ad'){if(await Ads.rewarded()){S.bm=2;S.be=Date.now()+120000;msg('Бонус ×2 на 2 минуты!',true)}else msg('Реклама недоступна',false)}
else if(a==='name'){S.name=$('nm').value.trim().slice(0,16);await sub2();loadTop();msg('Имя сохранено',true)}
save();render()}
const TP=[{k:'tc',n:'Сделай тапов по шахте',b:40},{k:'ore',n:'Доставь руды на склад',b:200},{k:'upg',n:'Купи улучшений',b:6},{k:'pf',n:'Попади в ритм (идеально)',b:8},{k:'all',n:'Заработай монет',b:0}];
function newM(ex){const o=TP.filter(t=>!ex.includes(t.k)),t=o[Math.floor(Math.random()*o.length)];return {k:t.k,n:t.n,tg:t.k==='all'?Math.ceil(Math.max(ips()*200,500)):Math.ceil(t.b*(1+S.mc*.3)),p0:S[t.k]}}
function dyn(){if(Date.now()<S.dyn)return msg('Динамит перезаряжается',false);$('mgt').innerHTML=ic('bomb')+' Динамит';$('mg').style.display='flex';const z=.1+Math.random()*.6;$('zone').style.left=z*100+'%';$('zone').style.width='20%';dg={z,x:0,d:1};(function f(){if(!dg)return;dg.x+=dg.d*.012;if(dg.x>=1||dg.x<=0)dg.d*=-1;$('ptr').style.left=(dg.x*95)+'%';requestAnimationFrame(f)})()}
function boom(){if(!dg)return;const d=Math.abs(dg.x*.95-(dg.z+.1)),k=d<.08?900:d<.18?300:80,q=Math.max(ips()*k,200);add(q);S.dyn=Date.now()+240000;sfx('boom');SHK=14;FLASH=.8;burst(W*.5,SH+40,'#ff9a3c',60,240,1.2);msg((d<.08?'ИДЕАЛЬНО! +':'Взрыв! +')+fmt(q),true);dg=null;$('mg').style.display='none';render()}
const SB='https://tgzbaykhguabizmgjdoo.supabase.co',KEY='sb_publishable_x40SvKAy27DTzLaAyNdBhQ_BC_FlvnT';
async function rpc(fn,body){const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});const t=await r.text();try{return JSON.parse(t)}catch(e){return null}}
async function sub2(){if(S.name.length>1)try{await rpc('submit_score',{p_device:S.dev,p_name:S.name,p_score:S.all})}catch(e){}}
async function loadTop(){try{const r=await rpc('get_top',{p_device:S.dev});if(Array.isArray(r)){TOP=r;const t=r[0];S.top1=t&&t.me?1:0;S.topName=t?t.name:'';refresh()}}catch(e){}render()}
async function redeem(){const code=$('ci').value;if(!code.trim())return;try{const r=await rpc('redeem_code',{p_code:code,p_device:S.dev,p_income:Math.max(ips(),1)});if(!r||!r.ok)return msg({not_found:'Код не найден',expired:'Срок кода истёк',exhausted:'Код уже использован максимальное число раз',already_used:'Вы уже активировали этот код'}[r&&r.error]||'Ошибка',false);
if(r.kind==='money'){add(r.amount);msg('Получено монет: '+fmt(r.amount),true)}else if(r.kind==='boost'){S.bm=r.mult;S.be=Date.now()+r.seconds*1000;msg('Бонус ×'+r.mult+' на '+Math.round(r.seconds/60)+' мин!',true)}else if(r.kind==='stones'){S.sp+=r.amount;msg('Духовные камни: +'+r.amount,true)}else if(r.kind==='potion'){S.pot[r.id]=(S.pot[r.id]||0)+r.count;msg('Получено зелье: '+POT[r.id].n+' ×'+r.count,true)}else{S.uq=1;refresh();msg('Получена Руна Лидера!',true)}sfx('claim');save();$('ci').value=''}catch(e){msg('Нет интернета',false)}}
async function mkc(){const g=id=>$(id).value;const r=await rpc('create_code',{p_admin:ADM,p_code:g('ac'),p_kind:g('ak'),p_value:+g('av')||1,p_duration:+g('ad')||0,p_max_uses:+g('am')||1,p_days:+g('ay')||null});if(r&&r.ok)msg('Создан код: '+r.code,true);else msg({forbidden:'Неверный админ-пароль',exists:'Такой код уже есть',bad_code:'Код: 3–32 символа A-Z, 0-9, _ -',bad_params:'Неверные параметры'}[r&&r.error]||'Ошибка',false)}
function rnd(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<8;i++)s+=a[Math.floor(Math.random()*a.length)];$('ac').value=s}
function save(){S.t=Date.now();try{localStorage.setItem('rg_save3',JSON.stringify(S))}catch(e){}}
