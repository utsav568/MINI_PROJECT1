import express from 'express';
import { exportBookingsCsv, exportCarsCsv } from '../controllers/exportController.js';
import { adminProtect, protect } from '../middleware/auth.js';

const exportRouter = express.Router();

exportRouter.get('/bookings.csv', protect, adminProtect, exportBookingsCsv);
exportRouter.get('/cars.csv', protect, adminProtect, exportCarsCsv);

export default exportRouter;
