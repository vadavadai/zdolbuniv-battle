// ---------- Дані ----------
const Z=['Голова','Груди','Живіт','Пояс','Ноги'];
const ZIN=['в голову','в груди','в живіт','по поясу','по ногах'];
const ZMUL=[1.25,1,1,0.9,0.85];
const SLOTS={weapon:'Зброя',helmet:'Голова',armor:'Одяг',belt:'Ремінь',boots:'Взуття',ring:'Аксесуар',charm:'?'};
const SLOT_ZONES={helmet:[0],armor:[1,2],belt:[3],boots:[4]};
const STATS={str:'Сила',agi:'Ухилянтство',int:'Чуєчка',end:'Витривалість'};
const STAT_SH={str:'СИЛ',agi:'УХИЛ',int:'ЧУЄЧ',end:'ВИТ'};
const STAT_DESC={str:'Шкода від ударів',agi:'Ухилятися від ударів і не давати ухилитися від своїх',int:'Чуєш, куди бити, щоб критично, і не пропускаєш таких ударів у відповідь',end:'Запас здоров’я'};
const POTION_PRICE=20;

const ITEMS={};let _iid=0;
function addItem(slot,lvl,name,o){const id=slot+(_iid++);const it={id,slot,lvl,name,bonus:o.b||{},dmg:o.d||null,armor:o.a||0,u:!!o.u};
  const bs=Object.values(it.bonus).reduce((a,b)=>a+b,0);
  it.price=Math.round(8+9*Math.pow(lvl,1.6)+bs*14+it.armor*7+(it.dmg?(it.dmg[0]+it.dmg[1])*3:0));ITEMS[id]=it;return id;}
[[1,'Битка з Базарчіка',{d:[2,4]}],[1,'Ножик від мамки',{d:[1,5],b:{int:1}}],[3,'Розочка з-під «Рогані»',{d:[4,7],b:{str:1}}],[3,'Ланцюг з «Аїста»',{d:[3,7],b:{agi:2}}],
 [5,'Кастет «П’ятірня»',{d:[6,10],b:{str:2}}],[5,'Нунчаки як у Брюса',{d:[5,10],b:{int:2,agi:1}}],[8,'Мачете для бур’яну',{d:[9,15],b:{str:3,end:1}}],[8,'Телескопічка',{d:[7,13],b:{agi:3,int:2}}],
 [11,'Арматурина з ЦШК',{d:[13,20],b:{str:5}}],[11,'Ключка, шо від сусіда',{d:[11,18],b:{int:4,agi:3}}],[14,'Сокирка з пожарного щита',{d:[17,26],b:{str:6,end:2}}],[14,'Ланцюг «Карбон»',{d:[15,24],b:{int:6,agi:4}}]
].forEach(a=>addItem('weapon',...a));
[[1,'Бейс',{a:1}],[4,'Каска з будівництва',{a:3,b:{end:1}}],[7,'Мотошолом без візора',{a:5,b:{end:2,int:1}}],[10,'Маска «Джейсон з Посьолка»',{a:7,b:{str:2,end:2}}],[13,'Боксерський шлем «Пацан»',{a:10,b:{end:3,int:2}}]].forEach(a=>addItem('helmet',...a));
[[1,'Пусєр',{a:1}],[3,'Кожанка «Бригада»',{a:3,b:{end:1}}],[6,'Куртка байкера зі Здовбиці',{a:5,b:{end:2}}],[9,'Броник',{a:7,b:{end:3,str:1}}],[12,'Броник «Холодильник»',{a:10,b:{end:4,str:2}}]].forEach(a=>addItem('armor',...a));
[[1,'Ремінь з Базарчіка',{a:1}],[4,'Ремінь «Дольче-Габана»',{a:2,b:{agi:1}}],[8,'Ремінь від діда-прапора',{a:4,b:{agi:2,end:1}}],[12,'Пояс чемпіона Здовбиці',{a:6,b:{agi:3,end:2}}]].forEach(a=>addItem('belt',...a));
[[1,'Капці «Спорт»',{a:1}],[3,'Кроси «Найк» з Базару',{a:2,b:{agi:1}}],[6,'Берці від дядька',{a:4,b:{agi:2}}],[10,'Кроси «Бігом звідси»',{a:6,b:{agi:3,end:1}}]].forEach(a=>addItem('boots',...a));
[[1,'Печатка з монетки',{b:{int:1}}],[3,'Ланцюжок «Срібло-ніби»',{b:{agi:2}}],[5,'Цєпура голдова',{b:{str:3}}],[8,'Годинник «Китай-смарт»',{b:{int:3,agi:2}}],[12,'Печатка «Авторитет»',{b:{str:3,agi:3,int:3}}]].forEach(a=>addItem('ring',...a));
[[17,'Гумовий «демократизатор»',{d:[20,30],b:{str:5,agi:3}}],[17,'Заточка з ложки',{d:[18,28],b:{int:7,agi:3}}],[20,'Мачете «Рембо»',{d:[25,36],b:{str:8,end:3}}],[20,'Нунчаки золоті, як зуби',{d:[22,33],b:{int:7,agi:6}}]].forEach(a=>addItem('weapon',...a));
[[16,'Шолом «Тактікул»',{a:12,b:{end:4,str:2}}],[19,'Бейс «Голда»',{a:14,b:{end:4,int:4}}]].forEach(a=>addItem('helmet',...a));
[[15,'Тактікул-куртка',{a:12,b:{end:5,agi:2}}],[18,'Куртка чемпіона району',{a:15,b:{end:6,str:3}}]].forEach(a=>addItem('armor',...a));
[[16,'Ремінь «Черепушка»',{a:8,b:{agi:4,end:3}}],[19,'Ремінь «Ява»',{a:10,b:{agi:5,end:3}}]].forEach(a=>addItem('belt',...a));
[[14,'Кроси доставщика',{a:8,b:{agi:4,end:2}}],[18,'Берці «Буря»',{a:10,b:{agi:5,end:3}}]].forEach(a=>addItem('boots',...a));
[[16,'Браслєт «Залізяка»',{b:{str:4,agi:4,int:2}}],[20,'Гайка Боса',{b:{str:5,agi:5,int:5}}]].forEach(a=>addItem('ring',...a));
// Унікальні речі з сюжету (не продаються в крамниці)
const U={
  tesak:addItem('weapon',3,'Ножара Сєрьоги',{d:[5,9],b:{str:2,end:1},u:1}),
  badge:addItem('ring',5,'Жетон від патрульних',{b:{end:2,agi:2},u:1}),
  amulet:addItem('ring',6,'Брелок Тохи',{b:{int:2,agi:2,end:1},u:1}),
  rotdag:addItem('weapon',9,'Ніж для карасів',{d:[9,15],b:{int:4,agi:2},u:1}),
  ratHelm:addItem('helmet',13,'Балаклава Вампіра',{a:9,b:{end:3,int:3},u:1}),
  blackArm:addItem('armor',13,'Чорний броник Вампіра',{a:12,b:{str:3,end:3},u:1}),
  yarBoots:addItem('boots',10,'Кроси Блата',{a:6,b:{agi:4},u:1}),
  mask:addItem('helmet',17,'Маска Безликого',{a:12,b:{agi:4,int:4},u:1}),
  twinBelt:addItem('belt',19,'Ремінь Лумича',{a:11,b:{agi:5,int:3},u:1}),
};

