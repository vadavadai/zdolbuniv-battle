const Cloud={st:'off',user:null,db:null,auth:null,t:null,hold:false,pend:null,view:null,code:'',err:''};

// --- Пакування сейву в короткий рядок: gzip + base64 ---
async function zbPack(s){
  const b=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  let bin='';for(let i=0;i<b.length;i+=0x8000)bin+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));
  return'ZB1:'+btoa(bin);}
async function zbUnpack(c){
  c=String(c||'').replace(/\s+/g,'');if(!c.startsWith('ZB1:'))throw new Error('bad');
  const bin=atob(c.slice(4)),b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);
  const s=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const o=JSON.parse(s);if(!o||typeof o!=='object'||!o.name||!o.equip)throw new Error('bad');return s;}

// Версії належать конкретному документу. null означає, що цю копію
// ще не читали. Для документа старого формату версія дорівнює нулю.
const CODE_AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codeFmt=c=>c.slice(0,4)+'-'+c.slice(4);
const codeNorm=v=>String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const heroRef=c=>Cloud.db.collection('heroes').doc(c);
const cloudRef=()=>Cloud.db.collection('saves').doc(Cloud.user.uid);
const cloudMeta=o=>({n:o.name,l:o.lvl||1,t:o.lastTick||0,gold:o.gold});
const version=c=>c?.rev??0;
let generation=0,flight=null,queued=false,ready=false,resetting=false;
function current(epoch,player){
 return GameTab.active()&&generation===epoch&&p===player;
}
function targets(o){
 const s=o?.sync||{},list=[];
 if(Cloud.user){
  const uid=Cloud.user.uid;
  list.push({key:'account',ref:cloudRef(),uid,seen:s.uid===uid?s.account:null});
 }
 if(o?.hcode)list.push({key:'hero',ref:heroRef(o.hcode),code:o.hcode,seen:s.code===o.hcode?s.hero:null});
 return list;
}
function remember(o,target,rev){
 const s=o.sync??={};
 if(target.uid)s.uid=target.uid;
 if(target.code)s.code=target.code;
 s[target.key]=rev;
}
// Оновити лише метадані. За час мережевого запиту міг завершитися ще один бій.
function persistSync(player,update){
 if(!GameTab.active()||p!==player)return;
 const local=load();if(!local)return;
 for(const o of [player,local])update(o);
 localStorage.setItem(KEY,JSON.stringify(local));
}
function conflict(target,c,paired=[]){
 if(!GameTab.active()||Cloud.pend)return;
 Cloud.hold=true;clearTimeout(Cloud.t);
 cloudAsk({...c,target,paired,missing:!c},cloudMeta(p));
}
function replaceSave(o){
 if(!GameTab.active())return;
 localStorage.setItem(KEY,JSON.stringify(o));
 GameTab.stop();location.reload();
}
async function unpackSave(c,target){
 const o=JSON.parse(await zbUnpack(c.d));
 // З публічного коду не приймаємо відомості про версію акаунта.
 const hero=o.sync?.hero;
 o.sync={dirty:false};
 if(target.code)o.hcode=target.code;
 else if(o.hcode&&Number.isSafeInteger(hero)){o.sync.code=o.hcode;o.sync.hero=hero}
 remember(o,target,version(c));return o;
}
async function takeCloud(c){
 const epoch=generation,player=p;
 const o=await unpackSave(c,c.target);
 if(!current(epoch,player))return;
 if(c.target.code&&Cloud.user&&player?.sync?.uid===Cloud.user.uid){
  remember(o,{uid:Cloud.user.uid,key:'account'},player.sync.account);
  o.sync.dirty=true;
 }
 replaceSave(o);
}
async function codeRead(v){
 v=String(v||'').trim();
 if(/^ZB1:/i.test(v)){
  const o=JSON.parse(await zbUnpack(v));delete o.hcode;delete o.syncT;o.sync={dirty:true};return o;
 }
 const code=codeNorm(v);if(!/^[A-Z2-9]{8}$/.test(code)||!Cloud.db)throw Error('bad');
 const snap=await heroRef(code).get({source:'server'});if(!snap.exists)throw Error('bad');
 return unpackSave(snap.data(),{key:'hero',code});
}
async function heroMake(){
 if(!GameTab.active()||!ready||!p||p.hcode||Cloud.hold)return;
 const epoch=generation,player=p;
 for(let i=0;i<5;i++){
  const code=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>CODE_AB[x&31]).join('');
  if((await heroRef(code).get({source:'server'})).exists)continue;
  if(!current(epoch,player)||Cloud.hold||p.hcode)return;
  p.hcode=code;remember(p,{code,key:'hero'},null);save();
  await heroPush();return;
 }
 throw Error('busy');
}

