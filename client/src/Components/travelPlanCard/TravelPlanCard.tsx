import React, { useEffect, useState } from 'react';
import type { TravelPlan } from '../../services/travelPlanService';
import { getWeather, type WeatherData } from '../../services/weatherService';
import { useTranslation } from 'react-i18next';
import "./travelPlanCard.scss"
import i18n from '../../i18n';
import Button from '../Button';
interface TravelPlanCardProps {
    plan: TravelPlan;
    onEdit: (plan: TravelPlan)=> void;
    onDelete: (id: string)=>void
}



const TravelPlanCard: React.FC<TravelPlanCardProps> = ({ plan,onEdit,onDelete}) => {
    const { t } = useTranslation();

    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [weatherError, setWeatherError] = useState<string | null>(null);

    useEffect(() => {
        let isActive = true;

        const fetchWeather = async () => {
            try {
                setLoading(true);
                setWeatherError(null);

                const data = await getWeather(
                    plan.city,
                    plan.country,
                    new Date(plan.startDate).toISOString().slice(0, 10),
                    new Date(plan.endDate).toISOString().slice(0, 10)
                );

                if (isActive) {
                    setWeather(data);
                }
            } catch (error) {
                if (isActive) {
                    setWeatherError(
                        error instanceof Error
                            ? error.message
                            : t('somethingWentWrong')
                    );
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        fetchWeather();

        return () => {
            isActive = false;
        };
    }, [plan.city, plan.country, plan.startDate, plan.endDate, t]);

    const getWeatherDescription = (code: number) => {
        if (code === 0) return '☀️ Sunny';
        if ([1, 2].includes(code)) return '🌤️ Partly cloudy';
        if (code === 3) return '☁️ Cloudy';
        if ([45, 48].includes(code)) return '🌫️ Foggy';
        if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
            return '🌧️ Rainy';
        }
        if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️ Snowy';
        if ([95, 96, 99].includes(code)) return '⛈️ Thunderstorm';

        return 'Weather unavailable';
    };

    return (
        <div className="travel-plan-card">
            <h2>{plan.title}</h2>

            <p className="travel-plan-location">
                <span>📍</span>
                {plan.city}, {plan.country}
            </p>

            <div className="travel-plan-dates">
                <p>
                    <span>{t('startDate')}</span>
                    <strong>
                        
                        {new Date(plan.startDate).toLocaleDateString()}
                    </strong>
                </p>

                <p>
                    <span>{t('endDate')}</span>
                    <strong>
                        {new Date(plan.endDate).toLocaleDateString()}
                    </strong>
                </p>
            </div>

            <span className="travel-plan-days">
                 {t('days')}
                {plan.days.map(day => (
    <div >
        <h4>{new Date(day.date).toLocaleDateString(i18n.language, {
  day: 'numeric',
  month: 'long',
})}-{day.places[0]?.name}</h4>
      
    </div>
))}
            </span>

            <div className="travel-plan-weather">
                <h3>Weather</h3>

                {loading ? (
                    <p>Loading weather...</p>
                ) : weatherError ? (
                    <p className="weather-error">{weatherError}</p>
                ) : weather ? (
                    <>
                        <div className="current-weather">
                            <h4>Current weather</h4>

                            <p>
                                🌡️ {weather.current.temperature}°C
                            </p>

                            <p>
                                Feels like: {weather.current.feelsLike}°C
                            </p>

                            <p>
                                {getWeatherDescription(
                                    weather.current.weatherCode
                                )}
                            </p>
                        </div>

                      
<div className="weather-forecast">
    <h4>Trip forecast</h4>

    {weather.forecast.length > 0 ? (
        weather.forecast.map(day => (
            <div className="weather-day" key={day.date}>
                <span>
                    {new Date(`${day.date}T12:00:00`).toLocaleDateString()}
                </span>

                <span>
                    {getWeatherDescription(day.weatherCode)}
                </span>

                <strong>
                    {day.minTemperature}° / {day.maxTemperature}°C
                </strong>
            </div>
        ))
    ) : (
        <p>
            Forecast is not available for your travel dates yet.
        </p>
    )}
</div>

                    </>
                ) : null}
            </div>
            <div className="btnBlock">
                <Button onClick={()=>onEdit(plan)} className='editBtn'>{t("buttonsText.edit")}</Button>
                <Button onClick={()=>onDelete(plan._id)} className='deleteBtn'>{t("buttonsText.delete")}</Button>
            </div>
        </div>
    );
};

export default TravelPlanCard;