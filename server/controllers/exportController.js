import Booking from '../models/Booking.js';
import Car from '../models/Car.js';
import { bookingsToCsv, carsToCsv } from '../utils/csvUtils.js';

export const exportBookingsCsv = async (req, res) => {
    try {
        const filter = req.query.status ? { status: req.query.status } : {};
        const bookings = await Booking.find(filter).sort({ createdAt: -1 });
        const csv = bookingsToCsv(bookings);
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="bookings-export.csv"');
        res.send(csv);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const exportCarsCsv = async (req, res) => {
    try {
        const cars = await Car.find().sort({ createdAt: -1 });
        const csv = carsToCsv(cars);
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="fleet-export.csv"');
        res.send(csv);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
