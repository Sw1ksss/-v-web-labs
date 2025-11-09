import { create } from 'zustand';

interface CartStore {
  cart: Set<string>;
  likes: Set<string>;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  toggleLike: (id: string) => void;
}

export const useCartStore = create<CartStore>((set) => ({
  cart: new Set<string>(),
  likes: new Set<string>(),
  addToCart: (id: string) =>
    set((state) => {
      const newCart = new Set(state.cart);
      newCart.add(id);
      return { cart: newCart };
    }),
  removeFromCart: (id: string) =>
    set((state) => {
      const newCart = new Set(state.cart);
      newCart.delete(id);
      return { cart: newCart };
    }),
  toggleLike: (id: string) =>
    set((state) => {
      const newLikes = new Set(state.likes);
      if (newLikes.has(id)) {
        newLikes.delete(id);
      } else {
        newLikes.add(id);
      }
      return { likes: newLikes };
    }),
}));