// ---------- Утиліти ----------
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const rndi=n=>Math.floor(Math.random()*n);
const pick=a=>a[rndi(a.length)];
const sellPr=it=>Math.floor((it.price||0)*.2);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const xpNeed=l=>Math.round(70*Math.pow(l,1.65));
const $=id=>document.getElementById(id);

const itNums=it=>({d0:it.dmg?it.dmg[0]:0,d1:it.dmg?it.dmg[1]:0,armor:it.armor||0,...Object.fromEntries(Object.keys(STATS).map(k=>[k,(it.bonus&&it.bonus[k])||0])),vamp:it.vamp||0,thorns:it.thorns||0,critB:it.critB||0,dodgeB:it.dodgeB||0,lvl:it.lvl});
function numsDelta(a,b){const o=[],d=k=>(b[k]||0)-(a[k]||0);if(d('d0')||d('d1'))o.push(TX.t('core.numsDelta', [Math.max(d('d0'),d('d1'))]));if(d('armor'))o.push(TX.t('core.numsDelta.2', [d('armor')]));
  for(const k in STATS)if(d(k))o.push(`${STATS[k].toLowerCase()} +${d(k)}`);if(d('critB'))o.push(TX.t('core.numsDelta.3', [d('critB')]));if(d('dodgeB'))o.push(TX.t('core.numsDelta.4', [d('dodgeB')]));if(d('vamp'))o.push(TX.t('core.numsDelta.5', [d('vamp')]));if(d('thorns'))o.push(TX.t('core.numsDelta.6', [d('thorns')]));if(d('lvl'))o.push(TX.t('core.numsDelta.7', [d('lvl')]));return o.join(', ');}
function bonusText(it){const p=[];if(it.dmg)p.push(TX.t('core.bonusText', [it.dmg[0],it.dmg[1]]));if(it.armor)p.push(TX.t('core.bonusText.2', [it.armor]));
  for(const k in it.bonus)p.push(`+${it.bonus[k]} ${STATS[k].toLowerCase()}`);
  if(it.vamp)p.push(TX.t('core.bonusText.3', [it.vamp]));if(it.thorns)p.push(TX.t('core.bonusText.4', [it.thorns]));if(it.critB)p.push(TX.t('core.bonusText.5', [it.critB]));if(it.dodgeB)p.push(TX.t('core.bonusText.6', [it.dodgeB]));return p.join(', ');}

