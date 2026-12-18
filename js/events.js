// ---------- Події ----------
addEventListener('error',e=>{try{toast(TX.t('events.events')+(e.message||'?')+' ('+String(e.filename||'').split('/').pop()+':'+e.lineno+')')}catch(_){}});
document.addEventListener('input',ev=>{if(ev.target.id==='nm')draft.name=ev.target.value;});
document.addEventListener('click',async ev=>{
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
    case'create':{const n=draft.name.trim();if(!n){toast(TX.t('events.events.2'));$('nm').focus();return;}
      if(draft.free>0){toast(TX.t('events.events.3', [draft.free]));return;}
      if(!draft.cls){toast(TX.t('events.events.4'));return;}
      p={name:n,lvl:1,xp:0,gold:40,base:{...draft.base},free:0,hp:0,equip:{weapon:null,helmet:null,armor:null,belt:null,boots:null,ring:null,charm:null},bag:[],potions:2,wins:0,losses:0,bossKills:0,streak:0,q:initQ(),talents:[],moves:[],gv:2,talentPts:1,tal3:1,tal4:1,gen:[],evT:0,hideLow:false,seenAct:0,loc:'center',cls:draft.cls,pt:draft.pt||0,fem:draft.fem?1:0};
      p.equip.weapon=Object.values(ITEMS).find(x=>x.slot==='weapon').id;
      p.hp=maxHp();recoveryAt=Date.now();state.screen='city';state.tab='story';rollOpps();save();render();break;}
    case'claim':claim(k);break;
    case'dcls':draft.cls=k;render();break;
    case'dpt':draft.pt=+k;render();break;
    case'dsex':draft.fem=+k;draft.pt=0;render();break;
    case'psex':p.fem=+k;p.pt=0;save();render();break;
    case'ppt':p.pt=+k;save();render();break;
    case'pcls':if(PERK_P[k]&&!p.cls){p.cls=k;save();toast(TX.t('events.events.5', [k,PERK_P[k].n]));render();}break;
    case'choose':choose(+i);break;
    case'theme':setTheme(document.documentElement.dataset.th==='dark'?'light':'dark');render();break;
    case'wait':waitNext();state.tev=null;save();render();toast(TX.t('events.events.6', [clockTxt()]));break;
    case'msgok':p.q.msg=null;save();render();break;
    case'sabok':{const Z=sabSt(),S=SAB[Z.i];if(S&&p.lvl>=S.lvl){Z.heard=S.id;save();toast(TX.t('events.events.7'));}render();break;}
    case'zfight':{const Z=sabSt(),S=SAB[Z.i];if(S&&p.lvl>=S.lvl&&p.loc===S.loc&&Z.heard===S.id)startFight(sabFoe(S,Z.f));break;}
    case'kch':case'kgo':case'kfight':kiaAct(a,i);break;
    case'patchoff':{const Z=sabSt();Z.act=null;state.sel=null;save();render();break;}
    case'patch':{const Z=sabSt();if(Z.got.includes(k)){Z.act=k;state.sel=null;save();render();toast(TX.t('events.events.8', [PATCH[k].n]));}break;}
    case'sfight':{const m=curMain();if(m&&m.goal.t==='story'&&p.lvl>=m.lvl&&!p.q.won[m.id])startFight(storyFoe(m));break;}
    case'tab':if(state.tab==='char'&&k!=='char'){p.seen=[...new Set(p.bag)];state.sel=null;}state.tab=k;state.confirmReset=false;if(k==='tavern')maybeEvent();render();break;
    case'reroll':rollOpps();render();break;
    case'attack':{const e=i==='boss'?state.boss:state.opps[+i];if(e&&i!=='boss'&&hasT('legend')&&e.lvl<p.lvl&&Math.random()<.3){const g=Math.round((8+e.lvl*6)*dist().gold*(.8+Math.random()*.4));p.gold+=g;state.opps.splice(+i,1);toast(TX.t('events.events.9', [e.name,g]));save();render();break;}startFight(e);break;}
    case'inc':{const A=alloc();if(p.free-Object.values(A).reduce((a,b)=>a+b,0)>0){A[k]=(A[k]||0)+1;render();}break;}
    case'dec':{const A=alloc();if(A[k]>0){A[k]--;render();}break;}
    case'resetst':state.alloc=null;render();break;
    case'respec':state.confirmRespec=true;render();break;
    case'respecno':state.confirmRespec=false;render();break;
    case'respecok':{const n=respecRefund(),c=respecCost();if(!n||p.gold<c)return;p.gold-=c;const B=respecBase();for(const k in B)p.base[k]=Math.min(p.base[k],B[k]);p.free+=n;p.respec=(p.respec||0)+1;state.alloc=null;state.confirmRespec=false;p.hp=Math.min(p.hp,maxHp());toast(TX.t('events.events.10', [n]));save();render();break;}
    case'applyst':{const A=alloc(),n=Object.values(A).reduce((a,b)=>a+b,0);if(!n||n>p.free)return;const before=maxHp();for(const s in A)p.base[s]+=A[s];p.free-=n;p.hp+=Math.max(0,maxHp()-before);state.alloc=null;toast(TX.t('events.events.11', [n]));save();render();break;}
    case'equip':{const id=k&&p.bag.includes(k)?k:p.bag[+i],it=ITEMS[id];if(!it)return;const before=maxHp();p.bag.splice(p.bag.lastIndexOf(id),1);bagBack(p.equip[it.slot]);p.equip[it.slot]=id;p.hp=Math.min(maxHp(),p.hp+Math.max(0,maxHp()-before));save();render();break;}
    case'unequip':bagBack(p.equip[k]);p.equip[k]=null;p.hp=Math.min(p.hp,maxHp());save();render();break;
    case'sell':{const id=p.bag[+i];p.gold+=sellPr(ITEMS[id]);p.bag.splice(+i,1);toast(TX.t('events.events.12', [ITEMS[id].name]));
      if(id[0]==='g'&&!p.bag.includes(id)&&!Object.values(p.equip).includes(id))p.gen=p.gen.filter(g=>g.id!==id);save();render();break;}
    case'buy':{const it=ITEMS[k],M=MERCH[state.shopM];if(!it||!M||!dist().merch.includes(state.shopM)||!shopSells(M,it)||owned(it.id))return;const pr=shopPrice(M,it);if(p.gold<pr)return;p.gold-=pr;ACH_ST().sp+=pr;p.bag.push(it.id);toast(TX.t('events.events.13', [it.name]));save();render();break;}
    case'potion':{const M=MERCH[k],pr=M&&M.pot?potPrice(M):0;if(pr&&p.gold>=pr){p.gold-=pr;p.potions++;toast(TX.t('events.events.14'));save();render();}}break;
    case'buyqi':{const q=QI[k];if(!q||p.gold<q.pr||p.qi[k]||!qiNeeded(state.shopM).includes(k))return;p.gold-=q.pr;p.qi[k]=1;toast(TX.t('events.events.15', [q.n]));save();render();break;}
    case'take':take(k);break;
    case'npc':state.npc=k||null;render();break;
    case'eggok':state.egg=null;render();break;
    case'eggs':state.eggs=1;render();break;
    case'hidegear':p.hide=p.hide||{};p.hide[k]=!p.hide[k];save();render();break;
    case'eggsx':state.eggs=0;render();break;
    case'rename':{const v=($('rn')&&$('rn').value||'').trim();if(v.length<2){toast(TX.t('events.events.16'));break;}if(p.gold<RENAME_COST())break;p.gold-=RENAME_COST();p.name=v;ACH_ST().rn++;toast(TX.t('events.events.17', [v]));save();render();break;}
    case'mtitle':{state.mt=(state.mt||0)+1;if(state.mt>=7){state.mt=0;if(!egg('map',TX.t('egg.map.title'),TX.t('egg.map.text'),{item:EGGI.card})){toast(TX.t('events.events.18'));}render();}break;}
    case'inst':instStart(k);break;case'instgo':instGo();break;case'instquit':instQuit();break;case'instpot':instPot();break;
    case'equipset':state.sel=null;equipSet(k);break;
    case'kitwear':wearKit(+k);break;
    case'kitname':state.kitEdit=+k;render();setTimeout(()=>{const f=$('kitnm');if(f){f.focus();f.select();}},0);break;
    case'kitnameok':{const n=+k,f=$('kitnm'),v=f?f.value.trim().slice(0,24):'';if(p.kits&&p.kits[n]){if(v)p.kits[n].name=v;else delete p.kits[n].name;}state.kitEdit=null;save();render();break;}
    case'kitsave':{const n=+k;p.kits=p.kits||[null,null,null];if(p.kits[n]&&state.kitAsk!==n){state.kitAsk=n;render();break;}
      state.kitAsk=null;p.kits[n]={...p.equip,name:p.kits[n]?.name};toast('Комплект '+(n+1)+' збережено');save();render();break;}
    case'sel':{const [t,...r]=k.split(':'),key=r.join(':');state.sel=state.sel&&state.sel.t===t&&state.sel.k===key?null:{t,k:key};if(t==='b'){p.seen=p.seen||[];if(!p.seen.includes(key))p.seen.push(key);}
      closePops();b.classList.add('nohov');b.addEventListener('mouseleave',()=>b.classList.remove('nohov'),{once:true});if(state.sel){b.classList.add('on');const nw=b.querySelector('.bnew');if(nw)nw.remove();b.insertAdjacentHTML('beforeend',`<div class="epop ${t==='b'||t==='q'?'bpop':''}" data-act="pop">${selDetail()}</div>`);placePop();}break;}
    case'bagf':state.bagF=k;state.sel=null;render();break;
    case'bags':if(BAG_SORT.some(([x])=>x===k)){p.bagSort=k;state.sel=null;save();render();}break;
    case'league':{if(!leagueOn()||p.loc!=='negry')return;p.league=p.league||{rank:0,best:0,season:0};startFight(leagueFoe());break;}
    case'forge':{const Rq=forgeReq(k);if(!Rq||!Rq.full||!Rq.mat||!Rq.gold||!Rq.lvl)return;const e=kuzmich(sTier(k)-1);e.trial=k;
      startFight(e);if(state.screen==='fight'){p.gold-=Rq.C.gold;save();}break;}
    case'sleep':{if(p.inst){toast(TX.t('events.events.19'));break;}const c=sleepCost();if(p.tired>=1&&p.gold>=c){if(!c){const d=new Date().toDateString();if(!p.fs||p.fs.d!==d)p.fs={d,n:0};p.fs.n++;}p.gold-=c;p.tired=0;p.hp=maxHp();toast(TX.t('events.events.20'));save();render();}break;}
    case'heal':{if(p.inst){toast(TX.t('events.events.21'));break;}const m=maxHp(),cost=healCost(m-p.hp);if(p.gold>=cost){p.gold-=cost;p.hp=m;toast(TX.t('events.events.22'));save();render();}break;}
    case'reset1':state.confirmReset=true;render();break;
    case'reset0':state.confirmReset=false;render();break;
    case'reset2':if(!GameTab.active()||!await cloudWipe()||!GameTab.active())return;try{localStorage.removeItem(KEY)}catch(e){return}p=null;state={screen:'create',tab:'story',fight:null,opps:[],confirmReset:false};draft={name:'',base:{str:3,agi:3,int:3,end:3},free:6,cls:null};render();break;
    case'atk':state.fight.sel.atk=+i;state.fight.sel.potion=false;render();break;
    case'blk':state.fight.sel.blk=+i;render();break;
    case'drink':if(p.potions&&!state.fight.potCd){const s=state.fight.sel;s.potion=!s.potion;if(s.potion&&s.move&&s.move!=='guard')s.move=null;render();}break;
    case'go':doRound();break;
    case'travel':startTravel(k);break;case'walk':startTravel(k,1);break;
    case'mapinfo':state.mapSel=k;render();break;
    case'mdesc':document.querySelector('.minfo')?.scrollIntoView({behavior:'smooth',block:'start'});break;
    case'tev':travelAct(+i);break;
    case'arrive':arrive();break;
    case'buyset':{const it=ITEMS[k];if(!it||!it.set||owned(k))return;const pr=Math.round(it.price*2.5);if(p.gold<pr)return;p.gold-=pr;p.bag.push(k);toast(TX.t('events.events.23', [it.name]));save();render();break;}
    case'buyjunk':{const J=p.junk,it=J&&ITEMS[J.ids[+i]];if(!it||J.sold.includes(+i))return;const pr=Math.round(it.price*(p.loc==='negry'?.9:.75));if(p.gold<pr)return;p.gold-=pr;ACH_ST().sp+=pr;p.bag.push(it.id);J.sold.push(+i);toast(TX.t('events.events.24', [it.name]));save();render();break;}
    case'merch':state.shopM=k;render();break;
    case'cons':{const c=CONS[k],pr=c.pr(p.lvl),fx=c.now?[]:(c.fx||[k]);p.buffs=p.buffs||{};if(p.gold<pr||(c.now?!(p.tired>0):fx.every(x=>p.buffs[x])))return;p.gold-=pr;fx.forEach(x=>p.buffs[x]=1);if(c.tired)addTired(-c.tired);toast(c.now?TX.t('events.events.25', [c.n]):TX.t('events.events.26', [c.n]));save();render();break;}
    case'buyrare':{const R=p.rare&&ITEMS[p.rare.id];if(!R||p.rare.sold)return;const pr=Math.round(R.price*1.5);if(p.gold<pr)return;p.gold-=pr;p.bag.push(R.id);p.rare.sold=true;toast(TX.t('events.events.27', [R.name]));save();render();break;}
    case'scnext':{const sc=state.scene;if(!sc)break;const frs=scFr(sc);
      if(sc.i<frs.length-1){const from=sc.i++;if(!comicStep($('app'),sc,from))render();}else{if(!sc.frames)p.seenAct=sc.act;if(p.q.msg)p.q.msg.bg=sceneEndBg(sc);state.scene=null;save();render();}break;}
    case'scskip':if(state.scene){const sc=state.scene;if(!sc.frames)p.seenAct=sc.act;
      else if(sc.ending&&!scFr(sc)[sc.i].end){sc.i=scFr(sc).length-1;render();break;}if(p.q.msg)p.q.msg.bg=sceneEndBg(sc);state.scene=null;save();render();}break;
    case'replayend':state.scene={cut:'end',i:0,frames:endingCut(),act:9,ending:1};render();break;
    case'chest':if(state.fight&&!state.fight.chestOpen){const F0=state.fight;F0.chestShow=true;if(REDUCED){F0.chestOpen=true;F0.chestFx=1;render();break;}F0.chestOpen='shake';render();setTimeout(()=>{if(state.fight===F0&&F0.chestOpen==='shake'){F0.chestOpen=true;render();if(navigator.vibrate)try{navigator.vibrate(F0.over&&ITEMS[F0.over.loot].rar==2?[60,40,120]:40)}catch(e){}setTimeout(()=>{F0.chestFx=1;},1700);}},950);}break;
    case'chestclose':if(state.fight){state.fight.chestShow=false;state.fight.chestFx=1;render();}break;
    case'move':{const s=state.fight.sel;s.move=s.move===k?null:k;if(s.move&&s.move!=='guard')s.potion=false;render();break;}
    case'talent':pickGrow(k);save();render();break;
    case'talreset':{const c=talResetCost();if(!p.talents.length||p.gold<c)break;p.gold-=c;p.talents=[];p.moves=[];p.talentOffer=null;talSync();p.hp=Math.min(p.hp,maxHp());toast(TX.t('events.events.28'));save();render();break;}
    case'hidelow':p.hideLow=b.checked;save();render();break;
    case'bet':state.bet=+k;render();break;
    case'dice':{const bet=state.bet||25;if(p.gold<bet)return;const r6=()=>1+rndi(6),a=[r6(),r6()],c=[r6(),r6()],res=Math.sign(a[0]+a[1]-c[0]-c[1]);
      if(res<0)ACH_ST().dl+=bet;p.gold+=res*bet;state.dice={a,b:c,res,bet,fresh:true};if(a[0]===1&&a[1]===1)egg('dice',TX.t('egg.dice.title'),TX.t('egg.dice.text'),{potions:3,gold:111});if(a[0]===6&&a[1]===6&&p.lvl>=5&&!owned(SETI.wolfFang)){p.bag.push(SETI.wolfFang);state.dice.jack=true;}if(res>0&&p.lvl>=2&&!owned(SETI.secondBelt)&&Math.random()<.06){p.bag.push(SETI.secondBelt);state.dice.belt=true;}save();render();state.dice.fresh=false;break;}
    case'bout':{const B=state.bout,bet=state.bet||25;if(!B||B.win||p.gold<bet)return;const r=simBout(B.a,B.b);B.win=r.win;
      const won=r.win===k,pay=Math.round(bet*B.odds[k])-bet;p.gold+=won?pay:-bet;let hood='';if(won&&B.odds[k]>=2&&p.lvl>=13&&!owned(SETI.moonHood)){p.bag.push(SETI.moonHood);hood=' <span class="pts">Букмекер, скривившись, додає до виграшу «Капюшон-гребінь».</span>';}
      B.text=`${esc(B[r.win].name)} ${TX.t('events.events.29')} ${r.rounds} ${TX.t('events.events.30')} ${won?`<span class="pts">${TX.t('events.events.31')}${pay} ${TX.t('events.events.32')}</span>`:`<span class="foe">${TX.t('events.events.33')}${bet}.</span>`}`+hood;save();render();break;}
    case'newbout':state.bout=makeBout();render();break;
    case'ev':evAct(+i);break;
    case'evok':state.tev=null;render();break;
    case'flee':if(!state.fight.over){state.fight.fled=1;finish('lose');Stage.q=[];Stage.onDone=null;state.fight.shown=true;render();save();}break;
    case'fnext':{const F=state.fight;if(!F||!F.over)break;const o=F.over;let e=null;
      if(o.ins&&o.ins.next&&p.inst)e=instFoe(p.inst.k,p.inst.stage);else if(o.zs&&o.zs.next){const Z=sabSt(),S=SAB[Z.i];if(S)e=sabFoe(S,Z.f);}else if(o.ks&&o.ks.next){const S=kiaCur();if(S&&kiaFoes(S))e=kiaFoe(S);}
      if(!e)break;if(p.hp<maxHp()*.3&&!e.inst){toast(TX.t('events.events.34'));break;}state.fight=null;save();startFight(e);break;}
    case'leave':{const F=state.fight;if(F.enemy.story||F.enemy.kia||F.over.qs.length)state.tab='story';if(F.enemy.inst)state.tab='arena';recoveryAt=Date.now();state.screen='city';state.fight=null;rollOpps();state.boss=null;save();render();SCR().scrollTo(0,0);break;}
  }
});
function placeTip(row){const t=row&&row.querySelector('.tipbox');if(!t)return;t.classList.remove('up');t.style.left='0px';
  requestAnimationFrame(()=>{const b=t.getBoundingClientRect(),rr=row.getBoundingClientRect();if(!b.height)return;
    if(b.bottom>innerHeight-8&&rr.top-b.height-6>8)t.classList.add('up');
    const b2=t.getBoundingClientRect(),vw=document.documentElement.clientWidth;if(b2.right>vw-8)t.style.left=Math.round(vw-8-b2.right)+'px';
    if(b2.left<8)t.style.left=Math.round(8-b2.left+parseFloat(t.style.left||0))+'px';});}
