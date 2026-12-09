import { useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getWeather(city) {
    if (!city) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        setError("City not found");
        setWeather(null);
        return;
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message || "Failed to fetch weather");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return { weather, error, loading, getWeather };
}