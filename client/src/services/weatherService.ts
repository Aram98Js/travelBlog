
interface Coordinates {
    latitude: number;
    longitude: number;
}

interface GeocodingResult {
    name: string;
    latitude: number;
    longitude: number;
    country: string;
}

interface CurrentWeatherResponse {
    current: {
        temperature_2m: number;
        apparent_temperature: number;
        weather_code: number;
    };
}

interface ForecastResponse {
    daily: {
        time: string[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        weather_code: number[];
    };
}

export interface WeatherData {
    current: {
        temperature: number;
        feelsLike: number;
        weatherCode: number;
    };

    forecast: {
        date: string;
        maxTemperature: number;
        minTemperature: number;
        weatherCode: number;
    }[];
}

export const getCoordinates = async (
    city: string,
    country: string
): Promise<Coordinates> => {
    const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=hy&format=json`
    );

    if (!response.ok) {
        throw new Error('Failed to get city coordinates');
    }

    const data: { results?: GeocodingResult[] } = await response.json();
 console.log('FULL API RESPONSE:', data);
console.log('CITY:', city);
console.log('COUNTRY:', country);

    const location = data.results?.find(
        item => item.country.toLowerCase() === country.toLowerCase()
    );

    if (!location) {
        throw new Error('City not found');
    }

    return {
        latitude: location.latitude,
        longitude: location.longitude
    };
};

export const getWeather = async (
    city: string,
    country: string,
    startDate: string,
    endDate: string
): Promise<WeatherData> => {

    const { latitude, longitude } = await getCoordinates(city, country);

    const baseUrl = 'https://api.open-meteo.com/v1/forecast';

    const currentParams = new URLSearchParams({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        current: 'temperature_2m,apparent_temperature,weather_code',
        timezone: 'auto'
    });

    const forecastParams = new URLSearchParams({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        daily: 'temperature_2m_max,temperature_2m_min,weather_code',
        forecast_days: '16',
        timezone: 'auto'
    });

    // Երկու հարցումները կատարում ենք անկախ իրարից
    const [currentResult, forecastResult] = await Promise.allSettled([
        fetch(`${baseUrl}?${currentParams.toString()}`),
        fetch(`${baseUrl}?${forecastParams.toString()}`)
    ]);

    if (
        currentResult.status === 'rejected' ||
        !currentResult.value.ok
    ) {
        throw new Error('Failed to get current weather');
    }

    const currentData: CurrentWeatherResponse =
        await currentResult.value.json();

    let forecast: WeatherData['forecast'] = [];

    if (
        forecastResult.status === 'fulfilled' &&
        forecastResult.value.ok
    ) {
        const forecastData: ForecastResponse =
            await forecastResult.value.json();

        forecast = forecastData.daily.time
            .map((date, index) => ({
                date,
                maxTemperature:
                    forecastData.daily.temperature_2m_max[index],
                minTemperature:
                    forecastData.daily.temperature_2m_min[index],
                weatherCode:
                    forecastData.daily.weather_code[index]
            }))
            .filter(day =>
                day.date >= startDate && day.date <= endDate
            );
    }

    return {
        current: {
            temperature: currentData.current.temperature_2m,
            feelsLike: currentData.current.apparent_temperature,
            weatherCode: currentData.current.weather_code
        },
        forecast
    };
};