const effQ=it=>{const o=it.lvl-((typeof p!=='undefined'&&p)?p.lvl:99);return o<=0?1:Math.max(.2,1-.2*o);};
const penTag=it=>{const q=effQ(it);return q<1?` <span class="tag pen" title="Річ вища за твій рівень на ${it.lvl-p.lvl}">${TX.t('core.penTag')} ${Math.round(q*100)}%</span>`:'';};
const tiredPen=()=>{const t=(p&&p.tired)||0;return t>=90?3:t>=60?2:t>=30?1:0;};
const TIRED_W=TX.list([()=>TX.t('core.TIRED_W'),()=>TX.t('core.TIRED_W.2'),()=>TX.t('core.TIRED_W.3'),()=>TX.t('core.TIRED_W.4')],[0,1,2,3]);
function addTired(v){if(v>0&&hasT('tough'))v/=3;p.tired=clamp((p.tired||0)+v,0,100);}
function derive(f){
  const s={...f.base};let dmg=[1,3];const arm=[0,0,0,0,0];let critB=f.critB||0,dodgeB=f.dodgeB||0,vamp=0,thorns=0;
  const me=f===p||f.me;
  for(const k in f.equip){const id=f.equip[k];if(!id||!ITEMS[id])continue;const it=ITEMS[id],q=me?effQ(it):1,Q=v=>Math.round((v||0)*q);
    for(const b in it.bonus)s[b]+=Q(it.bonus[b]);if(it.dmg)dmg=q<1?[Math.max(1,Q(it.dmg[0])),Math.max(2,Q(it.dmg[1]))]:it.dmg;(SLOT_ZONES[k]||[]).forEach(z=>arm[z]+=Q(it.armor));
    critB+=Q(it.critB);dodgeB+=Q(it.dodgeB);vamp+=Q(it.vamp);thorns+=Q(it.thorns);}
  if(me&&setN('rivne')>=2)for(const k in s)s[k]+=4;if(me){const tp=tiredPen();if(tp){s.str=Math.max(1,s.str-tp);s.agi=Math.max(1,s.agi-tp);}}const PA=me&&f.sab?f.sab.act:null,PG=me&&f.sab?f.sab.got.length:0;if(PA==='reb')s.int+=4;if(PA==='dpsu')s.end+=3;if(PA==='omb14')s.str+=4;if(PA==='dshv80')s.str+=4;if(PA==='azov')s.str+=5;if(me&&setN('wolf')>=4)s.agi+=5;
  let maxHp=Math.round((40+s.end*8+(f.lvl-1)*6)*(f.hpMul||1));
  const wc=wclass(f);if(wc==='sword')critB+=4;
  let dmul=1,critM=2;
  if(me){const sw=setN('wolf'),sg=setN('guard'),sm=setN('moon'),sa=setN('ash');if(sw>=2)dodgeB+=10;if(sg>=2)maxHp=Math.round(maxHp*1.2);if(sm>=2)critB+=10;if(sa>=2)dmul+=.18;if(setN('second')>=2)dodgeB+=5;const sc=setN('crown');if(sc>=2){maxHp=Math.round(maxHp*1.15);critB+=8;}
    if(setN('adidas')>=2)dmul+=.15;if(setN('kach')>=2)maxHp=Math.round(maxHp*1.22);if(setN('disco')>=2){dodgeB+=9;critB+=5;}if(setN('hacker')>=2)critB+=9;if(setN('harley')>=2)vamp+=12;if(setN('horvat')>=2)critB+=8;if(setN('kurgan')>=2){dmul+=.1;maxHp=Math.round(maxHp*1.1);}
    if(setN('hacker')>=4)critM=2.6;
    if(f.equip.armor&&ITEMS[f.equip.armor]&&ITEMS[f.equip.armor].original==='Кожанка Равновєсія'&&f.equip.boots&&ITEMS[f.equip.boots]&&ITEMS[f.equip.boots].original==='Ковбойські сапогі'){dodgeB+=3;critB+=3;}
    if(PA==='tro')for(let z=0;z<arm.length;z++)arm[z]+=2;if(PA==='inzh')dodgeB+=6;if(PA==='sbs'){critB+=3;dodgeB+=3;}if(PA==='rozvid')critB+=6;if(PA==='ng5')thorns+=8;if(PA==='horyn')maxHp=Math.round(maxHp*1.1);if(PA==='kraken')dmul+=.06;if(PG>=3)maxHp=Math.round(maxHp*1.05);if(PG>=6)dmul+=.05;if(PG>=9)critB+=5;
    if(hasT('thick'))maxHp=Math.round(maxHp*1.2);if(hasT('wall'))for(let i=0;i<5;i++)arm[i]+=3;if(hasT('keen'))critB+=6;if(hasT('evasive'))dodgeB+=6;if(hasT('vamp'))vamp+=15;}
  const cl=me?f.cls:null,ms=cl==='Мажор'?s.agi:cl==='Айтішнік'?s.int:cl==='Качок'?s.end*.5:0;
  return {s,maxHp,arm,lvl:f.lvl,critB,dodgeB,vamp,thorns,wc,critM,dmgMin:Math.round((dmg[0]+Math.floor(s.str*.85+ms*.2))*dmul),dmgMax:Math.round((dmg[1]+Math.floor(s.str*1.25+ms*.3))*dmul)};
}
// ---------- Типи зброї, таланти, лут ----------
function wclass(f){const id=f.equip&&f.equip.weapon,it=id&&ITEMS[id];if(!it)return null;const n=(it.base||it.original||it.name).toLowerCase();
  return /розочк|мачете|сокирк/.test(n)?'axe':/бит|бейс|пусєр|арматур|кастет|кувалд/.test(n)?'club':/ніж|нож|заточк|метелик/.test(n)?'dagger':'sword';}
