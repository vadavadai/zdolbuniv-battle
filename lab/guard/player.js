// One column per pose, shared by all equipment sheets.
const clip = [
  [0, 640, 'Стійка'],
  [4, 160, 'Підготовка'],
  [1, 180, 'Замах'],
  [2, 65, 'Розгін'],
  [3, 105, 'Удар'],
  [2, 85, 'Відведення'],
  [0, 180, 'Захист']
];

const player = document.querySelector('#player');
const stage = player.querySelector('canvas');
const play = player.querySelector('#play');
const speed = player.querySelector('select');
const gear = document.querySelectorAll('[data-gear]');
const label = player.querySelector('output');
const strip = player.querySelector('#strip');
let dressed = true;
let playing = true;
let current = 0;
let elapsed = 0;
let last = 0;
let request;

async function sheet(name) {
  const image = new Image();
  image.src = new URL(name + '.png', import.meta.url);
  await image.decode();
  if (image.width !== stage.width * 5 || image.height !== stage.height) {
    throw new Error('Unexpected sprite dimensions: ' + name);
  }
  return image;
}

async function init() {
  const [legs, base, cover, jacket] = await Promise.all(['legs', 'base', 'cover', 'jacket'].map(sheet));
  const {width, height} = stage;
  function paint(target, pose) {
    const c = target.getContext('2d');
    function layer(image, mode) {
      c.globalCompositeOperation = mode;
      c.drawImage(image, pose * width, 0, width, height, 0, 0, width, height);
    }
    layer(base, 'copy');
    if (dressed) {
      // Hide exposed arm edges outside the narrower cuffs before adding sleeves.
      layer(cover, 'destination-out');
      layer(jacket, 'source-over');
    }
    layer(legs, 'destination-over');
    c.globalCompositeOperation = 'source-over';
  }

  function render() {
    const [pose, , title] = clip[current];
    paint(stage, pose);
    label.textContent = (current + 1) + ' / ' + clip.length + ' · ' + title;
    [...strip.children].forEach((button, i) => button.setAttribute('aria-pressed', i === current));
  }

  function tick(time) {
    if (last) elapsed += Math.min(time - last, 100) * Number(speed.value);
    last = time;
    if (elapsed >= clip[current][1]) {
      elapsed -= clip[current][1];
      current = (current + 1) % clip.length;
      render();
    }
    request = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(request);
    last = 0;
    play.textContent = playing ? 'Пауза' : 'Пуск';
    if (playing && !player.hidden && !document.hidden) request = requestAnimationFrame(tick);
  }

  function seek(i) {
    playing = false;
    current = (i + clip.length) % clip.length;
    elapsed = 0;
    sync();
    render();
  }

  const previews = clip.map(([, , title], i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Кадр ' + (i + 1) + ' · ' + title);
    const thumb = document.createElement('canvas');
    thumb.width = width;
    thumb.height = height;
    button.append(thumb);
    button.onclick = () => seek(i);
    strip.append(button);
    return thumb;
  });

  function equip(value) {
    dressed = value;
    gear.forEach(button => button.setAttribute('aria-pressed', (button.dataset.gear === 'jacket') === dressed));
    previews.forEach((thumb, i) => paint(thumb, clip[i][0]));
    render();
  }

  gear.forEach(button => button.onclick = () => equip(button.dataset.gear === 'jacket'));
  play.onclick = () => { playing = !playing; sync(); };
  player.querySelector('#back').onclick = () => seek(current - 1);
  player.querySelector('#forward').onclick = () => seek(current + 1);
  document.addEventListener('visibilitychange', sync);
  new MutationObserver(sync).observe(player, {attributeFilter: ['hidden']});
  equip(dressed);
  sync();
}

init().catch(error => {
  label.textContent = 'Не вдалося завантажити кадри';
  console.error(error);
});
