import express from 'express';
import { createTicket, getAllTickets, getMyTickets, replyToTicket } from '../controllers/supportController.js';
import { adminProtect, protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const supportRouter = express.Router();

supportRouter.post('/', protect, createTicket);
supportRouter.get('/mine', protect, getMyTickets);
supportRouter.get('/all', protect, adminProtect, getAllTickets);
supportRouter.post('/:id/reply', protect, validateObjectIdParam('id'), replyToTicket);

export default supportRouter;
