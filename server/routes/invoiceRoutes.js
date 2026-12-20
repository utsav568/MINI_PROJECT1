import express from 'express';
import { getBookingInvoice } from '../controllers/invoiceController.js';
import { protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const invoiceRouter = express.Router();

invoiceRouter.get('/:bookingId', protect, validateObjectIdParam('bookingId'), getBookingInvoice);

export default invoiceRouter;
