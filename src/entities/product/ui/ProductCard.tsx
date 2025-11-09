import React from 'react';
import { useCartStore } from '../model/useCartStore';
import { getProductImage } from '../../../shared/config/productImages';

interface Product {
  id: string;
  name: string;
  originalPrice: string | null;
  price: string;
  category: 'hoodies' | 'shorts';
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, likes, addToCart, removeFromCart, toggleLike } = useCartStore();

  const isInCart = cart.has(product.id);
  const isLiked = likes.has(product.id);

  const handleCartClick = (): void => {
    if (isInCart) {
      removeFromCart(product.id);
    } else {
      addToCart(product.id);
    }
  };

  const handleLikeClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    toggleLike(product.id);
  };

  const calculateDiscount = (): number => {
    if (!product.originalPrice) return 0;
    
    const price = parseFloat(product.price.replace(' ₽', '').replace(/\s/g, ''));
    const originalPrice = parseFloat(product.originalPrice.replace(' ₽', '').replace(/\s/g, ''));
    
    return Math.round((1 - price / originalPrice) * 100);
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200">
      <div className="relative overflow-hidden">
        <img
          src={getProductImage(product.id)}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        
        {product.originalPrice && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{calculateDiscount()}%
          </div>
        )}
        
        <button
          onClick={handleLikeClick}
          className="absolute top-3 right-3 bg-white bg-opacity-90 hover:bg-opacity-100 w-8 h-8 rounded-full flex items-center justify-center shadow-sm"
        >
          {isLiked ? (
            <span className="text-red-500 text-lg">❤️</span>
          ) : (
            <span className="text-gray-400 text-lg">🤍</span>
          )}
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-gray-900 font-medium mb-2 line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-green-600 font-bold text-lg">{product.price}</span>
          {product.originalPrice && (
            <span className="text-gray-500 line-through text-sm">{product.originalPrice}</span>
          )}
        </div>

        <button
          onClick={handleCartClick}
          className={`w-full py-2 rounded-lg font-medium transition-colors ${
            isInCart 
              ? 'bg-green-600 hover:bg-green-700 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isInCart ? 'В корзине' : 'В корзину'}
        </button>
      </div>
    </div>
  );
};