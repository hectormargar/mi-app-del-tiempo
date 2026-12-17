import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Tailwind v4 como plugin de Vite: compila styles.css en `npm run dev` y `npm run build`.
// base: GitHub Pages sirve la web en https://hectormargar.github.io/mi-app-del-tiempo/
// (no en la raíz), así que en el build las rutas llevan ese prefijo. En dev sigue siendo "/".
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/mi-app-del-tiempo/" : "/",
  plugins: [tailwindcss()],
}));
