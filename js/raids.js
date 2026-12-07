// ---------- Вилазки: три боси поспіль ----------
const INST={
  kvas:{n:'З Квасилова додому вночі',loc:'posyolok',lvl:5,set:'adidas',fee:15,
    d:'Остання маршрутка з Квасилова пішла без тебе. До Посьолка пішки: поле, дачі, переїзд. Уночі тут свої господарі, і всі вони хочуть з тобою познайомитись.',
    foes:[{n:'Дачник з лопатою',a:'Качок',hp:1,pts:0,o:-1,say:['Шо ти лазиш по моїх грядках?!','Я тут сорок років картоплю саджу!'],look:{spr:'kachx5',filter:'none'}},
      {n:'Квасилівські на мопеді',a:'Гопнік',hp:1.1,pts:1,o:-1,say:['Е, ти не тутешній!','Мопед не чіпай, порішаю!']},
      {n:'Бодя Ступа, король Квасилова',a:'Гопнік',hp:1.3,pts:2,o:0,ai:'smart',rage:1,say:['Квасилів — то моє. І дорога — моя.','Ступа не падає. Ступа ступає.']}]},
  shaiba:{n:'Вижити в Шайбі',loc:'bazar',lvl:9,set:'disco',fee:20,
    d:'Шайба — диско-клуб на Базарі. Вхід за гроші, вихід — як пощастить. Протримайся до ранку: охорона, діджей і король танцполу вже помітили новенького.',
    foes:[{n:'Фейсконтроль Бугай',a:'Качок',hp:1.05,pts:0,o:-1,say:['Ти не проходиш. Хіба шо через мене.','В кросівках не можна!']},
      {n:'Діджей Мєлкий',a:'Айтішнік',hp:1.1,pts:1,critB:4,say:['Ставлю «Ласковий май», і ти падаєш!','Бас пішов!']},
      {n:'Король танцполу Вася Вальс',a:'Мажор',hp:1.3,pts:3,o:0,ai:'smart',dodgeB:5,rage:1,say:['На моєму танцполі ніхто не стоїть, коли я танцюю.','Раз-два-три, раз-два-три… і в табло!']}]},
  basiv:{n:'Байкерська ніч на Басовому Куті',loc:'rivne',lvl:21,set:'harley',fee:25,need:()=>!!p.q.won.m35||storyDone(),lock:'Відкриється після бою з Розсіяним Некрозом.',
    d:'Раз на тиждень байкери Некроза з’їжджаються на Басів Кут. Хто протримається проти трьох, того відпускають з трофеями. Некроз, кажуть, і після поразки приїжджає. Йому подобається.',
    foes:[{n:'Байкер Сіль',a:'Качок',hp:1.1,pts:1,o:-1,say:['Харлєй не любить чужих.']},
      {n:'Льоха Мякіш',a:'Мажор',hp:1.15,pts:2,dodgeB:5,say:MYAK,look:{spr:'b_myakish',filter:'none',k:1.12}},
      {n:'Розсіяний Некроз',a:'Гопнік',hp:1.4,pts:4,o:0,ai:'smart',rage:1,say:NECRO,look:{spr:'b_nekroz',filter:'none',k:1.2}}]}};
const instFee=k=>INST[k].fee*p.lvl;
function instFoe(k,i){const D=INST[k].foes[i],e=makeEnemy(p.lvl+(D.o||0),false,{name:i===2?D.n:null,arch:D.a,hpMul:D.hp,pts:D.pts,ai:D.ai||null,rage:D.rage,dodgeB:D.dodgeB||0,critB:D.critB||0,say:D.say,look:D.look,inst:k});
  e.name=D.n;e.fem=0;e.arch=D.a;e.cls=D.a;e.instStage=i;if(i===2)e.boss=true;return e;}
function instStart(k){const I=INST[k];if(!I||p.inst||p.loc!==I.loc||p.lvl<I.lvl||(I.need&&!I.need()))return;const c=instFee(k);if(p.gold<c){toast('Не вистачає грошей на вхід');return;}
  p.gold-=c;p.inst={k,stage:0};save();render();}
