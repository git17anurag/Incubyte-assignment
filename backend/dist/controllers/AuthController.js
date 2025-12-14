"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const AuthService_1 = require("../services/AuthService");
const express_validator_1 = require("express-validator");
class AuthController {
    static async register(req, res) {
        try {
            // Check for validation errors
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }
            const { email, password, role } = req.body;
            const result = await AuthService_1.AuthService.register({ email, password, role });
            res.status(201).json({
                message: 'User registered successfully',
                ...result
            });
        }
        catch (error) {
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
    static async login(req, res) {
        try {
            // Check for validation errors
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }
            const { email, password } = req.body;
            const result = await AuthService_1.AuthService.login({ email, password });
            res.json({
                message: 'Login successful',
                ...result
            });
        }
        catch (error) {
            if (error.message === 'Invalid credentials') {
                res.status(401).json({ error: error.message });
                return;
            }
            console.error('Login error:', error);
            res.status(500).json({ error: 'Login failed' });
        }
    }
    static async getProfile(req, res) {
        try {
            // User is attached by auth middleware
            res.json({
                user: req.user
            });
        }
        catch (error) {
            console.error('Get profile error:', error);
            res.status(500).json({ error: 'Failed to get profile' });
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map