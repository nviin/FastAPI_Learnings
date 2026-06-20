import type { Product } from '../types';

const API_BASE_URL = 'http://127.0.0.1:8000'; // Make sure your FastAPI port matches this

export const productService = {
  // GET /products
  async getAllProducts(): Promise<Product[]> {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  // POST /products
  async addProduct(product: Product): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error('Failed to add product');
  },

  // PUT /products?id={id}
  async alterProduct(id: number, product: Product): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/products?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error('Failed to update product');
  },

  // DELETE /products?id={id}
  async deleteProduct(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/products?id=${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete product');
  }
};