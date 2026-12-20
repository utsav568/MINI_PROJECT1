import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateTripFuelCost } from '../utils/fuelUtils.js';
import { calculatePointsEarned, calculateRedemptionValue, getLoyaltyTier } from '../utils/loyaltyUtils.js';

test('estimateTripFuelCost calculates EV CO2 savings vs petrol', () => {
    const ev = estimateTripFuelCost(100, 'Electric');
    assert.equal(ev.unit, 'kWh');
    assert.ok(ev.co2SavedVsPetrolKg > 0);
});

test('loyalty helpers compute points, tiers, and capped redemption', () => {
    assert.equal(calculatePointsEarned(2000), 100);
    assert.equal(getLoyaltyTier(1600).tier, 'Gold');
    const redeemed = calculateRedemptionValue(1000, 1000);
    assert.equal(redeemed.discountApplied, 250);
});
