const TX=(()=>{
 let gender=null;
 const values={...TX_BASE},words=structuredClone(TX_WORDS);
 function female(){try{return gender??!!p?.fem}catch{return false}}
 function format(v,f=female(),args=[]){
  return v.replace(/\{г:([^|{}]*)\|([^{}]*)\}/g,(_,m,w)=>f?w:m)
   .replace(/\{(\w+)\.([нрд зомк])\}/g,(_,k,c)=>words[k][c])
   .replace(/\{(\d+)\}/g,(m,i)=>args[i]??m);
 }
 function t(key,args){return format(values[key],female(),args?.map(String))}
 function as(f,cb){const old=gender;gender=f;try{return cb()}finally{gender=old}}
 function list(a,indices){
  for(const i of indices)Object.defineProperty(a,i,{get:a[i],enumerable:true,configurable:true});
  return a;
 }
 function items(all){
  const names=new Map(Object.entries(TX_ITEM_KEYS));
  for(const it of Object.values(all)){
   const key=names.get(it.name);if(!key)continue;
   it.original=it.name;
   Object.defineProperty(it,'name',{enumerable:true,configurable:true,get:()=>t(key)});
  }
 }
 function rename(v,from,to){
  if(!v)return v;
  return v.replace(/\p{L}+/gu,w=>{
   for(const k in from)for(const c in from[k])if(c!=='стать'&&from[k][c]===w)return to[k][c];
   return w;
  });
 }
 return {display:v=>rename(v,TX_WORDS,words),canonical:v=>rename(v,words,TX_WORDS),t,list,items,values,words,format,as};
})();
// Кожен розділ зберігається одним документом. Історію гра не читає.
const TextStore=(()=>{
 // v1 тримав повну копію текстів і ховав нові тексти з коду. v2 тримає лише правки.
 const cacheKey='zdolbuniv.texts.v2',groups=['story','quests','items','other','words'];
 const base={...TX_BASE};
 for(const [key,forms] of Object.entries(TX_WORDS))for(const [c,v] of Object.entries(forms))base['word.'+key+'.'+c]=v;
 function group(id){
  if(id.startsWith('word.'))return 'words';
  if(/^(scene|cut|story|kia)\./.test(id))return 'story';
  if(/^(main|side|sab|quests)\./.test(id))return 'quests';
  return /^(item|data)\./.test(id)?'items':'other';
 }
 const limit=id=>id.startsWith('word.')?64:Math.max(120,base[id].length*2);
 function validate(id,v){
  if(!Object.hasOwn(base,id)||typeof v!=='string'||!v.trim())throw Error('Потрібен текст');
  if(v.length>limit(id))throw Error('Забагато символів');
  if(/[<>&"\u0000-\u0008\u044b\u044d\u044a\u0451]/i.test(v))throw Error('Неприпустимі літери або розмітка');
  if(group(id)==='words'){
   if(/[{}|]/.test(v)||id.endsWith('.стать')&&!/^[чж]$/.test(v))throw Error('Перевір форму слова або стать (ч, ж)');
   return;
  }
  const slots=s=>(s.match(/\{\d+\}/g)||[]).sort().join();
  if(slots(v)!==slots(base[id]))throw Error('Збережи числові підстановки');
  const rest=v.replace(/\{г:[^|{}]+\|[^|{}]+\}/g,'').replace(/\{\d+\}/g,'')
    .replace(/\{(\w+)\.([нрдзомк])\}/g,(s,k,c)=>Object.hasOwn(base,'word.'+k+'.'+c)?'':s);
  if(/[{}]/.test(rest))throw Error('Невідома або незакрита змінна');
 }
 function apply(values){
  for(const [id,v] of Object.entries(values)){
   if(!Object.hasOwn(base,id))continue;
   validate(id,v);
  }
  for(const [id,v] of Object.entries(values)){
   if(!Object.hasOwn(base,id))continue;
   if(group(id)==='words'){const [,k,c]=id.split('.');TX.words[k][c]=v}
   else TX.values[id]=v;
  }
 }
 const ref=(db,k)=>db.collection('texts').doc(k);
 function unpack(doc,k){
  if(!doc.exists)return {rev:0,values:{}};
  const {rev,data}=doc.data(),values=JSON.parse(data);
  if(!Number.isSafeInteger(rev)||rev<1||!values||Array.isArray(values)||typeof values!=='object')throw Error('Пошкоджений розділ');
  for(const [id,v] of Object.entries(values)){
   if(group(id)!==k)throw Error('Хибний розділ');
   if(Object.hasOwn(base,id))validate(id,v);
  }
  return {rev,values};
 }
 async function fetchAll(db){
  const docs=await Promise.all(groups.map(k=>ref(db,k).get({source:'server'})));
  return Object.fromEntries(groups.map((k,i)=>[k,unpack(docs[i],k)]));
 }
 function merge(docs){return Object.assign({...base},...groups.map(k=>docs[k].values))}
 async function refresh(db){
  try{
   const docs=await fetchAll(db);
   if(groups.some(k=>!docs[k].rev))return false;
   const values=merge(docs);
   apply(values);
   try{if(typeof GameTab!=="undefined"&&!GameTab.active())return false;localStorage.setItem(cacheKey,JSON.stringify(Object.assign({},...groups.map(k=>docs[k].values))));localStorage.removeItem('zdolbuniv.texts.v1')}catch{}
   return true;
  }catch{return false}
 }
 try{apply(JSON.parse(localStorage.getItem(cacheKey)||'{}'))}catch{}
 return {base,groups,group,limit,validate,apply,ref,unpack,fetchAll,merge,refresh};
})();