// ---------- Фігура ----------
function figure(side,hl){ // hl: {atk:[], blk:[]}
  const cls=z=>'part'+(hl.atk.includes(z)?' atk':'')+(hl.blk.includes(z)?' blk':'');
  const P=(z,shape)=>shape.replace('<x ',`<g data-zone="${z}" data-side="${side}" class="${cls(z)}" id="${side}z${z}"><title>${Z[z]}</title><`).replace('/>','/></g>');
  return `<svg viewBox="0 0 100 200" role="img" aria-label="${side==='e'?'Суперник: обери зону удару':'Ти: обери зону блоку'}">
    <g data-zone="0" data-side="${side}" class="${cls(0)}" id="${side}z0"><title>${Z[0]}</title><circle cx="50" cy="22" r="15"/><rect x="45" y="35" width="10" height="7"/></g>
    <g data-zone="1" data-side="${side}" class="${cls(1)}" id="${side}z1"><title>${Z[1]}</title><path d="M28 44 Q50 38 72 44 L70 78 L30 78 Z"/><rect x="15" y="44" width="11" height="44" rx="5"/><rect x="74" y="44" width="11" height="44" rx="5"/></g>
    <g data-zone="2" data-side="${side}" class="${cls(2)}" id="${side}z2"><title>${Z[2]}</title><rect x="31" y="79" width="38" height="25" rx="3"/></g>
    <g data-zone="3" data-side="${side}" class="${cls(3)}" id="${side}z3"><title>${Z[3]}</title><rect x="29" y="105" width="42" height="14" rx="3"/><circle cx="20" cy="94" r="6"/><circle cx="80" cy="94" r="6"/></g>
    <g data-zone="4" data-side="${side}" class="${cls(4)}" id="${side}z4"><title>${Z[4]}</title><rect x="31" y="120" width="16" height="72" rx="5"/><rect x="53" y="120" width="16" height="72" rx="5"/></g>
  </svg>`;
}

// ---------- Бій ----------
const LOC_FX={
  posyolok:{w:'dust',get n(){return TX.t('fight.LOC_FX.posyolok.n')},get t(){return TX.t('fight.LOC_FX.posyolok.t')},crit:-8},
  tsshk:{w:'helm',get n(){return TX.t('fight.LOC_FX.tsshk.n')},get t(){return TX.t('fight.LOC_FX.tsshk.t')},fall:.22},
  bazar:{w:'thief',get n(){return TX.t('fight.LOC_FX.bazar.n')},get t(){return TX.t('fight.LOC_FX.bazar.t')},steal:.35},
  bogdashiv:{w:'mosq',get n(){return TX.t('fight.LOC_FX.bogdashiv.n')},get t(){return TX.t('fight.LOC_FX.bogdashiv.t')},bite:.025},
  zdovbytsia:{w:'train',get n(){return TX.t('fight.LOC_FX.zdovbytsia.n')},get t(){return TX.t('fight.LOC_FX.zdovbytsia.t')},train:4},
  negry:{w:'dark',get n(){return TX.t('fight.LOC_FX.negry.n')},get t(){return TX.t('fight.LOC_FX.negry.t')},dodge:10},
  rivne:{w:'crowd',get n(){return TX.t('fight.LOC_FX.rivne.n')},get t(){return TX.t('fight.LOC_FX.rivne.t')},edmg:1.12}};
