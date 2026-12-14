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

// --- Постійний код героя: сейв лежить у Firestore heroes/<код> і оновлюється при кожному збереженні ---
// p.hcode — код, p.syncT — час версії в хмарі, яку цей пристрій бачив останньою.
// Якщо в хмарі новіша версія (грали з іншого пристрою) — беремо її, інакше пишемо свою.
const CODE_AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const Hero={t:null,ready:false};
const heroRef=c=>Cloud.db.collection('heroes').doc(c);
const codeFmt=c=>c.slice(0,4)+'-'+c.slice(4);
const codeNorm=v=>String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
async function heroMake(){
  if(p.hcode)return;
  for(let i=0;i<5;i++){
    const c=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>CODE_AB[x&31]).join('');
    if((await heroRef(c).get()).exists)continue;
    p.hcode=c;p.syncT=0;Hero.ready=true;await heroPush();return;
  }
  throw new Error('busy');
}
async function heroPush(){
  clearTimeout(Hero.t);Hero.t=null;if(!Cloud.db||!p||!p.hcode||!Hero.ready)return;
  const t=Date.now();p.syncT=t;baseSave();
  try{await heroRef(p.hcode).set({d:await zbPack(localStorage.getItem(KEY)||''),t,n:p.name,l:p.lvl||1});}
  catch(e){Cloud.err=TX.t('cloud.heroPush');cloudRe();}
}
function heroQ(){if(!Hero.ready||!p||!p.hcode)return;clearTimeout(Hero.t);Hero.t=setTimeout(heroPush,5000);}
async function heroPull(){
  if(!p||!p.hcode)return;
  try{const s=await heroRef(p.hcode).get(),c=s.exists?s.data():null;
    if(c&&c.d&&c.t>(p.syncT||0)){await heroAdopt(c);return;}
    Hero.ready=true;heroPush();
  }catch(e){Cloud.err=TX.t('cloud.heroPull');cloudRe();}
}
async function heroAdopt(c){const o=JSON.parse(await zbUnpack(c.d));o.syncT=c.t;cloudBye();try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}location.reload();}
// Що ввів гравець: код героя (8 знаків) або старий довгий код ZB1:…
async function codeRead(v){
  v=String(v||'').trim();
  if(/^ZB1:/i.test(v)){const o=JSON.parse(await zbUnpack(v));delete o.hcode;delete o.syncT;return JSON.stringify(o);}
  const id=codeNorm(v);if(id.length!==8||!Cloud.db)throw new Error('bad');
  const s=await heroRef(id).get();if(!s.exists)throw new Error('bad');
  const c=s.data(),o=JSON.parse(await zbUnpack(c.d));o.hcode=id;o.syncT=c.t;return JSON.stringify(o);
}

