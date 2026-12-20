import express from 'express';
import { createMaintenanceLog, listMaintenanceLogs, updateMaintenanceStatus } from '../controllers/maintenanceController.js';
import { adminProtect, protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const maintenanceRouter = express.Router();

maintenanceRouter.get('/', protect, adminProtect, listMaintenanceLogs);
maintenanceRouter.post('/', protect, adminProtect, createMaintenanceLog);
maintenanceRouter.patch('/:id/status', protect, adminProtect, validateObjectIdParam('id'), updateMaintenanceStatus);

export default maintenanceRouter;
