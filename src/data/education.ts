import { localize, type Lang, type Localized } from "../i18n";

export interface EducationEntry {
  degree: string;
  institution: string;
  years: string;
}

const entries: { degree: Localized; institution: string; years: string }[] = [
  { degree: { en: "MBA — New Branding Innovation", pt: "MBA — New Branding Innovation" }, institution: "Rio Branco", years: "2018–2020" },
  { degree: { en: "Bachelor — Marketing & Advertising", pt: "Bacharelado — Marketing e Propaganda" }, institution: "ESAMC", years: "2006–2011" },
];

export function getEducation(lang: Lang): EducationEntry[] {
  return localize(entries, lang);
}
