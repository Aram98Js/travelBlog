
import express from 'express';
import authMiddleware from '../../auth/authMiddleware.js';
import UpdateTravelPlanController from '../../controllers/TravelPlanControllers/UpdateTravelPlanContoller.js';

const updateTravelPlanRouter = express.Router();
updateTravelPlanRouter.patch("/updated-travel-plans/:id",authMiddleware,UpdateTravelPlanController);

export default updateTravelPlanRouter;