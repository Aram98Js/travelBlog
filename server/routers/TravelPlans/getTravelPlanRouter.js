import express from "express";
import GetTravelPlanController from "../../controllers/TravelPlanControllers/GetTravelPlanContoller.js";
import authMiddleware from "../../auth/authMiddleware.js";

const getTravelPlanRouter = express.Router();
getTravelPlanRouter.get("/travel-plan",authMiddleware,GetTravelPlanController)

export default getTravelPlanRouter