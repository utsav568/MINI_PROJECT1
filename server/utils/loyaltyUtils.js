export const LOYALTY_TIERS = [
    { name: 'Bronze', minPoints: 0, discountPercent: 0 },
    { name: 'Silver', minPoints: 500, discountPercent: 3 },
    { name: 'Gold', minPoints: 1500, discountPercent: 6 },
    { name: 'Platinum', minPoints: 3500, discountPercent: 10 },
];

export const POINTS_PER_100_RUPEES = 5;
export const RUPEES_PER_POINT = 0.5;

export const calculatePointsEarned = (bookingAmount) => {
    const amount = Math.max(0, Number(bookingAmount) || 0);
    return Math.floor((amount / 100) * POINTS_PER_100_RUPEES);
};

export const getLoyaltyTier = (totalPoints = 0) => {
    const pts = Math.max(0, Number(totalPoints) || 0);
    let current = LOYALTY_TIERS[0];
    let next = null;
    for (let i = 0; i < LOYALTY_TIERS.length; i += 1) {
        if (pts >= LOYALTY_TIERS[i].minPoints) {
            current = LOYALTY_TIERS[i];
            next = LOYALTY_TIERS[i + 1] || null;
        }
    }
    return {
        tier: current.name,
        points: pts,
        discountPercent: current.discountPercent,
        nextTier: next ? next.name : null,
        pointsToNextTier: next ? Math.max(0, next.minPoints - pts) : 0,
    };
};

export const calculateRedemptionValue = (pointsToRedeem, maxOrderAmount) => {
    const pts = Math.max(0, Math.floor(Number(pointsToRedeem) || 0));
    const maxAllowedDiscount = Math.round(Math.max(0, Number(maxOrderAmount) || 0) * 0.25);
    const rawValue = Math.round(pts * RUPEES_PER_POINT);
    const discountApplied = Math.min(rawValue, maxAllowedDiscount);
    const pointsUsed = Math.ceil(discountApplied / RUPEES_PER_POINT);
    return {
        pointsRequested: pts,
        pointsUsed,
        discountApplied,
        maxAllowedDiscount,
    };
};
