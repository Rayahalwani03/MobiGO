import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchLatestProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/shared/ProductCard';
import Loading from '../components/shared/Loading';
import { 
  FiChevronLeft, 
  FiChevronRight, 
  FiTruck, 
  FiShield, 
  FiRefreshCw, 
  FiHeadphones, 
  FiArrowRight,
  FiStar,
  FiCheck,
  FiTrendingUp,
  FiUsers,
  FiShoppingBag,
  FiAward,
  FiSearch,
  FiClock,
  FiTag
} from 'react-icons/fi';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Default fallback values
const defaultCarouselSlides = [
  {
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1920&q=80',
    title: 'New Smartphones',
    subtitle: 'Find the best phones from top brands',
    cta: 'Shop Now',
    link: '/products?category=smartphone',
  },
  {
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1920&q=80',
    title: 'Phone Accessories',
    subtitle: 'Cases, chargers, and everything you need',
    cta: 'Shop Accessories',
    link: '/products?category=accessory',
  },
  {
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1920&q=80',
    title: 'Weekly Deals',
    subtitle: 'Great prices on popular products',
    cta: 'See Deals',
    link: '/products',
  },
];

const defaultCategories = [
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

// Testimonials data
const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Tech Enthusiast',
    image: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    comment: 'Amazing selection and fast shipping! Found exactly what I needed for my new phone.',
  },
  {
    name: 'Michael Chen',
    role: 'Business Owner',
    image: 'https://i.pravatar.cc/150?img=2',
    rating: 5,
    comment: 'Great quality products at competitive prices. Highly recommend for all mobile accessories.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Student',
    image: 'https://i.pravatar.cc/150?img=3',
    rating: 5,
    comment: 'Love the variety and the customer service is top-notch. Will definitely shop again!',
  },
];

