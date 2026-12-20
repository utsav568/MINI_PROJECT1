export const escapeHtml = (value) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export const stripControlChars = (value) =>
    String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim();

export const pickAllowedFields = (source = {}, allowedKeys = []) => {
    const result = {};
    for (const key of allowedKeys) {
        if (Object.prototype.hasOwnProperty.call(source, key) && source[key] !== undefined) {
            result[key] = source[key];
        }
    }
    return result;
};

export const sanitizePlainObject = (obj = {}) => {
    const cleaned = {};
    for (const [k, v] of Object.entries(obj || {})) {
        if (k.startsWith('$') || k.includes('.')) continue;
        cleaned[k] = typeof v === 'string' ? stripControlChars(v) : v;
    }
    return cleaned;
};
