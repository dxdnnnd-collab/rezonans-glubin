// These IDs describe what was received, not how it was earned. The same
// rune at two rarities has two distinct switches. Never persist markup.
const rewardWindows=(()=>{
  const catalog=new Map();
  function register(key,name,description,icon,rune=false){
    catalog.set(key,{name,description,icon,rune});
  }
  for(let rank=2;rank>=0;rank--){
    NM.forEach((name,i)=>{
      const id=i*3+rank;
      register('r'+id,name,RANKS[rank]+' руна',()=>runeImg(id),true);
    });
  }
  MYTH.forEach((item,i)=>register('m'+i,item.n,'Мифическая руна',()=>mythImg(i),true));
  register('leader','Руна Лидера','Особая руна',()=>uniqImg(),true);
  register('gem','Духовные камни','',()=>ic('gem'));
  register('coin','Монеты','',()=>ic('coin'));
  register('pick','Ускорение добычи','',()=>ic('pick'));
  register('boost','Множитель дохода','',()=>ic('up'));
  POT.forEach((item,i)=>register('p'+i,item.n,'',()=>shopArt('potion',i)));

  function restore(state,prefs){
    // Old saves already prove ownership of runes, including equipped ones.
    // The initial balance and ordinary purchases are not drops.
    const seen=new Set();
    for(const id of Object.keys(state.rn))if(state.rn[id]>0)seen.add('r'+id);
    state.myth.forEach((count,i)=>{if(count>0)seen.add('m'+i)});
    if(state.uq)seen.add('leader');
    if(state.sp>100)seen.add('gem');
    if(state.mc>0)seen.add('coin');
    if(Array.isArray(prefs?.seen)){
      for(const key of prefs.seen)if(catalog.has(key)&&!catalog.get(key).rune)seen.add(key);
    }
    const hidden=Array.isArray(prefs?.hidden)?new Set(prefs.hidden):new Set();
    return {seen:[...seen],hidden:[...seen].filter(key=>hidden.has(key))};
  }

  let section='runes';
  function received(key){
    if(!catalog.has(key))return true;
    const prefs=S.rewardNotices;
    if(!prefs.seen.includes(key)){
      prefs.seen.push(key);
      if(MD==='notices')refreshPanel();
    }
    return !prefs.hidden.includes(key);
  }
  function queue(title,parts){
    const visible=parts.filter(([key])=>received(key));
    if(!visible.length)return false;
    // Avoid accumulating hundreds of copies of a rune's image in the mine.
    const key=visible[0][0];
    if(visible.length===1&&catalog.get(key)?.rune){
      const previous=PQ.find(item=>item.parts[0][0]===key);
      if(previous){previous.count++;return true}
    }
    PQ.push({title,parts:visible,count:1});
    return true;
  }
  function shortcut(key){
    if(!catalog.has(key))return '';
    const hidden=S.rewardNotices.hidden.includes(key);
    return `<button class="notice-shortcut" data-a="hide-repeat:${key}" aria-pressed="${hidden}">${hidden?'Повторы скрыты · Вернуть':'Скрыть повторы'}</button>`;
  }
  function show(){
    if(paused||adBusy||redeeming||giftNotices.length||dg||!PQ.length||$('afk')?.style.display==='flex')return;
    if($('dlg')?.style.display==='flex'||['adm','set','notices','promo-editor'].includes(MD)||document.activeElement?.matches('input,select'))return;
    if(tab==='m'&&sub==='b'&&!MD)return;
    const items=PQ.splice(0,8);
    const list=items.map(({title,parts,count})=>{
      const heading=count>1?'Одинаковые руны ×'+count:title;
      const body=parts.map(([key,detail])=>
        '<div>'+(typeof detail==='function'?detail():detail)+shortcut(key)+'</div>'
      ).join('');
      return {heading,body};
    });
    const actions=PQ.length?[['Далее ('+PQ.length+')','g',show],['Закрыть все','p',()=>PQ.length=0]]:[['Продолжить','g']];
    if(list.length===1)showDlg(list[0].heading,list[0].body,actions);
    else showDlg('Ваши награды',list.map(item=>
      '<article class="reward-item"><b>'+item.heading+'</b>'+item.body+'</article>'
    ).join(''),actions);
  }
  function setHidden(keys,hide){
    const prefs=S.rewardNotices;
    const hidden=new Set(prefs.hidden);
    for(const key of keys){
      if(!prefs.seen.includes(key)||!catalog.has(key))continue;
      if(hide)hidden.add(key);
      else hidden.delete(key);
    }
    prefs.hidden=[...hidden];
    // A choice made in Settings also applies to the pending queue. A mixed
    // reward keeps all unmuted items. Nothing here touches the inventory.
    for(let i=PQ.length-1;i>=0;i--){
      const item=PQ[i];
      item.parts=item.parts.filter(([key])=>!hidden.has(key));
      if(!item.parts.length)PQ.splice(i,1);
    }
    for(let i=giftNotices.length-1;i>=0;i--){
      if(hidden.has(giftNotices[i].key))giftNotices.splice(i,1);
    }
    save();
  }
  function entries(){
    return [...catalog].filter(([key,item])=>item.rune===(section==='runes')&&S.rewardNotices.seen.includes(key));
  }
  function panel(){
    const rows=entries(),prefs=S.rewardNotices;
    const total=rows.length,hidden=rows.filter(([key])=>prefs.hidden.includes(key)).length;
    const tab=(id,label)=>`<button class="${section===id?'on':''}" data-a="notice-tab:${id}" aria-pressed="${section===id}">${label}</button>`;
    let html=`<div class="notice-head"><button data-a="notice-back">‹ Настройки</button>
      <span aria-live="polite">Скрыто ${hidden} из ${total}</span></div>
      <div class="seg">${tab('runes','Руны')}${tab('other','Другие награды')}</div>
      <p class="mu">Новые находки показываются всегда. Если скрыть повторы, награды всё равно зачислятся и появятся в логе.</p>`;
    if(!total)return ['Окна наград',html+'<p class="notice-empty">'+(section==='runes'?'Здесь появятся полученные руны.':'Здесь появятся полученные награды.')+'</p>'];
    html+=`<div class="notice-all">${btn('notice-all:hide','Скрыть все',hidden===total,'p')}${btn('notice-all:show','Показать все',hidden===0,'g')}</div>`;
    for(const [key,item] of rows){
      const on=!prefs.hidden.includes(key);
      const art=item.rune?'<img src="'+item.icon()+'" alt="">':item.icon();
      html+=`<button class="notice-option" data-a="notice-item:${key}" role="switch" aria-checked="${on}">
        <span class="notice-icon" aria-hidden="true">${art}</span>
        <span><b>${item.name}</b>${item.description?'<small>'+item.description+'</small>':''}</span>
        <span class="notice-state" aria-hidden="true">${on?'Вкл.':'Выкл.'}</span>
      </button>`;
    }
    return ['Окна наград',html];
  }
  function refreshPanel(reset=false){
    const body=$('mb'),scroll=reset?0:body.scrollTop;
    const focused=body.contains(document.activeElement)?document.activeElement.dataset.a:null;
    body.innerHTML=body._previous=panel()[1];
    body.scrollTop=scroll;
    if(focused)body.querySelector('[data-a="'+focused+'"]')?.focus({preventScroll:true});
  }
  function action(type,key,el){
    if(type==='notices'){
      section='runes';
      openM('notices');
      return;
    }
    if(type==='notice-back')return openM('set');
    if(type==='hide-repeat'){
      if(!el||!$('db').contains(el)||!S.rewardNotices.seen.includes(key))return;
      setHidden([key],!S.rewardNotices.hidden.includes(key));
      for(const button of $('db').querySelectorAll('[data-a="hide-repeat:'+key+'"]')){
        button.outerHTML=shortcut(key);
      }
      return;
    }
    if(MD!=='notices')return;
    if(type==='notice-tab'){
      section=key;
      refreshPanel(true);
      return;
    }
    if(type==='notice-all')setHidden(entries().map(([id])=>id),key==='hide');
    if(type==='notice-item')setHidden([key],!S.rewardNotices.hidden.includes(key));
    refreshPanel();
  }
  return {restore,received,queue,shortcut,show,panel,action};
})();
