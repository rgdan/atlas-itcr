export function flowLayout(
  count,
  columns = count,
  nodeHeight = 96,
  compact = false,
) {
  if (!Number.isInteger(count) || count < 1)
    throw new Error("A diagram needs at least one target.");
  if (!Number.isInteger(columns) || columns < 1)
    throw new Error("A diagram needs at least one column.");
  if (!Number.isInteger(nodeHeight) || nodeHeight < 44)
    throw new Error("Diagram nodes must have a usable height.");
  columns = compact ? 1 : Math.min(columns, count);
  const rows = Math.ceil(count / columns);
  const gap = rows > 1 ? 40 : 16;
  const width = compact
    ? 320
    : Math.max(520, columns * 180 + (columns - 1) * gap + 48);
  const start = (width - (columns * 180 + (columns - 1) * gap)) / 2;
  const sourceBottom = 20 + nodeHeight;
  const branch = sourceBottom + 42;
  const targetTop = sourceBottom + 78;
  return {
    width,
    height: targetTop + nodeHeight + 24 + (rows - 1) * (nodeHeight + 34),
    nodeHeight,
    actionY: branch - 13,
    source: { x: width / 2 - 120, y: 20 },
    targets: Array.from({ length: count }, (_, index) => {
      const x = start + (index % columns) * (180 + gap);
      const y = targetTop + Math.floor(index / columns) * (nodeHeight + 34);
      const path =
        rows > 1
          ? `M${width / 2} ${sourceBottom}V${branch}H${x - 24}V${y + nodeHeight / 2}H${x}`
          : `M${width / 2} ${sourceBottom}V${branch}H${x + 90}V${y}`;
      return { x, y, path };
    }),
  };
}
