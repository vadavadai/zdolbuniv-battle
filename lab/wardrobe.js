const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');
const sheet = new Image();
sheet.src = 'fighters.png';
const ink = '#150e19';
const skin = ['#733631','#b85e40','#eb9263','#ffc28b','#ffe0b5'];
const wine = ['#301420','#58202e','#803245','#ad4654','#e2857e'];
const blue = ['#111937','#1c315e','#254d9b','#366adc','#76bafa'];
const denim = ['#131c31','#263957','#395378','#527499','#91b4c9'];
const grey = ['#151323','#27283a','#414659','#5f6679','#a6afbd'];
const leather = ['#21131a','#472427','#74403a','#a36544','#e3ad76'];
const slots = {
  hat:['Голова','Без убору','Кепка','Шапка'],
  top:['Тулуб','Базовий топ','Майка','Спортивна куртка'],
  legs:['Ноги','Шорти','Спортивні штани','Джинси'],
  shoes:['Взуття','Шкарпетки','Кросівки','Черевики'],
  chain:['Ланцюжок','Без ланцюжка','Золотий'],
  glasses:['Окуляри','Без окулярів','Темні']
};
const defaults = {hat:0,top:1,legs:1,shoes:1,chain:0,glasses:0};
const gear = {...defaults};
const form = document.querySelector('form');
for (const [slot,[label,...options]] of Object.entries(slots)) {
  const group = document.createElement('fieldset');
  group.innerHTML = '<legend>'+label+'</legend>';
  options.forEach((name,i)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.dataset.slot = slot;
    button.value = i;
    button.onclick = () => { gear[slot]=i; refresh(); };
    group.append(button);
  });
  form.append(group);
}
form.onreset = () => { Object.assign(gear,defaults); refresh(); };
function refresh(){
  for(const b of form.querySelectorAll('[data-slot]'))
    b.setAttribute('aria-pressed',gear[b.dataset.slot]===Number(b.value));
  draw();
}

