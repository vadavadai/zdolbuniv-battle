// ---------- Іконки предметів ----------
const ICON={'Шапка з помпоном':'h_cap','Пусєр з оленями':'a_sport','Ремінь «Гучі»':'b_champ','Кросівки «Абібас»':'f_run','Битка з Базарчіка':'w_bat','Ножик від мамки':'w_kknife','Розочка з-під «Рогані»':'w_bottle','Ланцюг з «Аїста»':'w_chain','Кастет «П’ятірня»':'w_knuckles','Нунчаки як у Брюса':'w_nunchaku','Мачете для бур’яну':'w_machete',
  'Телескопічка':'w_stick','Арматурина з ЦШК':'w_rebar','Ключка, шо від сусіда':'w_hockey','Сокирка з пожарного щита':'w_hatchet','Ланцюг «Карбон»':'w_carbon','Гумовий «демократизатор»':'w_baton','Заточка з ложки':'w_shiv',
  'Мачете «Рембо»':'w_bmachete','Нунчаки золоті, як зуби':'w_gnun','Ножара Сєрьоги':'w_klima','Ніж для карасів':'w_zaga','Ніж «Staff»':'w_wolf','Ланцюг «Пєтушиний гребінь»':'w_redchain',
  'Бейс':'h_cap','Каска з будівництва':'h_hard','Мотошолом без візора':'h_moto','Маска «Джейсон з Посьолка»':'h_hockey','Боксерський шлем «Пацан»':'h_box','Шолом «Тактікул»':'h_tact','Бейс «Голда»':'h_kcap',
  'Балаклава Вампіра':'h_balac','Маска Безликого':'h_faceless','Капюшон «Staff»':'h_wolf','Каска, шо пахне цементом':'h_tsshk','Капюшон-гребінь':'h_redhood','Бейс з Дикого':'h_kcap',
  'Пусєр':'a_sport','Кожанка «Бригада»':'a_leather','Куртка байкера зі Здовбиці':'a_moto','Броник':'a_vest','Броник «Холодильник»':'a_hvest','Тактікул-куртка':'a_tact','Куртка чемпіона району':'a_champ',
  'Чорний броник Вампіра':'a_black','Куртка «Staff»':'a_wolf','Спецовка, шо стоїть сама':'a_tsshk','Пальто з Дикого':'a_coat',
  'Ремінь з Базарчіка':'b_cheap','Ремінь «Дольче-Габана»':'b_leather','Ремінь від діда-прапора':'b_army','Пояс чемпіона Здовбиці':'b_champ','Ремінь «Черепушка»':'b_skull','Ремінь «Ява»':'b_biker',
  'Ремінь Лумича':'b_twins','Пояс монтажника, шо не мився':'b_tsshk','Ремінь «Пєтух»':'b_red',
  'Капці «Спорт»':'f_slip','Кроси «Найк» з Базару':'f_snk','Берці від дядька':'f_berc','Кроси «Бігом звідси»':'f_run','Кроси доставщика':'f_cour','Берці «Буря»':'f_storm','Кроси Блата':'f_bulat','Кроси «Staff»':'f_wolf',
  'Берці «Цемент»':'f_tsshk','Туфлі з Дикого, лаковані':'f_shoes',
  'Печатка з монетки':'r_copper','Ланцюжок «Срібло-ніби»':'r_chain','Цєпура голдова':'r_gchain','Годинник «Китай-смарт»':'r_smart','Печатка «Авторитет»':'r_seal','Браслєт «Залізяка»':'r_brace','Гайка Боса':'r_king',
  'Жетон від патрульних':'r_badge','Брелок Тохи':'r_keys','Гайка «Пєтушина»':'r_moon','Гайка з Бараків':'r_ash'};
const ICON_F={};
Object.assign(ICON,{'Респіратор «Пелюстка»':'r_badge','Барсетка на пузо':'r_keys','Фумігатор «Раптор» на батарейках':'r_smart','Беруші з заправки':'r_copper','Ліхтарик-налобник':'r_moon','Шарф «Вереса»':'r_brace'});
Object.assign(ICON,{'Каска з ЦШК, жовта':ICON['Каска з будівництва']||'c_coin'});
Object.assign(ICON_F,{'Каска з ЦШК, жовта':'sepia(1) saturate(4) hue-rotate(5deg) brightness(1.1)','Респіратор «Пелюстка»':'grayscale(1) brightness(1.5)','Беруші з заправки':'hue-rotate(-30deg) saturate(1.5)'});
Object.assign(ICON_F,{'Папір':'grayscale(1) brightness(1.6)','Ковбойські сапогі':'sepia(.9) saturate(1.6) hue-rotate(-10deg)','Перука «Модерн Токінг»':'hue-rotate(250deg) saturate(1.8)','Худі «Hello, World»':'hue-rotate(100deg)',
  'Худі з крилами Хорвата':'grayscale(1) brightness(.55) contrast(1.2)','Кепка в червоно-білу клітинку':'sepia(1) saturate(4) hue-rotate(-40deg)','Ключі від усіх підвалів':'sepia(.6) saturate(2)','Підвіска-дискокуля':'brightness(1.3) saturate(1.5)'});
