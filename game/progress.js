// Use the same save key on existing Android installations and on the web.
const saveKey = 'rg_save3';
const undoKey = 'rg_before_import';
let storageWarning = '', loadingBackup = false;
const devicePattern = /^[a-zA-Z0-9_-]{8,64}$/;

function normalizeProgress(raw) {
  if (!raw || !Array.isArray(raw.sh) || !raw.sh.length || raw.sh.length>MAXS) {
    throw Error('Нет данных шахты');
  }
  const out=DEF();
  const num=(n,fallback=0,max=1e90)=>Number.isFinite(n)&&n>=0?Math.min(n,max):fallback;
  const level=(n,max,min=0)=>Math.max(min,Math.floor(num(n,min,max)));
  const bool=n=>Number(n===true||n===1);
  const ids=(list,max)=>[...new Set((Array.isArray(list)?list:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<max))];
  for(const key of Object.keys(out)){
    if(typeof out[key]==='number')out[key]=num(raw[key],out[key]);
  }
  out.sh=raw.sh.map(shaft=>{
    if(!shaft||!Number.isInteger(shaft.l)||!Number.isInteger(shaft.m))throw Error('Повреждена шахта');
    return {l:level(shaft.l,MAXLV,1),m:level(shaft.m,MAXM,1),mg:bool(shaft.mg),st:num(shaft.st),sw:level(shaft.sw,60)};
  });
  for(const k of ['el','wh'])out[k]={l:level(raw[k]?.l,99,1),mg:bool(raw[k]?.mg)};
  out.cr={n:level(raw.cr?.n,10,1),sp:level(raw.cr?.sp,30),ef:level(raw.cr?.ef,50)};
  const freight=raw.freight;
  if(freight&&typeof freight==='object'){
    const capacity=(15+10*(out.el.l-1))*(out.el.mg?2:1);
    const load=num(freight.o,0,capacity),waiting=num(freight.waiting);
    const limit=1000*Math.pow(3.2,out.sh.length-1);
    out.freight={
      y:num(freight.y,0,out.sh.length*RH),d:freight.d===-1?-1:1,w:num(freight.w,0,.55),
      o:load,v:num(freight.v,0,load*limit),
      waiting,value:num(freight.value,0,waiting*limit)
    };
  }
  out.pc=level(raw.pc,400);
  out.streak=level(raw.streak,7);
  out.trk=level(raw.trk,4);
  out.sp=level(raw.sp,Number.MAX_SAFE_INTEGER);
  out.bm=num(raw.bm,1,10000)||1;
  out.fm=num(raw.fm,1,10000)||1;
  out.bsl=level(raw.bsl,Math.min(3,1+out.pc),1);
  out.bef=level(raw.bef,40);
  out.rc=Math.max(50000,num(raw.rc));
  out.uq=bool(raw.uq);
  out.top1=bool(raw.top1);
  out.th=raw.th==='sys'?'sys':'twi';
  out.mute=bool(raw.mute);
  out.vm=num(raw.vm,.5,1);
  out.vs=num(raw.vs,.8,1);
  out.eco=bool(raw.eco);
  out.vibration=raw.vibration===0?0:1;
  out.name=typeof raw.name==='string'?raw.name.slice(0,16):'';
  out.topName=typeof raw.topName==='string'?raw.topName.slice(0,16):'';
  if(typeof raw.dev==='string'&&devicePattern.test(raw.dev))out.dev=raw.dev;
  for(const k of ['day','dk','wk'])if(typeof raw[k]==='string')out[k]=raw[k].slice(0,40);
  out.dcl=ids(raw.dcl,DAILY.length);
  out.wcl=ids(raw.wcl,WEEKLY.length);
  out.ac=ids(raw.ac,256);
  for(const [k] of ST)out.up[k]=level(raw.up?.[k],50);
  for(const k of ['dark','zerk','auto','pick','sell2'])out.mt[k]=num(raw.mt?.[k]);
  POT.forEach((_,i)=>{
    out.pot[i]=level(raw.pot?.[i],Number.MAX_SAFE_INTEGER);
    out.pe[i]=num(raw.pe?.[i]);
  });
  BST.forEach((_,i)=>out.bst[i]=bool(raw.bst?.[i]));
  MYTH.forEach((_,i)=>{
    out.myth[i]=level(raw.myth?.[i],Number.MAX_SAFE_INTEGER);
    out.mcd[i]=num(raw.mcd?.[i]);
  });
  for(let i=0;i<MAXS*3;i++){
    const count=level(raw.rn?.[i],Number.MAX_SAFE_INTEGER);
    if(count)out.rn[i]=count;
  }
  out.rewardNotices=rewardWindows.restore(out,raw.rewardNotices);
  const remaining={...out.rn};
  function equip(id,where,slot){
    if(Number.isInteger(id)&&remaining[id]>0){where[slot]=id;remaining[id]--}
  }
  out.sh.forEach((_,i)=>equip(raw.eq?.[i],out.eq,i));
  out.board=[];
  const board=Array.isArray(raw.board)?raw.board:[raw.board];
  board.slice(0,out.bsl).forEach((id,i)=>equip(id,out.board,i));
  if(Array.isArray(raw.sell?.sp)){
    out.sell.ph=num(raw.sell.ph);
    out.sell.sp=raw.sell.sp.filter(s=>s&&typeof s.id==='string'&&/^[\w-]+$/.test(s.id))
      .map(s=>({id:s.id,q:num(s.q,0,1),r:s.r==null?null:level(s.r,3),n:String(s.n||'Лавка').slice(0,50)}));
    if(out.sell.sp.some(s=>s.id===raw.sell.eq))out.sell.eq=raw.sell.eq;
  }
  // Mission text comes from the game, never from a file or another player.
  if(Array.isArray(raw.ms)){
    for(const m of raw.ms.slice(0,3)){
      if(!m||!['tc','ore','upg','pf','all'].includes(m.k)||out.ms.some(x=>x.k===m.k)||!num(m.tg))continue;
      out.ms.push({k:m.k,p0:Math.min(num(m.p0),out[m.k]),tg:num(m.tg)});
    }
  }
  return out;
}

