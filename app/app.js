// CartMath front end: renders the checked deals from data.js, wires the
// search/filter/sort controls, builds the same-product comparison, and keeps
// a shortlist with running totals. State can be preset from the URL query
// (q, cat, store, min, sort, verdict, shortlist) so a view can be linked.

import { CHECKED_AT, DEALS, SOURCES } from './data.js';

const VERDICT_LABEL = { low: 'New low', strong: 'Strong', routine: 'Routine' };
const VERDICT_WEIGHT = { low: 30, strong: 18, routine: 4 };

const money = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: n % 1 ? 2 : 0 });

function enrich(deal) {
  const saving = deal.usual - deal.sale;
  const pct = Math.round((saving / deal.usual) * 100);
  const score = Math.min(100, Math.round(pct * 0.9 + VERDICT_WEIGHT[deal.verdict] + Math.min(15, saving / 40)));
  return { ...deal, saving, pct, score };
}

const ALL = DEALS.map(enrich);
const byId = new Map(ALL.map((d) => [d.id, d]));

const state = { q: '', category: 'all', store: 'all', minDisc: 0, sort: 'score', verdict: 'all', shortlist: new Set() };

const els = {
  q: document.getElementById('q'),
  category: document.getElementById('category'),
  store: document.getElementById('store'),
  mindisc: document.getElementById('mindisc'),
  sort: document.getElementById('sort'),
  grid: document.getElementById('grid'),
  empty: document.getElementById('empty'),
  resultLine: document.getElementById('result-line'),
  compareGrid: document.getElementById('compare-grid'),
  shortlistList: document.getElementById('shortlist-list'),
  shortlistEmpty: document.getElementById('shortlist-empty'),
  shortlistTotal: document.getElementById('shortlist-total'),
  shortlistCount: document.getElementById('shortlist-count'),
};

