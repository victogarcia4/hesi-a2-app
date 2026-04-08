import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Set base to "./" so assets resolve correctly on GitHub Pages
// (works whether deployed at root or a /repo-name/ subdirectory)
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
