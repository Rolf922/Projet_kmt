export const locales = ["de", "fr"] as const;

export type Locale = (typeof locales)[number];
export type CourseLevel = "A1" | "A2" | "B1" | "B2" | "C1";

export interface LocalizedText {
  de: string;
  fr: string;
}

export interface Course {
  level: CourseLevel;
  description: LocalizedText;
  durationMonths: number;
  priceFcfa: number | null;
  featured?: boolean;
}

export interface RouteDefinition {
  de: string;
  fr: string;
}

export type RouteKey =
  | "home"
  | "courses"
  | "examPreparation"
  | "about"
  | "contact"
  | "legal"
  | "privacy";

