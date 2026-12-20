import mongoose from 'mongoose';

const faqItemSchema = new mongoose.Schema({
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    category: { type: String, enum: ['booking', 'payments', 'delivery', 'insurance', 'account', 'general'], default: 'general' },
    order: { type: Number, default: 0 },
    helpfulCount: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('FaqItem', faqItemSchema);
