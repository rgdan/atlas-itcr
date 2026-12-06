import { useId } from "react";
import { flowLayout } from "../assets/js/diagram.js";

export default function FlowGroup({ source, action, targets }) {
  const marker = `arrow-${useId().replaceAll(":", "")}`;
  const layout = flowLayout(targets.length);
  return (
    <div
      className={`flow-scroll${targets.length > 3 ? " flow-wide" : ""}`}
      tabIndex="0"
      role="region"
      aria-label={action}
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
          style={{ left: layout.source.x, top: layout.source.y }}
        >
          {source}
        </div>
        <span className="flow-action">{action}</span>
        {layout.targets.map((target, index) => (
          <div
            key={index}
            className="flow-target"
            style={{ left: target.x, top: target.y }}
          >
            {targets[index]}
          </div>
        ))}
      </div>
    </div>
  );
}
