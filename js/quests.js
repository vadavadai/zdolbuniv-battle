// ---------- Завдання ----------
// ---------- Чужі в місті: ДРГ і шеврони ----------
const PATCH={
 reb:{get n(){return TX.t('quests.PATCH.reb.n')},get sh(){return TX.t('quests.PATCH.reb.sh')},c:['#1d2b4a','#f2c230'],sym:'zap',get t(){return TX.t('quests.PATCH.reb.t')},get d(){return TX.t('quests.PATCH.reb.d')}},
 tro:{get n(){return TX.t('quests.PATCH.tro.n')},sh:'104',c:['#3c4a2a','#d8c98a'],sym:'shield',get t(){return TX.t('quests.PATCH.tro.t')},get d(){return TX.t('quests.PATCH.tro.d')}},
 horyn:{get n(){return TX.t('quests.PATCH.horyn.n')},get sh(){return TX.t('quests.PATCH.horyn.sh')},c:['#1f4f6b','#e8e2c8'],sym:'wave',get t(){return TX.t('quests.PATCH.horyn.t')},get d(){return TX.t('quests.PATCH.horyn.d')}},
 inzh:{get n(){return TX.t('quests.PATCH.inzh.n')},sh:'47',c:['#2e3b2b','#c8a24a'],sym:'tower',get t(){return TX.t('quests.PATCH.inzh.t')},get d(){return TX.t('quests.PATCH.inzh.d')}},
 rozvid:{get n(){return TX.t('quests.PATCH.rozvid.n')},sh:'14',c:['#151515','#9ad06a'],sym:'eye',get t(){return TX.t('quests.PATCH.rozvid.t')},get d(){return TX.t('quests.PATCH.rozvid.d')}},
 ng5:{get n(){return TX.t('quests.PATCH.ng5.n')},get sh(){return TX.t('quests.PATCH.ng5.sh')},c:['#2c3e2a','#e9d16b'],sym:'gate',get t(){return TX.t('quests.PATCH.ng5.t')},get d(){return TX.t('quests.PATCH.ng5.d')}},
 omb14:{get n(){return TX.t('quests.PATCH.omb14.n')},sh:'14',c:['#4b1e1e','#e3c15a'],sym:'crown',get t(){return TX.t('quests.PATCH.omb14.t')},get d(){return TX.t('quests.PATCH.omb14.d')}},
 dshv80:{get n(){return TX.t('quests.PATCH.dshv80.n')},sh:'80',c:['#6b1830','#f0e6d0'],sym:'wings',get t(){return TX.t('quests.PATCH.dshv80.t')},get d(){return TX.t('quests.PATCH.dshv80.d')}},
 oshb3:{get n(){return TX.t('quests.PATCH.oshb3.n')},sh:'III',c:['#141414','#e8c33a'],sym:'blade',get t(){return TX.t('quests.PATCH.oshb3.t')},get d(){return TX.t('quests.PATCH.oshb3.d')}},
 azov:{get n(){return TX.t('quests.PATCH.azov.n')},get sh(){return TX.t('quests.PATCH.azov.sh')},c:['#17284f','#f0cf3a'],sym:'star',get t(){return TX.t('quests.PATCH.azov.t')},get d(){return TX.t('quests.PATCH.azov.d')}},
 sbs:{get n(){return TX.t('quests.PATCH.sbs.n')},get sh(){return TX.t('quests.PATCH.sbs.sh')},c:['#22262e','#e07a2e'],sym:'eye',get t(){return TX.t('quests.PATCH.sbs.t')},get d(){return TX.t('quests.PATCH.sbs.d')}},
 dpsu:{get n(){return TX.t('quests.PATCH.dpsu.n')},get sh(){return TX.t('quests.PATCH.dpsu.sh')},c:['#25402c','#d9d2b0'],sym:'shield',get t(){return TX.t('quests.PATCH.dpsu.t')},get d(){return TX.t('quests.PATCH.dpsu.d')}},
 kraken:{get n(){return TX.t('quests.PATCH.kraken.n')},get sh(){return TX.t('quests.PATCH.kraken.sh')},c:['#0d0f14','#7fd3d8'],sym:'tent',get t(){return TX.t('quests.PATCH.kraken.t')},get d(){return TX.t('quests.PATCH.kraken.d')}},
};
const PATCH_ORDER=['reb','tro','horyn','inzh','rozvid','ng5','sbs','dpsu','omb14','dshv80','oshb3','azov','kraken'];
const PATCH_HOW={get dshv80(){return TX.t('quests.PATCH_HOW.dshv80')},get azov(){return TX.t('quests.PATCH_HOW.azov')},get kraken(){return TX.t('quests.PATCH_HOW.kraken')}};
const SAB_LOOK=(spr)=>({spr,filter:/^drg|^itx|^majx|^gopx/.test(spr)?'none':'saturate(.45) hue-rotate(35deg) brightness(.82)',k:spr==='drg4'?1.05:1});
const SAB=[
 {id:'z1',lvl:5,loc:'posyolok',who:'Назарчік',get title(){return TX.t('sab.z1.title')},get place(){return TX.t('sab.z1.place')},patch:'reb',rw:{xp:250,gold:120},
  get intro(){return TX.t('sab.z1.intro')},
  foes:[{name:'Коригувальник «Турист»',arch:'Айтішнік',spr:'itx3',say:TX.list([()=>TX.t('sab.z1.foes.say')],[0])}],
  get outro(){return TX.t('sab.z1.outro')+"«"+TX.t('sab.z1.outro.2')+"»"+TX.t('sab.z1.outro.3')+"«"+TX.t('sab.z1.outro.4')+"»"+"."}},
 {id:'z2',get when(){return TX.t('sab.z2.when')},get hook(){return TX.t('sab.z2.hook')},get tclue(){return edikOut()?TX.t('sab.z2.tclue'):TX.t('sab.z2.tclue.2');},lvl:6,loc:'zdovbytsia',get who(){return edikOut()?'Юра':'Едік';},get title(){return TX.t('sab.z2.title')},get place(){return TX.t('sab.z2.place')},patch:'tro',rw:{xp:400,gold:200},
  get intro(){return TX.t('sab.z2.intro')},
  foes:[{name:'Мародер «Індезіт»',arch:'Гопнік',spr:'gopx4',say:TX.list([()=>TX.t('sab.z2.foes.say')],[0])}],
  get outro(){return TX.t('sab.z2.outro')+"«"+TX.t('sab.z2.outro.2')+"»"+"."}},
 {id:'z3',get when(){return TX.t('sab.z3.when')},get hook(){return TX.t('sab.z3.hook')},get tclue(){return TX.t('sab.z3.tclue')},lvl:7,loc:'bogdashiv',who:'Сєрий',get title(){return TX.t('sab.z3.title')},get place(){return TX.t('sab.z3.place')},patch:'horyn',rw:{xp:600,gold:260,potions:2},
  get intro(){return TX.t('sab.z3.intro')},
  foes:[{name:'Диверсант «Лісник»',arch:'Качок',spr:'drg',say:TX.list([()=>TX.t('sab.z3.foes.say')],[0])},{name:'Диверсант «Грибник»',arch:'Гопнік',spr:'drg2',say:TX.list([()=>TX.t('sab.z3.foes.say.2')],[0])}],
  get outro(){return TX.t('sab.z3.outro')+"«"+TX.t('sab.z3.outro.2')+"»"+TX.t('sab.z3.outro.3')+"«"+TX.t('sab.z3.outro.4')+"»"+"."}},
 {id:'z4',get when(){return TX.t('sab.z4.when')},get hook(){return bulatOut()?TX.t('sab.z4.hook'):TX.t('sab.z4.hook.2');},get tclue(){return (bulatOut()?TX.t('sab.z4.tclue'):'Блат')+TX.t('sab.z4.tclue.2');},lvl:8,loc:'tsshk',get who(){return bulatOut()?'Старий боксер':'Блат';},get title(){return TX.t('sab.z4.title')},get place(){return TX.t('sab.z4.place')},patch:'inzh',rw:{xp:800,gold:320},
  get intro(){return TX.t('sab.z4.intro')},
  foes:[{name:'Сапер ДРГ «Кріт»',arch:'Качок',spr:'drg3',say:TX.list([()=>TX.t('sab.z4.foes.say')],[0])}],
  get outro(){return TX.t('sab.z4.outro')+"«"+TX.t('sab.z4.outro.2')+"»"+TX.t('sab.z4.outro.3')}},
 {id:'z5',get when(){return TX.t('sab.z5.when')},get hook(){return zyuzOut()?TX.t('sab.z5.hook'):TX.t('sab.z5.hook.2');},get tclue(){return zyuzOut()?TX.t('sab.z5.tclue'):TX.t('sab.z5.tclue.2');},lvl:10,loc:'negry',get who(){return zyuzOut()?'Дикій':'Зюзік';},get title(){return TX.t('sab.z5.title')},get place(){return TX.t('sab.z5.place')},patch:'rozvid',rw:{xp:1100,gold:420},
  get intro(){return (zyuzOut()?TX.t('sab.z5.intro'):TX.t('sab.z5.intro.2'))+this.intro0;},get intro0(){return TX.t('sab.z5.intro0')},
  foes:[{name:'Коригувальник «Машиніст»',arch:'Айтішнік',spr:'itx5',say:TX.list([()=>TX.t('sab.z5.foes.say')],[0])},{name:'Ждун «Сусід»',arch:'Мажор',spr:'majx2',say:TX.list([()=>TX.t('sab.z5.foes.say.2')],[0])}],
  get outro(){return TX.t('sab.z5.outro')+"«"+TX.t('sab.z5.outro.2')+"»"+TX.t('sab.z5.outro.3')+"«"+TX.t('sab.z5.outro.4')+"»"+TX.t('sab.z5.outro.5')+"«"+TX.t('sab.z5.outro.6')+"»"+"."}},
 {id:'z6',get when(){return TX.t('sab.z6.when')},get hook(){return TX.t('sab.z6.hook')},get tclue(){return TX.t('sab.z6.tclue')},lvl:12,loc:'zdovbytsia',who:'Дикій',get title(){return TX.t('sab.z6.title')},get place(){return TX.t('sab.z6.place')},patch:'ng5',rw:{xp:1500,gold:550,potions:2},
  get intro(){return TX.t('sab.z6.intro')},
  foes:[{name:'Диверсант «Стрілочник»',arch:'Качок',spr:'drg1',say:TX.list([()=>TX.t('sab.z6.foes.say')],[0])},{name:'Підривник «Бікфорд»',arch:'Гопнік',spr:'drg5',say:TX.list([()=>TX.t('sab.z6.foes.say.2')],[0])}],
  get outro(){return TX.t('sab.z6.outro')+"«"+TX.t('sab.z6.outro.2')+"»"+"."}},
 {id:'z6b',get when(){return TX.t('sab.z6b.when')},get hook(){return TX.t('sab.z6b.hook')},get tclue(){return TX.t('sab.z6b.tclue')},lvl:15,loc:'tsshk',who:'Назарчік',get title(){return TX.t('sab.z6b.title')},get place(){return TX.t('sab.z6b.place')},patch:'sbs',rw:{xp:1900,gold:650},
  get intro(){return TX.t('sab.z6b.intro')},
  foes:[{name:'Охоронник «Глухий»',arch:'Качок',spr:'drg2',say:TX.list([()=>TX.t('sab.z6b.foes.say')],[0])},{name:'Монтажник «Антена»',arch:'Айтішнік',spr:'itx5',say:TX.list([()=>TX.t('sab.z6b.foes.say.2')],[0])}],
  get outro(){return TX.t('sab.z6b.outro')+"«"+TX.t('sab.z6b.outro.2')+"»"+TX.t('sab.z6b.outro.3')}},
 {id:'z6c',get when(){return TX.t('sab.z6c.when')},get hook(){return TX.t('sab.z6c.hook')},get tclue(){return edikOut()?TX.t('sab.z6c.tclue'):TX.t('sab.z6c.tclue.2');},lvl:17,loc:'negry',get who(){return edikOut()?'Юра':'Едік';},get title(){return TX.t('sab.z6c.title')},get place(){return TX.t('sab.z6c.place')},patch:'dpsu',rw:{xp:2400,gold:850,potions:2},
  get intro(){return TX.t('sab.z6c.intro')},
  foes:[{name:'Кур’єр Болт',arch:'Мажор',spr:'drg3',say:TX.list([()=>TX.t('sab.z6c.foes.say')],[0])},{name:'Контрабандист «Тюлень»',arch:'Мажор',spr:'majx2',say:TX.list([()=>TX.t('sab.z6c.foes.say.2')],[0])}],
  get outro(){return TX.t('sab.z6c.outro')+"«"+TX.t('sab.z6c.outro.2')+"»"+TX.t('sab.z6c.outro.3')+"«"+TX.t('sab.z6c.outro.4')+"»"+"."}},
 {id:'z7',get when(){return TX.t('sab.z7.when')},get hook(){return zyuzOut()?TX.t('sab.z7.hook'):TX.t('sab.z7.hook.2');},get tclue(){return zyuzOut()?TX.t('sab.z7.tclue'):TX.t('sab.z7.tclue.2');},lvl:20,loc:'rivne',get who(){return zyuzOut()?'Дикій':'Зюзік';},get title(){return TX.t('sab.z7.title')},get place(){return TX.t('sab.z7.place')},patch:'omb14',rare:{patch:'dshv80',ok:F=>!F.stats.pots},boss:1,rw:{xp:3000,gold:1200},
  get intro(){return TX.t('sab.z7.intro')},
  foes:[{name:'Командир ДРГ «Шаман»',arch:'Качок',spr:'drg4',say:TX.list([()=>TX.t('sab.z7.foes.say')],[0])}],
  get outro(){return "«"+TX.t('sab.z7.outro')+"»"+TX.t('sab.z7.outro.2')+"«"+TX.t('sab.z7.outro.3')+"»"+"."}},
 {id:'z8',get when(){return TX.t('sab.z8.when')},get hook(){return TX.t('sab.z8.hook')},get tclue(){return TX.t('sab.z8.tclue')},lvl:22,loc:'rivne',who:'Сєрий',get title(){return TX.t('sab.z8.title')},get place(){return TX.t('sab.z8.place')},patch:'oshb3',boss:1,rw:{xp:5000,gold:2500,potions:3},
  get intro(){return TX.t('sab.z8.intro')},
  foes:[{name:'«Куратор»',arch:'Мажор',spr:'majx5',say:TX.list([()=>TX.t('sab.z8.foes.say')],[0])}],
  get outro(){return "«"+TX.t('sab.z8.outro')+"»"+TX.t('sab.z8.outro.2')+"«"+TX.t('sab.z8.outro.3')+"»"+TX.t('sab.z8.outro.4')}},
];
const PERIODS=[TX.list([()=>TX.t('quests.PERIODS'),23,6],[0]),TX.list([()=>TX.t('quests.PERIODS.2'),6,12],[0]),TX.list([()=>TX.t('quests.PERIODS.3'),12,18],[0]),TX.list([()=>TX.t('quests.PERIODS.4'),18,23],[0])];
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
  e.sab=S.id;e.bossIdle=!!S.boss;e.place=S.place;return e;}
