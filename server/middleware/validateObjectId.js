import { isValidObjectId } from '../utils/validationUtils.js';

export const validateObjectIdParam = (paramName = 'id') => (req, res, next) => {
    const value = req.params[paramName];
    if (!isValidObjectId(value)) {
        return res.status(400).json({
            success: false,
            message: `Invalid ${paramName} format`,
        });
    }
    return next();
};
