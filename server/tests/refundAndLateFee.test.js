import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCancellationRefund } from '../utils/refundUtils.js';
import { calculateLateReturnFee } from '../utils/lateFeeUtils.js';

test('calculateCancellationRefund honors notice tiers', () => {
    const full = calculateCancellationRefund(4000, '2026-12-10T12:00:00Z', '2026-12-05T12:00:00Z');
    assert.equal(full.refundPercent, 100);
    assert.equal(full.refundAmount, 4000);

    const zero = calculateCancellationRefund(4000, '2026-12-10T12:00:00Z', '2026-12-10T10:00:00Z');
    assert.equal(zero.refundPercent, 0);
});

test('calculateLateReturnFee respects grace period and bills overage', () => {
    const onTime = calculateLateReturnFee(2000, '2026-12-10T12:00:00Z', '2026-12-10T12:45:00Z');
    assert.equal(onTime.isLate, false);
    assert.equal(onTime.lateFee, 0);

    const late = calculateLateReturnFee(2000, '2026-12-10T12:00:00Z', '2026-12-10T16:00:00Z');
    assert.equal(late.isLate, true);
    assert.ok(late.lateFee > 0);
});
