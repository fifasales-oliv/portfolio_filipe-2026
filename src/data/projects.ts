import { localize, type Lang, type Localized } from "../i18n";

export interface GalleryItem {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  client?: string;
  year?: string;
  category: string;
  summary: string;
  description: string;
  role: string[];
  image: string;
  imageAlt: string;
  detailImage?: string;
  detailImageAlt?: string;
  gallery?: GalleryItem[];
}

type Text = string | Localized;

/** A project as written here: any text field may be an `{ en, pt }` pair. */
interface ProjectSource {
  slug: string;
  title: Text;
  client?: Text;
  year?: string;
  category: Text;
  summary: Text;
  description: Text;
  role: Text[];
  image: string;
  imageAlt: Text;
  detailImage?: string;
  detailImageAlt?: Text;
  gallery?: { src: string; alt: Text }[];
}

const monsterAlt = (en: string, pt: string): Localized => ({ en, pt });
const logoAlt = (name: string, en: string, pt: string): Localized => ({
  en: `${name} — ${en} logo presentation`,
  pt: `${name} — apresentação do logo (${pt})`,
});

const sources: ProjectSource[] = [
  {
    slug: "cortex-rebrand",
    title: { en: "Cortex Rebrand", pt: "Rebranding da Cortex" },
    client: "Cortex",
    year: "2025",
    category: "Rebranding",
    summary: {
      en: "A 22-year-old data company became one augmented intelligence brand — made for humans, powered by AI.",
      pt: "Uma empresa de dados com 22 anos de estrada virou uma só marca de inteligência aumentada — made for humans, powered by AI.",
    },
    description: {
      en: "Built with the branding agency Brand Gym: I managed the project inside Cortex, set the visual direction and led the implementation, from the website and values book to the office and every channel.",
      pt: "Feito com a consultoria de branding Brand Gym: geri o projeto dentro da Cortex, defini a direção visual e liderei a implantação, do site e do livro de valores ao escritório e a todos os canais.",
    },
    role: [
      { en: "Project leadership", pt: "Liderança do projeto" },
      { en: "Visual direction", pt: "Direção visual" },
      { en: "Brand implementation", pt: "Implantação da marca" },
      { en: "Brand architecture", pt: "Arquitetura de marca" },
    ],
    image: "/images/work/cortex-rebrand-thumb.jpg",
    imageAlt: {
      en: "The cortex logo in white over a deep violet field with a volumetric wave",
      pt: "O logo da cortex em branco sobre um fundo violeta profundo com uma onda volumétrica",
    },
  },
  {
    slug: "cortex-summit",
    title: "Cortex Summit",
    client: "Cortex",
    year: "2026",
    category: { en: "Brand identity", pt: "Identidade de marca" },
    summary: {
      en: "A new identity for Brazil's largest AI and go-to-market event — rebuilt from the Cortex brand and scaled from a wordmark to a 1,300-seat theatre.",
      pt: "Uma nova identidade para o maior evento de IA e go-to-market do Brasil — refeita a partir da marca Cortex e levada de um logotipo a um teatro de 1.300 lugares.",
    },
    description: {
      en: "After Cortex's rebrand, I led the new identity for the third edition of Cortex Summit: a typographic lockup, the Cortex palette in new proportions, Bebas Neue headlines and an outlined “26” as the edition's signature — rolled out from social and speaker kits to credentials, signage, the Cortex stand and the theatre's LED screens.",
      pt: "Depois do rebranding da Cortex, liderei a nova identidade da terceira edição do Cortex Summit: uma assinatura tipográfica, a paleta da Cortex em novas proporções, títulos em Bebas Neue e um “26” vazado como marca registrada da edição — aplicada das redes sociais e kits de palestrantes às credenciais, à sinalização, ao estande da Cortex e aos telões de LED do teatro.",
    },
    role: [
      { en: "Creative direction", pt: "Direção criativa" },
      { en: "Brand identity", pt: "Identidade de marca" },
      { en: "Event design system", pt: "Sistema visual do evento" },
    ],
    image: "/images/work/cortex-summit-thumb.jpg",
    imageAlt: {
      en: "Cortex Summit coral symbol on a deep purple background",
      pt: "Símbolo coral do Cortex Summit sobre fundo roxo profundo",
    },
  },
  {
    slug: "dont-feed-this-monster",
    title: { en: "Don't Feed This Monster", pt: "Não Alimente Este Monstro" },
    client: { en: "Omega Food", pt: "Omega Alimentação" },
    year: "2019",
    category: { en: "Campaign", pt: "Campanha" },
    summary: {
      en: "A campaign that turned food waste into a monster to fight — and cut plate waste 30% across Omega Food's corporate and hospital restaurants.",
      pt: "Uma campanha que transformou o desperdício de comida num monstro a ser combatido — e reduziu em 30% as sobras no prato nos restaurantes corporativos e hospitalares da Omega Alimentação.",
    },
    description: {
      en: "Omega Food runs restaurant operations for companies and hospitals across Brazil, serving over 8,000 employees a day around a simple promise: healthy, quality meals. But plate after plate was coming back untouched, and the usual playbook of informational posters and generic sustainability messaging wasn't moving the needle. I led the concept and execution of Don't Feed This Monster, built on a simple insight: food waste is invisible because nobody treats it like a threat — so we made it one. A cast of original monsters fed on food scraps, growing stronger with every wasted meal, rendered in a visual language deliberately far from the guilt-driven tone that usually surrounds this topic. The campaign rolled out across posters, stickers, placemats, and social media, meeting employees from the moment they walked in to the moment they sat down to eat. Food waste dropped 30% across every restaurant where it ran.",
      pt: "A Omega Alimentação opera restaurantes de empresas e hospitais pelo Brasil, servindo mais de 8 mil colaboradores por dia com uma promessa simples: refeições saudáveis e de qualidade. Mas prato após prato voltava cheio, e a receita de sempre — cartazes informativos e mensagens genéricas de sustentabilidade — não mudava nada. Liderei o conceito e a execução de Não Alimente Este Monstro, a partir de um insight simples: o desperdício é invisível porque ninguém o trata como ameaça — então nós o transformamos em uma. Um elenco de monstros originais se alimentava de restos de comida e ficava mais forte a cada refeição desperdiçada, numa linguagem visual propositalmente longe do tom de culpa que costuma cercar o tema. A campanha se espalhou por cartazes, adesivos, jogos americanos e redes sociais, acompanhando os colaboradores da entrada no restaurante até o momento de sentar para comer. O desperdício caiu 30% em todos os restaurantes onde ela rodou.",
    },
    role: [
      { en: "Concept & creative direction", pt: "Conceito e direção criativa" },
      { en: "Character illustration", pt: "Ilustração de personagens" },
      { en: "Campaign design", pt: "Design da campanha" },
    ],
    image: "/images/work/dont-feed-this-monster.jpg",
    imageAlt: monsterAlt(
      "Don't Feed This Monster pink poster with an illustrated monster",
      "Cartaz rosa de Não Alimente Este Monstro com um monstro ilustrado",
    ),
    detailImage: "/images/work/dont-feed-this-monster.jpg",
    detailImageAlt: monsterAlt(
      "Don't Feed This Monster pink poster with an illustrated monster",
      "Cartaz rosa de Não Alimente Este Monstro com um monstro ilustrado",
    ),
    gallery: [
      {
        src: "/images/work/dont-feed-this-monster/storefront-mockup.jpg",
        alt: monsterAlt("Don't Feed This Monster posters applied to a storefront window display", "Cartazes de Não Alimente Este Monstro aplicados numa vitrine"),
      },
      {
        src: "/images/work/dont-feed-this-monster/sticker-set.jpg",
        alt: monsterAlt("Sticker set featuring the full cast of Don't Feed This Monster characters", "Cartela de adesivos com todos os personagens de Não Alimente Este Monstro"),
      },
      {
        src: "/images/work/dont-feed-this-monster/placemat-dino.jpg",
        alt: monsterAlt("Don't Feed This Monster placemat design with the dinosaur monster devouring a city", "Jogo americano de Não Alimente Este Monstro com o monstro dinossauro devorando uma cidade"),
      },
      {
        src: "/images/work/dont-feed-this-monster/poster-blob.jpg",
        alt: monsterAlt("Purple horned monster poster from the Don't Feed This Monster campaign", "Cartaz do monstro roxo com chifres, da campanha Não Alimente Este Monstro"),
      },
      {
        src: "/images/work/dont-feed-this-monster/poster-mouth.jpg",
        alt: monsterAlt("Blue hooded monster poster from the Don't Feed This Monster campaign", "Cartaz do monstro azul de capuz, da campanha Não Alimente Este Monstro"),
      },
      {
        src: "/images/work/dont-feed-this-monster/poster-melt.jpg",
        alt: monsterAlt("Melting popsicle-headed monster poster from the Don't Feed This Monster campaign", "Cartaz do monstro com cabeça de picolé derretendo, da campanha Não Alimente Este Monstro"),
      },
      {
        src: "/images/work/dont-feed-this-monster/poster-trash.jpg",
        alt: monsterAlt("Teal trash monster poster from the Don't Feed This Monster campaign", "Cartaz do monstro-lixo verde-azulado, da campanha Não Alimente Este Monstro"),
      },
      {
        src: "/images/work/dont-feed-this-monster/poster-robot.jpg",
        alt: monsterAlt("Green robot monster poster from the Don't Feed This Monster campaign", "Cartaz do monstro-robô verde, da campanha Não Alimente Este Monstro"),
      },
    ],
  },
  {
    slug: "tale-of-fire-and-history",
    title: { en: "The Tale of Fire and History", pt: "O Fogo e a História" },
    client: "ABSPK",
    year: "2019",
    category: { en: "Film", pt: "Filme" },
    summary: {
      en: "A campaign that turned a preventable tragedy into a national case for fire prevention — written, directed, and produced end to end.",
      pt: "Uma campanha que transformou uma tragédia evitável num alerta nacional sobre prevenção de incêndios — com roteiro, direção e produção do começo ao fim.",
    },
    description: {
      en: "As Creative Director at Urso Propaganda, I led The Tale of Fire and History from concept to execution for ABSPK, the Brazilian sprinkler association — writing the script, directing the visual identity, and overseeing every creative front.",
      pt: "Como Diretor de Criação da Urso Propaganda, liderei O Fogo e a História do conceito à execução para a ABSPK, a Associação Brasileira de Sprinklers — escrevi o roteiro, dirigi a identidade visual e acompanhei todas as frentes criativas.",
    },
    role: [
      { en: "Creative direction", pt: "Direção criativa" },
      { en: "Script", pt: "Roteiro" },
      { en: "Motion design", pt: "Motion design" },
      { en: "Film production", pt: "Produção audiovisual" },
    ],
    image: "/images/work/tale-of-fire-and-history.gif",
    imageAlt: { en: "Animated rocket launching over flames", pt: "Animação de um foguete decolando sobre as chamas" },
  },
  {
    slug: "logofolio",
    title: "Logofolio",
    category: { en: "Brand design", pt: "Design de marcas" },
    summary: {
      en: "A brand identity is often the first thing people see and the last thing they forget. Over the course of my career, I've had the opportunity to build more than 100 of them — from early-stage startups finding their voice for the first time to established corporate and consumer brands repositioning for a new chapter.",
      pt: "A identidade de uma marca costuma ser a primeira coisa que as pessoas veem e a última que esquecem. Ao longo da carreira, tive a chance de criar mais de 100 delas — de startups encontrando a própria voz pela primeira vez a marcas corporativas e de consumo já consolidadas, se reposicionando para um novo capítulo.",
    },
    description: {
      en: "This logofolio is a curated selection of that work. Each mark represents a process: listening to what a business is trying to become, distilling it into something visual, and making sure it holds up at every scale and in every context. Different industries, different audiences, different stories — but the same commitment to craft and strategic intent behind every single one.",
      pt: "Este logofolio é uma seleção desse trabalho. Cada marca representa um processo: ouvir o que um negócio quer se tornar, destilar isso em algo visual e garantir que funcione em qualquer escala e em qualquer contexto. Setores diferentes, públicos diferentes, histórias diferentes — mas o mesmo cuidado com o ofício e a mesma intenção estratégica por trás de cada uma.",
    },
    role: [
      { en: "Brand identity", pt: "Identidade de marca" },
      { en: "Logo design", pt: "Design de logos" },
    ],
    image: "/images/work/logofolio/master-sense.png",
    imageAlt: {
      en: "Master Sense logo presentation, a stylized ingredient drop mark",
      pt: "Apresentação do logo da Master Sense, uma gota estilizada de ingrediente",
    },
    gallery: [
      { src: "/images/work/logofolio/master-sense.png", alt: logoAlt("Master Sense", "ingredients and aromas", "ingredientes e aromas") },
      { src: "/images/work/logofolio/ekadon-filmes.png", alt: logoAlt("Ekadon Filmes", "movie maker", "produtora de filmes") },
      { src: "/images/work/logofolio/emporio-do-lui.png", alt: logoAlt("Empório do Lui", "beer store", "loja de cervejas") },
      { src: "/images/work/logofolio/crossfit-kerberos.png", alt: { en: "Crossfit Kerberos logo presentation", pt: "Crossfit Kerberos — apresentação do logo" } },
      { src: "/images/work/logofolio/eqpa.png", alt: logoAlt("EQPA", "wayfinding design", "design de sinalização") },
      { src: "/images/work/logofolio/rosana.png", alt: logoAlt("Rosana", "jewelry and watches", "joias e relógios") },
      { src: "/images/work/logofolio/in-pulsa.png", alt: logoAlt("In-Pulsa", "innovation consulting", "consultoria de inovação") },
      { src: "/images/work/logofolio/mouve.png", alt: logoAlt("Mouve", "shoes brand", "marca de calçados") },
      { src: "/images/work/logofolio/mvint-estetica.png", alt: logoAlt("M'Vint Estética", "beauty", "estética") },
      { src: "/images/work/logofolio/evencard.png", alt: logoAlt("Evencard", "card conciliator", "conciliação de cartões") },
      { src: "/images/work/logofolio/chacara-paraiso.png", alt: logoAlt("Chácara Paraíso", "place for events", "espaço para eventos") },
      { src: "/images/work/logofolio/ana-carioca.png", alt: logoAlt("Ana Carioca", "rotisserie", "rotisseria") },
      { src: "/images/work/logofolio/belnatur.png", alt: logoAlt("Belnatur", "natural snacks", "snacks naturais") },
      { src: "/images/work/logofolio/mediterraneo.png", alt: logoAlt("Mediterrâneo", "real estate", "mercado imobiliário") },
      { src: "/images/work/logofolio/dili.png", alt: logoAlt("Dili", "pet store", "pet shop") },
      { src: "/images/work/logofolio/focus-transportes.png", alt: logoAlt("Focus Transportes", "transportation", "transportes") },
      { src: "/images/work/logofolio/s4c.png", alt: logoAlt("S4C", "engineering", "engenharia") },
      { src: "/images/work/logofolio/insider-box.png", alt: logoAlt("Insider Box", "cross training", "cross training") },
      { src: "/images/work/logofolio/allge.png", alt: logoAlt("Allge", "logistics consulting", "consultoria em logística") },
      { src: "/images/work/logofolio/dojo.png", alt: logoAlt("Dojo", "leadership school", "escola de liderança") },
    ],
  },
  {
    slug: "granulle",
    title: "Granullê",
    client: "Granullê",
    year: "2025",
    category: { en: "Brand identity", pt: "Identidade de marca" },
    summary: {
      en: "Strategy and identity for a gourmet brigadeiro brand that treats every sweet as an edible jewel.",
      pt: "Estratégia e identidade para uma marca de brigadeiros gourmet que trata cada doce como uma joia comestível.",
    },
    description: {
      en: "Granullê entered a local market where every brigadeiro brand spoke to mothers planning children's parties. I mapped the competitors, positioned the brand as an edible jewel for grown-up taste and built the identity: a swash wordmark, a G symbol that takes a hand-engraved illustration for each occasion, a palette from rose pink to plum and packaging.",
      pt: "A Granullê chegou a um mercado local em que toda marca de brigadeiro falava com mães organizando festa infantil. Mapeei a concorrência, posicionei a marca como uma joia comestível para o paladar adulto e construí a identidade: um logotipo com floreio, um símbolo G que ganha uma ilustração em gravura para cada ocasião, uma paleta do rosa ao ameixa e as embalagens.",
    },
    role: [
      { en: "Brand strategy", pt: "Estratégia de marca" },
      { en: "Brand identity", pt: "Identidade de marca" },
      { en: "Illustration", pt: "Ilustração" },
      { en: "Packaging", pt: "Embalagem" },
    ],
    image: "/images/work/granulle-thumb.jpg",
    imageAlt: {
      en: "Granullê wordmark in plum on a rose pink background",
      pt: "Logotipo da Granullê em ameixa sobre fundo rosa",
    },
  },
];

/** Every project, in the given language. */
export function getProjects(lang: Lang): Project[] {
  return localize(sources, lang) as Project[];
}

// "cortex-rebrand", "cortex-summit", "tale-of-fire-and-history", "dont-feed-this-monster", "logofolio" and "granulle" have their own bespoke pages;
// they stay in the projects list only so the other case studies can still link to them
// as their "next project", but they're excluded from the generic route to avoid duplicates.
const bespokeSlugs = ["cortex-rebrand", "cortex-summit", "tale-of-fire-and-history", "dont-feed-this-monster", "logofolio", "granulle"];

/** Static paths for the generic case page (`work/[slug].astro`) in one language. */
export function getCasePaths(lang: Lang) {
  const projects = getProjects(lang);
  return projects
    .filter((project) => !bespokeSlugs.includes(project.slug))
    .map((project) => {
      const index = projects.findIndex((p) => p.slug === project.slug);
      return {
        params: { slug: project.slug },
        props: { project, next: projects[(index + 1) % projects.length], lang },
      };
    });
}
