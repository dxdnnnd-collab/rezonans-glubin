const esc7=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LOG=[],PQ=[],giftNotices=[];let DLGB=[],LASTTN=null;
const RSX={inv:true,cat:false,flt:false},CHX={};
if(!Array.isArray(S.board))S.board=S.board==null?[]:[S.board];
S.cr=S.cr||{n:1,sp:0,ef:0};S.bsl=S.bsl||1;S.bef=S.bef||0;S.ing=0;S.rc=S.rc||50000;
S.sh.forEach(s=>{if(s.sw==null)s.sw=0;if(s.m>MAXM)s.m=MAXM});

const shaftPrice=i=>500*Math.pow(9,i),lvBase=i=>30*Math.pow(5,i),LVR=1.32,hireC=(i,m)=>100*Math.pow(5,i)*Math.pow(3,m-1),mgrC=i=>5*shaftPrice(i),rbNeed=()=>2e6*Math.pow(3,S.pc);
function glob(){return GC.ac}
function pr(i,boost=pickBoost()){const s=S.sh[i];return s.m*.5*lvMult(s.l)*(s.mg?2:1)*stat('eff',i)*boost}
function stat(k,i){let p=0;const e=S.eq[i];if(e!=null){const q=rinfo(e);if(q.ps===k)p+=q.pv}const f=boardPower();S.board.forEach(id=>{if(id!=null){const q=rinfo(id);if(q.ps===k)p+=q.pv*f}});return 1+GC[k]+p}
const boardPower=()=>.4+.005*S.bef;
const pickBoost=()=>Date.now()<S.mt.pick?2:1;
function wrate(boost=pickBoost()){return 6*S.wh.l*(S.wh.mg?2:1)*(1+.25*(S.cr.n-1))*(1+.05*S.cr.sp)*(1+.04*S.cr.ef)*boost}
function stepCR(dt){
  const n=S.cr.n,span=Math.max(1,W-184);
  while(CR.length<n)CR.push({f:0});
  CR.length=n;
  if(WO>0||E.o>0||acc>0)stepCR.phase=((stepCR.phase||0)+dt*46*(1+.05*S.cr.sp)*pickBoost()/(2*span))%1;
  CR.forEach((c,k)=>{
    const phase=((stepCR.phase||0)+k/n)%1;
    c.x=80+span*(1-Math.abs(2*phase-1));
    c.st=WO>0||E.o>0||acc>0?(phase<.5?1:3):0;
    c.lane=phase<.5?0:1;
    c.f+=dt;
  });
}