// ---------- Сети ----------
const SETS={wolf:{n:'Staff',b2:'+10% ухилу',b4:'+5 ухилянтства, кожен ухил дає ще +15 люті'},
  guard:{n:'Вонючі лати',b2:'+20% здоров’я',b4:'удари крізь твій блок слабші на 60%'},
  moon:{n:'Пєтушиний скафандр',b2:'+10% криту',b4:'твої крити спричиняють сильну кровотечу'},
  ash:{n:'Прикід з Дикого',b2:'+18% шкоди',b4:'кожен бій починаєш із +50 люті'},
  second:{n:'Планета СекондХенд',b2:'+20% грошей за бої, +5% ухилу',b4:'аптечки лікують на 40% більше'}};
const RUMOR={
  wolfHood:{loc:['bazar','posyolok'],t:'Хто на темну конячку ставить і не прогадує, той потім і в теплому капюшоні ходить. Ну, так Едік каже.'},
  wolfArmor:{loc:['center','bogdashiv'],t:'Там, де траса й бібліотека, ходить один білявий. Куртка в нього — моє почтєніє. Тільки він її просто так не знімає.'},
  wolfBoots:{loc:['bazar','center'],t:'Шо на Базарі під заказ дістають — то таке. Але кросівки там бачили, як у вовка лапи, чесне слово.'},
  wolfFang:{loc:['center','zdovbytsia'],t:'Сєрий колись казав: кому на кістках пофартить по максимуму, той не з пустими руками з бару піде.'},
  guardHelm:{loc:['posyolok','tsshk'],t:'Блат качків на дух не переносить. Каже, хто їм покаже, де раки зимують, той йому як син.'},
  guardArmor:{loc:['tsshk','zdovbytsia'],t:'На комбінаті є дядько, шо в спецівці навіть на свадьбу ходив. Каже, зніме тільки перед тим, хто його переможе.'},
  guardBelt:{loc:['tsshk','posyolok'],t:'У їдальні шепчуть, шо пояс монтажника можна й дістати за гроші. Шоправда, не за копійки.'},
  guardBoots:{loc:['negry','center'],t:'Той, шо в балаклаві на «Брамі», взутий як наш, комбінатівський. Звідки в нього ті берці — то питання.'},
  moonScythe:{loc:['negry','bazar'],t:'У Нєграх один комп’ютерщик ланцюгом крутить, як вентилятором. Червоним таким. Ніхто ще не відібрав.'},
  moonRing:{loc:['center','negry'],t:'Дикій любить, коли швидко і без соплів. Таким він і подарунки робить.'},
  moonHood:{loc:['negry','zdovbytsia'],t:'Букмекер у підвалі аж синіє, коли хтось на слабшого ставить і вигріває. Тоді він, кажуть, всяке з себе знімає, аби відчепились.'},
  moonBelt:{loc:['negry','bogdashiv'],t:'Червоний ремінь бачили на авторитетах. А ще в Нєграх десь ларьок є, де все під заказ, але то такі гроші…'},
  ashCrown:{loc:['center','posyolok'],t:'Сєрий під стійкою щось тримає, схоже на босівський бейс. Каже, «для того, хто тут своїм стане».'},
  ashMantle:{loc:['negry','tsshk'],t:'Дикій як нудьгує, то сам виходить у Нєграх. У пальті, ну чисто як шеф.'},
  ashBoots:{loc:['posyolok','center'],t:'Назарчік бурмоче: «Туфлі Боса не для всіх, а для влучних». А ще кажуть, у Центрі все можна дістати, якщо бабок, як у депутата.'},
  secondHat:{loc:['posyolok','center'],t:'На Посьолку всі вже в шапках з помпонами ходять. Кажуть, з бійки на районі можна і таку принести.'},
  secondSweater:{loc:['bazar','posyolok'],t:'На Базарі якось одного поклали, а з нього пусєр з оленями злетів. Тепле, зате красіво.'},
  secondBelt:{loc:['center','bogdashiv'],t:'Хто в кості в барі виграє, тому інколи й «Гучі» перепадає. Справжній, з Хмельницького.'},
  secondBoots:{loc:['bazar','zdovbytsia'],t:'Людка божиться, шо в неї «Абібаси» оригінальні. Під заказ, канєшно.'},
  adidasTop:{loc:['posyolok','center'],t:'Хто вночі пішки з Квасилова дійшов, той у «трьох полосках» вертається. Там на дорозі всі в Адідасі, і не всі доходять.'},
  discoWig:{loc:['bazar','center'],t:'Шайба на Базарі до ранку гуде. Хто там до ранку протримається, виходить у блискітках з голови до ніг.'},
  kachRing:{loc:['tsshk','zdovbytsia'],t:'На ЦШК ходить Вітя Тєктонік, з перснем-гантелею. Каже, зніме тільки перед сильнішим.'},
  kachBoots:{loc:['zdovbytsia','tsshk'],t:'Ромічь на переїзді качалку відкрив. Кросівки для станової подарує тому, хто доведе, шо сила не тільки в залізі.'},
  kachTank:{loc:['tsshk','posyolok'],t:'Авторитети на ЦШК ходять у майках «Качалка на Заводській». Іноді таку з когось і знімають.'},
  kachBelt:{loc:['tsshk'],t:'Миколайович на складі тримає атлетичний пояс. Не задурно, канєшно.'},
  hackerArmor:{loc:['negry','bazar'],t:'Пітон у Нєграх б’ється в худі «Hello, World». Смішно, поки не отримаєш по голові.'},
  hackerWeapon:{loc:['negry'],t:'Під мостом Закон продає механічну клаву з алюмінію. Нею й друкувати можна, і по голові.'},
  hackerHood:{loc:['negry'],t:'Зюзік обіцяв подарунок тому, хто викупить йому флешку в Макса. Капюшон з навушниками, кажуть.'},
  harleyBelt:{loc:['rivne'],t:'Раз на тиждень байкери Некроза з’їжджаються на Басів Кут. Хто їх витримає, той поїде в їхній шкірі.'},
  horvatHelm:{loc:['negry'],t:'Бійці Нічної ліги кажуть: хто високо залізе, тому перепаде щось у червоно-білу клітинку.'},
  ashRing:{loc:['center','posyolok','negry'],t:'Гайку з Бараків Бос не знімає ніколи. Ну, хіба шо з ним самим шось трапиться.'},
};
function rumorNow(loc,salt){{const Z=sabSt(),S=SAB[Z.i];if(S&&S.tclue&&Z.i>0&&Z.heard!==S.id&&p.lvl>=S.lvl&&(salt+Math.floor(Date.now()/60000))%3!==2)return S.tclue;}if(p.lvl>=1){const q=Object.keys(QI).filter(k=>qiWanted(k)&&QI[k].rum.loc.includes(loc));if(q.length&&(salt+Math.floor(Date.now()/60000))%2===0)return QI[q[0]].rum.t;}const a=Object.entries(RUMOR).filter(([k,r])=>r.loc.includes(loc)&&!owned(SETI[k])&&p.lvl>=ITEMS[SETI[k]].lvl-3).map(([k,r])=>r.t).concat(XRUMOR.filter(r=>r.loc.includes(loc)&&r.c()).map(r=>r.t));
  if(!a.length)return null;return a[(Math.floor(Date.now()/120000)+salt)%a.length];}
