import TravelPlan from "../../models/TravelPlan.js"




const GetTravelPlanController = async(req,res)=>{
try {
    const user = req.user.id
    const travelPlan = await TravelPlan.find({user});
 

    return res.status(200).json({
        msg:"Travel plans found",
        travelPlan
    })
} catch (error) {
    console.log(error);
    return res.status(500).json({
        msg:"server error"
    })
}
}

export default GetTravelPlanController