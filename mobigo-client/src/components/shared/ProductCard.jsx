import { Link } from 'react-router-dom';
import { FiStar, FiShoppingCart } from 'react-icons/fi';
import { IMAGE_SIZES } from '../../utils/imageUtils';

const ProductCard = ({ product }) => {
  const rating = Math.round(product.ratings?.average || 0);
  const ratingCount = product.ratings?.count || 0;
  const stockStatus = product.stock === 0 
    ? 'Out of stock' 
    : product.stock <= 5 
      ? `Only ${product.stock} left in stock` 
      : 'In stock';
  
  const productImage = product.images?.[0] || '/placeholder-phone.jpg';
  const isUnsplashImage = productImage?.includes('unsplash.com');
  
  return (
    <Link
      to={`/products/${product._id}`}
      className="group block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-lg hover:border-[#3B82F6]/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
      aria-label={`${product.name} by ${product.brand}, $${product.price}, ${rating} out of 5 stars, ${ratingCount} reviews, ${stockStatus}`}
    >
      <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-800 aspect-square">
        {isUnsplashImage ? (
          <img
            src={productImage}
            srcSet={`${productImage}?w=320&auto=format&fit=crop&q=75 320w, ${productImage}?w=480&auto=format&fit=crop&q=75 480w, ${productImage}?w=640&auto=format&fit=crop&q=75 640w, ${productImage}?w=800&auto=format&fit=crop&q=75 800w`}
            sizes={IMAGE_SIZES.product.sizes}
            alt={`${product.name} product image`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            width={IMAGE_SIZES.product.aspectRatio.width}
            height={IMAGE_SIZES.product.aspectRatio.height}
          />
        ) : (
          <img
            src={productImage}
            alt={`${product.name} product image`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            width={IMAGE_SIZES.product.aspectRatio.width}
            height={IMAGE_SIZES.product.aspectRatio.height}
          />
        )}
        {product.stock === 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold" role="status" aria-label="Out of stock">
            Out of Stock
          </div>
        )}
        {product.stock > 0 && product.stock <= 5 && (
          <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold" role="status" aria-label={`Only ${product.stock} left in stock`}>
            Only {product.stock} left
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 to-transparent h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0" aria-hidden="true">
          <div className="bg-[#3B82F6] text-white p-2 rounded-lg shadow-lg hover:bg-[#2563EB] transition-colors">
            <FiShoppingCart className="w-4 h-4" />
          </div>
        </div>
      </div>
      <div className="p-3 sm:p-4">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{product.brand}</p>
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2 group-hover:text-[#3B82F6] transition-colors leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center space-x-1.5 mb-2" role="img" aria-label={`Rating: ${rating} out of 5 stars`}>
          <div className="flex items-center" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((star) => (
              <FiStar
                key={star}
                className={`w-3 h-3 ${
                  star <= rating
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-xs text-gray-400" aria-label={`${ratingCount} review${ratingCount !== 1 ? 's' : ''}`}>
            ({ratingCount})
          </span>
        </div>
        <p className="text-lg sm:text-xl font-bold text-[#3B82F6]" aria-label={`Price: $${product.price}`}>
          ${product.price}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
