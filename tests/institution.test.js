import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { flowLayout } from "../assets/js/diagram.js";
const data = JSON.parse(
  await readFile(new URL("../data/tec.json", import.meta.url)),
);
const source = JSON.parse(
  await readFile(new URL("../data/tec-chart.json", import.meta.url)),
);
const evidence = JSON.parse(
  await readFile(new URL("../docs/tec-evidence.json", import.meta.url)),
);

test("every label in the institutional chart is represented by a native diagram node", () => {
  const ids = new Set(data.nodes.map((node) => node.id));
  const labels = data.nodes.flatMap((node) => evidence.nodes[node.id].sourceLabels || []);
  assert.equal(new Set(labels).size, labels.length);
  assert.deepEqual(
    new Set(labels),
    new Set(source.labels.map((label) => label.id)),
  );
  const represented = new Set();
  for (const view of data.mapa)
    for (const group of view.grupos) {
      assert.ok(group.accion.es && group.accion.en);
      assert.ok(
        [
          "reporting",
          "coordination",
          "advisory",
          "independence",
          "structure",
        ].includes(group.tipo),
      );
      assert.ok(ids.has(group.origen));
      assert.ok(group.destinos.length > 0);
      represented.add(group.origen);
      for (const id of group.destinos) {
        assert.ok(ids.has(id) && id !== group.origen);
        represented.add(id);
      }
    }
  assert.deepEqual(represented, ids);
  assert.equal(data.nodes.filter((node) => node.kind === "school").length, 26);
});

test("school and office grid connectors never pass through another node", () => {
  for (const view of data.mapa)
    for (const group of view.grupos) {
      const layout = flowLayout(
        group.destinos.length,
        Math.min(4, group.destinos.length),
        120,
      );
      const boxes = layout.targets.map((target) => ({
        x: target.x,
        y: target.y,
        width: 180,
        height: 120,
      }));
      for (const target of layout.targets) {
        assert.ok(target.x >= 0 && target.x + 180 <= layout.width);
        assert.ok(target.y + 120 <= layout.height);
        const commands = [
          ...target.path.matchAll(/([MVH])(-?[\d.]+)(?: (-?[\d.]+))?/g),
        ];
        let x = 0,
          y = 0;
        for (const [, command, a, b] of commands) {
          const nx = command === "V" ? x : Number(a);
          const ny =
            command === "H" ? y : command === "V" ? Number(a) : Number(b);
          if (command !== "M")
            for (const box of boxes) {
              const crosses =
                x === nx
                  ? x > box.x &&
                    x < box.x + box.width &&
                    Math.max(y, ny) > box.y &&
                    Math.min(y, ny) < box.y + box.height
                  : y > box.y &&
                    y < box.y + box.height &&
                    Math.max(x, nx) > box.x &&
                    Math.min(x, nx) < box.x + box.width;
              assert.equal(
                crosses,
                false,
                `${view.id}: connector crosses a node`,
              );
            }
          x = nx;
          y = ny;
        }
      }
    }
});
