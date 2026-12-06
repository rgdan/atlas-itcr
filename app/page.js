"use client";
import { ViewTransition } from "react";
import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "./preferences";

function PortalMap({ institution, t }) {
  const labels = institution
    ? [
        t("Asamblea Institucional", "Institutional Assembly"),
        t("Consejo Institucional", "Institutional Council"),
        t("Rectoría", "Rector's Office"),
        t("Vicerrectorías", "Vice-rectorates"),
        t("Campus y centros", "Campuses & centers"),
      ]
    : [
        t("Estudiantado", "Students"),
        t("Asamblea Plebiscitaria", "Plebiscitary Assembly"),
        t("Consejo Ejecutivo", "Executive Council"),
        t("Consejos regionales", "Regional councils"),
        t("Fiscalía", "Comptroller"),
      ];
  return (
    <div className="portal-map" aria-hidden="true">
      <svg viewBox="0 0 560 280" fill="none">
        <path d="M38 30H170Q190 30 190 50V100Q190 120 210 120H350" />
        <path
          d={
            institution
              ? "M350 120V220Q350 240 330 240H270M350 120V60Q350 40 370 40H470"
              : "M190 120V220Q190 240 210 240H270M190 120H250Q270 120 270 100V60Q270 40 290 40H470"
          }
        />
        {[
          [38, 30],
          [190, 120],
          [350, 120],
          [270, 240],
          [470, 40],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 11 : 6} />
        ))}
      </svg>
      <span className="portal-station station-one">{labels[0]}</span>
      <span className="portal-station station-two">{labels[1]}</span>
      <span className="portal-station station-three">{labels[2]}</span>
      <span className="portal-station station-four">{labels[3]}</span>
      <span className="portal-station station-five">{labels[4]}</span>
    </div>
  );
}
export default function Home() {
  const { t } = useLanguage();
  useEffect(() => {
    if (
      /^#(organo-|asociacion-|organizacion|asociaciones|historia)/.test(
        location.hash,
      )
    )
      location.replace(
        `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/me/${location.hash}`,
      );
  }, []);
  return (
    <ViewTransition enter="route-in" exit="route-out" default="none">
      <main id="main" className="home wrap">
        <h1 className="sr-only">Atlas ITCR</h1>
        <div className="portals">
          <Link href="/me/" className="portal portal-me">
            <div className="portal-top">
              <span className="portal-tag">ME</span>
              <span className="portal-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <h2>
              {t("Movimiento", "Student")}
              <br />
              {t("estudiantil", "movement")}
            </h2>
            <PortalMap t={t} />
            <div className="portal-bottom">
              <span>
                {t(
                  "Órganos · Asociaciones · Historia",
                  "Bodies · Associations · History",
                )}
              </span>
              <span>
                {t("Explorar", "Explore")} <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
          <Link href="/itcr/" className="portal portal-itcr">
            <div className="portal-top">
              <span className="portal-tag">ITCR</span>
              <span className="portal-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <h2>
              {t("La", "The")}
              <br />
              {t("institución", "institution")}
            </h2>
            <PortalMap institution t={t} />
            <div className="portal-bottom">
              <span>
                {t(
                  "Gobierno · Escuelas · Campus",
                  "Governance · Schools · Campuses",
                )}
              </span>
              <span>
                {t("Explorar", "Explore")} <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </div>
      </main>
    </ViewTransition>
  );
}
