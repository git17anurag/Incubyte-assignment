import { Sweet } from '../../models/Sweet';

describe('Sweet Model', () => {
  beforeEach(() => {
    Sweet.clearAll(); // Clear sweets between tests
  });

  describe('create', () => {
    it('should create a new sweet with all required fields', async () => {
      // Arrange
      const sweetData = {
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 2.50,
        quantity: 100,
        description: 'Delicious milk chocolate bar'
      };

      // Act
      const sweet = await Sweet.create(sweetData);

      // Assert
      expect(sweet).toEqual({
        id: expect.any(String),
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 2.50,
        quantity: 100,
        description: 'Delicious milk chocolate bar',
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date)
      });
    });

    it('should create a sweet without description', async () => {
      // Arrange
      const sweetData = {
        name: 'Gummy Bears',
        category: 'Gummy',
        price: 1.99,
        quantity: 50
      };

      // Act
      const sweet = await Sweet.create(sweetData);

      // Assert
      expect(sweet.description).toBeUndefined();
      expect(sweet.name).toBe('Gummy Bears');
    });

    it('should throw error for negative price', async () => {
      // Arrange
      const sweetData = {
        name: 'Invalid Sweet',
        category: 'Test',
        price: -1,
        quantity: 10
      };

      // Act & Assert
      await expect(Sweet.create(sweetData)).rejects.toThrow('Price must be positive');
    });

    it('should throw error for negative quantity', async () => {
      // Arrange
      const sweetData = {
        name: 'Invalid Sweet',
        category: 'Test',
        price: 1.99,
        quantity: -5
      };

      // Act & Assert
      await expect(Sweet.create(sweetData)).rejects.toThrow('Quantity must be non-negative');
    });
  });

  describe('findAll', () => {
    it('should return all sweets', async () => {
      // Arrange
      const sweet1 = await Sweet.create({
        name: 'Sweet 1',
        category: 'Category 1',
        price: 1.00,
        quantity: 10
      });
      const sweet2 = await Sweet.create({
        name: 'Sweet 2',
        category: 'Category 2',
        price: 2.00,
        quantity: 20
      });

      // Act
      const sweets = await Sweet.findAll();

      // Assert
      expect(sweets).toHaveLength(2);
      expect(sweets).toContainEqual(sweet1);
      expect(sweets).toContainEqual(sweet2);
    });

    it('should return empty array when no sweets exist', async () => {
      // Act
      const sweets = await Sweet.findAll();

      // Assert
      expect(sweets).toEqual([]);
    });
  });

  describe('findById', () => {
    it('should return sweet if id exists', async () => {
      // Arrange
      const sweet = await Sweet.create({
        name: 'Test Sweet',
        category: 'Test',
        price: 1.50,
        quantity: 25
      });

      // Act
      const foundSweet = await Sweet.findById(sweet.id);

      // Assert
      expect(foundSweet).toEqual(sweet);
    });

    it('should return null if id does not exist', async () => {
      // Act
      const foundSweet = await Sweet.findById('nonexistent-id');

      // Assert
      expect(foundSweet).toBeNull();
    });
  });

  describe('update', () => {
    it('should update sweet fields', async () => {
      // Arrange
      const sweet = await Sweet.create({
        name: 'Original Sweet',
        category: 'Original',
        price: 1.00,
        quantity: 10
      });

      // Wait a bit to ensure different timestamps
      await new Promise(resolve => setTimeout(resolve, 10));

      const updateData = {
        name: 'Updated Sweet',
        price: 2.00,
        quantity: 20
      };

      // Act
      const updatedSweet = await Sweet.update(sweet.id, updateData);

      // Assert
      expect(updatedSweet).not.toBeNull();
      expect(updatedSweet!.name).toBe('Updated Sweet');
      expect(updatedSweet!.price).toBe(2.00);
      expect(updatedSweet!.quantity).toBe(20);
      expect(updatedSweet!.category).toBe('Original'); // Should remain unchanged
      expect(updatedSweet!.updatedAt.getTime()).toBeGreaterThan(sweet.updatedAt.getTime());
    });

    it('should return null if sweet does not exist', async () => {
      // Act
      const updatedSweet = await Sweet.update('nonexistent-id', { name: 'Test' });

      // Assert
      expect(updatedSweet).toBeNull();
    });
  });

  describe('delete', () => {
    it('should delete sweet and return true', async () => {
      // Arrange
      const sweet = await Sweet.create({
        name: 'To Delete',
        category: 'Test',
        price: 1.00,
        quantity: 10
      });

      // Act
      const deleted = await Sweet.delete(sweet.id);

      // Assert
      expect(deleted).toBe(true);
      const foundSweet = await Sweet.findById(sweet.id);
      expect(foundSweet).toBeNull();
    });

    it('should return false if sweet does not exist', async () => {
      // Act
      const deleted = await Sweet.delete('nonexistent-id');

      // Assert
      expect(deleted).toBe(false);
    });
  });

  describe('search', () => {
    beforeEach(async () => {
      // Create test data
      await Sweet.create({
        name: 'Milk Chocolate',
        category: 'Chocolate',
        price: 2.50,
        quantity: 100
      });
      await Sweet.create({
        name: 'Dark Chocolate',
        category: 'Chocolate',
        price: 3.00,
        quantity: 50
      });
      await Sweet.create({
        name: 'Gummy Bears',
        category: 'Gummy',
        price: 1.99,
        quantity: 75
      });
    });

    it('should search by name', async () => {
      // Act
      const results = await Sweet.search({ name: 'chocolate' });

      // Assert
      expect(results).toHaveLength(2);
      expect(results.every(s => s.name.toLowerCase().includes('chocolate'))).toBe(true);
    });

    it('should search by category', async () => {
      // Act
      const results = await Sweet.search({ category: 'Chocolate' });

      // Assert
      expect(results).toHaveLength(2);
      expect(results.every(s => s.category === 'Chocolate')).toBe(true);
    });

    it('should search by price range', async () => {
      // Act
      const results = await Sweet.search({ minPrice: 2.00, maxPrice: 3.00 });

      // Assert
      expect(results).toHaveLength(2);
      expect(results.every(s => s.price >= 2.00 && s.price <= 3.00)).toBe(true);
    });

    it('should return all sweets when no search criteria provided', async () => {
      // Act
      const results = await Sweet.search({});

      // Assert
      expect(results).toHaveLength(3);
    });
  });

  describe('purchase', () => {
    it('should decrease quantity when purchasing', async () => {
      // Arrange
      const sweet = await Sweet.create({
        name: 'Purchase Test',
        category: 'Test',
        price: 1.00,
        quantity: 10
      });

      // Act
      const result = await Sweet.purchase(sweet.id, 3);

      // Assert
      expect(result).toBe(true);
      const updatedSweet = await Sweet.findById(sweet.id);
      expect(updatedSweet!.quantity).toBe(7);
    });

    it('should return false when insufficient quantity', async () => {
      // Arrange
      const sweet = await Sweet.create({
        name: 'Purchase Test',
        category: 'Test',
        price: 1.00,
        quantity: 5
      });

      // Act
      const result = await Sweet.purchase(sweet.id, 10);

      // Assert
      expect(result).toBe(false);
      const updatedSweet = await Sweet.findById(sweet.id);
      expect(updatedSweet!.quantity).toBe(5); // Should remain unchanged
    });

    it('should return false when sweet does not exist', async () => {
      // Act
      const result = await Sweet.purchase('nonexistent-id', 1);

      // Assert
      expect(result).toBe(false);
    });
  });

  describe('restock', () => {
    it('should increase quantity when restocking', async () => {
      // Arrange
      const sweet = await Sweet.create({
        name: 'Restock Test',
        category: 'Test',
        price: 1.00,
        quantity: 10
      });

      // Act
      const result = await Sweet.restock(sweet.id, 5);

      // Assert
      expect(result).toBe(true);
      const updatedSweet = await Sweet.findById(sweet.id);
      expect(updatedSweet!.quantity).toBe(15);
    });

    it('should return false when sweet does not exist', async () => {
      // Act
      const result = await Sweet.restock('nonexistent-id', 5);

      // Assert
      expect(result).toBe(false);
    });
  });
});