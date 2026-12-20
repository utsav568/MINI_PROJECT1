import test from 'node:test';
import assert from 'node:assert/strict';
import { compareCars } from '../utils/comparisonUtils.js';
import { analyzeReviewSentiment, buildRatingBreakdown } from '../utils/reviewUtils.js';
import { estimateDeliveryEta } from '../utils/etaUtils.js';
import { calculateFleetUtilizationPct, expandBlockedDates, findNextAvailableDate } from '../utils/availabilityUtils.js';
import { renderNotificationTemplate } from '../utils/notificationUtils.js';
import { generateBookingReference, generateReferralCode, toSlug } from '../utils/slugUtils.js';

test('compareCars identifies cheapest and highest rated', () => {
    const res = compareCars([
        { _id: '1', brand: 'Swift', model: 'VXi', pricePerDay: 1200, ratingsAverage: 4.2, seating_capacity: 5, year: 2023 },
        { _id: '2', brand: 'BMW', model: '5 Series', pricePerDay: 8500, ratingsAverage: 4.9, seating_capacity: 5, year: 2025 },
    ]);
    assert.equal(res.cheapest, 'Swift VXi');
    assert.equal(res.highestRated, 'BMW 5 Series');
});

test('reviewUtils computes histogram and sentiment', () => {
    const bd = buildRatingBreakdown([{ rating: 5 }, { rating: 4 }, { rating: 5 }]);
    assert.equal(bd.totalReviews, 3);
    assert.equal(bd.histogram[5], 2);
    assert.equal(analyzeReviewSentiment('Great smooth and clean car').sentiment, 'positive');
    assert.equal(analyzeReviewSentiment('Late and dirty interior').sentiment, 'negative');
});

test('eta, availability, notification, and slug helpers work cleanly', () => {
    const eta = estimateDeliveryEta(10, 'heavy');
    assert.ok(eta.etaMinutes > 30);

    const blocked = expandBlockedDates([{ status: 'confirmed', pickupDate: '2026-12-01', returnDate: '2026-12-02' }]);
    assert.deepEqual(blocked, ['2026-12-01', '2026-12-02']);
    assert.equal(findNextAvailableDate([{ status: 'confirmed', pickupDate: '2026-12-01', returnDate: '2026-12-02' }], '2026-12-01'), '2026-12-03');
    assert.equal(calculateFleetUtilizationPct(10, 4), 40);

    const tpl = renderNotificationTemplate('payment_received', { amount: 1500 });
    assert.equal(tpl.type, 'payment');
    assert.equal(toSlug('BMW X5 2025!'), 'bmw-x5-2025');
    assert.match(generateBookingReference(), /^SD-\d{6}-[0-9A-F]{6}$/);
    assert.ok(generateReferralCode('Utsav').startsWith('UTSA'));
});
