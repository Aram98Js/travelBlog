import express from 'express';
import RelaxDetailsController from '../../controllers/DetailsController/RelaxDetailsController.js';



const relaxDetailsRouter = express.Router();

relaxDetailsRouter.get("/relax/:id",RelaxDetailsController);
export default relaxDetailsRouter