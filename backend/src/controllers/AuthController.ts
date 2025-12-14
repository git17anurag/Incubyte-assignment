import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';
import { validationResult } from 'express-validator';

export class AuthController {
  static async register(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { email, password, role } = req.body;
      
      const result = await AuthService.register({ email, password, role });
      
      res.status(201).json({
        message: 'User registered successfully',
        ...result
      });
    } catch (error: any) {
      if (error.message === 'Email already exists') {
        res.status(409).json({ error: error.message });
        return;
      }
      if (error.message === 'Invalid email format' || error.message === 'Password must be at least 6 characters long') {
        res.status(400).json({ error: error.message });
        return;
      }
      
      console.error('Registration error:', error);
      res.status(500).json({ error: 'Registration failed' });
    }
  }

  static async login(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { email, password } = req.body;
      
      const result = await AuthService.login({ email, password });
      
      res.json({
        message: 'Login successful',
        ...result
      });
    } catch (error: any) {
      if (error.message === 'Invalid credentials') {
        res.status(401).json({ error: error.message });
        return;
      }
      
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  }

  static async getProfile(req: Request, res: Response): Promise<void> {
    try {
      // User is attached by auth middleware
      res.json({
        user: req.user
      });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Failed to get profile' });
    }
  }
}