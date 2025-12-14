import { User } from '../../models/User';
import { hashPassword, comparePassword } from '../../utils/auth';

// Mock the auth utils
jest.mock('../../utils/auth');
const mockHashPassword = hashPassword as jest.MockedFunction<typeof hashPassword>;
const mockComparePassword = comparePassword as jest.MockedFunction<typeof comparePassword>;

describe('User Model', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    User.clearAll(); // Clear users between tests
  });

  describe('create', () => {
    it('should create a new user with hashed password', async () => {
      // Arrange
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        role: 'user' as const
      };
      const hashedPassword = 'hashed_password_123';
      mockHashPassword.mockResolvedValue(hashedPassword);

      // Act
      const user = await User.create(userData);

      // Assert
      expect(mockHashPassword).toHaveBeenCalledWith('password123');
      expect(user).toEqual({
        id: expect.any(String),
        email: 'test@example.com',
        password: hashedPassword,
        role: 'user',
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date)
      });
    });

    it('should throw error if email already exists', async () => {
      // Arrange
      const userData = {
        email: 'existing@example.com',
        password: 'password123',
        role: 'user' as const
      };

      // First create a user
      await User.create(userData);

      // Act & Assert
      await expect(User.create(userData)).rejects.toThrow('Email already exists');
    });

    it('should default role to user if not provided', async () => {
      // Arrange
      const userData = {
        email: 'test2@example.com',
        password: 'password123'
      };
      mockHashPassword.mockResolvedValue('hashed_password');

      // Act
      const user = await User.create(userData);

      // Assert
      expect(user.role).toBe('user');
    });
  });

  describe('findByEmail', () => {
    it('should return user if email exists', async () => {
      // Arrange
      const userData = {
        email: 'find@example.com',
        password: 'password123',
        role: 'user' as const
      };
      mockHashPassword.mockResolvedValue('hashed_password');
      const createdUser = await User.create(userData);

      // Act
      const foundUser = await User.findByEmail('find@example.com');

      // Assert
      expect(foundUser).toEqual(createdUser);
    });

    it('should return null if email does not exist', async () => {
      // Act
      const foundUser = await User.findByEmail('nonexistent@example.com');

      // Assert
      expect(foundUser).toBeNull();
    });
  });

  describe('findById', () => {
    it('should return user if id exists', async () => {
      // Arrange
      const userData = {
        email: 'findbyid@example.com',
        password: 'password123',
        role: 'admin' as const
      };
      mockHashPassword.mockResolvedValue('hashed_password');
      const createdUser = await User.create(userData);

      // Act
      const foundUser = await User.findById(createdUser.id);

      // Assert
      expect(foundUser).toEqual(createdUser);
    });

    it('should return null if id does not exist', async () => {
      // Act
      const foundUser = await User.findById('nonexistent-id');

      // Assert
      expect(foundUser).toBeNull();
    });
  });

  describe('validatePassword', () => {
    it('should return true for correct password', async () => {
      // Arrange
      const userData = {
        email: 'validate@example.com',
        password: 'password123',
        role: 'user' as const
      };
      mockHashPassword.mockResolvedValue('hashed_password');
      mockComparePassword.mockResolvedValue(true);
      
      const user = await User.create(userData);

      // Act
      const isValid = await user.validatePassword('password123');

      // Assert
      expect(mockComparePassword).toHaveBeenCalledWith('password123', 'hashed_password');
      expect(isValid).toBe(true);
    });

    it('should return false for incorrect password', async () => {
      // Arrange
      const userData = {
        email: 'validate2@example.com',
        password: 'password123',
        role: 'user' as const
      };
      mockHashPassword.mockResolvedValue('hashed_password');
      mockComparePassword.mockResolvedValue(false);
      
      const user = await User.create(userData);

      // Act
      const isValid = await user.validatePassword('wrongpassword');

      // Assert
      expect(mockComparePassword).toHaveBeenCalledWith('wrongpassword', 'hashed_password');
      expect(isValid).toBe(false);
    });
  });
});