function givePatch(k){const Z=sabSt();if(Z.got.includes(k))return null;Z.got.push(k);if(!Z.act)Z.act=k;return k;}
function sabAfter(F,res){const Z=sabSt(),S=SAB[Z.i];if(!S||S.id!==F.enemy.sab)return null;
  if(res!=='win'){Z.st=0;return{lost:1};}
  Z.st++;const out={pt:[]};const add=k=>{const g=givePatch(k);if(g)out.pt.push(g);};
  if(Z.st>=3)add('azov');
  if(Z.f<S.foes.length-1){Z.f++;out.next=S.foes[Z.f].name;}
  else{Z.f=0;Z.i++;out.done=S.title;out.text=S.outro;if(SAB[Z.i]&&p.lvl>=SAB[Z.i].lvl&&SAB[Z.i].hook)out.lead=SAB[Z.i].hook;add(S.patch);if(S.rare&&S.rare.ok(F))add(S.rare.patch);giveRw(S.rw);out.rw=rwText(S.rw);}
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
function patchHow(k){if(PATCH_HOW[k])return PATCH_HOW[k];return TX.t('quests.patchHow');}
function patchTile(){const Z=sabSt();if(!Z.got.length)return '';const A=Z.act&&PATCH[Z.act],on=state.sel&&state.sel.t==='p';
  return `<div class="etile ptile irow ${A?'':'empty'} ${on?'on':''}" data-act="sel" data-k="p:patch" role="button" tabindex="0" aria-label="Шеврон">${A?`<span class="psv">${patchSvg(Z.act)}</span>`:'<span class="psv off">'+patchSvg(Z.got[0])+'</span>'}<span class="elbl">${TX.t('quests.patchTile')}</span>${on?`<div class="epop" data-act="pop">${patchPick()}</div>`:''}</div>`;}
function patchPick(){const Z=sabSt(),S=state.sel,k=S.t==='q'?S.k:Z.act,P=k&&PATCH[k];
  if(!P)return `<p class="help" style="margin:8px 0 0;text-align:center">${TX.t('quests.patchPick')}</p>`;
  const on=Z.act===k;
  return `<div class="idetail ppick"><div class="row" style="flex-wrap:nowrap;gap:10px"><span class="psv">${patchSvg(k)}</span><div><b>${esc(P.n)}</b><div class="item-meta">${P.d}</div><div class="item-meta">${TX.t('quests.patchPick.2')} ${P.t}</div></div></div><div class="row" style="gap:6px">${on?(S.t==='q'?'<span class="tag">уже на куртці</span>':'')+'<button class="btn sm" data-act="patchoff">Зняти</button>':`<button class="btn sm main" data-act="patch" data-k="${k}">${TX.t('quests.patchPick.3')}</button>`}</div></div>`;}
function patchPanel(){const Z=sabSt();if(p.lvl<SAB[0].lvl&&!Z.got.length)return '';const n=Z.got.length,A=Z.act&&PATCH[Z.act];
  const col=[[3,TX.t('quests.patchPanel')],[6,TX.t('quests.patchPanel.2')],[9,TX.t('quests.patchPanel.3')],[11,TX.t('quests.patchPanel.4')]];
  return `<div class="panel"><div class="row" style="margin-bottom:6px"><h2 class="grow">${TX.t('quests.patchPanel.5')}</h2><span class="muted num">${n} ${TX.t('quests.patchPanel.6')} ${PATCH_ORDER.length}</span></div>
   <div class="pboard ${n>=11?'gold':''}">${PATCH_ORDER.map(k=>{const has=Z.got.includes(k);const on=has&&state.sel&&state.sel.t==='q'&&state.sel.k===k;return `<div class="pslot ${has?'':'off'} ${Z.act===k?'act':''} ${on?'on':''}" ${has?`data-act="sel" data-k="q:${k}" role="button" tabindex="0"`:''} aria-label="${has?esc(PATCH[k].n):'Ще не отримано'}"><span class="psv">${patchSvg(k)}</span><small>${has?esc(PATCH[k].n):'???'}</small><i class="ptip">${has?`<b>${esc(PATCH[k].n)}</b><br>${PATCH[k].d}<br>На куртці: ${PATCH[k].t}`:`Як отримати: ${patchHow(k)}`}</i>${on?`<div class="epop bpop" data-act="pop">${patchPick()}</div>`:''}</div>`}).join('')}</div>
   <p class="help" style="margin:10px 0 0">${A?`${TX.t('quests.patchPanel.8')} <b>${esc(A.n)}</b> (${A.t}). `:TX.t('quests.patchPanel.9')}</p>
   <p class="help" style="margin:4px 0 0">${TX.t('quests.patchPanel.7')} ${col.map(([c,t])=>`<span class="${n>=c?'pts':'muted'}">${c} — ${t}</span>`).join(' · ')}</p></div>`;}
function sabPanel(){if(p.lvl<SAB[0].lvl)return '';const Z=sabSt(),S=SAB[Z.i];
  let h=`<div class="panel pop quest" style="margin-top:16px"><div class="lbl">${TX.t('quests.sabPanel')} ${Math.min(Z.i,SAB.length)} ${TX.t('quests.sabPanel.2')} ${SAB.length}</div>`;
  if(!S)return h+`<p class="say">${TX.t('quests.sabPanel.3')}</p><button class="btn sm" data-act="tab" data-k="char" style="align-self:flex-start">${TX.t('quests.sabPanel.4')}</button></div>`;
  h+=`<div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(S.who)}<div class="grow"><div class="lbl">${esc(TX.display(S.who))}</div><h3 style="font-size:20px;margin:2px 0 6px">${S.title}</h3><p class="say">${S.intro}</p></div></div>`;
  if(p.lvl<S.lvl)h+=`<p class="lockmsg">${TX.t('quests.sabPanel.5')} ${S.lvl}.</p>`;
  else if(p.loc!==S.loc)h+=`<p class="lockmsg">${TX.t('quests.sabPanel.6')}${DIST[S.loc].n}»: ${S.place}.</p>`;
  else{const f=S.foes[Z.f];h+=`<div class="row"><span class="muted grow">${S.place}${S.foes.length>1?TX.t('quests.sabPanel.8', [Z.f+1,S.foes.length]):''}</span><button class="btn main" data-act="zfight">${TX.t('quests.sabPanel.7')} ${esc(f.name)}</button></div>`;}
  return h+'</div>';}
function zsHtml(z){if(z.lost)return `<p class="muted" style="font-size:15px">${TX.t('quests.zsHtml')}</p>`;
  let h='';if(z.next)h+=`<p class="pts" style="font-size:15px">${TX.t('quests.zsHtml.2')} ${esc(z.next)}.</p>`;
  if(z.done)h+=`<p class="say" style="font-size:15px">${z.text}</p>${z.lead?`<p class="muted" style="font-size:14px">${z.lead}</p>`:''}<p class="coin">${z.rw}</p>`;
  if(z.pt.length)h+=`<div class="pgot">${z.pt.map(k=>`<div><span class="psv">${patchSvg(k)}</span><small>Новий шеврон: <b>${esc(PATCH[k].n)}</b></small></div>`).join('')}</div>`;
  return h;}
function initQ(){return{v2:1,v3:1,main:0,prog:{},done:[],flags:{},won:{},msg:null,taken:[]};}
function curMain(){return MAIN[p.q.main]||null;}
function activeQuests(){const a=[];const m=curMain();if(m&&p.lvl>=m.lvl)a.push(m);
  SIDE.forEach(s=>{if(p.lvl>=s.lvl&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id))a.push(s)});return a;}
