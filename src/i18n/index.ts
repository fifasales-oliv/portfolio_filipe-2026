// Two languages: English at the root (/, /about/, /work/...) and Brazilian Portuguese under /pt/.
// Copy is written next to the markup as `{ en, pt }` pairs and resolved with `localize()`,
// so each page keeps one layout and one stylesheet for both languages.

export const languages = { en: "English", pt: "Português" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

/** Value of the `lang` attribute for each language. */
export const htmlLang: Record<Lang, string> = { en: "en", pt: "pt-BR" };
/** Open Graph locale for each language. */
export const ogLocale: Record<Lang, string> = { en: "en_US", pt: "pt_BR" };

export type Localized<T = string> = { en: T; pt: T };

/** The language of the current page, from `Astro.currentLocale`. */
export function getLang(locale: string | undefined): Lang {
  return locale === "pt" ? "pt" : "en";
}

/** Prefixes an internal path (which may carry a #hash) with the language folder. */
export function localizePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  if (path.startsWith("/#")) return `/pt${path}`;
  return path === "/" ? "/pt/" : `/pt${path}`;
}

/** Removes the language folder from a pathname: /pt/about/ → /about/. */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/pt(?=\/|$)/, "") || "/";
}

type Resolved<T> = T extends { en: infer E; pt: unknown }
  ? E
  : T extends readonly (infer U)[]
    ? Resolved<U>[]
    : T extends object
      ? { [K in keyof T]: Resolved<T[K]> }
      : T;

function isLocalized(value: unknown): value is Localized<unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && "en" in value && "pt" in value;
}

/** Deep-resolves every `{ en, pt }` pair inside `value` to the given language. */
export function localize<T>(value: T, lang: Lang): Resolved<T> {
  if (isLocalized(value)) return value[lang] as Resolved<T>;
  if (Array.isArray(value)) return value.map((item) => localize(item, lang)) as Resolved<T>;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, localize(item, lang)]),
    ) as Resolved<T>;
  }
  return value as Resolved<T>;
}

/** Interface copy shared across pages. */
export const ui = {
  en: {
    skip: "Skip to content",
    navPrimary: "Primary",
    navWork: "Work",
    navAbout: "About",
    languageLabel: "Language",
    switchTo: "Ver em português",
    backToWork: "← Back to work",
    crumbWork: "Work",
    nextProject: "Next project",
    results: "Results",
    context: "The context",
    challenge: "The challenge",
    execution: "The execution",
    identity: "The identity",
    strategy: "The strategy",
    myRole: "My role",
    noVideo: "Your browser doesn't support embedded video. You can",
    instead: " instead.",
    downloadFilm: "download the film",
  },
  pt: {
    skip: "Pular para o conteúdo",
    navPrimary: "Principal",
    navWork: "Projetos",
    navAbout: "Sobre",
    languageLabel: "Idioma",
    switchTo: "View in English",
    backToWork: "← Voltar aos projetos",
    crumbWork: "Projetos",
    nextProject: "Próximo projeto",
    results: "Resultados",
    context: "O contexto",
    challenge: "O desafio",
    execution: "A execução",
    identity: "A identidade",
    strategy: "A estratégia",
    myRole: "Meu papel",
    noVideo: "Seu navegador não reproduz vídeo incorporado. Se preferir, você pode",
    instead: ".",
    downloadFilm: "baixar o filme",
  },
} as const;

export function useTranslations(lang: Lang) {
  return ui[lang];
}
