const currentTemp = document.querySelector('#current-temp');
const weatherIcon = document.querySelector('#weather-icon');
const captionDesc = document.querySelector('figcaption');
const forecastLocation = document.querySelector('#forecast')

const url = 'https://api.openweathermap.org/data/2.5/weather?lat=40.25&lon=-111.64&units=imperial&appid=f8cc678f69458e6d05ef44ad0a5cbe85'

const forcast = 'https://api.openweathermap.org/data/2.5/forecast?lat=40.25&lon=-111.64&units=imperial&appid=f8cc678f69458e6d05ef44ad0a5cbe85'

async function getCurrentWeather() {
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            return data
        } else {
            throw new Error(await response.text());
        }
    }
    catch (error) {
        console.error(error);
    }
}

const weatherData = await getCurrentWeather();

async function getWeatherForecast() {
    try {
        const response = await fetch(forcast)
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            return data;
        } else {
            throw new Error(await response.text());
        }
    }
    catch (error) {
        console.error(error);
    }
}

const weatherForecast = await getWeatherForecast();

function displayCurrentWeather(data) {
    currentTemp.innerHTML = `${data.main.temp}&deg;F`;
    const iconsrc = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    const desc = data.weather[0].description;
    weatherIcon.setAttribute('src', iconsrc);
    weatherIcon.setAttribute('alt', desc);
    captionDesc.textContent = desc;
}

displayCurrentWeather(weatherData)

function displayWeatherForecast(data) {
    const startIndices = [0, 8, 16];
    startIndices.forEach(start => {
        const day = data.list.slice(start, start + 8);
        const temperatures = day.map(entry => entry.main.temp);
        const low = Math.min(...temperatures);
        const high = Math.max(...temperatures);

        const card = document.createElement('section');
        const date = document.createElement('span');
        const temp = document.createElement('span');
        card.setAttribute('class', 'forecast');
        date.setAttribute('class', 'day-name');
        temp.setAttribute('class', 'temperature');
        const time = new Date(day[0].dt * 1000);
        const dayName = time.toLocaleDateString("en-US", { weekday: "long" });
        date.textContent = `${dayName}`;
        temp.textContent = `High of ${high}, Low of ${low}`;
        card.appendChild(date);
        card.appendChild(temp);
        forecastLocation.appendChild(card);
    })
}

displayWeatherForecast(weatherForecast);