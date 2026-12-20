import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const supportTicketSchema = new mongoose.Schema({
    ticketCode: { type: String, required: true, unique: true },
    user: { type: ObjectId, ref: 'User', required: true, index: true },
    booking: { type: ObjectId, ref: 'Booking', default: null },
    subject: { type: String, required: true, trim: true },
    category: { type: String, enum: ['booking', 'payment', 'vehicle', 'delivery', 'account', 'other'], default: 'other' },
    priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
    status: { type: String, enum: ['open', 'in_progress', 'resolved', 'closed'], default: 'open' },
    messages: [{
        sender: { type: String, enum: ['user', 'admin'], required: true },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
    }],
}, { timestamps: true });

export default mongoose.model('SupportTicket', supportTicketSchema);