Object.assign(ICON,{'Кросівки Вєталя, тікали від усіх':'f_run','Папір':'r_badge','Скотч «Нова пошта», три шари':'b_red','Протигаз «Зона», з болтами в кишені':'h_balac','Імплант «Сандевістан» з АліЕкспресу':'r_smart','Меч сина коваля з-під Скаліци':'w_machete','Кастет Вади':'w_knuckles','Худі Вади з Посьолку':'a_leather','Пояс-гаманець Джаста':'b_leather','Годинник «Ролекс», майже справжній':'r_smart','Цепок «під себе», 585-та проба (кажуть)':'r_gchain','Ремінь «Луї Віттон» з Хмельницького':'b_champ','Листівка «Привіт зі Здолбунова»':'r_badge','Мішечок зерна від Колядника':'r_brace','Кепка Сєрьоги з дірочкою':'h_kcap','Кепка-восьмиклинка':'h_kcap','Олімпійка «Три полоски»':'a_sport','Барсетка на пузі':'b_leather','Кастет «Три полоски»':'w_knuckles',
  'Майка «Качалка на Заводській»':'a_vest','Атлетичний пояс Миколайовича':'b_tsshk','Кросівки для станової':'f_cour','Перстень з гантелею':'r_king',
  'Перука «Модерн Токінг»':'h_hood','Лакові туфлі для танцполу':'f_slip','Підвіска-дискокуля':'r_gchain','Мікрофон діджея на шнурі':'w_nunchaku',
  'Капюшон з навушниками':'h_hood','Худі «Hello, World»':'a_sport','Флешка на шнурку':'r_chain','Механічна клава з алюмінію':'w_baton',
  'Косуха Некроза':'a_moto','Ремінь з бляхою «Harley»':'b_biker','Байкерські казаки':'f_storm','Ланцюг з Харлєя':'w_redchain',
  'Студійні навушники Джаста':'h_box','Перстень з клавішею Backspace':'r_smart','Чоботи Палича':'f_berc','Пояс чемпіона Рівного':'b_champ',
  'Худі з крилами Хорвата':'a_tact','Кепка в червоно-білу клітинку':'h_kcap','Перстень сірого кардинала':'r_seal','Ключі від усіх підвалів':'r_keys',
  'Шолом для спарингу':'h_box','Боксерська майка «Рівне»':'a_vest','Клавіша Esc на ланцюжку':'r_chain','Окуляри з синім фільтром':'h_tact','Ключ на 32 від «Яви»':'w_rebar','Мотоботи Палича-молодшого':'f_storm',
  'Ковбойські сапогі':'f_berc','Кожанка Равновєсія':'a_leather','Кроси зі Спорттоварів, ще з біркою':'f_snk','Шолом для велика «Десна»':'h_moto','Годинник «Слава» від діда':'r_smart','Печатка з гербом Здолбунова':'r_seal',
  'Шуба з Польщі, трохи з міллю':'a_coat','Бананка «Гучі» з Хмельницького':'b_cheap','Труба з гаража':'w_stick','Бита з цвяхами «Гаражна»':'w_nailbat','Сокирка для дров':'w_hatchet',
  'Панама з Восьмьорки':'h_kcap','Чоботи рибака':'f_berc','Респіратор з цеху':'h_hard','Роба зварювальника':'a_tsshk','Кувалда з РеМеЗе':'w_sledge','Ланцюг ГРМ від «Жигуля»':'w_chain',
  'Ремінь безпеки з «Опеля»':'b_biker','Ялинка-ароматизатор «Кокос»':'r_keys','Метелик «Під мостом»':'w_butterfly','Каптур «Нєгри»':'h_hood','Шкірянка «Вокзальна»':'a_leather','Кроси «Бігом від ментів»':'f_storm'});
