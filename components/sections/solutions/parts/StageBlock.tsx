import type { Step } from "@/data/solutions";

/**
 * Una etapa de la cadena, en la grilla de celular/tablet (en escritorio van las pestañas de
 * StageTabs). Tarjetas blancas con borde fino (los mismos tonos del resto del sitio); cada etapa abre con
 * línea fina, su ícono y su número. Celular: 2 columnas, la última (Producto) a lo ancho con el
 * ícono al lado; solo ícono, título y texto (etiquetas, párrafo extra y puntos aparecen desde sm). Tablet: las 2 primeras
 * arriba (más anchas) y las 3 siguientes abajo.
 */
export default function StageBlock({ step: s, i }: { step: Step; i: number }) {
  // tablet, grilla de 6 columnas: arriba 3 + 3, abajo 2 + 2 + 2
  const wide = i < 2;
  return (
    <li
      data-reveal
      className={`flex flex-col rounded-3xl border border-navy/10 bg-white p-4 sm:p-6 ${
        wide ? "md:col-span-3" : "md:col-span-2"
      } ${i === 4 ? "col-span-2" : ""}`}
    >
      {/* ícono en un círculo celeste suave + número de la etapa a la derecha. En Producto (a lo ancho
          en celular) el ícono va al lado del texto */}
      <div className={`flex gap-4 ${i === 4 ? "max-md:items-start" : "flex-col"} md:flex-col`}>
        <div className="flex items-center justify-between">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-navy/[0.04] text-accent-ink sm:h-12 sm:w-12">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-5 w-5 sm:h-6 sm:w-6">
              <path d={s.icon} />
            </svg>
          </span>
          <span className={`font-mono text-[11px] text-navy/70 ${i === 4 ? "max-md:hidden" : ""}`}>
            {String(i + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-[18px] font-semibold leading-tight tracking-tight sm:text-[26px] xl:text-[28px]">
            {s.title}
          </h3>
          <p className="mt-2 hidden font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-accent-ink sm:block sm:text-[11px]">
            {s.tags.join(" · ")}
          </p>
          <p
            className={`mt-2 text-[14px] leading-relaxed text-navy/75 sm:mt-3 sm:font-display sm:leading-[1.35] sm:tracking-tight sm:text-navy/80 ${
              wide ? "sm:text-[19px] xl:text-[22px]" : "sm:text-[18px] xl:text-[20px]"
            }`}
          >
            {s.text}
          </p>
        </div>
      </div>
      <p className="mt-3 hidden text-[16px] leading-relaxed text-navy/70 sm:block">{s.detail}</p>

      {/* mt-auto: las listas quedan alineadas abajo en cada fila aunque los textos midan distinto */}
      <ul className="mt-auto hidden pt-8 sm:block">
        {s.points.map((p) => (
          <li key={p} className="flex items-baseline gap-4 border-t border-navy/10 py-3 text-[16px] text-navy/75">
            <span aria-hidden className="h-px w-4 flex-none translate-y-[-4px] bg-accent" />
            {p}
          </li>
        ))}
      </ul>
    </li>
  );
}
