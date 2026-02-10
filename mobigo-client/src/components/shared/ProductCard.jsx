import { Link } from 'react-router-dom';
import { FiStar, FiShoppingCart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/products/${product._id}`}
      className="group block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-lg hover:border-[#3B82F6]/30 transition-all duration-300"
    >
      <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-800 aspect-square">
        <img
          src={product.images?.[0] || '/placeholder-phone.jpg'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.stock === 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            Out of Stock
          </div>
        )}
        {product.stock > 0 && product.stock <= 5 && (
          <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold">
            Only {product.stock} left
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 to-transparent h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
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
        <div className="flex items-center space-x-1.5 mb-2">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <FiStar
                key={star}
                className={`w-3 h-3 ${
                  star <= Math.round(product.ratings?.average || 0)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">
            ({product.ratings?.count || 0})
          </span>
        </div>
        <p className="text-lg sm:text-xl font-bold text-[#3B82F6]">
          ${product.price}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
