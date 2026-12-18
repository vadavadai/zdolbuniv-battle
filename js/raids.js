// ---------- Вилазки: три боси поспіль ----------
const INST={
  kvas:{get n(){return TX.t('raids.INST.kvas.n')},loc:'posyolok',lvl:5,set:'adidas',fee:15,
    get d(){return TX.t('raids.INST.kvas.d')},
    foes:[{get n(){return TX.t('raids.INST.kvas.foes.n')},a:'Качок',hp:1,pts:0,o:-1,say:TX.list([()=>TX.t('raids.INST.kvas.foes.say'),()=>TX.t('raids.INST.kvas.foes.say.2')],[0,1]),look:{spr:'kachx5',filter:'none'}},
      {get n(){return TX.t('raids.INST.kvas.foes.n.2')},a:'Гопнік',hp:1.1,pts:1,o:-1,say:TX.list([()=>TX.t('raids.INST.kvas.foes.say.3'),()=>TX.t('raids.INST.kvas.foes.say.4')],[0,1])},
      {get n(){return TX.t('raids.INST.kvas.foes.n.3')},a:'Гопнік',hp:1.3,pts:2,o:0,ai:'smart',rage:1,say:TX.list([()=>TX.t('raids.INST.kvas.foes.say.5'),()=>TX.t('raids.INST.kvas.foes.say.6')],[0,1])}]},
  shaiba:{get n(){return TX.t('raids.INST.shaiba.n')},loc:'bazar',lvl:9,set:'disco',fee:20,
    get d(){return TX.t('raids.INST.shaiba.d')},
    foes:[{get n(){return TX.t('raids.INST.shaiba.foes.n')},a:'Качок',hp:1.05,pts:0,o:-1,say:TX.list([()=>TX.t('raids.INST.shaiba.foes.say'),()=>TX.t('raids.INST.shaiba.foes.say.2')],[0,1])},
      {get n(){return TX.t('raids.INST.shaiba.foes.n.2')},get a(){return TX.t('raids.INST.shaiba.foes.a')},hp:1.1,pts:1,critB:4,say:TX.list([()=>TX.t('raids.INST.shaiba.foes.say.3'),()=>TX.t('raids.INST.shaiba.foes.say.4')],[0,1])},
      {get n(){return TX.t('raids.INST.shaiba.foes.n.3')},a:'Мажор',hp:1.3,pts:3,o:0,ai:'smart',dodgeB:5,rage:1,say:TX.list([()=>TX.t('raids.INST.shaiba.foes.say.5'),()=>TX.t('raids.INST.shaiba.foes.say.6')],[0,1])}]},
  basiv:{get n(){return TX.t('raids.INST.basiv.n')},loc:'rivne',lvl:21,set:'harley',fee:25,need:()=>!!p.q.won.m35||storyDone(),get lock(){return TX.t('raids.INST.basiv.lock')},
    get d(){return TX.t('raids.INST.basiv.d')},
    foes:[{get n(){return TX.t('raids.INST.basiv.foes.n')},a:'Качок',hp:1.1,pts:1,o:-1,say:TX.list([()=>TX.t('raids.INST.basiv.foes.say')],[0])},
      {get n(){return TX.t('raids.INST.basiv.foes.n.2')},a:'Мажор',hp:1.15,pts:2,dodgeB:5,say:MYAK,look:{spr:'b_myakish',filter:'none',k:1.12}},
      {get n(){return TX.t('raids.INST.basiv.foes.n.3')},a:'Гопнік',hp:1.4,pts:4,o:0,ai:'smart',rage:1,say:NECRO,look:{spr:'b_nekroz',filter:'none',k:1.2}}]}};
const instFee=k=>INST[k].fee*p.lvl;
function instFoe(k,i){const D=INST[k].foes[i],e=makeEnemy(p.lvl+(D.o||0),false,{name:i===2?D.n:null,arch:D.a,hpMul:D.hp,pts:D.pts,ai:D.ai||null,rage:D.rage,dodgeB:D.dodgeB||0,critB:D.critB||0,say:D.say,look:D.look,inst:k});
  e.name=D.n;e.fem=0;e.arch=D.a;e.cls=D.a;e.instStage=i;if(i===2)e.boss=true;return e;}
