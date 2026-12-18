// ---------- Рендер ----------
function syncWorld(){if(!p)return;const h=p.q.flags.horvat,N=DIST.negry;
  if(h&&h!=='joined'&&h!=='stayed'){N.host=TX.t('render.syncWorld');N.tav=TX.t('render.syncWorld.2');}else{N.host=TX.t('render.syncWorld.3');N.tav=TX.t('render.syncWorld.4');}}
const RENAME_COST=()=>50*p.lvl;
// ---------- Ачівки (колишні великодки): ключі лежать у p.eggs, лічильники в p.as ----------
const ACH_ST=()=>p.as=Object.assign({loc:[],tod:[],dl:0,sp:0,rn:0,f:{}},p.as||{});
const achF=k=>{ACH_ST().f[k]=1;};
const setKeys=()=>Object.keys(SETS),setPcs=k=>Object.keys(SBASE).filter(id=>ITEMS[id].set===k);
const ACH=[
  {k:'patches',rw:{gold:1000},c:()=>sabSt().got.includes('kraken')},
  {k:'sets',rw:{gold:1500},c:()=>setKeys().every(k=>setPcs(k).every(owned))},
  {k:'forge1',rw:{potions:3},c:()=>setKeys().some(k=>sGrade(k)>0&&sTier(k)>=TMAX)},
  {k:'forgeAll',rw:{gold:5000},c:()=>setKeys().every(k=>sTier(k)>=TMAX)},
  {k:'wards',rw:{gold:500},c:()=>Object.values(WARD_I).every(owned)},
  {k:'story',rw:{potions:3},c:()=>storyDone()},
  {k:'kia',rw:{gold:1000},c:()=>typeof KIA!=='undefined'&&kiaSt().s>=KIA.length},
  {k:'sides',rw:{gold:800},c:()=>SIDE.filter(s=>s.loc&&s.goal).every(s=>p.q.done.includes(s.id))},
  {k:'raids',rw:{potions:3},c:()=>Object.keys(INST).every(k=>p.instDone&&p.instDone[k])},
  {k:'nopot',rw:{gold:300},c:()=>ACH_ST().f.nopot},
  {k:'close',rw:{potions:2},c:()=>ACH_ST().f.close},
  {k:'clean',rw:{gold:300},c:()=>ACH_ST().f.clean},
  {k:'fast',rw:{gold:200},c:()=>ACH_ST().f.fast},
  {k:'crit5',rw:{gold:300},c:()=>ACH_ST().f.crit5},
  {k:'streak',rw:{potions:2},c:()=>(p.streak||0)>=10},
  {k:'david',rw:{gold:500},c:()=>ACH_ST().f.david},
  {k:'w100',rw:{gold:300},c:()=>p.wins>=100},
  {k:'w500',rw:{gold:1000},c:()=>p.wins>=500},
  {k:'w1000',rw:{gold:3000},c:()=>p.wins>=1000},
  {k:'dist',rw:{gold:300},c:()=>Object.keys(DIST).every(d=>ACH_ST().loc.includes(d))},
  {k:'tod',rw:{potions:2},c:()=>ACH_ST().tod.length>=PERIODS.length},
  {k:'gamble',x:'dice',rw:{potions:1},c:()=>ACH_ST().dl>=1000},
  {k:'rich',rw:{potions:3},c:()=>p.gold>=30000},
  {k:'shop',rw:{gold:1000},c:()=>ACH_ST().sp>=50000},
  {k:'rename',rw:{gold:100},c:()=>ACH_ST().rn>=3},
  // секретні: видно лише підказку, поки не знайдеш
  {k:'map',sec:1},{k:'dice',x:'dice2',sec:1},{k:'klima',sec:1},{k:'loser',sec:1},{k:'name',sec:1},{k:'cowboy',sec:1},{k:'coliad',sec:1}];
const EGGS=ACH.length;
const achT=A=>A.sec?EGG_T[A.k]:TX.t('ach.'+(A.x||A.k)+'.t'),achD=A=>A.sec?EGG_D[A.k]:TX.t('ach.'+(A.x||A.k)+'.d'),achH=A=>TX.t('ach.'+(A.x||A.k)+'.h');
function egg(k,t,txt,rw){if(!p||(p.eggs=p.eggs||[]).includes(k))return false;p.eggs.push(k);(p.eggT=p.eggT||{})[k]=[t,txt];if(rw)giveRw(rw);state.egg={t,txt,rw:rw?rwText(rw):'',n:p.eggs.length};save();return true;}
// перевіряємо лише несекретні; за раз — одна, решта вискочить наступним рендером
function checkAch(){if(!p||!p.cls||state.egg||state.scene||state.travel||state.fight)return;const S=ACH_ST();if(!S.loc.includes(p.loc))S.loc.push(p.loc);
  for(const A of ACH){if(A.sec||(p.eggs||[]).includes(A.k))continue;let ok=false;try{ok=!!A.c();}catch(e){}if(ok){egg(A.k,achT(A),achD(A),A.rw);return;}}}
const EGG_T={get map(){return TX.t('egg.title.map')},get dice(){return TX.t('egg.title.dice')},get klima(){return TX.t('egg.title.klima')},get loser(){return TX.t('egg.title.loser')},name:'Знайоме ім’я',get cowboy(){return TX.t('egg.title.cowboy')},get coliad(){return TX.t('egg.title.coliad')}};
const EGG_D={
  get map(){return TX.t('egg.desc.map')},
  get dice(){return TX.t('egg.desc.dice')},
  get klima(){return TX.t('egg.desc.klima')},
  get loser(){return TX.t('egg.desc.loser')},
  name:'В імені героя є знайоме ім’я',
  get cowboy(){return TX.t('egg.desc.cowboy')},
  get coliad(){return TX.t('egg.desc.coliad')}
};
function viewEggs(){
  const got=p.eggs||[],T=p.eggT||{};
  const li=ACH.map(A=>{const g=got.includes(A.k);
    if(g)return `<li class="ach-ok"><b>${esc(T[A.k]?.[0]||achT(A))}</b><small class="muted">${esc(achD(A))}</small></li>`;
    return `<li class="ach-no"><b>${A.sec?TX.t('ach.secret'):esc(achT(A))}</b><small class="muted">${esc(achH(A))}</small></li>`;}).join('');
  return `<div class="modal" role="dialog" aria-label="Ачівки"><div class="panel egg pop" style="max-width:520px;width:100%;max-height:85vh;overflow:auto;display:flex;flex-direction:column;gap:10px">
  <div class="lbl">${TX.t('render.viewEggs')} ${got.length} ${TX.t('render.viewEggs.2')} ${EGGS}</div><ul class="egg-l ach-l">${li}</ul><button class="btn main" data-act="eggsx" style="align-self:flex-start">${TX.t('render.viewEggs.3')}</button></div></div>`;}
function viewEgg(){const E=state.egg;return `<div class="modal" role="dialog" aria-label="Ачівка"><div class="panel egg pop" style="max-width:480px;width:100%;display:flex;flex-direction:column;gap:10px">
  <div class="lbl">${TX.t('render.viewEgg')} ${E.n} ${TX.t('render.viewEgg.2')} ${EGGS}</div><h2>${E.t}</h2><p class="say">${E.txt}</p>${E.rw?`<p class="coin">${E.rw}</p>`:''}<button class="btn main" data-act="eggok" style="align-self:flex-start">${TX.t('render.viewEgg.3')}</button></div></div>`;}
const NAME_EGG={'тоха':TX.list([()=>TX.t('egg.name.тоха'),()=>TX.t('egg.name.тоха.2'),{potions:2}],[0,1]),
  'бос':TX.list([()=>TX.t('egg.name.бос'),()=>TX.t('egg.name.бос.2'),{gold:150}],[0,1]),
  'хорват':TX.list([()=>TX.t('egg.name.хорват'),()=>TX.t('egg.name.хорват.2'),{gold:300}],[0,1]),
  'зюзік':TX.list([()=>TX.t('egg.name.зюзік'),()=>TX.t('egg.name.зюзік.2'),{xp:100}],[0,1]),
  'некроз':TX.list([()=>TX.t('egg.name.некроз'),()=>TX.t('egg.name.некроз.2'),{potions:3}],[0,1])};
function checkEggs(){if(!p||state.egg||state.scene||state.travel||!p.cls)return;const nm=p.name.toLowerCase();for(const k in NAME_EGG)if(nm.includes(k)){const E=NAME_EGG[k];if(egg('name',E[0],E[1],E[2]))return;}
  if(p.equip.armor&&ITEMS[p.equip.armor]&&ITEMS[p.equip.armor].original==='Кожанка Равновєсія'&&p.equip.boots&&ITEMS[p.equip.boots]&&ITEMS[p.equip.boots].original==='Ковбойські сапогі')
    egg('cowboy',TX.t('egg.cowboy.title'),TX.t('egg.cowboy.text'));}
function render(){applySetGrades(p&&p.sg);if(p)document.documentElement.className=document.documentElement.className.replace(/\btod-\w+/g,'').trim()+' tod-'+todK();syncWorld();if(state.sel)setTimeout(placePop,0);
  const a=$('app');document.body.classList.add('nohov');
  if(state.screen==='create')a.innerHTML=viewCreate();
  else if(state.screen==='fight'){a.innerHTML=viewHeader(true)+viewFight()+chestOverlay();Stage.attach($('stageHost'));fitStage();}
  else{if(!state.scene&&p.kia&&p.kia.cq)kiaPlay();if(!state.scene&&!p.q.msg&&sceneAct()>(p.seenAct||0))state.scene={act:sceneAct(),i:0};
    checkEggs();checkAch();a.innerHTML=viewHeader(false)+viewTabs()+`<div class="citybody">${(MBAR='',viewCity())}</div>`+MBAR+(state.travel?viewTravel():state.scene?viewScene():'')+(!p.cls&&!state.scene&&!state.travel?viewClassModal():'')+(p.cls&&!state.scene&&!state.travel&&!p.q.msg?viewGrowModal():'')+(p.cls&&!state.scene&&!state.travel&&p.q.msg?viewQuestMsg():'')+(state.egg&&!state.scene&&!state.travel&&!p.q.msg?viewEgg():'')+(state.eggs&&!state.egg&&!state.scene&&!state.travel&&!p.q.msg?viewEggs():'');if($('doll'))ensureLoop();if(state.scene){fitComic();state.scene.sh=1;}}
}
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2600);}

function viewCreate(){
  return `<div class="create">
  <div class="chead"><div><div class="lbl">${TX.t('render.viewCreate')}</div><h1>${TX.t('render.viewCreate.2')}</h1>
    <p class="say">${TX.t('render.viewCreate.3')}</p></div>
    ${typeof cloudPanel==='function'?cloudPanel():''}</div>
  <div class="crgrid">
   <div class="panel cr-a"><h2>${TX.t('render.viewCreate.4')}</h2>
    <label class="lbl" for="nm">${TX.t('render.viewCreate.5')}</label>
    <input id="nm" maxlength="20" placeholder="Напр. Вадим Сокира" value="${esc(draft.name)}">
    <div class="lbl">${TX.t('render.viewCreate.6')}</div>${sexPick(draft.fem,'dsex')}
    <div class="lbl">${TX.t('render.viewCreate.7')}</div>${ptPick(draft.pt||0,'dpt',draft.fem)}</div>
   <div class="panel cr-b"><h2>${TX.t('render.viewCreate.8')}</h2>${clsPick(draft.cls,'dcls',draft.fem)}</div>
   <div class="panel cr-c"><div class="row"><h2 class="grow">${TX.t('render.viewCreate.9')}</h2><span class="pts">${TX.t('render.viewCreate.10')} ${draft.free}</span></div>
    <div class="crst">${Object.keys(STATS).map(k=>`<div class="statline"><div><div>${STATS[k]}</div><div class="desc">${STAT_DESC[k]}</div></div>
      <button class="btn sm" data-act="cdec" data-k="${k}" ${draft.base[k]<=3?'disabled':''} aria-label="Зменшити">−</button>
      <div class="row" style="gap:8px"><b class="num" style="min-width:24px;text-align:center">${draft.base[k]}</b>
      <button class="btn sm" data-act="cinc" data-k="${k}" ${draft.free<=0?'disabled':''} aria-label="Збільшити">+</button></div></div>`).join('')}</div></div>
  </div>
  <button class="btn main cgo" data-act="create">${TX.t('render.viewCreate.11')}</button>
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
      ${bar('hp',p.hp/d.maxHp*100,TX.t('render.viewHeader.6'),`${Math.floor(p.hp)} / ${d.maxHp}`,'hpText','hpFill')}
      ${bar('xp',p.xp/need*100,TX.t('render.viewHeader.7'),`${p.xp} / ${need}`)}
      ${bar('tired',p.tired||0,TX.t('render.viewHeader.8'),`${TIRED_W[tiredPen()]} · ${Math.round(p.tired||0)}%`,'tiredText','tiredFill',TIRED_W[tiredPen()])}
    </div>
    <div class="mtop"><b class="mnm">${esc(p.name)}</b><span class="lvlb">${p.lvl}</span>${p.cls?clsTag(p.cls,p.cls,1,p.fem):''}<span class="mres"><b class="coin">${p.gold}</b> ${TX.t('render.viewHeader')} <b>${p.potions}</b> ${TX.t('render.viewHeader.2')} <b>${p.wins}/${p.losses}</b></span></div>
    ${inFight?'':`<div class="mfoot"><span class="mloc">${dist().n} · ${clockTxt()}</span><span class="cbtns"><button class="btn sm" data-act="wait">${TX.t('render.viewHeader.9')}</button><button class="btn sm thbtn" data-act="theme" title="Світла чи темна тема">${document.documentElement.dataset.th==='dark'?'☀':'☾'}</button></span></div>`}
    <div class="hstats"><div class="hs"><small>${TX.t('render.viewHeader.3')}</small><b class="coin">${p.gold}</b></div><div class="hs"><small>${TX.t('render.viewHeader.4')}</small><b class="num">${p.potions}</b></div><div class="hs"><small>${TX.t('render.viewHeader.5')}</small><b class="num">${p.wins}/${p.losses}</b></div></div>
  </div>`;
}
function flagsPanel(){const f=p.q.flags,a=Object.keys(FLAG_TXT).filter(k=>f[k]&&FLAG_TXT[k][f[k]]).map(k=>FLAG_TXT[k][f[k]]);if(!a.length)return '';
  return `<details class="panel flags" style="margin-top:12px;max-width:720px"><summary class="lbl">${TX.t('render.flagsPanel')}${a.length})</summary><ul>${a.map(t=>`<li>${t}</li>`).join('')}</ul></details>`;}
