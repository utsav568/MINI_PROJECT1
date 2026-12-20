import express from 'express';
import { addToWishlist, getMyWishlist, removeFromWishlist } from '../controllers/wishlistController.js';
import { protect } from '../middleware/auth.js';
import { validateObjectIdParam } from '../middleware/validateObjectId.js';

const wishlistRouter = express.Router();

wishlistRouter.get('/', protect, getMyWishlist);
wishlistRouter.post('/', protect, addToWishlist);
wishlistRouter.delete('/:carId', protect, validateObjectIdParam('carId'), removeFromWishlist);

export default wishlistRouter;
