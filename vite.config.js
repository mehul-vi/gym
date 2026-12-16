import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sitemapPlugin from "vite-plugin-sitemap";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    sitemapPlugin({
      hostname: "https://rockxtremefitness.in",
      dynamicRoutes: [
        "/",
        "/about",
        "/programs",
        "/trainers",
        "/membership",
        "/gallery",
        "/contact",
      ],
      lastmod: new Date().toISOString(),
      changefreq: "weekly",
      priority: 0.8,
      exclude: ["/404"],
      generateRobotsTxt: true,
    }),
  ],
});