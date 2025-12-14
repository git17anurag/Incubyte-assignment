import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { sweetsAPI } from '../services/api';
import type { CreateSweetRequest, Sweet } from '../types';
import toast from 'react-hot-toast';

const AdminPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data: sweetsData, isLoading } = useQuery({
    queryKey: ['sweets'],
    queryFn: sweetsAPI.getAll,
  });

  const sweets = sweetsData?.sweets || [];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CreateSweetRequest>();

  const createMutation = useMutation({
    mutationFn: (data: CreateSweetRequest) => sweetsAPI.create(data, selectedImage || undefined),
    onSuccess: () => {
      toast.success('Sweet created successfully!');
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      reset();
      setShowAddForm(false);
      setSelectedImage(null);
      setImagePreview(null);
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Failed to create sweet';
      toast.error(message);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateSweetRequest }) =>
      sweetsAPI.update(id, data, selectedImage || undefined),
    onSuccess: () => {
      toast.success('Sweet updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      reset();
      setEditingSweet(null);
      setSelectedImage(null);
      setImagePreview(null);
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Failed to update sweet';
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: sweetsAPI.delete,
    onSuccess: () => {
      toast.success('Sweet deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Failed to delete sweet';
      toast.error(message);
    },
  });

  const restockMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      sweetsAPI.restock(id, { quantity }),
    onSuccess: () => {
      toast.success('Sweet restocked successfully!');
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Failed to restock sweet';
      toast.error(message);
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: CreateSweetRequest) => {
    if (editingSweet) {
      updateMutation.mutate({ id: editingSweet.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setValue('name', sweet.name);
    setValue('category', sweet.category);
    setValue('price', sweet.price);
    setValue('quantity', sweet.quantity);
    setValue('description', sweet.description || '');
    setShowAddForm(true);
    
    // Set image preview if sweet has an image
    if (sweet.imageUrl) {
      const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8081';
      setImagePreview(`${API_BASE_URL}${sweet.imageUrl}`);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleRestock = (id: string) => {
    const quantity = prompt('Enter quantity to add:');
    if (quantity && !isNaN(Number(quantity))) {
      restockMutation.mutate({ id, quantity: Number(quantity) });
    }
  };

  const cancelEdit = () => {
    setEditingSweet(null);
    setShowAddForm(false);
    setSelectedImage(null);
    setImagePreview(null);
    reset();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600">Manage your sweet shop inventory</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary"
        >
          {showAddForm ? 'Cancel' : 'Add New Sweet'}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {editingSweet ? 'Edit Sweet' : 'Add New Sweet'}
          </h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <input
                  type="text"
                  className={`input-field ${errors.category ? 'border-red-500' : ''}`}
                  {...register('category', { required: 'Category is required' })}
                />
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className={`input-field ${errors.price ? 'border-red-500' : ''}`}
                  {...register('price', { 
                    required: 'Price is required',
                    min: { value: 0, message: 'Price must be positive' }
                  })}
                />
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity *
                </label>
                <input
                  type="number"
                  min="0"
                  className={`input-field ${errors.quantity ? 'border-red-500' : ''}`}
                  {...register('quantity', { 
                    required: 'Quantity is required',
                    min: { value: 0, message: 'Quantity must be non-negative' }
                  })}
                />
                {errors.quantity && (
                  <p className="mt-1 text-sm text-red-600">{errors.quantity.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                className="input-field"
                {...register('description')}
              />
            </div>

            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sweet Image
              </label>
              <div className="space-y-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="input-field"
                />
                
                {imagePreview && (
                  <div className="mt-2">
                    <p className="text-sm text-gray-600 mb-2">Preview:</p>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="btn-primary"
              >
                {createMutation.isPending || updateMutation.isPending
                  ? 'Saving...'
                  : editingSweet
                  ? 'Update Sweet'
                  : 'Add Sweet'
                }
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Sweets Table */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Current Inventory ({sweets.length} items)
        </h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sweet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sweets.map((sweet) => (
                <tr key={sweet.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{sweet.name}</div>
                      {sweet.description && (
                        <div className="text-sm text-gray-500">{sweet.description}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                      {sweet.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${sweet.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm ${sweet.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {sweet.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEdit(sweet)}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleRestock(sweet.id)}
                      className="text-green-600 hover:text-green-900"
                    >
                      Restock
                    </button>
                    <button
                      onClick={() => handleDelete(sweet.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;