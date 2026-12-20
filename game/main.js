let lastNugget=0,nuggetDelay=0;
function checkNugget(now) {
  if(!lastNugget||now-lastNugget>=(evi()===1?8000:nuggetDelay)){
    if(lastNugget&&!MD&&!dg&&!adBusy&&$('dlg').style.display!=='flex')nugget();
    lastNugget=now;
    nuggetDelay=(40+Math.random()*40)*1000;
  }
}
function dayKeys(){
  const now=new Date(),day=now.toDateString();
  const monday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+6)%7);
  if(S.dk!==day){S.dk=day;S.pt=0;S.dcl=[]}
  const week=monday.toDateString();
  if(S.wk!==week){
    const jan=new Date(now.getFullYear(),0,1);
    const legacy=now.getFullYear()+'-'+Math.floor(((now-jan)/864e5+jan.getDay())/7);
    if(S.wk!==legacy){S.ptw=0;S.wcl=[]}
    S.wk=week;
  }
  if(S.day!==day){
    const yesterday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1);
    S.streak=S.day===yesterday.toDateString()?Math.min(S.streak+1,7):1;
    S.day=day;
  }
}
let playStart=null;
function countPlayTime(){
  const now=performance.now();
  const day=S.dk,week=S.wk;
  dayKeys();
  if(playStart!==null){
    const elapsed=(now-playStart)/1000;
    if(day===S.dk)S.pt+=elapsed;
    if(week===S.wk)S.ptw+=elapsed;
  }
  playStart=paused?null:now;
}
function canClaim(){const dm=S.pt/60,wm=S.ptw/60;return DAILY.some((r,i)=>dm>=r.m&&!S.dcl.includes(i))||WEEKLY.some((r,i)=>wm>=r.m&&!S.wcl.includes(i))}

