export const locales = ["de", "fr", "en"] as const;

export type Locale = (typeof locales)[number];
export type CourseLevel = "A1" | "A2" | "B1" | "B2" | "C1";

export type LocalizedText = Record<Locale, string>;
export type LocalizedStringList = Record<Locale, readonly string[]>;

export interface Course {
  level: CourseLevel;
  levelName: LocalizedText;
  description: LocalizedText;
  overview: LocalizedText;
  outcomes: LocalizedStringList;
  durationMonths: number;
  priceFcfa: number | null;
  featured?: boolean;
}

export type RouteDefinition = Record<Locale, string>;

export type RouteKey =
  "home" | "courses" | "examPreparation" | "nextIntake" | "about" | "contact" | "legal" | "privacy";
