export function flowLayout(count) {
  if (!Number.isInteger(count) || count < 1)
    throw new Error("A diagram needs at least one target.");
  const width = Math.max(520, count * 180 + (count - 1) * 16 + 48);
  const start = (width - (count * 180 + (count - 1) * 16)) / 2;
  return {
    width,
    height: 314,
    source: { x: width / 2 - 120, y: 20 },
    targets: Array.from({ length: count }, (_, index) => {
      const x = start + index * 196;
      return { x, y: 194, path: `M${width / 2} 116V158H${x + 90}V186` };
    }),
  };
}
