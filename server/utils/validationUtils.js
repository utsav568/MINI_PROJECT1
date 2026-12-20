export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const isValidObjectId = (id) => /^[a-fA-F0-9]{24}$/.test(String(id || '').trim());

export const isValidCoordinates = (lat, lng) => {
    const nLat = Number(lat);
    const nLng = Number(lng);
    return Number.isFinite(nLat) && Number.isFinite(nLng) && nLat >= -90 && nLat <= 90 && nLng >= -180 && nLng <= 180;
};

export const isValidYear = (year) => {
    const y = Number(year);
    const maxYear = new Date().getUTCFullYear() + 1;
    return Number.isInteger(y) && y >= 1990 && y <= maxYear;
};

export const isValidRating = (rating) => {
    const r = Number(rating);
    return Number.isFinite(r) && r >= 1 && r <= 5;
};

export const evaluatePasswordStrength = (password = '') => {
    const pw = String(password);
    const checks = {
        minLength8: pw.length >= 8,
        hasUpper: /[A-Z]/.test(pw),
        hasLower: /[a-z]/.test(pw),
        hasDigit: /[0-9]/.test(pw),
        hasSymbol: /[^A-Za-z0-9]/.test(pw),
    };
    const score = Object.values(checks).filter(Boolean).length;
    const label = score >= 4 ? 'Strong' : score >= 3 ? 'Moderate' : 'Weak';
    return { score, maxScore: 5, label, checks };
};
