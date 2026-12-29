interface TravelPlace {
    name: string;
    address: string;
    post: string | null;
}

interface TravelDay {
    dayNumber: number;
    date: string;
    places: TravelPlace[];
}

interface TravelPlanFormData {
    title: string;
    country: string;
    city: string;
    startDate: string;
    endDate: string;
    days: TravelDay[];
}


import React, { useState, useEffect } from 'react';
import './travelPlanPage.scss';

import {
    createTravelPlan,
    deleteTravelPlan,
    getTravelPlans,

    updateTravelPlan,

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
const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
    const [travelPlanFormData, setTravelPlanFormData] =
        useState<TravelPlanFormData>({
            title: '',
            country: '',
            city: '',
            startDate: '',
            endDate: '',
            days: []
        });

const generateDays = (startDate: string, endDate: string): TravelDay[] => {
  const days: TravelDay[] = [];

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  const currentDate = new Date(start);

  while (currentDate <= end) {
    const formattedDate = `${currentDate.getFullYear()}-${String(
      currentDate.getMonth() + 1
    ).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`;

    days.push({
      dayNumber: days.length + 1,
      date: formattedDate,
      places: [
        {
          name: '',
          address: '',
          post: null
        }
      ]
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return days;
};
;


const removePlace = (dayNumber: number, placeIndex: number) => {
    setTravelPlanFormData(prev => ({
        ...prev,
        days: prev.days.map(day =>
            day.dayNumber === dayNumber
                ? {
                    ...day,
                    places: day.places.filter(
                        (_, index) => index !== placeIndex
                    )
                }
                : day
        )
    }));
};
const handlePlaceChange = (
    dayNumber: number,
    placeIndex: number,
    field: 'name' | 'address',
    value: string
) => {
    setTravelPlanFormData(prev => ({
        ...prev,
        days: prev.days.map(day =>
            day.dayNumber === dayNumber
                ? {
                    ...day,
                    places: day.places.map((place, index) =>
                        index === placeIndex
                            ? { ...place, [field]: value }
                            : place
                    )
                }
                : day
        )
    }));
};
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

const handleEdit = (plan: TravelPlan) => {
    setEditingPlanId(plan._id);

    setTravelPlanFormData({
        title: plan.title,
        country: plan.country,
        city: plan.city,
        startDate: plan.startDate.slice(0, 10),
        endDate: plan.endDate.slice(0, 10),
        days: plan.days.map(day => ({
            dayNumber: day.dayNumber,
            date: day.date.slice(0, 10),
            places: day.places.map(place => ({
                name: place.name,
                address: place.address,
                post: place.post
            }))
        }))
    });

    setErrors({});
    setError(null);
};

const handleCancelEdit = ()=>{
    setEditingPlanId(null);
    setTravelPlanFormData({
        city:"",
        country:"",
        days:[],
        endDate:"",
        startDate:"",
        title:""
    })

    setErrors({});
    setError(null);
}

    const handleChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = evt.target;

        setTravelPlanFormData(prev => {
    const updatedData = {
        ...prev,
        [name]: value
    };

    if (
        (name === 'startDate' || name === 'endDate') &&
        updatedData.startDate &&
        updatedData.endDate
    ) {
        const start = new Date(`${updatedData.startDate}T00:00:00`);
        const end = new Date(`${updatedData.endDate}T00:00:00`);

        if (end >= start) {
            updatedData.days = generateDays(
                updatedData.startDate,
                updatedData.endDate
            );
        } else {
            updatedData.days = [];
        }
    }

    return updatedData;
});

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

    const days = travelPlanFormData.days;

    try {
        setLoading(true);

        if (editingPlanId) {
            await updateTravelPlan(editingPlanId, {
                ...travelPlanFormData,
                days
            });
        } else {
            await createTravelPlan({
                ...travelPlanFormData,
                days
            });
        }

        const data = await getTravelPlans();
        setTravelPlans(data);

        setTravelPlanFormData({
            title: '',
            country: '',
            city: '',
            startDate: '',
            endDate: '',
            days: []
        });

        setEditingPlanId(null);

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

const handleDelete = async (id: string) => {
    try {
        await deleteTravelPlan(id);

        setTravelPlans((prevPlans) =>
            prevPlans.filter((item) => item._id !== id)
        );

    } catch (err) {
        setError(
            err instanceof Error
                ? err.message
                : t('somethingWentWrong')
        );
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
{travelPlanFormData.days.length > 0 && (
    <div className="travel-days">
        <h3>Travel itinerary</h3>

        {travelPlanFormData.days.map(day => (
            <div className="travel-day" key={day.dayNumber}>
                <h4>
                    Day {day.dayNumber} — {day.date}
                </h4>

                {day.places.map((place, index) => (
                    <div className="travel-place" key={index}>
                        <div className="form-group">
                            <label>Place name</label>
                            <input
                                type="text"
                                value={place.name}
                                placeholder="Enter place name"
                                onChange={evt =>
                                    handlePlaceChange(
                                        day.dayNumber,
                                        index,
                                        'name',
                                        evt.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="form-group">
                            <label>Address</label>
                            <input
                                type="text"
                                value={place.address}
                                placeholder="Enter address"
                                onChange={evt =>
                                    handlePlaceChange(
                                        day.dayNumber,
                                        index,
                                        'address',
                                        evt.target.value
                                    )
                                }
                            />
                        </div>

                        <Button
                            type="button"
                            className='removeBtn'
                            onClick={() =>
                                removePlace(day.dayNumber, index)
                            }
                        >
                            {t("buttonsText.remove")}
                        </Button>
                    </div>
                ))}

               
            </div>
        ))}
    </div>
)}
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
                            : editingPlanId?  
                            t('saveTravelPlan')
                            :t('createTravelPlan')}
                    </Button>
                    {editingPlanId && (
                    <Button type='button' onClick={handleCancelEdit} className='cancelBtn'>{t("buttonsText.cancel")}</Button>
                    )}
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
                            <TravelPlanCard key={plan._id} plan={plan} onEdit={handleEdit} onDelete={handleDelete}/>
                        )
                    })
                )}
            </section>

        </div>
    );
};

export default TravelPlanPage;
