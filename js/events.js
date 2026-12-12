// ---------- Події ----------
addEventListener('error',e=>{try{toast('Помилка: '+(e.message||'?')+' ('+String(e.filename||'').split('/').pop()+':'+e.lineno+')')}catch(_){}});
document.addEventListener('input',ev=>{if(ev.target.id==='nm')draft.name=ev.target.value;});
document.addEventListener('click',ev=>{
  const z=ev.target.closest('[data-zone]');
  if(z&&state.screen==='fight'&&!state.fight.over){const i=+z.dataset.zone;if(z.dataset.side==='e'){state.fight.sel.atk=i;state.fight.sel.potion=false}else state.fight.sel.blk=i;render();return;}
  if(state.sel&&!ev.target.closest('.etile,.btile,.pslot')){state.sel=null;closePops();if(!ev.target.closest('[data-act]'))return;}
  const b=ev.target.closest('[data-act]');if(!b||b.dataset.act==='pop')return;
  const a=b.dataset.act,k=b.dataset.k,i=b.dataset.i;if(a==='equip'||a==='sell'||a==='unequip')state.sel=null;
  if(a==='skipanim'){Stage.skip();return;}
  if(a==='speed'){p.speed=+k;save();if(p.speed===3)Stage.skip();if(state.fight&&!Stage.busy())render();else document.querySelectorAll('.spd .chip').forEach(b=>b.classList.toggle('on',+b.dataset.k===p.speed));return;}
  if(state.screen==='fight'&&Stage.busy()&&a!=='leave'&&a!=='chest'&&a!=='chestclose'&&!(state.fight&&(state.fight.chestShow||state.fight.over&&state.fight.shown)))return;
  switch(a){
    case'cinc':if(draft.free>0){draft.base[k]++;draft.free--;}render();break;
    case'cdec':if(draft.base[k]>3){draft.base[k]--;draft.free++;}render();break;
    case'create':{const n=draft.name.trim();if(!n){toast('Дай бійцю ім’я');$('nm').focus();return;}
      if(draft.free>0){toast(`Розподіли ще ${draft.free} очок`);return;}
      if(!draft.cls){toast('Обери, хто ти по життю');return;}
      p={name:n,lvl:1,xp:0,gold:40,base:{...draft.base},free:0,hp:0,equip:{weapon:null,helmet:null,armor:null,belt:null,boots:null,ring:null,charm:null},bag:[],potions:2,wins:0,losses:0,bossKills:0,streak:0,q:initQ(),talents:[],moves:[],gv:2,talentPts:1,tal3:1,tal4:1,gen:[],evT:0,hideLow:false,seenAct:0,loc:'center',cls:draft.cls,pt:draft.pt||0,fem:draft.fem?1:0};
      p.equip.weapon=Object.values(ITEMS).find(x=>x.slot==='weapon').id;
      p.hp=maxHp();state.screen='city';state.tab='story';rollOpps();save();render();break;}
    case'claim':claim(k);break;
    case'dcls':draft.cls=k;render();break;
    case'dpt':draft.pt=+k;render();break;
    case'dsex':draft.fem=+k;draft.pt=0;render();break;
    case'psex':p.fem=+k;p.pt=0;save();render();break;
    case'ppt':p.pt=+k;save();render();break;
    case'pcls':if(PERK_P[k]&&!p.cls){p.cls=k;save();toast(`Тепер ти ${k}: «${PERK_P[k].n}»`);render();}break;
    case'choose':choose(+i);break;
    case'theme':setTheme(document.documentElement.dataset.th==='dark'?'light':'dark');render();break;
    case'wait':waitNext();state.tev=null;save();render();toast(`Перечекав: ${clockTxt()}`);break;
    case'msgok':p.q.msg=null;save();render();break;
    case'sabok':{const Z=sabSt(),S=SAB[Z.i];if(S&&p.lvl>=S.lvl){Z.heard=S.id;save();toast('Домовились');}render();break;}
    case'zfight':{const Z=sabSt(),S=SAB[Z.i];if(S&&p.lvl>=S.lvl&&p.loc===S.loc&&Z.heard===S.id)startFight(sabFoe(S,Z.f));break;}
    case'kch':case'kgo':case'kfight':kiaAct(a,i);break;
    case'patchoff':{const Z=sabSt();Z.act=null;state.sel=null;save();render();break;}
    case'patch':{const Z=sabSt();if(Z.got.includes(k)){Z.act=k;state.sel=null;save();render();toast(`На куртці: ${PATCH[k].n}`);}break;}
    case'sfight':{const m=curMain();if(m&&m.goal.t==='story'&&p.lvl>=m.lvl&&!p.q.won[m.id])startFight(storyFoe(m));break;}
    case'tab':if(state.tab==='char'&&k!=='char'){p.seen=[...new Set(p.bag)];state.sel=null;}state.tab=k;state.confirmReset=false;if(k==='tavern')maybeEvent();render();break;
    case'reroll':rollOpps();render();break;
    case'attack':{const e=i==='boss'?state.boss:state.opps[+i];if(e&&i!=='boss'&&hasT('legend')&&e.lvl<p.lvl&&Math.random()<.3){const g=Math.round((8+e.lvl*6)*dist().gold*(.8+Math.random()*.4));p.gold+=g;state.opps.splice(+i,1);toast(`${e.name} здається без бою й віддає ${g} грн`);save();render();break;}startFight(e);break;}
    case'inc':{const A=alloc();if(p.free-Object.values(A).reduce((a,b)=>a+b,0)>0){A[k]=(A[k]||0)+1;render();}break;}
    case'dec':{const A=alloc();if(A[k]>0){A[k]--;render();}break;}
    case'resetst':state.alloc=null;render();break;
    case'respec':state.confirmRespec=true;render();break;
    case'respecno':state.confirmRespec=false;render();break;
    case'respecok':{const n=respecRefund(),c=respecCost();if(!n||p.gold<c)return;p.gold-=c;const B=respecBase();for(const k in B)p.base[k]=Math.min(p.base[k],B[k]);p.free+=n;p.respec=(p.respec||0)+1;state.alloc=null;state.confirmRespec=false;p.hp=Math.min(p.hp,maxHp());toast(`Повернуто ${n} очок. Розклади їх і натисни «Застосувати»`);save();render();break;}
    case'applyst':{const A=alloc(),n=Object.values(A).reduce((a,b)=>a+b,0);if(!n||n>p.free)return;const before=maxHp();for(const s in A)p.base[s]+=A[s];p.free-=n;p.hp+=Math.max(0,maxHp()-before);state.alloc=null;toast(`Характеристики оновлено (+${n})`);save();render();break;}
    case'equip':{const id=k&&p.bag.includes(k)?k:p.bag[+i],it=ITEMS[id];if(!it)return;const before=maxHp();p.bag.splice(p.bag.lastIndexOf(id),1);bagBack(p.equip[it.slot]);p.equip[it.slot]=id;p.hp=Math.min(maxHp(),p.hp+Math.max(0,maxHp()-before));save();render();break;}
    case'unequip':bagBack(p.equip[k]);p.equip[k]=null;p.hp=Math.min(p.hp,maxHp());save();render();break;
    case'sell':{const id=p.bag[+i];p.gold+=sellPr(ITEMS[id]);p.bag.splice(+i,1);toast(`Продано: ${ITEMS[id].name}`);
      if(id[0]==='g'&&!p.bag.includes(id)&&!Object.values(p.equip).includes(id))p.gen=p.gen.filter(g=>g.id!==id);save();render();break;}
    case'buy':{const it=ITEMS[k],M=MERCH[state.shopM];if(!it||!M||!dist().merch.includes(state.shopM)||!shopSells(M,it)||owned(it.id))return;const pr=shopPrice(M,it);if(p.gold<pr)return;p.gold-=pr;p.bag.push(it.id);toast(`Куплено: ${it.name}. Вдягни у вкладці «Персонаж»`);save();render();break;}
    case'potion':{const M=MERCH[k],pr=M&&M.pot?potPrice(M):0;if(pr&&p.gold>=pr){p.gold-=pr;p.potions++;toast('Аптечка в торбі');save();render();}}break;
    case'buyqi':{const q=QI[k];if(!q||p.gold<q.pr||p.qi[k]||!qiNeeded(state.shopM).includes(k))return;p.gold-=q.pr;p.qi[k]=1;toast(`${q.n}: куплено`);save();render();break;}
    case'take':take(k);break;
    case'npc':state.npc=k||null;render();break;
    case'eggok':state.egg=null;render();break;
    case'eggs':state.eggs=1;render();break;
    case'eggsx':state.eggs=0;render();break;
    case'rename':{const v=($('rn')&&$('rn').value||'').trim();if(v.length<2){toast('Хоч дві букви');break;}if(p.gold<RENAME_COST())break;p.gold-=RENAME_COST();p.name=v;toast(`Тепер ти ${v}`);save();render();break;}
    case'mtitle':{state.mt=(state.mt||0)+1;if(state.mt>=7){state.mt=0;if(!egg('map','Привіт зі Здолбунова','Сім разів тицьнув у назву міста. Здолбунів тебе помітив. З поштової скриньки на автостанції випадає стара листівка.',{item:EGGI.card})){toast('Здолбунів і так тебе знає');}render();}break;}
    case'inst':instStart(k);break;case'instgo':instGo();break;case'instquit':instQuit();break;case'instpot':instPot();break;
    case'equipset':state.sel=null;equipSet(k);break;
    case'sel':{const [t,...r]=k.split(':'),key=r.join(':');state.sel=state.sel&&state.sel.t===t&&state.sel.k===key?null:{t,k:key};if(t==='b'){p.seen=p.seen||[];if(!p.seen.includes(key))p.seen.push(key);}
      closePops();b.classList.add('nohov');b.addEventListener('mouseleave',()=>b.classList.remove('nohov'),{once:true});if(state.sel){b.classList.add('on');const nw=b.querySelector('.bnew');if(nw)nw.remove();b.insertAdjacentHTML('beforeend',`<div class="epop ${t==='b'||t==='q'?'bpop':''}" data-act="pop">${selDetail()}</div>`);placePop();}break;}
    case'bagf':state.bagF=k;state.sel=null;render();break;
    case'bags':if(BAG_SORT.some(([x])=>x===k)){p.bagSort=k;state.sel=null;save();render();}break;
    case'league':{if(!leagueOn()||p.loc!=='negry')return;p.league=p.league||{rank:0,best:0,season:0};startFight(leagueFoe());break;}
    case'forge':{const Rq=forgeReq(k);if(!Rq||!Rq.full||!Rq.mat||!Rq.gold||!Rq.lvl)return;const e=kuzmich(sTier(k)-1);e.trial=k;
      startFight(e);if(state.screen==='fight'){p.gold-=Rq.C.gold;save();}break;}
    case'sleep':{if(p.inst){toast('Ти у вилазці. Тут не сплять');break;}const c=sleepCost();if(p.tired>=1&&p.gold>=c){if(!c){const d=new Date().toDateString();if(!p.fs||p.fs.d!==d)p.fs={d,n:0};p.fs.n++;}p.gold-=c;p.tired=0;p.hp=maxHp();toast('Виспався. Можна знов битися');save();render();}break;}
    case'heal':{if(p.inst){toast('Ти у вилазці. Тут не лікують');break;}const m=maxHp(),cost=healCost(m-p.hp);if(p.gold>=cost){p.gold-=cost;p.hp=m;toast('Медсестра підлатала рани');save();render();}break;}
    case'reset1':state.confirmReset=true;render();break;
    case'reset0':state.confirmReset=false;render();break;
    case'reset2':try{localStorage.removeItem(KEY)}catch(e){}if(typeof cloudWipe==='function')cloudWipe();p=null;state={screen:'create',tab:'story',fight:null,opps:[],confirmReset:false};draft={name:'',base:{str:3,agi:3,int:3,end:3},free:6,cls:null};render();break;
    case'atk':state.fight.sel.atk=+i;state.fight.sel.potion=false;render();break;
    case'blk':state.fight.sel.blk=+i;render();break;
    case'drink':if(p.potions&&!state.fight.potCd){const s=state.fight.sel;s.potion=!s.potion;if(s.potion&&s.move&&s.move!=='guard')s.move=null;render();}break;
    case'go':doRound();break;
    case'travel':startTravel(k);break;case'walk':startTravel(k,1);break;
    case'mapinfo':state.mapSel=k;render();break;
    case'mdesc':document.querySelector('.minfo')?.scrollIntoView({behavior:'smooth',block:'start'});break;
    case'tev':travelAct(+i);break;
    case'arrive':arrive();break;
    case'buyset':{const it=ITEMS[k];if(!it||!it.set||owned(k))return;const pr=Math.round(it.price*2.5);if(p.gold<pr)return;p.gold-=pr;p.bag.push(k);toast(`Куплено: ${it.name}`);save();render();break;}
    case'buyjunk':{const J=p.junk,it=J&&ITEMS[J.ids[+i]];if(!it||J.sold.includes(+i))return;const pr=Math.round(it.price*(p.loc==='negry'?.9:.75));if(p.gold<pr)return;p.gold-=pr;p.bag.push(it.id);J.sold.push(+i);toast(`Куплено: ${it.name}`);save();render();break;}
    case'merch':state.shopM=k;render();break;
    case'cons':{const c=CONS[k],pr=c.pr(p.lvl),fx=c.now?[]:(c.fx||[k]);p.buffs=p.buffs||{};if(p.gold<pr||(c.now?!(p.tired>0):fx.every(x=>p.buffs[x])))return;p.gold-=pr;fx.forEach(x=>p.buffs[x]=1);if(c.tired)addTired(-c.tired);toast(c.now?`${c.n}: втома відступає`:`${c.n}: подіє в наступному бою`);save();render();break;}
    case'buyrare':{const R=p.rare&&ITEMS[p.rare.id];if(!R||p.rare.sold)return;const pr=Math.round(R.price*1.5);if(p.gold<pr)return;p.gold-=pr;p.bag.push(R.id);p.rare.sold=true;toast(`Куплено: ${R.name}`);save();render();break;}
    case'scnext':{const sc=state.scene;if(!sc)break;const frs=scFr(sc);if(typeT){clearInterval(typeT);typeT=null;$('scTxt').textContent=frs[sc.i].t;break;}
      if(sc.i<frs.length-1){sc.i++;render();}else{if(!sc.frames)p.seenAct=sc.act;state.scene=null;save();render();}break;}
    case'scskip':if(state.scene){clearInterval(typeT);typeT=null;const sc=state.scene;if(!sc.frames)p.seenAct=sc.act;
      else if(sc.ending&&!scFr(sc)[sc.i].end){sc.i=scFr(sc).length-1;render();break;}state.scene=null;save();render();}break;
    case'replayend':state.scene={cut:'end',i:0,frames:endingCut(),act:9,ending:1};render();break;
    case'chest':if(state.fight&&!state.fight.chestOpen){const F0=state.fight;F0.chestShow=true;if(REDUCED){F0.chestOpen=true;F0.chestFx=1;render();break;}F0.chestOpen='shake';render();setTimeout(()=>{if(state.fight===F0&&F0.chestOpen==='shake'){F0.chestOpen=true;render();if(navigator.vibrate)try{navigator.vibrate(F0.over&&ITEMS[F0.over.loot].rar==2?[60,40,120]:40)}catch(e){}setTimeout(()=>{F0.chestFx=1;},1700);}},950);}break;
    case'chestclose':if(state.fight){state.fight.chestShow=false;state.fight.chestFx=1;render();}break;
    case'move':{const s=state.fight.sel;s.move=s.move===k?null:k;if(s.move&&s.move!=='guard')s.potion=false;render();break;}
    case'talent':pickGrow(k);save();render();break;
    case'talreset':{const c=talResetCost();if(!p.talents.length||p.gold<c)break;p.gold-=c;p.talents=[];p.moves=[];p.talentOffer=null;talSync();p.hp=Math.min(p.hp,maxHp());toast('Таланти скинуто. Обери заново в «Персонажі»');save();render();break;}
    case'hidelow':p.hideLow=b.checked;save();render();break;
    case'bet':state.bet=+k;render();break;
    case'dice':{const bet=state.bet||25;if(p.gold<bet)return;const r6=()=>1+rndi(6),a=[r6(),r6()],c=[r6(),r6()],res=Math.sign(a[0]+a[1]-c[0]-c[1]);
      p.gold+=res*bet;state.dice={a,b:c,res,bet,fresh:true};if(a[0]===1&&a[1]===1)egg('dice','Зміїні очі','Дві одиниці. Сєрий кладе ганчірку: «За десять років за цією стійкою таке бачив разів п’ять. Наливаю за рахунок закладу, і ось, тримай на щастя».',{potions:3,gold:111});if(a[0]===6&&a[1]===6&&p.lvl>=5&&!owned(SETI.wolfFang)){p.bag.push(SETI.wolfFang);state.dice.jack=true;}if(res>0&&p.lvl>=2&&!owned(SETI.secondBelt)&&Math.random()<.06){p.bag.push(SETI.secondBelt);state.dice.belt=true;}save();render();state.dice.fresh=false;break;}
    case'bout':{const B=state.bout,bet=state.bet||25;if(!B||B.win||p.gold<bet)return;const r=simBout(B.a,B.b);B.win=r.win;
      const won=r.win===k,pay=Math.round(bet*B.odds[k])-bet;p.gold+=won?pay:-bet;let hood='';if(won&&B.odds[k]>=2&&p.lvl>=13&&!owned(SETI.moonHood)){p.bag.push(SETI.moonHood);hood=' <span class="pts">Букмекер, скривившись, додає до виграшу «Капюшон-гребінь».</span>';}
      B.text=`${esc(B[r.win].name)} перемагає за ${r.rounds} раундів. ${won?`<span class="pts">Твій виграш: +${pay} грн.</span>`:`<span class="foe">Ставку програно: −${bet}.</span>`}`+hood;save();render();break;}
    case'newbout':state.bout=makeBout();render();break;
    case'ev':evAct(+i);break;
    case'evok':state.tev=null;render();break;
    case'flee':if(!state.fight.over){finish('lose');Stage.q=[];Stage.onDone=null;state.fight.shown=true;render();save();}break;
    case'fnext':{const F=state.fight;if(!F||!F.over)break;const o=F.over;let e=null;
      if(o.ins&&o.ins.next&&p.inst)e=instFoe(p.inst.k,p.inst.stage);else if(o.zs&&o.zs.next){const Z=sabSt(),S=SAB[Z.i];if(S)e=sabFoe(S,Z.f);}else if(o.ks&&o.ks.next){const S=kiaCur();if(S&&kiaFoes(S))e=kiaFoe(S);}
      if(!e)break;if(p.hp<maxHp()*.3&&!e.inst){toast('Спершу підлікуйся — потрібно 30% здоров’я');break;}state.fight=null;save();startFight(e);break;}
    case'leave':{const F=state.fight;if(F.enemy.story||F.enemy.kia||F.over.qs.length)state.tab='story';if(F.enemy.inst)state.tab='arena';state.screen='city';state.fight=null;rollOpps();state.boss=null;save();render();SCR().scrollTo(0,0);break;}
  }
});
function placeTip(row){const t=row&&row.querySelector('.tipbox');if(!t)return;t.classList.remove('up');t.style.left='0px';
  requestAnimationFrame(()=>{const b=t.getBoundingClientRect(),rr=row.getBoundingClientRect();if(!b.height)return;
    if(b.bottom>innerHeight-8&&rr.top-b.height-6>8)t.classList.add('up');
    const b2=t.getBoundingClientRect(),vw=document.documentElement.clientWidth;if(b2.right>vw-8)t.style.left=Math.round(vw-8-b2.right)+'px';
    if(b2.left<8)t.style.left=Math.round(8-b2.left+parseFloat(t.style.left||0))+'px';});}
