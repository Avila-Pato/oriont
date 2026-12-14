import type { Step } from "@/data/solutions";

/**
 * Una etapa de la cadena, en la grilla de celular/tablet (en escritorio van las pestañas de
 * StageTabs). Estilo editorial, igual que el escritorio: sin tarjetas, cada etapa abre con una
 * línea fina y su número. Celular: 2 columnas, la última (Producto) a lo ancho; solo número,
 * título y texto (etiquetas, párrafo extra y puntos aparecen desde sm). Tablet: las 2 primeras
 * arriba (más anchas) y las 3 siguientes abajo.
 */
export default function StageBlock({ step: s, i }: { step: Step; i: number }) {
  // tablet, grilla de 6 columnas: arriba 3 + 3, abajo 2 + 2 + 2
  const wide = i < 2;
  return (
    <li
      data-reveal
      className={`flex flex-col border-t border-navy/20 pb-8 pt-4 sm:pb-10 sm:pt-6 ${
        wide ? "md:col-span-3" : "md:col-span-2"
      } ${i === 4 ? "col-span-2" : ""}`}
    >
      <p className="flex items-baseline gap-3 font-mono text-[12px] text-accent-ink">
        {String(i + 1).padStart(2, "0")}
        <span className="hidden uppercase tracking-[0.2em] text-navy/70 sm:inline">{s.tags.join(" · ")}</span>
      </p>
      <h3 className="mt-3 font-display text-[19px] font-semibold leading-tight tracking-tight sm:mt-4 sm:text-[26px] xl:text-[28px]">
        {s.title}
      </h3>
      <p
        className={`mt-2 font-display leading-[1.35] tracking-tight text-navy/80 sm:mt-3 ${
          wide ? "text-[15px] sm:text-[19px] xl:text-[22px]" : "text-[15px] sm:text-[18px] xl:text-[20px]"
        }`}
      >
        {s.text}
      </p>
      <p className="mt-3 hidden text-[16px] leading-relaxed text-navy/70 sm:block">{s.detail}</p>

      {/* mt-auto: las listas quedan alineadas abajo en cada fila aunque los textos midan distinto */}
      <ul className="mt-auto hidden border-b border-navy/10 pt-8 sm:block">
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
