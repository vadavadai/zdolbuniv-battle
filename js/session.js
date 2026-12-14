// Один власник на локальний слот збереження. Повідомлення лише будять
// вкладку, остаточну відповідь завжди дає поточний запис у сховищі.
const GameTab=(()=>{
 const key=KEY+':owner',id=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
 const preview=['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).has('cinema');
 let channel,stopped=false,storage=true;
 if(preview)return {active:()=>false,stop:()=>{}};
 function stop(){
  if(stopped)return;
  stopped=true;
  window.dispatchEvent(new Event('zb-inactive'));
 }
 function pause(){
  if(stopped)return;
  stop();
  const screen=document.createElement('div');
  screen.className='cloudm';screen.id='tab-lock';
  screen.style.cssText='z-index:2147483647;background:#151419';
  screen.innerHTML='<div class="panel"><h2>Гра відкрита в іншій вкладці</h2><button class="btn main">Грати тут</button></div>';
  document.body.append(screen);
  const button=screen.querySelector('button');
  button.onclick=()=>location.reload();
  button.focus();
 }
 function active(){
  if(stopped)return false;
  if(storage)try{if(localStorage.getItem(key)!==id)pause()}catch{storage=false}
  return !stopped;
 }
 try{
  channel=new BroadcastChannel(key);
  channel.onmessage=e=>{if(e.data!==id){if(storage)active();else pause()}};
 }catch{}
 addEventListener('storage',e=>{if(e.key===key||e.key===null)active()});
 addEventListener('pageshow',active);
 addEventListener('focus',active);
 try{localStorage.setItem(key,id)}catch{storage=false}
 channel?.postMessage(id);
 for(const type of ['click','keydown','input','pointerdown']){
  document.addEventListener(type,e=>{
   if(!active()&&!e.target.closest?.('#tab-lock'))e.stopImmediatePropagation();
  },true);
 }
 return {active,stop};
})();
