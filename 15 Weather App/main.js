const cityEl = document.getElementById("city");
const iconEl = document.getElementById("icon");
const tempEl = document.getElementById("temp");
const descriptionEl = document.getElementById("description");
const windEl = document.getElementById("wind");

const API_KEY = "6eac03f0bf1983aa66b1e528af12fba9";
let currentWeatherAPI = `https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid=${API_KEY}&units=metric`;

// отримати поточні координати користувача
navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    // замінити координати в URL на фактичні значення
    currentWeatherAPI = currentWeatherAPI.replace("{lat}", lat).replace("{lon}", lon);

    // виконати запит на сервер погоди
    fetch(currentWeatherAPI)
        .then(response => response.json())
        .then(data => {
            const weather = data.weather[0];

            cityEl.innerText = data.name;
            iconEl.src = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
            iconEl.alt = weather.description;
            iconEl.hidden = false;
            tempEl.innerText = `${Math.round(data.main.temp)} °C`;
            descriptionEl.innerText = weather.description;
            windEl.innerText = `Wind: ${data.wind.speed} m/s`;
        })
        .catch(() => {
            cityEl.innerText = "Failed to load weather";
        });
}, () => {
    cityEl.innerText = "Location access denied";
});


