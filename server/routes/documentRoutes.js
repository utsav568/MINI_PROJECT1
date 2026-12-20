import express from 'express';
import { addVehicleDocument, getExpiringDocuments, listVehicleDocuments } from '../controllers/documentController.js';
import { adminProtect, protect } from '../middleware/auth.js';

const documentRouter = express.Router();

documentRouter.get('/', protect, adminProtect, listVehicleDocuments);
documentRouter.get('/expiring', protect, adminProtect, getExpiringDocuments);
documentRouter.post('/', protect, adminProtect, addVehicleDocument);

export default documentRouter;
