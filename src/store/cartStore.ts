import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ProductType, CartItem } from '../types/product';

interface CartStore {
  items: CartItem[];
  addItem: (product: ProductType, quantity: number) => void;
  removeItem: (id: number | string) => void;
  updateQuantity: (id: number | string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product, quantity) => {
        const { items } = get();
        const existingItem = items.find(item => item.id === product.id);
        
        if (existingItem) {
          const updatedItems = items.map(item => 
            item.id === product.id 
              ? { ...item, quantity: item.quantity + quantity } 
              : item
          );
          set({ items: updatedItems });
        } else {
          const cartItem: CartItem = {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity,
            article: product.article || '',
          };
          set({ items: [...items, cartItem] });
        }
      },
      
      removeItem: (id) => {
        const { items } = get();
        set({ items: items.filter(item => item.id !== id) });
      },
      
      updateQuantity: (id, quantity) => {
        const { items } = get();
        const updatedItems = items.map(item => 
          item.id === id ? { ...item, quantity } : item
        );
        set({ items: updatedItems });
      },
      
      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);