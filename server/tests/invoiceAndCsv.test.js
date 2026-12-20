import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBookingInvoice, generateInvoiceNumber } from '../utils/invoiceUtils.js';
import { bookingsToCsv, escapeCsvCell } from '../utils/csvUtils.js';

test('buildBookingInvoice computes GST split and number format', () => {
    const invNum = generateInvoiceNumber('abcdef123456', '2026-12-01');
    assert.match(invNum, /^SD-INV-20261201-123456$/);

    const inv = buildBookingInvoice({
        booking: { _id: 'abcdef123456', price: 2360, deliveryFee: 0, days: 2 },
        car: { brand: 'BMW', model: 'X5', year: 2024 },
        user: { name: 'Utsav', email: 'u@example.com' },
    });
    assert.equal(inv.charges.preTaxAmount, 2000);
    assert.equal(inv.charges.gstAmount, 360);
});

test('csvUtils escapes quotes and commas safely', () => {
    assert.equal(escapeCsvCell('a,"b"'), '"a,""b"""');
    const csv = bookingsToCsv([{ _id: '1', customerName: 'Test, User', price: 1000 }]);
    assert.ok(csv.includes('"Test, User"'));
});
