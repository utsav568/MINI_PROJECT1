import express from 'express';
import { applyCoupon, createCoupon, deleteCoupon, listCoupons } from '../controllers/couponController.js';
import { adminProtect, protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const couponRouter = express.Router();

couponRouter.get('/', listCoupons);
couponRouter.post('/apply', applyCoupon);
couponRouter.post('/', protect, adminProtect, createCoupon);
couponRouter.delete('/:id', protect, adminProtect, validateObjectIdParam('id'), deleteCoupon);

export default couponRouter;
