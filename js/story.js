// ---------- Сюжет ----------
const ACTS=TX.list(['',()=>TX.t('story.ACTS'),()=>TX.t('story.ACTS.2'),()=>TX.t('story.ACTS.3'),()=>TX.t('story.ACTS.4'),()=>TX.t('story.ACTS.5'),()=>TX.t('story.ACTS.6'),()=>TX.t('story.ACTS.7'),()=>TX.t('story.ACTS.8')],[1,2,3,4,5,6,7,8]);
const FL=()=>p.q.flags;
const NECRO=TX.list([()=>TX.t('story.NECRO'),()=>TX.t('story.NECRO.2'),()=>TX.t('story.NECRO.3'),()=>TX.t('story.NECRO.4'),()=>TX.t('story.NECRO.5')],[0,1,2,3,4]);
const MYAK=TX.list([()=>TX.t('story.MYAK'),()=>TX.t('story.MYAK.2'),()=>TX.t('story.MYAK.3')],[0,1,2]);
const HORV=TX.list([()=>TX.t('story.HORV'),()=>TX.t('story.HORV.2'),()=>TX.t('story.HORV.3')],[0,1,2]);
const MAIN=[
 {id:'m1',act:1,lvl:1,get title(){return TX.t('main.m1.title')},who:'Бармен Сєрий',
  get intro(){return TX.t('main.m1.intro')},
  goal:{t:'win',n:3},rw:{xp:40,gold:30},get outro(){return TX.t('main.m1.outro')+"«"+TX.t('main.m1.outro.2')+TX.t('main.m1.outro.3')+TX.t('main.m1.outro.4')+"»"+"."}},
 {id:'m2',act:1,lvl:1,get title(){return TX.t('main.m2.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m2.intro')},
  goal:{t:'blocks',n:8},rw:{xp:60,gold:20,potions:2},get outro(){return "«"+TX.t('main.m2.outro')+TX.t('main.m2.outro.2')+"»"+TX.t('main.m2.outro.3')}},
 {id:'m3',act:1,lvl:1,get title(){return TX.t('main.m3.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m3.intro')},
  goal:{t:'level',n:3},rw:{gold:40},get outro(){return "«"+TX.t('main.m3.outro')+"»"+"."}},
 {id:'m4',act:1,lvl:3,get title(){return TX.t('main.m4.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m4.intro')},
  goal:{t:'story'},foe:()=>({name:'Сєрьога',lvl:3,arch:'Гопнік',hpMul:1.4,pts:4,ai:'head'}),
  rw:{xp:120,gold:60,item:U.tesak},get outro(){return TX.t('main.m4.outro')+"«"+TX.t('main.m4.outro.2')+"»"+TX.t('main.m4.outro.3')+"«"+TX.t('main.m4.outro.4')+"»"}},
 {id:'m5',act:2,lvl:4,get title(){return TX.t('main.m5.title')},who:'Едік з Базару',
  get intro(){return TX.t(knownEdik()?'main.m5.returning':'main.m5.intro')},
  goal:{t:'win',n:3,arch:'Мажор'},rw:{xp:150,gold:80},get outro(){return TX.t('main.m5.outro')+"«"+TX.t('main.m5.outro.2')+"»"+"."}},
 {id:'m6',act:2,lvl:5,get title(){return TX.t('main.m6.title')},who:'Едік з Базару',
  get intro(){return TX.t('main.m6.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m6.choices.label')},flag:['shulga','helped'],rw:{gold:150},get hint(){return TX.t('main.m6.choices.hint')},get text(){return TX.t('main.m6.choices.text')}},
   {get label(){return TX.t('main.m6.choices.label.2')},flag:['shulga','reported'],rw:{xp:200,item:U.badge},get hint(){return TX.t('main.m6.choices.hint.2')},get text(){return TX.t('main.m6.choices.text.2')}}]},
 {id:'m6a',act:2,lvl:6,get title(){return TX.t('main.m6a.title')},who:'Едік з Базару',if:f=>f.shulga==='helped',
  get intro(){return TX.t('main.m6a.intro')},
  goal:{t:'win',n:3,at:'bazar'},rw:{xp:180,gold:140},get outro(){return TX.t('main.m6a.outro')+"«"+TX.t('main.m6a.outro.2')+"»"+"."}},
 {id:'m6b',act:2,lvl:5,get title(){return TX.t('main.m6b.title')},who:'Юра',if:f=>f.shulga==='reported',
  get intro(){return TX.t('main.m6b.intro')},
  goal:{t:'story'},foe:()=>({name:'Юра',lvl:5,arch:'Гопнік',hpMul:1.4,pts:5,ai:'smart'}),
  rw:{xp:220,gold:60},get outro(){return TX.t('main.m6b.outro')+"«"+TX.t('main.m6b.outro.2')+"»"+": "+"«"+TX.t('main.m6b.outro.3')+"»"+TX.t('main.m6b.outro.4')+"«"+TX.t('main.m6b.outro.5')+"»"+"."}},
 {id:'m7',act:2,lvl:6,get title(){return TX.t('main.m7.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m7.intro')},
  goal:{t:'story'},foe:()=>({name:'Дімон',lvl:6,arch:'Качок',hpMul:1.5,pts:6,ai:'smart'}),
  rw:{xp:300,gold:120,item:U.amulet},get outro(){return TX.t('main.m7.outro')}},
 {id:'m8',act:2,lvl:6,get title(){return TX.t('main.m8.title')},who:'Бармен Сєрий',
  get intro(){return TX.t('main.m8.intro')},
  goal:{t:'win',n:4,nopot:1},rw:{xp:150,potions:3},get outro(){return "«"+TX.t('main.m8.outro')+"»"+TX.t('main.m8.outro.2')+"«"+TX.t('main.m8.outro.3')+"»"+"."}},
 {id:'m9',act:3,lvl:7,get title(){return TX.t('main.m9.title')},who:'Назарчік з гаражів',
  get intro(){return TX.t('main.m9.intro')},
  goal:{t:'crits',n:10},rw:{xp:250,gold:100},get outro(){return TX.t('main.m9.outro')+"«"+TX.t('main.m9.outro.2')+"»"}},
 {id:'m10',act:3,lvl:8,get title(){return TX.t('main.m10.title')},who:'Назарчік з гаражів',
  get intro(){return TX.t('main.m10.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m10.choices.label')},flag:['mavra','blood'],rw:{stat:{int:2}},get hint(){return TX.t('main.m10.choices.hint')},get text(){return TX.t('main.m10.choices.text')}},
   {get label(){return TX.t('main.m10.choices.label.2')},flag:['mavra','gold'],cost:100,rw:{xp:250},get hint(){return TX.t('main.m10.choices.hint.2')},get text(){return TX.t('main.m10.choices.text.2')}}]},
 {id:'m11',act:3,lvl:9,get title(){return TX.t('main.m11.title')},who:'Назарчік з гаражів',
  get intro(){return TX.t('main.m11.intro')},
  goal:{t:'story'},foe:()=>({name:'Загон',lvl:9,arch:'Айтішнік',hpMul:1.5,pts:5,ai:'random',critB:5}),
  rw:{xp:400,gold:150,item:U.rotdag},get outro(){return TX.t('main.m11.outro')+"«"+TX.t('main.m11.outro.2')+"»"}},
 {id:'m11z',act:3,lvl:10,get title(){return TX.t('main.m11z.title')},who:'Зюзік',
  get intro(){return TX.t('main.m11z.intro')},
  goal:{t:'go',to:'tsshk'},rw:{xp:250},get outro(){return TX.t('main.m11z.outro')}},
 {id:'mGate',act:4,lvl:10,get title(){return TX.t('main.mGate.title')},who:'Миколайович',
  get intro(){return TX.t('main.mGate.intro')},
  goal:{t:'win',n:2,at:'tsshk'},rw:{xp:220,gold:130},get outro(){return TX.t('main.mGate.outro')}},
 {id:'m12',act:4,lvl:10,get title(){return TX.t('main.m12.title')},who:'Дикій',
  get intro(){return TX.t('main.m12.intro')},
  goal:{t:'streak',n:3},rw:{xp:300,item:U.yarBoots},get outro(){return TX.t('main.m12.outro')+"«"+TX.t('main.m12.outro.2')+"»"+"."}},
 {id:'m047',act:4,lvl:11,get title(){return TX.t('main.m047.title')},who:'Миколайович',
  get intro(){return TX.t('main.m047.intro')},
  goal:{t:'story'},foe:()=>({name:'Ромка Амнезія',arch:'Качок',lvl:11,ai:'random',look:{spr:'kachx',filter:'none',k:1}}),
  rw:{xp:350,gold:150},get outro(){return TX.t('main.m047.outro')}},
 {id:'m13',act:4,lvl:11,get title(){return TX.t('main.m13.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m13.intro')},
  goal:{t:'win',n:1,boss:1},rw:{xp:350,gold:250},get outro(){return TX.t('main.m13.outro')}},
 {id:'mDouble',act:4,lvl:12,get title(){return TX.t('main.mDouble.title')},get who(){return edikOut()?'Юра':'Едік'},
  get intro(){return TX.t(p.q.done.includes('odds740')?'main.mDouble.odds':'main.mDouble.intro')},
  goal:{t:'story'},foe:()=>({name:'Двійник',lvl:12,mirror:true,ai:'mirror',look:heroLook()}),
  rw:{xp:400,gold:250},get outro(){return TX.t('main.mDouble.outro')}},
 {id:'m14',act:4,lvl:12,get title(){return TX.t('main.m14.title')},who:'Дикій',
  get intro(){return TX.t('main.m14.intro')},
  goal:{t:'win',n:6,higher:1},rw:{xp:500,gold:150},get outro(){return "«"+TX.t('main.m14.outro')+"»"+"."}},
 {id:'mBasement',act:4,lvl:13,get title(){return TX.t('main.mBasement.title')},who:'Зюзік',
  get intro(){return TX.t('main.mBasement.intro')},
  goal:{t:'go',to:'negry'},rw:{xp:300},get outro(){return TX.t('main.mBasement.outro')}},
 {id:'m15',act:4,lvl:13,get title(){return TX.t('main.m15.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m15.intro')},
  goal:{t:'story'},foe:()=>({name:'Вампір',lvl:13,arch:'Качок',hpMul:1.6,pts:7,ai:'mirror',dodgeB:5}),
  rw:{xp:600,gold:200,item:SETI.guardBoots},get outro(){return TX.t('main.m15.outro')}},
 {id:'m16',act:4,lvl:13,get title(){return TX.t('main.m16.title')},who:'Вампір',
  get intro(){return TX.t('main.m16.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m16.choices.label')},flag:['knight','spared'],rw:{item:U.ratHelm},get hint(){return TX.t('main.m16.choices.hint')},get text(){return TX.t('main.m16.choices.text')}},
   {get label(){return TX.t('main.m16.choices.label.2')},flag:['knight','killed'],rw:{item:U.blackArm,gold:200},get hint(){return TX.t('main.m16.choices.hint.2')},get text(){return TX.t('main.m16.choices.text.2')}}]},
 {id:'m17',act:5,lvl:14,get title(){return TX.t('main.m17.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m17.intro')},
  goal:{t:'win',n:3,flawless:.5},rw:{xp:600,potions:2},get outro(){return TX.t('main.m17.outro')}},
 {id:'m18',act:5,lvl:15,get title(){return TX.t('main.m18.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m18.intro')},
  goal:{t:'blocks',n:30},rw:{xp:600,potions:3},get outro(){return "«"+TX.t('main.m18.outro')+"»"+"."}},
 {id:'m19',act:5,lvl:15,get title(){return TX.t('main.m19.title')},who:'Бармен Сєрий',
  get intro(){return TX.t('main.m19.intro')},
  goal:{t:'level',n:17},rw:{gold:300},get outro(){return TX.t('main.m19.outro')+"«"+TX.t('main.m19.outro.2')+"»"+"."}},
 {id:'m20',act:5,lvl:17,get title(){return TX.t('main.m20.title')},who:'Сергій Блат',
  get intro(){return TX.t('main.m20.intro')},
  goal:{t:'story'},foe:()=>({name:'Безликий',lvl:17,mirror:1,hpMul:1.6,pts:8,ai:'mirror'}),
  rw:{xp:1200,item:U.mask},get outro(){return TX.t('main.m20.outro')+"«"+TX.t('main.m20.outro.2')+"»"+"."}},
 {id:'m20t',act:5,lvl:17,title:'Тоха',who:'Тоха',
  get intro(){return TX.t('main.m20t.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m20t.choices.label')},flag:['toha','with'],rw:{xp:300},get hint(){return TX.t('main.m20t.choices.hint')},get text(){return TX.t('main.m20t.choices.text')}},
   {get label(){return TX.t('main.m20t.choices.label.2')},flag:['toha','home'],rw:{potions:3},get hint(){return TX.t('main.m20t.choices.hint.2')},get text(){return TX.t('main.m20t.choices.text.2')}}]},
 {id:'m21',act:6,lvl:18,get title(){return TX.t('main.m21.title')},who:'Тоха',if:f=>f.toha!=='with',
  get intro(){return TX.t('main.m21.intro')},
  goal:{t:'win',n:8},rw:{xp:900,gold:300},get outro(){return TX.t('main.m21.outro')+"«"+TX.t('main.m21.outro.2')+"»"+"."}},
 {id:'m21w',act:6,lvl:18,get title(){return TX.t('main.m21w.title')},who:'Тоха',if:f=>f.toha==='with',
  get intro(){return TX.t('main.m21w.intro')},
  goal:{t:'win',n:5},rw:{xp:900,gold:300},get outro(){return "«"+TX.t('main.m21w.outro')+"»"+"."}},
 {id:'m22',act:6,lvl:19,get title(){return TX.t('main.m22.title')},who:'Тоха',
  get intro(){return TX.t('main.m22.intro')},
  goal:{t:'story'},foes:()=>{const v=FL().knight==='spared',t=FL().toha==='with';
   const A={name:'Лумич',lvl:19,arch:'Мажор',hpMul:v?1.25:1.15,pts:6,ai:'smart',dodgeB:8,say:[TX.t('main.m22.foes.say'),TX.t('main.m22.foes.say.2'),TX.t('main.m22.foes.say.3')]};
   if(v)return[{...A,ally:'Вампір перехоплює Скевича. Тобі лишається тільки Лумич.'}];
   return[{...A,ally:t?'Тоха бере на себе Скевича, хоч і ледве тримається. Спершу Лумич.':'Спершу виходить Лумич. Скевич стоїть збоку й чекає своєї черги.'},
     {name:'Скевич',lvl:19,arch:'Гопнік',hpMul:t?.85:1.1,pts:6,ai:'smart',dodgeB:5,critB:4,say:[TX.t('main.m22.foes.say.4'),TX.t('main.m22.foes.say.5'),TX.t('main.m22.foes.say.6')],
      ally:t?'Тоха встиг добряче пом’яти Скевича, поки ти бився з Лумичем.':'Скевич виходить слідом за Лумичем, злий за друга.'}];},
  rw:{xp:1000,item:U.twinBelt},get outro(){return TX.t('main.m22.outro')}},
 {id:'m22r',act:6,lvl:19,get title(){return TX.t('main.m22r.title')},who:'Кум',
  get intro(){return TX.t('main.m22r.intro')},
  goal:{t:'story'},foe:()=>({name:'Кум',lvl:19,arch:'Качок',hpMul:1.6,pts:8,ai:'smart',dodgeB:3}),
  rw:{xp:900,gold:300},get outro(){return TX.t('main.m22r.outro')+"«"+TX.t('main.m22r.outro.2')+"»"+TX.t('main.m22r.outro.3')}},
 {id:'m23',act:6,lvl:20,title:'Бос',who:'Бос',
  get intro(){return TX.t('main.m23.intro')},
  goal:{t:'story'},foe:()=>({name:'Бос',lvl:20,arch:'Гопнік',hpMul:2.1,pts:12,ai:'smart',rage:1,dodgeB:FL().shulga==='helped'?5:0,bond:FL().mavra==='blood',
   ally:(FL().shulga==='helped'?'Едік злив Босу твої звички. Він ухиляється краще. ':'')+(FL().mavra==='blood'?'Самогон Назарчіка досі гріє кров: твій шанс криту вищий.':'')}),
  rw:{xp:2000,gold:1000,item:SETI.ashRing},get outro(){return TX.t('main.m23.outro')+"«"+TX.t('main.m23.outro.2')+"»"+TX.t('main.m23.outro.3')}},
 // ---------- Дія 7: Хорват ----------
 {id:'m24',act:7,lvl:20,get title(){return TX.t('main.m24.title')},who:'Бармен Сєрий',
  get intro(){return TX.t('main.m24.intro')},
  goal:{t:'win',n:4,at:'bazar'},rw:{xp:1500,gold:400},
  outro:(flags=FL())=>flags.shulga==='helped'?TX.t('main.m24.outro')+"«"+TX.t('main.m24.outro.2')+"»"+".":TX.t('main.m24.outro.3')+"«"+TX.t('main.m24.outro.4')+"»"+TX.t('main.m24.outro.5')},
 {id:'m25',act:7,lvl:20,get title(){return TX.t('main.m25.title')},who:'Назарчік з гаражів',
  get intro(){return TX.t('main.m25.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m25.choices.label')},if:f=>f.mavra==='blood',flag:['pez','favor'],rw:{xp:800},get hint(){return TX.t('main.m25.choices.hint')},get text(){return TX.t('main.m25.choices.text')}},
   {get label(){return TX.t('main.m25.choices.label.2')},cost:1500,flag:['pez','paid'],rw:{xp:400},get hint(){return TX.t('main.m25.choices.hint.2')},get text(){return TX.t('main.m25.choices.text.2')}},
   {get label(){return TX.t('main.m25.choices.label.3')},flag:['pez','force'],rw:{},get hint(){return TX.t('main.m25.choices.hint.3')},get text(){return TX.t('main.m25.choices.text.3')}}]},
 {id:'m25f',act:7,lvl:20,get title(){return TX.t('main.m25f.title')},who:'Назарчік з гаражів',if:f=>f.pez==='force',
  get intro(){return TX.t('main.m25f.intro')},
  goal:{t:'story'},foe:()=>({name:'Кабан',lvl:20,arch:'Качок',hpMul:1.7,pts:8,ai:null}),
  rw:{xp:1200,gold:200},get outro(){return TX.t('main.m25f.outro')+"«"+TX.t('main.m25f.outro.2')+"»"+TX.t('main.m25f.outro.3')}},
 {id:'m26',act:7,lvl:20,get title(){return TX.t('main.m26.title')},who:'Дикій',
  get intro(){return TX.t('main.m26.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m26.choices.label')},flag:['bulat','accused'],rw:{gold:500},get hint(){return TX.t('main.m26.choices.hint')},get text(){return TX.t('main.m26.choices.text')}},
   {get label(){return TX.t('main.m26.choices.label.2')},flag:['bulat','trusted'],rw:{xp:800},get hint(){return TX.t('main.m26.choices.hint.2')},get text(){return TX.t('main.m26.choices.text.2')}}]},
 {id:'m27h',act:7,lvl:21,get title(){return TX.t('main.m27h.title')},who:'Тоха',if:f=>f.toha!=='with',
  get intro(){return TX.t('main.m27h.intro')},
  goal:{t:'win',n:3,at:'center'},rw:{xp:1500,potions:3},get outro(){return TX.t('main.m27h.outro')+"«"+TX.t('main.m27h.outro.2')+TX.t('main.m27h.outro.3')+"»"+"."}},
 {id:'m27w',act:7,lvl:21,get title(){return TX.t('main.m27w.title')},who:'Тоха',if:f=>f.toha==='with',
  get intro(){return TX.t('main.m27w.intro')},
  goal:{t:'story'},foe:()=>({name:'Міша Форсунка',lvl:21,arch:'Мажор',hpMul:1.6,pts:8,ai:'smart'}),
  rw:{xp:1500,gold:300},get outro(){return TX.t('main.m27w.outro')+"«"+TX.t('main.m27w.outro.2')+TX.t('main.m27w.outro.3')+"»"+TX.t('main.m27w.outro.4')+"«"+TX.t('main.m27w.outro.5')+"»"+"?"}},
 {id:'m28',act:7,lvl:21,get title(){return TX.t('main.m28.title')},who:'Ти',
  get intro(){return TX.t('main.m28.intro')},
  goal:{t:'go',to:'negry'},rw:{xp:1000},get outro(){return TX.t('main.m28.outro')}},
 {id:'m29',act:7,lvl:21,get title(){return TX.t('main.m29.title')},who:'Зюзік',
  get intro(){return TX.t('main.m29.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m29.choices.label')},flag:['horvat','joined'],rw:{gold:2000},get hint(){return TX.t('main.m29.choices.hint')},get text(){return TX.t('main.m29.choices.text')}},
   {get label(){return TX.t('main.m29.choices.label.2')},flag:['horvat','refused'],rw:{xp:1500},get hint(){return TX.t('main.m29.choices.hint.2')},get text(){return TX.t('main.m29.choices.text.2')}}]},
 {id:'m30r',act:7,lvl:21,get title(){return TX.t('main.m30r.title')},who:'Закон',if:f=>f.horvat==='refused',
  get intro(){return TX.t('main.m30r.intro')},
  goal:{t:'story'},foe:()=>({name:'Закон',lvl:21,arch:'Гопнік',hpMul:1.7,pts:9,ai:'smart'}),
  rw:{xp:2000,gold:400},get outro(){return TX.t('main.m30r.outro')+"«"+TX.t('main.m30r.outro.2')+"»"+TX.t('main.m30r.outro.3')}},
 {id:'m30j',act:8,lvl:21,get title(){return TX.t('main.m30j.title')},who:'Зюзік',if:f=>f.horvat==='joined',
  get intro(){return TX.t('main.m30j.intro')},
  goal:{t:'go',to:'rivne'},rw:{xp:1500,gold:500},get outro(){return TX.t('main.m30j.outro')+"«"+TX.t('main.m30j.outro.2')+"»"+TX.t('main.m30j.outro.3')+"«"+TX.t('main.m30j.outro.4')+"»"+"."}},
 {id:'m31r',act:8,lvl:21,get title(){return TX.t('main.m31r.title')},who:'Бармен Сєрий',if:f=>f.horvat==='refused',
  get intro(){return TX.t('main.m31r.intro')},
  goal:{t:'go',to:'rivne'},rw:{xp:1500},get outro(){return TX.t('main.m31r.outro')+"«"+TX.t('main.m31r.outro.2')+"»"+TX.t('main.m31r.outro.3')+"«"+TX.t('main.m31r.outro.4')+"»"+"."}},
 // ---------- Дія 8: Рівне ----------
 {id:'m32',act:8,lvl:21,get title(){return TX.t('main.m32.title')},who:'Джаст',
  intro:()=>FL().horvat==='joined'?TX.t('main.m32.intro'):TX.t('main.m32.intro.2'),
  goal:{t:'win',n:4,at:'rivne'},rw:{xp:2000,gold:500},get outro(){return TX.t('main.m32.outro')+"«"+TX.t('main.m32.outro.2')+"»"+"."}},
 {id:'m33',act:8,lvl:22,get title(){return TX.t('main.m33.title')},who:'Анатоліч',
  get intro(){return TX.t('main.m33.intro')},
  goal:{t:'blocks',n:25,at:'rivne'},rw:{xp:2200},get outro(){return TX.t('main.m33.outro')+"«"+TX.t('main.m33.outro.2')+"»"+TX.t('main.m33.outro.3')+"«"+TX.t('main.m33.outro.4')+"»"+"."}},
 {id:'m34',act:8,lvl:22,get title(){return TX.t('main.m34.title')},who:'Палич',
  get intro(){return TX.t('main.m34.intro')},
  goal:{t:'story'},foe:()=>{const b=FL().bulat==='trusted';return {name:'Льоха Мякіш',lvl:22,arch:'Мажор',hpMul:b?1.35:1.6,pts:9,ai:'smart',dodgeB:5,say:MYAK,ally:b?'Блат приїхав за тобою з Здолбунова: «Казав же, клич». Він тримає Мякішевих хлопців, і Льоха лишається сам.':''};},
  rw:{xp:2500,gold:600},get outro(){return TX.t('main.m34.outro')+"«"+TX.t('main.m34.outro.2')+"»"+TX.t('main.m34.outro.3')}},
 {id:'m35',act:8,lvl:24,get title(){return TX.t('main.m35.title')},who:'Розсіяний Некроз',
  get intro(){return TX.t('main.m35.intro')},
  goal:{t:'story'},foe:()=>{const v=FL().knight==='spared',j=FL().horvat==='joined';return {name:'Розсіяний Некроз',lvl:23,arch:'Гопнік',hpMul:v?1.7:1.95,pts:11,ai:'smart',rage:1,dodgeB:j?5:2,critB:3,say:NECRO,
   ally:(v?'З темряви виходить Вампір: «Я обіцяв бути поруч». Він підрізає Некрозу колесо, і той б’ється вже злий і без розгону. ':'')+(j?'Хорват уже подзвонив Некрозу. Той чекав саме тебе й готовий до твоїх звичок.':'')};},
  rw:{xp:3000,gold:1500,item:SETI.harleyArmor},get outro(){return TX.t('main.m35.outro')+"«"+TX.t('main.m35.outro.2')+"»"+TX.t('main.m35.outro.3')+"«"+TX.t('main.m35.outro.4')+"»"}},
 {id:'m36r',act:8,lvl:25,get title(){return TX.t('main.m36r.title')},who:'Зюзік',if:f=>f.horvat==='refused',
  get intro(){return TX.t('main.m36r.intro')},
  goal:{t:'story'},foe:()=>({name:'Хорват',lvl:24,arch:'Айтішнік',hpMul:2.2,pts:14,ai:'smart',dodgeB:6,critB:6,liar:1,say:HORV,ally:FL().bulat==='trusted'?'Блат стоїть у дверях: «Я його тримаю, шоб не втік через вікно ще раз».':''}),
  rw:{xp:4000,gold:2000,item:SETI.horvatArmor},get outro(){return TX.t('main.m36r.outro')+"«"+TX.t('main.m36r.outro.2')+"»"+TX.t('main.m36r.outro.3')}},
 {id:'m36j',act:8,lvl:24,get title(){return TX.t('main.m36j.title')},who:'Зюзік',if:f=>f.horvat==='joined',
  get intro(){return TX.t('main.m36j.intro')},
  goal:{t:'choice'},choices:[
   {get label(){return TX.t('main.m36j.choices.label')},flag:['horvat','stayed'],rw:{gold:4000,item:SETI.horvatArmor},get hint(){return TX.t('main.m36j.choices.hint')},get text(){return TX.t('main.m36j.choices.text')}},
   {get label(){return TX.t('main.m36j.choices.label.2')},flag:['horvat','betray'],rw:{},get hint(){return TX.t('main.m36j.choices.hint.2')},get text(){return TX.t('main.m36j.choices.text.2')}}]},
 {id:'m37b',act:8,lvl:25,get title(){return TX.t('main.m37b.title')},who:'Зюзік',if:f=>f.horvat==='betray',
  get intro(){return TX.t('main.m37b.intro')},
  goal:{t:'story'},foe:()=>({name:'Хорват',lvl:24,arch:'Айтішнік',hpMul:2.2,pts:14,ai:'smart',dodgeB:6,critB:6,liar:1,say:HORV,ally:FL().bulat==='trusted'?'Блат стоїть у дверях: «Я його тримаю, шоб не втік».':''}),
  rw:{xp:4000,gold:2000,item:SETI.horvatArmor},get outro(){return TX.t('main.m37b.outro')+"«"+TX.t('main.m37b.outro.2')+"»"+TX.t('main.m37b.outro.3')}},
];
const MI=id=>MAIN.findIndex(q=>q.id===id);
const knownEdik=()=>p.q.main>MI('m5')||['s3','odds740'].some(id=>p.q.taken.includes(id)||p.q.done.includes(id));
const afterGucal=()=>!!p&&p.q.main>MI('m23');
const storyDone=()=>!!p&&p.q.main>=MAIN.length;
const qOk=q=>!q.if||q.if(p.q.flags);
function skipMain(){while(MAIN[p.q.main]&&!qOk(MAIN[p.q.main]))p.q.main++;}
function advanceMain(){p.q.main++;skipMain();}
const tx=v=>typeof v==='function'?v():v;
const FLAG_TXT={shulga:{get helped(){return TX.t('story.FLAG_TXT.shulga.helped')},get reported(){return TX.t('story.FLAG_TXT.shulga.reported')}},mavra:{get blood(){return TX.t('story.FLAG_TXT.mavra.blood')},get gold(){return TX.t('story.FLAG_TXT.mavra.gold')}},
  knight:{get spared(){return TX.t('story.FLAG_TXT.knight.spared')},get killed(){return TX.t('story.FLAG_TXT.knight.killed')}},toha:{get with(){return TX.t('story.FLAG_TXT.toha.with')},get home(){return TX.t('story.FLAG_TXT.toha.home')}},pez:{get favor(){return TX.t('story.FLAG_TXT.pez.favor')},get paid(){return TX.t('story.FLAG_TXT.pez.paid')},get force(){return TX.t('story.FLAG_TXT.pez.force')}},
  bulat:{get accused(){return TX.t('story.FLAG_TXT.bulat.accused')},get trusted(){return TX.t('story.FLAG_TXT.bulat.trusted')}},horvat:{get joined(){return TX.t('story.FLAG_TXT.horvat.joined')},get refused(){return TX.t('story.FLAG_TXT.horvat.refused')},get stayed(){return TX.t('story.FLAG_TXT.horvat.stayed')},get betray(){return TX.t('story.FLAG_TXT.horvat.betray')}}};

