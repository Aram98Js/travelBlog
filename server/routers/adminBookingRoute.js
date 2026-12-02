import express from 'express';
import { AdminBookingController, UpdateBookingStatus } from '../controllers/AdminBookingController.js';
import adminMiddleware from '../auth/adminMiddleware.js';


const adminBookingStatusRouter = express.Router();
const adminBookingRouter = express.Router();





adminBookingRouter.get("/admin/bookings",adminMiddleware,AdminBookingController);
adminBookingStatusRouter.patch("/admin/booking/:id/status",adminMiddleware,UpdateBookingStatus);

export {adminBookingRouter,adminBookingStatusRouter}