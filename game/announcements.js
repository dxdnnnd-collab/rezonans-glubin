// Only a repository maintainer can publish the public announcement. Clients
// read a small, non-executable JSON file and never receive GitHub credentials.
const campaignEditor='https://github.com/dxdnnnd-collab/rezonans-glubin/edit/gh-pages/announcements.json';
let campaign=null, dismissedCampaign='', checkingCampaign=false, nextCampaignCheck=0;
try{dismissedCampaign=localStorage.getItem('rg_dismissed_campaign')||''}catch{}

function adLink(raw){
  if(typeof raw!=='string'||raw.length>420||!/^https:\/\//i.test(raw)||/[\s<>"'\\]/.test(raw))return null;
  try{
    const u=new URL(raw);
    if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
    if(!/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(u.hostname))return null;
    if(/\.(local|internal|localhost|lan)$/i.test(u.hostname))return null;
    return {url:u.href,host:u.hostname};
  }catch{return null}
}
function validCampaign(raw){
  if(!raw||raw.enabled!==true||typeof raw.title!=='string'||!raw.title.trim()||
    raw.title.length>58||typeof raw.text!=='string'||raw.text.length>230||
    !Number.isSafeInteger(raw.expires)||raw.expires<=Date.now()||
    !Array.isArray(raw.links)||raw.links.length>3)return null;
  const links=raw.links.map(adLink);
  if(links.some(link=>!link))return null;
  const title=raw.title.trim(),text=raw.text.trim();
  return {title,text,links,expires:raw.expires,key:JSON.stringify([title,text,raw.links,raw.expires])};
}
async function loadCampaign(force=false){
  if(checkingCampaign||navigator.onLine===false||(!force&&Date.now()<nextCampaignCheck))return;
  checkingCampaign=true;
  nextCampaignCheck=Date.now()+600000;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),8000);
  try{
    const url=publicGameUrl+'announcements.json?rev='+Math.floor(Date.now()/600000);
    const response=await fetch(url,{credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal});
    if(!response.ok)throw Error();
    const text=await response.text();
    if(text.length>8192)throw Error();
    campaign=validCampaign(JSON.parse(text));
    if(!interacting())render();
  }catch{
    nextCampaignCheck=Date.now()+60000;
  }finally{clearTimeout(timeout);checkingCampaign=false}
}
function campaignCard(){
  if(!campaign||campaign.key===dismissedCampaign||campaign.expires<=Date.now())return '';
  return '<aside class="promo"><button class="promo-read" data-a="promo-read"><small>Реклама</small><b>'+
    esc7(campaign.title)+'</b></button><button data-a="promo-hide" aria-label="Скрыть рекламу">×</button></aside>';
}
function campaignDetails(item,preview){
  const text='<p><b>'+esc7(item.title)+'</b></p><p>'+esc7(item.text)+'</p>';
  return text+item.links.map(link=>preview?
    '<p class="promo-link">'+esc7(link.host)+'</p>':
    '<a class="promo-link" target="_blank" rel="noopener noreferrer" href="'+esc7(link.url)+'">Открыть '+esc7(link.host)+' ›</a>'
  ).join('');
}
function campaignForm(){
  let h='<p>Объявление для игроков с версией 1.2 и новее. Оно появится над списком улучшений. Игрок может его скрыть.</p>'+
    '<label>Заголовок<input id="promo-title" type="text" maxlength="58" value="'+esc7(campaign?.title||'')+'"></label>'+
    '<label>Описание<textarea id="promo-copy" rows="3" maxlength="230">'+esc7(campaign?.text||'')+'</textarea></label>'+
    '<label>Срок показа в днях<input id="promo-days" type="number" min="1" max="30" value="7"></label>'+
    '<p class="mu">До трёх ссылок HTTPS. Игрок увидит адрес сайта до перехода.</p>';
  for(let i=0;i<3;i++)h+='<input id="promo-link-'+i+'" type="text" inputmode="url" autocapitalize="off" spellcheck="false" placeholder="https://" aria-label="Ссылка '+(i+1)+'" value="'+esc7(campaign?.links[i]?.url||'')+'">';
  h+=btn('promo-preview','Предпросмотр',false,'p w')+btn('promo-prepare','Подготовить публикацию',false,'g w')+
    btn('promo-disable','Подготовить снятие рекламы',false,'r w')+
    '<p class=mu>Публикацию и снятие подтверждает владелец репозитория на GitHub. Пароль от гифт-кодов для этого не используется.</p>'+
    btn('adm-back','В админ-панель',false,'w');
  return ['Реклама для всех',h];
}
function campaignAction(action){
  if(action==='promo-editor')return openM('promo-editor');
  if(action==='promo-hide'){
    dismissedCampaign=campaign?.key||'';
    try{localStorage.setItem('rg_dismissed_campaign',dismissedCampaign)}catch{}
    render();return;
  }
  if(action==='promo-read'){
    if(campaign&&campaign.expires>Date.now())showDlg('Реклама',campaignDetails(campaign,false),[['Закрыть','g']]);
    return;
  }
  if(MD!=='promo-editor')return;
  if(action==='promo-copy'){
    const field=$('campaign-json');
    field.select();
    navigator.clipboard?.writeText(field.value).then(()=>{
      $('campaign-status').textContent='Скопировано. Теперь откройте редактор GitHub.';
    }).catch(()=>{$('campaign-status').textContent='Скопируйте выделенный текст вручную.'});
    return;
  }
  let data={enabled:false};
  if(action!=='promo-disable'){
    const days=Number($('promo-days').value);
    if(!Number.isInteger(days)||days<1||days>30)return msg('Выберите срок от 1 до 30 дней',false);
    const links=Array.from({length:3},(_,i)=>$('promo-link-'+i).value.trim()).filter(Boolean);
    data={enabled:true,title:$('promo-title').value.trim(),text:$('promo-copy').value.trim(),links,expires:Date.now()+days*86400000};
    const item=validCampaign(data);
    if(!item)return msg('Укажите заголовок и проверьте адреса HTTPS',false);
    if(action==='promo-preview')return showDlg('Предпросмотр рекламы',campaignDetails(item,true),[['Назад','g']]);
  }
  const body='<p id="campaign-status">Скопируйте текст ниже. В редакторе GitHub замените им всё содержимое файла и сохраните изменения.</p>'+
    '<textarea readonly id="campaign-json" rows="5" aria-label="Данные объявления">'+esc7(JSON.stringify(data,null,2))+'</textarea>'+
    btn('promo-copy','Скопировать',false,'g w')+
    '<a class="promo-link" target="_blank" rel="noopener noreferrer" href="'+campaignEditor+'">Открыть редактор GitHub ›</a>'+
    '<p class=mu>Изменение вступит в силу после публикации сайта. Игра проверяет объявления при запуске и каждые 10 минут.</p>';
  showDlg(data.enabled?'Публикация рекламы':'Снятие рекламы',body,[['Назад','p']]);
}
