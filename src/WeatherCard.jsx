import "./WeatherCard.css";

function WeatherCard({ weather, forecast }) {

  // Safety check
  if (!weather) return null;

  const icon = weather.weather?.[0]?.icon;

  return (
    <div className="card">

      {/* Location */}
      <div className="location">
        <span className="location-icon">📍</span>
        <h2 className="location-text">
          {weather.name}, {weather.sys?.country}
        </h2>
      </div>

      {/* Current weather */}
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt="icon"
      />

      <div className="temp">
        {Math.round(weather.main?.temp)}°C
      </div>

      <div className="desc">
        {weather.weather?.[0]?.description}
      </div>

      <p>Humidity: {weather.main?.humidity}%</p>
      <p>Wind: {weather.wind?.speed} m/s</p>


      {/* Hourly Forecast */}
      {forecast?.list && (
        <div>

          <h3>Hourly Forecast</h3>

          <div className="hourly">

            {forecast.list.slice(0,8).map((item,index)=>{

              const time = item.dt_txt?.split(" ")[1]?.slice(0,5);
              const icon = item.weather?.[0]?.icon;
              const temp = Math.round(item.main?.temp);

              return (
                <div key={index} className="hour-card">

                  <p>{time}</p>

                  <img
                    src={`https://openweathermap.org/img/wn/${icon}.png`}
                    alt="icon"
                  />

                  <p>{temp}°C</p>

                </div>
              );

            })}

          </div>

        </div>
      )}


      {/* 5 Day Forecast */}
      {forecast?.list && (
        <div>

          <h3>5-Day Forecast</h3>

          <div className="daily">

            {forecast.list
              .filter(item => item.dt_txt?.includes("12:00:00"))
              .slice(0,5)
              .map((item,index)=>{

                const date = new Date(item.dt_txt);

                const day = date.toLocaleDateString("en-US", {
                  weekday: "short"
                });

                const icon = item.weather?.[0]?.icon;

                const temp = Math.round(item.main?.temp);

                return (
                  <div key={index} className="day-card">

                    <p>{day}</p>

                    <img
                      src={`https://openweathermap.org/img/wn/${icon}.png`}
                      alt="icon"
                    />

                    <p>{temp}°C</p>

                  </div>
                );

              })}

          </div>

        </div>
      )}

    </div>
  );
}

export default WeatherCard;