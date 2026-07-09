async function getWeather() {

    const city = document.getElementById("city").value;

const apiKey = "cf216749003c672bff0e06ae15799a79";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod == "404"){
            document.getElementById("weather").innerHTML =
            "<h3>City Not Found</h3>";
            return;
        }

        document.getElementById("weather").innerHTML = `
            <h2>${data.name}</h2>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
            <h3>${data.main.temp} °C</h3>
            <p>${data.weather[0].main}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch(error){
        document.getElementById("weather").innerHTML =
        "<h3>Something went wrong.</h3>";
    }

}