import { defineConfig } from "astro/config";

export default defineConfig({
  build: {
    format: "directory",
  },
  i18n: {
    defaultLocale: "de",
    locales: ["de", "fr"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});

