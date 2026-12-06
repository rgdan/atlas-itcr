import { useEffect, useId, useRef } from "react";
import { flowLayout } from "../assets/js/diagram.js";

export default function FlowGroup({
  source,
  action,
  targets,
  columns = targets.length,
  relation = "reporting",
  nodeHeight = 96,
}) {
  const marker = `arrow-${useId().replaceAll(":", "")}`;
  const layout = flowLayout(targets.length, columns, nodeHeight);
  const viewport = useRef(null);
  useEffect(() => {
    const box = viewport.current;
    box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
  }, [layout.width]);
  return (
    <div
      className={`flow-scroll${targets.length > 3 ? " flow-wide" : ""}`}
      tabIndex="0"
      role="region"
      aria-label={action}
      data-relation={relation}
      ref={viewport}
    >
      <div
        className="flow-canvas"
        style={{ width: layout.width, height: layout.height }}
      >
        <svg
          className="flow-lines"
          width={layout.width}
          height={layout.height}
          aria-hidden="true"
        >
          <defs>
            <marker
              id={marker}
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0 0L8 4L0 8Z" />
            </marker>
          </defs>
          {layout.targets.map((target, index) => (
            <path key={index} d={target.path} markerEnd={`url(#${marker})`} />
          ))}
        </svg>
        <div
          className="flow-source"
          style={{
            left: layout.source.x,
            top: layout.source.y,
            height: nodeHeight,
          }}
        >
          {source}
        </div>
        <span className="flow-action" style={{ top: layout.actionY }}>
          {action}
        </span>
        {layout.targets.map((target, index) => (
          <div
            key={index}
            className="flow-target"
            style={{ left: target.x, top: target.y, height: nodeHeight }}
          >
            {targets[index]}
          </div>
        ))}
      </div>
    </div>
  );
}