// Work in coordinates of the first concept cell. Only rigid details are sampled.
function path(points){
  c.beginPath();
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
}
function line(color,width,...points){
  path(points); c.lineWidth=width; c.strokeStyle=color; c.stroke();
}
function poly(color,...points){
  path(points); c.closePath(); c.fillStyle=color; c.fill();
}
function detail(...points){
  c.save();path(points);c.clip();c.drawImage(sheet,0,0,314,600,0,0,314,600);c.restore();
}
function segment(p,w,x,y,X,Y){
  line(ink,w+7,x,y,X,Y);
  line(p[0],w,x,y,X,Y);
  line(p[1],w*.85,x-2,y-2,X-2,Y-2);
  line(p[2],w*.67,x-4,y-4,X-4,Y-4);
  line(p[3],w*.35,x-w*.2,y-6,X-w*.2,Y-6);
  line(p[4],w*.09,x-w*.29,y-8,(x+X)/2-w*.29,(y+Y)/2-8);
}
function shoe(x,y,front){
  if(gear.shoes===1){
    if(front)detail(200,553,205,510,230,508,230,497,254,495,256,521,293,544,294,568,245,570,241,563,198,560);
    else detail(23,569,25,549,41,505,52,496,75,498,79,518,73,538,81,557,79,575,25,574);
    return;
  }
  const boot=gear.shoes===2, end=x+(front?39:1);
  const p=boot?leather:grey;
  segment(p,45,x,y-8,x,544);
  segment(p,41,x-6,545,end,550);
  line(ink,10,x-25,565,end+19,566);
  line(p[3],4,x-24,560,end+17,561);
  if(boot){
    line(ink,11,x-23,y-15,x+20,y-15);
    for(let i=0;i<4;i++)line('#f8d89e',4,x-5,y+i*9,x+17,y+i*9-2);
  }else line('#ecdfdb',7,x-19,y,x+18,y);
}
function leg(front,h,v,bend){
  const x=front?231:66, k=(front?222:99)+bend, y=390+v*.5;
  const hip=h+(front?24:-24);
  const p=[grey,wine,denim][gear.legs];
  segment(gear.legs?p:skin,55,k,y,x,485);
  segment(p,75,hip,307+v,k,y);
  if(gear.legs){
    const side=front?1:-1;
    poly(p[1],k-26,y-17,k+24,y-21,k+25,y+19,k+side*5+18,y+42,k-21,y+40,k-27,y+8);
    poly(p[2],k-27,y-20,k+12,y-18,k+19,y+5,k-17,y+36,k-23,y+23);
    line(p[3],6,k-10,y+38,k+8,y+24);
    line(p[0],9,k-14,y+20,k+19,y-4,k+11,y+13);
    line(p[3],6,k-25,y+11,k+14,y-9);
    line(p[1],22,x-20,473,x+21,483);
    line(p[0],8,x-18,482,x+19,489);
    line(p[3],5,x-16,469,x+12,462);
  }
  if(gear.legs===1&&!front){
    for(const d of [23,34])line('#f6d9c8',5,hip-d,302+v,k-d,y,x-d+6,465);
  }
  if(gear.legs===2){
    line('#b99a70',2,hip-24,313+v,k-24,y,x+(k-x)*.32-20,454);
    line('#c6ab84',3,hip-25,307+v,hip-14,333+v,hip+9,332+v);
  }
  shoe(x,503,front);
}
function arm(near,x,y,ex,ey,fx,fy){
  const p=gear.top===2?blue:skin;
  segment(p,near?60:48,x,y,ex,ey);
  segment(p,near?50:43,ex,ey,fx,fy);
  line(p[2],30,ex,ey-4,ex+3,ey-7);
  if(near){
    line(p[2],18,ex-8,ey-17,ex+6,ey-25);
    line(p[3],7,ex-12,ey-18,ex-8,ey-27);
  }
  if(gear.top===2){
    for(const d of [16,25])line('#ede4da',5,x-d,y-7,ex-d,ey+9,fx,fy+15);
  }else{
    line(p[1],4,ex-16,ey-17,ex-2,ey-23,ex+12,ey-22);
    line(p[4],5,x-16,y-14,x-7,y-20);
  }
  c.save();c.translate(fx-(near?119:255),fy-(near?231:209));
  if(near)detail(94,228,125,215,138,195,148,190,170,199,170,229,155,236,138,241,105,258,95,248);
  else detail(240,222,240,202,221,188,222,171,229,156,249,152,267,166,275,196,272,227,251,230);
  c.restore();
}
function torso(h,v,x,y){
  const p=[grey,wine,blue][gear.top];
  const a=h-47,b=h+40,t=294+v;
  poly(ink,a-4,t,x-51,y+44,x-62,y+3,x-48,y-27,x+36,y-26,x+60,y+8,x+43,y+61,b+6,t,b,t+8,a,t+6);
  poly(p[1],a,t,x-46,y+40,x-57,y,x-46,y-23,x+34,y-22,x+55,y+9,x+38,y+62,b,t);
  poly(p[2],x-46,y-20,x+32,y-17,x+51,y+8,x+39,y+34,x+10,y+47,x+36,y+45,b-4,t-25,a+8,t-15,x-30,y+38);
  line(p[0],8,a+1,t-6,h,t-3,b,t-8);
  for(let i=0;i<3;i++){
    line(p[1],6,a+12,t-21-i*14,h,t-16-i*14,b-4,t-26-i*14);
    line(p[3],3,h-9,t-20-i*14,b-8,t-29-i*14);
  }
  if(gear.legs===1){
    line('#ffecd9',4,h+9,t+6,h+6,t+43);
    line('#ffecd9',4,h+12,t+6,h+20,t+28);
  }
  poly(ink,x-36,y-31,x-19,y-56,x+20,y-48,x+20,y-30,x+38,y-4,x+26,y+11,x-2,y+8);
  poly(skin[2],x-32,y-30,x-15,y-58,x+16,y-39,x+16,y-25,x+34,y-4,x+24,y+7,x-2,y+4);
  poly(skin[0],x-14,y-47,x+22,y-40,x+19,y-11,x+10,y-2);
  line(skin[3],6,x-17,y-24,x-7,y-5);
  line(p[3],4,x-32,y-24,x-2,y+9,x+25,y+12,x+36,y+2);
  if(gear.top===2){
    line(ink,7,x+11,y+7,h+10,t-3);
    line('#c4cee1',3,x+11,y+7,h+10,t-4);
    line(blue[0],14,x-37,y-35,x+10,y+11,x+37,y-17);
    line(blue[3],5,x-37,y-40,x+10,y+6,x+37,y-22);
  }
  if(gear.chain){
    const chain=[x-30,y-24,x-10,y+20,x+13,y+42,x+31,y+19,x+26,y-20];
    line('#5d351c',8,...chain);line('#ffc64a',5,...chain);
    c.setLineDash([2,6]);line('#fff1ac',3,...chain);c.setLineDash([]);
    line('#ffcd51',9,x+13,y+43,x+13,y+51);
  }
}
function head(blink){
  detail(104,66,108,43,125,40,123,34,142,36,140,25,158,31,186,26,207,36,218,56,216,77,219,99,211,115,212,129,199,156,192,164,172,163,146,148,137,132,119,129,112,104,112,72);
  poly('#f9ac75',165,126,184,130,205,130,201,142,194,150,173,146);
  line('#54241e',3,174,139,182,137,199,138);
  line('#cb6948',2,184,143,194,143);
  if(blink){
    poly('#e69460',161,105,184,106,198,113,195,120,166,118);
    line('#48201c',4,165,110,181,115,193,114);
    line('#672d23',5,204,112,210,109);
  }
  if(gear.glasses){
    line(ink,6,133,99,166,105,209,106);
    poly('#111528',160,103,198,105,194,124,171,124,163,118);
    poly('#111528',202,105,216,103,213,119,205,121);
    line('#738bb2',4,169,115,178,108);
  }
  if(gear.hat){
    const cap=gear.hat===1,p=cap?blue:wine;
    poly(ink,97,83,99,46,115,20,151,8,194,12,216,35,226,74,112,94);
    poly(p[1],102,79,104,47,118,24,151,13,191,16,212,38,220,70);
    poly(p[2],113,57,129,26,161,16,193,23,212,50,182,56);
    line(p[3],6,123,43,141,25,165,20);
    if(cap){
      line(ink,13,131,78,211,64,255,74);
      line(p[3],6,131,75,211,61,254,71);
      line('#fff4d1',6,180,48,188,34,197,46);
    }else{
      line(ink,29,111,79,212,67);line(p[2],20,111,79,212,67);
      for(let i=0;i<11;i++)line(p[3],3,109+i*10,73-i,111+i*10,84-i);
    }
  }
}

