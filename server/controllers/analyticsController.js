import Booking from '../models/Booking.js';
import Car from '../models/Car.js';
import Review from '../models/Review.js';
import User from '../models/User.js';
import { calculateFleetUtilizationPct } from '../utils/availabilityUtils.js';
import { buildRatingBreakdown } from '../utils/reviewUtils.js';

export const getPlatformOverview = async (req, res) => {
    try {
        const [totalUsers, totalCars, availableCars, totalBookings, confirmedBookings, reviews] = await Promise.all([
            User.countDocuments(),
            Car.countDocuments(),
            Car.countDocuments({ isAvaliable: true }),
            Booking.countDocuments(),
            Booking.countDocuments({ status: 'confirmed' }),
            Review.find({}, 'rating'),
        ]);
        const paidBookings = await Booking.find({ paymentStatus: 'paid' }, 'price deliveryFee');
        const totalRevenue = paidBookings.reduce((sum, b) => sum + Number(b.price || 0) + Number(b.deliveryFee || 0), 0);
        res.json({
            success: true,
            overview: {
                totalUsers,
                totalCars,
                availableCars,
                fleetUtilizationPct: calculateFleetUtilizationPct(totalCars, totalCars - availableCars),
                totalBookings,
                confirmedBookings,
                totalRevenue,
                ratings: buildRatingBreakdown(reviews),
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getCategoryBreakdown = async (req, res) => {
    try {
        const data = await Car.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 }, avgPrice: { $avg: '$pricePerDay' } } },
            { $sort: { count: -1 } },
        ]);
        res.json({
            success: true,
            categories: data.map((c) => ({ category: c._id, count: c.count, avgPrice: Math.round(c.avgPrice || 0) })),
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getBookingStatusStats = async (req, res) => {
    try {
        const data = await Booking.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 }, revenue: { $sum: '$price' } } },
        ]);
        res.json({ success: true, statuses: data });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