const WC={axe:{get name(){return TX.t('core.WC.axe.name')},get desc(){return TX.t('core.WC.axe.desc')}},club:{get name(){return TX.t('core.WC.club.name')},get desc(){return TX.t('core.WC.club.desc')}},
  dagger:{get name(){return TX.t('core.WC.dagger.name')},get desc(){return TX.t('core.WC.dagger.desc')}},sword:{get name(){return TX.t('core.WC.sword.name')},get desc(){return TX.t('core.WC.sword.desc')}}};
const TALENTS={
  head:{get n(){return TX.t('core.TALENTS.head.n')},get d(){return TX.t('core.TALENTS.head.d')}},
  first:{get n(){return TX.t('core.TALENTS.first.n')},get d(){return TX.t('core.TALENTS.first.d')}},
  potion:{get n(){return TX.t('core.TALENTS.potion.n')},get d(){return TX.t('core.TALENTS.potion.d')}},
  fury:{get n(){return TX.t('core.TALENTS.fury.n')},get d(){return TX.t('core.TALENTS.fury.d')}},
  thick:{get n(){return TX.t('core.TALENTS.thick.n')},get d(){return TX.t('core.TALENTS.thick.d')}},
  evasive:{get n(){return TX.t('core.TALENTS.evasive.n')},get d(){return TX.t('core.TALENTS.evasive.d')}},
  keen:{get n(){return TX.t('core.TALENTS.keen.n')},get d(){return TX.t('core.TALENTS.keen.d')}},
  bleed:{get n(){return TX.t('core.TALENTS.bleed.n')},get d(){return TX.t('core.TALENTS.bleed.d')}},
  stun:{get n(){return TX.t('core.TALENTS.stun.n')},get d(){return TX.t('core.TALENTS.stun.d')}},
  vamp:{get n(){return TX.t('core.TALENTS.vamp.n')},get d(){return TX.t('core.TALENTS.vamp.d')}},
  riposte:{get n(){return TX.t('core.TALENTS.riposte.n')},get d(){return TX.t('core.TALENTS.riposte.d')}},
  gold:{get n(){return TX.t('core.TALENTS.gold.n')},get d(){return TX.t('core.TALENTS.gold.d')}},
  scholar:{get n(){return TX.t('core.TALENTS.scholar.n')},get d(){return TX.t('core.TALENTS.scholar.d')}},
  wall:{get n(){return TX.t('core.TALENTS.wall.n')},get d(){return TX.t('core.TALENTS.wall.d')}},
  last:{get n(){return TX.t('core.TALENTS.last.n')},get d(){return TX.t('core.TALENTS.last.d')}},
  hint:{get n(){return TX.t('core.TALENTS.hint.n')},get d(){return TX.t('core.TALENTS.hint.d')}},
  tough:{get n(){return TX.t('core.TALENTS.tough.n')},get d(){return TX.t('core.TALENTS.tough.d')}},
  pass:{get n(){return TX.t('core.TALENTS.pass.n')},get d(){return TX.t('core.TALENTS.pass.d')}},
  local:{get n(){return TX.t('core.TALENTS.local.n')},get d(){return TX.t('core.TALENTS.local.d')}},
  sniff:{get n(){return TX.t('core.TALENTS.sniff.n')},get d(){return TX.t('core.TALENTS.sniff.d')}},
  night:{get n(){return TX.t('core.TALENTS.night.n')},get d(){return TX.t('core.TALENTS.night.d')}},
  talk:{get n(){return TX.t('core.TALENTS.talk.n')},get d(){return TX.t('core.TALENTS.talk.d')}},
  auto:{get n(){return TX.t('core.TALENTS.auto.n')},get d(){return TX.t('core.TALENTS.auto.d')}},
};
Object.assign(TALENTS,{head:{get n(){return TX.t('core.core.head.n')},get d(){return TX.t('core.core.head.d')}},first:{get n(){return TX.t('core.core.first.n')},get d(){return TX.t('core.core.first.d')}},
  tough:{get n(){return TX.t('core.core.tough.n')},get d(){return TX.t('core.core.tough.d')}},pass:{get n(){return TX.t('core.core.pass.n')},get d(){return TX.t('core.core.pass.d')}},
  fury:{get n(){return TX.t('core.core.fury.n')},get d(){return TX.t('core.core.fury.d')}},wall:{get n(){return TX.t('core.core.wall.n')},get d(){return TX.t('core.core.wall.d')}},
  vamp:{get n(){return TX.t('core.core.vamp.n')},get d(){return TX.t('core.core.vamp.d')}},bleed:{get n(){return TX.t('core.core.bleed.n')},get d(){return TX.t('core.core.bleed.d')}},
  local:{get n(){return TX.t('core.core.local.n')},get d(){return TX.t('core.core.local.d')}},auto:{get n(){return TX.t('core.core.auto.n')},get d(){return TX.t('core.core.auto.d')}},
  last:{get n(){return TX.t('core.core.last.n')},get d(){return TX.t('core.core.last.d')}},thick:{get n(){return TX.t('core.core.thick.n')},get d(){return TX.t('core.core.thick.d')}}});
