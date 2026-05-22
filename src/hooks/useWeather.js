import { useState, useEffect } from "react";

// Используем Open-Meteo — бесплатный API без ключа
export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Москва по умолчанию (можно расширить на геолокацию)
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=55.75&longitude=37.62&current_weather=true&hourly=relativehumidity_2m&timezone=Europe%2FMoscow"
    )
      .then(r => r.json())
      .then(data => {
        const cw = data.current_weather;
        setWeather({
          temp: Math.round(cw.temperature),
          wind: Math.round(cw.windspeed),
          code: cw.weathercode,
          city: "Москва",
        });
        setLoading(false);
      })
      .catch(() => {
        setWeather({ temp: "—", wind: "—", code: 0, city: "—" });
        setLoading(false);
      });
  }, []);

  const icon = (code) => {
    if (code === 0) return "☀️";
    if (code <= 3) return "🌤️";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    if (code <= 82) return "🌦️";
    return "⛈️";
  };

  return { weather, loading, icon };
}
