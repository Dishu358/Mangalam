import { useState, useEffect } from 'react';
import { Product } from '@/types';
import { products as initialProducts } from '@/data/products';

const STORAGE_KEY = 'mangalam-products';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Load products from localStorage or use initial data
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setProducts(JSON.parse(stored));
      } catch {
        setProducts(initialProducts);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
      }
    } else {
      setProducts(initialProducts);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
  };

  const addProduct = (product: Product) => {
    const newProducts = [...products, product];
    saveProducts(newProducts);
  };

  const updateProduct = (product: Product) => {
    const newProducts = products.map((p) =>
      p.id === product.id ? product : p
    );
    saveProducts(newProducts);
  };

  const deleteProduct = (productId: string) => {
    const newProducts = products.filter((p) => p.id !== productId);
    saveProducts(newProducts);
  };

  const getProductById = (id: string) => {
    return products.find((p) => p.id === id);
  };

  const getFeaturedProducts = () => {
    return products.filter((p) => p.featured);
  };

  const getBestSellers = () => {
    return products.filter((p) => p.bestSeller);
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getFeaturedProducts,
    getBestSellers,
  };
};
