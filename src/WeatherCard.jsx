function WeatherCard({ weather, unit }) {
  const weatherMain = weather.weather[0].main.toLowerCase();

  const bgClass = weatherMain.includes("cloud")
    ? "bg-gray-400"
    : weatherMain.includes("rain")
    ? "bg-blue-600"
    : weatherMain.includes("snow")
    ? "bg-white text-gray-800"
    : weatherMain.includes("clear")
    ? "bg-yellow-400"
    : "bg-indigo-400";

  const temp =
    unit === "C"
      ? Math.round(weather.main.temp)
      : Math.round((weather.main.temp * 9) / 5 + 32);
  const tempMin =
    unit === "C"
      ? Math.round(weather.main.temp_min)
      : Math.round((weather.main.temp_min * 9) / 5 + 32);
  const tempMax =
    unit === "C"
      ? Math.round(weather.main.temp_max)
      : Math.round((weather.main.temp_max * 9) / 5 + 32);

  return (
    <div
      className={`max-w-sm w-full p-6 rounded-2xl shadow-xl text-white ${bgClass} transition-all duration-500`}
    >
      <h2 className="text-3xl font-bold mb-2">{weather.name}</h2>
      <p className="text-xl mb-4 capitalize">
        {weather.weather[0].description}
      </p>
      <div className="flex items-center justify-center mb-4">
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
        />
        <p className="text-5xl font-bold ml-4">
          {temp}°{unit}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <p>
          🌡 Min: {tempMin}°{unit}
        </p>
        <p>
          🌡 Max: {tempMax}°{unit}
        </p>
        <p>💧 Umidità: {weather.main.humidity}%</p>
        <p>💨 Vento: {weather.wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default WeatherCard;
