// ---------- Режим бога для тестування: вмикається адресою ?god (вимикається ?god=0) ----------
// Додатково: ?kia=N — одразу стрибнути на крок N «Вкраденої мрії» (1–9), ?main=id — на основне завдання (напр. m35).
(function(){
  const Q=new URLSearchParams(location.search);
  try{if(Q.has('god'))localStorage.setItem('zb_god',Q.get('god')==='0'?'0':'1');}catch(e){}
  let on=false;try{on=localStorage.getItem('zb_god')==='1';}catch(e){}
  if(!on)return;
  const css=document.createElement('style');css.textContent=`
#godb{position:fixed;right:10px;bottom:10px;z-index:9999;width:42px;height:42px;border-radius:50%;border:2px solid #f0cf3a;background:#1c1c1e;color:#f0cf3a;font:700 20px monospace;cursor:pointer}
#godp{position:fixed;right:10px;bottom:60px;z-index:9999;width:min(360px,calc(100vw - 20px));max-height:calc(100vh - 80px);overflow:auto;background:#1c1c1e;color:#eee;border:2px solid #f0cf3a;padding:12px;font:13px/1.35 Rubik,sans-serif;display:none}
#godp.on{display:block}#godp h4{margin:10px 0 4px;color:#f0cf3a;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
#godp label{display:inline-flex;flex-direction:column;gap:2px;margin:0 6px 6px 0;font-size:11px;color:#aaa}
#godp input,#godp select{width:72px;background:#111;color:#fff;border:1px solid #555;padding:3px 4px;font:13px monospace}#godp select{width:auto;max-width:100%}
#godp button{background:#333;color:#fff;border:1px solid #666;padding:4px 8px;margin:0 4px 4px 0;cursor:pointer;font:12px Rubik,sans-serif}#godp button.m{background:#f0cf3a;color:#111;border-color:#f0cf3a}`;
  document.head.appendChild(css);
  const done=msg=>{if(typeof p!=='undefined'&&p){p.hp=Math.min(p.hp,maxHp());save();}state.scene=null;render();if(msg)toast(msg);fill();};
  const endStory=fl=>{p.q.main=MAIN.length;const f=p.q.flags;if(fl)f.horvat=fl;else if(!f.horvat||f.horvat==='stayed'||f.horvat==='joined')f.horvat='betray';p.endSeen=1;p.seenAct=9;p.q.msg=null;};
  const setLvl=n=>{n=Math.max(1,Math.min(60,n|0));const d=n-p.lvl;p.lvl=n;p.xp=0;if(d>0){p.free+=d*3;p.talentPts=(p.talentPts||0);}if(p.talents&&typeof talSync==='function')talSync();p.hp=maxHp();};
  function kiaJump(n){if(!p)return;n=Math.max(1,Math.min(KIA.length+1,n|0));if(!storyDone()||FLG('horvat')==='stayed')endStory();
    p.kia={s:n-1,f:0,ch:null,fl:{k4:'whisky',k7:'police'},d:kiaDay()-5};
    const S=KIA[n-1];if(S&&S.loc)p.loc=S.loc;if(S&&S.when){let i=0;while(curPeriod()!==S.when&&i++<8)waitNext();}
    if(p.lvl<24)setLvl(26);state.tab='story';state.screen='city';state.fight=null;}
  function mainJump(id){const i=MI(id);if(i<0)return false;p.q.main=i;const q=MAIN[i];if(q.act>=7&&!p.q.flags.horvat&&q.if)p.q.flags.horvat=['refused','joined','betray','stayed'].find(v=>q.if({...p.q.flags,horvat:v}))||'refused';
    p.seenAct=q.act;p.q.msg=null;if(p.lvl<q.lvl)setLvl(q.lvl);state.tab='story';return true;}
  const b=document.createElement('button');b.id='godb';b.textContent='⚙';b.title='Режим бога';
  const P=document.createElement('div');P.id='godp';
  document.body.append(b,P);
  b.onclick=()=>{P.classList.toggle('on');fill();};
  const KIA_CUT_N={call:'1. Дзвінок',party:'2. Вечірка на базі',stolen:'3. Тачку вкрали',tolikW:'4а. Дід Толік (віскі)',tolikF:'4б. Дід Толік (силою)',sto:'5. Олексій зі СТО',nafta:'6. Ключник на «Нафті»',police:'7а. Поліція',deal:'7б. Відпустити Ключника',garage:'8. Гаражі в Здовбиці',citroen:'9. Новий «Сітроен»'};
  const per=['ранок','день','вечір','ніч'],H={'ранок':8,'день':13,'вечір':19,'ніч':1};
  function fill(){if(!P.classList.contains('on'))return;if(typeof p==='undefined'||!p){P.innerHTML='<p>Спершу створи героя.</p>';return;}
    const S=p.base;
    P.innerHTML=`<h4>Герой</h4>
      <label>Рівень<input id="g_lvl" type="number" value="${p.lvl}"></label><label>Гривні<input id="g_gold" type="number" value="${p.gold}"></label><label>Аптечки<input id="g_pot" type="number" value="${p.potions}"></label><br>
      ${Object.keys(STATS).map(k=>`<label>${STATS[k]}<input id="g_${k}" type="number" value="${S[k]}"></label>`).join('')}<br>
      <button class="m" data-g="apply">Застосувати</button><button data-g="heal">Здоров’я й без втоми</button><button data-g="god">Безсмертя: ${p.base.end>=500?'так':'ні'}</button>
      <h4>Де і коли</h4>
      <select id="g_loc">${Object.keys(DIST).map(k=>`<option value="${k}" ${p.loc===k?'selected':''}>${DIST[k].n}</option>`).join('')}</select> <button data-g="loc">Перенестися</button><br>
      ${per.map(x=>`<button data-g="tod" data-v="${x}">${x}</button>`).join('')} <span style="color:#aaa">${clockTxt()}</span>
      <h4>Основний сюжет</h4>
      <select id="g_main">${MAIN.map((q,i)=>`<option value="${q.id}" ${p.q.main===i?'selected':''}>${q.act}. ${q.title} (${q.id})</option>`).join('')}</select> <button data-g="main">Перейти</button><br>
      <select id="g_hv">${['refused','betray','stayed','joined'].map(v=>`<option value="${v}" ${p.q.flags.horvat===v?'selected':''}>${FLAG_TXT.horvat[v]}</option>`).join('')}</select> <button data-g="end">Сюжет пройдено</button>
      <h4>Вкрадена мрія</h4>
      <select id="g_kia">${KIA.map((s,i)=>`<option value="${i+1}" ${p.kia&&p.kia.s===i?'selected':''}>${i+1}. ${s.title}</option>`).join('')}<option value="${KIA.length+1}">Завершено</option></select> <button class="m" data-g="kia">Почати з кроку</button><br>
      <select id="g_cut">${Object.keys(KIA_CUT).map(k=>`<option value="${k}">${KIA_CUT_N[k]||k}</option>`).join('')}</select> <button data-g="cut">Показати катсцену</button>
      <p style="color:#888;margin:8px 0 0;font-size:11px">Адреса з ?kia=N або ?main=m35 робить те саме при завантаженні. ?god=0 вимикає панель.</p>`;}
  P.addEventListener('click',ev=>{const t=ev.target.closest('[data-g]');if(!t||!p)return;const g=t.dataset.g,v=id=>+document.getElementById(id).value;
    if(g==='apply'){setLvl(v('g_lvl'));p.gold=v('g_gold');p.potions=v('g_pot');for(const k in p.base)p.base[k]=Math.max(1,v('g_'+k));p.hp=maxHp();done('Стати оновлено');}
    else if(g==='heal'){p.hp=maxHp();p.tired=0;done('Як новенький');}
    else if(g==='god'){if(p.base.end>=500){p.base.end=Math.max(3,p.lvl*2);}else{p.base.end=999;p.base.str=Math.max(p.base.str,300);}p.hp=maxHp();done();}
    else if(g==='loc'){p.loc=document.getElementById('g_loc').value;state.opps=[];state.boss=null;rollOpps();done('Ти в районі «'+DIST[p.loc].n+'»');}
    else if(g==='tod'){const d=Math.floor((p.tm??600)/1440)+(t.dataset.v==='ніч'?1:0);p.tm=d*1440+H[t.dataset.v]*60;done(clockTxt());}
    else if(g==='main'){if(mainJump(document.getElementById('g_main').value))done('Сюжет: '+curMain().title);}
    else if(g==='end'){endStory(document.getElementById('g_hv').value);done('Сюжет пройдено');}
    else if(g==='cut'){const k=document.getElementById('g_cut').value;kiaProbe();P.classList.remove('on');state.scene={cut:'kia',i:0,frames:KIA_CUT[k](),act:9,lbl:'Вкрадена мрія'};render();}
    else if(g==='kia'){kiaJump(v('g_kia'));done('Вкрадена мрія: крок '+v('g_kia'));}});
  if(typeof p!=='undefined'&&p){let j=false;
    if(Q.has('kia')){kiaJump(+Q.get('kia')||1);j=true;}
    else if(Q.has('main')&&mainJump(Q.get('main')))j=true;
    if(j){save();render();}}
})();
