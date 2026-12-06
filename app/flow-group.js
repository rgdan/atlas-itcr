"use client";
import { useEffect, useId, useRef, useState } from "react";

export default function FlowGroup({ source, action, targets }) {
  const ref = useRef(null);
  const marker = `arrow-${useId().replaceAll(":", "")}`;
  const [lines, setLines] = useState({ width: 1, height: 1, paths: [] });
  useEffect(() => {
    const group = ref.current;
    const draw = () => {
      const rect = group.getBoundingClientRect();
      const from = group
        .querySelector(".flow-source > *")
        .getBoundingClientRect();
      const buttons = [...group.querySelectorAll(".flow-targets button")].map(
        (button) => button.getBoundingClientRect(),
      );
      const x = from.left - rect.left + from.width / 2;
      const y = from.bottom - rect.top;
      const branch = (y + buttons[0].top - rect.top) / 2;
      const wrapped = buttons.some((to) => to.top > buttons[0].top + 1);
      const paths = buttons.map((to) => {
        if (wrapped) {
          const side =
            to.left + to.width / 2 < rect.left + rect.width / 2 ? -1 : 1;
          const edge = (side < 0 ? to.left : to.right) - rect.left;
          return `M${x} ${y}V${branch}H${edge + side * 9}V${to.top - rect.top + to.height / 2}H${edge + side * 5}`;
        }
        return `M${x} ${y}V${branch}H${to.left - rect.left + to.width / 2}V${to.top - rect.top - 5}`;
      });
      setLines({ width: rect.width, height: rect.height, paths });
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(group);
    return () => observer.disconnect();
  }, [source, targets]);
  return (
    <div className="flow-group" ref={ref}>
      <svg
        className="flow-lines"
        viewBox={`0 0 ${lines.width} ${lines.height}`}
        aria-hidden="true"
      >
        <defs>
          <marker
            id={marker}
            markerWidth="7"
            markerHeight="7"
            refX="6"
            refY="3.5"
            orient="auto"
          >
            <path d="M0 0L7 3.5L0 7Z" />
          </marker>
        </defs>
        {lines.paths.map((path, index) => (
          <path key={index} d={path} markerEnd={`url(#${marker})`} />
        ))}
      </svg>
      <div className="flow-source">{source}</div>
      <span className="flow-action">{action}</span>
      <div className="flow-targets">{targets}</div>
    </div>
  );
}
