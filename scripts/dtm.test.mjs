import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
const folder = new URL('../src/dtm/tips/', import.meta.url);
test('DTM tip records have unique ids and valid required fields', () => {
  const files = readdirSync(folder).filter(file => file.endsWith('.json'));
  assert.ok(files.length > 0);
  const ids = new Set();
  for (const file of files) {
    const tip = JSON.parse(readFileSync(new URL(file, folder),'utf8'));
    assert.equal(file, tip.id + '.json');
    assert.match(tip.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(tip.id));
    ids.add(tip.id);
    assert.ok(['Logic Pro','Nexus 5'].includes(tip.product));
    assert.match(tip.date, /^\d{4}-\d{2}-\d{2}$/);
    for (const name of ['title','summary','example','note']) assert.ok(typeof tip[name] === 'string' && tip[name].trim(), name);
    for (const name of ['tags','steps']) assert.ok(Array.isArray(tip[name]) && tip[name].length && tip[name].every(s => typeof s === 'string' && s.trim()), name);
    assert.ok(['support.apple.com','refx.com'].includes(new URL(tip.source).hostname));
  }
});
