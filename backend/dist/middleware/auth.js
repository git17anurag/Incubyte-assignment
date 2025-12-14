"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminMiddleware = exports.authMiddleware = void 0;
const auth_1 = require("../utils/auth");
const AuthService_1 = require("../services/AuthService");
const authMiddleware = async (req, res, next) => {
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
            const decoded = (0, auth_1.verifyToken)(token);
            // Get user from database
            const user = await AuthService_1.AuthService.getUserById(decoded.id);
            if (!user) {
                res.status(401).json({ error: 'Access denied. User not found.' });
                return;
            }
            // Attach user to request
            req.user = user;
            next();
        }
        catch (error) {
            res.status(401).json({ error: 'Access denied. Invalid token.' });
            return;
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error.' });
        return;
    }
};
exports.authMiddleware = authMiddleware;
const adminMiddleware = async (req, res, next) => {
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
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error.' });
        return;
    }
};
exports.adminMiddleware = adminMiddleware;
//# sourceMappingURL=auth.js.map