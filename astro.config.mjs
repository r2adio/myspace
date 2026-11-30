// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://r2adio.pages.dev",
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Cousine",
      cssVariable: "--font-roboto",
    },
  ],
});
