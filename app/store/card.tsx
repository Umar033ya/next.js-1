import { create } from "zustand";

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
}

interface CartStore {
  products: Product[];
  addProducts: (product: Product) => void;
  removeProducts: (id: number) => void;
  clearProducts: () => void;
}

const useCartStore = create<CartStore>((set) => ({
  products: [],

  addProducts: (product) =>
    set((state) => ({
      products: [...state.products, product],
    })),

  removeProducts: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),

  clearProducts: () => set({ products: [] }),
}));

export default useCartStore;