document.addEventListener('mouseover',ev=>{if(matchMedia('(hover:none)').matches)return;const r=ev.target.closest&&ev.target.closest('.irow');if(r&&!ev.target.closest('.eyeb')&&(!r.contains(ev.relatedTarget)||ev.relatedTarget?.closest?.('.eyeb')))placeTip(r);});
document.addEventListener('click',ev=>{if(!matchMedia('(hover:none)').matches)return;const r=ev.target.closest&&ev.target.closest('.irow');const was=r&&r.classList.contains('tipon');document.querySelectorAll('.irow.tipon').forEach(x=>x.classList.remove('tipon'));if(!r||was||r.matches('.etile,.btile')||!r.querySelector('.tipbox')||ev.target.closest('button,[data-act]:not(.irow)'))return;r.classList.add('tipon');placeTip(r);});
document.addEventListener('focusin',ev=>{const w=ev.target.closest&&ev.target.closest('.icw');if(w)placeTip(w.closest('.irow'));});
document.addEventListener('keydown',ev=>{
  if(ev.target&&ev.target.id==='kitnm'){if(ev.key==='Enter'){ev.preventDefault();document.querySelector('[data-act="kitnameok"]')?.click();}else if(ev.key==='Escape'){state.kitEdit=null;render();}return;}
  if(state.screen!=='fight'||!state.fight||state.fight.over||Stage.busy()||ev.target.tagName==='INPUT')return;
  const s=state.fight.sel,key=ev.key.toUpperCase();
  if(/^[1-5]$/.test(key)){s.atk=+key-1;s.potion=false;render();}
  else if('QWERT'.includes(key)&&key.length===1){s.blk='QWERT'.indexOf(key);render();}
  else if('ZXC'.includes(key)&&key.length===1){const k=(p.moves||[])['ZXC'.indexOf(key)];if(k&&state.fight.rage>=mvCost(k)){s.move=s.move===k?null:k;if(s.move&&s.move!=='guard')s.potion=false;render();}}
  else if(key==='ENTER'||key===' '){ev.preventDefault();doRound();}
});
// Таймер лише будить гру. Після сну телефона один виклик може охопити години.
function recoveryTick(){
  if(!GameTab.active()||!p||state.screen==='create'||$('cloudm'))return;
  const now=Date.now();
  if(state.screen==='city'){
    const hp=p.hp,tired=p.tired||0,penalty=tiredPen();
    const m=recoverUntil(now);
    if(p.hp!==hp){
      const fill=$('hpFill'),text=$('hpText');
      if(fill)fill.style.width=(p.hp/m*100)+'%';
      if(text)text.textContent=Math.floor(p.hp)+' / '+m;
      const heal=document.querySelector('[data-act="heal"]');
      if(heal){
        const cost=healCost(m-p.hp);
        heal.disabled=!cost||p.gold<cost;
        heal.textContent=cost?TX.t('raids.viewTavern.15',[cost]):TX.t('raids.viewTavern.14');
      }
    }
    if(tired!==(p.tired||0)){
      const fill=$('tiredFill'),text=$('tiredText'),level=TIRED_W[tiredPen()];
      if(fill){fill.style.width=p.tired+'%';fill.parentElement.title=level;}
      if(text)text.textContent=level+' · '+Math.round(p.tired)+'%';
    }
    const ready=m!=null&&state.tab==='arena'&&hp<m*.3&&p.hp>=m*.3;
    const rested=penalty!==tiredPen()||(tired>=1&&p.tired<1)||(tired>0&&!p.tired);
    if(!state.scene&&!state.travel&&(ready||(rested&&['char','tavern','shop'].includes(state.tab))))render();
  }
  if(now-(p.lastTick||0)>5000)save();
}
setInterval(recoveryTick,1000);
document.addEventListener('visibilitychange',recoveryTick);
addEventListener('pageshow',recoveryTick);
addEventListener('focus',recoveryTick);


