(()=>{
'use strict';
const owner='8ETCyTy6UfShgVoBLq3onXEF7jM2',S=TextStore,$=id=>document.getElementById(id);
let db,auth,docs,values,id='main.m1.title',words=false,busy=false,session=0;
const status=msg=>$('status').textContent=msg;
function fail(e){
 const msg=({
  'auth/unauthorized-domain':'Firebase не дозволяє вхід із домену '+location.hostname+'. Перевір дозволені домени у Firebase Authentication.',
  'auth/popup-blocked':'Браузер заблокував вікно Google. Дозволь спливні вікна для цього сайту.',
  'auth/popup-closed-by-user':'Вікно Google закрито до завершення входу.',
  'permission-denied':'Немає доступу. Перевір правила Firestore.'
 })[e.code]||e.message;
 if($('gate').hidden){status(msg);return}
 status('Не вдалося увійти');
 $('loginError').textContent=msg;$('loginError').hidden=false;
}
function button(parent,label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b;
}
function branch(parent,label,open){
 const d=document.createElement('details'),s=document.createElement('summary');
 s.textContent=label;d.open=open;d.append(s);parent.append(d);return d;
}
function path(k){
 const [type,key]=k.split('.'),act=TX_ACTS[key]||(+key||9);
 const task=values['main.'+key+'.title']||values['side.'+key+'.title']||values['kia.'+key+'.title']||values['sab.'+key+'.title'];
 if(type==='word')return [key.startsWith('place_')?'Місця':'Персонажі',values['word.'+key+'.н']+' · '+key];
 if(type==='main'||type==='cut'||type==='scene')return ['Дія '+act,type==='main'?'Завдання · '+task:'Катсцена · '+(task||ACTS[act]||key)];
 if(type==='story'&&['comicEpilogue','endingCut'].includes(key))return ['Дія 9',key==='endingCut'?'Фінали':'Епілог'];
 if(type==='kia')return ['Курган і Агрегат',key==='cut'?'Катсцена · '+k.split('.')[2]:task||key];
 return [({side:'Побічні завдання',sab:'Диверсанти',egg:'Великодки',item:'Речі',rumor:'Чутки',raids:'Події',render:'Екрани',events:'Дії',fight:'Бій',quests:'Завдання',story:'Сюжет',data:'Світ',core:'Персонаж',icons:'Позначки'})[type]||type,task||({item:'Назви',egg:'Великодки',rumor:'Чутки'})[type]||key];
}
function tree(){
 const root=$('tree'),q=$('search').value.trim().toLowerCase(),changed=$('changed').checked,groups=new Map();
 root.replaceChildren();
 for(const k in S.base){
  if(k.startsWith('word.')!==words||changed&&values[k]===S.base[k])continue;
  const v=values[k],label=TX.format(v,false),[a,b]=path(k);
  if(q&&![k,a,b,v,label,TX.format(v,true)].join(' ').toLowerCase().includes(q))continue;
  if(!groups.has(a))groups.set(a,new Map());
  const g=groups.get(a);if(!g.has(b))g.set(b,[]);
  g.get(b).push([k,label]);
 }
 for(const [a,g] of [...groups].sort(([a],[b])=>a.localeCompare(b,'uk',{numeric:true}))){
  const top=branch(root,a,q||changed||a===path(id)[0]);
  for(const [b,rows] of g){
   const sub=branch(top,b,q||changed||rows.some(([k])=>k===id));
   for(const [k,label] of rows){
    const el=button(sub,(values[k]===S.base[k]?'':'● ')+(words?k.split('.')[2]+' · ':'')+label,()=>select(k));
    el.title=k;el.classList.toggle('selected',k===id);
   }
  }
 }
 if(!groups.size)root.textContent='Збігів немає';
}
function frame(v){
 const root=$('preview');root.replaceChildren();
 if(!/^(main\..*\.outro|cut\.|scene\.|kia\.cut|story\.endingCut|story\.comicEpilogue)/.test(id))return;
 const old=TX.values[id],mark='◇◇';
 try{
  TX.values[id]=v.trimEnd()+mark+v.slice(v.trimEnd().length);
  const list=TX.as(false,()=>comicReel());
  for(const sc of list){
   const i=sc.frames.findIndex(f=>f.t?.includes(mark));if(i<0)continue;
   const frames=sc.frames.map(f=>({...f,t:f.t?.replace(mark,'')}));
   TX.values[id]=v;
   root.innerHTML=comicFrame({...sc,frames,i,appearance:0},true);
   fitComic(root);break;
  }
 }finally{TX.values[id]=old}
}
function preview(){
 const v=$('input').value;
 $('count').textContent=v.length+' / '+S.limit(id);
 $('save').disabled=true;$('error').textContent='';
 try{
  S.validate(id,v);
  $('male').textContent=TX.format(v,false);$('female').textContent=TX.format(v,true);
  frame(v);$('save').disabled=busy||v===values[id]||S.groups.some(k=>!docs[k].rev);
 }catch(e){$('error').textContent=e.message;$('preview').replaceChildren();$('male').textContent=$('female').textContent=''}
}
function discard(){return !busy&&($('input').value===values[id]||confirm('Відкинути незбережені зміни?'))}
function select(k,force=false){
 if(!force&&!discard())return;
 id=k;words=k.startsWith('word.');
 $('words').classList.toggle('selected',words);$('texts').classList.toggle('selected',!words);
 $('input').value=values[id];$('path').textContent=id;$('title').textContent=path(id).join(' / ');
 $('variables').parentElement.hidden=words;
 $('seed').hidden=S.groups.every(g=>docs[g].rev);
 tree();preview();history(id).catch(fail);
}
async function history(k){
 const root=$('history');root.textContent='Завантаження…';
 const snap=await db.collection('textHistory').doc(k).collection('versions').orderBy('rev','desc').get();
 if(id!==k||!values)return;
 root.replaceChildren();
 if(snap.empty)root.textContent='Попередніх версій ще немає';
 for(const doc of snap.docs){
  const {old,time}=doc.data(),p=document.createElement('p');p.textContent=old;root.append(p);
  button(root,'Відновити · '+new Date(time).toLocaleString('uk-UA'),()=>{if(discard()){$('input').value=old;preview();$('input').focus()}});
 }
}
async function save(seed=false){
 if(busy||auth.currentUser?.uid!==owner)return;
 const k=id,v=$('input').value,group=S.group(k),now=Date.now();
 if(seed&&!confirm('Створити відсутні розділи у Firestore? Поки там немає правок, гра бере вбудовані тексти.'))return;
 busy=true;$('input').disabled=true;$('save').disabled=true;status('Збереження…');
 try{
  if(!seed)S.validate(k,v);
  const targets=seed?S.groups.filter(g=>!docs[g].rev):[group];
  const committed=await db.runTransaction(async tx=>{
   const refs=targets.map(g=>S.ref(db,g));
   const snaps=await Promise.all(refs.map(r=>tx.get(r))),result={};
   targets.forEach((g,i)=>{
    const prev=S.unpack(snaps[i],g);
    if(prev.rev!==docs[g].rev)throw Error('Конфлікт версій. Скопіюй правку й онови сторінку.');
    // У Firestore лежать лише правки. Текст, рівний вбудованому, просто прибираємо.
    const next=seed?{}:{...prev.values,[k]:v};
    if(!seed&&v===S.base[k])delete next[k];
    const rev=prev.rev+1,data=JSON.stringify(next);
    if(new Blob([data]).size>850000)throw Error('Розділ завеликий');
    if(!seed)tx.set(db.collection('textHistory').doc(k).collection('versions').doc(String(rev)),{rev,time:now,old:prev.values[k]??S.base[k]});
    tx.set(refs[i],{rev,data});result[g]={rev,values:next};
   });
   return result;
  });
  Object.assign(docs,committed);values=S.merge(docs);S.apply(values);status('Збережено');select(k,true);
 }catch(e){fail(e)}finally{busy=false;$('input').disabled=false;if(values)preview()}
}
// Колись розділи заповнили повною копією вбудованих текстів, і вона перекриває нові тексти з коду.
// Справжня правка завжди має історію версій, а копія — ні. Лишаємо тільки правки.
async function clean(){
 if(busy||auth.currentUser?.uid!==owner||!discard())return;
 busy=true;$('clean').disabled=true;status('Перевірка правок…');
 try{
  const stale=[],keep=[],odd=[];
  for(const g of S.groups)for(const [k,v] of Object.entries(docs[g].values)){
   if(!Object.hasOwn(S.base,k)){odd.push(k);continue}
   if(v===S.base[k])stale.push(k);else keep.push(k);
  }
  const edited=new Set(),queue=[...keep];
  await Promise.all(Array.from({length:12},async()=>{
   for(let k;(k=queue.shift());){
    const snap=await db.collection('textHistory').doc(k).collection('versions').limit(1).get();
    if(!snap.empty)edited.add(k);
   }
  }));
  const copies=keep.filter(k=>!edited.has(k));
  status('Знайдено копій: '+(stale.length+copies.length));
  if(!stale.length&&!copies.length&&!odd.length){alert('Копій вбудованих текстів немає. У Firestore лише правки: '+edited.size+'.');return}
  if(!confirm('Прибрати з Firestore '+(stale.length+copies.length+odd.length)+' копій вбудованих текстів?\n'
   +copies.length+' з них зараз перекривають новіші тексти з коду.\n'
   +'Лишаться твої правки з історією версій: '+edited.size+'.'))return;
  status('Очищення…');
  const committed=await db.runTransaction(async tx=>{
   const refs=S.groups.map(g=>S.ref(db,g)),snaps=await Promise.all(refs.map(r=>tx.get(r))),result={};
   S.groups.forEach((g,i)=>{
    const prev=S.unpack(snaps[i],g);
    if(prev.rev!==docs[g].rev)throw Error('Конфлікт версій. Онови сторінку й спробуй ще раз.');
    const next=Object.fromEntries(Object.entries(prev.values).filter(([k])=>edited.has(k)));
    const rev=prev.rev+1;tx.set(refs[i],{rev,data:JSON.stringify(next)});result[g]={rev,values:next};
   });
   return result;
  });
  // Прибрані ключі в TX ще мають старі значення: повертаємо вбудовані.
  Object.assign(docs,committed);values=S.merge(docs);S.apply(values);
  status('Прибрано копій: '+(stale.length+copies.length+odd.length)+'. Правок лишилось: '+edited.size);
  select(id,true);
 }catch(e){fail(e)}finally{busy=false;$('clean').disabled=false;if(values)preview()}
}
$('clean').onclick=clean;
$('builtin').onclick=()=>{$('input').value=S.base[id];preview();$('input').focus()};
$('search').oninput=tree;$('changed').onchange=tree;
$('texts').onclick=()=>select('main.m1.title');$('words').onclick=()=>select('word.toha.н');
$('input').oninput=preview;$('save').onclick=()=>save();$('seed').onclick=()=>save(true);
$('undo').onclick=()=>select(id,true);
$('insert').onclick=()=>{const el=$('input');el.setRangeText($('variables').value,el.selectionStart,el.selectionEnd,'end');el.focus();preview()};
$('export').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(values,null,2)],{type:'application/json'}));a.download='zdolbuniv-texts.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
window.addEventListener('beforeunload',e=>{if(values&&$('input').value!==values[id]){e.preventDefault();e.returnValue=''}});
async function login(user){
 const stamp=++session;$('loginError').hidden=true;
 $('editor').hidden=true;$('gate').hidden=false;$('logout').hidden=!user;values=null;
 if(!user){status('Очікується вхід');return}
 if(user.uid!==owner){status('Цей обліковий запис не має доступу');return}
 status('Завантаження текстів…');
 const fresh=await S.fetchAll(db);if(session!==stamp)return;
 docs=fresh;values=S.merge(docs);S.apply(values);
 $('variables').replaceChildren(new Option('Стать героя','{г:готовий|готова}'));
 for(const [key,forms] of Object.entries(TX.words))for(const [c,v] of Object.entries(forms))if(c!=='стать')$('variables').add(new Option(v+' · '+key+'.'+c,'{'+key+'.'+c+'}'));
 $('editor').hidden=false;$('gate').hidden=true;status('Власник');select(id,true);
}
async function start(){
 for(const mod of ['app','auth','firestore'])await new Promise((ok,no)=>{
  const s=document.createElement('script');s.src='https://www.gstatic.com/firebasejs/'+FB_V+'/firebase-'+mod+'-compat.js';
  s.onload=ok;s.onerror=()=>no(Error('Firebase недоступний. Перевір мережу.'));document.head.append(s);
 });
 firebase.initializeApp(FB_CFG);db=firebase.firestore();auth=firebase.auth();
 $('login').disabled=false;$('login').onclick=()=>auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(fail);
 $('logout').onclick=()=>{if(!values||discard())auth.signOut().catch(fail)};
 auth.onAuthStateChanged(u=>login(u).catch(fail));
}
start().catch(fail);
})();