// Перевірка під час входу, після перезавантаження та відновлення мережі.
// Якщо обидва документи містять ту саму копію, вистачить одного вибору.
function pairedCopies(list,snaps,i){
 const doc=snaps[i].data();
 return list.flatMap((target,j)=>j!==i&&snaps[j].exists&&doc.d===snaps[j].data().d
   ? [{target,rev:version(snaps[j].data())}]:[]);
}
async function cloudPull(){
 if(!GameTab.active()||!ready||!Cloud.db||Cloud.pend||resetting||!navigator.onLine)return;
 const epoch=++generation,player=p,list=targets(p);
 Cloud.hold=true;clearTimeout(Cloud.t);
 try{
  const snaps=await Promise.all(list.map(t=>t.ref.get({source:'server'})));
  if(!current(epoch,player))return;
  let create=false;
  for(const [i,target] of list.entries()){
   const c=snaps[i].exists?snaps[i].data():null;
   if(!c){
    if(target.seen!=null){conflict(target,null);return}
    create=true;continue;
   }
   if(!player){await takeCloud({...c,target});return}
   if(target.seen===version(c))continue;
   // Старий локальний сейв можна прив'язати автоматично лише за точного збігу.
   if(target.seen==null&&version(c)===0&&await zbUnpack(c.d)===localStorage.getItem(KEY)){
    if(!current(epoch,player))return;
    persistSync(player,o=>remember(o,target,0));continue;
   }
   if(current(epoch,player))conflict(target,c,pairedCopies(list,snaps,i));
   return;
  }
  Cloud.hold=false;Cloud.err='';cloudRe();
  if(player&&(create||player.sync?.dirty))await cloudPush();
 }catch{
  if(current(epoch,player)){Cloud.hold=false;Cloud.err=TX.t('cloud.cloudPull');cloudRe()}
 }
}

