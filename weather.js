const apiKey = "c74d9a7474a9136d7be274832fc35fc5";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector("#searchBtn");
const weatherIcon = document.querySelector(".weather-icon");
const errorBox = document.querySelector(".error");
const weatherBox = document.querySelector(".weather");
const themeBtn = document.querySelector("#themeBtn");
const card = document.querySelector(".card");

// ---- Theme toggle ----

let isDark = false;

themeBtn.addEventListener("click", () => {
    isDark = !isDark;
    card.setAttribute("data-theme", isDark ? "dark" : "light");
    themeBtn.textContent = isDark ? "☀️" : "🌙";
});

// ---- Debounce helper ----
function debounce(callback, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

const debouncedSearch = debounce(() => {
    const city = searchBox.value.trim();
    if (city !== "") {
        checkWeather(city);
    }
}, 600);

// live search as the user types
searchBox.addEventListener("input", debouncedSearch);

// search on button click
searchBtn.addEventListener("click", () => {
    const city = searchBox.value.trim();
    if (city !== "") {
        checkWeather(city);
    }
});

// search on Enter key
searchBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const city = searchBox.value.trim();
        if (city !== "") {
            checkWeather(city);
        }
    }
});

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + encodeURIComponent(city) + `&appid=${apiKey}`);

        if (response.status === 404) {
            errorBox.style.display = "block";
            weatherBox.style.display = "none";
            return;
        }

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        // Use OpenWeatherMap's own icon set (no local image files needed)
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherBox.style.display = "block";
        errorBox.style.display = "none";

    } catch (err) {
        errorBox.style.display = "block";
        weatherBox.style.display = "none";
    }
}