const SIDE=[
 {id:'s1',lvl:2,get title(){return TX.t('side.s1.title')},who:'Сєрий',loc:'center',get d(){return TX.t('side.s1.d')},goal:{t:'win',n:2,arch:'Качок'},rw:{gold:50}},
 {id:'s2',get who(){return bulatOut()?'Старий боксер':'Блат';},lvl:1,get title(){return TX.t('side.s2.title')},loc:'center',get d(){return TX.t('side.s2.d')},goal:{t:'crits',n:3},rw:{potions:1,xp:30}},
 {id:'odds740',lvl:10,get who(){return edikOut()?'Юра':'Едік'},loc:'bazar',
  get title(){return TX.t('side.odds740.title')},get d(){return TX.t('side.odds740.d')},
  goal:{t:'win',n:1,above:2,nopot:1},rw:{xp:300,gold:500}},
 {id:'bell',lvl:11,who:'Миколайович',loc:'tsshk',
  get title(){return TX.t('side.bell.title')},get d(){return TX.t('side.bell.d')},
  goal:{t:'blocks',n:8,at:'tsshk'},rw:{xp:320,gold:200}},
 {id:'lastTrain',lvl:12,who:'Ромічь',loc:'zdovbytsia',
  get title(){return TX.t('side.lastTrain.title')},get d(){return TX.t('side.lastTrain.d')},
  goal:{t:'win',n:1,fast:7,higher:1,at:'zdovbytsia'},rw:{xp:380,gold:270}},
 {id:'s3',lvl:4,get title(){return TX.t('side.s3.title')},get who(){return edikOut()?'Юра':'Едік';},loc:'bazar',get d(){return edikOut()&&!zhoraBeat()?TX.t('side.s3.d'):edikOut()?TX.t('side.s3.d.2'):TX.t('side.s3.d.3');},goal:{t:'win',n:2,higher:1},rw:{gold:120,item:SETI.wolfHood}},
 {id:'s4',lvl:4,get title(){return TX.t('side.s4.title')},who:'Сєрий',loc:'center',get d(){return TX.t('side.s4.d')},goal:{t:'gear',n:5},rw:{xp:150}},
 {id:'s5',lvl:7,get title(){return TX.t('side.s5.title')},who:'Назарчік',loc:'posyolok',get d(){return TX.t('side.s5.d')},goal:{t:'win',n:3,nopot:1},rw:{potions:3}},
 {id:'s6',lvl:10,get title(){return TX.t('side.s6.title')},who:'Дикій',loc:'negry',get d(){return TX.t('side.s6.d')},goal:{t:'streak',n:4},rw:{gold:200}},
 {id:'s7',get who(){return bulatOut()?'Старий боксер':'Блат';},lvl:10,get title(){return TX.t('side.s7.title')},loc:'center',get d(){return TX.t('side.s7.d')},goal:{t:'win',n:3,arch:'Качок',higher:1,at:'tsshk'},rw:{gold:300,xp:200,item:SETI.guardHelm}},
 {id:'s8',lvl:11,get title(){return TX.t('side.s8.title')},who:'Дикій',loc:'negry',get d(){return TX.t('side.s8.d')},goal:{t:'win',n:3,fast:5},rw:{xp:450,item:SETI.moonRing}},
 {id:'s9',lvl:14,get title(){return TX.t('side.s9.title')},who:'Дикій',loc:'negry',get d(){return TX.t('side.s9.d')},goal:{t:'win',n:3,boss:1},rw:{gold:500}},
 {id:'s10',get who(){return bulatOut()?'Старий боксер':'Блат';},lvl:15,get title(){return TX.t('side.s10.title')},loc:'center',get d(){return TX.t('side.s10.d')},goal:{t:'win',n:2,flawless:.25},rw:{xp:800,potions:2}},
 {id:'s11',lvl:18,get title(){return TX.t('side.s11.title')},who:'Сєрий',loc:'center',get d(){return TX.t('side.s11.d')},goal:{t:'win',n:10},rw:{gold:800,item:SETI.ashCrown}},
 {id:'s12',lvl:18,get title(){return TX.t('side.s12.title')},who:'Назарчік',loc:'posyolok',get d(){return TX.t('side.s12.d')},goal:{t:'crits',n:60},rw:{xp:1500,item:SETI.ashBoots}},
 // районні завдання
 {id:'c1',lvl:2,get title(){return TX.t('side.c1.title')},who:'Ірина',loc:'center',get d(){return TX.t('side.c1.d')},goal:{t:'fetch',k:'trava'},rw:{xp:60,potions:2}},
 {id:'c2',lvl:5,get title(){return TX.t('side.c2.title')},who:'Сєрий',loc:'center',get d(){return TX.t('side.c2.d')},goal:{t:'win',n:3,at:'bazar'},rw:{xp:80,gold:120}},
 {id:'b1',lvl:1,get title(){return TX.t('side.b1.title')},who:'Людка',loc:'bazar',get d(){return TX.t('side.b1.d')},goal:{t:'visit',to:'posyolok'},rw:{xp:40,gold:40}},
 {id:'b2',lvl:4,get title(){return TX.t('side.b2.title')},who:'Тамара',loc:'bazar',get d(){return TX.t('side.b2.d')},goal:{t:'fetch',k:'ryba'},rw:{xp:80,gold:90,potions:1}},
 {id:'p1',lvl:2,get title(){return TX.t('side.p1.title')},who:'Вадя',loc:'posyolok',get d(){return TX.t('side.p1.d')},goal:{t:'win',n:3,arch:'Гопнік',at:'posyolok'},rw:{xp:50,gold:70}},
 {id:'p2',lvl:6,get title(){return TX.t('side.p2.title')},who:'Вадя',loc:'posyolok',get d(){return TX.t('side.p2.d')},goal:{t:'fetch',k:'zapchast'},rw:{xp:200,gold:120}},
 {id:'p3',lvl:10,get title(){return TX.t('side.p3.title')},who:'Алла',loc:'posyolok',get d(){return TX.t('side.p3.d')},goal:{t:'visit',to:'negry'},rw:{xp:300,potions:3}},
 {id:'g1',lvl:4,get title(){return TX.t('side.g1.title')},who:'Захар',loc:'bogdashiv',get d(){return TX.t('side.g1.d')},goal:{t:'win',n:3,at:'bogdashiv'},rw:{xp:100,gold:120}},
 {id:'g2',lvl:5,get title(){return TX.t('side.g2.title')},who:'Захар',loc:'bogdashiv',get d(){return TX.t('side.g2.d')},goal:{t:'fetch',k:'bleshnia'},rw:{xp:150,potions:2}},
 {id:'g3',lvl:8,get title(){return TX.t('side.g3.title')},who:'Захар',loc:'bogdashiv',get d(){return TX.t('side.g3.d')},goal:{t:'blocks',n:15,at:'bogdashiv'},rw:{gold:180,xp:120}},
 {id:'t1',lvl:7,get title(){return TX.t('side.t1.title')},who:'Миколайович',loc:'tsshk',get d(){return TX.t('side.t1.d')},goal:{t:'win',n:4,higher:1,at:'tsshk'},rw:{xp:150,gold:200}},
 {id:'t2',lvl:8,get title(){return TX.t('side.t2.title')},who:'Миколайович',loc:'tsshk',get d(){return TX.t('side.t2.d')},goal:{t:'visit',to:'zdovbytsia'},rw:{xp:200,gold:150}},
 {id:'t3',lvl:9,get title(){return TX.t('side.t3.title')},who:'Миколайович',loc:'tsshk',get d(){return TX.t('side.t3.d')},goal:{t:'fetch',k:'chebureky'},rw:{xp:250,potions:2}},
 {id:'z1',lvl:6,get title(){return TX.t('side.z1.title')},who:'Свєтка',loc:'zdovbytsia',get d(){return TX.t('side.z1.d')},goal:{t:'win',n:3,arch:'Качок',at:'zdovbytsia'},rw:{xp:100,gold:150}},
 {id:'z2',lvl:7,get title(){return TX.t('side.z2.title')},who:'Ромічь',loc:'zdovbytsia',get d(){return TX.t('side.z2.d')},goal:{t:'visit',to:'posyolok'},rw:{xp:150,gold:160}},
 {id:'z3',lvl:11,get title(){return TX.t('side.z3.title')},who:'Ромічь',loc:'zdovbytsia',get d(){return TX.t('side.z3.d')},goal:{t:'win',n:3,at:'negry'},rw:{xp:300,gold:300}},
 {id:'n1',lvl:10,get title(){return TX.t('side.n1.title')},who:'Зюзік',get loc(){return zyuzOut()&&!sideLive('n1')?'_':'negry';},get d(){return TX.t('side.n1.d')},goal:{t:'fetch',k:'fleshka'},rw:{xp:350,gold:200,item:SETI.hackerHood}},
 {id:'n3',lvl:20,get title(){return TX.t('side.n3.title')},who:'Дикій',loc:'negry',get d(){return TX.t('side.n3.d')},goal:{t:'win',n:5,boss:1,at:'negry'},rw:{xp:2000,gold:800,item:SETI.crownRing}},
 {id:'n2',lvl:12,get title(){return TX.t('side.n2.title')},who:'Зюзік',get loc(){return zyuzOut()&&!sideLive('n2')?'_':'negry';},get d(){return TX.t('side.n2.d')},goal:{t:'crits',n:15,at:'negry'},rw:{xp:200,gold:350,item:SETI.hackerRing}},
 {id:'c3',lvl:3,get title(){return TX.t('side.c3.title')},who:'Тарас',loc:'center',get d(){return TX.t('side.c3.d')},goal:{t:'visit',to:'posyolok'},rw:{xp:90,gold:30,item:NPCI.paper}},
 {id:'c4',lvl:20,get title(){return TX.t('side.c4.title')},who:'Тарас',loc:'center',get d(){return TX.t('side.c4.d')},goal:{t:'visit',to:'rivne'},rw:{xp:1500,gold:400,item:NPCI.np}},
 {id:'p4',lvl:8,get title(){return TX.t('side.p4.title')},who:'Вєталь',loc:'posyolok',get d(){return TX.t('side.p4.d')},goal:{t:'win',n:3,arch:'Мажор',at:'posyolok'},rw:{xp:250,gold:20,item:NPCI.romich}},
 {id:'p5',lvl:20,get title(){return TX.t('side.p5.title')},who:'Вєталь',loc:'posyolok',get d(){return TX.t('side.p5.d')},goal:{t:'visit',to:'center'},rw:{xp:1200,potions:5}},
 {id:'d1',lvl:6,get title(){return TX.t('side.d1.title')},who:'Вада',loc:'posyolok',get d(){return TX.t('side.d1.d')},goal:{t:'win',n:5,nopot:1,at:'posyolok'},rw:{xp:300,gold:120,item:NPCI.debKnux}},
 {id:'d2',lvl:14,get title(){return TX.t('side.d2.title')},who:'Вада',loc:'posyolok',get d(){return TX.t('side.d2.d')},goal:{t:'win',n:3,boss:1,higher:1,at:'posyolok'},rw:{xp:1200,gold:400,item:NPCI.debJacket}},
 {id:'a2',lvl:21,get title(){return TX.t('side.a2.title')},who:'Джаст',get loc(){return rivneCold()&&!sideLive('a2')?'_':'rivne';},get d(){return p&&p.q&&p.q.a2step?`${TX.t('side.a2.d')} ${edikOut()?TX.t('side.a2.d.3'):'Едік'} ${TX.t('side.a2.d.2')}`:TX.t('side.a2.d.4');},get goal(){return{t:'fetch',k:p&&p.q&&p.q.a2step?'bassiba':'basswar'};},rw:{xp:1500,gold:300,item:NPCI.sashaBelt}},
 {id:'z4',lvl:9,get title(){return TX.t('side.z4.title')},who:'Ромічь',loc:'zdovbytsia',get d(){return TX.t('side.z4.d')},goal:{t:'blocks',n:20,at:'zdovbytsia'},rw:{xp:300,gold:150,item:SETI.kachBoots}},
 {id:'r1',lvl:20,get title(){return TX.t('side.r1.title')},who:'Джаст',get loc(){return rivneCold()&&!sideLive('r1')?'_':'rivne';},get d(){return TX.t('side.r1.d')},goal:{t:'win',n:3,higher:1,at:'rivne'},rw:{xp:1500,gold:400,item:SETI.rivneHelm}},
 {id:'r2',lvl:21,get title(){return TX.t('side.r2.title')},who:'Анатоліч',get loc(){return rivneCold()&&!sideLive('r2')?'_':'rivne';},get d(){return TX.t('side.r2.d')},goal:{t:'crits',n:25,at:'rivne'},rw:{xp:1800,item:SETI.rivneRing}},
 {id:'r3',lvl:21,get title(){return TX.t('side.r3.title')},who:'Палич',get loc(){return rivneCold()&&!sideLive('r3')?'_':'rivne';},get d(){return TX.t('side.r3.d')},goal:{t:'visit',to:'tsshk'},rw:{xp:1200,gold:300,item:SETI.rivneBoots}},
 {id:'r4',lvl:22,get title(){return TX.t('side.r4.title')},who:'Джаст',get loc(){return rivneCold()&&!sideLive('r4')?'_':'rivne';},get d(){return TX.t('side.r4.d')},goal:{t:'win',n:5,fast:9,at:'rivne'},rw:{xp:2500,gold:600,item:SETI.rivneBelt}},
];

