// Pure search logic: no page code here, so it can be tested with Node.
export function parseCSV(text) {
  const rows = []; let row = [], cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '') + '\n';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i+1] === '"') { cell += c; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); if (row.some(Boolean)) rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  const head = rows.shift();
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}
const clean = s => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
// Legal endings appear on almost every company, so they are ignored when matching.
const core = s => clean(s).replace(/\b(private|pvt|limited|ltd|llp|opc)\b/g, ' ').replace(/\s+/g, ' ').trim();

// Edit distance where swapping two neighbouring letters counts as one mistake.
export function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
  }
  return d[a.length][b.length];
}
function nameScore(q, full, name) {
  if (!name || !q) return 0;
  const n = core(name);
  if (clean(name) === full) return 101;
  if (n === q) return 100;
  if (n.startsWith(q)) return 85;
  const words = n.split(' '), tokens = q.split(' ');
  if (tokens.every(t => words.some(w => w.startsWith(t)))) return 75;
  const joined = n.replace(/ /g, ''), qj = q.replace(/ /g, '');
  if (qj.length >= 3 && joined.includes(qj)) return 70;
  let total = 0;
  for (const t of tokens) {
    const allowed = t.length <= 3 ? 0 : t.length <= 6 ? 1 : 2;
    const best = Math.min(...words.map(w => w.startsWith(t) ? 0 : Math.min(distance(t, w), distance(t, w.slice(0, t.length)))));
    if (best > allowed) { total = -1; break; }
    total += best;
  }
  if (total >= 0) return Math.max(40, 65 - total * 5);
  return qj.length >= 6 && distance(qj, joined) <= 2 ? 40 : 0;
}
export function search(companies, query) {
  const full = clean(query.slice(0, 120)), q = core(full), num = full.replace(/ /g, '').toUpperCase();
  if (!query.trim()) return companies.map(c => ({ c, score: 0, why: '' })).sort((a, b) => a.c.name.localeCompare(b.c.name));
  if (!q && num.length < 5) return [];
  const out = [];
  const typed = query.trim().toLowerCase();
  for (const c of companies) {
    let score = nameScore(q, full, c.name), why = '';
    if (c.name.toLowerCase() === typed) score = 102; // brackets matter: (India) and India are different companies
    const old = nameScore(q, full, c.old_name) - 3;
    if (old > score) { score = old; why = 'Matched former name'; }
    if (num.length >= 5 && /\d/.test(num)) {
      const id = c.company_number.toUpperCase();
      const s = id === num ? 110 : id.includes(num) ? 90 : num.length >= 18 && distance(num, id) <= 2 ? 60 : 0;
      if (s > score) { score = s; why = s === 60 ? 'Close to the number you typed' : 'Matched company number'; }
    }
    if (score > 0) out.push({ c, score, why });
  }
  return out.sort((a, b) => b.score - a.score || (b.c.status === 'Active') - (a.c.status === 'Active') || a.c.name.localeCompare(b.c.name));
}
// "Did you mean": names sharing the most letter pairs with the query.
export function suggest(companies, query) {
  const pairs = s => new Set([...core(s.slice(0, 120)).replace(/ /g, '')].map((ch, i, a) => ch + (a[i+1] ?? '')).filter(p => p.length === 2));
  const q = pairs(query), seen = new Map();
  for (const c of companies) {
    const p = pairs(c.name), hit = [...q].filter(x => p.has(x)).length;
    const s = 2 * hit / (q.size + p.size || 1);
    if (s > 0.35) seen.set(c.name, s);
  }
  return [...seen].sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
}
