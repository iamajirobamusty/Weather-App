const apiKey = "3c39bdd2271b213ff99957882f5e626f";

document.getElementById("searchBtn").addEventListener("click", getWeather);

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (city === "") return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error("City not found");
            return response.json();
        })
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            document.getElementById("weather").innerHTML = `<p style="color:red;">${error.message}</p>`;
        });
}

function displayWeather(data) {
    const weatherDiv = document.getElementById("weather");
    const temp = data.main.temp;
    const desc = data.weather[0].description;
    const icon = data.weather[0].icon;
    const cityName = data.name;

    weatherDiv.innerHTML = `
        <h2>${cityName}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}">
        <p><strong>${temp}°C</strong></p>
        <p>${desc}</p>
    `;
}
