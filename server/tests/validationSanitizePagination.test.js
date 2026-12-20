import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluatePasswordStrength, isValidCoordinates, isValidEmail, isValidObjectId } from '../utils/validationUtils.js';
import { escapeHtml, pickAllowedFields, sanitizePlainObject } from '../utils/sanitizeUtils.js';
import { paginateArray } from '../utils/paginationUtils.js';

test('validationUtils validates common formats', () => {
    assert.equal(isValidEmail('test@smartdrive.ai'), true);
    assert.equal(isValidEmail('bad-email'), false);
    assert.equal(isValidObjectId('507f1f77bcf86cd799439011'), true);
    assert.equal(isValidCoordinates(28.61, 77.20), true);
    assert.equal(isValidCoordinates(95, 77.20), false);
    assert.equal(evaluatePasswordStrength('Strong!1').label, 'Strong');
});

test('sanitizeUtils strips dangerous keys and escapes HTML', () => {
    assert.equal(escapeHtml('<script>'), '&lt;script&gt;');
    assert.deepEqual(pickAllowedFields({ a: 1, b: 2 }, ['a']), { a: 1 });
    assert.deepEqual(sanitizePlainObject({ $gt: 1, name: '  ok  ' }), { name: 'ok' });
});

test('paginateArray slices correctly with metadata', () => {
    const res = paginateArray([1, 2, 3, 4, 5], { page: 2, limit: 2 });
    assert.deepEqual(res.data, [3, 4]);
    assert.equal(res.pagination.totalPages, 3);
    assert.equal(res.pagination.hasNextPage, true);
});
