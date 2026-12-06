import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const pages = [
  ["atlas", "Atlas ITCR", "Movimiento estudiantil · Institución", "#b6a8ff"],
  ["me", "Movimiento\nestudiantil", "Atlas ITCR", "#b6a8ff"],
  ["itcr", "Organigrama\ninstitucional", "Atlas ITCR", "#edbd69"],
];
for (const [file, title, subtitle, accent] of pages) {
  const tree = h(
    "svg",
    {
      width: 560,
      height: 560,
      viewBox: "0 0 560 560",
      style: { position: "absolute", right: -25, top: 25 },
    },
    h("path", {
      d: "M280 38V140H100V290H55M280 140H455V290H515M280 140V390M100 290V460H180M455 290V460H380",
      fill: "none",
      stroke: accent,
      strokeWidth: 2,
    }),
    ...[
      [280, 38],
      [100, 140],
      [455, 140],
      [55, 290],
      [515, 290],
      [280, 390],
      [180, 460],
      [380, 460],
    ].map(([cx, cy], i) =>
      h("circle", {
        key: i,
        cx,
        cy,
        r: i === 0 ? 15 : 9,
        fill: i === 0 ? accent : "#171b27",
        stroke: accent,
        strokeWidth: 3,
      }),
    ),
  );
  const response = new ImageResponse(
    h(
      "div",
      {
        style: {
          display: "flex",
          position: "relative",
          width: 1200,
          height: 630,
          padding: 64,
          background: "#171b27",
          color: "#f4f4f7",
          fontFamily: "sans-serif",
          flexDirection: "column",
        },
      },
      h(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 26,
            fontWeight: 700,
          },
        },
        h("span", {
          style: { width: 12, height: 12, borderRadius: 6, background: accent },
        }),
        "Atlas ITCR",
      ),
      tree,
      h(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            maxWidth: 800,
          },
        },
        h(
          "div",
          {
            style: {
              fontSize: file === "atlas" ? 110 : 80,
              letterSpacing: -5,
              lineHeight: 1.05,
              fontWeight: 800,
              whiteSpace: "pre-wrap",
            },
          },
          title,
        ),
        h(
          "div",
          { style: { fontSize: 25, marginTop: 30, color: "#b8bdcf" } },
          subtitle,
        ),
      ),
    ),
    { width: 1200, height: 630 },
  );
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.subarray(1, 4).toString(), "PNG");
  assert.equal(bytes.readUInt32BE(16), 1200);
  assert.equal(bytes.readUInt32BE(20), 630);
  await writeFile(new URL(`../public/og/${file}.png`, import.meta.url), bytes);
}