const IC3={"armor101": 0, "armor103": 1, "armor106": 2, "armor109": 3, "armor118": 4, "armor121": 5, "armor129": 6, "armor134": 7, "armor143": 8, "armor17": 9, "armor18": 10, "armor19": 11, "armor20": 12, "armor21": 13, "armor54": 14, "armor59": 15, "armor63": 16, "armor71": 17, "armor75": 18, "armor82": 19, "armor90": 20, "armor97": 21, "belt107": 22, "belt110": 23, "belt122": 24, "belt128": 25, "belt144": 26, "belt147": 27, "belt153": 28, "belt22": 29, "belt23": 30, "belt24": 31, "belt25": 32, "belt57": 33, "belt64": 34, "belt69": 35, "belt76": 36, "belt83": 37, "belt93": 38, "boots104": 39, "boots111": 40, "boots114": 41, "boots123": 42, "boots127": 43, "boots138": 44, "boots152": 45, "boots26": 46, "boots27": 47, "boots28": 48, "boots29": 49, "boots55": 50, "boots60": 51, "boots65": 52, "boots72": 53, "boots77": 54, "boots78": 55, "boots88": 56, "boots98": 57, "helmet105": 58, "helmet113": 59, "helmet117": 60, "helmet12": 61, "helmet125": 62, "helmet13": 63, "helmet130": 64, "helmet133": 65, "helmet136": 66, "helmet14": 67, "helmet141": 68, "helmet148": 69, "helmet15": 70, "helmet16": 71, "helmet53": 72, "helmet56": 73, "helmet58": 74, "helmet62": 75, "helmet68": 76, "helmet70": 77, "helmet74": 78, "helmet79": 79, "helmet87": 80, "helmet89": 81, "helmet96": 82, "helmet99": 83, "ring102": 84, "ring112": 85, "ring115": 86, "ring119": 87, "ring126": 88, "ring131": 89, "ring135": 90, "ring139": 91, "ring140": 92, "ring145": 93, "ring146": 94, "ring149": 95, "ring151": 96, "ring30": 97, "ring31": 98, "ring32": 99, "ring33": 100, "ring34": 101, "ring50": 102, "ring51": 103, "ring67": 104, "ring73": 105, "ring80": 106, "ring81": 107, "ring94": 108, "weapon0": 109, "weapon1": 110, "weapon10": 111, "weapon100": 112, "weapon108": 113, "weapon11": 114, "weapon116": 115, "weapon120": 116, "weapon124": 117, "weapon132": 118, "weapon137": 119, "weapon142": 120, "weapon150": 121, "weapon2": 122, "weapon3": 123, "weapon35": 124, "weapon36": 125, "weapon37": 126, "weapon38": 127, "weapon4": 128, "weapon49": 129, "weapon5": 130, "weapon52": 131, "weapon6": 132, "weapon61": 133, "weapon66": 134, "weapon7": 135, "weapon8": 136, "weapon84": 137, "weapon85": 138, "weapon86": 139, "weapon9": 140, "weapon91": 141, "weapon92": 142, "weapon95": 143,"armor41": 144,"armor42": 145,"belt43": 146,"belt44": 147,"boots45": 148,"boots46": 149,"helmet39": 150,"helmet40": 151,"ring47": 152,"ring48": 153,"charm158": 154,"charm155": 155,"charm154": 156,"charm159": 157,"charm156": 158,"charm157": 159,"charm160": 160},IC3C=16,IC3R=11;let N2ID=null;const ic3Of=it=>{if(!N2ID){N2ID={};
IC3[SETI.rivneHelm]=IC3.helmet117;for(const k in ITEMS){const x=ITEMS[k];if(!/^g/.test(x.id)&&!N2ID[x.name])N2ID[x.name]=x.id;}}const id=it.base?N2ID[it.base]:it.id;return id&&IC3[id]!=null?id:null;};
const IZ=1.08;function ic3Span(id,rc){const k=IC3[id],c=k%IC3C,r=Math.floor(k/IC3C);return `<span class="ic ic3 ${rc}" role="img" style="background-image:url(assets/ic3c.webp?v=2)!important;background-size:${IC3C*100*IZ}% ${IC3R*100*IZ}%!important;background-position:${(c*IZ+(IZ-1)/2)/(IC3C*IZ-1)*100}% ${(r*IZ+(IZ-1)/2)/(IC3R*IZ-1)*100}%!important;background-repeat:no-repeat!important"></span>`;}
function icon(it,bare){if(!it)return '<span class="ic empty"></span>';const n=it.base||it.name,i3=ic3Of(it);const rc=it.set?'rS'+(it.st||1):'r'+(it.rar||0);return `<span class="icw" tabindex="0">${i3!=null?ic3Span(i3,rc):`<span class="ic empty ${rc}"></span>`}<i class="ilvl ${typeof p!=='undefined'&&p&&it.lvl>p.lvl?'hi':''}">${it.lvl}</i>${bare?'':tipBox(it)}</span>`;}
function tipInfo(it){const wc=it.slot==='weapon'?wclass({equip:{weapon:it.id}}):null;
  return `<div class="thead">${icon(it,true).replace(' tabindex="0"','')}<div class="tipcol" style="gap:2px"><b>${iname(it)}</b><span class="muted">${slotN(it.slot)} ${TX.t('icons.tipInfo')} ${it.lvl}${it.set?' · '+TIER_N[it.st||1].toLowerCase()+TX.t('icons.tipInfo.4'):it.rar?' · '+RAR_N[it.rar]:''}</span></div></div>
    ${it.d?`<span>${it.d}</span>`:`<span>${bonusText(it)||'без бонусів'}</span>`}${effQ(it)<1?`<span style="color:#ff8a7a">${TX.t('icons.tipInfo.5')} ${it.lvl-p.lvl}${TX.t('icons.tipInfo.6')} ${Math.round(effQ(it)*100)}%</span>`:''}${wc?`<span><span class="tlbl">${WC[wc].name}:</span> ${WC[wc].desc}</span>`:''}${setInfo(it)}<span class="muted">${TX.t('icons.tipInfo.2')} ${sellPr(it)} ${TX.t('icons.tipInfo.3')}</span>`;}
