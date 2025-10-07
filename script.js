const inputBox = document.getElementById("Input") ;




function weatherInfo() {
    const city = inputBox.value;
    
    if (city.trim()) {

        const apiKey = "70796e6346b6279389b2c9bb362df985";

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            .then(response => {
                if (!response.ok) {
                    throw new Error ("City not found");
                }
                
               return response.json();
            })
            .then(data => {

               
                const temperature = data.main.temp;
                const humidity = data.main.humidity;
                const description = data.weather[0].description;
                const windSpeed = data.wind.speed;


                document.getElementById("temperature").textContent = `${temperature}°C`;
                document.getElementById("humidity").textContent = `${humidity}%`;
                document.getElementById("description").textContent = description;
                document.getElementById("wind-speed").textContent = `${windSpeed}m/s`;
                document.getElementById("weather-data").textContent = city;
            inputBox.value=""
            })
            .catch(error => {
                console.error("Error fetching weather data:", error);
            alert("Invalid city name. Please try again.");
            });
    } else {
        alert("please enter city name")
        

    }
   

}





const x = document.getElementById("demo");

function getLocation() {
    try {
        navigator.geolocation.getCurrentPosition(showPosition);
    } catch (err) {
        x.innerHTML = err;
    }
}


function showPosition(position) {
    x.innerHTML = "Latitude: " + position.coords.latitude +
        "<br>Longitude: " + position.coords.longitude;
}





