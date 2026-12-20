export const buildCarFilter = (query = {}) => {
    const filter = {};
    if (query.category) filter.category = { $regex: new RegExp(`^${String(query.category).trim()}$`, 'i') };
    if (query.fuel_type) filter.fuel_type = { $regex: new RegExp(`^${String(query.fuel_type).trim()}$`, 'i') };
    if (query.transmission) filter.transmission = { $regex: new RegExp(`^${String(query.transmission).trim()}$`, 'i') };
    if (query.location) filter.location = { $regex: new RegExp(String(query.location).trim(), 'i') };
    if (query.available === 'true') filter.isAvaliable = true;
    if (query.seats) {
        const seats = Number(query.seats);
        if (Number.isFinite(seats) && seats > 0) filter.seating_capacity = { $gte: seats };
    }
    if (query.minPrice || query.maxPrice) {
        filter.pricePerDay = {};
        if (Number.isFinite(Number(query.minPrice))) filter.pricePerDay.$gte = Number(query.minPrice);
        if (Number.isFinite(Number(query.maxPrice))) filter.pricePerDay.$lte = Number(query.maxPrice);
    }
    return filter;
};

export const SORT_MAP = {
    price_asc: { pricePerDay: 1 },
    price_desc: { pricePerDay: -1 },
    rating_desc: { ratingsAverage: -1, ratingsCount: -1 },
    year_desc: { year: -1 },
    newest: { createdAt: -1 },
};

export const resolveCarSort = (sortKey = 'newest') => SORT_MAP[sortKey] || SORT_MAP.newest;

export const matchesCarKeyword = (car, keyword = '') => {
    const kw = String(keyword || '').trim().toLowerCase();
    if (!kw) return true;
    const haystack = [car?.brand, car?.model, car?.category, car?.fuel_type, car?.location, car?.description]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
    return haystack.includes(kw);
};
