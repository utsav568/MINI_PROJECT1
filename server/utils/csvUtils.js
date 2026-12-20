export const escapeCsvCell = (value) => {
    if (value === null || value === undefined) return '';
    const str = String(value);
    if (/[",\n\r]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
};

export const rowsToCsv = (headers, rows) => {
    const headerLine = headers.map(escapeCsvCell).join(',');
    const bodyLines = rows.map((row) => row.map(escapeCsvCell).join(','));
    return [headerLine, ...bodyLines].join('\n');
};

export const bookingsToCsv = (bookings = []) => {
    const headers = ['Booking ID', 'Customer', 'Status', 'Payment Status', 'Days', 'Price', 'Delivery Option', 'Delivery Fee', 'Pickup Date', 'Return Date'];
    const rows = bookings.map((b) => [
        b._id || '',
        b.customerName || '',
        b.status || '',
        b.paymentStatus || '',
        b.days || 1,
        b.price || 0,
        b.deliveryOption || 'pickup',
        b.deliveryFee || 0,
        b.pickupDate ? new Date(b.pickupDate).toISOString().slice(0, 10) : '',
        b.returnDate ? new Date(b.returnDate).toISOString().slice(0, 10) : '',
    ]);
    return rowsToCsv(headers, rows);
};

export const carsToCsv = (cars = []) => {
    const headers = ['Car ID', 'Brand', 'Model', 'Year', 'Category', 'Fuel', 'Transmission', 'Seats', 'Price/Day', 'Location', 'Available'];
    const rows = cars.map((c) => [
        c._id || '',
        c.brand || '',
        c.model || '',
        c.year || '',
        c.category || '',
        c.fuel_type || '',
        c.transmission || '',
        c.seating_capacity || '',
        c.pricePerDay || 0,
        c.location || '',
        c.isAvaliable ? 'Yes' : 'No',
    ]);
    return rowsToCsv(headers, rows);
};