function instGo(){const S=p.inst;if(!S)return;startFight(instFoe(S.k,S.stage));}
function instQuit(){if(!p.inst)return;const I=INST[p.inst.k];p.inst=null;toast(`«${I.n}»: ти здаєшся і йдеш додому з порожніми руками`);save();render();}
function instPot(){if(!p.inst||!p.potions)return;const m=maxHp(),h=Math.min(Math.round(m*((hasT('potion')||hasT('thick'))?.6:.4)),m-Math.floor(p.hp));if(h<=0)return;p.potions--;p.hp+=h;toast(`+${h} здоров’я`);save();render();}
function instReward(k){const I=INST[k],L=p.lvl+1,items=[makeLoot(L,1),makeLoot(L,1),makeLoot(L,2)];let set=null;
  const miss=Object.values(ITEMS).filter(i=>i.set===I.set&&!owned(i.id)).map(i=>i.id);if(miss.length&&Math.random()<.6){set=pick(miss);}
  items.forEach(id=>p.bag.push(id));if(set)p.bag.push(set);const gold=Math.round(40*p.lvl*(1+Math.random()*.5)),mat=p.lvl>=6?1+(Math.random()<.4?1:0):0;
  p.gold+=gold;p.mat=(p.mat||0)+mat;p.potions+=2;p.instDone=p.instDone||{};p.instDone[k]=(p.instDone[k]||0)+1;return {items,set,gold,mat};}
function instPanel(){const S=p.inst;
  if(S){const I=INST[S.k];return `<div class="panel inst pop" style="margin-bottom:12px"><div class="row" style="gap:8px"><h2 class="grow">${I.n}</h2><span class="pts">Бій ${S.stage+1} з 3</span></div>
    <div class="foes">${I.foes.map((x,i)=>`<span class="foe ${i<S.stage?'done':i===S.stage?'cur':''}">${i===2?'👑 ':''}${esc(x.n)}</span>`).join('')}</div>
    <p class="help" style="margin:0 0 8px">Програєш — втратиш усе. Здоров’я: <b class="num">${Math.floor(p.hp)} / ${maxHp()}</b></p>
    <div class="row" style="gap:8px"><button class="btn main" data-act="instgo">До бою: ${esc(I.foes[S.stage].n)}</button><button class="btn" data-act="instpot" ${p.potions&&p.hp<maxHp()?'':'disabled'}>Аптечка (${p.potions})</button><button class="btn danger sm" data-act="instquit">Здатися</button></div></div>`;}
  const here=Object.entries(INST).filter(([k,I])=>I.loc===p.loc);if(!here.length)return '';
  return here.map(([k,I])=>{const lock=p.lvl<I.lvl?`Потрібен рівень ${I.lvl}.`:I.need&&!I.need()?I.lock:'',c=instFee(k);
    return `<div class="panel inst" style="margin-bottom:12px"><div class="row" style="gap:8px"><h2 class="grow">Вилазка: ${I.n}</h2>${p.instDone&&p.instDone[k]?`<span class="muted">пройдено ${p.instDone[k]} раз.</span>`:''}</div>
    <p class="say" style="font-size:15px;margin:6px 0">${I.d}</p><div class="foes">${I.foes.map((x,i)=>`<span class="foe">${i===2?'👑 ':''}${esc(x.n)}</span>`).join('')}</div>
    
    ${lock?`<p class="lockmsg">${lock}</p>`:`<button class="btn main" data-act="inst" data-k="${k}" ${p.gold<c?'disabled':''}>Зайти (<span class="coin">${c}</span> грн)</button>`}</div>`;}).join('');}