const NAMES=TX.list([()=>TX.t('story.NAMES'),()=>TX.t('story.NAMES.2'),()=>TX.t('story.NAMES.3'),()=>TX.t('story.NAMES.4'),()=>TX.t('story.NAMES.5'),()=>TX.t('story.NAMES.6'),()=>TX.t('story.NAMES.7'),()=>TX.t('story.NAMES.8'),()=>TX.t('story.NAMES.9'),()=>TX.t('story.NAMES.10'),()=>TX.t('story.NAMES.11'),()=>TX.t('story.NAMES.12'),()=>TX.t('story.NAMES.13'),()=>TX.t('story.NAMES.14'),()=>TX.t('story.NAMES.15'),()=>TX.t('story.NAMES.16'),()=>TX.t('story.NAMES.17'),()=>TX.t('story.NAMES.18'),()=>TX.t('story.NAMES.19'),()=>TX.t('story.NAMES.20'),()=>TX.t('story.NAMES.21'),()=>TX.t('story.NAMES.22'),()=>TX.t('story.NAMES.23'),()=>TX.t('story.NAMES.24'),()=>TX.t('story.NAMES.25'),()=>TX.t('story.NAMES.26'),()=>TX.t('story.NAMES.27'),()=>TX.t('story.NAMES.28'),()=>TX.t('story.NAMES.29'),()=>TX.t('story.NAMES.30'),()=>TX.t('story.NAMES.31'),()=>TX.t('story.NAMES.32'),()=>TX.t('story.NAMES.33'),()=>TX.t('story.NAMES.34'),()=>TX.t('story.NAMES.35'),'Едік',()=>TX.t('story.NAMES.36'),()=>TX.t('story.NAMES.37'),()=>TX.t('story.NAMES.38'),()=>TX.t('story.NAMES.39'),()=>TX.t('story.NAMES.40'),()=>TX.t('story.NAMES.41'),()=>TX.t('story.NAMES.42'),()=>TX.t('story.NAMES.43'),()=>TX.t('story.NAMES.44'),()=>TX.t('story.NAMES.45'),()=>TX.t('story.NAMES.46'),()=>TX.t('story.NAMES.47'),()=>TX.t('story.NAMES.48'),()=>TX.t('story.NAMES.49'),()=>TX.t('story.NAMES.50'),()=>TX.t('story.NAMES.51'),()=>TX.t('story.NAMES.52'),()=>TX.t('story.NAMES.53'),()=>TX.t('story.NAMES.54')],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54]);
const FNAMES=TX.list([()=>TX.t('story.FNAMES'),()=>TX.t('story.FNAMES.2'),()=>TX.t('story.FNAMES.3'),()=>TX.t('story.FNAMES.4'),()=>TX.t('story.FNAMES.5'),()=>TX.t('story.FNAMES.6'),()=>TX.t('story.FNAMES.7'),()=>TX.t('story.FNAMES.8'),()=>TX.t('story.FNAMES.9'),()=>TX.t('story.FNAMES.10'),()=>TX.t('story.FNAMES.11'),()=>TX.t('story.FNAMES.12'),()=>TX.t('story.FNAMES.13'),()=>TX.t('story.FNAMES.14'),()=>TX.t('story.FNAMES.15'),()=>TX.t('story.FNAMES.16'),()=>TX.t('story.FNAMES.17'),()=>TX.t('story.FNAMES.18'),()=>TX.t('story.FNAMES.19'),()=>TX.t('story.FNAMES.20'),()=>TX.t('story.FNAMES.21'),()=>TX.t('story.FNAMES.22'),()=>TX.t('story.FNAMES.23'),()=>TX.t('story.FNAMES.24'),()=>TX.t('story.FNAMES.25'),()=>TX.t('story.FNAMES.26'),()=>TX.t('story.FNAMES.27'),()=>TX.t('story.FNAMES.28'),()=>TX.t('story.FNAMES.29'),()=>TX.t('story.FNAMES.30'),()=>TX.t('story.FNAMES.31'),()=>TX.t('story.FNAMES.32')],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]);
const FNICKS=TX.list([()=>TX.t('story.FNICKS'),()=>TX.t('story.FNICKS.2'),()=>TX.t('story.FNICKS.3'),()=>TX.t('story.FNICKS.4'),()=>TX.t('story.FNICKS.5'),()=>TX.t('story.FNICKS.6'),()=>TX.t('story.FNICKS.7'),()=>TX.t('story.FNICKS.8'),()=>TX.t('story.FNICKS.9'),()=>TX.t('story.FNICKS.10'),()=>TX.t('story.FNICKS.11'),()=>TX.t('story.FNICKS.12'),()=>TX.t('story.FNICKS.13'),()=>TX.t('story.FNICKS.14'),()=>TX.t('story.FNICKS.15'),()=>TX.t('story.FNICKS.16'),()=>TX.t('story.FNICKS.17'),()=>TX.t('story.FNICKS.18'),()=>TX.t('story.FNICKS.19'),()=>TX.t('story.FNICKS.20'),()=>TX.t('story.FNICKS.21'),()=>TX.t('story.FNICKS.22'),()=>TX.t('story.FNICKS.23'),()=>TX.t('story.FNICKS.24'),()=>TX.t('story.FNICKS.25'),()=>TX.t('story.FNICKS.26')],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]);
const NICKS=TX.list([()=>TX.t('story.NICKS'),()=>TX.t('story.NICKS.2'),()=>TX.t('story.NICKS.3'),()=>TX.t('story.NICKS.4'),()=>TX.t('story.NICKS.5'),()=>TX.t('story.NICKS.6'),()=>TX.t('story.NICKS.7'),()=>TX.t('story.NICKS.8'),()=>TX.t('story.NICKS.9'),()=>TX.t('story.NICKS.10'),()=>TX.t('story.NICKS.11'),()=>TX.t('story.NICKS.12'),()=>TX.t('story.NICKS.13'),()=>TX.t('story.NICKS.14'),()=>TX.t('story.NICKS.15'),()=>TX.t('story.NICKS.16'),()=>TX.t('story.NICKS.17'),()=>TX.t('story.NICKS.18'),()=>TX.t('story.NICKS.19'),()=>TX.t('story.NICKS.20'),()=>TX.t('story.NICKS.21'),()=>TX.t('story.NICKS.22'),()=>TX.t('story.NICKS.23'),()=>TX.t('story.NICKS.24'),()=>TX.t('story.NICKS.25'),()=>TX.t('story.NICKS.26'),()=>TX.t('story.NICKS.27'),()=>TX.t('story.NICKS.28'),()=>TX.t('story.NICKS.29'),()=>TX.t('story.NICKS.30'),()=>TX.t('story.NICKS.31'),()=>TX.t('story.NICKS.32'),()=>TX.t('story.NICKS.33'),()=>TX.t('story.NICKS.34'),()=>TX.t('story.NICKS.35'),()=>TX.t('story.NICKS.36'),()=>TX.t('story.NICKS.37'),()=>TX.t('story.NICKS.38'),()=>TX.t('story.NICKS.39'),()=>TX.t('story.NICKS.40'),()=>TX.t('story.NICKS.41'),()=>TX.t('story.NICKS.42'),()=>TX.t('story.NICKS.43'),()=>TX.t('story.NICKS.44'),()=>TX.t('story.NICKS.45'),()=>TX.t('story.NICKS.46'),()=>TX.t('story.NICKS.47'),()=>TX.t('story.NICKS.48'),()=>TX.t('story.NICKS.49'),()=>TX.t('story.NICKS.50'),()=>TX.t('story.NICKS.51'),()=>TX.t('story.NICKS.52'),()=>TX.t('story.NICKS.53'),()=>TX.t('story.NICKS.54'),()=>TX.t('story.NICKS.55'),()=>TX.t('story.NICKS.56')],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55]);
const SURN=TX.list([()=>TX.t('story.SURN'),()=>TX.t('story.SURN.2'),()=>TX.t('story.SURN.3'),()=>TX.t('story.SURN.4'),()=>TX.t('story.SURN.5'),()=>TX.t('story.SURN.6'),()=>TX.t('story.SURN.7'),()=>TX.t('story.SURN.8'),()=>TX.t('story.SURN.9'),()=>TX.t('story.SURN.10'),()=>TX.t('story.SURN.11'),()=>TX.t('story.SURN.12'),()=>TX.t('story.SURN.13'),()=>TX.t('story.SURN.14'),()=>TX.t('story.SURN.15'),()=>TX.t('story.SURN.16'),()=>TX.t('story.SURN.17'),()=>TX.t('story.SURN.18'),()=>TX.t('story.SURN.19'),()=>TX.t('story.SURN.20'),()=>TX.t('story.SURN.21'),()=>TX.t('story.SURN.22'),()=>TX.t('story.SURN.23'),()=>TX.t('story.SURN.24'),()=>TX.t('story.SURN.25'),()=>TX.t('story.SURN.26'),()=>TX.t('story.SURN.27'),()=>TX.t('story.SURN.28'),()=>TX.t('story.SURN.29'),()=>TX.t('story.SURN.30'),()=>TX.t('story.SURN.31'),()=>TX.t('story.SURN.32'),()=>TX.t('story.SURN.33'),()=>TX.t('story.SURN.34'),()=>TX.t('story.SURN.35'),()=>TX.t('story.SURN.36'),()=>TX.t('story.SURN.37'),()=>TX.t('story.SURN.38'),()=>TX.t('story.SURN.39'),()=>TX.t('story.SURN.40'),()=>TX.t('story.SURN.41'),()=>TX.t('story.SURN.42'),()=>TX.t('story.SURN.43'),()=>TX.t('story.SURN.44'),()=>TX.t('story.SURN.45'),()=>TX.t('story.SURN.46'),()=>TX.t('story.SURN.47'),()=>TX.t('story.SURN.48'),()=>TX.t('story.SURN.49'),()=>TX.t('story.SURN.50'),()=>TX.t('story.SURN.51'),()=>TX.t('story.SURN.52'),()=>TX.t('story.SURN.53'),()=>TX.t('story.SURN.54'),()=>TX.t('story.SURN.55'),()=>TX.t('story.SURN.56'),()=>TX.t('story.SURN.57'),()=>TX.t('story.SURN.58'),()=>TX.t('story.SURN.59'),()=>TX.t('story.SURN.60')],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59]);
const RECENT_N=[];
const FIXED_N=['Юра Карась'];
function freshName(fem){if(!fem&&Math.random()<.06){const f=pick(FIXED_N);if(!RECENT_N.includes(f)){RECENT_N.push(f);if(RECENT_N.length>40)RECENT_N.shift();return f;}}
  const fr=a=>{for(let i=0;i<30;i++){const x=pick(a);if(!RECENT_P.includes(x))return x;}return pick(a);};
  const r=Math.random(),N=fem?FNAMES:NAMES,K=fem?FNICKS:NICKS;
  const parts=r<.1?[fr(K)]:r<.55?[fr(N),fr(K)]:[fr(N),fr(SURN)];
  parts.forEach(x=>{RECENT_P.push(x);if(RECENT_P.length>24)RECENT_P.shift();});
  const n=parts.join(' ');RECENT_N.push(n);if(RECENT_N.length>40)RECENT_N.shift();return n;}
