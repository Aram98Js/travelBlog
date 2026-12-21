
// interface TravelPlanFormData {
//      title: string;
//     country: string;
//     city: string;
//     startDate: string;
//     endDate: string;
//     days: number;
// }



// import React from 'react'
import './travelPlanPage.scss'
import {useState,useEffect} from 'react'
import { getTravelPlans, type TravelPlan } from '../../services/travelPlanService'

import { useTranslation } from 'react-i18next'
const TravelPlanPage = () => {
    const [travelPlans,setTravelPlans] = useState<TravelPlan[]>([])
    const [loading,setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const {t} = useTranslation();
    // const [travelPlanFormData,setTravelPlanFormData] = useState<TravelPlanFormData>({
    //     title:"",
    //     country:"",
    //     city:"",
    //     startDate:"",
    //     endDate:"",
    //     days: 0
    // })
    
    useEffect(()=>{
const fetchTravelPlans = async()=>{
    try {
        setLoading(true)
        setError(null)
         const data = await getTravelPlans();
    setTravelPlans(data)   
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
    )
    }finally{
setLoading(false)
    }

}
fetchTravelPlans()
    },[])

    if(loading){
        return <p>{t("loading")}</p>
    }
    if(error){
        return <p style={{color:"red"}}>{error}</p>
    }
  return (




    <div className="travel-plans-page">

        <section className="travel-plan-form">
            <h2>{t("createTravelPlan")}</h2>

              <form>
            <div className="form-group">
                <label htmlFor="title">{t("title")}</label>
                <input
                    type="text"
                    id="title"
                    placeholder={t("enterTitle")}
                />
            </div>

            <div className="form-group">
                <label htmlFor="country">{t("country")}</label>
                <input
                    type="text"
                    id="country"
                    placeholder={t("enterCountry")}
                />
            </div>

            <div className="form-group">
                <label htmlFor="city">{t("city")}</label>
                <input
                    type="text"
                    id="city"
                    placeholder={t("enterCity")}
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="startDate">{t("startDate")}</label>
                    <input
                        type="date"
                        id="startDate"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="endDate">{t("endDate")}</label>
                    <input
                        type="date"
                        id="endDate"
                    />
                </div>
            </div>

            <button type="submit">
                {t("createTravelPlan")}
            </button>
        </form>
        </section>

        <section className="travel-plans">
      {travelPlans.length ===0?(
      <p>Travel Plans Not Found</p>
    ):(
travelPlans.map((plan) => {
    return(
            <div key={plan._id}>
           <h2>{plan.title}</h2>
    <p>{plan.country}</p>
    <p>{plan.city}</p>
<p>{new Date(plan.startDate).toLocaleDateString()}</p>
<p>{new Date(plan.endDate).toLocaleDateString()}</p>
        </div>
    )
}
    
    )
    )
}
        </section>

    </div>








  )
}

export default TravelPlanPage