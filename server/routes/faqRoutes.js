import express from 'express';
import { createFaq, listFaqs, markFaqHelpful } from '../controllers/faqController.js';
import { adminProtect, protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const faqRouter = express.Router();

faqRouter.get('/', listFaqs);
faqRouter.post('/', protect, adminProtect, createFaq);
faqRouter.post('/:id/helpful', validateObjectIdParam('id'), markFaqHelpful);

export default faqRouter;
