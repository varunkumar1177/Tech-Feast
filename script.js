async function getweather() {
  const city = document.getElementById("city").value;
  const apiKey = "b4dcafaef77330222efef31ccbfdd5b3"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    document.getElementById("result").innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
      <p>⛅ Weather: ${data.weather[0].description}</p>
    `;
  } catch (error) {
    document.getElementById("result").innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}

function cropsuggestion() {
  const soil = document.getElementById("soil").value;
  const season = document.getElementById("season").value;
  
  const cropSuggestions = {
    loamy: {
      summer: ["Maize", "Groundnut", "Cotton"],
      monsoon: ["Paddy", "Soybean", "Sugarcane"],
      winter: ["Wheat", "Barley", "Mustard"]
    },
    clay: {
      summer: ["Pulses", "Millets", "Cotton"],
      monsoon: ["Rice", "Jute", "Sugarcane"],
      winter: ["Wheat", "Gram", "Mustard"]
    },
    sandy: {
      summer: ["Watermelon", "Groundnut", "Bajra"],
      monsoon: ["Maize", "Pulses", "Castor"],
      winter: ["Wheat", "Barley", "Mustard"]
    }
  };

  const crops = cropSuggestions[soil][season];
  document.getElementById("crop").innerHTML =
    `<h3>Based on the soil type and the temperature we suggested :</h3><p>${crops.join(", ")}</p>`;
}
const result=document.getElementById("result");

  
const crop=document.getElementById("crop");
function resetbutton(){
    result.innerHTML="";
    crop.innerHTML="";
}