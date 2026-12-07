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
  assert.ok(history.every(item => item.dateLabel?.es && item.dateLabel?.en));
});

test('institutional tree has valid bilingual nodes, sources and no cycles', async () => {
  const data = await read('tec');
  const evidence = JSON.parse(await readFile(new URL('../docs/tec-evidence.json', import.meta.url)));
  const nodes = new Map(data.nodes.map(node => [node.id, node]));
  const sources = new Set(evidence.sources.map(source => source.id));
  assert.equal(nodes.size, data.nodes.length);
  for (const node of data.nodes) {
    assert.ok(node.name.es && node.name.en);
    assert.ok(node.role?.es && node.role?.en, `Missing role for ${node.id}`);
    if (node.website) {
      const website = new URL(node.website);
      assert.equal(website.protocol, 'https:');
      assert.ok(website.hostname === 'tec.ac.cr' || website.hostname.endsWith('.tec.ac.cr'), node.id);
      assert.ok(!website.pathname.includes('reglamento'), node.id);
    }
    const roleSource = new URL(evidence.nodes[node.id].roleSource);
    assert.equal(roleSource.protocol, 'https:');
    assert.ok(roleSource.hostname === 'tec.ac.cr' || roleSource.hostname.endsWith('.tec.ac.cr'), node.id);
    assert.ok(evidence.nodes[node.id].sourceIds.length && evidence.nodes[node.id].sourceIds.every(id => sources.has(id)));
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

test('institutional abbreviations have official evidence and identify the correct bodies', async () => {
  const { nodes } = await read('tec');
  const evidence = JSON.parse(await readFile(new URL('../docs/tec-evidence.json', import.meta.url)));
  for (const node of nodes) {
    if (!node.short) {
      assert.ok(!evidence.nodes[node.id].shortSource, node.id);
      continue;
    }
    assert.ok(node.short.trim(), node.id);
    const source = new URL(evidence.nodes[node.id].shortSource);
    assert.equal(source.protocol, 'https:');
    assert.ok(source.hostname === 'tec.ac.cr' || source.hostname.endsWith('.tec.ac.cr'), node.id);
  }
  const byId = Object.fromEntries(nodes.map(node => [node.id, node]));
  assert.equal(byId['orientacion-psicologia'].short, 'DOP');
  assert.equal(byId['clinica-salud'].short, 'CAIS');
  assert.equal(byId['consejo-investigacion-extension'].short, 'CIE');
  assert.notEqual(byId['consejo-vie'].short, 'CIE');
  assert.notEqual(byId['asamblea-institucional'].short, 'AIR');
});
