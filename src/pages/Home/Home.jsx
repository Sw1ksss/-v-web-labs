import React, { useState, useMemo } from 'react';
import { ProductCard } from '../../entities/product/ui/ProductCard';
import { Header } from '../../widgets/Header/Header';
import { Footer } from '../../widgets/Footer/Footer';
import { products } from '../../shared/config/products';

export const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return products;

    return products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);

  const hoodies = filteredProducts.filter((p) => p.category === 'hoodies');
  const shorts = filteredProducts.filter((p) => p.category === 'shorts');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <main className="container mx-auto px-4 py-8">
        {/* Худи */}
        {hoodies.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Худи
              </h2>
              <span className="text-gray-600">{hoodies.length} товаров</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {hoodies.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Шорты */}
        {shorts.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Шорты
              </h2>
              <span className="text-gray-600">{shorts.length} товаров</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {shorts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Сообщение если ничего не найдено */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Товары не найдены</h3>
            <p className="text-gray-600">
              Попробуйте изменить поисковый запрос
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};