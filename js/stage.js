// ---------- Сцена бою (спрайти) ----------
const SW=900,SH=300,GROUND=280,BX={p:SW*.34,e:SW*.66};
const ZY=[-150,-120,-100,-82,-32];
const SCR=()=>document.getElementById('scr')||window;
/* iPad/WebKit: після прокрутки чи зміни висоти вікна інколи не домальовує вміст — штовхаємо перемальовування.
   Не чіпаємо закріплені елементи (нижнє меню, панель району): transform на предкові зриває position:fixed, і меню блимає */
(function(){if(!matchMedia('(hover:none)').matches)return;let t=0;const nudge=()=>{clearTimeout(t);t=setTimeout(()=>{const a=document.getElementById('app');if(!a||document.querySelector('.chov,.modal,.scene,.epop'))return;const els=[...a.children].filter(c=>getComputedStyle(c).position!=='fixed');els.forEach(c=>c.style.transform='translateZ(0)');requestAnimationFrame(()=>requestAnimationFrame(()=>{els.forEach(c=>c.style.transform='');}));},90);};
  addEventListener('DOMContentLoaded',()=>{const sc=document.getElementById('scr');if(sc)sc.addEventListener('scroll',nudge,{passive:true});});
  addEventListener('resize',nudge);if(window.visualViewport)visualViewport.addEventListener('resize',nudge);document.addEventListener('visibilitychange',nudge);})();
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ez=k=>1-Math.pow(1-clamp(k,0,1),3);
const SPR={"kachx":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"herox1":{"f":384,"bb":[139,140,269,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"herox2":{"f":384,"bb":[139,140,269,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"herox":{"f":384,"bb":[139,140,270,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"gopx":{"f":384,"bb":[134,140,269,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"hero":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"hero1":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"hero2":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"hero3":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"gop":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"gop1":{"f":64,"bb":[21,11,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"gop2":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"gop3":{"f":64,"bb":[21,13,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"gop4":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"gop5":{"f":64,"bb":[19,12,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"kachok":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"kachok1":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"kachok2":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"kachok3":{"f":64,"bb":[21,11,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"kachok4":{"f":64,"bb":[21,13,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"kachok5":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"major":{"f":64,"bb":[21,12,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"major1":{"f":64,"bb":[19,12,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"major2":{"f":64,"bb":[20,13,44,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"major3":{"f":64,"bb":[21,11,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"major4":{"f":64,"bb":[21,12,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"major5":{"f":64,"bb":[20,13,44,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"it":{"f":64,"bb":[19,12,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"it1":{"f":64,"bb":[18,9,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"it2":{"f":64,"bb":[21,12,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"it3":{"f":64,"bb":[19,12,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"it4":{"f":64,"bb":[21,13,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"it5":{"f":64,"bb":[18,9,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_serij":{"f":64,"bb":[21,12,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_bulat":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_edik":{"f":64,"bb":[19,12,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_pezdyur":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_romich":{"f":64,"bb":[21,11,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_vampir":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_toha":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_gucal":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_pindra":{"f":64,"bb":[20,13,44,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_vadia":{"f":64,"bb":[19,12,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_maks":{"f":64,"bb":[21,12,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_zyuzik":{"f":64,"bb":[18,9,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_ilyuha":{"f":64,"bb":[21,13,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_mykhal":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_klima":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_dima":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_zaga":{"f":64,"bb":[19,12,42,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_alik":{"f":64,"bb":[21,12,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_pasya":{"f":64,"bb":[21,12,43,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}},"n_faceless":{"f":64,"bb":[21,14,41,62],"idle":{"n":2},"run":{"n":8},"atk1":{"n":6},"atk2":{"n":8},"hit":{"n":2},"death":{"n":7}}};
for(let i=0;i<12;i++)SPR['champ'+i]={...SPR.kachx};
SPR.gopf={f:384,bb:[151,140,272,360],idle:{n:2},run:{n:8},atk1:{n:5},atk2:{n:8},hit:{n:2},death:{n:5}};
for(let i=1;i<6;i++){SPR['gopf'+i]={...SPR.gopf};SPR['gopx'+i]={...SPR.gopx};SPR['kachx'+i]={...SPR.kachx};}
// другий гопнік (високий, без кепки) — половина гопніків за іменем
// другий боєць кожного класу — половина суперників за іменем
const ALT_BB={gopy:[142,138,253,359],ity:[144,140,280,359],kachy:[135,140,288,359],majy:[149,140,273,359],itg:[162,140,281,359],gopg:[148,140,273,359],kachg:[147,140,273,359],majg:[163,140,281,359]};
for(const k in ALT_BB){SPR[k]={...SPR.gopx,bb:ALT_BB[k]};for(let i=1;i<6;i++)SPR[k+i]={...SPR[k]};}
const ALT_SPR={'Гопнік':'gopy','Айтішнік':'ity','Качок':'kachy','Мажор':'majy'},ALT_FEM={'Гопнік':'gopg','Айтішнік':'itg','Качок':'kachg','Мажор':'majg'};
const altSpr=f=>!f.boss&&!f.look&&!STORY_LOOK[f.name]&&hstr(f.name||'')%2===1?(f.fem?ALT_FEM:ALT_SPR)[f.arch]||null:null;
Object.assign(SPR,{"b_ilyuha":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_alik":{"f":384,"bb":[150,140,276,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_faceless":{"f":384,"bb":[150,140,276,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_boss":{"f":384,"bb":[149,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_vampir":{"f":384,"bb":[150,140,276,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_gucal":{"f":384,"bb":[149,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_zhora":{"f":384,"bb":[149,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_zaga":{"f":384,"bb":[149,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_zyuzik":{"f":384,"bb":[147,140,273,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_kaban":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_klima":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_kum":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_mykhal":{"f":384,"bb":[149,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_myakish":{"f":384,"bb":[150,140,276,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_nekroz":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_pasya":{"f":384,"bb":[150,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_rivne":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_talash":{"f":384,"bb":[149,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"b_shnyr":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"itf":{"f":384,"bb":[171,140,273,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"itx":{"f":384,"bb":[150,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"majx":{"f":384,"bb":[149,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"majf":{"f":384,"bb":[172,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"kachf":{"f":384,"bb":[149,140,272,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"herox3":{"f":384,"bb":[139,140,270,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"herox4":{"f":384,"bb":[140,140,271,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"p_bspace":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"p_bohush":{"f":384,"bb":[150,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"p_just":{"f":384,"bb":[151,140,271,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"drg":{"f":384,"bb":[149,140,274,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}}});
for(let i=1;i<6;i++)for(const b of ['itx','kachf','majx','majf','itf','drg'])SPR[b+i]={...SPR[b]};
Object.assign(SPR,{"heroxf":{"f":384,"bb":[144,140,275,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"heroxf1":{"f":384,"bb":[145,140,273,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"heroxf2":{"f":384,"bb":[147,140,272,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"heroxf3":{"f":384,"bb":[147,140,270,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}},"heroxf4":{"f":384,"bb":[151,140,277,360],"idle":{"n":2},"run":{"n":8},"atk1":{"n":5},"atk2":{"n":8},"hit":{"n":2},"death":{"n":5}}});
const ROW={idle:0,run:1,atk1:2,atk2:3,hit:4,death:5};
const ALIAS={skater:'gop',biker:'major',neformal:'major',brawler:'major'};
const UP={gop:'gopx',kachok:'kachx',major:'majx',it:'itx',hero:'herox',n_gucal:'b_gucal',n_vampir:'b_vampir',n_klima:'b_klima',n_mykhal:'b_mykhal',n_ilyuha:'b_ilyuha',n_zaga:'b_zaga',n_alik:'b_alik',n_pasya:'b_pasya',n_faceless:'b_faceless',n_dima:'b_talash',n_zyuzik:'b_zyuzik'};
const UPK=k=>{const u=/^([a-z_]+?)(\d*)$/.exec(k);return u&&UP[u[1]]&&SPR[UP[u[1]]+u[2]]?UP[u[1]]+u[2]:k;};
const RES=k=>{k=UPK(k);if(SPR[k])return k;const m=/^([a-z]+?)(\d*)$/.exec(k)||[0,'gop',''];const b=ALIAS[m[1]]||m[1],n=(+m[2]||0)%6;return UPK(SPR[b+(n||'')]?b+(n||''):'gop');};
const SPR_H=new Proxy({},{get:(t,k)=>(k=RES(k),/^heroxf/.test(k)?.64:/^herox/.test(k)?.74:/^kachx|^kachy|^champ/.test(k)?.70:/^kachf|^kachg/.test(k)?.66:/^gopf|^itf|^majf|^itg|^gopg|^majg/.test(k)?.64:/^gopx|^gopy|^ity|^majy|^b_|^p_|^itx|^majx|^drg/.test(k)?.68:/^kachok|n_bulat|n_vampir|n_gucal|n_klima|n_mykhal/.test(k)?3.0:3.1)});
const ANIMS=['idle','run','atk1','atk2','hit','death'];
const IMG={};
function img(src){if(!IMG[src]){const i=new Image();i.src=src;IMG[src]=i;}return IMG[src];}
// У бойових аркушах цих серій зменшено голови. Компенсуємо втрату висоти
// в стійці (базовий зріст 220 px), зберігаючи ту саму опору під ногами.
const battleScale={
  majy:220/(220-59*.23),ity:220/(220-62*.18),kachy:220/(220-57*.14),
  gopg:220/(220-57*.19),majg:220/(220-57*.17),majf:220/(220-56*.15)
};
for(const [family,scale] of Object.entries(battleScale)){
  for(let i=0;i<6;i++)SPR[family+(i||'')].battleScale=scale;
}
const SPRV=k=>SPR[k]?.battleScale?7:6;
const sheet=(spr,anim)=>img(`assets/lpc/${RES(spr)}.webp?v=${SPRV(RES(spr))}`);
const BGS={arena:'assets/bg/center.png',1:'assets/bg/center.png',2:'assets/bg/pidval.png',3:'assets/bg/garages.png',4:'assets/bg/rail.png',5:'assets/bg/bosoffice.png',6:'assets/bg/baraky.png'};
const BANNER={1:'assets/bg/center.png',2:'assets/bg/pidval.png',3:'assets/bg/garages.png',4:'assets/bg/rail.png',5:'assets/bg/bosoffice.png',6:'assets/bg/baraky.png',7:'assets/bg/pidmostom.png',8:'assets/bg/gazotron.png',9:'assets/bg/soborna.png'};
const NPC_LOOK={'Сєрий':{spr:'n_serij',filter:'none'},'Блат':{spr:'n_bulat',filter:'none'},'Едік':{spr:'n_edik',filter:'none'},'Назарчік':{spr:'n_pezdyur',filter:'none'},
  'Дикій':{spr:'b_gucal',filter:'none'},'Вампір':{spr:'b_vampir',filter:'none'},'Тоха':{spr:'n_toha',filter:'none'},'Кум':{spr:'b_kum',filter:'none'},'Вєталь':{spr:'n_romich',filter:'saturate(.45) brightness(.85)'},'Бос':{spr:'b_boss',filter:'none'},'Людка':{spr:'n_pindra',filter:'none'},
  'Вадя':{spr:'n_vadia',filter:'none'},'Макс':{spr:'n_maks',filter:'none'},'Зюзік':{spr:'b_zyuzik',filter:'none'},'Ілюха':{spr:'b_ilyuha',filter:'none'},'Михал':{spr:'b_mykhal',filter:'none'},
  'Сєрьога':{spr:'b_klima',filter:'none'},'Дімон':{spr:'b_talash',filter:'none'},'Загон':{spr:'b_zaga',filter:'none'},'Лумич':{spr:'b_alik',filter:'none'},'Скевич':{spr:'b_pasya',filter:'none'},
  'Ірина':{spr:'majf3',filter:'none'},'Тамара':{spr:'majf1',filter:'none'},'Алла':{spr:'gopf',filter:'none'},'Захар':{spr:'n_pezdyur',filter:'hue-rotate(80deg)'},
  'Вада':{spr:'it3',filter:'saturate(.8)'},'Тарас':{spr:'it2',filter:'hue-rotate(-40deg) saturate(1.6)'},
  'Миколайович':{spr:'kachok3',filter:'none'},'Ромічь':{spr:'gop3',filter:'none'},'Свєтка':{spr:'majf',filter:'none'},
  'Джаст':{spr:'p_just',filter:'none'},'Анатоліч':{spr:'p_bspace',filter:'none'},'Палич':{spr:'p_bohush',filter:'none'},
  'Некроз':{spr:'b_nekroz',filter:'none'},'Мякіш':{spr:'b_myakish',filter:'none'},'Юра':{spr:'b_zhora',filter:'none'},
  'Кабан':{spr:'b_kaban',filter:'none'},'Закон':{spr:'b_shnyr',filter:'none'},'Форсунка':{spr:'b_rivne',filter:'none'}};
NPC_LOOK['Хорват']=NPC_LOOK['Зюзік'];
const STORY_LOOK={'Сєрьога':{...NPC_LOOK['Сєрьога'],k:1.075},'Дімон':{...NPC_LOOK['Дімон'],k:1.05},'Загон':{...NPC_LOOK['Загон'],k:1.025},'Вампір':{...NPC_LOOK['Вампір'],k:1.075},
  'Безликий':{spr:'b_faceless',filter:'none',k:1},'Лумич і Скевич':{...NPC_LOOK['Лумич'],k:1.025},'Бос':{...NPC_LOOK['Бос'],k:1.125},'Кум':{...NPC_LOOK['Кум'],k:1.06},
  'Ілюха':{...NPC_LOOK['Ілюха'],k:1.025},'Михал':{...NPC_LOOK['Михал'],k:1.05},'Зюзік':{...NPC_LOOK['Зюзік'],k:1.025},'Дикій':{...NPC_LOOK['Дикій'],k:1.05},
  'Розсіяний Некроз':{...NPC_LOOK['Некроз'],k:1.1},'Льоха Мякіш':{...NPC_LOOK['Мякіш'],k:1.06},'Хорват':{...NPC_LOOK['Зюзік'],k:1.05},'Юра':{...NPC_LOOK['Юра'],k:1.025},
  'Кабан':{...NPC_LOOK['Кабан'],k:1.1},'Закон':{...NPC_LOOK['Закон'],k:1.05},'Міша Форсунка':{...NPC_LOOK['Форсунка'],k:1.025}};
const FEM_SPR={'Гопнік':'gopf','Мажор':'majf','Айтішнік':'itf','Качок':'kachf'};
const ARCH_SPR={'Гопнік':'gopx','Качок':'kachx','Мажор':'majx','Айтішнік':'itx','Авторитет':'kachx'};
function gearOv(f){return{};}
// шари одягу поверх базового героя: кадри в атласах assets/lay/lay<N>.webp, координати в LAYM (js/laymap.js)
const LAY_V=19,layImg=k=>LAYM[k]?img(`assets/lay/lay${LAYM[k][0]}.webp?v=${LAY_V}`):null,LAYF={};
function layFr(k,cell){let m=LAYF[k];if(!m){m=LAYF[k]={};const a=LAYM[k]?LAYM[k][1]:[];for(let i=0;i<a.length;i+=7)m[a[i]]=a.slice(i+1,i+7);}return m[cell];}
// Запасний малюнок для пропусків в атласі та очищеного порожнього кадру.
function drawMissingBelt(c,k,cell,dx,dy,sc,li){
  const female=k.endsWith('_f'),q=layFr(k,cell===43?42:0);
  if(!q)return;
  const [x,y,w,h,l,t]=q;
  if(cell===44){
    c.save();
    c.translate(dx+(female?147:144)*sc,dy+(female?333:345)*sc);
    c.rotate(-Math.PI/2);
    c.drawImage(li,x,y,w,h,-w*sc/2,-h*sc/2,w*sc,h*sc);
    c.restore();
  }else{
    const ox=cell===43?-9:(female?0:6),oy=cell===43?30:-12;
    c.drawImage(li,x,y,w,h,dx+(l+ox)*sc,dy+(t+oy)*sc,w*sc,h*sc);
  }
}
function drawLay(c,k,cell,dx,dy,sc){const li=layImg(k),q=layFr(k,cell);if(!li||!li.complete||!li.naturalWidth)return;sc=sc||1;
  if(k==="w_fireaxe"&&cell<2&&q)return drawFireaxeIdle(c,li,q,cell,dx,dy,sc);
  if(k.startsWith("b_")&&(!q||(cell===44&&k==="b_praporg_f")))return drawMissingBelt(c,k,cell,dx,dy,sc,li);
  const adjust=gearAdjust[k]?.[cell];if(adjust)return drawGearTile(c,k,cell,dx,dy,sc,li,adjust);if(!q)return;c.drawImage(li,q[0],q[1],q[2],q[3],dx+q[4]*sc,dy+q[5]*sc,q[2]*sc,q[3]*sc);}
// для sprBox: шари, зведені в один малий аркуш 1024×768 (як lpc_s), кешуються як blob-URL
const LAYC={};
function layComp(lay){const key=lay.join(',');if(LAYC[key]&&LAYC[key]!=='…')return LAYC[key];if(LAYC[key])return null;
  const ims=lay.map(layImg).filter(Boolean);const go=()=>{const cv=document.createElement('canvas');cv.width=1024;cv.height=768;const c=cv.getContext('2d');c.imageSmoothingQuality='high';
    lay.forEach(k=>{for(let r=0;r<6;r++)for(let i=0;i<8;i++)drawLay(c,k,r*8+i,i*128,r*128,1/3);});
    cv.toBlob(b=>{LAYC[key]=URL.createObjectURL(b);document.querySelectorAll(`[data-lk="${key}"]`).forEach(e=>{e.style.backgroundImage=`url(${LAYC[key]}),`+e.style.backgroundImage;});});};
  LAYC[key]='…';let n=ims.length;if(!n){go();return null;}ims.forEach(i=>{if(i.complete&&i.naturalWidth){if(!--n)go();}else{i.addEventListener('load',()=>{if(!--n)go();},{once:true});i.addEventListener('error',()=>{if(!--n)go();},{once:true});}});return null;}
const ARMOR_LAY=[];
// шар під конкретну річ (назва предмета -> ключ шару); порядок малювання: взуття, ремінь, одяг, голова
const ITEM_LAY={'Бейс':'h_beis','Пусєр':'a_puser','Ремінь з Базарчіка':'b_bazar','Кроси «Найк» з Базару':'f_nike',
  'Бейс «Голда»':'h_golda','Кожанка «Бригада»':'a_brigada','Ремінь «Дольче-Габана»':'b_dg',
  'Мотошолом без візора':'h_moto','Куртка байкера зі Здовбиці':'a_biker','Ремінь «Ява»':'b_yava','Байкерські казаки':'f_kazaky',
  'Каска з будівництва':'h_hard','Броник':'a_bronik','Ремінь від діда-прапора':'b_praporg','Берці від дядька':'f_bertsi',
  'Шолом «Тактікул»':'h_tact','Тактікул-куртка':'a_tact','Ремінь безпеки з «Опеля»':'b_opel','Берці «Буря»':'f_burya',
  'Боксерський шлем «Пацан»':'h_boxhelm','Боксерська майка «Рівне»':'a_boxtank','Пояс чемпіона Рівного':'b_champrivne','Кроси «Бігом звідси»':'f_bigom',
  'Шолом для спарингу':'h_spar','Куртка чемпіона району':'a_champ','Пояс чемпіона Здовбиці':'b_champzd','Кроси зі Спорттоварів, ще з біркою':'f_champ',
  'Балаклава Вампіра':'h_balac','Чорний броник Вампіра':'a_vampvest','Ремінь «Черепушка»':'b_skull','Мотоботи Палича-молодшого':'f_motob',
  'Капюшон «Staff»':'h_staffhood','Куртка «Staff»':'a_staff','Бананка «Гучі» з Хмельницького':'b_bananka','Кроси «Staff»':'f_staff',
  'Каска, шо пахне цементом':'h_cement','Спецовка, шо стоїть сама':'a_spec','Пояс монтажника, шо не мився':'b_tool','Берці «Цемент»':'f_cement',
  'Бейс з Дикого':'h_dykyi','Пальто з Дикого':'a_coat','Туфлі з Дикого, лаковані':'f_dykyi',
  'Шапка з помпоном':'h_pompon','Пусєр з оленями':'a_deer','Капці «Спорт»':'f_kaptsi',
  'Битка з Базарчіка':'w_bat','Цєпура голдова':'n_goldchain',
  'Панама з Восьмьорки':'h_panama','Шуба з Польщі, трохи з міллю':'a_fur','Чоботи рибака':'f_fish','Респіратор з цеху':'h_resp','Роба зварювальника':'a_weld','Чоботи Палича':'f_palych','Кепка-восьмиклинка':'h_newsboy','Шкірянка «Вокзальна»':'a_vokzal','Ковбойські сапогі':'f_cowboy','Корона з ДК':'h_crown','Мантія з тюлю ДК':'a_mantle','Перука «Модерн Токінг»':'h_wig','Кожанка Равновєсія':'a_ravn','Лакові туфлі для танцполу':'f_dance','Кепка в червоно-білу клітинку':'h_check','Олімпійка «Три полоски»':'a_track','Кросівки «Абібас»':'f_abibas','Шолом для велика «Десна»':'h_desna','Майка «Качалка на Заводській»':'a_gym','Кросівки для станової':'f_deadlift','Капюшон з навушниками':'h_hoodphones','Худі «Hello, World»':'a_hello','Кроси доставщика':'f_courier','Капюшон-гребінь':'h_crest','Косуха Некроза':'a_necro','Студійні навушники Джаста':'h_studio','Худі з крилами Хорвата':'a_flannel','Кроси Блата':'f_suede','Ножик від мамки':'w_kknife','Розочка з-під «Рогані»':'w_bottle','Ланцюг з «Аїста»':'w_chain','Кастет «П’ятірня»':'w_knuckles','Нунчаки як у Брюса':'w_nunchaku','Мачете для бур’яну':'w_machete','Телескопічка':'w_tele','Арматурина з ЦШК':'w_rebar','Ключка, шо від сусіда':'w_hockey','Сокирка з пожарного щита':'w_fireaxe','Ланцюжок «Срібло-ніби»':'n_silver','Підвіска-дискокуля':'n_disco','Флешка на шнурку':'n_flash','Клавіша Esc на ланцюжку':'n_esc','Цепок «під себе», 585-та проба (кажуть)':'n_goldchain','Каска з ЦШК, жовта':'h_hard',
  'Маска «Джейсон з Посьолка»':'h_jason','Броник «Холодильник»':'a_fridge','Кроси «Бігом від ментів»':'f_runblack','Кепка з бази «Цельсію»':'h_celsius','Чоботи «Рєквізит»':'f_riding','Гумовий «демократизатор»':'w_tonfa','Заточка з ложки':'w_shiv','Мачете «Рембо»':'w_rambo','Нунчаки золоті, як зуби':'w_gnun','Ножара Сєрьоги':'w_combat','Ніж для карасів':'w_fillet','Ніж «Staff»':'w_folder','Ланцюг «Пєтушиний гребінь»':'w_redchain','Бита з цвяхами «Гаражна»':'w_nailbat','Сокирка для дров':'w_axe','Кувалда з РеМеЗе':'w_sledge','Ланцюг ГРМ від «Жигуля»':'w_timing','Метелик «Під мостом»':'w_butterfly','Ключ від міста':'w_citykey','Кастет «Три полоски»':'w_knux3','Мікрофон діджея на шнурі':'w_mic','Механічна клава з алюмінію':'w_keyboard','Ланцюг з Харлєя':'w_harley','Ключі від усіх підвалів':'w_keys','Ключ на 32 від «Яви»':'w_wrench','Труба з гаража':'w_pipe','Кастет Вади':'w_knuxvada','Меч сина коваля з-під Скаліци':'w_sword','Барсетка на пузі':'b_barsetka','Барсетка на пузо':'b_barsetka','Ремінь Лумича':'b_lumych','Ремінь «Пєтух»':'b_petuh','Ремінь «Гучі»':'b_gucci','Атлетичний пояс Миколайовича':'b_athlete','Ремінь з бляхою «Harley»':'b_harley','Пояс-гаманець Джаста':'b_wallet','Ремінь «Луї Віттон» з Хмельницького':'b_lv','Скотч «Нова пошта», три шари':'b_tape','Ремінь від «Варвіка»':'b_warwick','Жетон від патрульних':'n_badge','Ялинка-ароматизатор «Кокос»':'n_tree','Шарф «Вереса»':'n_scarf','Респіратор «Пелюстка»':'h_petal','Ліхтарик-налобник':'h_lamp','Маска Безликого':'h_faceless','Каптур «Нєгри»':'h_negri','Окуляри з синім фільтром':'h_bluegl','Протигаз «Зона», з болтами в кишені':'h_gasmask',
  'Кепка Сєрьоги з дірочкою':'h_serioga','Худі Вади з Посьолку':'a_vada','Кросівки Вєталя, тікали від усіх':'f_romich','Ланцюг «Карбон»':'w_carbon'};
// Довжина верху визначає видимість пояса для всієї анімації.
const LONG_TOPS=new Set(['a_fur','a_deer','a_tact','a_spec','a_weld','a_coat','a_mantle','a_flannel']);
const LAY_ORD=['boots','armor','belt','ring','charm','helmet','weapon'];
function itemLay(it){if(!it)return null;const nm=(it.base||it.original||it.name).replace(/ \+\d+$/,'');if(ITEM_LAY[nm])return ITEM_LAY[nm];if(it.slot==='armor'){const x=ARMOR_LAY.find(x=>x[0].test(it.original||it.name));return x?x[1]:null;}return null;}
const gearHid=s=>!!(p&&p.hide&&p.hide[s]);
function heroLook(k){const a=p&&!gearHid('armor')&&p.equip.armor&&ITEMS[p.equip.armor];let v='',f='none';
  if(a){if((a.original||a.name).includes('Чорн'))f='brightness(.6) contrast(1.2)';else v=a.lvl>=20?'4':a.lvl>=15?'3':a.lvl>=10?'2':a.lvl>=5?'1':'';}
  const lk=k=>!k||!p?null:p.fem?(LAYM[k+'_f']?k+'_f':null):LAYM[k]?k:null;
  const top=itemLay(a),cover=LONG_TOPS.has(top)&&lk(top);
  const lay=p?LAY_ORD.filter(s=>!gearHid(s)).map(s=>lk(itemLay(p.equip[s]&&ITEMS[p.equip[s]]))).filter(k=>k&&!(cover&&k.startsWith('b_'))):[];
  if(lay.length&&(!a||lk(itemLay(a)))){v='';f='none';}
  return{spr:'herox'+(p&&p.fem?'f':'')+v,filter:f,k:k||1,...(lay.length?{lay}:{}),...gearOv(p)};}
function look(f,side){
  if(side==='p')return heroLook();
  if(f.look)return f.look;
  if(f.name==='Тінь Безликого'&&STORY_LOOK['Безликий'])return{...STORY_LOOK['Безликий'],filter:'brightness(.55) saturate(.4)'};if(f.name==='Олексійович')return{spr:'kachx1',filter:'sepia(.3)',k:1.06};if(STORY_LOOK[f.name])return{...STORY_LOOK[f.name],...gearOv(f)};
  const h=f.hue||0;if(f.boss){const rv=RIVALS.findIndex(r=>r.name===f.name),ci=rv>=0?rv*2+1:Math.floor(h*7.3+(f.name||'').length*5);return{spr:'champ'+(ci%12),filter:'none',k:1.05,...gearOv(f)};}
  const spr=altSpr(f)||(f.fem&&FEM_SPR[f.arch]?FEM_SPR[f.arch]:ARCH_SPR[f.arch]||'gop');
  const v=Math.floor(h/60)%6,filter=spr==='kachx'&&f.boss?'saturate(1.3) brightness(1.08)':'none';
  return{spr:spr+(v||''),filter,k:f.boss?1.12:1,...gearOv(f)};
}
const mkPose=()=>({ph:Math.random()*4,ax:0,kx:0,ky:0,flash:0,shield:0,face:1,anim:'idle',a0:0,once:false,dead:false,rage:0});
// Стійка Б. Зводимо кадр і спорядження один раз, потім кешуємо 30 фаз
// поточного образу (24 кадри/с). Координати прототипу відносно (200,141).
let stanceCache;
function stanceContext(w,h){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  return cv.getContext('2d');
}
function stanceFrame(L,im,t,weight){
  const layers=L.lay||[],key=[L.spr,...layers].join(',');
  if(stanceCache?.key!==key){
    if(layers.some(k=>!layImg(k)?.complete||!layImg(k).naturalWidth))return null;
    const c=stanceContext(384,384);
    c.drawImage(im,0,0,384,384,0,0,384,384);
    for(const k of layers)drawLay(c,k,0,0,0,1);
    stanceCache={key,src:new Uint32Array(c.getImageData(0,0,384,384).data.buffer),frames:[]};
  }
  const {src,frames}=stanceCache,phase=Math.round(t*24)%30;
  if(weight===1&&frames[phase])return frames[phase];
  const phi=phase*2*Math.PI/30,sway=-6+4*Math.sin(phi),bend=12+2.1*Math.cos(phi),lift=5+3*Math.sin(phi+.9);
  // Поля охоплюють також головні убори й предмети в руці.
  const c=weight===1?stanceContext(208,256):(stanceCache.transition??=stanceContext(208,256));
  const data=stanceCache.data??=c.createImageData(208,256),out=new Uint32Array(data.data.buffer);
  let z=0;
  for(let y=-32;y<224;y++){
    const up=weight*clamp((190-y)/105,0,1),hip=weight*clamp((y-90)/75,0,1)*clamp((199-y)/32,0,1);
    const arm=weight*clamp((y-48)/14,0,1)*clamp((100-y)/23,0,1);
    const dx=sway*up,sy=y-bend*up;
    for(let x=-96;x<112;x++){
      const side=clamp((x+14)/25,0,1);
      let sx=x-dx-hip*(side*10-9);
      sx-=arm*clamp((sx-30)/16,0,1)*9;
      sx+=arm*clamp((-sx-5)/18,0,1)*6;
      const yy=sy+arm*side*clamp((sx-30)/15,0,1)*lift;
      out[z++]=src[Math.round(141+yy)*384+Math.round(200+sx)];
    }
  }
  c.putImageData(data,0,0);
  if(weight===1)frames[phase]=c.canvas;
  return c.canvas;
}
// Кеш належить лише поточному босу. 60 фаз при 24 кадрах/с = 2,5 с.
// Рамка 208×256 зі зміщенням (104,109) така сама, як у стійки героя.
function bossStanceFrame(ps,im,t){
  if(!ps.breath){
    const c=stanceContext(384,384);
    c.drawImage(im,0,0,384,384,0,0,384,384);
    ps.breath={src:new Uint32Array(c.getImageData(0,0,384,384).data.buffer),frames:[],data:c.createImageData(208,256)};
  }
  const {src,frames,data}=ps.breath,phase=Math.round(t*24)%60;
  if(frames[phase])return frames[phase];
  const a=phase*Math.PI*2/60,shift=4.3*Math.sin(a),bend=6-5.5*Math.cos(a),lift=3.7*Math.sin(a+.9);
  const reach=2*Math.cos(a),out=new Uint32Array(data.data.buffer);
  let z=0;
  for(let y=109;y<365;y++){
    const upper=clamp((338-y)/100,0,1),arm=clamp((y-167)/20,0,1)*clamp((249-y)/26,0,1);
    for(let x=104;x<312;x++){
      const hand=arm*clamp((x-234)/17,0,1);
      const sx=x-shift*upper-hand*reach;
      const sy=y-bend*upper+hand*lift-arm*clamp((221-x)/16,0,1)*lift*.55;
      out[z++]=src[Math.round(sy)*384+Math.round(sx)];
    }
  }
  const c=stanceContext(208,256);
  c.putImageData(data,0,0);
  return frames[phase]=c.canvas;
}
function setAnim(ps,anim,once){
  if(ps===Stage.pose.p)ps.previous=ps.anim;
  ps.anim=anim;ps.a0=Stage.t;ps.once=!!once;}
function drawSprite(c,L,x,y,dir,ps,t){
  const m=SPR[RES(L.spr)];
  let n=m[ps.anim].n,fps=ps.anim==='idle'?(ps.calm?.9:2.4):ps.anim==='run'?14:ps.anim==='death'?10:ps.anim.startsWith('atk')?n/.38:12;
  let i=Math.floor((t-ps.a0+(ps.anim==='idle'?(ps.ph||0):0))*fps);
  if(ps.once){if(i>=n){if(ps.anim==='death')i=n-1;else{setAnim(ps,'idle');i=0;}}}else i=((i%n)+n)%n;
  if(ps.calm&&ps.anim==='idle')i=0;
  const im=sheet(L.spr,ps.anim);if(!im.complete||!im.naturalWidth)return;
  const fit=ps===Stage.pose.e?(m.battleScale||1):1;
  const sc=SPR_H[L.spr]*(L.k||1)*fit,f=m.f,cx=(m.bb[0]+m.bb[2])/2,fy=m.bb[3];
  // Атака починається розбігом. Переходи змінюють лише малюнок, не час подій.
  const player=ps===Stage.pose.p&&!ps.dead&&!ps.calm&&f===384;
  const leaving=player&&ps.previous==='idle'&&(ps.anim==='run'||ps.anim.startsWith('atk'))&&t-ps.a0<.07;
  const returning=ps.previous==='run'||ps.previous?.startsWith('atk');
  const weight=ps.anim==='idle'&&returning?ez((t-ps.a0)/.12):1;
  const bossIdle=ps.bossIdle&&ps.anim==='idle'&&!ps.dead&&!ps.calm&&f===384;
  const stance=bossIdle?bossStanceFrame(ps,im,t+ps.ph):player&&(ps.anim==='idle'||leaving)&&stanceFrame(L,im,t+(ps.ph||0),weight);
  c.save();c.translate(x,y);if(!stance&&ps.anim==='idle'&&!ps.dead){const b=Math.sin((t+(ps.ph||0))*Math.PI*2*(ps.calm?.6:.85)),am=ps.calm?.4:1;c.scale(1-.007*b*am,1+.014*b*am);}c.scale(dir*sc,sc);
  let flt=L.filter&&L.filter!=='none'?L.filter:'';
  if(ps.flash>.55)flt+=' brightness(2.4)';
  if(ps.rage)flt+=' drop-shadow(0 0 2px #ff4a1a)';
  c.filter=flt||'none';c.imageSmoothingEnabled=false;
  if(stance){
    if(leaving){
      // Змішуємо цілі кадри, щоб під одягом не просвічувало тло.
      const mix=clamp((t-ps.a0)/.07,0,1);
      const next=stanceCache.next??=stanceContext(f,f),blend=stanceCache.blend??=stanceContext(f,f);
      next.clearRect(0,0,f,f);
      next.drawImage(im,i*f,ROW[ps.anim]*f,f,f,0,0,f,f);
      for(const k of L.lay||[])drawLay(next,k,ROW[ps.anim]*8+i,0,0,1);
      blend.save();blend.clearRect(0,0,f,f);
      blend.globalAlpha=1-mix;blend.drawImage(stance,104,109);
      blend.globalCompositeOperation='lighter';blend.globalAlpha=mix;blend.drawImage(next.canvas,0,0);
      blend.restore();c.drawImage(blend.canvas,-cx,-fy);
    }else c.drawImage(stance,104-cx,109-fy);
    c.restore();return;
  }
  const ovd=o=>{const oi=img(`assets/lpc/ov_${o}.png`);if(oi.complete&&oi.naturalWidth)c.drawImage(oi,i*192,ROW[ps.anim]*192,192,192,-cx-64,-fy-64,192,192);};
  (L.ovb||[]).forEach(ovd);
  c.drawImage(im,i*f,ROW[ps.anim]*f,f,f,-cx,-fy,f,f);
  (L.lay||[]).forEach(o=>drawLay(c,o,ROW[ps.anim]*8+i,-cx,-fy,f/384));
  (L.ov||[]).forEach(ovd);
  c.restore();
}
const Stage={cv:null,c:null,t:0,last:0,q:[],parts:[],texts:[],stains:[],embers:[],crowd:[],shake:0,zoom:1,zA:0,zT:0,zx:SW/2,zy:200,slow:0,dim:0,wflash:0,excite:0,pose:{p:mkPose(),e:mkPose()},L:{},bg:BGS.arena,running:false,onDone:null,
  init(){try{document.fonts.load('30px "Rubik Mono One"',TX.t('stage.Stage.init'));}catch(e){}this.cv=document.createElement('canvas');this.cv.className='stage';this.cv.setAttribute('aria-label',TX.t('stage.Stage.init.2'));this.c=this.cv.getContext('2d');},
  reset(e){this.q=[];this.parts=[];this.texts=[];this.stains=[];this.embers=[];this.shake=0;this.zoom=1;this.zA=0;this.zT=0;this.slow=0;this.dim=0;this.wflash=0;this.excite=0;
    this.pose={p:mkPose(),e:mkPose()};this.L={p:look(p,'p'),e:look(e,'e')};this.onDone=null;
    // Сюжетні боси, зокрема Безликий, не завжди мають бойовий прапорець boss.
    const spr=RES(this.L.e.spr);
    this.pose.e.bossIdle=!spr.startsWith('herox')&&!!(e.boss||e.bossIdle||spr.startsWith('b_')||STORY_LOOK[e.name]);
    const sq=e.story&&MAIN.find(x=>x.id===e.story),q=sq&&BGS[sq.act]?sq:null;const pb=!q&&(PLACE_BG[p.loc+':'+e.place]||PLACE_BG[e.place]);this.bg=q?BGS[q.act]:bgPath(pb||dist().rbg||dist().bg);this.bgk=q?String(BGS[q.act]).split('/').pop().replace(/\..*$/,''):(pb||dist().rbg||dist().bg);this.bgf=((q?(ACT_F[q.act]||''):pb?'':(dist().flt==='none'?'':dist().flt))+TOD_F[todK()]).trim();img(this.bg);
    this.crowd=[];
    for(const s of ['p','e']){ANIMS.forEach(a=>sheet(this.L[s].spr,a));[...(this.L[s].ov||[]),...(this.L[s].ovb||[])].forEach(o=>img(`assets/lpc/ov_${o}.png`));(this.L[s].lay||[]).forEach(o=>layImg(o));}},
  busy(){return this.q.length>0},
  quick(ev){if(ev.hpE!=null||ev.hpP!=null)hpDom(ev);
    if(ev.type==='end'){const L=ev.win?'e':'p';this.pose[L].dead=true;if(this.pose[L].anim!=='death')setAnim(this.pose[L],'death',true);cmx(ev.win?'win':'lose',SW/2,95,ev.win?TX.t('stage.Stage.quick'):TX.t('stage.Stage.quick.2'),50,{life:1.8});}
    else if(ev.type==='potion')ftxt(sx(ev.who||'p'),GROUND-190,'+'+ev.d,'#6bbf7a',28,{cf:1});
    else if(ev.type==='bleed')ftxt(sx(ev.who),GROUND-170,'−'+ev.d,'#ff6b5b',22,{cf:1});
    else if(ev.r){const df=ev.who==='p'?'e':'p',r=ev.r;if(r.t==='pierce')aceCard(df);{const yy=GROUND-(ev.who==='p'?200:170);if(r.t==='hit')ftxt(sx(df),yy,'−'+r.d,'#ff7a6b',24,{cf:1});else cmx(r.t==='block'?'blok':r.t==='dodge'?'uhyl':r.t==='crit'?'krit':'prob',sx(df),yy,r.t==='block'?TX.t('stage.Stage.quick.3'):r.t==='dodge'?TX.t('stage.Stage.quick.4'):(r.t==='crit'?TX.t('stage.Stage.quick.5'):TX.t('stage.Stage.quick.6'))+r.d,28);}if(r.d>0)this.pose[df].flash=.6;}},
  settle(){for(const k of ['p','e']){const q=this.pose[k];q.ax=0;q.face=1;if(!q.dead)setAnim(q,'idle');}this.slow=0;this.zT=0;},
  skip(){if(!this.q.length)return;const q=this.q.splice(0);q.forEach(ev=>{if(!ev.hit||ev.type==='end')this.quick(ev);});this.settle();const d=this.onDone;this.onDone=null;if(d)d();},
  play(evs,done){if(spd()===3){this.texts=this.texts.filter(t=>!t.id);this.settle();evs.forEach(ev=>this.quick(ev));this.onDone=null;ensureLoop();setTimeout(done,0);return;}
    const m=(REDUCED?.4:1)*(spd()===2?.4:1);evs.forEach(e=>{e.start=null;e.dur=(e.type==='end'?1.3:e.type==='rage'?.7:e.type==='potion'?.8:e.type==='bleed'?.5:e.quick?.8:1.15)*m});this.texts=this.texts.filter(t=>!t.id);this.q.push(...evs);this.onDone=done;ensureLoop();},
  attach(host){if(!host)return;if(!this.cv)this.init();host.appendChild(this.cv);aceKeep(host);ensureLoop();},
};
function sx(side){const ps=Stage.pose[side],d=side==='p'?1:-1;return BX[side]+d*(ps.ax+ps.kx);}
function burst(x,y,n,col,vx0,spread,grav,stain,ember){for(let i=0;i<n;i++)Stage.parts.push({x,y,vx:vx0+(Math.random()-.5)*spread,vy:-80-Math.random()*220,life:.6+Math.random()*.6,c:col,s:2+Math.random()*3,g:grav,stain,ember});}
function zoomTo(x,y,a,t){const S=Stage;if(REDUCED)return;S.zx=x;S.zy=y;S.zA=a;S.zT=t;}
function dust(x,dir,n){for(let i=0;i<n;i++)Stage.parts.push({x:x+(Math.random()-.5)*16,y:GROUND-2,vx:-dir*(20+Math.random()*50),vy:-10-Math.random()*35,life:.35+Math.random()*.3,c:'#c9b08a',s:3+Math.random()*3,g:-20,dust:true});}
function ftxt(x,y,txt,c,size,o){const life=(o&&o.life)||1.3,bg=o&&o.bg,cf=!!(o&&(o.cf||bg));Stage.texts.push({x,y,txt,c,size,life,l0:life,still:!!(o&&o.still),id:o&&o.id,pop:!!(o&&o.pop),bg,cf,
  rot:cf?(Math.random()-.5)*(bg?.26:.18):0,j:bg?Array.from({length:32},()=>.62+Math.random()*.22):null});}
// комікс-написи: [фон хмарки, колір літер]
const CMX={krit:['#ffd23a','#e8261c'],prob:['#ff9a2a','#fff6d0'],blok:['#5fb8f5','#ffffff'],uhyl:['#eef8ff','#2a8fd6'],lyut:['#ff4a1a','#ffe066'],win:['#ffd23a','#e8261c'],lose:['#2b2b2b','#ff6b5b']};
const cmx=(k,x,y,txt,size,o)=>ftxt(x,y,txt,CMX[k][1],size,{...o,bg:CMX[k][0]});
function drawFt(c,q){const age=q.l0-q.life;c.globalAlpha=clamp(q.life*1.5,0,1);
  if(!q.cf){const pa=q.pop?Math.max(0,1-age/.16):0;c.textBaseline='alphabetic';c.font=`${Math.round(q.size*(1+.7*pa))}px "Russo One", sans-serif`;
    c.lineWidth=6;c.strokeStyle='#0d0b09';c.strokeText(q.txt,q.x,q.y);c.fillStyle=q.c;c.fillText(q.txt,q.x,q.y);return;}
  const s=REDUCED?1:age<.08?.35+age/.08*.95:1+.3*Math.max(0,1-(age-.08)/.14),fs=Math.round(q.size*.8);
  c.save();c.translate(q.x,q.y-q.size*.35);c.rotate(q.rot);c.scale(s,s);c.textBaseline='middle';c.lineJoin='round';
  c.font=`${fs}px "Rubik Mono One","Russo One",sans-serif`;
  if(q.bg){const tw=c.measureText(q.txt).width,R=tw/2+fs*.8,ky=Math.max(.42,fs*1.5/R),n=q.j.length/2;
    const path=()=>{c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r=R*(i%2?q.j[i]:1);c.lineTo(Math.cos(a)*r,Math.sin(a)*r*ky);}c.closePath();};
    c.save();c.translate(5,6);path();c.fillStyle='#0d0b09';c.fill();c.restore();
    path();c.fillStyle=q.bg;c.fill();
    c.save();path();c.clip();c.fillStyle='rgba(0,0,0,.13)';for(let yy=-R*ky;yy<R*ky;yy+=7)for(let xx=-R+((yy/7|0)%2)*3.5;xx<R;xx+=7){c.beginPath();c.arc(xx,yy,1.7,0,7);c.fill();}c.restore();
    path();c.lineWidth=4;c.strokeStyle='#0d0b09';c.stroke();}
  c.transform(1,0,-.14,1,0,0);
  c.fillStyle='#0d0b09';c.fillText(q.txt,3,4);c.lineWidth=7;c.strokeStyle='#0d0b09';c.strokeText(q.txt,0,0);c.fillStyle=q.c;c.fillText(q.txt,0,0);
  c.restore();}
function hitStop(t){if(!REDUCED&&spd()===1)Stage.stop=Math.max(Stage.stop||0,t);}
function impact(side,zone,r){
  const S=Stage,ps=S.pose[side],d=side==='p'?1:-1,x=sx(side),y=GROUND+ZY[zone],hx=x+d*14,back=-d;
  const hurt=()=>setAnim(ps,'hit',true);
  if(r.t==='hit'){ps.kx-=24;ps.flash=1;hurt();burst(hx,y,14,'#b3261c',back*170,200,600,1);S.shake=Math.max(S.shake,5);hitStop(.05);ftxt(x,y-50,'−'+r.d,'#ff6b5b',30,{pop:1,cf:1});}
  else if(r.t==='crit'){ps.kx-=55;ps.flash=1;hurt();burst(hx,y,24,'#b3261c',back*240,280,600,1);burst(hx,y,18,'#ffd25a',back*150,400,500,0,1);S.shake=14;hitStop(.13);cmx('krit',x,y-60,TX.t('stage.impact')+r.d,38,{pop:1});zoomTo(x,y,.2,.55);S.excite=1.2;}
  else if(r.t==='pierce'){ps.shield=1;ps.kx-=34;ps.flash=1;hurt();burst(hx,y,12,'#8fd0ff',back*150,380,500,0,1);burst(hx,y,14,'#b3261c',back*180,240,600,1);S.shake=9;hitStop(.09);cmx('prob',x,y-60,TX.t('stage.impact.2')+r.d,32,{pop:1});aceCard(side);zoomTo(x,y,.1,.4);S.excite=.8;}
  else if(r.t==='block'){ps.shield=1;ps.kx-=12;burst(hx+d*10,y,16,'#cfeaff',back*120,380,300);cmx('blok',x,y-55,TX.t('stage.impact.3'),30,{pop:1});}
  else if(r.t==='dodge'){ps.kx-=62;ps.ky-=26;cmx('uhyl',x,y-55,TX.t('stage.impact.4'),30,{pop:1});dust(x,d,8);}
}
function updStage(dt){
  const S=Stage;
  for(const s of ['p','e']){const q=S.pose[s];q.ax=0;if(!q.dead)q.kx*=Math.pow(.01,dt);q.ky*=Math.pow(.002,dt);q.flash=Math.max(0,q.flash-dt*3);q.shield=Math.max(0,q.shield-dt*2);q.dome=Math.max(0,(q.dome||0)-dt*1.4);
    if(q.anim==='run'&&Math.random()<.55)dust(sx(s),(s==='p'?1:-1)*q.face,1);}
  {const F=state.fight,on=F&&F.hint&&!F.over&&!S.pose.p.dead?1:0;S.bulb=(S.bulb||0)+(on-(S.bulb||0))*Math.min(1,dt*(on?7:10));}S.dim=Math.max(0,S.dim-dt*2.5);S.wflash=Math.max(0,S.wflash-dt*3);S.excite=Math.max(0,S.excite-dt*.8);S.zT=Math.max(0,S.zT-dt);
  S.zoom+=((S.zT>0?1+S.zA:1)-S.zoom)*Math.min(1,dt*(S.zT>0?10:4));
  const ev=S.q[0];
  if(ev){if(ev.start==null){ev.start=S.t;ev.hit=false;ev.ph=0;}const k=(S.t-ev.start)/ev.dur;
    if(ev.type==='end'){if(!ev.hit){ev.hit=true;const L=ev.win?'e':'p';S.pose[L].dead=true;if(S.pose[L].anim!=='death')setAnim(S.pose[L],'death',true);S.excite=2;zoomTo(sx(L),GROUND-80,.18,1);
      cmx(ev.win?'win':'lose',SW/2,95,ev.win?TX.t('stage.updStage'):TX.t('stage.updStage.2'),50,{life:1.8});}}
    else if(ev.type==='rage'){if(!ev.hit){ev.hit=true;S.pose.e.rage=1;S.shake=10;burst(sx('e'),GROUND-90,30,'#ff7a2a',0,500,200);cmx('lyut',sx('e'),GROUND-200,TX.t('stage.updStage.3'),36,{pop:1});}}
    else if(ev.type==='bleed'){if(!ev.hit){ev.hit=true;hpDom(ev);const x=sx(ev.who);S.pose[ev.who].flash=.7;burst(x,GROUND-90,10,'#b3261c',0,160,600,1);ftxt(x,GROUND-170,'−'+ev.d,'#ff6b5b',24,{cf:1});}}
    else if(ev.type==='potion'){if(!ev.hit&&k>.3){ev.hit=true;hpDom(ev);const wx=sx(ev.who||'p');burst(wx,GROUND-110,24,'#6bbf7a',0,200,-120);ftxt(wx,GROUND-190,'+'+ev.d,'#6bbf7a',30,{cf:1});}}
    else{const A=S.pose[ev.who],reach=(BX.e-BX.p)-150;
      if(ev.ph===0){ev.ph=1;setAnim(A,'run');if(ev.guard)S.pose.p.dome=.6;}
      if(ev.power&&k>.15&&k<.6){S.dim=1;for(let i=0;i<3;i++)Stage.parts.push({x:sx(ev.who)+(Math.random()-.5)*30,y:GROUND-40-Math.random()*90,vx:(Math.random()-.5)*30,vy:-30-Math.random()*60,life:.4+Math.random()*.3,c:pick(['#ff7a1a','#ffb43a','#ff4a1a']),s:3+Math.random()*3,g:-40});}
      if(ev.kill&&!ev.slowed&&k>=.36){ev.slowed=true;S.slow=REDUCED||spd()>1?0:.6;const df=ev.who==='p'?'e':'p';zoomTo(sx(df),GROUND-90,.32,1.1);}
      if(A.dead){}
      else if(k<.3)A.ax=ez(k/.3)*reach;
      else if(k<.72){A.ax=reach;if(ev.ph===1){ev.ph=2;setAnim(A,(S.L[ev.who].noThrust||Math.random()<.5)?'atk1':'atk2',true);}}
      else{A.ax=reach*(1-ez((k-.72)/.28));if(ev.ph===2){ev.ph=3;A.face=-1;setAnim(A,'run');}}
      if(!ev.hit&&k>=.47){ev.hit=true;const df=ev.who==='p'?'e':'p';impact(df,ev.zone,ev.r);hpDom(ev);if(ev.kill){const dq=S.pose[df];dq.dead=true;setAnim(dq,'death',true);}if(ev.killA){A.kx+=A.ax;A.ax=0;A.dead=true;setAnim(A,'death',true);}if(ev.counter)S.wflash=1;if(ev.guard&&ev.r.t!=='hit'&&ev.r.t!=='crit')S.pose.p.dome=1.2;if(ev.fx)ftxt(sx(df),GROUND-235,ev.fx,'#ff9a5a',22,{cf:1});if(ev.tag)ftxt(sx(ev.who),GROUND-235,ev.tag.toUpperCase(),'#ffcf5a',20,{cf:1});}
      if(k>=1&&!A.dead){A.face=1;setAnim(A,'idle');}}
    if(k>=1){S.q.shift();if(!S.q.length&&S.onDone){const d=S.onDone;S.onDone=null;d();}}}
  S.shake=Math.max(0,S.shake-dt*35);
  S.embers=S.embers.filter(e=>(e.life-=dt)>0);
  S.parts=S.parts.filter(q=>{q.life-=dt;q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
    if(q.ember&&q.y>GROUND-2){if(S.embers.length<120)S.embers.push({x:q.x,y:GROUND-2+Math.random()*10,life:1.4+Math.random()*.8,s:2+Math.random()*2});return false;}
    if(q.stain&&q.y>GROUND-2){if(S.stains.length<160)S.stains.push({x:q.x,y:GROUND-4+Math.random()*14,r:q.s*.9});return false;}return q.life>0;});
  S.texts=S.texts.filter(q=>{q.life-=dt;if(!q.still)q.y-=(q.cf?14:22)*dt*Math.max(.25,q.life/q.l0);return q.life>0;});
}
function drawBgImg(c,src,w,h){const b=img(src);if(!b.complete||!b.naturalWidth){c.fillStyle='#1c1712';c.fillRect(0,0,w,h);return;}
  c.imageSmoothingEnabled=!src.endsWith('.png');const s=Math.max(w/b.naturalWidth,h/b.naturalHeight),bw=b.naturalWidth*s,bh=b.naturalHeight*s;
  c.drawImage(b,(w-bw)/2,(h-bh)/2,bw,bh);}
const SPD_IC=['<path d="M4 2.5v11l9-5.5z"/>','<path d="M2 2.5v11l6.5-5.5zM9 2.5v11l6.5-5.5z"/>','<path d="M2 2.5v11l7-5.5zM9.5 2.5v11l3.5-2.6V13.5h2V2.5h-2v3.6z"/>'].map(p=>`<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true">${p}</svg>`);
const GKIND={silos:'grass',posyolok:'dirt',zd_haty:'dirt',garages:'dirt',baraky:'dirt',lake:'dirt',rail:'gravel',tsshk:'gravel',kater:'gravel',kostel:'cobble',mango:'cobble',aleika:'cobble',bg1:'grass',bg3:'grass',bg4:'grass'};
const GCACHE={};
function rngG(seed){let x=seed||1;return()=>((x=(x*16807)%2147483647)/2147483647);}
function groundTex(src,key){const ck=src.length>200?key+'#'+src.length:src;if(GCACHE[ck])return GCACHE[ck];const b=img(src);if(!b.complete||!b.naturalWidth)return null;
  const name=key||(src.split('/').pop()||'').replace(/\..*$/,''),kind=GKIND[name]||'asphalt';
  const W=SW+800,H=22,FH=16,cv=document.createElement('canvas');cv.width=W;cv.height=H+FH;const c=cv.getContext('2d'),R=rngG(name.length*977+7);c.imageSmoothingEnabled=false;
  const bw=b.naturalWidth,bh=b.naturalHeight,sy=bh*.86,shh=bh*.1;
  c.drawImage(b,0,sy,bw,shh,400,0,SW,H);c.save();c.scale(-1,1);c.drawImage(b,0,sy,bw,shh,-400,0,400,H);c.drawImage(b,0,sy,bw,shh,-W,0,400,H);c.restore();
  let col=[70,64,56];try{const d=c.getImageData(400,0,SW,H).data;let r=0,g=0,bl=0;for(let k=0;k<d.length;k+=4){r+=d[k];g+=d[k+1];bl+=d[k+2];}const n=d.length/4;col=[r/n,g/n,bl/n];}catch(e){}
  const sh=(f,a=1)=>`rgba(${Math.min(255,col[0]*f)|0},${Math.min(255,col[1]*f)|0},${Math.min(255,col[2]*f)|0},${a})`;
  c.fillStyle=sh(.95);c.fillRect(0,0,W,H);
  const dots=(n,f0,f1,a,smax)=>{for(let k=0;k<n;k++){const y=R()*H,p=.6+.4*y/H,s=(1+R()*smax)*p;c.fillStyle=sh(f0+R()*(f1-f0),a);c.fillRect(R()*W,y,s*1.4,s);}};
  if(kind==='dirt'){dots(500,.5,1.5,.7,2);for(let k=0;k<6;k++){const x=R()*W,y=5+R()*(H-9),rw=10+R()*22;c.fillStyle=sh(.45,.8);c.beginPath();c.ellipse(x,y+1,rw+2,3.4,0,0,7);c.fill();c.fillStyle='rgba(60,68,78,.75)';c.beginPath();c.ellipse(x,y,rw,2.6,0,0,7);c.fill();c.fillStyle='rgba(185,190,195,.25)';c.fillRect(x-rw*.5,y-1,rw*.5,1);}}
  else if(kind==='gravel'){dots(1600,.4,1.7,.9,1.6);}
  else if(kind==='cobble'){for(let y=0,row=0;y<H;row++){const h=5+row,w=10+row*1.5;for(let x=(row%2?-w/2:0);x<W;x+=w){c.strokeStyle='rgba(0,0,0,.35)';c.strokeRect(x+.5,y+.5,w-1,h-1);c.fillStyle=sh(1.3,.15);c.fillRect(x+1,y+1,w-3,1);}y+=h;}}
  else if(kind==='grass'){for(let k=0;k<1800;k++){const y=R()*H,p=.6+.4*y/H,x=R()*W;c.fillStyle=sh(.6+R()*.9,.8);c.fillRect(x,y-3*p,1,3*p);}}
  else{dots(700,.5,1.4,.5,1);c.strokeStyle='rgba(0,0,0,.4)';for(let k=0;k<5;k++){let x=R()*W,y=0;c.beginPath();c.moveTo(x,y);while(y<H){x+=(R()-.5)*10;y+=3+R()*4;c.lineTo(x,y);}c.stroke();}}
  c.fillStyle=sh(.55);c.fillRect(0,H,W,FH);
  if(kind==='cobble'||kind==='gravel'){for(let y=H,row=0;y<H+FH;row++,y+=6)for(let x=(row%2?-9:0);x<W;x+=18){c.fillStyle=sh(.62+R()*.15);c.fillRect(x+1,y+1,16,4);}}
  else for(let x=(R()*30)|0;x<W;x+=26+R()*40){c.fillStyle='rgba(0,0,0,.28)';c.fillRect(x,H,2,FH);c.fillStyle=sh(.75,.5);c.fillRect(x+2,H,1,FH);}
  const fg=c.createLinearGradient(0,H,0,H+FH);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=fg;c.fillRect(0,H,W,FH);
  c.fillStyle=sh(1.7,.85);c.fillRect(0,0,W,2);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,2,W,1);
  c.fillStyle=sh(1.45,.9);c.fillRect(0,H-1,W,2);c.fillStyle='rgba(0,0,0,.5)';c.fillRect(0,H+1,W,1);
  return GCACHE[ck]=cv;}
function drawPlatform(c){const t=groundTex(Stage.bg,Stage.bgk);if(!t)return;c.save();c.imageSmoothingEnabled=false;c.drawImage(t,-400,GROUND-14);c.restore();}
function drawStage(){
  const S=Stage,cv=S.cv,c=S.c,dpr=Math.min(2,window.devicePixelRatio||1),r=cv.getBoundingClientRect();
  const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  const s0=h/SH,ox=(w-SW*s0)/2,shx=S.shake?(Math.random()-.5)*S.shake:0,shy=S.shake?(Math.random()-.5)*S.shake:0,z=S.zoom;
  const zx=clamp(S.zx,SW/2-SW*.3,SW/2+SW*.3),zy=clamp(S.zy,SH*.35,SH*.8),s=s0*z,tx=ox+s0*zx*(1-z)+shx*s0,ty=s0*zy*(1-z)+shy*s0;
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#120f0c';c.fillRect(0,0,w,h);
  c.setTransform(s,0,0,s,tx,ty);{const lw=w/s0,lx=-ox/s0;const b=img(S.bg);if(b.complete&&b.naturalWidth){c.imageSmoothingEnabled=false;const k=Math.max(lw/b.naturalWidth,SH/b.naturalHeight),bw=b.naturalWidth*k,bh=b.naturalHeight*k;c.filter=S.bgf||'none';c.drawImage(b,lx+(lw-bw)/2,(SH-bh)/2,bw,bh);c.filter='none';}
    let g=c.createLinearGradient(0,0,0,SH);g.addColorStop(0,'rgba(10,8,6,.15)');g.addColorStop(.55,'rgba(10,8,6,.05)');g.addColorStop(1,'rgba(10,8,6,.55)');c.fillStyle=g;c.fillRect(lx-50,-50,lw+100,SH+100);
    for(const cr of S.crowd){const hop=Math.abs(Math.sin(S.t*9+cr.ph))*Math.min(1,S.excite)*14;drawSprite(c,cr.L,cr.x,GROUND-62-hop,cr.d,cr.ps,S.t);}
    {const k=todK();if(k==='night'||k==='evening')drawLamps(c,lx,lw,k==='night'?1:.55,S.t);}
    if(S.dim>0){c.fillStyle=`rgba(5,3,2,${.55*S.dim})`;c.fillRect(lx-50,-50,lw+100,SH+100);}}
  drawPlatform(c);c.fillStyle='rgba(110,16,12,.55)';for(const st of S.stains){c.beginPath();c.ellipse(st.x,st.y,st.r*1.6,st.r*.6,0,0,7);c.fill();}
  for(const e of S.embers){c.globalAlpha=clamp(e.life,0,1)*(.6+.4*Math.sin(S.t*20+e.x));c.fillStyle=e.life>1?'#ffd25a':'#ff7a1a';c.fillRect(e.x,e.y,e.s,e.s);}c.globalAlpha=1;
  for(const side of ['e','p']){const x=sx(side),ps=S.pose[side],d=side==='p'?1:-1;
    {const dk=ps.dead&&ps.anim==='death'?clamp((S.t-ps.a0)/.45,0,1):0,sx0=x-d*ps.face*52*dk,sw=1+.9*dk;const sg=c.createRadialGradient(sx0,GROUND+2,4,sx0,GROUND+2,66);sg.addColorStop(0,'rgba(0,0,0,.62)');sg.addColorStop(.55,'rgba(0,0,0,.4)');sg.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(sx0,GROUND+2);c.scale(sw,.2+.05*dk);c.translate(-sx0,-(GROUND+2));c.fillStyle=sg;c.beginPath();c.arc(sx0,GROUND+2,66,0,7);c.fill();c.restore();}
    if(ps.dome>0){const a=Math.min(1,ps.dome);c.save();c.globalAlpha=a*.18;c.fillStyle='#8fd0ff';c.beginPath();c.ellipse(x,GROUND,92,150,0,Math.PI,0);c.fill();
      c.globalAlpha=a*.8;c.strokeStyle='#bfe6ff';c.lineWidth=3;c.stroke();c.lineWidth=1.5;c.globalAlpha=a*.45;
      for(let i=1;i<4;i++){c.beginPath();c.ellipse(x,GROUND,92*i/4,150,0,Math.PI,0);c.stroke();}
      for(let j=1;j<4;j++){const yy=GROUND-150*j/4;const ww=92*Math.sqrt(1-(j/4)**2);c.beginPath();c.moveTo(x-ww,yy);c.lineTo(x+ww,yy);c.stroke();}c.restore();}
    drawSprite(c,S.L[side],x,GROUND+ps.ky,d*ps.face,ps,S.t);
    if(ps.shield>0){c.globalAlpha=ps.shield;c.strokeStyle='#8fd0ff';c.lineWidth=5;c.beginPath();
      const a0=d>0?-1.1:Math.PI-1.1;c.arc(x+d*18,GROUND-70,58,a0,a0+2.2);c.stroke();c.globalAlpha=ps.shield*.2;c.fillStyle='#8fd0ff';c.fill();c.globalAlpha=1;}}
  if(S.bulb>.02)drawBulb(c,sx('p')-8,GROUND+ZY[0]-46+Math.sin(S.t*3)*3,S.bulb,S.t);
  for(const q of S.parts){c.globalAlpha=clamp(q.life*2,0,1);c.fillStyle=q.c;c.fillRect(q.x,q.y,q.s,q.s);}c.globalAlpha=1;
  c.textAlign='center';for(const q of S.texts)drawFt(c,q);c.globalAlpha=1;c.textBaseline='alphabetic';
  if(S.wflash>0){c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(255,255,255,${.45*S.wflash})`;c.fillRect(0,0,w,h);}
  if(S.slow>0){c.setTransform(1,0,0,1,0,0);const v=c.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.6);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=v;c.fillRect(0,0,w,h);}
}
// Лампочка над головою, коли спрацювала чуйка
function drawBulb(c,x,y,a,t){const sc=.55+.45*a,fl=.85+.15*Math.sin(t*7);c.save();c.translate(x,y);c.scale(sc,sc);c.globalAlpha=a;
  const g=c.createRadialGradient(0,0,2,0,0,38);g.addColorStop(0,`rgba(255,232,120,${.75*fl})`);g.addColorStop(1,'rgba(255,200,60,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,38,0,7);c.fill();
  c.lineCap='round';for(let i=-2;i<=2;i++){const an=-Math.PI/2+i*.6,r0=17,r1=26+(i%2?0:3);c.beginPath();c.moveTo(Math.cos(an)*r0,Math.sin(an)*r0);c.lineTo(Math.cos(an)*r1,Math.sin(an)*r1);c.strokeStyle='#0d0b09';c.lineWidth=5;c.stroke();c.strokeStyle='#ffe066';c.lineWidth=2.2;c.stroke();}
  c.lineWidth=3;c.strokeStyle='#0d0b09';
  c.beginPath();c.arc(0,-1,11,Math.PI*.78,Math.PI*2.22);c.lineTo(4,12);c.lineTo(-4,12);c.closePath();c.fillStyle='#ffe066';c.fill();c.stroke();
  c.fillStyle='#fffbe0';c.fillRect(-6,-7,3,5);
  c.fillStyle='#9c958a';c.fillRect(-5,12,10,7);c.strokeRect(-5,12,10,7);c.beginPath();c.moveTo(-5,15.5);c.lineTo(5,15.5);c.stroke();
  c.restore();}
// Вуличні ліхтарі ввечері й уночі
function drawLamps(c,lx,lw,pw,t){
  for(const [fx,dir] of [[.09,1],[.91,-1]]){const px=lx+lw*fx,top=48,hx=px+dir*30,hy=top+12,fl=pw*(.92+.08*Math.sin(t*11+fx*40)*Math.sin(t*3.1+fx));
    c.save();c.globalCompositeOperation='screen';
    let g=c.createLinearGradient(0,hy,0,GROUND+10);g.addColorStop(0,`rgba(255,196,110,${.42*fl})`);g.addColorStop(1,`rgba(255,170,80,${.1*fl})`);
    c.fillStyle=g;c.beginPath();c.moveTo(hx-9,hy);c.lineTo(hx+9,hy);c.lineTo(hx+105,GROUND+6);c.lineTo(hx-105,GROUND+6);c.closePath();c.fill();
    g=c.createRadialGradient(hx,GROUND,4,hx,GROUND,130);g.addColorStop(0,`rgba(255,190,100,${.38*fl})`);g.addColorStop(1,'rgba(255,170,80,0)');
    c.fillStyle=g;c.save();c.translate(hx,GROUND);c.scale(1,.22);c.beginPath();c.arc(0,0,130,0,7);c.fill();c.restore();
    g=c.createRadialGradient(hx,hy,1,hx,hy,46);g.addColorStop(0,`rgba(255,236,170,${.95*fl})`);g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.beginPath();c.arc(hx,hy,46,0,7);c.fill();
    c.restore();
    c.fillStyle='#14110e';c.fillRect(px-3,top,6,GROUND+6-top);c.fillRect(px-6,GROUND-4,12,10);
    c.fillRect(Math.min(px,hx),top-2,Math.abs(hx-px),4);
    c.beginPath();c.moveTo(hx-12,hy-3);c.lineTo(hx+12,hy-3);c.lineTo(hx+7,top-3);c.lineTo(hx-7,top-3);c.closePath();c.fill();
    c.fillStyle=`rgba(255,226,150,${.6+.4*fl/pw*pw})`;c.fillRect(hx-8,hy-3,16,4);}
}
const dollPose={...mkPose(),calm:1};
function drawDoll(cv,t){
  const dpr=Math.min(2,window.devicePixelRatio||1),r=cv.getBoundingClientRect(),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(!w||!h)return;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}const c=cv.getContext('2d'),s=h/280;
  c.setTransform(1,0,0,1,0,0);let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#211d19');g.addColorStop(1,'#0d0b0a');c.fillStyle=g;c.fillRect(0,0,w,h);
  const fy=h*.9;g=c.createLinearGradient(0,fy,0,h);g.addColorStop(0,'#2a2520');g.addColorStop(1,'#14110f');c.fillStyle=g;c.fillRect(0,fy,w,h-fy);c.fillStyle='rgba(255,235,200,.10)';c.fillRect(0,fy,w,Math.max(1,dpr));
  g=c.createRadialGradient(w/2,h*.5,0,w/2,h*.5,h*.62);g.addColorStop(0,'rgba(255,214,150,.16)');g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.setTransform(s,0,0,s,(w-240*s)/2,0);c.save();c.translate(120,261);c.scale(1,.16);const sg=c.createRadialGradient(0,0,0,0,0,66);sg.addColorStop(0,'rgba(0,0,0,.6)');sg.addColorStop(.55,'rgba(0,0,0,.32)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.beginPath();c.arc(0,0,66,0,7);c.fill();c.restore();
  drawSprite(c,heroLook(1.25),120,262,1,dollPose,t);
}
function ensureLoop(){if(!Stage.running){Stage.running=true;Stage.last=performance.now();requestAnimationFrame(loop);}}
function loop(ts){const S=Stage,rdt=Math.min(.05,Math.max(0,(ts-S.last)/1000));let dt=S.slow>0?rdt*.25:rdt;if(S.stop>0){S.stop-=rdt;dt=0;}S.slow=Math.max(0,S.slow-rdt);S.last=ts;S.t+=dt;let any=false;
  if(S.cv&&S.cv.isConnected){updStage(dt);drawStage();any=true;}
  else if(S.q.length){updStage(dt);any=true;}
  const d=$('doll');if(d){drawDoll(d,S.t);any=true;}
  if(any)requestAnimationFrame(loop);else S.running=false;}

// ---------- Портрети та сцени ----------
// an — рядок аркуша: idle, run, atk1, atk2, hit, death; sp — секунд на кадр
function sprBox(L,size,an,sp){an=an||'idle';sp=sp||.6;const m=SPR[RES(L.spr)],n=(m[an]||m.idle).n,f=m.f,bb=m.bb,k=size*.8/(bb[3]-bb[1]),cx=(bb[0]+bb[2])/2,row=Math.max(0,['idle','run','atk1','atk2','hit','death'].indexOf(an));
  const x0=-(cx*k-size/2),y0=-(bb[1]*k-size*.12)-row*f*k;
  return `<div class="pframe" style="width:${size}px;height:${size}px"><div class="spr"${L.lay&&L.lay.length?` data-lk="${L.lay.join(',')}"`:''} style="background-image:${L.lay&&L.lay.length&&layComp(L.lay)?`url(${layComp(L.lay)}),`:''}url(assets/lpc_s/${RES(L.spr)}.webp?v=${SPRV(RES(L.spr))});background-size:${(8*f*k).toFixed(1)}px ${(6*f*k).toFixed(1)}px;--x0:${x0.toFixed(1)}px;--x1:${(x0-n*f*k).toFixed(1)}px;--y0:${y0.toFixed(1)}px;animation-timing-function:steps(${n});animation-duration:${(n*sp).toFixed(2)}s;animation-delay:-${(Math.random()*n*sp).toFixed(2)}s;filter:${L.filter||'none'}"></div></div>`;}
const PT={"alik":0,"backspace":1,"bezlykyi":2,"bogush":3,"bos":4,"bulat":5,"deb":6,"dima":7,"edik":8,"gop":9,"gucal":10,"ilyuha":11,"just":12,"kaban":13,"klima":14,"kum":15,"luda":16,"maks":17,"myakish":18,"mykhal":19,"nazarchik":20,"nekroz":21,"nina":22,"pasya":23,"petrovych":24,"pindra":25,"rivnensky":26,"romich":27,"serij":28,"shnyr":29,"stepan":30,"sveta":31,"tamara":32,"taras":33,"toha":34,"tolik":35,"vadia":36,"vampir":37,"zaga":38,"zhora":39,"zyuzik":40,"alla":41,"dtolik":42,"oleksii":43,"kliuchnyk":44,"hnatiuk":45,"bolgarka":46,"vitalok":47},PTC=8,PTR=6,PTN={"Сєрий":"serij","Блат":"bulat","Едік":"edik","Назарчік":"nazarchik","Дикій":"gucal","Вампір":"vampir","Тоха":"toha","Кум":"kum","Вєталь":"romich","Бос":"bos","Людка":"pindra","Вадя":"vadia","Макс":"maks","Зюзік":"zyuzik","Хорват":"zyuzik","Ілюха":"ilyuha","Михал":"mykhal","Сєрьога":"klima","Дімон":"dima","Загон":"zaga","Лумич":"alik","Скевич":"pasya","Ірина":"luda","Тамара":"tamara","Ніна":"nina","Захар":"stepan","Вада":"deb","Тарас":"taras","Миколайович":"petrovych","Ромічь":"tolik","Свєтка":"sveta","Джаст":"just","Анатоліч":"backspace","Палич":"bogush","Некроз":"nekroz","Мякіш":"myakish","Юра":"zhora","Кабан":"kaban","Закон":"shnyr","Форсунка":"rivnensky","Безликий":"bezlykyi","Алла":"alla"};
// випадкове ім'я (з NAMES/NICKS/SURN) — не брати портрет сюжетного тезки
const RND_W=new Set([...NAMES,...FNAMES,...NICKS,...FNICKS,...SURN]),RND_NK=new Set([...NICKS,...FNICKS]);
const rndName=n=>{if(FIXED_N.includes(n))return false;const w=n.split(' ');return w.length>1?w.every(x=>RND_W.has(x)):RND_NK.has(n);};
const ptKey=w=>{if(!w)return null;const k=Object.keys(PTN).find(x=>w.includes(x));return k?PTN[k]:null;};
function ptImg(id,cls){const i=PT[id];if(i==null)return '';return `<span class="npt ${PT_FR.includes(i)?'fr':PT_FL.includes(i)?'fl':''} ${cls||''}" style="background-position:${(i%PTC)/(PTC-1)*100}% ${Math.floor(i/PTC)/(PTR-1)*100}%"></span>`;}
const RPT={'Айтішнік':[[4,5,1,0,8],[9]],'Гопнік':[[17,18,12,22,14],[21,23]],'Качок':[[27,30,29],[32]],'Мажор':[[39,36,42],[45,37]]},RPT_BOSS=[[25,27,29,30,31],[32,34,26]],HERO_PT=[24,41,15,0],HERO_PT_F=[10,33,35,40];
const hstr=x=>{let h=7;for(const ch of String(x))h=(h*31+ch.charCodeAt(0))>>>0;return h;};
// чемпіони арени: свій портрет під кожен спрайт champ0..11 (атлас ptch, 4x3)
function champOf(f){if(!f||!f.boss||f.fem)return null;const m=/^champ(\d+)$/.exec(look(f,'e').spr||'');return m?+m[1]:null;}
function chImg(i,cls){return `<span class="npt rpch fr ${cls||''}" style="background-position:${(i%4)/3*100}% ${Math.floor(i/4)/2*100}%"></span>`;}
function rptOf(f){if(!f)return null;const B=f.boss||f.arch==='Авторитет',a=B?'Качок':RPT[f.cls]?f.cls:RPT[f.arch]?f.arch:null;if(!a)return null;const S=B?RPT_BOSS:RPT[a],L=S[f.fem&&S[1].length?1:0];return L[hstr((f.name||'')+'|'+(f.hue||0))%L.length];}
const RPT_FR=[0,1,2,5,6,7,8,9,10,11,17,20,23,28,33,35,37,41,42],RPT_FL=[15,16,21,24,32,40],PT_FR=[3,6,12,20,22,31,34],PT_FL=[1,5,8,17,23,29,32,33,39];
function rptImg(i,cls){return `<span class="npt rp ${RPT_FR.includes(i)?'fr':RPT_FL.includes(i)?'fl':''} ${cls||''}" style="background-position:${(i%8)/7*100}% ${Math.floor(i/8)/5*100}%"></span>`;}
const KUZ_PT=28; // дід Олексійович: сивий у майці, лише його
// іменні NPC без портрета в pt2c: фіксоване обличчя з ptrc (точний збіг імені)
const FIX_PT={'Олексійович':KUZ_PT,'Дід Толік':'dtolik','Олексій':'oleksii','Ключник':'kliuchnyk','Капітан Гнатюк':'hnatiuk','Бригадир «Болгарка»':'bolgarka','Сторож Віталік':'vitalok'};
// число — обличчя з ptrc, рядок — ключ у pt2c
const fixPt=(v,cls)=>typeof v==='string'?ptImg(v,cls):rptImg(v,cls);
const EV_PT={brawl:13,merchant:39,healer:11,thief:14,veteran:28};
// у катсценах — великий портрет з pth (4x2 по 512: рядок 0 хлопці, 1 дівчата)
const heroPt=cls=>{const f=p&&p.fem?1:0,j=(p&&p.pt)||0,i=(f?HERO_PT_F:HERO_PT)[j];if(!/\bcpt\b/.test(cls||''))return rptImg(i,cls);
  return `<span class="npt ph ${RPT_FR.includes(i)?'fr':RPT_FL.includes(i)?'fl':''} ${cls}" style="background-position:${j/3*100}% ${f*100}%"></span>`;};
// звичайні суперники: свій портрет на кожен варіант спрайта (ptr2: 24 чоловічі, потім 24 жіночі; рядок — клас, стовпець — колір)
const RPT2_ROW={'Айтішнік':0,'Гопнік':1,'Качок':2,'Мажор':3};
// портрети другого бійця класу — атлас ptr3, індекси від 48
const RPT3_ROW={gopy:0,ity:1,kachy:2,majy:3,itg:0,gopg:1,kachg:2,majg:3};
function rpt2Of(f){if(!f||f.boss||f.look||STORY_LOOK[f.name]||!(f.arch in RPT2_ROW))return null;const al=altSpr(f);if(al)return 48+(f.fem?24:0)+RPT3_ROW[al]*6+Math.floor((f.hue||0)/60)%6;return (f.fem?24:0)+RPT2_ROW[f.arch]*6+Math.floor((f.hue||0)/60)%6;}
function rpt2Img(i,cls){const s=i>=48?'rp3':'rp2';i%=48;return `<span class="npt ${s} fr ${cls||''}" style="background-position:${(i%8)/7*100}% ${Math.floor(i/8)/5*100}%"></span>`;}
function faceOf(f,cls,size){if(FIX_PT[f.name]!=null)return fixPt(FIX_PT[f.name],cls);const k=f.name&&(!rndName(f.name)&&ptKey(f.name)||(f.name==='Тінь Безликого'?'bezlykyi':null));if(k)return ptImg(k,cls+(f.name==='Тінь Безликого'?' shade':''));const ch=champOf(f);if(ch!=null)return chImg(ch,cls);const r2=rpt2Of(f);if(r2!=null)return rpt2Img(r2,cls);const r=rptOf(f);return r!=null?rptImg(r,cls):sprBox(look(f,'e'),size);}
function sexPick(fem,act){return `<div class="ptpick">${['Хлопець','Дівчина'].map((t,i)=>`<button class="btn sm ${(!!fem)===!!i?'on':''}" data-act="${act}" data-k="${i}">${t}</button>`).join('')}</div>`;}
function ptPick(sel,act,fem){return `<div class="ptpick">${(fem?HERO_PT_F:HERO_PT).map((x,i)=>`<button class="ptb ${sel===i?'on':''}" data-act="${act}" data-k="${i}" aria-label="Обличчя ${i+1}">${rptImg(x,'pkpt')}</button>`).join('')}</div>`;}
// ---------- підвантаження спрайтів наперед, щоб суперник не «промальовувався» на початку бою
function fighterImgs(f,who){const L=look(f,who);return [sheet(L.spr),...(L.lay||[]).map(o=>layImg(o)).filter(Boolean),...[...(L.ov||[]),...(L.ovb||[])].map(o=>img(`assets/lpc/ov_${o}.png`))];}
function preloadFighters(list){try{fighterImgs(p,'p');(list||[]).forEach(e=>e&&fighterImgs(e,'e'));}catch(e){}}
// ---------- заставка-обкладинка перед боєм: тримається, поки не довантажаться картинки сцени (0,9–2,5 с), клік пропускає
let vsT=null;
function showVS(e){const old=document.getElementById('vsov');if(old)old.remove();clearTimeout(vsT);
  const ready=()=>[img(Stage.bg),...fighterImgs(p,'p'),...fighterImgs(e,'e')].every(i=>i.complete);
  const place=(e.place&&!e.story&&!(e.boss&&e.arch==='Авторитет')?e.place:dist().ring)||dist().n,iss=(p.wins||0)+(p.losses||0)+1,tm=clockTxt().split(',')[0];
  // сюжетний бій: фон банера дії й назва завдання; чемпіон Махачу: чорно-золота обкладинка
  const sq=e.story&&MAIN.find(x=>x.id===e.story),champ=!sq&&e.boss&&e.arch==='Авторитет';
  const el=document.createElement('div');el.id='vsov';el.className='vsov';
  el.innerHTML=`<div class="vsc ${sq?'vsstory':champ?'vschamp':''}">${sq?`<div class="vsart" style="background-image:url(${BANNER[sq.act]||BANNER[7]})"></div>`:'<div class="vsh vsl"></div><div class="vsh vsr"></div>'}
    <div class="vsm">${sq?TX.t('stage.showVS.4', [sq.act,esc(ACTS[sq.act]||'')]):`${esc(place)} · ${esc(dist().n)} · ${esc(tm)}<i>${champ?'головний бій':`№${iss}`}</i>`}</div>
    ${sq?`<div class="vsq">${esc(sq.title)}</div>`:''}${champ?`<div class="vsbelt">${TX.t('stage.showVS.5')} ${esc(dist().ringG||dist().ring)}</div>`:''}
    <div class="vsp vspl">${heroPt('vspt')}</div><div class="vsp vspr">${faceOf(e,'vspt',150)}</div>
    <div class="vsb"><span>VS</span></div>
    <div class="vsn vsnl"><b>${esc(p.name)}</b>${TX.t('stage.showVS')} ${p.lvl}${p.cls?` · ${esc(clsN(p.cls,p.fem))}`:''}</div>
    <div class="vsn vsnr"><b>${esc(e.name)}</b>${TX.t('stage.showVS.2')} ${e.lvl}${e.arch&&e.arch!=='Сюжет'&&!champ?` · ${esc(clsN(e.arch,e.fem))}`:''}</div></div>
    <button class="btn main vsgo" disabled>${TX.t('stage.showVS.3')}</button>`;
  document.body.appendChild(el);
  // банер тримається, доки гравець не натисне «В бій!» (або Enter/пробіл); кнопка оживає, коли сцена довантажилась
  const go=el.querySelector('.vsgo'),t0=Date.now();
  const close=()=>{clearTimeout(vsT);document.removeEventListener('keydown',key);if(!el.isConnected)return;el.classList.add('out');setTimeout(()=>el.remove(),220);};
  const key=ev=>{if(!go.disabled&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();close();}};
  go.addEventListener('click',close);document.addEventListener('keydown',key);
  const tick=()=>{const dt=Date.now()-t0;if(dt>=2500||(dt>=700&&ready())){go.disabled=false;go.textContent=TX.t('stage.showVS.6');go.classList.add('ready');}else vsT=setTimeout(tick,100);};vsT=setTimeout(tick,100);}
function figFace(f,who){return who==='fp'?heroPt('fpt'):faceOf(f,'fpt',132);}
function portrait(who){if(who==='Ти')return heroPt('qpt');if(FIX_PT[who]!=null)return fixPt(FIX_PT[who],'qpt');{const q=ptKey(who);if(q)return ptImg(q,'qpt');}const k=Object.keys(NPC_LOOK).find(x=>who.includes(x));return sprBox(k?NPC_LOOK[k]:{spr:'gop',filter:'none'},72);}


// Пробиття: з боку того, кого пробили, знизу вилазить піксельний туз піковий.
const ACE_PIX=(()=>{const W=20,H=28,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
  R(1,0,W-2,H,'#111');R(0,1,W,H-2,'#111');R(1,1,W-2,H-2,'#f4ecd8');R(W-2,2,1,H-4,'#cdbf9e');R(2,H-2,W-4,1,'#cdbf9e');
  const bm=(rows,ox,oy,col)=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='#')R(ox+x,oy+y,1,1,col);}));
  const A=['.#.','#.#','###','#.#','#.#'],sp=['.#.','###','.#.'];
  const big=['....#....','...###...','..#####..','.#######.','#########','#########','.###.###.','....#....','...###...'];
  bm(A,2,2,'#111');bm(sp,2,8,'#111');bm(big,5,9,'#111');R(7,11,1,2,'#555');
  g.save();g.translate(W,H);g.rotate(Math.PI);bm(A,2,2,'#111');bm(sp,2,8,'#111');g.restore();
  return c.toDataURL();})();
let ACE_T=0,ACE_EL=null;const ACE_MS=1900;
function aceRun(host,side,since){let el=ACE_EL;if(!el){el=ACE_EL=document.createElement('div');el.className='acec';el.setAttribute('aria-hidden','true');el.style.backgroundImage=`url(${ACE_PIX})`;}
  if(el.parentNode!==host)host.appendChild(el);if(side)el.classList.toggle('l',side==='p');el.classList.remove('go');el.style.animationDelay=-since+'ms';void el.offsetWidth;el.classList.add('go');}
function aceCard(side){if(REDUCED)return;const host=document.getElementById('stageHost');if(!host)return;ACE_T=performance.now();aceRun(host,side,0);}
// Бій перемальовує секцію: туз переїжджає в нову й продовжує з того ж місця.
function aceKeep(host){const t=performance.now()-ACE_T;if(ACE_EL&&ACE_T&&t<ACE_MS)aceRun(host,null,t);}
