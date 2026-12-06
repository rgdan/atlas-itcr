"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../preferences";
import content from "../../data/contenido.json";
import translations from "../../data/me-en.json";
import history from "../../data/history.json";
import associations from "../../data/asociaciones.json";
import {
  associationId,
  filterAssociations,
  validateAssociations,
} from "../../assets/js/directory.js";

const entries = validateAssociations(associations);
import careers from "../../data/careers-en.json";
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
const sources = [
  [
    "Reglamento Superior · Gaceta 1003 (PDF)",
    "https://www.tec.ac.cr/sites/default/files/media/doc/gaceta_no_1003-2022.pdf",
  ],
  [
    "Reformas · Gaceta 984 (PDF)",
    "https://www.tec.ac.cr/sites/default/files/media/doc/gaceta_no_984-2022.pdf",
  ],
  [
    "Reglamento y reformas posteriores",
    "https://www.tec.ac.cr/reglamento-superior-federacion-estudiantes-instituto-tecnologico-costa-rica",
  ],
  ["Gacetas del ITCR", "https://www.tec.ac.cr/gacetas-digitales-tec"],
  [
    "Molina Jiménez, Iván (2018). Párvulos guerrilleros. Las huelgas estudiantiles de 1980 en el Instituto Tecnológico de Costa Rica · Diálogos, 19(2), 1–35 · DOI: 10.15517/dre.v19i2.32283",
    "https://archivo.revistas.ucr.ac.cr/index.php/dialogos/article/download/32283/33131?inline=1",
  ],
  [
    "ITCR · Financiamiento de las universidades públicas y FEES",
    "https://www.tec.ac.cr/fees",
  ],
  [
    "UCR · Motivos de la movilización por la educación pública · 19 de octubre de 2026",
    "https://www.ucr.ac.cr/noticias/2026/10/19/por-que-marchamos-este-20-de-octubre-conozca-lo-que-esta-en-juego-para-costa-rica/",
  ],
];
export default function Movement() {
  const { lang, t } = useLanguage();
  const [view, setView] = useState("elecciones");
  const [selected, setSelected] = useState("ce");
  const [search, setSearch] = useState("");
  const [sede, setSede] = useState("");
  const [grouped, setGrouped] = useState(false);
  const [status, setStatus] = useState("");
  const organ = content.organos.find((o) => o.id === selected);
  const map = content.mapa.find((m) => m.id === view);
  const filtered = filterAssociations(
    entries.map((e) => ({
      ...e,
      escuela_o_departamento: `${e.escuela_o_departamento} ${careers[e.carrera] || ""}`,
    })),
    { search, sede },
  );
  const name = (o) => (lang === "en" ? translations[o.id][0] : o.nombre);
  const choose = (id) => {
    if (!content.organos.some((o) => o.id === id)) return;
    setSelected(id);
    const v = content.mapa.find((m) =>
      m.grupos.some((g) => g.origen === id || g.destinos.includes(id)),
    );
    if (v) setView(v.id);
  };
  useEffect(() => {
    const hash = () => {
      let id;
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      if (
        id.startsWith("organo-") &&
        content.organos.some((o) => o.id === id.slice(7))
      ) {
        choose(id.slice(7));
        setTimeout(() => {
          const detail = document.getElementById(id);
          detail?.scrollIntoView({ block: "center" });
          detail?.focus({ preventScroll: true });
        }, 50);
      }
      if (id.startsWith("asociacion-")) {
        setSearch("");
        setSede("");
        setTimeout(() => {
          const card = document.getElementById(id);
          card?.scrollIntoView({ block: "center" });
          card?.focus({ preventScroll: true });
        }, 50);
      }
    };
    hash();
    window.addEventListener("hashchange", hash);
    return () => window.removeEventListener("hashchange", hash);
  }, []);
  async function copy(id) {
    const url = new URL(location.href);
    url.hash = id;
    try {
      if (navigator.clipboard?.writeText)
        await navigator.clipboard.writeText(url.href);
      else {
        const field = document.createElement("textarea");
        field.value = url.href;
        field.style.cssText = "position:fixed;opacity:0";
        document.body.append(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("copy failed");
      }
      setStatus(t("Enlace copiado.", "Link copied."));
    } catch {
      setStatus(t("No se pudo copiar el enlace.", "Could not copy the link."));
    }
  }
  const sites = [...new Set(entries.map((e) => e.sede))].sort((a, b) =>
    a.localeCompare(b, "es"),
  );
  const card = (e) => (
    <article
      className="association"
      id={associationId(e)}
      key={associationId(e)}
      tabIndex="-1"
    >
      <div className="association-top">
        <span>{e.sede}</span>
        <button
          onClick={() => copy(associationId(e))}
          aria-label={`${t("Copiar enlace de", "Copy link to")} ${e.nombre}`}
        >
          ↗
        </button>
      </div>
      <h3>{e.nombre}</h3>
      <p>{lang === "en" ? careers[e.carrera] || e.carrera : e.carrera}</p>
      {!e.activa && <p>{t("Inactiva", "Inactive")}</p>}
      {e.instagram ? (
        <a href={`https://instagram.com/${encodeURIComponent(e.instagram)}`}>
          @{e.instagram} ↗
        </a>
      ) : (
        <span>{t("Instagram sin registrar", "Instagram not listed")}</span>
      )}
    </article>
  );
  return (
    <main id="main" className="wrap">
      <div className="page-top">
        <Link href="/">← {t("Elegir estructura", "Choose a structure")}</Link>
        <span>01 / ME</span>
      </div>
      <section className="page-hero">
        <p className="eyebrow">
          TEC ATLAS / {t("MOVIMIENTO ESTUDIANTIL", "STUDENT MOVEMENT")}
        </p>
        <h1>
          {t(
            "El movimiento estudiantil del ITCR.",
            "The ITCR student movement.",
          )}
        </h1>
        <p className="intro">
          {t(
            "Órganos, funciones y relaciones del movimiento estudiantil.",
            "Bodies, functions and relationships of the student movement.",
          )}
        </p>
        <nav className="section-nav" aria-label={t("Secciones", "Sections")}>
          <a href="#organizacion">{t("Organización", "Organization")}</a>
          <a href="#asociaciones">{t("Asociaciones", "Associations")}</a>
          <a href="#historia">{t("Historia", "History")}</a>
          <a href="#fuentes">{t("Fuentes", "Sources")}</a>
        </nav>
      </section>
      <section id="organizacion" className="section">
        <div className="section-title">
          <span>01 /</span>
          <div>
            <h2>{t("Cómo se organiza", "How it is organized")}</h2>
            <p>
              {t(
                "Elegí una relación y seleccioná un órgano para conocer su función.",
                "Choose a relationship and select a body to learn about its role.",
              )}
            </p>
          </div>
        </div>
        <div
          className="tabs"
          role="group"
          aria-label={t("Relaciones", "Relationships")}
        >
          {content.mapa.map((m, i) => (
            <button
              key={m.id}
              aria-pressed={view === m.id}
              onClick={() => setView(m.id)}
            >
              {lang === "es"
                ? m.nombre
                : ["Elections", "Oversight", "Coordination"][i]}
            </button>
          ))}
        </div>
        <div className="relationships">
          {map.grupos.map((g, i) => (
            <div className="relationship" key={i}>
              <button
                aria-pressed={selected === g.origen}
                onClick={() => choose(g.origen)}
              >
                {name(content.organos.find((o) => o.id === g.origen))}
              </button>
              <span>→ {lang === "es" ? g.accion : actions[g.accion]}</span>
              <div>
                {g.destinos.map((id) => (
                  <button
                    key={id}
                    aria-pressed={selected === id}
                    onClick={() => choose(id)}
                  >
                    {name(content.organos.find((o) => o.id === id))}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          className="organ-detail"
          tabIndex="-1"
          aria-live="polite"
          id={`organo-${organ.id}`}
        >
          <div>
            <span className="label">
              {t("ÓRGANO SELECCIONADO", "SELECTED BODY")} /{" "}
              {organ.sigla || "ME"}
            </span>
            <h3>{name(organ)}</h3>
            <p>{lang === "es" ? organ.rol : translations[organ.id][1]}</p>
            {organ.instagram?.map((profile) => (
              <a
                key={profile.usuario}
                href={`https://instagram.com/${profile.usuario}`}
              >
                {profile.nombre} ↗
              </a>
            ))}
          </div>
          <div>
            <span className="label">{t("FUNCIONES", "FUNCTIONS")}</span>
            <ul>
              {(lang === "es" ? organ.poderes : translations[organ.id][2]).map(
                (p) => (
                  <li key={p}>{p}</li>
                ),
              )}
            </ul>
            <p className="label">
              {t("ARTÍCULOS", "ARTICLES")} {organ.articulos}
            </p>
          </div>
        </div>
        <details className="index">
          <summary>{t("Ver todos los órganos", "See all bodies")}</summary>
          <div>
            {content.organos.map((o) => (
              <button key={o.id} onClick={() => choose(o.id)}>
                {name(o)} ↗
              </button>
            ))}
          </div>
        </details>
      </section>
      <section id="asociaciones" className="section">
        <div className="section-title">
          <span>02 /</span>
          <div>
            <h2>{t("Asociaciones", "Associations")}</h2>
            <p>
              {t(
                "Las asociaciones de carrera integran la Federación de Estudiantes.",
                "Degree associations make up the Student Federation.",
              )}
            </p>
          </div>
        </div>
        <div className="filters">
          <label>
            {t("Nombre o carrera", "Name or degree")}
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Buscar asociación…", "Search associations…")}
            />
          </label>
          <label>
            {t("Sede", "Campus")}
            <select value={sede} onChange={(e) => setSede(e.target.value)}>
              <option value="">{t("Todas las sedes", "All campuses")}</option>
              {sites.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <div
            className="tabs"
            role="group"
            aria-label={t("Vista del directorio", "Directory view")}
          >
            <button aria-pressed={!grouped} onClick={() => setGrouped(false)}>
              {t("Todas juntas", "All together")}
            </button>
            <button aria-pressed={grouped} onClick={() => setGrouped(true)}>
              {t("Por sede", "By campus")}
            </button>
          </div>
        </div>
        <div className="results-bar">
          <p role="status">
            {filtered.length} {t("asociaciones", "associations")}
          </p>
          {(search || sede) && (
            <button
              onClick={() => {
                setSearch("");
                setSede("");
              }}
            >
              {t("Limpiar filtros", "Clear filters")}
            </button>
          )}
        </div>
        <p role="status">
          {status ||
            (!filtered.length
              ? t(
                  "No hay coincidencias. Probá otra búsqueda.",
                  "No matches. Try another search.",
                )
              : "")}
        </p>
        {grouped ? (
          sites.map((s) => {
            const group = filtered.filter((e) => e.sede === s);
            return group.length ? (
              <div key={s}>
                <h3 className="campus">{s}</h3>
                <div className="association-grid">{group.map(card)}</div>
              </div>
            ) : null;
          })
        ) : (
          <div className="association-grid">{filtered.map(card)}</div>
        )}
      </section>
      <section id="historia" className="section">
        <div className="section-title">
          <span>03 /</span>
          <div>
            <h2>{t("Historia", "History")}</h2>
            <p>
              {t(
                "Reconocimiento profesional y participación estudiantil.",
                "Professional recognition and student participation.",
              )}
            </p>
          </div>
        </div>
        <ol className="timeline">
          {history.map((item) => (
            <li key={item.date}>
              <span>
                {item.date === "2026" ? t("Actualidad", "Today") : item.date}
              </span>
              <div>
                <h3>{item[lang][0]}</h3>
                <p>{item[lang][1]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="fuentes" className="section">
        <div className="section-title">
          <span>04 /</span>
          <div>
            <h2>{t("Fuentes", "Sources")}</h2>
            <p>
              {t(
                "Referencia normativa de 2022. Consultá la versión vigente antes de realizar un trámite.",
                "Regulatory reference from 2022. Check the current version before taking action.",
              )}
            </p>
          </div>
        </div>
        <ul className="source-list">
          {sources.map(([title, url]) => (
            <li key={url}>
              <a href={url}>{title} ↗</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
