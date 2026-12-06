"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import FlowGroup from "../flow-group";
import { useLanguage } from "../preferences";
import data from "../../data/tec.json";

export default function Institution() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState(null);
  const heading = useRef(null);
  useEffect(() => {
    if (selected) heading.current?.focus({ preventScroll: true });
  }, [selected]);
  const node = data.nodes.find((item) => item.id === selected);
  const parent = node && data.nodes.find((item) => item.id === node.parentId);
  const children = data.nodes.filter((item) => item.parentId === selected);
  const viceRectorates = data.nodes.filter(
    (item) => item.kind === "vice-rectorate",
  );
  const find = (id) => data.nodes.find((item) => item.id === id);
  const nodeButton = (id) => (
    <button
      className="map-node"
      key={id}
      aria-label={find(id).name[lang]}
      onClick={() => setSelected(id)}
    >
      {find(id).name[lang]}
    </button>
  );
  const detail = node && (
    <div className="institution-selected" aria-live="polite">
      <span className="label">{t("SELECCIONADO", "SELECTED")}</span>
      <h2 ref={heading} tabIndex="-1">
        {node.name[lang]}
      </h2>
      {node.relation && <p>{node.relation[lang]}</p>}
      {parent && (
        <p>
          {t("Depende de", "Reports to")}: {parent.name[lang]}
        </p>
      )}
    </div>
  );
  return (
    <main id="main" className="wrap">
      <div className="page-top">
        <Link href="/">← {t("Elegir estructura", "Choose a structure")}</Link>
      </div>
      <section className="page-hero compact-hero">
        <h1>{data.meta.title[lang]}</h1>
        <p>
          {t(
            "Seleccioná un órgano para explorar sus dependencias.",
            "Select a body to explore its units.",
          )}
        </p>
      </section>
      <section
        className="institution-map"
        aria-label={t("Estructura institucional", "Institutional structure")}
      >
        {node && (
          <button
            className="back-button"
            onClick={() => setSelected(node.parentId)}
          >
            ←{" "}
            {parent
              ? parent.name[lang]
              : t("Volver al inicio", "Back to start")}
          </button>
        )}
        {!node ? (
          <>
            <div className="institution-overview">
              <div className="governance-chain">
                {nodeButton("asamblea-institucional")}
                {nodeButton("consejo-institucional")}
              </div>
              <FlowGroup
                source={nodeButton("rectoria")}
                action={t("Incluye", "Includes")}
                targets={viceRectorates.map((item) => nodeButton(item.id))}
              />
            </div>
            <details className="index">
              <summary>{t("Otros órganos", "Other bodies")}</summary>
              <div>
                {data.nodes
                  .filter(
                    (item) =>
                      !item.parentId && item.id !== "asamblea-institucional",
                  )
                  .map((item) => (
                    <button key={item.id} onClick={() => setSelected(item.id)}>
                      {item.name[lang]}
                      {item.relation && ` — ${item.relation[lang]}`}
                    </button>
                  ))}
              </div>
            </details>
          </>
        ) : (
          <>
            {children.length > 0 ? (
              <div className="institution-detail-map">
                <FlowGroup
                  source={detail}
                  action={t("Dependencias", "Units")}
                  targets={children.map((child) => nodeButton(child.id))}
                />
              </div>
            ) : (
              detail
            )}
            {children.length === 0 && (
              <p className="empty-branch">
                {t(
                  "No hay dependencias en este organigrama resumido.",
                  "No units are listed in this condensed chart.",
                )}
              </p>
            )}
          </>
        )}
        <p className="map-note">
          {t(
            "Organigrama resumido · diciembre de 2025",
            "Condensed organization chart · December 2025",
          )}
        </p>
      </section>
    </main>
  );
}
