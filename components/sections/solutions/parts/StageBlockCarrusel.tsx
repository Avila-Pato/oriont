"use client";

import { useRef, type MouseEvent } from "react";
import type { Step } from "@/data/solutions";

/**
 * Vista alternativa de celular/tablet: las 5 etapas en un carrusel horizontal.
 * - Con el dedo se desliza solo (scroll nativo + scroll-snap: cada tarjeta se detiene al borde).
 * - Con el mouse se puede arrastrar: mientras se arrastra se apaga el snap y al soltar vuelve,
 *   así el carrusel se acomoda en la tarjeta más cercana.
 */
export default function StageBlockCarrusel({ steps }: { steps: Step[] }) {
  const carouselRef = useRef<HTMLOListElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: MouseEvent<HTMLOListElement>) => {
    const el = carouselRef.current;
    if (!el) return;
    isDragging.current = true;
    startX.current = e.pageX;
    scrollLeft.current = el.scrollLeft;
    el.style.scrollSnapType = "none"; // sin snap mientras se arrastra (si no, "salta")
    el.style.cursor = "grabbing";
  };

  const handleMouseMove = (e: MouseEvent<HTMLOListElement>) => {
    const el = carouselRef.current;
    if (!isDragging.current || !el) return;
    e.preventDefault(); // que no seleccione texto al arrastrar
    const walk = e.pageX - startX.current;
    el.scrollLeft = scrollLeft.current - walk;
  };

  const stopDragging = () => {
    const el = carouselRef.current;
    if (!isDragging.current || !el) return;
    isDragging.current = false;
    el.style.scrollSnapType = ""; // vuelve el snap: se acomoda en la tarjeta más cercana
    el.style.cursor = "";
  };

  return (
    <div className="mt-10 md:mt-14 lg:hidden">
      <ol
        ref={carouselRef}
        aria-label="Etapas de la cadena de valor"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        // -mx / px: el carrusel llega al borde de la pantalla, pero la primera tarjeta queda alineada
        // con el resto del contenido (scroll-px hace lo mismo al detenerse)
        className="-mx-4 flex cursor-grab snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 select-none [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="flex w-[82%] flex-none snap-start flex-col rounded-3xl border border-navy/10 bg-white p-6 sm:w-[58%] sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-navy/[0.04] text-accent-ink">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-5 w-5">
                  <path d={s.icon} />
                </svg>
              </span>
              <span className="font-mono text-[11px] text-navy/70">
                {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 font-display text-[22px] font-semibold leading-tight tracking-tight sm:text-[26px]">
              {s.title}
            </h3>
            <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-accent-ink sm:text-[11px]">
              {s.tags.join(" · ")}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-navy/75">{s.text}</p>

            {/* mt-auto: la lista queda al pie aunque los textos midan distinto */}
            <ul className="mt-auto pt-6">
              {s.points.map((p) => (
                <li key={p} className="flex items-baseline gap-3 border-t border-navy/10 py-2.5 text-[14px] text-navy/75">
                  <span aria-hidden className="h-px w-3 flex-none translate-y-[-4px] bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
