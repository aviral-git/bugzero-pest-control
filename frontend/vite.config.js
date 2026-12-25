import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Spring Boot runs here during development. Change it with BACKEND_URL.
const backend = process.env.BACKEND_URL || "http://localhost:8080";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": backend } },
  build: { assetsInlineLimit: 0 },
});