function locFx(e){const L=LOC_FX[p.loc];if(!L||e.inst)return null;if(Object.values(p.equip).some(id=>id&&ITEMS[id]&&ITEMS[id].ward===L.w))return null;if(!hasT('local'))return L;const h={...L};['crit','fall','steal','bite','dodge'].forEach(k=>{if(h[k])h[k]/=2;});if(h.train)h.train*=2;if(h.edmg)h.edmg=1+(h.edmg-1)/2;return h;}
function startFight(e){
  if(p.hp<maxHp()*.3&&!e.inst){toast(TX.t('fight.startFight'));return;}
  if(!e.inst){const ac=autoCharm();if(ac)toast('Вдягнуто: '+ac);}
  e.hp=derive(e).maxHp;
  state.fight={enemy:e,round:0,log:[],sel:{atk:null,blk:null,potion:false,move:null},mem:{patk:[0,0,0,0,0],pblk:[0,0,0,0,0]},
    stats:{dealt:0,taken:0,crits:0,blocks:0,pots:0},over:null,shown:false,lastP:null,pLvl:p.lvl,pMax:maxHp(),rage:0,erage:0,fx:{p:{},e:{}},firstDone:false};
  if(e.ally)state.fight.log.unshift({n:0,lines:[`<span class="critt">${esc(e.ally)}</span>`]});
  if(e.say)state.fight.log.unshift({n:0,lines:[`<span class="foe">${esc(TX.display(e.name))}</span>: <i>«${esc(e.say[0])}»</i>`]});
  {const F=state.fight;F.buff=p.buffs||{};p.buffs={};F.lfx=locFx(e);if(F.buff.rage)F.rage+=30;if(hasT('first'))F.rage+=30;if(setN('ash')>=4)F.rage+=50;if(setN('crown')>=4)F.rage+=30;if(p.sab&&p.sab.act==='oshb3')F.rage+=30;F.rage=Math.min(100,F.rage);}
  if(state.fight.lfx)state.fight.log.unshift({n:0,lines:[`<span class="critt">${state.fight.lfx.n}.</span> ${state.fight.lfx.t}`]});
  if(e.place&&!e.story)state.fight.log.unshift({n:0,lines:[`<span class="muted">${TX.t('fight.startFight.lines')} ${esc(e.place)}, ${dist().n}</span>`]});
  prepRound(state.fight);
  Stage.reset(e);if(e.place&&!e.story)ftxt(SW/2,70,e.place.toUpperCase(),'#d0a54c',30,{life:4,still:1,id:'place'});if(state.fight.lfx)ftxt(SW/2,104,state.fight.lfx.n,'#e08a6f',20,{life:4,still:1,id:'place'});
  state.screen='fight';render();SCR().scrollTo(0,0);showVS(e);
}
function aiChoose(F){
  const e=F.enemy,m=F.mem,smart=(e.boss||e.ai==='smart')?.8:.4+Math.min(.3,e.lvl*.02);
  let blk=rndi(5),atk=rndi(5);
  if(e.ai!=='random'){
    if(Math.random()<smart&&m.patk.some(x=>x)){let bs=-1;for(let i=0;i<5;i++){const sc=m.patk[i]+m.patk[(i+1)%5];if(sc>bs){bs=sc;blk=i}}}
    if(Math.random()<smart&&m.pblk.some(x=>x)){const cov=[0,0,0,0,0];m.pblk.forEach((c,i)=>{cov[i]+=c;cov[(i+1)%5]+=c});const mn=Math.min(...cov);const c=[0,1,2,3,4].filter(i=>cov[i]===mn);atk=pick(c);}
  }
  const cl=clsOf(e);
  if(cl==='Айтішнік'&&m.pblk.some(x=>x)&&Math.random()<Math.min(.7,.2+.08*F.round)){const cov=[0,0,0,0,0];m.pblk.forEach((c,i)=>{cov[i]+=c;cov[(i+1)%5]+=c});const mn=Math.min(...cov);atk=pick([0,1,2,3,4].filter(i=>cov[i]===mn));}
  if(cl==='Гопнік'&&e.hp<derive(e).maxHp/3&&Math.random()<.6)atk=0;
  if(e.ai==='head'&&Math.random()<.7)atk=0;
  if(e.ai==='mirror'&&F.lastP&&Math.random()<.8){
    if(F.lastP.atk!=null)blk=Math.random()<.5?F.lastP.atk:(F.lastP.atk+4)%5;
    const cov=[F.lastP.blk,(F.lastP.blk+1)%5];atk=pick([0,1,2,3,4].filter(z=>!cov.includes(z)));}
  return{atk,blk};
}
function describe(A,B,aC,bC,z,r){
  const a=`<span class="${aC}">${esc(A)}</span>`,b=`<span class="${bC}">${esc(B)}</span>`;
  switch(r.t){
    case'hit':return `${a} ${pick(VERBS)} ${b} ${ZIN[z]}: <span class="dmgt">−${r.d}</span>`;
    case'crit':return `${a} ${TX.t('fight.describe')} <span class="critt">${TX.t('fight.describe.2')}</span> ${ZIN[z]}: <span class="dmgt">−${r.d}</span>`;
    case'pierce':return `${a} <span class="critt">${TX.t('fight.describe.3')}</span> ${b} ${ZIN[z]}: <span class="dmgt">−${r.d}</span>`;
    case'block':return `${b} <span class="blkt">${TX.t('fight.describe.4')}</span> ${TX.t('fight.describe.5')} ${ZIN[z]}`;
    case'dodge':return `${b} <span class="blkt">${TX.t('fight.describe.6')}</span> ${TX.t('fight.describe.7')} ${ZIN[z]}`;
  }
}
function doRound(){
  const F=state.fight;if(!F||F.over||Stage.busy())return;const s=F.sel;
  if(s.blk==null||(s.atk==null&&!s.potion)){toast(TX.t('fight.doRound'));return;}
  let mv=s.move;if(s.potion&&mv!=='guard')mv=null;
  const cost=mv?mvCost(mv):0;if(mv&&F.rage<cost){toast(TX.t('fight.doRound.2'));return;}
  const P=pDerive(F),E=derive(F.enemy),ai=F.next||aiChoose(F),fx=F.fx,L=F.lfx;
  if(L&&L.dodge)E.dodgeB=(E.dodgeB||0)+L.dodge;if(L&&L.edmg){E.dmgMin=Math.round(E.dmgMin*L.edmg);E.dmgMax=Math.round(E.dmgMax*L.edmg);}
  F.rage-=cost;if(mv==='slab')F.slab=2;if(mv==='sand')F.sand=2;
  let pBlk=(mv==='guard'||F.slab>0)?[s.blk,(s.blk+1)%5,(s.blk+2)%5]:[s.blk,(s.blk+1)%5];
  let eBlk=[ai.blk,(ai.blk+1)%5];
  F.round++;const lines=[],evs=[];
  const nm=side=>side==='p'?`<span class="me">${esc(p.name)}</span>`:`<span class="foe">${esc(TX.display(F.enemy.name))}</span>`;
  if(fx.e.stun){eBlk=[ai.blk];lines.push(`${nm('e')} <span class="critt">${TX.t('fight.doRound.3')}</span> ${TX.t('fight.doRound.4')}`);}
  if(fx.p.stun){pBlk=pBlk.slice(0,-1);lines.push(`${nm('p')} <span class="critt">${TX.t('fight.doRound.5')}</span>${TX.t('fight.doRound.6')}`);}
  fx.p.stun=fx.e.stun=false;
  if(L&&L.train&&F.round%L.train===0&&!s.potion&&s.atk!=null){s.atk=rndi(5);lines.push(`<span class="critt">${TX.t('fight.doRound.7')}</span> ${nm('p')} ${TX.t('fight.doRound.8')} ${Z[s.atk].toLowerCase()}`);}
  if(mv)lines.push(TX.t('fight.doRound.9', [nm('p'),MOVES[mv].n]));
  if(mv==='breath'){const h=Math.min(Math.round(P.maxHp*.15),P.maxHp-Math.floor(p.hp));if(h>0)p.hp+=h;fx.p.bleed=null;lines.push(`${nm('p')} ${TX.t('fight.doRound.10')} <span class="healt">+${Math.max(0,h)}</span>`);evs.push({who:'p',type:'potion',d:Math.max(0,h),hpP:p.hp,hpE:F.enemy.hp});}
  const gain=v=>{F.rage=Math.min(100,F.rage+Math.round(v*(hasT('fury')?1.75:1)));};
  const dead=()=>p.hp<=0||F.enemy.hp<=0;
  if(setN('kach')>=4&&p.hp>0&&F.enemy.hp>0){const h=Math.min(Math.round(P.maxHp*.05),P.maxHp-Math.floor(p.hp));if(h>0){p.hp+=h;lines.push(`${nm('p')} ${TX.t('fight.doRound.11')} <span class="healt">+${h}</span>`);}}
  if(setN('horvat')>=4&&F.round%2===0&&!fx.e.stun){eBlk=[ai.blk];lines.push(`${TX.t('fight.doRound.12')} ${nm('e')} ${TX.t('fight.doRound.13')} <span class="critt">${TX.t('fight.doRound.14')}</span> ${TX.t('fight.doRound.15')}`);}
  // аптечка — до кровотечі, щоб устигла врятувати
  if(s.potion&&!dead()){const h=Math.max(0,Math.min(Math.round(P.maxHp*((hasT('potion')||hasT('thick'))?.6:.4)*(setN('second')>=4?1.4:1)),P.maxHp-Math.floor(p.hp)));p.hp+=h;p.potions--;F.stats.pots++;F.potCd=2;
      lines.push(`${nm('p')} ${TX.t('fight.doRound.16')} <span class="healt">+${h}</span>`);evs.push({who:'p',type:'potion',d:h,hpP:p.hp,hpE:F.enemy.hp});}
  for(const side of ['p','e']){const b=fx[side].bleed;if(!b||b.n<=0||dead())continue;b.n--;
    if(side==='p'){p.hp-=b.d;F.stats.taken+=b.d;}else{F.enemy.hp-=b.d;F.stats.dealt+=b.d;}
    lines.push(b.seed?`${nm(side)} ${TX.t('fight.doRound.17')} <span class="dmgt">−${b.d}</span>`:`${nm(side)} ${TX.t('fight.doRound.18')} <span class="dmgt">−${b.d}</span>`);evs.push({who:side,type:'bleed',d:b.d,hpP:p.hp,hpE:F.enemy.hp});}
  if(L&&L.fall&&!dead()&&Math.random()<L.fall){const d=Math.max(1,Math.round(P.maxHp*.06));p.hp-=d;F.stats.taken+=d;fx.p.stun=true;lines.push(`${TX.t('fight.doRound.19')} ${pick([TX.t('fight.doRound.23'),TX.t('fight.doRound.24'),TX.t('fight.doRound.25'),TX.t('fight.doRound.26')])} ${TX.t('fight.doRound.20')} ${nm('p')} ${TX.t('fight.doRound.21')} <span class="dmgt">−${d}</span>${TX.t('fight.doRound.22')}`);evs.push({who:'p',type:'bleed',d,hpP:p.hp,hpE:F.enemy.hp});}
  if(L&&L.bite&&!dead()){const d=Math.max(1,Math.round(P.maxHp*L.bite));p.hp-=d;F.stats.taken+=d;lines.push(`${TX.t('fight.doRound.27')} ${nm('p')}: <span class="dmgt">−${d}</span>`);evs.push({who:'p',type:'bleed',d,hpP:p.hp,hpE:F.enemy.hp});}
  function land(who,r,A,D,ev){
    const def=who==='p'?'e':'p';
    if(def==='e'){F.enemy.hp-=r.d;F.stats.dealt+=r.d;}else{p.hp-=r.d;F.stats.taken+=r.d;}
    if(who==='p'&&(r.t==='crit'||r.t==='pierce'))F.stats.crits++;
    if(def==='p'&&(r.t==='block'||r.t==='dodge')){F.stats.blocks++;gain(18);if(r.t==='dodge'&&setN('wolf')>=4)gain(15);if(r.t==='dodge'&&setN('disco')>=4)F.disco=true;}
    if(def==='p'&&r.d>0&&setN('kurgan')>=4&&!F.kurgCd)F.kurg=true;
    if(def==='p'&&r.d>0)gain(12);
    if(def==='e'&&(r.t==='block'||r.t==='dodge'))F.erage=Math.min(100,F.erage+18);
    if(def==='e'&&r.d>0)F.erage=Math.min(100,F.erage+12);
    if(who==='p'&&r.d>0)gain(6);
    lines.push(describe(who==='p'?p.name:F.enemy.name,who==='p'?F.enemy.name:p.name,who==='p'?'me':'foe',who==='p'?'foe':'me',r.z,r)+(ev.tag?` <span class="muted">(${ev.tag})</span>`:''));
    const extra=[];
    if(r.d>0){
      if(A.vamp&&who==='p'){const h=Math.max(1,Math.round(r.d*A.vamp/100));p.hp=Math.min(P.maxHp,p.hp+h);extra.push(`${nm('p')} ${TX.t('fight.doRound.28')} <span class="healt">+${h}</span>`);}
      if(D.thorns&&who==='e'){const t=Math.max(1,Math.round(r.d*D.thorns/100));F.enemy.hp-=t;F.stats.dealt+=t;extra.push(`${TX.t('fight.doRound.29')} ${nm('e')}: <span class="dmgt">−${t}</span>`);}
      if(A.wc==='axe'&&Math.random()<(who==='p'&&hasT('bleed')?.4:.25)){const d=Math.max(2,Math.round(r.d*.3*(who==='p'&&hasT('bleed')?2:1)));const bn=(def==='e'?clsOf(F.enemy):p.cls)==='Качок'?1:3;fx[def].bleed={n:bn,d};extra.push(`${nm(def)} <span class="critt">${TX.t('fight.doRound.30')}</span>: ${d} ${TX.t('fight.doRound.31')} ${bn===1?TX.t('fight.doRound.32'):TX.t('fight.doRound.33')}`);ev.fx=TX.t('fight.doRound.34');}
      if(who==='p'&&setN('harley')>=4&&!(fx.e.bleed&&fx.e.bleed.n>0)&&Math.random()<.75){const d=Math.max(2,Math.round(r.d*.3));fx.e.bleed={n:2,d,seed:1};extra.push(`${TX.t('fight.doRound.35')} ${nm('e')} <span class="critt">${TX.t('fight.doRound.36')}</span> ${TX.t('fight.doRound.37')}`);ev.fx=TX.t('fight.doRound.38');}
      if(who==='p'&&r.t==='crit'&&setN('crown')>=4){const h=Math.round(P.maxHp*.12);p.hp=Math.min(P.maxHp,p.hp+h);extra.push(`${TX.t('fight.doRound.39')} ${nm('p')} <span class="healt">+${h}</span>`);}
      if(who==='p'&&r.t==='crit'&&setN('moon')>=4&&!(fx.e.bleed&&fx.e.bleed.n>0)){const d=Math.max(3,Math.round(r.d*.4));fx.e.bleed={n:clsOf(F.enemy)==='Качок'?1:3,d};extra.push(`${TX.t('fight.doRound.40')} ${nm('e')} <span class="critt">${TX.t('fight.doRound.41')}</span>`);ev.fx=TX.t('fight.doRound.42');}
      const sc=(A.wc==='club'?.2:0)+(who==='p'&&hasT('stun')?(A.wc==='club'?.15:.08):0);
      const sr=sc&&Math.random()<sc;
      if(sr&&(def==='e'?clsOf(F.enemy):p.cls)==='Качок')extra.push(`${nm(def)} ${TX.t('fight.doRound.43')} ${(def==='e'?F.enemy.fem:p.fem)?TX.t('fight.doRound.46'):TX.t('fight.doRound.47')} — <span class="blkt">${TX.t('fight.doRound.44')}</span>${TX.t('fight.doRound.45')}`);
      else if(sr){fx[def].stun=true;extra.push(`${nm(def)} <span class="critt">${(def==='e'?F.enemy.fem:p.fem)?TX.t('fight.doRound.49'):TX.t('fight.doRound.50')}</span> ${TX.t('fight.doRound.48')}`);ev.fx=TX.t('fight.doRound.51');}
    }
    if(def==='p'&&r.d>0&&F.slab>0){const t=Math.max(1,Math.round(r.d*.4));F.enemy.hp-=t;F.stats.dealt+=t;extra.push(`${TX.t('fight.doRound.52')} ${nm('e')} ${TX.t('fight.doRound.53')} <span class="dmgt">−${t}</span>`);}
    if(def==='p'&&p.hp<=0&&setN('rivne')>=4&&!F.second){F.second=true;p.hp=Math.round(P.maxHp*.3);extra.push(`<span class="healt">${TX.t('fight.doRound.54')}</span> ${nm('p')} ${TX.t('fight.doRound.55')} ${p.hp} ${TX.t('fight.doRound.56')} <span class="muted">${TX.t('fight.doRound.57')}</span>`);}
    if(def==='p'&&p.hp<=0&&F.enemy.hp<=0){p.hp=1;extra.push(`${nm('p')} ${TX.t('fight.doRound.58')} <span class="healt">1</span>`);}
    ev.hpE=F.enemy.hp;ev.hpP=p.hp;if((def==='e'?F.enemy.hp:p.hp)<=0)ev.kill=true;if((who==='e'?F.enemy.hp:p.hp)<=0)ev.killA=true;evs.push(ev);extra.forEach(x=>lines.push(x));
  }
  if(!dead()){
    if(s.potion){}
    else{const o={mul:1,wall:false};if(mv==='power')o.zones=[s.atk,(s.atk+1)%5],o.mul=1.25;if(mv==='ace'){o.sure=true;o.forceCrit=true;}
      if(hasT('head')&&s.atk===0)o.mul*=1.4;if(hasT('last')&&p.hp<P.maxHp*.3)o.mul*=1.4;
      if(p.cls==='Гопнік'){if(F.round===1)o.mul*=1.15;if(p.hp<P.maxHp/3)o.mul*=1.1;}
      if(hasT('first')&&!F.firstDone)o.forceCrit=true;F.firstDone=true;
      if(setN('adidas')>=4&&F.round<=2)o.mul*=1.5;if(F.kurgCd)F.kurgCd--;if(F.kurg&&!o.forceCrit){o.forceCrit=true;F.kurg=false;F.kurgCd=3;lines.push(`${nm('p')} ${TX.t('fight.doRound.59')} <span class="critt">${TX.t('fight.doRound.60')}</span>`);}else F.kurg=false;
      if(F.disco){o.forceCrit=true;F.disco=false;lines.push(`${nm('p')} ${TX.t('fight.doRound.61')} <span class="critt">${TX.t('fight.doRound.62')}</span>`);}
      F.heads=s.atk===0?(F.heads||0)+1:0;if(F.heads>=10)egg('klima',TX.t('egg.klima.title'),TX.t('egg.klima.text'),{item:EGGI.klima});
      const r=strike(P,E,s.atk,eBlk,o);F.mem.patk[s.atk]++;
      land('p',r,P,E,{who:'p',type:'atk',zone:r.z,r,tag:mv==='power'?TX.t('fight.doRound.tag'):mv==='ace'?TX.t('fight.doRound.tag.2'):'',power:mv==='power'||mv==='ace'});
      if(mv==='double'&&!dead()){const z2=(s.atk+1+rndi(4))%5,r2=strike(P,E,z2,eBlk,{mul:o.mul});land('p',r2,P,E,{who:'p',type:'atk',zone:r2.z,r:r2,quick:true,tag:TX.t('fight.doRound.tag.3')});}
      if(P.wc==='dagger'&&!dead()&&Math.random()<.2){const r2=strike(P,E,s.atk,eBlk,{mul:o.mul});lines.push(`${nm('p')} <span class="critt">${TX.t('fight.doRound.63')}</span>!`);
        land('p',r2,P,E,{who:'p',type:'atk',zone:r2.z,r:r2,quick:true});}}
  }
  if(mv==='trip'&&!dead())lines.push(`${nm('e')} <span class="critt">${TX.t('fight.doRound.64')}</span> ${TX.t('fight.doRound.65')}`);
  if(mv!=='trip'&&!dead()){const wall=(hasT('wall')?.4:1)*(setN('guard')>=4?.4:1),eo={wall};let etag='';
    if(F.round===1&&clsOf(F.enemy)==='Гопнік'){eo.mul=1.2;lines.push(`${nm('e')}${TX.t('fight.doRound.66')} <span class="critt">${TX.t('fight.doRound.67')}</span>`);}
    if(F.erage>=40&&Math.random()<.5){F.erage-=40;eo.mul=(eo.mul||1)*1.25;eo.zones=[ai.atk,(ai.atk+1)%5];etag=TX.t('fight.doRound.68');lines.push(`${nm('e')} ${TX.t('fight.doRound.69')} <span class="critt">${TX.t('fight.doRound.70')}</span>`);}
    if(F.enemy.say&&Math.random()<.3){const t=pick(F.enemy.say);lines.push(`${nm('e')}: <i>«${esc(t)}»</i>`);ftxt(BX.e,46,'«'+t+'»','#e8d9a0',17,{life:4.5,still:1});}
    let r=strike(E,P,ai.atk,pBlk,eo);if(F.sand>0&&r.d>0&&Math.random()<.5){r={t:'dodge',z:r.z,d:0,miss:1};lines.push(`${nm('e')} ${TX.t('fight.doRound.71')} <span class="blkt">${TX.t('fight.doRound.72')}</span>`);}if(!r.miss)land('e',r,E,P,{who:'e',type:'atk',zone:r.z,r,tag:etag,power:!!etag,guard:mv==='guard'});
    if(E.wc==='dagger'&&!dead()&&Math.random()<.2){const r2=strike(E,P,ai.atk,pBlk,{wall});lines.push(`${nm('e')} <span class="critt">${TX.t('fight.doRound.73')}</span>!`);
      land('e',r2,E,P,{who:'e',type:'atk',zone:r2.z,r:r2,quick:true});}
    if(mv==='counter'&&!dead()){if(r.t==='block'||r.t==='dodge'){const rc=strike(P,E,rndi(5),[],{sure:true});
        land('p',rc,P,E,{who:'p',type:'atk',zone:rc.z,r:rc,quick:true,tag:TX.t('fight.doRound.tag.4'),counter:true});}
      else lines.push(`<span class="muted">${TX.t('fight.doRound.74')}</span>`);}}
  F.mem.pblk[s.blk]++;F.lastP={atk:s.potion?null:s.atk,blk:s.blk};
  lines.push(`<span class="muted">${esc(TX.display(F.enemy.name))} ${F.enemy.fem?'прикривала':'прикривав'}: ${eBlk.map(z=>Z[z].toLowerCase()).join(' і ')}</span>`);
  if(F.enemy.rage&&!F.enemy.raged&&F.enemy.hp>0&&F.enemy.hp<E.maxHp*.5){F.enemy.raged=true;F.enemy.critB+=15;
    lines.push(`<span class="critt">${esc(TX.display(F.enemy.name))} ${TX.t('fight.doRound.75')}</span>`);evs.push({who:'e',type:'rage'});}
  if(clsOf(F.enemy)==='Мажор'&&!F.enemy.drank&&F.enemy.hp>0&&p.hp>0&&F.enemy.hp<E.maxHp*.3){F.enemy.drank=true;const h=Math.round(E.maxHp*.12);F.enemy.hp+=h;
    lines.push(`${nm('e')} ${TX.t('fight.doRound.76')} <span class="healt">+${h}</span> <span class="muted">${TX.t('fight.doRound.77')}</span>`);evs.push({who:'e',type:'potion',d:h,hpP:p.hp,hpE:F.enemy.hp});}
  if(p.cls==='Мажор'&&!F.pDrank&&p.hp>0&&F.enemy.hp>0&&p.hp<P.maxHp*.3){F.pDrank=true;const h=Math.round(P.maxHp*.1);p.hp+=h;
    lines.push(`${nm('p')} ${TX.t('fight.doRound.78')} <span class="healt">+${h}</span> <span class="muted">${TX.t('fight.doRound.79')}</span>`);evs.push({who:'p',type:'potion',d:h,hpP:p.hp,hpE:F.enemy.hp});}
  F.log.unshift({n:F.round,lines});
  s.potion=false;s.move=null;if(F.potCd)F.potCd--;if(F.slab)F.slab--;if(F.sand)F.sand--;
  const eDead=F.enemy.hp<=0,pDead=p.hp<=0;
  if(eDead||pDead){finish(eDead?'win':'lose');evs.push({type:'end',win:eDead});}
  else prepRound(F);
  save();
  document.querySelectorAll('.fc button').forEach(b=>b.disabled=true);
  Stage.play(evs,()=>{if(state.fight===F){F.shown=true;render();}});
}
function hpDom(ev){const F=state.fight;if(!F)return;
  const set=(side,hp)=>{const max=side==='p'?pDerive(F).maxHp:derive(F.enemy).maxHp,w=clamp(hp/max*100,0,100)+'%',tx=`${Math.max(0,Math.floor(hp))} / ${max}`;
    const ids=side==='p'?[['hpb-p','hpt-p'],['hpFill','hpText']]:[['hpb-e','hpt-e']];
    ids.forEach(([b,t])=>{const B=$(b),T=$(t);if(B)B.style.width=w;if(T)T.textContent=tx;});const G=$('hpg-'+side);if(G)G.style.width=w;};
  if(ev.hpE!=null)set('e',ev.hpE);if(ev.hpP!=null)set('p',ev.hpP);}
