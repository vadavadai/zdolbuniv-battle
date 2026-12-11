// ---------- Завдання ----------
// ---------- Чужі в місті: ДРГ і шеврони ----------
const PATCH={
 reb:{n:'305-й батальйон РЕБ',sh:'РЕБ',c:['#1d2b4a','#f2c230'],sym:'zap',t:'+4 чуєчки',d:'Глушать чужі телефони й дрони.'},
 tro:{n:'104-та бригада ТрО',sh:'104',c:['#3c4a2a','#d8c98a'],sym:'shield',t:'+2 броні в кожній зоні',d:'Рівненська тероборона.'},
 horyn:{n:'2-й батальйон «Горинь»',sh:'ГОРИНЬ',c:['#1f4f6b','#e8e2c8'],sym:'wave',t:'+10% здоров’я',d:'Мотопіхота з берегів Горині.'},
 inzh:{n:'47-ма інженерна бригада',sh:'47',c:['#2e3b2b','#c8a24a'],sym:'tower',t:'+6 до ухилу',d:'Мінують, розміновують, будують.'},
 rozvid:{n:'14-й розвідувальний батальйон',sh:'14',c:['#151515','#9ad06a'],sym:'eye',t:'+6 до криту',d:'Бачать усе, самих не видно.'},
 ng5:{n:'5-й батальйон охорони НГ',sh:'НГ',c:['#2c3e2a','#e9d16b'],sym:'gate',t:'віддача: +8 шкоди тому, хто б’є',d:'Охороняють те, що мусить стояти.'},
 omb14:{n:'14-та ОМБр ім. князя Романа Великого',sh:'14',c:['#4b1e1e','#e3c15a'],sym:'crown',t:'+4 сили',d:'Сусіди з Волині.'},
 dshv80:{n:'80-та ОДШБр',sh:'80',c:['#6b1830','#f0e6d0'],sym:'wings',t:'+4 сили',d:'Десантно-штурмові зі Львова.'},
 oshb3:{n:'3-тя ОШБр',sh:'III',c:['#141414','#e8c33a'],sym:'blade',t:'+30 люті на старті бою',d:'Штурмовики.'},
 azov:{n:'«Азов»',sh:'АЗОВ',c:['#17284f','#f0cf3a'],sym:'star',t:'+5 сили',d:'Знають, як тримати позицію до кінця.'},
 sbs:{n:'Сили безпілотних систем',sh:'СБС',c:['#22262e','#e07a2e'],sym:'eye',t:'+3 до криту і +3 до ухилу',d:'Бачать згори, б’ють точно.'},
 dpsu:{n:'Рівненський прикордонний загін',sh:'ДПСУ',c:['#25402c','#d9d2b0'],sym:'shield',t:'+3 витривалості',d:'Тримають кордон і того, хто лізе через нього.'},
 kraken:{n:'ГУР «Кракен»',sh:'КРАКЕН',c:['#0d0f14','#7fd3d8'],sym:'tent',t:'+6% шкоди',d:'Про них мало говорять. І правильно.'},
};
const PATCH_ORDER=['reb','tro','horyn','inzh','rozvid','ng5','sbs','dpsu','omb14','dshv80','oshb3','azov','kraken'];
const PATCH_HOW={dshv80:'Командира ДРГ узяти без жодної аптечки',azov:'Три бої з ДРГ поспіль без поразки',kraken:'Зібрати всі інші шеврони'};
const SAB_LOOK=(spr)=>({spr,filter:/^drg|^itx|^majx|^gopx/.test(spr)?'none':'saturate(.45) hue-rotate(35deg) brightness(.82)',k:spr==='drg4'?1.05:1});
const SAB=[
 {id:'z1',lvl:5,loc:'posyolok',who:'Назарчік',title:'Тип з телефоном',place:'Переїзд у Квасилові',patch:'reb',rw:{xp:250,gold:120},
  intro:'У Квасилові біля переїзду третій день крутиться тип. Каже «сєводня», ходить у новеньких кросах і фоткає кожен потяг, шо йде на ЖД. Хлопці з РЕБ кажуть, шо такі «фотографи» потім наводять ракети. Поговори з ним. По-нашому.',
  foes:[{name:'Коригувальник «Турист»',arch:'Айтішнік',spr:'itx3',say:['Я просто турист! Фотографую архітектуру!']}],
  outro:'Телефон «Туриста» тепер у РЕБівців. Їхній старший мовчки чіпляє тобі на долоню шеврон: «Заглушили. Дякую, шо не пройшов мимо».'},
 {id:'z2',when:'ранок',hook:'«Турист» переписувався з «Індезітом». Номер «Індезіта» хтось уже бачив: той, хто на Базарі знає всіх, хто краде.',get tclue(){return edikOut()?'Юру, Едікового брата, можна застати, тільки поки торговці ще розкладають товар. Потім він «на справах».':'Едіка можна застати, тільки поки торговці ще розкладають товар. Потім він «на справах».';},lvl:6,loc:'zdovbytsia',get who(){return edikOut()?'Юра':'Едік';},title:'Пральки не літають',place:'Хати',patch:'tro',rw:{xp:400,gold:200},
  intro:'Слухай, у Здовбиці хтось виносить із хат пральки й унітази. Не мої хлопці, клянусь. Мої хоч розетки лишають. А цей ще й питає, «где здєсь Мєжигор’є». Тероборона його шукає, але ти швидший.',
  foes:[{name:'Мародер «Індезіт»',arch:'Гопнік',spr:'gopx4',say:['Ета всьо тєпєрь наше!']}],
  outro:'Пральки повертаються до хазяйок. Хлопці з ТрО везуть Мародера куди треба, а тобі лишають шеврон 104-ї: «Будеш нашим позаштатним».'},
 {id:'z3',when:'вечір',hook:'У «Індезіта» в кишені записка: «Богдашів, грибники, рація». Про стежки під Богдашевом краще за всіх знає Сєрий. Він живе в Центрі.',tclue:'Сєрий цілий день десь бігає, а як загоряються ліхтарі, сідає на свою лавку.',lvl:7,loc:'bogdashiv',who:'Сєрий',title:'Грибники',place:'Восьмьорка (озеро)',patch:'horyn',rw:{xp:600,gold:260,potions:2},
  intro:'Під Богдашевом у лісосмузі двоє «грибників». Без кошиків, зате з рацією. Мій знайомий з «Горині» просив глянути, поки вони не дійшли до траси. Їх двоє, тож бережи здоров’я.',
  foes:[{name:'Диверсант «Лісник»',arch:'Качок',spr:'drg',say:['Тихо. Ми тут гриби збираєм.']},{name:'Диверсант «Грибник»',arch:'Гопнік',spr:'drg2',say:['Лісника не чіпай!']}],
  outro:'Рація диверсантів ще шипить, коли під’їжджає пікап «Горині». Боєць кидає тобі шеврон з річкою: «Наш берег — наші правила».'},
 {id:'z4',when:'ранок',get hook(){return bulatOut()?'У «грибників» мапа заводу з хрестиком на цеху. Про завод знає старий боксер із Центру: він там колись зміни тягав.':'У «грибників» мапа заводу з хрестиком на цеху. Про завод знає той, хто там колись зміни тягав, а тепер вчить битись у Центрі.';},get tclue(){return (bulatOut()?'Старий боксер':'Блат')+' приходить у качалку, коли на траві ще роса, і до обіду його вже нема.';},lvl:8,loc:'tsshk',get who(){return bulatOut()?'Старий боксер':'Блат';},title:'Закладка',place:'Завод',patch:'inzh',rw:{xp:800,gold:320},
  intro:'Біля ЦШК бачили типа з лопатою. Не з комбінату. Інженери кажуть, шо там може бути «закладка». Поки сапери їдуть, затримай його. Тільки без дурниць: він знає, де вона.',
  foes:[{name:'Сапер ДРГ «Кріт»',arch:'Качок',spr:'drg3',say:['Ще крок, і полетимо разом.']}],
  outro:'Інженери 47-ї знаходять закладку за дві хвилини після того, як «Кріт» розповідає, де вона. Командир розписується на касці мелом і дає тобі шеврон із баштою.'},
 {id:'z5',when:'ніч',get hook(){return zyuzOut()?'У закладці телефон, а в ньому номер «З.». Зюзіка вже нема, але Дикій знає в Нєграх кожен номер.':'У закладці телефон, а в ньому номер «З.». Хто в Нєграх підписується однією літерою, знають усі.';},get tclue(){return zyuzOut()?'Дикій тепер тримає Наливайку на вокзалі. Вночі він там завжди.':'У Нєграх кажуть: удень Зюзіка не шукай. Він виходить, коли нормальні люди сплять.';},lvl:10,loc:'negry',get who(){return zyuzOut()?'Дикій':'Зюзік';},title:'Хто зливає',place:'ЖД Вокзал',patch:'rozvid',rw:{xp:1100,gold:420},
  get intro(){return (zyuzOut()?'Мені знайомі скинули чати.':'Я покопав чати.')+this.intro0;},intro0:' Хтось із місцевих скидає коригувальнику, коли йдуть ешелони. Ник «Сусід», пише з Нєгрів. Сам коригувальник сидить біля вокзалу. Спершу він, потім «Сусід». Розвідники вже чекають.',
  foes:[{name:'Коригувальник «Машиніст»',arch:'Айтішнік',spr:'itx5',say:['Ешелон о 3:40. Ой. Це не тобі.']},{name:'Ждун «Сусід»',arch:'Мажор',spr:'majx2',say:['Та я ж свій! Я просто… чекав.']}],
  outro:'Розвідники забирають обох. «Сусід» до останнього каже, шо «просто чекав». Командир 14-го дає тобі шеврон: «Очі в тебе є. Не закривай їх».'},
 {id:'z6',when:'вечір',hook:'«Сусід» зізнався: наступні підуть на переїзд. У Нєграх є свій старий боєць, він той переїзд знає з дитинства.',tclue:'Дикій щодня після роботи, коли сонце сідає, курить під мостом.',lvl:12,loc:'zdovbytsia',who:'Дикій',title:'Переїзд',place:'Переїзд',patch:'ng5',rw:{xp:1500,gold:550,potions:2},
  intro:'Біля переїзду знову чужі. Цього разу хочуть рвонути колію, поки йде паливо. Нацгвардія охороняє вузол, але їм не завадить ще один кулак. Мій кулак старий. Твій — ні.',
  foes:[{name:'Диверсант «Стрілочник»',arch:'Качок',spr:'drg1',say:['Цей потяг нікуди не доїде.']},{name:'Підривник «Бікфорд»',arch:'Гопнік',spr:'drg5',say:['У мене таймер, а в тебе нема часу.']}],
  outro:'Шлагбаум піднімається, і цистерни повільно проходять переїзд. Гвардієць прибиває тобі шеврон просто на куртку: «Вузол стоїть. І ти стоїш».'},
 {id:'z6b',when:'ніч',hook:'Цистерни пройшли, але з переїзду видно трубу біля Кірпічного, і на ній щось блимає. З гаражів у Посьолку ту трубу видно найкраще.',tclue:'Назарчік у гаражах наливає й розказує тільки тоді, коли вже за північ.',lvl:15,loc:'tsshk',who:'Назарчік',title:'Ретранслятор',place:'Кірпічне',patch:'sbs',rw:{xp:1900,gold:650},
  intro:'На старій трубі біля Кірпічного хтось прикрутив антену. Хлопці з безпілотників кажуть, шо по ній шахеди звіряються, куди летіти. Монтажник ще там, крутить свої дроти, а внизу його охороняє здоровило. Зніми обох.',
  foes:[{name:'Охоронник «Глухий»',arch:'Качок',spr:'drg2',say:['Шо? Не чую. Підійди ближче.']},{name:'Монтажник «Антена»',arch:'Айтішнік',spr:'itx5',say:['Ти хоч знаєш, скільки коштує цей ретранслятор?']}],
  outro:'Антену знімають з труби й везуть на експертизу. Оператор із СБС тисне тобі руку: «Ти нам ціле небо над Здолбуновом почистив». І віддає свій шеврон.'},
 {id:'z6c',when:'день',hook:'Монтажник купував сім-карти пачками. Той, хто на Базарі знає всіх, знає і продавця.',get tclue(){return edikOut()?'Юра у розпал базарного дня завжди в рядах: рахує, хто скільки продав. Братова звичка.':'Едік у розпал базарного дня завжди в рядах: рахує, хто скільки продав.';},lvl:17,loc:'negry',get who(){return edikOut()?'Юра':'Едік';},title:'Склад під мостом',place:'Під мостом',patch:'dpsu',rw:{xp:2400,gold:850,potions:2},
  intro:'Під мостом у Нєграх хтось складає ящики. Не мої, клянусь мамою. Там рації, сім-карти й форма без шевронів, все це тягнуть через кордон. Прикордонники йдуть по сліду, але ти до мосту ближче.',
  foes:[{name:'Кур’єр Болт',arch:'Мажор',spr:'drg3',say:['Я просто доставку привіз, нічо не знаю!']},{name:'Контрабандист «Тюлень»',arch:'Мажор',spr:'majx2',say:['Давай домовимось. Скільки ти хочеш?']}],
  outro:'Ящики опечатують, «Тюленя» везуть туди, звідки не виїжджають. Прикордонник віддає тобі шеврон загону: «На кордоні такі, як ти, теж знадобились би».'},
 {id:'z7',when:'ніч',get hook(){return zyuzOut()?'На всіх сім-картках один рівненський номер. Зюзіка вже нема, але Дикій знає, хто ще в Нєграх уміє пробивати номери.':'На всіх сім-картках один рівненський номер. Пробити його може тільки той, хто в Нєграх підписується однією літерою.';},get tclue(){return zyuzOut()?'Дикій тепер тримає Наливайку на вокзалі. Вночі він там завжди.':'У Нєграх одне вікно світиться, коли все місто темне. Зюзік знову не спить.';},lvl:20,loc:'rivne',get who(){return zyuzOut()?'Дикій':'Зюзік';},title:'Командир «Шаман»',place:'Гідропарк',patch:'omb14',rare:{patch:'dshv80',ok:F=>!F.stats.pots},boss:1,rw:{xp:3000,gold:1200},
  intro:'Усі ниточки ведуть у Рівне. На Гідропарку сидить їхній командир, позивний «Шаман». Хлопці з 14-ї кажуть, шо він верткий. А десантура з 80-ї має свою ставку: якщо візьмеш його без жодної аптечки, з них подарунок.',
  foes:[{name:'Командир ДРГ «Шаман»',arch:'Качок',spr:'drg4',say:['Ти не знаєш, з ким зв’язався.']}],
  outro:'«Шаман» сидить у наручниках на лавці біля Горині й більше нічого не пророкує. Бійці 14-ї віддають тобі шеврон: «Від князя Романа. Заслужив».'},
 {id:'z8',when:'ранок',hook:'«Шаман» перед арештом встиг набрати одне ім’я. Впізнати його може старий, який у Центрі знає кожного.',tclue:'Сєрий тепер виходить на лавку рано-вранці. Кажуть, безсоння.',lvl:22,loc:'rivne',who:'Сєрий',title:'Куратор',place:'Басів Кут',patch:'oshb3',boss:1,rw:{xp:5000,gold:2500,potions:3},
  intro:'Останній. «Куратор». Той, хто роздавав їм гроші, телефони й адреси. Сидить біля Басового Кута і думає, шо його ніхто не знайде. Штурмовики вже поруч. Перший удар за тобою.',
  foes:[{name:'«Куратор»',arch:'Мажор',spr:'majx5',say:['Ви всьо равно нічєво нє докажетє.']}],
  outro:'«Куратор» нарешті замовкає. Штурмовик 3-ї знімає з рукава свій шеврон і віддає тобі: «Тут, у тилу, теж фронт. І ти його тримав». Здолбунів спить спокійно. Принаймні сьогодні.'},
];
const PERIODS=[['ніч',23,6],['ранок',6,12],['день',12,18],['вечір',18,23]];
const TOD_K={'ніч':'night','ранок':'morning','день':'day','вечір':'evening'};
const TOD_F={night:' brightness(.5) saturate(.65) hue-rotate(15deg)',morning:' brightness(1.02) saturate(.95)',day:' brightness(1.12) saturate(1.08)',evening:' sepia(.35) brightness(.82) saturate(1.1)'};
const gHour=()=>Math.floor(((p.tm??600)%1440)/60);
const periodOf=h=>PERIODS.find(([n,a,b])=>a<b?h>=a&&h<b:h>=a||h<b)[0];
const curPeriod=()=>periodOf(gHour());
const todK=()=>TOD_K[curPeriod()];
const ROUTE_POS={zdovbytsia:0,bogdashiv:5,bazar:15,center:20,negry:25,tsshk:35,posyolok:40,rivne:60};
const tripMin=(a,b)=>Math.max(5,Math.abs((ROUTE_POS[a]??20)-(ROUTE_POS[b]??20)));
function advT(m){p.tm=(p.tm??600)+m;}
function clockTxt(){const t=(p.tm??600)%1440;return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}, ${curPeriod()}`;}
function waitNext(){const h=gHour(),i=PERIODS.findIndex(x=>x[0]===curPeriod()),nx=PERIODS[(i+1)%4][1];let d=((nx-h+24)%24)*60-((p.tm??600)%60);if(d<=0)d+=1440;advT(d);}
function sabSt(){const Z=p.sab=p.sab||{i:0,f:0,st:0,got:[],act:null,v:2};if(!Z.v){if(Z.i>=7){Z.i+=2;Z.old=1;}Z.v=2;}return Z;}
function sabFoe(S,i){const D=S.foes[i],L=Math.max(S.lvl,p.lvl)+(S.boss?2:1);
  const e=makeEnemy(L,false,{name:D.name,arch:D.arch,say:D.say,look:SAB_LOOK(D.spr),hpMul:S.boss?1.35:1.1,pts:S.boss?Math.round(L*.8):Math.round(L*.3)});
  e.sab=S.id;e.place=S.place;return e;}
function givePatch(k){const Z=sabSt();if(Z.got.includes(k))return null;Z.got.push(k);if(!Z.act)Z.act=k;return k;}
function sabAfter(F,res){const Z=sabSt(),S=SAB[Z.i];if(!S||S.id!==F.enemy.sab)return null;
  if(res!=='win'){Z.st=0;return{lost:1};}
  Z.st++;const out={pt:[]};const add=k=>{const g=givePatch(k);if(g)out.pt.push(g);};
  if(Z.st>=3)add('azov');
  if(Z.f<S.foes.length-1){Z.f++;out.next=S.foes[Z.f].name;}
  else{Z.f=0;Z.i++;out.done=S.title;out.text=S.outro;if(SAB[Z.i]&&SAB[Z.i].hook)out.lead=SAB[Z.i].hook;add(S.patch);if(S.rare&&S.rare.ok(F))add(S.rare.patch);giveRw(S.rw);out.rw=rwText(S.rw);}
  if(PATCH_ORDER.filter(k=>k!=='kraken'&&!(Z.old&&(k==='sbs'||k==='dpsu'))).every(k=>Z.got.includes(k)))add('kraken');
  return out;}
const PSYM={
 zap:'<path d="M27 12 L18 30 L25 30 L21 44 L32 24 L25 24 L29 12 Z" fill="F"/>',
 shield:'<path d="M17 15 H31 V27 Q31 35 24 39 Q17 35 17 27 Z" fill="none" stroke="F" stroke-width="3"/><rect x="22" y="20" width="4" height="12" fill="F"/>',
 wave:'<path d="M13 22 Q18 17 23 22 T33 22 T37 22" fill="none" stroke="F" stroke-width="3"/><path d="M13 30 Q18 25 23 30 T33 30 T37 30" fill="none" stroke="F" stroke-width="3"/>',
 tower:'<path d="M15 38 V20 H18 V16 H21 V20 H23 V16 H25 V20 H27 V16 H30 V20 H33 V38 Z" fill="F"/><rect x="22" y="29" width="4" height="9" fill="B"/>',
 eye:'<ellipse cx="24" cy="26" rx="11" ry="6" fill="none" stroke="F" stroke-width="3"/><circle cx="24" cy="26" r="3" fill="F"/>',
 gate:'<rect x="14" y="18" width="20" height="18" fill="none" stroke="F" stroke-width="3"/><path d="M20 18 V36 M24 18 V36 M28 18 V36" stroke="F" stroke-width="2"/>',
 crown:'<path d="M14 34 L15 18 L20 25 L24 15 L28 25 L33 18 L34 34 Z" fill="F"/>',
 wings:'<path d="M24 28 Q14 18 10 22 Q14 26 24 31 Z M24 28 Q34 18 38 22 Q34 26 24 31 Z" fill="F"/><circle cx="24" cy="28" r="3" fill="F"/>',
 blade:'<path d="M23 12 H25 V32 H23 Z M18 31 H30 V34 H18 Z M23 34 H25 V40 H23 Z" fill="F"/>',
 star:'<path d="M24 13 L27 22 L36 22 L29 28 L32 37 L24 31 L16 37 L19 28 L12 22 L21 22 Z" fill="F"/>',
 tent:'<circle cx="24" cy="20" r="7" fill="F"/><path d="M18 25 Q14 32 17 38 M22 27 Q21 33 22 39 M26 27 Q27 33 26 39 M30 25 Q34 32 31 38" fill="none" stroke="F" stroke-width="2.5"/>'};
function patchSvg(k){const P=PATCH[k],[bg,fg]=P.c,fs=P.sh.length>4?7:9;
  return `<svg viewBox="0 0 48 58" aria-hidden="true"><path d="M4 4 H44 V38 Q44 50 24 56 Q4 50 4 38 Z" fill="${bg}" stroke="${fg}" stroke-width="3"/><path d="M8 8 H40 V38 Q40 47 24 52 Q8 47 8 38 Z" fill="none" stroke="${fg}" stroke-width="1" stroke-dasharray="2 2" opacity=".6"/>${PSYM[P.sym].replace(/F/g,fg).replace(/B/g,bg)}<text x="24" y="${fs>8?48:47}" text-anchor="middle" font-size="${fs}" font-weight="700" font-family="monospace" fill="${fg}">${P.sh}</text></svg>`;}
function patchHow(k){if(PATCH_HOW[k])return PATCH_HOW[k];return 'невідомо';}
function patchTile(){const Z=sabSt();if(!Z.got.length)return '';const A=Z.act&&PATCH[Z.act],on=state.sel&&state.sel.t==='p';
  return `<div class="etile ptile irow ${A?'':'empty'} ${on?'on':''}" data-act="sel" data-k="p:patch" role="button" tabindex="0" aria-label="Шеврон">${A?`<span class="psv">${patchSvg(Z.act)}</span>`:'<span class="psv off">'+patchSvg(Z.got[0])+'</span>'}<span class="elbl">Шеврон</span>${on?`<div class="epop" data-act="pop">${patchPick()}</div>`:''}</div>`;}
function patchPick(){const Z=sabSt(),S=state.sel,k=S.t==='q'?S.k:Z.act,P=k&&PATCH[k];
  if(!P)return `<p class="help" style="margin:8px 0 0;text-align:center">Шеврон: порожньо. Вибери на дошці шевронів.</p>`;
  const on=Z.act===k;
  return `<div class="idetail ppick"><div class="row" style="flex-wrap:nowrap;gap:10px"><span class="psv">${patchSvg(k)}</span><div><b>${esc(P.n)}</b><div class="item-meta">${P.d}</div><div class="item-meta">На куртці: ${P.t}</div></div></div><div class="row" style="gap:6px">${on?(S.t==='q'?'<span class="tag">уже на куртці</span>':'')+'<button class="btn sm" data-act="patchoff">Зняти</button>':`<button class="btn sm main" data-act="patch" data-k="${k}">Наліпити</button>`}</div></div>`;}
function patchPanel(){const Z=sabSt();if(p.lvl<SAB[0].lvl&&!Z.got.length)return '';const n=Z.got.length,A=Z.act&&PATCH[Z.act];
  const col=[[3,'+5% здоров’я'],[6,'+5% шкоди'],[9,'+5 до криту'],[11,'титул «Свій»']];
  return `<div class="panel"><div class="row" style="margin-bottom:6px"><h2 class="grow">Дошка шевронів</h2><span class="muted num">${n} з ${PATCH_ORDER.length}</span></div>
   <div class="pboard ${n>=11?'gold':''}">${PATCH_ORDER.map(k=>{const has=Z.got.includes(k);const on=has&&state.sel&&state.sel.t==='q'&&state.sel.k===k;return `<div class="pslot ${has?'':'off'} ${Z.act===k?'act':''} ${on?'on':''}" ${has?`data-act="sel" data-k="q:${k}" role="button" tabindex="0"`:''} aria-label="${has?esc(PATCH[k].n):'Ще не отримано'}"><span class="psv">${patchSvg(k)}</span><small>${has?esc(PATCH[k].n):'???'}</small><i class="ptip">${has?`<b>${esc(PATCH[k].n)}</b><br>${PATCH[k].d}<br>На куртці: ${PATCH[k].t}`:`Як отримати: ${patchHow(k)}`}</i>${on?`<div class="epop bpop" data-act="pop">${patchPick()}</div>`:''}</div>`}).join('')}</div>
   <p class="help" style="margin:10px 0 0">${A?`На куртці: <b>${esc(A.n)}</b> (${A.t}). `:'Отримані шеврони з’являться тут.'}</p>
   <p class="help" style="margin:4px 0 0">Колекція: ${col.map(([c,t])=>`<span class="${n>=c?'pts':'muted'}">${c} — ${t}</span>`).join(' · ')}</p></div>`;}
function sabPanel(){if(p.lvl<SAB[0].lvl)return '';const Z=sabSt(),S=SAB[Z.i];
  let h=`<div class="panel pop quest" style="margin-top:16px"><div class="lbl">Чужі в місті · ${Math.min(Z.i,SAB.length)} з ${SAB.length}</div>`;
  if(!S)return h+`<p class="say">Чужих у місті більше не видно. Але дивись уважно: вони вміють прикидатися своїми.</p><button class="btn sm" data-act="tab" data-k="char" style="align-self:flex-start">Дошка шевронів</button></div>`;
  h+=`<div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(S.who)}<div class="grow"><div class="lbl">${esc(S.who)}</div><h3 style="font-size:20px;margin:2px 0 6px">${S.title}</h3><p class="say">${S.intro}</p></div></div>`;
  if(p.lvl<S.lvl)h+=`<p class="lockmsg">Потрібен рівень ${S.lvl}.</p>`;
  else if(p.loc!==S.loc)h+=`<p class="lockmsg">Це в районі «${DIST[S.loc].n}»: ${S.place}.</p>`;
  else{const f=S.foes[Z.f];h+=`<div class="row"><span class="muted grow">${S.place}${S.foes.length>1?` · бій ${Z.f+1} з ${S.foes.length}`:''}</span><button class="btn main" data-act="zfight">До бою: ${esc(f.name)}</button></div>`;}
  return h+'</div>';}
function zsHtml(z){if(z.lost)return `<p class="muted" style="font-size:15px">Чужий пішов. Але далеко він не дінеться: спробуй ще раз.</p>`;
  let h='';if(z.next)h+=`<p class="pts" style="font-size:15px">Один є. Далі: ${esc(z.next)}.</p>`;
  if(z.done)h+=`<p class="say" style="font-size:15px">${z.text}</p>${z.lead?`<p class="muted" style="font-size:14px">${z.lead}</p>`:''}<p class="coin">${z.rw}</p>`;
  if(z.pt.length)h+=`<div class="pgot">${z.pt.map(k=>`<div><span class="psv">${patchSvg(k)}</span><small>Новий шеврон: <b>${esc(PATCH[k].n)}</b></small></div>`).join('')}</div>`;
  return h;}
function initQ(){return{v2:1,main:0,prog:{},done:[],flags:{},won:{},msg:null,taken:[]};}
function curMain(){return MAIN[p.q.main]||null;}
function activeQuests(){const a=[];const m=curMain();if(m&&p.lvl>=m.lvl)a.push(m);
  SIDE.forEach(s=>{if(p.lvl>=s.lvl&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id))a.push(s)});return a;}
const qReady=q=>qDone(q)&&(!q.loc||q.loc===p.loc);
function take(id){const s=SIDE.find(x=>x.id===id);if(!s||p.lvl<s.lvl||s.loc!==p.loc||p.q.taken.includes(id)||p.q.done.includes(id))return;p.q.taken.push(id);
  const g=s.goal;toast(g.t==='visit'?`Пакунок у торбі. Неси в район «${DIST[g.to].n}»`:g.t==='fetch'?`Треба знайти «${QI[g.k].n}». Де — розпитуй у барах і на районах`:`Завдання «${s.title}» взято`);save();render();}
const THIEF=['Хтось у капюшоні','Нишпорка з ножем','Перехоплювач','Кур’єр-конкурент','Тип, шо «чекав посилку»'];
function markVisit(){let msg=null;p.q.thief=p.q.thief||{};SIDE.forEach(s=>{if(s.goal.t==='visit'&&s.goal.to===p.loc&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&!p.q.prog[s.id]&&!p.q.thief[s.id]){
    if(Math.random()<.5){p.q.thief[s.id]=pick(THIEF);msg=`Біля адресата на тебе вже чекають: ${p.q.thief[s.id]} хоче посилку собі. Розберись на арені.`;}
    else{p.q.prog[s.id]=1;msg=`Доставлено. Повертайся до: ${s.who} (${DIST[s.loc].n})`;}}});if(msg){toast(msg);rollOpps();}}
function qProg(q){const g=q.goal;
  if(g.t==='level')return Math.min(p.lvl,g.n);
  if(g.t==='gear')return Math.min(Object.values(p.equip).filter(Boolean).length,g.n);
  if(g.t==='story')return p.q.won[q.id]?1:0;
  if(g.t==='fetch')return p.qi&&p.qi[g.k]?1:0;
  if(g.t==='go')return p.loc===g.to?1:0;
  return Math.min(p.q.prog[q.id]||0,qNeed(q));}
function qNeed(q){return q.goal.t==='story'?1:q.goal.n||1;}
function qDone(q){return q.goal.t!=='choice'&&p.lvl>=q.lvl&&qProg(q)>=qNeed(q);}
const plU=(n,a,b,c)=>{const m10=n%10,m100=n%100;return m10===1&&m100!==11?a:m10>=2&&m10<=4&&(m100<12||m100>14)?b:c;};
function goalText(g){const at=g.at?` на махачі в районі «${DIST[g.at].n}»`:'',n=g.n||1;
  switch(g.t){
    case'visit':return `Віднести в район «${DIST[g.to].n}» і повернутися`;
    case'go':return `Дістатися району «${DIST[g.to].n}»${DIST[g.to].lvl>1?` (відкривається з рів. ${DIST[g.to].lvl})`:''}`;
    case'fetch':return `Знайти й принести «${QI[g.k].n}»`;
    case'win':return `Перемогти ${n} `+(g.boss?plU(n,'авторитета','авторитетів','авторитетів'):plU(n,'суперника','суперників','суперників'))+(g.arch?` типу «${g.arch}»`:'')+(g.higher?' твого рівня або вищого':'')+(g.nopot?' без аптечок':'')+(g.flawless?`, втративши не більше ${g.flawless*100}% здоров’я`:'')+(g.fast?` за ${g.fast} раундів або швидше`:'')+at;
    case'crits':return `Завдати ${n} ${plU(n,'критичний удар','критичні удари','критичних ударів')} (можна й крізь блок)`+at;
    case'blocks':return `Відбити ${n} ${plU(n,'атаку','атаки','атак')} (блоком або ухилом)`+at;
    case'streak':return `Виграти ${n} ${plU(n,'бій','бої','боїв')} поспіль`;
    case'level':return `Досягти рівня ${g.n}`;
    case'gear':return `Вдягнути ${n} ${plU(n,'річ','речі','речей')}`;
    case'story':return 'Перемогти в сюжетному бою';
    case'choice':return 'Ухвалити рішення';
  }}
function rwText(rw){const a=[];if(rw.xp)a.push(`+${rw.xp} досвіду`);if(rw.gold)a.push(`+${rw.gold} грн`);if(rw.potions)a.push(`+${rw.potions} аптечк.`);
  if(rw.item)a.push(ITEMS[rw.item].name);if(rw.stat)for(const k in rw.stat)a.push(`+${rw.stat[k]} ${STATS[k].toLowerCase()}`);return a.join(' · ');}
function gainXp(x){p.xp+=x;let ups=0;while(p.xp>=xpNeed(p.lvl)){p.xp-=xpNeed(p.lvl);p.lvl++;p.free+=3;ups++;}if(ups&&p.talents)talSync();if(ups)p.hp=maxHp();return ups;}
function giveRw(rw){let ups=0;if(rw.xp)ups=gainXp(rw.xp);if(rw.gold)p.gold+=rw.gold;if(rw.potions)p.potions+=rw.potions;if(rw.item)p.bag.push(rw.item);
  if(rw.stat)for(const k in rw.stat)p.base[k]+=rw.stat[k];if(ups)toast(`Новий рівень ${p.lvl}! +${ups*3} очок характеристик`);}
function claim(id){const q=MAIN.find(x=>x.id===id)||SIDE.find(x=>x.id===id);if(!q||!qReady(q))return;
  if(q.id==='a2'&&!p.q.a2step){delete p.qi.basswar;p.q.a2step=1;p.q.msg={title:q.title,lbl:q.title,text:'Джаст довго дивиться на «Варвік». Дзеркальні окуляри запотівають, по щоці котиться сльоза. «Це… «Варвік». А я… на «Ібанезі» граю. Я переплутав. Я завжди все плутаю». Він шмигає носом і все одно ставить бас до себе в шафу: своє не віддає. «Привези «Ібанез», і пояс твій. Чесно».',rw:''};save();render();return;}if(q.goal.t==='fetch')delete p.qi[q.goal.k];
  giveRw(hasT('talk')&&q.id[0]!=='m'?{...q.rw,gold:q.rw.gold&&Math.round(q.rw.gold*1.2),xp:q.rw.xp&&Math.round(q.rw.xp*1.2)}:q.rw);
  if(q.id[0]==='m'){advanceMain();p.q.msg={title:q.title,text:tx(q.outro),rw:rwText(q.rw)};cutAfter(q,1);}
  else{p.q.done.push(q.id);toast(`Завдання «${q.title}» виконано: ${rwText(q.rw)}`);}
  save();render();}
function choose(i){const q=curMain();if(!q||q.goal.t!=='choice')return;const c=q.choices[i];if(!c||(c.if&&!c.if(p.q.flags)))return;
  if(c.cost){if(p.gold<c.cost)return;p.gold-=c.cost;}
  p.q.flags[c.flag[0]]=c.flag[1];giveRw(c.rw);advanceMain();p.q.msg={title:q.title,text:c.text,rw:rwText(c.rw)};cutAfter(q);save();render();}
function questEvents(F,res){
  const e=F.enemy,before=activeQuests().filter(qDone).map(q=>q.id);
  if(e.story){const sq=[...MAIN,...SIDE].find(x=>x.id===e.story),fi=p.q.fi=p.q.fi||{};
    if(sq&&sq.foes){const L=sq.foes();if(res!=='win')fi[sq.id]=0;else if((fi[sq.id]||0)<L.length-1){fi[sq.id]=(fi[sq.id]||0)+1;toast(`Далі: ${L[fi[sq.id]].name}`);}else{fi[sq.id]=0;p.q.won[e.story]=true;}}
    else if(res==='win')p.q.won[e.story]=true;}
  if(e.story){const sf=p.q.sfail=p.q.sfail||{};if(res==='win')delete sf[e.story];else sf[e.story]=(sf[e.story]||0)+1;}
  for(const q of activeQuests()){const g=q.goal;let add=0;if(g.at&&g.at!==p.loc)continue;
    if(g.t==='win'&&res==='win'){
      if(g.arch&&e.arch!==g.arch)continue;if(g.higher&&e.lvl<F.pLvl)continue;if(g.nopot&&F.stats.pots)continue;
      if(g.flawless&&F.stats.taken>F.pMax*g.flawless)continue;if(g.fast&&F.round>g.fast)continue;if(g.boss&&!e.boss)continue;add=1;}
    if(g.t==='crits')add=F.stats.crits;
    if(g.t==='blocks')add=F.stats.blocks;
    if(g.t==='streak'){p.q.prog[q.id]=Math.max(p.q.prog[q.id]||0,p.streak);continue;}
    if(add)p.q.prog[q.id]=(p.q.prog[q.id]||0)+add;}
  return activeQuests().filter(q=>qDone(q)&&!before.includes(q.id)).map(q=>q.title);
}
function endingText(){const f=p.q.flags,boss=f.horvat==='stayed';return [
  boss?'Тепер у підвалі в Нєграх двоє в худі з крилами. Здолбунів не знає твого обличчя, але знає, шо з тобою краще не сперечатися. Ти став тим, кого шукав.'
    :f.horvat?'Підвал у Нєграх порожній. Без Хорвата Здолбунів уперше за десять років не знає, хто ним керує. І, здається, йому це подобається.':'Бос лежить на підлозі. Здолбунів мовчить, а потім вибухає гомоном.',
  f.toha==='with'?'Тоха пройшов з тобою весь шлях. Тепер малих тренує, і про таблетки при ньому краще навіть не заїкатись.':'Тоха вдома. Мама вперше за пів року спить спокійно.',
  f.bulat==='trusted'?'Блат знову відчинив зал, а його малий уперше прийшов на тренування.':f.bulat==='accused'?'Зал Блата так і стоїть зачинений. Ти досі не попросив пробачення.':'',
  f.shulga==='helped'?'Едік, який колись купив твою поразку, тепер першим кричить твоє ім’я і першим ставить на тебе гроші. Деякі люди не міняються.':'Поліція, якій ти здав Едіка, нарешті накриває склади «Бараків». Таблетки горять у бочці на гаражах, і в десятків хлопців потроху світлішає в голові.',
  f.knight==='spared'?'Вампір знімає балаклаву назавжди. Тепер він тренує малих у залі, і бої в Здолбунові знову чесні.':'Ти ходиш у чорному бронику Вампіра, і по барах уже шепочуть: «новий Бос». А хто його зна, може, й так.',
  f.mavra==='blood'?'А на гаражах Назарчік усміхається: свій борг ти віддав, але дружба лишилась.':'Назарчік отримав свої гроші й більше не з’являється. Ви квити.',
  f.horvat?(boss?'Джаст, Анатоліч і Палич у Рівному більше не беруть слухавку, коли дзвониш ти.':'У Рівному тебе тепер чекають завжди: у Джаста для тебе місце на базі «Цельсію», а Палич обіцяв дати покататися на Харлєї Некроза.'):'',
  'Але підвали кличуть. Вони завжди кличуть.'].filter(Boolean);}
const COLIAD=()=>{const d=new Date(),m=d.getMonth(),day=d.getDate();return (m===11&&day>=25)||(m===0&&day<=14);};
// обличчя суперника: щоб у четвірці не було двох однакових портретів чи спрайтів
const faceKey=e=>{const ch=champOf(e);if(ch!=null)return 'c'+ch;const r2=rpt2Of(e);if(r2!=null)return 'b'+r2;const r=rptOf(e);return r!=null?'a'+r:'s'+look(e,'e').spr;};
function rollOpps(){const l=p.lvl,D=dist(),used=new Set(),uniq=f=>{let e=f();for(let i=0;i<20&&used.has(faceKey(e));i++)e=f();used.add(faceKey(e));return e;},
  mk=o=>{const e=uniq(()=>makeEnemy(Math.max(1,l+o+D.off),false,D.arch?{arch:pick(D.arch)}:{}));e.place=pick(D.places);return e;};
  state.opps=[l===1&&D.off<=0?uniq(()=>makeEnemy(1)):mk(-1),mk(0),mk(1)];state.oppFaces=used;
  if(COLIAD()&&p.loc==='center'&&p.lvl>=8&&!(p.eggs||[]).includes('coliad')&&Math.random()<.5){const e=makeEnemy(l+1,true,{name:'Колядник на Харлєї',arch:'Гопнік',say:['Сію, сію, посіваю, з Новим роком вас вітаю!','Відчиняй, бо засію!','Щедрий вечір, добрий вечір!'],look:{spr:'gop4',filter:'grayscale(.3) hue-rotate(-30deg) brightness(1.1)',k:1.15}});e.arch='Свято';e.coliad=1;e.place='Біля ялинки на площі';state.opps[0]=e;}
  const tq=SIDE.find(s=>p.q.thief&&p.q.thief[s.id]&&s.goal.to===p.loc&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id));
  if(tq){const e=makeEnemy(l,false,{});e.name=p.q.thief[tq.id];e.thief=tq.id;e.place='Біля дверей адресата';state.opps[0]=e;}
  const rv=RIVALS.filter(r=>l>=r.lvl&&!owned(SETI[r.drop])&&RIV_LOC[r.drop]===p.loc);
  if(rv.length&&Math.random()<(p.loc==='negry'?.5:.35)){const r=pick(rv),e=makeEnemy(Math.max(l,r.lvl),true,{name:r.name,arch:r.arch});e.arch='Рідкісний';e.drop=SETI[r.drop];e.place=pick(D.places);state.opps[2]=e;}}

