const apiKey = "cf9350d9fabf34dd8c0d9b0378dffbbc";

// Словарь: русский → английский
const cityMap = {
  "алматы": "Almaty",
  "астана": "Astana",
  "москва": "Moscow",
  "санкт-петербург": "Saint Petersburg",
  "лондон": "London",
  "нью-йорк": "New York"
};

function translateCity(city) {
  const lowerCity = city.toLowerCase();
  return cityMap[lowerCity] || city;
}

// 🔹 Текущая погода
async function getCurrentWeather() {
  let city = document.getElementById("city").value.trim() || "Almaty";
  city = translateCity(city);

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ru`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === "404") {
      document.getElementById("result").innerHTML = "❌ Город не найден!";
      return;
    }

    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("result").innerHTML = `
      <div class="card">
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="${iconUrl}" alt="weather">
        <p>🌡 Температура: <b>${data.main.temp}°C</b></p>
        <p>🤔 Ощущается как: ${data.main.feels_like}°C</p>
        <p>☁ ${data.weather[0].description}</p>
        <p>💨 Ветер: ${data.wind.speed} м/с</p>
        <p>💧 Влажность: ${data.main.humidity}%</p>
      </div>
    `;
  } catch (err) {
    document.getElementById("result").innerHTML = "⚠ Ошибка получения данных!";
    console.error(err);
  }
}

// 🔹 Прогноз на 5 дней
async function getForecast() {
  let city = document.getElementById("city").value.trim() || "Almaty";
  city = translateCity(city);

  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=ru`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === "404") {
      document.getElementById("result").innerHTML = "❌ Город не найден!";
      return;
    }

    const daily = {};
    data.list.forEach(item => {
      const date = item.dt_txt.split(" ")[0];
      if (!daily[date]) daily[date] = item;
    });

    let html = `<h2>Прогноз: ${data.city.name}, ${data.city.country}</h2>`;
    for (const date in daily) {
      const day = daily[date];
      const icon = day.weather[0].icon;
      const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

      html += `
        <div class="card">
          <h3>${date}</h3>
          <img src="${iconUrl}" alt="weather">
          <p>🌡 ${day.main.temp}°C</p>
          <p>☁ ${day.weather[0].description}</p>
          <p>💨 Ветер: ${day.wind.speed} м/с</p>
        </div>
      `;
    }

    document.getElementById("result").innerHTML = html;

  } catch (err) {
    document.getElementById("result").innerHTML = "⚠ Ошибка получения данных!";
    console.error(err);
  }
}
