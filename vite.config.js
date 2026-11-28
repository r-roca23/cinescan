import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // "@/..." apunta a la carpeta src/ (evita rutas como ../../../)
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
