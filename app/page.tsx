import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";
import { Sunburst } from "@/components/ornaments/sunburst";
import { ChevronDivider } from "@/components/ornaments/chevron-divider";
import { CornerFan } from "@/components/ornaments/corner-fan";

/**
 * `images.unoptimized` in next.config bypasses the image loader and with it the
 * automatic basePath prefix, so a bare "/img/…" src would 404 on GitHub Pages.
 * Mirror the basePath here (same pattern as bava-dining-v3/components/photo.tsx).
 */
const BASE = process.env.NODE_ENV === "production" ? "/restoran-sarm-v5" : "";

/** Every photograph on this page is the venue's own (Google Business Profile,
 *  "prenio vlasnik") — no stock, no AI. */
const IMG = {
  terasa: "/img/sarm-terasa-plaza.webp",
  lignje: "/img/sarm-lignje.webp",
  lepinjePlata: "/img/sarm-lepinje-plata.webp",
  pizzaRikula: "/img/sarm-pizza-rikula.webp",
  dagnje: "/img/sarm-dagnje.webp",
  peka: "/img/sarm-peka.webp",
  mesoPlata: "/img/sarm-meso-plata.webp",
  pizzaBurrata: "/img/sarm-pizza-burrata.webp",
};

function img(path: string) {
  return `${BASE}${path}`;
}

const MENU_LEFT = {
  title: "S mora",
  items: [
    { name: "Svježa riba dana", note: "po lovini, na žaru ili gradelama" },
    { name: "Pržene lignje", note: "s pomfritom, umacima i salatom" },
    { name: "Dagnje", note: "na buzaru, s limunom i peršinom" },
    { name: "Rižoto od plodova mora", note: "i crni rižoto sa sipinim crnilom" },
  ],
};

const MENU_RIGHT = {
  title: "S roštilja",
  items: [
    { name: "Mješano meso s gradela", note: "ćevapi, pljeskavica, kobasica, uz lepinju" },
    { name: "Plate za dijeljenje", note: "meso, prilozi i umaci na drvenoj dasci" },
    { name: "Burgeri", note: "burger s kajmakom, pomfrit i salata" },
    { name: "Pizza iz peći", note: "rikula i cherry, pršut i burrata" },
  ],
};

const CELEBRATIONS = [
  { label: "Obiteljske proslave", desc: "veći stolovi na terasi uz more" },
  { label: "Domjenci", desc: "dogovor menija prema prilici" },
  { label: "Grupe i društva", desc: "plate za dijeljenje i velike porcije" },
  { label: "I izvan sezone", desc: "otvoreno svaki dan u godini" },
];

const GALLERY = [
  { src: IMG.peka, alt: "Pečeno meso s krumpirom i povrćem u protvanima" },
  {
    src: IMG.terasa,
    alt: "Natkrivena terasa Restorana Šarm uz Plavu plažu — stolovi, more i suncobrani",
  },
  { src: IMG.mesoPlata, alt: "Pečeni janjeći but s krumpirom i rikulom na drvenoj dasci" },
];

