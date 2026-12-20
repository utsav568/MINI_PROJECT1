import MaintenanceLog from '../models/MaintenanceLog.js';

export const listMaintenanceLogs = async (req, res) => {
    try {
        const filter = {};
        if (req.query.carId) filter.car = req.query.carId;
        if (req.query.status) filter.status = req.query.status;
        const logs = await MaintenanceLog.find(filter).populate('car', 'brand model year').sort({ serviceDate: -1 });
        const totalCost = logs.reduce((acc, item) => acc + (Number(item.cost) || 0), 0);
        res.json({ success: true, count: logs.length, totalCost, logs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const createMaintenanceLog = async (req, res) => {
    try {
        const log = await MaintenanceLog.create(req.body);
        res.status(201).json({ success: true, log });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const updateMaintenanceStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const log = await MaintenanceLog.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!log) return res.status(404).json({ success: false, message: 'Maintenance record not found' });
        res.json({ success: true, log });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