const NPC_TALK={'Старий боксер':TX.list([()=>TX.t('render.NPC_TALK.Старий_боксер'),()=>TX.t('render.NPC_TALK.Старий_боксер.2')],[0,1]),'Сєрий':TX.list([()=>TX.t('render.NPC_TALK.Сєрий'),()=>TX.t('render.NPC_TALK.Сєрий.2')],[0,1]),'Блат':TX.list([()=>TX.t('render.NPC_TALK.Блат'),()=>TX.t('render.NPC_TALK.Блат.2')],[0,1]),
 'Едік':TX.list([()=>TX.t('render.NPC_TALK.Едік'),()=>TX.t('render.NPC_TALK.Едік.2')],[0,1]),get 'Юра'(){return [TX.t('render.NPC_TALK.Юра'),zhoraBeat()?TX.t('render.NPC_TALK.Юра.2'):TX.t('render.NPC_TALK.Юра.3')];},'Назарчік':TX.list([()=>TX.t('render.NPC_TALK.Назарчік'),()=>TX.t('render.NPC_TALK.Назарчік.2')],[0,1]),
 'Дикій':TX.list([()=>TX.t('render.NPC_TALK.Дикій'),()=>TX.t('render.NPC_TALK.Дикій.2')],[0,1]),'Ірина':TX.list([()=>TX.t('render.NPC_TALK.Ірина'),()=>TX.t('render.NPC_TALK.Ірина.2')],[0,1]),
 'Людка':TX.list([()=>TX.t('render.NPC_TALK.Людка'),()=>TX.t('render.NPC_TALK.Людка.2')],[0,1]),'Тамара':TX.list([()=>TX.t('render.NPC_TALK.Тамара'),()=>TX.t('render.NPC_TALK.Тамара.2')],[0,1]),
 'Вадя':TX.list([()=>TX.t('render.NPC_TALK.Вадя'),()=>TX.t('render.NPC_TALK.Вадя.2')],[0,1]),'Алла':TX.list([()=>TX.t('render.NPC_TALK.Алла'),()=>TX.t('render.NPC_TALK.Алла.2')],[0,1]),
 'Захар':TX.list([()=>TX.t('render.NPC_TALK.Захар'),()=>TX.t('render.NPC_TALK.Захар.2')],[0,1]),'Миколайович':TX.list([()=>TX.t('render.NPC_TALK.Миколайович'),()=>TX.t('render.NPC_TALK.Миколайович.2')],[0,1]),
 'Свєтка':TX.list([()=>TX.t('render.NPC_TALK.Свєтка'),()=>TX.t('render.NPC_TALK.Свєтка.2')],[0,1]),'Ромічь':TX.list([()=>TX.t('render.NPC_TALK.Ромічь'),()=>TX.t('render.NPC_TALK.Ромічь.2')],[0,1]),
 'Зюзік':TX.list([()=>TX.t('render.NPC_TALK.Зюзік'),()=>TX.t('render.NPC_TALK.Зюзік.2')],[0,1]),'Тарас':TX.list([()=>TX.t('render.NPC_TALK.Тарас'),()=>TX.t('render.NPC_TALK.Тарас.2')],[0,1]),
 'Вєталь':TX.list([()=>TX.t('render.NPC_TALK.Вєталь'),()=>TX.t('render.NPC_TALK.Вєталь.2')],[0,1]),'Вада':TX.list([()=>TX.t('render.NPC_TALK.Вада'),()=>TX.t('render.NPC_TALK.Вада.2')],[0,1]),
 'Джаст':TX.list([()=>TX.t('render.NPC_TALK.Джаст'),()=>TX.t('render.NPC_TALK.Джаст.2')],[0,1]),'Анатоліч':TX.list([()=>TX.t('render.NPC_TALK.Анатоліч'),()=>TX.t('render.NPC_TALK.Анатоліч.2')],[0,1]),
 'Палич':TX.list([()=>TX.t('render.NPC_TALK.Палич'),()=>TX.t('render.NPC_TALK.Палич.2')],[0,1])};
const npcTalk=w=>{const k=Object.keys(NPC_TALK).find(x=>w.includes(x));return k?NPC_TALK[k]:[TX.t('render.npcTalk'),TX.t('render.npcTalk.2')];};
function merchFace(M,cls,size){if(M.rpt!=null)return rptImg(M.rpt,cls);const q=ptKey(M.who);return q?ptImg(q,cls):sprBox(M.look,size);}
function npcFace(w,big){if(/Старий боксер/.test(w))return rptImg(EV_PT.veteran,big?'qpt npbig':'qpt');const q=ptKey(w);if(q)return ptImg(q,big?'qpt npbig':'qpt');const k=Object.keys(NPC_LOOK).find(x=>w.includes(x));return sprBox(k?NPC_LOOK[k]:{spr:'gop',filter:'none'},big?96:72);}
const SAB_HOME={'Назарчік':'posyolok','Едік':'bazar','Юра':'bazar','Старий боксер':'center','Сєрий':'center','Блат':'center','Зюзік':'negry','Дикій':'negry'};
function sabOffer(w,here){const Z=sabSt(),S=SAB[Z.i];return S&&S.who===w&&SAB_HOME[w]===here&&p.lvl>=S.lvl&&(!S.when||S.when===curPeriod())?S:null;}
function npcState(w,here){{const S=sabOffer(w,here);if(S&&sabSt().heard!==S.id)return 'new';}const qs=SIDE.filter(s=>s.who===w&&s.loc===here);
  if(qs.some(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl&&qDone(s)))return 'ready';
  if(qs.some(s=>!p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl))return 'new';
  if(qs.some(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)))return 'wip';return '';}
const talResetCost=()=>40*p.lvl;
const NPC_IDLE={get 'Сєрий'(){return TX.t('render.NPC_IDLE.Сєрий')},get 'Едік'(){return TX.t('render.NPC_IDLE.Едік')},get 'Людка'(){return TX.t('render.NPC_IDLE.Людка')},get 'Вада'(){return TX.t('render.NPC_IDLE.Вада')},get 'Палич'(){return TX.t('render.NPC_IDLE.Палич')}};
function viewNpc(w,here){const [role,hi]=npcTalk(w),qs=SIDE.filter(s=>s.who===w&&s.loc===here);
  const ready=qs.filter(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl&&qDone(s)),
    wip=qs.filter(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&!ready.includes(s)),
    open=qs.filter(s=>!p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl),
    lock=qs.filter(s=>!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)&&p.lvl<s.lvl).sort((a,b)=>a.lvl-b.lvl)[0];
  let b='';const SO=sabOffer(w,here),Zs=sabSt();
  if(SO&&Zs.heard!==SO.id)b+=`<div class="dline"><p class="say">«${SO.intro}»</p><div class="opts"><button class="btn main" data-act="sabok">${TX.t('render.viewNpc')}</button><button class="btn" data-act="npc" data-k="">${TX.t('render.viewNpc.2')}</button></div></div>`;
  else if(SO)b+=`<div class="dline"><p class="say">${TX.t('render.viewNpc.3')} ${DIST[SO.loc].n}, ${SO.place}${TX.t('render.viewNpc.4')}</p></div>`;
  if(/Блат/.test(w)&&p.talents.length)b+=`<div class="dline"><p class="say">${TX.t('render.viewNpc.5')}</p><div class="opts"><button class="btn" data-act="talreset" ${p.gold<talResetCost()?'disabled':''}>${TX.t('render.viewNpc.6')} ${talResetCost()} ${TX.t('render.viewNpc.7')}</button></div></div>`;
  ready.forEach(s=>{b+=`<div class="dline"><p class="say">${TX.t('render.viewNpc.8')}${s.title}${TX.t('render.viewNpc.9')}</p>
    <div class="opts"><button class="btn main" data-act="claim" data-k="${s.id}">${TX.t('render.viewNpc.10')} ${rwText(s.rw)}</button></div></div>`;});
  wip.forEach(s=>{const pr=p.lvl>=s.lvl?qProg(s):0,n=qNeed(s);b+=`<div class="dline"><p class="say">«${p.lvl<s.lvl?TX.t('render.waitJob',[s.lvl]):s.goal.t==='visit'?`Ти ще тут? Тебе вже чекають у районі «${DIST[s.goal.to].n}».`:s.goal.t==='fetch'?`Ну шо, знайшов «${QI[s.goal.k].n}»? Розпитай людей, хтось та й знає.`:'Ну як, просувається? Я почекаю.'}»</p>
    <div class="item-meta">${s.title} · ${goalText(s.goal)} · <span class="num">${pr}/${n}</span></div></div>`;});
  open.forEach(s=>{b+=`<div class="dline"><p class="say">«${s.d}»</p><div class="item-meta">${s.title} · ${goalText(s.goal)} · ${rwText(s.rw)}</div>
    <div class="opts"><button class="btn main" data-act="take" data-k="${s.id}">${TX.t('render.viewNpc.11')}</button><button class="btn" data-act="npc" data-k="">${TX.t('render.viewNpc.12')}</button></div></div>`;});
  if(!b)b=`<div class="dline"><p class="say">«${qs.length&&qs.every(s=>p.q.done.includes(s.id))?'Ти й так мені багато поміг. Заходь, як будеш поруч.':lock?TX.t('render.nextJob',[lock.lvl]):'Поки роботи нема. Заходь пізніше.'}»</p></div>`;
  return `<div class="panel pop" style="margin-top:16px"><div class="dlg">${npcFace(w,1)}<div class="grow" style="min-width:0"><div class="row"><div class="grow"><h2 style="margin:0">${esc(w)}</h2><div class="muted">${role}</div></div>
    <button class="btn sm" data-act="npc" data-k="">${TX.t('render.viewNpc.13')}</button></div><p class="say hi">«${!ready.length&&!wip.length&&!open.length&&!SO&&NPC_IDLE[w]||hi}»</p>${b}</div></div></div>`;}
function doneLine(m){const h=[...m.id].reduce((a,c)=>a+c.charCodeAt(0),0);
  if(m.who==='Ти')return {self:1,t:[TX.t('render.doneLine.t'),TX.t('render.doneLine.t.2')][h%2]};
  const L=m.goal.t==='story'?[TX.t('render.doneLine'),TX.t('render.doneLine.2'),TX.t('render.doneLine.3')]
    :m.goal.t==='go'||m.goal.t==='visit'?[TX.t('render.doneLine.4'),TX.t('render.doneLine.5')]
    :[TX.t('render.doneLine.6'),TX.t('render.doneLine.7'),TX.t('render.doneLine.8'),TX.t('render.doneLine.9')];
  return {t:L[h%L.length]};}