// Пряма мова в оповіді: «…» після двокрапки чи на початку речення → новий рядок з тире
function dlgify(s){const seg=dlgSeg(s);if(!seg)return s;
  return seg.map(([t,x])=>(t==='s'?'— ':'')+x.trim()).filter(x=>x&&x!=='— ').join('<br>');}
function dlgNode(n){if(n.nodeType!==1)return;const L=n.matches&&n.matches('p.say')?[n]:[...n.querySelectorAll('p.say')];
  for(const e of L){if(e.dataset.dl)continue;e.dataset.dl=1;const h=e.innerHTML.trim();if(h[0]==='«'){let d=0,j=0;for(;j<h.length;j++){if(h[j]==='«')d++;else if(h[j]==='»'&&--d===0)break;}if(j===h.length-1)continue;}const v=dlgify(h);if(v!==h)e.innerHTML=v;}}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(dlgNode);}).observe(document.body,{subtree:true,childList:true});

// ---------- Старт ----------
const RENAME={"Кроси Булата":"Кроси Блата","Ножара Клімашевича":"Ножара Сєрьоги","Кепка Клімашевича з дірочкою":"Кепка Сєрьоги з дірочкою","Ремінь Аліка":"Ремінь Лумича","Атлетичний пояс Петровича":"Атлетичний пояс Миколайовича","Папір Тарасник":"Папір","Гайка Гуцала":"Гайка Боса","Гайка Ромічя":"Гайка Боса","Кросівки Роміча, тікали від усіх":"Кросівки Вєталя, тікали від усіх","Гайка Попелу":"Гайка з Бараків","Дубовий кийок": "Битка з Базарчіка", "Ніж мисливця": "Ножик від мамки", "Бойова сокира": "Розочка з-під «Рогані»", "Шабля": "Ланцюг з «Аїста»", "Булава з шипами": "Кастет «П’ятірня»", "Ятаган": "Нунчаки як у Брюса", "Двосічна сокира": "Мачете для бур’яну", "Рапіра": "Телескопічка", "Бойовий молот": "Арматурина з ЦШК", "Клинок бурі": "Ключка, шо від сусіда", "Сокира ката": "Сокирка з пожарного щита", "Місячний серп": "Ланцюг «Карбон»", "Палаш вартового": "Гумовий «демократизатор»", "Кістяний стилет": "Заточка з ложки", "Сокира Попелу": "Мачете «Рембо»", "Шабля світанку": "Нунчаки золоті, як зуби", "Шкіряний каптур": "Бейс", "Залізний шолом": "Каска з будівництва", "Шолом з наносником": "Мотошолом без візора", "Рогатий шолом": "Маска «Джейсон з Посьолка»", "Шолом арени": "Боксерський шлем «Пацан»", "Шолом сотника": "Шолом «Тактікул»", "Вінець полум’я": "Бейс «Голда»", "Стьобана куртка": "Пусєр", "Кольчуга": "Кожанка «Бригада»", "Лускатий обладунок": "Куртка байкера зі Здовбиці", "Панцир гладіатора": "Броник", "Латний нагрудник": "Броник «Холодильник»", "Бригантина": "Тактікул-куртка", "Обладунок чемпіона": "Куртка чемпіона району", "Мотузяний пояс": "Ремінь з Базарчіка", "Шкіряний пас": "Ремінь «Дольче-Габана»", "Пояс із бляхами": "Ремінь від діда-прапора", "Пояс чемпіона": "Пояс чемпіона Здовбиці", "Пояс із драконячої шкіри": "Ремінь «Черепушка»", "Пас вершника": "Ремінь «Ява»", "Постоли": "Капці «Спорт»", "Чоботи": "Кроси «Найк» з Базару", "Окуті чоботи": "Берці від дядька", "Поножі вітру": "Кроси «Бігом звідси»", "Чоботи гонця": "Кроси доставщика", "Чоботи бурі": "Берці «Буря»", "Мідний перстень": "Печатка з монетки", "Перстень вовка": "Ланцюжок «Срібло-ніби»", "Перстень ведмедя": "Цєпура голдова", "Перстень віщуна": "Годинник «Китай-смарт»", "Перстень вовкулаки": "Браслєт «Залізяка»", "Перстень Князя": "Гайка Боса", "Тесак Різника": "Ножара Сєрьоги", "Значок варти": "Жетон від патрульних", "Оберіг Мирослава": "Брелок Тохи", "Гнилозубий кинджал": "Ніж для карасів", "Шолом Ратмира": "Балаклава Вампіра", "Чорний панцир": "Чорний броник Вампіра", "Чоботи Ярини": "Кроси Блата", "Пояс Близнюків": "Ремінь Лумича", "Дерев’яна бита": "Битка з Базарчіка", "Кухонний ніж": "Ножик від мамки", "Розочка": "Розочка з-під «Рогані»", "Велосипедний ланцюг": "Ланцюг з «Аїста»", "Кастет": "Кастет «П’ятірня»", "Нунчаки": "Нунчаки як у Брюса", "Мачете": "Мачете для бур’яну", "Телескопічна палиця": "Телескопічка", "Арматура": "Арматурина з ЦШК", "Хокейна ключка": "Ключка, шо від сусіда", "Пожежна сокирка": "Сокирка з пожарного щита", "Карбоновий ланцюг": "Ланцюг «Карбон»", "Гумова палиця": "Гумовий «демократизатор»", "Заточка": "Заточка з ложки", "Бойове мачете": "Мачете «Рембо»", "Золоті нунчаки": "Нунчаки золоті, як зуби", "Ніж Кліми": "Ножара Сєрьоги","Ножара Кліми":"Ножара Сєрьоги","Кепка Кліми з дірочкою":"Кепка Сєрьоги з дірочкою","Мотоботи Богуша-молодшого":"Мотоботи Палича-молодшого","Чоботи Богуша":"Чоботи Палича","Пояс-гаманець Підсебестьяновича":"Пояс-гаманець Джаста", "Браконьєрський ніж": "Ніж для карасів", "Вовчий ніж": "Ніж «Staff»", "Червоний ланцюг": "Ланцюг «Пєтушиний гребінь»", "Кепка": "Бейс", "Будівельна каска": "Каска з будівництва", "Мотошолом": "Мотошолом без візора", "Хокейна маска": "Маска «Джейсон з Посьолка»", "Боксерський шолом": "Боксерський шлем «Пацан»", "Тактичний шолом": "Шолом «Тактікул»", "Золота кепка": "Бейс «Голда»", "Вовчий капюшон": "Капюшон «Staff»", "Каска ЦШК": "Каска, шо пахне цементом", "Червоний капюшон": "Капюшон-гребінь", "Кепка Гуцала": "Бейс з Дикого", "Спортивна кофта": "Пусєр", "Шкіряна куртка": "Кожанка «Бригада»", "Мотокуртка": "Куртка байкера зі Здовбиці", "Бронежилет": "Броник", "Важкий бронежилет": "Броник «Холодильник»", "Тактична куртка": "Тактікул-куртка", "Куртка чемпіона": "Куртка чемпіона району", "Чорний бронежилет": "Чорний броник Вампіра", "Вовча куртка": "Куртка «Staff»", "Спецівка ЦШК": "Спецовка, шо стоїть сама", "Пальто Гуцала": "Пальто з Дикого", "Ремінь із Базару": "Ремінь з Базарчіка", "Шкіряний ремінь": "Ремінь «Дольче-Габана»", "Армійський ремінь": "Ремінь від діда-прапора", "Чемпіонський пояс": "Пояс чемпіона Здовбиці", "Ремінь із черепом": "Ремінь «Черепушка»", "Байкерський ремінь": "Ремінь «Ява»", "Пояс монтажника": "Пояс монтажника, шо не мився", "Червоний ремінь": "Ремінь «Пєтух»", "Капці": "Капці «Спорт»", "Кросівки": "Кроси «Найк» з Базару", "Берці": "Берці від дядька", "Бігові кросівки": "Кроси «Бігом звідси»", "Кросівки кур’єра": "Кроси доставщика", "Кросівки Булата": "Кроси Блата", "Вовчі кросівки": "Кроси «Staff»", "Берці ЦШК": "Берці «Цемент»", "Туфлі Гуцала": "Туфлі з Дикого, лаковані", "Мідна печатка": "Печатка з монетки", "Срібний ланцюжок": "Ланцюжок «Срібло-ніби»", "Золотий ланцюг": "Цєпура голдова", "Розумний годинник": "Годинник «Китай-смарт»", "Печатка арени": "Печатка «Авторитет»", "Сталевий браслет": "Браслєт «Залізяка»", "Перстень Гуцала": "Гайка Боса", "Жетон патрульного": "Жетон від патрульних", "Перстень Кривавого місяця": "Гайка «Пєтушина»", "Перстень Попелу": "Гайка з Бараків", "Кроси з «Чемпіона», ще з біркою": "Кроси зі Спорттоварів, ще з біркою"};
p=load();
if(p&&!p.sync)p.sync={dirty:true,serial:0};
if(p&&p.q&&!p.q.v2){const OLD=['m1','m2','m3','m4','m5','m6','m7','m8','m9','m10','m11','m12','m13','m14','m15','m16','m17','m18','m19','m20','m21','m22','m23'];
  const i=p.q.main||0;if(i>=OLD.length){p.q.main=MI('m24');if(p.seenAct>=7)p.seenAct=6;}else{p.q.main=MI(OLD[i]);}p.q.v2=1;p.q.v3=1;}
