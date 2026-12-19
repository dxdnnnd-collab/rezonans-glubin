// Small vector illustrations remain crisp in the mobile webview and in light mode.
function shopArt(type,index=0){
  const inks=['#ffad27','#28b9ff','#43d780','#fb8641','#ba78ff'];
  const ink=inks[index];
  const motifs=[
    '<circle cx="24" cy="29" r="7" fill="#ffcd45"/><path d="m25 24-5 6h4l-1 4 5-6h-4z" fill="#fff5be"/>',
    '<path d="m27 20-11 11h7l-2 7 11-12h-7z" fill="#feffa3"/>',
    '<path d="m24 25c-7-12-14 4-4 4-10 5 2 13 4 4 5 10 14-3 5-4 8-5-3-13-5-4z" fill="#b8ff85"/>',
    '<path d="M16 29h16m-12-4h8m-8 8h8" stroke="#fff1ab" stroke-width="3"/>',
    '<path d="m24 19 3 7 6 3-7 2-2 7-3-7-6-2 6-3z" fill="#fff5af"/>'
  ];
  const glass='<path d="M18 11h12v8q11 5 9 16l-6 7H15l-6-7q-2-11 9-16Z" fill="#8ecbfa"/>'+
    '<path d="M12 26q6-3 12-1t12-1l1 10-5 6H16l-5-6z" fill="'+ink+'"/>'+
    '<path d="M18 6h12v7H18z" fill="#bd753a"/><path d="M16 12h16v4H16z" fill="#f5bd62"/>'+
    '<path d="m18 21-4 4m5-16h5" stroke="#fff9db" stroke-width="2"/>'+motifs[index];
  const boosts=[
    '<path d="m6 16 28-9 3 23-29 6z" fill="#e7a74a"/><path d="M6 15h34v25H6z" fill="#c66934"/><path d="M27 23h16v10H27z" fill="#e79b4d"/><circle cx="33" cy="28" r="3" fill="#fff097"/><path d="M9 19h25M9 36h16" stroke="#ffd780"/>',
    '<path d="M11 32 7 22l5-4 5 4-1-12 5-2 3 9 5-4 4 4 4-1 4 7-6 12-13 6z" fill="#f69b4e"/><path d="m13 32 20 2-1 8H15z" fill="#397bea"/><path d="m16 33 7-1 2 10-7 1z" fill="#ffc65d"/><path d="m17 22 7 5 9-3M23 17l2 6m4-8 3 6" fill="none"/>',
    '<path d="M12 7h8v19q4 8 8 0V7h9q7 32-13 35Q4 40 12 7Z" fill="#ffc344"/><path d="M10 13h10M28 13h11M14 24l1 5m17-5-1 5" stroke="#99532a"/><path d="m24 11 3 6 6 2-6 2-3 6-3-6-6-2 6-2z" fill="#76fa7f"/>',
    '<path d="M30 5A19 19 0 1 0 42 33Q18 37 30 5Z" fill="#9cb6ff"/><path d="m32 10 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffe898"/><path d="m10 24 6 10 5 3" stroke="#ebfaff" fill="none"/>',
    '<path d="m7 41 7-22 15 14z" fill="#c0d9f9"/><path d="m9 35 12-5m-9-3 6-3" stroke="#5976a9"/><path d="M14 18 26 6l16 16-12 12Z" fill="#fdab38"/><path d="m26 7 9-4 9 10-5 6z" fill="#8596bc"/><path d="m18 16 13 12m-9-16 13 12" stroke="#fff5a6"/>'
  ];
  const pass='<path d="m4 10 40 0v10a5 5 0 0 0 0 10v9H4v-9a5 5 0 0 0 0-10z" fill="#ed9d20"/><path d="M10 14h28v21H10z" fill="#603bbc"/><path d="m19 19 6 6-6 6m8-12 6 6-6 6" fill="none" stroke="#fff4b2" stroke-width="3"/>';
  const pack='<path d="M8 14h32v27H8z" fill="#994f28"/><path d="M13 8h6v18h-6zM30 8h6v18h-6z" fill="#89e9ed"/><path d="M21 5h7v20h-7z" fill="#f8b449"/><path d="M5 19h38v8H5zM6 32h36v8H6z" fill="#d8823d"/><path d="M20 24h8v9h-8z" fill="#ffe87b"/>';
  const art=type==='potion'?glass:type==='boost'?boosts[index]:type==='pass'?pass:pack;
  return '<svg class="shop-art" viewBox="0 0 48 48" aria-hidden="true" stroke="#291c35" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
}
const passPrice=()=>Math.max(1e8,5*rbNeed());
const packPrice=()=>Math.max(1e6,rbNeed()/2);
function vShop(){
  const buy=(item,price)=>btn('offer:'+item,ic('coin')+' '+fmt(price),S.c<price,'g');
  const card=(image,title,detail,controls)=>cd(image,title,detail,null,controls);
  let html='<div class="shop-title"><b>За монеты</b></div>';
  html+=card(shopArt('pass'),'Пропуск перерождения',
    'Переродиться без потери шахт, улучшений и груза. Новый забег начнётся с нулевым счётчиком заработка.',buy('pass',passPrice()));
  html+=card(shopArt('pack'),'Набор смены','По одному зелью дохода, клика и удачи.',buy('pack',packPrice()));
  html+='<div class="shop-title"><b>Зелья</b><span>'+ic('gem')+' '+fmt(S.sp)+'</span></div>';
  POT.forEach((p,i)=>{
    html+=card(shopArt('potion',i),p.n,p.d+' · в запасе '+(S.pot[i]||0),
      btn('pb:'+i,ic('gem')+' '+p.p,S.sp<p.p,'p')+btn('pu:'+i,i===3?'Открыть':'Выпить',!S.pot[i],'g'));
  });
  html+='<div class="shop-title"><b>Постоянные усиления</b></div>';
  BST.forEach((b,i)=>{
    html+=card(shopArt('boost',i),b.n,b.d,S.bst[i]?btn('x','Куплено',true):btn('bb:'+i,ic('gem')+' '+b.p,S.sp<b.p,'p'));
  });
  return html+'<p class=mu>Духовные камни можно получить за летящие алмазы и гифт-коды.</p>';
}
function confirmOffer(item){
  if(!['pass','pack'].includes(item)||$('dlg').style.display==='flex')return;
  const pass=item==='pass',price=pass?passPrice():packPrice(),level=S.pc;
  if(S.c<price)return msg('Не хватает монет',false);
  const title=pass?'Пропустить сброс?':'Купить набор смены?';
  const details=pass?'Шахты, работники, экипировка, лифт, склад и груз сохранятся. Вы получите +3% к деньгам и удаче, одну мифическую руну и новый предел доски до 3 слотов. Счётчик заработка за забег обнулится.':'В запас добавится по одному зелью дохода, клика и удачи.';
  let used=false;
  showDlg(title,'<p>'+details+'</p><p>Стоимость — <b>'+fmt(price)+' монет</b>.</p>',[
    ['Купить','g',()=>{
      if(used||level!==S.pc||S.c<price)return;
      used=true;
      if(pass)doRebirth(true);
      else{
        S.c-=price;
        for(let i=0;i<3;i++)S.pot[i]=(S.pot[i]||0)+1;
        sfx('claim');
        showDlg('Набор получен','В разделе «Зелья» доступны три новых зелья.',[['Продолжить','g']]);
      }
      save();render();
    }],['Отмена','p']
  ]);
}
