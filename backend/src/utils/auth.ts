import bcrypt from 'bcryptjs';
const jwt = require('jsonwebtoken');
import { User } from '../types';

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (user: Omit<User, 'password'>): string => {
  const secret = process.env.JWT_SECRET || 'fallback-secret-key-for-development';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  
  const payload = { 
    id: user.id, 
    email: user.email, 
    role: user.role 
  };
  
  return jwt.sign(payload, secret, { expiresIn: expiresIn });
};

export const verifyToken = (token: string): any => {
  const secret = process.env.JWT_SECRET || 'fallback-secret-key-for-development';
  return jwt.verify(token, secret);
};