document.addEventListener('mouseover',ev=>{if(matchMedia('(hover:none)').matches)return;const r=ev.target.closest&&ev.target.closest('.irow');if(r&&!r.contains(ev.relatedTarget))placeTip(r);});
document.addEventListener('click',ev=>{if(!matchMedia('(hover:none)').matches)return;const r=ev.target.closest&&ev.target.closest('.irow');const was=r&&r.classList.contains('tipon');document.querySelectorAll('.irow.tipon').forEach(x=>x.classList.remove('tipon'));if(!r||was||r.matches('.etile,.btile')||!r.querySelector('.tipbox')||ev.target.closest('button,[data-act]:not(.irow)'))return;r.classList.add('tipon');placeTip(r);});
document.addEventListener('focusin',ev=>{const w=ev.target.closest&&ev.target.closest('.icw');if(w)placeTip(w.closest('.irow'));});
document.addEventListener('keydown',ev=>{
  if(state.screen!=='fight'||!state.fight||state.fight.over||Stage.busy()||ev.target.tagName==='INPUT')return;
  const s=state.fight.sel,key=ev.key.toUpperCase();
  if(/^[1-5]$/.test(key)){s.atk=+key-1;s.potion=false;render();}
  else if('QWERT'.includes(key)&&key.length===1){s.blk='QWERT'.indexOf(key);render();}
  else if('ZXC'.includes(key)&&key.length===1){const k=(p.moves||[])['ZXC'.indexOf(key)];if(k&&state.fight.rage>=mvCost(k)){s.move=s.move===k?null:k;if(s.move&&s.move!=='guard')s.potion=false;render();}}
  else if(key==='ENTER'||key===' '){ev.preventDefault();doRound();}
});
setInterval(()=>{if(!p||state.screen==='create')return;
  if(state.screen==='city'){const m=maxHp();if(p.hp<m){regen(1);const f=$('hpFill'),t=$('hpText');if(f)f.style.width=(p.hp/m*100)+'%';if(t)t.textContent=`${Math.floor(p.hp)} / ${m}`;
    if(state.tab==='arena'&&Math.floor(p.hp-m/90)<m*.3&&p.hp>=m*.3)render();}}
  if(Date.now()-(p.lastTick||0)>5000)save();},1000);

