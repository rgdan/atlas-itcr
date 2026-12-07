"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "./preferences";
import FlowGroup from "./flow-group";
import GovernmentGraph from "./government-graph";
import { normalize } from "../assets/js/directory.js";

export default function AtlasExplorer({
  mode,
  nodes,
  views,
  initial,
  children,
}) {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState(views[0].id);
  const [selected, setSelected] = useState(initial);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const [pendingReveal, setPendingReveal] = useState(null);
  useEffect(() => {
    if (pendingReveal) {
      const id = pendingReveal;
      const frame = requestAnimationFrame(() => {
        const target = [...document.querySelectorAll("[data-node-id]")].find(
          (element) => {
            const rect = element.getBoundingClientRect();
            return element.dataset.nodeId === id && rect.width && rect.height;
          },
        );
        target?.scrollIntoView({
          behavior: "instant",
          block: "center",
          inline: "center",
        });
        setPendingReveal(null);
        setOpen(true);
      });
      return () => cancelAnimationFrame(frame);
    }
    if (open && !dialog.current.open) {
      dialog.current.showModal();
      dialog.current.querySelector("#node-title")?.focus({ preventScroll: true });
    }
  }, [open, active, selected, pendingReveal]);
  useEffect(() => {
    const reveal = () => {
      const id = location.hash.slice(8);
      if (
        location.hash.startsWith("#organo-") &&
        nodes.some((n) => n.id === id)
      ) {
        setSelected(id);
        setActive(
          views.find((v) =>
            v.groups.some((g) => g.source === id || g.targets.includes(id)),
          ).id,
        );
        setPendingReveal(id);
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [nodes, views]);
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const node = byId.get(selected);
  const contains = (view, id) =>
    view.groups.some((g) => g.source === id || g.targets.includes(id));
  const displayed =
    active === "all" ? views : views.filter((v) => v.id === active);
  const results = search.trim()
    ? nodes.filter((n) =>
        normalize(`${n.short || ""} ${n.name.es} ${n.name.en}`).includes(
          normalize(search.trim()),
        ),
      )
    : [];
  const incoming = views.flatMap((v) =>
    v.groups.filter((g) => g.targets.includes(selected)),
  );
  function choose(id, navigate = false) {
    setSelected(id);
    if (navigate) {
      setActive((current) =>
        current === "all" ||
        contains(
          views.find((v) => v.id === current),
          id,
        )
          ? current
          : views.find((v) => contains(v, id)).id,
      );
      setSearch("");
      setPendingReveal(id);
    } else {
      setOpen(true);
    }
  }
  function branch(id) {
    if (dialog.current?.open) dialog.current.close();
    setActive(id);
    if (
      id !== "all" &&
      !contains(
        views.find((v) => v.id === id),
        selected,
      )
    )
      setSelected(views.find((v) => v.id === id).groups[0].source);
  }
  const nodeButton = (id) => (
    <button
      className="map-node"
      data-node-id={id}
      key={id}
      aria-pressed={selected === id}
      onClick={() => choose(id)}
    >
      {byId.get(id).short && (
        <span className="node-code">{byId.get(id).short}</span>
      )}
      <span>{byId.get(id).name[lang]}</span>
      <span className="node-dot" aria-hidden="true" />
    </button>
  );
  return (
    <div className={`atlas atlas-${mode}`}>
      <div className="atlas-masthead wrap">
        <Link className="back-link" href="/">
          ← {t("Atlas", "Atlas")}
        </Link>
        <div className="atlas-title">
          <h1>
            {mode === "me"
              ? t("Movimiento estudiantil", "Student movement")
              : t("Organigrama ITCR", "ITCR organization")}
          </h1>
          <span className="atlas-count">
            {nodes.length} {t("órganos", "bodies")}
          </span>
        </div>
        {children}
      </div>
      <section
        className="explorer wrap"
        id="organizacion"
        aria-label={t("Explorar relaciones", "Explore relationships")}
      >
        <aside className="branch-rail">
          <span className="rail-label">{t("Recorridos", "Routes")}</span>
          <nav aria-label={t("Ramas del diagrama", "Diagram branches")}>
            {views.map((v) => (
              <button
                key={v.id}
                aria-pressed={active === v.id}
                onClick={() => branch(v.id)}
              >
                <span className="rail-dot" />
                {v.name[lang]}
                <span aria-hidden="true">↗</span>
              </button>
            ))}
            {mode === "itcr" && (
              <button
                aria-pressed={active === "all"}
                onClick={() => branch("all")}
              >
                <span className="rail-dot" />
                {t("Organigrama completo", "Complete chart")}
                <span aria-hidden="true">↗</span>
              </button>
            )}
          </nav>
          <label className="atlas-search">
            {t("Buscar un órgano", "Find a body")}
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Nombre o sigla…", "Name or acronym…")}
            />
          </label>
          {search.trim() && (
            <div className="search-results">
              <p role="status">
                {results.length} {t("resultados", "results")}
              </p>
              {results.map((n) => (
                <button key={n.id} onClick={() => choose(n.id, true)}>
                  {n.name[lang]} ↗
                </button>
              ))}
            </div>
          )}
          <p className="rail-help">
            {t(
              "Tocá un órgano para ver sus funciones y conexiones.",
              "Select a body to see its role and connections.",
            )}
          </p>
        </aside>
        <div className="atlas-workspace">
          <div className="canvas-toolbar">
            <span>
              <span className="live-dot" />
              {active === "all"
                ? t("Organigrama completo", "Complete chart")
                : views.find((v) => v.id === active).name[lang]}
            </span>
            <span className="canvas-hint">
              {t("Deslizá para recorrer", "Scroll to explore")} ↔
            </span>
          </div>
          <div className="graph-surface">
            {displayed.map((v) => (
              <section className="route-section" key={v.id}>
                {active === "all" && <h2>{v.name[lang]}</h2>}
                {mode === "itcr" && v.id === "gobierno" ? (
                  <GovernmentGraph
                    groups={v.groups}
                    renderNode={nodeButton}
                    lang={lang}
                    label={v.name[lang]}
                  />
                ) : (
                  v.groups.map((g, i) => (
                    <FlowGroup
                      key={`${v.id}-${i}`}
                      source={nodeButton(g.source)}
                      action={g.action[lang]}
                      targets={g.targets.map(nodeButton)}
                      columns={Math.min(3, g.targets.length)}
                      relation={g.kind || "reporting"}
                      nodeHeight={mode === "me" ? 100 : 120}
                    />
                  ))
                )}
              </section>
            ))}
          </div>
          <div className="selected-summary">
            <div>
              <span className="selection-label">
                {node.short || t("Seleccionado", "Selected")}
              </span>
              <p>{node.name[lang]}</p>
            </div>
            <button onClick={() => setOpen(true)}>
              {t("Ver detalles", "View details")} ↗
            </button>
          </div>
          <dialog
            ref={dialog}
            className="node-dialog"
            onClose={() => setOpen(false)}
            aria-labelledby="node-title"
          >
            <button
              className="dialog-close"
              aria-label={t("Cerrar detalles", "Close details")}
              onClick={() => dialog.current.close()}
            >
              ×
            </button>
            <div
              className="selection"
              id={`organo-${node.id}`}
              aria-live="polite"
            >
              <div className="selection-main">
                <span className="selection-label">
                  {node.short || t("Órgano seleccionado", "Selected body")}
                </span>
                <h2 id="node-title" tabIndex={-1}>
                  {node.name[lang]}
                </h2>
                {node.role && <p>{node.role[lang]}</p>}
                {node.website && (
                  <a href={node.website} aria-labelledby="website-label node-title">
                    <span id="website-label">{t("Sitio oficial", "Official website")}</span>
                    <span aria-hidden="true"> ↗</span>
                  </a>
                )}
                <a className="permalink" href={`#organo-${node.id}`}>
                  {t("Enlace directo", "Direct link")} ↗
                </a>
                {node.instagram?.map((profile) => (
                  <a
                    key={profile.usuario}
                    href={`https://instagram.com/${profile.usuario}`}
                  >
                    {profile.nombre} ↗
                  </a>
                ))}
              </div>
              <div className="selection-info">
                {node.powers ? (
                  <>
                    <ul>
                      {node.powers[lang].map((power) => (
                        <li key={power}>{power}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <span className="selection-label">
                      {t("Conexiones", "Connections")}
                    </span>
                    {incoming.map((g, i) => (
                      <p key={i} className="connection-row">
                        <span>{g.action[lang]}</span>
                        <button onClick={() => choose(g.source, true)}>
                          {byId.get(g.source).name[lang]} ↗
                        </button>
                      </p>
                    ))}
                    {!incoming.length && (
                      <p>
                        {t(
                          "Este órgano participa en las conexiones que se muestran abajo.",
                          "This body participates in the connections shown below.",
                        )}
                      </p>
                    )}
                    {views
                      .filter((v) =>
                        v.groups.some((g) => g.source === selected),
                      )
                      .map((v) => (
                        <button
                          className="branch-link"
                          key={v.id}
                          onClick={() => branch(v.id)}
                        >
                          {t("Ver conexiones en", "View connections in")}{" "}
                          {v.name[lang]} →
                        </button>
                      ))}
                  </>
                )}
              </div>
            </div>
          </dialog>
        </div>
      </section>
    </div>
  );
}
