import Link from "next/link";

import OriontLogo from "@/components/ui/OriontLogo";
import { ABOUT_CTA } from "@/data/about";
import { NAV_LINKS } from "@/data/navigation";
import { SITE } from "@/data/site";

/**
 * Pie de página: logo y frase, enlaces a las secciones, datos de contacto (dirección y correo, los
 * mismos de ABOUT_CTA.contact) y una línea final con la razón social y la política de privacidad.
 * Estilo editorial como el resto: etiquetas en mono, líneas finas, sin tarjetas.
 * Solo celular y tablet: en escritorio la dirección y el correo ya están junto al formulario de
 * contacto (ContactIntro, en AboutSection), que es el final de la página.
 */
/**
 * Año actual. Con cacheComponents, `new Date()` en el prerender rompe la build: dentro de "use cache"
 * queda en la parte estática de la página y se recalcula cuando el caché vence.
 */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-background text-navy lg:hidden">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 lg:py-16">
        <div>
          <OriontLogo className="h-9 w-auto" />
          <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-navy/70">
            Conectamos al sponsor con el cliente final.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">Chile · Perú · Colombia</p>
        </div>

        <nav aria-label="Secciones">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">Secciones</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[15px] text-navy/80 transition-colors hover:text-accent-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">Contacto</p>
          <ul className="mt-4 border-b border-navy/10">
            {ABOUT_CTA.contact.map((c) => (
              <li key={c.label} className="border-t border-navy/10 py-3.5">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-navy/70">{c.label}</span>
                {c.href ? (
                  <a href={c.href} className="mt-1 block text-[15px] font-medium transition-colors hover:text-accent-ink">
                    {c.value}
                  </a>
                ) : (
                  <span className="mt-1 block text-[15px] font-medium">{c.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-navy/10 py-6 text-[13px] text-navy/70 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © <Year /> {SITE.legalName}
        </span>
        <Link href="/privacidad" className="transition-colors hover:text-accent-ink">
          Política de privacidad
        </Link>
      </div>
    </footer>
  );
}
