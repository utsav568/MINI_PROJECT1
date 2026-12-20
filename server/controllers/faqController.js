import FaqItem from '../models/FaqItem.js';

export const listFaqs = async (req, res) => {
    try {
        const filter = { isPublished: true };
        if (req.query.category) filter.category = req.query.category;
        const faqs = await FaqItem.find(filter).sort({ order: 1, createdAt: 1 });
        res.json({ success: true, count: faqs.length, faqs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const createFaq = async (req, res) => {
    try {
        const faq = await FaqItem.create(req.body);
        res.status(201).json({ success: true, faq });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const markFaqHelpful = async (req, res) => {
    try {
        const faq = await FaqItem.findByIdAndUpdate(
            req.params.id,
            { $inc: { helpfulCount: 1 } },
            { new: true }
        );
        if (!faq) return res.status(404).json({ success: false, message: 'FAQ not found' });
        res.json({ success: true, faq });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