function instStart(k){const I=INST[k];if(!I||p.inst||p.loc!==I.loc||p.lvl<I.lvl||(I.need&&!I.need()))return;const c=instFee(k);if(p.gold<c){toast(TX.t('raids.instStart'));return;}
  p.gold-=c;p.inst={k,stage:0};save();render();}
function instGo(){const S=p.inst;if(!S)return;startFight(instFoe(S.k,S.stage));}
function instQuit(){if(!p.inst)return;const I=INST[p.inst.k];p.inst=null;toast(TX.t('raids.instQuit', [I.n]));save();render();}
function instPot(){if(!p.inst||!p.potions)return;const m=maxHp(),h=Math.min(Math.round(m*((hasT('potion')||hasT('thick'))?.6:.4)),m-Math.floor(p.hp));if(h<=0)return;p.potions--;p.hp+=h;p.inst.pot=1;toast(TX.t('raids.instPot', [h]));save();render();}
function instReward(k){const I=INST[k],L=p.lvl+1,items=[makeLoot(L,1),makeLoot(L,1),makeLoot(L,2)];let set=null;
  const miss=Object.values(ITEMS).filter(i=>i.set===I.set&&!owned(i.id)).map(i=>i.id);if(miss.length&&Math.random()<.6){set=pick(miss);}
  items.forEach(id=>p.bag.push(id));if(set)p.bag.push(set);const gold=Math.round(40*p.lvl*(1+Math.random()*.5)),mat=p.lvl>=6?1+(Math.random()<.4?1:0):0;
  p.gold+=gold;p.mat=(p.mat||0)+mat;p.potions+=2;p.instDone=p.instDone||{};p.instDone[k]=(p.instDone[k]||0)+1;return {items,set,gold,mat};}
function instPanel(){const S=p.inst;
  if(S){const I=INST[S.k];return `<div class="panel inst pop" style="margin-bottom:12px"><div class="row" style="gap:8px"><h2 class="grow">${I.n}</h2><span class="pts">${TX.t('raids.instPanel')} ${S.stage+1} ${TX.t('raids.instPanel.2')}</span></div>
    <div class="foes">${I.foes.map((x,i)=>`<span class="foe ${i<S.stage?'done':i===S.stage?'cur':''}">${i===2?'👑 ':''}${esc(x.n)}</span>`).join('')}</div>
    <p class="help" style="margin:0 0 8px">${TX.t('raids.instPanel.3')} <b class="num">${Math.floor(p.hp)} / ${maxHp()}</b></p>
    <div class="row" style="gap:8px"><button class="btn main" data-act="instgo">${TX.t('raids.instPanel.4')} ${esc(I.foes[S.stage].n)}</button><button class="btn" data-act="instpot" ${p.potions&&p.hp<maxHp()?'':'disabled'}>${TX.t('raids.instPanel.5')}${p.potions})</button><button class="btn danger sm" data-act="instquit">${TX.t('raids.instPanel.6')}</button></div></div>`;}
  const here=Object.entries(INST).filter(([k,I])=>I.loc===p.loc);if(!here.length)return '';
  return here.map(([k,I])=>{const lock=p.lvl<I.lvl?TX.t('raids.instPanel.7', [I.lvl]):I.need&&!I.need()?I.lock:'',c=instFee(k);
    return `<div class="panel inst" style="margin-bottom:12px"><div class="row" style="gap:8px"><h2 class="grow">${TX.t('raids.instPanel.8')} ${I.n}</h2>${p.instDone&&p.instDone[k]?`<span class="muted">${TX.t('raids.instPanel.9')} ${p.instDone[k]} ${TX.t('raids.instPanel.10')}</span>`:''}</div>
    <p class="say" style="font-size:15px;margin:6px 0">${I.d}</p><div class="foes">${I.foes.map((x,i)=>`<span class="foe">${i===2?'👑 ':''}${esc(x.n)}</span>`).join('')}</div>
    
    ${lock?`<p class="lockmsg">${lock}</p>`:`<button class="btn main" data-act="inst" data-k="${k}" ${p.gold<c?'disabled':''}>${TX.t('raids.instPanel.11')}<span class="coin">${c}</span> ${TX.t('raids.instPanel.12')}</button>`}</div>`;}).join('');}
