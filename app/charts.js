// Small SVG chart builders for China in Numbers. No libraries: every
// chart is drawn from the data in data.js as plain SVG, so the site's
// first load stays light and nothing is fetched from anywhere.

const NS = 'http://www.w3.org/2000/svg';
const INK = '#1d2b38';
const MUTED = '#66788a';
const GRID = '#e3ddd0';
const RED = '#b3352b';
const TEAL = '#0f766e';
const GOLD = '#b8860b';
const BLUE = '#2f5d8a';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}

function fmt(v) {
  return Number(v).toLocaleString('en-US');
}

// A line chart with points and value labels, for a series of
// {x, y} points. `ys` is the numeric field, `xs` the label field.
// `yMin` lifts the axis floor (a population series, for example, is
// unreadable on a 0-based axis because its values barely move).
export function lineChart({ points, yLabel, height = 260, color = RED, yTicks = 4, yMin = 0 }) {
  const w = 640;
  const h = height;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  // The ceiling is fitted to the span above the floor, so a series that
  // moves a little (a population of 1,374–1,413 million) still shows
  // its shape instead of a flat line at the top of a 0-based axis.
  const top =
    yMin > 0
      ? yMin + niceMax((Math.max(...points.map((p) => p.y)) - yMin) * 1.15)
      : niceMax(Math.max(...points.map((p) => p.y)) * 1.02);
  const max = top - yMin;
  const x = (i) => padL + (i / (points.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - yMin) / max) * ih;
  const grid = [];
  for (let t = 0; t <= yTicks; t += 1) {
    const v = yMin + (max / yTicks) * t;
    const gy = y(v);
    grid.push(
      `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v)}</text>`,
    );
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${y(yMin)} L${x(0).toFixed(1)},${y(yMin)} Z`;
  const dots = points
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(p.y).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"><title>${esc(p.x)}: ${fmt(p.y)} ${yLabel}</title></circle>`,
    )
    .join('');
  const labels = points
    .map(
      (p, i) =>
        `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`,
    )
    .join('');
  const values = points
    .filter((_, i) => i === 0 || i === points.length - 1 || i % 3 === 0)
    .map((p) => {
      const i = points.indexOf(p);
      const anchor = i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle';
      const lx = i === 0 ? x(i) + 4 : i === points.length - 1 ? x(i) - 4 : x(i);
      return `<text x="${lx}" y="${y(p.y) - 8}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="${INK}">${fmt(p.y)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart, ${esc(yLabel)}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto;display:block">
${grid.join('')}
<path d="${area}" fill="${color}" fill-opacity="0.08"/>
<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
${dots}${labels}${values}
</svg>`;
}

// Vertical bars with value labels. `items` are {label, value, color?}.
export function barChart({ items, yLabel, height = 240, color = TEAL, format = fmt }) {
  const w = 640;
  const h = height;
  const padL = 52;
  const padR = 14;
  const padT = 22;
  const padB = 30;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.08);
  const slot = iw / items.length;
  const bw = Math.min(46, slot * 0.62);
  const grid = [];
  for (let t = 0; t <= 4; t += 1) {
    const v = (max / 4) * t;
    const gy = padT + ih - (v / max) * ih;
    grid.push(
      `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v)}</text>`,
    );
  }
  const bars = items
    .map((d, i) => {
      const bx = padL + slot * i + (slot - bw) / 2;
      const bh = (d.value / max) * ih;
      const by = padT + ih - bh;
      const c = d.color || color;
      return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="3" fill="${c}"><title>${esc(d.label)}: ${format(d.value)} ${yLabel}</title></rect>` +
        `<text x="${(bx + bw / 2).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${format(d.value)}</text>` +
        `<text x="${(bx + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(d.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart, ${esc(yLabel)}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto;display:block">
${grid.join('')}
${bars}
</svg>`;
}

// Horizontal bars, good for rankings and age groups. The label sits
// above its bar, so the chart stays readable when it is squeezed onto
// a phone: no column of labels eats the width.
export function hbarChart({ items, max, format = fmt, heightPer = 56, color = TEAL, showValue = true }) {
  const w = 640;
  const rowH = heightPer;
  const h = items.length * rowH + 4;
  const padR = 8;
  const barMax = w - padR - 76;
  const rows = items
    .map((d, i) => {
      const y = 4 + i * rowH;
      const bw = Math.max(2, (d.value / max) * barMax);
      const c = d.color || color;
      return `<text x="0" y="${y + 13}" font-size="12.5" font-weight="600" fill="${INK}">${esc(d.label)}</text>` +
        `<rect x="0" y="${y + 20}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${c}"><title>${esc(d.label)}: ${format(d.value)}</title></rect>` +
        (showValue
          ? `<text x="${bw + 8}" y="${y + 34}" font-size="12" font-weight="600" fill="${INK}">${format(d.value)}</text>`
          : '');
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Horizontal bar chart" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto;display:block">${rows}</svg>`;
}

// A donut with a centre label and a legend list beside it.
export function donut({ items, centerTop, centerBottom, size = 220 }) {
  const r = 82;
  const c = 2 * Math.PI * r;
  const total = items.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const arcs = items
    .map((d) => {
      const frac = d.value / total;
      const dash = frac * c;
      const el =
        `<circle cx="110" cy="110" r="${r}" fill="none" stroke="${d.color}" stroke-width="30" stroke-dasharray="${dash.toFixed(1)} ${(c - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 110 110)"><title>${esc(d.label)}: ${d.value} (${d.share}%)</title></circle>`;
      offset += dash;
      return el;
    })
    .join('');
  const legend = items
    .map(
      (d) =>
        `<li><span class="swatch" style="background:${d.color}"></span><span class="leg-name">${esc(d.label)}</span><span class="leg-val">${fmt(d.value)} bn · ${d.share}%</span></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
<svg viewBox="0 0 220 220" width="${size}" height="${size}" role="img" aria-label="Donut chart">
<circle cx="110" cy="110" r="${r}" fill="none" stroke="#eee7d8" stroke-width="30"/>
${arcs}
<text x="110" y="104" text-anchor="middle" font-size="22" font-weight="700" fill="${INK}">${esc(centerTop)}</text>
<text x="110" y="126" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(centerBottom)}</text>
</svg>
<ul class="legend">${legend}</ul>
</div>`;
}

export const PALETTE = { INK, MUTED, GRID, RED, TEAL, GOLD, BLUE };
