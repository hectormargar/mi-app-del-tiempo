import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Tailwind v4 como plugin de Vite: compila styles.css en `npm run dev` y `npm run build`.
export default defineConfig({
  plugins: [tailwindcss()],
});
