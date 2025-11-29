import { useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard";
import ForecastCard from "./ForecastCard";

function App() {
  const [city, setCity] = useState("");
  const [unit, setUnit] = useState("C");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "408e758b16fa5e8eedfb9746d6738ddc";

  // Funzione per sfondo dinamico
  const getBackgroundClass = (weather) => {
    if (!weather) return "from-indigo-500 to-purple-500";
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes("cloud")) return "from-gray-400 to-gray-600";
    if (main.includes("rain")) return "from-blue-500 to-blue-700";
    if (main.includes("snow")) return "from-white to-gray-300";
    if (main.includes("clear")) return "from-yellow-400 to-orange-500";
    if (main.includes("thunderstorm")) return "from-gray-700 to-black";
    return "from-indigo-500 to-purple-500";
  };

  const handleSearch = async () => {
    if (!city) return;

    try {
      // Meteo attuale
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
      );
      setWeather(weatherRes.data);

      // Previsioni 5 giorni
      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
      );

      // Filtra un forecast per giorno (alle 12:00)
      const dailyForecast = [];
      const list = forecastRes.data.list;
      const addedDays = new Set();

      list.forEach((item) => {
        const date = new Date(item.dt_txt);
        const day = date.toLocaleDateString("en-US", { weekday: "short" });
        const hour = date.getHours();
        if (hour === 12 && !addedDays.has(day)) {
          dailyForecast.push({
            day,
            temp: item.main.temp,
            icon: item.weather[0].icon,
          });
          addedDays.add(day);
        }
      });

      setForecast(dailyForecast.slice(0, 5));
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Errore nella chiamata API");
      setWeather(null);
      setForecast(null);
    }
  };

  const toggleUnit = () => setUnit(unit === "C" ? "F" : "C");

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-4 relative bg-gradient-to-b ${getBackgroundClass(
        weather
      )} transition-all duration-700`}
    >
      {/* Animazioni nuvole/pioggia */}
      {weather?.weather[0].main.toLowerCase().includes("cloud") && (
        <div className="absolute top-20 left-0 w-40 h-20 bg-white rounded-full opacity-50 animate-cloud"></div>
      )}
      {weather?.weather[0].main.toLowerCase().includes("rain") && (
        <>
          <div className="absolute top-0 left-1/4 w-1 h-6 bg-blue-300 animate-fall"></div>
          <div className="absolute top-0 left-1/2 w-1 h-6 bg-blue-300 animate-fall"></div>
          <div className="absolute top-0 left-3/4 w-1 h-6 bg-blue-300 animate-fall"></div>
        </>
      )}

      <h1 className="text-4xl font-bold text-white mb-8">🌤 Meteo App</h1>

      {/* Input città */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Inserisci città"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="p-3 rounded-xl w-64 focus:outline-none focus:ring-2 focus:ring-white text-black"
        />
        <button
          onClick={handleSearch}
          className="bg-white text-indigo-600 px-5 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          Cerca
        </button>
      </div>

      {error && <p className="text-red-200 mb-4 capitalize">{error}</p>}

      {weather && (
        <>
          {/* Toggle °C/°F */}
          <button
            onClick={toggleUnit}
            className="mb-4 bg-white text-indigo-600 px-4 py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
          >
            Mostra in °{unit === "C" ? "F" : "C"}
          </button>

          {/* Card principale */}
          <WeatherCard weather={weather} unit={unit} />

          {/* Previsioni 5 giorni */}
          <div className="grid grid-cols-5 gap-4 mt-6 w-full max-w-xl">
            {forecast?.map((f, i) => (
              <ForecastCard key={i} forecast={f} unit={unit} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
