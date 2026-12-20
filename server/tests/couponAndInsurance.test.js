import test from 'node:test';
import assert from 'node:assert/strict';
import { BUILTIN_COUPONS, validateCoupon } from '../utils/couponUtils.js';
import { calculateInsuranceCost, listInsurancePlans } from '../utils/insuranceUtils.js';

test('validateCoupon applies percentage cap and min order guard', () => {
    const welcome = BUILTIN_COUPONS.find((c) => c.code === 'WELCOME10');
    const ok = validateCoupon(welcome, 5000);
    assert.equal(ok.valid, true);
    assert.equal(ok.discountAmount, 500);

    const tooLow = validateCoupon(welcome, 500);
    assert.equal(tooLow.valid, false);
});

test('calculateInsuranceCost multiplies daily rate by days', () => {
    assert.ok(listInsurancePlans().length >= 4);
    const res = calculateInsuranceCost('standard', 3);
    assert.equal(res.valid, true);
    assert.equal(res.totalCost, 399 * 3);
});
