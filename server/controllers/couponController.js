import Coupon from '../models/Coupon.js';
import { BUILTIN_COUPONS, normalizeCouponCode, validateCoupon } from '../utils/couponUtils.js';

export const listCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.find({ isActive: true }).sort({ createdAt: -1 });
        res.json({ success: true, coupons: coupons.length ? coupons : BUILTIN_COUPONS });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const createCoupon = async (req, res) => {
    try {
        const code = normalizeCouponCode(req.body.code);
        if (!code) return res.status(400).json({ success: false, message: 'Coupon code is required' });
        const exists = await Coupon.findOne({ code });
        if (exists) return res.status(400).json({ success: false, message: 'Coupon code already exists' });
        const coupon = await Coupon.create({ ...req.body, code });
        res.status(201).json({ success: true, coupon });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const applyCoupon = async (req, res) => {
    try {
        const code = normalizeCouponCode(req.body.code);
        const orderAmount = Number(req.body.orderAmount || 0);
        let coupon = await Coupon.findOne({ code });
        if (!coupon) coupon = BUILTIN_COUPONS.find((c) => c.code === code) || null;
        const result = validateCoupon(coupon, orderAmount);
        if (!result.valid) return res.status(400).json({ success: false, message: result.reason });
        res.json({ success: true, ...result });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const deleteCoupon = async (req, res) => {
    try {
        const deleted = await Coupon.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Coupon not found' });
        res.json({ success: true, message: 'Coupon removed' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
