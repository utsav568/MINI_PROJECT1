import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const inspectionReportSchema = new mongoose.Schema({
    booking: { type: ObjectId, ref: 'Booking', required: true, index: true },
    car: { type: ObjectId, ref: 'Car', required: true },
    inspector: { type: ObjectId, ref: 'User', required: true },
    stage: { type: String, enum: ['pre_pickup', 'post_return'], required: true },
    odometerKm: { type: Number, required: true, min: 0 },
    fuelLevelPct: { type: Number, required: true, min: 0, max: 100 },
    exteriorCondition: { type: String, enum: ['excellent', 'good', 'fair', 'damaged'], default: 'good' },
    interiorCondition: { type: String, enum: ['excellent', 'good', 'fair', 'damaged'], default: 'good' },
    notes: { type: String, default: '' },
    photos: { type: [String], default: [] },
}, { timestamps: true });

export default mongoose.model('InspectionReport', inspectionReportSchema);
