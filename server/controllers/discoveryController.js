import Car from '../models/Car.js';
import Review from '../models/Review.js';
import { compareCars } from '../utils/comparisonUtils.js';
import { buildPaginationMeta, normalizePagination } from '../utils/paginationUtils.js';
import { analyzeReviewSentiment, buildRatingBreakdown } from '../utils/reviewUtils.js';
import { buildCarFilter, matchesCarKeyword, resolveCarSort } from '../utils/searchUtils.js';

export const searchCars = async (req, res) => {
    try {
        const filter = buildCarFilter(req.query);
        const sort = resolveCarSort(req.query.sort);
        const { page, limit, skip } = normalizePagination(req.query);
        const keyword = req.query.q || '';

        let cars = await Car.find(filter).sort(sort);
        if (keyword) cars = cars.filter((c) => matchesCarKeyword(c, keyword));
        const total = cars.length;
        const pageItems = cars.slice(skip, skip + limit);

        res.json({
            success: true,
            cars: pageItems,
            pagination: buildPaginationMeta({ total, page, limit }),
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const compareCarSpecs = async (req, res) => {
    try {
        const ids = String(req.query.ids || '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 4);
        if (ids.length === 0) return res.status(400).json({ success: false, message: 'Provide comma-separated car ids' });
        const cars = await Car.find({ _id: { $in: ids } });
        res.json({ success: true, ...compareCars(cars) });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getCarReviewInsights = async (req, res) => {
    try {
        const reviews = await Review.find({ car: req.params.carId });
        const breakdown = buildRatingBreakdown(reviews);
        const sentiments = { positive: 0, neutral: 0, negative: 0 };
        for (const r of reviews) {
            const { sentiment } = analyzeReviewSentiment(r.comment);
            sentiments[sentiment] += 1;
        }
        res.json({ success: true, ...breakdown, sentiments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getAvailableFacets = async (req, res) => {
    try {
        const [categories, fuelTypes, transmissions, locations] = await Promise.all([
            Car.distinct('category'),
            Car.distinct('fuel_type'),
            Car.distinct('transmission'),
            Car.distinct('location'),
        ]);
        res.json({ success: true, categories, fuelTypes, transmissions, locations });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
