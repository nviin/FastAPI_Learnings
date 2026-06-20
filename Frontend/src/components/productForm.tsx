import React, { useState, useEffect } from 'react';
import type { Product } from '../types';

interface ProductFormProps {
  onSubmit: (product: Product) => void;
  initialProduct: Product | null;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, initialProduct, onCancel }) => {
  const [formData, setFormData] = useState<Product>({
    id: 0,
    name: '',
    description: '',
    price: 0,
    quantity: 0,
  });

  useEffect(() => {
    if (initialProduct) {
      setFormData(initialProduct);
    } else {
      setFormData({ id: 0, name: '', description: '', price: 0, quantity: 0 });
    }
  }, [initialProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm max-w-md mx-auto space-y-4">
      <h3 className="text-base font-bold text-slate-900">{initialProduct ? 'Update Item Details' : 'Register New Product'}</h3>
      
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1">Product ID</label>
        <input 
          type="number" 
          disabled={!!initialProduct}
          className="w-full border border-slate-200 p-2 rounded text-sm bg-slate-50 disabled:opacity-50"
          value={formData.id || ''} 
          onChange={e => setFormData({ ...formData, id: parseInt(e.target.value) || 0 })}
          required 
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1">Product Name</label>
        <input 
          type="text" 
          className="w-full border border-slate-200 p-2 rounded text-sm focus:outline-indigo-500"
          value={formData.name} 
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          required 
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1">Description</label>
        <textarea 
          className="w-full border border-slate-200 p-2 rounded text-sm focus:outline-indigo-500 h-20 resize-none"
          value={formData.description} 
          onChange={e => setFormData({ ...formData, description: e.target.value })}
          required 
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Price ($)</label>
          <input 
            type="number" step="0.01"
            className="w-full border border-slate-200 p-2 rounded text-sm focus:outline-indigo-500"
            value={formData.price || ''} 
            onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
            required 
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Stock Quantity</label>
          <input 
            type="number" 
            className="w-full border border-slate-200 p-2 rounded text-sm focus:outline-indigo-500"
            value={formData.quantity || ''} 
            onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
            required 
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md">
          Cancel
        </button>
        <button type="submit" className="px-4 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold transition-colors">
          Save Settings
        </button>
      </div>
    </form>
  );
};