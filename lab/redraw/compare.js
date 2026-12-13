'use strict';

// Same row order, counts and combat timing as js/stage.js.
const moves = [
  ['Стійка', 2, 1000 / 2.4], ['Біг', 8, 1000 / 14],
  ['Рукою', 5, 380 / 5], ['Ногою', 8, 380 / 8],
  ['Влучання', 2, 1000 / 12], ['Падіння', 5, 100]
];
const $ = selector => document.querySelector(selector);
const views = [...document.querySelectorAll('figure canvas')];
const items = [...document.querySelectorAll('[data-item]')];
const images = new Map();
let row = 0, frame = 0, playing = true, elapsed = 0, last = 0;

async function load(key, url) {
  const image = new Image();
  image.src = url;
  await image.decode();
  images.set(key, image);
}

function draw(canvas, index, updated, row) {
  const ctx = canvas.getContext('2d');
  const cell = row * 8 + index;
  // Both versions share the same camera. Leave space for the final fall.
  const left = row === 5 ? 6 : 54;
  const top = 100;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  function layer(key) {
    ctx.drawImage(images.get(key), index * 384 + left, row * 384 + top,
      canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
  }
  if (updated) {
    const equipped = key => items.some(item => item.dataset.item === key &&
      item.getAttribute('aria-pressed') === 'true');
    layer('denim');
    layer(equipped('a_brigada') ? 'leather' : 'tee');
    layer(equipped('f_nike') ? 'high-tops' : 'casual');
    layer('portrait');
    return;
  }
  layer('original');
  for (const item of items) {
    if (item.getAttribute('aria-pressed') !== 'true') continue;
    const [atlas, entries] = LAYM[item.dataset.item];
    for (let i = 0; i < entries.length; i += 7) {
      if (entries[i] !== cell) continue;
      const [, x, y, w, h, dx, dy] = entries.slice(i, i + 7);
      ctx.drawImage(images.get(atlas), x, y, w, h, dx - left, dy - top, w, h);
      break;
    }
  }
}

function render() {
  const recovery = frame === moves[row][1];
  views.forEach((canvas, i) => draw(canvas, recovery ? 0 : frame, i === 1, recovery ? 0 : row));
  $('output').textContent = recovery ? 'Стійка' : 'Кадр ' + (frame + 1) + ' / ' + moves[row][1];
  [...$('#frames').children].forEach((button, i) => button.setAttribute('aria-pressed', frame === i));
}

function pause(value) {
  playing = !value;
  $('#play').textContent = playing ? 'Пауза' : 'Пуск';
}

function seek(i) {
  const count = moves[row][1];
  frame = (i + count) % count;
  elapsed = 0;
  pause(true);
  render();
}

function select(index) {
  row = index;
  frame = elapsed = 0;
  [...$('#moves').children].forEach((button, i) => button.setAttribute('aria-pressed', row === i));
  $('#frames').replaceChildren();
  for (let i = 0; i < moves[row][1]; i++) {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Кадр ' + (i + 1));
    const preview = views[1].cloneNode();
    preview.removeAttribute('aria-label');
    draw(preview, i, true, row);
    button.append(preview);
    button.onclick = () => seek(i);
    $('#frames').append(button);
  }
  render();
}

function tick(time) {
  if (playing && last) {
    elapsed += Math.min(time - last, 100) * Number($('select').value);
    const [, count, duration] = moves[row];
    // The game returns to idle after a strike or hit. Keep that gap
    // outside the source frames so stepping still visits exactly 30 cells.
    const recover = row >= 2 && row <= 4;
    while (true) {
      const ms = frame === count ? 420 : duration + (row === 5 && frame === count - 1 ? 420 : 0);
      if (elapsed < ms) break;
      elapsed -= ms;
      frame = (frame + 1) % (count + Number(recover));
      render();
    }
  }
  last = time;
  requestAnimationFrame(tick);
}

async function start() {
  const atlases = new Set(items.map(item => LAYM[item.dataset.item][0]));
  await Promise.all([
    load('original', '../assets/lpc/herox.webp'),
    ...['denim', 'leather', 'tee', 'high-tops', 'casual', 'portrait'].map(key => load(key, 'redraw/' + key + '.png?v=3')),
    ...[...atlases].map(id => load(id, '../assets/lay/lay' + id + '.webp'))
  ]);
  moves.forEach(([name], i) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => select(i);
    $('#moves').append(button);
  });
  for (const item of items) {
    item.onclick = () => {
      item.setAttribute('aria-pressed', item.getAttribute('aria-pressed') !== 'true');
      document.querySelectorAll('#frames canvas').forEach((canvas, i) => draw(canvas, i, true, row));
      render();
    };
  }
  $('#prev').onclick = () => seek(frame - 1);
  $('#next').onclick = () => seek(frame === moves[row][1] ? 0 : frame + 1);
  $('#play').onclick = () => pause(playing);
  select(2);
  $('#status').hidden = true;
  $('fieldset').disabled = false;
  requestAnimationFrame(tick);
}

start().catch(error => {
  $('#status').textContent = 'Не вдалося завантажити спрайти. Онови сторінку.';
  console.error(error);
});
