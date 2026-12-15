import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBibtex, publicationFromBib } from '../src/lib/bibtex.mjs';

test('parses verified paper records', () => {
  const bib = readFileSync(new URL('../src/data/publications.bib', import.meta.url), 'utf8');
  const records = parseBibtex(bib);
  assert.equal(records.length, 5);
  assert.equal(records.find(r => r.id === 'lim2026quaternion').title,
    'Quaternion-Kähler geometry of time reversal symmetric crystals');
  const qk = publicationFromBib(records.find(r => r.id === 'lim2026quaternion'));
  assert.equal(qk.authors[0], 'Hyeongmuk Lim');
  assert.equal(qk.arxivUrl, 'https://arxiv.org/abs/2608.03178');
  assert.equal(publicationFromBib(records.find(r => r.id === 'lim2026periodic')).arxivUrl,
    'https://arxiv.org/abs/2612.21554');
});
test('keeps nested braces and quoted strings intact', () => {
  const p = parseBibtex('@article{key,title={A {Hopf} insulator}, author="Ada Lovelace and Emmy Noether",year=2026}');
  assert.equal(p[0].title, 'A Hopf insulator');
  assert.equal(publicationFromBib(p[0]).authors.length, 2);
});
test('reads publication months in BibTeX month forms', () => {
  const p = parseBibtex('@article{a,title={A},year=2023,month=sep}@article{b,title={B},year=2024,month={January}}@article{c,title={C},year=2024,month={10}}@article{d,title={D},year=2025}')
    .map(e => publicationFromBib(e));
  assert.deepEqual(p.map(x => x.month), [9, 1, 10, 0]);
  assert.deepEqual(p.map(x => x.monthLabel), ['Sep', 'Jan', 'Oct', '']);
});
