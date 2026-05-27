// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  output: "static",
  site: "https://www.respire-info.fr",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
