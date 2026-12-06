"use client";
import Link from "next/link";
import { useLanguage } from "../preferences";
import data from "../../data/tec.json";
function Branch({ node, lang, t }) {
  const children = data.nodes.filter((n) => n.parentId === node.id);
  return (
    <li id={node.id}>
      <div className="tree-node">
        <strong>{node.name[lang]}</strong>
        {node.relation && <span>{node.relation[lang]}</span>}
      </div>
      {children.length > 0 && (
        <ul>
          {children.map((child) => (
            <Branch key={child.id} node={child} lang={lang} t={t} />
          ))}
        </ul>
      )}
    </li>
  );
}
export default function Institution() {
  const { lang, t } = useLanguage();
  return (
    <main id="main" className="wrap">
      <div className="page-top">
        <Link href="/">← {t("Elegir estructura", "Choose a structure")}</Link>
        <span>02 / TEC</span>
      </div>
      <section className="page-hero">
        <p className="eyebrow">TEC ATLAS / {t("INSTITUCIÓN", "INSTITUTION")}</p>
        <h1>{data.meta.title[lang]}.</h1>
        <p className="intro">
          {t(
            "Un mapa de sus órganos, dependencias y relaciones.",
            "A map of its bodies, units and relationships.",
          )}
        </p>
        <nav className="section-nav" aria-label={t("Secciones", "Sections")}>
          <a href="#estructura">{t("Estructura", "Structure")}</a>
          <a href="#fuentes">{t("Fuentes", "Sources")}</a>
        </nav>
      </section>
      <section className="section" id="estructura">
        <div className="section-title">
          <span>01 /</span>
          <div>
            <h2>{t("Estructura institucional", "Institutional structure")}</h2>
            <p>
              {t(
                "Organigrama actualizado a diciembre de 2025",
                "Organization chart updated December 2025",
              )}
            </p>
          </div>
        </div>
        <p className="scope">{data.meta.scope[lang]}</p>
        <ul className="tree">
          {data.nodes
            .filter((n) => !n.parentId)
            .map((node) => (
              <Branch key={node.id} node={node} lang={lang} t={t} />
            ))}
        </ul>
      </section>
      <section className="section" id="fuentes">
        <div className="section-title">
          <span>02 /</span>
          <div>
            <h2>{t("Fuentes", "Sources")}</h2>
            <p>
              {t(
                "Consultá los documentos oficiales para conocer el detalle y las actualizaciones.",
                "Consult the official documents for details and updates.",
              )}
            </p>
          </div>
        </div>
        <ul className="source-list">
          {data.meta.sources.map((source) => (
            <li key={source.id}>
              <a href={source.url}>{source.title} ↗</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
