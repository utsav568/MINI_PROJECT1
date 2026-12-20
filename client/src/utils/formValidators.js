export const isValidEmailClient = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const isValidPhoneClient = (phone) => /^[0-9]{10,15}$/.test(String(phone || '').replace(/[\s\-()+]/g, ''));

export const getPasswordFeedback = (password = '') => {
    if (!password) return 'Enter a password';
    if (password.length < 6) return 'Use at least 6 characters';
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) return 'Strong password';
    return 'Good, add uppercase & numbers for stronger security';
};
