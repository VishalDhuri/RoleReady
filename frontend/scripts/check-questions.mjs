// Usage: npm run check:questions
// Validates every file in src/data/questions and lists roles that still have none.
import { readdirSync, readFileSync } from 'node:fs';
import { CATEGORIES } from '../src/data/categories.js';

const dir = new URL('../src/data/questions/', import.meta.url);
const roles = CATEGORIES.flatMap(([, list]) => list.split(','));
const FIELDS = ['q', 'a', 'tip', 'keywords', 'difficulty'];
const MIN = 15;
const done = new Set();
let problems = 0;

for (const f of readdirSync(dir).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
  if (!roles.includes(d.role)) { console.log(`✗ ${f}: unknown role "${d.role}"`); problems++; continue; }
  done.add(d.role);
  for (const s of ['1', '2', '3']) {
    const qs = d.sets?.[s] || [];
    if (!qs.length) { console.log(`- ${d.role}: set ${s} is empty`); continue; }
    if (qs.length < MIN) console.log(`! ${d.role}: set ${s} has ${qs.length} questions (target ${MIN}+)`);
    qs.forEach((q, i) => FIELDS.filter((k) => !q[k]).forEach((k) => { console.log(`✗ ${d.role} set ${s} Q${i + 1}: missing "${k}"`); problems++; }));
  }
}
const missing = roles.filter((r) => !done.has(r));
console.log(`\n${done.size}/${roles.length} roles have a question file. Still missing:`);
missing.forEach((r) => console.log('  ' + r));
process.exit(problems ? 1 : 0);
