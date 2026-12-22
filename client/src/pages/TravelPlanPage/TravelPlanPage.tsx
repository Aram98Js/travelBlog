import React, { useState, useEffect } from 'react';
import './travelPlanPage.scss';

import {
    createTravelPlan,
    getTravelPlans,
    type CreateTravelPlanData,
    type TravelPlan
} from '../../services/travelPlanService';

import { useTranslation } from 'react-i18next';
import Button from '../../Components/Button';
import TravelPlanCard from '../../Components/travelPlanCard/TravelPlanCard';

type TravelPlanFormErrors = {
    startDate?: string;
    endDate?: string;
};

const TravelPlanPage = () => {
    const { t } = useTranslation();

    const [travelPlans, setTravelPlans] = useState<TravelPlan[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [errors, setErrors] = useState<TravelPlanFormErrors>({});

    const [travelPlanFormData, setTravelPlanFormData] =
        useState<CreateTravelPlanData>({
            title: '',
            country: '',
            city: '',
            startDate: '',
            endDate: '',
            days: 0
        });

    useEffect(() => {
        const fetchTravelPlans = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await getTravelPlans();
                setTravelPlans(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : t('somethingWentWrong')
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTravelPlans();
    }, [t]);

    const handleChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = evt.target;

        setTravelPlanFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (name === 'startDate' || name === 'endDate') {
            setErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    const handleSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
        evt.preventDefault();

        setError(null);
        setErrors({});

        if (!travelPlanFormData.startDate) {
            setErrors({
                startDate: t('startDateRequired')
            });
            return;
        }

        if (!travelPlanFormData.endDate) {
            setErrors({
                endDate: t('endDateRequired')
            });
            return;
        }

        const start = new Date(travelPlanFormData.startDate);
        const end = new Date(travelPlanFormData.endDate);

        if (end <= start) {
            setErrors({
                endDate: t('invalidDateRange')
            });
            return;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (start < today) {
            setErrors({
                startDate: t('pastStartDate')
            });
            return;
        }

        const difference = end.getTime() - start.getTime();
        const days = Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );

        try {
            setLoading(true);

            await createTravelPlan({
                ...travelPlanFormData,
                days
            });

            const data = await getTravelPlans();
            setTravelPlans(data);

            setTravelPlanFormData({
                title: '',
                country: '',
                city: '',
                startDate: '',
                endDate: '',
                days: 0
            });
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : t('somethingWentWrong')
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="travel-plan-page">

            <div className="travel-plan-form">
                <h2>{t('createTravelPlan')}</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="title">{t('title')}</label>
                        <input
                            id="title"
                            type="text"
                            name="title"
                            placeholder={t('enterTitle')}
                            value={travelPlanFormData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label htmlFor="country">{t('country')}</label>
                            <input
                                id="country"
                                type="text"
                                name="country"
                                placeholder={t('enterCountry')}
                                value={travelPlanFormData.country}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="city">{t('city')}</label>
                            <input
                                id="city"
                                type="text"
                                name="city"
                                placeholder={t('enterCity')}
                                value={travelPlanFormData.city}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label htmlFor="startDate">{t('startDate')}</label>
                            <input
                                id="startDate"
                                type="date"
                                name="startDate"
                                value={travelPlanFormData.startDate}
                                onChange={handleChange}
                            />

                            {errors.startDate && (
                                <p className="input-error">
                                    {errors.startDate}
                                </p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="endDate">{t('endDate')}</label>
                            <input
                                id="endDate"
                                type="date"
                                name="endDate"
                                value={travelPlanFormData.endDate}
                                onChange={handleChange}
                            />

                            {errors.endDate && (
                                <p className="input-error">
                                    {errors.endDate}
                                </p>
                            )}
                        </div>

                    </div>

                    {error && (
                        <p className="form-error">{error}</p>
                    )}

                    <Button
                        className=""
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? t('loading')
                            : t('createTravelPlan')}
                    </Button>

                </form>
            </div>

            <section className="travel-plans">
                {loading && travelPlans.length === 0 ? (
                    <p>{t('loading')}</p>
                ) : travelPlans.length === 0 ? (
                    <p>{t('noTravelPlans')}</p>
                ) : (
                    travelPlans.map((plan)=>{
                        return(
                            <TravelPlanCard key={plan._id} plan={plan}/>
                        )
                    })
                )}
            </section>

        </div>
    );
};

export default TravelPlanPage;