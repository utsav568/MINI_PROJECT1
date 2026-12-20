import express from 'express';
import { deleteNotification, getNotifications, markAllRead, markNotificationRead } from '../controllers/notificationController.js';
import { protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const notificationRouter = express.Router();

notificationRouter.get('/', protect, getNotifications);
notificationRouter.post('/read-all', protect, markAllRead);
notificationRouter.patch('/:id/read', protect, validateObjectIdParam('id'), markNotificationRead);
notificationRouter.delete('/:id', protect, validateObjectIdParam('id'), deleteNotification);

export default notificationRouter;
