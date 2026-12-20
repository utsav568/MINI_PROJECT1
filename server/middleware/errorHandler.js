export const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`,
        requestId: req.requestId || null,
    });
};

export const errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
    const statusCode = err.statusCode || err.status || 500;
    const message = statusCode >= 500 && process.env.NODE_ENV === 'production'
        ? 'Internal server error'
        : (err.message || 'Internal server error');

    res.status(statusCode).json({
        success: false,
        message,
        requestId: req.requestId || null,
    });
};
