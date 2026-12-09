import type { Metadata } from "next";
import Link from "next/link";
import OriontLogo from "@/components/ui/OriontLogo";
import { PRIVACY } from "@/data/privacy";
import { SITE } from "@/data/site";

const title = "Política de privacidad";
const description = `Cómo ${PRIVACY.company} trata los datos personales que recibe a través de este sitio.`;
// imagen para compartir: la misma del inicio (app/opengraph-image.tsx)
const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE.ogAlt };

// canónica y og:url propias: si no, hereda las del inicio ("/") desde el layout.
// openGraph y twitter van completos: Next REEMPLAZA (no mezcla) el objeto del layout, y con solo
// la url la página quedaba sin imagen, título ni nombre del sitio al compartirla
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacidad" },
  openGraph: {
    type: "website",
    url: "/privacidad",
    siteName: SITE.name,
    locale: SITE.locale,
    title: `${title} | ${SITE.name}`,
    description,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [ogImage] },
};

// ancla de cada sección para el índice ("Qué datos recogemos" → "que-datos-recogemos")
const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function PrivacyPage() {
  const sections = PRIVACY.sections.map((s) => ({ ...s, id: slug(s.title) }));

  return (
    <main className="container-page flex min-h-dvh flex-col py-6 text-navy md:py-8">
      <header className="flex items-center justify-between gap-6">
        <Link href="/" aria-label="Oriont, ir al inicio">
          <OriontLogo className="h-8 w-auto md:h-9" eager />
        </Link>
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-[13px] font-medium text-navy/70 transition-opacity hover:text-navy md:text-[14px]"
        >
          <span className="transition-transform group-hover:-translate-x-0.5">←</span>
          Volver al inicio
        </Link>
      </header>

      {/* cabecera: título + lo esencial en tres líneas, para quien no va a leer todo */}
      <div className="border-b border-navy/10 pb-12 pt-16 lg:pb-16 lg:pt-24">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-accent-ink xl:text-[12px]">
          <span className="h-px w-6 bg-accent xl:w-8" />
          Legal
        </p>
        <h1 className="mt-5 font-display text-[34px] font-semibold leading-[1.05] tracking-tight sm:text-[44px] xl:text-[56px]">
          Política de <span className="text-accent">privacidad</span>
        </h1>
        <p className="mt-5 max-w-[640px] text-[15px] leading-relaxed text-navy/70 xl:text-[17px]">{PRIVACY.intro}</p>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 sm:grid-cols-3">
          {PRIVACY.summary.map((s) => (
            <li key={s.title} className="bg-background p-5 xl:p-6">
              <p className="font-display text-[16px] font-semibold tracking-tight xl:text-[17px]">{s.title}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-navy/70">{s.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-[12px] text-navy/60">Última actualización: {PRIVACY.updated}</p>
      </div>

      <div className="grid gap-12 py-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20 lg:py-16 xl:grid-cols-[260px_minmax(0,1fr)]">
        {/* índice: fijo al costado en escritorio; en celular no hace falta (se lee de corrido) */}
        <nav aria-label="Contenido" className="hidden lg:block">
          <div className="sticky top-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-navy/50">Contenido</p>
            <ol className="mt-4 space-y-1">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex gap-3 rounded-lg px-2 py-1.5 text-[14px] text-navy/70 transition-colors hover:bg-ice hover:text-navy"
                  >
                    <span className="font-mono text-[12px] leading-[21px] text-accent-ink">{num(i)}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="max-w-[720px]">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-8 border-t border-navy/10 py-8 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-[56px_minmax(0,1fr)]"
            >
              <span className="font-mono text-[13px] text-accent-ink sm:pt-1">{num(i)}</span>
              <div>
                <h2 className="mt-1 font-display text-[20px] font-semibold tracking-tight sm:mt-0 xl:text-[22px]">
                  {s.title}
                </h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-3 text-[15px] leading-relaxed text-navy/75 xl:text-[16px]">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {/* cierre: a quién escribir, que es lo que se busca al terminar de leer */}
          <div className="mt-6 rounded-2xl bg-ice p-6 sm:p-8">
            <p className="font-display text-[20px] font-semibold tracking-tight xl:text-[22px]">
              ¿Dudas sobre tus datos?
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-navy/75">
              Escríbenos y te respondemos dentro de los plazos que establece la ley.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              // hover como el del hero: capa ::before que solo cambia opacity
              className="relative isolate mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[14px] font-medium text-cream before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-[#2c3175] before:opacity-0 before:transition-opacity hover:before:opacity-100"
            >
              {SITE.email}
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
