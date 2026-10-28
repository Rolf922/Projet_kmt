import type { LocalizedText } from "../types/site";

export const currentIntake = {
  active: true,
  startDate: "2026-11-02",
  flyer: {
    src: "/images/kmt-flyer-rentree-2026-11-02.webp",
    originalSrc: "/images/kmt-flyer-rentree-2026-11-02.jpeg",
    width: 900,
    height: 1073,
    alt: {
      de: "KMT-Center-Flyer zum Online-Deutschkursstart am 2. November 2026 mit Kursgebühren für A1 bis B2.",
      fr: "Flyer KMT Center de la rentrée des cours d’allemand en ligne du 2 novembre 2026 avec les tarifs A1 à B2.",
      en: "KMT Center flyer for the online German course intake starting 2 November 2026, with A1 to B2 course fees.",
    } satisfies LocalizedText,
  },
} as const;
