export const computeCarValueScore = (car) => {
    const price = Math.max(500, Number(car?.pricePerDay || 2000));
    const rating = Math.max(1, Math.min(5, Number(car?.ratingsAverage || 4.0)));
    const seats = Math.max(2, Number(car?.seating_capacity || 4));
    const year = Number(car?.year || 2020);
    const ageBonus = Math.max(0, 10 - (new Date().getUTCFullYear() - year));
    return Number(((rating * 18 + seats * 4 + ageBonus * 2) / (price / 1000)).toFixed(2));
};

export const compareCars = (cars = []) => {
    if (!Array.isArray(cars) || cars.length === 0) {
        return { count: 0, bestValue: null, cheapest: null, highestRated: null, comparison: [] };
    }
    const enriched = cars.map((car) => ({
        id: String(car._id || ''),
        name: `${car.brand || ''} ${car.model || ''}`.trim(),
        year: car.year,
        category: car.category,
        pricePerDay: car.pricePerDay,
        seating_capacity: car.seating_capacity,
        fuel_type: car.fuel_type,
        transmission: car.transmission,
        ratingsAverage: car.ratingsAverage || 0,
        location: car.location,
        valueScore: computeCarValueScore(car),
    }));
    const cheapest = [...enriched].sort((a, b) => a.pricePerDay - b.pricePerDay)[0];
    const highestRated = [...enriched].sort((a, b) => b.ratingsAverage - a.ratingsAverage)[0];
    const bestValue = [...enriched].sort((a, b) => b.valueScore - a.valueScore)[0];
    return {
        count: enriched.length,
        bestValue: bestValue?.name || null,
        cheapest: cheapest?.name || null,
        highestRated: highestRated?.name || null,
        comparison: enriched,
    };
};
