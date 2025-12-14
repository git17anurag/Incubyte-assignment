import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: 'user' | 'admin';
        createdAt: Date;
        updatedAt: Date;
      };
      file?: Express.Multer.File;
    }
  }
}