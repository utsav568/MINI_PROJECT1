import NewsletterSubscriber from '../models/NewsletterSubscriber.js';
import { isValidEmail } from '../utils/validationUtils.js';

export const subscribeNewsletter = async (req, res) => {
    try {
        const email = String(req.body.email || '').trim().toLowerCase();
        if (!isValidEmail(email)) {
            return res.status(400).json({ success: false, message: 'Valid email address required' });
        }
        const existing = await NewsletterSubscriber.findOne({ email });
        if (existing) {
            existing.isActive = true;
            await existing.save();
            return res.json({ success: true, message: 'Subscription active', subscriber: existing });
        }
        const subscriber = await NewsletterSubscriber.create({ email, source: req.body.source || 'website' });
        res.status(201).json({ success: true, message: 'Subscribed successfully', subscriber });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const unsubscribeNewsletter = async (req, res) => {
    try {
        const email = String(req.body.email || '').trim().toLowerCase();
        const sub = await NewsletterSubscriber.findOneAndUpdate({ email }, { isActive: false }, { new: true });
        if (!sub) return res.status(404).json({ success: false, message: 'Subscriber not found' });
        res.json({ success: true, message: 'Unsubscribed successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const listSubscribers = async (req, res) => {
    try {
        const subscribers = await NewsletterSubscriber.find({ isActive: true }).sort({ createdAt: -1 });
        res.json({ success: true, count: subscribers.length, subscribers });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