const RECENT_P=[];
function bossName(){const fr=a=>{for(let i=0;i<30;i++){const x=pick(a);if(!RECENT_P.includes(x))return x;}return pick(a);};const a=fr(NAMES),b=fr(BOSSES);RECENT_P.push(a,b);while(RECENT_P.length>24)RECENT_P.shift();return a+' '+b;}
const ARCH={
  'Гопнік':{str:3,agi:1,int:1,end:2},
  'Мажор':{str:1,agi:3,int:1,end:1.2},
  'Айтішнік':{str:2,agi:.5,int:3,end:1},
  'Качок':{str:1.6,agi:1,int:1,end:3},
};
const PERK={
  'Гопнік':{get n(){return TX.t('story.PERK.Гопнік.n')},get d(){return TX.t('story.PERK.Гопнік.d')}},
  'Качок':{get n(){return TX.t('story.PERK.Качок.n')},get d(){return TX.t('story.PERK.Качок.d')}},
  'Мажор':{get n(){return TX.t('story.PERK.Мажор.n')},get d(){return TX.t('story.PERK.Мажор.d')}},
  'Айтішнік':{get n(){return TX.t('story.PERK.Айтішнік.n')},get d(){return TX.t('story.PERK.Айтішнік.d')}},
};
const PERK_P={
  'Гопнік':{get n(){return TX.t('story.PERK_P.Гопнік.n')},get d(){return TX.t('story.PERK_P.Гопнік.d')}},
  'Качок':{get n(){return TX.t('story.PERK_P.Качок.n')},get d(){return TX.t('story.PERK_P.Качок.d')}},
  'Мажор':{get n(){return TX.t('story.PERK_P.Мажор.n')},get d(){return TX.t('story.PERK_P.Мажор.d')}},
  'Айтішнік':{get n(){return TX.t('story.PERK_P.Айтішнік.n')},get d(){return TX.t('story.PERK_P.Айтішнік.d')}},
};
const CLS_SAY={get 'Гопнік'(){return TX.t('story.CLS_SAY.Гопнік')},get 'Качок'(){return TX.t('story.CLS_SAY.Качок')},
  get 'Мажор'(){return TX.t('story.CLS_SAY.Мажор')},get 'Айтішнік'(){return TX.t('story.CLS_SAY.Айтішнік')}};
