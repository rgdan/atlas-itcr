import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("the complete PDF chart and every searchable region are shipped", async () => {
  const chart = JSON.parse(
    await readFile(new URL("../data/tec-chart.json", import.meta.url)),
  );
  const svg = await readFile(
    new URL("../public/diagrams/tec-2025.svg", import.meta.url),
    "utf8",
  );
  const pdf = await readFile(
    new URL("../public/diagrams/tec-2025.pdf", import.meta.url),
  );
  assert.equal(pdf.subarray(0, 4).toString(), "%PDF");
  assert.match(svg, /<svg/);
  assert.ok(svg.includes(`viewBox="0 0 ${chart.width} ${chart.height}"`));
  assert.equal(
    new Set(chart.labels.map((label) => label.id)).size,
    chart.labels.length,
  );
  for (const item of chart.labels) {
    assert.ok(item.label && item.english && item.width > 0 && item.height > 0);
    assert.ok(item.x >= 0 && item.y >= 0);
    assert.ok(item.x + item.width <= chart.width);
    assert.ok(item.y + item.height <= chart.height);
  }
  for (const label of [
    "Consejo de Investigación y Extensión",
    "Escuela de Ingeniería en Construcción",
    "DEVESA",
    "Unidad de Gestión Administrativa",
  ]) {
    assert.ok(
      chart.labels.some((item) => item.label === label),
      label,
    );
  }
});