Object.assign(TALENTS,{
  fury:{get n(){return TX.t('core.core.fury.n.2')},get d(){return TX.t('core.core.fury.d.2')}},
  gold:{get n(){return TX.t('core.core.gold.n')},get d(){return TX.t('core.core.gold.d')}},
  auto:{get n(){return TX.t('core.core.auto.n.2')},get d(){return TX.t('core.core.auto.d.2')}},
  legend:{get n(){return TX.t('core.core.legend.n')},get d(){return TX.t('core.core.legend.d')}}});
// Що дається на рівнях: m — прийом за лють, t — пасивка. Кожного разу один із трьох, назавжди.
const GROW=[{l:1,k:'m',o:['power','guard','counter'],get n(){return TX.t('core.GROW.n')}},{l:5,k:'t',o:['thick','head','fury'],get n(){return TX.t('core.GROW.n.2')}},
  {l:10,k:'m',o:['double','breath','trip'],get n(){return TX.t('core.GROW.n.3')}},{l:15,k:'t',o:['vamp','wall','last'],get n(){return TX.t('core.GROW.n.4')}},
  {l:20,k:'m',o:['ace','slab','sand'],get n(){return TX.t('core.GROW.n.5')}},{l:25,k:'t',o:['gold','auto','legend'],get n(){return TX.t('core.GROW.n.6')}}];
const growPick=g=>{const k=g.k,idx=GROW.filter(x=>x.k===k).indexOf(g),arr=k==='m'?(p.moves||[]):(p.talents||[]);return arr[idx]||null;};
const growNext=()=>p?GROW.find(g=>p.lvl>=g.l&&!growPick(g))||null:null;
const talSync=()=>{p.talentPts=GROW.filter(g=>p.lvl>=g.l&&!growPick(g)).length;};
const hasT=t=>!!(p&&p.talents&&p.talents.includes(t));
const hasM=m=>!!(p&&p.moves&&p.moves.includes(m));
function pickGrow(key){const g=growNext();if(!g||!g.o.includes(key))return;const before=maxHp();
  if(g.k==='m')(p.moves=p.moves||[]).push(key);else{p.talents.push(key);if(key==='thick')p.hp+=maxHp()-before;}
  talSync();toast(`${g.k==='m'?'Новий прийом':'Нова пасивка'}: ${(g.k==='m'?MOVES:TALENTS)[key].n}`);}
