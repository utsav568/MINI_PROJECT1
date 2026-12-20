export const INSURANCE_PLANS = {
    none: {
        id: 'none',
        name: 'No Extra Coverage',
        dailyRate: 0,
        deductible: 25000,
        covers: ['Mandatory third-party liability only'],
    },
    basic: {
        id: 'basic',
        name: 'Basic Shield',
        dailyRate: 199,
        deductible: 10000,
        covers: ['Third-party liability', 'Minor dent & scratch waiver', '24x7 roadside help'],
    },
    standard: {
        id: 'standard',
        name: 'Standard Protect',
        dailyRate: 399,
        deductible: 3000,
        covers: ['Collision damage waiver', 'Tyre & windshield cover', '24x7 roadside help'],
    },
    premium: {
        id: 'premium',
        name: 'Zero-Deductible Max',
        dailyRate: 649,
        deductible: 0,
        covers: ['Full collision waiver', 'Zero deductible', 'Personal accident cover', 'Replacement vehicle'],
    },
};

export const getInsurancePlan = (planId = 'none') => {
    const key = String(planId || 'none').trim().toLowerCase();
    return INSURANCE_PLANS[key] || null;
};

export const calculateInsuranceCost = (planId, days = 1) => {
    const plan = getInsurancePlan(planId);
    if (!plan) return { valid: false, totalCost: 0, plan: null };
    const safeDays = Math.max(1, Number(days) || 1);
    return {
        valid: true,
        plan,
        days: safeDays,
        totalCost: plan.dailyRate * safeDays,
    };
};

export const listInsurancePlans = () => Object.values(INSURANCE_PLANS);