const merchOf=d=>DIST[d=DIST[d]?d:'center'].merch.filter(m=>!(m==='just'&&rivneCold())).concat(d==='tsshk'&&p&&(p.mat>0||p.metK)?['kuzia']:[]);
function forgeView(){p.metK=1;const sets=Object.keys(SETS).filter(k=>Object.keys(SBASE).some(id=>ITEMS[id].set===k&&owned(id)));
  return `<p class="help" style="margin:0 0 8px">«Повний комплект на собі, заготовки на стіл, гроші в руку. А потім вийдеш зі мною на кулачки. Програєш — гроші за науку мої».</p>
  <div class="muted" style="margin-bottom:8px">Сталевих заготовок: <b class="num">${p.mat||0}</b> <span style="font-size:12px">· «Заготовки з клеймом РеМеЗе в чемпіонів по кишенях валяються. Буває, і в звичайних бійців на важких районах»</span></div>
  ${sets.length?sets.map(k=>{const R=forgeReq(k),t=sTier(k),g=sGrade(k);
    return `<div class="setb"><div class="row" style="gap:8px"><b class="rarS${t} grow">${SETS[k].n}${g?` +${g}`:''}</b><span class="muted">${TIER_N[t]}</span></div>
    ${R?`<div class="item-meta">Після гарту: ${TIER_N[Math.min(3,STIER[k]+g+1)].toLowerCase()} сет, речі до рів. ${R.need}</div>
    <ul class="freq">${[[R.full,'увесь комплект на тобі'],[R.mat,`сталеві заготовки ${p.mat||0}/${R.C.mat}`],[R.gold,`${R.C.gold} грн за роботу`],[R.lvl,`твій рівень ${R.need}+`]].map(([ok,x])=>`<li class="${ok?'ok':''}">${ok?'✓':'✗'} ${x}</li>`).join('')}</ul>
    <button class="btn sm main" data-act="forge" data-k="${k}" ${R.full&&R.mat&&R.gold&&R.lvl?'':'disabled'}>Гартувати</button>`:'<div class="item-meta">«Тут уже нема шо гартувати. Краще не буде».</div>'}</div>`;}).join(''):'<p class="muted">«Нема в тебе нічого путнього. Принесеш сет, тоді й поговоримо».</p>'}`;}
const qiLoc=k=>Object.keys(DIST).find(d=>DIST[d].merch.includes(QI[k].m));
function setBuyPanel(){const ids=Object.keys(SET_BUY).filter(k=>SET_BUY[k]===p.loc).map(k=>SETI[k]);if(!ids.length)return '';
  return `<div class="panel" style="border-color:#2f8a46"><h2 style="margin-bottom:6px">Під замовлення</h2>
   ${ids.map(id=>{const it=ITEMS[id],pr=Math.round(it.price*2.5),own=owned(id);return `<div class="item "><div class="irow">${icon(it)}<div style="min-width:0"><div class="item-name">${iname(it)}</div><div class="item-meta">${bonusText(it)} · рів. ${it.lvl}</div></div></div>
   ${own?'<span class="tag">є</span>':`<button class="btn sm" data-act="buyset" data-k="${id}" ${p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button>`}</div>`}).join('')}</div>`;}
