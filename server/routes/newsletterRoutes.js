import express from 'express';
import { listSubscribers, subscribeNewsletter, unsubscribeNewsletter } from '../controllers/newsletterController.js';
import { adminProtect, protect } from '../middleware/auth.js';

const newsletterRouter = express.Router();

newsletterRouter.post('/subscribe', subscribeNewsletter);
newsletterRouter.post('/unsubscribe', unsubscribeNewsletter);
newsletterRouter.get('/subscribers', protect, adminProtect, listSubscribers);

export default newsletterRouter;