const Home = () => {
  const dispatch = useDispatch();
  const { latestProducts, loading } = useSelector((state) => state.products);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [carouselSlides, setCarouselSlides] = useState(defaultCarouselSlides);
  const [categories, setCategories] = useState(defaultCategories);
  const [homePageLoading, setHomePageLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchLatestProducts());
    fetchHomePageContent();
  }, [dispatch]);

  const fetchHomePageContent = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/homepage`, { withCredentials: true });
      if (data.carouselSlides && data.carouselSlides.length > 0) {
        setCarouselSlides(data.carouselSlides);
      }
      if (data.categoryImages && data.categoryImages.length > 0) {
        setCategories(data.categoryImages);
      }
    } catch (error) {
      console.error('Failed to fetch home page content:', error);
    } finally {
      setHomePageLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };
  
  // Refs for swipe handlers
  const nextSlideRef = useRef(nextSlide);
  const prevSlideRef = useRef(prevSlide);
  
  // Update refs when functions change
  useEffect(() => {
    nextSlideRef.current = nextSlide;
    prevSlideRef.current = prevSlide;
  }, [carouselSlides.length]);

  // Auto-scroll carousel
  useEffect(() => {
    if (carouselSlides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselSlides.length]);

  // Swipe support for mobile carousel
  useEffect(() => {
    if (carouselSlides.length === 0) return;
    
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;
      
      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          // Swipe left - next slide
          nextSlideRef.current();
        } else {
          // Swipe right - previous slide
          prevSlideRef.current();
        }
      }
    };

    const carouselElement = document.querySelector('[data-carousel]');
    if (carouselElement) {
      carouselElement.addEventListener('touchstart', handleTouchStart, { passive: true });
      carouselElement.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    return () => {
      if (carouselElement) {
        carouselElement.removeEventListener('touchstart', handleTouchStart);
        carouselElement.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [carouselSlides.length]);

  // Trackpad/mousepad horizontal scroll support for desktop
  useEffect(() => {
    if (carouselSlides.length === 0) return;
    
    let lastScrollTime = 0;
    const scrollCooldown = 300; // Minimum time between slide changes (ms)
    const scrollThreshold = 30; // Minimum scroll distance to trigger slide change

    const handleWheel = (e) => {
      // Only handle horizontal scrolling (deltaX)
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        // Prevent default horizontal scrolling
        e.preventDefault();
        
        const currentTime = Date.now();
        const timeSinceLastScroll = currentTime - lastScrollTime;
        
        // Only change slide if enough time has passed and scroll threshold is met
        if (timeSinceLastScroll >= scrollCooldown && Math.abs(e.deltaX) >= scrollThreshold) {
          if (e.deltaX > 0) {
            // Scroll right - next slide
            nextSlideRef.current();
          } else {
            // Scroll left - previous slide
            prevSlideRef.current();
          }
          lastScrollTime = currentTime;
        }
      }
    };

    const carouselElement = document.querySelector('[data-carousel]');
    if (carouselElement) {
      carouselElement.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (carouselElement) {
        carouselElement.removeEventListener('wheel', handleWheel);
      }
    };
  }, [carouselSlides.length]);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Newsletter subscription logic here
    alert('Thank you for subscribing!');
    setEmail('');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const SectionTitle = ({ children, viewAllLink, badge, description }) => (
    <div className="mb-4 sm:mb-6 md:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-2 flex-wrap">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-nature-text dark:text-white">{children}</h2>
            {badge && (
              <span className="px-2 sm:px-3 py-1 bg-nature-sky dark:bg-aurora-cyan text-white dark:text-space-dark text-[10px] xs:text-xs font-display font-semibold rounded-full uppercase tracking-wide">
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="text-nature-textLight dark:text-space-light text-sm sm:text-base mt-1">{description}</p>
          )}
        </div>
        {viewAllLink && (
            <Link
              to={viewAllLink}
              className="inline-flex items-center space-x-2 text-nature-sky dark:text-aurora-cyan hover:text-blue-500 dark:hover:text-aurora-blue text-xs sm:text-sm font-display font-semibold transition-all group whitespace-nowrap touch-manipulation py-2"
              style={{ minHeight: '44px' }}
            >
              <span>View All</span>
              <FiArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-nature-cloud dark:bg-space-dark min-h-screen transition-colors duration-300 w-full">
      {/* Hero Banner - Above the Fold */}
      <section className="relative bg-gradient-to-br from-nature-skyLight via-blue-50 to-nature-leafLight dark:bg-aurora-gradient dark:aurora-background h-[400px] xs:h-[450px] sm:h-[550px] md:h-[600px] lg:h-[650px] overflow-hidden" data-carousel>
        <div className="absolute inset-0">
          {carouselSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50 dark:from-black/85 dark:via-black/60 dark:to-black/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/20 to-transparent dark:hidden" />
            </div>
          ))}
        </div>
        
        {/* Hero Content - Clear Value Prop + Single CTA */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center md:justify-start">
          <div className="max-w-2xl w-full text-center md:text-left">
            <div className="mb-4 sm:mb-6 inline-flex items-center space-x-2 bg-white/95 dark:glass-effect px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-nature-sky/50 dark:border-aurora-cyan/30 backdrop-blur-sm shadow-lg">
              <FiTrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-nature-sky dark:text-aurora-cyan" />
              <span className="text-nature-sky dark:text-aurora-cyan text-xs sm:text-sm font-display font-semibold">New Products</span>
            </div>
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-3 sm:mb-4 leading-tight drop-shadow-2xl">
              {carouselSlides[currentSlide]?.title}
            </h1>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-white/95 mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto md:mx-0 drop-shadow-lg font-medium">
              {carouselSlides[currentSlide]?.subtitle}
            </p>
            <div className="flex justify-center md:justify-start">
              <Link
                to={carouselSlides[currentSlide]?.link}
                className="inline-flex items-center justify-center space-x-2 bg-nature-sky dark:bg-aurora-cyan hover:bg-nature-skyDark dark:hover:bg-aurora-blue text-white dark:text-space-dark px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-display font-bold text-sm sm:text-base md:text-lg transition-all transform hover:scale-105 shadow-lg dark:shadow-neon hover:shadow-xl dark:hover:shadow-neon touch-manipulation"
                style={{ minHeight: '44px' }}
              >
                <span>{carouselSlides[currentSlide]?.cta}</span>
                <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-2 xs:left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 backdrop-blur-md text-nature-sky dark:text-white rounded-full p-2.5 sm:p-3 transition-all z-30 shadow-lg touch-manipulation"
          aria-label="Previous slide"
          style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <FiChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-2 xs:right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 backdrop-blur-md text-nature-sky dark:text-white rounded-full p-2.5 sm:p-3 transition-all z-30 shadow-lg touch-manipulation"
          aria-label="Next slide"
          style={{ minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <FiChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-30">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 sm:h-2 rounded-full transition-all touch-manipulation ${
                index === currentSlide 
                  ? 'bg-nature-sky dark:bg-white w-8' 
                  : 'bg-nature-sky/40 dark:bg-white/40 w-2.5 sm:w-2 hover:bg-nature-sky/60 dark:hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
              style={{ minWidth: '20px', minHeight: '20px' }}
            />
          ))}
        </div>
      </section>

      {/* Trust Signals - Above the Fold */}
      <section className="bg-white dark:glass-effect border-b border-gray-200 dark:border-space-gray/50 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-nature-skyLight dark:bg-aurora-cyan/20 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-nature-sky/20 dark:border-aurora-cyan/30">
                <FiTruck className="w-5 h-5 sm:w-6 sm:h-6 text-nature-sky dark:text-aurora-cyan" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-nature-text dark:text-gray-100 truncate">Free Shipping</p>
                <p className="text-[10px] xs:text-xs text-nature-textLight dark:text-space-light">Orders over $50</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-nature-leafLight dark:bg-aurora-violet/20 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-nature-leaf/20 dark:border-aurora-violet/30">
                <FiShield className="w-5 h-5 sm:w-6 sm:h-6 text-nature-leaf dark:text-aurora-violet" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-nature-text dark:text-gray-100 truncate">Safe Payment</p>
                <p className="text-[10px] xs:text-xs text-nature-textLight dark:text-space-light">Your money is safe</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-nature-sunLight dark:bg-aurora-purple/20 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-nature-sun/20 dark:border-aurora-purple/30">
                <FiRefreshCw className="w-5 h-5 sm:w-6 sm:h-6 text-nature-sun dark:text-aurora-purple" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-nature-text dark:text-gray-100 truncate">Easy Returns</p>
                <p className="text-[10px] xs:text-xs text-nature-textLight dark:text-space-light">Return within 30 days</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-nature-skyLight dark:bg-aurora-blue/20 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-nature-sky/20 dark:border-aurora-blue/30">
                <FiHeadphones className="w-5 h-5 sm:w-6 sm:h-6 text-nature-sky dark:text-aurora-blue" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-nature-text dark:text-gray-100 truncate">24/7 Support</p>
                <p className="text-[10px] xs:text-xs text-nature-textLight dark:text-space-light">Always here to help</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search-First Design - Prominent Search */}
      <section className="bg-nature-cloudDark dark:bg-space-navy py-6 sm:py-8 border-b border-gray-200 dark:border-space-gray/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearchSubmit} className="relative">
            <FiSearch className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What are you looking for?"
                className="w-full pl-10 sm:pl-12 pr-24 sm:pr-32 py-3 sm:py-4 bg-white dark:bg-space-slate border-2 border-gray-300 dark:border-space-gray rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-space-light focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:border-nature-sky dark:focus:border-aurora-cyan text-sm sm:text-base"
                style={{ fontSize: '16px' }}
              />
              <button
                type="submit"
                className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 bg-nature-sky dark:bg-aurora-cyan hover:bg-blue-500 dark:hover:bg-aurora-blue text-white dark:text-space-dark px-4 sm:px-6 py-2 rounded-lg font-display font-semibold transition-colors shadow-md dark:shadow-neon-sm text-sm sm:text-base touch-manipulation"
                style={{ minHeight: '44px' }}
              >
                Search
              </button>
          </form>
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-nature-textLight dark:text-space-light">
            <span className="font-medium text-nature-text dark:text-gray-300">Popular:</span>
            <Link to="/products?category=smartphone" className="hover:text-nature-sky dark:hover:text-aurora-cyan transition-colors font-medium">Smartphones</Link>
            <Link to="/products?category=case" className="hover:text-nature-sky dark:hover:text-aurora-cyan transition-colors font-medium">Phone Cases</Link>
            <Link to="/products?category=charger" className="hover:text-nature-sky dark:hover:text-aurora-cyan transition-colors font-medium">Chargers</Link>
            <Link to="/products?category=audio" className="hover:text-nature-sky dark:hover:text-aurora-cyan transition-colors font-medium">Audio</Link>
          </div>
        </div>
      </section>

      {/* Featured Products - Product-First Approach */}
      <section className="py-12 sm:py-16 bg-white dark:bg-space-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            viewAllLink="/products" 
            badge="Popular"
            description="Our best-selling products"
          >
            Popular Products
          </SectionTitle>
          {loading ? (
            <Loading />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {latestProducts?.slice(0, 8).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Limited Time Offer - Conversion Hook */}
      <section className="py-8 sm:py-10 bg-gradient-to-r from-nature-sky via-nature-leaf to-nature-leafDark dark:bg-neon-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 dark:bg-space-dark/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center space-x-2 glass-effect px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-2 sm:mb-3 border border-nature-sky/30 dark:border-aurora-cyan/30">
                <FiClock className="w-3 h-3 sm:w-4 sm:h-4 text-nature-sky dark:text-aurora-cyan" />
                <span className="text-nature-sky dark:text-aurora-cyan text-xs sm:text-sm font-display font-semibold">Sale Now</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-gray-900 dark:text-white mb-2">
                Big Sale - Save Up to 50%
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                Don't miss these great deals. Limited time only.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center justify-center space-x-2 bg-white dark:bg-space-dark text-nature-sky dark:text-aurora-cyan px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-display font-bold text-sm sm:text-base hover:bg-white/90 dark:hover:bg-space-navy transition-all transform hover:scale-105 shadow-xl dark:shadow-neon whitespace-nowrap border-2 border-white/30 dark:border-aurora-cyan/50 touch-manipulation w-full sm:w-auto"
              style={{ minHeight: '44px' }}
            >
              <span>Shop Now</span>
              <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by Category - Three Product-Finding Paths */}
      <section className="py-8 sm:py-12 md:py-16 bg-nature-cloudDark dark:bg-space-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            viewAllLink="/products"
            description="Find what you need"
          >
            Shop by Category
          </SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.link}
                className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-[#3B82F6] transition-all rounded-xl shadow-sm hover:shadow-lg"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 right-4 text-xl sm:text-2xl font-bold text-white drop-shadow-lg">
                    {category.name}
                  </h3>
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {category.subcategories.slice(0, 3).map((sub, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">
                        {sub}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center space-x-1 text-nature-sky dark:text-aurora-cyan text-xs sm:text-sm font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Shop now</span>
                    <FiArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof - Testimonials */}
      <section className="py-8 sm:py-12 md:py-16 bg-white dark:bg-space-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-nature-text dark:text-white mb-2 sm:mb-3">
              What Customers Say
            </h2>
            <p className="text-nature-textLight dark:text-space-light text-sm sm:text-base px-4">
              See why thousands of happy customers choose us
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:glass-effect rounded-xl p-6 shadow-md dark:shadow-space hover:shadow-lg dark:hover:shadow-neon-sm transition-shadow border border-gray-200 dark:border-space-gray"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.comment}"
                </p>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter - Lead Generation */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-nature-sky via-nature-leaf to-nature-leafDark dark:bg-neon-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 dark:bg-space-dark/30"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 glass-effect rounded-full mb-6 border border-nature-sky/50 dark:border-aurora-cyan/50">
            <FiAward className="w-7 h-7 text-nature-sky dark:text-aurora-cyan" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-3 sm:mb-4 drop-shadow-md px-4">
            Get the Best Deals
          </h2>
          <p className="text-white/90 dark:text-gray-300 mb-6 sm:mb-8 text-sm sm:text-base max-w-2xl mx-auto drop-shadow-sm px-4">
            Sign up for our newsletter and get special offers, new products, and great deals sent to your email.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-6 sm:mb-8 px-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-lg bg-white/95 dark:glass-effect text-nature-text dark:text-white placeholder-gray-500 dark:placeholder-space-light border-2 border-white/50 dark:border-aurora-cyan/30 focus:outline-none focus:ring-2 focus:ring-white/50 dark:focus:ring-aurora-cyan focus:border-white dark:focus:border-aurora-cyan text-sm sm:text-base"
              style={{ fontSize: '16px' }}
              required
            />
            <button 
              type="submit"
              className="w-full sm:w-auto bg-white dark:bg-space-dark text-nature-sky dark:text-aurora-cyan px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-display font-bold hover:bg-white/90 dark:hover:bg-space-navy transition-all transform hover:scale-105 shadow-xl dark:shadow-neon whitespace-nowrap border-2 border-white/30 dark:border-aurora-cyan/50 touch-manipulation"
              style={{ minHeight: '44px' }}
            >
              Subscribe
            </button>
          </form>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/90 dark:text-gray-300 text-xs sm:text-sm px-4">
            <div className="flex items-center space-x-2">
              <FiCheck className="w-4 h-4 text-white dark:text-aurora-cyan" />
              <span>No spam, unsubscribe anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiCheck className="w-4 h-4 text-white dark:text-aurora-cyan" />
              <span>Exclusive deals</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiCheck className="w-4 h-4 text-white dark:text-aurora-cyan" />
              <span>First to know about sales</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
