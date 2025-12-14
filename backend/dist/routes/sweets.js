"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const SweetController_1 = require("../controllers/SweetController");
const auth_1 = require("../middleware/auth");
const upload_1 = require("../middleware/upload");
const router = (0, express_1.Router)();
// Validation rules
const createSweetValidation = [
    (0, express_validator_1.body)('name')
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ min: 1, max: 100 })
        .withMessage('Name must be between 1 and 100 characters'),
    (0, express_validator_1.body)('category')
        .notEmpty()
        .withMessage('Category is required')
        .isLength({ min: 1, max: 50 })
        .withMessage('Category must be between 1 and 50 characters'),
    (0, express_validator_1.body)('price')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    (0, express_validator_1.body)('quantity')
        .isInt({ min: 0 })
        .withMessage('Quantity must be a non-negative integer'),
    (0, express_validator_1.body)('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description must be less than 500 characters')
];
const updateSweetValidation = [
    (0, express_validator_1.body)('name')
        .optional()
        .isLength({ min: 1, max: 100 })
        .withMessage('Name must be between 1 and 100 characters'),
    (0, express_validator_1.body)('category')
        .optional()
        .isLength({ min: 1, max: 50 })
        .withMessage('Category must be between 1 and 50 characters'),
    (0, express_validator_1.body)('price')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    (0, express_validator_1.body)('quantity')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Quantity must be a non-negative integer'),
    (0, express_validator_1.body)('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description must be less than 500 characters')
];
const purchaseValidation = [
    (0, express_validator_1.body)('quantity')
        .isInt({ min: 1 })
        .withMessage('Quantity must be a positive integer')
];
const restockValidation = [
    (0, express_validator_1.body)('quantity')
        .isInt({ min: 1 })
        .withMessage('Quantity must be a positive integer')
];
const idValidation = [
    (0, express_validator_1.param)('id')
        .notEmpty()
        .withMessage('Sweet ID is required')
];
// Public routes (with authentication)
router.get('/', auth_1.authMiddleware, SweetController_1.SweetController.getAll);
router.get('/search', auth_1.authMiddleware, SweetController_1.SweetController.search);
router.get('/:id', auth_1.authMiddleware, idValidation, SweetController_1.SweetController.getById);
router.post('/:id/purchase', auth_1.authMiddleware, idValidation, purchaseValidation, SweetController_1.SweetController.purchase);
// Admin only routes
router.post('/', auth_1.authMiddleware, auth_1.adminMiddleware, upload_1.uploadSingle, createSweetValidation, SweetController_1.SweetController.create);
router.put('/:id', auth_1.authMiddleware, auth_1.adminMiddleware, upload_1.uploadSingle, idValidation, updateSweetValidation, SweetController_1.SweetController.update);
router.delete('/:id', auth_1.authMiddleware, auth_1.adminMiddleware, idValidation, SweetController_1.SweetController.delete);
router.post('/:id/restock', auth_1.authMiddleware, auth_1.adminMiddleware, idValidation, restockValidation, SweetController_1.SweetController.restock);
exports.default = router;
//# sourceMappingURL=sweets.js.map