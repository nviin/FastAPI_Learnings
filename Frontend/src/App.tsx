import { useState, useEffect } from 'react';
import { Navbar } from './components/navbar';
import { ProductList } from './components/productList';
import { ProductForm } from './components/productForm';
import { productService } from './api/productService';
import type { Product } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Could not establish contact with backend database infrastructure.');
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
        await productService.alterProduct(product.id, product);
      } else {
        await productService.addProduct(product);
      }
      setIsFormOpen(false);
      setEditingProduct(null);
      loadProducts();
    } catch (err) {
      alert('Error updating database server records.');
    }
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDeleteClick = async (id: number) => {
    if (window.confirm('Delete this item records from your configuration?')) {
      try {
        await productService.deleteProduct(id);
        loadProducts();
      } catch (err) {
        alert('Failed execution sequence on target identifier.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 antialiased">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Inventory Status</h2>
            <p className="text-xs text-slate-400">Add, track, modify, or erase item entries.</p>
          </div>
          {!isFormOpen && (
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs py-2 px-3.5 rounded-lg shadow-sm transition-colors"
            >
              + Add Product
            </button>
          )}
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 p-3 rounded-lg text-xs mb-6 font-medium">
            ⚠️ {error} — Ensure your FastAPI server (`uvicorn`) is active at localhost:8000.
          </div>
        )}

        {isFormOpen ? (
          <div className="py-4">
            <ProductForm 
              onSubmit={handleFormSubmit} 
              initialProduct={editingProduct} 
              onCancel={() => { setIsFormOpen(false); setEditingProduct(null); }} 
            />
          </div>
        ) : loading ? (
          <div className="text-center py-16 text-xs font-medium text-slate-400 animate-pulse tracking-wider">
            SYNCHRONIZING INVENTORY DATA...
          </div>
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