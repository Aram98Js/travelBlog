
import express from 'express';
import authMiddleware from '../../auth/authMiddleware.js';
import CreateTravelPlanController from '../../controllers/TravelPlanControllers/CreateTravelPlanController.js';

const createTravelPlanRouter = express.Router();
createTravelPlanRouter.post("/create-travel-plan",authMiddleware,CreateTravelPlanController);
 
export default createTravelPlanRouter;