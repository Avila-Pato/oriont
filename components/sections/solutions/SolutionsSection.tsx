"use client"
import { steps } from "@/data/solutions";
import StageBlock from "./parts/StageBlock";
import StageTabs from "./parts/StageTabs";
import StageBlockCarrusel from "./parts/StageBlockCarrusel";
import { useState } from "react";

/* ---------- sección "Soluciones" (cadena de valor) ----------
 * Escritorio: la etapa elegida arriba y una fila de 5 pestañas abajo (StageTabs).
 * Celular/tablet: tarjetas en grilla (StageBlock); en tablet 2 arriba y 3 abajo.
 */

export default function SolutionsSection() {
  const [vista, setVista] = useState<"grid" | "lista">("grid")
  
  return (
    <section id="soluciones" className="relative bg-white pb-12 pt-20 text-navy md:pb-14 md:pt-24">
      <div className="container-page">
        {/* escritorio: el texto va junto al título (no al otro extremo), separado por la rayita */}
        <header data-reveal className="grid gap-6 lg:grid-cols-5 lg:items-end lg:gap-x-5">
          {/* misma grilla de 5 columnas que el panel de la etapa: el título ocupa 3 y el texto las 2 de
              la derecha, así queda a la par con la foto de abajo */}
          <div className="lg:col-span-3">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-accent-ink xl:text-[12px]">
              <span className="h-px w-6 bg-accent xl:w-8" />
              Cadena de valor
            </p>
            <h2 className="mt-5 font-display text-[36px] font-semibold leading-[1.05] tracking-tight md:text-[44px] xl:text-[52px] lg:short:text-[42px] xl:short:text-[46px]">
              Del sponsor al <span className="text-accent">cliente final.</span>
            </h2>
          </div>
          {/* escritorio: la rayita vertical queda justo sobre el borde izquierdo de la foto (mismo margen
              interno que las columnas del panel: px-5 / xl:px-6) */}
          <p className="max-w-110 text-[17px] leading-relaxed text-navy/75 lg:col-span-2 lg:mx-5 lg:max-w-none lg:border-l lg:border-navy/15 lg:py-1 lg:pl-8 xl:mx-6 xl:text-[18px]">
            Acompañamos cada eslabón de la cadena: desde la idea del producto hasta la conversación con el cliente.
          </p>
        </header>

        <StageTabs />

        {/* celular y tablet: grilla (celular: 2 columnas; tablet: 2 arriba y 3 abajo) o carrusel */}
        {vista === "grid" ? (
          <ol className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:mt-14 md:grid-cols-6 lg:hidden pb-3">
            {steps.map((s, i) => (
              <StageBlock key={s.title} step={s} i={i} />
            ))}
          </ol>
        ) : (
          <StageBlockCarrusel steps={steps} />
        )}

        <div className="p-4  bg-yellow-100 rounded-2xl text-center md:hidden block">
        <button onClick={() => setVista((v) => (v === "grid" ? "lista" : "grid"))}>Cambiar vista</button>
        </div>


      </div>
    </section>
  );
}