const merchOf=d=>DIST[d=DIST[d]?d:'center'].merch.filter(m=>!(m==='just'&&rivneCold())).concat(d==='tsshk'&&p&&(p.mat>0||p.metK)?['kuzia']:[]);
function forgeView(){p.metK=1;const sets=Object.keys(SETS).filter(k=>Object.keys(SBASE).some(id=>ITEMS[id].set===k&&owned(id)));
  return `<p class="help" style="margin:0 0 8px">${TX.t('raids.forgeView')}</p>
  <div class="muted" style="margin-bottom:8px">${TX.t('raids.forgeView.2')} <b class="num">${p.mat||0}</b> <span style="font-size:12px">${TX.t('raids.forgeView.3')}</span></div>
  ${sets.length?sets.map(k=>{const R=forgeReq(k),t=sTier(k),g=sGrade(k);
    return `<div class="setb"><div class="row" style="gap:8px"><b class="rarS${t} grow">${SETS[k].n}</b><span class="muted">${TIER_N[t]}</span></div>
    ${R?`<div class="item-meta">Після гарту: ${TIER_N[t+1].toLowerCase()} сет, речі до рів. ${R.need}</div>
    <ul class="freq">${[[R.full,'увесь комплект на тобі'],[R.mat,`сталеві заготовки ${p.mat||0}/${R.C.mat}`],[R.gold,`${R.C.gold} грн за роботу`],[R.lvl,`твій рівень ${R.need}+`]].map(([ok,x])=>`<li class="${ok?'ok':''}">${ok?'✓':'✗'} ${x}</li>`).join('')}</ul>
    <button class="btn sm main" data-act="forge" data-k="${k}" ${R.full&&R.mat&&R.gold&&R.lvl?'':'disabled'}>Гартувати</button>`:'<div class="item-meta">«Тут уже нема шо гартувати. Краще не буде».</div>'}</div>`;}).join(''):'<p class="muted">«Нема в тебе нічого путнього. Принесеш сет, тоді й поговоримо».</p>'}`;}
