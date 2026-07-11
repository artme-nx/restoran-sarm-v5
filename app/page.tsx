import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";
import { Sunburst } from "@/components/ornaments/sunburst";
import { ChevronDivider } from "@/components/ornaments/chevron-divider";
import { CornerFan } from "@/components/ornaments/corner-fan";

const IMG = {
  hero: "https://images.unsplash.com/photo-1544148103-0773bf10d330",
  sunsetSea: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
  terraceDusk: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  freshFish: "https://images.unsplash.com/photo-1600891964092-4316c288032e",
  grilledFish: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  seafoodPlatter: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
  pasta: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2",
  grilledMeat: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c",
  dessert: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
  wineToast: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
  goldenCocktail: "https://images.unsplash.com/photo-1544025162-d76694265947",
  beachSunset: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b",
};

function img(url: string, w: number, q = 80) {
  return `${url}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const MENU_LEFT = {
  title: "S mora",
  items: [
    { name: "Svježa riba dana", note: "po lovini, na žaru ili gradelama" },
    { name: "Plodovi mora", note: "školjke, lignje, hobotnica" },
    { name: "Riblje predjelo", note: "hladne i tople varijante" },
    { name: "Rižoto od plodova mora", note: "domaći, svaki dan svjež" },
  ],
};

const MENU_RIGHT = {
  title: "S roštilja",
  items: [
    { name: "Mesni specijaliteti", note: "s domaćeg roštilja" },
    { name: "Domaća tjestenina", note: "ručno rađena, dnevna ponuda" },
    { name: "Burgeri", note: "za opušteniji objed uz more" },
    { name: "Pizze iz krušne peći", note: "cijeli dan, svaki dan" },
  ],
};

const CELEBRATIONS = [
  { label: "Rođendani", desc: "obljetnice i proslave za obitelj i prijatelje" },
  { label: "Krštenja i pričesti", desc: "svečani ručkovi i domjenci" },
  { label: "Mala vjenčanja", desc: "fleksibilan meni, profesionalna usluga" },
  { label: "Doček Nove godine", desc: "glazbeni program uz more" },
];

const GALLERY = [
  { src: IMG.seafoodPlatter, alt: "Plodovi mora na tanjuru" },
  { src: IMG.terraceDusk, alt: "Terasa restorana Šarm u sumrak, uz more" },
  { src: IMG.grilledMeat, alt: "Mesni specijalitet s roštilja" },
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
            src={img(IMG.hero, 1800)}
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
              Restoran na Plavoj plaži u Vodicama — svježa riba, domaći specijaliteti
              i pogled na zalazak sunca, korak od mora, svaki dan u godini.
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
                  Dok se Vodice zimi utišaju, terasa Šarma ostaje otvorena, grijana
                  i okrenuta moru — mjesto gdje se dnevna kava, ručak ili večera
                  jednako lako pretvore u dulje zadržavanje uz pogled na zalazak
                  sunca nad Jadranom.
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
                  Doručak s pogledom na more, ručak uz svježu ribu, večer uz
                  domaći roštilj i tjesteninu — birani lokalni sastojci i topla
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
                { label: "Doručak", time: "08:00 – 11:30" },
                { label: "Ručak", time: "11:30 – 17:00" },
                { label: "Večera", time: "17:00 – 24:00" },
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
                Doručak, predjela, juhe, salate, tjestenina i rižoto, riba i meso
                s gradela, burgeri, pizze iz krušne peći i deserti — velike
                porcije, pristupačne cijene.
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
              {[IMG.freshFish, IMG.grilledFish, IMG.pasta, IMG.dessert].map((src) => (
                <div
                  key={src}
                  className="aspect-square overflow-hidden border"
                  style={{ borderColor: "var(--surface-line)" }}
                >
                  <img
                    src={img(src, 500)}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            <p className="reveal mt-10 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              Svakog prosinca — tradicionalni dani bakalara, uz blagdansku
              atmosferu na terasi uz more.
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

            <blockquote
              className="reveal mx-auto mt-16 max-w-2xl border-t border-b px-6 py-8 text-center font-display text-xl italic sm:text-2xl"
              style={{ borderColor: "var(--surface-line)", color: "var(--gold-bright)" }}
            >
              &ldquo;Često organiziramo razne događaje, tombole i žive svirke —
              kod nas se nikad ne dosadi.&rdquo;
            </blockquote>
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
                    i === 1 ? "aspect-[4/5] md:aspect-[4/5]" : "aspect-[4/5]"
                  }`}
                  style={{ borderColor: "var(--gold)" }}
                >
                  <img
                    src={img(g.src, i === 1 ? 900 : 640)}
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
                  Parking na dohvat, grijana terasa preko zime.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4 md:px-10">
                <Sunburst data-sunburst className="h-16 w-16" style={{ color: "var(--gold)" }} />
                <p className="font-display text-center text-2xl" style={{ color: "var(--gold-bright)" }}>
                  Plava plaža
                  <br />
                  Vodice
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
                src="https://maps.google.com/maps?q=Plava+plaza+Vodice+Croatia&output=embed"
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
