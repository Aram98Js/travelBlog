import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema(
    {
user:{
    type:mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
},
category: {
    type: String,
    enum: ["travel","food","relax"],
    required: true
},
date: {
    type: Date,
    required: true
},
peopleCount: {
    type: Number,
    default: 1
},
quantity: {
    type: Number,
    default: 1
},
contactName: {
    type: String,
    required: true,
},
phoneNumber: {
    type: String,
    required: true,
},
address: {
    type: String,
    required: true
},
status: {
    type: String,
    enum: ["Pending","Confirmed","Rejected","Cancelled","Completed"],
    default: "Pending"
},
post: {
     refPath: "postModel",
    type: mongoose.Schema.Types.ObjectId,
    required: true
},

postModel: {
    type: String,
    enum: ["Travel", "Food", "Relax"],
    required: true
},

totalPrice:{
type: Number
},
endDate: {
    type: Date,

},
source: {
    type: String,
    enum: ["chatbot","website"],
    default: "website"
},
language: {
    type: String,
    enum: ["hy", "ru", "en"],
    default: "ru"
}

},
{
    timestamps: true
}

)

const BookingModel = mongoose.model("Booking",BookingSchema);
export default BookingModel;