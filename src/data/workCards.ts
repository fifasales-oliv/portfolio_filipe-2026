import { logos } from "./logos";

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

export const workCards: WorkCard[] = [
  {
    title: "Cortex Rebrand",
    category: "Rebranding",
    image: "/images/work/cortex-rebrand-thumb.jpg",
    imageAlt: "The cortex logo in white over a deep violet field with a volumetric wave",
    aspect: "4 / 5",
    width: 1600,
    height: 1067,
    href: "/work/cortex-rebrand/",
  },
  {
    title: "Cortex Summit",
    category: "Brand identity",
    image: "/images/work/cortex-summit-thumb.jpg",
    imageAlt: "Cortex Summit coral symbol on a deep purple background",
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/cortex-summit/",
  },
  {
    title: "Don't Feed This Monster",
    category: "Campaign",
    image: "/images/work/dont-feed-this-monster-thumb.jpg",
    imageAlt: "Don't Feed This Monster pink poster with an illustrated monster",
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/dont-feed-this-monster/",
  },
  {
    title: "The Tale of Fire and History",
    category: "Film",
    image: "/images/work/tale-of-fire-and-history.gif",
    imageAlt: "Animated rocket launching over flames",
    aspect: "3 / 4",
    width: 600,
    height: 338,
    href: "/work/tale-of-fire-and-history/",
  },
  {
    title: "Logofolio",
    category: "Brand design",
    image: "/images/work/logofolio-thumb.jpg",
    imageAlt: "Grid of brand logos from the logofolio collection",
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/logofolio/",
    reel: logos.map(({ src, color }) => ({ src, color })),
  },
  {
    title: "Granullê",
    category: "Brand identity",
    image: "/images/work/granulle-thumb.jpg",
    imageAlt: "Granullê wordmark in plum on a rose pink background",
    aspect: "4 / 5",
    width: 1600,
    height: 2000,
    href: "/work/granulle/",
  },
];
