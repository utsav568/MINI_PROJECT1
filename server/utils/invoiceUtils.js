export const generateInvoiceNumber = (bookingId = '', date = new Date()) => {
    const d = new Date(date);
    const stamp = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
    const suffix = String(bookingId || '000000').slice(-6).toUpperCase();
    return `SD-INV-${stamp}-${suffix}`;
};

export const buildBookingInvoice = ({ booking, car, user, gstRate = 0.18 }) => {
    const subtotal = Math.max(0, Number(booking?.price || 0));
    const deliveryFee = Math.max(0, Number(booking?.deliveryFee || 0));
    const preTax = Math.round((subtotal + deliveryFee) / (1 + gstRate));
    const taxAmount = Math.max(0, subtotal + deliveryFee - preTax);

    return {
        invoiceNumber: generateInvoiceNumber(booking?._id, booking?.createdAt || new Date()),
        issuedAt: new Date().toISOString(),
        vendor: {
            name: 'SmartDrive AI Mobility Pvt. Ltd.',
            gstin: '07AABCS1429B1Z5',
            supportEmail: 'support@smartdrive.ai',
        },
        customer: {
            name: booking?.customerName || user?.name || 'Guest Customer',
            email: user?.email || '',
            phone: booking?.customerPhone || user?.phone || '',
        },
        vehicle: {
            name: car ? `${car.brand} ${car.model} (${car.year})` : 'Rental Vehicle',
            category: car?.category || '',
            location: car?.location || '',
        },
        booking: {
            id: String(booking?._id || ''),
            pickupDate: booking?.pickupDate || null,
            returnDate: booking?.returnDate || null,
            days: booking?.days || 1,
            status: booking?.status || 'pending',
            paymentStatus: booking?.paymentStatus || 'pending',
            paymentMethod: booking?.paymentMethod || 'online',
        },
        charges: {
            baseRentalAmount: subtotal,
            deliveryFee,
            preTaxAmount: preTax,
            gstRate,
            gstAmount: taxAmount,
            totalPaid: subtotal + deliveryFee,
            currency: 'INR',
        },
    };
};