function shopSells(M,it){return !!M.slots&&!it.u&&(it.ex?it.ex===Object.keys(MERCH).find(k=>MERCH[k]===M):M.slots.includes(it.slot)&&it.lvl>=M.lo&&it.lvl<=(it.slot==='weapon'&&M.whi||M.hi));}
const shopPrice=(M,it)=>Math.round(it.price*(M.pm||1));
const potBase=()=>{const l=(p&&p.lvl)||1;return 15+l*5+Math.round(l*l*.4);};
const potPrice=M=>Math.round(potBase()*(M.pot||1));
function qiNeeded(mk){p.qi=p.qi||{};return Object.keys(QI).filter(k=>QI[k].m===mk);}
function viewShop(){const D={...dist(),merch:merchOf(p.loc)};if(!D.merch.includes(state.shopM))state.shopM=D.merch[0];const mk=state.shopM,M=MERCH[mk];
  if(M.junk&&(!p.junk||p.junk.loc!==p.loc||p.junk.until<Date.now())){const r=p.loc==='negry';p.junk={loc:p.loc,until:Date.now()+15*60000,ids:Array.from({length:5},()=>makeLoot(p.lvl+(r?2:0),Math.random()<(r?.5:.15)?1:0)),sold:[]};save();}
  if(M.rare&&(!p.rare||p.rare.m!==mk||p.rare.until<Date.now()||!ITEMS[p.rare.id])){const n=p.loc==='negry';p.rare={m:mk,id:makeLoot(p.lvl+(n?2:1),Math.random()<(n?.4:.2)?2:1),until:Date.now()+15*60000,sold:false};save();}
  const bf=p.buffs||{},nav=`<nav class="merchs">${D.merch.map(k=>`<button class="merch ${k===mk?'on':''}" data-act="merch" data-k="${k}">${merchFace(MERCH[k],'mqpt',48)}<span><b>${MERCH[k].n}</b><small>${MERCH[k].sub}</small></span></button>`).join('')}</nav>`;
  const pmTxt=M.pm&&M.pm!==1?`<span class="tag ${M.pm<1?'cheap':'dear'}">${M.pm<1?'дешевше':'дорожче'} на ${Math.round(Math.abs(M.pm-1)*100)}%</span>`:'';
  const head=`<div class="row" style="margin-bottom:6px;align-items:flex-start">${merchFace(M,'qpt',64)}<div class="grow"><h2>${M.n}</h2><div class="muted" style="font-size:13px">${M.who} ${pmTxt}</div><p class="say" style="font-size:14px">«${M.t}»</p></div></div>`;
  const row=(it,exc)=>{const own=owned(it.id),pr=shopPrice(M,it);
    if(it.slot==='charm')return `<div class="item"><div class="irow">${ic3Of(it)!=null?ic3Span(ic3Of(it),'r0'):`<img class="ic" src="assets/ic2/${ICON[it.name]||'c_coin'}.png" alt="" style="filter:${ICON_F[it.name]||'none'}">`}<div style="min-width:0"><div class="item-name">${it.name}</div><div class="item-meta">${it.d||''}</div></div></div>
    <span class="buyw">${own?OWN_IC:''}<button class="btn sm" data-act="buy" data-k="${it.id}" ${p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button></span></div>`;
    return `<div class="item"><div class="irow">${icon(it)}<div style="min-width:0"><div class="item-name">${it.name} <span class="muted">· ${SLOTS[it.slot]}</span>${exc?' <span class="tag exc">тільки тут</span>':''}${penTag(it)}</div><div class="item-meta">${bonusText(it)} · рів. ${it.lvl}</div></div></div>
    <span class="buyw">${own?OWN_IC:''}<button class="btn sm" data-act="buy" data-k="${it.id}" ${p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button></span></div>`;};
  let goods='';
  if(M.forge)goods=forgeView();
  else if(M.junk){const J=p.junk,mins=Math.max(1,Math.ceil((J.until-Date.now())/60000));
    goods=`<p class="muted" style="margin:0 0 6px">Новий товар через ${mins} хв</p>${J.ids.map((id,i)=>{const it=ITEMS[id];if(!it)return '';const pr=Math.round(it.price*(p.loc==='negry'?.9:.75)),sold=J.sold.includes(i);
      return `<div class="item ${sold?'locked':''}"><div class="irow">${icon(it)}<div style="min-width:0"><div class="item-name">${iname(it)} <span class="muted">· ${SLOTS[it.slot]}</span></div><div class="item-meta">${bonusText(it)} · рів. ${it.lvl}</div></div></div>
      ${sold?'<span class="muted">продано</span>':`<button class="btn sm" data-act="buyjunk" data-i="${i}" ${p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button>`}</div>`;}).join('')}
      `;}
  else if(M.slots){const ex=M.ex.map(id=>ITEMS[id]).filter(i=>i.lvl<=p.lvl+4);
    const list=Object.values(ITEMS).filter(i=>!i.ex&&shopSells(M,i)&&i.lvl<=p.lvl+4&&(!p.hideLow||i.lvl>=p.lvl)).sort((a,b)=>a.lvl-b.lvl||a.slot.localeCompare(b.slot));
    goods=`<label class="check" style="margin-bottom:6px"><input type="checkbox" id="hideLow" data-act="hidelow" ${p.hideLow?'checked':''}> Сховати речі нижче мого рівня</label>
    ${ex.map(i=>row(i,1)).join('')}${list.map(i=>row(i)).join('')}
    ${!ex.length&&!list.length?`<p class="muted">${p.lvl<M.lo-3?`Тут торгують речами з рівня ${M.lo}. Заходь, як підростеш.`:p.lvl>M.hi?'Для тебе тут уже нічого путнього. Шукай в інших районах.':'Немає речей твого рівня. Зніми фільтр, щоб побачити дешевші.'}</p>`:''}
`;}
  let food=(M.pot||M.cons)?`${M.pot?`<div class="item"><div class="irow">${POTION_IC}<div><div class="item-name">Аптечка</div><div class="item-meta">Відновлює 40% здоров’я. У бою замість удару, не два раунди поспіль.</div></div></div>
   <button class="btn sm" data-act="potion" data-k="${mk}" ${p.gold<potPrice(M)?'disabled':''}><span class="coin">${potPrice(M)}</span></button></div>`:''}
   ${(M.cons||[]).map(k=>{const c=CONS[k],fx=c.fx||[k],on=c.now?!(p.tired>0):fx.every(x=>bf[x]);return `<div class="item"><div class="irow"><img class="ic ${c.i4?'ic4':''}" src="${c.i4?`assets/ic4/${c.i4}.jpg`:`assets/ic2/${c.ic}.png`}" alt=""><div><div class="item-name">${c.n}${on&&!c.now?' <span class="tag">діє</span>':''}</div><div class="item-meta">${c.d}</div></div></div>
   <button class="btn sm" data-act="cons" data-k="${k}" ${on||p.gold<c.pr(p.lvl)?'disabled':''}><span class="coin">${c.pr(p.lvl)}</span></button></div>`;}).join('')}`:'';
  const qn=qiNeeded(mk).filter(k=>p.qi[k]||qiWanted(k)),qrows=qn.map(k=>`<div class="item"><div class="irow">${qiIc(k)}<div><div class="item-name">${QI[k].n}</div><div class="item-meta">${QI[k].d||''}</div></div></div>
    ${p.qi[k]?'<span class="tag">у торбі</span>':`<button class="btn sm" data-act="buyqi" data-k="${k}" ${p.gold<QI[k].pr?'disabled':''}><span class="coin">${QI[k].pr}</span></button>`}</div>`).join('');
  const R=M.rare&&p.rare&&ITEMS[p.rare.id],rp=R?Math.round(R.price*1.5):0,rmins=R?Math.max(1,Math.ceil((p.rare.until-Date.now())/60000)):0;
  const rpan=M.rare?`<div class="panel showcase"><div class="row"><h2 class="grow">З-під прилавка</h2><span class="muted">нове через ${rmins} хв</span></div>
    ${R&&!p.rare.sold?`<div class="item"><div class="irow">${icon(R)}<div style="min-width:0"><div class="item-name">${iname(R)} <span class="muted">· ${SLOTS[R.slot]}</span></div><div class="item-meta">${bonusText(R)} · рів. ${R.lvl}</div></div></div>
      <button class="btn sm" data-act="buyrare" ${p.gold<rp?'disabled':''}><span class="coin">${rp}</span></button></div>`:'<p class="muted">Розпродано. Обіцяють дістати щось нове.</p>'}</div>`:'';
  if(qrows){if(goods&&!M.forge)goods+=qrows;else food+=qrows;}
  const side=[setBuyPanel(),rpan,goods&&food?`<div class="panel"><h2 style="margin-bottom:6px">Їжа й аптечки</h2>${food}</div>`:''].filter(Boolean).join('');
  const main=`<div class="panel">${head}${goods||food}</div>`;
  return nav+(side?`<div class="cols">${main}<div style="display:flex;flex-direction:column;gap:16px">${side}</div></div>`:`<div style="max-width:760px">${main}</div>`);
}

