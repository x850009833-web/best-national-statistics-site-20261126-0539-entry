// Page templates for China in Numbers. Each function returns the HTML
// for one hash route, built from the figures in data.js. Nothing here
// fetches anything: every number on every page is already in the bundle.

import * as D from './data.js';
import { lineChart, barChart, hbarChart, donut, PALETTE } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCard(item) {
  return `<article class="stat">
  <p class="stat-label">${esc(item.label)}</p>
  <p class="stat-value">${esc(item.value)}</p>
  <p class="stat-change">${esc(item.change)}</p>
  <p class="stat-note">${esc(item.note)}</p>
</article>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${esc(kicker)}</p>
<h1>${esc(title)}</h1>
<p class="lede">${esc(intro)}</p>`;
}

// ---------------------------------------------------------------- home
export function home() {
  const cards = D.HEADLINE.map(statCard).join('');
  const gdpPoints = D.GDP_SERIES.map((d) => ({ x: String(d.year), y: d.gdp }));
  const chart = lineChart({ points: gdpPoints, yLabel: 'trillion yuan', color: PALETTE.RED });
  const sectorDonut = donut({
    items: D.SECTORS.map((s, i) => ({
      label: s.name,
      value: s.value,
      share: s.share,
      color: [PALETTE.TEAL, PALETTE.BLUE, PALETTE.GOLD][i],
    })),
    centerTop: '¥134.91 tn',
    centerBottom: 'GDP, 2024',
  });
  const ageBars = hbarChart({
    items: D.AGE_GROUPS.slice(0, 3).map((a, i) => ({
      label: a.name,
      value: a.value,
      color: [PALETTE.BLUE, PALETTE.TEAL, PALETTE.RED][i],
    })),
    max: 900,
    format: (v) => `${v.toFixed(2)} m`,
  });
  return `
<section class="hero">
  <p class="kicker">National Bureau of Statistics · 2024 Statistical Communiqué</p>
  <h1>China, 2024,<br>in numbers.</h1>
  <p class="lede">The country's economy, people and trade, from the official
  releases — checked, charted and explained in plain language. Every figure
  on this site carries its source and its year.</p>
  <p class="hero-actions"><a class="btn" href="#/economy">Explore the economy</a>
  <a class="btn ghost" href="#/people">See the people</a></p>
</section>

<section>
  <div class="section-head">
    <h2 class="section-title">The economy kept growing</h2>
    <div class="toggle" role="group" aria-label="Chart range">
      <button type="button" data-range="10" class="active">2015–2024</button>
      <button type="button" data-range="5">2020–2024</button>
    </div>
  </div>
  <div class="chart-card" id="gdp-chart">${chart}</div>
  <p class="caption">GDP at current prices, trillion yuan. Real growth in 2024 was
  5.0% — the target of "around 5%" was met. The 2024 figure is the preliminary
  estimate; a later final verification put it at ¥134.81 trillion.</p>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024; final GDP verification, December 2025.')}
</section>

<section aria-label="Headline indicators">
  <h2 class="section-title">The year at a glance</h2>
  <div class="stat-grid">${cards}</div>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué on the 2024 National Economic and Social Development, 28 February 2025.')}
</section>

<section class="two-col">
  <div>
    <h2 class="section-title">What the economy is made of</h2>
    ${sectorDonut}
    <p class="caption">Services passed half of GDP years ago; in 2024 they were
    56.7%. Farming was 6.8%, industry and construction 36.5%.</p>
  </div>
  <div>
    <h2 class="section-title">Who the people are</h2>
    ${ageBars}
    <p class="caption">310.31 million people were aged 60 or above at the end of
    2024 — 22.0% of the population. The working-age group, 16 to 59, was
    857.98 million.</p>
    <p><a href="#/people">Full population story →</a></p>
  </div>
</section>

<section>
  <h2 class="section-title">Find an indicator</h2>
  <p class="lede small">Type to filter every indicator on this site, then follow
  the link to its page.</p>
  <label class="finder-label" for="finder">Search indicators</label>
  <input id="finder" type="search" placeholder="Try “exports”, “income”, “unemployment”…" autocomplete="off">
  <ul id="finder-results" class="finder-results"></ul>
</section>

<section>
  <h2 class="section-title">Latest releases</h2>
  <ol class="releases">
    <li><time datetime="2025-02-28">28 Feb 2025</time><span><strong>Statistical Communiqué 2024</strong> — the full year in figures: GDP, population, prices, trade and more. <a href="#/sources">How we use it</a></span></li>
    <li><time datetime="2025-01-17">17 Jan 2025</time><span><strong>National economy in 2024</strong> — GDP grew 5.0% to ¥134.91 trillion; 12.56 million new urban jobs. <a href="#/economy">Read the economy page</a></span></li>
    <li><time datetime="2025-01-13">13 Jan 2025</time><span><strong>Foreign trade 2024</strong> — total trade ¥43.85 trillion, a record; exports ¥25.45 trillion. <a href="#/trade">Read the trade page</a></span></li>
  </ol>
</section>`;
}

