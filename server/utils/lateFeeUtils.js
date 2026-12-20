export const GRACE_PERIOD_MINUTES = 60;
export const HOURLY_LATE_FACTOR = 0.15;

export const calculateLateReturnFee = (pricePerDay, expectedReturn, actualReturn = new Date()) => {
    const rate = Math.max(0, Number(pricePerDay) || 0);
    const expected = new Date(expectedReturn);
    const actual = new Date(actualReturn);
    if (Number.isNaN(expected.getTime()) || Number.isNaN(actual.getTime())) {
        return { valid: false, isLate: false, lateMinutes: 0, lateFee: 0 };
    }

    const diffMinutes = Math.floor((actual.getTime() - expected.getTime()) / (1000 * 60));
    if (diffMinutes <= GRACE_PERIOD_MINUTES) {
        return {
            valid: true,
            isLate: false,
            lateMinutes: Math.max(0, diffMinutes),
            billableHours: 0,
            lateFee: 0,
        };
    }

    const billableMinutes = diffMinutes - GRACE_PERIOD_MINUTES;
    const billableHours = Math.ceil(billableMinutes / 60);
    const fullDays = Math.floor(billableHours / 24);
    const extraHours = billableHours % 24;
    const hourlyFee = Math.round(rate * HOURLY_LATE_FACTOR);
    const lateFee = Math.round(fullDays * rate * 1.25 + Math.min(extraHours * hourlyFee, rate));

    return {
        valid: true,
        isLate: true,
        lateMinutes: diffMinutes,
        billableHours,
        fullLateDays: fullDays,
        lateFee,
    };
};
