import { esContent } from "./locales/es";
import type { Locale, PortfolioContent } from "./types";

const CONTENT_BY_LOCALE: Record<Locale, PortfolioContent> = {
  es: esContent,
};

export function getPortfolioContent(locale: Locale = "es"): PortfolioContent {
  return CONTENT_BY_LOCALE[locale];
}

export * from "./types";