const DL={get dmg(){return TX.t('icons.DL.dmg')},get armor(){return TX.t('icons.DL.armor')},get str(){return TX.t('icons.DL.str')},get agi(){return TX.t('icons.DL.agi')},get int(){return TX.t('icons.DL.int')},get end(){return TX.t('icons.DL.end')},get vamp(){return TX.t('icons.DL.vamp')},get thorns(){return TX.t('icons.DL.thorns')},get critB(){return TX.t('icons.DL.critB')},get dodgeB(){return TX.t('icons.DL.dodgeB')}};
function itemStats(it){const b=it?it.bonus:{};return{str:b.str||0,agi:b.agi||0,int:b.int||0,end:b.end||0,armor:it?it.armor||0:0,dmg:it&&it.dmg?(it.dmg[0]+it.dmg[1])/2:0,
  vamp:it&&it.vamp||0,thorns:it&&it.thorns||0,critB:it&&it.critB||0,dodgeB:it&&it.dodgeB||0};}
function diffHtml(a,b){const A=itemStats(a),B=itemStats(b);
  const rows=Object.keys(DL).map(k=>{const d=Math.round((A[k]-B[k])*10)/10;return d?`<span class="${d>0?'up':'dn'}">${d>0?'▲ +':'▼ '}${d} ${DL[k]}</span>`:'';}).filter(Boolean);
  return rows.length?rows.join(''):'<span class="muted">Те саме, що й зараз</span>';}
function tipBox(it){const cur=p&&p.equip&&p.equip[it.slot]&&ITEMS[p.equip[it.slot]];
  if(!p||(cur&&cur.id===it.id))return `<div class="tipbox" role="tooltip">${tipInfo(it)}</div>`;
  return `<div class="tipbox cmp" role="tooltip"><div class="tipcol${scCls(it)}"><span class="lbl">${TX.t('icons.tipBox')}</span>${tipInfo(it)}<div class="tdiff"><span class="lbl">${TX.t('icons.tipBox.2')}</span>${diffHtml(it,cur)}</div></div>
    <div class="tipcol tcur${scCls(cur)}"><span class="lbl">${TX.t('icons.tipBox.3')}</span>${cur?tipInfo(cur):'<span class="muted">Нічого не вдягнуто</span>'}</div></div>`;}
const QI_IC='<span class="ic qic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#c9b48a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg></span>';
const OWN_IC='<span class="ownic" title="Вже є в тебе" aria-label="Вже є в тебе"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9.5 14.5l2 2 3.5-4"/></svg></span>';
const POTION_IC='<img class="ic ic4" src="assets/ic4/potion.jpg" alt="">';
const qiIc=k=>{const f=k;return QI4.includes(f)?`<img class="ic ic4" src="assets/ic4/${f}.jpg" alt="">`:QI_IC;},QI4=['trava','ryba','zapchast','bleshnia','chebureky','fleshka'];
for(const k of ['rage','whet','agil','iron','cheburek','uzvar','yushka','semki','sigi','kompot','hotdog','nichnyi','kava'])if(CONS[k])CONS[k].i4=k;
function actImg(n){return `<img src="${BANNER[n]}" alt="" class="${BANNER[n].endsWith('.png')?'pix':''}">`;}

