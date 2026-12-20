import crypto from 'crypto';

export const toSlug = (text = '') =>
    String(text)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');

export const generateBookingReference = (prefix = 'SD') => {
    const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
    return `${prefix}-${stamp}-${rand}`;
};

export const generateReferralCode = (name = 'USER') => {
    const base = String(name).replace(/[^a-zA-Z]/g, '').slice(0, 4).toUpperCase() || 'SD';
    const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
    return `${base}${rand}`;
};

export const generateTicketCode = () => `TKT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