function storyWait(m){
  if(m.who.startsWith('Едік'))return TX.t(knownEdik()?'render.edikAgain':'render.edikFirst');
  if(m.who==='Тоха'||['m11z','m047','mDouble','mBasement'].includes(m.id))return TX.t('main.'+m.id+'.wait');
  return LOCK_SAY[[...m.id].reduce((a,c)=>a+c.charCodeAt(0),0)%LOCK_SAY.length];
}
const LOCK_SAY=TX.list([()=>TX.t('render.LOCK_SAY'),()=>TX.t('render.LOCK_SAY.2'),()=>TX.t('render.LOCK_SAY.3'),()=>TX.t('render.LOCK_SAY.4')],[0,1,2,3]);
// Підсумок завдання: вікно поверх кадру, на якому скінчилась катсцена, або поверх затемненого міста.
function viewQuestMsg(){const m=p.q.msg,bg=m.bg&&/^assets\/[\w\/.-]+$/.test(m.bg)?m.bg:'';
  return `<div class="modal qmsg${bg?' qbg':''}" role="dialog" aria-label="${esc(m.title||'')}"${bg?` style="--qbg:url('${bg}')"`:''}>
    <div class="panel pop qmsgp"><div class="lbl">${m.lbl?esc(m.lbl):TX.t('render.viewStory.2')+esc(m.title)}</div>
      ${m.text?`<p class="say">${m.text}</p>`:''}${m.rw?`<p class="coin">${m.rw}</p>`:''}<button class="btn main" data-act="msgok">${TX.t('render.viewStory')}</button></div></div>`;}
function viewStory(){
  let h='';
  const m=curMain();
  if(!m){h+=`<div class="actban">${actImg(9)}<span class="acap">${TX.t('render.viewStory.3')}</span><div class="actt"><h2>${TX.t('render.viewStory.4')}</h2></div></div>${kiaPanel()}
    <div class="panel pop" style="display:flex;flex-direction:column;gap:10px"><p class="say">${TX.t('render.viewStory.5')}</p>
    <button class="btn sm" data-act="replayend" style="align-self:flex-start">${TX.t('render.viewStory.6')}</button></div>
    <details class="panel flags" style="margin-top:12px;max-width:720px"><summary class="lbl">${TX.t('render.viewStory.7')}</summary>${endingText().map(t=>`<p class="say">${t}</p>`).join('')}</details>${flagsPanel()}`;}
  else{
    h+=`<div class="actban">${actImg(m.act)}<b class="actno" aria-hidden="true">${m.act}</b><span class="acap">${TX.t('render.viewStory.8')} ${m.act}</span><div class="actt"><h2>${ACTS[m.act]}</h2></div></div>`;
    h+=`<div class="panel pop quest"><div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(m.who)}
      <div class="grow"><div class="lbl">${esc(TX.display(m.who))}</div>${p.lvl<m.lvl?`<p class="say">«${storyWait(m)}»</p>`:`<h3 style="font-size:20px;margin:2px 0 6px">${m.title}</h3>${m.goal.t!=='choice'&&p.lvl>=m.lvl&&qDone(m)?(d=>d.self?`<p class="say">${d.t}</p>`:`<p class="say">«${d.t}»</p>`)(doneLine(m)):`<p class="say">${tx(m.intro)}</p>`}`}</div></div>`;
    if(p.lvl<m.lvl)h+=`<p class="lockmsg">${TX.t('render.viewStory.9')} ${m.lvl}${TX.t('render.viewStory.10')}</p>`;
    else if(m.goal.t==='choice')h+=`<div class="chs">${m.choices.map((c,i)=>c.if&&!c.if(p.q.flags)?'':`<div class="ch"><button class="btn" data-act="choose" data-i="${i}" ${c.cost&&p.gold<c.cost?'disabled':''}>${c.label}</button></div>`).join('')}</div>`;
    else if(qDone(m))h+=`<div class="row"><span class="muted grow">${TX.t('render.viewStory.11')} ${rwText(m.rw)}</span><button class="btn main" data-act="claim" data-k="${m.id}">${TX.t('render.viewStory.12')}</button></div>`;
    else{const pr=qProg(m),n=qNeed(m);
      h+=`<div><div class="row" style="gap:8px;margin-bottom:6px"><span class="grow">${goalText(m.goal)}</span>${m.goal.t!=='story'?`<span class="num">${pr} / ${n}</span>`:''}</div>
        ${m.goal.t!=='story'?`<div class="bar xp"><i style="width:${pr/n*100}%"></i></div>`:''}</div>
        <div class="row"><span class="muted grow">${TX.t('render.viewStory.13')} ${rwText(m.rw)}</span>
        ${qDone(m)?`<button class="btn main" data-act="claim" data-k="${m.id}">${TX.t('render.viewStory.14')}</button>`:m.goal.t==='story'?`<button class="btn main" data-act="sfight">${TX.t('render.viewStory.15')} ${esc(qFoe(m).name)}${TX.t('render.viewStory.16')} ${m.act>=4?Math.max(qFoe(m).lvl,p.lvl):qFoe(m).lvl}${m.foes&&m.foes().length>1?TX.t('render.viewStory.17', [qFi(m)+1,m.foes().length]):''}</button>${storyTip(m)}`:''}</div>`;}
    h+='</div>';}
  const here=p.loc||'center',look=w=>{const q=ptKey(w);if(q)return ptImg(q,'mqpt');const k=Object.keys(NPC_LOOK).find(x=>w.includes(x));return sprBox(k?NPC_LOOK[k]:{spr:'gop',filter:'none'},44);};
  const mine=SIDE.filter(s=>p.q.taken.includes(s.id)&&!p.q.done.includes(s.id));
  const elsewhere=Object.keys(DIST).filter(d=>d!==here&&p.lvl>=DIST[d].lvl).map(d=>[d,SIDE.filter(s=>s.loc===d&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length]).filter(x=>x[1]);
  const folk=[...new Set(SIDE.filter(s=>s.loc===here).map(s=>s.who))];
  if(state.npc&&!folk.includes(state.npc))state.npc=null;
  if(state.npc)h+=viewNpc(state.npc,here);
  else h+=`<div class="panel" style="margin-top:16px"><div class="row" style="margin-bottom:8px"><h2 class="grow">${TX.t('render.viewStory.18')} ${DIST[here].n}</h2><span class="muted">${TX.t('render.viewStory.19')} ${p.q.done.length} ${TX.t('render.viewStory.20')} ${SIDE.length}</span></div>
    ${folk.length?`<div class="npcs">${folk.map(w=>{const st=npcState(w,here),[role]=npcTalk(w);return `<button class="npc ${st?'':'dim'}" data-act="npc" data-k="${esc(w)}">${npcFace(w)}<b>${esc(w)}</b><small>${role}</small>${st==='new'?'<i class="mk">!</i>':st==='ready'?'<i class="mk ok">✓</i>':st==='wip'?'<i class="mk wip">…</i>':''}</button>`;}).join('')}</div>`:'<p class="muted">Тут ніхто не шукає помічника.</p>'}
    ${elsewhere.length?`<p class="help" style="margin:10px 0 0">${TX.t('render.viewStory.21')} ${elsewhere.map(([d,n])=>`${DIST[d].n} (${n})`).join(', ')}.</p>`:''}</div>`;
  const Zs=sabSt(),SS=SAB[Zs.i],sabOn=SS&&Zs.heard===SS.id&&p.lvl>=SS.lvl,sabLead=SS&&!sabOn&&SS.hook&&p.lvl>=SS.lvl&&Zs.i>0;
  if(mine.length||sabOn||sabLead)h+=`<div class="panel" style="margin-top:16px"><h2 style="margin-bottom:4px">${TX.t('render.viewStory.22')}</h2>
    ${sabOn?`<div class="item qrow"><div class="irow">${look(SS.who)}<div style="min-width:0"><div class="item-name">${SS.title} <span class="muted">· ${TX.display(SS.who)}</span></div><div class="item-meta">${DIST[SS.loc].n}, ${SS.place}${SS.foes.length>1?` · бій ${Zs.f+1} з ${SS.foes.length}`:''}</div></div></div>${p.loc===SS.loc?`<button class="btn sm main" data-act="zfight">До бою</button>`:'<span></span>'}</div>`:''}
    ${sabLead?`<div class="item qrow"><div class="irow">${look(SS.who)}<div style="min-width:0"><div class="item-name">${TX.t('render.viewStory.23')} <span class="muted">${TX.t('render.viewStory.24')}</span></div><div class="item-meta">${SS.hook}</div></div></div><span></span></div>`:''}
    ${mine.map(s=>{const on=p.lvl>=s.lvl,pr=on?qProg(s):0,n=qNeed(s),dn=on&&qDone(s),ok=dn&&s.loc===here;
      return `<div class="item qrow"><div class="irow">${look(s.who)}<div style="min-width:0"><div class="item-name">${s.title} <span class="muted">· ${TX.display(s.who)}, ${DIST[s.loc].n}</span></div>
        <div class="item-meta">${on?goalText(s.goal):TX.t('render.waitJob',[s.lvl])} · <span class="num">${pr}/${n}</span> · ${rwText(s.rw)}</div>
        ${dn&&!ok?`<div class="qd" style="color:var(--brass)">Готово. Здати: ${TX.display(s.who)} (${DIST[s.loc].n})</div>`:''}</div></div>
        ${ok?`<button class="btn sm main" data-act="npc" data-k="${esc(TX.display(s.who))}">Здати</button>`:'<span></span>'}</div>`}).join('')}</div>`;
  return h;
}
// чутки, які гравець уже чув у барі: зберігаємо короткий хеш тексту
const rumH=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h.toString(36);};
function rumNew(){const r=rumorNow(p.loc,0);if(!r)return false;const h=rumH(r),H=p.rh||(p.rh=[]);
  if(state.tab==='tavern'){if(!H.includes(h)){H.push(h);if(H.length>300)H.splice(0,H.length-300);}return false;}return !H.includes(h);}
