import { routes } from "../config/routes";
import type { CourseLevel, Locale, RouteDefinition, RouteKey } from "../types/site";

export function getLocaleFromUrl(url: URL): Locale {
  if (url.pathname === "/fr" || url.pathname.startsWith("/fr/")) return "fr";
  if (url.pathname === "/en" || url.pathname.startsWith("/en/")) return "en";
  return "de";
}

export function getLocalizedPath(locale: Locale, route: RouteKey): string {
  return routes[route][locale];
}

export function getLanguagePaths(route: RouteKey): RouteDefinition {
  return routes[route];
}

export function getCourseLanguagePaths(level: CourseLevel): RouteDefinition {
  const slug = level.toLowerCase();

  return {
    de: `${routes.courses.de}${slug}/`,
    fr: `${routes.courses.fr}${slug}/`,
    en: `${routes.courses.en}${slug}/`,
  };
}

export function formatFcfa(value: number, locale: Locale): string {
  const numberLocales: Record<Locale, string> = {
    de: "de-DE",
    fr: "fr-FR",
    en: "en-GB",
  };

  const numberLocale = numberLocales[locale];
  return `${new Intl.NumberFormat(numberLocale).format(value)} FCFA`;
}

export function formatNumber(value: number, locale: Locale): string {
  const numberLocales: Record<Locale, string> = {
    de: "de-DE",
    fr: "fr-FR",
    en: "en-GB",
  };

  return new Intl.NumberFormat(numberLocales[locale], {
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatLocalizedDate(date: string, locale: Locale): string {
  const dateLocales: Record<Locale, string> = {
    de: "de-DE",
    fr: "fr-FR",
    en: "en-GB",
  };

  return new Intl.DateTimeFormat(dateLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
