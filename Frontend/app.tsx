import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProductList } from './components/ProductList';
import { ProductForm } from './components/ProductForm';
import { productService } from './api/productService';
import { Product } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts(); //[cite: 1]
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Could not connect to the backend API. Ensure your FastAPI server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleFormSubmit = async (product: Product) => {
    try {
      if (editingProduct) {
        await productService.alterProduct(product.id, product); //[cite: 1]
      } else {
        await productService.addProduct(product); //[cite: 1]
      }
      setIsFormOpen(false);
      setEditingProduct(null);
      loadProducts();
    } catch (err) {
      alert('Error updating database schema info.');
    }
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDeleteClick = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(id); //[cite: 1]
        loadProducts();
      } catch (err) {
        alert('Failed to delete user requested item.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <Navbar />
      
      <main className="container mx-auto p-6 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Inventory Catalog</h2>
            <p className="text-sm text-slate-500">Manage products, pricing, and stock metrics.</p>
          </div>
          {!isFormOpen && (
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-sm text-sm transition-all"
            >
              + Add Product
            </button>
          )}
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        {isFormOpen ? (
          <div className="mb-10 animate-fadeIn">
            <ProductForm 
              onSubmit={handleFormSubmit} 
              initialProduct={editingProduct} 
              onCancel={() => { setIsFormOpen(false); setEditingProduct(null); }} 
            />
          </div>
        ) : loading ? (
          <div className="text-center py-20 text-slate-500 text-sm tracking-wide">Loading inventory items...</div>
        ) : (
          <ProductList 
            products={products} 
            onEdit={handleEditClick} 
            onDelete={handleDeleteClick} 
          />
        )}
      </main>
    </div>
  );
};

export default App;