export const formatRating = (value) => Number(value || 0).toFixed(1);

export const getStarArray = (rating = 0) => {
    const clamped = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    return Array.from({ length: 5 }, (_, idx) => idx < clamped);
};

export const getRatingLabel = (rating = 0) => {
    const r = Number(rating) || 0;
    if (r >= 4.7) return 'Exceptional';
    if (r >= 4.2) return 'Excellent';
    if (r >= 3.5) return 'Good';
    if (r >= 2.5) return 'Fair';
    return 'Needs Improvement';
};
