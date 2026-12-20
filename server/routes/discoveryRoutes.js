import express from 'express';
import { compareCarSpecs, getAvailableFacets, getCarReviewInsights, searchCars } from '../controllers/discoveryController.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const discoveryRouter = express.Router();

discoveryRouter.get('/search', searchCars);
discoveryRouter.get('/compare', compareCarSpecs);
discoveryRouter.get('/facets', getAvailableFacets);
discoveryRouter.get('/review-insights/:carId', validateObjectIdParam('carId'), getCarReviewInsights);

export default discoveryRouter;
