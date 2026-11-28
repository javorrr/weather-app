const apiKey = `2cb474ddc15e5520fa2ab09a371a3fb8`;


async function getWeather(){
    const city = document.querySelector(".city").value;
    if (!city){
        console.error("Proszę podać nazwę miasta");
        return;
    }
    const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    try{
        const [weatherResponse, forecastResponse] = await Promise.all([
            fetch(currentWeatherUrl),
            fetch(forecastUrl)
        ]);

        if (!weatherResponse.ok || !forecastResponse.ok){
            throw new Error()
        }

        const weatherData = await weatherResponse.json();
        const forecastData = await forecastResponse.json();

        console.log(weatherData, forecastData);
        displayWeather(weatherData, forecastData)

    }catch (err){
        console.error(err);
    }
}

function displayWeather(weatherData, forecastData){
    const tempInfo = document.querySelector(".temp-div");
    const hourlyForecast = document.querySelector(".hourlyForecast");
    const weatherIcon = document.querySelector(".weatherIcon");
    const weatherInfo = document.querySelector(".weatherInfo");
    
    

    try{
        const iconCode = weatherData.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIcon.src = iconUrl;
        weatherIcon.style.display = "inline";
        weatherInfo.textContent = weatherData.weather[0].description;
        tempInfo.textContent = `${Math.round(weatherData.main.temp)} °C`;

        const hourlyForecastData = forecastData.list.slice(0, 8);
        hourlyForecastData.forEach(item => {
            const temp = item.main.temp;
            const icon = item.weather[0].icon;
            const hours = new Date(item.dt * 1000).getHours();
            

            const hourDiv = document.createElement("div");
            const h = document.createElement("p");
            h.textContent = hours;
            const img = document.createElement("img");
            img.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
            img.style.display = "inline";
            const temperature = document.createElement("p");
            temperature.textContent = `${Math.round(temp)} °C`;
            hourDiv.append(h, img, temperature);
            hourlyForecast.appendChild(hourDiv);

        })
    }catch (err){
        console.error(err);
    }
    
    
    

}

const submitButton = document.querySelector(".submitButton");
submitButton.addEventListener("click", getWeather);