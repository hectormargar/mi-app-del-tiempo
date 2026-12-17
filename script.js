const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

const tiempoResultado = document.getElementById("previsionMeteorologica");
const formBuscar = document.getElementById("formBuscar");
const inputCiudad = document.getElementById("inputCiudad");

/* ========== TEMA CLARO / OSCURO (igual que en mi-landing) ==========
   El tema es el atributo data-theme de <html> y se guarda en localStorage
   con la clave "tema". El script inline del <head> lo aplica antes de pintar. */
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");

function temaActual() {
  return root.dataset.theme || "light";
}

// El botón muestra el modo AL QUE vas a cambiar; el aria-label va sincronizado.
function pintarBoton() {
  const oscuro = temaActual() === "dark";
  themeBtn.textContent = oscuro ? "☀" : "☾";
  themeBtn.setAttribute("aria-label", oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
}

themeBtn.addEventListener("click", () => {
  const nuevo = temaActual() === "dark" ? "light" : "dark";
  root.dataset.theme = nuevo;
  try {
    localStorage.setItem("tema", nuevo);
  } catch (e) {
    // Si localStorage está bloqueado, el tema cambia igual pero no se recuerda.
  }
  pintarBoton();
});

pintarBoton();

/* ========== TIEMPO ========== */

// Pinta un mensaje simple (aviso o error) en lugar del resultado.
function mostrarMensaje(texto, esError = false) {
  tiempoResultado.innerHTML = "";
  const p = document.createElement("p");
  p.className = esError ? "m-0 font-semibold text-error" : "m-0 text-text-muted";
  p.textContent = texto; // textContent (no innerHTML): lo que escribe el usuario nunca se interpreta como HTML
  tiempoResultado.append(p);
}

// Pinta la tarjeta con los datos de la API.
function mostrarTiempo(data) {
  tiempoResultado.innerHTML = `
    <article class="reveal rounded border border-line bg-surface p-6 md:p-8">
      <p class="mt-0 mb-2 text-[0.8rem] tracking-[0.1em] text-text-muted uppercase">Ahora mismo en</p>
      <h2 class="mt-0 mb-6" data-campo="ciudad"></h2>
      <p class="m-0 font-serif text-[clamp(3.5rem,2.5rem+5vw,5.5rem)] leading-none text-accent-text">
        <span data-campo="temp"></span><span class="text-[0.5em] align-top">°C</span>
      </p>
      <p class="mt-3 mb-6 font-serif text-[1.25rem] italic first-letter:uppercase" data-campo="descripcion"></p>
      <dl class="m-0 grid grid-cols-3 gap-4 border-t border-line pt-5">
        <div>
          <dt class="text-[0.75rem] tracking-[0.1em] text-text-muted uppercase">Sensación</dt>
          <dd class="m-0 font-semibold" data-campo="sensacion"></dd>
        </div>
        <div>
          <dt class="text-[0.75rem] tracking-[0.1em] text-text-muted uppercase">Humedad</dt>
          <dd class="m-0 font-semibold" data-campo="humedad"></dd>
        </div>
        <div>
          <dt class="text-[0.75rem] tracking-[0.1em] text-text-muted uppercase">Viento</dt>
          <dd class="m-0 font-semibold" data-campo="viento"></dd>
        </div>
      </dl>
    </article>`;

  // Los datos se rellenan con textContent, nunca dentro del HTML de arriba.
  const rellenar = (campo, valor) => {
    tiempoResultado.querySelector(`[data-campo="${campo}"]`).textContent = valor;
  };
  rellenar("ciudad", `${data.name}, ${data.sys.country}`);
  rellenar("temp", Math.round(data.main.temp));
  rellenar("descripcion", data.weather[0].description);
  rellenar("sensacion", `${Math.round(data.main.feels_like)} °C`);
  rellenar("humedad", `${data.main.humidity} %`);
  rellenar("viento", `${Math.round(data.wind.speed * 3.6)} km/h`); // la API da m/s
}

async function obtenerClimaCiudad(ciudad) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(ciudad)}&appid=${apiKey}&units=metric&lang=es`;

  mostrarMensaje("Buscando…");

  try {
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`😕 No encontramos "${ciudad}". Revisa que esté bien escrita.`);
      } else if (response.status === 401) {
        throw new Error(`🔑 La clave de la API no es válida.`);
      } else if (response.status === 429) {
        throw new Error(`⏳ Demasiadas peticiones, espera un momento.`);
      } else {
        throw new Error(`Algo ha fallado (código ${response.status}).`);
      }
    }

    const data = await response.json();
    mostrarTiempo(data);
  } catch (error) {
    console.error("Error al obtener la previsión meteorológica:", error);
    mostrarMensaje(error.message, true);
  }
}

function buscarCiudad(evento) {
  evento.preventDefault(); // que el formulario no recargue la página
  const ciudad = inputCiudad.value.trim();
  if (ciudad === "") {
    mostrarMensaje("Escribe el nombre de una ciudad.", true);
    inputCiudad.focus();
    return;
  }
  obtenerClimaCiudad(ciudad);
}

// "submit" del formulario: funciona con el botón y al pulsar Enter.
formBuscar.addEventListener("submit", buscarCiudad);
