import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white">
              MobieGO
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
              Your one-stop shop for smartphones, accessories, and everything mobile.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2.5">
              <li><Link to="/products?category=smartphone" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Mobile Phones</Link></li>
              <li><Link to="/products?category=case" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Phone Cases</Link></li>
              <li><Link to="/products?category=charger" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Chargers & Power</Link></li>
              <li><Link to="/products?category=audio" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Audio</Link></li>
              <li><Link to="/products" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">All Products</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Help Center</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors">Order Tracking</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <FiMail className="w-4 h-4 flex-shrink-0" />
                <span>support@mobiego.com</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <FiPhone className="w-4 h-4 flex-shrink-0" />
                <span>+90 (216) 400-2222</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <FiMapPin className="w-4 h-4 flex-shrink-0" />
                <span>Istanbul, Turkey</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-6 flex flex-wrap justify-between items-center gap-4">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} MobieGO. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-sm text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
