export const requestLogger = (req, res, next) => {
    const startedAt = Date.now();
    res.on('finish', () => {
        const durationMs = Date.now() - startedAt;
        const idTag = req.requestId ? `[${req.requestId.slice(0, 8)}] ` : '';
        console.log(`${idTag}${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`);
    });
    next();
};
