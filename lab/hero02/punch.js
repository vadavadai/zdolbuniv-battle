const stage = document.querySelector('.stage canvas');
const output = document.querySelector('output');
const play = document.querySelector('#play');
const speed = document.querySelector('select');
const gear = [...document.querySelectorAll('#gear button')];
const strip = document.querySelector('#frames');
const poses = [0, 1, 2, 3, 0];
const durations = [480, 175, 110, 135, 120];
let frame = 0;
let jacket = true;
let playing = true;
let elapsed = 0;

async function load(name) {
  const image = new Image();
  image.src = new URL(`${name}.png`, import.meta.url);
  await image.decode();
  return image;
}

const layers = ['body', 'face', 'hair', 'jacket', 'hands'];
const sheets = new Map();
try {
  await Promise.all(layers.map(async name => sheets.set(name, await load(name))));
} catch (error) {
  output.textContent = 'Не вдалося завантажити кадри';
  throw error;
}

// Each sheet uses the same pose cells. Fists always overlap the cuffs.
function paint(canvas, pose, dressed, x = 0, y = 0) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const name of layers) {
    if (name === 'jacket' && !dressed) continue;
    ctx.drawImage(sheets.get(name), pose * stage.width + x, y,
      canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
  }
}

function draw() {
  paint(stage, poses[frame], jacket);
  output.textContent = `0${frame + 1} / 0${poses.length}`;
  [...strip.children].forEach((button, i) => button.setAttribute('aria-pressed', i === frame));
}

function setPlaying(value) {
  playing = value;
  play.textContent = playing ? 'Пауза' : 'Пуск';
}

function seek(index) {
  setPlaying(false);
  elapsed = 0;
  frame = (index + poses.length) % poses.length;
  draw();
}

const thumbnails = poses.map((pose, i) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', `Кадр ${i + 1}`);
  button.onclick = () => seek(i);
  const canvas = stage.cloneNode();
  canvas.removeAttribute('aria-label');
  button.append(canvas, String(i + 1));
  strip.append(button);
  return canvas;
});

function equip(dressed) {
  jacket = dressed;
  gear.forEach((button, i) => button.setAttribute('aria-pressed', Boolean(i) === jacket));
  thumbnails.forEach((canvas, i) => paint(canvas, poses[i], jacket));
  draw();
}

gear.forEach((button, i) => {
  paint(button.querySelector('canvas'), 0, Boolean(i), 81, 91);
  button.onclick = () => equip(Boolean(i));
});
play.onclick = () => setPlaying(!playing);
document.querySelector('#prev').onclick = () => seek(frame - 1);
document.querySelector('#next').onclick = () => seek(frame + 1);
equip(jacket);

let last = performance.now();
function tick(now) {
  if (playing) {
    elapsed += Math.min(100, now - last) * Number(speed.value);
    if (elapsed >= durations[frame]) {
      elapsed -= durations[frame];
      frame = (frame + 1) % poses.length;
      draw();
    }
  }
  last = now;
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
