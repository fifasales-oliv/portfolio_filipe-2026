import { logos } from "./logos";
import { localize, localizePath, type Lang, type Localized } from "../i18n";

export interface WorkCard {
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  aspect: "4 / 5" | "1 / 1" | "3 / 4";
  width: number;
  height: number;
  href: string;
  /** Frames for a fast-cut reel that replaces the still image once the card scrolls into view. */
  reel?: { src: string; color: string }[];
}

type Text = string | Localized;

const cards: (Omit<WorkCard, "title" | "category" | "imageAlt"> & { title: Text; category: Text; imageAlt: Text })[] = [
  {
    title: { en: "Cortex Rebrand", pt: "Rebranding da Cortex" },
    category: "Rebranding",
    image: "/images/work/cortex-rebrand-thumb.jpg",
    imageAlt: { en: "The cortex logo in white over a deep violet field with a volumetric wave", pt: "O logo da cortex em branco sobre um fundo violeta profundo com uma onda volumétrica" },
    aspect: "4 / 5",
    width: 1600,
    height: 1067,
    href: "/work/cortex-rebrand/",
  },
  {
    title: "Cortex Summit",
    category: { en: "Brand identity", pt: "Identidade de marca" },
    image: "/images/work/cortex-summit-thumb.jpg",
    imageAlt: { en: "Cortex Summit coral symbol on a deep purple background", pt: "Símbolo coral do Cortex Summit sobre fundo roxo profundo" },
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/cortex-summit/",
  },
  {
    title: { en: "Don't Feed This Monster", pt: "Não Alimente Este Monstro" },
    category: { en: "Campaign", pt: "Campanha" },
    image: "/images/work/dont-feed-this-monster-thumb.jpg",
    imageAlt: { en: "Don't Feed This Monster pink poster with an illustrated monster", pt: "Cartaz rosa de Não Alimente Este Monstro com um monstro ilustrado" },
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/dont-feed-this-monster/",
  },
  {
    title: { en: "The Tale of Fire and History", pt: "O Fogo e a História" },
    category: { en: "Film", pt: "Filme" },
    image: "/images/work/tale-of-fire-and-history.gif",
    imageAlt: { en: "Animated rocket launching over flames", pt: "Animação de um foguete decolando sobre as chamas" },
    aspect: "3 / 4",
    width: 600,
    height: 338,
    href: "/work/tale-of-fire-and-history/",
  },
  {
    title: "Logofolio",
    category: { en: "Brand design", pt: "Design de marcas" },
    image: "/images/work/logofolio-thumb.jpg",
    imageAlt: { en: "Grid of brand logos from the logofolio collection", pt: "Grade de logos da coleção do logofolio" },
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/logofolio/",
    reel: logos.map(({ src, color }) => ({ src, color })),
  },
  {
    title: "Granullê",
    category: { en: "Brand identity", pt: "Identidade de marca" },
    image: "/images/work/granulle-thumb.jpg",
    imageAlt: { en: "Granullê wordmark in plum on a rose pink background", pt: "Logotipo da Granullê em ameixa sobre fundo rosa" },
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/granulle/",
  },
];

/** The work cards in one language, linking to pages in that language. */
export function getWorkCards(lang: Lang): WorkCard[] {
  return cards.map((card) => ({ ...localize(card, lang), href: localizePath(card.href, lang) }) as WorkCard);
}
