const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;
const output = document.querySelector('output');
const form = document.querySelector('form');
const play = document.querySelector('#play');
const layers = ['body', 'face', 'hair', 'shirt', 'pants', 'shoes'];
const colors = ['Бордовий', 'Синій', 'Графіт'];
const labels = {shirt:'Майка', pants:'Штани', shoes:'Кросівки'};
const gear = {
  coat:['Верхній одяг','Без куртки','Спортивна куртка'],
  hand:['Зброя','Без зброї','Біта'],
  hat:['Голова','Без кепки','Кепка']
};
const choice = {coat:0, hand:0, hat:0, shirt:0, pants:0, shoes:0};
const strips = {};
const size = 128;
let pose = 0;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;

// Pixel offsets relative to the relaxed guard. The shoulders lead the inhale,
// the chin follows, and the wrists settle a beat later on the exhale.
// [hold ms, chest lift, chin lift, near guard lift, far guard lift, blink]
const cycle = [
  [260, 0, 0, 0, 0],
  [150, 0, 0, 1, 0],
  [140, 1, 0, 1, 1],
  [160, 1, 1, 2, 1],
  [120, 2, 1, 2, 2],
  [180, 2, 2, 3, 2],
  [240, 2, 2, 3, 3],
  [150, 2, 2, 2, 3],
  [130, 1, 2, 2, 2],
  [180, 1, 1, 2, 1],
  [140, 1, 1, 1, 1],
  [110, 0, 1, 1, 1],
  [100, 0, 0, 1, 0, true],
  [180, 0, 0, 0, 0]
];

// Register the idle on the first drawing so the face, stance width and
// clothing folds stay consistent. All cuts use native 128px sprite coordinates.
function draw() {
  const [, chest, chin, near, far, blink] = cycle[pose];
  ctx.clearRect(0, 0, size, size);
  function tile(name, x, y, w, h, lift = 0, dx = 0) {
    ctx.drawImage(strips[name][choice[name] || 0], x,y,w,h,x+dx,y-lift,w,h);
  }
  if (choice.hand) equipment.hand(ctx,far);
  tile('pants',0,0,size,size);
  tile('shoes',0,0,size,size);
  // Keep the hem tucked into the waistband throughout the breath.
  tile('shirt',49,64,24,5);
  tile('shirt',0,0,size,68,chest);
  tile('body',0,0,74,66,chest);
  tile('body',74,0,11,66,far);
  if (chin > chest) tile('face',58,36,11,7,chest);
  tile('face',0,0,size,size,chin);
  tile('hair',0,0,size,size,chin);
  if (blink) {
    tile('face',66,35,5,1,1+chin);
    tile('face',72,35,2,1,1+chin);
  }
  // The forward forearm covers the lower edge of the vest. Redraw the
  // wrist and fist over the shoulder, keeping the elbow against the ribs.
  if (near > chest) {
    tile('body',40,56,18,10,near);
    tile('body',56,51,10,9,near);
  }
  if (choice.coat) {
    equipment.coat(ctx,chest,near,far);
    tile('body',57,50,9,9,near);
    tile('body',75,43,10,8,far);
    tile('face',0,37,75,6,chin);
  }
  if (choice.hat) equipment.hat(ctx,chin);
  output.value = (pose + 1) + ' / ' + cycle.length;
}

function schedule() {
  clearTimeout(timer);
  play.textContent = playing ? 'Пауза' : 'Запуск';
  if (!playing) return;
  timer = setTimeout(() => {
    pose = (pose + 1) % cycle.length;
    draw();
    schedule();
  }, cycle[pose][0]);
}

function step(delta) {
  playing = false;
  pose = (pose + delta + cycle.length) % cycle.length;
  schedule();
  draw();
}

// Cache palette swaps once, preserving neutral outlines, laces and stripes.
function palette(image, blue) {
  const strip = document.createElement('canvas');
  strip.width = image.width;
  strip.height = image.height;
  const c = strip.getContext('2d');
  c.drawImage(image, 0, 0);
  const pixels = c.getImageData(0, 0, strip.width, strip.height);
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i+3] || d[i] < 33 || d[i] - d[i+1] < 15 || d[i+1] > 145) continue;
    const light = d[i] * .43 + d[i+1] * .57;
    d[i] = light * (blue ? .46 : .78);
    d[i+1] = light * (blue ? 1.04 : .86);
    d[i+2] = light * (blue ? 1.94 : 1.05);
  }
  c.putImageData(pixels, 0, 0);
  return strip;
}

function refresh() {
  for (const button of form.querySelectorAll('[data-layer]')) {
    button.setAttribute('aria-pressed', choice[button.dataset.layer] === +button.value);
  }
  draw();
}

async function start() {
  await Promise.all(layers.map(async name => {
    const image = new Image();
    image.src = 'idle/' + name + '.png';
    await image.decode();
    if (image.width !== size * 4 || image.height !== size) throw Error(name);
    strips[name] = labels[name] ? [image, palette(image,true), palette(image,false)] : [image];
  }));
  const controls = {...gear};
  for (const [key,label] of Object.entries(labels)) controls[key] = [label,...colors];
  for (const [key, [label,...options]] of Object.entries(controls)) {
    const field = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = label;
    field.append(legend);
    options.forEach((color, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.layer = key;
      button.value = i;
      button.textContent = color;
      button.onclick = () => { choice[key] = i; refresh(); };
      field.append(button);
    });
    form.insertBefore(field, form.querySelector('p'));
  }
  form.onreset = () => {
    for (const key in choice) choice[key] = 0;
    refresh();
  };
  play.onclick = () => { playing = !playing; schedule(); };
  document.querySelector('#prev').onclick = () => step(-1);
  document.querySelector('#next').onclick = () => step(1);
  refresh();
  schedule();
}

start().catch(error => {
  output.value = 'Не вдалося завантажити кадри';
  console.error(error);
});
