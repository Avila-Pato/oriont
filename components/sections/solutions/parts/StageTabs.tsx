"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { steps } from "@/data/solutions";

/** Tiempo que se muestra cada etapa en el avance automático. */
const AUTO_MS = 6500;

/**
 * Escritorio: la etapa elegida arriba (texto grande, etiquetas y sus 3 puntos) y abajo la fila de
 * 5 pestañas. Los 3 puntos se alinean con las pestañas 03, 04 y 05 (misma grilla de 5 columnas).
 * Todas las etapas están montadas en la misma celda de la grilla, una encima de otra: el alto es
 * siempre el de la más alta, así cambiar de etapa no mueve las pestañas (sin CLS). Solo cambia la
 * opacidad y un pequeño desplazamiento (transform).
 *
 * Avance automático: con la sección a la vista y sin nadie usándola, las etapas pasan solas. La
 * línea bajo la pestaña activa se llena como barra de tiempo (animación CSS de scale) y al terminar
 * pasa a la siguiente (onAnimationEnd, sin timers). Se detiene con el mouse sobre las pestañas o el foco de teclado dentro,
 * y queda apagado con movimiento reducido. Las etapas ya recorridas dejan su línea marcada: se lee
 * la cadena hasta la etapa actual.
 */
export default function StageTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hold, setHold] = useState(false); // mouse encima o foco dentro
  const [reduced, setReduced] = useState(true); // hasta saberlo, sin avance automático

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const auto = !reduced && !hold;

  // flechas izquierda/derecha entre pestañas (patrón de tabs accesible)
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + steps.length) % steps.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      ref={root}
      className="mt-12 hidden lg:block xl:mt-14 short:mt-6"
      // pausa con teclado (foco visible dentro); el clic con mouse no la deja pausada para siempre
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
    >
      <div className="grid">
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <div
              key={s.title}
              id={`stage-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`stage-tab-${i}`}
              inert={!on}
              // relevo sin cruce: la que sale se apaga rápido (150 ms, sin moverse) y la que entra
              // espera a que termine para subir y aparecer; así los textos nunca se ven encimados
              className={`col-start-1 row-start-1 grid grid-cols-5 content-start gap-x-5 *:px-5 xl:*:px-6 transition-[opacity,translate] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                on ? "opacity-100 delay-150 duration-500" : "pointer-events-none translate-y-2 opacity-0 delay-0 duration-150"
              }`}
            >
              <div className="col-span-3">
                <p className="font-display text-[30px] leading-[1.25] tracking-tight text-navy xl:text-[36px] short:text-[24px] xl:short:text-[28px]">{s.text}</p>
                <p className="mt-5 max-w-160 text-[18px] leading-relaxed text-navy/75 xl:text-[20px] short:mt-3 short:text-[17px] xl:short:text-[18px]">{s.detail}</p>
              </div>
              {/* columna derecha (bajo las pestañas 04–05): la foto de la etapa. Toma el alto del texto de
                  la izquierda (self-stretch + h-full), con un mínimo; recorte con object-cover */}
              <div className="col-span-2 self-stretch pt-2">
                <div className="relative h-full min-h-44 overflow-hidden rounded-2xl bg-ice/60">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1600px) 600px, 38vw"
                    placeholder="blur"
                    className="object-cover"
                    style={s.imagePos ? { objectPosition: s.imagePos } : undefined}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div role="tablist" aria-label="Etapas de la cadena de valor" className="mt-10 grid grid-cols-5 gap-x-5 short:mt-5"
        onKeyDown={onKey}
        // pausa solo con el mouse sobre las pestañas (leer el texto de arriba no la detiene)
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
      >
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`stage-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`stage-panel-${i}`}
              tabIndex={on ? 0 : -1}
              // cambia al pasar el mouse (el clic y el foco con teclado también la eligen)
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="group relative flex cursor-pointer flex-col px-5 pb-5 pt-5 text-left short:pb-4 short:pt-4 xl:px-6"
            >
              {/* fondo de la activa: celeste suave que aparece con opacidad (sin repintar el color) */}
              <span
                aria-hidden
                className={`absolute inset-0 rounded-t-2xl bg-ice/60 transition-opacity duration-300 motion-reduce:transition-none ${
                  on ? "opacity-100" : "opacity-0"
                }`}
              />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="relative h-6 w-6 text-accent-ink">
                <path d={s.icon} />
              </svg>
              <span
                className={`relative mt-3 block min-h-[2.3em] short:mt-2 font-display text-[22px] font-semibold leading-[1.15] tracking-tight transition-colors duration-200 xl:text-[28px] short:text-[21px] xl:short:text-[24px] ${
                  on ? "text-navy" : "text-navy/70 group-hover:text-navy"
                }`}
              >
                {s.title}
              </span>
              <span className="relative mt-4 font-mono text-[12px] uppercase leading-relaxed tracking-[0.1em] text-navy/70 xl:tracking-[0.18em] short:mt-3">
                {s.tags.join(" · ")}
              </span>
              {/* la cadena: una línea fina continua bajo las 5 pestañas (cruza el espacio entre ellas).
                  Las etapas ya recorridas quedan marcadas; la activa se llena en marino (scale, sin reflow) */}
              <span aria-hidden className={`absolute bottom-0 left-0 h-px bg-navy/15 ${i < steps.length - 1 ? "-right-5" : "right-0"}`} />
              <span
                aria-hidden
                className={`absolute bottom-0 left-0 h-px origin-left bg-navy/45 transition-[scale] duration-500 motion-reduce:transition-none ${
                  i < steps.length - 1 ? "-right-5" : "right-0"
                } ${i < active ? "scale-x-100" : "scale-x-0"}`}
              />
              {on && auto ? (
                // barra de tiempo: al llenarse pasa a la siguiente etapa; fuera de pantalla queda en pausa
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-navy animate-[stage-fill_linear_forwards]"
                  style={{ animationDuration: `${AUTO_MS}ms`, animationPlayState: inView ? "running" : "paused" }}
                  onAnimationEnd={() => setActive((a) => (a + 1) % steps.length)}
                />
              ) : (
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-navy transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    on ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