const qReady=q=>qDone(q)&&(!q.loc||q.loc===p.loc);
function take(id){const s=SIDE.find(x=>x.id===id);if(!s||p.lvl<s.lvl||s.loc!==p.loc||p.q.taken.includes(id)||p.q.done.includes(id))return;p.q.taken.push(id);
  const g=s.goal;toast(g.t==='visit'?TX.t('quests.take', [DIST[g.to].n]):g.t==='fetch'?TX.t('quests.take.2', [QI[g.k].n]):TX.t('quests.take.3', [s.title]));save();render();}
const THIEF=TX.list([()=>TX.t('quests.THIEF'),()=>TX.t('quests.THIEF.2'),()=>TX.t('quests.THIEF.3'),()=>TX.t('quests.THIEF.4'),()=>TX.t('quests.THIEF.5')],[0,1,2,3,4]);
function markVisit(){let msg=null;p.q.thief=p.q.thief||{};SIDE.forEach(s=>{if(s.goal.t==='visit'&&s.goal.to===p.loc&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id)&&!p.q.prog[s.id]&&!p.q.thief[s.id]){
    if(Math.random()<.5){p.q.thief[s.id]=pick(THIEF);msg=TX.t('quests.markVisit', [p.q.thief[s.id]]);}
    else{p.q.prog[s.id]=1;msg=TX.t('quests.markVisit.2', [s.who,DIST[s.loc].n]);}}});if(msg){toast(msg);rollOpps();}}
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
function goalText(g){const at=g.at?TX.t('quests.goalText', [DIST[g.at].n]):'',n=g.n||1;
  switch(g.t){
    case'visit':return TX.t('quests.goalText.2', [DIST[g.to].n]);
    case'go':return `${TX.t('quests.goalText.3')}${DIST[g.to].n}»${DIST[g.to].lvl>1?TX.t('quests.goalText.4', [DIST[g.to].lvl]):''}`;
    case'fetch':return TX.t('quests.goalText.5', [QI[g.k].n]);
    case'win':return TX.t('quests.goalText.6', [n])+(g.boss?plU(n,TX.t('quests.goalText.7'),TX.t('quests.goalText.8'),TX.t('quests.goalText.9')):plU(n,TX.t('quests.goalText.10'),TX.t('quests.goalText.11'),TX.t('quests.goalText.12')))+(g.arch?TX.t('quests.goalText.13', [g.arch]):'')+(g.higher?TX.t('quests.goalText.14'):'')+(g.above?TX.t('quests.above',[g.above]):'')+(g.nopot?TX.t('quests.goalText.15'):'')+(g.flawless?TX.t('quests.goalText.16', [g.flawless*100]):'')+(g.fast?TX.t('quests.goalText.17', [g.fast]):'')+at;
    case'crits':return `${TX.t('quests.goalText.18')} ${n} ${plU(n,TX.t('quests.goalText.20'),TX.t('quests.goalText.21'),TX.t('quests.goalText.22'))} ${TX.t('quests.goalText.19')}`+at;
    case'blocks':return `${TX.t('quests.goalText.23')} ${n} ${plU(n,TX.t('quests.goalText.25'),TX.t('quests.goalText.26'),TX.t('quests.goalText.27'))} ${TX.t('quests.goalText.24')}`+at;
    case'streak':return `${TX.t('quests.goalText.28')} ${n} ${plU(n,TX.t('quests.goalText.30'),TX.t('quests.goalText.31'),TX.t('quests.goalText.32'))} ${TX.t('quests.goalText.29')}`;
    case'level':return TX.t('quests.goalText.33', [g.n]);
    case'gear':return `${TX.t('quests.goalText.34')} ${n} ${plU(n,TX.t('quests.goalText.35'),TX.t('quests.goalText.36'),TX.t('quests.goalText.37'))}`;
    case'story':return TX.t('quests.goalText.38');
    case'choice':return TX.t('quests.goalText.39');
  }}
