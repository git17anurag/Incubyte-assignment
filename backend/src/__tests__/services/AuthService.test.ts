import { AuthService } from '../../services/AuthService';
import { User } from '../../models/User';

describe('AuthService', () => {
  beforeEach(() => {
    User.clearAll(); // Clear users between tests
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      // Arrange
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        role: 'user' as const
      };

      // Act
      const result = await AuthService.register(userData);

      // Assert
      expect(result.user.email).toBe('test@example.com');
      expect(result.user.role).toBe('user');
      expect('password' in result.user).toBe(false); // Password should not be in response
      expect(result.token).toBeDefined();
      expect(typeof result.token).toBe('string');
    });

    it('should register admin user when role is specified', async () => {
      // Arrange
      const userData = {
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin' as const
      };

      // Act
      const result = await AuthService.register(userData);

      // Assert
      expect(result.user.role).toBe('admin');
    });

    it('should throw error when email already exists', async () => {
      // Arrange
      const userData = {
        email: 'duplicate@example.com',
        password: 'password123'
      };

      await AuthService.register(userData);

      // Act & Assert
      await expect(AuthService.register(userData)).rejects.toThrow('Email already exists');
    });

    it('should validate email format', async () => {
      // Arrange
      const userData = {
        email: 'invalid-email',
        password: 'password123'
      };

      // Act & Assert
      await expect(AuthService.register(userData)).rejects.toThrow('Invalid email format');
    });

    it('should validate password length', async () => {
      // Arrange
      const userData = {
        email: 'test@example.com',
        password: '123' // Too short
      };

      // Act & Assert
      await expect(AuthService.register(userData)).rejects.toThrow('Password must be at least 6 characters long');
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      // Create a test user
      await AuthService.register({
        email: 'login@example.com',
        password: 'password123',
        role: 'user'
      });
    });

    it('should login with correct credentials', async () => {
      // Arrange
      const credentials = {
        email: 'login@example.com',
        password: 'password123'
      };

      // Act
      const result = await AuthService.login(credentials);

      // Assert
      expect(result.user.email).toBe('login@example.com');
      expect('password' in result.user).toBe(false); // Password should not be in response
      expect(result.token).toBeDefined();
    });

    it('should throw error with incorrect email', async () => {
      // Arrange
      const credentials = {
        email: 'nonexistent@example.com',
        password: 'password123'
      };

      // Act & Assert
      await expect(AuthService.login(credentials)).rejects.toThrow('Invalid credentials');
    });

    it('should throw error with incorrect password', async () => {
      // Arrange
      const credentials = {
        email: 'login@example.com',
        password: 'wrongpassword'
      };

      // Act & Assert
      await expect(AuthService.login(credentials)).rejects.toThrow('Invalid credentials');
    });
  });

  describe('getUserById', () => {
    it('should return user without password', async () => {
      // Arrange
      const registeredUser = await AuthService.register({
        email: 'getuser@example.com',
        password: 'password123'
      });

      // Act
      const user = await AuthService.getUserById(registeredUser.user.id);

      // Assert
      expect(user).not.toBeNull();
      expect(user!.email).toBe('getuser@example.com');
      expect('password' in user!).toBe(false);
    });

    it('should return null for non-existent user', async () => {
      // Act
      const user = await AuthService.getUserById('nonexistent-id');

      // Assert
      expect(user).toBeNull();
    });
  });
});