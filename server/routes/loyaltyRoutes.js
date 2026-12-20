import express from 'express';
import { getMyLoyalty, previewRedemption } from '../controllers/loyaltyController.js';
import { protect } from '../middleware/auth.js';

const loyaltyRouter = express.Router();

loyaltyRouter.get('/me', protect, getMyLoyalty);
loyaltyRouter.post('/preview-redemption', protect, previewRedemption);

export default loyaltyRouter;
