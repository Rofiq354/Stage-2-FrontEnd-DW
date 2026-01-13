type WeatherData = {
  city: string;
  temp: number;
};

const DUMMY_WEATHER: WeatherData[] = [
  { city: "jakarta", temp: 32 },
  { city: "bandung", temp: 24 },
  { city: "surabaya", temp: 34 },
  { city: "medan", temp: 30 },
  { city: "yogyakarta", temp: 26 },
  { city: "semarang", temp: 28 },
  { city: "malang", temp: 23 },
  { city: "denpasar", temp: 31 },
  { city: "makassar", temp: 33 },
  { city: "palembang", temp: 29 },
];

export const fetchWeather = (city: string): Promise<WeatherData> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = DUMMY_WEATHER.find(
        (item) => item.city === city.toLowerCase()
      );

      if (!result) {
        reject(new Error("City not found"));
        return;
      }
      resolve({
        ...result,
        temp: result.temp + Math.floor(Math.random() * 3),
      });
    }, 1000);
  });
};

export const isCityAvailable = (city: string) => {
  return DUMMY_WEATHER.some((item) => item.city === city.toLowerCase());
};
