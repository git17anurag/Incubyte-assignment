import { User as UserType } from '../types';
import { hashPassword, comparePassword } from '../utils/auth';
import { v4 as uuidv4 } from 'uuid';
import { runQuery, getRow } from '../database/database';

export class User {
  public id: string;
  public email: string;
  public password: string;
  public role: 'user' | 'admin';
  public createdAt: Date;
  public updatedAt: Date;

  constructor(userData: UserType) {
    this.id = userData.id;
    this.email = userData.email;
    this.password = userData.password;
    this.role = userData.role;
    this.createdAt = userData.createdAt;
    this.updatedAt = userData.updatedAt;
  }

  static async create(userData: {
    email: string;
    password: string;
    role?: 'user' | 'admin';
  }): Promise<User> {
    // Check if email already exists
    const existingUser = await User.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('Email already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(userData.password);

    // Create user data
    const id = uuidv4();
    const role = userData.role || 'user';
    const now = new Date().toISOString();

    // Insert into database
    await runQuery(
      `INSERT INTO users (id, email, password, role, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, userData.email, hashedPassword, role, now, now]
    );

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

  static async findByEmail(email: string): Promise<User | null> {
    const row = await getRow('SELECT * FROM users WHERE email = ?', [email]);
    if (!row) return null;

    return new User({
      id: row.id,
      email: row.email,
      password: row.password,
      role: row.role,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at)
    });
  }

  static async findById(id: string): Promise<User | null> {
    const row = await getRow('SELECT * FROM users WHERE id = ?', [id]);
    if (!row) return null;

    return new User({
      id: row.id,
      email: row.email,
      password: row.password,
      role: row.role,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at)
    });
  }

  async validatePassword(password: string): Promise<boolean> {
    return comparePassword(password, this.password);
  }

  // Helper method to clear users (for testing)
  static async clearAll(): Promise<void> {
    await runQuery('DELETE FROM users');
  }
}