async function commitSave(epoch,player){
 const saved=load();if(!saved)return;
 const list=targets(saved);if(!list.length)return;
 const payload={...saved};delete payload.sync;delete payload.syncT;
 const hero=list.find(t=>t.code);
 if(hero)payload.sync={code:hero.code,hero:(hero.seen??0)+1};
 const d=await zbPack(JSON.stringify(payload));
 function check(){
  if(!current(epoch,player)||Cloud.hold||resetting||!navigator.onLine||player.hcode!==saved.hcode)throw Error('cancelled');
 }
 check();
 const clash=await Cloud.db.runTransaction(async tx=>{
  check();
  const snaps=await Promise.all(list.map(t=>tx.get(t.ref)));
  check();
  for(const [i,target] of list.entries()){
   const c=snaps[i].exists?snaps[i].data():null;
   if(c?target.seen!==version(c):target.seen!=null)return {target,c,paired:c?pairedCopies(list,snaps,i):[]};
  }
  for(const target of list){
   const doc={d,n:saved.name,l:saved.lvl||1,t:saved.lastTick||Date.now(),rev:(target.seen??0)+1};
   if(target.uid)doc.at=firebase.firestore.FieldValue.serverTimestamp();
   tx.set(target.ref,doc);
  }
  return null;
 });
 if(!current(epoch,player))return;
 if(clash){conflict(clash.target,clash.c,clash.paired);return}
 persistSync(player,o=>{
  for(const t of list)remember(o,t,(t.seen??0)+1);
  o.sync.dirty=o.sync.serial!==saved.sync?.serial;
 });
 Cloud.err='';cloudRe();
}
function cloudPush(){
 if(!GameTab.active()||!ready||!Cloud.db||!p||Cloud.hold||resetting||!navigator.onLine)return;
 clearTimeout(Cloud.t);Cloud.t=null;
 if(flight){queued=true;return flight}
 const epoch=generation,player=p;
 flight=commitSave(epoch,player).catch(()=>{
  if(current(epoch,player)){Cloud.err=TX.t('cloud.cloudPush');cloudRe()}
 }).finally(()=>{
  flight=null;
  if(queued){queued=false;cloudQ()}
 });
 return flight;
}
function heroPush(){if(GameTab.active()&&p?.hcode)return cloudPush()}
function cloudQ(){
 if(!GameTab.active()||!ready||Cloud.hold||!p||(!Cloud.user&&!p.hcode))return;
 clearTimeout(Cloud.t);Cloud.t=setTimeout(cloudPush,5000);
}
async function cloudWipe(){
 if(!GameTab.active()||Cloud.hold||resetting)return false;
 if(!Cloud.user)return true;
 const epoch=generation,player=p;
 resetting=true;clearTimeout(Cloud.t);
 try{
  if(flight)await flight;
  if(!current(epoch,player)||Cloud.hold)return false;
  const target=targets(p)[0];
  const clash=await Cloud.db.runTransaction(async tx=>{
   const snap=await tx.get(target.ref);
   if(!current(epoch,player))throw Error('cancelled');
   if(!snap.exists)return null;
   if(target.seen!==version(snap.data()))return snap.data();
   tx.delete(target.ref);return null;
  });
  if(!current(epoch,player))return false;
  if(clash){conflict(target,clash);return false}
  return true;
 }catch{toast(TX.t('cloud.cloudPush'));return false}
 finally{resetting=false}
}