const CLS_F={'Гопнік':'Пацанка','Мажор':'Мажорка','Айтішнік':'Айтішниця','Качок':'Фітоняшка'};
const clsN=(c,fem)=>fem&&CLS_F[c]||c;
const clsPick=(sel,act,fem)=>`<div class="clsgrid">${Object.keys(PERK_P).map(k=>`<button class="clsb ${sel===k?'on':''}" data-act="${act}" data-k="${k}"><span class="clsh">${sprBox({spr:fem&&FEM_SPR[k]||ARCH_SPR[k],filter:'none'},56)}<span><b>${clsN(k,fem)}</b><small>«${PERK_P[k].n}»</small></span></span><span class="clsd">${PERK_P[k].d}</span><span class="clsd muted"><i>${CLS_SAY[k]}</i></span></button>`).join('')}</div>`;
function viewClassModal(){return `<div class="modal" role="dialog" aria-label="Вибір класу"><div class="panel" style="max-width:640px;width:100%;display:flex;flex-direction:column;gap:12px;max-height:100%;overflow:auto">
  <div class="lbl">${TX.t('story.viewClassModal')}</div><h2>${TX.t('story.viewClassModal.2')}</h2>
  <p class="muted" style="margin:0">${TX.t('story.viewClassModal.3')}</p>
  ${clsPick(null,'pcls',p.fem)}</div></div>`;}
const clsOf=e=>e.cls||(PERK[e.arch]?e.arch:null);
const BOSSES=TX.list([()=>TX.t('story.BOSSES'),()=>TX.t('story.BOSSES.2'),()=>TX.t('story.BOSSES.3'),()=>TX.t('story.BOSSES.4'),()=>TX.t('story.BOSSES.5'),()=>TX.t('story.BOSSES.6'),()=>TX.t('story.BOSSES.7'),()=>TX.t('story.BOSSES.8'),()=>TX.t('story.BOSSES.9'),()=>TX.t('story.BOSSES.10'),()=>TX.t('story.BOSSES.11'),()=>TX.t('story.BOSSES.12'),()=>TX.t('story.BOSSES.13')],[0,1,2,3,4,5,6,7,8,9,10,11,12]);
const VERBS=TX.list([()=>TX.t('story.VERBS'),()=>TX.t('story.VERBS.2'),()=>TX.t('story.VERBS.3'),()=>TX.t('story.VERBS.4'),()=>TX.t('story.VERBS.5'),()=>TX.t('story.VERBS.6')],[0,1,2,3,4,5]);

const SCENES={
  1:[{who:'Бармен Сєрий',get t(){return TX.t('scene.1.t')}},
     {who:'Тоха',get t(){return TX.t('scene.1.t.2')}},
     {who:'Сергій Блат',get t(){return TX.t('scene.1.t.3')}}],
  2:[{who:'Едік з Базару',get t(){return TX.t('scene.2.t')}},
     {who:'Сергій Блат',get t(){return TX.t('scene.2.t.2')}}],
  3:[{who:'Назарчік з гаражів',get t(){return TX.t('scene.3.t')}},
     {who:'Назарчік з гаражів',get t(){return TX.t('scene.3.t.2')}}],
  4:[{who:'Дикій',get t(){return TX.t('scene.4.t')}},
     {who:'Вампір',get t(){return TX.t('scene.4.t.2')}}],
  5:[{who:'Сергій Блат',get t(){return TX.t('scene.5.t')}},
     {who:'Бос',get t(){return TX.t('scene.5.t.2')}}],
  6:[{who:'Тоха',get t(){return TX.t('scene.6.t')}},
     {who:'Тоха',get t(){return TX.t('scene.6.t.2')}}],
  7:[{who:'Бос',get t(){return TX.t('scene.7.t')}},
     {who:'Бармен Сєрий',get t(){return TX.t('scene.7.t.2')}}],
  8:[{who:'Джаст',get t(){return TX.t('scene.8.t')}},
     {who:'Анатоліч',get t(){return TX.t('scene.8.t.2')}},
     {who:'Розсіяний Некроз',get t(){return TX.t('scene.8.t.3')}}],
  get 9(){return comicEpilogue(bulatOut());},
};
function comicEpilogue(absent){return [{who:'Бармен Сєрий',t:TX.t('story.comicEpilogue.t')},
     absent?{who:'Старий боксер',t:TX.t('story.comicEpilogue.t.2')}:{who:'Сергій Блат',t:TX.t('story.comicEpilogue.t.3')}];}
function sceneAct(){const m=curMain();return m?m.act:9;}
const scFr=sc=>sc.frames||SCENES[sc.act];
const CUTS={
  m7:()=>[{bg:'bazar',t:TX.t('cut.m7.t')},
    {who:'Тоха',t:TX.t('cut.m7.t.2')},
    {who:'Ти',emo:'serious',shot:'close',t:TX.t('cut.m7.t.3')}],
  m20:()=>[{bg:'tsshk',in:1,sfx:TX.t('cut.m20.sfx'),t:TX.t('cut.m20.t')},
    {who:'Тоха',t:TX.t('cut.m20.t.2')},
    {who:'Ти',t:TX.t('cut.m20.t.3')}],
  m23:()=>[{bg:'baraky',in:1,sfx:TX.t('cut.m23.sfx'),t:TX.t('cut.m23.t')},
    {who:'Бос',t:TX.t('cut.m23.t.2')},
    {who:'Ти',t:TX.t('cut.m23.t.3')},
    {who:'Бос',sfx:'!!!',t:TX.t('cut.m23.t.4')}],
  m28:()=>[{bg:'rail',sfx:TX.t('cut.m28.sfx'),t:TX.t('cut.m28.t')},
    {bg:'rail',in:1,t:TX.t('cut.m28.t.2')},
    {who:'Зюзік',t:TX.t('cut.m28.t.3')}],
  m29:(flags=FL())=>flags.horvat==='joined'?[{bg:'rail',in:1,who:'Зюзік',t:TX.t('cut.m29.t')},
      {t:TX.t('cut.m29.t.2')}]
    :[{bg:'rail',in:1,sfx:TX.t('cut.m29.sfx'),t:TX.t('cut.m29.t.3')},
      {who:'Зюзік',t:TX.t('cut.m29.t.4')}],
  m35:()=>[{bg:'lake',sfx:TX.t('cut.m35.sfx'),t:TX.t('cut.m35.t')},
    {who:'Розсіяний Некроз',t:TX.t('cut.m35.t.2')},
    {who:'Джаст',t:TX.t('cut.m35.t.3')}]};
function endingCut(f=p.q.flags){const boss=f.horvat==='stayed',a=[{bg:'pereizd',t:TX.t('story.endingCut.t')}];
  if(boss)a.push({who:'Зюзік',t:TX.t('story.endingCut.t.2')},{t:TX.t('story.endingCut.t.3')});
  else a.push({who:'Бармен Сєрий',t:TX.t('story.endingCut.t.4')});
  a.push(f.toha==='with'?{who:'Тоха',t:TX.t('story.endingCut.t.5')}
    :{who:'Тоха',t:TX.t('story.endingCut.t.6')});
  if(f.bulat==='trusted')a.push({who:'Сергій Блат',t:TX.t('story.endingCut.t.7')});
  else if(f.bulat==='accused')a.push({t:TX.t('story.endingCut.t.8')});
  if(f.knight==='spared')a.push({who:'Вампір',t:TX.t('story.endingCut.t.9')});
  if(!boss)a.push({who:'Джаст',t:TX.t('story.endingCut.t.10')});
  else a.push({t:TX.t('story.endingCut.t.11')});
  a.push({t:TX.t('story.endingCut.t.12')},{end:1});return a;}
// Пряма мова: розбити текст на оповідь ['n',…] і репліки ['s',…]; null, якщо реплік нема
function dlgSeg(s){const seg=[];let i=0,last=0;
  while(i<s.length){const a=s.indexOf('«',i);if(a<0)break;let d=0,j=a;for(;j<s.length;j++){if(s[j]==='«')d++;else if(s[j]==='»'&&--d===0)break;}if(j>=s.length)break;
    const inner=s.slice(a+1,j),bt=s.slice(last,a).replace(/\s+$/,''),nx=s[j+1]||'';
    if(/\s/.test(inner.trim())&&nx!==','&&(bt===''||/[:.!?…]$/.test(bt))){seg.push(['n',s.slice(last,a)]);let k=j+1;const tail=/[.!?…]$/.test(inner)?'':'.';if(nx==='.'||nx===';')k++;seg.push(['s',inner+tail]);last=k;}
    i=j+1;}
  if(!seg.length)return null;seg.push(['n',s.slice(last)]);return seg;}
