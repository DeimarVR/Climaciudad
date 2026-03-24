const apiKey = "1c11d734ec12eb89ec5fc0a6feead928";

async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) return;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},CO&appid=${apiKey}&units=metric&lang=es`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("result").innerHTML = "❌ Ciudad no encontrada";
      return;
    }

    document.getElementById("result").innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡️ ${data.main.temp}°C</p>
      <p>☁️ ${data.weather[0].description}</p>
    `;
  } catch (error) {
    document.getElementById("result").innerHTML = "⚠️ Error al conectar con la API";
  }
}