let frame=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const count=40;
function draw(){
  if(!sheet.naturalWidth)return;
  c.setTransform(.5,0,0,.5,42,10);
  c.imageSmoothingEnabled=false;
  c.lineJoin=c.lineCap='round';
  c.clearRect(-42,-10,400,620);
  c.fillStyle='#090a1388';c.beginPath();c.ellipse(157,565,154,16,0,0,Math.PI*2);c.fill();
  const phase=frame*Math.PI*2/count;
  const sway=Math.sin(phase),lift=Math.cos(phase*2),breath=Math.sin(phase-.6);
  const h=147+8*sway,v=5*lift,x=149+13*sway,y=184+v-5*breath;
  const waistband=[grey,wine,denim][gear.legs];
  line(waistband[0],60,h-18,310+v,h+20,310+v);
  leg(true,h,v,7*sway+v);
  leg(false,h,v,8*sway-v);
  arm(false,x+41,y+10,x+92+4*lift,y+65,x+106-6*breath,y+22+6*sway);
  torso(h,v,x,y);
  c.save();c.translate(x-149+2*breath,y-184+2*lift);
  head(frame===16||frame===17);
  c.restore();
  arm(true,x-60,y,x-81-4*lift,y+61+4*breath,x-29+6*lift,y+46-6*sway);
  document.querySelector('output').value=(frame+1)+' / '+count;
}
const play=document.querySelector('#play');
function setPlaying(value){
  playing=value;
  play.textContent=playing?'Пауза':'Запуск';
}
function step(delta){
  frame=(frame+delta+count)%count;
  draw();
}
play.onclick=()=>setPlaying(!playing);
document.querySelector('#next').onclick=()=>{setPlaying(false);step(1);};
document.querySelector('#prev').onclick=()=>{setPlaying(false);step(-1);};
setPlaying(playing);
refresh();
sheet.decode().then(()=>{
  draw();
  setInterval(()=>{if(playing&&!document.hidden)step(1);},85);
}).catch(()=>{document.querySelector('output').value='Помилка завантаження';});
