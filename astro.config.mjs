import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";

const site = process.env.SITE_URL || "https://aree-sosta-camper-italia.vercel.app";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
