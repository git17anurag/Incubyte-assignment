"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sweet = void 0;
const uuid_1 = require("uuid");
const database_1 = require("../database/database");
class Sweet {
    constructor(sweetData) {
        this.id = sweetData.id;
        this.name = sweetData.name;
        this.category = sweetData.category;
        this.price = sweetData.price;
        this.quantity = sweetData.quantity;
        this.description = sweetData.description;
        this.imageUrl = sweetData.imageUrl;
        this.createdAt = sweetData.createdAt;
        this.updatedAt = sweetData.updatedAt;
    }
    static async create(sweetData) {
        // Validation
        if (sweetData.price < 0) {
            throw new Error('Price must be positive');
        }
        if (sweetData.quantity < 0) {
            throw new Error('Quantity must be non-negative');
        }
        // Create sweet data
        const id = (0, uuid_1.v4)();
        const now = new Date().toISOString();
        // Insert into database
        await (0, database_1.runQuery)(`INSERT INTO sweets (id, name, category, price, quantity, description, image_url, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [id, sweetData.name, sweetData.category, sweetData.price, sweetData.quantity,
            sweetData.description || null, sweetData.imageUrl || null, now, now]);
        // Return sweet instance
        return new Sweet({
            id,
            name: sweetData.name,
            category: sweetData.category,
            price: sweetData.price,
            quantity: sweetData.quantity,
            description: sweetData.description,
            imageUrl: sweetData.imageUrl,
            createdAt: new Date(now),
            updatedAt: new Date(now)
        });
    }
    static async findAll() {
        const rows = await (0, database_1.getAllRows)('SELECT * FROM sweets ORDER BY created_at DESC');
        return rows.map(row => new Sweet({
            id: row.id,
            name: row.name,
            category: row.category,
            price: row.price,
            quantity: row.quantity,
            description: row.description,
            imageUrl: row.image_url,
            createdAt: new Date(row.created_at),
            updatedAt: new Date(row.updated_at)
        }));
    }
    static async findById(id) {
        const row = await (0, database_1.getRow)('SELECT * FROM sweets WHERE id = ?', [id]);
        if (!row)
            return null;
        return new Sweet({
            id: row.id,
            name: row.name,
            category: row.category,
            price: row.price,
            quantity: row.quantity,
            description: row.description,
            imageUrl: row.image_url,
            createdAt: new Date(row.created_at),
            updatedAt: new Date(row.updated_at)
        });
    }
    static async update(id, updateData) {
        const existing = await Sweet.findById(id);
        if (!existing)
            return null;
        const now = new Date().toISOString();
        const updates = [];
        const params = [];
        if (updateData.name !== undefined) {
            updates.push('name = ?');
            params.push(updateData.name);
        }
        if (updateData.category !== undefined) {
            updates.push('category = ?');
            params.push(updateData.category);
        }
        if (updateData.price !== undefined) {
            updates.push('price = ?');
            params.push(updateData.price);
        }
        if (updateData.quantity !== undefined) {
            updates.push('quantity = ?');
            params.push(updateData.quantity);
        }
        if (updateData.description !== undefined) {
            updates.push('description = ?');
            params.push(updateData.description);
        }
        if (updateData.imageUrl !== undefined) {
            updates.push('image_url = ?');
            params.push(updateData.imageUrl);
        }
        updates.push('updated_at = ?');
        params.push(now);
        params.push(id);
        await (0, database_1.runQuery)(`UPDATE sweets SET ${updates.join(', ')} WHERE id = ?`, params);
        return Sweet.findById(id);
    }
    static async delete(id) {
        const result = await (0, database_1.runQuery)('DELETE FROM sweets WHERE id = ?', [id]);
        return result.changes > 0;
    }
    static async search(query) {
        let sql = 'SELECT * FROM sweets WHERE 1=1';
        const params = [];
        // Filter by name (case-insensitive)
        if (query.name) {
            sql += ' AND name LIKE ?';
            params.push(`%${query.name}%`);
        }
        // Filter by category
        if (query.category) {
            sql += ' AND category = ?';
            params.push(query.category);
        }
        // Filter by price range
        if (query.minPrice !== undefined) {
            sql += ' AND price >= ?';
            params.push(query.minPrice);
        }
        if (query.maxPrice !== undefined) {
            sql += ' AND price <= ?';
            params.push(query.maxPrice);
        }
        sql += ' ORDER BY created_at DESC';
        const rows = await (0, database_1.getAllRows)(sql, params);
        return rows.map(row => new Sweet({
            id: row.id,
            name: row.name,
            category: row.category,
            price: row.price,
            quantity: row.quantity,
            description: row.description,
            imageUrl: row.image_url,
            createdAt: new Date(row.created_at),
            updatedAt: new Date(row.updated_at)
        }));
    }
    static async purchase(id, quantity) {
        const sweet = await Sweet.findById(id);
        if (!sweet || sweet.quantity < quantity) {
            return false;
        }
        const newQuantity = sweet.quantity - quantity;
        const now = new Date().toISOString();
        await (0, database_1.runQuery)('UPDATE sweets SET quantity = ?, updated_at = ? WHERE id = ?', [newQuantity, now, id]);
        return true;
    }
    static async restock(id, quantity) {
        const sweet = await Sweet.findById(id);
        if (!sweet)
            return false;
        const newQuantity = sweet.quantity + quantity;
        const now = new Date().toISOString();
        await (0, database_1.runQuery)('UPDATE sweets SET quantity = ?, updated_at = ? WHERE id = ?', [newQuantity, now, id]);
        return true;
    }
    // Helper method to clear sweets (for testing)
    static async clearAll() {
        await (0, database_1.runQuery)('DELETE FROM sweets');
    }
}
exports.Sweet = Sweet;
//# sourceMappingURL=Sweet.js.map