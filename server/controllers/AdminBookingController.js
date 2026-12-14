import BookingModel from "../models/Booking.js"
import { sendBookingConfirmedEmail, sendBookingRejectedEmail } from "../utils/emailService.js";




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



const UpdateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatus = ["Confirmed", "Rejected"];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                msg: "Invalid booking status"
            });
        }

        const booking = await BookingModel.findById(id)
            .populate("user", "username email")
            .populate("post");

        if (!booking) {
            return res.status(404).json({
                msg: "Booking not found"
            });
        }

        if (booking.status !== "Pending") {
            return res.status(400).json({
                msg: "Booking status has already been processed"
            });
        }

        booking.status = status;
        await booking.save();
console.log("Booking status updated:", status);
console.log("User email:", booking.user?.email);
        try {
            if (status === "Confirmed") {
                await sendBookingConfirmedEmail(booking, booking.user);
            } else if (status === "Rejected") {
                await sendBookingRejectedEmail(booking, booking.user);
            }
        } catch (emailError) {
            console.error("Booking email error:", emailError);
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
};


export {AdminBookingController,UpdateBookingStatus}