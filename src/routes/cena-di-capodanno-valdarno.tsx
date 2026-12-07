import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/primitives";
import { contact } from "@/lib/contact";
import { LangProvider, useLang } from "@/lib/i18n";
import { capodanno, CAPODANNO_PATH, CAPODANNO_PDF } from "@/lib/capodanno-menu";
import poster from "@/assets/capodanno-serata.png.asset.json";
import meatImg from "@/assets/capodanno-menu-carne.png.asset.json";
import fishImg from "@/assets/capodanno-menu-pesce.png.asset.json";

const SITE = "https://www.anticoportalevaldambra.com";
const PAGE_URL = `${SITE}${CAPODANNO_PATH}`;
const title = "Cena di Capodanno Valdarno 2026 | Antico Portale, Arezzo";
const description =
  "Cena di Capodanno in Valdarno ad Antico Portale: cenone di carne 85 € o di pesce 100 €, DJ, sax dal vivo, brindisi di mezzanotte e cocktail bar fino alle 2. Scarica i menu.";
const it = capodanno.it;

export const Route = createFileRoute("/cena-di-capodanno-valdarno")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "cena di capodanno valdarno, cenone capodanno Valdarno, capodanno Arezzo ristorante, San Silvestro Valdambra, capodanno con musica Arezzo" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:locale", content: "it_IT" },
      { property: "og:locale:alternate", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "geo.region", content: "IT-AR" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Restaurant",
              "@id": `${SITE}/#restaurant`,
              name: "Antico Portale",
              url: `${SITE}/`,
              telephone: contact.phone,
              servesCuisine: ["Tuscan", "Contemporary Italian"],
              address: {
                "@type": "PostalAddress",
                streetAddress: contact.street,
                addressLocality: `${contact.locality}, ${contact.city}`,
                addressRegion: contact.province,
                postalCode: contact.postalCode,
                addressCountry: contact.country,
              },
            },
            {
              "@type": "FoodEvent",
              "@id": `${PAGE_URL}#evento`,
              name: "Cena di Capodanno 2026 ad Antico Portale",
              description,
              startDate: `${capodanno.date}T20:00:00+01:00`,
              endDate: "2027-01-01T02:00:00+01:00",
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              inLanguage: "it-IT",
              url: PAGE_URL,
              location: { "@id": `${SITE}/#restaurant` },
              organizer: { "@id": `${SITE}/#restaurant` },
              offers: [
                { "@type": "Offer", name: "Menu di carne", price: "85", priceCurrency: "EUR", availability: "https://schema.org/InStock", url: PAGE_URL },
                { "@type": "Offer", name: "Menu di pesce", price: "100", priceCurrency: "EUR", availability: "https://schema.org/InStock", url: PAGE_URL },
                { "@type": "Offer", name: "Bambini da 0 a 6 anni (menu di carne)", price: "25", priceCurrency: "EUR", url: PAGE_URL },
                { "@type": "Offer", name: "Bambini da 6 a 12 anni (menu di carne)", price: "40", priceCurrency: "EUR", url: PAGE_URL },
              ],
            },
            ...it.menus.map((m, i) => ({
              "@type": "Menu",
              "@id": `${PAGE_URL}#menu-${i + 1}`,
              name: `${m.name} Capodanno 2026 — Antico Portale`,
              inLanguage: "it-IT",
              hasMenuSection: m.courses.map((c) => ({
                "@type": "MenuSection",
                name: c.label,
                hasMenuItem: c.items.map((n) => ({ "@type": "MenuItem", name: n })),
              })),
            })),
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: "Cena di Capodanno Valdarno", item: PAGE_URL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: CapodannoPage,
});

function CapodannoPage() {
  return (
    <LangProvider>
      <Header />
      <main>
        <CapodannoContent />
      </main>
      <Footer />
    </LangProvider>
  );
}

