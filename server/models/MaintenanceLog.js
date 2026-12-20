import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const maintenanceLogSchema = new mongoose.Schema({
    car: { type: ObjectId, ref: 'Car', required: true, index: true },
    serviceType: { type: String, enum: ['Oil Change', 'Tyres', 'Brakes', 'Battery', 'Detailing', 'Inspection', 'Repair'], required: true },
    description: { type: String, default: '' },
    cost: { type: Number, default: 0, min: 0 },
    odometerKm: { type: Number, default: 0, min: 0 },
    serviceDate: { type: Date, default: Date.now },
    nextServiceDate: { type: Date, default: null },
    status: { type: String, enum: ['scheduled', 'in_progress', 'completed'], default: 'scheduled' },
}, { timestamps: true });

export default mongoose.model('MaintenanceLog', maintenanceLogSchema);
