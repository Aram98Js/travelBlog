import BookingModel from "../models/Booking.js";




const CancelBookingController = async(req,res)=>{

    try {
      const id = req.params.id;
     
      const user = req.user.id
    


       const booking = await BookingModel.findOne({
        _id: id,
        user: user
       })

       if(!booking){
        return res.status(404).json({
            msg:"booking not found"
        })
       }

       if(booking.status!=="Pending"){
        return res.status(400).json({
           msg: "Only pending bookings can be cancelled"
        })
        
       }

       booking.status = "Cancelled";
await booking.save();

     return res.status(200).json({
    msg: "Booking cancelled successfully",
    booking
});

     
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            msg:"Server Error"
        })
    }
}

export default CancelBookingController