import { calculateRentalDays, countWeekendDays } from './dateUtils.js';

export const DEFAULT_GST_RATE = 0.18;
export const WEEKEND_SURGE_RATE = 0.15;

export const getLongRentalDiscountRate = (days) => {
    if (days >= 14) return 0.20;
    if (days >= 7) return 0.12;
    if (days >= 3) return 0.05;
    return 0;
};

export const calculateBookingBreakdown = ({
    pricePerDay,
    pickupDate,
    returnDate,
    deliveryFee = 0,
    insuranceFee = 0,
    couponDiscount = 0,
    includeGst = true,
    gstRate = DEFAULT_GST_RATE,
}) => {
    const rate = Math.max(0, Number(pricePerDay) || 0);
    const days = calculateRentalDays(pickupDate, returnDate);
    const weekendDays = countWeekendDays(pickupDate, returnDate);
    const baseAmount = Math.round(rate * days);
    const weekendSurcharge = Math.round(rate * WEEKEND_SURGE_RATE * weekendDays);
    const discountRate = getLongRentalDiscountRate(days);
    const longRentalDiscount = Math.round((baseAmount + weekendSurcharge) * discountRate);
    const subtotalBeforeCoupon = Math.max(0, baseAmount + weekendSurcharge - longRentalDiscount);
    const safeDelivery = Math.max(0, Math.round(Number(deliveryFee) || 0));
    const safeInsurance = Math.max(0, Math.round(Number(insuranceFee) || 0));
    const safeCoupon = Math.max(0, Math.min(subtotalBeforeCoupon, Math.round(Number(couponDiscount) || 0)));
    const taxableAmount = subtotalBeforeCoupon - safeCoupon + safeDelivery + safeInsurance;
    const taxAmount = includeGst ? Math.round(taxableAmount * gstRate) : 0;
    const grandTotal = taxableAmount + taxAmount;

    return {
        days,
        weekendDays,
        pricePerDay: rate,
        baseAmount,
        weekendSurcharge,
        longRentalDiscountRate: discountRate,
        longRentalDiscount,
        deliveryFee: safeDelivery,
        insuranceFee: safeInsurance,
        couponDiscount: safeCoupon,
        taxableAmount,
        taxRate: includeGst ? gstRate : 0,
        taxAmount,
        grandTotal,
    };
};

export const estimateDailyBudgetRange = (pricePerDay, days = 1) => {
    const base = Math.max(0, Number(pricePerDay) || 0) * Math.max(1, Number(days) || 1);
    return {
        minEstimate: Math.round(base * 0.9),
        standardEstimate: Math.round(base),
        maxEstimate: Math.round(base * 1.35),
    };
};
