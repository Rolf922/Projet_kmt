import type { LocalizedStringList } from "../types/site";

export const examPreparation = {
  durationWeeks: 4,
  standardPriceFcfa: 50_000,
  pricedLevels: ["A1", "A2", "B1", "B2"],
  requestLevels: ["C1/TestDaF"],
  features: {
    de: [
      "Realistische Prüfungssimulationen",
      "Strukturierte Übungen für die einzelnen Prüfungsteile",
      "Strategien für Zeitmanagement und Aufgabenplanung",
      "Persönliches Feedback durch die Lehrkraft",
    ],
    fr: [
      "Simulations réalistes des épreuves",
      "Exercices structurés pour chaque partie de l’examen",
      "Stratégies de gestion du temps et d’organisation",
      "Retour personnalisé de l’enseignant",
    ],
    en: [
      "Realistic exam simulations",
      "Structured practice for each exam section",
      "Time-management and task-planning strategies",
      "Personal feedback from the teacher",
    ],
  } satisfies LocalizedStringList,
} as const;
