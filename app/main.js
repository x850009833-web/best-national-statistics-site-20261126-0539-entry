// Router and page interactions for China in Numbers.
//
// Hash routes: #/ (overview), #/economy, #/people, #/trade, #/regions,
// #/sources. After each render, the controls on that page are wired up:
// chart range and unit toggles, the indicator finder, sortable tables,
// the province comparison tool and the CSV download.

import * as D from './data.js';
import * as V from './views.js';
import { lineChart, hbarChart, PALETTE } from './charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const ROUTES = {
  '': V.home,
  economy: V.economy,
  people: V.people,
  trade: V.trade,
  regions: V.regions,
  sources: V.sources,
};

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  const view = ROUTES[hash] || V.missing;
  app.innerHTML = view();
  navLinks.forEach((a) => {
    const key = a.getAttribute('data-nav');
    a.classList.toggle('active', key === hash || (key === '' && hash === ''));
    if (key === hash || (key === '' && hash === '')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  wirePage(hash);
  document.title = document.querySelector('h1')?.textContent
    ? `${document.querySelector('h1').textContent.replace(/\s+/g, ' ').trim()} — China in Numbers`
    : 'China in Numbers';
}

function wirePage(hash) {
  if (hash === '') wireHome();
  if (hash === 'people') wirePeople();
  if (hash === 'trade') wireSortable('cpi-table');
  if (hash === 'regions') {
    wireSortable('prov-table');
    wireCompare();
  }
  if (hash === 'sources') wireCsv();
}

// Home: GDP chart range toggle and the indicator finder.
function wireHome() {
  const chartBox = document.getElementById('gdp-chart');
  const buttons = [...document.querySelectorAll('[data-range]')];
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      const years = b.getAttribute('data-range') === '5' ? 5 : 10;
      const series = D.GDP_SERIES.slice(-years).map((d) => ({ x: String(d.year), y: d.gdp }));
      chartBox.innerHTML = lineChart({ points: series, yLabel: 'trillion yuan', color: PALETTE.RED });
    }),
  );

  const input = document.getElementById('finder');
  const out = document.getElementById('finder-results');
  const render = (q) => {
    const query = q.trim().toLowerCase();
    const hits = query
      ? D.INDICATOR_INDEX.filter((d) => d.name.toLowerCase().includes(query))
      : D.INDICATOR_INDEX.slice(0, 8);
    out.innerHTML = hits.length
      ? hits
          .map(
            (d) =>
              `<li><a href="${d.page}">${esc(d.name)}</a><span>${esc(d.value)}</span></li>`,
          )
          .join('')
      : '<li class="empty">No indicator matches that. Try “trade”, “income” or “GDP”.</li>';
  };
  input.addEventListener('input', () => render(input.value));
  render('');
}

// People: age chart unit toggle (millions / share %).
function wirePeople() {
  const box = document.getElementById('age-chart');
  const buttons = [...document.querySelectorAll('[data-age]')];
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      const asPct = b.getAttribute('data-age') === 'pct';
      box.innerHTML = hbarChart({
        items: D.AGE_GROUPS.slice(0, 3).map((a, i) => ({
          label: a.name,
          value: asPct ? a.share : a.value,
          color: [PALETTE.BLUE, PALETTE.TEAL, PALETTE.RED][i],
        })),
        max: asPct ? 100 : 900,
        format: (v) => (asPct ? `${v.toFixed(1)}%` : `${v.toFixed(2)} m`),
      });
    }),
  );
}

// Click a table heading to sort by that column, ascending then descending.
function wireSortable(tableId) {
  const table = document.getElementById(tableId);
  if (!table) return;
  const heads = [...table.querySelectorAll('th[data-sort]')];
  let key = null;
  let dir = 1;
  heads.forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.getAttribute('data-sort');
      dir = k === key ? -dir : 1;
      key = k;
      const rows = [...table.tBodies[0].rows];
      const cell = (row) => {
        const idx = [...th.parentNode.children].indexOf(th);
        const text = row.cells[idx].textContent.trim();
        // Keep the sign: the table uses the typographic minus (U+2212),
        // which Number() does not understand, so convert it first.
        const num = Number(text.replace(/−/g, '-').replace(/[¥,%+—]/g, '').replace(/,/g, ''));
        return { text, num: Number.isNaN(num) ? null : num };
      };
      rows.sort((a, b) => {
        const ca = cell(a);
        const cb = cell(b);
        if (ca.num !== null && cb.num !== null) return (ca.num - cb.num) * dir;
        return ca.text.localeCompare(cb.text) * dir;
      });
      rows.forEach((r) => table.tBodies[0].appendChild(r));
      heads.forEach((h) => h.classList.remove('sorted-asc', 'sorted-desc'));
      th.classList.add(dir === 1 ? 'sorted-asc' : 'sorted-desc');
    });
  });
}

// Regions: compare two provinces side by side.
function wireCompare() {
  const a = document.getElementById('cmp-a');
  const b = document.getElementById('cmp-b');
  const out = document.getElementById('compare-out');
  const card = (p) => {
    return `<article class="compare-card">
  <h3>${esc(p.name)}</h3>
  <dl>
    <div><dt>GDP, 2024</dt><dd>¥${p.gdp.toLocaleString('en-US')} billion</dd></div>
    <div><dt>Share of national GDP</dt><dd>${p.share.toFixed(1)}%</dd></div>
    <div><dt>Real growth</dt><dd>+${p.growth.toFixed(1)}%</dd></div>
    <div><dt>GDP per person</dt><dd>${p.perCapita ? '¥' + p.perCapita.toLocaleString('en-US') : 'Not published'}</dd></div>
    <div><dt>Rank</dt><dd>#${p.rank} of 31 provinces</dd></div>
  </dl>
</article>`;
  };
  const render = () => {
    const pa = D.PROVINCES.find((p) => p.rank === Number(a.value));
    const pb = D.PROVINCES.find((p) => p.rank === Number(b.value));
    out.innerHTML = pa && pb ? card(pa) + card(pb) : '';
  };
  a.addEventListener('change', render);
  b.addEventListener('change', render);
  b.value = '2';
  render();
}

// Sources: download every headline figure as a CSV file.
function wireCsv() {
  const btn = document.getElementById('download-csv');
  const note = document.getElementById('csv-note');
  btn.addEventListener('click', () => {
    const rows = [['Indicator', 'Value', 'Change', 'Source']];
    D.HEADLINE.forEach((h) => rows.push([h.label, h.value, h.change, 'NBS Statistical Communiqué 2024']));
    D.GDP_SERIES.forEach((d) => rows.push([`GDP ${d.year}`, `${d.gdp} trillion yuan`, `+${d.growth}% real`, 'NBS, revised series']));
    D.PROVINCES.forEach((p) =>
      rows.push([`GDP, ${p.name}`, `${p.gdp} billion yuan`, `+${p.growth}% real, ${p.share}% of national GDP`, 'NBS preliminary 2024']),
    );
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'china-in-numbers-2024.csv';
    link.click();
    URL.revokeObjectURL(url);
    note.textContent = `Downloaded ${rows.length - 1} figures as china-in-numbers-2024.csv.`;
  });
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

window.addEventListener('hashchange', route);
route();