const ICO_ATK='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5" stroke="currentColor" stroke-width="2"/></svg>';
const ICO_BLK='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
function zoneIcon(z){const c=k=>k===z?'#f3d48a':'#4a505d';
  return `<svg viewBox="0 0 20 40" width="20" height="40" aria-hidden="true"><circle cx="10" cy="5" r="4.2" fill="${c(0)}"/><rect x="5" y="10.5" width="10" height="8.5" rx="2" fill="${c(1)}"/><rect x="1.6" y="11" width="3" height="12" rx="1.5" fill="${c(1)}"/><rect x="15.4" y="11" width="3" height="12" rx="1.5" fill="${c(1)}"/><rect x="5.6" y="19.6" width="8.8" height="5.4" rx="1.5" fill="${c(2)}"/><rect x="5" y="25.6" width="10" height="2.8" rx="1" fill="${c(3)}"/><rect x="5.6" y="29" width="3.8" height="10.5" rx="1.5" fill="${c(4)}"/><rect x="10.6" y="29" width="3.8" height="10.5" rx="1.5" fill="${c(4)}"/></svg>`;}
const ARCH_STR={get 'Гопнік'(){return TX.t('icons.ARCH_STR.Гопнік')},get 'Мажор'(){return TX.t('icons.ARCH_STR.Мажор')},get 'Айтішнік'(){return TX.t('icons.ARCH_STR.Айтішнік')},get 'Качок'(){return TX.t('icons.ARCH_STR.Качок')}};
const LBL_TIP={get 'Авторитет'(){return TX.t('icons.LBL_TIP.Авторитет')},get 'Рідкісний'(){return TX.t('icons.LBL_TIP.Рідкісний')},
  get 'Сюжет'(){return TX.t('icons.LBL_TIP.Сюжет')},get 'Дзеркало'(){return TX.t('icons.LBL_TIP.Дзеркало')}};
function clsTag(lbl,cls,mine,fem){const P=mine?PERK_P:PERK,pk=cls&&P[cls],extra=LBL_TIP[lbl]&&lbl!==cls?`<br><br>${LBL_TIP[lbl]}`:'';
  if(!pk)return stag(lbl,lbl,LBL_TIP[lbl]||TX.t('icons.clsTag'),false);
  return stag(clsN(lbl,fem),`${clsN(cls,fem)} · «${pk.n}»`,`${pk.d}${!mine&&ARCH_STR[cls]?'<br><br>'+ARCH_STR[cls]:''}${extra}`,false);}
function stag(lbl,head,txt,bad){return `<span class="tag stip ${bad?'bad':''}" tabindex="0">${lbl}<i class="q">?</i><span class="sttip" role="tooltip"><b>${head}</b>${txt}</span></span>`;}
function statusChips(side,d){const F=state.fight,fx=F.fx[side],me=side==='p',out=[];
  const cl=me?p.cls:clsOf(F.enemy),PK=me?PERK_P:PERK;
  const fem=me?p.fem:F.enemy.fem;if(cl)out.push(stag(clsN(cl,fem),(me?TX.t('icons.statusChips'):'')+clsN(cl,fem)+' · «'+PK[cl].n+'»',PK[cl].d+(cl==='Мажор'&&(me?F.pDrank:F.enemy.drank)?TX.t('icons.statusChips.2'):'')+(!me&&ARCH_STR[cl]?'<br><br>'+ARCH_STR[cl]:''),false));
  else if(!me&&F.enemy.arch==='Дзеркало')out.push(stag(TX.t('icons.statusChips.3'),TX.t('icons.statusChips.4'),LBL_TIP['Дзеркало'],false));
  if(d.wc)out.push(stag(WC[d.wc].name,(me?TX.t('icons.statusChips.5'):TX.t('icons.statusChips.6'))+' · '+WC[d.wc].name,WC[d.wc].desc+'.',false));
  if(!me&&F.erage>=40)out.push(stag(TX.t('icons.statusChips.7'),TX.t('icons.statusChips.8')+F.erage+')',TX.t('icons.statusChips.9'),true));
  if(fx.stun)out.push(stag(TX.t('icons.statusChips.10'),TX.t('icons.statusChips.11'),me?TX.t('icons.statusChips.12'):TX.t('icons.statusChips.13'),true));
  if(fx.bleed&&fx.bleed.n>0)out.push(stag(TX.t('icons.statusChips.14')+fx.bleed.n,TX.t('icons.statusChips.15'),`${TX.t('icons.statusChips.16')} ${me?TX.t('icons.statusChips.18'):TX.t('icons.statusChips.19')} ${fx.bleed.d} ${TX.t('icons.statusChips.17')} ${fx.bleed.n}.`,true));
  return out.join('');}
