import express from 'express';
import { getAuditSummary, listAuditLogs } from '../controllers/auditController.js';
import { adminProtect, protect } from '../middleware/auth.js';

const auditRouter = express.Router();

auditRouter.get('/', protect, adminProtect, listAuditLogs);
auditRouter.get('/summary', protect, adminProtect, getAuditSummary);

export default auditRouter;
