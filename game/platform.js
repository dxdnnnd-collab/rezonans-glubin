// Keep safe areas and native overlays outside the game's flex layout.
const nativePlatform = window.Capacitor?.getPlatform?.() || 'web';
const isNative = nativePlatform === 'ios' || nativePlatform === 'android';

function textField(){
  return document.activeElement?.matches('input[type=text], input[type=number], input[type=password], textarea')?document.activeElement:null;
}
function fitViewport() {
  const vv = window.visualViewport;
  const root = document.documentElement.style;
  // An iPhone keyboard changes the visible viewport without resizing the page.
  // Do not interfere with pinch-to-zoom.
  const visual = vv && Math.abs(vv.scale - 1) < .01;
  root.setProperty('--visible-height', (visual ? vv.height : innerHeight) + 'px');
  root.setProperty('--visible-top', (visual ? vv.offsetTop : 0) + 'px');
  const field=textField();
  const short=(visual?vv.height:innerHeight)<Math.min(540,innerHeight*.85)||innerHeight<485;
  document.documentElement.classList.toggle('typing',!!field&&short);
  if(field&&short)requestAnimationFrame(()=>{
    if(field===document.activeElement)field.scrollIntoView({block:'center',inline:'nearest'});
  });
}
fitViewport();
addEventListener('resize', fitViewport);
window.visualViewport?.addEventListener('resize', fitViewport);
window.visualViewport?.addEventListener('scroll', fitViewport);
addEventListener('pageshow', fitViewport);
document.addEventListener('focusin',fitViewport);
document.addEventListener('focusout',()=>requestAnimationFrame(fitViewport));

// Preserve a finger's target while a mission progress bar or timer is changing.
const heldPointers=new Set();
let releasedAt=-Infinity;
addEventListener('pointerdown',e=>heldPointers.add(e.pointerId),{capture:true,passive:true});
function releasePointer(e){
  heldPointers.delete(e.pointerId);
  releasedAt=performance.now();
}
addEventListener('pointerup',releasePointer,true);
addEventListener('pointercancel',releasePointer,true);
addEventListener('blur',()=>heldPointers.clear());
function interacting(){return heldPointers.size>0||performance.now()-releasedAt<140}


// Google demo IDs. No live ad account or tracking permission is required.
const adUnits = nativePlatform === 'ios'
  ? { banner: 'ca-app-pub-3940256099942544/2934735716', reward: 'ca-app-pub-3940256099942544/1712485313' }
  : { banner: 'ca-app-pub-3940256099942544/6300978111', reward: 'ca-app-pub-3940256099942544/5224354917' };

const Ads = (() => {
  let initialization, bannerTask;
  const plugin = () => window.Capacitor?.Plugins?.AdMob;
  function initialize(ad) {
    if (!initialization) {
      initialization = ad.initialize({ initializeForTesting: true }).catch(error => {
        initialization = null;
        throw error;
      });
    }
    return initialization;
  }
  function reserve(height) {
    // AdMob emits dp on Android, points on iOS. They already correspond to CSS px.
    if (!Number.isFinite(height) || height < 0) return;
    const space = height > 0 ? Math.ceil(height) + 12 : 0;
    document.documentElement.style.setProperty('--ad-space', space + 'px');
  }
  async function showBanner(ad) {
    try {
      await initialize(ad);
      await ad.addListener('bannerAdSizeChanged', size => reserve(size.height));
      await ad.addListener('bannerAdFailedToLoad', () => reserve(0));
      // Leave room before the first native frame. The event replaces this estimate.
      reserve(90);
      await ad.showBanner({
        adId: adUnits.banner, adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: 0
      });
    } catch {
      reserve(0);
    }
  }
  function banner() {
    const ad = plugin();
    if (!ad) return;
    if (navigator.onLine===false) {
      // Starting in airplane mode must not leave empty space above the tabs.
      addEventListener('online',banner,{once:true});
      return;
    }
    if (!bannerTask) bannerTask = showBanner(ad);
    return bannerTask;
  }
  async function rewarded(signal) {
    const ad=plugin();
    if(!ad)return !isNative;
    if(navigator.onLine===false)return false;
    const handles=[];
    let timer,finish,done=false;
    const result=new Promise(resolve=>{
      finish=success=>{
        if(done)return;
        done=true;
        resolve(success);
      };
    });
    const cancel=()=>finish(false);
    const listen=async(name,callback)=>{
      const handle=await ad.addListener(name,callback);
      if(done)await handle.remove();
      else handles.push(handle);
    };
    async function present(){
      await initialize(ad);
      if(done)return;
      // Reward and dismissal may arrive independently of the show promise.
      for(const event of ['onRewardedVideoAdDismissed','onRewardedVideoAdFailedToShow','onRewardedVideoAdFailedToLoad']){
        await listen(event,cancel);
        if(done)return;
      }
      await listen('onRewardedVideoAdReward',reward=>{if(reward?.amount>0)finish(true)});
      if(done)return;
      await ad.prepareRewardVideoAd({adId:adUnits.reward});
      // A request cancelled in the loading dialog must never open later.
      if(done)return;
      clearTimeout(timer);
      timer=setTimeout(cancel,120000);
      const reward=await ad.showRewardVideoAd();
      if(reward?.amount>0)finish(true);
    }
    if(signal?.aborted)return false;
    signal?.addEventListener('abort',cancel,{once:true});
    timer=setTimeout(cancel,20000);
    present().catch(cancel);
    try{return await result}
    finally{
      signal?.removeEventListener('abort',cancel);
      clearTimeout(timer);
      await Promise.allSettled(handles.map(h=>h.remove()));
    }
  }
  return { banner, rewarded, browserBonus: () => !isNative && !plugin() };
})();

