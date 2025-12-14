import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth';
import { AuthService } from '../services/AuthService';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      res.status(401).json({ error: 'Access denied. No token provided.' });
      return;
    }

    // Check token format
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Access denied. Invalid token format.' });
      return;
    }

    // Extract token
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    try {
      // Verify token
      const decoded = verifyToken(token);
      
      // Get user from database
      const user = await AuthService.getUserById(decoded.id);
      
      if (!user) {
        res.status(401).json({ error: 'Access denied. User not found.' });
        return;
      }

      // Attach user to request
      req.user = user;
      next();
    } catch (error) {
      res.status(401).json({ error: 'Access denied. Invalid token.' });
      return;
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
    return;
  }
};

export const adminMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Check if user is authenticated
    if (!req.user) {
      res.status(401).json({ error: 'Access denied. Authentication required.' });
      return;
    }

    // Check if user is admin
    if (req.user.role !== 'admin') {
      res.status(403).json({ error: 'Access denied. Admin privileges required.' });
      return;
    }

    next();
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
    return;
  }
};