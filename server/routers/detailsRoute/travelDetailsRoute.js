import express from 'express';
import TravelDetailsController from '../../controllers/DetailsController/TravelDetailsController.js';


const travelDetailRouter = express.Router();

travelDetailRouter.get("/travel/:id",TravelDetailsController);
export default  travelDetailRouter