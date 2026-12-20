import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const damageReportSchema = new mongoose.Schema({
    booking: { type: ObjectId, ref: 'Booking', required: true, index: true },
    car: { type: ObjectId, ref: 'Car', required: true },
    reportedBy: { type: ObjectId, ref: 'User', required: true },
    severity: { type: String, enum: ['minor', 'moderate', 'major'], default: 'minor' },
    locationOnVehicle: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    estimatedRepairCost: { type: Number, default: 0, min: 0 },
    status: { type: String, enum: ['reported', 'under_review', 'approved', 'resolved'], default: 'reported' },
}, { timestamps: true });

export default mongoose.model('DamageReport', damageReportSchema);
