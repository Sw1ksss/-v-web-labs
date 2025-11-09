import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Десктопная версия */}
      <div className="hidden md:block">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="text-gray-600">
              © 2025 Магазин. Все права защищены.
            </div>
            <div className="flex space-x-6">
              <a href="/privacy" className="text-gray-600 hover:text-gray-900">
                Политика конфиденциальности
              </a>
              <a href="/cookies" className="text-gray-600 hover:text-gray-900">
                Cookie
              </a>
              <a href="/security" className="text-gray-600 hover:text-gray-900">
                Безопасность
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Мобильная версия */}
      <div className="md:hidden bg-white border-t border-gray-200">
        <div className="flex justify-around items-center py-3">
          <button 
            className="flex flex-col items-center text-gray-600 p-2 rounded-lg hover:bg-gray-100"
            onClick={() => {/* обработчик клика */}}
          >
            <span className="text-xl">🏠</span>
            <span className="text-xs mt-1">Главная</span>
          </button>
          <button 
            className="flex flex-col items-center text-gray-600 p-2 rounded-lg hover:bg-gray-100"
            onClick={() => {/* обработчик клика */}}
          >
            <span className="text-xl">🔍</span>
            <span className="text-xs mt-1">Поиск</span>
          </button>
          <button 
            className="flex flex-col items-center text-gray-600 p-2 rounded-lg hover:bg-gray-100"
            onClick={() => {/* обработчик клика */}}
          >
            <span className="text-xl">❤️</span>
            <span className="text-xs mt-1">Избранное</span>
          </button>
          <button 
            className="flex flex-col items-center text-gray-600 p-2 rounded-lg hover:bg-gray-100"
            onClick={() => {/* обработчик клика */}}
          >
            <span className="text-xl">🛒</span>
            <span className="text-xs mt-1">Корзина</span>
          </button>
        </div>
      </div>
    </footer>
  );
};