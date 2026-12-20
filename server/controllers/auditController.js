import AuditLog from '../models/AuditLog.js';

export const listAuditLogs = async (req, res) => {
    try {
        const filter = {};
        if (req.query.action) filter.action = String(req.query.action).trim().toUpperCase();
        if (req.query.entityType) filter.entityType = req.query.entityType;
        const limit = Math.min(200, Math.max(1, Number(req.query.limit || 50)));
        const logs = await AuditLog.find(filter).sort({ createdAt: -1 }).limit(limit);
        res.json({ success: true, count: logs.length, logs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getAuditSummary = async (req, res) => {
    try {
        const total = await AuditLog.countDocuments();
        const byAction = await AuditLog.aggregate([
            { $group: { _id: '$action', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
        ]);
        res.json({ success: true, total, byAction });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
