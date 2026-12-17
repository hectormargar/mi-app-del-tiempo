# Mi App del Tiempo

App sencilla que muestra el tiempo actual de una ciudad usando la API de [OpenWeatherMap](https://openweathermap.org/api).

## Puesta en marcha

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Copia `.env.example` a `.env` y pon tu clave de OpenWeatherMap:
   ```
   VITE_OPENWEATHER_API_KEY=tu_clave_de_openweathermap
   ```
3. Arranca el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Diseño

Comparte el sistema visual de [mi landing](https://hectormargar.github.io/mi-landing/)
para que el portfolio sea coherente: tipografías Fraunces e Inter (alojadas en local),
la misma paleta con modo claro/oscuro y las ondas de fondo.

- **Tailwind CSS v4** como plugin de Vite: se compila solo con `npm run dev` / `npm run build`.
- `styles.css` contiene el tema (colores, fuentes) y los pocos componentes propios;
  el resto son clases de Tailwind en `index.html` y `script.js`.

## Build

```bash
npm run build
```

Genera la carpeta `dist/` lista para publicar.

## Licencias

Fuentes Inter y Fraunces: SIL Open Font License 1.1 (ver `fuentes/OFL-*.txt`).