// ---------------------------------------------------------------- economy
export function economy() {
  const sectorDonut = donut({
    items: D.SECTORS.map((s, i) => ({
      label: s.name,
      value: s.value,
      share: s.share,
      color: [PALETTE.TEAL, PALETTE.BLUE, PALETTE.GOLD][i],
    })),
    centerTop: '¥134.91 tn',
    centerBottom: 'GDP, 2024',
  });
  const quarterBars = barChart({
    items: D.QUARTERS.map((q) => ({ label: q.label, value: q.growth, color: PALETTE.RED })),
    yLabel: '% growth',
    format: (v) => `${v.toFixed(1)}%`,
  });
  const driverBars = hbarChart({
    items: D.GROWTH_DRIVERS.map((d, i) => ({
      label: d.name,
      value: d.points,
      color: [PALETTE.TEAL, PALETTE.BLUE, PALETTE.GOLD][i],
    })),
    max: 2.5,
    format: (v) => `+${v.toFixed(1)} pts`,
  });
  return `
${pageHead('Economy', 'A ¥134.91 trillion economy, still growing at 5%.',
  'Growth met its target in 2024, consumption did most of the work, and the new industries — electric cars, solar cells, robots — grew far faster than the economy as a whole.')}
<section class="two-col">
  <div>
    <h2 class="section-title">Three sectors</h2>
    ${sectorDonut}
    ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024.')}
  </div>
  <div>
    <h2 class="section-title">Growth by quarter</h2>
    <div class="chart-card">${quarterBars}</div>
    <p class="caption">Real GDP growth by quarter, % on a year earlier. Growth
    slowed through the middle of the year, then picked up to 5.4% in the
    fourth quarter.</p>
  </div>
</section>
<section>
  <h2 class="section-title">What drove the 5.0% rise</h2>
  ${driverBars}
  <p class="caption">Contributions to GDP growth, percentage points. Final
  consumption added 2.2 points, investment 1.3 and net exports 1.5.</p>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024.')}
</section>
<section>
  <h2 class="section-title">Industry and the new economy</h2>
  <div class="stat-grid">
    ${statCard({ label: 'Industrial value added', value: '¥40.54 tn', change: '+5.7% on 2023', note: 'Enterprises above the designated size grew 5.8%' })}
    ${statCard({ label: 'New energy vehicles built', value: '13.17 m', change: '+38.7% on 2023', note: 'More than one in three cars made' })}
    ${statCard({ label: 'High-tech manufacturing', value: '+8.9%', change: '16.3% of large industry', note: 'Equipment manufacturing grew 7.7%' })}
    ${statCard({ label: 'Online retail sales', value: '¥15.23 tn', change: '+7.2% on 2023', note: 'Physical goods online: ¥12.79 trillion' })}
  </div>
  <p class="caption">New quality productive forces, as the communiqué calls them:
  solar-cell output rose 15.7% to 0.68 billion kW, service robots 15.6% to
  10.52 million, and investment in high-tech industries 8.0%. 27.37 million
  new businesses were registered — about 24,000 a day.</p>
</section>
<section>
  <h2 class="section-title">Farming and food</h2>
  <div class="stat-grid">
    ${statCard({ label: 'Grain output', value: '706.50 m t', change: '+1.6% on 2023', note: 'Rice 207.53 · wheat 140.10 · corn 294.92 million tonnes' })}
    ${statCard({ label: 'Meat output', value: '96.63 m t', change: '+0.2% on 2023', note: 'Pork 57.06 · beef 7.79 · poultry 26.60 million tonnes' })}
    ${statCard({ label: 'Retail sales', value: '¥48.33 tn', change: '+3.5% on 2023', note: 'Urban ¥41.78 tn · rural ¥6.55 tn' })}
    ${statCard({ label: 'Foreign exchange reserves', value: 'US$3,202.4 bn', change: '−US$35.6 bn in the year', note: 'Average rate: ¥7.1217 to US$1' })}
  </div>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024.')}
</section>`;
}