function setInfo(it){if(!it||!it.set)return '';const S=SETS[it.set],pcs=Object.values(ITEMS).filter(i=>i.set===it.set),n=setN(it.set);
  return `<div class="setinfo"><b class="rarS${sTier(it.set)}">${TIER_N[sTier(it.set)]} сет «${S.n}»</b> <span class="muted num">${n}/4</span><div>${pcs.map(i=>{const eq=Object.values(p.equip).includes(i.id),own=owned(i.id);
    return `<span class="pc ${eq?'on':own?'own':''}">${own?esc(i.name):'???'}</span>`;}).join('')}</div>
    <div><span class="${n>=2?'act':'off'}">2: ${S.b2}</span><br><span class="${n>=4?'act':'off'}">4: ${pcs.filter(i=>owned(i.id)).length>=2?S.b4:'???'}</span></div></div>`;}
function addSet(set,slot,lvl,name,o,src){const id=addItem(slot,lvl,name,{...o,u:1});ITEMS[id].set=set;ITEMS[id].src=src;return id;}
const SETI={
  wolfHood:addSet('wolf','helmet',5,'Капюшон «Staff»',{a:3,b:{agi:2,int:1}},'Нагорода Едіка за завдання «Ставка на темну конячку»'),
  wolfArmor:addSet('wolf','armor',5,'Куртка «Staff»',{a:4,b:{agi:2,end:1}},'Носить Ілюха. Іноді виходить на спаринг Под Богдашевом (рів. 5+)'),
  wolfBoots:addSet('wolf','boots',6,'Кроси «Staff»',{a:3,b:{agi:3}},'Можна купити на Базарі (дорого) або в типа з багажником у барі (рів. 5+)'),
  wolfFang:addSet('wolf','weapon',6,'Ніж «Staff»',{d:[6,11],b:{agi:2,int:1}},'Сєрий віддасть тому, хто викине в кості дві шістки (рів. 5+)'),
  guardHelm:addSet('guard','helmet',10,'Каска, шо пахне цементом',{a:6,b:{end:2,str:1}},'Нагорода Блата за завдання «Вбивця качків»'),
  guardArmor:addSet('guard','armor',10,'Спецовка, шо стоїть сама',{a:8,b:{end:3,str:1}},'Носить Михал. Іноді виходить на арену ЦШК (рів. 9+)'),
  guardBelt:addSet('guard','belt',9,'Пояс монтажника, шо не мився',{a:4,b:{end:2,agi:1}},'Можна купити на ЦШК (дорого) або в типа з багажником у барі (рів. 9+)'),
  guardBoots:addSet('guard','boots',11,'Берці «Цемент»',{a:5,b:{end:2,agi:2}},'Трофей після бою з Вампіром'),
  moonScythe:addSet('moon','weapon',14,'Ланцюг «Пєтушиний гребінь»',{d:[14,22],b:{int:5,agi:2}},'Носить Зюзік. Іноді виходить на арену в Нєграх (рів. 13+)'),
  moonRing:addSet('moon','ring',13,'Гайка «Пєтушина»',{b:{int:4,agi:2,str:1}},'Нагорода Дикого за завдання «Швидка розправа»'),
  moonHood:addSet('moon','helmet',13,'Капюшон-гребінь',{a:8,b:{int:3,agi:2}},'Букмекер у підвалі бару віддасть тому, хто виграє ставку з коефіцієнтом від ×2 (рів. 13+)'),
  moonBelt:addSet('moon','belt',14,'Ремінь «Пєтух»',{a:7,b:{int:3,agi:2}},'Можна купити в Нєграх (дорого) або вибити з авторитетів (рів. 13+)'),
  ashCrown:addSet('ash','helmet',18,'Бейс з Дикого',{a:13,b:{str:3,end:3}},'Нагорода Сєрого за завдання «Ціна слави»'),
  ashMantle:addSet('ash','armor',18,'Пальто з Дикого',{a:14,b:{str:3,end:4}},'Носить Дикій. Іноді сам виходить на арену в Нєграх (рів. 17+)'),
  ashBoots:addSet('ash','boots',18,'Туфлі з Дикого, лаковані',{a:10,b:{str:3,agi:3}},'Нагорода Назарчіка за завдання «Майстер криту» або купити в Центрі (дуже дорого)'),
  ashRing:addSet('ash','ring',20,'Гайка з Бараків',{b:{str:5,agi:4,int:4,end:2}},'Трофей із самого Боса'),
  secondHat:addSet('second','helmet',2,'Шапка з помпоном',{a:2,b:{end:1}},''),
  secondSweater:addSet('second','armor',2,'Пусєр з оленями',{a:3,b:{end:1,agi:1}},''),
  secondBelt:addSet('second','belt',3,'Ремінь «Гучі»',{a:2,b:{agi:1,int:1}},''),
  secondBoots:addSet('second','boots',3,'Кросівки «Абібас»',{a:2,b:{agi:1,str:1}},''),
};
// Речі, які продають лише в одному районі
const EXI={};function addEx(m,slot,lvl,name,o){const id=addItem(slot,lvl,name,o);ITEMS[id].ex=m;(EXI[m]=EXI[m]||[]).push(id);return id;}
addEx('sport','boots',4,'Кроси зі Спорттоварів, ще з біркою',{a:3,b:{agi:2}});
addEx('sport','helmet',8,'Шолом для велика «Десна»',{a:5,b:{agi:2,int:1}});
addEx('lombard','ring',6,'Годинник «Слава» від діда',{b:{int:2,end:2}});
addEx('lombard','ring',11,'Печатка з гербом Здолбунова',{b:{str:2,agi:2,int:2,end:1}});
addEx('stefa','armor',4,'Шуба з Польщі, трохи з міллю',{a:4,b:{end:2}});
addEx('stefa','belt',6,'Бананка «Гучі» з Хмельницького',{a:3,b:{agi:2,int:1}});
addEx('vadia','weapon',2,'Труба з гаража',{d:[3,6],b:{str:1,end:1}});
addEx('vadia','weapon',7,'Бита з цвяхами «Гаражна»',{d:[8,13],b:{str:3}});
addEx('stepan','weapon',6,'Сокирка для дров',{d:[8,13],b:{str:2,end:1}});
addEx('stepan','helmet',5,'Панама з Восьмьорки',{a:3,b:{int:2}});
addEx('stepan','boots',7,'Чоботи рибака',{a:5,b:{end:2,agi:1}});
addEx('sklad','helmet',9,'Респіратор з цеху',{a:6,b:{end:2,int:1}});
addEx('sklad','armor',11,'Роба зварювальника',{a:9,b:{end:3,str:2}});
addEx('sklad','weapon',12,'Кувалда з РеМеЗе',{d:[15,23],b:{str:5,end:1}});
addEx('tolik','weapon',9,'Ланцюг ГРМ від «Жигуля»',{d:[10,16],b:{agi:3,int:1}});
addEx('tolik','belt',10,'Ремінь безпеки з «Опеля»',{a:5,b:{agi:2,end:2}});
addEx('sveta','ring',8,'Ялинка-ароматизатор «Кокос»',{b:{agi:2,int:2,end:1}});
addEx('shnyr','weapon',16,'Метелик «Під мостом»',{d:[18,27],b:{agi:5,int:4}});
addEx('shnyr','helmet',15,'Каптур «Нєгри»',{a:11,b:{int:4,agi:3}});
addEx('shnyr','armor',17,'Шкірянка «Вокзальна»',{a:14,b:{end:4,agi:3}});
addEx('shnyr','boots',16,'Кроси «Бігом від ментів»',{a:9,b:{agi:5,end:2}});

