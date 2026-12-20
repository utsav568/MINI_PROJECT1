import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const vehicleDocumentSchema = new mongoose.Schema({
    car: { type: ObjectId, ref: 'Car', required: true, index: true },
    docType: { type: String, enum: ['RC', 'Insurance', 'PUC', 'Permit', 'Fitness'], required: true },
    documentNumber: { type: String, required: true, trim: true },
    issuer: { type: String, default: '' },
    expiresAt: { type: Date, required: true },
    fileUrl: { type: String, default: '' },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('VehicleDocument', vehicleDocumentSchema);