function fillSelect(select, values, allLabel) {
  select.innerHTML = '';
  const all = document.createElement('option');
  all.value = 'all';
  all.textContent = allLabel;
  select.appendChild(all);
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

function visibleDeals() {
  const q = state.q.trim().toLowerCase();
  const rows = ALL.filter((d) => {
    if (state.category !== 'all' && d.category !== state.category) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (state.verdict !== 'all' && d.verdict !== state.verdict) return false;
    if (d.pct < state.minDisc) return false;
    if (q && !`${d.product} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const sorters = {
    score: (a, b) => b.score - a.score || b.pct - a.pct,
    pct: (a, b) => b.pct - a.pct || b.saving - a.saving,
    saving: (a, b) => b.saving - a.saving || b.pct - a.pct,
    price: (a, b) => a.sale - b.sale,
  };
  return rows.sort(sorters[state.sort]);
}

function cardHtml(d) {
  const src = SOURCES[d.source];
  const inList = state.shortlist.has(d.id);
  return `
  <article class="card" data-id="${d.id}">
    <div class="card-top">
      <h3>${d.product}</h3>
      <span class="off-badge">${d.pct}% off</span>
    </div>
    <p class="meta">${d.store} · ${d.category} · deal score ${d.score}/100</p>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual">${money(d.usual)}</span>
      <span class="saving">save ${money(d.saving)}</span>
    </div>
    <div class="signal">
      <span class="pill pill-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>
      <p class="evidence">${d.evidence}</p>
    </div>
    ${d.note ? `<p class="note">${d.note}</p>` : ''}
    <p class="checked">Price checked ${CHECKED_AT} · source: <a href="${src.url}" rel="noopener">${src.name}</a></p>
    <div class="card-actions">
      <a class="btn btn-store" href="${d.url}" rel="noopener">View at ${d.store}</a>
      <button type="button" class="btn btn-short" data-shortlist="${d.id}" aria-pressed="${inList}">${inList ? 'Shortlisted ✓' : 'Shortlist'}</button>
    </div>
  </article>`;
}

function renderCompare() {
  const groups = new Map();
  for (const d of ALL) {
    if (!d.group) continue;
    if (!groups.has(d.group)) groups.set(d.group, []);
    groups.get(d.group).push(d);
  }
  els.compareGrid.innerHTML = [...groups.values()]
    .filter((rows) => rows.length > 1)
    .map((rows) => {
      const sorted = [...rows].sort((a, b) => a.sale - b.sale);
      const title = sorted[0].product.replace(/, from$/, '');
      const lines = sorted
        .map(
          (d, i) =>
            `<div class="compare-row"><span>${d.store}${i === 0 ? ' <span class="win">lowest</span>' : ''}</span><span>${money(d.sale)} <span class="usual">${money(d.usual)}</span> · ${d.pct}% off</span></div>`,
        )
        .join('');
      return `<div class="compare-card"><h3>${title}</h3>${lines}</div>`;
    })
    .join('');
}

function renderShortlist() {
  const rows = [...state.shortlist].map((id) => byId.get(id)).filter(Boolean);
  els.shortlistCount.textContent = rows.length ? `(${rows.length})` : '';
  els.shortlistEmpty.hidden = rows.length > 0;
  els.shortlistList.innerHTML = rows
    .map(
      (d) =>
        `<li><span>${d.product} — ${d.store}</span><span>${money(d.sale)} · save ${money(d.saving)} <button type="button" class="chip" data-remove="${d.id}" aria-label="Remove ${d.product} from shortlist">Remove</button></span></li>`,
    )
    .join('');
  if (rows.length) {
    const total = rows.reduce((sum, d) => sum + d.sale, 0);
    const saved = rows.reduce((sum, d) => sum + d.saving, 0);
    els.shortlistTotal.hidden = false;
    els.shortlistTotal.textContent = `Shortlist total ${money(total)} · you save ${money(saved)} against usual prices`;
  } else {
    els.shortlistTotal.hidden = true;
  }
}

function filterSummary() {
  const parts = [];
  if (state.q.trim()) parts.push(`“${state.q.trim()}”`);
  if (state.category !== 'all') parts.push(state.category);
  if (state.store !== 'all') parts.push(state.store);
  if (state.verdict !== 'all') parts.push(VERDICT_LABEL[state.verdict]);
  if (state.minDisc > 0) parts.push(`${state.minDisc}%+ off`);
  return parts.length ? ` · filters: ${parts.join(', ')}` : '';
}

function render() {
  const rows = visibleDeals();
  els.grid.innerHTML = rows.map(cardHtml).join('');
  els.empty.hidden = rows.length > 0;
  els.resultLine.textContent = `Showing ${rows.length} of ${ALL.length} checked deals · prices read ${CHECKED_AT}${filterSummary()}`;
  renderShortlist();
}

function applyQuery() {
  const params = new URLSearchParams(location.search);
  if (params.get('q')) state.q = params.get('q');
  if (params.get('cat')) state.category = params.get('cat');
  if (params.get('store')) state.store = params.get('store');
  if (params.get('min')) state.minDisc = Number(params.get('min')) || 0;
  if (params.get('sort')) state.sort = params.get('sort');
  if (params.get('verdict')) state.verdict = params.get('verdict');
  if (params.get('shortlist')) {
    for (const id of params.get('shortlist').split(',')) if (byId.has(id)) state.shortlist.add(id);
  }
  els.q.value = state.q;
  els.category.value = state.category;
  els.store.value = state.store;
  els.mindisc.value = String(state.minDisc);
  els.sort.value = state.sort;
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('is-on', chip.dataset.verdict === state.verdict);
  });
  if (params.get('view') === 'shortlist') {
    requestAnimationFrame(() => document.getElementById('shortlist').scrollIntoView());
  }
}

function initStats() {
  document.getElementById('checked-at').textContent = CHECKED_AT;
  document.getElementById('stat-deals').textContent = String(ALL.length);
  document.getElementById('stat-stores').textContent = String(new Set(ALL.map((d) => d.store)).size);
  const avg = Math.round(ALL.reduce((sum, d) => sum + d.pct, 0) / ALL.length);
  document.getElementById('stat-avg').textContent = `${avg}%`;
  const max = Math.max(...ALL.map((d) => d.saving));
  document.getElementById('stat-max').textContent = money(max);
}

fillSelect(els.category, [...new Set(ALL.map((d) => d.category))].sort(), 'All categories');
fillSelect(els.store, [...new Set(ALL.map((d) => d.store))].sort(), 'All stores');
initStats();
renderCompare();
applyQuery();
render();

els.q.addEventListener('input', () => { state.q = els.q.value; render(); });
els.category.addEventListener('change', () => { state.category = els.category.value; render(); });
els.store.addEventListener('change', () => { state.store = els.store.value; render(); });
els.mindisc.addEventListener('change', () => { state.minDisc = Number(els.mindisc.value); render(); });
els.sort.addEventListener('change', () => { state.sort = els.sort.value; render(); });

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    state.verdict = chip.dataset.verdict;
    document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('is-on', c === chip));
    render();
  });
});

els.grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-shortlist]');
  if (!button) return;
  const id = button.dataset.shortlist;
  if (state.shortlist.has(id)) state.shortlist.delete(id);
  else state.shortlist.add(id);
  render();
});

els.shortlistList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  state.shortlist.delete(button.dataset.remove);
  render();
});
