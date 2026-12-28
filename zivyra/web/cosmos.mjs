import { BRANCH_VN as branches } from './labels.mjs';
function draw(parent, tag, attrs = {}, text) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}
const point = (n, r) =>
  [Math.sin((n * Math.PI) / 6) * r, Math.cos((n * Math.PI) / 6) * r].map((x) => Math.round(x * 100) / 100);
function ring(root, r, opacity = 0.55, stroke = 'currentColor', dash = 'none') {
  draw(root, 'circle', { r, stroke, opacity, fill: 'none', 'stroke-dasharray': dash });
}
function spark(root, x, y, r) {
  const g = draw(root, 'g', {
    transform: 'translate(' + x + ' ' + y + ') scale(' + r / 10 + ')',
    fill: 'currentColor',
  });
  draw(g, 'path', { d: 'M0 -13Q1 -1 10 0Q1 1 0 13Q-1 1 -10 0Q-1 -1 0 -13' });
}
function surface(target, r) {
  return draw(target, 'svg', {
    viewBox: [-r, -r, 2 * r, 2 * r].join(' '),
    'aria-hidden': 'true',
    fill: 'currentColor',
  });
}
export function sky() {
  const sky = document.getElementById('sky');
  // Percentage positions adapt to the viewport. Animate only three layers.
  let seed = 924;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 3; i++) {
    const g = draw(sky, 'g', { class: 'dust' });
    for (let j = 0; j < 95; j++) {
      const cx = random() * 100 + '%',
        cy = random() * 100 + '%';
      if (j < 6) for (const r of [8, 5, 3]) draw(g, 'circle', { cx, cy, r, opacity: 0.07 });
      draw(g, 'circle', {
        cx,
        cy,
        r: j < 6 ? 1.65 : random() + 0.35,
        opacity: j < 6 ? 1 : 0.25 + random() * 0.7,
      });
    }
  }
  const root = surface(document.getElementById('wheel'), 265);
  for (const r of [91, 113, 152, 160, 199, 204, 222]) ring(root, r, r === 199 ? 0.85 : 0.47);
  ring(root, 216, 0.62, 'currentColor', '1 5');
  for (let i = 0; i < 120; i++) {
    const [x1, y1] = point(i / 10, 204),
      [x2, y2] = point(i / 10, i % 5 ? 210 : 216);
    draw(root, 'line', { x1, x2, y1, y2, stroke: 'currentColor', opacity: 0.65 });
  }
  for (let i = 0; i < 12; i++) {
    const [x, y] = point(-i, 179);
    draw(root, 'text', { x, y: y + 5, 'text-anchor': 'middle', 'font-size': 15 }, branches[i]);
    const g = draw(root, 'g', { transform: 'rotate(' + i * 30 + ')' });
    draw(g, 'path', {
      d: 'M0 -208L-7 -222L0 -242L7 -222Z M0 -91L-8 -113L0 -151L8 -113Z',
      fill: 'none',
      stroke: 'currentColor',
      opacity: 0.65,
    });
    draw(g, 'path', { d: 'M0 -160V-199', transform: 'rotate(15)', stroke: 'currentColor', opacity: 0.5 });
    draw(g, 'path', { d: 'M0 -50L-9 -98L0 -135L9 -98Z', transform: 'rotate(15)', opacity: 0.12 });
    spark(g, 0, -222, i % 3 ? 5 : 13);
    spark(g, 0, -113, 5);
  }
  for (let i = 0; i < 36; i++) {
    const [x, y] = point(i / 3, 72 + ((i * 13) % 65));
    draw(root, 'circle', { cx: x, cy: y, r: i % 5 ? 0.95 : 2, opacity: 0.86 });
  }
  const defs = draw(root, 'defs');
  const grad = draw(defs, 'radialGradient', { id: 'sun', cx: '.3', cy: '.24', r: '.85' });
  for (const [offset, c] of [
    [0, '#fff5c9'],
    [0.53, '#edc677'],
    [1, '#a26a29'],
  ])
    draw(grad, 'stop', { offset, 'stop-color': c });
  draw(root, 'circle', { r: 58, fill: 'url(#sun)' });
  draw(root, 'path', { d: 'M-19 -55A58 58 0 1 1 -52 26A55 55 0 0 0 -19 -55', class: 'eclipse' });
  ring(root, 58, 0.8);
  ring(root, 64, 0.3);
  spark(root, 14, -10, 23);
  spark(root, 37, 12, 6);
  spark(root, -42, -63, 9);
  for (const side of [-1, 1]) {
    const g = draw(root, 'g', {
      transform: 'scale(' + side + ' ' + side + ')',
      stroke: 'currentColor',
      fill: 'none',
    });
    draw(g, 'path', { d: 'M-282 111L-225 88L-195 124L-132 120L-100 59L-58 50', opacity: 0.62 });
    for (const [x, y] of [
      [-282, 111],
      [-225, 88],
      [-195, 124],
      [-132, 120],
      [-100, 59],
      [-58, 50],
    ])
      spark(g, x, y, x === -132 ? 10 : 4);
    for (let j = 0; j < 11; j++)
      draw(g, 'path', {
        d: 'M-322 156 Q-211 128 -180 151 T-69 144 T49 149',
        transform: 'translate(' + -j * 3 + ' ' + j * 3 + ')',
        opacity: 0.32 - j * 0.022,
        'stroke-width': 0.8,
      });
  }
  for (const [kind, centers] of [
    ['life', [[0, 0, 40]]],
    [
      'love',
      [
        [-15, 0, 27],
        [15, 0, 27],
      ],
    ],
    [
      'kin',
      [
        [0, -17, 21],
        [-19, 15, 21],
        [19, 15, 21],
      ],
    ],
  ]) {
    const art = surface(document.getElementById(kind + '-art'), 48);
    ring(art, 44, 0.55, 'currentColor', '1 4');
    for (const [x, y, r] of centers) {
      const g = draw(art, 'g', { transform: 'translate(' + x + ' ' + y + ')' });
      ring(g, r, 0.95);
      ring(g, r - 5, 0.48);
      spark(g, 0, 0, r / 2);
    }
  }
}
export function linkMap(p) {
  const art = surface(document.createElement('div'), 110);
  art.classList.add('links');
  art.setAttribute('preserveAspectRatio', 'none');
  const coord = (i) =>
    [
      [50, 106],
      [-50, 106],
      [-106, 106],
      [-106, 50],
      [-106, -50],
      [-106, -106],
      [-50, -106],
      [50, -106],
      [106, -106],
      [106, -50],
      [106, 50],
      [106, 106],
    ][i];
  const [origin, a, b, opposite] = [p.branch, ...p.trine, p.oppositeBranch].map(coord);
  for (const [points, dash] of [
    [[origin, a, b, origin], 'none'],
    [[origin, opposite], '4 3'],
  ])
    draw(art, 'polyline', {
      points: points.join(' '),
      stroke: 'currentColor',
      fill: 'none',
      'stroke-dasharray': dash,
      'stroke-width': 0.55,
    });
  for (const [x, y] of [origin, a, b, opposite]) spark(art, x, y, 3);
  return art;
}
