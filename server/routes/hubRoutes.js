import express from 'express';
import { createHub, findNearestHub, listHubs } from '../controllers/hubController.js';
import { adminProtect, protect } from '../middleware/auth.js';

const hubRouter = express.Router();

hubRouter.get('/', listHubs);
hubRouter.get('/nearest', findNearestHub);
hubRouter.post('/', protect, adminProtect, createHub);

export default hubRouter;
