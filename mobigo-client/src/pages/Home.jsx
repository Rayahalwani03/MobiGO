import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchLatestProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/shared/ProductCard';
import Loading from '../components/shared/Loading';
import { FiChevronLeft, FiChevronRight, FiTruck, FiShield, FiRefreshCw, FiHeadphones, FiArrowRight } from 'react-icons/fi';

const Home = () => {
  const dispatch = useDispatch();
  const { latestProducts, loading } = useSelector((state) => state.products);
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1920&q=80',
      title: 'Latest Smartphones',
      subtitle: 'Discover the newest models from top brands',
      cta: 'Shop Phones',
      link: '/products?category=smartphone',
    },
    {
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1920&q=80',
      title: 'Premium Accessories',
      subtitle: 'Cases, chargers, and more for your devices',
      cta: 'Browse Accessories',
      link: '/products?category=accessory',
    },
    {
      image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1920&q=80',
      title: 'Deals of the Week',
      subtitle: 'Save big on selected products',
      cta: 'View Deals',
      link: '/products',
    },
  ];

  useEffect(() => {
    dispatch(fetchLatestProducts());
  }, [dispatch]);

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  const categories = [
    { 
      name: 'Mobile Phones', 
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
      link: '/products?category=smartphone',
      subcategories: ['Smartphones', 'Budget phones', 'Flagship phones', 'Refurbished phones']
    },
    { 
      name: 'Phone Cases', 
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241e468b?w=800&q=80',
      link: '/products?category=case',
      subcategories: ['Silicone cases', 'Rugged cases', 'Clear cases', 'Leather case']
    },
    { 
      name: 'Chargers & Power', 
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&q=80',
      link: '/products?category=charger',
      subcategories: ['Wall chargers', 'Fast chargers', 'Wireless chargers', 'Power banks', 'Car chargers']
    },
    { 
      name: 'Cables', 
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80',
      link: '/products?category=cable',
      subcategories: ['USB-C cables', 'Lightning cables', 'Micro USB', 'Multi cables']
    },
    { 
      name: 'Audio', 
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      link: '/products?category=audio',
      subcategories: ['Earbuds', 'Wireless headphones', 'Gaming headsets', 'Speakers']
    },
    { 
      name: 'Screen Protection', 
      image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',
      link: '/products?category=screen',
      subcategories: ['Tempered glass', 'Privacy screen protectors', 'Camera lens protectors']
    },
    { 
      name: 'Smart Accessories', 
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      link: '/products?category=smart',
      subcategories: ['Smart watches', 'Fitness bands', 'Smart trackers']
    },
    { 
      name: 'Storage & SIM', 
      image: 'https://images.unsplash.com/photo-1591488320449-440659c3a4f7?w=800&q=80',
      link: '/products?category=storage',
      subcategories: ['Memory cards', 'USB flash', 'SIM tools']
    },
  ];

  const SectionTitle = ({ children, viewAllLink }) => (
    <div className="flex items-center justify-between mb-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{children}</h2>
      {viewAllLink && (
        <Link
          to={viewAllLink}
          className="flex items-center space-x-1 text-[#3B82F6] hover:text-[#2563EB] text-sm font-semibold transition-colors"
        >
          <span>View All</span>
          <FiArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero Banner with Auto-scroll */}
      <section className="relative bg-gray-800 h-[420px] sm:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          {carouselSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            </div>
          ))}
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
              {carouselSlides[currentSlide].title}
            </h1>
            <p className="text-lg text-gray-200 mb-6">
              {carouselSlides[currentSlide].subtitle}
            </p>
            <Link
              to={carouselSlides[currentSlide].link}
              className="inline-flex items-center space-x-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white px-8 py-3.5 rounded-lg font-semibold transition-colors shadow-lg"
            >
              <span>{carouselSlides[currentSlide].cta}</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-2 transition-all z-10"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-2 transition-all z-10"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/40 w-2'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiTruck className="w-5 h-5 text-[#3B82F6]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Free Shipping</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiShield className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Secure Payment</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">100% protected</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiRefreshCw className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Easy Returns</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiHeadphones className="w-5 h-5 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">24/7 Support</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">We're here to help</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="py-12 sm:py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle viewAllLink="/products">Latest Products</SectionTitle>
          {loading ? (
            <Loading />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {latestProducts?.slice(0, 8).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Explore our products Section */}
      <section className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle viewAllLink="/products">Shop by Category</SectionTitle>

          {/* Category Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.link}
                className="relative group overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-[#3B82F6] transition-all rounded-xl shadow-sm hover:shadow-lg"
              >
                <div className="aspect-square relative overflow-hidden rounded-t-xl">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-xl sm:text-2xl font-bold text-white">
                    {category.name}
                  </h3>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="mb-2">
                    <div className="flex flex-wrap gap-1">
                      {category.subcategories.slice(0, 3).map((sub, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded">
                          {sub}
                        </span>
                      ))}
                      {category.subcategories.length > 3 && (
                        <span className="text-xs text-gray-400">+{category.subcategories.length - 3}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-[#3B82F6] text-sm font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Shop now</span>
                    <FiArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA Banner */}
      <section className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Get notified about new arrivals, exclusive deals, and the latest mobile accessories.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="w-full sm:w-auto bg-white text-[#3B82F6] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
