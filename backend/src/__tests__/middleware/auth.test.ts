import { Request, Response, NextFunction } from 'express';
import { authMiddleware, adminMiddleware } from '../../middleware/auth';
import { verifyToken } from '../../utils/auth';
import { AuthService } from '../../services/AuthService';

// Mock dependencies
jest.mock('../../utils/auth');
jest.mock('../../services/AuthService');

const mockVerifyToken = verifyToken as jest.MockedFunction<typeof verifyToken>;
const mockGetUserById = AuthService.getUserById as jest.MockedFunction<typeof AuthService.getUserById>;

describe('Auth Middleware', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    mockRequest = {
      headers: {}
    };
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  describe('authMiddleware', () => {
    it('should authenticate valid token', async () => {
      // Arrange
      mockRequest.headers = {
        authorization: 'Bearer valid-token'
      };
      
      const mockUser = {
        id: 'user-id',
        email: 'test@example.com',
        role: 'user' as const,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockVerifyToken.mockReturnValue({ id: 'user-id' });
      mockGetUserById.mockResolvedValue(mockUser);

      // Act
      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockVerifyToken).toHaveBeenCalledWith('valid-token');
      expect(mockGetUserById).toHaveBeenCalledWith('user-id');
      expect(mockRequest.user).toEqual(mockUser);
      expect(mockNext).toHaveBeenCalled();
    });

    it('should reject request without authorization header', async () => {
      // Act
      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Access denied. No token provided.' });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should reject request with invalid token format', async () => {
      // Arrange
      mockRequest.headers = {
        authorization: 'InvalidFormat'
      };

      // Act
      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Access denied. Invalid token format.' });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should reject request with invalid token', async () => {
      // Arrange
      mockRequest.headers = {
        authorization: 'Bearer invalid-token'
      };

      mockVerifyToken.mockImplementation(() => {
        throw new Error('Invalid token');
      });

      // Act
      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Access denied. Invalid token.' });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should reject request when user not found', async () => {
      // Arrange
      mockRequest.headers = {
        authorization: 'Bearer valid-token'
      };

      mockVerifyToken.mockReturnValue({ id: 'user-id' });
      mockGetUserById.mockResolvedValue(null);

      // Act
      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Access denied. User not found.' });
      expect(mockNext).not.toHaveBeenCalled();
    });
  });

  describe('adminMiddleware', () => {
    it('should allow admin users', async () => {
      // Arrange
      mockRequest.user = {
        id: 'admin-id',
        email: 'admin@example.com',
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Act
      await adminMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockNext).toHaveBeenCalled();
    });

    it('should reject non-admin users', async () => {
      // Arrange
      mockRequest.user = {
        id: 'user-id',
        email: 'user@example.com',
        role: 'user',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Act
      await adminMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(403);
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Access denied. Admin privileges required.' });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should reject request without user', async () => {
      // Act
      await adminMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Access denied. Authentication required.' });
      expect(mockNext).not.toHaveBeenCalled();
    });
  });
});