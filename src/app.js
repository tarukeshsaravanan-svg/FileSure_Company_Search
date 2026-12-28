import { parseCSV, search, suggest } from './search.js';
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const date = s => new Date(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const money = n => '₹' + (n >= 1e7 ? +(n / 1e7).toFixed(2) + ' crore' : +(n / 1e5).toFixed(2) + ' lakh');
let all = [], shown = 25, sameName = {};

// A company number packs several facts; show each part with its meaning.
function parts(n) {
  const m = n.match(/^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/);
  if (!m) return `<span><b>${esc(n)}</b><small>Company number</small></span>`;
  const [, l, ind, st, yr, type, serial] = m;
  const kind = { PTC: 'Private company', PLC: 'Public company', OPC: 'One person company' }[type] || 'Company type';
  return [[l, l === 'L' ? 'Listed' : 'Unlisted'], [ind, 'Industry code'], [st, 'State'], [yr, 'Year'], [type, kind], [serial, 'Registration']]
    .map(([v, label]) => `<span><b>${v}</b><small>${label}</small></span>`).join('');
}
function card({ c, why }) {
  const twins = sameName[c.name];
  return `<li class="${esc(c.status.split(' ')[0])}"><div class="top"><h2>${esc(c.name)}</h2><span class="status ${esc(c.status)}">${esc(c.status)}</span></div>
  ${c.old_name ? `<p class="mute">Formerly ${esc(c.old_name)}</p>` : ''}
  ${why ? `<p class="why">${why}</p>` : ''}
  <dl><div><dt>State</dt><dd>${esc(c.state)}</dd></div><div><dt>Incorporated</dt><dd>${date(c.incorporated)}</dd></div><div><dt>Paid-up capital</dt><dd>${money(+c.paid_up_capital_inr)}</dd></div></dl>
  <button class="num" data-copy="${esc(c.company_number)}" title="Copy company number" aria-label="Copy company number ${esc(c.company_number)}">${parts(c.company_number)}</button>
  <p class="mute">Select the number to copy it.</p>
  ${twins > 1 ? `<p class="mute">${twins} companies have this exact name. Check the number before relying on it.</p>` : ''}</li>`;
}
function render() {
  const q = $('q').value, state = $('state').value, status = $('status').value;
  const found = search(all, q);
  const hits = found.filter(({ c }) => (!state || c.state === state) && (!status || c.status === status));
  $('count').textContent = `${hits.length} ${hits.length === 1 ? 'company' : 'companies'}${q.trim() ? ' found' : ''}`;
  $('list').innerHTML = hits.slice(0, shown).map(card).join('');
  $('more').hidden = hits.length <= shown;
  let help = '';
  if (!hits.length && found.length) help = `<p>${found.length} ${found.length === 1 ? 'match is' : 'matches are'} hidden by your filters.</p><button class="link" data-nofilter>Remove filters</button>`;
  else if (!hits.length && !/[a-z0-9]/i.test(q.replace(/\b(private|pvt|limited|ltd|llp|opc)\b/gi, ''))) help = '<p>Type a distinctive part of the name. Words such as “Private Limited” and symbols alone cannot narrow the list.</p>';
  else if (!hits.length) {
    const s = suggest(all, q);
    help = `<p>No company matches “${esc(q.slice(0, 60))}${q.length > 60 ? '…' : ''}”. Try one distinctive word, a former name, or the full company number.</p>` +
      s.map(n => `<button class="link" data-q="${esc(n)}">${esc(n)}</button>`).join('');
  }
  $('help').innerHTML = help;
  const p = new URLSearchParams(Object.entries({ q, state, status }).filter(e => e[1]));
  history.replaceState(null, '', p.size ? '?' + p : location.pathname);
}
const update = () => { shown = 25; render(); };
$('q').oninput = $('state').onchange = $('status').onchange = update;
$('reset').onclick = () => { $('q').value = $('state').value = $('status').value = ''; update(); $('q').focus(); };
$('more').onclick = () => { shown += 25; render(); };
document.querySelector('main').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.copy) navigator.clipboard?.writeText(b.dataset.copy).then(() => b.nextElementSibling.textContent = 'Company number copied.', () => {});
  if (b.dataset.q) { $('q').value = b.dataset.q; update(); }
  if ('nofilter' in b.dataset) { $('state').value = $('status').value = ''; update(); }
});
async function load() {
  try {
    all = parseCSV(document.getElementById('data').textContent);
    for (const c of all) sameName[c.name] = (sameName[c.name] || 0) + 1;
    const params = new URLSearchParams(location.search);
    for (const [id, key, label] of [['state', 'state', 'All states'], ['status', 'status', 'All statuses']]) {
      $(id).innerHTML = `<option value="">${label}</option>` + [...new Set(all.map(c => c[key]))].sort().map(v => `<option>${esc(v)}</option>`).join('');
      $(id).value = params.get(id) || '';
      if ($(id).selectedIndex < 0) $(id).value = '';
    }
    $('q').value = (params.get('q') || $('q').value).slice(0, 120);
    render();
  } catch {
    $('count').textContent = 'The company list did not load. Reload the page.';
  }
}
load();
