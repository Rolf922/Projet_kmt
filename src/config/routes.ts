import type { RouteDefinition, RouteKey } from "../types/site";

export const routes: Record<RouteKey, RouteDefinition> = {
  home: { de: "/", fr: "/fr/" },
  courses: { de: "/online-kurse/", fr: "/fr/cours-en-ligne/" },
  examPreparation: {
    de: "/pruefungsvorbereitung/",
    fr: "/fr/preparation-examens/",
  },
  about: { de: "/ueber-uns/", fr: "/fr/a-propos/" },
  contact: { de: "/kontakt/", fr: "/fr/contact/" },
  legal: { de: "/impressum/", fr: "/fr/mentions-legales/" },
  privacy: { de: "/datenschutz/", fr: "/fr/confidentialite/" },
};

