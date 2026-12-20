import express from 'express';
import { createInspection, getBookingInspections } from '../controllers/inspectionController.js';
import { adminProtect, protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const inspectionRouter = express.Router();

inspectionRouter.post('/', protect, adminProtect, createInspection);
inspectionRouter.get('/booking/:bookingId', protect, validateObjectIdParam('bookingId'), getBookingInspections);

export default inspectionRouter;
