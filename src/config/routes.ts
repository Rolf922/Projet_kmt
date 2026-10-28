import type { RouteDefinition, RouteKey } from "../types/site";

export const routes: Record<RouteKey, RouteDefinition> = {
  home: { de: "/", fr: "/fr/", en: "/en/" },
  courses: {
    de: "/online-kurse/",
    fr: "/fr/cours-en-ligne/",
    en: "/en/online-courses/",
  },
  examPreparation: {
    de: "/pruefungsvorbereitung/",
    fr: "/fr/preparation-examens/",
    en: "/en/exam-preparation/",
  },
  nextIntake: {
    de: "/naechster-kursstart/",
    fr: "/fr/prochaine-rentree/",
    en: "/en/next-intake/",
  },
  about: { de: "/ueber-uns/", fr: "/fr/a-propos/", en: "/en/about/" },
  contact: { de: "/kontakt/", fr: "/fr/contact/", en: "/en/contact/" },
  legal: {
    de: "/impressum/",
    fr: "/fr/mentions-legales/",
    en: "/en/legal-notice/",
  },
  privacy: {
    de: "/datenschutz/",
    fr: "/fr/confidentialite/",
    en: "/en/privacy/",
  },
};
