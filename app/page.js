"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "./preferences";

function StructurePreview({ institutional = false }) {
  const { t } = useLanguage();
  return (
    <svg
      className="selector-preview"
      viewBox="0 0 440 250"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="preview-line"
        d="M220 85V126M85 126H355M85 126V161M220 126V161M355 126V161"
      />
      <rect
        className="preview-root"
        x="150"
        y="30"
        width="140"
        height="55"
        rx="13"
      />
      {[25, 160, 295].map((x) => (
        <rect
          className="preview-node"
          key={x}
          x={x}
          y="161"
          width="120"
          height="50"
          rx="11"
        />
      ))}
      <text x="220" y="64" textAnchor="middle">
        {institutional ? "ITCR" : "ME"}
      </text>
      {(institutional
        ? [
            t("Docencia", "Teaching"),
            t("Vida estudiantil", "Student life"),
            t("Investigación", "Research"),
          ]
        : [
            t("Asambleas", "Assemblies"),
            t("Consejos", "Councils"),
            t("Asociaciones", "Associations"),
          ]
      ).map((label, index) => (
        <text
          className="preview-label"
          key={label}
          x={85 + index * 135}
          y="191"
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
    </svg>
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
    <main
      id="main"
      className="wrap home"
      aria-label={t("Elegí una estructura", "Choose a structure")}
    >
      <div className="choices">
        <Link className="choice choice-me" href="/me/">
          <StructurePreview />
          <div className="choice-copy">
            <h1>{t("Movimiento estudiantil", "Student movement")}</h1>
            <p>
              {t(
                "Órganos, asociaciones e historia.",
                "Bodies, associations and history.",
              )}
            </p>
            <span className="choice-action">
              {t("Ver organización", "View organization")}{" "}
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
        <Link className="choice choice-tec" href="/itcr/">
          <StructurePreview institutional />
          <div className="choice-copy">
            <h2>{t("Institución ITCR", "ITCR institution")}</h2>
            <p>
              {t(
                "El organigrama institucional completo.",
                "The complete institutional organization chart.",
              )}
            </p>
            <span className="choice-action">
              {t("Ver organigrama", "View organization chart")}{" "}
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      </div>
    </main>
  );
}