function viewFight(){
  const F=state.fight,e=F.enemy,P=pDerive(F),E=derive(e),s=F.sel;
  const pBlk=s.blk==null?[]:[s.blk,(s.blk+1)%5];
  const fighter=(who,f,d,hp,fig,id)=>`<div class="panel fighter ${who}">
    <div><div class="nm"><span>${esc(f.name)}</span><span class="nmlvl" title="Рівень ${f.lvl}">${f.lvl}</span></div>
      <div class="chips">${statusChips(who==="fp"?"p":"e",d)}</div></div>
    <div class="bar hp fhp"><b class="hpg" id="hpg-${who==='fp'?'p':'e'}" style="width:${clamp(hp/d.maxHp*100,0,100)}%"></b><i id="hpb-${who==='fp'?'p':'e'}" style="width:${clamp(hp/d.maxHp*100,0,100)}%"></i><span class="num" id="hpt-${who==='fp'?'p':'e'}">${Math.max(0,Math.floor(hp))} / ${d.maxHp}</span></div>
    <div class="figbox${who==='fp'?'':' flip'}" id="${id}">${figFace(f,who)}</div>
    ${stats4(d.s)}
    <div class="chances"><span>${TX.t('icons.viewFight')} ${d.dmgMin}–${d.dmgMax}</span><span>${TX.t('icons.viewFight.2')} ${d.arm.join('/')}</span></div>
  </div>`;
  let center;
  if(F.over&&F.shown){const o=F.over;const t={win:TX.t('icons.viewFight.win'),lose:TX.t('icons.viewFight.lose'),draw:TX.t('icons.viewFight.draw')}[o.res];
    center=`<div class="panel result pop ${o.res}"><h2>${t}</h2>
      ${o.qs.length?`<p class="pts" style="font-size:15px">${TX.t('icons.viewFight.8')} ${o.qs.map(esc).join(', ')}${TX.t('icons.viewFight.9')}</p>`:''}
      <p class="muted">${TX.t('icons.viewFight.3')} ${F.round} ${TX.t('icons.viewFight.4')} ${F.stats.dealt} ${TX.t('icons.viewFight.5')} ${F.stats.taken}</p>
      ${o.fled?`<p style="color:#e08a6f">${TX.t('fight.fleeHurt',[o.fleeHp,o.fleeTired])}</p>`:`<p>+${o.xp} ${TX.t('icons.viewFight.6')} <span class="coin">+${o.gold}</span> ${TX.t('icons.viewFight.7')}${F.potionDrop?TX.t('icons.viewFight.10'):''}</p>`}
      ${o.forged?`<div class="loot setdrop"><div style="text-align:left"><div class="lbl">${TX.t('icons.viewFight.11')}</div><b class="rarS${sTier(o.forged)}">${SETS[o.forged].n}</b><div class="item-meta">${TX.t('icons.viewFight.12')} ${TIER_N[sTier(o.forged)].toLowerCase()} ${TX.t('icons.viewFight.13')}</div></div></div>${(o.fgd||[]).map(f=>{const it=ITEMS[f.id];return `<div class="loot setdrop fgd">${icon(it)}<div style="text-align:left;min-width:0">${iname(it)}<div class="item-meta up"><b>${f.d||'без змін'}</b></div></div></div>`;}).join('')}`:''}
      ${o.lg?`<p class="pts" style="font-size:15px">${o.lg.up?`Нічну лігу пройдено! Починається ${o.lg.season+1}-й сезон, і там тебе вже чекають.`:o.lg.win?`Нічна ліга: тепер ти на ${o.lg.rank+1}-му ранзі.`:`Нічна ліга: тебе відкинуло на ${o.lg.rank+1}-й ранг.`}</p>`:''}
      ${o.qiF?`<div class="loot">${qiIc(o.qiF)}<div style="text-align:left"><div class="lbl">${TX.t('icons.viewFight.14')}</div><b>${QI[o.qiF].n}</b><div class="item-meta">${QI[o.qiF].found}</div></div></div>`:''}
      ${o.stolen?`<p class="pts" style="font-size:15px;color:#e08a6f">${TX.t('icons.viewFight.15')}${o.stolen} ${TX.t('icons.viewFight.16')}</p>`:''}${o.del?`<p class="pts" style="font-size:15px">${o.del}</p>`:''}${o.zs?zsHtml(o.zs):''}${o.ks?ksHtml(o.ks):''}
      ${o.ins?o.ins.fail?`<p class="pts" style="font-size:15px;color:var(--blood,#d66)">«${o.ins.n}${TX.t('icons.viewFight.17')}</p>`:o.ins.next?`<p class="pts" style="font-size:15px">${TX.t('icons.viewFight.18')} ${o.ins.stage} ${TX.t('icons.viewFight.19')}${o.ins.h} ${TX.t('icons.viewFight.20')} ${esc(o.ins.next)}.</p>`
        :`<div class="panel" style="border-color:var(--brass);margin:8px 0"><div class="lbl">${TX.t('icons.viewFight.21')}${o.ins.n}»</div><div class="irw">${[...o.ins.rw.items,o.ins.rw.set].filter(Boolean).map(id=>{const it=ITEMS[id];return `<div class="loot ${it.set?'setdrop':''}">${icon(it)}<div style="text-align:left;min-width:0"><div class="lbl">${it.set?'Сет «'+SETS[it.set].n+'»':RAR_N[it.rar||0]}</div>${iname(it)}<div class="item-meta">${bonusText(it)}</div></div></div>`;}).join('')}</div>
          <p class="coin" style="margin:0">+${o.ins.rw.gold} ${TX.t('icons.viewFight.22')}${o.ins.rw.mat?TX.t('icons.viewFight.23', [o.ins.rw.mat]):''}</p></div>`:''}
      ${o.trialLost?`<p class="muted">${TX.t('icons.viewFight.24')}</p>`:''}
      ${o.matDrop?`<div class="loot">${ic3Of({base:TX.t('icons.viewFight.base')})?ic3Span(ic3Of({base:TX.t('icons.viewFight.base.2')}),'r0'):''}<div style="text-align:left"><div class="lbl">${TX.t('icons.viewFight.25')}</div><b>${TX.t('icons.viewFight.26')}</b><div class="item-meta">${p.metK?TX.t('icons.viewFight.27')+p.mat:TX.t('icons.viewFight.28')}</div></div></div>`:''}
      ${o.setDrop?`<div class="loot setdrop">${icon(ITEMS[o.setDrop])}<div style="text-align:left"><div class="lbl">${TX.t('icons.viewFight.29')}${SETS[ITEMS[o.setDrop].set].n}»</div>${iname(ITEMS[o.setDrop])}<div class="item-meta">${bonusText(ITEMS[o.setDrop])}</div></div></div>`:''}
      ${o.loot?(F.chestOpen===true&&!F.chestShow?`<div class="loot rar-bg${ITEMS[o.loot].rar||0}">${lootCardIn(o)}</div>`
        :`<div class="cstage cl r${ITEMS[o.loot].rar||0}"><div class="chest closed ${F.chestOpen==='shake'?'charging':''}">${CHEST}<i class="leak"></i></div></div>${F.chestOpen==='shake'?'<p class="muted" style="text-align:center">…</p>':'<button class="btn main chgo2" data-act="chest">Відкрити скриню</button>'}`):''}
      ${o.ups?`<p class="pts">${TX.t('icons.viewFight.30')} ${p.lvl}! +${o.ups*3} ${TX.t('icons.viewFight.31')}</p>`:''}
      ${(o.zs&&o.zs.next)||(o.ins&&o.ins.next)||(o.ks&&o.ks.next)?`<div class="row" style="gap:8px;justify-content:center"><button class="btn main" data-act="fnext">${TX.t('icons.viewFight.32')} ${esc((o.zs&&o.zs.next)||(o.ks&&o.ks.next)||o.ins.next)}</button><button class="btn" data-act="leave">${TX.t('icons.viewFight.33')}</button></div>`:'<button class="btn main" data-act="leave">До міста</button>'}</div>`;
  }else{
    const cost=k=>mvCost(k),MV=(p.moves||[]).filter(k=>MOVES[k]);
    center=`<div class="panel" style="display:flex;flex-direction:column;gap:14px">
      <div class="row"><h3 class="grow">${TX.t('icons.viewFight.34')} ${F.round+1}</h3><span class="spd" title="Швидкість анімації бою">${[[1,SPD_IC[0],TX.t('icons.viewFight.42')],[2,SPD_IC[1],TX.t('icons.viewFight.43')],[3,SPD_IC[2],TX.t('icons.viewFight.44')]].map(([v,t,h])=>`<button class="chip ${spd()===v?'on':''}" data-act="speed" data-k="${v}" title="${h}" aria-label="${h}">${t}</button>`).join('')}</span><span class="chances" style="gap:14px"><span>${TX.t('icons.viewFight.35')} <b class="num">${critCh(P,E)}%</b></span><span>${TX.t('icons.viewFight.36')} <b class="num">${dodgeCh(P,E)}%</b></span></span></div>
      ${F.hint?`<div class="hint"><span class="lbl">${TX.t('icons.viewFight.45')}</span><span>${esc(TX.display(e.name))} ${F.hint.txt}${(e.boss||e.story)?' <span class="muted">(може бути фінт)</span>':''}</span></div>`:''}
      <div class="zgrid">
        <span class="lbl zh">${TX.t('icons.viewFight.37')}</span><span></span><span class="lbl zh">${TX.t('icons.viewFight.38')}</span>
        ${Z.map((z,i)=>{const pb=s.blk==null?[]:((s.move==='guard'||s.move==='slab'||F.slab>0)?[s.blk,(s.blk+1)%5,(s.blk+2)%5]:[s.blk,(s.blk+1)%5]);
          const pa=s.atk==null||s.potion?[]:(s.move==='power'?[s.atk,(s.atk+1)%5]:[s.atk]);
          return `<button class="zb atk ${pa.includes(i)?'on':''}" data-act="atk" data-i="${i}" aria-label="Удар: ${z}">${ICO_ATK}</button>
          <span class="zpart" title="${z}">${zoneIcon(i)}<small class="zn">${z.toLowerCase()}</small></span>
          <button class="zb blk ${pb.includes(i)?'on':''} ${s.blk===i?'start':''}" data-act="blk" data-i="${i}" aria-label="Блок: ${z} ${TX.t('icons.viewFight.46')} ${Z[(i+1)%5]}">${ICO_BLK}</button>`;}).join('')}
      </div>
      <div><div class="row" style="gap:8px;margin-bottom:6px"><span class="lbl grow">${TX.t('icons.viewFight.39')}</span><span class="num">${F.rage} / 100</span></div>
        <div class="pips">${Array.from({length:10},(_,k)=>`<i class="${F.rage>=(k+1)*10?'full':''}"></i>`).join('')}</div>
        <div class="moves">${MV.length?'':'<span class="muted">Прийомів ще нема</span>'}${MV.map(k=>[k,MOVES[k]]).map(([k,m])=>`<button class="mv ${s.move===k?'on':''}" data-act="move" data-k="${k}" ${F.rage<cost(k)?'disabled':''} title="${m.d}"><b>${m.n}</b><kbd>${cost(k)} ${TX.t('icons.viewFight.47')}</kbd></button>`).join('')}</div></div>
      <div class="row actrow"><button class="btn main grow" data-act="go">${TX.t('icons.viewFight.40')}</button>
        <button class="btn ${s.potion?'on':''}" data-act="drink" ${p.potions&&!F.potCd?'':'disabled'} ${F.potCd?'title="Щойно пив. Дай організму раунд"':''} style="${s.potion?'border-color:var(--heal);color:var(--heal)':''}">${F.potCd?TX.t('icons.viewFight.48'):TX.t('icons.viewFight.49', [p.potions])}</button>
        <button class="btn danger sm" data-act="flee">${TX.t('icons.viewFight.41')}</button></div>
    </div>`;
  }
  return `<div class="stagewrap" id="stageHost" data-act="skipanim" title="Торкнись, щоб пропустити анімацію"></div><div class="fight">
    ${fighter('fp',p,P,p.hp,figure('p',{atk:[],blk:pBlk}),'figP')}
    <div class="fc" style="display:flex;flex-direction:column;gap:16px">${center}
      <div class="panel"><div class="lbl" style="margin-bottom:8px">${TX.t('icons.viewFight.50')}</div><div class="log">${F.log.length?F.log.map(r=>`<div class="r"><b class="rn">${TX.t('icons.viewFight.51')} ${r.n}</b>${r.lines.map(l=>`<p>${l}</p>`).join('')}</div>`).join(''):'<p class="muted">Обери зону удару й пару зон для блоку, потім тисни «Удар!».</p>'}</div></div>
    </div>
    ${fighter('fe',e,E,e.hp,figure('e',{atk:s.atk!=null&&!s.potion?[s.atk]:[],blk:[]}),'figE')}
  </div>`;
}