const publicGameUrl='https://dxdnnnd-collab.github.io/rezonans-glubin/';
const gameVersion=document.querySelector('meta[name=game-version]')?.content;
async function shareGame(){
  const options={title:'Резонанс Глубин',url:publicGameUrl};
  try{
    if(isNative&&window.Capacitor?.Plugins?.Share){
      await window.Capacitor.Plugins.Share.share(options);
    }else if(navigator.share){
      await navigator.share(options);
    }else{
      await navigator.clipboard.writeText(publicGameUrl);
      msg('Ссылка на игру скопирована',true);
    }
  }catch(error){
    if(error.name!=='AbortError')showDlg('Ссылка на игру',
      '<input type=text aria-label="Адрес игры" readonly value="'+publicGameUrl+'">',[['Закрыть','g']]);
  }
}

const webApp = (() => {
  const worker = document.querySelector('meta[name=offline]')?.content;
  const standalone = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  let status='Сохранение для игры без сети…',newVersion=false;
  function update(message) {
    status=message;
    const label=document.getElementById('offline-status');
    if(label)label.textContent=status;
    const reload=document.getElementById('reload-game');
    if(reload)reload.hidden=!newVersion;
  }
  async function register() {
    if(isNative || !worker)return;
    if(!isSecureContext || !('serviceWorker' in navigator)){
      update('Для автономной игры откройте сайт по HTTPS.');
      return;
    }
    try {
      let previous=navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange',()=>{
        const active=navigator.serviceWorker.controller;
        if(!active||previous===active)return;
        if(!previous){previous=active;return}
        previous=active;
        newVersion=true;
        update('Обновление готово. Можно перезапустить игру или продолжить до следующего входа.');
      });
      const registration=await navigator.serviceWorker.register(worker,{scope:'./',updateViaCache:'none'});
      const ready=()=>{
        if(!newVersion)update('Игра доступна без сети. Рейтинг и гифт-коды требуют интернета.');
      };
      const report=()=>{
        const installing=registration.installing;
        if(!installing)return;
        installing.addEventListener('statechange',()=>{
          if(installing.state==='redundant'&&!registration.active)update('Игра без сети пока недоступна. Повторите при хорошем подключении.');
        });
      };
      registration.addEventListener('updatefound',report);
      report();
      navigator.serviceWorker.ready.then(ready);
      addEventListener('online',()=>registration.update().catch(()=>{}));
    } catch {
      update('Сохранить игру для запуска без сети не удалось.');
    }
  }
  function settings() {
    if (isNative || !worker)return '';
    const install=standalone()?'':apple
      ? '<p>В Safari нажмите «Поделиться» → «На экран Домой». Если появится переключатель «Открывать как веб-приложение», включите его и нажмите «Добавить».</p>'
      : '<p>В меню браузера выберите «Установить приложение» или «Добавить на главный экран». На iPhone откройте Safari → «Поделиться» → «На экран Домой».</p>';
    return '<section class="install"><b>'+(standalone()?'Автономный режим':'Игра на телефоне')+'</b>'+install+
      (!apple&&!standalone()?'<a class="btn w android-download" href="'+publicGameUrl+'rezonans-glubin.apk" download>Скачать APK для Android</a>':'')+
      '<p class="mu" id="offline-status">'+status+'</p>'+
      '<button class="btn g w" id="reload-game" data-a="reload-game" '+(newVersion?'':'hidden')+'>Сохранить и перезапустить</button></section>';
  }
  return {settings,register};
})();
