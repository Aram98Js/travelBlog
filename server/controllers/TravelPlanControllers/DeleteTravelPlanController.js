import TravelPlan from "../../models/TravelPlan.js";


const DeleteTravelPlanController = async(req,res)=>{
try {
    const {id} = req.params;
    const user = req.user.id;

    const deletedTravelPlan = await TravelPlan.findOneAndDelete(
        {
            _id: id,
            user,
        }
    )
    if(!deletedTravelPlan){
        return res.status(404).json({
            msg:"Travel plan not found"
        })
    }

    return res.status(200).json({
        msg:"deleted",
        deletedTravelPlan
    })
} catch (error) {
   return res.status(500).json({
    msg:"Server Error"
   }) 
}
}

export default DeleteTravelPlanController; 