const FEM=[["Ну… готовий. Наскільки до такого взагалі можна бути готовим", "Ну… готова. Наскільки до такого взагалі можна бути готовою"], ["Ти готовий, наскільки взагалі можна бути готовим", "Ти готова, наскільки взагалі можна бути готовою"], ["Тут чужим нічо не розказують, сам розумієш", "Тут чужим нічо не розказують, сама розумієш"], ["Ти мене не бачив. І я тебе теж.", "Ти мене не бачила. І я тебе теж."], ["Живий? Ну, значить, твоя взяла", "Жива? Ну, значить, твоя взяла"], ["Здолбунівський? Ну, подивимось", "Здолбунівська? Ну, подивимось"], ["небо над Здолбуновом почистив", "небо над Здолбуновом почистила"], ["Ти шо, думав, я тут головний?", "Ти шо, думала, я тут головний?"], ["Скевич, глянь, ще один герой.", "Скевич, глянь, ще одна героїня."], ["Тепер ти по-справжньому свій", "Тепер ти по-справжньому своя"], ["Від князя Романа. Заслужив", "Від князя Романа. Заслужила"], ["Шо, малий, на бій зібрався", "Шо, мала, на бій зібралась"], ["Та ти його сто разів бачив", "Та ти його сто разів бачила"], ["О, явився. Брата мого здав", "О, явилася. Брата мого здала"], ["де ти щойно був відкритий", "де ти щойно була відкрита"], ["Внучок, ти шо такий худий", "Внучко, ти шо така худа"], ["Ти станеш тим, кого шукав", "Ти станеш тією, кого шукала"], ["Дякую, шо не пройшов мимо", "Дякую, шо не пройшла мимо"], ["Сам думай, шо прикривати", "Сама думай, шо прикривати"], ["один раз за бій сам п’єш", "один раз за бій сама п’єш"], ["Випив самогону Назарчіка", "Випила самогону Назарчіка"], ["Купив правду в Назарчіка", "Купила правду в Назарчіка"], ["Ой, який хлопчик гарний", "Ой, яка дівчинка гарна"], ["ти для неї поки зелений", "ти для неї поки зелена"], ["Ти став тим, кого шукав", "Ти стала тією, кого шукала"], ["Ти той, хто поклав Боса", "Ти та, хто поклала Боса"], ["Розжени ту шайку, синку", "Розжени ту шайку, доню"], ["Шо, поговорить прийшов?", "Шо, поговорить прийшла?"], ["Ну, кажи, чого прийшов.", "Ну, кажи, чого прийшла."], ["Ну шо, герой, наливати?", "Ну шо, героїне, наливати?"], ["шоб ти поліз на Некроза", "шоб ти полізла на Некроза"], ["Ти мені тепер не чужий", "Ти мені тепер не чужа"], ["Кажуть, ти його поклав", "Кажуть, ти його поклала"], ["Тобі доведеться самому", "Тобі доведеться самій"], ["Ліг під Едіка за гроші", "Лягла під Едіка за гроші"], ["Шо, не так прокачався?", "Шо, не так прокачалася?"], ["Ще один герой прийшов?", "Ще одна героїня прийшла?"], ["Я двері тримав, малий", "Я двері тримав, мала"], ["Я тримав двері, малий", "Я тримав двері, мала"], ["Де ти щойно відкрився", "Де ти щойно відкрилася"], ["То це ти Боса поклав?", "То це ти Боса поклала?"], ["Відправив Тоху додому", "Відправила Тоху додому"], ["Вибив правду з Кабана", "Вибила правду з Кабана"], ["Ну як там? Впорався?", "Ну як там? Впоралась?"], ["Ну шо, ти тепер свій", "Ну шо, ти тепер своя"], ["ти щойно став на ній", "ти щойно стала на ній"], ["А, ні, ти інший Тоха", "А, ні, ти не Тоха"], ["Ладно, нормальний ти", "Ладно, нормальна ти"], ["Дійшов? Ну, розказуй", "Дійшла? Ну, розказуй"], ["Назбирав повну жменю", "Назбирала повну жменю"], ["Шо, думаєш, переміг?", "Шо, думаєш, перемогла?"], ["Вдати, що не помітив", "Вдати, що не помітила"], ["свій борг ти віддав", "свій борг ти віддала"], ["шоб ти мене прибрав", "шоб ти мене прибрала"], ["ти не такий, як він", "ти не така, як він"], ["Ти досі не попросив", "Ти досі не попросила"], ["Ти ж мав бути вдома", "Ти ж мала бути вдома"], ["Ти здав мого брата", "Ти здала мого брата"], ["щоб я його знайшов", "щоб я його знайшла"], ["Здав Едіка поліції", "Здала Едіка поліції"], ["Заплатив Назарчіку", "Заплатила Назарчіку"], ["Лишився з Хорватом", "Лишилася з Хорватом"], ["Шо приніс? Показуй", "Шо принесла? Показуй"], ["Сейф пустий, дурню", "Сейф пустий, дурепо"], ["Куди ти щойно бив", "Куди ти щойно била"], ["куди ти щойно бив", "куди ти щойно била"], ["нічого не помітив", "нічого не помітила"], ["Відпустив Вампіра", "Відпустила Вампіра"], ["Взяв Тоху з собою", "Взяла Тоху з собою"], ["Пішов під Хорвата", "Пішла під Хорвата"], ["І ти його тримав", "І ти його тримала"], ["Ти мене не бачив", "Ти мене не бачила"], ["Думаєш, переміг?", "Думаєш, перемогла?"], ["будеш винен мені", "будеш винна мені"], ["то ти постарався", "то ти постаралася"], ["Звинуватив Блата", "Звинуватила Блата"], ["Відмовив Хорвату", "Відмовила Хорвату"], ["Ну шо, знайшов «", "Ну шо, знайшла «"], ["Чого витріщився?", "Чого витріщилася?"], ["Тримай, заслужив", "Тримай, заслужила"], ["А от ти прийшов", "А от ти прийшла"], ["надто поранений", "надто поранена"], ["з ким зв’язався", "з ким зв’язалася"], ["Підходь, хлопче", "Підходь, дівчино"], ["приїхав у район", "приїхала в район"], ["шо ти не дурний", "шо ти не дурна"], ["шоб ти побачив", "шоб ти побачила"], ["щоб ти побачив", "щоб ти побачила"], ["ти не тутешній", "ти не тутешня"], ["шо ти розумний", "шо ти розумна"], ["ти непробивний", "ти непробивна"], ["але ти швидший", "але ти швидша"], ["всю гру зламав", "всю гру зламала"], ["Новенький, да?", "Новенька, да?"], ["Зрадив Хорвата", "Зрадила Хорвата"], ["Шо ти сказав?!", "Шо ти сказала?!"], ["А далі — сам.", "А далі — сама."], ["Поки ти бився", "Поки ти билася"], ["ти здав Едіка", "ти здала Едіка"], ["Ти зробив усе", "Ти зробила усе"], ["Ти був гарною", "Ти була гарною"], ["ти йому винен", "ти йому винна"], ["поки ти бився", "поки ти билася"], ["Добив Вампіра", "Добила Вампіра"], ["Повірив Блату", "Повірила Блату"], ["ти новенький", "ти новенька"], ["чи ти вартий", "чи ти варта"], ["шо ти точний", "шо ти точна"], ["багато поміг", "багато допомогла"], ["Далі ти сам.", "Далі ти сама."], ["Сам вирішуй", "Сама вирішуй"], ["Ой, синочку", "Ой, донечко"], ["Ти бачив її", "Ти бачила її"], ["Ти думав, я", "Ти думала, я"], ["сам вдягаєш", "сама вдягаєш"], ["втомлений", "втомлена"], ["Ти цілий", "Ти ціла"], ["бадьорий", "бадьора"], ["…Малий?", "…Мала?"],["Чувак! Купив тачку!", "Чувіха! Купив тачку!"],["Чувак… тачку спиздили.", "Чувіха… тачку спиздили."],["«Чувак, я тут почекаю.", "«Чувіха, я тут почекаю."],["Три дні, чувак.", "Три дні, чувіха."],["Чувак. Купив тачку.", "Чувіха. Купив тачку."],["не пам’ятаєш, як доїхав.", "не пам’ятаєш, як доїхала."],["хоче, шоб я його знайшов.", "хоче, шоб я його знайшла."],["Виграв — вище. Програв — нижче.", "Виграла — вище. Програла — нижче."]];
function femify(t){for(const[a,b]of FEM)if(t.indexOf(a)>=0)t=t.split(a).join(b);return t;}
function femNode(n){if(n.nodeType===3){const v=femify(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}else if(n.nodeType===1&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'){const w=document.createTreeWalker(n,4);let x;while((x=w.nextNode())){const v=femify(x.nodeValue);if(v!==x.nodeValue)x.nodeValue=v;}}}
// Пряма мова в оповіді: «…» після двокрапки чи на початку речення → новий рядок з тире
function dlgify(s){const seg=dlgSeg(s);if(!seg)return s;
  return seg.map(([t,x])=>(t==='s'?'— ':'')+x.trim()).filter(x=>x&&x!=='— ').join('<br>');}
function dlgNode(n){if(n.nodeType!==1)return;const L=n.matches&&n.matches('p.say')?[n]:[...n.querySelectorAll('p.say')];
  for(const e of L){if(e.dataset.dl)continue;e.dataset.dl=1;const h=e.innerHTML.trim();if(h[0]==='«'){let d=0,j=0;for(;j<h.length;j++){if(h[j]==='«')d++;else if(h[j]==='»'&&--d===0)break;}if(j===h.length-1)continue;}const v=dlgify(h);if(v!==h)e.innerHTML=v;}}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(dlgNode);}).observe(document.body,{subtree:true,childList:true});
new MutationObserver(ms=>{if(typeof p==='undefined'||!p||!p.fem)return;for(const m of ms){if(m.type==='characterData')femNode(m.target);else m.addedNodes.forEach(femNode);}}).observe(document.body,{subtree:true,childList:true,characterData:true});
// ---------- Старт ----------
const RENAME={"Кроси Булата":"Кроси Блата","Ножара Клімашевича":"Ножара Сєрьоги","Кепка Клімашевича з дірочкою":"Кепка Сєрьоги з дірочкою","Ремінь Аліка":"Ремінь Лумича","Атлетичний пояс Петровича":"Атлетичний пояс Миколайовича","Папір Тарасник":"Папір","Гайка Гуцала":"Гайка Боса","Гайка Ромічя":"Гайка Боса","Кросівки Роміча, тікали від усіх":"Кросівки Вєталя, тікали від усіх","Гайка Попелу":"Гайка з Бараків","Дубовий кийок": "Битка з Базарчіка", "Ніж мисливця": "Ножик від мамки", "Бойова сокира": "Розочка з-під «Рогані»", "Шабля": "Ланцюг з «Аїста»", "Булава з шипами": "Кастет «П’ятірня»", "Ятаган": "Нунчаки як у Брюса", "Двосічна сокира": "Мачете для бур’яну", "Рапіра": "Телескопічка", "Бойовий молот": "Арматурина з ЦШК", "Клинок бурі": "Ключка, шо від сусіда", "Сокира ката": "Сокирка з пожарного щита", "Місячний серп": "Ланцюг «Карбон»", "Палаш вартового": "Гумовий «демократизатор»", "Кістяний стилет": "Заточка з ложки", "Сокира Попелу": "Мачете «Рембо»", "Шабля світанку": "Нунчаки золоті, як зуби", "Шкіряний каптур": "Бейс", "Залізний шолом": "Каска з будівництва", "Шолом з наносником": "Мотошолом без візора", "Рогатий шолом": "Маска «Джейсон з Посьолка»", "Шолом арени": "Боксерський шлем «Пацан»", "Шолом сотника": "Шолом «Тактікул»", "Вінець полум’я": "Бейс «Голда»", "Стьобана куртка": "Пусєр", "Кольчуга": "Кожанка «Бригада»", "Лускатий обладунок": "Куртка байкера зі Здовбиці", "Панцир гладіатора": "Броник", "Латний нагрудник": "Броник «Холодильник»", "Бригантина": "Тактікул-куртка", "Обладунок чемпіона": "Куртка чемпіона району", "Мотузяний пояс": "Ремінь з Базарчіка", "Шкіряний пас": "Ремінь «Дольче-Габана»", "Пояс із бляхами": "Ремінь від діда-прапора", "Пояс чемпіона": "Пояс чемпіона Здовбиці", "Пояс із драконячої шкіри": "Ремінь «Черепушка»", "Пас вершника": "Ремінь «Ява»", "Постоли": "Капці «Спорт»", "Чоботи": "Кроси «Найк» з Базару", "Окуті чоботи": "Берці від дядька", "Поножі вітру": "Кроси «Бігом звідси»", "Чоботи гонця": "Кроси доставщика", "Чоботи бурі": "Берці «Буря»", "Мідний перстень": "Печатка з монетки", "Перстень вовка": "Ланцюжок «Срібло-ніби»", "Перстень ведмедя": "Цєпура голдова", "Перстень віщуна": "Годинник «Китай-смарт»", "Перстень вовкулаки": "Браслєт «Залізяка»", "Перстень Князя": "Гайка Боса", "Тесак Різника": "Ножара Сєрьоги", "Значок варти": "Жетон від патрульних", "Оберіг Мирослава": "Брелок Тохи", "Гнилозубий кинджал": "Ніж для карасів", "Шолом Ратмира": "Балаклава Вампіра", "Чорний панцир": "Чорний броник Вампіра", "Чоботи Ярини": "Кроси Блата", "Пояс Близнюків": "Ремінь Лумича", "Дерев’яна бита": "Битка з Базарчіка", "Кухонний ніж": "Ножик від мамки", "Розочка": "Розочка з-під «Рогані»", "Велосипедний ланцюг": "Ланцюг з «Аїста»", "Кастет": "Кастет «П’ятірня»", "Нунчаки": "Нунчаки як у Брюса", "Мачете": "Мачете для бур’яну", "Телескопічна палиця": "Телескопічка", "Арматура": "Арматурина з ЦШК", "Хокейна ключка": "Ключка, шо від сусіда", "Пожежна сокирка": "Сокирка з пожарного щита", "Карбоновий ланцюг": "Ланцюг «Карбон»", "Гумова палиця": "Гумовий «демократизатор»", "Заточка": "Заточка з ложки", "Бойове мачете": "Мачете «Рембо»", "Золоті нунчаки": "Нунчаки золоті, як зуби", "Ніж Кліми": "Ножара Сєрьоги","Ножара Кліми":"Ножара Сєрьоги","Кепка Кліми з дірочкою":"Кепка Сєрьоги з дірочкою","Мотоботи Богуша-молодшого":"Мотоботи Палича-молодшого","Чоботи Богуша":"Чоботи Палича","Пояс-гаманець Підсебестьяновича":"Пояс-гаманець Джаста", "Браконьєрський ніж": "Ніж для карасів", "Вовчий ніж": "Ніж «Staff»", "Червоний ланцюг": "Ланцюг «Пєтушиний гребінь»", "Кепка": "Бейс", "Будівельна каска": "Каска з будівництва", "Мотошолом": "Мотошолом без візора", "Хокейна маска": "Маска «Джейсон з Посьолка»", "Боксерський шолом": "Боксерський шлем «Пацан»", "Тактичний шолом": "Шолом «Тактікул»", "Золота кепка": "Бейс «Голда»", "Вовчий капюшон": "Капюшон «Staff»", "Каска ЦШК": "Каска, шо пахне цементом", "Червоний капюшон": "Капюшон-гребінь", "Кепка Гуцала": "Бейс з Дикого", "Спортивна кофта": "Пусєр", "Шкіряна куртка": "Кожанка «Бригада»", "Мотокуртка": "Куртка байкера зі Здовбиці", "Бронежилет": "Броник", "Важкий бронежилет": "Броник «Холодильник»", "Тактична куртка": "Тактікул-куртка", "Куртка чемпіона": "Куртка чемпіона району", "Чорний бронежилет": "Чорний броник Вампіра", "Вовча куртка": "Куртка «Staff»", "Спецівка ЦШК": "Спецовка, шо стоїть сама", "Пальто Гуцала": "Пальто з Дикого", "Ремінь із Базару": "Ремінь з Базарчіка", "Шкіряний ремінь": "Ремінь «Дольче-Габана»", "Армійський ремінь": "Ремінь від діда-прапора", "Чемпіонський пояс": "Пояс чемпіона Здовбиці", "Ремінь із черепом": "Ремінь «Черепушка»", "Байкерський ремінь": "Ремінь «Ява»", "Пояс монтажника": "Пояс монтажника, шо не мився", "Червоний ремінь": "Ремінь «Пєтух»", "Капці": "Капці «Спорт»", "Кросівки": "Кроси «Найк» з Базару", "Берці": "Берці від дядька", "Бігові кросівки": "Кроси «Бігом звідси»", "Кросівки кур’єра": "Кроси доставщика", "Кросівки Булата": "Кроси Блата", "Вовчі кросівки": "Кроси «Staff»", "Берці ЦШК": "Берці «Цемент»", "Туфлі Гуцала": "Туфлі з Дикого, лаковані", "Мідна печатка": "Печатка з монетки", "Срібний ланцюжок": "Ланцюжок «Срібло-ніби»", "Золотий ланцюг": "Цєпура голдова", "Розумний годинник": "Годинник «Китай-смарт»", "Печатка арени": "Печатка «Авторитет»", "Сталевий браслет": "Браслєт «Залізяка»", "Перстень Гуцала": "Гайка Боса", "Жетон патрульного": "Жетон від патрульних", "Перстень Кривавого місяця": "Гайка «Пєтушина»", "Перстень Попелу": "Гайка з Бараків", "Кроси з «Чемпіона», ще з біркою": "Кроси зі Спорттоварів, ще з біркою"};
p=load();
if(p&&p.q&&!p.q.v2){const OLD=['m1','m2','m3','m4','m5','m6','m7','m8','m9','m10','m11','m12','m13','m14','m15','m16','m17','m18','m19','m20','m21','m22','m23'];
  const i=p.q.main||0;if(i>=OLD.length){p.q.main=MI('m24');if(p.seenAct>=7)p.seenAct=6;}else{p.q.main=MI(OLD[i]);}p.q.v2=1;}
if(p&&p.gen&&p.pv!==2){for(const g of p.gen){const b=Object.values(ITEMS).find(i=>!i.u&&i.name===g.base);if(b){g.price=Math.round(b.price*(1+(g.rar||0)*.9));if(ITEMS[g.id])ITEMS[g.id].price=g.price;}}p.pv=2;}
if(p&&!p.gv){p.talents=[];p.moves=[];p.talentOffer=null;p.gv=2;}if(p&&!p.moves)p.moves=[];if(p&&p.talents)talSync();
if(p){if(p.bag&&p.equip)for(const k in WARD_I){const nw=WARD_I[k],old=WARD_OLD[k];p.bag=p.bag.map(x=>x===old?nw:x);for(const sl in p.equip)if(p.equip[sl]===old){p.equip[sl]=null;if(!p.equip.charm)p.equip.charm=nw;else p.bag.push(nw);}}if(p.sg&&!p.sgv){for(const k in p.sg){const m=STIER[k]?gMax(k):0;while(p.sg[k]>m){p.sg[k]--;const C=FORGE_OLD[p.sg[k]];if(C){p.mat=(p.mat||0)+C.mat;p.gold+=C.gold;}}}p.sgv=1;}applySetGrades(p.sg);if(p.q)skipMain();p.bag=(p.bag||[]).filter(id=>ITEMS[id]||(p.gen||[]).some(g=>g.id===id));for(const k in p.equip){const id=p.equip[k];if(id&&!ITEMS[id]&&!(p.gen||[]).some(g=>g.id===id))p.equip[k]=null;}if(!p.q)p.q=initQ();if(!p.q.taken)p.q.taken=SIDE.filter(s=>/^s\d+$/.test(s.id)&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)).map(s=>s.id);if(!p.qi)p.qi={};if(!p.seen)p.seen=[...p.bag];if(p.streak==null)p.streak=0;if(!p.talents)p.talents=[];if(!p.tal3){p.talents=[];p.talentOffer=null;p.tal3=1;p.tal4=1;}if(!p.tal4){const a=p.talents[3],b=p.talents[4],rest=p.talents.slice(5);if(a){p.talents=p.talents.slice(0,3);if(b)p.talents.push(b,a,...rest);}p.tal4=1;}talSync();if(!p.gen)p.gen=[];p.gen.forEach(it=>{const nb=RENAME[it.base];if(nb){it.name=it.name.replace(it.base,nb);it.base=nb;}ITEMS[it.id]=it;});if(p.seenAct==null)p.seenAct=sceneAct()-1;if(!p.buffs)p.buffs={};retroSets();if(!p.loc||!DIST[p.loc])p.loc='center';regen(Math.max(0,(Date.now()-(p.lastTick||Date.now()))/1000));state.screen='city';rollOpps();}
if(p&&!p.rh)p.rh=[];
if(p&&p.qi){if(p.qi.karbkia){delete p.qi.karbkia;p.qi.basswar=1;}if(p.qi.karbcit){delete p.qi.karbcit;p.qi.bassiba=1;}}
if(p&&!p.kia)p.kia={s:0,f:0,ch:null,fl:{},d:0};
render();