function readProgress(){
  if(typeof failedGameFile!=='undefined'&&failedGameFile)return DEF();
  try{
    const stored=localStorage.getItem(saveKey);
    if(!stored)return DEF();
    try{return normalizeProgress(JSON.parse(stored))}
    catch{
      localStorage.setItem('rg_damaged_'+Date.now(),stored);
      storageWarning='Не удалось прочитать сохранение. Исходная копия осталась на устройстве.';
    }
  }catch{storageWarning='Хранилище недоступно. Выгрузите прогресс в файл перед выходом.'}
  return DEF();
}

// In-flight ore has already been removed from a pile. Keep its original
// value so reopening the game neither duplicates nor loses it.
function captureFreight(){return {...E,waiting:WO,value:WV}}
function restoreFreight(){
  if(!S.freight)return;
  const {waiting,value,...elevator}=S.freight;
  E=elevator;
  WO=waiting;
  WV=value;
}
function save() {
  if(loadingBackup)return false;
  S.t=Date.now();
  S.freight=captureFreight();
  try {
    localStorage.setItem(saveKey,JSON.stringify(S));
    return true;
  }catch {
    if(!storageWarning){
      storageWarning='Нет места для сохранения. Выгрузите прогресс через настройки.';
      msg(storageWarning,false);
    }
    return false;
  }
}

function archiveUI(){
  let undo=false;
  try{undo=!!localStorage.getItem(undoKey)}catch{}
  return `<section class="install"><b>Перенос прогресса</b>
    <p class="mu">Сохраните файл и откройте его на другом телефоне. Личный ID и свои аудиофайлы в копию не входят.</p>
    ${btn('backup','Сохранить в файл',0,'g w')}
    ${btn('restore','Загрузить из файла',0,'p w')}
    ${undo?btn('undo-import','Вернуть игру до импорта',0,'w'):''}
    ${storageWarning?'<p>'+storageWarning+'</p>':''}</section>`;
}
function exportData(){
  const {dev,topName,top1,...state}=S;
  return JSON.stringify({game:'rezonans-glubin',version:1,state:{...state,freight:captureFreight(),t:Date.now()}});
}
async function exportProgress(){
  const content=exportData(),name='rezonans-'+Date.now()+'.json';
  try{
    if(isNative){
      const {Filesystem,Share}=window.Capacitor.Plugins;
      const {uri}=await Filesystem.writeFile({path:name,directory:'CACHE',encoding:'utf8',data:content});
      await Share.share({title:'Резонанс Глубин',files:[uri],dialogTitle:'Сохранить прогресс'});
      return;
    }
    const file=new File([content],name,{type:'application/json'});
    if(navigator.share && navigator.canShare?.({files:[file]})){
      await navigator.share({files:[file],title:'Резонанс Глубин'});
      return;
    }
    const link=document.createElement('a');
    link.download=name;
    link.href=URL.createObjectURL(file);
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),60000);
  }catch(error){
    if(error.name!=='AbortError')showDlg('Файл не сохранён','Проверьте доступ к файлам и повторите попытку.',[['Понятно','g']]);
  }
}
async function importProgress(file){
  if(!file)return;
  try{
    if(file.size>5*1024*1024)throw Error('Слишком большой файл');
    const data=JSON.parse(await file.text());
    if(data.game!=='rezonans-glubin'||data.version!==1||!Number.isFinite(data.state?.c))throw Error('Формат');
    confirmImport(normalizeProgress(data.state));
  }catch{
    showDlg('Не удалось открыть файл','Выберите сохранение «Резонанса Глубин» в формате JSON. Текущий прогресс не изменён.',[['Понятно','g']]);
  }
}
function confirmImport(next){
  showDlg('Загрузить прогресс?',
    `<p>Шахт: ${next.sh.length} · Монеты: ${fmt(next.c)} · Перерождений: ${next.pc}</p>
    <p>Это заменит текущую игру. Предыдущая копия останется в настройках до следующего импорта.</p>`,
    [['Загрузить','g',()=>{
      try{
        next.dev=S.dev;
        next.topName=S.topName;
        next.top1=S.top1;
        next.t=Date.now();
        localStorage.setItem(undoKey,exportData());
        localStorage.setItem(saveKey,JSON.stringify(next));
        loadingBackup=true;
        location.reload();
      }catch{
        showDlg('Импорт отменён','Для резервной копии не хватает места. Освободите место и повторите.',[['Понятно','g']]);
      }
    }],['Отмена','p']]);
}
