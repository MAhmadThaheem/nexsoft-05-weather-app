import { useQuery } from '@tanstack/react-query';

// Define the shape of the Weather response based on OpenWeatherMap
export interface WeatherData {
  coord: { lon: number; lat: number };
  weather: Array<{ id: number; main: string; description: string; icon: string }>;
  base: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level?: number;
    grnd_level?: number;
  };
  visibility: number;
  wind: { speed: number; deg: number; gust?: number };
  clouds: { all: number };
  dt: number;
  sys: { type?: number; id?: number; country: string; sunrise: number; sunset: number };
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

interface FetchWeatherParams {
  city?: string;
  lat?: number;
  lon?: number;
}

const fetchWeather = async ({ city, lat, lon }: FetchWeatherParams): Promise<WeatherData> => {
  let url = '/api/weather';
  
  if (lat && lon) {
    url += `?lat=${lat}&lon=${lon}`;
  } else if (city) {
    url += `?q=${encodeURIComponent(city)}`;
  } else {
    throw new Error('City or coordinates required');
  }

  const res = await fetch(url);
  
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || 'Failed to fetch weather data');
  }

  return res.json();
};

export const useWeatherQuery = ({ city, lat, lon }: FetchWeatherParams) => {
  return useQuery({
    queryKey: ['weather', { city, lat, lon }],
    queryFn: () => fetchWeather({ city, lat, lon }),
    enabled: !!city || (!!lat && !!lon),
    retry: false, // Don't retry on 404s
  });
};
