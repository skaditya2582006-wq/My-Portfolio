
const API_KEY = "d304915481a0d4f684f7f3612fa8f972";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (city === "") {
        document.getElementById("message").innerText =
            "Please enter a city name!";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    try {
        document.getElementById("message").innerText =
            "Loading weather...";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found!");
        }

        const data = await response.json();

        document.getElementById("cityName").innerText =
            data.name;

        document.getElementById("temperature").innerText =
            Math.round(data.main.temp) + "°C";

        document.getElementById("condition").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            data.main.humidity + "%";

        document.getElementById("wind").innerText =
            data.wind.speed + " m/s";

        const condition = data.weather[0].main;

        const icons = {
            Clear: "☀️",
            Clouds: "☁️",
            Rain: "🌧️",
            Drizzle: "🌦️",
            Thunderstorm: "⛈️",
            Snow: "❄️",
            Mist: "🌫️",
            Fog: "🌫️",
            Haze: "🌫️"
        };

        document.getElementById("weatherIcon").innerText =
            icons[condition] || "🌤️";

        document.getElementById("message").innerText = "";

    } catch (error) {
        document.getElementById("message").innerText =
            error.message;
    }
}
