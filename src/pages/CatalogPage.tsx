import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Filter, Grid, List, SlidersHorizontal, X, CheckSquare } from 'lucide-react';
import { ProductType } from '../types/product';


import { products } from '../data/products';

const CatalogPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{min: number; max: number}>({min: 0, max: 50000});
  const [sortBy, setSortBy] = useState<string>('popularity');
  
  // Filter products by category
  const filteredProducts = categoryId
    ? products.filter((product) => product.category === categoryId)
    : products;
    
  // Filter by brands and price
  const filteredByBrandAndPrice = filteredProducts.filter((product) => {
    const passesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
    const passesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand || '');
    return passesPrice && passesBrand;
  });
  
  // Sort products
  const sortedProducts = [...filteredByBrandAndPrice].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'newest') return (b.id || 0) - (a.id || 0);
    // Popularity is default
    return (b.rating || 0) - (a.rating || 0);
  });
  
  // Get unique brands for filter
  const uniqueBrands = Array.from(new Set(filteredProducts.map(p => p.brand || ''))).filter(Boolean);
  
  const handleBrandChange = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };
  
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-secondary-800">
          {categoryId ? `Каталог: ${categoryId}` : 'Каталог товаров'}
        </h1>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md ${
              viewMode === 'grid'
                ? 'bg-primary-700 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Grid size={20} />
          </button>
          
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md ${
              viewMode === 'list'
                ? 'bg-primary-700 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <List size={20} />
          </button>
          
          <button
            onClick={toggleFilter}
            className="p-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 md:hidden"
          >
            <Filter size={20} />
          </button>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filters - desktop */}
        <div className={`w-full md:w-64 bg-white rounded-lg shadow p-4 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-secondary-800">Фильтры</h2>
            <button
              onClick={toggleFilter}
              className="p-1 text-gray-500 hover:text-gray-700 md:hidden"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Price range */}
          <div className="mb-6">
            <h3 className="font-medium text-secondary-700 mb-2">Цена, ₽</h3>
            <div className="flex gap-2">
              <input
                type="number"
                value={priceRange.min}
                onChange={(e) => setPriceRange({...priceRange, min: parseInt(e.target.value) || 0})}
                className="w-full p-2 border rounded-md"
                placeholder="От"
              />
              <input
                type="number"
                value={priceRange.max}
                onChange={(e) => setPriceRange({...priceRange, max: parseInt(e.target.value) || 0})}
                className="w-full p-2 border rounded-md"
                placeholder="До"
              />
            </div>
          </div>
          
          {/* Brands */}
          <div className="mb-6">
            <h3 className="font-medium text-secondary-700 mb-2">Бренд</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {uniqueBrands.map((brand) => (
                <label key={brand} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* In stock filter */}
          <div className="mb-6">
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span>Только в наличии</span>
            </label>
          </div>
          
          <button className="w-full py-2 bg-primary-700 text-white rounded-md hover:bg-primary-800">
            Применить
          </button>
        </div>
        
        {/* Products grid/list */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-sm text-gray-500">Показано: {sortedProducts.length} товаров</span>
              </div>
              
              <div className="flex items-center">
                <label className="text-sm text-gray-700 mr-2">Сортировать:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-1 border rounded-md text-sm"
                >
                  <option value="popularity">По популярности</option>
                  <option value="price-asc">Сначала дешевые</option>
                  <option value="price-desc">Сначала дорогие</option>
                  <option value="newest">Сначала новые</option>
                </select>
              </div>
            </div>
          </div>
          
          {sortedProducts.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-lg text-gray-600">Нет товаров, соответствующих выбранным фильтрам</p>
              <button
                onClick={() => {
                  setSelectedBrands([]);
                  setPriceRange({min: 0, max: 50000});
                }}
                className="mt-4 inline-flex items-center text-primary-700 hover:text-primary-800"
              >
                <SlidersHorizontal size={16} className="mr-1" />
                Сбросить фильтры
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {sortedProducts.map((product) => (
                <ProductListItem key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Grid view product card
const ProductCard: React.FC<{ product: ProductType }> = ({ product }) => {
  return (
    <div className="product-card">
      <div className="relative">
        <a href={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.title}
            className="w-full h-48 object-cover object-center"
          />
        </a>
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isHit && (
            <span className="bg-primary-600 text-white text-xs px-2 py-1 rounded">
              Хит
            </span>
          )}
          {product.isNew && (
            <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">
              Новинка
            </span>
          )}
          {product.oldPrice && (
            <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">
              Скидка
            </span>
          )}
        </div>
      </div>
      
      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">Арт: {product.article}</div>
        
        <a href={`/product/${product.id}`} className="block mb-2">
          <h3 className="text-secondary-800 font-medium hover:text-primary-700 line-clamp-2">
            {product.title}
          </h3>
        </a>
        
        <div className="flex items-baseline mb-2">
          <span className="text-xl font-bold text-secondary-800">
            {product.price?.toLocaleString()} ₽
          </span>
          
          {product.oldPrice && (
            <span className="ml-2 text-sm text-gray-500 line-through">
              {product.oldPrice.toLocaleString()} ₽
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-sm">
            {product.inStock ? (
              <span className="text-green-600">В наличии</span>
            ) : (
              <span className="text-gray-500">Под заказ</span>
            )}
          </div>
          
          <button
            className={`px-3 py-1 rounded-md ${
              product.inStock
                ? 'bg-primary-700 text-white hover:bg-primary-800'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
};

// List view product item
const ProductListItem: React.FC<{ product: ProductType }> = ({ product }) => {
  return (
    <div className="product-card flex">
      <div className="w-32 sm:w-48">
        <a href={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.title}
            className="w-full h-32 object-cover object-center"
          />
        </a>
      </div>
      
      <div className="flex-1 p-4">
        <div className="text-xs text-gray-500 mb-1">Арт: {product.article}</div>
        
        <a href={`/product/${product.id}`} className="block mb-2">
          <h3 className="text-secondary-800 font-medium hover:text-primary-700">
            {product.title}
          </h3>
        </a>
        
        <div className="text-sm text-gray-600 mb-2 line-clamp-2">
          {product.description || 'Описание товара отсутствует.'}
        </div>
        
        <div className="flex items-center text-sm mb-2">
          <span className={product.inStock ? 'text-green-600' : 'text-gray-500'}>
            {product.inStock ? 'В наличии' : 'Под заказ'}
          </span>
          {product.brand && (
            <>
              <span className="mx-2">•</span>
              <span className="text-gray-600">Бренд: {product.brand}</span>
            </>
          )}
        </div>
      </div>
      
      <div className="w-24 sm:w-36 p-4 flex flex-col justify-between border-l">
        <div>
          <div className="flex flex-col items-end">
            <span className="text-xl font-bold text-secondary-800">
              {product.price?.toLocaleString()} ₽
            </span>
            
            {product.oldPrice && (
              <span className="text-sm text-gray-500 line-through">
                {product.oldPrice.toLocaleString()} ₽
              </span>
            )}
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <button
            className={`px-3 py-1 rounded-md ${
              product.inStock
                ? 'bg-primary-700 text-white hover:bg-primary-800'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            В корзину
          </button>
          
          <button className="px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50">
            В избранное
          </button>
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;