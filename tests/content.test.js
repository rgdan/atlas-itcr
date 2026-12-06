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

test('institutional tree has valid bilingual nodes, sources and no cycles', async () => {
  const data = await read('tec');
  const nodes = new Map(data.nodes.map(node => [node.id, node]));
  const sources = new Set(data.meta.sources.map(source => source.id));
  assert.equal(nodes.size, data.nodes.length);
  for (const node of data.nodes) {
    assert.ok(node.name.es && node.name.en);
    assert.ok(node.sourceIds.length && node.sourceIds.every(id => sources.has(id)));
    const seen = new Set([node.id]);
    let parent = node.parentId;
    while (parent) {
      assert.ok(nodes.has(parent), `Missing parent ${parent}`);
      assert.ok(!seen.has(parent), `Cycle at ${parent}`);
      seen.add(parent);
      parent = nodes.get(parent).parentId;
    }
  }
});
