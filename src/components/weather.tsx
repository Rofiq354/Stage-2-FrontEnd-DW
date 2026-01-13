import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/debounce";
import { fetchWeather, isCityAvailable } from "../api/weather";

export const WeatherApp = () => {
  const [cityInput, setCityInput] = useState("");
  const [weatherData, setWeatherData] = useState<{
    city: string;
    temp: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debounceCity = useDebounce(cityInput, 1000);

  useEffect(() => {
    if (!debounceCity) {
      setLoading(true);
      setTimeout(() => {
        setError(null);
        setLoading(false);
        setWeatherData(null);
      }, 500);
      return;
    }

    if (!isCityAvailable(debounceCity)) {
      setLoading(true);
      setTimeout(() => {
        setError("City not found");
        setLoading(false);
        setWeatherData(null);
      }, 500);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await fetchWeather(debounceCity);
        setWeatherData(data);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debounceCity]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCityInput(e.target.value);
  };

  type WeatherCondition = "🌤️ Sunny" | "☁️ Cloudy" | "🌧️ Rainy";

  const getCondition = (temp?: number): WeatherCondition => {
    if (temp === undefined) return "☁️ Cloudy";
    if (temp >= 30) return "🌤️ Sunny";
    if (temp >= 24) return "☁️ Cloudy";
    return "🌧️ Rainy";
  };

  return (
    <>
      <div className="app">
        <div className="weather-card">
          <div className="search-box">
            <input
              type="text"
              onChange={handleOnChange}
              value={cityInput}
              placeholder="Enter city.."
            />
            {/* <button>Search</button> */}
          </div>

          <div className="weather-info">
            {loading && (
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
            {!loading && error && (
              <>
                <h5 style={{ color: "red" }}>{error}</h5>
              </>
            )}
            {weatherData && !loading && !error && (
              <>
                <h2 className="city">{weatherData?.city}</h2>
                <div className="temp">{weatherData?.temp}°C</div>
                <p className="condition">{getCondition(weatherData?.temp)}</p>
              </>
            )}

            <div className="details">
              <div>
                <span>Humidity</span>
                <strong>80%</strong>
              </div>
              <div>
                <span>Wind</span>
                <strong>10 km/h</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
