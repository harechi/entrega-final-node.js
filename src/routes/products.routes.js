import { Router } from 'express';
import { ProductController } from '../controllers/product.controller.js';
import { authenticateToken, authorizeAdmin } from '../middlewares/auth.middleware.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(ProductController.getAll));
router.get('/:id', asyncHandler(ProductController.getById));

router.post('/create', authenticateToken, authorizeAdmin, asyncHandler(ProductController.create));
router.put('/:id', authenticateToken, authorizeAdmin, asyncHandler(ProductController.update));
router.patch('/:id', authenticateToken, authorizeAdmin, asyncHandler(ProductController.update));
router.delete('/:id', authenticateToken, authorizeAdmin, asyncHandler(ProductController.delete));

export default router;
