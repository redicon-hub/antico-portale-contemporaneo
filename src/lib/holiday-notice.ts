/** Avviso aperture straordinarie: visibile fino a `until` (ora di Roma), poi sparisce da solo. */
export const holidayNotice = {
  until: "2026-12-09T00:00:00+01:00",
  it: { label: "Apertura straordinaria", text: "Martedì 8 dicembre, Immacolata Concezione, siamo aperti anche a pranzo.", cta: "Prenota su WhatsApp" },
  en: { label: "Special opening", text: "Tuesday 8 December, Feast of the Immaculate Conception, we are also open for lunch.", cta: "Book on WhatsApp" },
};

export function isNoticeActive(now: Date = new Date()) {
  return now.getTime() < new Date(holidayNotice.until).getTime();
}