const mvCost=k=>Math.max(10,MOVES[k].c-(hasT('fury')?10:0));
const MOVES={
  power:{get n(){return TX.t('core.MOVES.power.n')},get d(){return TX.t('core.MOVES.power.d')},c:40},
  guard:{get n(){return TX.t('core.MOVES.guard.n')},get d(){return TX.t('core.MOVES.guard.d')},c:25},
  counter:{get n(){return TX.t('core.MOVES.counter.n')},get d(){return TX.t('core.MOVES.counter.d')},c:45},
  double:{get n(){return TX.t('core.MOVES.double.n')},get d(){return TX.t('core.MOVES.double.d')},c:45},
  breath:{get n(){return TX.t('core.MOVES.breath.n')},get d(){return TX.t('core.MOVES.breath.d')},c:50},
  trip:{get n(){return TX.t('core.MOVES.trip.n')},get d(){return TX.t('core.MOVES.trip.d')},c:45},
  ace:{get n(){return TX.t('core.MOVES.ace.n')},get d(){return TX.t('core.MOVES.ace.d')},c:70},
  slab:{get n(){return TX.t('core.MOVES.slab.n')},get d(){return TX.t('core.MOVES.slab.d')},c:60},
  sand:{get n(){return TX.t('core.MOVES.sand.n')},get d(){return TX.t('core.MOVES.sand.d')},c:55}};
const RAR_N=TX.list([()=>TX.t('core.RAR_N'),()=>TX.t('core.RAR_N.2'),()=>TX.t('core.RAR_N.3')],[0,1,2]);
const EPI=TX.list([()=>TX.t('core.EPI'),()=>TX.t('core.EPI.2'),()=>TX.t('core.EPI.3'),()=>TX.t('core.EPI.4'),()=>TX.t('core.EPI.5'),()=>TX.t('core.EPI.6'),()=>TX.t('core.EPI.7'),()=>TX.t('core.EPI.8'),()=>TX.t('core.EPI.9'),()=>TX.t('core.EPI.10')],[0,1,2,3,4,5,6,7,8,9]);
function makeLoot(lvl,minRar){
  const opts=Object.values(ITEMS).filter(i=>!i.u&&!i.ex&&i.lvl<=Math.max(1,lvl)).sort((a,b)=>b.lvl-a.lvl);
  const r=Math.random();let rar=r<.12?2:r<.45?1:0;rar=Math.max(rar,minRar||0);
  // звичайні речі відстають на 1–2 сходинки від найновішої бази: свіже — в крамниці, з боїв — рідкісне
  const slot=pick(Object.keys(SLOTS).filter(x=>x!=='charm')),sl=opts.filter(i=>i.slot===slot),tiers=[...new Set(sl.map(i=>i.lvl))];
  const tl=tiers.length?tiers[rar?0:Math.min(tiers.length-1,1+rndi(2))]:0,pool=sl.filter(i=>i.lvl===tl),b=pick(pool.length?pool:opts);
  if(!rar)return b.id;
  const it={id:'g'+Date.now().toString(36)+rndi(1e6).toString(36),slot:b.slot,lvl:b.lvl,base:b.original||b.name,rar,bonus:{...b.bonus},dmg:b.dmg?[b.dmg[0]+rar,b.dmg[1]+rar]:null,armor:b.armor?b.armor+rar:0,u:true};
  for(let i=0;i<rar+Math.floor(lvl/8);i++){const k=pick(['str','agi','int','end']);it.bonus[k]=(it.bonus[k]||0)+1;}
  const sp=[['vamp',rar===2?6:3],['thorns',rar===2?15:8],['critB',rar===2?5:3],['dodgeB',rar===2?5:3]];
  const a=pick(sp);it[a[0]]=a[1];if(rar===2){let b2;do{b2=pick(sp)}while(b2===a);it[b2[0]]=b2[1];}
  it.name=rar===1?`${b.name} +${1+Math.floor(lvl/4)}`:`${b.name} ${pick(EPI)}`;
  it.price=Math.round(b.price*(1+rar*.9));ITEMS[it.id]=it;p.gen.push(it);return it.id;}
