import { Request, Response } from 'express';
import { Sweet } from '../models/Sweet';
import { validationResult } from 'express-validator';

export class SweetController {
  static async create(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { name, category, price, quantity, description } = req.body;
      
      // Handle image upload
      let imageUrl: string | undefined;
      if (req.file) {
        imageUrl = `/uploads/${req.file.filename}`;
      }
      
      const sweet = await Sweet.create({ name, category, price, quantity, description, imageUrl });
      
      res.status(201).json({
        message: 'Sweet created successfully',
        sweet
      });
    } catch (error: any) {
      if (error.message === 'Price must be positive' || error.message === 'Quantity must be non-negative') {
        res.status(400).json({ error: error.message });
        return;
      }
      
      console.error('Create sweet error:', error);
      res.status(500).json({ error: 'Failed to create sweet' });
    }
  }

  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const sweets = await Sweet.findAll();
      res.json({ sweets });
    } catch (error) {
      console.error('Get all sweets error:', error);
      res.status(500).json({ error: 'Failed to get sweets' });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const sweet = await Sweet.findById(id);
      
      if (!sweet) {
        res.status(404).json({ error: 'Sweet not found' });
        return;
      }
      
      res.json({ sweet });
    } catch (error) {
      console.error('Get sweet by id error:', error);
      res.status(500).json({ error: 'Failed to get sweet' });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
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
      
      const sweet = await Sweet.update(id, updateData);
      
      if (!sweet) {
        res.status(404).json({ error: 'Sweet not found' });
        return;
      }
      
      res.json({
        message: 'Sweet updated successfully',
        sweet
      });
    } catch (error) {
      console.error('Update sweet error:', error);
      res.status(500).json({ error: 'Failed to update sweet' });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = await Sweet.delete(id);
      
      if (!deleted) {
        res.status(404).json({ error: 'Sweet not found' });
        return;
      }
      
      res.json({ message: 'Sweet deleted successfully' });
    } catch (error) {
      console.error('Delete sweet error:', error);
      res.status(500).json({ error: 'Failed to delete sweet' });
    }
  }

  static async search(req: Request, res: Response): Promise<void> {
    try {
      const { name, category, minPrice, maxPrice } = req.query;
      
      const searchQuery: any = {};
      if (name) searchQuery.name = name as string;
      if (category) searchQuery.category = category as string;
      if (minPrice) searchQuery.minPrice = parseFloat(minPrice as string);
      if (maxPrice) searchQuery.maxPrice = parseFloat(maxPrice as string);
      
      const sweets = await Sweet.search(searchQuery);
      res.json({ sweets });
    } catch (error) {
      console.error('Search sweets error:', error);
      res.status(500).json({ error: 'Failed to search sweets' });
    }
  }

  static async purchase(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { id } = req.params;
      const { quantity } = req.body;
      
      const success = await Sweet.purchase(id, quantity);
      
      if (!success) {
        res.status(400).json({ error: 'Purchase failed. Sweet not found or insufficient quantity.' });
        return;
      }
      
      res.json({ message: 'Purchase successful' });
    } catch (error) {
      console.error('Purchase sweet error:', error);
      res.status(500).json({ error: 'Failed to purchase sweet' });
    }
  }

  static async restock(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { id } = req.params;
      const { quantity } = req.body;
      
      const success = await Sweet.restock(id, quantity);
      
      if (!success) {
        res.status(404).json({ error: 'Sweet not found' });
        return;
      }
      
      res.json({ message: 'Restock successful' });
    } catch (error) {
      console.error('Restock sweet error:', error);
      res.status(500).json({ error: 'Failed to restock sweet' });
    }
  }
}