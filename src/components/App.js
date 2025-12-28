
import React, { useState } from "react";
import './../styles/App.css';
import WeatherDisplay from "./WeatherDisplay";

const App = () => {
    const [weather, setWeather] = useState({temperature: '25', conditions: 'sunny'});
  return (
    <div>
        <h1>Weather Display App</h1>
        <WeatherDisplay data={weather} />
    </div>
  )
}

export default App
