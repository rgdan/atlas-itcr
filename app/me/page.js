"use client";
import { ViewTransition } from "react";
import { useEffect, useState } from "react";
import AtlasExplorer from "../atlas-explorer";
import { useLanguage } from "../preferences";
import content from "../../data/contenido.json";
import translations from "../../data/me-en.json";
import history from "../../data/history.json";
import associations from "../../data/asociaciones.json";
import careers from "../../data/careers-en.json";
import {
  associationId,
  filterAssociations,
  validateAssociations,
} from "../../assets/js/directory.js";
const entries = validateAssociations(associations);
const actions = {
  Elige: "Elects",
  "Elige los directorios": "Elects the boards of",
  "Fiscaliza sesiones": "Oversees sessions of",
  "Denuncia ante": "Reports to",
  "Revisa reglamentos": "Reviews regulations of",
  Organiza: "Organizes",
  Asesora: "Advises",
  "Da directrices": "Sets guidelines for",
};
const nodes = content.organos.map((o) => ({
  id: o.id,
  short: o.sigla,
  name: { es: o.nombre, en: translations[o.id][0] },
  role: { es: o.rol, en: translations[o.id][1] },
  powers: { es: o.poderes, en: translations[o.id][2] },
  articles: o.articulos,
  instagram: o.instagram,
}));
const views = content.mapa.map((v, i) => ({
  id: v.id,
  name: { es: v.nombre, en: ["Elections", "Oversight", "Coordination"][i] },
  groups: v.grupos.map((g) => ({
    source: g.origen,
    targets: g.destinos,
    action: { es: g.accion, en: actions[g.accion] },
    kind: v.id === "coordinacion" ? "coordination" : "reporting",
  })),
}));
const campuses = [...new Set(entries.map((e) => e.sede))].sort((a, b) =>
  a.localeCompare(b, "es"),
);
export default function Movement() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [campus, setCampus] = useState("");
  const filtered = filterAssociations(
    entries.map((e) => ({
      ...e,
      escuela_o_departamento: `${e.escuela_o_departamento} ${careers[e.carrera] || ""}`,
    })),
    { search, sede: campus },
  );
  useEffect(() => {
    const reveal = () => {
      if (location.hash.startsWith("#asociacion-")) {
        setSearch("");
        setCampus("");
        setTimeout(
          () =>
            document
              .getElementById(location.hash.slice(1))
              ?.scrollIntoView({ block: "center" }),
          50,
        );
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <ViewTransition enter="route-in" exit="route-out" default="none">
      <main id="main">
        <AtlasExplorer mode="me" nodes={nodes} views={views} initial="ce">
          <nav
            className="section-nav"
            aria-label={t("Movimiento estudiantil", "Student movement")}
          >
            <a href="#organizacion">{t("Diagrama", "Diagram")}</a>
            <a href="#asociaciones">{t("Asociaciones", "Associations")}</a>
            <a href="#historia">{t("Historia", "History")}</a>
          </nav>
        </AtlasExplorer>
        <section className="directory wrap" id="asociaciones">
          <div className="section-heading">
            <h2>
              {t("Asociaciones", "Associations")}
              <span className="heading-dot">.</span>
            </h2>
            <p>
              {t(
                "Encontrá tu asociación de carrera.",
                "Find your degree association.",
              )}
            </p>
          </div>
          <div className="directory-tools">
            <label>
              {t("Carrera o asociación", "Degree or association")}
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t(
                  "Buscar en el directorio…",
                  "Search the directory…",
                )}
              />
            </label>
            <label>
              {t("Campus o centro", "Campus or center")}
              <select
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
              >
                <option value="">{t("Todos", "All")}</option>
                {campuses.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <span role="status">
              {filtered.length} {t("asociaciones", "associations")}
            </span>
          </div>
          <div className="association-list">
            {filtered.map((e) => (
              <article
                className="association"
                id={associationId(e)}
                key={associationId(e)}
                tabIndex="-1"
              >
                <div className="association-name">
                  <h3>
                    {e.nombre === "Nombre por confirmar"
                      ? t("Nombre no registrado", "Name not listed")
                      : e.nombre}
                  </h3>
                  <span>
                    {e.sede}
                    {!e.activa && ` · ${t("Inactiva", "Inactive")}`}
                  </span>
                </div>
                <p>
                  {lang === "en" ? careers[e.carrera] || e.carrera : e.carrera}
                </p>
                {e.instagram ? (
                  <a
                    href={`https://instagram.com/${encodeURIComponent(e.instagram)}`}
                    aria-label={`@${e.instagram}, ${e.nombre} Instagram`}
                  >
                    @{e.instagram}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="unlisted">
                    {t("Sin Instagram registrado", "Instagram not listed")}
                  </span>
                )}
              </article>
            ))}
          </div>
          {!filtered.length && (
            <p className="empty-state">
              {t(
                "No hay asociaciones con esos filtros.",
                "No associations match these filters.",
              )}
            </p>
          )}
        </section>
        <section className="history wrap" id="historia">
          <div className="section-heading">
            <h2>
              {t("Historia", "History")}
              <span className="heading-dot">.</span>
            </h2>
            <p>
              {t(
                "La representación se construyó en las aulas y en las calles.",
                "Representation was built in classrooms and on the streets.",
              )}
            </p>
          </div>
          <div className="timeline">
            {history.map((event, i) => (
              <article className="history-event" key={event.date}>
                <div className="event-date">
                  <span>{event.dateLabel[lang]}</span>
                  <span className="event-point" aria-hidden="true" />
                </div>
                <div>
                  <h3>{event[lang][0]}</h3>
                  <p>{event[lang][1]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </ViewTransition>
  );
}
