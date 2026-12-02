import express from 'express';
import authMiddleware from '../auth/authMiddleware.js';
import GetBookingController from '../controllers/getBookingController.js';

const getBookingRouter = express.Router();
getBookingRouter.get("/booking",authMiddleware,GetBookingController);
export default  getBookingRouter;