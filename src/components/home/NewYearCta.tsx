import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/primitives";
import { useLang } from "@/lib/i18n";
import { capodanno, CAPODANNO_PATH } from "@/lib/capodanno-menu";
import poster from "@/assets/capodanno-serata.png.asset.json";
import fish from "@/assets/capodanno-menu-pesce.png.asset.json";

export function NewYearCta() {
  const { lang } = useLang();
  const c = capodanno[lang];
  return (
    <section id="capodanno" className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-[1500px] items-center gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <Reveal delay={120} className="order-2 grid grid-cols-2 gap-4 md:order-1 md:col-span-7">
          <img src={poster.url} alt="Cena di Capodanno in Valdarno, serata di San Silvestro ad Antico Portale" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <img src={fish.url} alt="Menu di pesce del cenone di Capodanno ad Antico Portale" loading="lazy" className="aspect-[4/5] w-full object-cover md:translate-y-10" />
        </Reveal>
        <Reveal className="order-1 md:order-2 md:col-span-5">
          <p className="eyebrow text-copper">{c.ctaEyebrow}</p>
          <h2 className="display-lg mt-6 max-w-[12ch] text-ivory">{c.ctaTitle}</h2>
          <p className="body-copy mt-6 max-w-[40ch] text-ivory/75">{c.ctaText}</p>
          <p className="mt-6 font-display text-2xl font-light text-copper">{c.when}</p>
          <Link to={CAPODANNO_PATH} className="mt-10 inline-block border border-copper bg-copper px-8 py-4 text-[0.8rem] tracking-[0.14em] text-ink transition-colors duration-500 hover:bg-transparent hover:text-copper">
            {c.ctaButton} →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
