import LocationHub from '../models/LocationHub.js';
import { calculateDistanceKm } from '../utils/geoUtils.js';

export const listHubs = async (req, res) => {
    try {
        const filter = { isActive: true };
        if (req.query.city) filter.city = { $regex: new RegExp(req.query.city, 'i') };
        if (req.query.airport === 'true') filter.isAirportHub = true;
        const hubs = await LocationHub.find(filter).sort({ city: 1, name: 1 });
        res.json({ success: true, count: hubs.length, hubs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const createHub = async (req, res) => {
    try {
        const hub = await LocationHub.create(req.body);
        res.status(201).json({ success: true, hub });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const findNearestHub = async (req, res) => {
    try {
        const { lat, lng } = req.query;
        if (lat === undefined || lng === undefined) {
            return res.status(400).json({ success: false, message: 'lat and lng query params required' });
        }
        const hubs = await LocationHub.find({ isActive: true });
        const ranked = hubs
            .map((h) => ({
                ...h.toObject(),
                distanceKm: calculateDistanceKm(lat, lng, h.coordinates?.lat, h.coordinates?.lng),
            }))
            .filter((h) => h.distanceKm !== null)
            .sort((a, b) => a.distanceKm - b.distanceKm);
        res.json({ success: true, nearest: ranked[0] || null, hubs: ranked.slice(0, 5) });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
