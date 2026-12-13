const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;
const output = document.querySelector('output');
const form = document.querySelector('form');
const play = document.querySelector('#play');
const layers = ['body', 'face', 'hair', 'shirt', 'pants', 'shoes'];
const colors = ['Бордовий', 'Синій', 'Графіт'];
const labels = {shirt:'Майка', pants:'Штани', shoes:'Кросівки'};
const choice = {shirt:0, pants:0, shoes:0};
const strips = {};
const size = 128;
let pose = 0;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;

// Each column is an authored pose. Retrace the middle pose on the exhale.
const cycle = [0, 1, 2, 1, 3];
const duration = [225, 155, 235, 150, 185];
let beat = 0;

function draw() {
  ctx.clearRect(0, 0, size, size);
  for (const name of layers) {
    const strip = strips[name][choice[name] || 0];
    ctx.drawImage(strip, pose * size, 0, size, size, 0, 0, size, size);
  }
  output.value = (pose + 1) + ' / 4';
}

function schedule() {
  clearTimeout(timer);
  play.textContent = playing ? 'Пауза' : 'Запуск';
  if (!playing) return;
  timer = setTimeout(() => {
    beat = (beat + 1) % cycle.length;
    pose = cycle[beat];
    draw();
    schedule();
  }, duration[beat]);
}

function step(delta) {
  playing = false;
  pose = (pose + delta + 4) % 4;
  beat = cycle.indexOf(pose);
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
  for (const [key, label] of Object.entries(labels)) {
    const field = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = label;
    field.append(legend);
    colors.forEach((color, i) => {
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