function CapodannoContent() {
  const { lang } = useLang();
  const c = capodanno[lang];
  const images = [meatImg.url, fishImg.url];
  return (
    <>
      <section className="bg-ink pb-20 pt-36 text-ivory md:pb-28 md:pt-44">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-copper">{c.eyebrow}</p>
            <h1 className="display-xl mt-6 max-w-[18ch] text-ivory">{c.h1}</h1>
            <p className="lede mt-8 max-w-[48ch] text-ivory/80">{c.lede}</p>
            <p className="mt-8 font-display text-2xl font-light text-copper">{c.when}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={CAPODANNO_PDF} download="cena-capodanno-2027-antico-portale.pdf" className="inline-flex items-center gap-3 border border-copper bg-copper px-7 py-3.5 text-[0.78rem] tracking-[0.14em] text-ink transition-colors duration-500 hover:bg-transparent hover:text-copper">
                <Download size={16} aria-hidden /> {c.download}
              </a>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="border border-ivory/60 px-7 py-3.5 text-[0.78rem] tracking-[0.14em] transition-colors duration-500 hover:bg-ivory hover:text-ink">
                {c.book}
              </a>
            </div>
            <p className="mt-6 text-sm italic text-ivory/60">{c.deposit}</p>
          </div>
          <div className="md:col-span-5">
            <img src={poster.url} alt="La serata di San Silvestro 2026 ad Antico Portale, cena di Capodanno in Valdarno" width={1122} height={1402} className="w-full shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-20 text-ivory md:py-24">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <h2 className="display-md text-center text-ivory">{c.programTitle}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-4">
            {c.program.map((p) => (
              <div key={p.label} className="border-t border-copper/50 pt-6">
                <h3 className="eyebrow text-copper">{p.label}</h3>
                <p className="mt-4 font-display text-lg font-light italic leading-snug text-ivory/85">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm italic text-ivory/60">{c.programNote}</p>
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-16 px-5 md:grid-cols-2 md:px-10">
          {c.menus.map((m, i) => (
            <Reveal key={m.name} delay={i * 120} className="border border-border p-8 md:p-12">
              <h2 className="display-md text-center">{m.name}</h2>
              <div className="mt-10 space-y-8 text-center">
                {m.courses.map((course) => (
                  <div key={course.label}>
                    <h3 className="eyebrow text-copper">{course.label}</h3>
                    {course.items.map((item) => (
                      <p key={item} className="mt-2 font-display text-lg font-light italic leading-snug text-muted-foreground">{item}</p>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-10 space-y-1 text-center text-sm italic text-muted-foreground">
                {m.included.map((x) => <p key={x}>{x}</p>)}
              </div>
              <div className="mt-6 text-center">
                <p className="font-display text-4xl font-light">{m.price} € <span className="text-2xl">{c.perPerson}</span></p>
                {m.kids.map((k) => <p key={k} className="mt-2 text-sm text-muted-foreground">{k}</p>)}
              </div>
              <img src={images[i]} alt={`${m.name} — cena di Capodanno Antico Portale`} loading="lazy" className="mx-auto mt-10 aspect-[4/5] w-2/3 object-cover" />
            </Reveal>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap justify-center gap-4 px-5">
          <a href={CAPODANNO_PDF} download="cena-capodanno-2027-antico-portale.pdf" className="inline-flex items-center gap-3 border border-forest-deep bg-forest-deep px-7 py-3.5 text-[0.78rem] tracking-[0.14em] text-ivory transition-colors duration-500 hover:bg-transparent hover:text-forest-deep">
            <Download size={16} aria-hidden /> {c.download}
          </a>
          <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="border border-forest-deep/40 px-7 py-3.5 text-[0.78rem] tracking-[0.14em] hover:border-forest-deep">
            {c.book}
          </a>
        </div>
        <p className="mt-6 text-center text-sm italic text-muted-foreground">{c.deposit}</p>
        <div className="mt-10 text-center">
          <Link to="/" className="inline-block border-b border-foreground/40 pb-2 text-[0.78rem] tracking-[0.14em] hover:opacity-70">{c.back}</Link>
        </div>
      </section>
    </>
  );
}