const OUTRO_WHO={m6a:'Боржник',m30r:'Тип на Харлєї'};
// Фінал сюжетного завдання як комікс: оповідь у підписах, репліки з портретом того, хто говорить
function outroFrames(q){const t=tx(q.outro);if(!t||t.indexOf('«')<0)return [];const seg=dlgSeg(t);if(!seg)return [];
  const NM=Object.keys(PTN),stem=n=>n.replace(/(ий|ій)$/,'').replace(/[аояьйеу]$/,'');
  const findIn=(x,first)=>{x=TX.canonical(x);let best=null,bi=first?1e9:-1,bl=0;for(const n of NM){const st=stem(n);if(st.length<3)continue;const i=first?x.indexOf(st):x.lastIndexOf(st);if(i>=0&&((first?i<bi:i>bi)||(i===bi&&st.length>bl))){bi=i;best=n;bl=st.length;}}return best;};
  let foe=null;try{if(q.goal.t==='story')foe=qFoe(q).name;}catch(e){}
  let last=null;const fr=[];
  seg.forEach(([k,x],i)=>{let s=x.trim();if(!s)return;
    if(k==='n'){fr.push({t:s.replace(/:$/,'.')});return;}
    const prev=i&&seg[i-1][0]==='n'?seg[i-1][1].trim():'',ls=prev.split(/(?<=[.!?…])\s+/).pop()||'';
    if(/блокнот|повідомлен|переписк|логах|записк|напис/.test(ls)){fr.push({t:'«'+s+'»'});return;}
    const me=/(?:^|[.!?…—]\s*)Я ([А-ЯІЇЄҐ][а-яіїєґ’]+)/.exec(TX.canonical(s)),self=me&&NM.find(n=>n===me[1]);
    let who=self||findIn(ls,1)||(/(^|\s)Ти\s/.test(ls)?'Ти':null)||OUTRO_WHO[q.id]||findIn(prev,0)||last||foe||q.who;who=NM.find(n=>who.includes(n))||who;
    last=who;
    // Ремарка всередині репліки («Питання? — хлопець поправляє пучок. — Далі»): окремий кадр оповіді.
    const rm=/^(.+?[.!?…]) — ([^«»]+?[.!?…]) — (.+)$/.exec(s);
    if(rm){fr.push({who,t:rm[1]},{t:rm[2][0].toUpperCase()+rm[2].slice(1)},{who,t:rm[3]});return;}
    fr.push({who,t:s});});
  if(!fr.some(f=>f.who))return [];
  return ['m1','m2','m27h'].includes(q.id)?comicBeats(q.id,fr):fr;}
// Фінал завдання й окрема катсцена показують ту саму мить. Зшиваємо їх в одну сцену,
// інакше маска чи сейф з'являються двічі. o — кадри фіналу, c — кадри з CUTS.
const CUT_MIX={
  m20:{n:[2,3],mix:(o,c)=>[c[0],o[0],c[1],c[2],o[1]]},
  m23:{n:[3,4],mix:(o,c)=>[{...o[0],bg:c[0].bg,in:c[0].in},o[1],c[0],c[1],c[2],c[3],o[2]]},
  m35:{n:[3,3],mix:(o,c)=>[c[0],o[0],c[1],c[2],o[1],o[2]]},
};
function cutFrames(q,of){const c=CUTS[q.id]?CUTS[q.id]():[],M=CUT_MIX[q.id];
  return M&&of.length===M.n[0]&&c.length===M.n[1]?M.mix(of,c):of.concat(c);}
function cutAfter(q,fight){const of=fight?outroFrames(q):[];if(of.length&&p.q.msg)p.q.msg.text='';let fr=cutFrames(q,of);const fin=storyDone()&&!p.endSeen;if(fin){fr=fr.concat(endingCut());p.endSeen=1;p.seenAct=9;}
  if(fr.length)state.scene={cut:q.id,i:0,frames:fr,act:fin?9:q.act,ending:fin};}
function creditsView(){const a=Object.keys(FLAG_TXT).filter(k=>p.q.flags[k]&&FLAG_TXT[k][p.q.flags[k]]).map(k=>FLAG_TXT[k][p.q.flags[k]]);
  return `<div class="scene cine credits${state.scene&&state.scene.sh?' still':''}" role="dialog" aria-label="Кінець"><div class="scbg">${actImg(9)}</div><div class="crin">
    <div class="lbl">${TX.t('story.creditsView')}</div><h1>${TX.t('story.creditsView.2')}</h1><p class="say">${esc(p.name)}${TX.t('story.creditsView.3')} ${p.lvl}${TX.t('story.creditsView.4')} ${p.wins}${TX.t('story.creditsView.5')} ${p.losses}.${(p.eggs||[]).length?TX.t('story.creditsView.8', [p.eggs.length,EGGS]):''}</p>
    ${a.length?`<div class="crroll"><div class="lbl">${TX.t('story.creditsView.9')}</div>${a.map(t=>`<p>${t}</p>`).join('')}</div>`:''}
    <p class="muted">${TX.t('story.creditsView.6')}</p>
    <button class="btn main" data-act="scskip">${TX.t('story.creditsView.7')}</button></div></div>`;}
function viewScene(){const sc=state.scene;return scFr(sc)[sc.i].end?creditsView():comicFrame(sc);}
function comicPlan(sc,f=scFr(sc)[sc.i]){
  const frames=scFr(sc);
  let side='l', speaker='';
  for(let n=0;n<=sc.i;n++){
    const line=frames[n];
    if(line.side==='l'||line.side==='r')side=line.side;
    else if(line.who && speaker && line.who!==speaker)side=side==='l'?'r':'l';
    if(line.who)speaker=line.who;
  }
  const loud=/!/.test(f.t);
  const shot=['wide','med','close'].includes(f.shot)?f.shot:
    !f.who?'wide':loud?'close':['med','wide','close'][sc.i%3];
  const emo=f.emo || (loud?'shout':/\?/.test(f.t)?'question':'neutral');
  return {shot,side:f.side||side,emo,impact:shot==='close' && (loud||['angry','shock','shout'].includes(emo))};
}
// Дані для постановки. Ключі — імена з PT або номер обличчя героя.
// pt2e.webp: 10 × 9 прозорих клітинок по 512 px, зліва направо.
const comicExpressions=[
  ...Array.from({length:8},(_,i)=>'hero'+i+':question'),
  'serij:smile','gucal:shout','vampir:angry','nazarchik:serious',
  'edik:serious','klima:angry','zhora:shock','zyuzik:smirk',
  'nekroz:question','bogush:smile','backspace:serious','deb:shock',
  'kaban:sad','kum:angry','myakish:shout','tamara:sad',
  'dtolik:smile','oleksii:shock','kliuchnyk:shout','hnatiuk:smirk',
  'bos:smirk','toha:shock','just:smile','just:shock','edik:cash','bulat:smile',
  'hero0:serious',
  'toha:smile','toha:serious','toha:angry','just:serious','just:angry','just:smirk','zyuzik:serious','zyuzik:angry','zyuzik:shock',
  'serij:question','serij:serious','serij:angry','bulat:serious','bulat:angry','bulat:sad','vampir:smirk','vampir:serious','vampir:shock',
  'bos:angry','bos:serious','bos:shock','nazarchik:smirk','gucal:serious','nekroz:shout','backspace:smirk','dtolik:shout','kliuchnyk:question',
  'boxer:smile','gop:question','toha:sad','hero1:serious','hero2:serious','hero3:serious','hero4:serious','hero5:serious','hero6:serious',
  'hero7:serious','hero0:smile','hero1:smile','hero2:smile','hero3:smile','hero4:smile','hero5:smile','hero6:smile','hero7:smile',
  'hero0:angry','hero1:angry','hero2:angry','hero3:angry','hero4:angry','hero5:angry','hero6:angry','hero7:angry','serij:sad'
];
const comicFaces=new Map(comicExpressions.map((key,index)=>[key,index]));
const comicCols=10,comicRows=Math.ceil(comicExpressions.length/comicCols);
function comicFaceStyle(cell){
  const x=cell%comicCols,y=Math.floor(cell/comicCols);
  return `background-size:${comicCols*100}% ${comicRows*100}%;background-position:${x*100/(comicCols-1)}% ${y*100/(comicRows-1)}%`;
}
const comicLooksLeft=new Set(['hero0','hero1','hero2','hero5','hero6','hero7','serij','klima','dtolik','oleksii','backspace','deb','bulat','zhora','myakish','boxer','zyuzik']);
function comicExpression(id){
  const cell=comicFaces.get(id),key=id.split(':')[0];
  const turn=id==='kliuchnyk:question'||(comicLooksLeft.has(key)&&!['bulat:smile','zyuzik:smirk','hero6:question'].includes(id));
  return `<span class="cf-emotion ${turn?'cf-turn':'cf-forward'}" style="${comicFaceStyle(cell)}"></span>`;
}
const comicStandins={'Ромка Амнезія':'romka','Боржник':'gop','Тип на Харлєї':'nekroz','Старий боксер':28};
// Перелік готових файлів запобігає запитам до відсутніх портретів.
const comicHD=new Set(["romka:neutral","nazarchik:neutral","nazarchik:smirk","nazarchik:serious","toha:neutral","toha:shock","toha:smile","toha:serious","toha:angry","toha:sad"]);
const comicBefore=location.hostname.match(/^(localhost|127\.0\.0\.1)$/)&&new URLSearchParams(location.search).get('before')==='1';
function comicSource(id){return 'assets/cf/'+id.replace(':','_')+'.webp?v=1'}
function comicId(who,emo,appearance){
  const look=appearance??((p?.fem?4:0)+(p?.pt||0));
  const key=who==='Ти'?'hero'+look:who==='Старий боксер'?'boxer':(FIX_PT[who]??comicStandins[who]??ptKey(who));
  const id=key+':'+emo;
  return comicFaces.has(id)?id:key+':neutral';
}
function comicHDImage(id,fallback,review=false){
  if(!comicHD.has(id))return fallback;
  const turn=/\b(cf-turn|fl)\b/.test(fallback)?'cf-turn':'cf-forward';
  const src=comicBefore&&id!=='romka:neutral'?'mockups/cf-before/'+id.replace(':','_')+'.png':comicSource(id);
  return `<img class="cf-hd ${turn}" ${review?'loading="lazy"':'fetchpriority="high"'} src="${src}" alt=""><template class="cf-reserve">${fallback}</template>`;
}
document.addEventListener('error',e=>{
  const img=e.target,reserve=img.nextElementSibling;
  if(img.classList?.contains('cf-hd')&&reserve?.matches('template.cf-reserve')){
    img.replaceWith(reserve.content);
    reserve.remove();
  }
},true);
function comicPortrait(who,emo,appearance){
  return comicHDImage(comicId(who,emo,appearance),comicAtlasPortrait(who,emo,appearance));
}
function comicPreload(sc){
  const i=sc.i+1,frames=scFr(sc);
  if(comicBefore||!frames[i]||frames[i].end)return '';
  const {f,emo}=comicSetup({...sc,i}),who=f.who||f.focus;
  if(!who||f.plate)return '';
  const id=comicId(who,emo,sc.appearance);
  if(!comicHD.has(id))return `<template class="cf-preload"><div hidden class="cf-actor">${comicAtlasPortrait(who,emo,sc.appearance)}</div></template>`;
  return `<img class="cf-preload" hidden fetchpriority="auto" src="${comicSource(id)}" alt="">`;
}
function comicAtlasPortrait(who,emo,appearance){
  const hero=who==='Ти', fixed=FIX_PT[who]??comicStandins[who];
  const look=appearance??((p?.fem?4:0)+(p?.pt||0));
  const key=hero?'hero'+look:(fixed??ptKey(who));
  const id=(who==='Старий боксер'?'boxer':key)+':'+emo;
  if(comicFaces.has(id))return comicExpression(id);
  if(key==='bulat'&&emo==='neutral')return '<span class="cf-blat cf-speaking"></span>';
  if(hero){
    if(appearance==null)return heroPt('cpt');
    const j=look%4,i=(look>=4?HERO_PT_F:HERO_PT)[j];
    return `<span class="npt ph cpt ${RPT_FR.includes(i)?'fr':RPT_FL.includes(i)?'fl':''}" style="background-position:${j/3*100}% ${look>=4?100:0}%"></span>`;
  }
  if(key==='romka')return '<img class="cf-hd cf-forward" src="assets/cf/romka_small.webp" alt="">';
  if(fixed!=null)return fixPt(fixed,'cpt');
  // Нові репліки без прив’язаного обличчя теж використовують портретний атлас.
  return ptImg(key||'gop',key==='serij'?'cpt cf-turn':'cpt');
}

