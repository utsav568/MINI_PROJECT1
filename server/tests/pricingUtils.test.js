import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBookingBreakdown, estimateDailyBudgetRange, getLongRentalDiscountRate } from '../utils/pricingUtils.js';

test('getLongRentalDiscountRate applies correct tier', () => {
    assert.equal(getLongRentalDiscountRate(1), 0);
    assert.equal(getLongRentalDiscountRate(3), 0.05);
    assert.equal(getLongRentalDiscountRate(7), 0.12);
    assert.equal(getLongRentalDiscountRate(14), 0.20);
});

test('calculateBookingBreakdown calculates GST, surge, and discount', () => {
    const quote = calculateBookingBreakdown({
        pricePerDay: 2000,
        pickupDate: '2026-12-01',
        returnDate: '2026-12-04',
        deliveryFee: 200,
        insuranceFee: 300,
        couponDiscount: 100,
    });
    assert.equal(quote.days, 3);
    assert.equal(quote.baseAmount, 6000);
    assert.ok(quote.taxAmount > 0);
    assert.ok(quote.grandTotal > quote.taxableAmount);
});

test('estimateDailyBudgetRange returns ordered range', () => {
    const r = estimateDailyBudgetRange(1000, 2);
    assert.ok(r.minEstimate < r.standardEstimate && r.standardEstimate < r.maxEstimate);
});
