const POSITIVE_WORDS = ['great', 'clean', 'smooth', 'comfortable', 'excellent', 'amazing', 'awesome', 'reliable', 'friendly', 'fast', 'love', 'perfect'];
const NEGATIVE_WORDS = ['dirty', 'late', 'bad', 'rude', 'broken', 'poor', 'worst', 'delay', 'damaged', 'smell', 'noisy', 'terrible'];

export const buildRatingBreakdown = (reviews = []) => {
    const histogram = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    for (const r of reviews) {
        const star = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 0)));
        histogram[star] += 1;
        sum += Number(r.rating) || 0;
    }
    const total = reviews.length;
    return {
        totalReviews: total,
        averageRating: total > 0 ? Number((sum / total).toFixed(2)) : 0,
        histogram,
    };
};

export const analyzeReviewSentiment = (comment = '') => {
    const words = String(comment || '').toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
    let score = 0;
    for (const w of words) {
        if (POSITIVE_WORDS.includes(w)) score += 1;
        if (NEGATIVE_WORDS.includes(w)) score -= 1;
    }
    const sentiment = score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral';
    return { sentiment, score };
};