// Розмітка за сюжетом. Значення з самого кадру мають пріоритет.
// Для сцен зі змінним складом підбираємо акцент за реплікою.
const comicPlaces={
  a2:'bazar',a3:'garages',a4:'kater',a5:'bosoffice',a6:'baraky',a7:'baraky',a8:'kia_gazotron',a9:'malva',
  m3:'pidval',m4:'pidval',m5:'bazar',m6a:'bazar',m6b:'market',m8:'malva',m9:'garages',
  m11z:'tsshk',mGate:'tsshk',m047:'tsshk',mDouble:'bazar',mBasement:'rail',m12:'kater',m14:'kater',m18:'pidval',m19:'malva',m20:'tsshk',
  m21:'baraky',m21w:'baraky',m22r:'bosoffice',m23:'bosoffice',m24:'bazar',
  m25f:'garages',m27h:'malva',m27w:'baraky',m28:'rail',m29:'rail',m30r:'rail',
  m30j:'kia_celsius',m31r:'kia_celsius',m32:'kia_gazotron',m33:'kia_celsius',
  m34:'kia_gazotron',m35:'lake',m36r:'rail',m37b:'rail',kia:'kia_gazotron'
};
const comicCues={
  a2:['','serious'],m3:['smile'],m4:['','angry','','angry'],m5:['cash','serious'],m6b:['','','','shock'],
  m7:['','smile','serious'],m8:['neutral','','serious'],a3:['serious','smirk'],m9:['','serious'],m11z:['','serious'],
  a4:['serious','smirk'],m12:['','serious'],m14:['shout'],
  a5:['serious','smirk'],m18:['serious'],m19:['sad','sad'],
  m20:['','','shock','serious','serious'],a6:['serious','serious'],
  m21:['','serious'],m21w:['serious'],m22r:['','angry'],
  m23:['','smirk','','smirk','question','angry',''],a7:['smirk','question'],
  m24:['','serious'],m25f:['','serious'],m27h:['serious','serious','serious'],m27w:['','serious'],
  m28:['','','smirk'],m29:['smirk','serious'],m30r:['','shout'],
  a8:['smile','smirk','shout'],m30j:['','serious'],m31r:['','smirk'],
  m32:['','smile'],m33:['','serious'],m34:['','shout'],m35:['','','question','serious','neutral',''],
  m36r:['','serious'],m37b:['','serious'],a9:['smile','smile']
};
const comicFocus={
  m4:{0:'Сєрьога'},m5:{0:'Едік'},m6a:{0:'Боржник'},m6b:{2:'Юра'},m9:{0:'Назарчік'},
  m19:{0:'Сєрий'},m22r:{0:'Кум'},m23:{0:'Бос'},m25f:{0:'Кабан'},m27h:{0:'Тоха'},
  m33:{0:'Анатоліч'},m34:{0:'Мякіш'},m35:{1:'Некроз'}
};
function comicDirect(sc,frames,n){
  const f=frames[n],key=sc.cut||'a'+sc.act;
  let location=comicPlaces[key],inside=false;
  for(let j=n;j>=0;j--)if(frames[j].bg||frames[j].location){location=frames[j].bg||frames[j].location;inside=!!frames[j].in;break;}
  const ending=location==='pereizd'&&sc.ending;
  const cue=ending?{}:comicArt[sc.cut||(sc.act===1?'intro':'')]?.[n]||{};
  let emo=ending?undefined:comicCues[key]?.[n];
  let focus=ending?undefined:comicFocus[key]?.[n];
  if(!f.who&&key==='m6b'&&n===1)return {...f,message:true,location};
  if(!f.who&&key==='m33'&&n===3)return {...f,message:true,location};
  if(key==='a7'&&n===1)location='malva';
  if(key==='m23'&&n===0)emo='smirk';
  if(focus==='Кабан')emo='sad';
  if(ending&&['Тоха','Бармен Сєрий','Сергій Блат','Джаст','Зюзік'].includes(f.who))emo=f.who==='Зюзік'?'smirk':'smile';
  if(key==='kia'&&frames[0].morning&&location==='kia_gazotron')location='gazotron-am';
  emo=f.emo||emo;
  let shot;
  if(emo==='cash'||focus||!f.who)shot='wide';
  if(['shock','shout','angry'].includes(emo)||f.sfx==='!!!'||(f.who&&f.t.includes('!')))shot='close';
  return {location,in:inside,focus,emo,shot,...cue,...f};
}

