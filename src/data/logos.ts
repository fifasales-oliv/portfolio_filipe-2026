import { localize, type Lang } from "../i18n";

export interface Logo {
  file: string;
  name: string;
  sector: string;
  desc: string;
  color: string;
  featured?: boolean;
  src: string;
  light: boolean;
}

// Each source image is a 1200×1200 presentation card: the mark on a light field
// fills the top 1200×800, the colour version sits bottom-left (600×400) and the
// lockup bottom-right. The wall crops those regions with background-position,
// so the original cards are reused as-is and shown whole in the lightbox.
const entries = [
  { file: "master-sense", name: "Master Sense", sector: { en: "Food & Beverage", pt: "Alimentos e bebidas" }, desc: { en: "Ingredients and aromas", pt: "Ingredientes e aromas" }, color: "#093e52", featured: true },
  { file: "ekadon-filmes", name: "Ekadon Filmes", sector: { en: "Entertainment", pt: "Entretenimento" }, desc: { en: "Film production company", pt: "Produtora de filmes" }, color: "#181851" },
  { file: "emporio-do-lui", name: "Empório do Lui", sector: { en: "Food & Beverage", pt: "Alimentos e bebidas" }, desc: { en: "Craft beer store", pt: "Loja de cervejas artesanais" }, color: "#f08621" },
  { file: "crossfit-kerberos", name: "Crossfit Kerberos", sector: { en: "Health & Fitness", pt: "Saúde e bem-estar" }, desc: { en: "CrossFit box", pt: "Box de CrossFit" }, color: "#ffcb00", featured: true },
  { file: "eqpa", name: "EQPA", sector: { en: "Infrastructure", pt: "Infraestrutura" }, desc: { en: "Wayfinding design studio", pt: "Estúdio de design de sinalização" }, color: "#183e51" },
  { file: "rosana", name: "Rosana", sector: { en: "Retail", pt: "Varejo" }, desc: { en: "Jewelry and watches", pt: "Joias e relógios" }, color: "#3ca09d" },
  { file: "in-pulsa", name: "In-Pulsa", sector: { en: "Services", pt: "Serviços" }, desc: { en: "Innovation consulting", pt: "Consultoria de inovação" }, color: "#00a49c" },
  { file: "mouve", name: "Mouve", sector: { en: "Retail", pt: "Varejo" }, desc: { en: "Shoe brand", pt: "Marca de calçados" }, color: "#e63446", featured: true },
  { file: "mvint-estetica", name: "M'Vint Estética", sector: { en: "Health & Fitness", pt: "Saúde e bem-estar" }, desc: { en: "Beauty and aesthetics clinic", pt: "Clínica de beleza e estética" }, color: "#bf3742" },
  { file: "evencard", name: "Evencard", sector: { en: "Services", pt: "Serviços" }, desc: { en: "Card payment reconciliation", pt: "Conciliação de pagamentos com cartão" }, color: "#7a1753" },
  { file: "chacara-paraiso", name: "Chácara Paraíso", sector: { en: "Entertainment", pt: "Entretenimento" }, desc: { en: "Venue for events", pt: "Espaço para eventos" }, color: "#c22726" },
  { file: "ana-carioca", name: "Ana Carioca", sector: { en: "Food & Beverage", pt: "Alimentos e bebidas" }, desc: { en: "Rotisserie", pt: "Rotisseria" }, color: "#62c0b7" },
  { file: "belnatur", name: "Belnatur", sector: { en: "Food & Beverage", pt: "Alimentos e bebidas" }, desc: { en: "Natural snacks", pt: "Snacks naturais" }, color: "#00a49c" },
  { file: "mediterraneo", name: "Mediterrâneo", sector: { en: "Infrastructure", pt: "Infraestrutura" }, desc: { en: "Real estate", pt: "Mercado imobiliário" }, color: "#0381b6", featured: true },
  { file: "dili", name: "Dili", sector: { en: "Retail", pt: "Varejo" }, desc: { en: "Pet store", pt: "Pet shop" }, color: "#e5293c" },
  { file: "focus-transportes", name: "Focus Transportes", sector: { en: "Infrastructure", pt: "Infraestrutura" }, desc: { en: "Transportation", pt: "Transportes" }, color: "#001b27" },
  { file: "s4c", name: "S4C", sector: { en: "Infrastructure", pt: "Infraestrutura" }, desc: { en: "Engineering", pt: "Engenharia" }, color: "#004d70" },
  { file: "insider-box", name: "Insider Box", sector: { en: "Health & Fitness", pt: "Saúde e bem-estar" }, desc: { en: "Cross training gym", pt: "Academia de cross training" }, color: "#1d1d1b" },
  { file: "allge", name: "Allge", sector: { en: "Services", pt: "Serviços" }, desc: { en: "Logistics consulting", pt: "Consultoria em logística" }, color: "#efc44f" },
  { file: "dojo", name: "Dojo", sector: { en: "Services", pt: "Serviços" }, desc: { en: "Leadership school", pt: "Escola de liderança" }, color: "#1d1d1b" },
];

/** The logofolio in one language: sector and description translated. */
export function getLogos(lang: Lang): Logo[] {
  return entries.map((logo) => ({
    ...localize(logo, lang),
    src: `/images/work/logofolio/${logo.file}.png`,
    light: isLight(logo.color),
  }));
}

/** Language-neutral use (images and colours only). */
export const logos: Logo[] = getLogos("en");

function isLight(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 170;
}
