import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://freitasbtw.github.io",
  base: "/freitasdev",
  trailingSlash: "always",
  i18n: { defaultLocale: "pt-BR", locales: ["pt-BR", { path: "en", codes: ["en"] }] },
});
