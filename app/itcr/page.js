"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import FlowGroup from "../flow-group";
import { useLanguage } from "../preferences";
import data from "../../data/tec.json";
import { normalize } from "../../assets/js/directory.js";

const byId = new Map(data.nodes.map((node) => [node.id, node]));
const contains = (view, id) =>
  view.grupos.some(
    (group) => group.origen === id || group.destinos.includes(id),
  );
const incomingLabels = {
  reporting: { es: "Depende de", en: "Reports to" },
  structure: { es: "Vinculado con", en: "Linked with" },
  coordination: { es: "Coordina con", en: "Coordinates with" },
  advisory: { es: "Recibe asesoría de", en: "Advised by" },
  independence: {
    es: "Independencia funcional respecto de",
    en: "Functionally independent of",
  },
};

export default function Institution() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState("gobierno");
  const [selected, setSelected] = useState("rectoria");
  const [search, setSearch] = useState("");
  const detail = useRef(null);
  const node = byId.get(selected);
  const views =
    active === "all"
      ? data.mapa
      : data.mapa.filter((view) => view.id === active);
  const results = search.trim()
    ? data.nodes.filter((item) =>
        normalize(`${item.name.es} ${item.name.en}`).includes(
          normalize(search.trim()),
        ),
      )
    : [];
  const incoming = data.mapa.flatMap((view) =>
    view.grupos.filter((group) => group.destinos.includes(selected)),
  );
  const branches = data.mapa.filter((view) =>
    view.grupos.some((group) => group.origen === selected),
  );

  function choose(id, navigate = false) {
    setSelected(id);
    if (navigate) {
      setActive((current) =>
        current === "all" ||
        contains(
          data.mapa.find((view) => view.id === current),
          id,
        )
          ? current
          : data.mapa.find((view) => contains(view, id)).id,
      );
      setSearch("");
      requestAnimationFrame(() =>
        detail.current?.focus({ preventScroll: true }),
      );
    }
  }

  function changeView(id) {
    setActive(id);
    if (
      id !== "all" &&
      !contains(
        data.mapa.find((view) => view.id === id),
        selected,
      )
    )
      setSelected(data.mapa.find((view) => view.id === id).grupos[0].origen);
  }

  const nodeButton = (id) => (
    <button
      className="map-node"
      key={id}
      aria-pressed={selected === id}
      onClick={() => choose(id)}
    >
      {byId.get(id).name[lang]}
    </button>
  );

  return (
    <main id="main" className="wrap institution-page">
      <Link className="back-link" href="/">
        ← {t("Elegir estructura", "Choose a structure")}
      </Link>
      <div className="page-heading">
        <div>
          <h1>{t("Organización del ITCR", "ITCR organization")}</h1>
          <p>
            {t(
              "Seleccioná un órgano para conocer sus relaciones.",
              "Select a body to see its relationships.",
            )}
          </p>
        </div>
      </div>
      <div className="institution-toolbar">
        <div
          className="tabs"
          role="group"
          aria-label={t("Ramas del organigrama", "Organization chart branches")}
        >
          {data.mapa.map((view) => (
            <button
              key={view.id}
              aria-pressed={active === view.id}
              onClick={() => changeView(view.id)}
            >
              {view.nombre[lang]}
            </button>
          ))}
          <button
            aria-pressed={active === "all"}
            onClick={() => changeView("all")}
          >
            {t("Ver todo", "Show all")}
          </button>
        </div>
        <label className="unit-search">
          {t("Buscar un órgano o dependencia", "Find a body or unit")}
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t(
              "Nombre de escuela, oficina o campus…",
              "School, office or campus name…",
            )}
          />
        </label>
      </div>
      {search.trim() && (
        <div className="unit-results">
          <p role="status">
            {results.length
              ? `${results.length} ${t("coincidencias", "matches")}`
              : t("Sin coincidencias", "No matches")}
          </p>
          <div>
            {results.map((item) => (
              <button key={item.id} onClick={() => choose(item.id, true)}>
                {item.name[lang]}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="institution-body">
        <div className="institution-diagrams">
          {views.map((view) => (
            <section
              className="branch-section"
              key={view.id}
              aria-labelledby={`branch-${view.id}`}
            >
              <h2 id={`branch-${view.id}`}>{view.nombre[lang]}</h2>
              <div className="institution-flows">
                {view.grupos.map((group, index) => (
                  <FlowGroup
                    key={`${view.id}-${index}`}
                    source={nodeButton(group.origen)}
                    action={group.accion[lang]}
                    targets={group.destinos.map(nodeButton)}
                    columns={Math.min(4, group.destinos.length)}
                    relation={group.tipo}
                    nodeHeight={120}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside
          className="institution-detail"
          ref={detail}
          tabIndex="-1"
          aria-live="polite"
          aria-label={t("Órgano seleccionado", "Selected body")}
        >
          <span className="label">
            {t("Órgano seleccionado", "Selected body")}
          </span>
          <h2>{node.name[lang]}</h2>
          <div className="node-relations">
            {incoming.map((group, index) => (
              <div key={index}>
                <span>{incomingLabels[group.tipo][lang]}</span>
                <button onClick={() => choose(group.origen, true)}>
                  {byId.get(group.origen).name[lang]}
                </button>
              </div>
            ))}
          </div>
          {branches.length > 0 && (
            <div className="branch-links">
              <span className="label">
                {t("Ver sus relaciones en", "See its relationships in")}
              </span>
              {branches.map((view) => (
                <button key={view.id} onClick={() => changeView(view.id)}>
                  {view.nombre[lang]} →
                </button>
              ))}
            </div>
          )}
        </aside>
      </div>
      <p className="diagram-hint">
        {t(
          "Deslizá cada diagrama hacia los lados para ver todos sus órganos.",
          "Scroll each diagram sideways to see every body.",
        )}
      </p>
      <div
        className="diagram-legend"
        aria-label={t("Tipos de relación", "Relationship types")}
      >
        <span className="legend-reporting">
          {t("Dependencia", "Reporting")}
        </span>
        <span className="legend-coordination">
          {t("Coordinación", "Coordination")}
        </span>
        <span className="legend-advisory">{t("Asesoría", "Advisory")}</span>
        <span className="legend-independence">
          {t("Independencia funcional", "Functional independence")}
        </span>
        <time dateTime="2025-12">
          {t("Diciembre de 2025", "December 2025")}
        </time>
      </div>
    </main>
  );
}