function rwText(rw){const a=[];if(rw.xp)a.push(TX.t('quests.rwText', [rw.xp]));if(rw.gold)a.push(TX.t('quests.rwText.2', [rw.gold]));if(rw.potions)a.push(TX.t('quests.rwText.3', [rw.potions]));
  if(rw.item)a.push(ITEMS[rw.item].name);if(rw.stat)for(const k in rw.stat)a.push(`+${rw.stat[k]} ${STATS[k].toLowerCase()}`);return a.join(' · ');}
function gainXp(x){p.xp+=x;let ups=0;while(p.xp>=xpNeed(p.lvl)){p.xp-=xpNeed(p.lvl);p.lvl++;p.free+=3;ups++;}if(ups&&p.talents)talSync();if(ups)p.hp=maxHp();return ups;}
function giveRw(rw){let ups=0;if(rw.xp)ups=gainXp(rw.xp);if(rw.gold)p.gold+=rw.gold;if(rw.potions)p.potions+=rw.potions;if(rw.item)p.bag.push(rw.item);
  if(rw.stat)for(const k in rw.stat)p.base[k]+=rw.stat[k];if(ups)toast(TX.t('quests.giveRw', [p.lvl,ups*3]));}
function claim(id){const m=curMain(),q=m&&m.id===id?m:SIDE.find(x=>x.id===id);
  if(!q||!qReady(q)||(q!==m&&!sideLive(id)))return;
  if(q.id==='a2'&&!p.q.a2step){delete p.qi.basswar;p.q.a2step=1;p.q.msg={title:q.title,lbl:q.title,text:TX.t('quests.claim.text'),rw:''};save();render();return;}if(q.goal.t==='fetch')delete p.qi[q.goal.k];
  giveRw(hasT('talk')&&q.id[0]!=='m'?{...q.rw,gold:q.rw.gold&&Math.round(q.rw.gold*1.2),xp:q.rw.xp&&Math.round(q.rw.xp*1.2)}:q.rw);
  if(q.id[0]==='m'){advanceMain();p.q.msg={title:q.title,text:tx(q.outro),rw:rwText(q.rw)};cutAfter(q,1);}
  else{p.q.done.push(q.id);toast(TX.t('quests.claim', [q.title,rwText(q.rw)]));}
  save();render();}
