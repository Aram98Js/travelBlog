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


interface WeatherResponse {
    current: {
        temperature_2m: number;
        apparent_temperature: number;
        weather_code: number;
    };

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
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en&format=json`
    );

    if (!response.ok) {
        throw new Error('Failed to get city coordinates');
    }

    const data: { results?: GeocodingResult[] } = await response.json();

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

    const params = new URLSearchParams({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        current: 'temperature_2m,apparent_temperature,weather_code',
        daily: 'temperature_2m_max,temperature_2m_min,weather_code',
        start_date: startDate,
        end_date: endDate,
        timezone: 'auto'
    });

    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error('Failed to get weather data');
    }

    const data: WeatherResponse = await response.json();

    return {
        current: {
            temperature: data.current.temperature_2m,
            feelsLike: data.current.apparent_temperature,
            weatherCode: data.current.weather_code
        },

        forecast: data.daily.time.map((date, index) => ({
            date,
            maxTemperature: data.daily.temperature_2m_max[index],
            minTemperature: data.daily.temperature_2m_min[index],
            weatherCode: data.daily.weather_code[index]
        }))
    };
};