function viewTabs(){const claim=activeQuests().some(qReady)||kiaReady()||!!p.q.msg||(curMain()&&curMain().goal.t==='choice'&&p.lvl>=curMain().lvl);
  const t={map:TX.t('render.viewTabs.map'),story:TX.t('render.viewTabs.story'),arena:TX.t('render.viewTabs.arena'),char:TX.t('render.viewTabs.char'),shop:TX.t('render.viewTabs.shop'),tavern:TX.t('render.viewTabs.tavern')};
  // наліпки на вкладках: що чекає на гравця
  const nNew=SIDE.filter(s=>s.loc===p.loc&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length,
    elseRdy=activeQuests().some(q=>q.loc&&q.loc!==p.loc&&qDone(q)),newIt=p.bag.some(id=>!(p.seen||[]).includes(id));
  // ✓ є що здати, ! щось нове, + є куди вкласти очки чи прийоми, ★ на махачі рідкісний суперник, … у барі нова чутка
  const rareOpp=(state.opps||[]).some(e=>e&&e.arch==='Рідкісний'),newRum=rumNew();
  const tb={map:[elseRdy&&['✓','rdy']],arena:[rareOpp&&['★','rare']],tavern:[newRum&&['…']],story:[claim&&['✓','rdy'],nNew&&['!']],char:[(p.free||p.talentPts)&&['+'],newIt&&['!']]};
  const m=curMain(),gk=m&&Object.keys(NPC_LOOK).find(x=>m.who.includes(x));
  const D=dist();const dot={map:elseRdy,arena:rareOpp,tavern:newRum,story:!!(claim||nNew),char:!!(p.free||p.talentPts||newIt)};
  const loc={map:[bgPath(D.bg),{spr:'gop',filter:'saturate(.6)'},TX.t('render.viewTabs.map.2', [D.n])],story:[m?BANNER[m.act]:BANNER[7],gk?NPC_LOOK[gk]:NPC_LOOK['Тоха'],m?ACTS[m.act]:TX.t('render.viewTabs.story.2'),m?m.who:'Тоха'],arena:[bgPath(D.rbg||D.bg),{spr:'gop5',filter:'none'},`${D.n} · ${D.ring}`],
    char:[BANNER[7],heroLook(),TX.t('render.viewTabs.char.2', [p.lvl,p.cls])],shop:[SHOP_BG[p.loc]?bgPath(SHOP_BG[p.loc]):BGS[5],MERCH[D.merch[0]].look,TX.t('render.viewTabs.shop.2', [D.merch.length]),MERCH[D.merch[0]].who],tavern:[TAV_BG[p.loc]?bgPath(TAV_BG[p.loc]):BGS[1],NPC_LOOK[D.host]||NPC_LOOK['Сєрий'],D.tav,D.host]};
  return `<nav class="hub" aria-label="Місто">${Object.entries(t).map(([k,v])=>`<button class="loc ${state.tab===k?'on':''}" data-act="tab" data-k="${k}" style="--bg:url(${loc[k][0]})">
    ${k==='char'?`<span class="locsp lpt">${heroPt('tpt')}</span>`:k==='shop'&&MERCH[D.merch[0]].rpt!=null?`<span class="locsp lpt">${rptImg(MERCH[D.merch[0]].rpt,'tpt')}</span>`:ptKey(loc[k][3])?`<span class="locsp lpt">${ptImg(ptKey(loc[k][3]),'tpt')}</span>`:''}${(b=>b.length?`<span class="tbdg">${b.map(([x,c])=>`<i class="${c||''}">${x}</i>`).join('')}</span>`:'')((tb[k]||[]).filter(Boolean))}<span class="loct"><b>${v}</b><small>${loc[k][2]}</small></span><span class="lsh">${NAVI[k]}<span>${k==='char'&&p.fem?'Героїня':NAVS[k]}</span>${dot[k]?'<i></i>':''}</span></button>`).join('')}</nav>`;}
const NAVS={get map(){return TX.t('render.NAVS.map')},get story(){return TX.t('render.NAVS.story')},get arena(){return TX.t('render.NAVS.arena')},get char(){return TX.t('render.NAVS.char')},get shop(){return TX.t('render.NAVS.shop')},get tavern(){return TX.t('render.NAVS.tavern')}};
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
    <div class="row opph" style="flex-wrap:nowrap;align-items:flex-start">${faceOf(e,'qpt',64)}<div class="grow" style="min-width:0"><h3>${esc(TX.display(e.name))}</h3><div class="crow">${clsTag(e.arch,clsOf(e),0,e.fem).replace('tag stip ','tag stip '+(e.boss?'b ':''))}</div><div class="muted olvl">${TX.t('render.oppCard')} ${e.lvl}</div><div class="muted oplace">${e.place?esc(e.place):'&nbsp;'}</div></div></div>
    ${stats4(d.s)}
    <div class="kv"><dt>${TX.t('render.oppCard.2')}</dt><dd class="num">${d.maxHp}</dd><dt>${TX.t('render.oppCard.3')}</dt><dd class="num">${d.dmgMin}–${d.dmgMax}</dd>
      <dt>${TX.t('render.oppCard.4')}</dt><dd class="num">${critCh(P,d)}%</dd><dt>${TX.t('render.oppCard.5')}</dt><dd class="num">${dodgeCh(P,d)}%</dd></div>
    ${e.drop?`<p class="help" style="margin:0">${TX.t('render.oppCard.6')}</p>`:''}${e.thief?`<p class="help" style="margin:0;color:var(--brass)">${TX.t('render.oppCard.7')}</p>`:''}
    <button class="btn ${e.boss?'main':''}" data-act="attack" data-i="${i}">${e.boss?TX.t('render.oppCard.8'):TX.t('render.oppCard.9')}</button>
  </div>`;}
function arenaQuests(){const A=activeQuests().filter(q=>q.loc&&['win','crits','blocks'].includes(q.goal.t)&&!qDone(q));if(!A.length)return '';
  const here=A.filter(q=>!q.goal.at||q.goal.at===p.loc),away=A.filter(q=>q.goal.at&&q.goal.at!==p.loc);
  return `<div class="panel aq" style="margin-bottom:12px">${here.map(q=>`<div class="aql"><b>${q.title}</b> <span class="muted">· ${goalText(q.goal)}</span> <span class="num">${qProg(q)}/${qNeed(q)}</span>${q.goal.at?' <span class="tag cheap">ти тут</span>':''}</div>`).join('')}
    ${away.map(q=>`<div class="aql muted"><b>${q.title}</b> · бої рахуються лише в районі «${DIST[q.goal.at].n}». <button class="btn sm" data-act="tab" data-k="map">На мапу</button></div>`).join('')}</div>`;}
function viewArena(){
  if(!state.opps.length)rollOpps();
  const bOff=Math.max(dist().off,activeQuests().some(q=>q.goal&&q.goal.boss&&q.goal.higher&&(!q.goal.at||q.goal.at===p.loc)&&!qDone(q))?0:-9);
  if(!state.boss||state.boss.loc!==p.loc||state.boss.lvl!==p.lvl+bOff){{const U=state.oppFaces||new Set(state.opps.map(faceKey));state.boss=makeArenaEnemy(p.lvl+bOff,true);for(let i=0;i<20&&U.has(faceKey(state.boss));i++)state.boss=makeArenaEnemy(p.lvl+bOff,true);}state.boss.loc=p.loc;state.boss.place=pick(dist().places);}
  const low=p.hp<maxHp()*.3&&!p.inst;preloadFighters([...state.opps,state.boss]);
  return `<div class="row" style="margin-bottom:12px"><h2 class="grow">${TX.t('render.viewArena')} ${dist().ring}</h2><button class="btn sm" data-act="reroll">${TX.t('render.viewArena.2')}</button></div>
  ${low?`<p class="panel" style="border-color:#6e2e27">${TX.t('render.viewArena.3')}</p>`:''}
  ${instPanel()}${leaguePanel()}${arenaQuests()}
  <div class="grid">${state.opps.map(oppCard).join('')}${oppCard(state.boss,'boss')}</div>
  ${p.lvl<4?`<p class="help" style="margin-top:16px"><b>${TX.t('render.viewArena.4')}</b> ${TX.t('render.viewArena.5')}</p>`:''}`;
}

function alloc(){if(!state.alloc||state.alloc.who!==p.name)state.alloc={who:p.name,a:{str:0,agi:0,int:0,end:0}};return state.alloc.a;}
function bonusSummary(d){const dm=(setN('ash')>=2?18:0)+(setN('adidas')>=2?15:0),wall=Math.round((1-(hasT('wall')?.4:1)*(setN('guard')>=4?.4:1))*100);
  const row=(t,v)=>`<dt>${t}</dt><dd class="num">${v}</dd>`;
  const sets=Object.keys(SETS).map(k=>[k,setN(k)]).filter(x=>x[1]>=2);
  return `<h3 style="margin:16px 0 4px">${TX.t('render.bonusSummary')}</h3>
  <dl class="kv bsum">${row(TX.t('render.bonusSummary.2'),'+'+d.critB+'%')}${row(TX.t('render.bonusSummary.3'),'≈'+sideCh(1,1,d.critB,75)+'%')}${row(TX.t('render.bonusSummary.4'),'+'+d.dodgeB+'%')}${row(TX.t('render.bonusSummary.5'),'≈'+sideCh(1,1,d.dodgeB,60)+'%')}${row(TX.t('render.bonusSummary.6'),d.vamp+'%',TX.t('render.bonusSummary.7'))}${row(TX.t('render.bonusSummary.8'),d.thorns+'%',TX.t('render.bonusSummary.9'))}
  ${dm?row(TX.t('render.bonusSummary.10'),'+'+dm+'%'):''}${row(TX.t('render.bonusSummary.11'),TX.t('render.bonusSummary.12'),TX.t('render.bonusSummary.13'))}${wall?row(TX.t('render.bonusSummary.14'),'−'+wall+'%'):''}${d.wc?row(TX.t('render.bonusSummary.15'),WC[d.wc].name,WC[d.wc].desc):''}
  ${p.cls?row(TX.t('render.bonusSummary.16'),p.cls,PERK_P[p.cls].d):''}${row(TX.t('render.bonusSummary.17'),`<button class="btn sm" data-act="eggs">${(p.eggs||[]).length} ${TX.t('render.bonusSummary.18')} ${EGGS}</button>`)}</dl>
  ${sets.length?`<div style="margin-top:8px">${sets.map(([k,n])=>`<div class="item-meta"><b class="rarS${sTier(k)}">${SETS[k].n}</b> ${n}/4: ${SETS[k].b2}${n>=4?'; '+SETS[k].b4:''}</div>`).join('')}</div>`:''}`;}
const SLOT_PH={get weapon(){return TX.t('render.SLOT_PH.weapon')},get helmet(){return TX.t('render.SLOT_PH.helmet')},get armor(){return TX.t('render.SLOT_PH.armor')},get belt(){return TX.t('render.SLOT_PH.belt')},get boots(){return TX.t('render.SLOT_PH.boots')},get ring(){return TX.t('render.SLOT_PH.ring')},get charm(){return TX.t('render.SLOT_PH.charm')}};
const tierCls=it=>it.set?'tS'+(it.st||1):'t'+(it.rar||0);
const scCls=it=>it&&it.set?' sc'+(it.st||1):'';
const charmKnown=()=>p&&(p.bag.some(id=>ITEMS[id]&&ITEMS[id].slot==='charm')||!!p.equip.charm);
const slotN=sl=>sl==='charm'?(charmKnown()?TX.t('render.slotN'):'?'):SLOTS[sl];
const EYE_ON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',EYE_OFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="2.4"/></svg>';
function eqTile(sl){const it=p.equip[sl]&&ITEMS[p.equip[sl]],on=state.sel&&state.sel.t==='e'&&state.sel.k===sl;
  return `<div class="etile irow ${it?tierCls(it):'empty'} ${on?'on':''}" data-act="sel" data-k="e:${sl}" role="button" tabindex="0" aria-label="${slotN(sl)}">${it?icon(it):sl==='charm'?'<span class="eph eq">?</span>':(ic3Of({base:SLOT_PH[sl]})?ic3Span(ic3Of({base:SLOT_PH[sl]}),'eph'):'')}${sl==="charm"&&!it?"":`<span class="elbl">${slotN(sl)}</span>`}${it&&effQ(it)<1?'<i class="bpen">!</i>':''}${it&&(sl==='armor'||itemLay(it))?`<button class="eyeb${gearHid(sl)?' off':''}" data-act="hidegear" data-k="${sl}" aria-label="${gearHid(sl)?'Показати на персонажі':'Сховати з персонажа'}">${gearHid(sl)?EYE_OFF:EYE_ON}</button>`:''}${on?`<div class="epop" data-act="pop">${selDetail()}</div>`:''}</div>`;}
function deltaOf(it){const A=derive({...p,me:1}),B=derive({...p,me:1,equip:{...p.equip,[it.slot]:it.id}}),sum=a=>a.reduce((x,y)=>x+y,0);
  return {hp:B.maxHp-A.maxHp,dmg:(B.dmgMin+B.dmgMax-A.dmgMin-A.dmgMax)/2,arm:sum(B.arm)-sum(A.arm),crit:B.critB-A.critB,dodge:B.dodgeB-A.dodgeB,vamp:B.vamp-A.vamp,thorns:B.thorns-A.thorns,s:Object.fromEntries(Object.keys(STATS).map(k=>[k,B.s[k]-A.s[k]]))};}
function betterScore(it){if(p.equip[it.slot]===it.id)return 0;const D=deltaOf(it);return D.hp/6+D.dmg+D.arm*.6+(D.crit+D.dodge)*.5+(D.s.agi+D.s.int)*.8+D.vamp*.5+D.thorns*.2;}
function deltaText(it){const D=deltaOf(it),ch=[],add=(n,v,u)=>{v=Math.round(v);if(v)ch.push(`<span class="${v>0?'up':'dn'}">${n} ${v>0?'+':''}${v}${u||''}</span>`);};
  add(TX.t('render.deltaText'),D.hp);add(TX.t('render.deltaText.2'),D.dmg);add(TX.t('render.deltaText.3'),D.arm);add(TX.t('render.deltaText.4'),D.crit,'%');add(TX.t('render.deltaText.5'),D.dodge,'%');for(const k in STATS)add(STAT_SH[k],D.s[k]);add(TX.t('render.deltaText.6'),D.vamp,'%');add(TX.t('render.deltaText.7'),D.thorns,'%');
  return `<div class="delta"><span class="muted">${TX.t('render.deltaText.8')}</span> ${ch.length?ch.join(''):'<span class="muted">без змін</span>'}</div>`;}
function selDetail(){const S=state.sel;if(!S)return '';let it,act='';if(S.t==='p'||S.t==='q')return patchPick();
  if(S.t==='e'){it=p.equip[S.k]&&ITEMS[p.equip[S.k]];if(!it)return `<p class="help" style="margin:8px 0 0;text-align:center">${S.k==='charm'?'Тут порожньо. Що сюди вдягти — невідомо.':`${SLOTS[S.k]}: порожньо. Підбери щось у торбі.`}</p>`;act=`<button class="btn sm" data-act="unequip" data-k="${S.k}">${TX.t('render.selDetail')}</button>`;}
  else{const i=p.bag.indexOf(S.k);it=ITEMS[S.k];if(i<0||!it){state.sel=null;return '';}act=`${p.equip[it.slot]===S.k?'<span class="tag">таке вже вдягнуто</span>':`<button class="btn sm main" data-act="equip" data-i="${i}" data-k="${S.k}">${TX.t('render.selDetail.3')}</button>`}<button class="btn sm" data-act="sell" data-i="${i}">${TX.t('render.selDetail.2')} ${sellPr(it)}</button>`;}
  const cur=S.t==='b'&&it.slot!=='charm'&&p.equip[it.slot]&&ITEMS[p.equip[it.slot]];
  if(cur&&cur.id!==it.id)return `<div class="idetail cmpd ${tierCls(it)}"><div class="cmpgrid"><div class="tipcol${scCls(it)}"><span class="lbl">${TX.t('render.selDetail.4')}</span>${tipInfo(it)}<div class="tdiff"><span class="lbl">${TX.t('render.selDetail.5')}</span>${diffHtml(it,cur)}</div><div class="row cmpbtn" style="gap:6px;margin-top:10px;flex-wrap:wrap">${act}${it.set?setWearBtn(it.set).replace('style="margin:6px 0" ',''):''}</div></div><div class="tipcol tcur${scCls(cur)}"><span class="lbl">${TX.t('render.selDetail.6')}</span>${tipInfo(cur)}</div></div></div>`;
  return `<div class="idetail ${tierCls(it)}">${icon(it)}<div class="grow" style="min-width:0"><div class="item-name">${iname(it)}${penTag(it)}</div>
    <div class="muted" style="font-size:12px">${slotN(it.slot)} ${TX.t('render.selDetail.7')} ${it.lvl} · ${it.set?TIER_N[it.st||1]+TX.t('render.selDetail.8'):RAR_N[it.rar||0]}</div>
    <div class="item-meta">${it.d||bonusText(it)||TX.t('render.selDetail.9')}</div>${S.t==='b'&&it.slot!=='charm'?(p.equip[it.slot]&&ITEMS[p.equip[it.slot]]?`<div class="muted" style="font-size:12px;margin-top:6px">${TX.t('render.selDetail.10')} ${iname(ITEMS[p.equip[it.slot]])}</div>`:'')+deltaText(it):''}${it.set?setInfo(it):''}<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${act}${it.set?setWearBtn(it.set).replace('style="margin:6px 0" ',''):''}</div></div></div>`;}
function qiBag(){const ks=Object.keys(p.qi||{}).filter(k=>QI[k]);return ks.length?ks.map(k=>`<div class="item"><div class="irow">${qiIc(k)}<div><div class="item-name">${QI[k].n}</div>${QI[k].d?`<div class="item-meta">${QI[k].d}</div>`:''}</div></div><span></span></div>`).join(''):'<p class="muted">Дрібниць нема. Їх продають по крамницях, а дещо трапляється й після бійок.</p>';}
// наскільки річ краща за вдягнуте: 0 — ні, 1–3 яруси ялинки (межі підібрані на справжніх замінах: рідкісна той самий рівень ≈3–5, епічна ≈8–11)
const upN=sc=>sc>=8?3:sc>=4?2:sc>.5?1:0;
const treeSvg=n=>{let o='',g='';for(let i=0;i<n;i++){const y=4+i*6,d=`M3 ${y+6} L8 ${y} L13 ${y+6}`;o+=`<path class="tro" d="${d}"/>`;g+=`<path class="tri" d="${d}"/>`;}return `<svg viewBox="0 0 16 24" aria-hidden="true">${o}${g}</svg>`;};
const BAG_SORT=[TX.list(['best',()=>TX.t('render.BAG_SORT')],[1]),TX.list(['rar',()=>TX.t('render.BAG_SORT.2')],[1]),TX.list(['lvl',()=>TX.t('render.BAG_SORT.3')],[1]),TX.list(['price',()=>TX.t('render.BAG_SORT.4')],[1]),TX.list(['new',()=>TX.t('render.BAG_SORT.5')],[1])];
const rarRank=it=>it.set?3+(it.st||1):it.rar||0;
function bagPanel(){const F=state.bagF||'all',seen=p.seen||[],S=p.bagSort||'lvl',sc={};
  const last=id=>p.bag.lastIndexOf(id),byLvl=(a,b)=>b.lvl-a.lvl||rarRank(b)-rarRank(a);
  const items=p.bag.map(id=>ITEMS[id]).filter(it=>it&&(F==='all'||it.slot===F)).filter((it,i,a)=>a.findIndex(x=>x.id===it.id)===i);
  items.forEach(it=>sc[it.id]=betterScore(it));
  items.sort(S==='best'?(a,b)=>sc[b.id]-sc[a.id]||byLvl(a,b):S==='rar'?(a,b)=>rarRank(b)-rarRank(a)||b.lvl-a.lvl:S==='price'?(a,b)=>(b.price||0)-(a.price||0)||byLvl(a,b):S==='new'?(a,b)=>last(b.id)-last(a.id):byLvl);
  const cnt=sl=>p.bag.filter(id=>ITEMS[id]&&ITEMS[id].slot===sl).length,nn=id=>p.bag.filter(x=>x===id).length;
  return `<div class="panel bagp"><div class="row" style="margin-bottom:8px"><h2 class="grow">${TX.t('render.bagPanel')}</h2><span class="muted">${p.bag.length} ${p.bag.length===1?TX.t('render.bagPanel.2'):TX.t('render.bagPanel.3')}</span></div>
  <nav class="bagf">${[['all',TX.t('render.bagPanel.4')],...Object.entries(SLOTS).filter(([k])=>k!=='charm'||charmKnown()).map(([k,n])=>[k,slotN(k)]),['qi',TX.t('render.bagPanel.5')]].map(([k,n])=>`<button class="chip ${F===k?'on':''}" data-act="bagf" data-k="${k}">${n}${k==='qi'?` <small>${Object.keys(p.qi||{}).filter(x=>QI[x]).length}</small>`:k!=='all'?` <small>${cnt(k)}</small>`:''}</button>`).join('')}</nav>
  ${F!=='qi'&&items.length>1?`<nav class="bagf bags"><span class="muted">${TX.t('render.bagPanel.6')}</span>${BAG_SORT.map(([k,n])=>`<button class="chip ${S===k?'on':''}" data-act="bags" data-k="${k}">${n}</button>`).join('')}</nav>`:''}
  ${F==='qi'?qiBag():items.length?`<div class="bgrid">${items.map(it=>{const up=upN(sc[it.id]),nw=!seen.includes(it.id),on=state.sel&&state.sel.t==='b'&&state.sel.k===it.id;
    return `<div class="btile irow ${tierCls(it)} ${on?'on':''}" data-act="sel" data-k="b:${it.id}" role="button" tabindex="0">${icon(it)}${nw?'<i class="bnew">NEW</i>':''}${up?`<i class="bup up${up}" title="Краще за вдягнуте">${treeSvg(up)}</i>`:''}${nn(it.id)>1?`<i class="bcnt">×${nn(it.id)}</i>`:''}${on?`<div class="epop bpop" data-act="pop">${selDetail()}</div>`:''}</div>`;}).join('')}</div>`
    :`<p class="muted">${p.bag.length?'Тут нічого. Обери інший розділ.':'Порожньо. Зазирни до крамниці.'}</p>`}
</div>`;}
function lootCardIn(o){return `${icon(ITEMS[o.loot])}<div style="text-align:left"><div class="lbl">${TX.t('render.lootCardIn')} ${RAR_N[ITEMS[o.loot].rar||0]}</div>${iname(ITEMS[o.loot])}<div class="item-meta">${bonusText(ITEMS[o.loot])}</div>${p.bag.includes(o.loot)?deltaText(ITEMS[o.loot])+`<div class="row" style="gap:6px;margin-top:6px">${p.equip[ITEMS[o.loot].slot]===o.loot?'<span class="tag">таке вже вдягнуто</span>':`<button class="btn sm main" data-act="equip" data-i="${p.bag.lastIndexOf(o.loot)}" data-k="${o.loot}">${TX.t('render.lootCardIn.3')}</button>`}<button class="btn sm" data-act="sell" data-i="${p.bag.lastIndexOf(o.loot)}">${TX.t('render.lootCardIn.2')} <span class="coin">${sellPr(ITEMS[o.loot])}</span></button></div>`:Object.values(p.equip).includes(o.loot)?'<span class="tag cheap">вдягнуто</span>':'<span class="tag">продано</span>'}</div>`;}
function chestOverlay(){const F=state.fight;if(!F||!F.over||!F.over.loot||!F.chestShow)return '';const o=F.over,it=ITEMS[o.loot],r=it.rar||0;
  if(F.chestOpen==='shake')return `<div class="chov r${r}"><div class="chbox"><div class="chst"><div class="chest closed charging">${CHEST}<i class="leak"></i></div></div><div class="chhint">${TX.t('render.chestOverlay')}</div></div></div>`;
  const done=F.chestFx,n=[16,30,52][r],cols=['var(--rc)','#fff','var(--rc)','#ffe08a'];
  const fx=done?'':`<div class="chflash"></div><i class="chring"></i>${r?'<i class="chring" style="animation-delay:.12s"></i>':''}${Array.from({length:n},(_,i)=>`<i class="pt${i%3==1?' st':''}" style="--a:${Math.round(i*360/n+Math.random()*10)}deg;--d:${120+Math.round(Math.random()*(r?190:110))}px;--t:${(.6+Math.random()*.6).toFixed(2)}s;background:${cols[i%(r==2?4:3)]}"></i>`).join('')}${r==2?Array.from({length:26},()=>`<i class="chcoin" style="left:${Math.round(Math.random()*100)}%;--t:${(1.4+Math.random()*1.4).toFixed(2)}s;--dl:${(.5+Math.random()*1.4).toFixed(2)}s"></i>`).join(''):''}`;
  return `<div class="chov r${r}${done?' done':''}"><div class="chrays"></div>${r?'<div class="chrays b"></div>':''}${fx}<div class="chbox"><div class="chst"><div class="chest open">${CHEST}</div><i class="chbeam"></i><div class="chitem"><span>${icon(it)}</span></div></div>
    <div class="chban r${r}">${[TX.t('render.chestOverlay.3'),TX.t('render.chestOverlay.4'),TX.t('render.chestOverlay.5')][r]}</div>
    <div class="loot chcard rar-bg${r}">${lootCardIn(o)}</div>
    <button class="btn main chgo" data-act="chestclose">${TX.t('render.chestOverlay.2')}</button></div></div>`;}
function chestOpenFx(it){const r=it.rar||0,n=[10,18,28][r],cols=['var(--rc)','#fff','var(--rc)'];
  return `<div class="cstage open r${r}"><div class="cflash"></div><div class="rays"></div>${Array.from({length:n},(_,i)=>`<i class="pt" style="--a:${Math.round(i*360/n+Math.random()*12)}deg;--d:${70+Math.round(Math.random()*70)}px;--t:${(.55+Math.random()*.5).toFixed(2)}s;background:${cols[i%3]}"></i>`).join('')}
    <div class="chest open">${CHEST}</div><div class="lootrise">${icon(it)}</div><div class="rarban r${r}">${['Звичайна','Рідкісна!','ЛЕГЕНДАРНА!!!'][r]}</div></div>`;}
function closePops(){document.querySelectorAll('.epop').forEach(e=>e.remove());document.querySelectorAll('.etile.on,.btile.on,.pslot.on').forEach(e=>e.classList.remove('on'));}
// Сторінку не прокручуємо: як картка не влазить донизу (чи лягає під нижнє меню), відкриваємо її вгору.
function placePop(){const e=document.querySelector('.epop');if(!e)return;e.style.setProperty('--px','0px');const r=e.getBoundingClientRect(),W=document.documentElement.clientWidth;
  const nav=document.querySelector('.hub'),nb=nav&&getComputedStyle(nav).position==='fixed'?nav.offsetHeight:0,over=r.bottom-(window.innerHeight-nb-8);
  if(!e.classList.contains('bpop')){if(over>0&&r.top-over>=8)e.classList.add('up');return;}
  let dx=0;if(r.left<8)dx=8-r.left;else if(r.right>W-8)dx=W-8-r.right;e.style.setProperty('--px',dx+'px');
  if(over>0&&e.parentElement.getBoundingClientRect().top>=r.height+14)e.classList.add('above');}
const respecBase=()=>({str:3,agi:3,int:3+(p.q.flags.mavra==='blood'?2:0),end:3});
const respecRefund=()=>{const B=respecBase();return Object.keys(B).reduce((a,k)=>a+Math.max(0,p.base[k]-B[k]),0);};
const respecCost=()=>{const n=p.respec||0;return n?Math.round(150*p.lvl*n):0;};
function respecBox(){const n=respecRefund(),c=respecCost();if(!n)return '';
  if(!state.confirmRespec)return `<div class="row" style="margin-top:10px;gap:8px"><button class="btn sm" data-act="respec">${TX.t('render.respecBox')}</button><span class="muted" style="font-size:12px">${c?`<span class="coin">${c}</span> ${TX.t('render.respecBox.2')}`:TX.t('render.respecBox.3')}</span></div>`;
  return `<div class="panel" style="margin-top:10px;padding:10px 12px;border-color:var(--brass-d)"><p style="margin:0 0 8px;font-size:14px">${TX.t('render.respecBox.4')} ${n} ${TX.t('render.respecBox.5')}${c?` ${TX.t('render.respecBox.7')} <span class="coin">${c}</span> ${TX.t('render.respecBox.8')}`:TX.t('render.respecBox.9')}</p>
    <div class="row" style="gap:8px"><button class="btn sm main" data-act="respecok" ${p.gold<c?'disabled':''}>${p.gold<c?TX.t('render.respecBox.10'):TX.t('render.respecBox.11')}</button><button class="btn sm" data-act="respecno">${TX.t('render.respecBox.6')}</button></div></div>`;}
function viewChar(){
  const AL=alloc(),used=Object.values(AL).reduce((a,b)=>a+b,0),left=p.free-used;
  const d=derive(used?{...p,me:1,base:Object.fromEntries(Object.keys(p.base).map(k=>[k,p.base[k]+(AL[k]||0)]))}:p);
  return `<div class="cols charcols">
   <div class="ccol" style="display:flex;flex-direction:column;gap:16px;min-width:0"><div class="panel cheq"><h2 style="margin-bottom:8px">${TX.t('render.viewChar')}</h2>
    <div class="eqdoll"><div class="ecol">${['helmet','armor','belt'].map(eqTile).join('')}</div><canvas id="doll" class="doll" aria-label="Твій боєць у поточному спорядженні"></canvas><div class="ecol">${['weapon','ring','boots'].map(eqTile).join('')}</div></div><div class="charmrow">${eqTile('charm')}${patchTile()}</div>
    ${d.wc?`<p class="help" style="margin:8px 0 0;text-align:center">${WC[d.wc].name} ${TX.t('render.viewChar.5')} ${WC[d.wc].desc}</p>`:''}
    </div>${kitsPanel()}<div class="panel chstat"><div class="row" style="margin:0 0 6px"><h2 class="grow">${TX.t('render.viewChar.2')}</h2>${p.free?`<span class="pts">${TX.t('render.viewChar.6')} ${left}</span>`:''}</div>${p.free&&p.cls&&CLS_SAY[p.cls]?`<p class="help" style="margin:0 0 8px"><i>${CLS_SAY[p.cls]}</i></p>`:''}
    ${Object.keys(STATS).map(k=>`<div class="statline ${p.free?'alloc':''}"><div><div>${STATS[k]} <span class="muted num">(${p.base[k]}${(()=>{const tp=k==='str'||k==='agi'?tiredPen():0,b=d.s[k]-AL[k]-p.base[k]+tp;return (b?` ${b>0?'+':'−'}${Math.abs(b)}`:'')+(tp?` <span class="tpen" title="Втома">−${tp}</span>`:'');})()})</span>${AL[k]?` <span class="pend num">+${AL[k]}</span>`:''}</div><div class="desc">${STAT_DESC[k]}</div></div>
      <b class="num ${AL[k]?'pendv':''}">${d.s[k]}</b>${p.free?`<button class="btn sm" data-act="dec" data-k="${k}" ${AL[k]?'':'disabled'} aria-label="Забрати очко">−</button><button class="btn sm" data-act="inc" data-k="${k}" ${left?'':'disabled'} aria-label="Додати очко">+</button>`:''}</div>`).join('')}
    ${p.free?`<div class="row" style="margin-top:10px;gap:8px"><button class="btn main" data-act="applyst" ${used?'':'disabled'}>${TX.t('render.viewChar.7')}</button><button class="btn" data-act="resetst" ${used?'':'disabled'}>${TX.t('render.viewChar.8')}</button><span class="muted grow" style="font-size:13px">${used?TX.t('render.viewChar.9'):TX.t('render.viewChar.10')}</span></div>`:''}
    ${(()=>{const tp=tiredPen(),hasB=Object.keys(STATS).some(k=>d.s[k]-AL[k]-p.base[k]+(k==='str'||k==='agi'?tp:0));return hasB||tp?`<p class="help stleg">${TX.t('render.viewChar.11')}${hasB?' <span class="num">+N</span> від речей і сетів':''}${tp?` · <span class="tpen num">−${tp}</span> ${TX.t('render.viewChar.12')} ${TIRED_W[tp]})`:''}</p>`:'';})()}
    ${respecBox()}
    <dl class="kv" style="margin-top:14px"><dt>${TX.t('render.viewChar.3')}</dt><dd class="num">${d.maxHp}</dd><dt>${TX.t('render.viewChar.4')}</dt><dd class="num">${d.dmgMin}–${d.dmgMax}</dd>
    ${Z.map((z,i)=>`<dt>${TX.t('render.viewChar.13')} ${z.toLowerCase()}</dt><dd class="num">${d.arm[i]}</dd>`).join('')}</dl>
    ${bonusSummary(d)}
   </div>${talentPanel()}</div>
   <div class="ccol" style="display:flex;flex-direction:column;gap:16px">
    ${bagPanel()}
    ${setsPanel()}
    ${patchPanel()}
   </div></div>`;
}

// Комплекти: збережені набори речей, щоб швидко перевдягатись і порівнювати білди.
const KIT_SL=['weapon','helmet','armor','belt','boots','ring','charm'];
const kitEq=kit=>Object.fromEntries(Object.keys(p.equip).map(sl=>[sl,kit[sl]&&ITEMS[kit[sl]]&&owned(kit[sl])?kit[sl]:null]));
const kitSame=kit=>Object.keys(p.equip).every(sl=>(kit[sl]||null)===(p.equip[sl]||null));
function kitStats(eq){const old=p.equip;p.equip=eq;try{return derive(p)}finally{p.equip=old}}
function kitSets(eq){const n={};for(const id of Object.values(eq))if(id&&ITEMS[id].set)n[ITEMS[id].set]=(n[ITEMS[id].set]||0)+1;
  return Object.entries(n).filter(([,c])=>c>=2).map(([k,c])=>`${SETS[k].n} ${c}/4`).join(', ');}
function kitsPanel(){const cur=derive(p),arm=d=>d.arm.reduce((a,b)=>a+b,0),kits=p.kits||[];
  const dv=(a,b)=>a===b?'':`<small class="${a>b?'kup':'kdown'}">${a>b?'+':'−'}${Math.abs(a-b)}</small>`;
  return `<div class="panel kits"><h2 style="margin-bottom:8px">Комплекти</h2><div class="kitrow">${[0,1,2].map(i=>{const kit=kits[i];
    if(!kit)return `<div class="kit empty"><b>${i+1}</b><span class="muted">Порожньо</span><button class="btn sm" data-act="kitsave" data-k="${i}">Зберегти вдягнене</button></div>`;
    const eq=kitEq(kit),same=kitSame(kit),d=same?cur:kitStats(eq),sets=kitSets(eq),ask=state.kitAsk===i;
    const avg=x=>Math.round((x.dmgMin+x.dmgMax)/2);
    return `<div class="kit${same?' on':''}">${kitTitle(kit,i)}
      <div class="kitic">${KIT_SL.map(sl=>`<span class="${kit[sl]&&!eq[sl]?'miss':''}">${eq[sl]?icon(ITEMS[eq[sl]],true):'<span class="ic empty"></span>'}</span>`).join('')}</div>
      <div class="kitst num"><span>HP ${d.maxHp}${same?'':dv(d.maxHp,cur.maxHp)}</span><span>${TX.t('render.viewChar.4')} ${d.dmgMin}–${d.dmgMax}${same?'':dv(avg(d),avg(cur))}</span><span>Броня ${arm(d)}${same?'':dv(arm(d),arm(cur))}</span></div>
      ${sets?`<div class="item-meta">${sets}</div>`:''}
      <div class="row" style="gap:6px">${same?'<span class="pts">Вдягнено</span>':`<button class="btn sm main" data-act="kitwear" data-k="${i}">Вдягнути</button>`}
      <button class="btn sm${ask?' main':''}" data-act="kitsave" data-k="${i}">${ask?'Точно перезаписати?':'Перезаписати'}</button></div></div>`;}).join('')}</div></div>`;}
function kitTitle(kit,i){
  if(state.kitEdit===i)return `<div class="kitnm"><input id="kitnm" maxlength="24" value="${esc(kit.name||'')}" placeholder="Комплект ${i+1}" aria-label="Назва комплекту"><button class="btn sm main" data-act="kitnameok" data-k="${i}">OK</button></div>`;
  return `<button class="kitt" data-act="kitname" data-k="${i}" title="Перейменувати">${esc(kit.name||'Комплект '+(i+1))} <span aria-hidden="true">✎</span></button>`;}
function wearKit(i){const kit=(p.kits||[])[i];if(!kit)return;const before=maxHp();
  for(const sl of Object.keys(p.equip)){const id=kit[sl]||null;if(p.equip[sl]===id)continue;
    if(id){if(!ITEMS[id]||!owned(id))continue;const bi=p.bag.indexOf(id);if(bi<0)continue;p.bag.splice(bi,1);}
    bagBack(p.equip[sl]);p.equip[sl]=id;}
  p.hp=Math.min(maxHp(),p.hp+Math.max(0,maxHp()-before));state.sel=null;state.kitAsk=null;save();render();}
function setsPanel(){return `<div class="panel"><h2 style="margin-bottom:4px">${TX.t('render.setsPanel')}</h2>${p.mat?`<p class="muted" style="margin:0 0 8px">${TX.t('render.setsPanel.2')} <b class="num">${p.mat}</b></p>`:''}
  ${(a=>a.length?a:[['',null]])(Object.entries(SETS).filter(([k])=>setOwnedIds(k).length)).map(([k,S])=>{if(!S)return '<p class="muted">Поки порожньо.</p>';const pcs=Object.values(ITEMS).filter(i=>i.set===k),n=setN(k),own=pcs.filter(i=>owned(i.id)).length;
  return `<div class="setb"><div class="row" style="gap:8px"><b class="rarS${sTier(k)} grow">${S.n} <small class="muted">· ${TIER_N[sTier(k)].toLowerCase()}</small></b><span class="muted num">${own}/4</span></div>${setWearBtn(k)}
   <div class="setp">${pcs.map(i=>`<div class="setpc ${owned(i.id)?'':'miss'}">${owned(i.id)?icon(i):'<span class="ic empty"></span>'}<span>${owned(i.id)?iname(i):'<span class="muted">???</span>'}</span></div>`).join('')}</div>
   <div class="item-meta"><span class="${n>=2?'pts':''}">2: ${S.b2}</span><br><span class="${n>=4?'pts':''}">4: ${own>=2?S.b4:'???'}</span></div></div>`}).join('')}</div>`;}
const setOwnedIds=k=>Object.values(ITEMS).filter(i=>i.set===k&&owned(i.id)).map(i=>i.id);
function setWearBtn(k){const ids=setOwnedIds(k),miss=ids.filter(id=>p.equip[ITEMS[id].slot]!==id);if(ids.length<2||!miss.length)return '';
  return `<button class="btn sm main" style="margin:6px 0" data-act="equipset" data-k="${k}">${TX.t('render.setWearBtn')}${ids.length}/4)</button>`;}
function equipSet(k){const before=maxHp();let n=0;for(const id of setOwnedIds(k)){const it=ITEMS[id];if(p.equip[it.slot]===id)continue;const bi=p.bag.indexOf(id);if(bi<0)continue;
    p.bag.splice(bi,1);bagBack(p.equip[it.slot]);p.equip[it.slot]=id;n++;}
  if(!n)return;p.hp=Math.min(maxHp(),p.hp+Math.max(0,maxHp()-before));state.sel=null;toast(TX.t('render.equipSet', [SETS[k].n,setN(k)]));save();render();}
// плашка району знизу: рендериться поза .citybody, бо її анімація ламає position:fixed
let MBAR='';
function viewMap(){const cur=p.loc||'center',S=DIST[state.mapSel]?state.mapSel:cur,SD=DIST[S],slock=p.lvl<SD.lvl,fare=fareOf(cur,S);
  const node=(k,D)=>{const lock=p.lvl<D.lvl,here=k===cur;
    return `<button class="mnode ${here?'here':''} ${k===S&&!here?'msel':''} ${lock?'lock':''} ${k==='negry'||k==='rivne'?'danger':''}" style="left:${D.x}%;top:${D.y}%" data-act="mapinfo" data-k="${k}">
      <span class="mthumb" style="background-image:url(${bgPath(D.bg)});filter:${D.flt}"></span><span class="mlbl">${D.n}</span>${(n=>!lock&&n?`<i class="qbadge" title="Нові завдання: ${n}">${n}</i>`:'')(SIDE.filter(s=>s.loc===k&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length)}${!lock&&SIDE.some(s=>s.loc===k&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&p.lvl>=s.lvl&&qDone(s))?'<i class="qbadge rdy" title="Є що здати">✓</i>':''}</button>`;};
  const sel=DIST[state.mapSel||cur];
  // кнопки переїзду: у панелі під мапою, а на вузькому екрані ще й у плашці знизу
  const walkLbl=TX.t('render.viewMap', [walkTiredShown(cur,S)]);
  const go=S===cur?'':slock?'<p class="muted" style="margin:0">Сюди тебе поки не пустять.</p>':`<div class="row mgob"><button class="btn" data-act="travel" data-k="${S}">${TX.t('render.viewMap.2')}${fare?TX.t('render.viewMap.3', [fare]):''}</button><button class="btn" data-act="walk" data-k="${S}">${walkLbl}</button></div>`;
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
    <div class="mtitle" data-act="mtitle">${TX.t('render.viewMap.4')}</div><span class="mlabel" style="left:10%;top:44%">${TX.t('render.viewMap.5')}</span><span class="mlabel" style="left:71%;top:47%">${TX.t('render.viewMap.6')}</span><span class="mlabel" style="left:40%;top:45%">${TX.t('render.viewMap.7')}</span><span class="mlabel" style="left:64%;top:6%">${TX.t('render.viewMap.8')}</span>${Object.entries(DIST).map(([k,D])=>node(k,D)).join('')}</div>
    <div class="panel minfo"><div class="lbl">${S===cur?TX.t('render.viewMap.9'):TX.t('render.viewMap.10')}</div><h2>${SD.n}</h2><p class="say" style="font-size:15px">${SD.d}</p>
      ${go?`<div class="mgo">${go}</div>`:''}${slock?'':`
      <dl class="kv"><dt>${TX.t('render.viewMap.11')}</dt><dd>${SD.off>0?TX.t('render.viewMap.19', [SD.off]):SD.off<0?TX.t('render.viewMap.20'):TX.t('render.viewMap.21')}</dd><dt>${TX.t('render.viewMap.12')}</dt><dd class="num">×${SD.gold}</dd><dt>${TX.t('render.viewMap.13')}</dt><dd class="num">×${SD.loot}</dd>
      <dt>${TX.t('render.viewMap.14')}</dt><dd>${SD.merch.map(m=>MERCH[m].n).join(', ')}</dd><dt>${TX.t('render.viewMap.15')}</dt><dd>${SIDE.filter(s=>s.loc===S&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)&&!p.q.taken.includes(s.id)).length} ${TX.t('render.viewMap.16')}</dd><dt>${TX.t('render.viewMap.17')}</dt><dd>${SD.tav}</dd></dl>
      ${(r=>r?`<div><div class="lbl">${TX.t('render.viewMap.22')}</div><p class="say" style="font-size:14px;margin:4px 0 0">«${r}»</p></div>`:'')(rumorNow(S,1))}
      <div><div class="lbl">${TX.t('render.viewMap.18')}</div><p style="margin:4px 0 0;font-size:14px">${SD.places.join(' · ')}</p></div>
