import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/shared/ProductCard';
import Loading from '../components/shared/Loading';
import Input from '../components/shared/Input';
import Button from '../components/shared/Button';
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Select from '../components/shared/Select';

const Products = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading, pagination } = useSelector((state) => state.products);
  
  // URL params are the source of truth - derive filters from them
  const getFiltersFromParams = () => ({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sortBy: searchParams.get('sortBy') || 'createdAt',
    sortOrder: searchParams.get('sortOrder') || 'desc',
    page: parseInt(searchParams.get('page')) || 1,
  });

  // Use filters derived from URL params
  const filters = getFiltersFromParams();
  const [showFilters, setShowFilters] = useState(false);

  // Fetch products when URL params change (including browser back/forward)
  useEffect(() => {
    const currentFilters = getFiltersFromParams();
    dispatch(fetchProducts(currentFilters));
  }, [dispatch, searchParams]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value, page: 1 };
    
    // Update URL params (this will trigger the useEffect above to fetch products)
    const params = {};
    Object.keys(newFilters).forEach((k) => {
      if (newFilters[k] && newFilters[k] !== '') {
        params[k] = newFilters[k];
      }
    });
    // Use replace: false to push new history entry (allows browser back button to work)
    setSearchParams(params, { replace: false });
  };

  const handlePageChange = (newPage) => {
    const newFilters = { ...filters, page: newPage };
    
    // Update URL params
    const params = {};
    Object.keys(newFilters).forEach((key) => {
      if (newFilters[key] && newFilters[key] !== '') {
        params[key] = newFilters[key];
      }
    });
    // Use replace: false to push new history entry (allows browser back button to work)
    setSearchParams(params, { replace: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const brands = ['Apple', 'Samsung', 'Xiaomi', 'OnePlus', 'Google', 'Huawei'];

  const allCategories = [
    { value: 'smartphone', label: 'Mobile Phones' },
    { value: 'case', label: 'Phone Cases' },
    { value: 'charger', label: 'Chargers & Power' },
    { value: 'cable', label: 'Cables' },
    { value: 'audio', label: 'Audio' },
    { value: 'screen', label: 'Screen Protection' },
    { value: 'smart', label: 'Smart Accessories' },
    { value: 'storage', label: 'Storage & SIM' },
    { value: 'tablet', label: 'Tablet' },
    { value: 'accessory', label: 'Accessory' },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
            {filters.category 
              ? allCategories.find(c => c.value === filters.category)?.label || 'Products' 
              : 'All Products'}
          </h1>
          
          <div className="flex flex-col md:flex-row gap-4 mb-6" role="search" aria-label="Product search and filters">
            <div className="flex-1 relative">
              <label htmlFor="products-search" className="sr-only">Search products</label>
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 z-10" aria-hidden="true" />
              <Input
                id="products-search"
                type="search"
                placeholder="Search products..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="pl-12"
                aria-label="Search products by name, brand, or description"
              />
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="secondary"
              className="flex items-center space-x-2"
              aria-expanded={showFilters}
              aria-controls="filters-panel"
              aria-label={showFilters ? "Hide filters" : "Show filters"}
              title={showFilters ? "Hide filters" : "Show filters"}
            >
              <FiFilter aria-hidden="true" />
              <span>Filters</span>
            </Button>
          </div>

          {showFilters && (
            <div className="card mb-6" id="filters-panel" role="region" aria-label="Product filters">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Select
                  label="Category"
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  options={[
                    { label: 'All Categories', value: '' },
                    ...allCategories.map(cat => ({ label: cat.label, value: cat.value }))
                  ]}
                  placeholder="All Categories"
                />
                <Select
                  label="Brand"
                  value={filters.brand}
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                  options={[
                    { label: 'All Brands', value: '' },
                    ...brands.map(brand => ({ label: brand, value: brand }))
                  ]}
                  placeholder="All Brands"
                />
                <div>
                  <Input
                    label="Min Price"
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    placeholder="0"
                    aria-label="Minimum price filter"
                  />
                </div>
                <div>
                  <Input
                    label="Max Price"
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    placeholder="10000"
                    aria-label="Maximum price filter"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="sort-select" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Sort By</label>
                <select
                  id="sort-select"
                  value={`${filters.sortBy}-${filters.sortOrder}`}
                  onChange={(e) => {
                    const [sortBy, sortOrder] = e.target.value.split('-');
                    handleFilterChange('sortBy', sortBy);
                    handleFilterChange('sortOrder', sortOrder);
                  }}
                  className="input-field focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan"
                  aria-label="Sort products by"
                >
                  <option value="createdAt-desc">Newest First</option>
                  <option value="createdAt-asc">Oldest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="ratings.average-desc">Highest Rated</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {loading ? (
          <Loading />
        ) : products.length === 0 ? (
          <div className="text-center py-20" role="status" aria-live="polite">
            <p className="text-gray-500 dark:text-gray-400 text-xl">No products found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10" role="list" aria-label={`Products list${filters.category ? ` for ${allCategories.find(c => c.value === filters.category)?.label || filters.category}` : ''}`}>
              {products.map((product) => (
                <div key={product._id} role="listitem">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <nav className="flex justify-center items-center space-x-4" aria-label="Pagination">
                <Button
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 1}
                  variant="secondary"
                  className="flex items-center space-x-2"
                  aria-label={`Go to page ${pagination.currentPage - 1}`}
                  title={`Previous page`}
                >
                  <FiChevronLeft aria-hidden="true" />
                  <span>Previous</span>
                </Button>
                <span className="text-gray-700 dark:text-gray-300 font-semibold px-4" aria-current="page" aria-label={`Page ${pagination.currentPage} of ${pagination.totalPages}`}>
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <Button
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage === pagination.totalPages}
                  variant="secondary"
                  className="flex items-center space-x-2"
                  aria-label={`Go to page ${pagination.currentPage + 1}`}
                  title={`Next page`}
                >
                  <span>Next</span>
                  <FiChevronRight aria-hidden="true" />
                </Button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Products;
