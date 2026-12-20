export const TRAFFIC_MULTIPLIERS = {
    low: 1.0,
    normal: 1.25,
    moderate: 1.5,
    heavy: 1.9,
};

export const estimateDeliveryEta = (distanceKm, trafficLevel = 'normal', basePrepMinutes = 15) => {
    const dist = Math.max(0, Number(distanceKm) || 0);
    const multiplier = TRAFFIC_MULTIPLIERS[String(trafficLevel).toLowerCase()] || TRAFFIC_MULTIPLIERS.normal;
    const avgSpeedKmh = 32;
    const driveMinutes = (dist / avgSpeedKmh) * 60 * multiplier;
    const totalMinutes = Math.round(basePrepMinutes + driveMinutes);
    return {
        distanceKm: Number(dist.toFixed(1)),
        trafficLevel: TRAFFIC_MULTIPLIERS[trafficLevel] ? trafficLevel : 'normal',
        prepMinutes: basePrepMinutes,
        driveMinutes: Math.round(driveMinutes),
        etaMinutes: totalMinutes,
        etaRangeLabel: `${Math.max(10, totalMinutes - 5)}–${totalMinutes + 10} mins`,
    };
};