// v2 saved an array index. Resolve it against the order before the four insertions.
if(p&&p.q&&!p.q.v3){
  const old='m1 m2 m3 m4 m5 m6 m6a m6b m7 m8 m9 m10 m11 m11z m12 m13 m14 m15 m16 m17 m18 m19 m20 m20t m21 m21w m22 m22r m23 m24 m25 m25f m26 m27h m27w m28 m29 m30r m30j m31r m32 m33 m34 m35 m36r m36j m37b'.split(' ');
  const current=old[p.q.main];
  p.q.main=current?MI(current):MAIN.length;
  p.q.v3=1;
}
if(p&&p.gen&&p.pv!==2){for(const g of p.gen){const b=Object.values(ITEMS).find(i=>!i.u&&(i.original||i.name)===g.base);if(b){g.price=Math.round(b.price*(1+(g.rar||0)*.9));if(ITEMS[g.id])ITEMS[g.id].price=g.price;}}p.pv=2;}
if(p&&!p.gv){p.talents=[];p.moves=[];p.talentOffer=null;p.gv=2;}if(p&&!p.moves)p.moves=[];if(p&&p.talents)talSync();
if(p){if(p.bag&&p.equip)for(const k in WARD_I){const nw=WARD_I[k],old=WARD_OLD[k];p.bag=p.bag.map(x=>x===old?nw:x);for(const sl in p.equip)if(p.equip[sl]===old){p.equip[sl]=null;if(!p.equip.charm)p.equip.charm=nw;else p.bag.push(nw);}}if(p.sg&&!p.sgv){for(const k in p.sg){const m=STIER[k]?gMax(k):0;while(p.sg[k]>m){p.sg[k]--;const C=FORGE_OLD[p.sg[k]];if(C){p.mat=(p.mat||0)+C.mat;p.gold+=C.gold;}}}p.sgv=1;}applySetGrades(p.sg);if(p.q)skipMain();p.bag=(p.bag||[]).filter(id=>ITEMS[id]||(p.gen||[]).some(g=>g.id===id));for(const k in p.equip){const id=p.equip[k];if(id&&!ITEMS[id]&&!(p.gen||[]).some(g=>g.id===id))p.equip[k]=null;}if(!p.q)p.q=initQ();if(!p.q.taken)p.q.taken=SIDE.filter(s=>/^s\d+$/.test(s.id)&&p.lvl>=s.lvl&&!p.q.done.includes(s.id)).map(s=>s.id);if(!p.qi)p.qi={};if(!p.seen)p.seen=[...p.bag];if(p.streak==null)p.streak=0;if(!p.talents)p.talents=[];if(!p.tal3){p.talents=[];p.talentOffer=null;p.tal3=1;p.tal4=1;}if(!p.tal4){const a=p.talents[3],b=p.talents[4],rest=p.talents.slice(5);if(a){p.talents=p.talents.slice(0,3);if(b)p.talents.push(b,a,...rest);}p.tal4=1;}talSync();if(!p.gen)p.gen=[];p.gen.forEach(it=>{const nb=RENAME[it.base];if(nb){it.name=it.name.replace(it.base,nb);it.base=nb;}ITEMS[it.id]=it;});if(p.seenAct==null)p.seenAct=sceneAct()-1;if(!p.buffs)p.buffs={};retroSets();if(!p.loc||!DIST[p.loc])p.loc='center';recoverUntil(Date.now());state.screen='city';rollOpps();}
if(p&&!p.rh)p.rh=[];
if(p)autoCharm();
if(p&&!p.kits)p.kits=[null,null,null];
if(p&&!p.hide)p.hide={charm:1}; // артефакт за замовчуванням не видно на персонажі
if(p&&p.qi){if(p.qi.karbkia){delete p.qi.karbkia;p.qi.basswar=1;}if(p.qi.karbcit){delete p.qi.karbcit;p.qi.bassiba=1;}}
if(p&&!p.kia)p.kia={s:0,f:0,ch:null,fl:{},d:0};
render();

// ---------- Тихий прогрів картинок: поки гравець на першому екрані, тягнемо те, що знадобиться у вкладках ----------
const WARM=[];
function warmImgs(){
  const s=new Set(['assets/ic3c.webp?v=2','assets/ptrc.webp?v=7','assets/ptr2.jpg?v=1','assets/ptr3.jpg?v=1']);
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