function finish(res){
  const F=state.fight,e=F.enemy,diff=e.lvl-p.lvl;
  const mult=clamp(1+diff*.25,.4,2)*(e.boss?2.5:1)*(e.story?2:1);
  let xp=0,gold=0,loot=null,setDrop=null,forged=null,fgd=null,matDrop=0,lg=null;
  if(res==='win'){xp=Math.round((25+12*e.lvl)*mult);gold=Math.round((8+e.lvl*6)*(e.boss?3:1)*(.8+Math.random()*.4)*(e.story?1:dist().gold)*(setN('second')>=2?1.2:1));p.wins++;p.streak=(p.streak||0)+1;
    if(e.boss)p.bossKills=(p.bossKills||0)+1;
    {const S=ACH_ST(),hp=Math.max(0,p.hp)/maxHp();if(hp<.05)achF('close');if(!F.stats.taken&&e.lvl>=F.pLvl)achF('clean');if(F.round<=2)achF('fast');if(F.stats.crits>=5)achF('crit5');if(e.lvl-F.pLvl>=5)achF('david');const t=curPeriod();if(!S.tod.includes(t))S.tod.push(t);}if(Math.random()<.15){p.potions++;F.potionDrop=true}
    const dc=e.story?1:Math.min(1,(e.boss?.45:e.drunk?.25:.12)*dist().loot);if(Math.random()<dc){loot=makeLoot(e.lvl,(e.story||e.boss)?1:0);p.bag.push(loot);}
    if(e.coliad)egg('coliad',TX.t('egg.coliad.title'),TX.t('egg.coliad.text'),{item:EGGI.seed});
    if(e.drop&&!owned(e.drop)){p.bag.push(e.drop);setDrop=e.drop;}
    else if(e.boss&&!e.story&&!e.drop&&p.lvl>=13&&!owned(SETI.moonBelt)&&Math.random()<.25){p.bag.push(SETI.moonBelt);setDrop=SETI.moonBelt;}
    if(e.trial){const Rq=forgeReq(e.trial);if(Rq&&(p.mat||0)>=Rq.C.mat){p.mat-=Rq.C.mat;const ids=Object.keys(SBASE).filter(id=>ITEMS[id].set===e.trial&&owned(id)),was=ids.map(id=>itNums(ITEMS[id]));p.sg=p.sg||{};p.sg[e.trial]=Rq.g+1;applySetGrades(p.sg);forged=e.trial;fgd=ids.map((id,i)=>({id,d:numsDelta(was[i],itNums(ITEMS[id]))}));}}
    else if(p.lvl>=6){const mc=e.story?.5:e.boss?.3:.03*(dist().off>=1?2:1);if(Math.random()<mc){p.mat=(p.mat||0)+1;matDrop=1;}}
    if(!setDrop&&!e.story&&e.league==null&&sceneAct()===6&&e.lvl>=p.lvl-1){const miss=[SETI.crownHelm,SETI.crownWeapon].filter(id=>!owned(id));if(miss.length&&Math.random()<(e.boss?.2:.05)){const c=pick(miss);p.bag.push(c);setDrop=c;}}
    if(!setDrop&&e.league!=null){let miss=[SETI.crownHelm,SETI.crownWeapon,SETI.crownArmor].filter(id=>!owned(id));if(!miss.length&&p.lvl>=22)miss=[SETI.horvatHelm,SETI.horvatRing,SETI.horvatWeapon].filter(id=>!owned(id));if(miss.length&&Math.random()<.3){const c=pick(miss);p.bag.push(c);setDrop=c;}}
    if(!setDrop&&e.boss&&!e.story&&!e.drop&&e.league==null&&p.loc==='negry'&&afterGucal()){const miss=[SETI.crownHelm,SETI.crownWeapon,SETI.crownArmor].filter(id=>!owned(id));if(miss.length&&Math.random()<.12){const c=pick(miss);p.bag.push(c);setDrop=c;}}
    if(!setDrop&&!e.story&&e.boss&&p.loc==='tsshk'&&p.lvl>=9&&!owned(SETI.kachTank)&&Math.random()<.15){p.bag.push(SETI.kachTank);setDrop=SETI.kachTank;}
    if(!setDrop&&!e.story){const c=p.loc==='posyolok'?SETI.secondHat:p.loc==='bazar'?SETI.secondSweater:null;if(c&&!owned(c)&&p.lvl>=2&&Math.random()<.08){p.bag.push(c);setDrop=c;}}}
  // Хто здається, той іде побитим і втомленим, без досвіду.
  else if(F.fled){p.losses++;p.streak=0;}
  else{xp=Math.max(1,Math.round((25+12*e.lvl)*mult*.02));p.losses++;p.streak=0;p.lstreak=(p.lstreak||0)+1;
    if(p.lstreak>=5){p.buffs=p.buffs||{};p.buffs.rage=1;p.buffs.whet=1;egg('loser',TX.t('egg.loser.title'),TX.t('egg.loser.text'),{potions:2});}}
  if(res==='win')p.lstreak=0;
  if(e.league!=null&&p.league){const L=p.league;if(res==='win'){L.rank++;let up=0;if(L.rank>=LEAGUE.length){L.rank=0;L.season++;up=1;gold+=500*L.season;}L.best=Math.max(L.best,L.season*10+L.rank);lg={win:1,up,rank:L.rank,season:L.season};}
    else{L.rank=Math.max(0,L.rank-1);lg={win:0,rank:L.rank,season:L.season};}}
  let qiF=null;if(res==='win'&&!e.inst){const k=Object.keys(QI).find(k=>QI[k].drop===p.loc&&qiWanted(k));if(k&&Math.random()<(hasT('sniff')?.6:.3)){(p.qi=p.qi||{})[k]=1;qiF=k;}}
  let del=null;if(res==='win'&&e.thief&&p.q.thief&&p.q.thief[e.thief]){delete p.q.thief[e.thief];p.q.prog[e.thief]=1;const s=SIDE.find(x=>x.id===e.thief);del=s?TX.t('fight.finish', [s.who,DIST[s.loc].n]):TX.t('fight.finish.2');}
  let ins=null;if(e.inst&&p.inst&&p.inst.k===e.inst&&F.stats.pots)p.inst.pot=1;if(e.inst&&p.inst&&p.inst.k===e.inst){if(res==='win'){if(p.inst.stage<2){p.inst.stage++;const m=derive(p).maxHp,h=Math.max(0,Math.min(Math.round(m*.25),m-Math.floor(Math.max(0,p.hp))));p.hp=Math.max(0,p.hp)+h;ins={next:INST[e.inst].foes[p.inst.stage].n,stage:p.inst.stage,h};}else{if(!p.inst.pot)achF('nopot');p.inst=null;ins={done:1,rw:instReward(e.inst),n:INST[e.inst].n};}}else{p.inst=null;ins={fail:1,n:INST[e.inst].n};}}
  const zs=e.sab?sabAfter(F,res):null,ks=e.kia?kiaAfter(F,res):null;
  if(hasT('scholar'))xp=Math.round(xp*1.15);if(hasT('gold'))gold=Math.round(gold*1.5);if(hasT('local')&&p.loc!=='center'&&!e.inst)gold=Math.round(gold*1.2);
  let stolen=0;if(res==='win'&&F.lfx&&F.lfx.steal&&gold>0){stolen=Math.max(1,Math.round(gold*F.lfx.steal));gold-=stolen;}
  let fleeHp=0,fleeTired=0;
  if(F.fled){const was=Math.max(0,p.hp),t0=p.tired||0;p.hp=Math.max(1,Math.min(was,was-Math.round(derive(p).maxHp*.35)));fleeHp=Math.round(was-p.hp);addTired(15);fleeTired=Math.round((p.tired||0)-t0);}
  addTired(7);advT(30);p.hp=Math.max(0,p.hp);p.gold+=gold;
  const qs=questEvents(F,res);
  const ups=gainXp(xp);
  F.over={res,xp,gold,fleeHp,fleeTired,fled:!!F.fled,stolen,ups,qs,loot,setDrop,forged,fgd,matDrop,lg,ins,qiF,del,zs,ks,trialLost:res!=='win'&&!!e.trial};
}

