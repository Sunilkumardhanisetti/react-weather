function SearchBar({city,setCity,fetchWeather,getWeatherByLocation}){
  return(
    <div className="search-container">

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
      />

      <div className="buttons">

        <button onClick={fetchWeather}>
          Search
        </button>

        <button onClick={getWeatherByLocation}>
          📍 My Location
        </button>

      </div>

    </div>
  );
}

export default SearchBar;