// ---------- Корона Здолбунова (після сюжету) ----------
SETI.crownHelm=addSet('crown','helmet',20,'Корона з ДК',{a:13,b:{int:3,end:3}},'');
SETI.crownWeapon=addSet('crown','weapon',20,'Ключ від міста',{d:[24,34],b:{str:4,agi:2}},'');
SETI.crownArmor=addSet('crown','armor',20,'Мантія з тюлю ДК',{a:15,b:{end:4,str:2}},'');
SETI.crownRing=addSet('crown','ring',20,'Перстень міського голови',{b:{str:3,agi:3,int:3,end:2}},'');
SETS.crown={n:'Корона Здолбунова',b2:'+15% здоров’я, +8% криту',b4:'кожен твій крит лікує 12% здоров’я, а бій починаєш із +30 люті'};
addEx('stefa','armor',10,'Кожанка Равновєсія',{a:8,b:{str:2,agi:2,int:2,end:2}});
ITEMS[addEx('stepan','boots',8,'Ковбойські сапогі',{a:5,b:{agi:2,end:1}})].dodgeB=3;
// ---------- Нові сети під стилі гри ----------
Object.assign(SETI,{
  adidasCap:addSet('adidas','helmet',6,'Кепка-восьмиклинка',{a:4,b:{str:2,end:1}},''),
  adidasTop:addSet('adidas','armor',7,'Олімпійка «Три полоски»',{a:5,b:{str:2,end:2}},''),
  adidasBag:addSet('adidas','belt',6,'Барсетка на пузі',{a:3,b:{str:2,agi:1}},''),
  adidasKnux:addSet('adidas','weapon',8,'Кастет «Три полоски»',{d:[9,14],b:{str:3}},''),
  kachTank:addSet('kach','armor',10,'Майка «Качалка на Заводській»',{a:8,b:{end:3,str:2}},''),
  kachBelt:addSet('kach','belt',9,'Атлетичний пояс Миколайовича',{a:6,b:{end:3}},''),
  kachBoots:addSet('kach','boots',10,'Кросівки для станової',{a:6,b:{end:2,str:2}},''),
  kachRing:addSet('kach','ring',11,'Перстень з гантелею',{b:{end:4,str:2}},''),
  discoWig:addSet('disco','helmet',10,'Перука «Модерн Токінг»',{a:6,b:{agi:3,int:1}},''),
  discoShoes:addSet('disco','boots',11,'Лакові туфлі для танцполу',{a:6,b:{agi:4}},''),
  discoBall:addSet('disco','ring',11,'Підвіска-дискокуля',{b:{agi:3,int:2,end:1}},''),
  discoMic:addSet('disco','weapon',12,'Мікрофон діджея на шнурі',{d:[12,19],b:{agi:3,int:2}},''),
  hackerHood:addSet('hacker','helmet',12,'Капюшон з навушниками',{a:7,b:{int:3,agi:1}},''),
  hackerArmor:addSet('hacker','armor',13,'Худі «Hello, World»',{a:9,b:{int:3,agi:2}},''),
  hackerRing:addSet('hacker','ring',12,'Флешка на шнурку',{b:{int:4,agi:1}},''),
  hackerWeapon:addSet('hacker','weapon',14,'Механічна клава з алюмінію',{d:[14,22],b:{int:4,agi:2}},''),
  harleyArmor:addSet('harley','armor',22,'Косуха Некроза',{a:16,b:{str:4,end:3}},''),
  harleyBelt:addSet('harley','belt',21,'Ремінь з бляхою «Harley»',{a:12,b:{str:3,end:3}},''),
  harleyBoots:addSet('harley','boots',21,'Байкерські казаки',{a:11,b:{str:3,agi:3}},''),
  harleyWeapon:addSet('harley','weapon',22,'Ланцюг з Харлєя',{d:[26,37],b:{str:4,agi:2}},''),
  rivneHelm:addSet('rivne','helmet',21,'Студійні навушники Джаста',{a:14,b:{end:3,agi:2}},''),
  rivneRing:addSet('rivne','ring',22,'Перстень з клавішею Backspace',{b:{int:3,agi:3,str:2,end:2}},''),
  rivneBoots:addSet('rivne','boots',21,'Чоботи Палича',{a:11,b:{end:3,str:2}},''),
  rivneBelt:addSet('rivne','belt',22,'Пояс чемпіона Рівного',{a:12,b:{str:2,agi:2,end:2}},''),
  horvatArmor:addSet('horvat','armor',24,'Худі з крилами Хорвата',{a:16,b:{int:4,agi:3,end:2}},''),
  horvatHelm:addSet('horvat','helmet',23,'Кепка в червоно-білу клітинку',{a:14,b:{int:4,agi:2}},''),
  horvatRing:addSet('horvat','ring',23,'Перстень сірого кардинала',{b:{int:5,agi:3,str:2,end:2}},''),
  horvatWeapon:addSet('horvat','weapon',24,'Ключі від усіх підвалів',{d:[27,38],b:{int:4,agi:3}},'')});
