import express from 'express';
import { listDamageReports, reportDamage, updateDamageStatus } from '../controllers/damageController.js';
import { adminProtect, protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const damageRouter = express.Router();

damageRouter.post('/', protect, reportDamage);
damageRouter.get('/', protect, adminProtect, listDamageReports);
damageRouter.patch('/:id/status', protect, adminProtect, validateObjectIdParam('id'), updateDamageStatus);

export default damageRouter;
