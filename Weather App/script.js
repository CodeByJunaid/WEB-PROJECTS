const citySearchElement = document.querySelector("#searchid");
const cityDisplayElement = document.querySelector("#city");
const countryDisplayElement = document.querySelector("#country");
const precipitationElement = document.querySelector("#precipitation");
const humidityElement = document.querySelector("#humidity");
const windSpeedElement = document.querySelector("#windSpeed");
const temperaturElement = document.querySelector("#temperature");
const weatherIconElement = document.querySelector("#weatherIconElement");
const weatherCodesStatementElement = document.querySelector("#weatherCodesStatement");
const dateElement = document.querySelector("#date");
const dayElement = document.querySelector("#day");
// day one elements------------
const dayOneElement = document.querySelector("#dayOneElement")
const dayOneIconElement = document.querySelector("#dayOneIconElement")
const dayOneTemperatureElement = document.querySelector("#dayOneTemperatureElement")
const dayOneStatementElement = document.querySelector("#dayOneStatementElement")
// day two elements------------
const dayTwoElement = document.querySelector("#dayTwoElement")
const dayTwoIconElement = document.querySelector("#dayTwoIconElement")
const dayTwoTemperatureElement = document.querySelector("#dayTwoTemperatureElement")
const dayTwoStatementElement = document.querySelector("#dayTwoStatementElement")
// day three elements------------
const dayThreeElement = document.querySelector("#dayThreeElement")
const dayThreeIconElement = document.querySelector("#dayThreeIconElement")
const dayThreeTemperatureElement = document.querySelector("#dayThreeTemperatureElement")
const dayThreeStatementElement = document.querySelector("#dayThreeStatementElement")
// day Four elements------------
const dayFourElement = document.querySelector("#dayFourElement")
const dayFourIconElement = document.querySelector("#dayFourIconElement")
const dayFourTemperatureElement = document.querySelector("#dayFourTemperatureElement")
const dayFourStatementElement = document.querySelector("#dayFourStatementElement")



citySearchElement.addEventListener('change',async() => {
    const cityName = citySearchElement.value.toLowerCase();
// fetching data from API-----------------------------------------------------------------
    const response1  = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`)
    const cityData = await response1.json();

// latitude longitude of city searched-----------------------------------------------------
    const cityLatitude = cityData.results[0].latitude;
    const cityLongitude = cityData.results[0].longitude;
// fetching weather data of the city--------------------------------------------------------
// const response2 = await fetch(
//   `https://api.open-meteo.com/v1/forecast?latitude=${cityLatitude}&longitude=${cityLongitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto`
// );
const response2 = await fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${cityLatitude}&longitude=${cityLongitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
);
const cityWeatherData = await response2.json();

// compareing weather code-----------------------------------------------------------------
const weatherCodesEmoji = {
  0: "☀️",
  1: "🌤️",
  2: "⛅",
  3: "☁️",
  45: "🌫️",
  48: "🌫️❄️",
  51: "🌦️",
  53: "🌦️",
  55: "🌧️",
  56: "❄️🌦️",
  57: "❄️🌧️",
  61: "🌦️",
  63: "🌧️",
  65: "🌧️💦",
  66: "❄️🌧️",
  67: "❄️🌧️",
  71: "🌨️",
  73: "🌨️",
  75: "❄️🌨️",
  77: "❄️",
  80: "🌦️",
  81: "🌧️",
  82: "⛈️",
  85: "🌨️",
  86: "❄️🌨️",
  95: "⚡🌧️",
  96: "⚡🌨️",
  99: "⚡❄️🌨️"
};
const weatherCodesStatement = {
  0: "Clear Sky",
  1: "Mainly Clear",
  2: "Partly Cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing Rime Fog",
  51: "Light Drizzle",
  53: "Moderate Drizzle",
  55: "Dense Drizzle",
  56: "Freezing Light Drizzle",
  57: "Freezing Dense Drizzle",
  61: "Slight Rain",
  63: "Moderate Rain",
  65: "Heavy Rain",
  66: "Light Freezing Rain",
  67: "Heavy Freezing Rain",
  71: "Light Snow",
  73: "Moderate Snow",
  75: "Heavy Snow",
  77: "Snow Grains",
  80: "Slight Rain Showers",
  81: "Moderate Rain Showers",
  82: "Violent Rain Showers",
  85: "Slight Snow Showers",
  86: "Heavy Snow Showers",
  95: "Thunderstorm",
  96: "Thunderstorm with Light Hail",
  99: "Thunderstorm with Heavy Hail"
};

// display info on website-----------------------------------------------------------------
    cityDisplayElement.textContent = cityData.results[0].name;  
    countryDisplayElement.textContent = cityData.results[0].country_code;
    precipitationElement.textContent = cityWeatherData.current.precipitation;
    humidityElement.textContent = cityWeatherData.current.relative_humidity_2m;
    windSpeedElement.textContent = cityWeatherData.current.wind_speed_10m;
    temperaturElement.textContent = Math.round(cityWeatherData.current.temperature_2m);
    weatherIconElement.textContent= weatherCodesEmoji[(cityWeatherData.current.weather_code)];
    weatherCodesStatementElement.textContent= weatherCodesStatement[(cityWeatherData.current.weather_code)];
    weatherCodesStatementElement.textContent= weatherCodesStatement[(cityWeatherData.current.weather_code)];
    dateElement.textContent= new Date(cityWeatherData.current.time).toLocaleDateString("en-US", {year: "numeric",month: "long",day: "numeric"});
    dayElement.textContent= new Date(cityWeatherData.current.time).toLocaleDateString("en-US", { weekday: "long" });

    dayOneElement.textContent= new Date(cityWeatherData.daily.time[1]).toLocaleDateString("en-US", { weekday: "long" });
    dayOneIconElement.textContent= weatherCodesEmoji[(cityWeatherData.daily.weathercode[1])]
    dayOneTemperatureElement.textContent= Math.round(cityWeatherData.daily.temperature_2m_max[1]);
    dayOneStatementElement.textContent= weatherCodesStatement[(cityWeatherData.daily.weathercode[1])]

    dayTwoElement.textContent= new Date(cityWeatherData.daily.time[2]).toLocaleDateString("en-US", { weekday: "long" });
    dayTwoIconElement.textContent= weatherCodesEmoji[(cityWeatherData.daily.weathercode[2])]
    dayTwoTemperatureElement.textContent= Math.round(cityWeatherData.daily.temperature_2m_max[2]);
    dayTwoStatementElement.textContent= weatherCodesStatement[(cityWeatherData.daily.weathercode[2])]

    dayThreeElement.textContent= new Date(cityWeatherData.daily.time[3]).toLocaleDateString("en-US", { weekday: "long" }); 
    dayThreeIconElement.textContent= weatherCodesEmoji[(cityWeatherData.daily.weathercode[3])]
    dayThreeTemperatureElement.textContent= Math.round(cityWeatherData.daily.temperature_2m_max[3]);
    dayThreeStatementElement.textContent= weatherCodesStatement[(cityWeatherData.daily.weathercode[3])]

    dayFourElement.textContent= new Date(cityWeatherData.daily.time[4]).toLocaleDateString("en-US", { weekday: "long" });
    dayFourIconElement.textContent= weatherCodesEmoji[(cityWeatherData.daily.weathercode[4])]
    dayFourTemperatureElement.textContent= Math.round(cityWeatherData.daily.temperature_2m_max[4]);
    dayFourStatementElement.textContent= weatherCodesStatement[(cityWeatherData.daily.weathercode[4])]
    

})  