// ---------------------------------------------------------------- people
export function people() {
  const popPoints = D.POPULATION_SERIES.map((d) => ({ x: String(d.year), y: d.pop }));
  const popChart = lineChart({ points: popPoints, yLabel: 'million people', color: PALETTE.BLUE, yMin: 1350 });
  const ageBars = hbarChart({
    items: D.AGE_GROUPS.slice(0, 3).map((a, i) => ({
      label: a.name,
      value: a.value,
      color: [PALETTE.BLUE, PALETTE.TEAL, PALETTE.RED][i],
    })),
    max: 900,
    format: (v) => `${v.toFixed(2)} m`,
  });
  const quintileBars = hbarChart({
    items: D.PEOPLE.quintiles.map((q, i) => ({
      label: q.name,
      value: q.value,
      color: [PALETTE.BLUE, PALETTE.TEAL, PALETTE.GOLD, '#8a6d3b', PALETTE.RED][i],
    })),
    max: 100000,
    format: (v) => `¥${fmt(v)}`,
  });
  return `
${pageHead('People', '1,408.28 million people — and getting older.',
  'The population fell for a third year in 2024, by 1.39 million. Births were 9.54 million, deaths 10.93 million. One person in five is now 60 or older, and two in three live in a city.')}
<section>
  <div class="section-head">
    <h2 class="section-title">A population that has started to shrink</h2>
  </div>
  <div class="chart-card">${popChart}</div>
  <p class="caption">Population at year-end, millions, 2015–2024. The peak was
  1,412.60 million at the end of 2021; the natural growth rate in 2024 was
  −0.99 per thousand.</p>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024; population series, NBS.')}
</section>
<section class="two-col">
  <div>
    <h2 class="section-title">Age structure</h2>
    <div class="toggle" role="group" aria-label="Age units">
      <button type="button" data-age="m" class="active">Millions</button>
      <button type="button" data-age="pct">Share %</button>
    </div>
    <div id="age-chart">${ageBars}</div>
    <p class="caption">Aged 65 and above numbered 220.23 million — 15.6% of
    everyone. The working-age group, 16 to 59, was 857.98 million.</p>
  </div>
  <div>
    <h2 class="section-title">City and countryside</h2>
    <div class="stat-grid one">
      ${statCard({ label: 'Urban residents', value: '943.50 m', change: '67.0% of the population', note: 'Urbanisation rate up 0.84 points in the year' })}
      ${statCard({ label: 'Rural residents', value: '464.78 m', change: '33.0% of the population', note: '299.73 million people work away from home' })}
    </div>
    <p class="caption">Men numbered 719.09 million (51.1%) and women 689.19
    million (48.9%).</p>
  </div>
</section>
<section>
  <h2 class="section-title">Work</h2>
  <div class="stat-grid">
    ${statCard({ label: 'Employed people', value: '734.39 m', change: '473.45 m in urban areas', note: '64.5% of all employment is urban' })}
    ${statCard({ label: 'New urban jobs', value: '12.56 m', change: '+0.12 m on 2023', note: 'Surveyed urban unemployment averaged 5.1%' })}
    ${statCard({ label: 'Migrant workers', value: '299.73 m', change: '+0.7% on 2023', note: '178.71 m work away from home; 121.02 m locally' })}
    ${statCard({ label: 'Labour productivity', value: '¥173,898', change: '+4.9% per worker', note: 'Gross national income: ¥133.97 trillion' })}
  </div>
</section>
<section>
  <h2 class="section-title">What people earn — and spend</h2>
  <div class="stat-grid">
    ${statCard({ label: 'Disposable income, all', value: '¥41,314', change: '+5.3% nominal · +5.1% real', note: 'Median income: ¥25,978' })}
    ${statCard({ label: 'Urban households', value: '¥54,188', change: '+4.6% nominal · +4.4% real', note: 'Median: ¥49,302' })}
    ${statCard({ label: 'Rural households', value: '¥23,119', change: '+6.6% nominal · +6.3% real', note: 'Median: ¥19,605 · urban–rural ratio 2.34' })}
    ${statCard({ label: 'Spending per person', value: '¥28,227', change: '+5.3% nominal', note: 'Engel coefficient: 29.8% spent on food' })}
  </div>
  <h3>Income by fifths of the population</h3>
  ${quintileBars}
  <p class="caption">Per-person disposable income by income quintile, yuan,
  2024. The top fifth earned ¥98,809 per person; the bottom fifth ¥9,542.</p>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024.')}
</section>`;
}

