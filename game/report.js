// Estimates use the same ore, elevator, sale and multiplier formulas as mining.
function rateText(value){
  return value>=1000?fmt(value):value.toLocaleString('ru-RU',{maximumFractionDigits:value<1?3:1});
}
function reportAdvice(output){
  const {warehouse,production,delivered,lift,trip}=output;
  if(warehouse<delivered-.01){
    return S.wh.l<99?['wl','На складе копится руда. Повысьте его уровень, чтобы быстрее продавать груз.','К складу']:
      ['cu:n','Перевозчики не успевают за лифтом. Увеличьте объём груза или скорость.','К перевозчикам'];
  }
  if(delivered<production-.01){
    if(delivered>=lift-.01 && (S.el.l<99||!S.el.mg)){
      return ['el','В лифте не хватает места для всей руды. Улучшите его вместимость и скорость.','К лифту'];
    }
    for(let i=S.sh.length-1;i>=0;i--){
      if(pr(i)*trip>sc(i)&&S.sh[i].sw<60)
        return ['sw:'+i,'В шахте «'+NM[i]+'» руда заполняет кучу до приезда лифта. Увеличьте её размер.','К шахте '+(i+1)];
    }
  }
  for(let i=S.sh.length-1;i>=0;i--){
    const mine=S.sh[i];
    if(mine.l<MAXLV||mine.m<MAXM||!mine.mg)
      return ['sl:'+i,'Улучшите шахту «'+NM[i]+'» или наймите шахтёров, чтобы увеличить добычу.','К шахте '+(i+1)];
  }
  return ['sb:o','Все шахтёры обучены. Проверьте готовность к перерождению.','К перерождению'];
}
function reportHTML(){
  const output=throughput(),income=output.base*mult()*sellM();
  const [jump,tip,label]=reportAdvice(output);
  const n=S.sh.length,next=shaftPrice(n),goal=n<MAXS?next:rbNeed(),have=n<MAXS?S.c:S.tot;
  const target=n<MAXS?'Шахта '+(n+1)+' · '+NM[n]:'Перерождение '+(S.pc+1);
  const line=(name,value)=>'<div class="metric"><span>'+name+'</span><b>'+value+'</b></div>';
  let html='<div class="report-summary">'+ic('coin')+' '+rateText(income)+' / с</div>'+
    '<p class="mu">Расчёт при текущей цене продажи без ручных ударов.</p>'+
    line('Добыча',rateText(output.production)+' руды/с')+
    line('Лифт',rateText(output.delivered)+' из '+rateText(output.lift)+' руды/с')+
    line('Склад',rateText(output.sold)+' из '+rateText(output.warehouse)+' руды/с')+
    line('Продажа','×'+sellM().toFixed(2))+
    line('Доход вне игры','≈ '+fmt(income*afkRate()*3600)+' в час')+
    '<section class="install"><b>'+target+'</b>'+
    '<div class="bar"><i style="width:'+Math.min(100,100*have/goal)+'%"></i></div>'+
    '<p>'+fmt(have)+' / '+fmt(goal)+' монет</p>'+
    (n<MAXS?btn('ns','Открыть за '+fmt(next),S.c<next,'g w'):btn('jump:sb:o','К перерождению',0,'g w'))+
    '</section><p>'+tip+'</p>'+btn('jump:'+jump,label,0,'p w');
  const now=Date.now();
  const effects=[
    ['Доход ×'+S.bm,S.be],['Зелье дохода',S.pe[0]],['Зелье клика',S.pe[1]],['Зелье удачи',S.pe[2]],
    ['Ускорение добычи',S.mt.pick],['Продажи ×2',S.mt.sell2],
    [MYTH[2].n,S.mt.dark],[MYTH[3].n,S.mt.zerk],[MYTH[5].n,S.mt.auto]
  ].filter(([,until])=>until>now);
  if(effects.length)html+='<p><b>Действующие бонусы</b></p>'+effects.map(([key,end])=>line(key,fmtT((end-now)/1000))).join('');
  return ['Сводка смены',html];
}
function jumpToUpgrade(action){
  closeM();
  tab='m';sub=action==='sb:o'?'o':'b';
  render();
  const panel=$('panel');
  const row=panel.querySelector('[data-a="'+action+'"]')?.closest('.row');
  if(!row){panel.scrollTop=0;return}
  row.scrollIntoView({block:'center'});
  row.classList.add('attention');
  setTimeout(()=>row.classList.remove('attention'),1600);
}
