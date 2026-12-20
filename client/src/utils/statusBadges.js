export const BOOKING_STATUS_STYLES = {
    pending: { label: 'Pending', bg: 'bg-amber-100', text: 'text-amber-700' },
    confirmed: { label: 'Confirmed', bg: 'bg-emerald-100', text: 'text-emerald-700' },
    completed: { label: 'Completed', bg: 'bg-blue-100', text: 'text-blue-700' },
    cancelled: { label: 'Cancelled', bg: 'bg-slate-100', text: 'text-slate-600' },
    rejected: { label: 'Rejected', bg: 'bg-rose-100', text: 'text-rose-700' },
};

export const PAYMENT_STATUS_STYLES = {
    pending: { label: 'Payment Due', bg: 'bg-amber-100', text: 'text-amber-700' },
    paid: { label: 'Paid', bg: 'bg-emerald-100', text: 'text-emerald-700' },
    refunded: { label: 'Refunded', bg: 'bg-indigo-100', text: 'text-indigo-700' },
};

export const getBookingBadge = (status = 'pending') =>
    BOOKING_STATUS_STYLES[String(status).toLowerCase()] || BOOKING_STATUS_STYLES.pending;

export const getPaymentBadge = (status = 'pending') =>
    PAYMENT_STATUS_STYLES[String(status).toLowerCase()] || PAYMENT_STATUS_STYLES.pending;