// ---------------------------------------------------------------- trade
export function trade() {
  const rows = D.CPI_CATEGORIES.map(
    (c) => `<tr><td>${esc(c.name)}</td><td class="num">${c.change > 0 ? '+' : ''}${c.change.toFixed(1)}%</td></tr>`,
  ).join('');
  return `
${pageHead('Trade & prices', 'The world’s biggest goods trader, again.',
  'Foreign trade hit a record ¥43.85 trillion in 2024. Exports passed ¥25 trillion for the first time, and the surplus reached ¥7.06 trillion. At home, consumer prices barely moved.')}
<section>
  <div class="stat-grid">
    ${statCard({ label: 'Total goods trade', value: '¥43.85 tn', change: '+5.0% on 2023', note: 'About US$6.1 trillion' })}
    ${statCard({ label: 'Exports', value: '¥25.45 tn', change: '+7.1% on 2023', note: 'Machinery was 59.4% of exports' })}
    ${statCard({ label: 'Imports', value: '¥18.39 tn', change: '+2.3% on 2023', note: 'Cross-border e-commerce: ¥2.63 trillion' })}
    ${statCard({ label: 'Trade surplus', value: '¥7.06 tn', change: 'Exports minus imports', note: 'Belt and Road countries: 50.3% of trade' })}
  </div>
  <p class="caption">China's exports were 14.5% of the world's total in the
  first three quarters of 2024 and its imports 10.5%, according to the World
  Trade Organization figures cited by Customs. Machinery exports grew 8.7%.</p>
  ${sourceLine('General Administration of Customs, 13 January 2025; National Bureau of Statistics, Statistical Communiqué 2024.')}
</section>
<section>
  <h2 class="section-title">Prices in 2024</h2>
  <p class="lede small">Consumer prices rose 0.2% over the year; producer
  prices for industrial products fell 2.2%. Click a column heading to sort.</p>
  <table class="data-table" id="cpi-table">
    <thead><tr><th data-sort="name" scope="col">Category <span class="sort-hint">↕</span></th><th data-sort="change" scope="col" class="num">Change on 2023 <span class="sort-hint">↕</span></th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="caption">Transport and communications got cheaper (−1.9%) while
  other services got dearer (+3.8%). Food, tobacco and alcohol were down
  0.1%. Farm producer prices fell 0.9%.</p>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024, Table 2.')}
</section>
<section>
  <h2 class="section-title">How to read the surplus</h2>
  <p class="lede small">A surplus of ¥7.06 trillion is the gap between what
  China sold abroad (¥25.45 trillion) and what it bought (¥18.39 trillion).
  It grew because exports rose 7.1% while imports rose only 2.3% — helped by
  cheaper crude oil and iron ore, whose import prices fell 9.0% and 16.7%.
  The surplus is not a target: the communiqué records it alongside the
  consumption and investment that drove most of the year's growth.</p>
</section>`;
}

// ---------------------------------------------------------------- regions
export function regions() {
  const regionBars = hbarChart({
    items: D.REGIONS.map((r, i) => ({
      label: r.name,
      value: r.value,
      color: [PALETTE.RED, PALETTE.BLUE, PALETTE.TEAL, PALETTE.GOLD][i],
    })),
    max: 75000,
    format: (v) => `¥${(v / 1000).toFixed(2)} tn`,
  });
  const rows = D.PROVINCES.map(
    (p) => `<tr><td class="num">${p.rank}</td><td>${esc(p.name)}</td><td class="num">${p.gdp.toLocaleString('en-US')}</td><td class="num">${p.share.toFixed(1)}%</td><td class="num">+${p.growth.toFixed(1)}%</td><td class="num">${p.perCapita ? '¥' + p.perCapita.toLocaleString('en-US') : '—'}</td></tr>`,
  ).join('');
  const options = D.PROVINCES.map((p) => `<option value="${p.rank}">${esc(p.name)}</option>`).join('');
  return `
${pageHead('Regions', 'Two provinces make a fifth of the economy.',
  'Guangdong and Jiangsu together produced ¥27.86 trillion in 2024 — 20.7% of national GDP. The east still leads, but the west grew fastest, at 5.2%.')}
<section>
  <h2 class="section-title">GDP by broad region</h2>
  ${regionBars}
  <p class="caption">Gross domestic product by region, billion yuan, 2024.
  The eastern region alone is bigger than the other three combined.</p>
  <h3>Major economic zones</h3>
  <ul class="zone-list">
    ${D.ECONOMIC_ZONES.map((z) => `<li><strong>${esc(z.name)}</strong> — ¥${(z.value / 1000).toFixed(2)} trillion, +${z.growth.toFixed(1)}%</li>`).join('')}
  </ul>
  ${sourceLine('National Bureau of Statistics, Statistical Communiqué 2024.')}
</section>
<section>
  <h2 class="section-title">Top 10 provinces by GDP</h2>
  <p class="lede small">Click a column heading to sort. GDP is in billion
  yuan at current prices, 2024 preliminary figures.</p>
  <div class="table-scroll">
  <table class="data-table" id="prov-table">
    <thead><tr>
      <th data-sort="rank" scope="col" class="num"># <span class="sort-hint">↕</span></th>
      <th data-sort="name" scope="col">Province <span class="sort-hint">↕</span></th>
      <th data-sort="gdp" scope="col" class="num">GDP (¥bn) <span class="sort-hint">↕</span></th>
      <th data-sort="share" scope="col" class="num">Share <span class="sort-hint">↕</span></th>
      <th data-sort="growth" scope="col" class="num">Growth <span class="sort-hint">↕</span></th>
      <th data-sort="perCapita" scope="col" class="num">GDP per person <span class="sort-hint">↕</span></th>
    </tr></thead>
    <tbody>${rows}</tbody>
  </table>
  </div>
  <p class="caption">Guangdong has led the provinces for 36 straight years.
  Tibet was smallest at ¥276.5 billion; its economy grew fastest, at 6.3%.</p>
</section>
<section>
  <h2 class="section-title">Compare two provinces</h2>
  <p class="lede small">Pick any two of the top ten and see them side by side.</p>
  <div class="compare-controls">
    <label>Province A <select id="cmp-a">${options}</select></label>
    <label>Province B <select id="cmp-b">${options.replace('value="2"', 'value="2" selected')}</select></label>
  </div>
  <div id="compare-out" class="compare-out"></div>
  ${sourceLine('National Bureau of Statistics, preliminary 2024 gross regional product; GDP per person from provincial releases.')}
</section>`;
}

