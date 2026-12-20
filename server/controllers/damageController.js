import DamageReport from '../models/DamageReport.js';

export const reportDamage = async (req, res) => {
    try {
        const report = await DamageReport.create({ ...req.body, reportedBy: req.user._id });
        res.status(201).json({ success: true, report });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const listDamageReports = async (req, res) => {
    try {
        const filter = req.query.status ? { status: req.query.status } : {};
        const reports = await DamageReport.find(filter).populate('car', 'brand model').sort({ createdAt: -1 });
        res.json({ success: true, count: reports.length, reports });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const updateDamageStatus = async (req, res) => {
    try {
        const { status, estimatedRepairCost } = req.body;
        const update = { status };
        if (estimatedRepairCost !== undefined) update.estimatedRepairCost = Number(estimatedRepairCost);
        const report = await DamageReport.findByIdAndUpdate(req.params.id, update, { new: true });
        if (!report) return res.status(404).json({ success: false, message: 'Damage report not found' });
        res.json({ success: true, report });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
