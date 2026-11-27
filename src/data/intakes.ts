import type { LocalizedText } from "../types/site";

export const currentIntake = {
  active: true,
  startDate: "2027-01-04",
  flyer: {
    src: "/images/kmt-flyer-rentree-2027-01-04.webp",
    originalSrc: "/images/kmt-flyer-rentree-2027-01-04.jpg",
    width: 900,
    height: 1125,
    alt: {
      de: "KMT-Center-Flyer zum Online-Deutschkursstart am 4. Januar 2027 mit Kursgebühren für A1 bis B2.",
      fr: "Flyer KMT Center de la rentrée des cours d’allemand en ligne du 4 janvier 2027 avec les tarifs A1 à B2.",
      en: "KMT Center flyer for the online German course intake starting 4 January 2027, with A1 to B2 course fees.",
    } satisfies LocalizedText,
  },
} as const;
