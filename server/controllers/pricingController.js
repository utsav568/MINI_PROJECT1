import { calculateBookingBreakdown } from '../utils/pricingUtils.js';
import { calculateInsuranceCost, listInsurancePlans } from '../utils/insuranceUtils.js';
import { calculateCancellationRefund, REFUND_TIERS } from '../utils/refundUtils.js';
import { calculateLateReturnFee } from '../utils/lateFeeUtils.js';
import { estimateTripFuelCost } from '../utils/fuelUtils.js';
import { estimateDeliveryEta } from '../utils/etaUtils.js';

export const getQuote = (req, res) => {
    const { pricePerDay, pickupDate, returnDate, deliveryFee = 0, insurancePlan = 'none', couponDiscount = 0 } = req.body || {};
    const breakdownPreview = calculateBookingBreakdown({ pricePerDay, pickupDate, returnDate, deliveryFee });
    const insurance = calculateInsuranceCost(insurancePlan, breakdownPreview.days || 1);
    const quote = calculateBookingBreakdown({
        pricePerDay,
        pickupDate,
        returnDate,
        deliveryFee,
        insuranceFee: insurance.totalCost,
        couponDiscount,
    });
    res.json({ success: true, quote, insurancePlan: insurance.plan });
};

export const getInsurancePlans = (req, res) => {
    res.json({ success: true, plans: listInsurancePlans() });
};

export const getRefundEstimate = (req, res) => {
    const { paidAmount, pickupDate, cancelledAt } = req.body || {};
    const result = calculateCancellationRefund(paidAmount, pickupDate, cancelledAt || new Date());
    if (!result.valid) return res.status(400).json({ success: false, message: 'Invalid date inputs' });
    res.json({ success: true, ...result, tiers: REFUND_TIERS });
};

export const getLateFeeEstimate = (req, res) => {
    const { pricePerDay, expectedReturn, actualReturn } = req.body || {};
    const result = calculateLateReturnFee(pricePerDay, expectedReturn, actualReturn || new Date());
    if (!result.valid) return res.status(400).json({ success: false, message: 'Invalid date inputs' });
    res.json({ success: true, ...result });
};

export const getFuelEstimate = (req, res) => {
    const { distanceKm, fuelType } = req.query;
    res.json({ success: true, ...estimateTripFuelCost(distanceKm, fuelType) });
};

export const getDeliveryEta = (req, res) => {
    const { distanceKm, trafficLevel } = req.query;
    res.json({ success: true, ...estimateDeliveryEta(distanceKm, trafficLevel) });
};
