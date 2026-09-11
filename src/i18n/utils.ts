import { routes } from "../config/routes";
import type { Locale, RouteKey } from "../types/site";

export function getLocaleFromUrl(url: URL): Locale {
  return url.pathname === "/fr" || url.pathname.startsWith("/fr/") ? "fr" : "de";
}

export function getLocalizedPath(locale: Locale, route: RouteKey): string {
  return routes[route][locale];
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "de" ? "fr" : "de";
}

export function formatFcfa(value: number, locale: Locale): string {
  const numberLocale = locale === "de" ? "de-DE" : "fr-FR";
  return `${new Intl.NumberFormat(numberLocale).format(value)} FCFA`;
}

