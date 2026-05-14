import React from "react";
import { useState, useEffect } from "react";
export default function WeatherApp() {
  const [city, setcity] = useState("Delhi");
  const [weather, setweather] = useState(null);
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);
  const APIKEY = import.meta.env.VITE_WEATHER_API_KEY;


  function handleSearch() {

  }

}
