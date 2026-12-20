export const calculateDaysClient = (pickupDate, returnDate) => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return 0;
    return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
};

export const buildTripSummaryText = ({ carName, days, deliveryOption }) => {
    const dayLabel = days === 1 ? '1 day' : `${days} days`;
    const modeLabel = deliveryOption === 'delivery' ? 'doorstep delivery' : 'hub pickup';
    return `${carName} for ${dayLabel} (${modeLabel})`;
};
