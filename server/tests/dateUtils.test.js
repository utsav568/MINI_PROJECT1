import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateRentalDays, countWeekendDays, doRangesOverlap, toISODateString } from '../utils/dateUtils.js';

test('calculateRentalDays computes inclusive day count', () => {
    assert.equal(calculateRentalDays('2026-12-01', '2026-12-04'), 3);
    assert.equal(calculateRentalDays('2026-12-04', '2026-12-01'), 0);
});

test('doRangesOverlap detects conflicting booking windows', () => {
    assert.equal(doRangesOverlap('2026-12-01', '2026-12-05', '2026-12-03', '2026-12-07'), true);
    assert.equal(doRangesOverlap('2026-12-01', '2026-12-03', '2026-12-04', '2026-12-06'), false);
});

test('countWeekendDays counts Saturday and Sunday accurately', () => {
    // 2026-12-05 is Saturday, 2026-12-06 is Sunday
    assert.equal(countWeekendDays('2026-12-05', '2026-12-07'), 2);
    assert.equal(toISODateString('2026-12-05T10:00:00Z'), '2026-12-05');
});
