"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const User_1 = require("../models/User");
const auth_1 = require("../utils/auth");
class AuthService {
    static async register(userData) {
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
            const user = await User_1.User.create({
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
            const token = (0, auth_1.generateToken)(userWithoutPassword);
            return {
                token,
                user: userWithoutPassword
            };
        }
        catch (error) {
            if (error.message === 'Email already exists') {
                throw error;
            }
            throw new Error('Registration failed');
        }
    }
    static async login(credentials) {
        // Find user by email
        const user = await User_1.User.findByEmail(credentials.email);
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
        const token = (0, auth_1.generateToken)(userWithoutPassword);
        return {
            token,
            user: userWithoutPassword
        };
    }
    static async getUserById(id) {
        const user = await User_1.User.findById(id);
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
exports.AuthService = AuthService;
//# sourceMappingURL=AuthService.js.map