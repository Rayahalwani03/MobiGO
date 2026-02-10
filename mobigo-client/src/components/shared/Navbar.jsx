import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { signout } from '../../redux/slices/authSlice';
import { FiShoppingCart, FiUser, FiLogOut, FiMenu, FiX, FiSearch, FiHeart, FiShield, FiSun, FiMoon, FiChevronDown, FiMapPin, FiPackage } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.cart);
  const wishlistItems = useSelector((state) => state.wishlist?.items) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const dropdownRef = useRef(null);
  const categoriesRef = useRef(null);

  const cartItemCount = products?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const wishlistCount = wishlistItems?.length || 0;

  const categories = [
    { name: 'Mobile Phones', value: 'smartphone' },
    { name: 'Phone Cases', value: 'case' },
    { name: 'Chargers & Power', value: 'charger' },
    { name: 'Cables', value: 'cable' },
    { name: 'Audio', value: 'audio' },
    { name: 'Screen Protection', value: 'screen' },
    { name: 'Smart Accessories', value: 'smart' },
    { name: 'Storage & SIM', value: 'storage' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
      if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleSignout = async () => {
    await dispatch(signout());
    navigate('/');
    setProfileDropdownOpen(false);
  };

  return (
    <nav 
      className={`bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'opacity-95 shadow-sm' : 'opacity-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Logo left --- Theme, Wishlist, Profile right */}
        <div className="flex items-center justify-between h-12 border-b border-gray-200 dark:border-gray-800">
          <Link to="/" className="text-2xl font-bold text-gray-900 dark:text-white">
            MobieGO
          </Link>

          <div className="flex items-center space-x-1">
            {/* Theme Toggle */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <FiSun className="w-[18px] h-[18px]" /> : <FiMoon className="w-[18px] h-[18px]" />}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <FiHeart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <FiUser className="w-[18px] h-[18px]" />
                </button>
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl py-2 z-50">
                    {/* User info */}
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 mb-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.username}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center space-x-2"
                    >
                      <FiUser className="w-4 h-4" />
                      <span>Profile</span>
                    </Link>
                    <Link
                      to="/profile?tab=orders"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center space-x-2"
                    >
                      <FiPackage className="w-4 h-4" />
                      <span>My Orders</span>
                    </Link>
                    <Link
                      to="/profile?tab=addresses"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center space-x-2"
                    >
                      <FiMapPin className="w-4 h-4" />
                      <span>Addresses</span>
                    </Link>
                    {user?.role === 'admin' && (
                      <>
                        <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                        <Link
                          to="/admin/dashboard"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="px-4 py-2 text-[#3B82F6] hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-[#2563EB] transition-colors flex items-center space-x-2"
                        >
                          <FiShield className="w-4 h-4" />
                          <span>Admin Panel</span>
                        </Link>
                      </>
                    )}
                    <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                    <button
                      onClick={handleSignout}
                      className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 transition-colors flex items-center space-x-2"
                    >
                      <FiLogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/signin"
                className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <FiUser className="w-[18px] h-[18px]" />
              </Link>
            )}
          </div>
        </div>

        {/* Bottom Row: Categories, Search, Cart */}
        <div className="flex items-center h-14 gap-3">
          {/* Categories Button with Dropdown */}
          <div className="relative" ref={categoriesRef}>
            <button
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-4 py-2 flex items-center space-x-2 transition-colors rounded"
            >
              <FiMenu className="w-5 h-5" />
              <span className="font-medium hidden sm:inline">Categories</span>
              <FiChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 mt-2 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl py-2 z-50">
                <Link
                  to="/products"
                  onClick={() => setCategoriesOpen(false)}
                  className="block px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#3B82F6] transition-colors font-medium"
                >
                  All Products
                </Link>
                <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                {categories.map((cat) => (
                  <Link
                    key={cat.value}
                    to={`/products?category=${cat.value}`}
                    onClick={() => setCategoriesOpen(false)}
                    className="block px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#3B82F6] transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 pl-10 pr-4 py-2 text-gray-900 dark:text-gray-100 placeholder-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
              />
            </div>
          </div>

          {/* Cart Section */}
          <Link
            to="/cart"
            className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 px-4 py-2 min-w-[160px] hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors rounded"
          >
            <div className="flex items-center space-x-2">
              <FiShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <span className="font-medium text-gray-700 dark:text-gray-300 hidden sm:inline">My cart</span>
            </div>
            {cartItemCount > 0 && (
              <span className="bg-[#3B82F6] text-white text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center ml-2">
                {cartItemCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 dark:text-gray-400"
          >
            {mobileMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-col space-y-4">
              <Link
                to="/products"
                className="text-gray-700 dark:text-gray-300 hover:text-[#3B82F6] transition-colors duration-200 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                to="/wishlist"
                className="text-gray-700 dark:text-gray-300 hover:text-[#3B82F6] transition-colors duration-200 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Wishlist
              </Link>
              {isAuthenticated && user?.role === 'admin' && (
                <Link
                  to="/admin/dashboard"
                  className="text-gray-700 dark:text-gray-300 hover:text-[#3B82F6] transition-colors duration-200 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
