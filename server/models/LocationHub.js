import mongoose from 'mongoose';

const locationHubSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true, trim: true },
    city: { type: String, required: true, trim: true, index: true },
    address: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    openHours: { type: String, default: '06:00 - 23:00' },
    coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
    },
    isAirportHub: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('LocationHub', locationHubSchema);
