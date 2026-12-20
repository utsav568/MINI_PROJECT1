export const FUEL_EFFICIENCY_KM_PER_UNIT = {
    Petrol: 15,
    Diesel: 19,
    Hybrid: 23,
    Electric: 6.5, // km per kWh
    CNG: 26,
};

export const FUEL_PRICE_PER_UNIT = {
    Petrol: 96,
    Diesel: 89,
    Hybrid: 96,
    Electric: 9,
    CNG: 76,
};

export const CO2_KG_PER_KM = {
    Petrol: 0.165,
    Diesel: 0.145,
    Hybrid: 0.095,
    Electric: 0.02,
    CNG: 0.11,
};

export const estimateTripFuelCost = (distanceKm, fuelType = 'Petrol') => {
    const dist = Math.max(0, Number(distanceKm) || 0);
    const key = FUEL_EFFICIENCY_KM_PER_UNIT[fuelType] ? fuelType : 'Petrol';
    const unitsNeeded = dist / FUEL_EFFICIENCY_KM_PER_UNIT[key];
    const estimatedCost = Math.round(unitsNeeded * FUEL_PRICE_PER_UNIT[key]);
    const estimatedCo2Kg = Number((dist * CO2_KG_PER_KM[key]).toFixed(2));
    const petrolBaselineCo2 = Number((dist * CO2_KG_PER_KM.Petrol).toFixed(2));

    return {
        distanceKm: dist,
        fuelType: key,
        unit: key === 'Electric' ? 'kWh' : key === 'CNG' ? 'kg' : 'L',
        unitsNeeded: Number(unitsNeeded.toFixed(2)),
        estimatedCost,
        estimatedCo2Kg,
        co2SavedVsPetrolKg: Number(Math.max(0, petrolBaselineCo2 - estimatedCo2Kg).toFixed(2)),
    };
};
