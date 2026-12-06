import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const pages = [
  ["atlas", "ITCR Atlas", "Movimiento estudiantil e institución"],
  ["me", "Movimiento estudiantil", "Órganos, asociaciones e historia del ITCR"],
  ["itcr", "Organización del ITCR", "Órganos, escuelas, oficinas y campus"],
];
for (const [file, title, subtitle] of pages) {
  const image = new ImageResponse(
    h(
      "div",
      {
        style: {
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          padding: 64,
          background: "#f4f7fb",
          color: "#18263d",
          fontFamily: "sans-serif",
        },
      },
      h("div", { style: { fontSize: 28, color: "#245fd3" } }, "ITCR Atlas"),
      h(
        "div",
        {
          style: {
            display: "flex",
            position: "relative",
            height: 180,
            marginTop: 30,
          },
        },
        h(
          "svg",
          { width: 1050, height: 180, viewBox: "0 0 1050 180" },
          h("path", {
            d: "M525 60V95M310 95H740M310 95V120M525 95V120M740 95V120",
            stroke: "#7a90b1",
            strokeWidth: 3,
            fill: "none",
          }),
          h("rect", {
            x: 455,
            y: 10,
            width: 140,
            height: 50,
            rx: 12,
            fill: "#245fd3",
          }),
          ...[240, 455, 670].map((x) =>
            h("rect", {
              key: x,
              x,
              y: 120,
              width: 140,
              height: 50,
              rx: 12,
              fill: "#e9f0ff",
              stroke: "#b8cbed",
              strokeWidth: 2,
            }),
          ),
        ),
      ),
      h(
        "div",
        {
          style: {
            fontSize: 64,
            fontWeight: 700,
            marginTop: 30,
            lineHeight: 1.1,
            maxWidth: 1050,
          },
        },
        title,
      ),
      h(
        "div",
        { style: { fontSize: 29, color: "#53657e", marginTop: 20 } },
        subtitle,
      ),
    ),
    { width: 1200, height: 630 },
  );
  const bytes = Buffer.from(await image.arrayBuffer());
  assert.equal(bytes.subarray(1, 4).toString(), "PNG");
  assert.equal(bytes.readUInt32BE(16), 1200);
  assert.equal(bytes.readUInt32BE(20), 630);
  await writeFile(new URL(`../public/og/${file}.png`, import.meta.url), bytes);
}
