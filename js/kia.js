// ---------- «Курган і Агрегат»: побічна історія Джаста після фіналу (якщо не лишився з Хорватом) ----------
const KIA_BOOTS=addItem('boots',25,'Чоботи «Рєквізит»',{a:13,b:{agi:4,end:3,str:2},u:1});
ICON['Чоботи «Рєквізит»']='f_berc';
// сет «Курган і Агрегат»: чоботи вже були окремою річчю, тепер це частина сету (id не змінюється)
ITEMS[KIA_BOOTS].set='kurgan';ITEMS[KIA_BOOTS].src='';
const KURG={boots:KIA_BOOTS,
  helm:addSet('kurgan','helmet',25,TX.t('kia.KURG.helm'),{a:15,b:{agi:3,int:3,end:2}},''),
  belt:addSet('kurgan','belt',26,TX.t('kia.KURG.belt'),{a:13,b:{str:3,end:3,agi:2}},''),
  ring:addSet('kurgan','ring',26,TX.t('kia.KURG.ring'),{b:{agi:4,int:3,str:2,end:2}},'')};
SETS.kurgan={get n(){return TX.t('kia.kia.n')},get c(){return TX.t('kia.kia.c')},get b2(){return TX.t('kia.kia.b2')},get b4(){return TX.t('kia.kia.b4')}};
STIER.kurgan=3;SAFX.kurgan=['critB',3,5,7,9];
for(const id of Object.values(KURG)){const i=ITEMS[id];SBASE[id]={lvl:i.lvl,bonus:{...i.bonus},dmg:i.dmg&&[...i.dmg],armor:i.armor};}
// іконки сету: клітинки 161–164 атласу ic3c
IC3[KURG.helm]=161;IC3[KURG.belt]=162;IC3[KURG.ring]=163;IC3[KURG.boots]=164;
// фони: нові файли assets/bg/kia/<k>.webp; поки їх нема — схожі старі
const KIA_ART={gazotron:'gazotron',celsius:'garagecafe',kia:'gazotron',sto:'garages',nafta:'pereizd',zdgar:'garages',kiadead:'garages',c4:'gazotron'};
for(const k in KIA_ART)BG_EMB['kia_'+k]=bgPath(KIA_ART[k]);
let kiaProbed=0;
function kiaProbe(){if(kiaProbed)return;kiaProbed=1;for(const k in KIA_ART){const i=new Image();i.onload=()=>{BG_EMB['kia_'+k]=i.src;};i.src=`assets/bg/kia/${k}.webp?v=4`;}}
Object.assign(PLACE_BG,{'Газотрон, будка завідувача':'kia_gazotron','СТО на Газотроні':'kia_sto','Заправка «Нафта»':'kia_nafta','Гаражі за переїздом':'kia_zdgar'});
const KIA=[
 {id:'k1',who:'Джаст',get title(){return TX.t('kia.k1.title')},get intro(){return TX.t('kia.k1.intro')},get btn(){return TX.t('kia.k1.btn')},cut:'call'},
 {id:'k2',who:'Джаст',get title(){return TX.t('kia.k2.title')},rw:{item:KURG.helm},loc:'rivne',get place(){return TX.t('kia.k2.place')},get when(){return TX.t('kia.k2.when')},get tclue(){return TX.t('kia.k2.tclue')},get intro(){return TX.t('kia.k2.intro')},get btn(){return TX.t('kia.k2.btn')},cut:'party',
  after(){p.tm=(Math.floor((p.tm??600)/1440)+1)*1440+9*60;}},
 {id:'k3',who:'Джаст',get title(){return TX.t('kia.k3.title')},get intro(){return TX.t('kia.k3.intro')},get btn(){return TX.t('kia.k3.btn')},cut:'stolen'},
 {id:'k4',who:'Дід Толік',get title(){return TX.t('kia.k4.title')},loc:'rivne',get place(){return TX.t('kia.k4.place')},
  get intro(){return TX.t('kia.k4.intro')},
  choices:[{get label(){return TX.t('kia.k4.choices.label')},k:'whisky',cut:'tolikW'},
   {get label(){return TX.t('kia.k4.choices.label.2')},k:'force',cut:'tolikF',get intro(){return TX.t('kia.k4.choices.intro')},
    foes:[{name:'Сторож Віталік',arch:'Гопнік',say:TX.list([()=>TX.t('kia.k4.choices.foes.say'),()=>TX.t('kia.k4.choices.foes.say.2'),()=>TX.t('kia.k4.choices.foes.say.3')],[0,1,2])}]}]},
 {id:'k5',who:'Олексій',get title(){return TX.t('kia.k5.title')},loc:'rivne',get place(){return TX.t('kia.k5.place')},
  get intro(){return TX.t('kia.k5.intro')},
  foes:[{name:'Олексій',arch:'Качок',look:{spr:'kachx2',filter:'none'},say:TX.list([()=>TX.t('kia.k5.foes.say'),()=>TX.t('kia.k5.foes.say.2'),()=>TX.t('kia.k5.foes.say.3')],[0,1,2])}],cut:'sto',rw:{xp:2500,gold:600,item:KURG.belt}},
 {id:'k6',who:'Олексій',get title(){return TX.t('kia.k6.title')},loc:'rivne',get place(){return TX.t('kia.k6.place')},get when(){return TX.t('kia.k6.when')},get tclue(){return TX.t('kia.k6.tclue')},
  get intro(){return TX.t('kia.k6.intro')},
  foes:[{name:'Водій «Бус»',arch:'Качок',say:TX.list([()=>TX.t('kia.k6.foes.say'),()=>TX.t('kia.k6.foes.say.2'),()=>TX.t('kia.k6.foes.say.3')],[0,1,2])},
   {name:'Ключник',arch:'Айтішнік',say:TX.list([()=>TX.t('kia.k6.foes.say.4'),()=>TX.t('kia.k6.foes.say.5'),()=>TX.t('kia.k6.foes.say.6')],[0,1,2])}],cut:'nafta',rw:{xp:3000,gold:900,item:KURG.ring}},
 {id:'k7',who:'Ключник',get title(){return TX.t('kia.k7.title')},loc:'rivne',get place(){return TX.t('kia.k7.place')},
  get intro(){return TX.t('kia.k7.intro')},
  choices:[{get label(){return TX.t('kia.k7.choices.label')},k:'police',cut:'police'},{get label(){return TX.t('kia.k7.choices.label.2')},k:'deal',cut:'deal'}]},
 {id:'k8',who:'Джаст',get title(){return TX.t('kia.k8.title')},loc:'zdovbytsia',get place(){return TX.t('kia.k8.place')},
  get intro(){return TX.t('kia.k8.intro')},
  foes:[{name:'Розбірник «Домкрат»',arch:'Гопнік',say:TX.list([()=>TX.t('kia.k8.foes.say'),()=>TX.t('kia.k8.foes.say.2'),()=>TX.t('kia.k8.foes.say.3')],[0,1,2])},
   {name:'Бригадир «Болгарка»',arch:'Качок',boss:1,say:TX.list([()=>TX.t('kia.k8.foes.say.4'),()=>TX.t('kia.k8.foes.say.5'),()=>TX.t('kia.k8.foes.say.6')],[0,1,2])}],cut:'garage',rw:{xp:5000,gold:1500,item:KIA_BOOTS}},
 {id:'k9',who:'Джаст',get title(){return TX.t('kia.k9.title')},gap:1,get wait(){return TX.t('kia.k9.wait')},
  get intro(){return TX.t('kia.k9.intro')},get btn(){return TX.t('kia.k9.btn')},cut:'citroen',rw:{xp:2000,gold:500}},
];
const KIA_CUT={
 call:()=>[{sfx:TX.t('kia.cut.call.sfx'),t:TX.t('kia.cut.call.t')},
  {emo:'smile',who:'Джаст',t:TX.t('kia.cut.call.t.2')},
  {emo:'question',who:'Ти',t:TX.t('kia.cut.call.t.3')},
  {emo:'smile',who:'Джаст',t:TX.t('kia.cut.call.t.4')}],
 party:()=>[{bg:'kia_gazotron',t:TX.t('kia.cut.party.t')},
  {bg:'kia_kia',sfx:TX.t('kia.cut.party.sfx'),t:TX.t('kia.cut.party.t.2')},
  {emo:'smile',who:'Джаст',t:TX.t('kia.cut.party.t.3')},
  {who:'Палич',t:TX.t('kia.cut.party.t.4')},
  {bg:'kia_kia',t:TX.t('kia.cut.party.t.5')},
  {emo:'shock',who:'Вада',t:TX.t('kia.cut.party.t.6')},
  {emo:'smirk',who:'Джаст',t:TX.t('kia.cut.party.t.7')},
  {bg:'kia_celsius',in:1,t:TX.t('kia.cut.party.t.8')},
  {emo:'smirk',who:'Анатоліч',t:TX.t('kia.cut.party.t.9')},
  {who:'Вада',t:TX.t('kia.cut.party.t.10')},
  {sfx:TX.t('kia.cut.party.sfx.2'),t:TX.t('kia.cut.party.t.11')},
  {emo:'smile',who:'Джаст',t:TX.t('kia.cut.party.t.12')},
  {emo:'smile',who:'Палич',t:TX.t('kia.cut.party.t.13')},
  {t:TX.t('kia.cut.party.t.14')},
  {bg:'kia_gazotron',sfx:TX.t('kia.cut.party.sfx.3'),t:TX.t('kia.cut.party.t.15')}],
 stolen:()=>[{morning:true,sfx:TX.t('kia.cut.stolen.sfx'),t:TX.t('kia.cut.stolen.t')},
  {emo:'shock',who:'Джаст',t:TX.t('kia.cut.stolen.t.2')},
  {emo:'question',who:'Ти',t:TX.t('kia.cut.stolen.t.3')},
  {bg:'kia_gazotron',t:TX.t('kia.cut.stolen.t.4')},
  {emo:'serious',who:'Джаст',t:TX.t('kia.cut.stolen.t.5')},
  {emo:'serious',who:'Ти',t:TX.t('kia.cut.stolen.t.6')}],
 tolikW:()=>[{emo:'smile',bg:'kia_gazotron',who:'Дід Толік',t:TX.t('kia.cut.tolikW.t')},
  {t:TX.t('kia.cut.tolikW.t.2')},
  ...KIA_TAPE()],
 tolikF:()=>[{emo:'shout',bg:'kia_gazotron',who:'Дід Толік',t:TX.t('kia.cut.tolikF.t')},
  ...KIA_TAPE()],
 sto:()=>[{emo:'shock',bg:'kia_sto',in:1,who:'Олексій',t:TX.t('kia.cut.sto.t')},
  {who:'Олексій',t:TX.t('kia.cut.sto.t.2')},
  {who:'Олексій',t:TX.t('kia.cut.sto.t.3')},
  {who:'Олексій',t:TX.t('kia.cut.sto.t.4')}],
 nafta:()=>[{bg:'kia_nafta',sfx:TX.t('kia.cut.nafta.sfx'),t:TX.t('kia.cut.nafta.t')},
  {emo:'shout',who:'Ключник',t:TX.t('kia.cut.nafta.t.2')},
  {emo:'serious',who:'Ти',t:TX.t('kia.cut.nafta.t.3')},
  {emo:'question',who:'Ключник',t:TX.t('kia.cut.nafta.t.4')}],
 police:()=>[{bg:'kia_nafta',sfx:TX.t('kia.cut.police.sfx'),t:TX.t('kia.cut.police.t')},
  {who:'Капітан Гнатюк',t:TX.t('kia.cut.police.t.2')},
  {who:'Капітан Гнатюк',t:TX.t('kia.cut.police.t.3')},
  {emo:'smirk',who:'Капітан Гнатюк',t:TX.t('kia.cut.police.t.4')}],
 deal:()=>[{bg:'kia_nafta',who:'Ключник',t:TX.t('kia.cut.deal.t')},
  {t:TX.t('kia.cut.deal.t.2')},
  {emo:'serious',who:'Ти',t:TX.t('kia.cut.deal.t.3')}],
 garage:()=>[{bg:'kia_zdgar',sfx:TX.t('kia.cut.garage.sfx'),t:TX.t('kia.cut.garage.t')},
  {bg:'kia_kiadead',in:1,t:TX.t('kia.cut.garage.t.2')},
  {emo:'shock',who:'Джаст',t:TX.t('kia.cut.garage.t.3')},
  {t:TX.t('kia.cut.garage.t.4')},
  {emo:'serious',who:'Джаст',t:TX.t('kia.cut.garage.t.5')},
  {t:TX.t('kia.cut.garage.t.6')},
  {emo:'serious',who:'Джаст',t:TX.t('kia.cut.garage.t.7')}],
 citroen:(choice=kiaSt().fl.k7)=>[{sfx:TX.t('kia.cut.citroen.sfx'),t:TX.t('kia.cut.citroen.t')},
  {emo:'smile',who:'Джаст',t:TX.t('kia.cut.citroen.t.2')},
  {emo:'question',who:'Ти',t:TX.t('kia.cut.citroen.t.3')},
  {bg:'kia_c4',t:TX.t('kia.cut.citroen.t.4')},
  {emo:'smile',who:'Джаст',t:TX.t('kia.cut.citroen.t.5')},
  {emo:'smile',who:'Палич',t:TX.t('kia.cut.citroen.t.6')},
  {emo:'shock',who:'Вада',t:TX.t('kia.cut.citroen.t.7')},
  {emo:'smirk',who:'Джаст',t:TX.t('kia.cut.citroen.t.8')},
  choice==='police'?{t:TX.t('kia.cut.citroen.t.9')}
   :{t:TX.t('kia.cut.citroen.t.10')},
  {bg:'kia_celsius',in:1,t:TX.t('kia.cut.citroen.t.11')}]};