const sleepFree=()=>{const d=new Date().toDateString();return !p.fs||p.fs.d!==d||p.fs.n<2;};
const sleepCost=()=>sleepFree()?0:Math.round((20+p.lvl*8+p.lvl*p.lvl)*(hasT('night')?.5:1));
const healCost=miss=>Math.ceil(Math.max(0,miss)*(.35+p.lvl*.025));
function viewTavern(){
  const m=maxHp(),miss=Math.ceil(m-p.hp),cost=healCost(miss),bet=Math.min(state.bet||25,Math.max(p.gold,0));
  const dice=n=>'⚀⚁⚂⚃⚄⚅'[n-1],D=state.dice,B=state.bout||(state.bout=makeBout());
  const betRow=`<div class="row" style="gap:6px"><span class="lbl">Ставка</span>${[10,25,50,100,250].map(v=>`<button class="btn sm ${(state.bet||25)===v?'on':''}" data-act="bet" data-k="${v}" ${p.gold<v?'disabled':''}>${v}</button>`).join('')}</div>`;
  const ev=state.tev;
  return `${ev?`<div class="panel pop event">${EV_PT[ev.k]!=null?rptImg(EV_PT[ev.k],'qpt'+(ev.k==='thief'?' shade':'')):sprBox(ev.look,72)}<div class="grow" style="display:flex;flex-direction:column;gap:10px"><div class="lbl">Подія в барі</div><p class="say">${ev.text}</p>
      ${ev.res?`<p>${ev.res}</p><div class="row"><button class="btn" data-act="evok">Гаразд</button></div>`:`<div class="row">${ev.opts.map((o,i)=>`<button class="btn ${i?'':'main'}" data-act="ev" data-i="${i}" ${o.cost&&p.gold<o.cost?'disabled':''}>${o.label}</button>`).join('')}</div>`}</div></div>`:''}
  <div class="cols" style="margin-top:${ev?16:0}px">
  <div style="display:flex;flex-direction:column;gap:16px">
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>${dist().tav}</h2>
    <p class="muted">Синці загояться самі приблизно за півтори хвилини. Або медсестра Люба підлатає одразу, за гроші.</p>
    <button class="btn main" data-act="heal" ${miss<=0||p.gold<cost?'disabled':''}>${miss<=0?'Ти цілий':`Вилікуватись за ${cost} грн`}</button>
    <p class="muted" style="margin:0">${p.tired>=1?`Ти ${TIRED_W[tiredPen()]}. ${esc(dist().host)} може постелити в підсобці: виспишся, і синці заодно загояться.`:'Спати поки не хочеться.'}</p>
    <button class="btn" data-act="sleep" ${p.tired<1||p.gold<sleepCost()?'disabled':''}>${sleepCost()?`Переночувати за ${sleepCost()} грн`:'Переночувати безкоштовно'}</button>
   </div>
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>Кості з господарем</h2>
    <p class="muted">Два кубики кожному. Більша сума забирає ставку, нічия повертає гроші.</p>
    ${betRow}
    ${D?`<div class="dice ${D.fresh?'roll':''}"><div><span class="lbl">Ти</span><b>${dice(D.a[0])}${dice(D.a[1])}</b><span class="num">${D.a[0]+D.a[1]}</span></div><div><span class="lbl">${esc(dist().host)}</span><b>${dice(D.b[0])}${dice(D.b[1])}</b><span class="num">${D.b[0]+D.b[1]}</span></div></div>
      <p class="${D.res>0?'pts':D.res<0?'foe':'muted'}">${D.res>0?`Виграш: +${D.bet} грн`:D.res<0?`Програш: −${D.bet} грн`:'Нічия, ставку повернуто'}</p>${D.belt?'<p class="pts">Сєрий кидає на стійку ремінь: «На, «Гучі», носи на здоров’я». Ремінь у торбі.</p>':''}${D.jack?'<p class="pts">Дві шістки! Сєрий, кректучи, дістає з-під стійки ніж у чохлі: «Тримай, заслужив». Ніж «Staff» у торбі.</p>':''}`:''}
    <button class="btn" data-act="dice" ${p.gold<bet||bet<=0?'disabled':''}>Кинути кості (${bet})</button>
   </div>
  </div>
  <div style="display:flex;flex-direction:column;gap:16px">
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>Ставки на бій</h2>
    <p class="muted">У підвалі бару б’ються двоє. Постав на того, хто встоїть.</p>
    <div class="bout">${['a','b'].map(k=>{const f=B[k],d=derive(f);return `<div class="bfighter ${B.win===k?'won':B.win?'lost':''}">${faceOf({...f,name:f.name||f.n},'qpt sm',64)}<div style="min-width:0"><b>${esc(f.name)}</b><div class="item-meta">рів. ${f.lvl} · ${f.arch} · HP ${d.maxHp}</div><div class="pts">×${B.odds[k]}</div></div>
      ${B.win?'':`<button class="btn sm" data-act="bout" data-k="${k}" ${p.gold<bet||bet<=0?'disabled':''}>На нього ${bet}</button>`}</div>`}).join('')}</div>
    ${B.win?`<p>${B.text}</p><button class="btn" data-act="newbout">Наступна пара</button>`:''}
    ${betRow}
   </div>
   ${p.loc==='center'?`<div class="panel" style="display:flex;flex-direction:column;gap:8px"><h2>Погоняло</h2><p class="muted" style="margin:0">«Хочеш, шоб тебе інакше кликали? За ${RENAME_COST()} грн усім розкажу».</p>
     <div class="row" style="gap:8px"><input id="rn" maxlength="20" placeholder="${esc(p.name)}" style="flex:1;min-width:0;background:#111318;border:1px solid var(--line);border-radius:6px;padding:8px 10px;color:var(--fg);font:inherit"><button class="btn" data-act="rename" ${p.gold<RENAME_COST()?'disabled':''}>Змінити</button></div></div>`:''}
   ${(r=>r?`<div class="panel" style="display:flex;flex-direction:column;gap:8px"><h2>Чутки</h2><p class="say">«${r}»</p><span class="muted">— ${esc(dist().host)}, ${esc(dist().tav)}</span></div>`:'')(rumorNow(p.loc,0))}
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>Літопис</h2>
    <dl class="kv"><dt>Перемог</dt><dd class="num">${p.wins}</dd><dt>Поразок</dt><dd class="num">${p.losses}</dd><dt>Переможено босів</dt><dd class="num">${p.bossKills||0}</dd></dl>
    ${state.confirmReset?`<p>Стерти героя назавжди? Це не можна скасувати.</p><div class="row"><button class="btn danger" data-act="reset2">Так, стерти</button><button class="btn" data-act="reset0">Ні</button></div>`
      :`<button class="btn danger" data-act="reset1">Почати новим героєм</button>`}
   </div>
  </div></div>`;
}
function makeBout(){const l=p.lvl,a=makeEnemy(l+rndi(2)),b=makeEnemy(l+rndi(2));let wa=0;
  for(let i=0;i<60;i++)if(simBout(a,b).win==='a')wa++;const pa=clamp(wa/60,.1,.9);
  return{a,b,odds:{a:Math.max(1.1,+(0.92/pa).toFixed(1)),b:Math.max(1.1,+(0.92/(1-pa)).toFixed(1))},win:null};}
