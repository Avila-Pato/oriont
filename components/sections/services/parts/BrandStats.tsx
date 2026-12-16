"use client";

import { useEffect, useRef } from "react";
import type { BrandStat } from "@/data/services";

const fmt = (v: number, d = 0) => v.toFixed(d).replace(".", ",");
const DURATION = 1600;

/**
 * Cifras del grupo: cuentan desde cero la primera vez que entran en pantalla. El HTML trae el
 * valor final (sin JS o con movimiento reducido se ve tal cual). El valor final, invisible,
 * reserva el ancho de cada número: el contador va encima y no empuja nada (sin CLS).
 */
export default function BrandStats({ stats }: { stats: BrandStat[] }) {
  const wrap = useRef<HTMLDListElement>(null);
  const nums = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const set = (p: number) =>
      stats.forEach((s, i) => {
        const n = nums.current[i];
        if (n) n.textContent = fmt(s.value * p, s.decimals);
      });
    // arranca en cero solo si todavía no se ve (si ya está a la vista, se deja el valor final)
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    set(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / DURATION);
          set(1 - Math.pow(1 - k, 3)); // ease-out
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      set(1);
    };
  }, [stats]);

  // AÑOS, PERSONAS CLIENTES, PRECENTACION
  return (
    <dl ref={wrap} className="grid grid-cols-3">
      {stats.map((s, i) => (
        <div key={s.label} className={i > 0 ? "border-l border-navy/10 pl-4 sm:pl-6" : "pr-4 sm:pr-6"}>
          <dt className="sr-only">{s.label}</dt>
          <dd className="whitespace-nowrap font-display text-[34px] font-semibold leading-none tracking-tight xl:text-[44px]">
            <span className="text-accent">{s.prefix}</span>
            <span className="relative inline-block">
              <span aria-hidden className="invisible">
                {fmt(s.value, s.decimals)}
              </span>
              <span
                ref={(n) => {
                  nums.current[i] = n;
                }}
                className="absolute left-0 top-0"
              >
                {fmt(s.value, s.decimals)}
              </span>
            </span>
            <span className="text-accent">{s.suffix}</span>
          </dd>
          <dd className="mt-3 text-[14px] font-medium">{s.label}</dd>
          <dd className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-navy/70">{s.sub}</dd>
        </div>
      ))}
    </dl>
  );
}
