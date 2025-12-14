import { User } from '../models/User';
import { generateToken } from '../utils/auth';
import { AuthRequest, RegisterRequest, AuthResponse } from '../types';

export class AuthService {
  static async register(userData: RegisterRequest): Promise<AuthResponse> {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      throw new Error('Invalid email format');
    }

    // Validate password length
    if (userData.password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }

    try {
      // Create user
      const user = await User.create({
        email: userData.email,
        password: userData.password,
        role: userData.role || 'user'
      });

      // Generate token
      const userWithoutPassword = {
        id: user.id,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };

      const token = generateToken(userWithoutPassword);

      return {
        token,
        user: userWithoutPassword
      };
    } catch (error: any) {
      if (error.message === 'Email already exists') {
        throw error;
      }
      throw new Error('Registration failed');
    }
  }

  static async login(credentials: AuthRequest): Promise<AuthResponse> {
    // Find user by email
    const user = await User.findByEmail(credentials.email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Validate password
    const isValidPassword = await user.validatePassword(credentials.password);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const userWithoutPassword = {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };

    const token = generateToken(userWithoutPassword);

    return {
      token,
      user: userWithoutPassword
    };
  }

  static async getUserById(id: string): Promise<{ id: string; email: string; role: 'user' | 'admin'; createdAt: Date; updatedAt: Date; } | null> {
    const user = await User.findById(id);
    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}