const apiKey = "3bb12da3b1fef5a39ad430ebd69e2fd9";

// Logs
const logBox = document.getElementById("logs");

function log(msg) {
  console.log(msg);
  logBox.innerHTML += msg + "<br>";
}

// Load history
window.onload = function () {
  displayHistory();
};

// Main function
async function getWeather(cityFromHistory) {
  const city = cityFromHistory || document.getElementById("cityInput").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  document.getElementById("weatherResult").innerHTML = "Loading...";

  log("1. Start Fetching...");
  log("2. Before fetch()");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    log("3. After fetch()");

    const data = await response.json();

    if (data.cod !== 200) {
      throw new Error("City not found");
    }

    log("4. Data received");

    displayWeather(data);
    saveToHistory(city);

  } catch (error) {
    log("Error occurred");
    document.getElementById("weatherResult").innerHTML =
      "Error: " + error.message;
  }
}

// Show weather
function displayWeather(data) {
  document.getElementById("weatherResult").innerHTML = `
    // <p>City: ${data.name}</p>
    <p>Temp: ${data.main.temp} °C</p>
    //
  `;
}

// Save history
function saveToHistory(city) {
  let history = JSON.parse(localStorage.getItem("cities")) || [];

  if (!history.includes(city)) {
    history.push(city);
    localStorage.setItem("cities", JSON.stringify(history));
  }

  displayHistory();
}

// Show history
function displayHistory() {
  const history = JSON.parse(localStorage.getItem("cities")) || [];
  const list = document.getElementById("history");

  list.innerHTML = "";

  history.forEach(city => {
    const li = document.createElement("li");
    li.textContent = city;
    li.onclick = () => getWeather(city);
    list.appendChild(li);
  });
}