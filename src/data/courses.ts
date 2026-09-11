import type { Course } from "../types/site";

export const courses: Course[] = [
  {
    level: "A1",
    description: {
      de: "Dein sicherer Einstieg ins Deutsche.",
      fr: "Tes premières bases solides en allemand.",
    },
    durationMonths: 2,
    priceFcfa: 90_000,
  },
  {
    level: "A2",
    description: {
      de: "Mehr Alltag, mehr Ausdruck, mehr Sicherheit.",
      fr: "Plus d’aisance pour communiquer au quotidien.",
    },
    durationMonths: 2,
    priceFcfa: 90_000,
  },
  {
    level: "B1",
    description: {
      de: "Selbstständig kommunizieren und verstehen.",
      fr: "Communique et comprends de façon autonome.",
    },
    durationMonths: 2,
    priceFcfa: 100_000,
    featured: true,
  },
  {
    level: "B2",
    description: {
      de: "Komplexe Themen souverän meistern.",
      fr: "Maîtrise des sujets plus complexes avec assurance.",
    },
    durationMonths: 2,
    priceFcfa: 110_000,
  },
  {
    level: "C1",
    description: {
      de: "Präzise und differenziert auf hohem Niveau.",
      fr: "Exprime-toi avec précision à un niveau avancé.",
    },
    durationMonths: 2,
    priceFcfa: null,
  },
];

