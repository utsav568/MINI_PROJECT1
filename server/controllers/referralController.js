import Referral from '../models/Referral.js';
import { generateReferralCode } from '../utils/slugUtils.js';

export const getOrCreateReferral = async (req, res) => {
    try {
        let referral = await Referral.findOne({ referrer: req.user._id });
        if (!referral) {
            referral = await Referral.create({
                referrer: req.user._id,
                code: generateReferralCode(req.user.name),
            });
        }
        res.json({ success: true, referral });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const validateReferralCode = async (req, res) => {
    try {
        const code = String(req.params.code || '').trim().toUpperCase();
        const referral = await Referral.findOne({ code, isActive: true }).populate('referrer', 'name');
        if (!referral) return res.status(404).json({ success: false, message: 'Invalid referral code' });
        res.json({
            success: true,
            code: referral.code,
            referrerName: referral.referrer?.name || 'SmartDrive Member',
            bonusPoints: referral.rewardPointsPerSignup,
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
