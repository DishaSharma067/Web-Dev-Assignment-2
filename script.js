const API_KEY = "624784b4370cad7ce9f437d2f8be966b";

// Weather icon function
function getWeatherIcon(weather) {
    if (weather.includes("Cloud")) return "☁️";
    if (weather.includes("Rain")) return "🌧️";
    if (weather.includes("Clear")) return "☀️";
    if (weather.includes("Snow")) return "❄️";
    return "🌍";
}

// Weather search function
async function searchWeather(city) {
    const resultBox = document.getElementById("result");
    resultBox.innerHTML = "Loading... ⏳";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();
        console.log(data);

        if (data.cod !== 200 && data.cod !== "200") {
            resultBox.innerHTML = "❌ City not found!";
            return;
        }

        const icon = getWeatherIcon(data.weather[0].main);

        resultBox.innerHTML = `
            <h2>${icon} ${data.name}</h2>
            🌡 Temperature: ${data.main.temp} °C <br>
            ☁ Weather: ${data.weather[0].main} <br>
            💧 Humidity: ${data.main.humidity}% <br>
            💨 Wind Speed: ${data.wind.speed} m/s
        `;

    } catch (error) {
        resultBox.innerHTML = "⚠️ Error fetching data!";
        console.log(error);
    }
}

// Save search history
function saveHistory(city) {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    if (!history.includes(city)) {
        history.push(city);

        // Limit to 5 items
        if (history.length > 5) {
            history.shift();
        }

        localStorage.setItem("weatherHistory", JSON.stringify(history));
    }
}

// Display history
function displayHistory() {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];
    let historyBox = document.getElementById("history");

    historyBox.innerHTML = "";

    history.forEach(city => {
        let li = document.createElement("li");
        li.textContent = city;

        li.onclick = () => {
            searchWeather(city);
        };

        historyBox.appendChild(li);
    });
}

// Clear history
function clearHistory() {
    localStorage.removeItem("weatherHistory");
    displayHistory();
}

// Dark mode toggle
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Button click event
document.getElementById("searchBtn").addEventListener("click", () => {
    let city = document.getElementById("searchInput").value;

    if (city.trim() === "") {
        alert("Enter city name!");
        return;
    }

    searchWeather(city);
    saveHistory(city);
    displayHistory();
});

// Enter key support
document.getElementById("searchInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        document.getElementById("searchBtn").click();
    }
});

// Load history on page load
window.onload = () => {
    displayHistory();
};