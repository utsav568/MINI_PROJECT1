import { MS_PER_DAY, parseDateSafe, toISODateString } from './dateUtils.js';

export const expandBlockedDates = (bookings = []) => {
    const blocked = new Set();
    for (const b of bookings) {
        if (b.status === 'cancelled' || b.status === 'rejected') continue;
        const start = parseDateSafe(b.pickupDate);
        const end = parseDateSafe(b.returnDate);
        if (!start || !end || end <= start) continue;
        let cur = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate()));
        const last = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate()));
        while (cur <= last) {
            blocked.add(toISODateString(cur));
            cur = new Date(cur.getTime() + MS_PER_DAY);
        }
    }
    return [...blocked].sort();
};

export const findNextAvailableDate = (bookings = [], fromDate = new Date()) => {
    const blocked = new Set(expandBlockedDates(bookings));
    const start = parseDateSafe(fromDate) || new Date();
    let cur = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate()));
    for (let i = 0; i < 365; i += 1) {
        const key = toISODateString(cur);
        if (!blocked.has(key)) return key;
        cur = new Date(cur.getTime() + MS_PER_DAY);
    }
    return null;
};

export const calculateFleetUtilizationPct = (totalCars, activeBookedCars) => {
    const total = Math.max(0, Number(totalCars) || 0);
    if (total === 0) return 0;
    const active = Math.max(0, Math.min(total, Number(activeBookedCars) || 0));
    return Number(((active / total) * 100).toFixed(1));
};