`}</div></div>${(MBAR=go?`<div class="mbar"><div class="mbt"><b>${SD.n}</b><button class="btn sm" data-act="mdesc">${TX.t('render.viewMap.23')}</button></div>${go}</div>`:'','')}`;}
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
function startTravel(to,walk){const D=DIST[to];if(!D||p.lvl<D.lvl||to===p.loc||state.travel)return;if(p.inst){toast(TX.t('render.startTravel'));return;}
  const from=p.loc||'center',bus=!walk&&busOk(from,to),fare=bus?fareOf(from,to):0;if(p.gold<fare){toast(TX.t('render.startTravel.2', [fare]));return;}p.gold-=fare;if(!bus)addTired(walkTired(from,to));
  state.travel={from,to,ev:null,fare,bus};save();render();
  setTimeout(()=>{if(!state.travel)return;const r=Math.random(),dang=(to==='negry'||p.loc==='negry')?.2:0;
    if(r<.22+dang){const e=makeEnemy(p.lvl+Math.max(0,D.off),false,{});e.name=(e.fem?pick([TX.t('render.startTravel.3'),TX.t('render.startTravel.4'),TX.t('render.startTravel.5')]):pick([TX.t('render.startTravel.6'),TX.t('render.startTravel.7'),TX.t('render.startTravel.8'),TX.t('render.startTravel.9'),TX.t('render.startTravel.10')]))+' '+e.name.split(' ')[0];
      state.travel.ev={k:'ambush',e,text:TX.t('render.startTravel.text', [esc(TX.display(e.name))]),opts:[{label:TX.t('render.startTravel.opts.label')},{label:TX.t('render.startTravel.opts.label.2', [10*p.lvl]),dis:p.gold<10*p.lvl},{label:TX.t('render.startTravel.opts.label.3')}]};}
    else if(r<.37+dang){const g=rnd(4,10)*p.lvl;state.travel.ev={k:'coins',text:TX.t('render.startTravel.text.2'),res:TX.t('render.startTravel.res', [g])};p.gold+=g;}
    else if(r<.47+dang){state.travel.ev={k:'potion',text:TX.t('render.startTravel.text.3'),res:TX.t('render.startTravel.res.2')};p.potions++;}
    else if(r<.55+dang){const id=makeLoot(p.lvl,1),it=ITEMS[id],pr=Math.round(it.price*1.1);
      state.travel.ev={k:'peddler',id,pr,text:TX.t('render.startTravel.text.4', [iname(it),bonusText(it)]),opts:[{label:TX.t('render.startTravel.opts.label.4', [pr]),dis:p.gold<pr},{label:TX.t('render.startTravel.opts.label.5')}]};}
    else if(r<.6+dang&&Math.random()<.35){const k=rndi(3);state.travel.ev={k:'ref',text:[TX.t('render.startTravel.text.5'),TX.t('render.startTravel.text.6'),TX.t('render.startTravel.text.7')][k],
        res:[TX.t('render.startTravel.res.3'),'+'+(5*p.lvl)+TX.t('render.startTravel.res.4'),TX.t('render.startTravel.res.5')][k]};if(k===1)p.gold+=5*p.lvl;else p.potions++;}
    else{arrive();return;}
    save();render();},REDUCED?300:1700);}
