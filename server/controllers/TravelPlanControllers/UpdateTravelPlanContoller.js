import TravelPlan from "../../models/TravelPlan.js";


const UpdateTravelPlanController = async(req,res)=>{
try {
   const user = req.user.id 
   const {id} = req.params   
    const {title,country,startDate,city,endDate,days} = req.body; 

    const updatedTravelPlan = await TravelPlan.findOneAndUpdate(
      {
        _id: id,
        user
      },
        {
           title,
           country,
           city,
           startDate,
           endDate,
           days 
        },
        {
            new: true
        }
    )

    return res.status(200).json({
        msg:"updated",
updatedTravelPlan
    })
} catch (error) {
   return res.status(500).json({
    msg:"server error"
   }) 
}
}

export default UpdateTravelPlanController