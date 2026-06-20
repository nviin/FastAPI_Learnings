// Matches the 'Products' schema from the backend
export interface Product {
  id: number;         //
  name: string;       //[cite: 1]
  description: string;//[cite: 1]
  price: number;      //[cite: 1]
  quantity: number;   //[cite: 1]
}

// Omit 'id' when creating a new product if your database auto-generates it
export type ProductInput = Product;