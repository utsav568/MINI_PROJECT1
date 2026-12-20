export const buildSearchQueryString = (filters = {}) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
        if (value === undefined || value === null || value === '' || value === 'all') continue;
        params.set(key, String(value));
    }
    const qs = params.toString();
    return qs ? `?${qs}` : '';
};

export const parseSearchFilters = (search = '') => {
    const params = new URLSearchParams(search);
    const result = {};
    for (const [k, v] of params.entries()) result[k] = v;
    return result;
};
