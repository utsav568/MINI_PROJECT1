import Notification from '../models/Notification.js';

export const getNotifications = async (req, res) => {
    try {
        const filter = { user: req.user._id };
        if (req.query.unreadOnly === 'true') filter.isRead = false;
        const notifications = await Notification.find(filter).sort({ createdAt: -1 }).limit(50);
        const unreadCount = await Notification.countDocuments({ user: req.user._id, isRead: false });
        res.json({ success: true, unreadCount, notifications });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const markNotificationRead = async (req, res) => {
    try {
        const updated = await Notification.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            { isRead: true },
            { new: true }
        );
        if (!updated) return res.status(404).json({ success: false, message: 'Notification not found' });
        res.json({ success: true, notification: updated });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const markAllRead = async (req, res) => {
    try {
        const result = await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
        res.json({ success: true, modifiedCount: result.modifiedCount || 0 });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const deleteNotification = async (req, res) => {
    try {
        const deleted = await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!deleted) return res.status(404).json({ success: false, message: 'Notification not found' });
        res.json({ success: true, message: 'Notification deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