const CHEST='<svg viewBox="0 0 32 26" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="12" width="26" height="12" fill="#6e4220"/><rect x="3" y="12" width="26" height="2" fill="#4a2a12"/><rect x="3" y="22" width="26" height="2" fill="#4a2a12"/><rect x="7" y="12" width="3" height="12" fill="#c9973e"/><rect x="22" y="12" width="3" height="12" fill="#c9973e"/><rect x="14" y="14" width="4" height="5" fill="#f0cc6a"/><rect x="15" y="16" width="2" height="2" fill="#4a2a12"/><rect x="4" y="9" width="24" height="3" fill="#1e1008"/><g class="lidb"><rect x="3" y="3" width="26" height="8" fill="#8a5428"/><rect x="5" y="4" width="22" height="6" fill="#3a2010"/><rect x="7" y="3" width="3" height="8" fill="#d8a84a"/><rect x="22" y="3" width="3" height="8" fill="#d8a84a"/><rect x="3" y="10" width="26" height="1" fill="#a86a34"/></g><g class="lid"><rect x="3" y="5" width="26" height="7" fill="#8a5428"/><rect x="4" y="4" width="24" height="1" fill="#8a5428"/><rect x="3" y="5" width="26" height="2" fill="#a86a34"/><rect x="7" y="4" width="3" height="8" fill="#d8a84a"/><rect x="22" y="4" width="3" height="8" fill="#d8a84a"/></g></svg>';
function iname(it){return `<span class="${it.set?'rarS'+(it.st||1):'rar'+(it.rar||0)}">${esc(it.name)}</span>`;}
function prepRound(F){F.next=aiChoose(F);const P=pDerive(F),E=derive(F.enemy);
  const ch=sideCh(P.s.int,E.s.int,(hasT('hint')?20:0)+(p.cls==='Айтішнік'?15:0)+(setN('hacker')>=2?10:0)+(setN('horvat')>=2?15:0),p.cls==='Айтішнік'?60:45);F.hint=null;
  if(Math.random()*100<ch){const honest=Math.random()<(F.enemy.liar?(setN('horvat')>=4?.8:.45):p.cls==='Айтішнік'?.95:(F.enemy.boss||F.enemy.story)?.75:.9);
    const z=honest?F.next.atk:pick([0,1,2,3,4].filter(x=>x!==F.next.atk));F.hint={z,txt:pick(HINTS).replace('%',ZWHERE[z])};}}
const ZWHERE=TX.list([()=>TX.t('core.ZWHERE'),()=>TX.t('core.ZWHERE.2'),()=>TX.t('core.ZWHERE.3'),()=>TX.t('core.ZWHERE.4'),()=>TX.t('core.ZWHERE.5')],[0,1,2,3,4]);
const HINTS=TX.list([()=>TX.t('core.HINTS'),()=>TX.t('core.HINTS.2'),()=>TX.t('core.HINTS.3'),()=>TX.t('core.HINTS.4'),()=>TX.t('core.HINTS.5')],[0,1,2,3,4]);
const sideCh=(a,d,b,cap)=>{const st=clamp(10+30*(a-d)/Math.max(1,a+d),2,40);return clamp(Math.round(100*(1-(1-st/100)*(1-(b||0)/100))),2,cap);};
const dodgeCh=(D,A)=>sideCh(D.s.agi,A.s.agi,D.dodgeB,60);
const critCh=(A,D)=>sideCh(A.s.int,D.s.int,A.critB,75);
function pDerive(F){const d=derive(p);if(hasT('last')&&p.hp<d.maxHp*.3)d.dodgeB+=15;{const L=LOC_FX[p.loc],c=p.equip.charm&&ITEMS[p.equip.charm];if(F&&hasT('auto')&&L&&c&&c.ward===L.w){d.dmgMin=Math.round(d.dmgMin*1.1);d.dmgMax=Math.round(d.dmgMax*1.1);}}if(F&&F.enemy.bond)d.critB+=8;if(F&&F.lfx&&F.lfx.crit)d.critB+=F.lfx.crit;
  if(F&&F.buff){if(F.buff.whet){d.dmgMin=Math.round(d.dmgMin*1.15);d.dmgMax=Math.round(d.dmgMax*1.15);}if(F.buff.agil)d.dodgeB+=8;if(F.buff.iron)d.arm=d.arm.map(a=>a+3);}return d;}

