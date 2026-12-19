import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Build target: Nitro's default (Node server → .output/server/index.mjs).
// Other hosts: set NITRO_PRESET at build time, e.g. NITRO_PRESET=vercel,
// netlify, cloudflare_module, or static (see https://nitro.build/deploy).
export default defineConfig({
  server: { port: 8080, host: true },
  resolve: { dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"] },
  plugins: [
    tsconfigPaths(),
    tanstackStart(),
    nitro(),
    viteReact(),
    tailwindcss(),
  ],
});
