"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SweetController = void 0;
const Sweet_1 = require("../models/Sweet");
const express_validator_1 = require("express-validator");
class SweetController {
    static async create(req, res) {
        try {
            // Check for validation errors
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }
            const { name, category, price, quantity, description } = req.body;
            // Handle image upload
            let imageUrl;
            if (req.file) {
                imageUrl = `/uploads/${req.file.filename}`;
            }
            const sweet = await Sweet_1.Sweet.create({ name, category, price, quantity, description, imageUrl });
            res.status(201).json({
                message: 'Sweet created successfully',
                sweet
            });
        }
        catch (error) {
            if (error.message === 'Price must be positive' || error.message === 'Quantity must be non-negative') {
                res.status(400).json({ error: error.message });
                return;
            }
            console.error('Create sweet error:', error);
            res.status(500).json({ error: 'Failed to create sweet' });
        }
    }
    static async getAll(req, res) {
        try {
            const sweets = await Sweet_1.Sweet.findAll();
            res.json({ sweets });
        }
        catch (error) {
            console.error('Get all sweets error:', error);
            res.status(500).json({ error: 'Failed to get sweets' });
        }
    }
    static async getById(req, res) {
        try {
            const { id } = req.params;
            const sweet = await Sweet_1.Sweet.findById(id);
            if (!sweet) {
                res.status(404).json({ error: 'Sweet not found' });
                return;
            }
            res.json({ sweet });
        }
        catch (error) {
            console.error('Get sweet by id error:', error);
            res.status(500).json({ error: 'Failed to get sweet' });
        }
    }
    static async update(req, res) {
        try {
            // Check for validation errors
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }
            const { id } = req.params;
            const updateData = req.body;
            // Handle image upload for updates
            if (req.file) {
                updateData.imageUrl = `/uploads/${req.file.filename}`;
            }
            const sweet = await Sweet_1.Sweet.update(id, updateData);
            if (!sweet) {
                res.status(404).json({ error: 'Sweet not found' });
                return;
            }
            res.json({
                message: 'Sweet updated successfully',
                sweet
            });
        }
        catch (error) {
            console.error('Update sweet error:', error);
            res.status(500).json({ error: 'Failed to update sweet' });
        }
    }
    static async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await Sweet_1.Sweet.delete(id);
            if (!deleted) {
                res.status(404).json({ error: 'Sweet not found' });
                return;
            }
            res.json({ message: 'Sweet deleted successfully' });
        }
        catch (error) {
            console.error('Delete sweet error:', error);
            res.status(500).json({ error: 'Failed to delete sweet' });
        }
    }
    static async search(req, res) {
        try {
            const { name, category, minPrice, maxPrice } = req.query;
            const searchQuery = {};
            if (name)
                searchQuery.name = name;
            if (category)
                searchQuery.category = category;
            if (minPrice)
                searchQuery.minPrice = parseFloat(minPrice);
            if (maxPrice)
                searchQuery.maxPrice = parseFloat(maxPrice);
            const sweets = await Sweet_1.Sweet.search(searchQuery);
            res.json({ sweets });
        }
        catch (error) {
            console.error('Search sweets error:', error);
            res.status(500).json({ error: 'Failed to search sweets' });
        }
    }
    static async purchase(req, res) {
        try {
            // Check for validation errors
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }
            const { id } = req.params;
            const { quantity } = req.body;
            const success = await Sweet_1.Sweet.purchase(id, quantity);
            if (!success) {
                res.status(400).json({ error: 'Purchase failed. Sweet not found or insufficient quantity.' });
                return;
            }
            res.json({ message: 'Purchase successful' });
        }
        catch (error) {
            console.error('Purchase sweet error:', error);
            res.status(500).json({ error: 'Failed to purchase sweet' });
        }
    }
    static async restock(req, res) {
        try {
            // Check for validation errors
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }
            const { id } = req.params;
            const { quantity } = req.body;
            const success = await Sweet_1.Sweet.restock(id, quantity);
            if (!success) {
                res.status(404).json({ error: 'Sweet not found' });
                return;
            }
            res.json({ message: 'Restock successful' });
        }
        catch (error) {
            console.error('Restock sweet error:', error);
            res.status(500).json({ error: 'Failed to restock sweet' });
        }
    }
}
exports.SweetController = SweetController;
//# sourceMappingURL=SweetController.js.map