const KIA_TAPE=()=>[{bg:'kia_gazotron',in:1,t:TX.t('kia.KIA_TAPE.t')},
  {who:'Дід Толік',t:TX.t('kia.KIA_TAPE.t.2')}];
function kiaOn(){return !!p&&storyDone()&&FLG('horvat')!=='stayed';}
function kiaSt(){return p.kia=p.kia||{s:0,f:0,ch:null,fl:{},d:0};}
const kiaCur=()=>KIA[kiaSt().s]||null;
const kiaDay=()=>Math.floor((p.tm??600)/1440);
const kiaChoice=S=>{const Z=kiaSt();return S.choices&&Z.ch?S.choices.find(c=>c.k===Z.ch)||null:null;};
const kiaFoes=S=>{const c=kiaChoice(S);return c?c.foes||null:S.choices?null:S.foes||null;};
const kiaGapOk=S=>!S.gap||kiaDay()>=(kiaSt().d||0)+S.gap;
// чи можна просунути історію просто зараз (для позначки на вкладці)
function kiaReady(){if(!kiaOn())return false;const S=kiaCur();return !!S&&kiaGapOk(S)&&(!S.loc||S.loc===p.loc)&&(!S.when||S.when===curPeriod());}
function kiaFoe(S){const Z=kiaSt(),D=kiaFoes(S)[Z.f],L=Math.max(25,p.lvl)+(D.boss?4:3);
  const e=makeEnemy(L,false,{name:D.name,arch:D.arch,say:D.say,look:D.look,hpMul:D.boss?2.2:1.5,pts:Math.round(L*(D.boss?1.2:.7))});e.kia=S.id;e.bossIdle=!!D.boss;e.place=S.place;return e;}
