import { 
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">ShopMax</h3>
            <p className="text-gray-400 mb-4">
              Your one-stop destination for all your shopping needs. Quality products, competitive prices, and excellent service.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-gray-400">
                <EnvelopeIcon className="h-4 w-4 mr-2" />
                <span>support@shopmax.com</span>
              </div>
              <div className="flex items-center text-gray-400">
                <PhoneIcon className="h-4 w-4 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPinIcon className="h-4 w-4 mr-2" />
                <span>123 Commerce St, City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="/products" className="text-gray-400 hover:text-white transition-colors">Products</a></li>
              <li><a href="/cart" className="text-gray-400 hover:text-white transition-colors">Cart</a></li>
              <li><a href="/checkout" className="text-gray-400 hover:text-white transition-colors">Checkout</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><a href="/help" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="/returns" className="text-gray-400 hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="/shipping" className="text-gray-400 hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="/track-order" className="text-gray-400 hover:text-white transition-colors">Track Order</a></li>
              <li><a href="/size-guide" className="text-gray-400 hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Shop by Category</h3>
            <ul className="space-y-2">
              <li><a href="/category/electronics" className="text-gray-400 hover:text-white transition-colors">Electronics</a></li>
              <li><a href="/category/clothing" className="text-gray-400 hover:text-white transition-colors">Clothing</a></li>
              <li><a href="/category/home" className="text-gray-400 hover:text-white transition-colors">Home & Kitchen</a></li>
              <li><a href="/category/sports" className="text-gray-400 hover:text-white transition-colors">Sports</a></li>
              <li><a href="/category/books" className="text-gray-400 hover:text-white transition-colors">Books</a></li>
              <li><a href="/category/beauty" className="text-gray-400 hover:text-white transition-colors">Beauty</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 ShopMax. All rights reserved.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="/cookies" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;