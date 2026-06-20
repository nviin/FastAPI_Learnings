import React from 'react';
import type { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-sm">
        Your warehouse is empty. Click "+ Add Product" to seed your database inventory.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white border border-slate-200 p-5 rounded-xl flex flex-col justify-between hover:shadow-sm transition-shadow">
          <div>
            <div className="flex justify-between items-start gap-2 mb-2">
              <h4 className="font-bold text-slate-800 text-base">{product.name}</h4>
              <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                ${product.price.toFixed(2)}
              </span>
            </div>
            <p className="text-slate-500 text-xs line-clamp-3 mb-4 leading-relaxed">{product.description}</p>
          </div>
          
          <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${product.quantity > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
              Qty: {product.quantity} units
            </span>
            <div className="flex gap-1.5">
              <button onClick={() => onEdit(product)} className="text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded transition-colors">
                Edit
              </button>
              <button onClick={() => onDelete(product.id)} className="text-xs text-rose-600 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded transition-colors">
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};