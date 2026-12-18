/// <reference types="vitest/config" />

import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { analyzer } from "vite-bundle-analyzer";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    cloudflare(),
    analyzer({ analyzerMode: "static" }),
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "clerk-localization",
              test: "/node_modules[\\/]@clerk/localizations/",
            },
            {
              name: "ui-providers",
              test: "/node_modules[\\/]@(?:radix-ui|base-ui)/",
            },
          ],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    fileParallelism: true,
    pool: "vmThreads",
    setupFiles: ["./src/lib/test-utils.tsx"],
    coverage: {
      provider: "v8",
      exclude: ["./src/apis/**"],
    },
  },
  resolve: {
    alias: {
      "@stocks": path.resolve(import.meta.dirname, "./src/components/stocks"),
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  dev: {
    sourcemap: {
      css: true,
    },
  },
  server: {
    port: 5173,
  },
});
