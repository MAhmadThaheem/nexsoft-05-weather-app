import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  let lat = searchParams.get('lat');
  let lon = searchParams.get('lon');

  try {
    let name = "Current Location";
    let country = "";

    // 1. If city name is provided, use Geocoding API to get precise lat/lon
    if (q && (!lat || !lon)) {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        return NextResponse.json({ error: 'City not found' }, { status: 404 });
      }
      
      lat = geoData.results[0].latitude.toString();
      lon = geoData.results[0].longitude.toString();
      name = geoData.results[0].name;
      country = geoData.results[0].country || "";
    } else if (lat && lon) {
      // Reverse geocode if only lat/lon provided (best effort with reverse geocoding APIs if needed, but for now we'll just use the coords)
      name = "Current Location";
    } else {
      return NextResponse.json({ error: 'City or coordinates required' }, { status: 400 });
    }

    // 2. Fetch Forecast Data from Open-Meteo
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&daily=sunrise,sunset,uv_index_max&timezone=auto`;
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();

    if (weatherData.error) {
      return NextResponse.json({ error: weatherData.reason }, { status: 400 });
    }

    // 3. Map Open-Meteo data to our existing OpenWeatherMap-style interface
    const current = weatherData.current;
    const daily = weatherData.daily;
    const mappedCode = mapWMOCode(current.weather_code);

    const formattedData = {
      coord: { lon: parseFloat(lon as string), lat: parseFloat(lat as string) },
      weather: [
        {
          id: mappedCode.id,
          main: mappedCode.main,
          description: mappedCode.desc,
          icon: current.is_day ? '01d' : '01n',
        },
      ],
      base: 'stations',
      main: {
        temp: current.temperature_2m,
        feels_like: current.apparent_temperature,
        temp_min: current.temperature_2m, // Mock min/max as current for now
        temp_max: current.temperature_2m,
        pressure: current.pressure_msl,
        humidity: current.relative_humidity_2m,
      },
      visibility: 10000, // Open-meteo current doesn't provide visibility easily without hourly, hardcode for now or use cloud cover as proxy
      wind: {
        speed: current.wind_speed_10m,
        deg: current.wind_direction_10m,
      },
      clouds: {
        all: current.cloud_cover,
      },
      dt: Math.floor(new Date(current.time).getTime() / 1000),
      sys: {
        country: country,
        sunrise: Math.floor(new Date(daily.sunrise[0]).getTime() / 1000),
        sunset: Math.floor(new Date(daily.sunset[0]).getTime() / 1000),
      },
      timezone: weatherData.utc_offset_seconds,
      id: 1,
      name: name,
      cod: 200,
    };

    return NextResponse.json(formattedData);

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Map WMO Weather Codes to OpenWeatherMap IDs so our frontend animations still work perfectly
function mapWMOCode(wmoCode: number) {
  switch (wmoCode) {
    case 0: return { id: 800, main: 'Clear', desc: 'clear sky' };
    case 1: return { id: 801, main: 'Clouds', desc: 'mainly clear' };
    case 2: return { id: 802, main: 'Clouds', desc: 'partly cloudy' };
    case 3: return { id: 804, main: 'Clouds', desc: 'overcast' };
    case 45: case 48: return { id: 741, main: 'Fog', desc: 'fog' };
    case 51: case 53: case 55: return { id: 300, main: 'Drizzle', desc: 'drizzle' };
    case 56: case 57: return { id: 311, main: 'Drizzle', desc: 'freezing drizzle' };
    case 61: return { id: 500, main: 'Rain', desc: 'slight rain' };
    case 63: return { id: 501, main: 'Rain', desc: 'moderate rain' };
    case 65: return { id: 502, main: 'Rain', desc: 'heavy rain' };
    case 66: case 67: return { id: 511, main: 'Rain', desc: 'freezing rain' };
    case 71: return { id: 600, main: 'Snow', desc: 'slight snow' };
    case 73: return { id: 601, main: 'Snow', desc: 'moderate snow' };
    case 75: return { id: 602, main: 'Snow', desc: 'heavy snow' };
    case 77: return { id: 611, main: 'Snow', desc: 'snow grains' };
    case 80: case 81: case 82: return { id: 521, main: 'Rain', desc: 'rain showers' };
    case 85: case 86: return { id: 621, main: 'Snow', desc: 'snow showers' };
    case 95: return { id: 200, main: 'Thunderstorm', desc: 'thunderstorm' };
    case 96: case 99: return { id: 211, main: 'Thunderstorm', desc: 'thunderstorm with hail' };
    default: return { id: 800, main: 'Clear', desc: 'clear sky' };
  }
}
