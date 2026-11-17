
import express from 'express';

import FoodDetailsController from '../../controllers/DetailsController/FoodDetailsController.js';

const foodDetailsRouter = express.Router();

foodDetailsRouter.get("/food/:id",FoodDetailsController);
export default foodDetailsRouter