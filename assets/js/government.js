export function governmentLayout(groups, compact = false) {
  const root = groups[0].source;
  const council = groups[0].targets[0];
  const children = groups.slice(1).flatMap((group) => group.targets);
  if (
    groups[0].targets.length !== 1 ||
    children.length !== 4 ||
    groups.slice(1).some((group) => group.source !== council)
  )
    throw new Error(
      "Governance layout requires one assembly, one council and four connected bodies.",
    );
  if (compact)
    return {
      width: 320,
      height: 1085,
      nodes: [
        { id: root, x: 40, y: 20, width: 240, height: 90 },
        { id: council, x: 40, y: 195, width: 240, height: 100 },
        ...children.map((id, index) => ({
          id,
          x: 40,
          y: [400, 550, 800, 950][index],
          width: 240,
          height: 110,
        })),
      ],
      edges: [
        {
          source: root,
          target: council,
          kind: groups[0].kind,
          path: "M160 110V187",
        },
        ...groups.slice(1).flatMap((group) =>
          group.targets.map((id) => {
            const index = children.indexOf(id);
            const y = [455, 605, 855, 1005][index];
            return {
              source: council,
              target: id,
              kind: group.kind,
              path:
                index < 2
                  ? `M160 295V330H20V${y}H32`
                  : `M160 295V330H300V${y}H288`,
            };
          }),
        ),
      ],
      labels: [
        { action: groups[0].action, x: 160, y: 140 },
        { action: groups[1].action, x: 160, y: 348 },
        { action: groups[2].action, x: 160, y: 740 },
      ],
    };
  const width = 858;
  const center = width / 2;
  return {
    width,
    height: 550,
    nodes: [
      { id: root, x: center - 120, y: 20, width: 240, height: 90 },
      { id: council, x: center - 120, y: 195, width: 240, height: 100 },
      ...children.map((id, index) => ({
        id,
        x: 24 + index * 210,
        y: 410,
        width: 180,
        height: 120,
      })),
    ],
    edges: [
      {
        source: root,
        target: council,
        kind: groups[0].kind,
        path: `M${center} 110V187`,
      },
      ...groups.slice(1).flatMap((group) =>
        group.targets.map((id) => {
          const index = children.indexOf(id);
          return {
            source: council,
            target: id,
            kind: group.kind,
            path: `M${center} 295V350H${114 + index * 210}V402`,
          };
        }),
      ),
    ],
    labels: [
      { action: groups[0].action, x: center, y: 140 },
      { action: groups[1].action, x: 219, y: 338 },
      { action: groups[2].action, x: 639, y: 338 },
    ],
  };
}
