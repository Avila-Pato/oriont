"use client"
import { brands, type BrandId } from "@/data/services";
import { BRAND_LOGOS } from "./parts/visuals";
import BrandStats from "./parts/BrandStats";
import { useState } from "react";
import AccordionStats from "./parts/accordionStats";

/* ---------- sección "Servicios": empresas del grupo ----------
 * Escritorio: a la izquierda el encabezado (arriba) y el texto con las tres rayitas de color de
 * las empresas (abajo); a la derecha una fila por empresa: logo, número y nombre, bajada, texto y
 * flecha al sitio. Las dos columnas arrancan con una línea marina y cierran con una gris. Bajo el
 * título, las cifras del grupo (cuentan al entrar en pantalla).
 * Cada rayita de color es una empresa: al pasar el mouse por su fila, la rayita se alarga y las
 * otras se apagan (solo CSS, con :has() sobre la sección; sin JS).
 * Celular/tablet: una columna (encabezado, cifras, texto y filas).
 */

/** los sitios de las otras empresas se abren en otra pestaña; los anclas internos no */
const externalLink = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

const pad = (i: number) => String(i + 1).padStart(2, "0");

// color de la rayita de cada empresa (va en el orden de la lista)
const DASH: Record<BrandId, string> = { conectados: "bg-accent", oriont: "bg-navy", dental: "bg-accent/45" };

// Rayita de la fila `i` bajo el mouse: la suya se alarga (scale, cabe en el espacio entre rayitas)
// y las demás se apagan. Clases escritas enteras para que Tailwind las encuentre.
const DASH_ON = [
  "[#servicios:has([data-row='0']:hover)_&]:scale-x-130",
  "[#servicios:has([data-row='1']:hover)_&]:scale-x-130",
  "[#servicios:has([data-row='2']:hover)_&]:scale-x-130",
];
// se apaga solo si el mouse está sobre OTRA fila (sin depender del orden de las clases)
const DASH_DIM = [
  "[#servicios:has([data-row]:not([data-row='0']):hover)_&]:opacity-25",
  "[#servicios:has([data-row]:not([data-row='1']):hover)_&]:opacity-25",
  "[#servicios:has([data-row]:not([data-row='2']):hover)_&]:opacity-25",
];

const stats = brands.find((b) => b.stats)?.stats;

export default function ServicesSection() {
  const [vista, setVista] = useState<"grid" | "lista">("grid")
  
  return (
    <section id="servicios" className="relative bg-white pb-12 pt-8 text-navy md:pb-14 md:pt-10">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-0">
        {/* sin espacio entre columnas: las líneas de arriba y de abajo corren de lado a lado sin cortarse
            (la separación la da el relleno derecho de esta columna) */}
        <div className="flex flex-col pt-8  lg:pb-8 lg:pr-12 xl:pr-16">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-accent-ink xl:text-[12px]">
            <span className="h-px w-6 bg-accent xl:w-8" />
            Nuestras empresas
          </p>
          <h2 className="mt-8 font-display text-[36px] font-semibold leading-[1.05] tracking-tight md:text-[44px] xl:text-[52px]">
            Así llegamos a <br className="hidden lg:block" />
            tus <span className="text-accent">clientes</span>
          </h2>

          {stats && (
            <div className="mt-12 max-w-[460px] xl:mt-14">
              <BrandStats stats={stats} />
            </div>
          )}

          {/* mt-auto: en escritorio el texto baja hasta el pie de la columna */}
          <div className="mt-8 lg:mt-auto lg:pt-16">
            <p className="max-w-[420px] text-[15px] leading-relaxed text-navy/75 xl:text-[16px]">
              Tres empresas especializadas que trabajan como un solo equipo. Oriont estructura el producto junto al
              sponsor, Conectados TMK lo lleva al cliente con equipos de venta y servicio, y Dental Assist suma
              asistencia dental con red de prestadores a nivel nacional.
            </p>
            <div aria-hidden className="mt-7 flex gap-4">
              {brands.map((b, i) => (
                <span
                  key={b.id}
                  className={`h-[3px] w-6 origin-left rounded-full transition-[scale,opacity] duration-300 ${DASH[b.id]} ${DASH_DIM[i]} ${DASH_ON[i]}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* al llegar desde el menú (#servicios) las filas quedan enteras a la vista.
            Celular y tablet: una debajo de la otra, a lo ancho (Oriont al final);
            escritorio: una fila por empresa, en el orden de los datos */}
        {/* vista "grid": filas con logo; vista "lista": acordeón (AccordionStats) */}
        {vista === "grid" ? (
        <ol data-anchor-focus className="flex flex-col lg:block">
          {brands.map((b, i) => (
            <li
            key={b.id}
              data-row={i}
              className={`border-t border-navy/20 ${i === 0 ? "lg:border-t-0" : ""} ${
                b.id === "oriont" ? "order-last lg:order-none" : ""
              }`}
            >
              <a
                href={b.href}
                {...externalLink(b.href)}
                className="group relative grid grid-cols-1 items-center gap-x-5 gap-y-4 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-y-5 sm:py-8 lg:grid-cols-[170px_minmax(0,1fr)_auto] lg:gap-x-7 xl:grid-cols-[210px_minmax(0,1fr)_auto] xl:py-10 lg:short:py-6"
              >
                {/* logo sin fondo, en un espacio de alto fijo (alineado a la izquierda) */}
                <span className="relative flex h-12 items-center sm:col-span-2 sm:h-16 lg:col-span-1">
                  {BRAND_LOGOS[b.id]}
                </span>

                <span className="relative">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">
                    {/* el número solo en escritorio: en celular/tablet Oriont va al final y el orden cambia */}
                    <span className="hidden lg:inline">{pad(i)} · </span>
                    {b.name}
                  </span>
                  <span className="mt-2 block font-display text-[19px] font-semibold leading-tight tracking-tight sm:text-[22px] xl:text-[26px]">
                    {b.tagline}
                  </span>
                  <span className="mt-2 block max-w-[440px] text-[14px] leading-relaxed text-navy/70 xl:text-[15px]">{b.text}</span>
                  <span className="mt-4 block font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-navy/70 sm:text-[11px] sm:tracking-[0.18em]">
                    {b.tags.join(" · ")}
                  </span>
                </span>

                {/* llamado en texto, alineado al pie de la fila: el subrayado crece al pasar el mouse
                    (scale-x, sin repintar) y la flecha se desplaza un poco */}
                <span className="relative self-end justify-self-start font-mono text-[11px] uppercase tracking-[0.18em] text-navy sm:justify-self-end">
                  <span className="inline-flex items-center gap-2 pb-1.5">
                    {b.href.startsWith("#") ? "Ver más" : "Visitar sitio"}
                    <span className="sr-only"> de {b.name}</span>
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      {b.href.startsWith("#") ? "→" : "↗"}
                    </span>
                  </span>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-navy/20" />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-navy transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </span>
              </a>
            </li>
          ))}
        </ol>
        ) : (
          <AccordionStats />
        )}
        <div className="p-4 bg-yellow-100 rounded-2xl text-center md:hidden block">
          <button onClick={() => setVista((v) => (v === "grid" ? "lista" : "grid"))}>Cambiar vista</button>
        </div>
      </div>
    </section>
  );
}
