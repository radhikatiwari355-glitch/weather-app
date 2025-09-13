const apiKey = '091ff52ce0dcaa7971770032fef618b7'; // Replace with your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherResult = document.getElementById("weatherResult");

  if (!city) {
    weatherResult.innerHTML = "Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      const { name, main, weather } = data;
      weatherResult.innerHTML = `
        <p><strong>${name}</strong></p>
        <p>Temperature: ${main.temp} °C</p>
        <p>Condition: ${weather[0].description}</p>
      `;
    } else {
      weatherResult.innerHTML = "City not found.";
    }
  } catch (error) {
    weatherResult.innerHTML = "Error fetching data.";
  }
}
