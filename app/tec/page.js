"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../preferences";
import chart from "../../data/tec-chart.json";
import { normalize } from "../../assets/js/directory.js";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const labels = chart.labels;

export default function Institution() {
  const { lang, t } = useLanguage();
  const [zoom, setZoom] = useState(0.45);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const viewport = useRef(null);
  const drag = useRef(null);
  useEffect(() => {
    fit();
  }, []);
  const results = search.trim()
    ? labels.filter((item) =>
        normalize(
          `${item.label} ${item.english} ${item.campus || ""}`,
        ).includes(normalize(search.trim())),
      )
    : [];

  useEffect(() => {
    if (!selected || !viewport.current) return;
    const box = viewport.current;
    box.scrollTo({
      left: (selected.x + selected.width / 2) * zoom - box.clientWidth / 2,
      top: (selected.y + selected.height / 2) * zoom - box.clientHeight / 2,
    });
  }, [selected, zoom]);

  function changeZoom(value) {
    const next = Math.max(0.2, Math.min(6, value));
    const box = viewport.current;
    const center = box && {
      x: (box.scrollLeft + box.clientWidth / 2) / zoom,
      y: (box.scrollTop + box.clientHeight / 2) / zoom,
    };
    setZoom(next);
    if (center && !selected)
      requestAnimationFrame(() =>
        box.scrollTo({
          left: center.x * next - box.clientWidth / 2,
          top: center.y * next - box.clientHeight / 2,
        }),
      );
  }

  function fit() {
    const box = viewport.current;
    setSelected(null);
    setZoom(
      Math.min(
        (box.clientWidth - 32) / chart.width,
        (box.clientHeight - 32) / chart.height,
      ),
    );
    box.scrollTo(0, 0);
  }

  return (
    <main id="main" className="wrap institution-page">
      <Link className="back-link" href="/">
        ← {t("Elegir estructura", "Choose a structure")}
      </Link>
      <div className="page-heading">
        <div>
          <h1>{t("Organización del TEC", "TEC organization")}</h1>
          <p>
            {t(
              "Organigrama completo · diciembre de 2025",
              "Complete organization chart · December 2025",
            )}
          </p>
        </div>
        <a
          className="text-button"
          href={`${basePath}/diagrams/tec-2025.pdf`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("Abrir PDF", "Open PDF")} ↗
        </a>
      </div>
      <section
        className="chart-panel"
        aria-label={t(
          "Organigrama institucional completo",
          "Complete institutional organization chart",
        )}
      >
        <div className="chart-toolbar">
          <label className="chart-search">
            {t("Buscar en el organigrama", "Find a unit")}
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t(
                "Escuela, oficina, campus…",
                "School, office, campus…",
              )}
            />
          </label>
          <div
            className="zoom-controls"
            role="group"
            aria-label={t("Zoom del organigrama", "Chart zoom")}
          >
            <button
              aria-label={t("Alejar", "Zoom out")}
              onClick={() => changeZoom(zoom / 1.5)}
              disabled={zoom <= 0.2}
            >
              −
            </button>
            <output aria-live="polite">{Math.round(zoom * 100)}%</output>
            <button
              aria-label={t("Acercar", "Zoom in")}
              onClick={() => changeZoom(zoom * 1.5)}
              disabled={zoom >= 6}
            >
              +
            </button>
            <button className="fit-button" onClick={fit}>
              {t("Ver completo", "Fit all")}
            </button>
          </div>
        </div>
        {search.trim() && (
          <div className="chart-results">
            <p role="status">
              {results.length
                ? `${results.length} ${t("coincidencias", "matches")}`
                : t("Sin coincidencias", "No matches")}
            </p>
            <div>
              {results.map((item) => (
                <button
                  key={item.id}
                  aria-pressed={selected?.id === item.id}
                  onClick={() => {
                    setSelected(item);
                    setZoom(3);
                  }}
                >
                  {lang === "en" && item.english ? item.english : item.label}
                  {item.campus && ` (${item.campus})`}
                </button>
              ))}
            </div>
          </div>
        )}
        <div
          ref={viewport}
          className="chart-viewport"
          role="region"
          tabIndex="0"
          aria-label={t(
            "Organigrama: desplazá para recorrer y usá los controles para ampliar",
            "Organization chart: scroll to navigate and use the controls to zoom",
          )}
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            drag.current = {
              x: event.clientX,
              y: event.clientY,
              left: event.currentTarget.scrollLeft,
              top: event.currentTarget.scrollTop,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!drag.current) return;
            event.currentTarget.scrollLeft =
              drag.current.left - event.clientX + drag.current.x;
            event.currentTarget.scrollTop =
              drag.current.top - event.clientY + drag.current.y;
          }}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
        >
          <div
            className="official-chart"
            style={{ width: chart.width * zoom, height: chart.height * zoom }}
          >
            <img
              src={`${basePath}/diagrams/tec-2025.svg`}
              width={chart.width * zoom}
              height={chart.height * zoom}
              draggable="false"
              alt={t(
                "Organigrama completo del TEC: gobierno, rectoría, vicerrectorías, escuelas, oficinas, campus y centros académicos. Incluye la leyenda de relaciones del documento original.",
                "Complete official TEC chart, in Spanish: governance, rectorate, vice rectorates, schools, offices, campuses, academic centers, and the original relationship legend.",
              )}
            />
            {selected && (
              <div
                className="chart-highlight"
                aria-hidden="true"
                style={{
                  left: selected.x * zoom,
                  top: selected.y * zoom,
                  width: selected.width * zoom,
                  height: selected.height * zoom,
                }}
              />
            )}
          </div>
        </div>
        <div className="chart-caption">
          <span>
            {t(
              "Arrastrá o desplazá para recorrer el mapa.",
              "Drag or scroll to move around the chart.",
            )}
          </span>
          <span>
            {t(
              "Documento original completo",
              "Complete original document (Spanish)",
            )}
          </span>
        </div>
      </section>
    </main>
  );
}