addEx('just','helmet',21,'Шолом для спарингу',{a:15,b:{end:4,agi:2}});
addEx('just','armor',22,'Боксерська майка «Рівне»',{a:16,b:{end:4,str:3}});
addEx('bspace','ring',21,'Клавіша Esc на ланцюжку',{b:{int:5,agi:3,end:2}});
addEx('bspace','helmet',22,'Окуляри з синім фільтром',{a:13,b:{int:5,agi:2}});
addEx('bohush','weapon',21,'Ключ на 32 від «Яви»',{d:[25,35],b:{str:4,end:2}});
addEx('bohush','boots',22,'Мотоботи Палича-молодшого',{a:12,b:{agi:4,end:3}});
Object.assign(SETS,{
  adidas:{n:'Три полоски',c:'Гопнік · сила, рознос з перших ударів',b2:'+15% шкоди',b4:'перші два твої удари в бою на 50% сильніші'},
  kach:{n:'Качалка на Заводській',c:'Качок · танк і відновлення',b2:'+22% здоров’я',b4:'щораунду відновлюєш 5% здоров’я'},
  disco:{n:'Диско «Шайба»',c:'Мажор · ухил і контратака',b2:'+9% ухилу, +5% криту',b4:'після твого ухилу наступний удар — гарантований крит'},
  hacker:{n:'Худі айтішника',c:'Айтішнік · крити й чуйка',b2:'+9% криту, чуйка спрацьовує частіше',b4:'криті б’ють на 30% сильніше'},
  harley:{n:'Харлєй',c:'Гопнік або Качок · вампіризм і отрута',b2:'+12% вампіризму',b4:'«Сію-сію»: майже кожен твій удар отруює суперника на 2 раунди'},
  rivne:{n:'Рівненська варта',c:'будь-хто · баланс і друге дихання',b2:'+4 до всіх характеристик',b4:'раз за бій смертельний удар лишає тебе з 30% здоров’я'},
  horvat:{n:'Сірий кардинал',c:'Айтішнік або Мажор · контроль',b2:'+8% криту, чуйка спрацьовує частіше',b4:'кожен другий раунд суперник прикриває лише одну зону'}});
Object.assign(SETS.second,{c:'будь-хто · гроші й аптечки'});Object.assign(SETS.wolf,{c:'Мажор · ухил і лють'});Object.assign(SETS.guard,{c:'Качок · танк'});
Object.assign(SETS.moon,{c:'Айтішнік · крити й кровотеча'});Object.assign(SETS.ash,{c:'Гопнік · шкода й лють'});Object.assign(SETS.crown,{c:'будь-хто · виживання'});
// ---------- Великодки ----------
const EGGI={card:addItem('ring',1,'Листівка «Привіт зі Здолбунова»',{b:{int:1,agi:1},u:1}),
  seed:addItem('ring',12,'Мішечок зерна від Колядника',{b:{str:3,agi:3,int:3,end:2},u:1}),
  klima:addItem('helmet',4,'Кепка Сєрьоги з дірочкою',{a:4,b:{str:2,int:1},u:1})};
ITEMS[EGGI.seed].vamp=4;ITEMS[EGGI.klima].critB=3;
const NPCI={debKnux:addItem('weapon',7,'Кастет Вади',{d:[9,15],b:{str:3,end:1},u:1}),
  debJacket:addItem('armor',15,'Худі Вади з Посьолку',{a:13,b:{str:3,end:3,agi:1},u:1}),
  sashaBelt:addItem('belt',21,'Пояс-гаманець Джаста',{a:12,b:{agi:3,str:3,end:2},u:1})};
ITEMS[NPCI.debKnux].critB=2;ITEMS[NPCI.debJacket].thorns=8;ITEMS[NPCI.sashaBelt].dodgeB=3;
addEx('just','ring',21,'Годинник «Ролекс», майже справжній',{b:{agi:4,int:3,end:2}});
addEx('just','ring',22,'Цепок «під себе», 585-та проба (кажуть)',{b:{str:3,agi:3,int:3,end:2}});
addEx('just','belt',22,'Ремінь «Луї Віттон» з Хмельницького',{a:12,b:{agi:3,int:3,end:2}});
// маленькі відсилки
ITEMS[addEx('sklad','helmet',12,'Протигаз «Зона», з болтами в кишені',{a:8,b:{end:3,int:2}})].thorns=5;
ITEMS[addEx('bspace','ring',21,'Імплант «Сандевістан» з АліЕкспресу',{b:{agi:5,int:3}})].dodgeB=4;
ITEMS[addEx('stepan','weapon',11,'Меч сина коваля з-під Скаліци',{d:[12,19],b:{str:3,agi:2}})].critB=2;
NPCI.paper=addItem('ring',3,'Папір',{b:{int:2,end:1},u:1});ITEMS[NPCI.paper].thorns=4;
NPCI.romich=addItem('boots',8,'Кросівки Вєталя, тікали від усіх',{a:4,b:{agi:3,end:1},u:1});ITEMS[NPCI.romich].dodgeB=4;
NPCI.np=addItem('belt',20,'Скотч «Нова пошта», три шари',{a:12,b:{end:4,str:2,int:2},u:1});
// ---------- Речі проти напастей районів ----------
const WARD_OLD={};function addCharm(k,m,old,lvl,name,d){const id=addEx(m,'charm',lvl,name,{});ITEMS[id].d=d;WARD_OLD[k]=id.replace(/^charm/,old);return id;}
const WARD_I={dust:addCharm('dust','vadia','ring',2,'Респіратор «Пелюстка»','Біла пелюстка на гумці. Такі роздають на будівництві.'),
  thief:addCharm('thief','stefa','ring',2,'Барсетка на пузо','Шкіряна, на блискавці. Носять під курткою.'),
  mosq:addCharm('mosq','stepan','ring',4,'Фумігатор «Раптор» на батарейках','Пахне літом і дачею.'),
  train:addCharm('train','sveta','ring',6,'Беруші з заправки','Помаранчеві, з поролону. Дві штуки в пакетику.'),
  dark:addCharm('dark','shnyr','ring',10,'Ліхтарик-налобник','Китайський, але світить.'),
  crowd:addCharm('crowd','just','ring',20,'Шарф «Вереса»','Червоно-чорний, трохи пахне пивом.'),
  helm:addCharm('helm','sklad','helmet',7,'Каска з ЦШК, жовта','Подряпана, з номером цеху на боці.')};
