const N = 12;
const TAU = Math.PI * 2;
const SCALE = 1.4;
const C = 200;

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const sample = (fn) => Array.from({ length: N }, (_, i) => fn((i / N) * TAU));

const SHAPES = {
  contemporary: {
    sx: 1, sy: 1, r: sample((t) => 100 * (1 + 0.2 * Math.cos(5 * t) + 0.1 * Math.sin(2 * t))),
  },
  hiphop: {
    sx: 1.08,
    sy: 0.94,
    r: sample((t) => 88 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)))),
  },
  ballet: { sx: 0.5, sy: 1.22, r: sample(() => 100) },
  social: { sx: 1, sy: 1, r: sample((t) => 100 * (1 + 0.22 * Math.cos(3 * t))) },
};

function pathFor(cur, t, reduce) {
  const rot = reduce ? 0 : t * 0.00007;
  const pts = cur.r.map((radius, i) => {
    const breathe = reduce ? 1 : 1 + 0.025 * Math.sin(t * 0.0014 + i * 1.3);
    const a = (i / N) * TAU + rot;
    const r = radius * breathe * SCALE;
    return [C + Math.cos(a) * r * cur.sx, C + Math.sin(a) * r * cur.sy];
  });
  const f = (n) => n.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let j = 0; j < N; j += 1) {
    const p0 = pts[(j - 1 + N) % N];
    const p1 = pts[j];
    const p2 = pts[(j + 1) % N];
    const p3 = pts[(j + 2) % N];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)}`
      + ` ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)}`
      + ` ${f(p2[0])},${f(p2[1])}`;
  }
  return `${d}Z`;
}

export default function decorate(block) {
  // Authored rows: name | when | description | shape (contemporary, hiphop, ballet, social)
  const items = [...block.children].map((row) => {
    const [name = '', when = '', text = '', shape = ''] = [...row.children]
      .map((c) => c.textContent.trim());
    const id = slug(shape);
    return {
      name, when, text, key: slug(name), shape: Object.hasOwn(SHAPES, id) ? id : 'contemporary',
    };
  });

  block.textContent = '';
  const list = document.createElement('div');
  list.className = 'morph-list';
  const ul = document.createElement('ul');
  const blurb = document.createElement('p');
  blurb.className = 'morph-blurb';
  blurb.setAttribute('aria-live', 'polite');
  list.append(ul, blurb);

  const stage = document.createElement('div');
  stage.className = 'morph-stage';
  stage.innerHTML = `<svg viewBox="0 0 400 400" role="img"
    aria-label="An abstract shape that changes form to match the selected dance class"><path d=""/></svg>`;
  block.append(list, stage);
  const path = stage.querySelector('path');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let target = SHAPES[items[0]?.shape || 'contemporary'];
  const cur = { sx: target.sx, sy: target.sy, r: [...target.r] };

  const buttons = items.map((item) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    const n = document.createElement('span');
    n.className = 'morph-name';
    n.textContent = item.name;
    const w = document.createElement('span');
    w.className = 'morph-when';
    w.textContent = item.when;
    b.append(n, w);
    li.append(b);
    ul.append(li);
    return b;
  });

  function select(i) {
    const item = items[i];
    target = SHAPES[item.shape];
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
    blurb.textContent = item.text;
    document.documentElement.dataset.xenoClass = item.key;
    document.dispatchEvent(new CustomEvent('xeno:class', { detail: { key: item.key } }));
    if (reduce) {
      cur.sx = target.sx;
      cur.sy = target.sy;
      cur.r = [...target.r];
      path.setAttribute('d', pathFor(cur, 0, true));
    }
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => select(i)));
  if (items.length) select(0);
  path.setAttribute('d', pathFor(cur, 0, reduce));

  if (reduce) return;

  // Animate only while the block is on screen.
  let raf = 0;
  const frame = (t) => {
    const k = 0.075;
    cur.sx += (target.sx - cur.sx) * k;
    cur.sy += (target.sy - cur.sy) * k;
    cur.r = cur.r.map((v, i) => v + (target.r[i] - v) * k);
    path.setAttribute('d', pathFor(cur, t, false));
    raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!raf) raf = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }).observe(block);
}
