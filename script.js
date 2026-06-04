const cityInput =
    document.getElementById("cityInput");

const searchBtn =
    document.getElementById("searchBtn");

const cityName =
    document.getElementById("cityName");

const temperature =
    document.getElementById("temperature");

const humidity =
    document.getElementById("humidity");

const windSpeed =
    document.getElementById("windSpeed");

const description =
    document.getElementById("description");


const API_KEY =
    "YOUR_API_KEY";


async function getWeather(city) {

    try {

        const response =
            await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );

        if (!response.ok) {

            throw new Error(
                "City not found"
            );

        }

        const data =
            await response.json();

        displayWeather(data);

    } catch (error) {

        cityName.textContent =
            "Error";

        temperature.textContent =
            "";

        humidity.textContent =
            "";

        windSpeed.textContent =
            "";

        description.textContent =
            error.message;
    }

}


function displayWeather(data) {

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `🌡 Temperature: ${data.main.temp} °C`;

    humidity.textContent =
        `💧 Humidity: ${data.main.humidity}%`;

    windSpeed.textContent =
        `🌬 Wind Speed: ${data.wind.speed} m/s`;

    description.textContent =
        `☁ Weather: ${data.weather[0].description}`;

}


searchBtn.addEventListener(
    "click",
    () => {

        const city =
            cityInput.value.trim();

        if (city) {

            getWeather(city);

        }

    });


cityInput.addEventListener(
    "keypress",
    (event) => {

        if (event.key === "Enter") {

            searchBtn.click();

        }

    });