import LoyaltyAccount from '../models/LoyaltyAccount.js';
import { calculateRedemptionValue, getLoyaltyTier } from '../utils/loyaltyUtils.js';

export const getMyLoyalty = async (req, res) => {
    try {
        let account = await LoyaltyAccount.findOne({ user: req.user._id });
        if (!account) {
            account = await LoyaltyAccount.create({ user: req.user._id });
        }
        res.json({
            success: true,
            pointsBalance: account.pointsBalance,
            lifetimePoints: account.lifetimePoints,
            tierInfo: getLoyaltyTier(account.lifetimePoints),
            history: account.history.slice(-20).reverse(),
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const previewRedemption = async (req, res) => {
    try {
        const account = await LoyaltyAccount.findOne({ user: req.user._id });
        const balance = account ? account.pointsBalance : 0;
        const requested = Math.min(balance, Number(req.body.points || 0));
        const orderAmount = Number(req.body.orderAmount || 0);
        res.json({
            success: true,
            balance,
            ...calculateRedemptionValue(requested, orderAmount),
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