for(const k in WARD_I)ITEMS[WARD_I[k]].ward=k;
Object.values(ITEMS).filter(i=>i.name==='Респіратор з цеху'||/^Протигаз «Зона»/.test(i.name)).forEach(i=>i.ward='dust');
Object.values(ITEMS).filter(i=>i.name==='Каска з будівництва').forEach(i=>i.ward='helm');
// ---------- Рівні сетів і гарт ----------
const STIER={second:1,wolf:1,guard:2,moon:2,ash:3,crown:3,adidas:1,kach:2,disco:2,hacker:2,harley:3,rivne:3,horvat:3},TIER_N=['','Районний','Рідкісний','Легендарний','Платиновий','Міфічний'];
const SAFX={second:['dodgeB',3,5,7,9],wolf:['dodgeB',3,5,7,9],guard:['thorns',8,15,20,25],moon:['critB',3,5,7,9],ash:['vamp',3,6,8,10],crown:['vamp',3,6,8,10],adidas:['critB',3,5,7,9],kach:['thorns',8,15,20,25],disco:['dodgeB',3,5,7,9],hacker:['critB',3,5,7,9],harley:['vamp',3,6,8,10],rivne:['dodgeB',3,5,7,9],horvat:['critB',3,5,7,9]};
const SBASE={};Object.values(ITEMS).filter(i=>i.set).forEach(i=>SBASE[i.id]={lvl:i.lvl,bonus:{...i.bonus},dmg:i.dmg&&[...i.dmg],armor:i.armor});
const TMAX=5,GSTEP=5,FORGE=[{mat:3,gold:500},{mat:6,gold:1500},{mat:10,gold:4000},{mat:15,gold:9000}],FORGE_OLD=[{mat:3,gold:500},{mat:6,gold:1500},{mat:10,gold:4000}];
const gMax=k=>TMAX-STIER[k];
let SGR={};const sGrade=k=>SGR[k]||0;
const sTier=k=>Math.min(TMAX,STIER[k]+sGrade(k));
const setLvlAt=(id,g)=>SBASE[id].lvl+GSTEP*g;
function applySetGrades(sg){SGR=sg||{};for(const id in SBASE){const it=ITEMS[id],B=SBASE[id],k=it.set,g=sGrade(k),t=sTier(k),L=setLvlAt(id,g),m=(L+3)/(B.lvl+3);
  it.lvl=L;it.g=g;it.st=t;it.bonus={};for(const b in B.bonus)it.bonus[b]=Math.round(B.bonus[b]*m);
  const ks=Object.keys(B.bonus),extra=Math.round((t+Math.floor(L/6)+g)*(it.slot==='ring'?1.5:1));for(let i=0;i<extra;i++){const b=ks[i%ks.length];it.bonus[b]=(it.bonus[b]||0)+1;}
  it.armor=B.armor?Math.round(B.armor*m)+t:0;it.dmg=B.dmg?[Math.round(B.dmg[0]*m)+t,Math.round(B.dmg[1]*m)+t]:null;
  ['critB','dodgeB','vamp','thorns'].forEach(a=>delete it[a]);if(t>=2){const A=SAFX[k];it[A[0]]=A[t-1];}
  const bs=Object.values(it.bonus).reduce((a,b)=>a+b,0);it.price=Math.round(8+9*Math.pow(L,1.6)+bs*14+it.armor*7+(it.dmg?(it.dmg[0]+it.dmg[1])*3:0));}}
applySetGrades({});
function forgeReq(k){const g=sGrade(k);if(g>=gMax(k))return null;const C=FORGE[sTier(k)-1],pcs=Object.keys(SBASE).filter(id=>ITEMS[id].set===k),need=Math.max(...pcs.map(id=>setLvlAt(id,g+1)));
  return {g,C,need,full:setN(k)===4,mat:(p.mat||0)>=C.mat,gold:p.gold>=C.gold,lvl:p.lvl>=need};}
const XRUMOR=[{loc:['center','bazar'],c:()=>!(p.eggs||[]).includes('map'),t:'Дід мій казав: Здолбунів не любить, коли його не помічають. Хто довго й уперто до нього чіпляється, тому воно колись та й озветься.'},
  {loc:['center'],c:()=>!(p.eggs||[]).includes('dice'),t:'У моїх костях якесь прокляття сидить. Як уже не пощастить, то так, шо аж пощастить. Сам бачив.'},
  {loc:['bazar','center'],c:()=>!(p.eggs||[]).includes('klima')&&p.lvl>=3,t:'Сєрьога досі бурчить, шо новенькі б’ють куди попало. В його часи, каже, били в одне місце, поки не дійде.'},
  {loc:['posyolok'],c:()=>!(p.eggs||[]).includes('loser'),t:'Назарчік сам нікому не наливає. Хіба як бачить, шо людина вже зовсім на дні, і не раз, а вже звикла там лежати.'},
  {loc:['bazar'],c:()=>!(p.eggs||[]).includes('cowboy')&&p.lvl>=8,t:'На Базарі кажуть, шо кожна куртка шукає свої чоботи. Тільки не кожна знаходить.'},
  {loc:['center','negry'],c:()=>!(p.eggs||[]).includes('name'),t:'Тут на погоняла дивляться більше, ніж на обличчя. Назвешся не так — і місто вже інакше на тебе дивиться.'},
  {loc:['center','posyolok'],c:()=>!(p.eggs||[]).includes('coliad')&&p.lvl>=8,t:'Старі люди кажуть, шо в колядні дні на площі сіють не тільки зерно.'},
  {loc:['posyolok'],c:()=>p.lvl>=7&&!p.q.done.includes('p5'),t:'Вєталь знову сидить біля гаражів, сам із собою розмовляє. Каже, бачив, як по Алєйці ходять «мажорчики з таблетками з Бараків». Хто б йому вірив… а він, між іншим, правду каже.'},
  {loc:['center','bazar'],c:()=>true,t:'На Новій пошті в Центрі працює Тарас. Паперу в нього більше, ніж у міськраді, і жодна посилка не губиться. Ну, майже жодна.'},
  {loc:['tsshk','zdovbytsia'],c:()=>p.lvl>=7,t:'За запрєткою на ЦШК, кажуть, аномалія. Хто туди йде, спершу кидає болт. Миколайович божиться, шо бачив там артефакт «Медуза». Але Миколайович і білочку бачив.'},
  {loc:['negry','tsshk'],c:()=>p.lvl>=10,t:'Під мостом один у протигазі всім розказує, шо Зона кличе. Яка зона — не пояснює. А як питаєш, бурчить: «Йди звідси, сталкере», і йде сам.'},
  {loc:['rivne'],c:()=>p.lvl>=20,t:'Анатоліч каже, в Рівному один хлопець чує в голові рокера з гітарою, який підбиває його все підірвати. Лікарі кажуть — то енергетики.'},
  {loc:['rivne','negry'],c:()=>p.lvl>=18&&!zyuzOut(),t:'Ти знав, шо «Цельсій» — то наші? Зюзік ричить, Джаст на басу, Вада з Посьолку на гітарі. Колись і Некроз з ними грав, поки не взявся «сіяти». Тепер його на базу не пускають, а гітара його досі в Джаста в шафі стоїть.'},
  {loc:['rivne','posyolok'],c:()=>p.lvl>=18,t:'Барабанщика «Цельсію» вже пів року ніхто не бачив. З дому не виходить, а партії скидає Джасту голосовими.'},
  {loc:['posyolok','negry'],c:()=>p.lvl>=10&&!zyuzOut(),t:'Вада й Зюзік по суботах їздять у Рівне на репетиції «Цельсію». Кажуть, пишуть новий трек про цементний пил.'},
  {loc:['rivne','center'],c:()=>p.lvl>=20,t:'На Соборній ставлять імпланти з АліЕкспресу. Час, кажуть, уповільнюють. Гаманець — точно прискорюють.'},
  {loc:['bogdashiv','posyolok'],c:()=>p.lvl>=4,t:'Дід Захар розказує: приходив колись хлопець, син коваля. Читати не вмів, з коня падав, а як навчився — пів району поклав. Кажуть, зберігався тільки на шнапсі.'},
  {loc:['bazar','center'],c:()=>p.lvl>=3,t:'На Базарі один мужик у кольчузі всіх вітає: «Слава Ісусу Христу!» А потім питає, де тут можна позичити коня. Без відома хазяїна.'},{loc:['center','bazar','zdovbytsia'],c:()=>p.lvl>=6&&!p.mat&&!p.metK,t:'Кажуть, в авторитетів у кишенях бувають сталеві заготовки з клеймом «РеМеЗе». Нашо вони їм — хто зна.'},
  {loc:['tsshk','posyolok','center','negry'],c:()=>p.mat>0&&!p.metK,t:'На РеМеЗе дід Олексійович досі сидить. Каже, з будь-якого шмаття зробить річ, шо хоч на авторитета. Тільки заготовки свої неси.'},
  {loc:['tsshk','zdovbytsia'],c:()=>!!p.metK,t:'Олексійович на дурничку не гартує. Дивиться тільки на повний комплект, і то спершу сам перевірить, чи ти вартий.'},
  {loc:['center','negry','tsshk'],c:()=>sceneAct()===6&&!(owned(SETI.crownHelm)&&owned(SETI.crownWeapon)),t:'Хлопці з «Бараків» винесли з ДК всяке добро. Кажуть, корону й ключ від міста тягають із собою, як талісман. Поклади їх — може, й тобі перепаде.'},
  {loc:['negry','center','bazar'],c:()=>afterGucal()&&(!p.league||!p.league.best),t:'Під мостом у Нєграх по ночах тепер Нічна ліга. І кажуть, Бос з лікарні вийшов. Злий, як собака.'},
  {loc:['negry','center'],c:()=>afterGucal()&&!owned(SETI.crownArmor),t:'Мантію з ДК бачили на бійцях Нічної ліги. Хто високо лізе, той її і знімає.'}];