export default function Home() {
  return (
    <>
      <RevealInit />
      <SiteHeader />

      <main className="flex-1">
        {/* ============ HERO — symmetric, mirrored kicker flanking a sunburst medallion ============ */}
        <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
          <img
            id="heroImg"
            src={img(IMG.terasa)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--hero-vignette)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--hero-glow)" }}
          />

          <Sunburst
            variant="full"
            data-sunburst
            className="pointer-events-none absolute left-1/2 top-[38%] h-[62vh] w-[62vh] -translate-x-1/2 -translate-y-1/2 opacity-70"
            style={{ color: "var(--gold)" }}
          />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <div className="mb-6 grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-3">
              <span
                className="text-label text-right"
                style={{ color: "var(--gold-bright)" }}
              >
                Mediteran
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--gold)" }}
              />
              <span
                className="text-label text-left"
                style={{ color: "var(--gold-bright)" }}
              >
                Uz more
              </span>
            </div>

            <h1
              className="font-display leading-[var(--hero-title-leading)] tracking-[var(--tracking-display)]"
              style={{
                fontSize: "var(--hero-title-size)",
                color: "var(--foreground)",
              }}
            >
              Šarm
            </h1>

            <p
              className="mt-5 max-w-lg text-balance text-base sm:text-lg"
              style={{ color: "var(--muted-foreground)" }}
            >
              Restoran na Plavoj plaži u Vodicama — riba i plodovi mora, jela sa
              žara i pizza iz peći, korak od mora, svaki dan u godini.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#kontakt"
                className="rounded-full px-7 py-3.5 text-label transition-transform hover:scale-[1.03]"
                style={{ background: "var(--gold)", color: "var(--ink)" }}
              >
                Rezerviraj stol
              </a>
              <a
                href="#jelovnik"
                className="rounded-full border px-7 py-3.5 text-label transition-colors hover:bg-[var(--gold-bright)] hover:text-[var(--ink)] hover:border-[var(--gold-bright)]"
                style={{ borderColor: "var(--button-ghost-border)", color: "var(--gold-bright)" }}
              >
                Pogledaj jelovnik
              </a>
            </div>

            <div className="mt-10 grid w-full max-w-sm grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm">
              <span className="text-right" style={{ color: "var(--muted-foreground)" }}>
                Plava plaža
              </span>
              <span style={{ color: "var(--gold)" }}>·</span>
              <span className="text-left" style={{ color: "var(--muted-foreground)" }}>
                08:00 – 24:00
              </span>
            </div>
          </div>

          <ChevronDivider
            className="absolute bottom-0 left-0 h-6 w-full"
            style={{ color: "var(--gold)" }}
          />
        </section>

        {/* ============ PRIČA — mirrored two-column, both aligned inward to a gold spine ============ */}
        <section id="prica" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative grid grid-cols-1 gap-14 md:grid-cols-[1fr_auto_1fr] md:gap-0">
              <CornerFan
                className="reveal absolute -top-2 right-0 hidden h-16 w-16 md:block"
                style={{ color: "var(--gold)" }}
              />
              <CornerFan
                className="reveal absolute -top-2 left-0 hidden h-16 w-16 -scale-x-100 md:block"
                style={{ color: "var(--gold)" }}
              />

              <div className="reveal md:pr-12 md:text-right">
                <p className="text-label" style={{ color: "var(--gold)" }}>
                  Otvoreno cijelu godinu
                </p>
                <h2 className="font-display mt-4 text-3xl sm:text-4xl" style={{ color: "var(--foreground)" }}>
                  Jedini restoran uz samu obalu koji radi i zimi
                </h2>
                <p className="mt-5 text-base leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  Dok se Vodice zimi utišaju, natkrivena terasa Šarma ostaje
                  otvorena i okrenuta moru — mjesto gdje se dnevna kava, ručak ili
                  večera jednako lako pretvore u dulje zadržavanje uz pogled na
                  zalazak sunca nad Jadranom.
                </p>
              </div>

              <div
                className="hidden md:block md:w-px md:self-stretch"
                style={{ background: "var(--surface-line)", opacity: 0.5 }}
              />

              <div className="reveal md:pl-12">
                <p className="text-label" style={{ color: "var(--gold)" }}>
                  Toplina i pogled
                </p>
                <h2 className="font-display mt-4 text-3xl sm:text-4xl" style={{ color: "var(--foreground)" }}>
                  Šarm dalmatinske obale, na svakom stolu
                </h2>
                <p className="mt-5 text-base leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  Jutarnja kava s pogledom na more, ručak uz pržene lignje, večer
                  uz meso s gradela ili pizzu iz peći — velikodušni tanjuri i topla
                  usluga u prostoru koji spaja opušten dalmatinski ugođaj s
                  bogatom gastronomskom ponudom.
                </p>
              </div>
            </div>

            <div className="reveal-scale relative mt-16 flex items-center justify-center">
              <Sunburst
                data-sunburst
                className="h-20 w-20"
                style={{ color: "var(--gold)" }}
              />
            </div>

            <div className="reveal mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm sm:grid-cols-3" style={{ background: "var(--surface-line)" }}>
              {[
                { label: "Radno vrijeme", time: "08:00 – 24:00" },
                { label: "Otvoreno", time: "Svaki dan" },
                { label: "Adresa", time: "Blata, Vodice" },
              ].map((slot) => (
                <div
                  key={slot.label}
                  className="flex flex-col items-center gap-2 px-6 py-8 text-center"
                  style={{ background: "var(--background)" }}
                >
                  <span className="text-label" style={{ color: "var(--gold)" }}>
                    {slot.label}
                  </span>
                  <span className="font-display text-lg" style={{ color: "var(--foreground)" }}>
                    {slot.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ChevronDivider className="mx-auto h-5 w-full max-w-6xl px-6" style={{ color: "var(--gold)" }} />

        {/* ============ JELOVNIK — symmetric two-column category list flanking a center spine ============ */}
        <section id="jelovnik" className="relative py-24 sm:py-32" style={{ background: "var(--card)" }}>
          <div className="mx-auto max-w-6xl px-6">
            <div className="reveal-scale flex flex-col items-center text-center">
              <Sunburst data-sunburst className="h-16 w-16" style={{ color: "var(--gold)" }} />
              <p className="mt-4 text-label" style={{ color: "var(--gold)" }}>
                Jelovnik
              </p>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl" style={{ color: "var(--foreground)" }}>
                Od jutra do kasne večeri
              </h2>
              <p className="mt-4 max-w-xl text-base" style={{ color: "var(--muted-foreground)" }}>
                Predjela, salate, tjestenina i rižoto, riba i plodovi mora, meso
                s gradela, burgeri, pizza iz peći i deserti — velikodušni tanjuri,
                poštena cijena.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-[1fr_auto_1fr] md:gap-0">
              <div className="reveal md:pr-12">
                <h3 className="font-display text-right text-2xl md:text-right" style={{ color: "var(--gold-bright)" }}>
                  {MENU_LEFT.title}
                </h3>
                <ul className="mt-6 space-y-5">
                  {MENU_LEFT.items.map((it) => (
                    <li key={it.name} className="text-right md:text-right">
                      <p className="font-display text-lg" style={{ color: "var(--foreground)" }}>
                        {it.name}
                      </p>
                      <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
                        {it.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="hidden md:block md:w-px md:self-stretch"
                style={{ background: "var(--surface-line)", opacity: 0.5 }}
              />

              <div className="reveal md:pl-12">
                <h3 className="font-display text-left text-2xl" style={{ color: "var(--gold-bright)" }}>
                  {MENU_RIGHT.title}
                </h3>
                <ul className="mt-6 space-y-5">
                  {MENU_RIGHT.items.map((it) => (
                    <li key={it.name} className="text-left">
                      <p className="font-display text-lg" style={{ color: "var(--foreground)" }}>
                        {it.name}
                      </p>
                      <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
                        {it.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="reveal mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { src: IMG.lignje, alt: "Pržene lignje s pomfritom i salatom" },
                { src: IMG.lepinjePlata, alt: "Plata mješanog mesa s lepinjama i pečenim krumpirom" },
                { src: IMG.pizzaRikula, alt: "Pizza s rikulom, cherry rajčicama i maslinama" },
                { src: IMG.dagnje, alt: "Dagnje u zdjeli s limunom i peršinom" },
              ].map((it) => (
                <div
                  key={it.src}
                  className="aspect-square overflow-hidden border"
                  style={{ borderColor: "var(--surface-line)" }}
                >
                  <img
                    src={img(it.src)}
                    alt={it.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            <p className="reveal mt-10 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              Cijeli jelovnik dostupan je u restoranu — sve i za van.
            </p>
          </div>
        </section>

        <ChevronDivider className="mx-auto h-5 w-full max-w-6xl px-6 rotate-180" style={{ color: "var(--gold)" }} />

        {/* ============ PROSLAVE — symmetric badge row around a center medallion ============ */}
        <section id="proslave" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-6">
            <div className="reveal-scale flex flex-col items-center text-center">
              <Sunburst data-sunburst variant="fan" className="h-14 w-24" style={{ color: "var(--gold)" }} />
              <p className="mt-3 text-label" style={{ color: "var(--gold)" }}>
                Proslave
              </p>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl" style={{ color: "var(--foreground)" }}>
                Za svaku svečanu priliku
              </h2>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4" style={{ background: "var(--surface-line)" }}>
              {CELEBRATIONS.map((c) => (
                <div
                  key={c.label}
                  className="reveal flex flex-col items-center gap-3 px-6 py-10 text-center"
                  style={{ background: "var(--card)" }}
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full border"
                    style={{ borderColor: "var(--gold)", color: "var(--gold-bright)" }}
                  >
                    <Sunburst variant="full" className="h-6 w-6" style={{ color: "var(--gold-bright)" }} />
                  </span>
                  <p className="font-display text-lg" style={{ color: "var(--foreground)" }}>
                    {c.label}
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>

            <p
              className="reveal mx-auto mt-16 max-w-2xl border-t border-b px-6 py-8 text-center font-display text-xl italic sm:text-2xl"
              style={{ borderColor: "var(--surface-line)", color: "var(--gold-bright)" }}
            >
              Za veće društvo i posebne prilike — javite se telefonom i dogovorimo
              termin i meni.
            </p>
          </div>
        </section>

        {/* ============ GALERIJA — mirrored triptych, equal gold-framed margins ============ */}
        <section id="galerija" className="relative py-24 sm:py-32" style={{ background: "var(--card)" }}>
          <div className="mx-auto max-w-6xl px-6">
            <div className="reveal-scale flex flex-col items-center text-center">
              <p className="text-label" style={{ color: "var(--gold)" }}>
                Galerija
              </p>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl" style={{ color: "var(--foreground)" }}>
                Atmosfera uz more
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_1.3fr_1fr]">
              {GALLERY.map((g, i) => (
                <div
                  key={g.alt}
                  className={`reveal-scale overflow-hidden border-2 ${
                    i === 1 ? "aspect-[16/10]" : "aspect-[4/5]"
                  }`}
                  style={{ borderColor: "var(--gold)" }}
                >
                  <img
                    src={img(g.src)}
                    alt={g.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <ChevronDivider className="mx-auto h-5 w-full max-w-6xl px-6" style={{ color: "var(--gold)" }} />

        {/* ============ KONTAKT — symmetric footer: hours left / contact right / medallion center ============ */}
        <section id="kontakt" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-14 md:grid-cols-[1fr_auto_1fr] md:gap-0">
              <div className="reveal md:pr-12 md:text-right">
                <p className="text-label" style={{ color: "var(--gold)" }}>
                  Radno vrijeme
                </p>
                <p className="font-display mt-4 text-2xl" style={{ color: "var(--foreground)" }}>
                  Svaki dan
                </p>
                <p className="mt-2 text-lg" style={{ color: "var(--muted-foreground)" }}>
                  08:00 – 24:00, cijele godine
                </p>
                <p className="mt-6 text-sm" style={{ color: "var(--muted-foreground)" }}>
                  Parking na dohvat, natkrivena terasa i preko zime.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4 md:px-10">
                <Sunburst data-sunburst className="h-16 w-16" style={{ color: "var(--gold)" }} />
                <p className="font-display text-center text-2xl" style={{ color: "var(--gold-bright)" }}>
                  Plava plaža
                  <br />
                  Vodice
                </p>
                <p className="text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
                  Blata, 22211 Vodice
                </p>
              </div>

              <div className="reveal md:pl-12">
                <p className="text-label" style={{ color: "var(--gold)" }}>
                  Rezervacije
                </p>
                <a
                  href="tel:+385914550189"
                  className="font-display mt-4 block text-2xl transition-colors hover:text-[var(--gold-bright)]"
                  style={{ color: "var(--foreground)" }}
                >
                  +385 91 455 0189
                </a>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.facebook.com/SarmRestoran/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border px-4 py-2 text-label transition-colors hover:bg-[var(--gold)] hover:text-[var(--ink)]"
                    style={{ borderColor: "var(--button-ghost-border)", color: "var(--gold-bright)" }}
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/restoransarm/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border px-4 py-2 text-label transition-colors hover:bg-[var(--gold)] hover:text-[var(--ink)]"
                    style={{ borderColor: "var(--button-ghost-border)", color: "var(--gold-bright)" }}
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            <div
              className="reveal mt-16 overflow-hidden border"
              style={{ borderColor: "var(--surface-line)" }}
            >
              <iframe
                title="Lokacija restorana Šarm — Plava plaža, Vodice"
                src="https://maps.google.com/maps?q=Restoran+%C5%A0arm%2C+Blata%2C+22211+Vodice&output=embed"
                className="h-72 w-full grayscale invert-[0.92] contrast-[1.1]"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <ChevronDivider className="mx-auto h-5 w-full max-w-6xl px-6 rotate-180" style={{ color: "var(--gold)" }} />

        <footer className="py-10">
          <p className="text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
            © {new Date().getFullYear()} Restoran Šarm · Plava plaža, Vodice
          </p>
        </footer>
      </main>
    </>
  );
}
