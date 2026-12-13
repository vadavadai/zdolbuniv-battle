const $ = selector => document.querySelector(selector);
const stage = $('figure canvas');
const speed = $('select');
const play = $('#play');
const strip = $('#frames');
const { width, height } = stage;
const atlas = document.createElement('canvas');

// Zero-based sheet cells. The last row contains four separate actions.
// Each pose has a duration in milliseconds and an optional horizontal offset
// to keep the supporting foot in place in the individually centered cells.
const clips = [
  ['Стійка', [[16, 540], [17, 390]]],
  ['Хода', Array.from({length: 8}, (_, i) => [i, 110])],
  ['Рукою', [[16, 380], [18, 170], [19, 125, 29], [16, 220]]],
  ['Ногою', [[8, 400], [9, 90], [10, 85], [11, 140], [12, 100, 10],
    [13, 80, 29], [14, 125], [15, 240]]],
  ['Влучання', [[16, 440], [20, 135], [21, 180, -20], [17, 180]]],
  ['Падіння', [[16, 400], [20, 100], [21, 110, -20], [22, 140], [23, 900]]]
];

let poses, frame, elapsed, last;
let playing = true;

async function prepareAtlas() {
  const image = new Image();
  image.src = new URL('fighter.png', import.meta.url);
  await image.decode();
  atlas.width = image.naturalWidth;
  atlas.height = image.naturalHeight;
  if (atlas.width !== width * 8 || atlas.height !== height * 3) {
    throw new Error('Expected an 8 × 3 sprite sheet');
  }
  const ctx = atlas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  // Key the sheet once. Suppress pink fringe on the dark outlines.
  const pixels = ctx.getImageData(0, 0, atlas.width, atlas.height);
  const data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (r === 255 && g === 0 && b === 255) {
      data[i + 3] = 0;
    } else if (Math.min(r, b) > g + 24) {
      const spill = Math.min(r, b) - g;
      data[i] -= spill;
      data[i + 2] -= spill;
    }
  }
  ctx.putImageData(pixels, 0, 0);
}

function draw(canvas, [cell, , offset = 0]) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(atlas, (cell % 8) * width, Math.floor(cell / 8) * height,
    width, height, offset, 0, width, height);
}

function render() {
  draw(stage, poses[frame]);
  $('output').textContent = 'Кадр ' + (frame + 1) + ' / ' + poses.length;
  [...strip.children].forEach((button, i) => button.setAttribute('aria-pressed', i === frame));
}

function setPlaying(value) {
  playing = value;
  play.textContent = playing ? 'Пауза' : 'Пуск';
  last = undefined;
}

function seek(index) {
  setPlaying(false);
  elapsed = 0;
  frame = (index + poses.length) % poses.length;
  render();
}

function select(index) {
  poses = clips[index][1];
  frame = elapsed = 0;
  [...$('#moves').children].forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  strip.replaceChildren();
  poses.forEach((pose, i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Кадр ' + (i + 1));
    const preview = stage.cloneNode();
    preview.removeAttribute('aria-label');
    draw(preview, pose);
    button.append(preview);
    button.onclick = () => seek(i);
    strip.append(button);
  });
  render();
}

function tick(time) {
  if (playing && last !== undefined) {
    elapsed += Math.min(time - last, 100) * Number(speed.value);
    while (elapsed >= poses[frame][1]) {
      elapsed -= poses[frame][1];
      frame = (frame + 1) % poses.length;
      render();
    }
  }
  last = time;
  requestAnimationFrame(tick);
}

async function start() {
  await prepareAtlas();
  clips.forEach(([name], index) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => select(index);
    $('#moves').append(button);
  });
  $('#prev').onclick = () => seek(frame - 1);
  $('#next').onclick = () => seek(frame + 1);
  play.onclick = () => setPlaying(!playing);
  select(3);
  $('fieldset').disabled = false;
  $('#status').hidden = true;
  requestAnimationFrame(tick);
}

start().catch(error => {
  $('#status').textContent = 'Не вдалося завантажити кадри. Онови сторінку.';
  console.error(error);
});
