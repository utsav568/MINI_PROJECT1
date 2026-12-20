import Wishlist from '../models/Wishlist.js';

export const getMyWishlist = async (req, res) => {
    try {
        const items = await Wishlist.find({ user: req.user._id }).populate('car').sort({ createdAt: -1 });
        res.json({ success: true, count: items.length, items });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const addToWishlist = async (req, res) => {
    try {
        const { carId, note = '' } = req.body;
        if (!carId) return res.status(400).json({ success: false, message: 'carId is required' });
        const existing = await Wishlist.findOne({ user: req.user._id, car: carId });
        if (existing) return res.json({ success: true, item: existing, message: 'Already saved' });
        const item = await Wishlist.create({ user: req.user._id, car: carId, note });
        res.status(201).json({ success: true, item });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const removeFromWishlist = async (req, res) => {
    try {
        await Wishlist.findOneAndDelete({ user: req.user._id, car: req.params.carId });
        res.json({ success: true, message: 'Removed from wishlist' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
