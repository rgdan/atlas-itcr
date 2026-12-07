import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { flowLayout } from "../assets/js/diagram.js";

test("all student relationships fit their canvas with stable connector endpoints", async () => {
  const content = JSON.parse(
    await readFile(new URL("../data/contenido.json", import.meta.url)),
  );
  for (const view of content.mapa) {
    for (const group of view.grupos) {
      const layout = flowLayout(group.destinos.length);
      assert.equal(layout.targets.length, group.destinos.length);
      assert.ok(layout.source.x >= 0 && layout.source.x + 240 <= layout.width);
      for (const [index, target] of layout.targets.entries()) {
        assert.ok(target.x >= 0 && target.x + 180 <= layout.width);
        assert.ok(target.y + 96 <= layout.height);
        assert.ok(target.path.endsWith(`H${target.x + 90}V${target.y}`));
        if (index) assert.ok(target.x >= layout.targets[index - 1].x + 180);
      }
    }
  }
  for (const count of [0, -1, 1.5, NaN]) assert.throws(() => flowLayout(count));
});

test("compact relationship diagrams stack every target inside a phone canvas", () => {
  for (const count of [1, 3, 4, 26]) {
    const layout = flowLayout(count, 3, 120, true);
    assert.equal(layout.width, 320);
    assert.ok(layout.source.x >= 0 && layout.source.x + 240 <= 320);
    for (const [index, node] of layout.targets.entries()) {
      assert.ok(node.x >= 0 && node.x + 180 <= 320);
      assert.ok(node.y + 120 <= layout.height);
      if (index) assert.ok(node.y >= layout.targets[index - 1].y + 120);
    }
  }
});

test("side arrows have a full approach and terminate at the node border", () => {
  for (const compact of [false, true]) {
    const layout = flowLayout(7, 3, 120, compact);
    for (const target of layout.targets) {
      assert.ok(
        target.path.endsWith(`H${target.x - 24}V${target.y + 60}H${target.x}`),
      );
    }
  }
});
