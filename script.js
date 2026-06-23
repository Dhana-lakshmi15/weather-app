function getWeather() {
    let city = document.getElementById("city").value;

    document.getElementById("result").innerText =
        "Weather data for " + city + " (API connect next step)";
}