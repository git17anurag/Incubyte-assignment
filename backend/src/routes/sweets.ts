import { Router } from 'express';
import { body, param } from 'express-validator';
import { SweetController } from '../controllers/SweetController';
import { authMiddleware, adminMiddleware } from '../middleware/auth';
import { uploadSingle } from '../middleware/upload';

const router = Router();

// Validation rules
const createSweetValidation = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 1, max: 100 })
    .withMessage('Name must be between 1 and 100 characters'),
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isLength({ min: 1, max: 50 })
    .withMessage('Category must be between 1 and 50 characters'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('quantity')
    .isInt({ min: 0 })
    .withMessage('Quantity must be a non-negative integer'),
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters')
];

const updateSweetValidation = [
  body('name')
    .optional()
    .isLength({ min: 1, max: 100 })
    .withMessage('Name must be between 1 and 100 characters'),
  body('category')
    .optional()
    .isLength({ min: 1, max: 50 })
    .withMessage('Category must be between 1 and 50 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('quantity')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Quantity must be a non-negative integer'),
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters')
];

const purchaseValidation = [
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer')
];

const restockValidation = [
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer')
];

const idValidation = [
  param('id')
    .notEmpty()
    .withMessage('Sweet ID is required')
];

// Public routes (with authentication)
router.get('/', authMiddleware, SweetController.getAll);
router.get('/search', authMiddleware, SweetController.search);
router.get('/:id', authMiddleware, idValidation, SweetController.getById);
router.post('/:id/purchase', authMiddleware, idValidation, purchaseValidation, SweetController.purchase);

// Admin only routes
router.post('/', authMiddleware, adminMiddleware, uploadSingle, createSweetValidation, SweetController.create);
router.put('/:id', authMiddleware, adminMiddleware, uploadSingle, idValidation, updateSweetValidation, SweetController.update);
router.delete('/:id', authMiddleware, adminMiddleware, idValidation, SweetController.delete);
router.post('/:id/restock', authMiddleware, adminMiddleware, idValidation, restockValidation, SweetController.restock);

export default router;