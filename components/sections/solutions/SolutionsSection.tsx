import { steps } from "@/data/solutions";
import StageBlock from "./parts/StageBlock";
import StageTabs from "./parts/StageTabs";

/* ---------- sección "Soluciones" (cadena de valor) ----------
 * Escritorio: la etapa elegida arriba y una fila de 5 pestañas abajo (StageTabs).
 * Celular/tablet: tarjetas en grilla (StageBlock); en tablet 2 arriba y 3 abajo.
 */

export default function SolutionsSection() {
  return (
    <section id="soluciones" className="relative bg-white pb-20 pt-20 text-navy md:pb-24 md:pt-24">
      <div className="container-page">
        {/* escritorio: el texto va junto al título (no al otro extremo), separado por la rayita */}
        <header data-reveal className="grid gap-6 lg:flex lg:items-end lg:gap-12 xl:gap-16">
          {/* el título no se achica (no se parte en 1024): el texto de al lado es el que se angosta */}
          <div className="lg:shrink-0">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-accent-ink xl:text-[12px]">
              <span className="h-px w-6 bg-accent xl:w-8" />
              Cadena de valor
            </p>
            <h2 className="mt-5 font-display text-[36px] font-semibold leading-[1.05] tracking-tight md:text-[44px] xl:text-[52px] lg:short:text-[42px] xl:short:text-[46px]">
              Del sponsor al <span className="text-accent">cliente final.</span>
            </h2>
          </div>
          {/* rayita vertical: separa el texto del título (solo escritorio, donde van lado a lado) */}
          <p className="max-w-110 text-[17px] leading-relaxed text-navy/75 lg:border-l lg:border-navy/15 lg:py-1 lg:pl-8 xl:text-[18px]">
            Acompañamos cada eslabón de la cadena: desde la idea del producto hasta la conversación con el cliente.
          </p>
        </header>

        <StageTabs />

        {/* celular y tablet: grilla (celular: 2 columnas; tablet: 2 arriba y 3 abajo) */}
        <ol className="mt-10 grid grid-cols-2 gap-x-5 sm:gap-x-8 md:mt-14 md:grid-cols-6 lg:hidden">
          {steps.map((s, i) => (
            <StageBlock key={s.title} step={s} i={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
