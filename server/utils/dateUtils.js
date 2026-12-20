export const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const parseDateSafe = (value) => {
    const d = value instanceof Date ? value : new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
};

export const calculateRentalDays = (pickupDate, returnDate) => {
    const start = parseDateSafe(pickupDate);
    const end = parseDateSafe(returnDate);
    if (!start || !end) return 0;
    const diff = end.getTime() - start.getTime();
    if (diff <= 0) return 0;
    return Math.max(1, Math.ceil(diff / MS_PER_DAY));
};

export const doRangesOverlap = (startA, endA, startB, endB) => {
    const a1 = parseDateSafe(startA);
    const a2 = parseDateSafe(endA);
    const b1 = parseDateSafe(startB);
    const b2 = parseDateSafe(endB);
    if (!a1 || !a2 || !b1 || !b2) return false;
    return a1.getTime() < b2.getTime() && b1.getTime() < a2.getTime();
};

export const countWeekendDays = (pickupDate, returnDate) => {
    const start = parseDateSafe(pickupDate);
    const days = calculateRentalDays(pickupDate, returnDate);
    if (!start || days === 0) return 0;
    let weekendDays = 0;
    for (let i = 0; i < days; i += 1) {
        const cur = new Date(start.getTime() + i * MS_PER_DAY);
        const dow = cur.getUTCDay();
        if (dow === 0 || dow === 6) weekendDays += 1;
    }
    return weekendDays;
};

export const isFutureDate = (value, referenceDate = new Date()) => {
    const d = parseDateSafe(value);
    const ref = parseDateSafe(referenceDate);
    if (!d || !ref) return false;
    return d.getTime() >= ref.getTime();
};

export const toISODateString = (value) => {
    const d = parseDateSafe(value);
    return d ? d.toISOString().slice(0, 10) : '';
};
