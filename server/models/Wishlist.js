import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const wishlistSchema = new mongoose.Schema({
    user: { type: ObjectId, ref: 'User', required: true },
    car: { type: ObjectId, ref: 'Car', required: true },
    note: { type: String, default: '', trim: true },
}, { timestamps: true });

wishlistSchema.index({ user: 1, car: 1 }, { unique: true });

export default mongoose.model('Wishlist', wishlistSchema);
