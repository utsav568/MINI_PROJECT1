import express from 'express';
import { getOrCreateReferral, validateReferralCode } from '../controllers/referralController.js';
import { protect } from '../middleware/auth.js';

const referralRouter = express.Router();

referralRouter.get('/me', protect, getOrCreateReferral);
referralRouter.get('/validate/:code', validateReferralCode);

export default referralRouter;
