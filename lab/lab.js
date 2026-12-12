const $ = id => document.getElementById(id);
const ctx = $('cv').getContext('2d');
ctx.imageSmoothingEnabled = false;

const clips = {
  high: { count: 5, impact: 2, labelY: 190 },
  mid: { count: 5, impact: 2, labelY: 245 },
  low: { count: 8, impact: 4, labelY: 330 },
  atk_crit: { count: 9, impact: 5, labelY: 145, ms: [170, 110, 185, 75, 55, 145, 90, 90, 115] },
  atk_pierce: { count: 10, impact: 5, labelY: 198, ms: [170, 100, 95, 135, 60, 140, 75, 85, 90, 110] }
};
const overrides = { crit: 'atk_crit', pierce: 'atk_pierce' };
const labels = { hit: '−24', crit: 'КРИТ!', pierce: 'ПРОБИТО!', block: 'БЛОК!', dodge: 'УХИЛ!' };
let frame = 0, elapsed = 0, playing = false, last = 0;
const background = new Image();

function activeKey() {
  return overrides[$('result').value] || $('zone').value;
}

function draw() {
  const key = activeKey();
  const clip = clips[key];
  const result = $('result').value;
  const solo = $('view').value === 'solo';
  const size = solo ? 400 : 310;
  const y = 408 - size;
  ctx.fillStyle = '#292a34';
  ctx.fillRect(0, 0, 800, 420);
  if (!solo) {
    ctx.drawImage(background, 0, 0, 800, 420);
    ctx.fillStyle = '#0004';
    ctx.fillRect(0, 0, 800, 420);
    ctx.save();
    ctx.translate(800, 0);
    ctx.scale(-1, 1);
    const dodge = result === 'dodge' && frame === clip.impact;
    const guard = overrides[result] ? clips.high : clip;
    ctx.drawImage(guard.frames[0], dodge ? 85 : 120, y, size, size);
    ctx.restore();
  }
  ctx.drawImage(clip.frames[frame], solo ? 200 : 140, y, size, size);
  if (!solo && frame === clip.impact) {
    ctx.fillStyle = result === 'crit' ? '#ffd16b' : '#d7edff';
    ctx.font = 'bold 25px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(labels[result], 490, clip.labelY);
  }
  $('status').textContent = `Кадр ${frame + 1} / ${clip.count} · ${playing ? 'відтворення' : 'пауза'} · ${key}`;
}

function step(delta) {
  const count = clips[activeKey()].count;
  frame = (frame + delta + count) % count;
  elapsed = 0;
  draw();
}

function tick(now) {
  if (playing && last) {
    const clip = clips[activeKey()];
    elapsed += Math.min(100, now - last) * Number($('speed').value);
    const delay = clip.ms?.[frame] ?? (frame === 0 ? 170 : 100);
    if (elapsed >= delay) {
      if (frame === clip.count - 1 && !$('loop').checked) {
        playing = false;
        draw();
      } else step(1);
    }
  }
  last = now;
  requestAnimationFrame(tick);
}

function start() {
  for (const id of ['zone', 'result', 'view']) {
    $(id).onchange = () => {
      if (id === 'zone' && overrides[$('result').value]) return;
      if (id !== 'view') frame = elapsed = 0;
      draw();
    };
  }
  $('play').onclick = () => {
    if (!playing && !$('loop').checked && frame === clips[activeKey()].count - 1) frame = elapsed = 0;
    playing = true;
    draw();
  };
  $('pause').onclick = () => { playing = false; draw(); };
  $('next').onclick = () => { playing = false; step(1); };
  $('prev').onclick = () => { playing = false; step(-1); };
  $('speed').oninput = () => { $('rate').textContent = $('speed').value + '×'; };
  draw();
  requestAnimationFrame(tick);
}

background.src = 'sprites/background.png';
const loading = [background.decode()];
for (const [key, clip] of Object.entries(clips)) {
  clip.frames = Array.from({ length: clip.count }, (_, i) => {
    const image = new Image();
    image.src = `sprites/${key}${i}.png`;
    loading.push(image.decode());
    return image;
  });
}
Promise.all(loading).then(start).catch(error => {
  $('status').textContent = 'Помилка завантаження';
  console.error(error);
});