function simBout(a,b){const A=derive(a),B=derive(b);let ha=A.maxHp,hb=B.maxHp,r=0;
  while(ha>0&&hb>0&&r<80){r++;const x=rndi(5),y=rndi(5);hb-=strike(A,B,rndi(5),[x,(x+1)%5]).d;if(hb>0)ha-=strike(B,A,rndi(5),[y,(y+1)%5]).d;}
  return{win:ha>0?'a':'b',rounds:r};}
function maybeEvent(){if(state.tev||Date.now()-(p.evT||0)<90000||Math.random()>.55)return;
  const kinds=['brawl','merchant','healer','thief','veteran'];const k=pick(kinds);const nmz=pick(NAMES);
  const lk=pick(Object.values(NPC_LOOK));
  if(k==='brawl')state.tev={k,look:{spr:'gop1',filter:'saturate(.7)'},text:`П’яний ${nmz} із сусіднього столика штовхає тебе плечем: «Шо ти на мене дивишся?»`,opts:[{label:'Битися'},{label:'Піти геть'}]};
  else if(k==='merchant'){const sp=[SETI.wolfBoots,SETI.guardBelt].filter(x=>p.lvl>=ITEMS[x].lvl-1&&!owned(x));const id=sp.length&&Math.random()<.5?pick(sp):makeLoot(p.lvl,1),it=ITEMS[id],price=Math.round(it.price*1.3);
    state.tev={k,id,price,look:{spr:'major',filter:'grayscale(.6) sepia(.5)'},text:`Тип у шкірянці відкриває багажник «дев’ятки»: «${esc(it.name)}. ${bonusText(it)}. Лише для тебе — ${price} грн».`,opts:[{label:`Купити за ${price}`,cost:price},{label:'Ні, дякую'}]};}
  else if(k==='healer')state.tev={k,look:{spr:'neformal2',filter:'none'},text:'Медсестра Люба підсідає до тебе: «Бачила твій останній бій. Тримай аптечку, знадобиться».',opts:[{label:'Подякувати'}]};
  else if(k==='thief')state.tev={k,look:{spr:'neformal',filter:'brightness(.5)'},text:'Чиясь рука тихо тягнеться до твого гаманця.',opts:[{label:'Схопити злодія'},{label:'Вдати, що не помітив'}]};
  else{const c=30*p.lvl;state.tev={k,c,look:lk,text:`${bulatOut()?'Старий боксер, який колись ходив до Булата,':'Старий боксер із залу Булата'} пропонує показати кілька прийомів. Каже, що бере ${c} грн і не торгується.`,opts:[{label:`Заплатити ${c}`,cost:c},{label:'Відмовитись'}]};}}
