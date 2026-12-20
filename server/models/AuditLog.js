import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;

const auditLogSchema = new mongoose.Schema({
    actor: { type: ObjectId, ref: 'User', default: null },
    actorEmail: { type: String, default: 'system' },
    action: { type: String, required: true, uppercase: true, trim: true, index: true },
    entityType: { type: String, required: true, trim: true },
    entityId: { type: String, default: '' },
    details: { type: String, default: '' },
    ipAddress: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('AuditLog', auditLogSchema);
