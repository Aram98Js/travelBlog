import express from 'express';
import BookingController from '../controllers/BookingController.js';
import authMiddleware from '../auth/authMiddleware.js';
const bookingRouter = express.Router();

bookingRouter.post("/booking",authMiddleware,BookingController);
export default bookingRouter