// «Свій на районі»: артефакт району вдягається сам — при приїзді, перед боєм і після завантаження. Знятий іде в торбу як уже бачений.
function autoCharm(){if(!p||!hasT('auto'))return null;const L=LOC_FX[p.loc];if(!L)return null;if(Object.values(p.equip).some(id=>id&&ITEMS[id]&&ITEMS[id].ward===L.w))return null;
  const i=p.bag.findIndex(id=>ITEMS[id]&&ITEMS[id].slot==='charm'&&ITEMS[id].ward===L.w);if(i<0)return null;const id=p.bag[i];p.bag.splice(i,1);const old=p.equip.charm;p.equip.charm=id;bagBack(old);return ITEMS[id].name;}
function arrive(){const T=state.travel;if(!T)return;advT(tripMin(p.loc,T.to)*(T.bus?1:3));p.loc=T.to;state.travel=null;state.mapSel=null;state.boss=null;rollOpps();state.tev=null;const ac=autoCharm();toast(`${DIST[p.loc].n}: ${pick(DIST[p.loc].places)}${ac?` · вдягнуто: ${ac}`:''}`);markVisit();save();render();}
function travelAct(i){const T=state.travel,ev=T&&T.ev;if(!ev||ev.res)return;
  if(ev.k==='ambush'){if(i===0){advT(tripMin(p.loc,T.to)*(T.bus?1:3));p.loc=T.to;autoCharm();state.travel=null;rollOpps();markVisit();startFight(ev.e);if(state.screen!=='fight'){toast(TX.t('render.travelAct'));render();}return;}
    if(i===1&&p.gold>=10*p.lvl){p.gold-=10*p.lvl;ev.res=TX.t('render.travelAct.2', [10*p.lvl]);}
    else{const ok=Math.random()<clamp(.4+derive(p).s.agi*.015,.4,.85);if(ok)ev.res=TX.t('render.travelAct.3');else{const d=Math.round(maxHp()*.15);p.hp=Math.max(1,p.hp-d);ev.res=TX.t('render.travelAct.4', [d]);}}}
  else if(ev.k==='peddler'){if(i===0&&p.gold>=ev.pr){p.gold-=ev.pr;p.bag.push(ev.id);ev.res=TX.t('render.travelAct.5');}else{arrive();return;}}
  save();render();}