function refresh(){const g={};ST.forEach(s=>{g[s[0]]=(S.up[s[0]]||0)*(s[0]==='afe'?.02:.04)});BST.forEach((b,i)=>{if(S.bst[i])g[b.k]+=b.v});
for(const [slots,power] of [[Object.values(S.eq),1],[S.board,boardPower()]]){
  for(const id of slots){
    if(id==null)continue;
    const q=rinfo(id);
    if(q.gs)g[q.gs]+=q.gv*power;
  }
}
if(S.uq){const u=S.top1?.7:.3;ST.forEach(s=>{g[s[0]]+=u})}g.mon+=.03*S.pc;g.lck+=.03*S.pc;g.ac=(1+.01*S.ac.length)*.25;GC=g}
refresh();
const baseRuneChance=.0004;
const mythBase=i=>10**(-15+8*i/(MAXS-1));
function dropRates(i){
  const luck=stat('lck',i)*lckM();
  return [Math.min(1,baseRuneChance*luck),Math.min(1,mythBase(i)*luck)];
}
// Draw gaps between drops so that multiple successes per lift are possible.
function drops(i,n){
  const [ordinary,myth]=dropRates(i);
  function roll(p,grant){
    if(p<=0)return;
    let left=n;
    while(left>0){
      const gap=p===1?0:Math.floor(Math.log1p(-Math.random())/Math.log1p(-p));
      left-=gap;
      if(left<=0 || (left<1 && Math.random()>=left))break;
      grant(i);
      left--;
    }
  }
  roll(ordinary,grantRune);
  roll(myth,grantMyth);
}
function grantRune(i){const r=Math.random(),rk=r<.75?0:r<.97?1:2,id=i*3+rk;S.rn[id]=(S.rn[id]||0)+1;const q=rinfo(id);msg('Выпала '+q.name+'!',true);sfx('rune');burst(W*.5,SH+(i+.5)*RH,RCOL[rk],24,140,1);FLASH=.5;vib([30,40,30]);PQ.push(['Выпала руна!',`<div class=tile style='margin:0 auto;width:130px'><img src='${runeImg(id)}'><div><b>${q.name}</b></div></div>`+runeText(id)])}
function grantMyth(){const k=Math.floor(Math.random()*6);S.myth[k]++;msg('МИФИЧЕСКАЯ РУНА: '+MYTH[k].n+'!',true);sfx('rune');FLASH=1;SHK=12;burst(W*.5,SH+60,MYTH[k].c,60,220,1.4);vib([60,40,60]);PQ.push(['Мифическая руна!',`<div class=tile style='margin:0 auto;width:130px'><img src='${mythImg(k)}'><div style='color:${MYTH[k].c}'><b>${MYTH[k].n}</b></div></div><p>${MYTH[k].d}.</p>`])}
function dlgInit(){if($('dlg'))return;const d=document.createElement('div');d.id='dlg';d.className='md';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','dt');d.style.cssText='display:none;z-index:40';d.innerHTML="<div class=mc><div class=mh><b id=dt></b></div><div id=db style='padding:10px 12px;overflow-y:auto;font-size:14px;line-height:1.4'></div><div id=dbt style='display:flex;gap:8px;padding:0 12px 12px'></div></div>";document.body.appendChild(d)}
function showDlg(t,h,btns){dlgInit();$('dt').innerHTML=t;$('db').innerHTML=h;$('db').scrollTop=0;$('dbt').innerHTML=btns.map((b,i)=>`<button class='btn ${b[1]}' style='flex:1' data-dlg='${i}'>${b[0]}</button>`).join('');DLGB=btns;$('dlg').style.display='flex';sfx('open')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dlg]');if(!b)return;e.stopPropagation();const f=DLGB[+b.dataset.dlg];$('dlg').style.display='none';sfx('close');if(f&&f[2])f[2]();showGiftNotice()},true);
// Rewards are already credited. Collect repeated notices in a readable list
// and never interrupt typing, mining, the timing game, or an ad confirmation.
function showGiftNotice(){
  if(!giftNotices.length||paused||adBusy||dg||$('dlg')?.style.display==='flex'||$('afk')?.style.display==='flex')return;
  showDlg('Поздравляем!',giftNotices.shift(),[['Продолжить','g']]);
}
function showRewards(){
  if(paused||adBusy||redeeming||giftNotices.length||dg||!PQ.length||$('afk')?.style.display==='flex')return;
  if($('dlg')?.style.display==='flex'||['adm','set','promo-editor'].includes(MD)||document.activeElement?.matches('input,select'))return;
  if(tab==='m'&&sub==='b'&&!MD)return;
  const items=PQ.splice(0,8);
  const [title,body]=items[0];
  const groups=new Map();
  for(const [name,details] of items){
    const key=name+'\n'+details;
    if(!groups.has(key))groups.set(key,{name,details,count:0});
    groups.get(key).count++;
  }
  const list=[...groups.values()].map(item=>
    '<article class="reward-item"><b>'+item.name+(item.count>1?' ×'+item.count:'')+'</b><div>'+item.details+'</div></article>'
  ).join('');
  const actions=PQ.length?[['Далее ('+PQ.length+')','g',showRewards],['Закрыть все','p',()=>PQ.length=0]]:[['Продолжить','g']];
  showDlg(items.length>1?'Ваши награды':title,items.length>1?list:body,actions);
}
function askAd(info){return new Promise(res=>showDlg(Ads.browserBonus()?'Получить бонус?':'Посмотреть рекламу?',info,[['Да','g',()=>res(true)],['Нет','r',()=>res(false)]]))}
let adBusy=false;
async function adFlow(info,apply){
  if(adBusy)return false;
  adBusy=true;
  try{
    if(!await askAd('<p>Вы получите: '+info+'</p>'))return false;
    adPlaying=true;
    updateVisibility();
    const request=new AbortController();
    let earned,loading=false;
    const timer=setTimeout(()=>{
      loading=true;
      showDlg('Загрузка рекламы','<p>Ожидаем ролик…</p>',[['Отмена','p',()=>request.abort()]]);
    },400);
    try{earned=await Ads.rewarded(request.signal)}
    finally{
      clearTimeout(timer);
      if(loading)$('dlg').style.display='none';
      adPlaying=false;
      updateVisibility();
    }
    if(!earned){
      if(!request.signal.aborted)msg('Ролик не досмотрен или недоступен. Бонус не начислен.',false);
      return false;
    }
    const reward=apply()||info;
    save();
    render();
    msg(reward,true);
    showDlg(Ads.browserBonus()?'Бонус получен':'Вы посмотрели рекламу',(Ads.browserBonus()?'':'<p>Спасибо за просмотр!</p>')+'<p>'+reward+'</p>',[['Продолжить','g']]);
    return true;
  }finally{adBusy=false}
}
let noticeTimer;
function msg(t,ok){
  LOG.unshift({t:Date.now(),s:String(t),ok});
  if(LOG.length>80)LOG.pop();
  const notice=$('notice');
  if(MD&&notice){
    clearTimeout(noticeTimer);
    notice.textContent=t;
    notice.style.color=ok===false?'var(--bad)':'var(--ok)';
    notice.hidden=false;
    noticeTimer=setTimeout(()=>notice.hidden=true,4000);
  }
  renderMsg();
}
function renderMsg(){
  const m=$('msg');
  if(!m)return;
  const now=Date.now(),recent=LOG.filter(l=>now-l.t<8000).slice(0,4);
  const html=recent.map(l=>`<div style='color:${l.ok===false?'var(--bad)':'var(--ok)'}'>${esc7(l.s)}</div>`).join('');
  if(m._last!==html){m.innerHTML=html;m._last=html}
}
function logHTML(){const p=n=>String(n).padStart(2,'0');return ['Лог событий',LOG.length?LOG.map(l=>{const d=new Date(l.t);return `<div style='padding:4px 0;border-bottom:1px solid var(--bd2);color:${l.ok===false?'var(--bad)':'var(--tx)'}'><span class=mu>${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}</span> ${esc7(l.s)}</div>`}).join(''):'<p class=mu>Пока пусто</p>']}
const CATS=[{id:'r',t:'Руны с руды'},{id:'m',t:'Мифические руны'},{id:'s',t:'Индекс продаж'},{id:'a',t:Ads.browserBonus()?'Бонусы':'Бонусы за рекламу'},{id:'e',t:'События и перерождение'}];
function chancePercent(p){
  const value=100*p;
  if(value>=.001 || value===0)return Number(value.toFixed(5)).toLocaleString('ru-RU',{maximumFractionDigits:5})+'%';
  const [factor,exponent]=value.toExponential(2).split('e');
  return Number(factor).toLocaleString('ru-RU')+' × 10<sup>'+Number(exponent)+'</sup>%';
}
function chancesHTML(){
  const rows={r:[],m:[],s:[],a:[],e:[]};
  rows.r.push(['Магическая','75%'],['Редкая','22%'],['Легендарная','3%']);
  for(let i=0;i<MAXS;i++){
    const locked=i>=S.sh.length;
    const [ordinary,myth]=locked?[baseRuneChance,mythBase(i)]:dropRates(i);
    const label=(i+1)+'. '+NM[i]+(locked?' <span class=mu>· базовый</span>':'');
    rows.r.push([label,chancePercent(ordinary)]);
    rows.m.push([label,chancePercent(myth)]);
  }
  rows.m.push(['Каждый тип при выпадении','1 из 6']);
  RAR.forEach(([name,[low,high]],i)=>rows.s.push([name+' ×'+low+'–'+high,['70%','22%','6,5%','1,5%'][i]]));
  rows.a.push(['Появление бонуса','каждые 40–80 с или 8 с в ливень'],['Алмаз','40%'],['Монета','35%'],['Кирка','25%']);
  EVN.forEach(event=>rows.e.push([event.n,'на 20 мин каждые '+(3*EVN.length)+' ч']));
  rows.e.push(['Перерождение','+3% к деньгам и удаче, +1 к лимиту доски (до 3), 1 мифическая руна']);
  let h='<div class=bt>'+btn('cga:1','Показать все',0,'g')+btn('cga:0','Скрыть все',0,'r')+'</div>'+
    '<p class=mu>Шанс указан на единицу руды. Для открытых шахт учтена удача, для остальных показан базовый шанс.</p>';
  for(const {id,t} of CATS){
    const expanded=!!CHX[id];
    h+='<section class="row v">'+foldButton('cg:'+id,t,expanded);
    if(expanded){
      if(id==='r')h+='<p class=mu>Ранг выпавшей руны</p>';
      rows[id].forEach(([name,chance],i)=>{
        if(id==='r'&&i===3)h+='<p class=mu>Выпадение на единицу руды</p>';
        h+='<div class=chance-line><span>'+name+'</span><b>'+chance+'</b></div>';
      });
    }
    h+='</section>';
  }
  return ['Шансы',h];
}
function toggleChances(id,all){
  if(all)CATS.forEach(c=>{CHX[c.id]=id==='1'});
  else CHX[id]=!CHX[id];
  const body=$('mb'),scroll=body.scrollTop;
  const focused=body.contains(document.activeElement)?document.activeElement.dataset.a:null;
  body._previous=chancesHTML()[1];
  body.innerHTML=body._previous;
  body.scrollTop=scroll;
  if(focused)body.querySelector('[data-a="'+focused+'"]')?.focus({preventScroll:true});
}
const _sh7=settingsHTML;settingsHTML=function(){const r=_sh7();r[1]=btn('chn','Шансы',0,'p w')+r[1];return r};
const _md7=mdContent;mdContent=function(k){if(k==='ch')return chancesHTML();if(k==='log')return logHTML();return _md7(k)};
const _om7=openM;openM=function(k){_om7(k);$('md').dataset.k=String(k).split(':')[0]};
function slotB(sl){const id=typeof sl==='string'&&sl[0]==='b'?S.board[+sl.slice(1)]:S.eq[sl];return btn('rs:'+sl,id!=null?`<img src='${runeImg(id)}' style='height:18px;vertical-align:middle'>`:ic('rune')+' Руна',0,'p')}
function runePickHTML(sl){MPICK=sl;const eqc={};Object.values(S.eq).concat(S.board).filter(x=>x!=null).forEach(id=>{eqc[id]=(eqc[id]||0)+1});const bd=sl[0]==='b',cur=bd?S.board[+sl.slice(1)]:S.eq[sl];const ids=Object.keys(S.rn).map(Number).filter(id=>S.rn[id]-(eqc[id]||0)>0&&id!==cur).sort((a,b)=>b-a);
let h=cur!=null?`<div class=tile style='margin-bottom:6px'><img src='${runeImg(cur)}'><div><b>${rinfo(cur).name}</b></div>${runeText(cur)}${btn('ru:'+sl,'Снять',0,'r w')}</div>`:'<p class=mu>Слот пуст</p>';
h+=ids.length?`<p class=mu>Выберите руну:</p><div class=grid>${ids.map(id=>{const q=rinfo(id);return `<div class=tile data-a='re:${id}'><img src='${runeImg(id)}'><div><span class=pill style='background:${RCOL[q.r]}'>${RANKS[q.r]}</span></div><div>${NM[q.o]}</div><div class=mu>+${Math.round(q.pv*100)}% ${STN[q.ps]}</div></div>`}).join('')}</div>`:'<p class=mu>Нет свободных рун.</p>';return [bd?'Доска Рун (слот '+(+sl.slice(1)+1)+')':'Руна для шахты '+(+sl+1),h]}
const pw=id=>{const q=rinfo(id);return q.pv+q.gv};
function quickEquip(mode){
  const effects={eff:['eff','yld','clk'],afk:['afk','afe']}[mode];
  const candidates=[];
  const slots=S.sh.length+S.bsl;
  for(const [key,count] of Object.entries(S.rn)){
    const id=Number(key);
    if(effects&&!effects.includes(rinfo(id).ps))continue;
    for(let k=0;k<Math.min(count,slots);k++)candidates.push(id);
  }
  if(!candidates.length)return false;
  candidates.sort((a,b)=>pw(b)-pw(a));
  // Rank production before applying the new equipment, independent of old slots.
  S.eq={};
  S.board=[];
  refresh();
  const shafts=S.sh.map((_,i)=>i).sort((a,b)=>pr(b)*vv(b)-pr(a)*vv(a));
  shafts.forEach((i,k)=>{if(k<candidates.length)S.eq[i]=candidates[k]});
  S.board=candidates.slice(shafts.length,slots);
  refresh();
  return true;
}
function foldButton(action,label,expanded){
  return `<button type=button class=hdrow data-a="${action}" aria-expanded="${expanded}"><b>${label}</b><i class="tri ${expanded?'up':'dn'}" aria-hidden=true></i></button>`;
}
function runeGrid(ids,eqc,dim){let h='';[2,1,0].forEach(rk=>{const L=ids.filter(id=>id%3===rk).sort((a,b)=>b-a);if(!L.length)return;h+=`<div style='margin-top:8px'><b style='color:${RCOL[rk]}'>${RANKS[rk]} (${L.length})</b><div class=grid style='margin-top:6px'>${L.map(id=>{const q=rinfo(id),n=S.rn[id]||0;return `<div class=tile data-a='ri:${id}' style='${n||!dim?'':'opacity:.4'}'><img src='${runeImg(id)}'><div>${NM[q.o]} ${n?'x'+(n-(eqc[id]||0)):''}</div><div class=mu>+${Math.round(q.pv*100)}% ${STN[q.ps]}</div></div>`}).join('')}</div></div>`});return h}
function vRunes(){const eqc={};Object.values(S.eq).concat(S.board).filter(x=>x!=null).forEach(id=>{eqc[id]=(eqc[id]||0)+1});
let h=`<div class='row v'><b>Руны</b>${btn('info:run','!',0,'i')}<small>Выпадают при добыче руды. Надевайте на шахты и на Доску Рун (вкладка Шахта).</small></div>`;
h+=`<div class='row v'><b>Мифические руны</b><small>Активные умения, перезарядка 5 минут</small><div class=grid style='margin-top:6px'>${MYTH.map((m,k)=>{const cdn=Math.max(0,(S.mcd[k]-Date.now())/1000);return `<div class=tile><img src='${mythImg(k)}'><div style='color:${m.c}'><b>${m.n}</b>${btn('info:mk:'+k,'!',0,'i')}</div><div>x${S.myth[k]}</div>${btn('my:'+k,cdn>0?fmtT(cdn):'Применить',!S.myth[k]||cdn>0,'p w')}</div>`}).join('')}</div></div>`;
h+=`<div class='row'><div class=ci><img src='${uniqImg()}'></div><div class=cb><b>Руна ${esc7(S.topName||'Лидера')}</b><small>${S.uq?(S.top1?'Вы №1: +70% ко всему':'+30% ко всему'):'Не получена. Введите код RUNE в настройках.'}</small></div></div>`;
const ids=Object.keys(S.rn).map(Number).filter(id=>S.rn[id]>0);
h+=`<div class='row v'>${foldButton('tg:inv','Инвентарь ('+ids.length+')',RSX.inv)}`;
if(RSX.inv){h+=`<div class=bt>${btn('qe:fast','Быстро надеть',!ids.length,'g')}${btn('info:qe1','!',0,'i')}${btn('qe:eff','Надеть эффективно',!ids.length,'g')}${btn('info:qe2','!',0,'i')}${btn('qe:afk','Надеть АФК',!ids.length,'g')}${btn('info:qe3','!',0,'i')}</div>`;h+=ids.length?runeGrid(ids,eqc,false):'<small>Пока пусто — добывайте руду</small>'}
h+='</div>';
h+=`<div class='row v'>${foldButton('tg:cat','Каталог (36 рун)',RSX.cat)}`;
if(RSX.cat){h+=foldButton('tg:flt','Фильтр',RSX.flt);if(RSX.flt){h+=`<div>${btn('info:rc','!',0,'i')}${btn('rf:x:0','Сбросить',RF.r<0&&!RF.s&&RF.o<0,'r')}<small>Ранг</small>${chips2('r',[[-1,'Все'],[0,'Маг.'],[1,'Редк.'],[2,'Лег.']],RF.r)}<small>Эффект</small>${chips2('s',[['','Все']].concat(ST),RF.s)}<small>Руда</small>${chips2('o',[[-1,'Все']].concat(NM.map((n,i)=>[i,n])),RF.o)}</div>`}
let all=[];for(let id=0;id<36;id++)all.push(id);all=all.filter(id=>{const q=rinfo(id);return (RF.r<0||q.r===RF.r)&&(RF.o<0||q.o===RF.o)&&(!RF.s||q.ps===RF.s||q.gs===RF.s)});h+=all.length?runeGrid(all,eqc,true):'<small>Ничего не найдено</small>'}
h+='</div>';return h}
function rebImg(){return IMG.reb||''}
function vMore(){const need=rbNeed(),can=S.tot>=need;let h=cd(`<img src='${rebImg()}'>`,'Перерождение','Уровень '+S.pc+'. За забег нужно '+fmt(need)+', сейчас '+fmt(S.tot),'rb',btn('pres',can?'Переродиться':'Не хватает '+fmt(need-S.tot),!can,'p'))+`<div class=bar style='margin:-2px 8px 6px'><i style='width:${Math.min(100,S.tot/need*100)}%'></i></div>`;
if(OFF>0)h+=cd(ic('clock'),'Оффлайн: +'+fmt(OFF),Ads.browserBonus()?'Удвоить доход':'Удвоить за рекламу',null,btn('off','Ещё ×2',0,'g'));
h+=cd(ic('tv'),Ads.browserBonus()?'Бонус дохода':'Смотреть рекламу','Бонус ×2 на 2 минуты',null,btn('ad',Ads.browserBonus()?'Получить':'Смотреть',0,'g'));
h+=`<div class='row v'><b>${ic('trophy')} Достижения ${S.ac.length}/${A.length}</b><small>Каждое даёт +1% к доходу</small></div>`;A.forEach((a,i)=>{h+=`<div class=row><div>${ic(S.ac.includes(i)?'trophy':'lock')} ${a.n}</div><small>+1%</small></div>`});return h}
function doRebirth(pass=false){
  if(pass){
    const price=passPrice();
    if(S.c<price)return;
    S.c-=price;
  }else{
    if(S.tot<rbNeed())return;
    S.c=0;
    S.sh=[{l:1,m:1,mg:0,st:0,sw:0}];
    S.el={l:1,mg:0};S.wh={l:1,mg:0};
    S.eq={};S.board=[];
    E={y:0,d:1,o:0,v:0,w:0};WO=0;WV=0;acc=0;
    $('mine').scrollTop=0;
  }
  S.pc++;S.tot=0;S.rc=50000;
  R.v=0;OFF=0;
  const k=Math.floor(Math.random()*MYTH.length);
  S.myth[k]++;refresh();sfx('cas');FLASH=1;
  showDlg(pass?'Перерождение без сброса':'Перерождение!',
    '<p>Уровень перерождения <b>'+S.pc+'</b></p><p>+3% к деньгам и удаче<br>Лимит доски '+Math.min(3,1+S.pc)+'/3<br>Получена мифическая руна «<b style="color:'+MYTH[k].c+'">'+MYTH[k].n+'</b>»</p>',
    [['Продолжить','g']]);
}
function vTop(){let h=`<div class='row v'><b>Ваше имя в рейтинге</b><input type=text id=nm maxlength=16 value='${esc7(nicknameDraft??S.name)}' placeholder='Имя (от 2 символов)'>${btn('name','Сохранить',0,'g w')}</div>`;
if(TOP.length)h+='<p class="mu rank-help">Нажмите на ник дважды, чтобы скопировать открытые символы ID.</p>';
TOP.forEach(r=>{
  const id=esc7(rankingId(r)),k=Math.min(Number(r.rank)||4,4)-1;
  h+=`<div class="tprow t${k}" style="${r.me?'filter:brightness(1.3)':''}">
    <span class=tpn>${r.rank>3?Number(r.rank):''}</span>
    <div class=cb><button class=nk data-a="tn:${Number(r.rank)}">Ник: <b>${esc7(r.name)}</b></button>
    <div class=idl>ID: ${id}</div></div><small>${fmt(r.score)}</small></div>`;
});
if(!TOP.length)h+='<div class=row>Рейтинг пока недоступен</div>';
return h}
function rankingId(r){
  if(r.public_id!=null)return String(r.public_id);
  if(r.id!=null)return String(r.id);
  const tail=r.tail||(r.me?S.dev.slice(-5):'');
  return tail?'…'+tail:'—';
}
async function tapNick(rank){
  const r=TOP.find(t=>Number(t.rank)===rank);
  if(!r)return;
  const now=Date.now();
  const id=rankingId(r);
  if(!LASTTN||LASTTN[0]!==rank||now-LASTTN[1]>500||LASTTN[2]!==id){LASTTN=[rank,now,id];return}
  LASTTN=null;
  if(id==='—')return msg('ID недоступен',false);
  try{
    const partial=id.startsWith('…');
    await navigator.clipboard.writeText(partial?id.slice(1):id);
    msg(partial?'Скопирована открытая часть ID':'ID скопирован',true);
  }catch{msg('Не удалось скопировать ID',false)}
}
function vMine(){let h=`<div class=seg>${[1,10,'M'].map(m=>`<button data-a='md${m}' class='${mode===m?'on':''}'>${m==='M'?'Макс':'×'+m}</button>`).join('')}</div>`;
h+=cd(ic('lift'),'Лифт','ур.'+S.el.l+' · '+fmt(ecap())+' руды за рейс','el',lvB('el',30,1.5,S.el.l,99)+btn('eg',S.el.mg?ic('tie')+' ×2 '+ic('check'):ic('tie')+' ×2 · 2.5K',S.el.mg||S.c<2500,'g'));
h+=cd(ic('box'),'Склад','ур.'+S.wh.l+' · перевозка '+fmt(wrate())+'/с','wh',lvB('wl',25,1.5,S.wh.l,99)+btn('wg',S.wh.mg?ic('tie')+' ×2 '+ic('check'):ic('tie')+' ×2 · 2K',S.wh.mg||S.c<2000,'g'));
const cr=S.cr,cn=Math.ceil(2000*Math.pow(2.5,cr.n-1)),cs=Math.ceil(500*Math.pow(1.4,cr.sp)),ce=Math.ceil(800*Math.pow(1.3,cr.ef));
h+=cd(`<img src='${crewImg(7)}'>`,'Перевозчики','Кол-во '+cr.n+'/10 · скорость '+cr.sp+'/30 · эффективность '+cr.ef+'/50','cr',btn('cu:n',cr.n>=10?'МАКС':ic('miner')+' '+fmt(cn),cr.n>=10||S.c<cn,'p')+btn('cu:s',cr.sp>=30?'МАКС':ic('up')+' Скорость '+fmt(cs),cr.sp>=30||S.c<cs)+btn('cu:e',ce&&cr.ef>=50?'МАКС':ic('up')+' Эффект. '+fmt(ce),cr.ef>=50||S.c<ce));
const bm=Math.min(3,1+S.pc),bcost=[0,5e4,5e6][S.bsl]||0,becost=Math.ceil(2000*Math.pow(1.5,S.bef));
h+=cd(ic('rune'),'Доска Рун','Слоты '+S.bsl+'/'+bm+' (макс 3) · сила '+(boardPower()*100).toFixed(1)+'% · эффективность ур.'+S.bef+'/40','bd',[0,1,2].map(k=>k<S.bsl?slotB('b'+k):btn('x','Закрыт',1)).join('')+btn('bu:e',S.bef>=40?'МАКС':ic('up')+' Сила '+fmt(becost),S.bef>=40||S.c<becost)+btn('bu:c',S.bsl>=3?'МАКС':S.bsl>=bm?'Нужно перерождение':ic('plus')+' Слот '+fmt(bcost),S.bsl>=3||S.bsl>=bm||S.c<bcost,'g'));
S.sh.forEach((s,i)=>{const hc=hireC(i,s.m),mc=mgrC(i),swc=Math.ceil(30*Math.pow(4,i)*Math.pow(1.5,s.sw||0));h+=cd(`<img src='${oreImg(i)}'>`,(i+1)+'. '+NM[i%12],'ур.'+s.l+' · '+TIERS[tierOf(s.l)]+' кирка · шахтёры '+s.m+'/'+MAXM+' · '+fmt(pr(i))+' руды/с · куча '+fmt(capOf(i)),'s:'+i,lvB('sl:'+i,lvBase(i),LVR,s.l,MAXLV)+btn('sm:'+i,s.m<MAXM?ic('miner')+' '+fmt(hc):ic('miner')+' макс',s.m>=MAXM||S.c<hc,'p')+btn('sg:'+i,s.mg?ic('tie')+' ×2 '+ic('check'):ic('tie')+' ×2 · '+fmt(mc),s.mg||S.c<mc,'g')+btn('sw:'+i,ic('box')+' '+(s.sw||0)+' · '+fmt(swc),(s.sw||0)>=60||S.c<swc,'p')+slotB(i))});
const n=S.sh.length,nc=shaftPrice(n);if(n<MAXS)h+=cd(`<div class=ci style='border:0'>${ic('plus')}</div>`,'Новая шахта','Глубже — богаче руда: '+NM[n%12],'ns',btn('ns','Построить · '+fmt(nc),S.c<nc,'g'));return h}
const _ih7=infoHTML;infoHTML=function(k){
if(k==='cr')return ['Перевозчики',`<p>Носят руду от лифта на склад и продают её.</p><p><b>Количество:</b> ${S.cr.n}/10 — каждый добавляет +25% к перевозке.<br><b>Скорость:</b> ${S.cr.sp}/30 — +5% скорости отвоза за уровень.<br><b>Эффективность:</b> ${S.cr.ef}/50 — +4% к объёму за раз.</p><p>Сейчас перевозка: ${fmt(wrate())} руды/с.</p>`];
if(k==='bd')return ['Доска Рун',`<p>Можно надеть до 3 рун. Они действуют на ВСЕ шахты на ${+(boardPower()*100).toFixed(1)}% от своей силы.</p><p><b>Сила:</b> +0.5% к силе за уровень (макс 40, итого до 60%).<br><b>Слоты:</b> начало 1, максимум 3. Предел слотов растёт на +1 за каждое перерождение (сейчас ${Math.min(3,1+S.pc)}).</p>`];
if(k==='rb')return ['Перерождение',`<p>Сбрасывает шахты, монеты, лифт и склад. Остаются руны, общие улучшения, перевозчики и Доска Рун.</p><p><b>За каждое перерождение:</b><br>+3% к деньгам и удаче<br>+1 к пределу слотов Доски Рун<br>+1 случайная мифическая руна</p><p>Требование: заработать за забег ${fmt(rbNeed())}.</p>`];
if(k==='qe1')return ['Быстро надеть','<p>Надевает все руны на шахты. Лучшие руны получают лучшие по доходу шахты, остаток идёт на Доску Рун. Прежняя расстановка сбрасывается.</p>'];
if(k==='qe2')return ['Надеть эффективно','<p>Надевает только руны, усиливающие эффективность, добычу и клик. Лучшие руны получают лучшие шахты, остаток идёт на Доску Рун.</p>'];
if(k==='qe3')return ['Надеть АФК','<p>Надевает только руны АФК дохода и АФК эффективности. Лучшие руны получают лучшие шахты, остаток идёт на Доску Рун.</p>'];
return _ih7(k)};
let redeeming=false;
async function redeem(){
  const input=$('ci'),code=input?.value.trim();
  if(redeeming||!code)return;
  const control=$('mb').querySelector('[data-a="redeem"]');
  redeeming=true;
  if(control){control.disabled=true;control.textContent='Проверяем код…'}
  try{
    const r=await rpc('redeem_code',{p_code:code,p_device:S.dev,p_income:Math.max(ips(),1)});
    if(!r?.ok){
      const errors={not_found:'Код не найден',expired:'Срок кода истёк',exhausted:'Лимит активаций исчерпан',already_used:'Вы уже активировали этот код'};
      return msg(errors[r?.error]||'Не удалось активировать код',false);
    }
    let reward;
    if(r.kind==='money'&&Number.isFinite(+r.amount)&&+r.amount>0){
      add(+r.amount);reward='Монеты: +'+fmt(+r.amount);
    }else if(r.kind==='boost'&&Number.isFinite(+r.mult)&&+r.mult>0&&Number.isFinite(+r.seconds)&&+r.seconds>0){
      S.bm=+r.mult;S.be=Date.now()+r.seconds*1000;
      reward='Бонус ×'+S.bm+' на '+fmtT(+r.seconds);
    }else if(r.kind==='stones'&&Number.isSafeInteger(+r.amount)&&+r.amount>0){
      S.sp+=+r.amount;reward='Духовные камни: +'+r.amount;
    }else if(r.kind==='potion'&&Number.isInteger(+r.id)&&POT[+r.id]&&Number.isSafeInteger(+r.count)&&+r.count>0){
      S.pot[+r.id]=(S.pot[+r.id]||0)+Number(r.count);
      reward='Зелье: '+POT[+r.id].n+' ×'+r.count;
    }else if(r.kind==='rune'){
      S.uq=1;refresh();reward='Руна Лидера: +'+(S.top1?70:30)+'% ко всему';
    }else return msg('Неизвестная награда. Проверьте версию игры.',false);
    sfx('claim');save();msg(reward,true);
    if(input.isConnected){input.value='';if(MD==='set')closeM()}
    const body='<p>Код активирован.</p><p><b>Награда:</b> '+esc7(reward)+'</p>';
    giftNotices.push(body);
    showGiftNotice();
  }catch{
    msg('Сервис кодов недоступен. Проверьте подключение.',false);
  }finally{
    redeeming=false;
    if(control){control.disabled=false;control.textContent='Активировать'}
  }
}
function nugget(){const types=['gem','coin','pick'],roll=Math.random(),ty=types[roll<.4?0:roll<.75?1:2],fr=ADB[ty],cvn=document.createElement('canvas');cvn.className='nug';cvn.width=64;cvn.height=64;cvn.style.cssText='width:58px;height:58px;left:-70px;top:'+(18+Math.random()*50)+'%;transition:left 9s linear;filter:drop-shadow(0 0 8px #fff8)';
const g=cvn.getContext('2d');let k=0;const seq=ty==='gem'?[0,1,2,3]:[0,1,2,1],iv=setInterval(()=>{const r=fr[seq[k++%seq.length]];g.clearRect(0,0,64,64);if(SHT.adb){const s=Math.min(60/r[2],60/r[3]);g.drawImage(SHT.adb,r[0],r[1],r[2],r[3],32-r[2]*s/2,32-r[3]*s/2,r[2]*s,r[3]*s)}},140);
const info=ty==='gem'?'+1 духовный камень, +1% баланса, продажи ×2 на 10 секунд':ty==='coin'?'+10% баланса, продажи ×2 на 60 секунд':'×2 к добыче руды и скорости рабочих на 5 минут';
cvn.onclick=async()=>{cvn.remove();clearInterval(iv);await adFlow(info,()=>{S.gc++;sfx('nug');vib(40);if(ty==='gem'){S.sp+=1;add(S.c*.01);S.mt.sell2=Math.max(Date.now(),S.mt.sell2||0)+10000}else if(ty==='coin'){add(S.c*.1);S.mt.sell2=Math.max(Date.now(),S.mt.sell2||0)+60000}else{S.mt.pick=Math.max(Date.now(),S.mt.pick||0)+300000;refresh()}return 'Получено: '+info})};
$('mw').appendChild(cvn);requestAnimationFrame(()=>{cvn.style.left='100%'});setTimeout(()=>{cvn.remove();clearInterval(iv)},9500)}
const _act7=act;act=async function(a,el){const x=a.split(':'),y=x[1],i=+y,fin=()=>{save();render()};
if((x[0]==='nv'||x[0]==='sb')&&$('panel'))$('panel').scrollTop=0;
if(a==='gup'){$('mw').classList.add('gh');return}if(a==='gdn'){$('mw').classList.remove('gh');return}if(a==='lg'){openM('log');return}
if(x[0]==='tg'){RSX[y]=!RSX[y];render();return}
if(x[0]==='qe'){if(!quickEquip(y))return msg('Нет подходящих рун',false);msg('Руны надеты',true);sfx('claim');fin();return}
if(x[0]==='cg'||x[0]==='cga'){toggleChances(y,x[0]==='cga');return}
if(a==='chn'){openM('ch');return}
if(x[0]==='tn'){tapNick(i);return}
if(x[0]==='sl'){const s=S.sh[i],b=lvBase(i),k=Math.min(kf(b,LVR,s.l),MAXLV-s.l);if(k>0&&pay(lc(b,LVR,s.l,k)))s.l+=k;fin();return}
if(x[0]==='sm'){const s=S.sh[i];if(s.m<MAXM&&pay(hireC(i,s.m)))s.m++;fin();return}
if(x[0]==='sg'){const s=S.sh[i];if(!s.mg&&pay(mgrC(i)))s.mg=1;fin();return}
if(a==='ns'){const n=S.sh.length;if(n<MAXS&&pay(shaftPrice(n))){S.sh.push({l:1,m:1,mg:0,st:0,sw:0});msg('Новая шахта: '+NM[n%12],true);if(MD)closeM()}fin();return}
if(x[0]==='cu'){const c=S.cr;if(y==='n'&&c.n<10&&pay(Math.ceil(2000*Math.pow(2.5,c.n-1))))c.n++;else if(y==='s'&&c.sp<30&&pay(Math.ceil(500*Math.pow(1.4,c.sp))))c.sp++;else if(y==='e'&&c.ef<50&&pay(Math.ceil(800*Math.pow(1.3,c.ef))))c.ef++;fin();return}
if(x[0]==='bu'){if(y==='e'&&S.bef<40&&pay(Math.ceil(2000*Math.pow(1.5,S.bef))))S.bef++;else if(y==='c'&&S.bsl<Math.min(3,1+S.pc)&&pay([0,5e4,5e6][S.bsl]))S.bsl++;refresh();fin();return}
if(x[0]==='re'){
  if(MD!=='rp:'+MPICK)return;
  const used=Object.values(S.eq).concat(S.board).filter(id=>id===i).length;
  if(!(S.rn[i]>used))return;
  if(MPICK[0]==='b'){
    const slot=+MPICK.slice(1);
    if(!Number.isInteger(slot)||slot<0||slot>=S.bsl)return;
    S.board[slot]=i;
  }else if(S.sh[MPICK])S.eq[MPICK]=i;
  refresh();sfx('claim');closeM();fin();return;
}
if(x[0]==='ru'){if(y[0]==='b')S.board[+y.slice(1)]=null;else delete S.eq[y];refresh();closeM();fin();return}
if(a==='ad'){
  if(S.be>Date.now()&&S.bm>=2){
    showDlg('Бонус уже действует','Доход ×'+S.bm+' ещё '+fmtT((S.be-Date.now())/1000)+'.',[['Продолжить','g']]);
    return;
  }
  await adFlow('×2 к доходу на 2 минуты',()=>{S.bm=2;S.be=Date.now()+120000;return 'Получено: ×2 к доходу на 2 минуты'});return}
if(a==='off'||a==='afk2'){
  if(a==='afk2')$('afk').style.display='none';
  const value=OFF;
  if(value>0)await adFlow('+'+fmt(value)+' монет (удвоение дохода за отсутствие)',()=>{
    add(value);OFF=Math.max(0,OFF-value);return 'Получено: +'+fmt(value)+' монет';
  });
  return;
}
if(a==='pres'){
  if(S.tot>=rbNeed())showDlg('Переродиться?',infoHTML('rb')[1],[
    ['Переродиться','g',()=>{doRebirth();fin()}],['Отмена','p']
  ]);
  return;
}
return _act7(a,el)};
const carrierFrames=[[2,4,294,275],[303,1,288,278],[596,1,298,278],[898,0,290,279]];
function fixPush(){
  const im=SHT.push;
  if(!im)return;
  const c=cropC('push',[0,0,iw(im),ih(im)]);
  const ctx=c.getContext('2d'),pixels=ctx.getImageData(0,0,c.width,c.height);
  const a=pixels.data;
  for(let i=0;i<a.length;i+=4){
    const lo=Math.min(a[i],a[i+1],a[i+2]);
    const hi=Math.max(a[i],a[i+1],a[i+2]);
    if(lo>165&&hi-lo<30)a[i+3]*=Math.max(0,(200-lo)/35);
  }
  ctx.putImageData(pixels,0,0);
  SHT.push=c;
}
function defr(a,w,h,test,n){for(let it=0;it<n;it++){const kill=[];for(let p=0;p<w*h;p++){if(a[p*4+3]===0)continue;const px=p%w;if((px>0&&a[(p-1)*4+3]===0)||(px<w-1&&a[(p+1)*4+3]===0)||(p>=w&&a[(p-w)*4+3]===0)||(p<w*(h-1)&&a[(p+w)*4+3]===0)){if(test(p*4))kill.push(p)}}kill.forEach(p=>{a[p*4+3]=0})}}
function keyBg(im){const c=document.createElement('canvas'),w=c.width=im.naturalWidth||im.width,h=c.height=im.naturalHeight||im.height,x=c.getContext('2d');x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,w,h)}catch(e){return c}const a=d.data;if(a[3]<10)return c;
const ok=p=>{const i=p*4,r=a[i],g=a[i+1],b=a[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);return mn>=205&&mx-mn<=10};const seen=new Uint8Array(w*h),st=new Int32Array(w*h);let sp=0;const push=p=>{if(!seen[p]&&ok(p)){seen[p]=1;st[sp++]=p}};
for(let i=0;i<w;i++){push(i);push((h-1)*w+i)}for(let j=0;j<h;j++){push(j*w);push(j*w+w-1)}
while(sp){const p=st[--sp];a[p*4+3]=0;const px=p%w;if(px>0)push(p-1);if(px<w-1)push(p+1);if(p>=w)push(p-w);if(p<w*(h-1))push(p+w)}
defr(a,w,h,i=>{const mx=Math.max(a[i],a[i+1],a[i+2]),mn=Math.min(a[i],a[i+1],a[i+2]);return mn>=165&&mx-mn<=45},2);x.putImageData(d,0,0);return c}
function keyDark(im){const c=document.createElement('canvas'),w=c.width=iw(im),h=c.height=ih(im),x=c.getContext('2d');x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,w,h)}catch(e){return c}const a=d.data,br=new Float32Array(h*3);
for(let y=0;y<h;y++)for(let k=0;k<3;k++){let s=0;for(let q=2;q<6;q++)s+=a[(y*w+q)*4+k];br[y*3+k]=s/4}
const dist=p=>{const y=(p/w)|0,i=p*4,dr=a[i]-br[y*3],dg=a[i+1]-br[y*3+1],db=a[i+2]-br[y*3+2];return dr*dr+dg*dg+db*db};const seen=new Uint8Array(w*h),st=new Int32Array(w*h);let sp=0;const push=p=>{if(!seen[p]&&dist(p)<900){seen[p]=1;st[sp++]=p}};
for(let i=0;i<w;i++){push(i);push((h-1)*w+i)}for(let j=0;j<h;j++){push(j*w);push(j*w+w-1)}
while(sp){const p=st[--sp];a[p*4+3]=0;const px=p%w;if(px>0)push(p-1);if(px<w-1)push(p+1);if(p>=w)push(p-w);if(p<w*(h-1))push(p+w)}
defr(a,w,h,i=>dist(i/4)<2800,1);x.putImageData(d,0,0);return c}
const _pa7=postAssets;postAssets=function(){fixPush();_pa7()};
async function patch7(){const top=$('top');if(top&&!$('rbc')){const c=document.createElement('div');c.id='rbc';c.className='chip';c.innerHTML="<img id=rbi style='width:26px;height:26px;object-fit:contain'><span id=rbn>"+S.pc+"</span>";top.querySelector('.chip').after(c)}
dlgInit();
const im=await ldImg('Rebirt.png');if(im){SHT.reb=im;const c=cropC('reb',[181,187,940,883],64);if(c){IMG.reb=c.toDataURL();const e=$('rbi');if(e)e.src=IMG.reb}}
const fs=await ldImg('sistem_settings.jpg'),fa=await ldImg('Sistem_awards_panel.jpg');let css='';if(fs){SHT.fs=fs;css+='#md[data-k=set] .mc{border-image:url('+cropC('fs',[22,80,628,1144],500).toDataURL()+') 12 fill/14px stretch!important}'}if(fa){SHT.fa=fa;css+='#md[data-k=gift] .mc{border-image:url('+cropC('fa',[22,100,628,708],500).toDataURL()+') 14 fill/14px stretch!important}'}if(css){const s2=document.createElement('style');s2.textContent=css;document.head.appendChild(s2)}}
const _bu7=buildUI;buildUI=function(){return Promise.all([_bu7(),patch7()])};
