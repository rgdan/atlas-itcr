import { useLayoutEffect, useId, useRef } from "react";
import { governmentLayout } from "../assets/js/government.js";

export default function GovernmentGraph({ groups, renderNode, lang, label }) {
  const marker = `government-${useId().replaceAll(":", "")}`;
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
      className="flow-scroll government-scroll"
      role="region"
      tabIndex="0"
      aria-label={label}
      ref={viewport}
    >
      {[false, true].map((compact) => {
        const layout = governmentLayout(groups, compact);
        const arrow = `${marker}-${compact ? "compact" : "desktop"}`;
        return (
          <div
            key={String(compact)}
            className={`government-canvas diagram-layout diagram-layout-${compact ? "compact" : "desktop"}`}
            style={{ width: layout.width, height: layout.height }}
          >
            <svg
              className="flow-lines government-lines"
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
              {layout.edges.map((edge) => (
                <path
                  key={`${edge.source}-${edge.target}`}
                  d={edge.path}
                  data-relation={edge.kind}
                  markerEnd={`url(#${arrow})`}
                />
              ))}
            </svg>
            {layout.labels.map((item, index) => (
              <span
                key={index}
                className="flow-action"
                style={{ left: item.x, top: item.y }}
              >
                {item.action[lang]}
              </span>
            ))}
            {layout.nodes.map((node, index) => (
              <div
                key={node.id}
                className={`government-node${index < 2 ? " government-trunk" : ""}${index > 3 ? " government-independent" : ""}`}
                style={{
                  left: node.x,
                  top: node.y,
                  width: node.width,
                  height: node.height,
                }}
              >
                {renderNode(node.id)}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