const growDef=(g,k)=>(g.k==='m'?MOVES:TALENTS)[k];
const growCard=(g,k,st)=>{const D=growDef(g,k);return `<button class="tnode ${st}" ${st==='open'?`data-act="talent" data-k="${k}"`:'disabled'}><b>${D.n}</b><span>${D.d}${g.k==='m'?` <em>${mvCost(k)} люті</em>`:''}</span></button>`;};
function talentPanel(){talSync();const nx=growNext();
  const row=g=>{const ch=growPick(g),st=k=>ch?(ch===k?'got':'shut'):(nx===g?'open':'soon');
    return `<div class="trow"><div class="tlvl ${ch?'done':nx===g?'now':''}"><b>${g.l}</b><small>${g.n}</small></div>${g.o.map(k=>growCard(g,k,st(k))).join('')}</div>`;};
  const up=GROW.find(g=>p.lvl<g.l);
  return `<div class="panel ${p.talentPts?'pop':''}"><div class="row" style="margin-bottom:4px"><h2 class="grow">${TX.t('render.talentPanel')}</h2>${p.talentPts?'<span class="pts">Обери!</span>':''}</div>
    <p class="help" style="margin:0 0 10px">${nx?TX.t('render.talentPanel.2'):up?TX.t('render.talentPanel.3', [up.l]):TX.t('render.talentPanel.4')}</p>
    <div class="ttree">${GROW.map(row).join('')}</div></div>`;}
function viewGrowModal(){const g=growNext();if(!g)return '';
  return `<div class="modal" role="dialog" aria-label="Вибір"><div class="panel" style="max-width:720px;width:100%;display:flex;flex-direction:column;gap:12px;max-height:100%;overflow:auto">
  <div class="lbl">${TX.t('render.viewGrowModal')} ${g.l}</div><h2>${g.k==='m'?TX.t('render.viewGrowModal.2'):g.n}</h2>
  <div class="gpick">${g.o.map(k=>growCard(g,k,'open')).join('')}</div></div></div>`;}
const CONS={rage:{get n(){return TX.t('render.CONS.rage.n')},get d(){return TX.t('render.CONS.rage.d')},ic:'c_energy',pr:l=>20+l*5},
  whet:{get n(){return TX.t('render.CONS.whet.n')},get d(){return TX.t('render.CONS.whet.d')},ic:'c_protein',pr:l=>25+l*6},
  agil:{get n(){return TX.t('render.CONS.agil.n')},get d(){return TX.t('render.CONS.agil.d')},ic:'c_coffee',pr:l=>20+l*5},
  iron:{get n(){return TX.t('render.CONS.iron.n')},get d(){return TX.t('render.CONS.iron.d')},ic:'c_bandage',pr:l=>20+l*6}};
Object.assign(CONS,{
  cheburek:{get n(){return TX.t('render.render.cheburek.n')},get d(){return TX.t('render.render.cheburek.d')},ic:'c_protein',fx:['whet','iron'],pr:l=>32+l*9},
  uzvar:{get n(){return TX.t('render.render.uzvar.n')},get d(){return TX.t('render.render.uzvar.d')},ic:'c_coffee',fx:['agil','iron'],pr:l=>30+l*8},
  yushka:{get n(){return TX.t('render.render.yushka.n')},get d(){return TX.t('render.render.yushka.d')},ic:'c_protein',fx:['rage','iron'],pr:l=>30+l*8},
  semki:{get n(){return TX.t('render.render.semki.n')},get d(){return TX.t('render.render.semki.d')},ic:'c_protein',fx:['agil','iron'],pr:l=>22+l*7},
  sigi:{get n(){return TX.t('render.render.sigi.n')},get d(){return TX.t('render.render.sigi.d')},ic:'c_energy',fx:['rage','whet'],pr:l=>26+l*8},
  kompot:{get n(){return TX.t('render.render.kompot.n')},get d(){return TX.t('render.render.kompot.d')},ic:'c_coffee',fx:['whet'],pr:l=>12+l*4},
  hotdog:{get n(){return TX.t('render.render.hotdog.n')},get d(){return TX.t('render.render.hotdog.d')},ic:'c_energy',fx:['rage','agil'],pr:l=>30+l*8},
  nichnyi:{get n(){return TX.t('render.render.nichnyi.n')},get d(){return TX.t('render.render.nichnyi.d')},ic:'c_energy',fx:['rage','whet','agil'],pr:l=>50+l*12}});
