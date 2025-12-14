"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const auth_1 = require("../utils/auth");
const uuid_1 = require("uuid");
const database_1 = require("../database/database");
class User {
    constructor(userData) {
        this.id = userData.id;
        this.email = userData.email;
        this.password = userData.password;
        this.role = userData.role;
        this.createdAt = userData.createdAt;
        this.updatedAt = userData.updatedAt;
    }
    static async create(userData) {
        // Check if email already exists
        const existingUser = await User.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('Email already exists');
        }
        // Hash password
        const hashedPassword = await (0, auth_1.hashPassword)(userData.password);
        // Create user data
        const id = (0, uuid_1.v4)();
        const role = userData.role || 'user';
        const now = new Date().toISOString();
        // Insert into database
        await (0, database_1.runQuery)(`INSERT INTO users (id, email, password, role, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?)`, [id, userData.email, hashedPassword, role, now, now]);
        // Return user instance
        return new User({
            id,
            email: userData.email,
            password: hashedPassword,
            role,
            createdAt: new Date(now),
            updatedAt: new Date(now)
        });
    }
    static async findByEmail(email) {
        const row = await (0, database_1.getRow)('SELECT * FROM users WHERE email = ?', [email]);
        if (!row)
            return null;
        return new User({
            id: row.id,
            email: row.email,
            password: row.password,
            role: row.role,
            createdAt: new Date(row.created_at),
            updatedAt: new Date(row.updated_at)
        });
    }
    static async findById(id) {
        const row = await (0, database_1.getRow)('SELECT * FROM users WHERE id = ?', [id]);
        if (!row)
            return null;
        return new User({
            id: row.id,
            email: row.email,
            password: row.password,
            role: row.role,
            createdAt: new Date(row.created_at),
            updatedAt: new Date(row.updated_at)
        });
    }
    async validatePassword(password) {
        return (0, auth_1.comparePassword)(password, this.password);
    }
    // Helper method to clear users (for testing)
    static async clearAll() {
        await (0, database_1.runQuery)('DELETE FROM users');
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map