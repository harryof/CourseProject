import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  Heart, 
  Truck, 
  ShieldCheck, 
  Clock, 
  CreditCard,
  Star,
  StarHalf,
  ChevronRight,
  Minus,
  Plus
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';

// Dummy product data (would be fetched from an API in a real app)
const product = {
  id: 1,
  title: 'Моторное масло Shell Helix Ultra 5W-40, 4 л, синтетическое',
  price: 3450,
  oldPrice: 3900,
  discount: 12,
  description: 'Полностью синтетическое моторное масло Shell Helix Ultra производится на основе синтетического базового масла с использованием уникальной технологии Shell PurePlus. Масло обеспечивает максимальную защиту двигателя и очистку от отложений.',
  category: 'oils',
  brand: 'Shell',
  article: 'SH-5W40-4L',
  mainImage: 'https://images.pexels.com/photos/162553/oil-cosmetics-relaxation-tub-162553.jpeg?auto=compress&cs=tinysrgb&w=800',
  images: [
    'https://images.pexels.com/photos/162553/oil-cosmetics-relaxation-tub-162553.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/4879000/pexels-photo-4879000.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/39621/auto-oil-flow-motor-oil-39621.jpeg?auto=compress&cs=tinysrgb&w=800'
  ],
  inStock: true,
  rating: 4.8,
  reviewCount: 124,
  specifications: [
    { name: 'Бренд', value: 'Shell' },
    { name: 'Вязкость', value: '5W-40' },
    { name: 'Тип', value: 'Синтетическое' },
    { name: 'Объем', value: '4 л' },
    { name: 'Спецификации', value: 'API SN/CF, ACEA A3/B3, A3/B4, BMW LL-01, MB 229.5/226.5, VW 502.00/505.00, Renault RN0700, RN0710, Fiat 9.55535-Z2' },
    { name: 'Страна производства', value: 'Германия' }
  ],
  relatedProducts: [
    {
      id: 5,
      title: 'Моторное масло Castrol Edge 5W-30, 4 л',
      price: 3750,
      oldPrice: null,
      image: 'https://images.pexels.com/photos/4879007/pexels-photo-4879007.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      article: 'CA-5W30-4L'
    },
    {
      id: 6,
      title: 'Масляный фильтр Bosch для легковых автомобилей',
      price: 450,
      oldPrice: 520,
      image: 'https://images.pexels.com/photos/5232153/pexels-photo-5232153.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      article: 'BO-OIL-FIL1'
    },
    {
      id: 7,
      title: 'Комплект для замены масла',
      price: 890,
      oldPrice: null,
      image: 'https://images.pexels.com/photos/4074291/pexels-photo-4074291.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: false,
      article: 'OIL-CHANGE-KIT'
    }
  ]
};

const ProductPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const { addItem } = useCartStore();
  
  const handleQuantityChange = (value: number) => {
    if (value >= 1) {
      setQuantity(value);
    }
  };
  
  const renderRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="text-yellow-400 fill-yellow-400" size={16} />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="text-yellow-400 fill-yellow-400" size={16} />);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="text-gray-300" size={16} />);
    }
    
    return stars;
  };
  
  return (
    <div>
      {/* Breadcrumbs */}
      <nav className="mb-4">
        <ol className="flex text-sm">
          <li>
            <Link to="/" className="text-gray-500 hover:text-primary-700">Главная</Link>
          </li>
          <li className="mx-2">
            <ChevronRight size={14} className="text-gray-400" />
          </li>
          <li>
            <Link to="/catalog" className="text-gray-500 hover:text-primary-700">Каталог</Link>
          </li>
          <li className="mx-2">
            <ChevronRight size={14} className="text-gray-400" />
          </li>
          <li>
            <Link to="/catalog/oils" className="text-gray-500 hover:text-primary-700">Масла</Link>
          </li>
          <li className="mx-2">
            <ChevronRight size={14} className="text-gray-400" />
          </li>
          <li className="text-gray-700 truncate">
            {product.title}
          </li>
        </ol>
      </nav>
      
      <div className="bg-white rounded-lg shadow p-4 lg:p-6 mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-secondary-800 mb-2">
          {product.title}
        </h1>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center">
            {renderRatingStars(product.rating)}
            <span className="ml-1 text-sm text-gray-600">({product.rating})</span>
          </div>
          
          <div className="text-sm text-gray-600">
            {product.reviewCount} отзывов
          </div>
          
          <div className="text-sm text-gray-600">
            Арт: {product.article}
          </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Product images */}
          <div className="lg:w-2/5">
            <div className="mb-2 border rounded-lg overflow-hidden">
              <img 
                src={product.images[selectedImage]} 
                alt={product.title}
                className="w-full h-64 md:h-80 object-contain"
              />
            </div>
            
            <div className="flex gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border rounded overflow-hidden ${
                    selectedImage === index ? 'border-primary-600' : 'border-gray-200'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${product.title} ${index + 1}`}
                    className="w-16 h-16 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          
          {/* Product info */}
          <div className="lg:w-3/5">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                {/* Brief specifications */}
                <div className="mb-4">
                  <h3 className="font-medium text-secondary-800 mb-2">Характеристики:</h3>
                  <ul className="text-sm space-y-1">
                    {product.specifications.slice(0, 4).map((spec, index) => (
                      <li key={index} className="flex">
                        <span className="text-gray-600 mr-2">{spec.name}:</span>
                        <span className="text-secondary-800">{spec.value}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="text-sm text-primary-700 hover:text-primary-800 mt-2">
                    Все характеристики
                  </button>
                </div>
                
                {/* Delivery info */}
                <div className="mb-4">
                  <h3 className="font-medium text-secondary-800 mb-2">Доставка:</h3>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-center">
                      <Truck size={16} className="mr-2 text-gray-600" />
                      <span>Доставка по городу: от 300 ₽</span>
                    </li>
                    <li className="flex items-center">
                      <Clock size={16} className="mr-2 text-gray-600" />
                      <span>Срок доставки: 1-2 дня</span>
                    </li>
                  </ul>
                </div>
                
                {/* Payment methods */}
                <div>
                  <h3 className="font-medium text-secondary-800 mb-2">Способы оплаты:</h3>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-center">
                      <CreditCard size={16} className="mr-2 text-gray-600" />
                      <span>Оплата картой при получении</span>
                    </li>
                    <li className="flex items-center">
                      <CreditCard size={16} className="mr-2 text-gray-600" />
                      <span>Оплата онлайн на сайте</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              {/* Buy section */}
              <div className="md:w-72 border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-secondary-800">
                      {product.price.toLocaleString()} ₽
                    </div>
                    
                    {product.oldPrice && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500 line-through">
                          {product.oldPrice.toLocaleString()} ₽
                        </span>
                        <span className="text-sm text-primary-700">
                          Скидка {product.discount}%
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className={product.inStock ? 'text-green-600' : 'text-gray-500'}>
                    {product.inStock ? 'В наличии' : 'Под заказ'}
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="quantity" className="text-sm text-gray-700">
                      Количество:
                    </label>
                    
                    <div className="flex border rounded-md">
                      <button
                        onClick={() => handleQuantityChange(quantity - 1)}
                        disabled={quantity <= 1}
                        className="px-2 py-1 border-r text-gray-700 disabled:text-gray-400"
                      >
                        <Minus size={16} />
                      </button>
                      
                      <input
                        id="quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                        className="w-10 text-center border-none focus:outline-none focus:ring-0"
                      />
                      
                      <button
                        onClick={() => handleQuantityChange(quantity + 1)}
                        className="px-2 py-1 border-l text-gray-700"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <button
                    onClick={() => addItem(product, quantity)}
                    disabled={!product.inStock}
                    className="w-full py-2 px-4 bg-primary-700 text-white rounded-md hover:bg-primary-800 disabled:bg-gray-300 disabled:text-gray-500 flex items-center justify-center"
                  >
                    <ShoppingCart size={16} className="mr-2" />
                    В корзину
                  </button>
                  
                  <button className="w-full py-2 px-4 border border-gray-300 text-secondary-700 rounded-md hover:bg-gray-50 flex items-center justify-center">
                    <Heart size={16} className="mr-2" />
                    В избранное
                  </button>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-start mb-2">
                    <ShieldCheck size={16} className="mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">
                      Гарантия 14 дней на возврат товара
                    </span>
                  </div>
                  
                  <div className="flex items-start">
                    <Truck size={16} className="mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">
                      Бесплатная доставка при заказе от 5000 ₽
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="bg-white rounded-lg shadow mb-6 overflow-hidden">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('description')}
            className={`px-4 py-3 text-sm font-medium ${
              activeTab === 'description'
                ? 'border-b-2 border-primary-700 text-primary-700'
                : 'text-gray-600 hover:text-primary-700'
            }`}
          >
            Описание
          </button>
          
          <button
            onClick={() => setActiveTab('specifications')}
            className={`px-4 py-3 text-sm font-medium ${
              activeTab === 'specifications'
                ? 'border-b-2 border-primary-700 text-primary-700'
                : 'text-gray-600 hover:text-primary-700'
            }`}
          >
            Характеристики
          </button>
          
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-3 text-sm font-medium ${
              activeTab === 'reviews'
                ? 'border-b-2 border-primary-700 text-primary-700'
                : 'text-gray-600 hover:text-primary-700'
            }`}
          >
            Отзывы ({product.reviewCount})
          </button>
        </div>
        
        <div className="p-4 lg:p-6">
          {activeTab === 'description' && (
            <div className="text-gray-700">
              <p>{product.description}</p>
              <p className="mt-4">
                Shell Helix Ultra используется для самых современных двигателей, работающих в экстремальных условиях эксплуатации. Подходит для бензиновых и дизельных двигателей, а также двигателей, работающих на сжиженном нефтяном газе, и может использоваться с биодизелем и смесью бензина/этанола.
              </p>
              <h3 className="font-medium mt-4 mb-2">Преимущества:</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Максимальная защита двигателя от износа и отложений</li>
                <li>Экономия топлива и низкий расход масла</li>
                <li>Увеличенный интервал замены масла</li>
                <li>Совместимость с системами очистки выхлопных газов</li>
              </ul>
            </div>
          )}
          
          {activeTab === 'specifications' && (
            <div>
              <table className="w-full text-sm">
                <tbody>
                  {product.specifications.map((spec, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                      <td className="py-2 px-4 border-b border-gray-200 text-gray-600">
                        {spec.name}
                      </td>
                      <td className="py-2 px-4 border-b border-gray-200 text-secondary-800">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center">
                    <div className="text-3xl font-bold text-secondary-800 mr-2">
                      {product.rating}
                    </div>
                    <div className="flex">
                      {renderRatingStars(product.rating)}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {product.reviewCount} отзывов
                  </div>
                </div>
                
                <button className="px-4 py-2 bg-primary-700 text-white rounded-md hover:bg-primary-800">
                  Написать отзыв
                </button>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <p className="text-gray-600 text-center py-8">
                  Загрузка отзывов...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Related products */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-secondary-800 mb-4">
          С этим товаром покупают
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {product.relatedProducts.map((relatedProduct) => (
            <div key={relatedProduct.id} className="product-card">
              <div className="relative">
                <a href={`/product/${relatedProduct.id}`}>
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.title}
                    className="w-full h-40 object-cover object-center"
                  />
                </a>
              </div>
              
              <div className="p-4">
                <div className="text-xs text-gray-500 mb-1">
                  Арт: {relatedProduct.article}
                </div>
                
                <a href={`/product/${relatedProduct.id}`} className="block mb-2">
                  <h3 className="text-secondary-800 font-medium hover:text-primary-700 line-clamp-2">
                    {relatedProduct.title}
                  </h3>
                </a>
                
                <div className="flex items-baseline mb-2">
                  <span className="text-lg font-bold text-secondary-800">
                    {relatedProduct.price.toLocaleString()} ₽
                  </span>
                  
                  {relatedProduct.oldPrice && (
                    <span className="ml-2 text-sm text-gray-500 line-through">
                      {relatedProduct.oldPrice.toLocaleString()} ₽
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    {relatedProduct.inStock ? (
                      <span className="text-green-600">В наличии</span>
                    ) : (
                      <span className="text-gray-500">Под заказ</span>
                    )}
                  </div>
                  
                  <button
                    className={`px-3 py-1 rounded-md ${
                      relatedProduct.inStock
                        ? 'bg-primary-700 text-white hover:bg-primary-800'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;