import VehicleDocument from '../models/VehicleDocument.js';

export const listVehicleDocuments = async (req, res) => {
    try {
        const filter = req.query.carId ? { car: req.query.carId } : {};
        const docs = await VehicleDocument.find(filter).populate('car', 'brand model').sort({ expiresAt: 1 });
        res.json({ success: true, count: docs.length, documents: docs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const addVehicleDocument = async (req, res) => {
    try {
        const doc = await VehicleDocument.create(req.body);
        res.status(201).json({ success: true, document: doc });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getExpiringDocuments = async (req, res) => {
    try {
        const days = Math.max(1, Number(req.query.days || 30));
        const cutoff = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
        const docs = await VehicleDocument.find({ expiresAt: { $lte: cutoff } }).populate('car', 'brand model');
        res.json({ success: true, days, count: docs.length, documents: docs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
