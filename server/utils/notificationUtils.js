export const NOTIFICATION_TEMPLATES = {
    booking_created: ({ carName, pickupDate }) => ({
        title: 'Booking Request Submitted',
        message: `Your booking request for ${carName} starting ${pickupDate} has been received.`,
        type: 'booking',
    }),
    booking_confirmed: ({ carName, pickupDate }) => ({
        title: 'Booking Confirmed',
        message: `Great news! ${carName} is confirmed for ${pickupDate}.`,
        type: 'booking',
    }),
    booking_cancelled: ({ carName }) => ({
        title: 'Booking Cancelled',
        message: `Your booking for ${carName} has been cancelled.`,
        type: 'booking',
    }),
    payment_received: ({ amount }) => ({
        title: 'Payment Received',
        message: `We received your payment of ₹${amount}. Your invoice is ready.`,
        type: 'payment',
    }),
    delivery_update: ({ status, carName }) => ({
        title: `Delivery: ${status}`,
        message: `${carName} delivery status is now "${status}".`,
        type: 'delivery',
    }),
    ticket_replied: ({ ticketId }) => ({
        title: 'Support Reply Received',
        message: `Our support team responded to ticket ${ticketId}.`,
        type: 'support',
    }),
};

export const renderNotificationTemplate = (key, context = {}) => {
    const fn = NOTIFICATION_TEMPLATES[key];
    if (!fn) {
        return { title: 'SmartDrive Update', message: 'You have a new notification.', type: 'system' };
    }
    return fn(context);
};
