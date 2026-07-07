const apiKey = "895c895f4088d994fa2f464ba4a892e5";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherBox = document.querySelector(".weather");
const errorBox = document.querySelector(".error");
const card = document.querySelector(".card");

async function checkWeather(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(apiUrl);
    if (response.status === 404) {
      weatherBox.style.display = "none";
      showError();
      return;
    }

    const data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    const mainWeather = data.weather[0].main;

    // Reset previous class
    weatherIcon.classList.remove("move-sway");

    // Set weather icon
    if (mainWeather === "Clouds") weatherIcon.src = "images/clouds.png";
    else if (mainWeather === "Clear") weatherIcon.src = "images/clear.png";
    else if (mainWeather === "Rain") weatherIcon.src = "images/rain.png";
    else if (mainWeather === "Drizzle") weatherIcon.src = "images/drizzle.png";
    else if (mainWeather === "Mist") weatherIcon.src = "images/mist.png";
    else weatherIcon.src = "images/default.png";

    // Add sway animation
    weatherIcon.classList.add("move-sway");

    weatherBox.style.display = "block";
    weatherBox.style.animation = "fadeInWeather 0.5s forwards";
    errorBox.style.display = "none";
  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherBox.style.display = "none";
    showError();
  }
}

// Search button click
searchBtn.addEventListener("click", () => {
  const city = searchBox.value.trim();
  if (city) checkWeather(city);
  else showError();
});

// Press Enter in input
searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = searchBox.value.trim();
    if (city) checkWeather(city);
    else showError();
  }
});

// دالة اظهار الخطأ مع اهتزاز الشريط
function showError() {
  errorBox.style.display = "block";
  errorBox.style.animation = "fadeInError 0.5s forwards";

  // اهتزاز input
  searchBox.style.animation = "shake 0.5s";
  searchBox.addEventListener("animationend", () => {
    searchBox.style.animation = "";
  });
}

window.onload = function () {
  document.getElementById("loading").style.display = "none";
  document.getElementById("content").classList.remove("hidden");
};
