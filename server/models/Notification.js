import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const notificationSchema = new mongoose.Schema({
    user: { type: ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type: { type: String, enum: ['booking', 'payment', 'delivery', 'support', 'promo', 'system'], default: 'system' },
    link: { type: String, default: '' },
    isRead: { type: Boolean, default: false, index: true },
}, { timestamps: true });

export default mongoose.model('Notification', notificationSchema);
