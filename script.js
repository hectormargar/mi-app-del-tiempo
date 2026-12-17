const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

const tiempoParrafo = document.getElementById("previsionMeteorologica");
const inputCiudad = document.getElementById("inputCiudad");
const botonBuscar = document.getElementById("botonBuscar");

async function obtenerClimaCiudad(ciudad) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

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

    tiempoParrafo.innerHTML = `La previsión meteorológica para ${data.name} es
    de ${data.main.temp}°C, ${data.weather[0].description}.
    La humedad es del ${data.main.humidity}%.`;
  } catch (error) {
    console.error("Error al obtener la previsión meteorológica:", error);
    tiempoParrafo.innerHTML = `<span style="color: red;">Error: ${error.message}</span>`;
  }
}

function buscarCiudad() {
  const ciudad = inputCiudad.value.trim();
  if (ciudad === "") {
    tiempoParrafo.innerHTML = "Escribe el nombre de una ciudad.";
    return;
  }
  obtenerClimaCiudad(ciudad);
}

botonBuscar.addEventListener("click", buscarCiudad);
