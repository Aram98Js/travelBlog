import express from "express";
import authMiddleware from "../auth/authMiddleware.js";
import CancelBookingController from "../controllers/CancelBookingController.js";


const cancelBookingRouter = express.Router();
cancelBookingRouter.patch("/booking/:id/cancel",authMiddleware,CancelBookingController)

export default cancelBookingRouter;