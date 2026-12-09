"use client";

import { useEffect, useState } from "react";

type Section = {
  id: string;
  title: string;
};

function PrivacyIndex({ sections }: { sections: Section[] }) {
  const [activeSection, setActiveSections] = useState(sections[0]?.id || "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSections(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0,  },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <nav aria-label="Contenido" className="hidden lg:block">
      <div className="sticky top-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-navy/50">
          Contenido
        </p>

        <ol className="mt-4 space-y-1">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={activeSection === s.id ? "location" : undefined}
                className={`flex gap-3 rounded-lg px-2 py-1.5 text-[14px] transition-colors
                  ${
                    activeSection === s.id
                      ? "bg-ice text-navy"
                      : "text-navy/70 hover:bg-ice hover:text-navy"
                  }`}
              >
                <span className="font-mono text-[12px] leading-[21px] text-accent-ink">
                  {num(i)}
                </span>

                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

export default PrivacyIndex;
