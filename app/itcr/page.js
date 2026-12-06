"use client";
import { ViewTransition } from "react";
import AtlasExplorer from "../atlas-explorer";
import { useLanguage } from "../preferences";
import data from "../../data/tec.json";
const views = data.mapa.map((v) => ({
  id: v.id,
  name: v.nombre,
  groups: v.grupos.map((g) => ({
    source: g.origen,
    targets: g.destinos,
    action: g.accion,
    kind: g.tipo,
  })),
}));
export default function Institution() {
  const { t } = useLanguage();
  return (
    <ViewTransition enter="route-in" exit="route-out" default="none">
      <main id="main">
        <AtlasExplorer
          mode="itcr"
          nodes={data.nodes}
          views={views}
          initial="rectoria"
        />
        <div
          className="chart-key wrap"
          aria-label={t("Tipos de conexión", "Connection types")}
        >
          <span className="key-solid">
            {t("Dependencia o estructura", "Reporting or structure")}
          </span>
          <span className="key-dashed">
            {t("Coordinación y asesoría", "Coordination and advice")}
          </span>
          <span className="key-dotted">
            {t("Independencia funcional", "Functional independence")}
          </span>
          <time dateTime="2025-12">
            {t("Organigrama · diciembre 2025", "Chart · December 2025")}
          </time>
        </div>
      </main>
    </ViewTransition>
  );
}