function strike(A,D,zone,blk,o={}){
  const zs=o.zones||[zone];let z=zs.find(x=>!blk.includes(x));const blocked=!o.sure&&z==null;if(z==null)z=zone;
  const cr=critCh(A,D)/100,dg=dodgeCh(D,A)/100,pk=A.wc==='sword'?1:.6;
  const base=rnd(A.dmgMin,A.dmgMax)*ZMUL[z]*(o.mul||1);
  const dm=m=>Math.max(1,Math.round(base*m-D.arm[z]));
  if(blocked){if(Math.random()<cr*pk)return{t:'pierce',z,d:Math.max(1,Math.round(dm(1)*(o.wall||1)))};return{t:'block',z,d:0};}
  if(!o.sure&&Math.random()<dg)return{t:'dodge',z,d:0};
  if(o.forceCrit||Math.random()<cr)return{t:'crit',z,d:dm(A.critM||2)};
  return{t:'hit',z,d:dm(1)};
}

// ---------- Стан ----------
const KEY='iron-arena-v1';
const spd=()=>(typeof p!=='undefined'&&p&&p.speed)||1;
let p=null,state={screen:'create',tab:'story',fight:null,opps:[],confirmReset:false};
let draft={name:'',base:{str:3,agi:3,int:3,end:3},free:6};

function save(){
  if(!p||!GameTab.active())return false;
  const now=Date.now();
  if(state.screen==='city')recoverUntil(now);
  p.lastTick=now;
  if(p.gen){const keep=new Set([...p.bag,...Object.values(p.equip),...((p.junk&&p.junk.ids)||[]),p.rare&&p.rare.id,state.tev&&state.tev.id,state.travel&&state.travel.ev&&state.travel.ev.id].filter(Boolean));p.gen=p.gen.filter(g=>keep.has(g.id));}try{localStorage.setItem(KEY,JSON.stringify(p));return true}catch(e){return false}}
function load(){try{const s=localStorage.getItem(KEY);if(s)return JSON.parse(s)}catch(e){}return null}

function maxHp(){return derive(p).maxHp}
// lastTick позначає запис збереження. Між записами час рахуємо від попереднього оновлення.
const HP_RECOVERY_MS=10*60_000, FATIGUE_POINT_MS=30*60_000/100;
let recoveryAt;
function recoverUntil(now){
  const from=recoveryAt??p.lastTick;
  recoveryAt=now;
  if(!Number.isFinite(from)||from<=0||now<=from)return;
  const elapsed=now-from;
  if(p.tired)p.tired=Math.max(0,Math.round(p.tired*FATIGUE_POINT_MS)-elapsed)/FATIGUE_POINT_MS;
  if(!p.inst){
    const m=maxHp();
    if(p.hp<m){
      const hp=p.hp+m*elapsed/HP_RECOVERY_MS;
      // Похибка дробових кроків не має затримувати доступ на арену при 30% HP.
      const target=Math.abs(hp-m*.3)<1e-9?m*.3:Math.round(hp);
      p.hp=Math.min(m,Math.abs(hp-target)<1e-9?target:hp);
    }
    return m;
  }
}

