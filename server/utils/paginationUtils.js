export const normalizePagination = (query = {}, defaults = { page: 1, limit: 12, maxLimit: 100 }) => {
    const rawPage = Number.parseInt(query.page, 10);
    const rawLimit = Number.parseInt(query.limit, 10);
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : defaults.page;
    const limit = Number.isFinite(rawLimit) && rawLimit > 0
        ? Math.min(rawLimit, defaults.maxLimit)
        : defaults.limit;
    return { page, limit, skip: (page - 1) * limit };
};

export const buildPaginationMeta = ({ total, page, limit }) => {
    const safeTotal = Math.max(0, Number(total) || 0);
    const totalPages = Math.max(1, Math.ceil(safeTotal / Math.max(1, limit)));
    return {
        total: safeTotal,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
    };
};

export const paginateArray = (items = [], query = {}) => {
    const { page, limit, skip } = normalizePagination(query);
    const slice = items.slice(skip, skip + limit);
    return {
        data: slice,
        pagination: buildPaginationMeta({ total: items.length, page, limit }),
    };
};