// A native activity, pagehide and visibilitychange can all report one pause.
// Count it once and keep rewarded video time out of the game clock.
const bootAt=Date.now();
let paused=true,awaySince=0,pageAway=false,nativeAway=false,adPlaying=false;
let nextFrame=0,previousFrame=0,lastSecond=-1,nextSync=0,pendingAway=0;
function settleAbsence(start,finish) {
  const seconds=Math.min(14400,(finish-start)/1000);
  if(!Number.isFinite(seconds)||seconds<=10)return;
  R.v=0;
  const value=offlineIncome(start,seconds);
  if(!(value>0))return;
  add(value);
  OFF=value;
  pendingAway=seconds;
  msg('За время отсутствия получено '+fmt(value)+' монет',true);
}
function showAbsence(){
  if(!pendingAway||MD||dg||adBusy||$('dlg').style.display==='flex')return;
  if(OFF&&$('afk'))afkShow(OFF,pendingAway);
  pendingAway=0;
}
function updateVisibility() {
  const wasPaused=paused;
  paused=document.hidden||pageAway||nativeAway||adPlaying;
  if(paused===wasPaused)return;
  countPlayTime();
  previousFrame=nextFrame=0;
  if(paused){
    awaySince=adPlaying?0:Date.now();
    pauseAudio();
    save();
    if(!adPlaying)sub2();
  }else{
    if(awaySince)settleAbsence(awaySince,Date.now());
    awaySince=0;
    resumeAudio();
    save();
    showAbsence();
    fitViewport();
    tick(true);
  }
}
function bindLifecycle(){
  document.addEventListener('visibilitychange',updateVisibility);
  addEventListener('pagehide',()=>{pageAway=true;updateVisibility()});
  addEventListener('pageshow',()=>{pageAway=false;updateVisibility()});
  if(!isNative)return;
  const app=window.Capacitor?.Plugins?.App;
  if(!app?.addListener)return;
  // Capacitor's injected bridge returns a handle directly. Its JS proxy
  // returns a promise. Neither a missing hook nor a failed one should stop play.
  async function listen(event,callback){
    try{await app.addListener(event,callback)}
    catch{console.warn('Недоступно событие приложения',event)}
  }
  listen('appStateChange',({isActive})=>{
    nativeAway=!isActive;
    updateVisibility();
  });
  if(nativePlatform==='android'){
    listen('backButton',async()=>{
      if(dismissLayer()||adBusy)return;
      try{await app.minimizeApp?.()}catch{save()}
    });
  }
}
function dismissLayer(){
  // Back always chooses cancel for a confirmation, never a purchase or reset.
  if($('dlg').style.display==='flex')$('dbt').lastElementChild?.click();
  else if($('afk')?.style.display==='flex')act('afkx');
  else if(MD==='notices')openM('set');
  else if(MD)closeM();
  else if(dg){dg=null;$('mg').style.display='none'}
  else if(tab!=='m'||sub!=='b'){tab='m';sub='b';$('panel').scrollTop=0;render()}
  else return false;
  return true;
}
function drawHud(date){
  function write(id,html){
    const element=$(id);
    if(!element||element._hud===html)return;
    element._hud=html;
    element.innerHTML=html;
  }
  const pad=n=>String(n).padStart(2,'0');
  const mid=new Date(date.getFullYear(),date.getMonth(),date.getDate()+1)-date;
  write('clk',ic('clock')+' '+pad(date.getHours())+':'+pad(date.getMinutes()));
  write('cn',ic('coin')+' '+fmt(S.c));
  write('sn',ic('gem')+' '+(S.sp<10000?S.sp:fmt(S.sp)));
  write('rbn',String(S.pc));
  write('gift',ic('gift')+fmtT(mid/1000)+(canClaim()?'<b class=dt>!</b>':''));
  write('depth','Глубина '+S.sh.length+'/'+MAXS);
  const remaining=Math.max(0,(S.be-date)/1000);
  write('x2',ic('tv')+' '+(remaining>0?'×'+S.bm+' '+fmtT(remaining):'×2'));
}
function tick(force=false){
  if(paused||loadingBackup)return;
  const now=Date.now(),second=Math.floor(now/1000);
  countPlayTime();
  drawHud(new Date(now));
  showGiftNotice();
  if(!force&&lastSecond===second)return;
  lastSecond=second;
  $('rate').textContent=rateText(ips())+' / с';
  fadeResonance(now);
  checkNugget(now);
  showAbsence();
  A.forEach((a,i)=>{
    if(S.ac.includes(i)||!a.f())return;
    S.ac.push(i);refresh();msg('Награда: '+a.n,true);
    rewardWindows.queue('Достижение',[[null,esc7(a.n)+' · +1% к доходу']]);
    sfx('claim');vib([20,40,20]);
  });
  const busy=interacting();
  if(!busy){
    renderMsg();
    rewardWindows.show();
    render();
  }
  if(!busy&&(MD==='sell'||MD==='gift'||MD==='report'||MD==='ch')){
    const body=$('mb'),scroll=body.scrollTop;
    const html=mdContent(MD)[1];
    if(body._previous!==html){body.innerHTML=html;body._previous=html;body.scrollTop=scroll}
  }
  save();
  if(now>=nextSync){nextSync=now+60000;sub2();loadTop();loadCampaign()}
}
function gameLoop(t){
  if(!paused&&t>=nextFrame-1){
    const elapsed=previousFrame?Math.min(.5,(t-previousFrame)/1000):0;
    previousFrame=t;
    const interval=1000/(S.eco?30:60);
    nextFrame=nextFrame&&t<nextFrame+interval?nextFrame+interval:t+interval;
    // Physics and income advance by elapsed time on both 30 and 120 Hz displays.
    for(let remaining=elapsed;remaining>0;remaining-=.05)step(Math.min(.05,remaining));
    drawScene(t,elapsed);
  }
  requestAnimationFrame(gameLoop);
}
async function main(){
  await Promise.all([buildUI(),loadAssets(),loadCust()]);
  refresh();
  restoreFreight();
  S.ms.forEach(m=>m.n=TP.find(t=>m.k===t.k).n);
  while(S.ms.length<3)S.ms.push(newM(S.ms.map(m=>m.k)));
  settleAbsence(S.t,bootAt);
  nextSync=Date.now()+60000;
  bindLifecycle();
  addEventListener('keydown',event=>{
    if(event.key==='Escape'&&dismissLayer())event.preventDefault();
  });
  awaySince=document.hidden?Date.now():0;
  updateVisibility();
  if(storageWarning)msg(storageWarning,false);
  setTimeout(Ads.banner,6000);
  drawScene(performance.now(),0);
  requestAnimationFrame(gameLoop);
  setInterval(tick,250);
  loadTop();
  $('boot')?.remove();
  // The first offline install should not compete with the scene for bandwidth.
  webApp.register();
  loadCampaign();
  addEventListener('online',()=>loadCampaign(true));
}
