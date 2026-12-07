import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { governmentLayout } from "../assets/js/government.js";

test("institutional governance is one connected chart with unique bodies and preserved edge types", async () => {
  const data = JSON.parse(
    await readFile(new URL("../data/tec.json", import.meta.url)),
  );
  const view = data.mapa.find((view) => view.id === "gobierno");
  const groups = view.grupos.map((group) => ({
    source: group.origen,
    targets: group.destinos,
    action: group.accion,
    kind: group.tipo,
  }));
  const layout = governmentLayout(groups);
  assert.equal(layout.nodes.length, 6);
  assert.equal(new Set(layout.nodes.map((node) => node.id)).size, 6);
  assert.equal(layout.edges.length, 5);
  assert.deepEqual(
    layout.edges.map((edge) => [edge.source, edge.target, edge.kind]),
    groups.flatMap((group) =>
      group.targets.map((id) => [group.source, id, group.kind]),
    ),
  );
  for (const node of layout.nodes) {
    assert.ok(node.x >= 0 && node.x + node.width <= layout.width);
    assert.ok(node.y >= 0 && node.y + node.height <= layout.height);
  }
  for (const [index, node] of layout.nodes.entries())
    for (const other of layout.nodes.slice(index + 1))
      assert.ok(
        node.x + node.width <= other.x ||
          other.x + other.width <= node.x ||
          node.y + node.height <= other.y ||
          other.y + other.height <= node.y,
      );
});

test("compact governance keeps all six bodies inside a phone canvas without edges crossing other bodies", async () => {
  const data = JSON.parse(
    await readFile(new URL("../data/tec.json", import.meta.url)),
  );
  const groups = data.mapa
    .find((view) => view.id === "gobierno")
    .grupos.map((group) => ({
      source: group.origen,
      targets: group.destinos,
      action: group.accion,
      kind: group.tipo,
    }));
  const layout = governmentLayout(groups, true);
  assert.equal(layout.nodes.length, 6);
  assert.equal(layout.width, 320);
  for (const node of layout.nodes) {
    assert.ok(node.x >= 0 && node.x + node.width <= 320);
    assert.ok(node.y + node.height <= layout.height);
  }
  for (const edge of layout.edges) {
    const target = layout.nodes.find((node) => node.id === edge.target);
    assert.ok(
      edge.path.endsWith(
        edge.source === layout.nodes[0].id
          ? `V${target.y}`
          : `H${edge.kind === "independence" ? target.x + target.width : target.x}`,
      ),
      `Arrow must meet ${target.id}'s border`,
    );
    const commands = [...edge.path.matchAll(/([MVH])([\d.]+)(?: ([\d.]+))?/g)];
    let x = 0,
      y = 0;
    for (const [, command, a, b] of commands) {
      const nextX = command === "V" ? x : Number(a);
      const nextY =
        command === "M" ? Number(b) : command === "V" ? Number(a) : y;
      if (command !== "M")
        for (const node of layout.nodes.filter(
          (node) => node.id !== edge.source && node.id !== edge.target,
        )) {
          assert.ok(
            !(
              x === nextX &&
              x > node.x &&
              x < node.x + node.width &&
              Math.max(y, nextY) > node.y &&
              Math.min(y, nextY) < node.y + node.height
            ),
            `${edge.target} vertical edge crosses ${node.id}`,
          );
          assert.ok(
            !(
              y === nextY &&
              y > node.y &&
              y < node.y + node.height &&
              Math.max(x, nextX) > node.x &&
              Math.min(x, nextX) < node.x + node.width
            ),
            `${edge.target} horizontal edge crosses ${node.id}`,
          );
        }
      x = nextX;
      y = nextY;
    }
  }
});
