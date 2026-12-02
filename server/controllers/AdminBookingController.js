import BookingModel from "../models/Booking.js"




const AdminBookingController = async(req,res)=>{
try {
    const adminBooking = await BookingModel.find()
    .populate("user","username email image")
    .populate("post");
        return res.status(200).json({
            msg: "Bookings fetched successfully",
            adminBooking
        });
} catch (error) {
 console.error(error);

        return res.status(500).json({
            msg: "Server Error"
        });   
}
}


const UpdateBookingStatus = async(req,res)=>{


    try {
const {id} = req.params;
const {status} = req.body;

const allowedStatus = ["Confirmed","Rejected"];
if(!allowedStatus.includes(status)){
     return res.status(400).json({
                msg: "Invalid booking status"
            });
}
 const booking = await BookingModel.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({
                msg: "Booking not found"
            });
        }

        return res.status(200).json({
            msg: `Booking ${status.toLowerCase()} successfully`,
            booking
        });
        
    } catch (error) {
         console.error(error);

        return res.status(500).json({
            msg: "Server Error"
        });
    }

}


export {AdminBookingController,UpdateBookingStatus}