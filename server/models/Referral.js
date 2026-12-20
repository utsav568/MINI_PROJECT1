import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const referralSchema = new mongoose.Schema({
    referrer: { type: ObjectId, ref: 'User', required: true, index: true },
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    referredUsers: [{ type: ObjectId, ref: 'User' }],
    rewardPointsPerSignup: { type: Number, default: 250 },
    totalPointsEarned: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Referral', referralSchema);