function choose(i){const q=curMain();if(!q||q.goal.t!=='choice')return;const c=q.choices[i];if(!c||(c.if&&!c.if(p.q.flags)))return;
  if(c.cost){if(p.gold<c.cost)return;p.gold-=c.cost;}
  p.q.flags[c.flag[0]]=c.flag[1];giveRw(c.rw);advanceMain();p.q.msg={title:q.title,text:c.text,rw:rwText(c.rw)};cutAfter(q);save();render();}
function questEvents(F,res){
  const e=F.enemy,before=activeQuests().filter(qDone).map(q=>q.id);
  if(e.story){const sq=[...MAIN,...SIDE].find(x=>x.id===e.story),fi=p.q.fi=p.q.fi||{};
    if(sq&&sq.foes){const L=sq.foes();if(res!=='win')fi[sq.id]=0;else if((fi[sq.id]||0)<L.length-1){fi[sq.id]=(fi[sq.id]||0)+1;toast(TX.t('quests.questEvents', [L[fi[sq.id]].name]));}else{fi[sq.id]=0;p.q.won[e.story]=true;}}
    else if(res==='win')p.q.won[e.story]=true;}
  if(e.story){const sf=p.q.sfail=p.q.sfail||{};if(res==='win')delete sf[e.story];else if(!F.fled)sf[e.story]=(sf[e.story]||0)+1;}
  for(const q of activeQuests()){const g=q.goal;let add=0;if(g.at&&g.at!==p.loc)continue;
    if(g.t==='win'&&res==='win'){
      if(g.arch&&e.arch!==g.arch)continue;if(g.higher&&e.lvl<F.pLvl)continue;if(g.above&&e.lvl<F.pLvl+g.above)continue;if(g.nopot&&F.stats.pots)continue;
      if(g.flawless&&F.stats.taken>F.pMax*g.flawless)continue;if(g.fast&&F.round>g.fast)continue;if(g.boss&&!e.boss)continue;add=1;}
    if(g.t==='crits')add=F.stats.crits;
    if(g.t==='blocks')add=F.stats.blocks;
    if(g.t==='streak'){p.q.prog[q.id]=Math.max(p.q.prog[q.id]||0,p.streak);continue;}
    if(add)p.q.prog[q.id]=(p.q.prog[q.id]||0)+add;}
  return activeQuests().filter(q=>qDone(q)&&!before.includes(q.id)).map(q=>q.title);
}
function endingText(){const f=p.q.flags,boss=f.horvat==='stayed';return [
  boss?TX.t('quests.endingText')
    :f.horvat?TX.t('quests.endingText.2'):TX.t('quests.endingText.3'),
  f.toha==='with'?TX.t('quests.endingText.4'):TX.t('quests.endingText.5'),
  f.bulat==='trusted'?TX.t('quests.endingText.6'):f.bulat==='accused'?TX.t('quests.endingText.7'):'',
  f.shulga==='helped'?TX.t('quests.endingText.8'):TX.t('quests.endingText.9'),
  f.knight==='spared'?TX.t('quests.endingText.10'):TX.t('quests.endingText.11'),
  f.mavra==='blood'?TX.t('quests.endingText.12'):TX.t('quests.endingText.13'),
  f.horvat?(boss?TX.t('quests.endingText.14'):TX.t('quests.endingText.15')):'',
  TX.t('quests.endingText.16')].filter(Boolean);}
