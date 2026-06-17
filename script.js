

const API_KEY = "21b07e839ef58290e69a720835cec073";

async function getWeather(){

    const city =
    document.getElementById("city").value;

    if(!city) return;

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    fetchWeather(url);
}

function getLocationWeather(){

    navigator.geolocation.getCurrentPosition(

        position=>{

            const lat =
            position.coords.latitude;

            const lon =
            position.coords.longitude;

            const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

            fetchWeather(url);
        }

    );

}

async function fetchWeather(url){

    try{

        const response =
        await fetch(url);

        const data =
        await response.json();

        displayWeather(data);

    }

    catch(error){

        document.getElementById(
            "weather"
        ).innerHTML =
        "<h3>Location not found</h3>";

    }

}

function displayWeather(data){

    const weather =
    document.getElementById("weather");

    const icon =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weather.innerHTML = `

        <h2>${data.name}</h2>

        <img src="${icon}">

        <div class="temp">
            ${Math.round(data.main.temp)}°C
        </div>

        <p class="info">
            ${data.weather[0].description}
        </p>

        <p class="info">
            💧 Humidity:
            ${data.main.humidity}%
        </p>

        <p class="info">
            🌬 Wind:
            ${data.wind.speed} m/s
        </p>

    `;
}