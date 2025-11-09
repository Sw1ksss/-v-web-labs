import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cart: new Set(),
  likes: new Set(),
  addToCart: (id) =>
    set((state) => {
      const newCart = new Set(state.cart);
      newCart.add(id);
      return { cart: newCart };
    }),
  removeFromCart: (id) =>
    set((state) => {
      const newCart = new Set(state.cart);
      newCart.delete(id);
      return { cart: newCart };
    }),
  toggleLike: (id) =>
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
