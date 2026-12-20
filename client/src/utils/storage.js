export const safeGetStorage = (key, fallback = null) => {
    try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
};

export const safeSetStorage = (key, value) => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
};

export const safeRemoveStorage = (key) => {
    try {
        window.localStorage.removeItem(key);
    } catch {
        // ignore storage errors
    }
};
