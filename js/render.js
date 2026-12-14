// ---------- Рендер ----------
function syncWorld(){if(!p)return;const h=p.q.flags.horvat,N=DIST.negry;
  if(h&&h!=='joined'&&h!=='stayed'){N.host='Дикій';N.tav='Наливайка на вокзалі';}else{N.host='Зюзік';N.tav='Наливайка на вокзалі';}}
const EGGS=7;const RENAME_COST=()=>50*p.lvl;
function egg(k,t,txt,rw){if(!p||(p.eggs=p.eggs||[]).includes(k))return false;p.eggs.push(k);(p.eggT=p.eggT||{})[k]=[t,txt];if(rw)giveRw(rw);state.egg={t,txt,rw:rw?rwText(rw):'',n:p.eggs.length};save();return true;}
const EGG_T={map:'Привіт зі Здолбунова',dice:'Зміїні очі',klima:'Учень Сєрьоги',loser:'Чарка для хоробрості',name:'Знайоме ім’я',cowboy:'Ковбой Равновєсія',coliad:'Засіяно'};
const EGG_D={
  map:'Сім разів тицьнув у назву міста',
  dice:'Викинув дві одиниці в кості в барі',
  klima:'Десять разів поспіль цілив у голову',
  loser:'П’ять поразок поспіль',
  name:'В імені героя є знайоме ім’я',
  cowboy:'Вдягнув Кожанку Равновєсія з Ковбойськими сапогами',
  coliad:'Переміг Колядника'
};
function viewEggs(){
  const got=p.eggs||[],T=p.eggT||{};
  const li=got.map(k=>`<li><b>${esc(T[k]?.[0]||EGG_T[k]||k)}</b>${EGG_D[k]?`<small class="muted">${esc(EGG_D[k])}</small>`:''}</li>`).join('')+'<li class="egg-x">???</li>'.repeat(Math.max(0,EGGS-got.length));
  return `<div class="modal" role="dialog" aria-label="Великодки"><div class="panel egg pop" style="max-width:520px;width:100%;max-height:85vh;overflow:auto;display:flex;flex-direction:column;gap:10px">
  <div class="lbl">🥚 Великодки ${got.length} з ${EGGS}</div><ol class="egg-l">${li}</ol><button class="btn main" data-act="eggsx" style="align-self:flex-start">Закрити</button></div></div>`;}
function viewEgg(){const E=state.egg;return `<div class="modal" role="dialog" aria-label="Великодка"><div class="panel egg pop" style="max-width:480px;width:100%;display:flex;flex-direction:column;gap:10px">
  <div class="lbl">🥚 Великодка ${E.n} з ${EGGS}</div><h2>${E.t}</h2><p class="say">${E.txt}</p>${E.rw?`<p class="coin">${E.rw}</p>`:''}<button class="btn main" data-act="eggok" style="align-self:flex-start">Ха</button></div></div>`;}
const NAME_EGG={'тоха':['Двійник','Сєрий примружується: «Тоха? Ти ж пропав… А, ні, ти інший Тоха. У Здолбунові їх як собак. Тримай, за ім’я».',{potions:2}],
  'бос':['Самозванець','Десь у лікарні Бос чхає. Едік шепоче: «Ти б з таким ім’ям обережніше на Базарі». І на всяк випадок дає тобі знижку… грошима.',{gold:150}],
  'хорват':['Ти шо, знаєш?','Зюзік натягує каптур і довго дивиться на тебе. «Цікаве ім’я. Дуже цікаве». На рахунок падає переказ без підпису.',{gold:300}],
  'зюзік':['Другий Зюзік','У Нєграх два Зюзіки — то вже перебор. Справжній надсилає тобі флешку з написом «не відкривати». Ти, звісно, відкриваєш: там мем з котом.',{xp:100}],
  'некроз':['Сію-сію','Десь у Рівному реве Харлєй. «Хто тут моє ім’я посіяв?» Тобі в кишеню насипали зерна. Ну, хоч не таблеток.',{potions:3}]};
function checkEggs(){if(!p||state.egg||state.scene||state.travel||!p.cls)return;const nm=p.name.toLowerCase();for(const k in NAME_EGG)if(nm.includes(k)){const E=NAME_EGG[k];if(egg('name',E[0],E[1],E[2]))return;}
  if(p.equip.armor&&ITEMS[p.equip.armor]&&ITEMS[p.equip.armor].name==='Кожанка Равновєсія'&&p.equip.boots&&ITEMS[p.equip.boots]&&ITEMS[p.equip.boots].name==='Ковбойські сапогі')
    egg('cowboy','Ковбой Равновєсія','Кожанка і сапогі разом. Десь грає губна гармошка, вітер котить перекотиполе через Базар. Поки вони обоє на тобі: +3% ухилу і +3% криту.');}
function render(){applySetGrades(p&&p.sg);if(p)document.documentElement.className=document.documentElement.className.replace(/\btod-\w+/g,'').trim()+' tod-'+todK();syncWorld();if(state.sel)setTimeout(placePop,0);
  const a=$('app');document.body.classList.add('nohov');
  if(state.screen==='create')a.innerHTML=viewCreate();
  else if(state.screen==='fight'){a.innerHTML=viewHeader(true)+viewFight()+chestOverlay();Stage.attach($('stageHost'));fitStage();}
  else{if(!state.scene&&p.kia&&p.kia.cq)kiaPlay();if(!state.scene&&!p.q.msg&&sceneAct()>(p.seenAct||0))state.scene={act:sceneAct(),i:0};
    checkEggs();a.innerHTML=viewHeader(false)+viewTabs()+`<div class="citybody">${(MBAR='',viewCity())}</div>`+MBAR+(state.travel?viewTravel():state.scene?viewScene():'')+(!p.cls&&!state.scene&&!state.travel?viewClassModal():'')+(p.cls&&!state.scene&&!state.travel&&!p.q.msg?viewGrowModal():'')+(state.egg&&!state.scene&&!state.travel?viewEgg():'')+(state.eggs&&!state.egg&&!state.scene&&!state.travel?viewEggs():'');if($('doll'))ensureLoop();if(state.scene){fitComic();state.scene.sh=1;}}
}
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2600);}

function viewCreate(){
  return `<div class="create">
  <div class="chead"><div><div class="lbl">Нова легенда</div><h1>Битва за Здолбунів</h1>
    <p class="say">Пів року тому твій брат Тоха поліз у підпільні бої Здолбунова і зник. Знайти його можна тільки там, де він пропав.</p></div>
    ${typeof cloudPanel==='function'?cloudPanel():''}</div>
  <div class="crgrid">
   <div class="panel cr-a"><h2>Боєць</h2>
    <label class="lbl" for="nm">Ім’я</label>
    <input id="nm" maxlength="20" placeholder="Напр. Вадим Сокира" value="${esc(draft.name)}">
    <div class="lbl">Хто ти</div>${sexPick(draft.fem,'dsex')}
    <div class="lbl">Обличчя</div>${ptPick(draft.pt||0,'dpt',draft.fem)}</div>
   <div class="panel cr-b"><h2>Хто ти по життю?</h2>${clsPick(draft.cls,'dcls',draft.fem)}</div>
   <div class="panel cr-c"><div class="row"><h2 class="grow">Розподіли очки</h2><span class="pts">Вільних: ${draft.free}</span></div>
    <div class="crst">${Object.keys(STATS).map(k=>`<div class="statline"><div><div>${STATS[k]}</div><div class="desc">${STAT_DESC[k]}</div></div>
      <button class="btn sm" data-act="cdec" data-k="${k}" ${draft.base[k]<=3?'disabled':''} aria-label="Зменшити">−</button>
      <div class="row" style="gap:8px"><b class="num" style="min-width:24px;text-align:center">${draft.base[k]}</b>
      <button class="btn sm" data-act="cinc" data-k="${k}" ${draft.free<=0?'disabled':''} aria-label="Збільшити">+</button></div></div>`).join('')}</div></div>
  </div>
  <button class="btn main cgo" data-act="create">Вийти на арену</button>
  </div>`;
}

function viewHeader(inFight){
  const d=derive(p);const need=xpNeed(p.lvl);
  const bar=(cls,w,l,v,id,idf,t)=>`<div class="bar hbar ${cls}"${t?` title="${t}"`:''}><i${idf?` id="${idf}"`:''} style="width:${clamp(w,0,100)}%"></i><span class="hl">${l}</span><span class="hv num"${id?` id="${id}"`:''}>${v}</span></div>`;
  return `<div class="hdr ${inFight?'infight':''}">
    <div class="who"><div class="whotop"><b>${esc(p.name)}</b><span class="lvlb" title="Рівень ${p.lvl}">${p.lvl}</span></div>
      <span class="lbl crow">${p.cls?clsTag(p.cls,p.cls,1,p.fem)+' ':''}<span class="wloc">${dist().n}</span></span>
      <span class="clock"><span class="ctime">${clockTxt()}</span>${inFight?'':'<span class="cbtns"> <button class="btn sm" data-act="wait">Перечекати</button> <button class="btn sm thbtn" data-act="theme" title="Світла чи темна тема">'+(document.documentElement.dataset.th==='dark'?'☀':'☾')+'</button></span>'}</span></div>
    <div class="bars">
      ${bar('hp',p.hp/d.maxHp*100,'Здоров’я',`${Math.floor(p.hp)} / ${d.maxHp}`,'hpText','hpFill')}
      ${bar('xp',p.xp/need*100,'Досвід',`${p.xp} / ${need}`)}
      ${bar('tired',p.tired||0,'Втома',`${TIRED_W[tiredPen()]} · ${Math.round(p.tired||0)}%`,'','',TIRED_W[tiredPen()])}
    </div>
    <div class="mtop"><b class="mnm">${esc(p.name)}</b><span class="lvlb">${p.lvl}</span>${p.cls?clsTag(p.cls,p.cls,1,p.fem):''}<span class="mres"><b class="coin">${p.gold}</b> грн · <b>${p.potions}</b> апт · <b>${p.wins}/${p.losses}</b></span></div>
    ${inFight?'':`<div class="mfoot"><span class="mloc">${dist().n} · ${clockTxt()}</span><span class="cbtns"><button class="btn sm" data-act="wait">Перечекати</button><button class="btn sm thbtn" data-act="theme" title="Світла чи темна тема">${document.documentElement.dataset.th==='dark'?'☀':'☾'}</button></span></div>`}
    <div class="hstats"><div class="hs"><small>Гривні</small><b class="coin">${p.gold}</b></div><div class="hs"><small>Аптечки</small><b class="num">${p.potions}</b></div><div class="hs"><small>Бої</small><b class="num">${p.wins}/${p.losses}</b></div></div>
  </div>`;
}
function flagsPanel(){const f=p.q.flags,a=Object.keys(FLAG_TXT).filter(k=>f[k]&&FLAG_TXT[k][f[k]]).map(k=>FLAG_TXT[k][f[k]]);if(!a.length)return '';
  return `<details class="panel flags" style="margin-top:12px;max-width:720px"><summary class="lbl">Твої рішення (${a.length})</summary><ul>${a.map(t=>`<li>${t}</li>`).join('')}</ul></details>`;}
const NPC_TALK={'Старий боксер':['колись ходив у зал Блата','Блата нема, а бити ще є кого. Шо треба?'],'Сєрий':['бармен «Бандерштабу»','О, заходь. Пиво потім, спочатку справа.'],'Блат':['тренер з Центру','Стійку тримай. Руки вище. Шо, поговорить прийшов?'],
 'Едік':['букмекер з Базару','Тсс. Маю для тебе одну ставочку.'],get 'Юра'(){return ['Едіків брат, тримає його ларьок',zhoraBeat()?'Тільки не по морді, я ще з минулого разу не відійшов. Шо треба?':'Ти здав мого брата. Ще поговоримо, і не тут.'];},'Назарчік':['бармен «Мальви»','Посьолок слабких не любить. А ти ніби нічо.'],
 'Дикій':['наливайка на вокзалі','В Нєграх просто так не балакають. Шо треба?'],'Ірина':['сусідка з п’ятого під’їзду','Ой, синочку, добре, шо ти тут. Поможеш?'],
 'Людка':['своя людина на Базарі','Ти мене не бачив. Але раз уже бачиш — є діло.'],'Тамара':['чебуречна на Базарі','Чебурек хочеш? Тоді поможи спочатку.'],
 'Вадя':['гаражі на Посьолку','Здоров. Руки в мазуті, тож не обіймаємось.'],'Алла':['продає сємки на Базарчіку','Ой, який хлопчик гарний. Сємок насипати?'],
 'Захар':['дід-рибак з Богдашева','Тихо, клює… Ну, кажи, чого прийшов.'],'Миколайович':['сторож на ЦШК','На складі все порахов… майже все. Слухай сюди.'],
 'Свєтка':['заправка на переїзді','Заправлятись будеш? Ні? Тоді хоч вислухай.'],'Ромічь':['запчастини на переїзді','Все є, шо хочеш. Але спершу поможи мені.'],
 'Зюзік':['айтішник з Нєгрів','А, це ти. Сідай, тільки на дроти не наступи.'],'Тарас':['Нова пошта, відділення №1','Без черги? Ну добре, тобі можна. Слухай…'],
 'Вєталь':['лавка біля гаражів','…О. Привіт. Можна тебе на хвилинку?'],'Вада':['айтішник з Посьолку','Пінг є, ти тут. Маю для тебе задачу.'],
 'Джаст':['басист «Цельсію»','Здолбунівський? Ну, подивимось, шо ти за фрукт.'],'Анатоліч':['технік з Епіцентру','Ctrl+Z на цей район вже не працює. Поможеш?'],
 'Палич':['майстер з Рівнегазу','Газ я перекрив, а діло лишилось. Підходь, хлопче.']};