// ---------- Тихий прогрів картинок: поки гравець на першому екрані, тягнемо те, що знадобиться у вкладках ----------
const WARM=[];
function warmImgs(){
  const s=new Set(['assets/ic3c.webp?v=2','assets/pt2h.webp?v=3','assets/ptrc.webp?v=5','assets/ptr2.jpg?v=1','assets/ptr3.jpg?v=1']);
  try{if(p)s.add(`assets/lpc/${RES(heroLook().spr)}.webp`);}catch(e){}
  document.querySelectorAll('[style*="--bg"]').forEach(e=>{const m=/url\(([^)]+)\)/.exec(e.getAttribute('style'));if(m)s.add(m[1].replace(/['"]/g,''));});
  try{if(p){const m=MAIN[p.q.main];s.add(BANNER[m?m.act:9]);s.add(bgPath(DIST[p.loc].bg));}}catch(e){}
  Object.values(BGS).forEach(x=>s.add(x));
  const q=[...s].filter(Boolean),idle=window.requestIdleCallback||(f=>setTimeout(f,50));
  const next=()=>{const src=q.shift();if(!src)return;const i=src.startsWith('assets/lpc/')?img(src):new Image();if(!i.src)i.src=src;WARM.push(i);
    if(i.complete)idle(next);else{i.addEventListener('load',()=>idle(next),{once:true});i.addEventListener('error',()=>idle(next),{once:true});}};
  next();next();
}
if(document.readyState==='complete')setTimeout(warmImgs,400);else addEventListener('load',()=>setTimeout(warmImgs,400),{once:true});