const SET_BUY={kachBelt:'tsshk',hackerWeapon:'negry',secondBoots:'bazar',wolfBoots:'bazar',guardBelt:'tsshk',moonBelt:'negry',ashBoots:'center'};
const RIVALS=[{name:'Ілюха',lvl:5,arch:'Мажор',drop:'wolfArmor'},{name:'Михал',lvl:9,arch:'Качок',drop:'guardArmor'},
  {get name(){return zyuzOut()?'Хакер з підвалу Зюзіка':'Зюзік';},lvl:13,arch:'Айтішнік',drop:'moonScythe'},{name:'Дикій',lvl:17,arch:'Гопнік',drop:'ashMantle'},{name:'Вітя Тєктонік',lvl:9,arch:'Качок',drop:'kachRing'},{name:'Пітон',lvl:12,arch:'Айтішнік',drop:'hackerArmor'}];
const edikOut=()=>!!(typeof p!=='undefined'&&p&&p.q&&p.q.flags&&p.q.flags.shulga==='reported');
const FLG=k=>(typeof p!=='undefined'&&p&&p.q&&p.q.flags)?p.q.flags[k]:undefined;
const bulatOut=()=>FLG('bulat')==='accused';
const zyuzOut=()=>{const h=FLG('horvat');return h==='refused'||h==='betray';};
const rivneCold=()=>FLG('horvat')==='stayed';
const sideLive=id=>!!(p&&p.q&&p.q.taken&&p.q.taken.includes(id)&&!p.q.done.includes(id));
const zhoraBeat=()=>!!(p&&p.q&&p.q.won&&p.q.won.m6b);
const bagBack=id=>{if(!id)return;p.bag.push(id);(p.seen=p.seen||[]).includes(id)||p.seen.push(id);};
const owned=id=>!!p&&(p.bag.includes(id)||Object.values(p.equip).includes(id));
const setN=k=>p?Object.values(p.equip).filter(x=>x&&ITEMS[x]&&ITEMS[x].set===k).length:0;
function retroSets(){[...SIDE.filter(q=>p.q.done.includes(q.id)),...MAIN.slice(0,p.q.main).filter(q=>qOk(q)&&(q.goal.t!=='choice'))].forEach(q=>{const it=q.rw&&q.rw.item;if(it&&ITEMS[it].set&&!owned(it))p.bag.push(it);});}
// ---------- Райони Здолбунова ----------
const DIST={
  center:{places:["Манго (кафе)", "Нова пошта №1", "АТБ", "Автостанція", "Зерносховища", "Кастьол"],n:'Центр',lvl:1,bg:'center',flt:'none',off:0,arch:null,gold:1,loot:1,merch:['sport','lombard','apteka'],tav:'Кафе «Бандерштаб»',host:'Сєрий',x:58,y:63,
    d:'Кінотеатр, кав’ярні й «Бандерштаб», де за стійкою Сєрий. Тут усі одне одного знають, і тут починаються всі історії.'},
  bazar:{places:["Базар", "Ряди", "Чебуречна"],n:'Базар',lvl:2,bg:'market',flt:'none',off:0,arch:['Мажор','Айтішнік','Качок'],gold:1.1,loot:1,merch:['stefa','cheburek','barakholka'],tav:'Чебуречна на Базарі',host:'Едік',x:43,y:77,
    get d(){return edikOut()?'Ряди, гомін, кишенькові злодії. Людка тримає секонд, а Едіків ларьок, поки брат сидить, тримає Юра.':'Ряди, гомін, кишенькові злодії. Людка тримає секонд, а Едік продає все, що десь «знайшлося».';}},
  posyolok:{places:["Базарчік", "Гаражі", "Добробут", "Алєйка", "Заводська", "Дубки", "Мальва (кафе)", "Бараки"],n:'Посьолок',lvl:4,bg:'posyolok',flt:'none',off:-1,arch:['Гопнік','Мажор','Качок'],gold:.9,loot:.9,merch:['vadia','nina'],tav:'Кафе «Мальва»',host:'Назарчік',x:52,y:11,
    d:'Приватний сектор і нескінченні гаражі. Тут живе Назарчік, мудрець, до якого ходять по пораду й по самогон.'},
  bogdashiv:{places:["АТБ", "Базарчік", "Бібліотека (кінцева маршрутки 0800)", "Восьмьорка (озеро)", "Кафе «Гараж»"],n:'Под Богдашевом',lvl:6,bg:'kater',flt:'none',off:0,arch:['Мажор','Айтішнік','Качок'],gold:1.1,loot:1.2,merch:['stepan'],tav:'Кафе «Гараж» на трасі',host:'Ілюха',x:23,y:67,
    d:'Лісосмуга, ставки й траса. Браконьєри, рибалки й ті, хто не хоче, щоб їх знайшли.'},
  tsshk:{places:["Завод", "Прохідна", "РеМеЗе", "Хантер", "Кірпічне", "Запрєтка (ставки)"],n:'ЦШК',lvl:10,bg:'tsshk',flt:'none',off:1,arch:['Качок','Гопнік'],gold:1.25,loot:1.3,merch:['sklad'],tav:'Їдальня комбінату',host:'Михал',x:73,y:28,
    d:'Цементний комбінат, цехи й склади. Тут працюють і б’ються важко, а спецівку шиють на совість.'},
  zdovbytsia:{places:["Хати", "Заправка", "Переїзд"],n:'Здовбиця',lvl:8,bg:'zd_haty',flt:'none',off:1,arch:['Гопнік','Качок'],gold:1.2,loot:1.2,merch:['tolik','sveta'],tav:'Генделик біля переїзду',host:'Скевич',x:33,y:90,
    d:'Південна окраїна за залізницею: склади, гаражі й заводські паркани. Тут питання вирішують на кулаках.'},
  negry:{places:["Віли", "Під мостом", "ЖД Вокзал", "Старомильськ (озеро)"],n:'Нєгри',lvl:13,bg:'rail',rbg:'pidmostom',flt:'brightness(.8)',off:2,arch:null,gold:1.6,loot:1.7,merch:['shnyr','barakholka'],tav:'Наливайка на вокзалі',host:'Зюзік',x:80,y:66,
    get d(){return zyuzOut()?'Найнебезпечніший район міста. Підвал Зюзіка стоїть порожній, а найбільші гроші й найрідкісніша здобич нікуди не ділися. Повертаються звідси не всі.':'Найнебезпечніший район міста. Тут живе айтішнік Зюзік, тут найбільші гроші й найрідкісніша здобич, а повертаються звідси не всі.';}},
};
DIST.rivne={places:['Газотрон','Соборна','Гідропарк','Басів Кут','Чайка','Ювілейний','Автовокзал'],n:'Рівне',lvl:20,bg:'gazotron',rbg:'gidropark',flt:'none',off:2,arch:null,gold:1.8,loot:1.8,merch:['just','bspace','bohush'],tav:'Байкерський бар «Посів»',host:'Палич',x:87,y:9,
  d:'Обласний центр за дванадцять кілометрів. Тут свої правила, своя репетиційна база «Цельсію» і свій Розсіяний Некроз, який сіє таблетки з Харлєя.'};
