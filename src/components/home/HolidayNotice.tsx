import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { contact } from "@/lib/contact";
import { holidayNotice, isNoticeActive } from "@/lib/holiday-notice";

export function HolidayNotice() {
  const { lang } = useLang();
  const [active, setActive] = useState(isNoticeActive());
  useEffect(() => setActive(isNoticeActive()), []);
  if (!active) return null;
  const c = holidayNotice[lang];
  return (
    <section aria-label={c.label} className="border-y border-copper/40 bg-forest-deep text-ivory">
      <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-center gap-3 px-5 py-6 text-center md:flex-row md:gap-8 md:px-10">
        <p className="eyebrow text-copper">{c.label}</p>
        <p className="font-display text-xl font-light italic md:text-2xl">{c.text}</p>
        <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="border border-copper px-5 py-2 text-[0.75rem] tracking-[0.14em] text-copper transition-colors duration-500 hover:bg-copper hover:text-ink">
          {c.cta}
        </a>
      </div>
    </section>
  );
}
