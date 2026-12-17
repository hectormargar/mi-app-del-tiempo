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

## Build

```bash
npm run build
```

Genera la carpeta `dist/` lista para publicar.
