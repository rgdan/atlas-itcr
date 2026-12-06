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
      <div className="choices">
        <Link className="choice" href="/me/">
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
