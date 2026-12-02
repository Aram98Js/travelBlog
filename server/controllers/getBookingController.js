import BookingModel from "../models/Booking.js"

const GetBookingController = async(req,res)=>{
try {
  const bookings = await BookingModel.find({
  user: req.user.id
}).populate("post");
  if(bookings.length === 0){
    return res.status(404).json({
        msg:"booking not found"
    })
  }

  return res.status(200).json({
     bookings
  })
} catch (error) {
    console.error(error);
    return res.status(500).json({
        msg:"Server error"
    })
}
}

export default GetBookingController