Object.assign(CONS.agil,{tired:25});Object.assign(CONS.rage,{tired:20});Object.assign(CONS.nichnyi,{tired:35});Object.assign(CONS.uzvar,{tired:15});
CONS.kava={get n(){return TX.t('render.render.n')},get d(){return TX.t('render.render.d')},ic:'c_coffee',pr:l=>8+l*2,tired:30,now:1};
for(const k in CONS)if(CONS[k].tired&&!CONS[k].now){const d=Object.getOwnPropertyDescriptor(CONS[k],'d').get;Object.defineProperty(CONS[k],'d',{get:()=>d()+TX.t('render.render')});}
for(const k in CONS){const f=CONS[k].pr;CONS[k].pr=l=>Math.round(f(l)*(1+l*.05));}
const ARM=['helmet','armor','belt','boots'];
const MERCH={
  sport:{get n(){return TX.t('render.MERCH.sport.n')},who:'продавець Вася',get sub(){return TX.t('render.MERCH.sport.sub')},get t(){return TX.t('render.MERCH.sport.t')},look:{spr:'it1',filter:'none'},slots:ARM,lo:1,hi:10,pm:1.15},
  lombard:{get n(){return TX.t('render.MERCH.lombard.n')},who:'Макс',get sub(){return TX.t('render.MERCH.lombard.sub')},get t(){return TX.t('render.MERCH.lombard.t')},look:{spr:'n_maks',filter:'none'},slots:['ring','weapon'],lo:1,hi:12,whi:3,pm:1.1,rare:1},
  apteka:{get n(){return TX.t('render.MERCH.apteka.n')},who:'фармацевтка Ірина',get sub(){return TX.t('render.MERCH.apteka.sub')},get t(){return TX.t('render.MERCH.apteka.t')},look:{spr:'majf3',filter:'none'},pot:1,cons:['rage','whet','agil','iron']},
  stefa:{get n(){return TX.t('render.MERCH.stefa.n')},who:'Людка',get sub(){return TX.t('render.MERCH.stefa.sub')},get t(){return TX.t('render.MERCH.stefa.t')},look:{spr:'n_pindra',filter:'none'},slots:ARM,lo:1,hi:9,pm:.85},
  cheburek:{get n(){return TX.t('render.MERCH.cheburek.n')},who:'тьотя Тамара',get sub(){return TX.t('render.MERCH.cheburek.sub')},get t(){return TX.t('render.MERCH.cheburek.t')},look:{spr:'majf1',filter:'none'},pot:1,cons:['cheburek']},
  barakholka:{get n(){return edikOut()?TX.t('render.MERCH.barakholka.n'):TX.t('render.MERCH.barakholka.n.2');},get who(){return edikOut()?'Юра':'Едік';},get sub(){return TX.t('render.MERCH.barakholka.sub')},get t(){return edikOut()&&!zhoraBeat()?TX.t('render.MERCH.barakholka.t'):edikOut()?TX.t('render.MERCH.barakholka.t.2'):TX.t('render.MERCH.barakholka.t.3');},get look(){return edikOut()?{spr:'b_zhora',filter:'none'}:{spr:'n_edik',filter:'none'};},junk:1},
  vadia:{get n(){return TX.t('render.MERCH.vadia.n')},who:'Вадя',get sub(){return TX.t('render.MERCH.vadia.sub')},get t(){return TX.t('render.MERCH.vadia.t')},look:{spr:'n_vadia',filter:'none'},slots:['weapon'],lo:1,hi:8,pm:.9},
  nina:{get n(){return TX.t('render.MERCH.nina.n')},who:'тьотя Алла',get sub(){return TX.t('render.MERCH.nina.sub')},get t(){return TX.t('render.MERCH.nina.t')},look:{spr:'gopf',filter:'none'},pot:.85,cons:['semki','sigi']},
  stepan:{get n(){return TX.t('render.MERCH.stepan.n')},who:'дід Захар, рибак',get sub(){return TX.t('render.MERCH.stepan.sub')},get t(){return TX.t('render.MERCH.stepan.t')},look:{spr:'n_pezdyur',filter:'hue-rotate(80deg)'},slots:['weapon','boots','belt'],lo:3,hi:12,pm:1,pot:1.2,cons:['yushka']},
  sklad:{get n(){return TX.t('render.MERCH.sklad.n')},who:'комірник Миколайович',get sub(){return TX.t('render.MERCH.sklad.sub')},get t(){return TX.t('render.MERCH.sklad.t')},look:{spr:'kachok3',filter:'none'},slots:['weapon',...ARM],lo:7,hi:16,pm:.9,pot:1,cons:['kompot']},
  tolik:{get n(){return TX.t('render.MERCH.tolik.n')},who:'Ромічь-метал',get sub(){return TX.t('render.MERCH.tolik.sub')},get t(){return TX.t('render.MERCH.tolik.t')},look:{spr:'gop3',filter:'none'},slots:['weapon','belt'],lo:3,hi:14,pm:1.05},
  sveta:{get n(){return TX.t('render.MERCH.sveta.n')},who:'операторка Свєтка',get sub(){return TX.t('render.MERCH.sveta.sub')},get t(){return TX.t('render.MERCH.sveta.t')},look:{spr:'majf',filter:'none'},slots:['ring'],lo:1,hi:16,pm:1,pot:1.1,cons:['kava','hotdog','rage','agil']},
  just:{get n(){return TX.t('render.MERCH.just.n')},who:'Джаст',get sub(){return TX.t('render.MERCH.just.sub')},get t(){return TX.t('render.MERCH.just.t')},look:{spr:'p_just',filter:'none'},slots:[...ARM,'ring'],lo:14,hi:24,pm:1.2,pot:1.3,cons:['iron','rage']},
  bspace:{get n(){return TX.t('render.MERCH.bspace.n')},who:'Анатоліч',get sub(){return TX.t('render.MERCH.bspace.sub')},get t(){return TX.t('render.MERCH.bspace.t')},look:{spr:'p_bspace',filter:'none'},slots:['ring','helmet'],lo:14,hi:24,pm:1.2,rare:1},
  bohush:{get n(){return TX.t('render.MERCH.bohush.n')},who:'Палич',get sub(){return TX.t('render.MERCH.bohush.sub')},get t(){return TX.t('render.MERCH.bohush.t')},look:{spr:'p_bohush',filter:'none'},slots:['weapon','boots','belt'],lo:14,hi:24,pm:1.15},
  shnyr:{get n(){return TX.t('render.MERCH.shnyr.n')},who:'Закон',get sub(){return TX.t('render.MERCH.shnyr.sub')},get t(){return TX.t('render.MERCH.shnyr.t')},look:{spr:'b_shnyr',filter:'none'},slots:['weapon',...ARM,'ring'],lo:10,hi:20,pm:1.25,pot:1.5,cons:['nichnyi'],rare:1}};
for(const k in MERCH)MERCH[k].ex=EXI[k]||[];
// Предмети для завдань
const QI={trava:{get n(){return TX.t('render.QI.trava.n')},m:'nina',pr:25,drop:'bogdashiv',get found(){return TX.t('render.QI.trava.found')},
    rum:{loc:['center','posyolok'],get t(){return TX.t('render.QI.trava.rum.t')}}},
  ryba:{get n(){return TX.t('render.QI.ryba.n')},m:'stepan',pr:40,drop:'bogdashiv',get found(){return TX.t('render.QI.ryba.found')},
    rum:{loc:['bazar','bogdashiv'],get t(){return TX.t('render.QI.ryba.rum.t')}}},
  zapchast:{get n(){return TX.t('render.QI.zapchast.n')},m:'tolik',pr:120,drop:'zdovbytsia',get found(){return TX.t('render.QI.zapchast.found')},
    rum:{loc:['posyolok','zdovbytsia'],get t(){return TX.t('render.QI.zapchast.rum.t')}}},
basswar:{get n(){return TX.t('render.QI.basswar.n')},m:'lombard',pr:400,drop:'negry',get found(){return TX.t('render.QI.basswar.found')},
    rum:{loc:['rivne','center','negry'],get t(){return TX.t('render.QI.basswar.rum.t')}}},
  bassiba:{get n(){return TX.t('render.QI.bassiba.n')},get m(){return 'barakholka';},pr:450,drop:'bazar',get found(){return TX.t('render.QI.bassiba.found')},
    rum:{loc:['rivne','bazar'],get t(){return `${TX.t('render.QI.bassiba.rum.t')} ${edikOut()?TX.t('render.QI.bassiba.rum.t.3'):TX.t('render.QI.bassiba.rum.t.4')} ${TX.t('render.QI.bassiba.rum.t.2')}`;}}},
  bleshnia:{get n(){return TX.t('render.QI.bleshnia.n')},m:'sport',pr:50,drop:'bogdashiv',get found(){return TX.t('render.QI.bleshnia.found')},
    rum:{loc:['bogdashiv','center'],get t(){return TX.t('render.QI.bleshnia.rum.t')}}},
  chebureky:{get n(){return TX.t('render.QI.chebureky.n')},m:'cheburek',pr:60,drop:'bazar',get found(){return TX.t('render.QI.chebureky.found')},
    rum:{loc:['tsshk','bazar'],get t(){return TX.t('render.QI.chebureky.rum.t')}}},
  fleshka:{get n(){return TX.t('render.QI.fleshka.n')},m:'lombard',pr:150,drop:'negry',get found(){return TX.t('render.QI.fleshka.found')},
    rum:{loc:['negry','center'],get t(){return TX.t('render.QI.fleshka.rum.t')}}}};
const qiWanted=k=>SIDE.some(s=>s.goal.t==='fetch'&&s.goal.k===k&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id))&&!(p.qi&&p.qi[k]);
{const dl=k=>k&&DIST[k]?DIST[k].lvl:1,dx=k=>k&&DIST[k]?DIST[k].lvl:99,md=m=>Object.keys(DIST).find(d=>DIST[d].merch.includes(m));
  SIDE.forEach(q=>{const g=q.goal;let L=Math.max(q.lvl,dl(q.loc),dl(g.to),dl(g.at));if(g.t==='fetch'&&QI[g.k])L=Math.max(L,Math.min(dx(md(QI[g.k].m)),dx(QI[g.k].drop)));q.lvl=L;});
  SAB.forEach(z=>{z.lvl=Math.max(z.lvl,dl(z.loc));});}
MERCH.kuzia={get n(){return TX.t('render.render.n.2')},who:'дід Олексійович',get sub(){return TX.t('render.render.sub')},get t(){return TX.t('render.render.t')},look:{spr:'kachx1',filter:'sepia(.3)'},rpt:28,forge:1,ex:[]};
const kuzmich=g=>makeEnemy(p.lvl+2+Math.min(g,3),false,{name:'Олексійович',arch:'Качок',hpMul:1.3+.15*g,pts:5+2*g,ai:'smart',dodgeB:3+2*g});
const LEAGUE=[{get n(){return TX.t('render.LEAGUE.n')},a:'Качок'},{get n(){return TX.t('render.LEAGUE.n.2')},a:'Гопнік'},{get n(){return TX.t('render.LEAGUE.n.3')},get a(){return TX.t('render.LEAGUE.a')}},{get n(){return TX.t('render.LEAGUE.n.4')},a:'Качок'},
  {get n(){return TX.t('render.LEAGUE.n.5')},a:'Мажор'},{get n(){return TX.t('render.LEAGUE.n.6')},get a(){return TX.t('render.LEAGUE.a.2')}},{get n(){return TX.t('render.LEAGUE.n.7')},a:'Гопнік'},{get n(){return TX.t('render.LEAGUE.n.8')},a:'Качок'},{get n(){return TX.t('render.LEAGUE.n.9')},m:1},{n:'Бос',a:'Гопнік',rage:1,boss:1}];
const leagueOn=()=>afterGucal();
function leagueFoe(){const L=p.league,r=L.rank,D=LEAGUE[r],sn=L.season||0;
  const e=makeEnemy(p.lvl+Math.floor(r/2)+2*sn,true,{name:D.n+(D.boss?' (реванш)':''),arch:D.a,mirror:D.m,rage:D.rage,hpMul:1.1+.06*r+.1*sn+(D.boss?.25:0),pts:2+r+2*sn,ai:r>=4||D.m?(D.m?'mirror':'smart'):null,dodgeB:Math.floor(r/2)+sn,critB:Math.floor(r/3)+sn});
  if(D.boss)e.name='Бос';e.league=r;return e;}
function leaguePanel(){if(!leagueOn()||p.loc!=='negry')return '';const L=p.league=p.league||{rank:0,best:0,season:0},D=LEAGUE[L.rank];
  return `<div class="panel league" style="margin-bottom:12px"><h2>${TX.t('render.leaguePanel')}</h2><div class="muted" style="font-size:13px">${TX.t('render.leaguePanel.2')} ${L.season+1} ${TX.t('render.leaguePanel.3')} ${Math.floor(L.best/10)+1}${TX.t('render.leaguePanel.4')} ${L.best%10+1}</div>
    <p class="help" style="margin:4px 0 8px">${TX.t('render.leaguePanel.5')}</p>
    <div class="ladder">${LEAGUE.map((x,i)=>`<i class="${i<L.rank?'done':i===L.rank?'cur':''}" title="${x.n}">${i+1}</i>`).join('')}</div>
    <div class="row" style="margin-top:10px;gap:8px"><span class="grow">${TX.t('render.leaguePanel.6')} ${L.rank+1}: <b>${D.boss?TX.t('render.leaguePanel.8'):D.n}</b></span><button class="btn main" data-act="league">${TX.t('render.leaguePanel.7')}</button></div></div>`;}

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
  if(e.ai==='head')t.push(TX.t('render.storyTip'));
  if(e.ai==='smart'||e.boss)t.push(TX.t('render.storyTip.2'));
  if(tMe>tHim*1.3)t.push(tMe>12?TX.t('render.storyTip.3'):TX.t('render.storyTip.4'));
  if(tHim<7)t.push(TX.t('render.storyTip.5'));
  if(critCh(E,P)>=20)t.push(TX.t('render.storyTip.6'));
  if(dodgeCh(E,P)>=20)t.push(TX.t('render.storyTip.7'));
  if(!(p.moves||[]).length)t.push(TX.t('render.storyTip.8'));
  t.splice(2);t.push(TX.t('render.storyTip.9'));
  const fn=e.name||'',w=m.who||'',bad=!w||w==='Бос'||w==='Ти'||fn.includes(w.split(' ').pop())||w.includes(fn.split(' ')[0]),who=bad?TX.t('render.storyTip.10'):w;
  return `<p class="say qtip"><b>${esc(who)}:</b> «${t.join(' ')}»</p>`;}
