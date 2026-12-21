

import express from "express";
import authMiddleware from "../../auth/authMiddleware.js";
import DeleteTravelPlanController from "../../controllers/TravelPlanControllers/DeleteTravelPlanController.js";


const deleteTravelPlanRouter = express.Router();
deleteTravelPlanRouter.delete("/delete-travel-plan/:id",authMiddleware,DeleteTravelPlanController);
export default deleteTravelPlanRouter