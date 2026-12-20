import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const loyaltyAccountSchema = new mongoose.Schema({
    user: { type: ObjectId, ref: 'User', required: true, unique: true },
    pointsBalance: { type: Number, default: 0, min: 0 },
    lifetimePoints: { type: Number, default: 0, min: 0 },
    history: [{
        type: { type: String, enum: ['earn', 'redeem', 'bonus'], required: true },
        points: { type: Number, required: true },
        reason: { type: String, default: '' },
        createdAt: { type: Date, default: Date.now },
    }],
}, { timestamps: true });

export default mongoose.model('LoyaltyAccount', loyaltyAccountSchema);
