import { localize, type Lang, type Localized } from "../i18n";

export interface ExperienceEntry {
  role: string;
  company: string;
  years: string;
}

const entries: { role: Localized; company: string; years: Localized }[] = [
  { role: { en: "Brand & Design Coordinator", pt: "Coordenador de Branding & Design" }, company: "Cortex", years: { en: "Sep 2022 – Present", pt: "set 2022 – hoje" } },
  { role: { en: "Senior Brand Designer", pt: "Brand Designer Sênior" }, company: "Cortex", years: { en: "Aug 2020 – Sep 2022", pt: "ago 2020 – set 2022" } },
  { role: { en: "Co-founder & Creative Director", pt: "Cofundador e Diretor de Criação" }, company: "Urso Agência", years: { en: "Apr 2014 – Jul 2021", pt: "abr 2014 – jul 2021" } },
  { role: { en: "Co-founder & Designer", pt: "Cofundador e Designer" }, company: "In-Pulsa", years: { en: "Jul 2014 – Jun 2015", pt: "jul 2014 – jun 2015" } },
  { role: { en: "Art Director", pt: "Diretor de Arte" }, company: "Sótom Comunica", years: { en: "2010 – 2014", pt: "2010 – 2014" } },
  { role: { en: "Co-founder, Visual & Motion Designer", pt: "Cofundador, Visual e Motion Designer" }, company: "Agência Pitaia", years: { en: "2009", pt: "2009" } },
  { role: { en: "Graphic Designer", pt: "Designer Gráfico" }, company: "Agência Aliah", years: { en: "2009", pt: "2009" } },
  { role: { en: "Graphic Designer", pt: "Designer Gráfico" }, company: "Rede Estado", years: { en: "2008", pt: "2008" } },
  { role: { en: "Graphic Designer", pt: "Designer Gráfico" }, company: "Agência Orion", years: { en: "2007", pt: "2007" } },
];

export function getExperience(lang: Lang): ExperienceEntry[] {
  return localize(entries, lang);
}
