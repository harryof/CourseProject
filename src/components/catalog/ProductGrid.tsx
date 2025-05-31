import React from "react";
import { Link } from "react-router-dom";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  brand: string;
  inStock: boolean;
}

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
        >
          <Link to={`/product/${product.id}`}>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
          </Link>
          <div className="p-4">
            <div className="flex justify-between items-start mb-2">
              <Link
                to={`/product/${product.id}`}
                className="text-lg font-semibold text-gray-900 hover:text-blue-600"
              >
                {product.name}
              </Link>
              <span className="text-sm text-gray-500">{product.brand}</span>
            </div>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {product.description}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-gray-900">
                {product.price.toLocaleString("ru-RU")} ₽
              </span>
              <button
                className={`px-4 py-2 rounded-md ${
                  product.inStock
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
                disabled={!product.inStock}
              >
                {product.inStock ? "В корзину" : "Нет в наличии"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
