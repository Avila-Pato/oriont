import type { CSSProperties } from "react";

import { SPONSORS } from "@/data/sponsors";

import { CELL_ENTRANCE } from "./cellEntrance";
import SponsorLogo from "./SponsorLogo";

/**
 * Celular y tablet: el muro de marcas en una grilla compacta (en escritorio va el abanico de
 * SponsorCircuit). 3 columnas en celular y 4 en tablet, celdas bajas separadas por líneas finas.
 * Mismas celdas que el abanico (data-logo-cell + data-sponsor): SponsorScrollColor las enciende y
 * SponsorsReveal las hace entrar en ola. La clase lg:hidden es la que ambos usan para saber que
 * esta es la versión de celular: no quitarla.
 */
export default function SponsorGrid() {
  return (
    <ul
      data-sponsor-grid
      aria-label="Marcas que confían en Oriont"
      className="grid grid-cols-3 border-l border-t border-navy/10 [--logo-h:16px] sm:grid-cols-4 sm:[--logo-h:22px] lg:hidden"
    >
      {SPONSORS.map((s, i) => (
        <li key={s.name} className="border-b border-r border-navy/10">
          <span
            data-logo-cell
            data-sponsor={i}
            className={`group flex h-16 items-center justify-center px-2.5 sm:h-20 sm:px-4 ${CELL_ENTRANCE}`}
            style={{ "--i": i } as CSSProperties}
          >
            <SponsorLogo {...s} sizes="(min-width: 640px) 140px, 100px" />
          </span>
        </li>
      ))}
    </ul>
  );
}
