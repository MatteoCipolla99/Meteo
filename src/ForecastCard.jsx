function ForecastCard({ forecast, unit }) {
  const temp =
    unit === "C"
      ? Math.round(forecast.temp)
      : Math.round((forecast.temp * 9) / 5 + 32);

  return (
    <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center text-white">
      <p className="font-semibold">{forecast.day}</p>
      <img
        src={`https://openweathermap.org/img/wn/${forecast.icon}@2x.png`}
        alt="icon"
        className="mx-auto"
      />
      <p>
        {temp}°{unit}
      </p>
    </div>
  );
}

export default ForecastCard;
