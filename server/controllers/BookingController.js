
import BookingModel from "../models/Booking.js";
import Food from "../models/Food.js";
import NotificationModel from "../models/Notification.js";
import Relax from "../models/Relax.js";
import Travel from "../models/Travel.js";
import User from "../models/User.js";

import { sendBookingReceivedEmail } from "../utils/emailService.js";

const BookingController = async (req, res) => {
    try {
        const {
            category,
            post,
            postModel,
            date,
            peopleCount,
            quantity,
            contactName,
            phoneNumber,
            address,
            endDate,
            source,
            language
        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        if (
            typeof category !== "string" ||
            typeof postModel !== "string"
        ) {
            return res.status(400).json({
                msg: "Category and postModel are required"
            });
        }

        if (category.toLowerCase() !== postModel.toLowerCase()) {
            return res.status(400).json({
                msg: "Category and postModel do not match"
            });
        }

        let postData;

        switch (postModel) {
            case "Travel":
                postData = await Travel.findById(post);
                break;

            case "Relax":
                postData = await Relax.findById(post);
                break;

            case "Food":
                postData = await Food.findById(post);
                break;

            default:
                return res.status(400).json({
                    msg: "Invalid post model"
                });
        }

        if (!postData) {
            return res.status(404).json({
                msg: "Post not found"
            });
        }

        const people = Number(peopleCount);
        const amount = Number(quantity);

        if (
            Number.isNaN(amount) ||
            Number.isNaN(people) ||
            amount <= 0 ||
            people <= 0 ||
            !Number.isInteger(amount) ||
            !Number.isInteger(people)
        ) {
            return res.status(400).json({
                msg: "Quantity and people count are not valid"
            });
        }

        let totalPrice;

        switch (category) {
            case "travel":
                totalPrice = postData.price * people;
                break;

            case "food":
                totalPrice = postData.price * amount;
                break;

            case "relax":
                totalPrice = postData.price * amount;
                break;

            default:
                return res.status(400).json({
                    msg: "Category not found"
                });
        }

        const roleAdmin = await User.findOne({
            role: "admin"
        });

        if (!roleAdmin) {
            return res.status(404).json({
                msg: "Admin not found"
            });
        }

        const booking = await BookingModel.create({
            user: user._id,
            category,
            post,
            postModel,
            date,
            peopleCount: people,
            quantity: amount,
            contactName,
            phoneNumber,
            address,
            endDate,
            source,
            totalPrice,
            language: ["hy", "ru", "en"].includes(language)
                ? language
                : "ru"
        });

        const creatingNotification = await NotificationModel.create({
            user: roleAdmin._id,
            sender: user._id,
            booking: booking._id,
            postType: "Booking",
            message: "A new booking has been created",
            type: "booking_created"
        });

        // Send booking received email
        try {
            const populatedBooking = await BookingModel.findById(booking._id)
                .populate("post");

            await sendBookingReceivedEmail(populatedBooking, user);

        } catch (emailError) {
            console.error("Booking received email error:", emailError);
        }

        return res.status(201).json({
            msg: "Created Booking",
            booking,
            creatingNotification
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            msg: "Server Error"
        });
    }
};

export default BookingController;