const COLIAD=()=>{const d=new Date(),m=d.getMonth(),day=d.getDate();return (m===11&&day>=25)||(m===0&&day<=1);};
// обличчя суперника: щоб у четвірці не було двох однакових портретів чи спрайтів
const faceKey=e=>{const ch=champOf(e);if(ch!=null)return 'c'+ch;const r2=rpt2Of(e);if(r2!=null)return 'b'+r2;const r=rptOf(e);return r!=null?'a'+r:'s'+look(e,'e').spr;};
function rollOpps(){const l=p.lvl,D=dist(),used=new Set(),uniq=f=>{let e=f();for(let i=0;i<20&&used.has(faceKey(e));i++)e=f();used.add(faceKey(e));return e;},
  mk=o=>{const e=uniq(()=>makeArenaEnemy(Math.max(1,l+o+D.off),false,D.arch?{arch:pick(D.arch)}:{}));e.place=pick(D.places);return e;};
  state.opps=[l===1&&D.off<=0?uniq(()=>makeArenaEnemy(1)):mk(-1),mk(0),mk(1)];state.oppFaces=used;
  if(COLIAD()&&p.loc==='center'&&p.lvl>=8&&!(p.eggs||[]).includes('coliad')&&Math.random()<.5){const e=makeArenaEnemy(l+1,true,{name:'Колядник на Харлєї',arch:'Гопнік',say:[TX.t('quests.rollOpps.say'),TX.t('quests.rollOpps.say.2'),TX.t('quests.rollOpps.say.3')],look:{spr:'gop4',filter:'grayscale(.3) hue-rotate(-30deg) brightness(1.1)',k:1.15}});e.arch=TX.t('quests.rollOpps');e.coliad=1;e.place=TX.t('quests.rollOpps.2');state.opps[0]=e;}
  const tq=SIDE.find(s=>p.q.thief&&p.q.thief[s.id]&&s.goal.to===p.loc&&p.q.taken.includes(s.id)&&!p.q.done.includes(s.id));
  if(tq){const e=makeArenaEnemy(l,false,{});e.name=p.q.thief[tq.id];e.thief=tq.id;e.place=TX.t('quests.rollOpps.3');state.opps[0]=e;}
  const rv=RIVALS.filter(r=>l>=r.lvl&&!owned(SETI[r.drop])&&RIV_LOC[r.drop]===p.loc);
  if(rv.length&&Math.random()<(p.loc==='negry'?.5:.35)){const r=pick(rv),e=makeArenaEnemy(Math.max(l,r.lvl),true,{name:r.name,arch:r.arch});e.arch=TX.t('quests.rollOpps.4');e.drop=SETI[r.drop];e.place=pick(D.places);state.opps[2]=e;}}

