/** Cenone di Capodanno 2026/2027 — trascritto dalle locandine ufficiali. */
import type { ChristmasMenu } from "@/lib/natale-menu";

export const CAPODANNO_PATH = "/cena-di-capodanno-valdarno" as const;
export const CAPODANNO_PDF = "/downloads/cena-capodanno-2027-antico-portale.pdf";

export const capodanno = {
  date: "2026-12-31",
  meatPrice: 85,
  fishPrice: 100,
  it: {
    eyebrow: "Capodanno al Portale",
    h1: "Cena di Capodanno in Valdarno: San Silvestro all'Antico Portale",
    lede: "Il 31 dicembre salutiamo il 2026 con un cenone di carne o di pesce, il DJ durante la cena, il sax dal vivo verso le 23, il brindisi di mezzanotte e il cocktail bar fino alle due.",
    when: "31 dicembre 2026 · cenone e festa fino alle 2",
    programTitle: "La serata di San Silvestro",
    program: [
      { label: "Durante la cena", text: "La musica del DJ accompagna il cenone." },
      { label: "Verso le 23", text: "Il ritmo cambia con il sax dal vivo." },
      { label: "A mezzanotte", text: "Contiamo insieme gli ultimi secondi dell'anno. Una bottiglia di spumante da stappare a ogni tavolo." },
      { label: "Dopo il brindisi", text: "Apre il cocktail bar e si balla fino alle due." },
    ],
    programNote: "Consumazioni al cocktail bar extra.",
    deposit: "Per confermare è richiesta una caparra del 50%.",
    download: "Scarica i menu (PDF)",
    book: "Prenota su WhatsApp",
    perPerson: "a persona",
    ctaEyebrow: "San Silvestro 2026",
    ctaTitle: "Capodanno al Portale",
    ctaText: "Cenone di carne (85 €) o di pesce (100 €), DJ, sax dal vivo, brindisi di mezzanotte e cocktail bar fino alle due.",
    ctaButton: "Scopri la cena di Capodanno",
    back: "Torna alla home",
    menus: [
      {
        name: "Menu di carne",
        price: 85,
        included: ["Inclusi pane fatto in casa, coperto, acqua e caffè", "Vino: una bottiglia ogni tre persone"],
        kids: ["Bambini da 0 a 6 anni · 25 €", "Bambini da 6 a 12 anni · 40 €"],
        courses: [
          { label: "Buffet di benvenuto con bollicine", items: ["Mini cannolo salato con ricotta, miele e noci", "Bon bon croccante di patate e pecorino su crema di porri"] },
          { label: "Antipasto", items: ["Millefoglie croccante di manzo, crema di carciofi, cialda di Parmigiano e riduzione al balsamico"] },
          { label: "Primi", items: ["Risotto alla barbabietola, caprino e timo fresco", "Tortelli ripieni di anatra, burro e suo fondo ristretto"] },
          { label: "Secondo", items: ["Guancia di manzo brasata al Chianti a bassa temperatura, purè di patate vellutato e il suo fondo ristretto"] },
          { label: "Dessert", items: ["Bavarese al cioccolato bianco, gelée di lamponi, biscuit al cacao e croccante di arachidi salate"] },
          { label: "A mezzanotte", items: ["Cotechino e lenticchie della fortuna", "Brindisi di mezzanotte"] },
        ],
      },
      {
        name: "Menu di pesce",
        price: 100,
        included: ["Inclusi pane fatto in casa, coperto, acqua e caffè", "Vino bianco: una bottiglia ogni tre persone · Prosecco per i brindisi"],
        kids: [],
        courses: [
          { label: "Entrée di benvenuto", items: ["Mini cannolo croccante con mousse di tonno, uovo e capperi", "Bon bon di patate e gamberi con maionese al lime", "Accompagnati da un calice di prosecco"] },
          { label: "Antipasto", items: ["Polpo arrosto su crema di cannellini al rosmarino e olio al prezzemolo"] },
          { label: "Primi", items: ["Bottoni ripieni di gambero rosso con burro nocciola, salvia croccante e limone", "Risotto Carnaroli ai carciofi e bottarga di muggine con carciofi croccanti"] },
          { label: "Secondo", items: ["Filetto di branzino al cartoccio con verdurine croccanti, purè vellutato di patate e spinacini freschi saltati"] },
          { label: "Dessert", items: ["Bavarese al cioccolato bianco, gelée di lamponi, biscuit al cacao e croccante di arachidi salate"] },
          { label: "A mezzanotte", items: ["Cotechino e lenticchie della tradizione", "Brindisi con prosecco"] },
        ],
      },
    ] as NyMenu[],
  },
  en: {
    eyebrow: "New Year's Eve at the Portale",
    h1: "New Year's Eve dinner in Valdarno at Antico Portale",
    lede: "On 31 December we say goodbye to 2026 with a meat or fish dinner, a DJ during dinner, live sax around 11pm, the midnight toast and the cocktail bar until 2am.",
    when: "31 December 2026 · dinner and party until 2am",
    programTitle: "The New Year's Eve programme",
    program: [
      { label: "During dinner", text: "The DJ's music accompanies the dinner." },
      { label: "Around 11pm", text: "The rhythm changes with live sax." },
      { label: "At midnight", text: "We count down the last seconds of the year together. A bottle of sparkling wine to uncork at every table." },
      { label: "After the toast", text: "The cocktail bar opens and we dance until 2am." },
    ],
    programNote: "Cocktail bar drinks are extra.",
    deposit: "A 50% deposit is required to confirm.",
    download: "Download the menus (PDF)",
    book: "Book on WhatsApp",
    perPerson: "per person",
    ctaEyebrow: "New Year's Eve 2026",
    ctaTitle: "New Year's Eve at the Portale",
    ctaText: "Meat (€85) or fish (€100) dinner, DJ, live sax, midnight toast and cocktail bar until 2am.",
    ctaButton: "Discover the New Year's dinner",
    back: "Back to home",
    menus: [
      {
        name: "Meat menu",
        price: 85,
        included: ["Included: homemade bread, cover, water and coffee", "Wine: one bottle every three people"],
        kids: ["Children 0–6 · €25", "Children 6–12 · €40"],
        courses: [
          { label: "Welcome buffet with bubbles", items: ["Mini savoury cannolo with ricotta, honey and walnuts", "Crispy potato and pecorino bonbon on leek cream"] },
          { label: "Starter", items: ["Crispy beef millefeuille, artichoke cream, Parmigiano wafer and balsamic reduction"] },
          { label: "First courses", items: ["Beetroot risotto with goat's cheese and fresh thyme", "Duck-filled tortelli, butter and reduced jus"] },
          { label: "Main course", items: ["Beef cheek slow-braised in Chianti, velvety mashed potatoes and its reduced jus"] },
          { label: "Dessert", items: ["White chocolate bavarois, raspberry gelée, cocoa biscuit and salted peanut brittle"] },
          { label: "At midnight", items: ["Cotechino and lucky lentils", "Midnight toast"] },
        ],
      },
      {
        name: "Fish menu",
        price: 100,
        included: ["Included: homemade bread, cover, water and coffee", "White wine: one bottle every three people · Prosecco for the toasts"],
        kids: [],
        courses: [
          { label: "Welcome entrée", items: ["Crispy mini cannolo with tuna, egg and caper mousse", "Potato and prawn bonbon with lime mayonnaise", "Served with a glass of prosecco"] },
          { label: "Starter", items: ["Roast octopus on rosemary cannellini cream and parsley oil"] },
          { label: "First courses", items: ["Red prawn bottoni with brown butter, crispy sage and lemon", "Carnaroli risotto with artichokes and mullet bottarga, crispy artichokes"] },
          { label: "Main course", items: ["Sea bass fillet en papillote with crunchy vegetables, velvety mashed potatoes and sautéed baby spinach"] },
          { label: "Dessert", items: ["White chocolate bavarois, raspberry gelée, cocoa biscuit and salted peanut brittle"] },
          { label: "At midnight", items: ["Traditional cotechino and lentils", "Prosecco toast"] },
        ],
      },
    ] as NyMenu[],
  },
};

export interface NyMenu extends ChristmasMenu { price: number; included: string[]; kids: string[] }