// де в районі б'ються: показується на вкладці «Махач»
{const RING={center:'П’ятак',bazar:'За рядами',posyolok:'Гаражі',bogdashiv:'Кінцева',zdovbytsia:'Переїзд',tsshk:'Запрєтка',negry:'Під мостом',rivne:'Гідропарк'};for(const k in RING)DIST[k].ring=RING[k];
 const RING_G={center:'П’ятака',bazar:'Базару',posyolok:'Гаражів',bogdashiv:'Кінцевої',zdovbytsia:'Переїзду',tsshk:'Запрєтки',negry:'з-під мосту',rivne:'Гідропарку'};for(const k in RING_G)DIST[k].ringG=RING_G[k];}
const ROADS=[['tsshk','rivne'],['posyolok','rivne'],['center','negry'],['center','bazar'],['bazar','bogdashiv'],['bazar','zdovbytsia'],['bogdashiv','zdovbytsia'],['center','tsshk'],['tsshk','posyolok'],['negry','tsshk']];
const RIV_LOC={kachRing:'tsshk',hackerArmor:'negry',wolfArmor:'bogdashiv',guardArmor:'tsshk',moonScythe:'negry',ashMantle:'negry'};
const ACT_F={2:'brightness(.6) hue-rotate(200deg)',4:'brightness(.55) saturate(1.3) hue-rotate(250deg)',5:'brightness(.65) saturate(.8)',6:'sepia(.4) hue-rotate(-20deg) brightness(.7)'};
const dist=()=>DIST[(p&&p.loc)||'center'];
const BG_EMB={};
const bgPath=k=>BG_EMB[k]||`assets/bg/${k}.png`;
const SHOP_BG={center:'center',bazar:'bazar'};
const TAV_BG={negry:'rail',bogdashiv:'garagecafe',posyolok:'malva',zdovbytsia:'pereizd'};
const PLACE_BG={'Манго (кафе)':'mango','Кастьол':'kostel','Зерносховища':'silos','АТБ':'center','Нова пошта №1':'khmeln','Автостанція':'khmeln','Базар':'market','Ряди':'market','Чебуречна':'bazar','Алєйка':'aleika','Гаражі':'garages','Дубки':'posyolok','Бараки':'baraky','ЖД Вокзал':'rail','Завод':'tsshk','Прохідна':'tsshk','РеМеЗе':'tsshk','Хати':'zd_haty','Переїзд':'pereizd','zdovbytsia:Заправка':'kia_nafta','negry:Під мостом':'pidmostom','negry:ЖД Вокзал':'vokzal','tsshk:Хантер':'hunter','posyolok:Добробут':'dobrobut','posyolok:Заводська':'zavodska','posyolok:Базарчік':'bazarchik','negry:Віли':'vily','tsshk:Кірпічне':'kirpichne','rivne:Газотрон':'gazotron','rivne:Гідропарк':'gidropark','rivne:Соборна':'soborna','rivne:Басів Кут':'basiv','rivne:Чайка':'chaika','rivne:Ювілейний':'yuvil','rivne:Автовокзал':'avtovokzal','Переїзд у Квасилові':'pereizd','bogdashiv:Базарчік':'kater','Бібліотека (кінцева маршрутки 0800)':'biblio','Кафе «Гараж»':'garagecafe','Мальва (кафе)':'malva','Восьмьорка (озеро)':'lake','Старомильськ (озеро)':'lake','Запрєтка (ставки)':'lake'};