// ---------------------------------------------------------------- sources
export function sources() {
  const rows = D.META.sources
    .map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.date)}</td></tr>`)
    .join('');
  return `
${pageHead('Sources & methods', 'Where every number comes from.',
  'A statistics site is only as good as its sources. This page lists them, explains the choices we made, and lets you take the figures with you.')}
<section>
  <h2 class="section-title">Sources</h2>
  <table class="data-table">
    <thead><tr><th scope="col">Release</th><th scope="col">Date</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="lede small">Provincial GDP per person is computed by the provincial
  releases from their own GDP and mid-year population; where a province did
  not publish it, the table shows "—" rather than a guess.</p>
</section>
<section>
  <h2 class="section-title">Methods and notes</h2>
  <ul class="notes">
    <li><strong>Reference year.</strong> Unless a figure says otherwise, every number on this site is for 2024, the latest full year in the February 2025 communiqué.</li>
    <li><strong>Preliminary vs final.</strong> The communiqué's GDP of ¥134,908.4 billion is a preliminary estimate. The NBS final verification (December 2025) revised 2024 GDP to ¥134,806.6 billion. We keep the preliminary figure so every page agrees, and note the revision here.</li>
    <li><strong>Growth rates</strong> are year on year at constant prices, unless marked nominal. Shares are at current prices.</li>
    <li><strong>Population</strong> is the mainland total at year-end, excluding Hong Kong, Macao and Taiwan and excluding Chinese nationals abroad, as the communiqué defines it.</li>
    <li><strong>GDP series.</strong> The 2015–2024 trend uses the NBS revised series on the 5th National Economic Census basis (2015: ¥70.25 trillion).</li>
    <li><strong>Currency.</strong> US-dollar conversions use the 2024 average rate of ¥7.1217 to US$1.</li>
    <li><strong>What we left out.</strong> Figures that only appear in later or partial releases — such as 2025 data — are not used, so the site stays one consistent year.</li>
  </ul>
</section>
<section>
  <h2 class="section-title">Take the data</h2>
  <p class="lede small">Download every headline figure on this site as a CSV
  file, ready for a spreadsheet. The file is generated in your browser from
  the same data the pages show — nothing is fetched.</p>
  <p><button type="button" class="btn" id="download-csv">Download all figures (CSV)</button></p>
  <p class="caption" id="csv-note"></p>
</section>
<section>
  <h2 class="section-title">About this site</h2>
  <p class="lede small">China in Numbers is an independent explainer built
  from public official releases. It is not affiliated with the National
  Bureau of Statistics or any government body, and it copies no other site's
  design, text or images. Charts are drawn from the data on this page; the
  design, wording and layout are original.</p>
</section>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

function fmt(v) {
  return Number(v).toLocaleString('en-US');
}
