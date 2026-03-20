import {useState,useEffect} from "react";
import WeatherCard from "./WeatherCard";
import SearchBar from "./SearchBar";
import "./App.css";
function App(){
  const[weather,setWeather]=useState(null);
  const[forecast,setForecast]=useState(null);
  const[loading,setLoading]=useState(false);
  const[error,setError]=useState("");
  const[city,setCity]=useState("");
  
  function fetchWeather(){
     if(city.trim() === ""){
    setError("Please enter city name");
    setWeather(null);
    setForecast(null);
    setLoading(false);
    return;
  }
    setLoading(false);
    setError("");
    setWeather(null);
    setForecast(null);
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=cfc7a3d7297294d063219b67b9b63d1b`)
.then(res=>res.json())
.then(data=>{
  if(data.cod==="404"){
    setError("City not Found");
  }else{
setWeather(data);
fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=cfc7a3d7297294d063219b67b9b63d1b`)
          .then(res => res.json())
          .then(forecastData => {
            setForecast(forecastData);
            setLoading(false);
          });
        }
})
.catch(()=>{
  setError("Something went wrong");
      setLoading(false);
});
  }
function getWeatherByLocation(){

  if(!navigator.geolocation){
    setError("Geolocation not supported");
    return;
  }

  setLoading(true);
  setError("");

  navigator.geolocation.getCurrentPosition(

    async (position)=>{

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      try{

        // Step 1: Get exact location name
        const geoRes = await fetch(
          `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=cfc7a3d7297294d063219b67b9b63d1b`
        );

        const geoData = await geoRes.json();

        const exactLocation =
          geoData[0].name + ", " + geoData[0].state;

        // Step 2: Get weather
        const weatherRes = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=cfc7a3d7297294d063219b67b9b63d1b`
        );

        const weatherData = await weatherRes.json();

        // Override city name with exact location
        weatherData.name = exactLocation;

        setWeather(weatherData);

        // Step 3: Forecast
        const forecastRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=cfc7a3d7297294d063219b67b9b63d1b`
        );

        const forecastData = await forecastRes.json();

        setForecast(forecastData);

        setLoading(false);

      }
      catch{
        setError("Failed to fetch location");
        setLoading(false);
      }

    }

  );

}

  useEffect(()=>{
    getWeatherByLocation();
  },[]);

 
  return (
    <div className="app-container">
      <h1>🌦 Weather App</h1>
      <SearchBar city={city} setCity={setCity}
      fetchWeather={fetchWeather} getWeatherByLocation={getWeatherByLocation}/>
      {loading && <p>Loading...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}
      {weather &&!loading &&(<WeatherCard weather={weather} forecast={forecast} getWeatherByLocation={getWeatherByLocation}/>)}
    </div>
  );
}
export default App;