function kiaFinish(S,c){const Z=kiaSt();if(c)Z.fl[S.id]=c.k;if(S.after)S.after();if(S.rw)giveRw(S.rw);Z.cq=(c&&c.cut)||S.cut;Z.rw=S.rw?rwText(S.rw):'';Z.s++;Z.f=0;Z.ch=null;Z.d=kiaDay();}
function kiaAfter(F,res){const Z=kiaSt(),S=kiaCur();if(!S||S.id!==F.enemy.kia)return null;
  if(res!=='win'){Z.f=0;return{lost:1};}
  const L=kiaFoes(S);if(Z.f<L.length-1){Z.f++;return{next:L[Z.f].name};}
  kiaFinish(S,kiaChoice(S));return{done:1};}
function kiaPlay(){const Z=kiaSt(),k=Z.cq;delete Z.cq;const f=KIA_CUT[k];if(!f)return;kiaProbe();
  state.scene={cut:'kia',i:0,frames:f(),act:9,lbl:TX.t('kia.kiaPlay.lbl')};if(Z.rw){toast(Z.rw);Z.rw='';}save();}
function kiaAct(a,i){const S=kiaCur();if(!kiaOn()||!S||!kiaGapOk(S))return;
  if(S.loc&&S.loc!==p.loc)return;if(S.when&&S.when!==curPeriod())return;
  if(a==='kch'){const c=S.choices&&S.choices[+i];if(!c||kiaChoice(S))return;if(c.foes){kiaSt().ch=c.k;save();render();}else{kiaFinish(S,c);save();render();}return;}
  if(a==='kfight'){if(kiaFoes(S))startFight(kiaFoe(S));return;}
  if(a==='kgo'&&!kiaFoes(S)&&!S.choices){kiaFinish(S);save();render();}}
