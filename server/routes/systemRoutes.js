import express from 'express';
import { getHealth, getSystemInfo } from '../controllers/systemController.js';
import { adminProtect, protect } from '../middleware/auth.js';

const systemRouter = express.Router();

systemRouter.get('/health', getHealth);
systemRouter.get('/info', protect, adminProtect, getSystemInfo);

export default systemRouter;
