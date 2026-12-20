import InspectionReport from '../models/InspectionReport.js';

export const createInspection = async (req, res) => {
    try {
        const report = await InspectionReport.create({ ...req.body, inspector: req.user._id });
        res.status(201).json({ success: true, report });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getBookingInspections = async (req, res) => {
    try {
        const reports = await InspectionReport.find({ booking: req.params.bookingId }).sort({ createdAt: 1 });
        res.json({ success: true, count: reports.length, reports });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