// --- Firebase ---
function cloudJs(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
const cloudRef=()=>Cloud.db.collection('saves').doc(Cloud.user.uid);
async function cloudInit(){
  if(!FB_CFG||location.protocol==='file:')return;
  Cloud.st='load';cloudRe();
  try{
    const b=`https://www.gstatic.com/firebasejs/${FB_V}/`;
    await cloudJs(b+'firebase-app-compat.js');
    await Promise.all([cloudJs(b+'firebase-auth-compat.js'),cloudJs(b+'firebase-firestore-compat.js')]);
    firebase.initializeApp(FB_CFG);Cloud.auth=firebase.auth();Cloud.db=firebase.firestore();void TextStore.refresh(Cloud.db);heroPull();
    Cloud.auth.getRedirectResult().catch(()=>{});
    Cloud.auth.onAuthStateChanged(u=>{Cloud.user=u;Cloud.st=u?'in':'out';if(u){Cloud.hold=true;cloudPull();}else{Cloud.hold=false;cloudRe();}});
  }catch(e){Cloud.st='off';Cloud.db=null;cloudRe();}
}
const cloudMeta=o=>({n:o.name,l:o.lvl,t:o.lastTick||0});
async function cloudPull(){
  try{
    const s=await cloudRef().get(),c=s.exists?s.data():null;
    let pref=false;try{pref=localStorage.getItem('zb_cloud_local')==='1';localStorage.removeItem('zb_cloud_local');}catch(e){}
    if(!c||!c.d){Cloud.hold=false;if(p)await cloudPush();cloudRe();return;}
    if(!p){await cloudAdopt(c.d);return;}
    const m=cloudMeta(p),same=c.n===m.n&&Math.abs((c.t||0)-m.t)<3000;
    if(pref||same||(m.t>(c.t||0)&&c.n===m.n&&(m.l||0)>=(c.l||0))){Cloud.hold=false;await cloudPush();cloudRe();return;}
    cloudAsk(c,m);
  }catch(e){Cloud.hold=false;Cloud.err=TX.t('cloud.cloudPull');cloudRe();}
}
// Перед перезавантаженням: стара копія в пам'яті вже нічого не пише (таймер автозбереження затер би щойно взятий сейв)
function cloudBye(){save=function(){};clearTimeout(Cloud.t);clearTimeout(Hero.t);Cloud.t=Hero.t=null;Hero.ready=false;}
// Взятий з акаунта сейв — свіжіший за код героя: syncT=зараз, інакше heroPull одразу підмінить його версією з коду і вікно вискочить знову
async function cloudAdopt(code){const o=JSON.parse(await zbUnpack(code));o.syncT=Date.now();cloudBye();try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}location.reload();}
async function cloudPush(){
  if(Cloud.st!=='in'||Cloud.hold||!p)return;clearTimeout(Cloud.t);Cloud.t=null;
  try{const s=localStorage.getItem(KEY);if(!s)return;
    await cloudRef().set({d:await zbPack(s),n:p.name,l:p.lvl||1,t:p.lastTick||Date.now(),at:firebase.firestore.FieldValue.serverTimestamp()});
    Cloud.err='';}catch(e){Cloud.err=TX.t('cloud.cloudPush');}
}
function cloudQ(){if(Cloud.st!=='in'||Cloud.hold)return;clearTimeout(Cloud.t);Cloud.t=setTimeout(cloudPush,5000);}
function cloudWipe(){clearTimeout(Cloud.t);Cloud.t=null;if(Cloud.st==='in')cloudRef().delete().catch(()=>{});}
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
  document.body.appendChild(w);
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
  const el=ev.target.closest&&ev.target.closest('[data-cl]');if(!el)return;
  switch(el.dataset.cl){
    case'in':if(Cloud.auth)cloudIn();break;
    case'out':await cloudPush();Cloud.auth.signOut();break;
    case'exp':{if(Cloud.view==='exp'||Cloud.view==='wait'){Cloud.view=null;cloudRe();break;}save();Cloud.view='wait';cloudRe();
      try{Cloud.code=await zbPack(localStorage.getItem(KEY)||'');Cloud.view='exp';}catch(e){Cloud.view=null;toast(TX.t('cloud.cloud'));}cloudRe();break;}
    case'hmake':{if(!Cloud.db||!p)break;Cloud.view='hwait';cloudRe();try{await heroMake();}catch(e){toast(TX.t('cloud.cloud.2'));}Cloud.view=null;cloudRe();break;}
    case'hcopy':{if(!p||!p.hcode)break;try{await navigator.clipboard.writeText(codeFmt(p.hcode));toast(TX.t('cloud.cloud.3'));}catch(e){toast(codeFmt(p.hcode));}break;}
    case'imp':Cloud.view=Cloud.view==='imp'?null:'imp';cloudRe();break;
    case'copy':{const t=document.querySelector('#cloudp .cloudc');if(!t&&!navigator.clipboard)break;try{await navigator.clipboard.writeText(Cloud.code);toast(TX.t('cloud.cloud.4'));}catch(e){if(t){t.select();document.execCommand('copy');toast(TX.t('cloud.cloud.5'));}}break;}
    case'load':{const t=document.getElementById('cloudin');try{const s=await codeRead(t&&t.value);localStorage.setItem(KEY,s);localStorage.setItem('zb_cloud_local','1');location.reload();}catch(e){toast(TX.t('cloud.cloud.6'));}break;}
    case'take':if(Cloud.pend)await cloudAdopt(Cloud.pend.d).catch(()=>toast(TX.t('cloud.cloud.7')));break;
    case'keep':{const m=document.getElementById('cloudm');if(m)m.remove();Cloud.hold=false;Cloud.pend=null;await cloudPush();cloudRe();break;}
  }
});

// Кожне збереження гри — у хмару з затримкою, а при згортанні вкладки — одразу.
const baseSave=save;
save=function(){baseSave();cloudQ();heroQ();};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='hidden')return;if(Cloud.t)cloudPush();if(Hero.t)heroPush();});
// Екран створення малюється раніше, ніж підвантажився цей файл — перемальовуємо, щоб з'явилась панель.
if(!p&&typeof render==='function')render();
cloudInit();
