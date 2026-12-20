import Booking from '../models/Booking.js';
import { buildBookingInvoice } from '../utils/invoiceUtils.js';

export const getBookingInvoice = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId).populate('car').populate('user', 'name email phone');
        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
        const isAllowed = String(booking.user?._id) === String(req.user._id) || req.user.role === 'admin' || req.user.role === 'owner';
        if (!isAllowed) return res.status(403).json({ success: false, message: 'Access denied' });
        const invoice = buildBookingInvoice({ booking, car: booking.car, user: booking.user });
        res.json({ success: true, invoice });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