function kiaPanel(){if(!kiaOn())return '';kiaProbe();const Z=kiaSt(),S=kiaCur();
  let h=`<div class="panel pop quest" style="margin-top:16px"><div class="lbl">${TX.t('kia.kiaPanel')}${S?TX.t('kia.kiaPanel.2', [Z.s+1,KIA.length]):''}</div>`;
  if(!S)return h+`<p class="say">${TX.t('kia.kiaPanel.3')}</p></div>`;
  const C=kiaChoice(S);
  h+=`<div class="row" style="align-items:flex-start;flex-wrap:nowrap">${portrait(S.who)}<div class="grow"><div class="lbl">${esc(TX.display(S.who))}</div><h3 style="font-size:20px;margin:2px 0 6px">${S.title}</h3><p class="say">${(C&&C.intro)||S.intro}</p></div></div>`;
  if(!kiaGapOk(S))h+=`<div class="row"><span class="muted grow">${S.wait}</span><button class="btn sm" data-act="wait">${TX.t('kia.kiaPanel.4')}</button></div>`;
  else if(S.loc&&S.loc!==p.loc)h+=`<p class="lockmsg">${TX.t('kia.kiaPanel.5')}${DIST[S.loc].n}»: ${S.place}.</p>`;
  else if(S.when&&S.when!==curPeriod())h+=`<div class="row"><span class="muted grow">${S.tclue}</span><button class="btn sm" data-act="wait">${TX.t('kia.kiaPanel.6')}</button></div>`;
  else if(S.choices&&!C)h+=`<div class="chs">${S.choices.map((c,i)=>`<div class="ch"><button class="btn" data-act="kch" data-i="${i}">${c.label}</button></div>`).join('')}</div>`;
  else{const L=kiaFoes(S);
    if(L)h+=`<div class="row"><span class="muted grow">${S.place}${L.length>1?TX.t('kia.kiaPanel.8', [Z.f+1,L.length]):''}</span><button class="btn main" data-act="kfight">${TX.t('kia.kiaPanel.7')} ${esc(L[Z.f].name)}</button></div>`;
    else h+=`<div class="row"><span class="grow"></span><button class="btn main" data-act="kgo">${S.btn||'Далі'}</button></div>`;}
  return h+'</div>';}
function ksHtml(k){if(k.lost)return `<p class="muted" style="font-size:15px">${TX.t('kia.ksHtml')}</p>`;
  if(k.next)return `<p class="pts" style="font-size:15px">${TX.t('kia.ksHtml.2')} ${esc(k.next)}.</p>`;return '';}

TX.items(ITEMS);
