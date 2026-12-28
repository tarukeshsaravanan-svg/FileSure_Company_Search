import fs from 'fs'; import assert from 'assert';
import { parseCSV, search, suggest } from './src/search.js';
const all = parseCSV(fs.readFileSync('companies.csv', 'utf8'));
const top = q => search(all, q)[0]?.c;
let checks = 0, fails = [];
for (const c of all) {
  if (top(c.company_number) !== c) fails.push('number ' + c.company_number);
  if (top(c.name)?.name !== c.name /* must be the exact spelling */) fails.push('name ' + c.name);
  if (c.old_name && !search(all, c.old_name).slice(0, 10).some(r => r.c === c)) fails.push('old ' + c.old_name);
  // typo: swap two letters in the first word
  const typo = c.name[0] + c.name[2] + c.name[1] + c.name.slice(3);
  if (!search(all, typo).some(r => r.c.name === c.name)) fails.push('typo ' + typo);
  checks += 3 + !!c.old_name;
}
assert.equal(search(all, 'zzzzqqqq').length, 0);
assert.equal(search(all, 'x'.repeat(5000)).length, 0);
assert.equal(search(all, 'private limited').length, 0);
assert.equal(search(all, '!!!').length, 0);
assert.equal(search(all, '').length, 600);
console.log(checks, 'checks,', fails.length, 'failures', fails.slice(0, 8));
console.log(['manthan logistcs','Manthn','blue peak','Harbourly Electricals','!!!','private limited'].map(q => [q, search(all,q).length, top(q)?.name]));
console.log(suggest(all, 'manthen lojistik'));
