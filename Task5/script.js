document.addEventListener("DOMContentLoaded", () => {
  const apiKey = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key
  const button = document.getElementById("getWeather");
  const cityInput = document.getElementById("cityInput");
  const resultDiv = document.getElementById("weatherResult");

  button.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (!city) {
      resultDiv.innerHTML = "<p style='color:red;'>Please enter a city name.</p>";
      return;
    }

    resultDiv.innerHTML = "<p>Loading...</p>";
    button.disabled = true;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then(response => {
        if (!response.ok) throw new Error("City not found");
        return response.json();
      })
      .then(data => {
        resultDiv.innerHTML = `
          <h2>${data.name}, ${data.sys.country}</h2>
          <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
          <p><strong>Condition:</strong> ${data.weather[0].description}</p>
          <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
          <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
        `;
      })
      .catch(error => {
        resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
      })
      .finally(() => {
        button.disabled = false;
      });
  });
});
