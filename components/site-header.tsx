"use client";

import { useEffect, useState } from "react";

const LEFT_LINKS = [
  { href: "#prica", label: "Priča" },
  { href: "#jelovnik", label: "Jelovnik" },
];

const RIGHT_LINKS = [
  { href: "#proslave", label: "Proslave" },
  { href: "#galerija", label: "Galerija" },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS, { href: "#kontakt", label: "Kontakt" }];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b ${
          scrolled
            ? "bg-[#0A1826]/94 backdrop-blur-md border-[color:var(--surface-line)]/40 py-3"
            : "border-transparent py-5"
        }`}
      >
        {/* Symmetric three-zone bar: link group / centered wordmark / link group — a
            mirror axis running straight through the logo, not a left-logo+right-links bar. */}
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6">
          <nav className="hidden md:flex items-center justify-end gap-8">
            {LEFT_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-label transition-colors hover:text-[var(--gold-bright)]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#"
            className="font-display text-xl sm:text-2xl tracking-[0.28em] text-center whitespace-nowrap"
            style={{ color: "var(--gold-bright)" }}
          >
            ŠARM
          </a>

          <nav className="hidden md:flex items-center justify-start gap-8">
            {RIGHT_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-label transition-colors hover:text-[var(--gold-bright)]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="rounded-full border px-4 py-2 text-label transition-all hover:bg-[var(--gold)] hover:text-[var(--ink)]"
              style={{ borderColor: "var(--button-ghost-border)", color: "var(--gold-bright)" }}
            >
              Rezerviraj
            </a>
          </nav>

          <button
            aria-label="Izbornik"
            aria-expanded={open}
            className="md:hidden col-start-3 justify-self-end z-50 text-2xl"
            style={{ color: "var(--gold-bright)" }}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* Mobile nav is a SIBLING of <header>, never nested inside it — a
          backdrop-blur on a fixed header otherwise clips/traps a nested fixed child. */}
      <nav
        className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[#0A1826] transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {ALL_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-2xl tracking-[0.1em]"
            style={{ color: "var(--foreground)" }}
          >
            {l.label}
          </a>
        ))}
        <a
          href="tel:+385914550189"
          onClick={() => setOpen(false)}
          className="rounded-full px-6 py-3 text-label"
          style={{ background: "var(--gold)", color: "var(--ink)" }}
        >
          +385 91 455 0189
        </a>
      </nav>
    </>
  );
}