// ---------- Суперники ----------
const makeArenaEnemy=(lvl,boss=false,opts={})=>makeEnemy(lvl,boss,{...opts,arena:true});
function makeEnemy(lvl,boss,o={}){
  lvl=Math.max(1,lvl);
  const archName=o.arch||pick(Object.keys(ARCH));
  const w=o.mirror?{...p.base}:ARCH[archName];
  const base={str:3,agi:3,int:3,end:3};
  const ef=clamp((lvl-2)/2.5,0,1),late=Math.max(0,lvl-8);
  let pts=6+(lvl-1)*3+Math.round((Math.round(lvl/2)+Math.round(lvl*1.2))*ef)+Math.max(0,lvl-10)+(o.name?0:Math.round(late*3.5+lvl*.8))+(boss?2+Math.round(lvl*.9):0)+(o.story?Math.round(lvl*.6):0)+(o.pts||0);
  const tot=Object.values(w).reduce((a,b)=>a+b,0);
  while(pts>0){let r=Math.random()*tot;for(const k in w){r-=w[k];if(r<=0){base[k]++;break}}pts--;}
  const equip={};const strong=boss||o.name;
  for(const slot in SLOTS){if(slot==='charm')continue;
    if(!strong&&Math.random()<(lvl<=2?.5:lvl<=4?.3:.08))continue;
    const opts=Object.values(ITEMS).filter(i=>i.slot===slot&&i.lvl<=lvl&&!i.u);
    if(!opts.length)continue;opts.sort((a,b)=>b.lvl-a.lvl);
    let c=opts.slice(0,strong?1:3);
    if(slot==='weapon'){const pref=c.filter(i=>(archName==='Мажор'||archName==='Айтішнік')?(i.bonus.agi||i.bonus.int):(i.bonus.str||i.bonus.end||!Object.keys(i.bonus).length));if(pref.length)c=pref;}
    equip[slot]=pick(c).id;
  }
  const e={name:o.name||(boss?bossName():freshName()),
    lvl,base,equip,boss:!!boss,arch:o.name?(o.mirror?'Дзеркало':'Сюжет'):boss?'Авторитет':archName,hpMul:(o.hpMul||(boss?1.2:1))*(o.name?1:1+late*(o.arena ? .06 : .08)),
    hue:o.name==='Бос'?8:rndi(360),ai:o.ai||null,critB:o.critB||0,dodgeB:o.dodgeB||0,rage:!!o.rage,bond:!!o.bond,ally:o.ally||'',story:o.story||null,cls:o.mirror?null:archName,say:o.say||null,liar:!!o.liar,look:o.look||null,inst:o.inst||null};
  if(!o.name&&FEM_SPR[e.arch]&&Math.random()<.2){e.fem=1;e.name=freshName(1);}
  e.hp=derive(e).maxHp;return e;
}
const qFi=q=>(p.q.fi=p.q.fi||{})[q.id]||0;
function qFoe(q){if(!q.foes)return q.foe();const L=q.foes();return L[Math.min(qFi(q),L.length-1)];}
function storyFoe(q){const o=qFoe(q),a=q.act||0,hm=1+((o.hpMul||1)-1)*.3,pt=Math.round((o.pts||0)*.5);
  if(a&&a<=3)return makeEnemy(o.lvl,false,{...o,hpMul:hm*.7,pts:pt-4,story:q.id});
  const lv=a>=4?Math.max(o.lvl,p.lvl):o.lvl;
  const lt=a>=4?Math.max(0,lv-8):0;
  return makeEnemy(lv,false,{...o,hpMul:hm*(1+lt*.05),pts:pt+Math.round(lt*2.5),story:q.id});}