const npcTalk=w=>{const k=Object.keys(NPC_TALK).find(x=>w.includes(x));return k?NPC_TALK[k]:['місцевий','Шо, по ділу?'];};
function merchFace(M,cls,size){if(M.rpt!=null)return rptImg(M.rpt,cls);const q=ptKey(M.who);return q?ptImg(q,cls):sprBox(M.look,size);}
function npcFace(w,big){if(/Старий боксер/.test(w))return rptImg(EV_PT.veteran,big?'qpt npbig':'qpt');const q=ptKey(w);if(q)return ptImg(q,big?'qpt npbig':'qpt');const k=Object.keys(NPC_LOOK).find(x=>w.includes(x));return sprBox(k?NPC_LOOK[k]:{spr:'gop',filter:'none'},big?96:72);}
const SAB_HOME={'Назарчік':'posyolok','Едік':'bazar','Юра':'bazar','Старий боксер':'center','Сєрий':'center','Блат':'center','Зюзік':'negry','Дикій':'negry'};
function sabOffer(w,here){const Z=sabSt(),S=SAB[Z.i];return S&&S.who===w&&SAB_HOME[w]===here&&p.lvl>=S.lvl&&(!S.when||S.when===curPeriod())?S:null;}
function npcState(w,here){{const S=sabOffer(w,here);if(S&&sabSt().heard!==S.id)return 'new';}const qs=SIDE.filter(s=>s.who===w&&s.loc===here);
  if(qs.some(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl&&qDone(s)))return 'ready';
  if(qs.some(s=>!p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl))return 'new';
  if(qs.some(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)))return 'wip';return '';}
const talResetCost=()=>40*p.lvl;
const NPC_IDLE={'Сєрий':'О, заходь. Пиво налити?','Едік':'Тсс. Ставок поки нема, але вуха в мене відкриті.','Людка':'Ти мене не бачив. І я тебе теж.','Вада':'Пінг є, ти тут. Поки все стабільно.','Палич':'Газ я перекрив. Поки шо тихо.'};
function viewNpc(w,here){const [role,hi]=npcTalk(w),qs=SIDE.filter(s=>s.who===w&&s.loc===here);
  const ready=qs.filter(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl&&qDone(s)),
    wip=qs.filter(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&!ready.includes(s)),
    open=qs.filter(s=>!p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl),
    lock=qs.filter(s=>!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)&&p.lvl<s.lvl).sort((a,b)=>a.lvl-b.lvl)[0];
  let b='';const SO=sabOffer(w,here),Zs=sabSt();
  if(SO&&Zs.heard!==SO.id)b+=`<div class="dline"><p class="say">«${SO.intro}»</p><div class="opts"><button class="btn main" data-act="sabok">Розберуся</button><button class="btn" data-act="npc" data-k="">Не зараз</button></div></div>`;
  else if(SO)b+=`<div class="dline"><p class="say">«Ну шо, як там те діло? ${DIST[SO.loc].n}, ${SO.place}. Я на тебе розраховую.»</p></div>`;
  if(/Блат/.test(w)&&p.talents.length)b+=`<div class="dline"><p class="say">«Шо, не так прокачався? Можу переучити. Тільки не задарма.»</p><div class="opts"><button class="btn" data-act="talreset" ${p.gold<talResetCost()?'disabled':''}>Перебрати таланти за ${talResetCost()} грн</button></div></div>`;
  ready.forEach(s=>{b+=`<div class="dline"><p class="say">«Ну шо, як там «${s.title}»? О, бачу, зроблено. Тримай, як домовлялись.»</p>
    <div class="opts"><button class="btn main" data-act="claim" data-k="${s.id}">Забрати: ${rwText(s.rw)}</button></div></div>`;});
  wip.forEach(s=>{const pr=p.lvl>=s.lvl?qProg(s):0,n=qNeed(s);b+=`<div class="dline"><p class="say">«${s.goal.t==='visit'?`Ти ще тут? Тебе вже чекають у районі «${DIST[s.goal.to].n}».`:s.goal.t==='fetch'?`Ну шо, знайшов «${QI[s.goal.k].n}»? Розпитай людей, хтось та й знає.`:'Ну як, просувається? Я почекаю.'}»</p>
    <div class="item-meta">${s.title} · ${goalText(s.goal)} · <span class="num">${pr}/${n}</span></div></div>`;});
  open.forEach(s=>{b+=`<div class="dline"><p class="say">«${s.d}»</p><div class="item-meta">${s.title} · ${goalText(s.goal)} · ${rwText(s.rw)}</div>
    <div class="opts"><button class="btn main" data-act="take" data-k="${s.id}">Добре, берусь</button><button class="btn" data-act="npc" data-k="">Не зараз</button></div></div>`;});
  if(!b)b=`<div class="dline"><p class="say">«${qs.length&&qs.every(s=>p.q.done.includes(s.id))?'Ти й так мені багато поміг. Заходь, як будеш поруч.':lock?'Поки роботи для тебе нема. Підкачайся трохи, тоді шось підкину.':'Поки роботи нема. Заходь пізніше.'}»</p></div>`;
  return `<div class="panel pop" style="margin-top:16px"><div class="dlg">${npcFace(w,1)}<div class="grow" style="min-width:0"><div class="row"><div class="grow"><h2 style="margin:0">${esc(w)}</h2><div class="muted">${role}</div></div>
    <button class="btn sm" data-act="npc" data-k="">Відійти</button></div><p class="say hi">«${!ready.length&&!wip.length&&!open.length&&!SO&&NPC_IDLE[w]||hi}»</p>${b}</div></div></div>`;}
function doneLine(m){const h=[...m.id].reduce((a,c)=>a+c.charCodeAt(0),0);
  if(m.who==='Ти')return {self:1,t:['Ось ти й тут. Лишилось підбити підсумки.','Зроблено. Тепер можна видихнути й подумати, шо далі.'][h%2]};
  const L=m.goal.t==='story'?['Бачив я той бій. Ну, розказуй, як було.','Живий? Ну, значить, твоя взяла. Розказуй.','Кажуть, ти його поклав. Правда?']
    :m.goal.t==='go'||m.goal.t==='visit'?['Дійшов? Ну, розказуй, шо там.','О, вже на місці? Швидко ти.']
    :['Ну як там? Впорався?','О, вже? Швидко ти. Розказуй.','Бачу по очах, шо зроблено. Ну?','Ну шо, є новини?'];
  return {t:L[h%L.length]};}
const LOCK_SAY=['Ти взагалі звідки? Тебе тут ще ніхто не знає. Приходь, як на районі про тебе почують.','Не зараз. Підкачайся трохи, тоді й поговоримо.','Рано тобі ще в такі діла лізти. Помахайся на районі, тоді приходь.','Я з ким попало не балакаю. Зроби собі ім’я, тоді й поговоримо.'];
function viewStory(){
  let h='';
  if(p.q.msg){const m=p.q.msg;
    return `<div class="panel pop" style="display:flex;flex-direction:column;gap:12px"><div class="lbl">${m.lbl?esc(m.lbl):'Завершено: '+esc(m.title)}</div>
      ${m.text?`<p class="say">${m.text}</p>`:''}${m.rw?`<p class="coin">${m.rw}</p>`:''}<button class="btn main" data-act="msgok" style="align-self:flex-start">Далі</button></div>`;}
  const m=curMain();
  if(!m){h+=`<div class="actban">${actImg(9)}<span class="acap">Епілог</span><div class="actt"><h2>Нова легенда Здолбунова</h2></div></div>${kiaPanel()}
    <div class="panel pop" style="display:flex;flex-direction:column;gap:10px"><p class="say">Сюжет пройдено. Але підвали кличуть.</p>
    <button class="btn sm" data-act="replayend" style="align-self:flex-start">Переглянути фінал ще раз</button></div>
    <details class="panel flags" style="margin-top:12px;max-width:720px"><summary class="lbl">Чим усе скінчилось</summary>${endingText().map(t=>`<p class="say">${t}</p>`).join('')}</details>${flagsPanel()}`;}
  else{
    h+=`<div class="actban">${actImg(m.act)}<b class="actno" aria-hidden="true">${m.act}</b><span class="acap">Дія ${m.act}</span><div class="actt"><h2>${ACTS[m.act]}</h2></div></div>`;
    h+=`<div class="panel pop quest"><div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(m.who)}
      <div class="grow"><div class="lbl">${esc(m.who)}</div>${p.lvl<m.lvl?`<p class="say">«${LOCK_SAY[[...m.id].reduce((a,c)=>a+c.charCodeAt(0),0)%LOCK_SAY.length]}»</p>`:`<h3 style="font-size:20px;margin:2px 0 6px">${m.title}</h3>${m.goal.t!=='choice'&&p.lvl>=m.lvl&&qDone(m)?(d=>d.self?`<p class="say">${d.t}</p>`:`<p class="say">«${d.t}»</p>`)(doneLine(m)):`<p class="say">${tx(m.intro)}</p>`}`}</div></div>`;
    if(p.lvl<m.lvl)h+=`<p class="lockmsg">Потрібен рівень ${m.lvl}. Набирайся досвіду на махачі.</p>`;
    else if(m.goal.t==='choice')h+=`<div class="chs">${m.choices.map((c,i)=>c.if&&!c.if(p.q.flags)?'':`<div class="ch"><button class="btn" data-act="choose" data-i="${i}" ${c.cost&&p.gold<c.cost?'disabled':''}>${c.label}</button></div>`).join('')}</div>`;
    else if(qDone(m))h+=`<div class="row"><span class="muted grow">Нагорода: ${rwText(m.rw)}</span><button class="btn main" data-act="claim" data-k="${m.id}">Завершити завдання</button></div>`;
    else{const pr=qProg(m),n=qNeed(m);
      h+=`<div><div class="row" style="gap:8px;margin-bottom:6px"><span class="grow">${goalText(m.goal)}</span>${m.goal.t!=='story'?`<span class="num">${pr} / ${n}</span>`:''}</div>
        ${m.goal.t!=='story'?`<div class="bar xp"><i style="width:${pr/n*100}%"></i></div>`:''}</div>
        <div class="row"><span class="muted grow">Нагорода: ${rwText(m.rw)}</span>
        ${qDone(m)?`<button class="btn main" data-act="claim" data-k="${m.id}">Завершити завдання</button>`:m.goal.t==='story'?`<button class="btn main" data-act="sfight">До бою: ${esc(qFoe(m).name)}, рів. ${m.act>=4?Math.max(qFoe(m).lvl,p.lvl):qFoe(m).lvl}${m.foes&&m.foes().length>1?` · бій ${qFi(m)+1} з ${m.foes().length}`:''}</button>${storyTip(m)}`:''}</div>`;}
    h+='</div>';}
  const here=p.loc||'center',look=w=>{const q=ptKey(w);if(q)return ptImg(q,'mqpt');const k=Object.keys(NPC_LOOK).find(x=>w.includes(x));return sprBox(k?NPC_LOOK[k]:{spr:'gop',filter:'none'},44);};
  const mine=SIDE.filter(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id));
  const elsewhere=Object.keys(DIST).filter(d=>d!==here).map(d=>[d,SIDE.filter(s=>s.loc===d&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length]).filter(x=>x[1]);
  const folk=[...new Set(SIDE.filter(s=>s.loc===here).map(s=>s.who))];
  if(state.npc&&!folk.includes(state.npc))state.npc=null;
  if(state.npc)h+=viewNpc(state.npc,here);
  else h+=`<div class="panel" style="margin-top:16px"><div class="row" style="margin-bottom:8px"><h2 class="grow">Хто тут є: ${DIST[here].n}</h2><span class="muted">виконано ${p.q.done.length} з ${SIDE.length}</span></div>
    ${folk.length?`<div class="npcs">${folk.map(w=>{const st=npcState(w,here),[role]=npcTalk(w);return `<button class="npc ${st?'':'dim'}" data-act="npc" data-k="${esc(w)}">${npcFace(w)}<b>${esc(w)}</b><small>${role}</small>${st==='new'?'<i class="mk">!</i>':st==='ready'?'<i class="mk ok">✓</i>':st==='wip'?'<i class="mk wip">…</i>':''}</button>`;}).join('')}</div>`:'<p class="muted">Тут ніхто не шукає помічника.</p>'}
    ${elsewhere.length?`<p class="help" style="margin:10px 0 0">Ще роботу пропонують: ${elsewhere.map(([d,n])=>`${DIST[d].n} (${n})`).join(', ')}.</p>`:''}</div>`;
  const Zs=sabSt(),SS=SAB[Zs.i],sabOn=SS&&Zs.heard===SS.id&&p.lvl>=SS.lvl,sabLead=SS&&!sabOn&&SS.hook&&p.lvl>=SS.lvl&&Zs.i>0;
  if(mine.length||sabOn||sabLead)h+=`<div class="panel" style="margin-top:16px"><h2 style="margin-bottom:4px">Мої завдання</h2>
    ${sabOn?`<div class="item qrow"><div class="irow">${look(SS.who)}<div style="min-width:0"><div class="item-name">${SS.title} <span class="muted">· ${SS.who}</span></div><div class="item-meta">${DIST[SS.loc].n}, ${SS.place}${SS.foes.length>1?` · бій ${Zs.f+1} з ${SS.foes.length}`:''}</div></div></div>${p.loc===SS.loc?`<button class="btn sm main" data-act="zfight">До бою</button>`:'<span></span>'}</div>`:''}
    ${sabLead?`<div class="item qrow"><div class="irow">${look(SS.who)}<div style="min-width:0"><div class="item-name">Зачіпка <span class="muted">· чужі в місті</span></div><div class="item-meta">${SS.hook}</div></div></div><span></span></div>`:''}
    ${mine.map(s=>{const on=p.lvl>=s.lvl,pr=on?qProg(s):0,n=qNeed(s),dn=on&&qDone(s),ok=dn&&s.loc===here;
      return `<div class="item qrow"><div class="irow">${look(s.who)}<div style="min-width:0"><div class="item-name">${s.title} <span class="muted">· ${s.who}, ${DIST[s.loc].n}</span></div>
        <div class="item-meta">${goalText(s.goal)} · <span class="num">${pr}/${n}</span> · ${rwText(s.rw)}</div>
        ${dn&&!ok?`<div class="qd" style="color:var(--brass)">Готово. Здати: ${s.who} (${DIST[s.loc].n})</div>`:''}</div></div>
        ${ok?`<button class="btn sm main" data-act="npc" data-k="${esc(s.who)}">Здати</button>`:'<span></span>'}</div>`}).join('')}</div>`;
  return h;
}
// чутки, які гравець уже чув у барі: зберігаємо короткий хеш тексту
const rumH=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h.toString(36);};
function rumNew(){const r=rumorNow(p.loc,0);if(!r)return false;const h=rumH(r),H=p.rh||(p.rh=[]);
  if(state.tab==='tavern'){if(!H.includes(h)){H.push(h);if(H.length>300)H.splice(0,H.length-300);}return false;}return !H.includes(h);}