function evAct(i){const ev=state.tev;if(!ev||ev.res)return;p.evT=Date.now();
  if(ev.k==='brawl'){if(i===0){const e=makeEnemy(p.lvl+1);e.name='П’яний '+e.name.split(' ')[0];e.drunk=true;state.tev=null;startFight(e);return;}state.tev=null;}
  else if(ev.k==='merchant'){if(i===0&&p.gold>=ev.price){p.gold-=ev.price;p.bag.push(ev.id);ev.res=`Ти забираєш ${iname(ITEMS[ev.id])}. Річ уже в торбі.`;}else state.tev=null;}
  else if(ev.k==='healer'){p.potions++;ev.res='+1 аптечка.';}
  else if(ev.k==='thief'){if(i===0){const d=derive(p),ok=Math.random()<clamp(.45+d.s.agi*.015,.45,.85);
      if(ok){const g=8*p.lvl;p.gold+=g;ev.res=`Ти перехоплюєш руку й забираєш у злодюжки його власний гаманець: +${g} грн.`;}
      else{const l=Math.min(p.gold,Math.round(p.gold*.1));p.gold-=l;ev.res=`Злодій вислизає в натовп. Мінус ${l} грн.`;}}
    else{const l=Math.min(p.gold,Math.round(p.gold*.05));p.gold-=l;ev.res=`Ти вдаєш, що нічого не помітив. Гаманець легшає на ${l} грн.`;}}
  else if(ev.k==='veteran'){if(i===0&&p.gold>=ev.c){p.gold-=ev.c;const x=Math.round(xpNeed(p.lvl)*.2);const u=gainXp(x);ev.res=`Ветеран ганяє тебе до сьомого поту: +${x} досвіду.${u?' Новий рівень!':''}`;}else state.tev=null;}
  save();render();}
