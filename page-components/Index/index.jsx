import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { 
  MagnifyingGlassIcon, 
  ShoppingCartIcon, 
  UserIcon,
  HeartIcon,
  StarIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Footer from '@/components/Footer/Footer';

export const Index = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Sample product data
  const featuredProducts = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.5,
      reviews: 1247,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
      category: "Electronics",
      isPrime: true
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      price: 199.99,
      originalPrice: 299.99,
      rating: 4.3,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
      category: "Electronics",
      isPrime: true
    },
    {
      id: 3,
      name: "Organic Cotton T-Shirt",
      price: 24.99,
      originalPrice: 39.99,
      rating: 4.7,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
      category: "Clothing",
      isPrime: false
    },
    {
      id: 4,
      name: "Kitchen Blender Set",
      price: 79.99,
      originalPrice: 119.99,
      rating: 4.2,
      reviews: 334,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
      category: "Home & Kitchen",
      isPrime: true
    }
  ];

  const categories = [
    { name: "Electronics", icon: "📱", color: "bg-blue-500" },
    { name: "Clothing", icon: "👕", color: "bg-green-500" },
    { name: "Home & Kitchen", icon: "🏠", color: "bg-yellow-500" },
    { name: "Books", icon: "📚", color: "bg-red-500" },
    { name: "Sports", icon: "⚽", color: "bg-purple-500" },
    { name: "Beauty", icon: "💄", color: "bg-pink-500" },
    { name: "Toys", icon: "🧸", color: "bg-indigo-500" },
    { name: "Automotive", icon: "🚗", color: "bg-gray-500" }
  ];

  const bannerImages = [
    "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop"
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-orange-600">ShopMax</h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Right Navigation */}
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => router.push('/products')}
                className="flex items-center space-x-1 text-gray-700 hover:text-orange-600"
              >
                <span className="hidden md:block">Products</span>
              </button>
              <button className="flex items-center space-x-1 text-gray-700 hover:text-orange-600">
                <UserIcon className="h-6 w-6" />
                <span className="hidden md:block">Account</span>
              </button>
              <button className="flex items-center space-x-1 text-gray-700 hover:text-orange-600">
                <HeartIcon className="h-6 w-6" />
                <span className="hidden md:block">Wishlist</span>
              </button>
              <button 
                onClick={() => router.push('/cart')}
                className="flex items-center space-x-1 text-gray-700 hover:text-orange-600 relative"
              >
                <ShoppingCartIcon className="h-6 w-6" />
                <span className="hidden md:block">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Hero Banner */}
        <div className="mb-8">
          <Slider {...sliderSettings} className="rounded-lg overflow-hidden">
            {bannerImages.map((image, index) => (
              <div key={index}>
                <img 
                  src={image} 
                  alt={`Banner ${index + 1}`}
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* Categories */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-2`}>
                  {category.icon}
                </div>
                <p className="text-sm font-medium text-gray-700">{category.name}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <button className="text-orange-600 hover:text-orange-700 font-medium flex items-center">
              View all
              <ArrowRightIcon className="h-4 w-4 ml-1" />
            </button>
          </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {featuredProducts.map((product) => (
                 <motion.div
                   key={product.id}
                   whileHover={{ y: -5 }}
                   className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden cursor-pointer"
                   onClick={() => router.push(`/product/${product.id}`)}
                 >
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  {product.isPrime && (
                    <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                      Prime
                    </div>
                  )}
                  <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                    <HeartIcon className="h-5 w-5" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon 
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
                  </div>
                  <div className="flex items-center mb-3">
                    <span className="text-lg font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                                     <button 
                     onClick={(e) => {
                       e.stopPropagation();
                       setCartCount(prev => prev + 1);
                     }}
                     className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors"
                   >
                     Add to Cart
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 text-center">
              <TruckIcon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Free Shipping</h3>
              <p className="text-gray-600">Free delivery on orders over $25</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <ShieldCheckIcon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Payment</h3>
              <p className="text-gray-600">100% secure payment processing</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <StarIcon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Best Quality</h3>
              <p className="text-gray-600">Quality products guaranteed</p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};