const comicLocations=["baraky","bazar","bosoffice","garages","kater","kia_c4","kia_celsius","kia_gazotron","kia_kia","kia_kiadead","kia_nafta","kia_sto","kia_zdgar","lake","market","pereizd","rail","tsshk","zd_haty"];
// Ділимо репліку на плани без дублювання сюжетного тексту.
function comicBeats(id,frames){
  const starts=({m1:[3,4],m2:[2],m27h:[3]}[id]||[]).map(i=>TX.t('main.'+id+'.outro.'+i).trim());
  return frames.flatMap(f=>{
    if(!f.who)return [f];
    const cuts=starts.map(s=>f.t.indexOf(s)).filter(n=>n>0);
    return [0,...cuts].map((start,j)=>({...f,t:f.t.slice(start,cuts[j]).trim()}));
  });
}
const comicArt={
  intro:[{art:'malva'},{art:'gym',message:true},{art:'gym',emo:'smile'}],
  m1:[{art:'bar1',plate:true},{art:'bar1',plate:true},
      {art:'bar2',plate:true,side:'r',shot:'med',detail:'8% 94%'},{art:'bar3',plate:true,shot:'close'}],
  m2:[{art:'gym',shot:'med',emo:'neutral'},{art:'gym',side:'r',shot:'wide',emo:'serious'},
      {art:'gym',focus:'Блат',shot:'close',emo:'smile'}]
};
// Порівнюємо постановку до вибору файлу для гри або локального перегляду.
function comicContinues(a,b){
  return !!a.who&&a.who===b.who&&a.location===b.location&&
    (a.art||'')===(b.art||'')&&!a.end&&!b.end;
}
function comicLine(f,alt){
  const tail='<svg aria-hidden="true"><path fill="#fff8e6" stroke="#16111b" stroke-linejoin="round"/></svg>';
  const split=f.message?f.t.indexOf(':'):-1;
  const text=split<0?esc(f.t):`<strong>${esc(f.t.slice(0,split+1))}</strong>${esc(f.t.slice(split+1).trim())}`;
  const kind=f.message?'cf-message':f.who?'cf-say':'cf-caption';
  return `<div class="${kind} ${f.t.length>100?'cf-long':f.t.length<34?'cf-short':''}${alt?' cf-alt':''}" aria-live="polite">${kind==='cf-say'?tail:''}${text}</div>`;
}
function comicSetup(sc){
  const frames=scFr(sc),f=comicDirect(sc,frames,sc.i);
  let start=sc.i,first=f;
  while(start>0){
    const prev=comicDirect(sc,frames,start-1);
    if(!comicContinues(prev,first))break;
    first=prev;start--;
  }
  const plan=comicPlan({...sc,i:start},first);
  const series=start<sc.i||(sc.i+1<frames.length&&comicContinues(f,comicDirect(sc,frames,sc.i+1)));
  return {f,first,series,plan,alt:(sc.i-start)%2,emo:sc.i===start?plan.emo:comicPlan(sc,f).emo};
}
// У тому самому плані не чіпаємо вузли камери й фігури.
function comicStep(root,sc,from){
  const frames=scFr(sc),scene=root.querySelector('.scene.cf');
  if(!scene||Math.abs(sc.i-from)!==1||!frames[from]||!frames[sc.i]||frames[sc.i].end)return false;
  const prev=comicDirect(sc,frames,from),{f,emo,alt}=comicSetup(sc);
  if(!comicContinues(prev,f))return false;
  scene.querySelector('.cf-preload')?.remove();
  scene.insertAdjacentHTML('beforeend',comicPreload(sc));
  const panel=scene.querySelector('.cf-panel'),actor=panel.querySelector('.cf-actor');
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  panel.querySelectorAll('.cf-leaving').forEach(el=>el.remove());
  const old=panel.querySelector('.cf-say,.cf-caption,.cf-message');
  if(motion){
    old.classList.add('cf-leaving');
    old.setAttribute('aria-hidden','true');
    old.addEventListener('animationend',()=>old.remove(),{once:true});
    setTimeout(()=>old.remove(),180);
  }else old.remove();
  panel.insertAdjacentHTML('beforeend',comicLine(f,alt));
  if(motion)panel.lastElementChild.classList.add('cf-next-line');
  if(emo!==scene.dataset.emo){
    if(actor){
      actor.innerHTML=comicPortrait(f.who||f.focus,emo,sc.appearance);
      if(motion)actor.firstElementChild?.classList.add('cf-flash');
    }
    scene.dataset.emo=emo;
  }
  if(f.sfx!==prev.sfx){
    panel.querySelector('.cf-fx')?.remove();
    if(f.sfx)panel.insertAdjacentHTML('beforeend','<strong class="cf-fx">'+esc(f.sfx)+'</strong>');
  }
  scene.querySelector('.cf-controls small').textContent=(sc.i+1)+' / '+frames.length;
  const next=scene.querySelector('button[data-act="scnext"]');
  if(next)next.textContent=sc.i===frames.length-1&&!sc.frames?TX.t('story.comicStep'):TX.t('story.comicStep.2');
  fitComic(scene);
  return true;
}
function comicBgSrc(sc,f,preview=false){
  const place=f.location;
  const art=place==='gazotron-am'?place:f.art&&!f.bg?f.art:preview&&comicLocations.includes(place)?place:({pidval:'gym',malva:'malva'})[place];
  return art?'assets/bg/comic/'+art+'.webp':place?bgPath(place):BANNER[sc.act]||BANNER[1];
}
// Фон, на якому закінчилась катсцена завдання: під ним покажемо вікно з нагородою.
function sceneEndBg(sc){try{return sc.cut&&sc.cut!=='end'?comicBgSrc(sc,comicSetup(sc).f):null}catch(e){return null}}
// Той самий фон у сусідньому кадрі продовжує наїзд камери, а не починає його знову.
let comicBgRun={sc:null,src:'',t:0};
function comicBgDelay(sc,src){
  const now=performance.now();
  if(comicBgRun.sc===sc&&comicBgRun.src===src)return ` style="animation-delay:-${Math.round(now-comicBgRun.t)}ms"`;
  comicBgRun={sc,src,t:now};
  return '';
}
function comicFrame(sc,preview=false){
  const frames=scFr(sc),last=sc.i===frames.length-1;
  const {f,first,series,alt,plan,emo}=comicSetup(sc);
  const {shot,side,impact}=plan;
  const subject=f.who||f.focus;
  const bg={in:f.in,src:comicBgSrc(sc,f,preview)};
  const title=sc.lbl || (sc.cut?MAIN.find(q=>q.id===sc.cut)?.title:null) || ACTS[sc.act] || TX.t('story.comicFrame');
  const actor=subject&&!f.plate?`<div class="cf-actor" role="img" aria-label="${esc(subject)}">${comicPortrait(subject,emo,sc.appearance)}</div>`:'';
  const key=preview?'data-demo':'data-act';
  const layout=f.message?' cf-phone':f.plate?' cf-plate':series?' cf-dialogue':!first.who&&subject?' cf-action':'';
  return `<div class="scene cf cf-${shot} cf-${side}${layout}${impact?' cf-hit':''}${bg.in?' cf-indoor':''}" role="dialog" aria-label="${esc(title)}" data-emo="${esc(emo)}">
    <div class="cf-panel" ${key}="scnext">
      <img class="cf-bg" src="${esc(bg.src)}" alt=""${comicBgDelay(sc,bg.src)}>${actor}
      ${f.detail?`<div class="cf-detail" style="background-image:url(${esc(bg.src)});background-position:${esc(f.detail)}"></div>`:''}
      ${f.sfx?`<strong class="cf-fx">${esc(f.sfx)}</strong>`:''}
      ${comicLine(f,alt)}
    </div>
    ${comicPreload(sc)}<div class="cf-controls"><span>${esc(title)}</span><small>${sc.i+1} / ${frames.length}</small>
      ${preview?'<button data-demo="prev" aria-label="Назад">←</button>':''}
      <button ${key}="scskip">${preview?'Вийти':'Пропустити'}</button>
      <button ${key}="scnext">${last&&!sc.frames&&!preview?'До справи':'Далі →'}</button>
    </div>
  </div>`;
}
// Бульбашка з хвостиком — один замкнений контур. Розмір залежить від тексту.
function comicOutline(svg){
  const w=svg.clientWidth,h=svg.clientHeight;
  if(!w||!h)return;
  const right=!!svg.closest('.cf-r'), mobile=matchMedia('(max-width:760px) and (orientation:portrait), (max-aspect-ratio:1/1)').matches;
  // Прив’язка до портрета без урахування анімації входу.
  const line=svg.parentElement,panel=line.closest('.cf-panel'),actor=panel?.querySelector('.cf-actor');
  if(actor&&!mobile){
    const W=panel.clientWidth,H=panel.clientHeight,S=actor.offsetWidth;
    const center=actor.offsetLeft+S/2;
    const gap=S*.29+Math.min(44,W*.04);
    const left=right?center-gap-w:center+gap;
    const top=actor.offsetTop+S*.35-h*.62;
    line.style.left=Math.round(Math.max(.04*W,Math.min(W*.96-w,left)))+'px';
    line.style.top=Math.round(Math.max(.055*H,Math.min(.91*H-h,top)))+'px';
  }else{
    line.style.removeProperty('left');
    line.style.removeProperty('top');
  }
  const r=Math.min(h*.38,w*.18,parseFloat(getComputedStyle(svg).fontSize)*1.15);
  const l=Math.min(38,innerWidth*(mobile?.063:.037),h*.36);
  const b=Math.min(l*.32,(h-2*r)*.43), y=Math.min(h-r-b,h*.62), x=Math.min(w-r-l*.32,w*.69);
  let d='M'+r+' 0 H'+(w-r)+' Q'+w+' 0 '+w+' '+r+' V'+(h-r)+' Q'+w+' '+h+' '+(w-r)+' '+h;
  if(mobile)d+=' H'+(x+l*.28)+' q0 '+l*.67+' '+(-l*.81)+' '+l+' q'+l*.39+' '+(-l*.55)+' '+l*.25+' '+(-l);
  d+=' H'+r+' Q0 '+h+' 0 '+(h-r);
  if(!mobile)d+=' V'+(y+b)+' q'+(-l*.5)+' 0 '+(-l)+' '+(l*.8-b)+' q'+l*.23+' '+(-l*.75)+' '+l+' '+(-l*.8-b);
  const path=svg.firstChild;
  path.setAttribute('d',d+' V'+r+' Q0 0 '+r+' 0 Z');
  path.setAttribute('stroke-width',mobile?2.8:3.6);
  path.setAttribute('transform',right?'translate('+w+' 0) scale(-1 1)':'');
}
const comicObserver=new ResizeObserver(entries=>{
  for(const e of entries){
    const svg=e.target.matches('svg')?e.target:e.target.querySelector('.cf-say:not(.cf-leaving) svg');
    if(svg)comicOutline(svg);
  }
});
// Використовуємо саме URL атласу з CSS, включно з версією кешу.
function comicAtlasImage(face){
  const bg=getComputedStyle(face).backgroundImage;
  if(!bg.startsWith('url("'))return null;
  const image=new Image();
  image.src=bg.slice(5,-2);
  return image;
}
function comicReady(root){
  const panel=root.querySelector('.cf-panel'),actor=panel?.querySelector('.cf-actor');
  const preload=root.querySelector('template.cf-preload')?.content.firstElementChild;
  if(preload&&panel){
    panel.append(preload);
    comicAtlasImage(preload.firstElementChild);
    preload.remove();
  }
  const face=actor?.firstElementChild;
  if(!face||face.dataset.checked)return;
  panel.classList.remove('cf-loading');
  face.dataset.checked='1';
  const hd=face.matches('img.cf-hd'),image=hd?face:comicAtlasImage(face);
  if(!image||image.complete)return;
  const token=Symbol();
  panel.comicLoad=token;
  panel.classList.add('cf-loading');
  function show(){
    if(panel.comicLoad===token)panel.classList.remove('cf-loading');
  }
  // Помилка мережі не повинна блокувати читання репліки.
  const limit=setTimeout(show,4000);
  const ready=()=>{clearTimeout(limit);show()};
  image.addEventListener('load',ready,{once:true});
  image.addEventListener('error',ready,{once:true});
  if(hd)setTimeout(()=>{
    if(!face.isConnected||image.complete)return;
    const fallback=face.nextElementSibling?.content?.firstElementChild?.cloneNode(true);
    if(!fallback)return;
    fallback.setAttribute('aria-hidden','true');
    actor.append(fallback);
    const atlas=comicAtlasImage(fallback);
    if(atlas)atlas.decode().then(ready,()=>{});
    image.addEventListener('load',()=>fallback.remove(),{once:true});
    image.addEventListener('error',()=>fallback.remove(),{once:true});
  },90);
}
function fitComic(root=document){
  comicObserver.disconnect();
  const svg=root.querySelector('.cf-say:not(.cf-leaving) svg');
  comicReady(root);
  if(svg){comicOutline(svg);comicObserver.observe(svg);comicObserver.observe(svg.closest('.cf-panel'));}
}
// Перегляд лише на локальному сервері. Варіанти не змінюють прапорці гравця.
function comicReel(){
  const list=[];
  for(let act=1;act<=8;act++){
    list.push({act,frames:SCENES[act],lbl:ACTS[act]});
    for(const q of MAIN.filter(q=>q.act===act)){
      const cut=q.id;
      for(const alt of ['m29','m24'].includes(cut)?[false,true]:[false]){
        const base=cut==='m24'?{...q,outro:q.outro({shulga:alt?'helped':'reported'})}:q;
        const frames=outroFrames(base).concat(CUTS[cut]?.({horvat:alt?'joined':'refused'})||[]);
        if(frames.length)list.push({act,cut,frames,lbl:q.title+(cut==='m29'?(alt?TX.t('story.comicReel.lbl'):TX.t('story.comicReel.lbl.2')):cut==='m24'?(alt?TX.t('story.comicReel.lbl.3'):TX.t('story.comicReel.lbl.4')):'')});
      }
    }
  }
  for(let i=0;i<16;i++){
    const flags={horvat:i&1?'stayed':'refused',toha:i&2?'with':'home',bulat:i&4?'trusted':'accused',knight:i&8?'spared':'other'};
    list.push({act:9,ending:true,lbl:TX.t('story.comicReel.lbl.5')+(i+1)+' · '+[i&1?TX.t('story.comicReel.lbl.6'):TX.t('story.comicReel.lbl.7'),i&2?TX.t('story.comicReel.lbl.8'):TX.t('story.comicReel.lbl.9'),i&4?TX.t('story.comicReel.lbl.10'):TX.t('story.comicReel.lbl.11'),i&8?TX.t('story.comicReel.lbl.12'):TX.t('story.comicReel.lbl.13')].join(', '),frames:endingCut(flags).filter(f=>!f.end)});
  }
  for(const absent of [false,true])list.push({act:9,lbl:TX.t('story.comicReel.lbl.14')+(absent?TX.t('story.comicReel.lbl.15'):'Блат'),frames:comicEpilogue(absent)});
  const names={call:TX.t('story.comicReel.call'),party:TX.t('story.comicReel.party'),stolen:TX.t('story.comicReel.stolen'),tolikW:TX.t('story.comicReel.tolikW'),tolikF:TX.t('story.comicReel.tolikF'),sto:TX.t('story.comicReel.sto'),nafta:TX.t('story.comicReel.nafta'),police:TX.t('story.comicReel.police'),deal:TX.t('story.comicReel.deal'),garage:TX.t('story.comicReel.garage'),citroen:TX.t('story.comicReel.citroen')};
  for(const [id,get] of Object.entries(KIA_CUT)){
    for(const choice of id==='citroen'?['police','deal']:[''])
      list.push({act:9,cut:'kia',kiaId:id,lbl:names[id]+(choice?(choice==='police'?TX.t('story.comicReel.lbl.16'):TX.t('story.comicReel.lbl.17')):''),frames:get(choice)});
  }
  return list;
}
if(['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).has('cinema')){
  addEventListener('DOMContentLoaded',()=>{
    const host=document.createElement('div'),params=new URLSearchParams(location.search),mode=params.get('cinema');
    const original=i=>`<span class="cf-before" style="background-image:url(mockups/codex/portraits-before.webp);background-size:500% 200%;background-position:${i%5*25}% ${Math.floor(i/5)*100}%"></span>`;
    function pairs(){
      return [TX.t('story.pairs'),TX.t('story.pairs.2'),TX.t('story.pairs.3'),TX.t('story.pairs.4'),TX.t('story.pairs.5'),TX.t('story.pairs.6'),TX.t('story.pairs.7'),TX.t('story.pairs.8'),TX.t('story.pairs.9'),TX.t('story.pairs.10')].map((name,i)=>{
        const emo=[null,'kaban:sad','hero0:question','hero0:serious','hero0:smile','hero0:angry'][i];
        const file=({0:'pt2h.webp?v=6',6:'pt2.jpg?v=4',7:'pth.webp?v=3',8:'ptrc.webp?v=7',9:'ptr.jpg?v=1'})[i];
        const pos=i===7?'400% 200%;background-position:0 0':'800% 600%;background-position:'+(i<7?'71.428571% 20%':'0 60%');
        const after=emo?comicExpression(emo):`<span style="background-image:url(assets/${file});background-size:${pos}"></span>`;
        return `<figure class="cf-pair">${original(i)}${after}<figcaption>${name} ${TX.t('story.pairs.11')}</figcaption></figure>`;
      }).join('');
    }
    document.body.append(host);
    if(mode==='faces'||mode==='places'){
      host.className='cf-review';
      const names={neutral:'Базовий',question:TX.t('story.names.question'),smile:TX.t('story.names.smile'),smirk:TX.t('story.names.smirk'),serious:TX.t('story.names.serious'),shout:TX.t('story.names.shout'),angry:TX.t('story.names.angry'),shock:TX.t('story.names.shock'),sad:TX.t('story.names.sad'),cash:TX.t('story.names.cash')};
      
      const gallery=mode==='faces'?[...comicHD,...(params.has('hd')?[]:comicExpressions.filter(id=>!comicHD.has(id)))]:comicLocations;
      host.innerHTML='<nav><a href="?cinema=1">Сцени</a> · <a href="?cinema=faces">Міміка</a> · <a href="?cinema=places">Локації</a> · <a href="?cinema=faces&compare=1">До / Після</a> · <a href="?cinema=faces&hd=1">Портрети · HD</a> · <a href="?cinema=faces&hd=1&before=1">Оригінали</a></nav>'+(mode==='faces'&&params.has('compare')?pairs():'')+gallery.map(item=>{
        const [key,emo]=item.split(':');
        const look=+key.slice(4);
        const name=key.startsWith('hero')?(look<4?TX.t('story.name'):TX.t('story.name.2'))+(look%4+1):
          ({boxer:TX.t('story.name.boxer'),gop:TX.t('story.name.gop')})[key]||Object.keys({...PTN,...FIX_PT,...comicStandins}).find(k=>(FIX_PT[k]??PTN[k]??comicStandins[k])===key);
        return emo?`<figure>${comicHDImage(item,emo==='neutral'?comicAtlasPortrait(name,emo):comicExpression(item),true)}<figcaption>${name} · ${names[emo]}</figcaption></figure>`:
          `<figure><img loading="lazy" src="assets/bg/comic/${key}.webp" alt=""><figcaption>${key}</figcaption></figure>`;
      }).join('');
      return;
    }
    const list=comicReel();
    const requested=params.get('cut');
    let n=Math.max(0,list.findIndex(sc=>requested
      ? sc.cut===requested||sc.kiaId===requested
      : sc.act===Number(params.get('act'))&&!sc.cut)),i=0,appearance=0;
    i=Math.max(0,Math.min(list[n].frames.length-1,(Number(params.get('frame'))|0)-1));
    function draw(prev){
      const sc=list[n];
      if(prev?.n===n&&comicStep(host,{...sc,i,appearance},prev.i))return;
      host.innerHTML=comicFrame({...sc,i,appearance},true);
      const bar=host.querySelector('.cf-controls');
      bar.querySelector('span').outerHTML='<select aria-label="Сцена">'+list.map((s,j)=>`<option value="${j}" ${j===n?'selected':''}>${s.cut==='kia'?'КіА':s.act} · ${esc(s.lbl)}</option>`).join('')+'</select>';
      bar.querySelector('select').onchange=e=>{n=+e.target.value;i=0;draw();};
      if(sc.frames[i].who==='Ти'){
        const select=document.createElement('select');
        select.setAttribute('aria-label',TX.t('story.draw'));
        for(let j=0;j<8;j++)select.add(new Option((j<4?'Х':'Д')+(j%4+1),j,false,j===appearance));
        select.onchange=()=>{appearance=+select.value;draw();};
        bar.insertBefore(select,bar.querySelector('small'));
      }
      const oldCell=sc.cut==='m25f'&&i===0?1:sc.cut==='m7'&&i===2&&appearance===0?3:null;
      if(oldCell!=null){
        const actor=host.querySelector('.cf-actor'),now=actor.firstElementChild;
        const compare=document.createElement('button');
        compare.textContent=TX.t('story.draw.2');
        compare.className='cf-compare';
        compare.onclick=()=>{
          if(actor.firstElementChild===now){
            actor.innerHTML=original(oldCell);
            actor.firstElementChild.classList.add(oldCell===3?'cf-turn':'cf-forward');
            compare.textContent=TX.t('story.draw.3');
          }else{actor.replaceChildren(now);compare.textContent=TX.t('story.draw.4');}
        };
        bar.insertBefore(compare,bar.querySelector('small'));
      }
      fitComic(host);
    }
    host.addEventListener('click',e=>{
      const action=e.target.closest('[data-demo]')?.dataset.demo;
      if(!action)return;
      e.stopPropagation();
      if(action==='scskip'){host.remove();fitComic();return;}
      const previous={n,i};
      if(action==='prev'){
        if(--i<0){n=(n+list.length-1)%list.length;i=list[n].frames.length-1;}
      }else if(++i>=list[n].frames.length){n=(n+1)%list.length;i=0;}
      draw(previous);
    });
    draw();
  });
}
