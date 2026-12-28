import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://freitasbtw.github.io",
  base: "/freitasdev",
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
  i18n: { defaultLocale: "pt-BR", locales: ["pt-BR", { path: "en", codes: ["en"] }] },
});
