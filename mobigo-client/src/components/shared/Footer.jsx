import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto relative" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2 rounded" aria-label="MobiGO Home">
              MobieGO
            </Link>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 sm:mt-3 leading-relaxed">
              Your go-to place for phones, cases, chargers, and all mobile accessories.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Shop links">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Shop</h2>
            <ul className="space-y-2.5">
              <li><Link to="/products?category=smartphone" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Mobile Phones</Link></li>
              <li><Link to="/products?category=case" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Phone Cases</Link></li>
              <li><Link to="/products?category=charger" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Chargers & Power</Link></li>
              <li><Link to="/products?category=audio" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Audio</Link></li>
              <li><Link to="/products" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">All Products</Link></li>
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support links">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Support</h2>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Help Center</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Shipping</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Returns</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">Track Order</a></li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Contact</h2>
            <address className="space-y-2.5 not-italic">
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <FiMail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:support@mobiego.com" className="hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">support@mobiego.com</a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <FiPhone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+902164002222" className="hover:text-[#3B82F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">+90 (216) 400-2222</a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <FiMapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>Istanbul, Turkey</span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-6 sm:mt-8 pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} MobieGO. All rights reserved.
          </p>
          <nav aria-label="Footer legal links" className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6">
            <a href="#" className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-manipulation py-1 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded" style={{ minHeight: '44px', display: 'flex', alignItems: 'center' }} aria-label="Privacy Policy">Privacy Policy</a>
            <a href="#" className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-manipulation py-1 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded" style={{ minHeight: '44px', display: 'flex', alignItems: 'center' }} aria-label="Terms of Service">Terms of Service</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
