import TravelPlan from "../../models/TravelPlan.js";
import User from "../../models/User.js";



const CreateTravelPlanController = async(req,res)=>{
try {
    const user = req.user.id    
    const {title,country,startDate,city,endDate,days} = req.body;


    const madeTravelPlan = await TravelPlan.create(
        {
            user,
            title,
            country,
            city,
            startDate,
            endDate,
            days
        }
    )
    return res.status(201).json({
        msg:"travel plan created",
        madeTravelPlan
    })
} catch (error) {
 console.log(error);
 return res.status(500).json({
    msg:"Server error"
 })
}
}

export default CreateTravelPlanController