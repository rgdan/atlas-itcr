import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = async name => JSON.parse(await readFile(new URL(`../data/${name}.json`, import.meta.url)));

test('English content covers every student body and degree', async () => {
  const [content, translated, entries, careers, history] = await Promise.all(['contenido','me-en','asociaciones','careers-en','history'].map(read));
  for (const organ of content.organos) {
    assert.equal(translated[organ.id]?.[2].length, organ.poderes.length);
  }
  for (const entry of entries) assert.ok(careers[entry.carrera], entry.carrera);
  assert.equal(history.length, 6);
  assert.ok(history.every(item => item.es.length === 2 && item.en.length === 2));
});