const qiLoc=k=>Object.keys(DIST).find(d=>DIST[d].merch.includes(QI[k].m));
function setBuyPanel(){const ids=Object.keys(SET_BUY).filter(k=>SET_BUY[k]===p.loc).map(k=>SETI[k]);if(!ids.length)return '';
  return `<div class="panel" style="border-color:#2f8a46"><h2 style="margin-bottom:6px">${TX.t('raids.setBuyPanel')}</h2>
   ${ids.map(id=>{const it=ITEMS[id],pr=Math.round(it.price*2.5),own=owned(id);return `<div class="item "><div class="irow">${icon(it)}<div style="min-width:0"><div class="item-name">${iname(it)}</div><div class="item-meta">${bonusText(it)}</div></div></div>
   <span class="buyw">${own?OWN_IC:''}<button class="btn sm" data-act="buyset" data-k="${id}" ${own||p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button></span></div>`}).join('')}</div>`;}
function shopSells(M,it){return !!M.slots&&!it.u&&(it.ex?it.ex===Object.keys(MERCH).find(k=>MERCH[k]===M):M.slots.includes(it.slot)&&it.lvl>=M.lo&&it.lvl<=(it.slot==='weapon'&&M.whi||M.hi));}
const shopPrice=(M,it)=>Math.round(it.price*(M.pm||1));
const potBase=()=>{const l=(p&&p.lvl)||1;return 15+l*5+Math.round(l*l*.4);};
const potPrice=M=>Math.round(potBase()*(M.pot||1));
function qiNeeded(mk){p.qi=p.qi||{};return Object.keys(QI).filter(k=>QI[k].m===mk);}
function viewShop(){const D={...dist(),merch:merchOf(p.loc)};if(!D.merch.includes(state.shopM))state.shopM=D.merch[0];const mk=state.shopM,M=MERCH[mk];
  if(M.junk&&(!p.junk||p.junk.loc!==p.loc||p.junk.until<Date.now())){const r=p.loc==='negry';p.junk={loc:p.loc,until:Date.now()+15*60000,ids:Array.from({length:5},()=>makeLoot(p.lvl+(r?2:0),Math.random()<(r?.5:.15)?1:0)),sold:[]};save();}
  if(M.rare&&(!p.rare||p.rare.m!==mk||p.rare.until<Date.now()||!ITEMS[p.rare.id])){const n=p.loc==='negry';p.rare={m:mk,id:makeLoot(p.lvl+(n?2:1),Math.random()<(n?.4:.2)?2:1),until:Date.now()+15*60000,sold:false};save();}
  const bf=p.buffs||{},nav=`<nav class="merchs">${D.merch.map(k=>`<button class="merch ${k===mk?'on':''}" data-act="merch" data-k="${k}">${merchFace(MERCH[k],'mqpt',48)}<span><b>${MERCH[k].n}</b><small>${MERCH[k].sub}</small></span></button>`).join('')}</nav>`;
  const pmTxt=M.pm&&M.pm!==1?`<span class="tag ${M.pm<1?'cheap':'dear'}">${M.pm<1?TX.t('raids.viewShop.2'):TX.t('raids.viewShop.3')} ${TX.t('raids.viewShop')} ${Math.round(Math.abs(M.pm-1)*100)}%</span>`:'';
  const head=`<div class="row" style="margin-bottom:6px;align-items:flex-start">${merchFace(M,'qpt',64)}<div class="grow"><h2>${M.n}</h2><div class="muted" style="font-size:13px">${TX.display(M.who)} ${pmTxt}</div><p class="say" style="font-size:14px">«${M.t}»</p></div></div>`;
  const row=(it,exc)=>{const own=owned(it.id),pr=shopPrice(M,it);
    if(it.slot==='charm')return `<div class="item"><div class="irow">${ic3Of(it)!=null?ic3Span(ic3Of(it),'r0'):'<span class="ic empty"></span>'}<div style="min-width:0"><div class="item-name">${it.name}</div><div class="item-meta">${it.d||''}</div></div></div>
    <span class="buyw">${own?OWN_IC:''}<button class="btn sm" data-act="buy" data-k="${it.id}" ${own||p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button></span></div>`;
    return `<div class="item"><div class="irow">${icon(it)}<div style="min-width:0"><div class="item-name">${it.name} <span class="muted">· ${SLOTS[it.slot]}</span>${exc?' <span class="tag exc">тільки тут</span>':''}${penTag(it)}</div><div class="item-meta">${bonusText(it)}</div></div></div>
    <span class="buyw">${own?OWN_IC:''}<button class="btn sm" data-act="buy" data-k="${it.id}" ${own||p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button></span></div>`;};
  let goods='';
  if(M.forge)goods=forgeView();
  else if(M.junk){const J=p.junk,mins=Math.max(1,Math.ceil((J.until-Date.now())/60000));
    goods=`<p class="muted" style="margin:0 0 6px">${TX.t('raids.viewShop.4')} ${mins} ${TX.t('raids.viewShop.5')}</p>${J.ids.map((id,i)=>{const it=ITEMS[id];if(!it)return '';const pr=Math.round(it.price*(p.loc==='negry'?.9:.75)),sold=J.sold.includes(i);
      return `<div class="item ${sold?'locked':''}"><div class="irow">${icon(it)}<div style="min-width:0"><div class="item-name">${iname(it)} <span class="muted">· ${SLOTS[it.slot]}</span></div><div class="item-meta">${bonusText(it)}</div></div></div>
      ${sold?'<span class="muted">продано</span>':`<button class="btn sm" data-act="buyjunk" data-i="${i}" ${p.gold<pr?'disabled':''}><span class="coin">${pr}</span></button>`}</div>`;}).join('')}
      `;}
  else if(M.slots){const ex=M.ex.map(id=>ITEMS[id]).filter(i=>i.lvl<=p.lvl+4);
    const list=Object.values(ITEMS).filter(i=>!i.ex&&shopSells(M,i)&&i.lvl<=p.lvl+4&&(!p.hideLow||i.lvl>=p.lvl)).sort((a,b)=>a.lvl-b.lvl||a.slot.localeCompare(b.slot));
    goods=`<label class="check" style="margin-bottom:6px"><input type="checkbox" id="hideLow" data-act="hidelow" ${p.hideLow?'checked':''}> ${TX.t('raids.viewShop.6')}</label>
    ${ex.map(i=>row(i,1)).join('')}${list.map(i=>row(i)).join('')}
    ${!ex.length&&!list.length?`<p class="muted">${p.lvl<M.lo-3?`Тут торгують речами з рівня ${M.lo}. Заходь, як підростеш.`:p.lvl>M.hi?'Для тебе тут уже нічого путнього. Шукай в інших районах.':'Немає речей твого рівня. Зніми фільтр, щоб побачити дешевші.'}</p>`:''}
`;}
  let food=(M.pot||M.cons)?`${M.pot?`<div class="item"><div class="irow">${POTION_IC}<div><div class="item-name">Аптечка</div><div class="item-meta">Відновлює 40% здоров’я. У бою замість удару, не два раунди поспіль.</div></div></div>
   <button class="btn sm" data-act="potion" data-k="${mk}" ${p.gold<potPrice(M)?'disabled':''}><span class="coin">${potPrice(M)}</span></button></div>`:''}
   ${(M.cons||[]).map(k=>{const c=CONS[k],fx=c.fx||[k],on=c.now?!(p.tired>0):fx.every(x=>bf[x]);return `<div class="item"><div class="irow"><img class="ic ${c.i4?'ic4':''}" src="assets/ic4/${c.i4}.jpg" alt=""><div><div class="item-name">${c.n}${on&&!c.now?' <span class="tag">діє</span>':''}</div><div class="item-meta">${c.d}</div></div></div>
   <button class="btn sm" data-act="cons" data-k="${k}" ${on||p.gold<c.pr(p.lvl)?'disabled':''}><span class="coin">${c.pr(p.lvl)}</span></button></div>`;}).join('')}`:'';
  const qn=qiNeeded(mk).filter(k=>p.qi[k]||qiWanted(k)),qrows=qn.map(k=>`<div class="item"><div class="irow">${qiIc(k)}<div><div class="item-name">${QI[k].n}</div><div class="item-meta">${QI[k].d||''}</div></div></div>
    ${p.qi[k]?'<span class="tag">у торбі</span>':`<button class="btn sm" data-act="buyqi" data-k="${k}" ${p.gold<QI[k].pr?'disabled':''}><span class="coin">${QI[k].pr}</span></button>`}</div>`).join('');
  const R=M.rare&&p.rare&&ITEMS[p.rare.id],rp=R?Math.round(R.price*1.5):0,rmins=R?Math.max(1,Math.ceil((p.rare.until-Date.now())/60000)):0;
  const rpan=M.rare?`<div class="panel showcase"><div class="row"><h2 class="grow">${TX.t('raids.viewShop.7')}</h2><span class="muted">${TX.t('raids.viewShop.8')} ${rmins} ${TX.t('raids.viewShop.9')}</span></div>
    ${R&&!p.rare.sold?`<div class="item"><div class="irow">${icon(R)}<div style="min-width:0"><div class="item-name">${iname(R)} <span class="muted">· ${SLOTS[R.slot]}</span></div><div class="item-meta">${bonusText(R)}</div></div></div>
      <button class="btn sm" data-act="buyrare" ${p.gold<rp?'disabled':''}><span class="coin">${rp}</span></button></div>`:'<p class="muted">Розпродано. Обіцяють дістати щось нове.</p>'}</div>`:'';
  if(qrows){if(goods&&!M.forge)goods+=qrows;else food+=qrows;}
  const side=[setBuyPanel(),rpan,goods&&food?`<div class="panel"><h2 style="margin-bottom:6px">${TX.t('raids.viewShop.10')}</h2>${food}</div>`:''].filter(Boolean).join('');
  const main=`<div class="panel">${head}${goods||food}</div>`;
  return nav+(side?`<div class="cols">${main}<div style="display:flex;flex-direction:column;gap:16px">${side}</div></div>`:`<div style="max-width:760px">${main}</div>`);
}

const sleepFree=()=>{const d=new Date().toDateString();return !p.fs||p.fs.d!==d||p.fs.n<2;};
const sleepCost=()=>sleepFree()?0:Math.round((20+p.lvl*8+p.lvl*p.lvl)*(hasT('night')?.5:1));
const healCost=miss=>Math.ceil(Math.max(0,miss)*(.35+p.lvl*.025));
function viewTavern(){
  const m=maxHp(),miss=m-p.hp,cost=healCost(miss),bet=Math.min(state.bet||25,Math.max(p.gold,0));
  const dice=n=>'⚀⚁⚂⚃⚄⚅'[n-1],D=state.dice,B=state.bout||(state.bout=makeBout());
  const betRow=`<div class="row" style="gap:6px"><span class="lbl">${TX.t('raids.viewTavern')}</span>${[10,25,50,100,250].map(v=>`<button class="btn sm ${(state.bet||25)===v?'on':''}" data-act="bet" data-k="${v}" ${p.gold<v?'disabled':''}>${v}</button>`).join('')}</div>`;
  const ev=state.tev;
  return `${ev?`<div class="panel pop event">${EV_PT[ev.k]!=null?rptImg(EV_PT[ev.k],'qpt'+(ev.k==='thief'?' shade':'')):sprBox(ev.look,72)}<div class="grow" style="display:flex;flex-direction:column;gap:10px"><div class="lbl">${TX.t('raids.viewTavern.12')}</div><p class="say">${ev.text}</p>
      ${ev.res?`<p>${ev.res}</p><div class="row"><button class="btn" data-act="evok">${TX.t('raids.viewTavern.13')}</button></div>`:`<div class="row">${ev.opts.map((o,i)=>`<button class="btn" data-act="ev" data-i="${i}" ${o.cost&&p.gold<o.cost?'disabled':''}>${o.label}</button>`).join('')}</div>`}</div></div>`:''}
  <div class="cols" style="margin-top:${ev?16:0}px">
  <div style="display:flex;flex-direction:column;gap:16px">
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>${dist().tav}</h2>
    <p class="muted">${TX.t('raids.viewTavern.2')}</p>
    <button class="btn main" data-act="heal" ${miss<=0||p.gold<cost?'disabled':''}>${miss<=0?TX.t('raids.viewTavern.14'):TX.t('raids.viewTavern.15', [cost])}</button>
    <p class="muted" style="margin:0">${p.tired>=1?TX.t('raids.viewTavern.16', [TIRED_W[tiredPen()],esc(dist().host)]):TX.t('raids.viewTavern.17')}</p>
    <button class="btn" data-act="sleep" ${(p.tired||0)<1||p.gold<sleepCost()?'disabled':''}>${sleepCost()?TX.t('raids.viewTavern.18', [sleepCost()]):TX.t('raids.viewTavern.19')}</button>
   </div>
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>${TX.t('raids.viewTavern.3')}</h2>
    <p class="muted">${TX.t('raids.viewTavern.4')}</p>
    ${betRow}
    ${D?`<div class="dice ${D.fresh?'roll':''}"><div><span class="lbl">${TX.t('raids.viewTavern.20')}</span><b>${dice(D.a[0])}${dice(D.a[1])}</b><span class="num">${D.a[0]+D.a[1]}</span></div><div><span class="lbl">${esc(dist().host)}</span><b>${dice(D.b[0])}${dice(D.b[1])}</b><span class="num">${D.b[0]+D.b[1]}</span></div></div>
      <p class="${D.res>0?'pts':D.res<0?'foe':'muted'}">${D.res>0?TX.t('raids.viewTavern.21', [D.bet]):D.res<0?TX.t('raids.viewTavern.22', [D.bet]):TX.t('raids.viewTavern.23')}</p>${D.belt?'<p class="pts">Сєрий кидає на стійку ремінь: «На, «Гучі», носи на здоров’я». Ремінь у торбі.</p>':''}${D.jack?'<p class="pts">Дві шістки! Сєрий, кректучи, дістає з-під стійки ніж у чохлі: «Тримай, заслужив». Ніж «Staff» у торбі.</p>':''}`:''}
    <button class="btn" data-act="dice" ${p.gold<bet||bet<=0?'disabled':''}>${TX.t('raids.viewTavern.5')}${bet})</button>
   </div>
  </div>
  <div style="display:flex;flex-direction:column;gap:16px">
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>${TX.t('raids.viewTavern.6')}</h2>
    <p class="muted">${TX.t('raids.viewTavern.7')}</p>
    <div class="bout">${['a','b'].map(k=>{const f=B[k],d=derive(f);return `<div class="bfighter ${B.win===k?'won':B.win?'lost':''}">${faceOf({...f,name:f.name||f.n},'qpt sm',64)}<div style="min-width:0"><b>${esc(f.name)}</b><div class="item-meta">${TX.t('raids.viewTavern.24')} ${f.lvl} · ${clsN(f.arch,f.fem)} · HP ${d.maxHp}</div><div class="pts">×${B.odds[k]}</div></div>
      ${B.win?'':`<button class="btn sm" data-act="bout" data-k="${k}" ${p.gold<bet||bet<=0?'disabled':''}>${TX.t('raids.viewTavern.25')} ${bet}</button>`}</div>`}).join('')}</div>
    ${B.win?`<p>${B.text}</p><button class="btn" data-act="newbout">${TX.t('raids.viewTavern.26')}</button>`:''}
    ${betRow}
   </div>
   ${p.loc==='center'?`<div class="panel" style="display:flex;flex-direction:column;gap:8px"><h2>${TX.t('raids.viewTavern.27')}</h2><p class="muted" style="margin:0">${TX.t('raids.viewTavern.28')} ${RENAME_COST()} ${TX.t('raids.viewTavern.29')}</p>
     <div class="row" style="gap:8px"><input id="rn" class="fld" maxlength="20" placeholder="${esc(p.name)}"><button class="btn" data-act="rename" ${p.gold<RENAME_COST()?'disabled':''}>${TX.t('raids.viewTavern.30')}</button></div></div>`:''}
   ${(r=>r?`<div class="panel" style="display:flex;flex-direction:column;gap:8px"><h2>${TX.t('raids.viewTavern.31')}</h2><p class="say">«${r}»</p><span class="muted">— ${esc(dist().host)}, ${esc(dist().tav)}</span></div>`:'')(rumorNow(p.loc,0))}
   <div class="panel" style="display:flex;flex-direction:column;gap:12px">
    <h2>${TX.t('raids.viewTavern.8')}</h2>
    <dl class="kv"><dt>${TX.t('raids.viewTavern.9')}</dt><dd class="num">${p.wins}</dd><dt>${TX.t('raids.viewTavern.10')}</dt><dd class="num">${p.losses}</dd><dt>${TX.t('raids.viewTavern.11')}</dt><dd class="num">${p.bossKills||0}</dd></dl>
    ${state.confirmReset?`<p>${TX.t('raids.viewTavern.32')}</p><div class="row"><button class="btn danger" data-act="reset2">${TX.t('raids.viewTavern.33')}</button><button class="btn" data-act="reset0">${TX.t('raids.viewTavern.34')}</button></div>`
      :`<button class="btn danger" data-act="reset1">${TX.t('raids.viewTavern.35')}</button>`}
   </div>
   ${typeof cloudPanel==='function'?cloudPanel():''}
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
  if(k==='brawl')state.tev={k,look:{spr:'gop1',filter:'saturate(.7)'},text:TX.t('raids.maybeEvent.text', [nmz]),opts:[{label:TX.t('raids.maybeEvent.opts.label')},{label:TX.t('raids.maybeEvent.opts.label.2')}]};
  else if(k==='merchant'){const sp=[SETI.wolfBoots,SETI.guardBelt].filter(x=>p.lvl>=ITEMS[x].lvl-1&&!owned(x));const id=sp.length&&Math.random()<.5?pick(sp):makeLoot(p.lvl,1),it=ITEMS[id],price=Math.round(it.price*1.3);
    state.tev={k,id,price,look:{spr:'major',filter:'grayscale(.6) sepia(.5)'},text:TX.t('raids.maybeEvent.text.2', [esc(it.name),bonusText(it),price]),opts:[{label:TX.t('raids.maybeEvent.opts.label.3', [price]),cost:price},{label:TX.t('raids.maybeEvent.opts.label.4')}]};}
  else if(k==='healer')state.tev={k,look:{spr:'neformal2',filter:'none'},text:TX.t('raids.maybeEvent.text.3'),opts:[{label:TX.t('raids.maybeEvent.opts.label.5')}]};
  else if(k==='thief')state.tev={k,look:{spr:'neformal',filter:'brightness(.5)'},text:TX.t('raids.maybeEvent.text.4'),opts:[{label:TX.t('raids.maybeEvent.opts.label.6')},{label:TX.t('raids.maybeEvent.opts.label.7')}]};
  else{const c=30*p.lvl;state.tev={k,c,look:lk,text:`${bulatOut()?TX.t('raids.maybeEvent.text.7'):TX.t('raids.maybeEvent.text.8')} ${TX.t('raids.maybeEvent.text.5')} ${c} ${TX.t('raids.maybeEvent.text.6')}`,opts:[{label:TX.t('raids.maybeEvent.opts.label.8', [c]),cost:c},{label:TX.t('raids.maybeEvent.opts.label.9')}]};}}
function evAct(i){const ev=state.tev;if(!ev||ev.res)return;p.evT=Date.now();
  if(ev.k==='brawl'){if(i===0){const e=makeEnemy(p.lvl+1);e.name=TX.t('raids.evAct')+e.name.split(' ')[0];e.drunk=true;state.tev=null;startFight(e);return;}state.tev=null;}
  else if(ev.k==='merchant'){if(i===0&&p.gold>=ev.price){p.gold-=ev.price;p.bag.push(ev.id);ev.res=TX.t('raids.evAct.2', [iname(ITEMS[ev.id])]);}else state.tev=null;}
  else if(ev.k==='healer'){p.potions++;ev.res=TX.t('raids.evAct.3');}
  else if(ev.k==='thief'){if(i===0){const d=derive(p),ok=Math.random()<clamp(.45+d.s.agi*.015,.45,.85);
      if(ok){const g=8*p.lvl;p.gold+=g;ev.res=TX.t('raids.evAct.4', [g]);}
      else{const l=Math.min(p.gold,Math.round(p.gold*.1));p.gold-=l;ev.res=TX.t('raids.evAct.5', [l]);}}
    else{const l=Math.min(p.gold,Math.round(p.gold*.05));p.gold-=l;ev.res=TX.t('raids.evAct.6', [l]);}}
  else if(ev.k==='veteran'){if(i===0&&p.gold>=ev.c){p.gold-=ev.c;const x=Math.round(xpNeed(p.lvl)*.2);const u=gainXp(x);ev.res=`${TX.t('raids.evAct.7')}${x} ${TX.t('raids.evAct.8')}${u?TX.t('raids.evAct.9'):''}`;}else state.tev=null;}
  save();render();}
