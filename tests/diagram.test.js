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
        assert.ok(target.path.endsWith(`H${target.x + 90}V${target.y - 8}`));
        if (index) assert.ok(target.x >= layout.targets[index - 1].x + 180);
      }
    }
  }
  for (const count of [0, -1, 1.5, NaN]) assert.throws(() => flowLayout(count));
});
