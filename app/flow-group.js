import { useLayoutEffect, useId, useRef } from "react";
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
  const viewport = useRef(null);
  useLayoutEffect(() => {
    const box = viewport.current;
    const center = () => {
      box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    };
    center();
    const observer = new ResizeObserver(center);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="flow-scroll"
      tabIndex="0"
      role="region"
      aria-label={action}
      data-relation={relation}
      ref={viewport}
    >
      {[false, true].map((compact) => {
        const layout = flowLayout(targets.length, columns, nodeHeight, compact);
        const arrow = `${marker}-${compact ? "compact" : "desktop"}`;
        return (
          <div
            key={String(compact)}
            className={`flow-canvas diagram-layout diagram-layout-${compact ? "compact" : "desktop"}`}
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
                  id={arrow}
                  markerWidth="7"
                  markerHeight="7"
                  refX="7"
                  markerUnits="userSpaceOnUse"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M0 0L7 3.5L0 7Z" />
                </marker>
              </defs>
              {layout.targets.map((target, index) => (
                <path
                  key={index}
                  d={target.path}
                  markerEnd={`url(#${arrow})`}
                />
              ))}
            </svg>
            <div
              className="flow-source"
              style={{
                left: layout.source.x,
                top: layout.source.y,
                minHeight: nodeHeight,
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
                style={{ left: target.x, top: target.y, minHeight: nodeHeight }}
              >
                {targets[index]}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
