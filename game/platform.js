// Keep safe areas and native overlays outside the game's flex layout.
const nativePlatform = window.Capacitor?.getPlatform?.() || 'web';
const isNative = nativePlatform === 'ios' || nativePlatform === 'android';

function fitViewport() {
  const vv = window.visualViewport;
  const root = document.documentElement.style;
  // An iPhone keyboard changes the visible viewport without resizing the page.
  // Do not interfere with pinch-to-zoom.
  const visual = vv && Math.abs(vv.scale - 1) < .01;
  root.setProperty('--visible-height', (visual ? vv.height : innerHeight) + 'px');
  root.setProperty('--visible-top', (visual ? vv.offsetTop : 0) + 'px');
}
fitViewport();
addEventListener('resize', fitViewport);
window.visualViewport?.addEventListener('resize', fitViewport);
window.visualViewport?.addEventListener('scroll', fitViewport);
addEventListener('pageshow', fitViewport);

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
    if (!bannerTask) bannerTask = showBanner(ad);
    return bannerTask;
  }
  async function rewarded() {
    const ad = plugin();
    if (!ad) {
      if (isNative) return false;
      // Browser version has no ad SDK. Offer the same bonus without a fake ad.
      return true;
    }
    const handles = [];
    let timer;
    try {
      await initialize(ad);
      let finish;
      const result = new Promise(resolve => { finish = resolve; });
      timer = setTimeout(() => finish(false), 120000);
      // Closing without earning a reward may leave the native show promise pending.
      for (const name of ['onRewardedVideoAdDismissed', 'onRewardedVideoAdFailedToShow']) {
        handles.push(await ad.addListener(name, () => finish(false)));
      }
      handles.push(await ad.addListener('onRewardedVideoAdReward', reward => {
        if (reward?.amount > 0) finish(true);
      }));
      const show = ad.prepareRewardVideoAd({adId: adUnits.reward})
        .then(() => ad.showRewardVideoAd())
        .then(reward => reward?.amount > 0);
      return await Promise.race([show, result]);
    } catch {
      return false;
    } finally {
      clearTimeout(timer);
      await Promise.allSettled(handles.map(h => h.remove()));
    }
  }
  return { banner, rewarded, browserBonus: () => !isNative && !plugin() };
})();

const webApp = (() => {
  const worker = document.querySelector('meta[name=offline]')?.content;
  const standalone = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  let status='Сохранение для игры без сети…';
  function update(message) {
    status=message;
    const label=document.getElementById('offline-status');
    if(label)label.textContent=status;
  }
  async function register() {
    if(isNative || !worker)return;
    if(!isSecureContext || !('serviceWorker' in navigator)){
      update('Для автономной игры откройте сайт по HTTPS.');
      return;
    }
    try {
      const registration=await navigator.serviceWorker.register(worker,{scope:'./',updateViaCache:'none'});
      const ready=()=>update('Игра доступна без сети. Рейтинг и гифт-коды требуют интернета.');
      if(registration.active)ready();
      const report=()=>{
        const installing=registration.installing;
        if(!installing)return;
        installing.addEventListener('statechange',()=>{
          if(installing.state==='redundant'&&!registration.active)update('Игра без сети пока недоступна. Повторите при хорошем подключении.');
          if(installing.state==='installed'&&registration.active)update('Есть обновление. Закройте все окна игры и откройте её снова.');
        });
      };
      registration.addEventListener('updatefound',report);
      report();
      if(registration.waiting)update('Есть обновление. Закройте все окна игры и откройте её снова.');
      navigator.serviceWorker.ready.then(()=>{if(!registration.waiting)ready()});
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
      '<p class="mu" id="offline-status">'+status+'</p></section>';
  }
  addEventListener('load',register,{once:true});
  return {settings};
})();
