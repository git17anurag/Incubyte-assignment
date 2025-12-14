import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Sweet } from '../types';
import { sweetsAPI } from '../services/api';
import toast from 'react-hot-toast';

interface SweetCardProps {
  sweet: Sweet;
}

const SweetCard: React.FC<SweetCardProps> = ({ sweet }) => {
  const [quantity, setQuantity] = useState(1);
  const queryClient = useQueryClient();

  const purchaseMutation = useMutation({
    mutationFn: (purchaseQuantity: number) => 
      sweetsAPI.purchase(sweet.id, { quantity: purchaseQuantity }),
    onSuccess: () => {
      toast.success('Purchase successful!');
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      setQuantity(1);
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Purchase failed';
      toast.error(message);
    },
  });

  const handlePurchase = () => {
    if (quantity > sweet.quantity) {
      toast.error('Not enough stock available');
      return;
    }
    purchaseMutation.mutate(quantity);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      chocolate: 'bg-amber-100 text-amber-800',
      gummy: 'bg-pink-100 text-pink-800',
      candy: 'bg-purple-100 text-purple-800',
      lollipop: 'bg-blue-100 text-blue-800',
      default: 'bg-gray-100 text-gray-800',
    };
    return colors[category.toLowerCase()] || colors.default;
  };

  const getCategoryEmoji = (category: string) => {
    const emojis: Record<string, string> = {
      chocolate: '🍫',
      gummy: '🐻',
      candy: '🍬',
      lollipop: '🍭',
      default: '🍰',
    };
    return emojis[category.toLowerCase()] || emojis.default;
  };

  const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8081';

  return (
    <div className="sweet-card">
      {/* Image Section */}
      {sweet.imageUrl ? (
        <div className="mb-4">
          <img
            src={`${API_BASE_URL}${sweet.imageUrl}`}
            alt={sweet.name}
            className="w-full h-48 object-cover rounded-lg"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      ) : (
        <div className="mb-4 h-48 bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg flex items-center justify-center">
          <span className="text-6xl">{getCategoryEmoji(sweet.category)}</span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{sweet.name}</h3>
          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(sweet.category)}`}>
            {sweet.category}
          </span>
        </div>
        <div className="text-right ml-4">
          <p className="text-2xl font-bold text-primary-600">${sweet.price.toFixed(2)}</p>
          <p className={`text-sm ${sweet.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {sweet.quantity > 0 ? `${sweet.quantity} in stock` : 'Out of stock'}
          </p>
        </div>
      </div>

      {sweet.description && (
        <p className="text-gray-600 text-sm mb-4">{sweet.description}</p>
      )}

      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <label htmlFor={`quantity-${sweet.id}`} className="text-sm font-medium text-gray-700">
            Qty:
          </label>
          <select
            id={`quantity-${sweet.id}`}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            disabled={sweet.quantity === 0}
          >
            {Array.from({ length: Math.min(sweet.quantity, 10) }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handlePurchase}
          disabled={sweet.quantity === 0 || purchaseMutation.isPending}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
            sweet.quantity === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'btn-primary'
          } ${purchaseMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {purchaseMutation.isPending ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Purchasing...
            </div>
          ) : sweet.quantity === 0 ? (
            'Out of Stock'
          ) : (
            `Purchase ${quantity} for $${(sweet.price * quantity).toFixed(2)}`
          )}
        </button>
      </div>
    </div>
  );
};

export default SweetCard;