// --- Firebase ---
function cloudJs(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
async function cloudInit(){
  if(!FB_CFG||location.protocol==='file:')return;
  Cloud.st='load';cloudRe();
  try{
    const b=`https://www.gstatic.com/firebasejs/${FB_V}/`;
    await cloudJs(b+'firebase-app-compat.js');
    await Promise.all([cloudJs(b+'firebase-auth-compat.js'),cloudJs(b+'firebase-firestore-compat.js')]);
    firebase.initializeApp(FB_CFG);Cloud.auth=firebase.auth();Cloud.db=firebase.firestore();if(GameTab.active())void TextStore.refresh(Cloud.db);
    Cloud.auth.getRedirectResult().catch(()=>{});
    Cloud.auth.onAuthStateChanged(u=>{
      if(!GameTab.active())return;
      generation++;ready=true;Cloud.user=u;Cloud.st=u?'in':'out';
      document.getElementById('cloudm')?.remove();Cloud.pend=null;Cloud.hold=false;
      cloudRe();cloudPull();
    });
  }catch(e){Cloud.st='off';Cloud.db=null;cloudRe();}
}
async function cloudIn(){
  const pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
  try{await Cloud.auth.signInWithPopup(pr);}
  catch(e){const c=e&&e.code||'';if(/popup-blocked|operation-not-supported/.test(c))Cloud.auth.signInWithRedirect(pr);else if(!/popup-closed|cancelled-popup/.test(c))toast(TX.t('cloud.cloudIn'));}
}

// --- Вибір, коли в хмарі інший сейв ---
const cloudWhen=t=>t?new Date(t).toLocaleString('uk-UA',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'—';
function cloudAsk(c,m){
  Cloud.pend=c;const w=document.createElement('div');w.className='cloudm';w.id='cloudm';
  w.innerHTML=`<div class="panel" style="display:flex;flex-direction:column;gap:12px"><h2>${TX.t('cloud.cloudAsk')}</h2>
    <dl class="kv"><dt>${TX.t('cloud.cloudAsk.2')}</dt><dd>${esc(c.n||'?')}${TX.t('cloud.cloudAsk.3')} ${c.l||1} · ${cloudWhen(c.t)}</dd><dt>${TX.t('cloud.cloudAsk.4')}</dt><dd>${esc(m.n||'?')}${TX.t('cloud.cloudAsk.5')} ${m.l||1} · ${cloudWhen(m.t)}</dd></dl>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn main" data-cl="take">${TX.t('cloud.cloudAsk.6')}</button><button class="btn" data-cl="keep">${TX.t('cloud.cloudAsk.7')}</button></div></div>`;
  if(c.missing){
    w.querySelector('[data-cl="take"]').hidden=true;
    w.querySelector('dd').textContent='Хмарне збереження видалено';
  }
  w.style.zIndex='110000';
  document.body.appendChild(w);
  w.querySelector('button:not([hidden])').focus();
}

// --- Панель у таверні та на екрані створення ---
// На першому екрані — без рамки, скромним рядком праворуч від заголовка.
function cloudLine(){
  const C=Cloud,b=[];let h='<div class="lbl">Вже маєш героя?</div>';
  if(C.st==='in'){h+=`<div class="muted">${esc(C.user.email||C.user.displayName||'')}</div>`;b.push(`<button class="btn sm" data-cl="out">${TX.t('cloud.cloudLine')}</button>`);}
  if(C.st==='out')b.push(`<button class="btn sm" data-cl="in">${TX.t('cloud.cloudLine.2')}</button>`);
  b.push(`<button class="btn sm" data-cl="imp">${TX.t('cloud.cloudLine.3')}</button>`);
  h+=`<div class="row">${b.join('')}</div>`;
  if(C.err)h+=`<div class="muted">${esc(C.err)}</div>`;
  if(C.view==='imp')h+=`<div class="row"><input class="fld" id="cloudin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7M2-QXP4"><button class="btn sm" data-cl="load">${TX.t('cloud.cloudLine.4')}</button></div>`;
  return`<div id="cloudp" class="cloudline">${h}</div>`;
}
function cloudPanel(){
  if(!p)return cloudLine();
  const C=Cloud;let h='';
  const who=C.st==='in'?esc(C.user.email||C.user.displayName||''):'';
  if(C.st==='in')h+=`<p class="muted" style="margin:0">${p?`Ти увійшов як ${who}. Прогрес зберігається сам.`:`Ти увійшов як ${who}. Новий герой збережеться в акаунті.`}</p>`;
  else if(C.st==='out')h+=`<p class="muted" style="margin:0">${p?'Увійди, щоб герой не загубився і був з тобою на будь-якому пристрої.':'Увійди й продовжуй з того місця, де зупинився.'}</p>`;
  else if(C.st==='load')h+=`<p class="muted" style="margin:0">${TX.t('cloud.cloudPanel')}</p>`;
  if(C.err)h+=`<p class="muted" style="margin:0">${esc(C.err)}</p>`;
  const b=[];
  if(C.st==='out')b.push(`<button class="btn main" data-cl="in">${TX.t('cloud.cloudPanel.2')}</button>`);
  if(C.st==='in')b.push(`<button class="btn sm" data-cl="out">${TX.t('cloud.cloudPanel.3')}</button>`);
  if(p&&!p.hcode&&C.db)b.push(`<button class="btn sm" data-cl="hmake">${TX.t('cloud.cloudPanel.4')}</button>`);
  if(p&&!C.db&&C.st!=='load')b.push(`<button class="btn sm" data-cl="exp">${TX.t('cloud.cloudPanel.5')}</button>`);
  b.push(`<button class="btn sm" data-cl="imp">${p?'Ввести код':'Є код героя'}</button>`);
  if(p&&p.hcode)h+=`<div class="lbl">${TX.t('cloud.cloudPanel.6')}</div><div class="row" style="gap:12px;flex-wrap:wrap;align-items:center"><div class="cloudk">${codeFmt(p.hcode)}</div><button class="btn sm" data-cl="hcopy">${TX.t('cloud.cloudPanel.7')}</button></div>`;
  h+=`<div class="row" style="gap:8px;flex-wrap:wrap">${b.join('')}</div>`;
  if(C.view==='wait'||C.view==='hwait')h+=`<p class="muted" style="margin:0">${TX.t('cloud.cloudPanel.8')}</p>`;
  if(C.view==='exp')h+=`<textarea class="fld cloudc" readonly>${esc(C.code)}</textarea>`+`<div class="row" style="gap:8px"><button class="btn sm" data-cl="copy">${TX.t('cloud.cloudPanel.9')}</button></div>`;
  if(C.view==='imp')h+=`<input class="fld" id="cloudin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Напр. K7M2-QXP4"><div class="row" style="gap:8px"><button class="btn sm${p?' danger':''}" data-cl="load">${p?TX.t('cloud.cloudPanel.10'):TX.t('cloud.cloudPanel.11')}</button></div>`;
  return`<div class="panel" id="cloudp" style="display:flex;flex-direction:column;gap:10px"><h2>${p?'Акаунт':'Вже маєш героя?'}</h2>${h}</div>`;
}
function cloudRe(){const e=document.getElementById('cloudp');if(e)e.outerHTML=cloudPanel();}

document.addEventListener('click',async ev=>{
  const el=ev.target.closest&&ev.target.closest('[data-cl]');if(!el||!GameTab.active())return;
  switch(el.dataset.cl){
    case'in':if(Cloud.auth)cloudIn();break;
    case'out':await cloudPush();if(GameTab.active()&&!Cloud.pend)Cloud.auth.signOut();break;
    case'exp':{if(Cloud.view==='exp'||Cloud.view==='wait'){Cloud.view=null;cloudRe();break;}save();Cloud.view='wait';cloudRe();
      try{Cloud.code=await zbPack(localStorage.getItem(KEY)||'');Cloud.view='exp';}catch(e){Cloud.view=null;toast(TX.t('cloud.cloud'));}cloudRe();break;}
    case'hmake':{if(!Cloud.db||!p)break;Cloud.view='hwait';cloudRe();try{await heroMake();}catch(e){toast(TX.t('cloud.cloud.2'));}Cloud.view=null;cloudRe();break;}
    case'hcopy':{if(!p||!p.hcode)break;try{await navigator.clipboard.writeText(codeFmt(p.hcode));toast(TX.t('cloud.cloud.3'));}catch(e){toast(codeFmt(p.hcode));}break;}
    case'imp':Cloud.view=Cloud.view==='imp'?null:'imp';cloudRe();break;
    case'copy':{const t=document.querySelector('#cloudp .cloudc');if(!t&&!navigator.clipboard)break;try{await navigator.clipboard.writeText(Cloud.code);toast(TX.t('cloud.cloud.4'));}catch(e){if(t){t.select();document.execCommand('copy');toast(TX.t('cloud.cloud.5'));}}break;}
    case'load':{
      const t=document.getElementById('cloudin'),epoch=generation,player=p;
      try{const o=await codeRead(t&&t.value);if(current(epoch,player)&&!Cloud.pend)replaceSave(o)}
      catch{toast(TX.t('cloud.cloud.6'))}
      break;
    }
    case'take':if(Cloud.pend&&!Cloud.pend.missing)await takeCloud(Cloud.pend).catch(()=>toast(TX.t('cloud.cloud.7')));break;
    case'keep':{
      const c=Cloud.pend;if(!c||!p)break;
      remember(p,c.target,c.missing?null:version(c));
      for(const pair of c.paired)remember(p,pair.target,pair.rev);
      document.getElementById('cloudm')?.remove();Cloud.hold=false;Cloud.pend=null;
      save();await cloudPush();cloudRe();break;
    }
  }
});

// Локальний запис не залежить від доступності Firebase.
const baseSave=save;
save=function(){
 if(!GameTab.active()||!p||Cloud.pend||resetting)return;
 p.sync??={};p.sync.dirty=true;p.sync.serial=(p.sync.serial||0)+1;
 if(baseSave())cloudQ();
};
addEventListener('zb-inactive',()=>{generation++;clearTimeout(Cloud.t);Cloud.hold=true;queued=false});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='hidden'&&Cloud.t)cloudPush();
});
addEventListener('online',async()=>{
 if(!GameTab.active())return;
 if(!Cloud.db){if(Cloud.st!=='load')cloudInit();return}
 if(flight)await flight;
 cloudPull();
});
if(!p&&typeof render==='function')render();
if(GameTab.active())cloudInit();
