"use client";

import { useState } from "react";
import { brands, type BrandId } from "@/data/services";
import { BRAND_LOGOS } from "./visuals";

const externalLink = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

/**
 * Vista "lista" de Servicios: las empresas en acordeón. Se abre una a la vez; Conectados TMK va
 * primero y parte abierta. El contenido se despliega con grid-rows 0fr → 1fr (sin medir alturas con JS).
 */
export default function AccordionStats() {
  const [open, setOpen] = useState<BrandId | null>("conectados");
  // Conectados TMK primero; el resto en el orden de los datos
  const list = [...brands].sort((a, b) => Number(b.id === "conectados") - Number(a.id === "conectados"));

  return (
    <ul data-anchor-focus className="self-start border-b border-navy/15">
      {list.map((b) => {
        const on = open === b.id;
        return (
          <li key={b.id} className="border-t border-navy/15">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`brand-panel-${b.id}`}
                onClick={() => setOpen(on ? null : b.id)}
                className="flex w-full items-center gap-5 py-6 text-left"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">{b.name}</span>
                  <span className="mt-1.5 block font-display text-[20px] font-semibold leading-tight tracking-tight text-navy sm:text-[24px]">
                    {b.tagline}
                  </span>
                </span>
                {/* flecha hacia abajo: al abrir gira y apunta hacia arriba */}
                <span
                  aria-hidden
                  className={`grid h-10 w-10 flex-none place-items-center rounded-full transition-[rotate,background-color,color] duration-300 ${
                    on ? "rotate-180 bg-navy text-white" : "bg-navy/[0.06] text-navy"
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>

            <div
              id={`brand-panel-${b.id}`}
              role="region"
              aria-label={b.name}
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
            >
              <div className="min-h-0 overflow-hidden" inert={!on}>
                <div className="grid gap-5 pb-7 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-7">
                  <span className="flex h-14 items-center">{BRAND_LOGOS[b.id]}</span>
                  <div>
                    <p className="text-[15px] leading-relaxed text-navy/75">{b.text}</p>
                    <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-navy/70">
                      {b.tags.join(" · ")}
                    </p>
                    <a
                      href={b.href}
                      {...externalLink(b.href)}
                      className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-navy underline-offset-4 hover:underline"
                    >
                      Conocer {b.name} <span aria-hidden>→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