function viewTabs(){const claim=activeQuests().some(qReady)||kiaReady()||!!p.q.msg||(curMain()&&curMain().goal.t==='choice'&&p.lvl>=curMain().lvl);
  const t={map:'Мапа',story:'Завдання',arena:'Махач',char:'Персонаж',shop:'Крамниця',tavern:'Бар'};
  // наліпки на вкладках: що чекає на гравця
  const nNew=SIDE.filter(s=>s.loc===p.loc&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length,
    elseRdy=activeQuests().some(q=>q.loc&&q.loc!==p.loc&&qDone(q)),newIt=p.bag.some(id=>!(p.seen||[]).includes(id));
  // ✓ є що здати, ! щось нове, + є куди вкласти очки чи прийоми, ★ на махачі рідкісний суперник, … у барі нова чутка
  const rareOpp=(state.opps||[]).some(e=>e&&e.arch==='Рідкісний'),newRum=rumNew();
  const tb={map:[elseRdy&&['✓','rdy']],arena:[rareOpp&&['★','rare']],tavern:[newRum&&['…']],story:[claim&&['✓','rdy'],nNew&&['!']],char:[(p.free||p.talentPts)&&['+'],newIt&&['!']]};
  const m=curMain(),gk=m&&Object.keys(NPC_LOOK).find(x=>m.who.includes(x));
  const D=dist();const dot={map:elseRdy,arena:rareOpp,tavern:newRum,story:!!(claim||nNew),char:!!(p.free||p.talentPts||newIt)};
  const loc={map:[bgPath(D.bg),{spr:'gop',filter:'saturate(.6)'},`Ти: ${D.n}`],story:[m?BANNER[m.act]:BANNER[7],gk?NPC_LOOK[gk]:NPC_LOOK['Тоха'],m?ACTS[m.act]:'Епілог',m?m.who:'Тоха'],arena:[bgPath(D.rbg||D.bg),{spr:'gop5',filter:'none'},`${D.n} · ${D.ring}`],
    char:[BANNER[7],heroLook(),`Рівень ${p.lvl} · ${p.cls}`],shop:[SHOP_BG[p.loc]?bgPath(SHOP_BG[p.loc]):BGS[5],MERCH[D.merch[0]].look,`${D.merch.length} торговці`,MERCH[D.merch[0]].who],tavern:[TAV_BG[p.loc]?bgPath(TAV_BG[p.loc]):BGS[1],NPC_LOOK[D.host]||NPC_LOOK['Сєрий'],D.tav,D.host]};
  return `<nav class="hub" aria-label="Місто">${Object.entries(t).map(([k,v])=>`<button class="loc ${state.tab===k?'on':''}" data-act="tab" data-k="${k}" style="--bg:url(${loc[k][0]})">
    ${k==='char'?`<span class="locsp lpt">${heroPt('tpt')}</span>`:k==='shop'&&MERCH[D.merch[0]].rpt!=null?`<span class="locsp lpt">${rptImg(MERCH[D.merch[0]].rpt,'tpt')}</span>`:ptKey(loc[k][3])?`<span class="locsp lpt">${ptImg(ptKey(loc[k][3]),'tpt')}</span>`:''}${(b=>b.length?`<span class="tbdg">${b.map(([x,c])=>`<i class="${c||''}">${x}</i>`).join('')}</span>`:'')((tb[k]||[]).filter(Boolean))}<span class="loct"><b>${v}</b><small>${loc[k][2]}</small></span><span class="lsh">${NAVI[k]}<span>${k==='char'&&p.fem?'Героїня':NAVS[k]}</span>${dot[k]?'<i></i>':''}</span></button>`).join('')}</nav>`;}
const NAVS={map:'Мапа',story:'Завдання',arena:'Махач',char:'Герой',shop:'Крамниця',tavern:'Бар'};
const NAVI=(()=>{const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return {map:sv('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'),
  story:sv('<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h6M8 11h6"/>'),
  arena:sv('<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>'),
  char:sv('<circle cx="12" cy="7" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>'),
  shop:sv('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>'),
  tavern:sv('<path d="M5 8h11v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2M5 8a3 3 0 0 1 3-4c1 0 2 .5 2.5 1.2A3 3 0 0 1 16 8"/>')};})();
function viewCity(){return ({map:viewMap,story:viewStory,arena:viewArena,char:viewChar,shop:viewShop,tavern:viewTavern})[state.tab]();}

function stats4(s){return `<div class="stats4">${Object.keys(STATS).map(k=>`<div><small>${STAT_SH[k]}</small><span class="num">${s[k]}</span></div>`).join('')}</div>`}

function oppCard(e,i){const d=derive(e),P=derive(p);
  return `<div class="panel opp ${e.boss?'boss':''} ${e.drop?'rival':''}">
    <div class="row opph" style="flex-wrap:nowrap;align-items:flex-start">${faceOf(e,'qpt',64)}<div class="grow" style="min-width:0"><h3>${esc(e.name)}</h3><div class="crow">${clsTag(e.arch,clsOf(e),0,e.fem).replace('tag stip ','tag stip '+(e.boss?'b ':''))}</div><div class="muted olvl">Рівень ${e.lvl}</div><div class="muted oplace">${e.place?esc(e.place):'&nbsp;'}</div></div></div>
    ${stats4(d.s)}
    <div class="kv"><dt>Здоров’я</dt><dd class="num">${d.maxHp}</dd><dt>Удар</dt><dd class="num">${d.dmgMin}–${d.dmgMax}</dd>
      <dt>Твій шанс криту</dt><dd class="num">${critCh(P,d)}%</dd><dt>Твій шанс ухилу</dt><dd class="num">${dodgeCh(P,d)}%</dd></div>
    ${e.drop?`<p class="help" style="margin:0">Мандрівний суперник. Кажуть, у нього є щось цікаве.</p>`:''}${e.thief?`<p class="help" style="margin:0;color:var(--brass)">Хоче відібрати твою посилку. Поки не покладеш — не доставиш.</p>`:''}
    <button class="btn ${e.boss?'main':''}" data-act="attack" data-i="${i}">${e.boss?'Кинути виклик':'Напасти'}</button>
  </div>`;}
function arenaQuests(){const A=activeQuests().filter(q=>q.loc&&['win','crits','blocks'].includes(q.goal.t)&&!qDone(q));if(!A.length)return '';
  const here=A.filter(q=>!q.goal.at||q.goal.at===p.loc),away=A.filter(q=>q.goal.at&&q.goal.at!==p.loc);
  return `<div class="panel aq" style="margin-bottom:12px">${here.map(q=>`<div class="aql"><b>${q.title}</b> <span class="muted">· ${goalText(q.goal)}</span> <span class="num">${qProg(q)}/${qNeed(q)}</span>${q.goal.at?' <span class="tag cheap">ти тут</span>':''}</div>`).join('')}
    ${away.map(q=>`<div class="aql muted"><b>${q.title}</b> · бої рахуються лише в районі «${DIST[q.goal.at].n}». <button class="btn sm" data-act="tab" data-k="map">На мапу</button></div>`).join('')}</div>`;}
function viewArena(){
  if(!state.opps.length)rollOpps();
  const bOff=Math.max(dist().off,activeQuests().some(q=>q.goal&&q.goal.boss&&q.goal.higher&&(!q.goal.at||q.goal.at===p.loc)&&!qDone(q))?0:-9);
  if(!state.boss||state.boss.loc!==p.loc||state.boss.lvl!==p.lvl+bOff){{const U=state.oppFaces||new Set(state.opps.map(faceKey));state.boss=makeEnemy(p.lvl+bOff,true);for(let i=0;i<20&&U.has(faceKey(state.boss));i++)state.boss=makeEnemy(p.lvl+bOff,true);}state.boss.loc=p.loc;state.boss.place=pick(dist().places);}
  const low=p.hp<maxHp()*.3&&!p.inst;preloadFighters([...state.opps,state.boss]);
  return `<div class="row" style="margin-bottom:12px"><h2 class="grow">Суперники · ${dist().ring}</h2><button class="btn sm" data-act="reroll">Шукати інших</button></div>
  ${low?`<p class="panel" style="border-color:#6e2e27">Ти надто поранений для бою (потрібно щонайменше 30% здоров’я). Зачекай — рани гояться самі, або зайди в бар.</p>`:''}
  ${instPanel()}${leaguePanel()}${arenaQuests()}
  <div class="grid">${state.opps.map(oppCard).join('')}${oppCard(state.boss,'boss')}</div>
  ${p.lvl<4?`<p class="help" style="margin-top:16px"><b>Як битися:</b> у бою зліва від частини тіла обираєш, куди бити, справа — що прикрити, потім тиснеш «Удар!». Блок прикриває дві сусідні зони. Крит іноді пробиває блок. Суперники запам’ятовують твої звички.</p>`:''}`;
}

function alloc(){if(!state.alloc||state.alloc.who!==p.name)state.alloc={who:p.name,a:{str:0,agi:0,int:0,end:0}};return state.alloc.a;}
function bonusSummary(d){const dm=(setN('ash')>=2?18:0)+(setN('adidas')>=2?15:0),wall=Math.round((1-(hasT('wall')?.4:1)*(setN('guard')>=4?.4:1))*100);
  const row=(t,v)=>`<dt>${t}</dt><dd class="num">${v}</dd>`;
  const sets=Object.keys(SETS).map(k=>[k,setN(k)]).filter(x=>x[1]>=2);
  return `<h3 style="margin:16px 0 4px">Бонуси від речей, сетів і талантів</h3>
  <dl class="kv bsum">${row('Бонус до криту','+'+d.critB+'%')}${row('Крит проти рівного','≈'+sideCh(1,1,d.critB,75)+'%')}${row('Бонус до ухилу','+'+d.dodgeB+'%')}${row('Ухил проти рівного','≈'+sideCh(1,1,d.dodgeB,60)+'%')}${row('Вампіризм',d.vamp+'%','лікує частку завданої шкоди')}${row('Шипи',d.thorns+'%','повертає частку отриманої шкоди')}
  ${dm?row('Шкода','+'+dm+'%'):''}${row('Блок','2 зони з 5','≈40% випадкових ударів')}${wall?row('Удари крізь блок','−'+wall+'%'):''}${d.wc?row('Зброя',WC[d.wc].name,WC[d.wc].desc):''}
  ${p.cls?row('Клас',p.cls,PERK_P[p.cls].d):''}${(p.eggs||[]).length?row('Великодки',`<button class="btn sm" data-act="eggs">${p.eggs.length} з ${EGGS}</button>`):''}</dl>
  ${sets.length?`<div style="margin-top:8px">${sets.map(([k,n])=>`<div class="item-meta"><b class="rarS${sTier(k)}">${SETS[k].n}</b> ${n}/4: ${SETS[k].b2}${n>=4?'; '+SETS[k].b4:''}</div>`).join('')}</div>`:''}`;}
const SLOT_PH={weapon:'Битка з Базарчіка',helmet:'Бейс',armor:'Пусєр',belt:'Ремінь з Базарчіка',boots:'Берці від дядька',ring:'Печатка з монетки',charm:'Печатка з монетки'};
const tierCls=it=>it.set?'tS'+(it.st||1):'t'+(it.rar||0);
const scCls=it=>it&&it.set?' sc'+(it.st||1):'';
const charmKnown=()=>p&&(p.bag.some(id=>ITEMS[id]&&ITEMS[id].slot==='charm')||!!p.equip.charm);
const slotN=sl=>sl==='charm'?(charmKnown()?'Артефакт':'?'):SLOTS[sl];
function eqTile(sl){const it=p.equip[sl]&&ITEMS[p.equip[sl]],on=state.sel&&state.sel.t==='e'&&state.sel.k===sl;
  return `<div class="etile irow ${it?tierCls(it):'empty'} ${on?'on':''}" data-act="sel" data-k="e:${sl}" role="button" tabindex="0" aria-label="${slotN(sl)}">${it?icon(it):sl==='charm'?'<span class="eph eq">?</span>':(ic3Of({base:SLOT_PH[sl]})?ic3Span(ic3Of({base:SLOT_PH[sl]}),'eph'):'')}${sl==="charm"&&!it?"":`<span class="elbl">${slotN(sl)}</span>`}${it&&effQ(it)<1?'<i class="bpen">!</i>':''}${on?`<div class="epop" data-act="pop">${selDetail()}</div>`:''}</div>`;}
function deltaOf(it){const A=derive({...p,me:1}),B=derive({...p,me:1,equip:{...p.equip,[it.slot]:it.id}}),sum=a=>a.reduce((x,y)=>x+y,0);
  return {hp:B.maxHp-A.maxHp,dmg:(B.dmgMin+B.dmgMax-A.dmgMin-A.dmgMax)/2,arm:sum(B.arm)-sum(A.arm),crit:B.critB-A.critB,dodge:B.dodgeB-A.dodgeB,vamp:B.vamp-A.vamp,thorns:B.thorns-A.thorns,s:Object.fromEntries(Object.keys(STATS).map(k=>[k,B.s[k]-A.s[k]]))};}
function betterScore(it){if(p.equip[it.slot]===it.id)return 0;const D=deltaOf(it);return D.hp/6+D.dmg+D.arm*.6+(D.crit+D.dodge)*.5+(D.s.agi+D.s.int)*.8+D.vamp*.5+D.thorns*.2;}
function deltaText(it){const D=deltaOf(it),ch=[],add=(n,v,u)=>{v=Math.round(v);if(v)ch.push(`<span class="${v>0?'up':'dn'}">${n} ${v>0?'+':''}${v}${u||''}</span>`);};
  add('Здоров’я',D.hp);add('Шкода',D.dmg);add('Броня',D.arm);add('Крит',D.crit,'%');add('Ухил',D.dodge,'%');for(const k in STATS)add(STAT_SH[k],D.s[k]);add('Вампіризм',D.vamp,'%');add('Шипи',D.thorns,'%');
  return `<div class="delta"><span class="muted">Якщо вдягти:</span> ${ch.length?ch.join(''):'<span class="muted">без змін</span>'}</div>`;}
function selDetail(){const S=state.sel;if(!S)return '';let it,act='';if(S.t==='p'||S.t==='q')return patchPick();
  if(S.t==='e'){it=p.equip[S.k]&&ITEMS[p.equip[S.k]];if(!it)return `<p class="help" style="margin:8px 0 0;text-align:center">${S.k==='charm'?'Тут порожньо. Що сюди вдягти — невідомо.':`${SLOTS[S.k]}: порожньо. Підбери щось у торбі.`}</p>`;act=`<button class="btn sm" data-act="unequip" data-k="${S.k}">Зняти</button>`;}
  else{const i=p.bag.indexOf(S.k);it=ITEMS[S.k];if(i<0||!it){state.sel=null;return '';}act=`${p.equip[it.slot]===S.k?'<span class="tag">таке вже вдягнуто</span>':`<button class="btn sm main" data-act="equip" data-i="${i}" data-k="${S.k}">Вдягти</button>`}<button class="btn sm" data-act="sell" data-i="${i}">Продати за ${sellPr(it)}</button>`;}
  const cur=S.t==='b'&&it.slot!=='charm'&&p.equip[it.slot]&&ITEMS[p.equip[it.slot]];
  if(cur&&cur.id!==it.id)return `<div class="idetail cmpd ${tierCls(it)}"><div class="cmpgrid"><div class="tipcol${scCls(it)}"><span class="lbl">Цей предмет</span>${tipInfo(it)}<div class="tdiff"><span class="lbl">Різниця</span>${diffHtml(it,cur)}</div><div class="row cmpbtn" style="gap:6px;margin-top:10px;flex-wrap:wrap">${act}${it.set?setWearBtn(it.set).replace('style="margin:6px 0" ',''):''}</div></div><div class="tipcol tcur${scCls(cur)}"><span class="lbl">Зараз на тобі</span>${tipInfo(cur)}</div></div></div>`;
  return `<div class="idetail ${tierCls(it)}">${icon(it)}<div class="grow" style="min-width:0"><div class="item-name">${iname(it)}${penTag(it)}</div>
    <div class="muted" style="font-size:12px">${slotN(it.slot)} · рів. ${it.lvl} · ${it.set?TIER_N[it.st||1]+' сет':RAR_N[it.rar||0]}</div>
    <div class="item-meta">${it.d||bonusText(it)||'без бонусів'}</div>${S.t==='b'&&it.slot!=='charm'?(p.equip[it.slot]&&ITEMS[p.equip[it.slot]]?`<div class="muted" style="font-size:12px;margin-top:6px">Порівняно з тим, шо на тобі: ${iname(ITEMS[p.equip[it.slot]])}</div>`:'')+deltaText(it):''}${it.set?setInfo(it):''}<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${act}${it.set?setWearBtn(it.set).replace('style="margin:6px 0" ',''):''}</div></div></div>`;}
function qiBag(){const ks=Object.keys(p.qi||{}).filter(k=>QI[k]);return ks.length?ks.map(k=>`<div class="item"><div class="irow">${qiIc(k)}<div><div class="item-name">${QI[k].n}</div>${QI[k].d?`<div class="item-meta">${QI[k].d}</div>`:''}</div></div><span></span></div>`).join(''):'<p class="muted">Дрібниць нема. Їх продають по крамницях, а дещо трапляється й після бійок.</p>';}
// наскільки річ краща за вдягнуте: 0 — ні, 1–3 яруси ялинки (межі підібрані на справжніх замінах: рідкісна той самий рівень ≈3–5, епічна ≈8–11)
const upN=sc=>sc>=8?3:sc>=4?2:sc>.5?1:0;
const treeSvg=n=>{let o='',g='';for(let i=0;i<n;i++){const y=4+i*6,d=`M3 ${y+6} L8 ${y} L13 ${y+6}`;o+=`<path class="tro" d="${d}"/>`;g+=`<path class="tri" d="${d}"/>`;}return `<svg viewBox="0 0 16 24" aria-hidden="true">${o}${g}</svg>`;};
const BAG_SORT=[['best','Краще'],['rar','Рідкість'],['lvl','Рівень'],['price','Ціна'],['new','Нові']];
const rarRank=it=>it.set?3+(it.st||1):it.rar||0;
function bagPanel(){const F=state.bagF||'all',seen=p.seen||[],S=p.bagSort||'lvl',sc={};
  const last=id=>p.bag.lastIndexOf(id),byLvl=(a,b)=>b.lvl-a.lvl||rarRank(b)-rarRank(a);
  const items=p.bag.map(id=>ITEMS[id]).filter(it=>it&&(F==='all'||it.slot===F)).filter((it,i,a)=>a.findIndex(x=>x.id===it.id)===i);
  items.forEach(it=>sc[it.id]=betterScore(it));
  items.sort(S==='best'?(a,b)=>sc[b.id]-sc[a.id]||byLvl(a,b):S==='rar'?(a,b)=>rarRank(b)-rarRank(a)||b.lvl-a.lvl:S==='price'?(a,b)=>(b.price||0)-(a.price||0)||byLvl(a,b):S==='new'?(a,b)=>last(b.id)-last(a.id):byLvl);
  const cnt=sl=>p.bag.filter(id=>ITEMS[id]&&ITEMS[id].slot===sl).length,nn=id=>p.bag.filter(x=>x===id).length;
  return `<div class="panel bagp"><div class="row" style="margin-bottom:8px"><h2 class="grow">Торба</h2><span class="muted">${p.bag.length} ${p.bag.length===1?'річ':'речей'}</span></div>
  <nav class="bagf">${[['all','Усе'],...Object.entries(SLOTS).filter(([k])=>k!=='charm'||charmKnown()).map(([k,n])=>[k,slotN(k)]),['qi','Дрібниці']].map(([k,n])=>`<button class="chip ${F===k?'on':''}" data-act="bagf" data-k="${k}">${n}${k==='qi'?` <small>${Object.keys(p.qi||{}).filter(x=>QI[x]).length}</small>`:k!=='all'?` <small>${cnt(k)}</small>`:''}</button>`).join('')}</nav>
  ${F!=='qi'&&items.length>1?`<nav class="bagf bags"><span class="muted">Сортувати:</span>${BAG_SORT.map(([k,n])=>`<button class="chip ${S===k?'on':''}" data-act="bags" data-k="${k}">${n}</button>`).join('')}</nav>`:''}
  ${F==='qi'?qiBag():items.length?`<div class="bgrid">${items.map(it=>{const up=upN(sc[it.id]),nw=!seen.includes(it.id),on=state.sel&&state.sel.t==='b'&&state.sel.k===it.id;
    return `<div class="btile irow ${tierCls(it)} ${on?'on':''}" data-act="sel" data-k="b:${it.id}" role="button" tabindex="0">${icon(it)}${nw?'<i class="bnew">NEW</i>':''}${up?`<i class="bup up${up}" title="Краще за вдягнуте">${treeSvg(up)}</i>`:''}${nn(it.id)>1?`<i class="bcnt">×${nn(it.id)}</i>`:''}${on?`<div class="epop bpop" data-act="pop">${selDetail()}</div>`:''}</div>`;}).join('')}</div>`
    :`<p class="muted">${p.bag.length?'Тут нічого. Обери інший розділ.':'Порожньо. Зазирни до крамниці.'}</p>`}
</div>`;}
function lootCardIn(o){return `${icon(ITEMS[o.loot])}<div style="text-align:left"><div class="lbl">Здобич · ${RAR_N[ITEMS[o.loot].rar||0]}</div>${iname(ITEMS[o.loot])}<div class="item-meta">${bonusText(ITEMS[o.loot])}</div>${p.bag.includes(o.loot)?deltaText(ITEMS[o.loot])+`<div class="row" style="gap:6px;margin-top:6px">${p.equip[ITEMS[o.loot].slot]===o.loot?'<span class="tag">таке вже вдягнуто</span>':`<button class="btn sm main" data-act="equip" data-i="${p.bag.lastIndexOf(o.loot)}" data-k="${o.loot}">Вдягти одразу</button>`}<button class="btn sm" data-act="sell" data-i="${p.bag.lastIndexOf(o.loot)}">Продати за <span class="coin">${sellPr(ITEMS[o.loot])}</span></button></div>`:Object.values(p.equip).includes(o.loot)?'<span class="tag cheap">вдягнуто</span>':'<span class="tag">продано</span>'}</div>`;}
function chestOverlay(){const F=state.fight;if(!F||!F.over||!F.over.loot||!F.chestShow)return '';const o=F.over,it=ITEMS[o.loot],r=it.rar||0;
  if(F.chestOpen==='shake')return `<div class="chov r${r}"><div class="chbox"><div class="chst"><div class="chest closed charging">${CHEST}<i class="leak"></i></div></div><div class="chhint">відкриваємо…</div></div></div>`;
  const done=F.chestFx,n=[16,30,52][r],cols=['var(--rc)','#fff','var(--rc)','#ffe08a'];
  const fx=done?'':`<div class="chflash"></div><i class="chring"></i>${r?'<i class="chring" style="animation-delay:.12s"></i>':''}${Array.from({length:n},(_,i)=>`<i class="pt${i%3==1?' st':''}" style="--a:${Math.round(i*360/n+Math.random()*10)}deg;--d:${120+Math.round(Math.random()*(r?190:110))}px;--t:${(.6+Math.random()*.6).toFixed(2)}s;background:${cols[i%(r==2?4:3)]}"></i>`).join('')}${r==2?Array.from({length:26},()=>`<i class="chcoin" style="left:${Math.round(Math.random()*100)}%;--t:${(1.4+Math.random()*1.4).toFixed(2)}s;--dl:${(.5+Math.random()*1.4).toFixed(2)}s"></i>`).join(''):''}`;
  return `<div class="chov r${r}${done?' done':''}"><div class="chrays"></div>${r?'<div class="chrays b"></div>':''}${fx}<div class="chbox"><div class="chst"><div class="chest open">${CHEST}</div><i class="chbeam"></i><div class="chitem"><span>${icon(it)}</span></div></div>
    <div class="chban r${r}">${['Звичайна','Рідкісна!','ЛЕГЕНДАРНА!!!'][r]}</div>
    <div class="loot chcard rar-bg${r}">${lootCardIn(o)}</div>
    <button class="btn main chgo" data-act="chestclose">Забрати</button></div></div>`;}
function chestOpenFx(it){const r=it.rar||0,n=[10,18,28][r],cols=['var(--rc)','#fff','var(--rc)'];
  return `<div class="cstage open r${r}"><div class="cflash"></div><div class="rays"></div>${Array.from({length:n},(_,i)=>`<i class="pt" style="--a:${Math.round(i*360/n+Math.random()*12)}deg;--d:${70+Math.round(Math.random()*70)}px;--t:${(.55+Math.random()*.5).toFixed(2)}s;background:${cols[i%3]}"></i>`).join('')}
    <div class="chest open">${CHEST}</div><div class="lootrise">${icon(it)}</div><div class="rarban r${r}">${['Звичайна','Рідкісна!','ЛЕГЕНДАРНА!!!'][r]}</div></div>`;}
function closePops(){document.querySelectorAll('.epop').forEach(e=>e.remove());document.querySelectorAll('.etile.on,.btile.on').forEach(e=>e.classList.remove('on'));}
function placePop(){const e=document.querySelector('.epop');if(!e)return;e.style.setProperty('--px','0px');const r=e.getBoundingClientRect(),W=document.documentElement.clientWidth;
  let dx=0;if(!e.classList.contains('bpop')){const o=r.bottom-(window.innerHeight-8);if(o>0)SCR().scrollBy({top:o+70,behavior:REDUCED?'auto':'smooth'});return;}if(r.left<8)dx=8-r.left;else if(r.right>W-8)dx=W-8-r.right;e.style.setProperty('--px',dx+'px');
  const nav=document.querySelector('.hub'),nb=nav&&getComputedStyle(nav).position==='fixed'?nav.offsetHeight:0,over=r.bottom-(window.innerHeight-nb-8);if(over>0)SCR().scrollBy({top:over,behavior:REDUCED?'auto':'smooth'});}
const respecBase=()=>({str:3,agi:3,int:3+(p.q.flags.mavra==='blood'?2:0),end:3});
const respecRefund=()=>{const B=respecBase();return Object.keys(B).reduce((a,k)=>a+Math.max(0,p.base[k]-B[k]),0);};
const respecCost=()=>{const n=p.respec||0;return n?Math.round(150*p.lvl*n):0;};
function respecBox(){const n=respecRefund(),c=respecCost();if(!n)return '';
  if(!state.confirmRespec)return `<div class="row" style="margin-top:10px;gap:8px"><button class="btn sm" data-act="respec">Перерозподілити характеристики</button><span class="muted" style="font-size:12px">${c?`<span class="coin">${c}</span> грн`:'перший раз безкоштовно'}</span></div>`;
  return `<div class="panel" style="margin-top:10px;padding:10px 12px;border-color:var(--brass-d)"><p style="margin:0 0 8px;font-size:14px">Усі ${n} вкладених очок повернуться, і ти розкладеш їх заново.${c?` Це коштуватиме <span class="coin">${c}</span> грн.`:' Перший раз безкоштовно, далі вже за гроші, і з кожним разом дорожче.'}</p>
    <div class="row" style="gap:8px"><button class="btn sm main" data-act="respecok" ${p.gold<c?'disabled':''}>${p.gold<c?'Не вистачає грошей':'Так, скинути'}</button><button class="btn sm" data-act="respecno">Ні</button></div></div>`;}
function viewChar(){
  const AL=alloc(),used=Object.values(AL).reduce((a,b)=>a+b,0),left=p.free-used;
  const d=derive(used?{...p,me:1,base:Object.fromEntries(Object.keys(p.base).map(k=>[k,p.base[k]+(AL[k]||0)]))}:p);
  return `<div class="cols charcols">
   <div class="ccol" style="display:flex;flex-direction:column;gap:16px;min-width:0"><div class="panel cheq"><h2 style="margin-bottom:8px">Спорядження</h2>
    <div class="eqdoll"><div class="ecol">${['helmet','armor','belt'].map(eqTile).join('')}</div><canvas id="doll" class="doll" aria-label="Твій боєць у поточному спорядженні"></canvas><div class="ecol">${['weapon','ring','boots'].map(eqTile).join('')}</div></div><div class="charmrow">${eqTile('charm')}${patchTile()}</div>
    ${d.wc?`<p class="help" style="margin:8px 0 0;text-align:center">${WC[d.wc].name} зброя: ${WC[d.wc].desc}</p>`:''}
    </div><div class="panel chstat"><div class="row" style="margin:0 0 6px"><h2 class="grow">Характеристики</h2>${p.free?`<span class="pts">Вільних: ${left}</span>`:''}</div>${p.free&&p.cls&&CLS_SAY[p.cls]?`<p class="help" style="margin:0 0 8px"><i>${CLS_SAY[p.cls]}</i></p>`:''}
    ${Object.keys(STATS).map(k=>`<div class="statline ${p.free?'alloc':''}"><div><div>${STATS[k]} <span class="muted num">(${p.base[k]}${(()=>{const tp=k==='str'||k==='agi'?tiredPen():0,b=d.s[k]-AL[k]-p.base[k]+tp;return (b?` ${b>0?'+':'−'}${Math.abs(b)}`:'')+(tp?` <span class="tpen" title="Втома">−${tp}</span>`:'');})()})</span>${AL[k]?` <span class="pend num">+${AL[k]}</span>`:''}</div><div class="desc">${STAT_DESC[k]}</div></div>
      <b class="num ${AL[k]?'pendv':''}">${d.s[k]}</b>${p.free?`<button class="btn sm" data-act="dec" data-k="${k}" ${AL[k]?'':'disabled'} aria-label="Забрати очко">−</button><button class="btn sm" data-act="inc" data-k="${k}" ${left?'':'disabled'} aria-label="Додати очко">+</button>`:''}</div>`).join('')}
    ${p.free?`<div class="row" style="margin-top:10px;gap:8px"><button class="btn main" data-act="applyst" ${used?'':'disabled'}>Застосувати</button><button class="btn" data-act="resetst" ${used?'':'disabled'}>Скинути</button><span class="muted grow" style="font-size:13px">${used?'Цифри вже показують, яким ти станеш.':'Розклади очки, потім натисни «Застосувати».'}</span></div>`:''}
    ${(()=>{const tp=tiredPen(),hasB=Object.keys(STATS).some(k=>d.s[k]-AL[k]-p.base[k]+(k==='str'||k==='agi'?tp:0));return hasB||tp?`<p class="help stleg">У дужках: база${hasB?' <span class="num">+N</span> від речей і сетів':''}${tp?` · <span class="tpen num">−${tp}</span> до сили й ухилу від втоми (ти ${TIRED_W[tp]})`:''}</p>`:'';})()}
    ${respecBox()}
    <dl class="kv" style="margin-top:14px"><dt>Здоров’я</dt><dd class="num">${d.maxHp}</dd><dt>Шкода</dt><dd class="num">${d.dmgMin}–${d.dmgMax}</dd>
    ${Z.map((z,i)=>`<dt>Броня: ${z.toLowerCase()}</dt><dd class="num">${d.arm[i]}</dd>`).join('')}</dl>
    ${bonusSummary(d)}
   </div>${talentPanel()}</div>
   <div class="ccol" style="display:flex;flex-direction:column;gap:16px">
    ${bagPanel()}
    ${setsPanel()}
    ${patchPanel()}
   </div></div>`;
}

function setsPanel(){return `<div class="panel"><h2 style="margin-bottom:4px">Сети</h2>${p.mat?`<p class="muted" style="margin:0 0 8px">Сталевих заготовок: <b class="num">${p.mat}</b></p>`:''}
  ${(a=>a.length?a:[['',null]])(Object.entries(SETS).filter(([k])=>setOwnedIds(k).length)).map(([k,S])=>{if(!S)return '<p class="muted">Поки порожньо.</p>';const pcs=Object.values(ITEMS).filter(i=>i.set===k),n=setN(k),own=pcs.filter(i=>owned(i.id)).length;
  return `<div class="setb"><div class="row" style="gap:8px"><b class="rarS${sTier(k)} grow">${S.n} <small class="muted">· ${TIER_N[sTier(k)].toLowerCase()}</small></b><span class="muted num">${own}/4</span></div>${setWearBtn(k)}
   <div class="setp">${pcs.map(i=>`<div class="setpc ${owned(i.id)?'':'miss'}">${owned(i.id)?icon(i):'<span class="ic empty"></span>'}<span>${owned(i.id)?iname(i):'<span class="muted">???</span>'}</span></div>`).join('')}</div>
   <div class="item-meta"><span class="${n>=2?'pts':''}">2: ${S.b2}</span><br><span class="${n>=4?'pts':''}">4: ${own>=2?S.b4:'???'}</span></div></div>`}).join('')}</div>`;}
const setOwnedIds=k=>Object.values(ITEMS).filter(i=>i.set===k&&owned(i.id)).map(i=>i.id);
function setWearBtn(k){const ids=setOwnedIds(k),miss=ids.filter(id=>p.equip[ITEMS[id].slot]!==id);if(ids.length<2||!miss.length)return '';
  return `<button class="btn sm main" style="margin:6px 0" data-act="equipset" data-k="${k}">Вдягти весь сет (${ids.length}/4)</button>`;}
function equipSet(k){const before=maxHp();let n=0;for(const id of setOwnedIds(k)){const it=ITEMS[id];if(p.equip[it.slot]===id)continue;const bi=p.bag.indexOf(id);if(bi<0)continue;
    p.bag.splice(bi,1);bagBack(p.equip[it.slot]);p.equip[it.slot]=id;n++;}
  if(!n)return;p.hp=Math.min(maxHp(),p.hp+Math.max(0,maxHp()-before));state.sel=null;toast(`Вдягнуто сет «${SETS[k].n}»: ${setN(k)}/4`);save();render();}
// плашка району знизу: рендериться поза .citybody, бо її анімація ламає position:fixed
let MBAR='';
function viewMap(){const cur=p.loc||'center',S=DIST[state.mapSel]?state.mapSel:cur,SD=DIST[S],slock=p.lvl<SD.lvl,fare=fareOf(cur,S);
  const node=(k,D)=>{const lock=p.lvl<D.lvl,here=k===cur;
    return `<button class="mnode ${here?'here':''} ${k===S&&!here?'msel':''} ${lock?'lock':''} ${k==='negry'||k==='rivne'?'danger':''}" style="left:${D.x}%;top:${D.y}%" data-act="mapinfo" data-k="${k}">
      <span class="mthumb" style="background-image:url(${bgPath(D.bg)});filter:${D.flt}"></span><span class="mlbl">${D.n}</span>${(n=>!lock&&n?`<i class="qbadge" title="Нові завдання: ${n}">${n}</i>`:'')(SIDE.filter(s=>s.loc===k&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length)}${!lock&&SIDE.some(s=>s.loc===k&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl&&qDone(s))?'<i class="qbadge rdy" title="Є що здати">✓</i>':''}</button>`;};
  const sel=DIST[state.mapSel||cur];
  // кнопки переїзду: у панелі під мапою, а на вузькому екрані ще й у плашці знизу
  const walkLbl=`Іти пішки · +${walkTiredShown(cur,S)}% втоми`;
  const go=S===cur?'':slock?'<p class="muted" style="margin:0">Сюди тебе поки не пустять.</p>':`<div class="row mgob"><button class="btn" data-act="travel" data-k="${S}">Їхати маршруткою${fare?` · ${fare} грн`:''}</button><button class="btn" data-act="walk" data-k="${S}">${walkLbl}</button></div>`;
  return `<div class="mapwrap"><div class="map"><svg class="terrain" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <rect class="t-bg" x="0" y="0" width="100" height="100"/>
    <path class="t-blk" d="M0 0H30V40H0Z M0 48H18V70H0Z M86 40H100V70H86Z M0 74H12V100H0Z"/>
    <path class="t-blk2" d="M2 4H26V14H2Z M4 20H24V28H4Z M88 46H98V58H88Z M44 4H64V18H44Z M68 20H80V36H68Z"/>
    <path class="t-town" d="M34 56H82V96H34Z"/>
    <path class="t-st" d="M40 58H80 M44 70H74 M36 84H66 M50 60V90"/>
    <path class="t-w" d="M36 40Q48 38 60 44Q66 50 58 56Q48 54 40 50Q34 46 36 40Z"/><path class="t-w t-w2" d="M20 52Q26 50 28 55Q24 58 20 56Z M74 76Q82 74 86 82Q88 92 80 96Q74 90 74 82Z"/>
    <path class="t-riv" d="M8 64Q20 58 34 62"/>
    <path class="t-rail" d="M60 4Q64 20 68 34Q70 50 70 70Q70 86 66 100"/><path class="t-rail2" d="M60 4Q64 20 68 34Q70 50 70 70Q70 86 66 100"/>
    <path class="t-road" d="M18 0Q24 20 28 40Q30 60 30 80Q30 92 32 100"/><path class="t-road2" d="M18 0Q24 20 28 40Q30 60 30 80Q30 92 32 100"/>
  </svg>
  <svg class="roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ROADS.map(([a,b])=>`<line x1="${DIST[a].x}" y1="${DIST[a].y}" x2="${DIST[b].x}" y2="${DIST[b].y}"/>`).join('')}</svg>
    <div class="mtitle" data-act="mtitle">Здолбунів</div><span class="mlabel" style="left:10%;top:44%">траса</span><span class="mlabel" style="left:71%;top:47%">залізниця</span><span class="mlabel" style="left:40%;top:45%">запрєтка</span><span class="mlabel" style="left:64%;top:6%">траса на Рівне</span>${Object.entries(DIST).map(([k,D])=>node(k,D)).join('')}</div>
    <div class="panel minfo"><div class="lbl">${S===cur?'Ти зараз тут':'Район'}</div><h2>${SD.n}</h2><p class="say" style="font-size:15px">${SD.d}</p>
      ${go?`<div class="mgo">${go}</div>`:''}${slock?'':`
      <dl class="kv"><dt>Суперники</dt><dd>${SD.off>0?`сильніші на ${SD.off} рів.`:SD.off<0?'слабші':'твого рівня'}</dd><dt>Гроші за бої</dt><dd class="num">×${SD.gold}</dd><dt>Шанс здобичі</dt><dd class="num">×${SD.loot}</dd>
      <dt>Торговці</dt><dd>${SD.merch.map(m=>MERCH[m].n).join(', ')}</dd><dt>Завдання</dt><dd>${SIDE.filter(s=>s.loc===S&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length} нових</dd><dt>Заклад</dt><dd>${SD.tav}</dd></dl>
      ${(r=>r?`<div><div class="lbl">Шепочуть на районі</div><p class="say" style="font-size:14px;margin:4px 0 0">«${r}»</p></div>`:'')(rumorNow(S,1))}
      <div><div class="lbl">Місця</div><p style="margin:4px 0 0;font-size:14px">${SD.places.join(' · ')}</p></div>
`}</div></div>${(MBAR=go?`<div class="mbar"><div class="mbt"><b>${SD.n}</b><button class="btn sm" data-act="mdesc">Опис району</button></div>${go}</div>`:'','')}`;}
function viewTravel(){const T=state.travel,D=DIST[T.to];
  return `<div class="scene travel"><div class="scbg"><img src="${bgPath(D.bg)}" alt="" style="filter:${D.flt}"></div><div class="scin">
    <div class="lbl">${T.bus?`${T.to==='rivne'||T.from==='rivne'?'Маршрутка на Рівне':'Маршрутка'}${T.fare?` · −${T.fare} грн`:''}`:'Пішки'}</div><h2 style="font-size:28px">${DIST[T.from].n} → ${D.n}</h2>
    ${T.ev?`<div class="scbox"><p class="say">${T.ev.text}</p>${T.ev.res?`<p>${T.ev.res}</p><div class="row"><button class="btn main" data-act="arrive">Іти далі</button></div>`
      :`<div class="row">${T.ev.opts.map((o,i)=>`<button class="btn" data-act="tev" data-i="${i}" ${o.dis?'disabled':''}>${o.label}</button>`).join('')}</div>`}</div>`
      :`${T.bus?busRide(T):`<div class="trk ${trkRev(T)}"><div class="trkgo">${sprBox(heroLook(),96,'run',.11)}</div></div>`}`}</div></div>`;}
// напрям по трасі Здовбиця → Рівне (ROUTE_POS): до Рівного вперед, від Рівного назад
const trkRev=T=>(ROUTE_POS[T.to]??20)<(ROUTE_POS[T.from]??20)?'rev':'';
// «Богдан» А091 збоку: увесь жовтий, плоский дах, майже вертикальний ніс, двоє дверей, табличка маршруту за склом
function busRide(T){const rv=T.to==='rivne'||T.from==='rivne',sign=rv?'0800':'№'+(2+Object.keys(DIST).indexOf(T.to)%7);
  const K='stroke="#111"',win=(x,w)=>`<rect x="${x}" y="6" width="${w}" height="22" rx="2" fill="#3e5d73" ${K} stroke-width="2"/>`,
    door=x=>`<rect x="${x}" y="7.5" width="19" height="49" fill="#f2c80f" ${K} stroke-width="2"/><rect x="${x+2.5}" y="10" width="14" height="36" rx="1.5" fill="#3e5d73" ${K} stroke-width="1.5"/><path d="M${x+9.5} 8V56" ${K} stroke-width="1.2"/>`,
    wh=x=>`<path d="M${x-13} 58A13 13 0 0 1 ${x+13} 58Z" fill="#111"/><g class="bwh" style="transform-origin:${x}px 60px"><circle cx="${x}" cy="60" r="9.5" fill="#1b1b1b" ${K} stroke-width="2"/><circle cx="${x}" cy="60" r="4.5" fill="#2f2f2f" stroke="#777" stroke-width="1.2"/><path d="M${x} 56V64M${x-4} 60H${x+4}" stroke="#888" stroke-width="1.2"/></g>`;
  return `<div class="trk bus ${trkRev(T)}"><div class="trkgo"><div class="bogdan"><svg viewBox="0 0 182 72" width="182" height="72" aria-hidden="true">
    <path d="M5 1H164Q170 1 172 7L176.5 27Q178.5 31 178.5 35V57H3V5Q3 1 5 1Z" fill="#ffd21f" ${K} stroke-width="2.5" stroke-linejoin="round"/>
    ${win(5.5,15)}${door(21)}${win(42,19)}${win(63,40)}<path d="M63 13H103M83 6V13" ${K} stroke-width="1.2"/>${rv?`<rect x="64" y="6.8" width="38" height="5.6" fill="#fff" ${K} stroke-width=".8"/><text class="btx" x="83" y="11" text-anchor="middle" font-size="3.9" font-weight="800" font-family="sans-serif" fill="#111" textLength="35" lengthAdjust="spacingAndGlyphs">РІВНЕ – ЗДОЛБУНІВ</text>`:''}${door(105)}${win(126.5,19)}
    <path d="M147.5 6H166Q168 6 169 8L174 28H147.5Z" fill="#7ea3bd" ${K} stroke-width="2" stroke-linejoin="round"/>
    <rect x="157" y="21" width="15" height="6" fill="#fff" ${K} stroke-width="1"/><text class="btx" x="164.5" y="25.7" text-anchor="middle" font-size="4.6" font-weight="800" font-family="sans-serif" fill="#111" textLength="${sign.length>3?11:7}" lengthAdjust="spacingAndGlyphs">${sign}</text>
    <path d="M3 47H21M40 47H105M124 47H178.5" ${K} stroke-width="1.5"/>
    <rect x="173" y="9" width="4" height="7" rx="1" fill="#111"/>
    <rect x="0" y="51" width="6" height="6" rx="1" fill="#111"/><rect x="175" y="50" width="6" height="7" rx="1" fill="#111"/>
    <rect x="44" y="40" width="3" height="2" fill="#ff8a00"/><rect x="149" y="40" width="3" height="2" fill="#ff8a00"/>
    ${wh(56)}${wh(154)}</svg><i class="bpax">${sprBox(heroLook(),50)}</i><i class="bsmoke"></i></div></div></div>`;}
// у будь-який район можна і маршруткою, і пішки: різниця лише в часі, втомі й ціні
const busOk=(a,b)=>a!==b;
// скільки втоми додасть дорога пішки (з урахуванням таланту «tough», який ділить її на 3)
const walkTired=(a,b)=>Math.round(Math.min(35,8+tripMin(a,b)/2)*.6);
const walkTiredShown=(a,b)=>Math.round(walkTired(a,b)/(hasT('tough')?3:1));
const fareOf=(a,b)=>{if(!busOk(a,b)||hasT('pass')||hasT('auto'))return 0;return Math.max(15,tripMin(a,b));};
function startTravel(to,walk){const D=DIST[to];if(!D||p.lvl<D.lvl||to===p.loc||state.travel)return;if(p.inst){toast('Спершу закінчи вилазку або здайся');return;}
  const from=p.loc||'center',bus=!walk&&busOk(from,to),fare=bus?fareOf(from,to):0;if(p.gold<fare){toast(`На маршрутку треба ${fare} грн`);return;}p.gold-=fare;if(!bus)addTired(walkTired(from,to));
  state.travel={from,to,ev:null,fare,bus};save();render();
  setTimeout(()=>{if(!state.travel)return;const r=Math.random(),dang=(to==='negry'||p.loc==='negry')?.2:0;
    if(r<.22+dang){const e=makeEnemy(p.lvl+Math.max(0,D.off),false,{});e.name=(e.fem?pick(['Вулична хуліганка','Злодійка з ножем','Місцева бой-баба']):pick(['Вуличний задирака','Злодюжка з ножем','Місцевий бугай','П’яний вантажник','Бандит у спортивках з Кордону']))+' '+e.name.split(' ')[0];
      state.travel.ev={k:'ambush',e,text:`Із-за рогу виходить ${esc(e.name)} і перегороджує дорогу: «Гроші або бійка».`,opts:[{label:'Битися'},{label:`Відкупитися (${10*p.lvl} грн)`,dis:p.gold<10*p.lvl},{label:'Тікати'}]};}
    else if(r<.37+dang){const g=rnd(4,10)*p.lvl;state.travel.ev={k:'coins',text:'У придорожній траві щось блищить.',res:`Чийсь загублений гаманець: +${g} грн.`};p.gold+=g;}
    else if(r<.47+dang){state.travel.ev={k:'potion',text:'Бабуся біля аптеки бачить твої синці й просто дає тобі аптечку.',res:'+1 аптечка.'};p.potions++;}
    else if(r<.55+dang){const id=makeLoot(p.lvl,1),it=ITEMS[id],pr=Math.round(it.price*1.1);
      state.travel.ev={k:'peddler',id,pr,text:`Барига розкладає товар просто на капоті: ${iname(it)} (${bonusText(it)}).`,opts:[{label:`Купити за ${pr}`,dis:p.gold<pr},{label:'Іти далі'}]};}
    else if(r<.6+dang&&Math.random()<.35){const k=rndi(3);state.travel.ev={k:'ref',text:['Назустріч мужик у протигазі й плащі з торбою. Кидає вперед болт, дивиться, куди впав, і обходить калюжу по дузі. «Аномалія», — шепоче він. Біля калюжі лишається аптечка.','Біля кіоску хлопець з неоновими очима, як у кіно, клацає щось у руці й на мить замирає разом з усією вулицею. Потім каже «Глюк», впускає монети і зникає.','Хтось на коні, в кольчузі і з мечем питає дорогу на Скаліцу. Ти не знаєш, де це. Він теж. Дякує, дарує тобі флягу шнапсу і їде не туди.'][k],
        res:['+1 аптечка.','+'+(5*p.lvl)+' грн.','Шнапс-спаситель: +1 аптечка.'][k]};if(k===1)p.gold+=5*p.lvl;else p.potions++;}
    else{arrive();return;}
    save();render();},REDUCED?300:1700);}
function autoCharm(){if(!hasT('auto'))return null;const L=LOC_FX[p.loc];if(!L)return null;const cur=p.equip.charm&&ITEMS[p.equip.charm];if(cur&&cur.ward===L.w)return null;
  const i=p.bag.findIndex(id=>ITEMS[id]&&ITEMS[id].slot==='charm'&&ITEMS[id].ward===L.w);if(i<0)return null;const id=p.bag[i];p.bag.splice(i,1);if(p.equip.charm)p.bag.push(p.equip.charm);p.equip.charm=id;return ITEMS[id].name;}
function arrive(){const T=state.travel;if(!T)return;advT(tripMin(p.loc,T.to)*(T.bus?1:3));p.loc=T.to;state.travel=null;state.mapSel=null;state.boss=null;rollOpps();state.tev=null;const ac=autoCharm();toast(`${DIST[p.loc].n}: ${pick(DIST[p.loc].places)}${ac?` · вдягнуто: ${ac}`:''}`);markVisit();save();render();}
function travelAct(i){const T=state.travel,ev=T&&T.ev;if(!ev||ev.res)return;
  if(ev.k==='ambush'){if(i===0){advT(tripMin(p.loc,T.to)*(T.bus?1:3));p.loc=T.to;autoCharm();state.travel=null;rollOpps();markVisit();startFight(ev.e);if(state.screen!=='fight'){toast('Ти надто поранений, тож доводиться тікати');render();}return;}
    if(i===1&&p.gold>=10*p.lvl){p.gold-=10*p.lvl;ev.res=`Ти віддаєш ${10*p.lvl} грн і йдеш далі.`;}
    else{const ok=Math.random()<clamp(.4+derive(p).s.agi*.015,.4,.85);if(ok)ev.res='Ти зриваєшся з місця й губишся в дворах.';else{const d=Math.round(maxHp()*.15);p.hp=Math.max(1,p.hp-d);ev.res=`Не встигаєш: удар у спину, −${d} здоров’я. Але ти вириваєшся.`;}}}
  else if(ev.k==='peddler'){if(i===0&&p.gold>=ev.pr){p.gold-=ev.pr;p.bag.push(ev.id);ev.res='Річ уже в торбі.';}else{arrive();return;}}
  save();render();}
const growDef=(g,k)=>(g.k==='m'?MOVES:TALENTS)[k];
const growCard=(g,k,st)=>{const D=growDef(g,k);return `<button class="tnode ${st}" ${st==='open'?`data-act="talent" data-k="${k}"`:'disabled'}><b>${D.n}</b><span>${D.d}${g.k==='m'?` <em>${mvCost(k)} люті</em>`:''}</span></button>`;};
function talentPanel(){talSync();const nx=growNext();
  const row=g=>{const ch=growPick(g),st=k=>ch?(ch===k?'got':'shut'):(nx===g?'open':'soon');
    return `<div class="trow"><div class="tlvl ${ch?'done':nx===g?'now':''}"><b>${g.l}</b><small>${g.n}</small></div>${g.o.map(k=>growCard(g,k,st(k))).join('')}</div>`;};
  const up=GROW.find(g=>p.lvl<g.l);
  return `<div class="panel ${p.talentPts?'pop':''}"><div class="row" style="margin-bottom:4px"><h2 class="grow">Прийоми й пасивки</h2>${p.talentPts?'<span class="pts">Обери!</span>':''}</div>
    <p class="help" style="margin:0 0 10px">${nx?'Один із трьох. Решта закриються назавжди.':up?`Наступний вибір на ${up.l}-му рівні.`:'Все зібрано.'}</p>
    <div class="ttree">${GROW.map(row).join('')}</div></div>`;}
function viewGrowModal(){const g=growNext();if(!g)return '';
  return `<div class="modal" role="dialog" aria-label="Вибір"><div class="panel" style="max-width:720px;width:100%;display:flex;flex-direction:column;gap:12px;max-height:100%;overflow:auto">
  <div class="lbl">Рівень ${g.l}</div><h2>${g.k==='m'?'Новий прийом за лють':g.n}</h2>
  <div class="gpick">${g.o.map(k=>growCard(g,k,'open')).join('')}</div></div></div>`;}
const CONS={rage:{n:'Енергетик «Лють»',d:'наступний бій починаєш із +30 люті',ic:'c_energy',pr:l=>20+l*5},
  whet:{n:'Протеїновий коктейль',d:'+15% шкоди в наступному бою',ic:'c_protein',pr:l=>25+l*6},
  agil:{n:'Подвійне еспресо',d:'+8% ухилу в наступному бою',ic:'c_coffee',pr:l=>20+l*5},
  iron:{n:'Тейпи й бинти',d:'+3 захисту на кожну зону в наступному бою',ic:'c_bandage',pr:l=>20+l*6}};
Object.assign(CONS,{
  cheburek:{n:'Чебурек з м’ясом',d:'+15% шкоди й +3 захисту на кожну зону в наступному бою',ic:'c_protein',fx:['whet','iron'],pr:l=>32+l*9},
  uzvar:{n:'Бабин узвар',d:'+8% ухилу й +3 захисту в наступному бою',ic:'c_coffee',fx:['agil','iron'],pr:l=>30+l*8},
  yushka:{n:'Юшка з карасів',d:'+30 люті й +3 захисту в наступному бою',ic:'c_protein',fx:['rage','iron'],pr:l=>30+l*8},
  semki:{n:'Сємки жарені',d:'+8% ухилу й +3 захисту в наступному бою',ic:'c_protein',fx:['agil','iron'],pr:l=>22+l*7},
  sigi:{n:'Сігарєти поштучно',d:'+30 люті й +15% шкоди в наступному бою',ic:'c_energy',fx:['rage','whet'],pr:l=>26+l*8},
  kompot:{n:'Компот з їдальні',d:'+15% шкоди в наступному бою. Дешево й сердито.',ic:'c_coffee',fx:['whet'],pr:l=>12+l*4},
  hotdog:{n:'Хот-дог із заправки',d:'+30 люті й +8% ухилу в наступному бою',ic:'c_energy',fx:['rage','agil'],pr:l=>30+l*8},
  nichnyi:{n:'Енергетик «Нічний»',d:'+30 люті, +15% шкоди й +8% ухилу в наступному бою',ic:'c_energy',fx:['rage','whet','agil'],pr:l=>50+l*12}});
Object.assign(CONS.agil,{tired:25});Object.assign(CONS.rage,{tired:20});Object.assign(CONS.nichnyi,{tired:35});Object.assign(CONS.uzvar,{tired:15});
CONS.kava={n:'Кава з автомата',d:'Гидко, але бадьорить.',ic:'c_coffee',pr:l=>8+l*2,tired:30,now:1};
for(const k in CONS)if(CONS[k].tired&&!CONS[k].now)CONS[k].d+='. Проганяє втому';
for(const k in CONS){const f=CONS[k].pr;CONS[k].pr=l=>Math.round(f(l)*(1+l*.05));}
const ARM=['helmet','armor','belt','boots'];
const MERCH={
  sport:{n:'Спорттовари',who:'продавець Вася',sub:'одяг і взуття',t:'Все фірмове, з чеками. Тому й дорожче, ніж на Базарі, не дивись так.',look:{spr:'it1',filter:'none'},slots:ARM,lo:1,hi:10,pm:1.15},
  lombard:{n:'Ломбард Макса',who:'Макс',sub:'аксесуари, трохи зброї',t:'Ланцюжки, годинники, печатки. Є й пару ножів, шо люди в заклад лишили. А для своїх і дещо з-під прилавка.',look:{spr:'n_maks',filter:'none'},slots:['ring','weapon'],lo:1,hi:12,whi:3,pm:1.1,rare:1},
  apteka:{n:'Аптека на Центрі',who:'фармацевтка Ірина',sub:'аптечки й енергетики',t:'Без рецепта? Ну, тобі можна. Тільки не кажи нікому.',look:{spr:'majf3',filter:'none'},pot:1,cons:['rage','whet','agil','iron']},
  stefa:{n:'Секонд Людки',who:'Людка',sub:'одяг дешево',t:'Куртки, каски, берці. Все з Європи, майже нове! А кожанку он ту без правильних чобіт не носи, бо не та рівновага.',look:{spr:'n_pindra',filter:'none'},slots:ARM,lo:1,hi:9,pm:.85},
  cheburek:{n:'Чебуречна Тамари',who:'тьотя Тамара',sub:'їжа й аптечки',t:'Чебурек з’їв, і можна знов битися. Аптечки теж є, під прилавком.',look:{spr:'majf1',filter:'none'},pot:1,cons:['cheburek']},
  barakholka:{get n(){return edikOut()?'Барахолка Юри':'Барахолка Едіка';},get who(){return edikOut()?'Юра':'Едік';},sub:'вживане й рідкісне',get t(){return edikOut()&&!zhoraBeat()?'Чого витріщився? Брат через тебе сидить. Купуй і йди, поки я добрий. Все б/у, але живе.':edikOut()?'Знов ти? Фінгал ще світить, а ти вже по товар. Ну, купуй. Брат сидить, а ларьок сам себе не втримає. Все б/у, але живе.':'Все б/у, але живе. Звідки — не питай.';},get look(){return edikOut()?{spr:'b_zhora',filter:'none'}:{spr:'n_edik',filter:'none'};},junk:1},
  vadia:{n:'Гараж Ваді',who:'Вадя',sub:'зброя дешево',t:'Бити, ланцюги, ножі. Для спорту, звісно. Своїм знижка.',look:{spr:'n_vadia',filter:'none'},slots:['weapon'],lo:1,hi:8,pm:.9},
  nina:{n:'Тьотя Алла на Базарчіку',who:'тьотя Алла',sub:'сємки й сигарети',t:'Сємки жарені, сігарєти поштучно. Шо, малий, на бій зібрався? Бери пачку, нерви ж треба чимось лікувати.',look:{spr:'gopf',filter:'none'},pot:.85,cons:['semki','sigi']},
  stepan:{n:'Ларьок діда Захара',who:'дід Захар, рибак',sub:'зброя, взуття, юшка',t:'Сокири, чоботи, ремні. Все, шо треба мужику в лісі й на ставку.',look:{spr:'n_pezdyur',filter:'hue-rotate(80deg)'},slots:['weapon','boots','belt'],lo:3,hi:12,pm:1,pot:1.2,cons:['yushka']},
  sklad:{n:'Склад ЦШК',who:'комірник Миколайович',sub:'важкий захист і зброя',t:'Списане, але міцне. Як і я. Броню в мене дешевше візьмеш, ніж деінде.',look:{spr:'kachok3',filter:'none'},slots:['weapon',...ARM],lo:7,hi:16,pm:.9,pot:1,cons:['kompot']},
  tolik:{n:'Гараж на переїзді',who:'Ромічь-метал',sub:'зброя й ремені',t:'З будь-якої машини шось можна зняти. А тим шось — когось вдарити.',look:{spr:'gop3',filter:'none'},slots:['weapon','belt'],lo:3,hi:14,pm:1.05},
  sveta:{n:'Заправка на трасі',who:'операторка Свєтка',sub:'аксесуари, хот-доги',t:'Ароматизатори, брелоки, хот-доги. Кава автоматна, але б’є в голову.',look:{spr:'majf',filter:'none'},slots:['ring'],lo:1,hi:16,pm:1,pot:1.1,cons:['kava','hotdog','rage','agil']},
  just:{n:'Репетиційна база «Цельсію»',who:'Джаст',sub:'захист і майки',t:'Тут не продають, тут видають своїм. Зверху мерч «Цельсію», під ним броня. Ну, і тим, хто платить, теж видають.',look:{spr:'p_just',filter:'none'},slots:[...ARM,'ring'],lo:14,hi:24,pm:1.2,pot:1.3,cons:['iron','rage']},
  bspace:{n:'«Епіцентр», відділ техніки',who:'Анатоліч',sub:'аксесуари й гаджети',t:'Анатоліч відкладає накладну: «Шо треба? Нема на полиці — є на складі. Нема на складі — значить, не треба».',look:{spr:'p_bspace',filter:'none'},slots:['ring','helmet'],lo:14,hi:24,pm:1.2,rare:1},
  bohush:{n:'Склад Рівнегазу',who:'Палич',sub:'зброя і взуття',t:'Ключі, труби, робочі чоботи. Шо списали, те й віддаю. Майже задарма.',look:{spr:'p_bohush',filter:'none'},slots:['weapon','boots','belt'],lo:14,hi:24,pm:1.15},
  shnyr:{n:'Чорний ринок під мостом',who:'Закон',sub:'топові речі, дорого',t:'Тут є все. Ціна теж є. Торгуватися не будем.',look:{spr:'b_shnyr',filter:'none'},slots:['weapon',...ARM,'ring'],lo:10,hi:20,pm:1.25,pot:1.5,cons:['nichnyi'],rare:1}};
for(const k in MERCH)MERCH[k].ex=EXI[k]||[];
// Предмети для завдань
const QI={trava:{n:'Трав’яний збір',m:'nina',pr:25,drop:'bogdashiv',found:'Після бійки на узбіччі ти помічаєш звіробій і м’яту. Назбирав повну жменю: вийшов цілий трав’яний збір.',
    rum:{loc:['center','posyolok'],t:'Бабці з Центру п’ють тільки той збір, шо тьотя Алла на Базарчіку з-під прилавка продає. Хоча кажуть, по лісосмугах біля траси того зілля повно, тільки там б’ються щоночі.'}},
  ryba:{n:'Свіжі карасі',m:'stepan',pr:40,drop:'bogdashiv',found:'Переможений рибалка-браконьєр мовчки віддає тобі відро з карасями. «Забирай, тільки Захару не кажи».',
    rum:{loc:['bazar','bogdashiv'],t:'Карасі на Базарі не ловляться, ясно. Їх або в діда на ставку купують, або в браконьєрів відбирають. Браконьєри, правда, б’ються.'}},
  zapchast:{n:'Карбюратор до «Пежо 308»',m:'tolik',pr:120,drop:'zdovbytsia',found:'За ареною стоїть розібрана «Пежо 308». Переможений власник махає рукою: «Бери вже той карбюратор, мені не жалко».',
    rum:{loc:['posyolok','zdovbytsia'],t:'Запчастини до французів у нас тільки за переїздом. Або в гаражі, де дорого, або з машин, власники яких програли бійку.'}},
basswar:{n:'Бас-гітара Warwick',m:'lombard',pr:400,drop:'negry',found:'Переможений патлатий під мостом рятує зуби й віддає чохол. Усередині бас «Warwick», п’ятиструнка, тільки однієї струни бракує.',
    rum:{loc:['rivne','center','negry'],t:'У Макса в ломбарді висить бас «Warwick». Хтось заклав і не викупив. А ще під мостом у Нєграх один патлатий з таким самим ходить і всім розказує, шо він музикант.'}},
  bassiba:{n:'Бас-гітара Ibanez',get m(){return 'barakholka';},pr:450,drop:'bazar',found:'Переможений вантажник з Базару зітхає й витягає з-під ряду чохол: «Ібанез». «Бери. Я на ньому все одно тільки «Кіно» вмів».',
    rum:{loc:['rivne','bazar'],get t(){return `Кажуть, Джаст у Рівному плакав над чужим басом. Тепер шукає «Ібанез». А на Базарі ${edikOut()?'Юра':'Едік'} якраз один такий «знайшов», і вантажники там шось подібне під рядами ховають.`;}}},
  bleshnia:{n:'Блешня «Мепс»',m:'sport',pr:50,drop:'bogdashiv',found:'У кишені переможеного рибалки — блешня «Мепс», ще в коробочці.',
    rum:{loc:['bogdashiv','center'],t:'Нормальну блешню продають у фірмовому магазині, де все з чеками. А ще в рибалок на Восьмьорці по кишенях. Тільки хто ж віддасть.'}},
  chebureky:{n:'Пакет чебуреків',m:'cheburek',pr:60,drop:'bazar',found:'Переможений вантажник з Базару віддає тобі пакет чебуреків: «На, тільки відчепись. Ще теплі».',
    rum:{loc:['tsshk','bazar'],t:'Найкращі чебуреки — на Базарі. Вантажники там носять їх пакетами, а як програють, то й діляться.'}},
  fleshka:{n:'Флешка без підпису',m:'lombard',pr:150,drop:'negry',found:'З куртки переможеного випадає флешка без підпису. Схоже, вона ходить по рукам уже давно.',
    rum:{loc:['negry','center'],t:'Флешки без підпису в нас або в ломбард здають, або в Нєграх під мостом перепродують з рук у руки. Шо на них — краще не знати.'}}};
const qiWanted=k=>SIDE.some(s=>s.goal.t==='fetch'&&s.goal.k===k&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id))&&!(p.qi&&p.qi[k]);
{const dl=k=>k&&DIST[k]?DIST[k].lvl:1,dx=k=>k&&DIST[k]?DIST[k].lvl:99,md=m=>Object.keys(DIST).find(d=>DIST[d].merch.includes(m));
  SIDE.forEach(q=>{const g=q.goal;let L=Math.max(q.lvl,dl(q.loc),dl(g.to),dl(g.at));if(g.t==='fetch'&&QI[g.k])L=Math.max(L,Math.min(dx(md(QI[g.k].m)),dx(QI[g.k].drop)));q.lvl=L;});
  SAB.forEach(z=>{z.lvl=Math.max(z.lvl,dl(z.loc));});}
MERCH.kuzia={n:'Майстерня Олексійовича',who:'дід Олексійович',sub:'майстерня',t:'Шо приніс? Показуй. Тільки руками не чіпай, тут все гаряче.',look:{spr:'kachx1',filter:'sepia(.3)'},rpt:28,forge:1,ex:[]};
const kuzmich=g=>makeEnemy(p.lvl+2+Math.min(g,3),false,{name:'Олексійович',arch:'Качок',hpMul:1.3+.15*g,pts:5+2*g,ai:'smart',dodgeB:3+2*g});
const LEAGUE=[{n:'Будулай',a:'Качок'},{n:'Стасян',a:'Гопнік'},{n:'Ігорьок Старомильський',a:'Айтішнік'},{n:'Валєра Шлагбаум',a:'Качок'},
  {n:'Гриша з Віл',a:'Мажор'},{n:'Пітон',a:'Айтішнік'},{n:'Тренер Міша',a:'Гопнік'},{n:'Майор у відставці',a:'Качок'},{n:'Тінь Безликого',m:1},{n:'Бос',a:'Гопнік',rage:1,boss:1}];
const leagueOn=()=>afterGucal();
function leagueFoe(){const L=p.league,r=L.rank,D=LEAGUE[r],sn=L.season||0;
  const e=makeEnemy(p.lvl+Math.floor(r/2)+2*sn,true,{name:D.n+(D.boss?' (реванш)':''),arch:D.a,mirror:D.m,rage:D.rage,hpMul:1.1+.06*r+.1*sn+(D.boss?.25:0),pts:2+r+2*sn,ai:r>=4||D.m?(D.m?'mirror':'smart'):null,dodgeB:Math.floor(r/2)+sn,critB:Math.floor(r/3)+sn});
  if(D.boss)e.name='Бос';e.league=r;return e;}
function leaguePanel(){if(!leagueOn()||p.loc!=='negry')return '';const L=p.league=p.league||{rank:0,best:0,season:0},D=LEAGUE[L.rank];
  return `<div class="panel league" style="margin-bottom:12px"><h2>Нічна ліга</h2><div class="muted" style="font-size:13px">сезон ${L.season+1} · рекорд: ${Math.floor(L.best/10)+1}-й сезон, ранг ${L.best%10+1}</div>
    <p class="help" style="margin:4px 0 8px">Виграв — вище. Програв — нижче.</p>
    <div class="ladder">${LEAGUE.map((x,i)=>`<i class="${i<L.rank?'done':i===L.rank?'cur':''}" title="${x.n}">${i+1}</i>`).join('')}</div>
    <div class="row" style="margin-top:10px;gap:8px"><span class="grow">Ранг ${L.rank+1}: <b>${D.boss?'Бос (реванш)':D.n}</b></span><button class="btn main" data-act="league">До бою</button></div></div>`;}

/* Сцена бою росте у висоту, якщо під боєм лишається порожнє місце (лише широкі екрани) */
const FIT=new WeakMap();
function fitStage(force){const cv=document.querySelector('#stageHost canvas');if(!cv)return;const F=state.fight;
  if(!force&&F&&FIT.has(F)){const v=FIT.get(F);cv.style.height=v?v+'px':'';return;}
  cv.style.height='';if(F)FIT.set(F,0);
  if(innerWidth<900)return;const sc=document.getElementById('scr'),fe=document.querySelector('.fight');if(!fe)return;
  const free=Math.floor((sc&&sc!==window&&sc.getBoundingClientRect?sc.getBoundingClientRect().bottom:innerHeight)-fe.getBoundingClientRect().bottom-24);if(free<=8)return;
  const h=cv.offsetHeight,max=Math.round(cv.offsetWidth/2.1);if(h<max){const v=Math.min(max,h+free-8);cv.style.height=v+'px';if(F)FIT.set(F,v);}}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')document.body.classList.remove('nohov');},{passive:true});
addEventListener('resize',()=>{clearTimeout(fitStage.t);fitStage.t=setTimeout(()=>{if(state.screen==='fight')fitStage(true);},120);});

/* Після 5 поразок у сюжетному бою той, хто дав завдання, радить, чого бракує */
function storyTip(m){const n=(p.q.sfail||{})[m.id]||0;if(n<5)return '';
  const e=storyFoe(m),E=derive(e),P=pDerive(null),avg=(D,A)=>Math.max(1,(D.dmgMin+D.dmgMax)/2-A.arm.reduce((a,b)=>a+b,0)/5);
  const tMe=E.maxHp/avg(P,E),tHim=P.maxHp/avg(E,P),t=[];
  if(e.ai==='head')t.push('Він лупить у голову. Прикривай її.');
  if(e.ai==='smart'||e.boss)t.push('Він запам’ятовує, куди ти ставиш блок. Не повторюйся.');
  if(tMe>tHim*1.3)t.push(tMe>12?'Ти його гладиш, а не б’єш. Треба більше сили або нормальна зброя.':'Б’єш заслабко. Ще трохи сили, і він ляже.');
  if(tHim<7)t.push('Він б’є як молотом. Вдягни броню або підкачай витривалість.');
  if(critCh(E,P)>=20)t.push('Він часто б’є критом. Чуєчка допоможе таке не пропускати.');
  if(dodgeCh(E,P)>=20)t.push('Він вертлявий, ти мажеш. Ухилянтство не дасть йому так викручуватися.');
  if(!(p.moves||[]).length)t.push('Обери прийом за лють, він сильно рятує.');
  t.splice(2);t.push('Не виходить — підкачайся на махачі або візьми аптечок і енергетик у барі.');
  const fn=e.name||'',w=m.who||'',bad=!w||w==='Бос'||w==='Ти'||fn.includes(w.split(' ').pop())||w.includes(fn.split(' ')[0]),who=bad?'Бармен Сєрий':w;
  return `<p class="say qtip"><b>${esc(who)}:</b> «${t.join(' ')}»</p>`;}
