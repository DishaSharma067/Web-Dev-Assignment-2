const apiKey = "50722af3b4782ab35e5995b4bf70a5e2";

document.getElementById("searchBtn").addEventListener("click", getWeather);

// ENTER KEY SUPPORT
document.getElementById("searchInput").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        getWeather();
    }
});

function getWeather() {
    const city = document.getElementById("searchInput").value;

    if (!city) {
        alert("Enter city name");
        return;
    }

    document.getElementById("loader").style.display = "block";

    // CURRENT WEATHER
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {

            document.getElementById("loader").style.display = "none";

            if (data.cod !== 200) {
                document.getElementById("result").innerHTML = "❌ City not found";
                return;
            }

            // 🌈 BACKGROUND CHANGE
            changeBackground(data.weather[0].main);

            // 🌤 ICON
            const icon = data.weather[0].icon;
            const img = `https://openweathermap.org/img/wn/${icon}@2x.png`;

            let weatherHTML = `
                <h2>${data.name}</h2>
                <img src="${img}" />
                <p>🌡 Temp: ${data.main.temp}°C</p>
                <p>🌥 ${data.weather[0].description}</p>
                <p>💨 Wind: ${data.wind.speed} km/h</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
            `;

            document.getElementById("result").innerHTML = weatherHTML;

            saveHistory(city);
            getForecast(city);
        })
        .catch(() => {
            document.getElementById("loader").style.display = "none";
            document.getElementById("result").innerHTML = "⚠️ Error fetching data";
        });
}

// 📅 5 DAY FORECAST
function getForecast(city) {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city},IN&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {

            let forecastHTML = `<h3>📅 5 Day Forecast</h3><div class="forecast">`;

            for (let i = 0; i < data.list.length; i += 8) {
                let item = data.list[i];

                const icon = item.weather[0].icon;
                const img = `https://openweathermap.org/img/wn/${icon}.png`;

                forecastHTML += `
                    <div class="card">
                        <p>${new Date(item.dt_txt).toDateString()}</p>
                        <img src="${img}" />
                        <p>🌡 ${item.main.temp}°C</p>
                        <p>${item.weather[0].main}</p>
                    </div>
                `;
            }

            forecastHTML += `</div>`;

            document.getElementById("result").innerHTML += forecastHTML;
        });
}

// 🔍 SEARCH HISTORY
function saveHistory(city) {
    let history = JSON.parse(localStorage.getItem("history")) || [];

    if (!history.includes(city)) {
        history.push(city);
        localStorage.setItem("history", JSON.stringify(history));
    }

    displayHistory();
}

function displayHistory() {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    let list = document.getElementById("history");

    list.innerHTML = "";

    history.forEach(city => {
        let li = document.createElement("li");
        li.innerText = city;

        li.onclick = () => {
            document.getElementById("searchInput").value = city;
            getWeather();
        };

        list.appendChild(li);
    });
}

// 🧹 CLEAR HISTORY
function clearHistory() {
    localStorage.removeItem("history");
    displayHistory();
}

// 🌙 DARK MODE
function toggleMode() {
    document.body.classList.toggle("dark");
}

// 🌈 BACKGROUND CHANGE
function changeBackground(weather) {
    document.body.classList.remove(
        "clear", "clouds", "rain", "snow", "thunderstorm"
    );

    if (weather.includes("Clear")) {
        document.body.classList.add("clear");
    } 
    else if (weather.includes("Clouds")) {
        document.body.classList.add("clouds");
    } 
    else if (weather.includes("Rain")) {
        document.body.classList.add("rain");
    } 
    else if (weather.includes("Snow")) {
        document.body.classList.add("snow");
    } 
    else if (weather.includes("Thunderstorm")) {
        document.body.classList.add("thunderstorm");
    }
}

// 🔄 LOAD HISTORY ON START
displayHistory();