import express from 'express';
import { getBookingStatusStats, getCategoryBreakdown, getPlatformOverview } from '../controllers/analyticsController.js';
import { adminProtect, protect } from '../middleware/auth.js';

const analyticsRouter = express.Router();

analyticsRouter.get('/overview', protect, adminProtect, getPlatformOverview);
analyticsRouter.get('/categories', protect, adminProtect, getCategoryBreakdown);
analyticsRouter.get('/booking-statuses', protect, adminProtect, getBookingStatusStats);

export default analyticsRouter;
