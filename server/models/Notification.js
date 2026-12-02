
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
   booking: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Booking"
},
    postType: {
      type: String,
      enum: ["Food", "Travel", "Relax", "user","Booking"],
      required: true
    },

    message: {
      type: String,
      required: true
    },

    isRead: {
      type: Boolean,
      default: false
    },

    type: {
      type: String,
      enum: ["like", "comment", "admin", "system", "booking_created","booking_cancelled"],
      required: true
    },
 
  },
  {
    timestamps: true
  }
);

const NotificationModel = mongoose.model(
  "notification",
  notificationSchema
);

export default NotificationModel;

