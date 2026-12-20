export const normalizeCouponCode = (code) => String(code || '').trim().toUpperCase();

export const validateCoupon = (coupon, orderAmount, now = new Date()) => {
    if (!coupon) {
        return { valid: false, reason: 'Coupon not found', discountAmount: 0 };
    }
    if (coupon.isActive === false) {
        return { valid: false, reason: 'Coupon is inactive', discountAmount: 0 };
    }
    if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < now.getTime()) {
        return { valid: false, reason: 'Coupon has expired', discountAmount: 0 };
    }
    if (coupon.usageLimit > 0 && Number(coupon.usedCount || 0) >= coupon.usageLimit) {
        return { valid: false, reason: 'Coupon usage limit reached', discountAmount: 0 };
    }
    const amount = Math.max(0, Number(orderAmount) || 0);
    if (coupon.minOrderAmount && amount < coupon.minOrderAmount) {
        return {
            valid: false,
            reason: `Minimum booking amount of ₹${coupon.minOrderAmount} required`,
            discountAmount: 0,
        };
    }

    let discount = 0;
    if (coupon.discountType === 'percent') {
        discount = Math.round((amount * Number(coupon.discountValue || 0)) / 100);
        if (coupon.maxDiscount && coupon.maxDiscount > 0) {
            discount = Math.min(discount, coupon.maxDiscount);
        }
    } else {
        discount = Math.round(Number(coupon.discountValue || 0));
    }
    discount = Math.max(0, Math.min(discount, amount));

    return {
        valid: true,
        code: normalizeCouponCode(coupon.code),
        discountAmount: discount,
        finalAmount: amount - discount,
    };
};

export const BUILTIN_COUPONS = [
    { code: 'WELCOME10', discountType: 'percent', discountValue: 10, maxDiscount: 1000, minOrderAmount: 1000, isActive: true },
    { code: 'SMART500', discountType: 'flat', discountValue: 500, minOrderAmount: 2500, isActive: true },
    { code: 'WEEKEND15', discountType: 'percent', discountValue: 15, maxDiscount: 1500, minOrderAmount: 3000, isActive: true },
    { code: 'LONGTRIP20', discountType: 'percent', discountValue: 20, maxDiscount: 3000, minOrderAmount: 8000, isActive: true },
];
