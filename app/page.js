"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "./preferences";
export default function Home() {
  const { t } = useLanguage();
  useEffect(() => {
    if (
      /^#(organo-|asociacion-|organizacion|asociaciones|historia|fuentes)/.test(
        location.hash,
      )
    )
      location.replace(
        `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/me/${location.hash}`,
      );
  }, []);
  return (
    <main id="main" className="wrap home">
      <div className="eyebrow">
        <span>01 / {t("Punto de partida", "Starting point")}</span>
        <span>TEC · COSTA RICA</span>
      </div>
      <h1>
        {t(
          "Entendé cómo se organiza el TEC.",
          "Understand how TEC is organized.",
        )}
      </h1>
      <p className="intro">
        {t(
          "Dos estructuras, una comunidad. Elegí por dónde querés empezar.",
          "Two structures, one community. Choose where you want to start.",
        )}
      </p>
      <div className="choices">
        <Link className="choice" href="/me/">
          <span className="number">01 / ME</span>
          <div>
            <h2>{t("Movimiento estudiantil", "Student movement")}</h2>
            <p>
              {t(
                "Órganos, asociaciones de carrera e historia del movimiento estudiantil.",
                "Bodies, degree associations and the history of the student movement.",
              )}
            </p>
          </div>
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
        <Link className="choice" href="/tec/">
          <span className="number">02 / TEC</span>
          <div>
            <h2>{t("Institución TEC", "TEC institution")}</h2>
            <p>
              {t(
                "La estructura institucional, sus órganos y sus relaciones.",
                "The institutional structure, its bodies and their relationships.",
              )}
            </p>
          </div>
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </main>
  );
}
