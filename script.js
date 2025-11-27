
const API_KEY = "89bbc54ca88db2ec2ec17f2f20baa66e";

document.getElementById("weather-btn").addEventListener("click", function () {
    const city = document.getElementById("city-input").value;

    if (!city) {
        alert("Wpisz miasto!");
        return;
    }

    getCurrentWeather(city);
    getForecast(city);
});

// -----------------------
// CURRENT WEATHER (XMLHttpRequest)
// -----------------------
function getCurrentWeather(city) {
    const url =
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        city +
        "&appid=" +
        API_KEY +
        "&units=metric";

    const xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function () {
        if (this.readyState === 4) {

            // jeśli np. miasto nie istnieje
            if (this.status !== 200) {
                document.getElementById("current-weather").innerHTML =
                    "<p style='color:red;'>Nie znaleziono miasta: " + city + "</p>";
                document.getElementById("forecast").innerHTML = "";
                return;
            }

            const data = JSON.parse(this.responseText);

            console.log("CURRENT:", data); 

            document.getElementById("current-weather").innerHTML =
                "<h3>Bieżąca pogoda w " + city + ":</h3>" +
                "<p>Temperatura: " + data.main.temp + " °C</p>" +
                "<p>Wilgotność: " + data.main.humidity + " %</p>" +
                "<p>Opis: " + data.weather[0].description + "</p>";
        }
    };

    xhttp.open("GET", url, true);
    xhttp.send();
}

// -----------------------
// FORECAST (Fetch API)
// -----------------------
function getForecast(city) {
    const url =
        "https://api.openweathermap.org/data/2.5/forecast?q=" +
        city +
        "&appid=" +
        API_KEY +
        "&units=metric";

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Miasto nie istnieje");
            }
            return response.json();
        })
        .then(data => {
            console.log("FORECAST:", data);

            let html = "";

            const maxItems = Math.min(24, data.list.length);

            for (let i = 0; i < maxItems; i++) {
                const item = data.list[i];

                html +=
                    "<div class='forecast-block'>" +
                        "<div class='weather-icon'></div>" +
                        "<div class='forecast-info'>" +
                            "<strong>" + item.dt_txt + "</strong><br>" +
                            item.main.temp + " °C<br>" +
                            "Feel: " + item.main.feels_like + " °C<br>" +
                            item.weather[0].description +
                        "</div>" +
                    "</div>";
            }

            document.getElementById("forecast").innerHTML = html;
        })
        .catch(err => {
            console.error(err);
            document.getElementById("forecast").innerHTML = "";
            document.getElementById("current-weather").innerHTML =
                "<p style='color:red;'>Nie znaleziono miasta: " + city + "</p>";
        });
}

