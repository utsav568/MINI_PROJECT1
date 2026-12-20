export const REFUND_TIERS = [
    { minHoursBeforePickup: 72, refundPercent: 100, label: 'Full refund (72+ hrs before pickup)' },
    { minHoursBeforePickup: 24, refundPercent: 75, label: '75% refund (24–72 hrs before pickup)' },
    { minHoursBeforePickup: 6, refundPercent: 50, label: '50% refund (6–24 hrs before pickup)' },
    { minHoursBeforePickup: 0, refundPercent: 0, label: 'Non-refundable (under 6 hrs before pickup)' },
];

export const calculateCancellationRefund = (paidAmount, pickupDate, cancelledAt = new Date()) => {
    const amount = Math.max(0, Number(paidAmount) || 0);
    const pickup = new Date(pickupDate);
    const cancel = new Date(cancelledAt);
    if (Number.isNaN(pickup.getTime()) || Number.isNaN(cancel.getTime())) {
        return { valid: false, refundAmount: 0, cancellationFee: amount, refundPercent: 0 };
    }
    const hoursBefore = (pickup.getTime() - cancel.getTime()) / (1000 * 60 * 60);
    const matchedTier =
        REFUND_TIERS.find((t) => hoursBefore >= t.minHoursBeforePickup) ||
        REFUND_TIERS[REFUND_TIERS.length - 1];

    const refundAmount = Math.round((amount * matchedTier.refundPercent) / 100);
    return {
        valid: true,
        hoursBeforePickup: Number(Math.max(0, hoursBefore).toFixed(1)),
        refundPercent: matchedTier.refundPercent,
        refundAmount,
        cancellationFee: Math.max(0, amount - refundAmount),
        policyApplied: matchedTier.label,
    };
};
