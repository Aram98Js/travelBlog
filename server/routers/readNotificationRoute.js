
import express from 'express';
import adminMiddleware from '../auth/adminMiddleware.js';
import ReadNotificationController from '../controllers/ReadNotificationController.js';

const readNotificationRouter = express.Router();
readNotificationRouter.patch("/admin/notification/:id/read",adminMiddleware,ReadNotificationController);
export default readNotificationRouter