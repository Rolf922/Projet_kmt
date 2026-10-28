import { defineConfig } from "astro/config";

export default defineConfig({
  build: {
    format: "directory",
  },
  i18n: {
    defaultLocale: "de",
    locales: ["de", "fr", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
