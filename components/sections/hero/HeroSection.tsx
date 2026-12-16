"use client";
import { HERO_COPY } from "@/data/hero";
import HeroGallery from "./parts/HeroGallery";
import HeroGlobe from "./parts/HeroGlobe";
import HeroBlurGate from "./parts/HeroBlurGate";
import { useState } from "react";

export default function HeroSection() {
  const [vista, setVista] = useState<"Grid" | "Flex">("Grid");

  return (
    // --cw: ancho de la tarjeta de texto por breakpoint (lo usan la tarjeta y el cálculo del globo)
    <section className="relative flex min-h-[100svh] bg-white w-full flex-col items-center px-4 pb-12 pt-16 sm:px-8 sm:pt-24 lg:block lg:p-0 lg:[--cw:400px] xl:[--cw:420px] 2xl:[--cw:460px]">
      {/* apaga el desenfoque del panel cuando la sección ya va saliendo (ver HeroBlurGate) */}

      {vista === "Grid" ? (
        // fragmento (no <div>) para no romper el flex de la <section> en celular
        <>
          <HeroBlurGate />
          <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1680px] lg:block">
            <HeroGallery />
          </div>

          {/* globo centrado. Para no chocar con la tarjeta de texto, su tamaño se limita al espacio libre
          entre la tarjeta y el centro. La esfera ocupa el 84 % de la caja (radio 0.42, ver HeroGlobe),
          así que la caja puede medir libre / 0.42; las órbitas finas sí pasan por detrás de la tarjeta:
          libre = 50vw − borde izq. tarjeta (max(2.5vw, 50vw − 800px)) − ancho tarjeta (--cw) − 24px
          con un mínimo de 380px para que no quede diminuto. --cw se define en la <section>. */}
          <HeroGlobe
            className="relative z-20 aspect-square w-[min(84vw,46svh,560px)]
        lg:absolute lg:left-1/2 lg:top-[48%] lg:w-(--gw) lg:-translate-x-1/2
                  lg:-translate-y-1/2 lg:[--gw:max(380px,min(48vw,78vh,720px,calc((50vw_-_max(2.5vw,50vw_-_800px)_-_var(--cw)_-_24px)/0.42)))]
                  xl:[--gw:max(380px,min(48vw,84vh,760px,calc((50vw_-_max(2.5vw,50vw_-_800px)_-_var(--cw)_-_24px)/0.42)))] 
                  2xl:[--gw:max(380px,min(50vw,84vh,900px,calc((50vw_-_max(2.5vw,50vw_-_800px)_-_var(--cw)_-_24px)/0.42)))]"
          />

          {/* texto */}
          <div className="relative z-20 mt-10 w-full max-w-[520px] lg:absolute lg:left-[max(2.5%,calc(50%-800px))] lg:top-1/2 lg:mt-0 lg:w-auto lg:max-w-none lg:-translate-y-1/2">
            <div
              className="rounded-3xl border border-white bg-white/75 p-6 ring-1
         ring-navy/[0.06] sm:p-7 lg:w-(--cw)
        xl:p-7 shadow-[0_30px_60px_-30px_rgba(33,37,92,0.35)] backdrop-blur-md in-data-noblur:backdrop-blur-none 
        lg:p-8"
            >
              {/* SEO: la línea chica (rubro) va DENTRO del h1, así el título principal de la página dice
              de qué trata ("Bancaseguros y telecomunicaciones: conectamos al sponsor…"). Se ve igual
              que antes: cada parte es un bloque con su propio estilo. El ":" oculto separa las dos
              partes para buscadores y lectores de pantalla (si no, se leían pegadas) */}

              <h1>
                <span className="flex items-center gap-3 font-mono text-[11px] uppercase leading-normal tracking-[0.25em] text-accent-ink xl:text-[12px]">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-accent xl:w-8"
                  />
                  {HERO_COPY.eyebrow}
                  <span className="sr-only">: </span>
                </span>
                <span className="mt-5 block font-display text-[30px] font-semibold leading-[1.08] tracking-tight sm:text-[38px] lg:text-[42px] xl:text-[40px] 2xl:text-[50px]">
                  {HERO_COPY.title}{" "}
                  <span className="text-accent">{HERO_COPY.highlight}</span>
                </span>
              </h1>
              <p className="mt-5 text-[15px] leading-relaxed text-navy/70 xl:mt-6 xl:text-[17px]">
                {HERO_COPY.text}
              </p>
              <div className="mt-7 flex items-center gap-5 xl:mt-9">
                <a
                  href={HERO_COPY.primary.href}
                  // hover: capa ::before con el azul claro que solo cambia opacity (no background-color)
                  className="group relative isolate inline-flex items-center gap-2 rounded-full bg-navy py-2 pl-5 pr-2 text-[13px] font-medium text-cream before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-[#2c3175] before:opacity-0 before:transition-opacity hover:before:opacity-100 xl:py-2.5 xl:pl-6 xl:text-[15px]"
                >
                  {HERO_COPY.primary.label}
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-cream/15 transition-transform group-hover:translate-x-0.5 xl:h-8 xl:w-8">
                    →
                  </span>
                </a>
                <a
                  href={HERO_COPY.secondary.href}
                  className="text-[13px] font-medium text-navy opacity-70 underline-offset-4 transition-opacity hover:underline hover:opacity-100 xl:text-[15px]"
                >
                  {HERO_COPY.secondary.label}
                </a>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex">
          {/* fondo: curva marina de abajo-izq. a arriba-der., con dos líneas finas que la siguen.
              Solo escritorio; el SVG se estira al tamaño de la sección y las líneas no se deforman. */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
          >
            <path className="fill-navy" d="M0 900 C 560 860, 900 520, 1440 40 L1440 900 Z" />
            <path
              className="fill-none stroke-accent"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              d="M0 862 C 560 822, 900 482, 1440 2"
            />
            <path
              className="fill-none stroke-accent/40"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              d="M0 845 C 560 805, 900 465, 1440 -15"
            />
          </svg>

          <div className="flex-1">
            <div>
                {/* 2xl: la tarjeta escala con el viewport en la misma proporción que en laptop
                (~1345px: 560px de ancho ≈ 41vw). --hw = ancho. Borde izq.: alineado con el logo del
                Navbar (contenedor 1600px + px-8 → 50% − 768px), pero nunca tan a la derecha que la
                tarjeta pase de 2vw antes del centro, donde empieza el globo */}
                <div className="relative z-20 mt-10 w-full max-w-[520px] lg:absolute lg:left-[max(2.5%,calc(50%-700px))]
                2xl:[--hw:clamp(600px,40vw,860px)] 2xl:left-[max(2.5%,min(calc(50%-768px),calc(50%-var(--hw)-2vw)))]
                lg:top-1/2 lg:mt-0 lg:w-auto lg:max-w-none lg:-translate-y-1/2">
            <div
              className="rounded-3xl border border-white bg-white/75 p-6 ring-1
         ring-navy/[0.06] sm:p-8 lg:w-[calc(var(--cw)+140px)]
        shadow-[0_30px_60px_-30px_rgba(33,37,92,0.35)] backdrop-blur-md in-data-noblur:backdrop-blur-none
        lg:p-10 2xl:w-(--hw) 2xl:p-[clamp(40px,3vw,64px)] 2xl:rounded-[clamp(24px,1.8vw,36px)]"
            >
              {/* SEO: la línea chica (rubro) va DENTRO del h1, así el título principal de la página dice
              de qué trata ("Bancaseguros y telecomunicaciones: conectamos al sponsor…"). Se ve igual
              que antes: cada parte es un bloque con su propio estilo. El ":" oculto separa las dos
              partes para buscadores y lectores de pantalla (si no, se leían pegadas) */}

              <h1>
                {/* vista Flex: escala tipográfica más pareja (título algo menor, texto/eyebrow/botones
                algo mayores) y el mismo ritmo vertical entre bloques (mt-6 / mt-8) */}
                <span className="flex items-center gap-3 font-mono text-[12px] font-medium uppercase leading-normal tracking-[0.18em]
                 text-accent-ink xl:text-[13px] 2xl:text-[clamp(13px,0.97vw,19px)]">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-accent 2xl:w-[2.4vw]"
                  />
                  {HERO_COPY.eyebrow}
                  <span className="sr-only">: </span>
                </span>
                <span className="mt-6 block font-display text-[30px] font-semibold leading-[1.1] tracking-tight sm:text-[40px] lg:text-[44px] xl:text-[50px] 2xl:mt-[1.8vw] 2xl:text-[clamp(50px,3.72vw,96px)]">
                  {HERO_COPY.title}{" "}
                  <span className="text-accent">{HERO_COPY.highlight}</span>
                </span>
              </h1>
              <p className="mt-6 text-[17px] leading-relaxed text-navy/75 xl:text-[19px] 2xl:mt-[1.8vw] 2xl:text-[clamp(19px,1.41vw,28px)]">
                {HERO_COPY.text}
              </p>
              <div className="mt-8 flex items-center gap-6 2xl:mt-[2.4vw] 2xl:gap-[1.8vw]">
                <a
                  href={HERO_COPY.primary.href}
                  // hover: capa ::before con el azul claro que solo cambia opacity (no background-color)
                  className="group relative isolate inline-flex items-center gap-2 rounded-full bg-navy py-2.5 pl-6 pr-2 text-[14px] font-medium text-cream before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-[#2c3175] before:opacity-0 before:transition-opacity hover:before:opacity-100 xl:text-[15px] 2xl:gap-[0.6vw] 2xl:py-[0.75vw] 2xl:pl-[1.8vw] 2xl:pr-[0.6vw] 2xl:text-[clamp(15px,1.12vw,22px)]"
                >
                  {HERO_COPY.primary.label}
                  <span className="grid h-8 w-8 2xl:size-[clamp(32px,2.4vw,46px)] place-items-center rounded-full bg-cream/15 transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
                <a
                  href={HERO_COPY.secondary.href}
                  className="text-[14px] font-medium text-navy opacity-75 underline-offset-4 transition-opacity hover:underline hover:opacity-100 xl:text-[15px] 2xl:text-[clamp(15px,1.12vw,22px)]"
                >
                  {HERO_COPY.secondary.label}
                </a>
              </div>
            </div>
          </div>
            </div>
          </div>

          <div className="flex-1">
            <HeroGlobe
              className="relative z-20 aspect-square w-[min(84vw,46svh,560px)]
          lg:absolute lg:left-1/2 lg:top-[48%] lg:w-[calc(var(--gw)+60px)]  lg:-translate-x-0
                  lg:-translate-y-1/2 lg:[--gw:max(380px,min(48vw,78vh,720px,calc((50vw_-_max(2.5vw,50vw_-_800px)_-_var(--cw)_-_24px)/0.42)))]
                  xl:[--gw:max(380px,min(48vw,84vh,760px,calc((50vw_-_max(2.5vw,50vw_-_800px)_-_var(--cw)_-_24px)/0.42)))] 
                  2xl:[--gw:max(380px,min(50vw,84vh,900px,calc((50vw_-_max(2.5vw,50vw_-_800px)_-_var(--cw)_-_24px)/0.42)))]"
            />
          </div>
        </div>
      )}

      {/* fuera del ternario, para poder volver desde las dos vistas */}
      <div className=" z-30 ">
        <button
          className=" absolute bottom-10 right-12 cursor-pointer rounded-2xl bg-yellow-100 p-2 hidden md:block font-sans text-lg"
          onClick={() => setVista((v) => (v === "Grid" ? "Flex" : "Grid"))}
        >
          Cambiar vista
        </button>
      </div>
    </section>
  );
}
