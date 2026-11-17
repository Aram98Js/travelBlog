import mongoose from 'mongoose'
import Travel from '../../models/Travel.js';


const TravelDetailsController = async(req,res)=>{
try {
    const id =  req.params.id;
   
    if (!mongoose.isValidObjectId(id)) {
        return res.status(404).json({
            msg:"id not found"
        })
    }

    const post = await Travel.findById(id);
    if(!post){
        return res.status(404).json({
            msg:"travel not found"
        })
    }

    return res.status(200).json({
        post
    })

} catch (error) {
     console.error("TRAVEL DETAILS ERROR:", error);
    
        return res.status(500).json({
          msg: "Server error"
        });
}
}

export default TravelDetailsController