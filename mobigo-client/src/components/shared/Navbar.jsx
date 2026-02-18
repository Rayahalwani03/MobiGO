import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { signout } from '../../redux/slices/authSlice';
import { fetchWishlist } from '../../redux/slices/wishlistSlice';
import { fetchCart } from '../../redux/slices/cartSlice';
import { 
  FiShoppingCart, 
  FiUser, 
  FiLogOut, 
  FiMenu, 
  FiX, 
  FiSearch, 
  FiHeart, 
  FiShield, 
  FiSun, 
  FiMoon, 
  FiChevronDown, 
  FiMapPin, 
  FiPackage,
  FiHome,
  FiGrid,
  FiSmartphone,
  FiZap,
  FiLink,
  FiHeadphones,
  FiCpu,
  FiArrowLeft
} from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.cart);
  const wishlistItems = useSelector((state) => state.wishlist?.items) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Check if we can go back (not on homepage)
  const canGoBack = location.pathname !== '/';
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false; // Default to light mode
  });
  const dropdownRef = useRef(null);
  const categoriesRef = useRef(null);
  const searchRef = useRef(null);

  const cartItemCount = products?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const wishlistCount = wishlistItems?.length || 0;

  const categories = [
    { name: 'Mobile Phones', value: 'smartphone', icon: FiSmartphone },
    { name: 'Phone Cases', value: 'case', icon: FiPackage },
    { name: 'Chargers & Power', value: 'charger', icon: FiZap },
    { name: 'Cables', value: 'cable', icon: FiLink },
    { name: 'Audio', value: 'audio', icon: FiHeadphones },
    { name: 'Screen Protection', value: 'screen', icon: FiShield },
    { name: 'Smart Accessories', value: 'smart', icon: FiCpu },
    { name: 'Storage & SIM', value: 'storage', icon: FiPackage },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch wishlist and cart when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchWishlist());
      dispatch(fetchCart());
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
      if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
        setCategoriesOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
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

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSignout = async () => {
    await dispatch(signout());
    navigate('/');
    setProfileDropdownOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <>
    <nav 
      className={`glass-effect fixed top-0 left-0 right-0 z-[100] transition-shadow duration-300 ${
        scrolled 
          ? 'shadow-md dark:shadow-space border-b border-gray-200 dark:border-space-gray/50' 
          : 'border-b border-gray-200/50 dark:border-space-gray/30'
      }`}
      id="main-navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0, 
        right: 0,
        width: '100%',
        zIndex: 1000,
        transform: 'translate3d(0, 0, 0)',
        willChange: 'auto',
        margin: 0,
        marginTop: 0,
        padding: 0,
        paddingTop: 0,
        boxSizing: 'border-box',
        maxWidth: '100vw',
        overflow: 'visible'
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8" style={{ marginTop: 0, paddingTop: 0 }}>
        {/* Main Navigation Bar */}
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4" style={{ marginTop: 0, paddingTop: 0 }}>
          {/* Back Button and Logo */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {canGoBack && (
              <button
                onClick={() => {
                  if (window.history.length > 1) {
                    navigate(-1);
                  } else {
                    navigate('/');
                  }
                }}
                className="p-2 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors touch-manipulation"
                style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                aria-label="Go back"
                title="Go back"
              >
                <FiArrowLeft className="w-5 h-5" />
              </button>
            )}
            <Link 
              to="/" 
              className="flex items-center space-x-2 group"
              aria-label="MobiGO Home"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-nature-sky to-nature-leaf dark:from-aurora-cyan dark:to-aurora-violet rounded-lg flex items-center justify-center shadow-nature dark:shadow-neon-sm group-hover:shadow-lg dark:group-hover:shadow-neon transition-all" aria-hidden="true">
                <FiGrid className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-display font-bold text-nature-sky dark:neon-text hidden xs:block">
                MobiGO
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
            <Link
              to="/"
              className="px-4 py-2 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan transition-colors font-medium rounded-lg hover:bg-nature-cloudDark dark:hover:bg-space-slate/50"
            >
              Home
            </Link>
            <div className="relative" ref={categoriesRef}>
              <button
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setCategoriesOpen(false);
                  }
                }}
                className="px-4 py-2 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan transition-colors font-medium rounded-lg hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2"
                aria-expanded={categoriesOpen}
                aria-haspopup="true"
                aria-label="Categories menu"
                title="Browse product categories"
              >
                <span>Categories</span>
                <FiChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {categoriesOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-64 glass-effect rounded-xl shadow-lg dark:shadow-space border border-gray-200 dark:border-space-gray/50 py-2 z-50"
                  role="menu"
                  aria-label="Product categories"
                >
                  <div className="grid grid-cols-2 gap-1 p-2">
                    {categories.map((cat) => {
                      return (
                        <Link
                          key={cat.value}
                          to={`/products?category=${cat.value}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="px-3 py-2 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan"
                          role="menuitem"
                          aria-label={`Browse ${cat.name} products`}
                        >
                          <span className="text-sm">{cat.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <Link
              to="/products"
              className="px-4 py-2 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan transition-colors font-medium rounded-lg hover:bg-nature-cloudDark dark:hover:bg-space-slate/50"
            >
              All Products
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-4" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="relative w-full" role="search" aria-label="Search products">
              <label htmlFor="desktop-search" className="sr-only">Search products</label>
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-space-light w-5 h-5" aria-hidden="true" />
              <input
                id="desktop-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-white dark:bg-space-slate border border-gray-300 dark:border-space-gray rounded-lg text-nature-text dark:text-gray-100 placeholder-gray-500 dark:placeholder-space-light focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:border-nature-sky dark:focus:border-aurora-cyan transition-all"
                aria-label="Search products"
                aria-describedby="search-description"
              />
              <span id="search-description" className="sr-only">Type to search for products by name, brand, or category</span>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Mobile Search Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-3 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2"
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              title={searchOpen ? "Close search" : "Open search"}
              style={{ minWidth: '44px', minHeight: '44px' }}
            >
              <FiSearch className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-3 text-nature-text dark:text-gray-300 hover:text-red-500 dark:hover:text-aurora-magenta hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2"
              style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount} item${wishlistCount !== 1 ? 's' : ''}` : ''}`}
              title={`Wishlist${wishlistCount > 0 ? ` (${wishlistCount} item${wishlistCount !== 1 ? 's' : ''})` : ''}`}
            >
              <FiHeart className="w-5 h-5" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 dark:bg-aurora-magenta text-white dark:text-space-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md dark:shadow-neon-sm" aria-hidden="true">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-3 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2"
              style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              aria-label={`Shopping cart${cartItemCount > 0 ? `, ${cartItemCount} item${cartItemCount !== 1 ? 's' : ''}` : ''}`}
              title={`Shopping cart${cartItemCount > 0 ? ` (${cartItemCount} item${cartItemCount !== 1 ? 's' : ''})` : ''}`}
            >
              <FiShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-nature-sky dark:bg-aurora-cyan text-white dark:text-space-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md dark:shadow-neon-sm" aria-hidden="true">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Profile Dropdown (desktop icon area) */}
            {isAuthenticated && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setProfileDropdownOpen(false);
                    }
                  }}
                  className="p-3 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2"
                  style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  aria-expanded={profileDropdownOpen}
                  aria-haspopup="true"
                  aria-label={`User menu${user?.username ? ` for ${user.username}` : ''}`}
                  title={`User menu${user?.username ? ` for ${user.username}` : ''}`}
                >
                  <FiUser className="w-5 h-5" aria-hidden="true" />
                </button>
                {profileDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 glass-effect rounded-xl shadow-lg dark:shadow-space border border-gray-200 dark:border-space-gray/50 py-2 z-50"
                    role="menu"
                    aria-label="User account menu"
                  >
                    <div className="px-4 py-3 border-b border-gray-200 dark:border-space-gray/50 mb-1" role="none">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate" aria-label={`Logged in as ${user?.username || 'user'}`}>{user?.username}</p>
                      <p className="text-xs text-gray-500 dark:text-space-light truncate">{user?.email}</p>
                    </div>
                    {user?.role === 'admin' && (
                      <>
                        <Link
                          to="/admin/dashboard"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center space-x-2 px-4 py-2 text-nature-sky dark:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan"
                          role="menuitem"
                          aria-label="Admin Panel"
                        >
                          <FiShield className="w-4 h-4" aria-hidden="true" />
                          <span>Admin Panel</span>
                        </Link>
                        <div className="border-t border-gray-200 dark:border-space-gray/50 my-1" role="separator"></div>
                      </>
                    )}
                    <Link
                      to="/profile"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan"
                      role="menuitem"
                      aria-label="View profile"
                    >
                      <FiUser className="w-4 h-4" aria-hidden="true" />
                      <span>Profile</span>
                    </Link>
                    <Link
                      to="/profile?tab=orders"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan"
                      role="menuitem"
                      aria-label="View my orders"
                    >
                      <FiPackage className="w-4 h-4" aria-hidden="true" />
                      <span>My Orders</span>
                    </Link>
                    <Link
                      to="/profile?tab=addresses"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan"
                      role="menuitem"
                      aria-label="Manage addresses"
                    >
                      <FiMapPin className="w-4 h-4" aria-hidden="true" />
                      <span>Addresses</span>
                    </Link>
                    <div className="border-t border-gray-200 dark:border-space-gray/50 my-1" role="separator"></div>
                    <button
                      onClick={handleSignout}
                      className="w-full text-left flex items-center space-x-2 px-4 py-2 text-nature-text dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-space-slate/50 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                      role="menuitem"
                      aria-label="Sign out"
                    >
                      <FiLogOut className="w-4 h-4" aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Theme Toggle */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {isDarkMode ? <FiSun className="w-5 h-5" aria-hidden="true" /> : <FiMoon className="w-5 h-5" aria-hidden="true" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-3 text-nature-text dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 rounded-lg transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              title={mobileMenuOpen ? "Close menu" : "Open menu"}
              style={{ minWidth: '44px', minHeight: '44px' }}
            >
              {mobileMenuOpen ? <FiX className="w-6 h-6" aria-hidden="true" /> : <FiMenu className="w-6 h-6" aria-hidden="true" />}
            </button>

            {/* Sign In button - always at far right of icons when not authenticated (desktop) */}
            {!isAuthenticated && (
              <Link
                to="/signin"
                className="hidden md:flex px-4 py-3 bg-nature-sky dark:bg-aurora-cyan hover:bg-blue-500 dark:hover:bg-aurora-blue text-white dark:text-space-dark font-semibold rounded-lg transition-all shadow-md dark:shadow-neon-sm hover:shadow-lg dark:hover:shadow-neon touch-manipulation text-sm sm:text-base"
                style={{ minHeight: '44px', alignItems: 'center' }}
              >
                Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearchSubmit} className="relative" role="search" aria-label="Search products">
              <label htmlFor="mobile-search" className="sr-only">Search products</label>
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-space-light w-5 h-5" aria-hidden="true" />
              <input
                id="mobile-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-white dark:bg-space-slate border border-gray-300 dark:border-space-gray rounded-lg text-nature-text dark:text-gray-100 placeholder-gray-500 dark:placeholder-space-light focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:border-nature-sky dark:focus:border-aurora-cyan transition-all"
                aria-label="Search products"
                aria-describedby="mobile-search-description"
                autoFocus
              />
              <span id="mobile-search-description" className="sr-only">Type to search for products by name, brand, or category</span>
            </form>
          </div>
        )}

      </div>
    </nav>
    
    {/* Mobile Menu - Slide-in drawer from left */}
    <div 
      className={`mobile-menu-overlay fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
        mobileMenuOpen ? 'opacity-100 z-[10000]' : 'opacity-0 -z-10 pointer-events-none'
      }`}
      onClick={() => setMobileMenuOpen(false)}
      style={{ zIndex: mobileMenuOpen ? 10000 : -1 }}
    />
    <div 
      className={`mobile-menu-content lg:hidden fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-white dark:bg-space-dark shadow-2xl overflow-y-auto transition-transform duration-300 ease-out ${
        mobileMenuOpen ? 'translate-x-0 z-[10001]' : '-translate-x-full z-[10001]'
      }`}
      style={{ zIndex: 10001 }}
    >
      {/* Header with close button */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-space-gray/50 bg-white dark:bg-space-dark sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-nature-sky to-nature-leaf dark:from-aurora-cyan dark:to-aurora-violet rounded-lg flex items-center justify-center">
            <FiGrid className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-display font-bold text-nature-sky dark:neon-text">MobiGO</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-space-slate rounded-lg transition-colors touch-manipulation"
          style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <FiX className="w-6 h-6" />
        </button>
      </div>

      <div className="flex flex-col py-2">
        {/* Main Navigation */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center space-x-3 px-6 py-4 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors text-base font-medium"
        >
          <FiHome className="w-5 h-5" />
          <span>Home</span>
        </Link>
        
        <Link
          to="/products"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center space-x-3 px-6 py-4 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors text-base font-medium"
        >
          <FiGrid className="w-5 h-5" />
          <span>All Products</span>
        </Link>

        {/* Collapsible Categories */}
        <button
          onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
          className="flex items-center justify-between px-6 py-4 text-gray-700 dark:text-gray-300 hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors text-base font-medium"
        >
          <div className="flex items-center space-x-3">
            <FiGrid className="w-5 h-5" />
            <span>Categories</span>
          </div>
          <FiChevronDown className={`w-5 h-5 transition-transform duration-200 ${mobileCategoriesOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {mobileCategoriesOpen && (
          <div className="bg-gray-50 dark:bg-space-navy">
            {categories.map((cat) => {
              return (
                <Link
                  key={cat.value}
                  to={`/products?category=${cat.value}`}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setMobileCategoriesOpen(false);
                  }}
                  className="block px-12 py-3 text-gray-600 dark:text-gray-400 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors text-sm"
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>
        )}

        {/* User Section */}
        <div className="border-t border-gray-200 dark:border-space-gray/50 mt-2 pt-2">
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <Link
                  to="/admin/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-6 py-4 text-nature-sky dark:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors text-base font-medium"
                >
                  <FiShield className="w-5 h-5" />
                  <span>Admin Panel</span>
                </Link>
              )}
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-3 px-6 py-4 text-gray-700 dark:text-gray-300 hover:text-nature-sky dark:hover:text-aurora-cyan hover:bg-nature-cloudDark dark:hover:bg-space-slate/50 transition-colors text-base font-medium"
              >
                <FiUser className="w-5 h-5" />
                <span>My Account</span>
              </Link>
              <button
                onClick={() => {
                  handleSignout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left flex items-center space-x-3 px-6 py-4 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-space-slate/50 transition-colors text-base font-medium"
              >
                <FiLogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link
              to="/signin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center space-x-2 px-6 py-4 bg-nature-sky dark:bg-aurora-cyan text-white dark:text-space-dark font-semibold rounded-lg mx-4 my-2 transition-all shadow-md dark:shadow-neon-sm"
            >
              <FiUser className="w-5 h-5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </div>
    </>
  );
};

export default Navbar;
