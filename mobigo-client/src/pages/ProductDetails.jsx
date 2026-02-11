import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { createReview } from '../redux/slices/reviewSlice';
import { addToWishlist, removeFromWishlist, fetchWishlist } from '../redux/slices/wishlistSlice';
import Loading from '../components/shared/Loading';
import Button from '../components/shared/Button';
import Input from '../components/shared/Input';
import { FiStar, FiShoppingCart, FiChevronLeft, FiZap, FiTruck, FiShield, FiRefreshCw, FiHeart } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import moment from 'moment';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentProduct, loading } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const wishlistItems = useSelector((state) => state.wishlist?.items) || [];
  const isInWishlist = wishlistItems.some((item) => item.productId?._id === id || item.productId === id);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart');
      navigate('/signin');
      return;
    }
    try {
      await dispatch(addToCart({ productId: id, quantity })).unwrap();
      toast.success('Product added to cart');
    } catch (error) {
      toast.error(error || 'Failed to add to cart');
    }
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to purchase');
      navigate('/signin');
      return;
    }
    try {
      await dispatch(addToCart({ productId: id, quantity })).unwrap();
      navigate('/checkout');
    } catch (error) {
      toast.error(error || 'Failed to proceed');
    }
  };

  const handleToggleWishlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add to wishlist');
      navigate('/signin');
      return;
    }
    try {
      if (isInWishlist) {
        await dispatch(removeFromWishlist(id)).unwrap();
        toast.success('Removed from wishlist');
      } else {
        await dispatch(addToWishlist(id)).unwrap();
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error(error || 'Failed to update wishlist');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchWishlist());
    }
  }, [dispatch, isAuthenticated]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please sign in to submit a review');
      return;
    }
    try {
      await dispatch(createReview({ productId: id, ...reviewForm })).unwrap();
      toast.success('Review submitted successfully');
      setReviewForm({ rating: 5, comment: '' });
      setShowReviewForm(false);
      dispatch(fetchProductById(id));
    } catch (error) {
      toast.error(error || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Loading />
        </div>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-500 text-xl">Product not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-gray-500 hover:text-[#3B82F6] transition-colors duration-200 group"
        >
          <FiChevronLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold">Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-10 sm:mb-16">
          <div>
            <div className="mb-4 sm:mb-6 bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
              <img
                src={currentProduct.images?.[selectedImage] || '/placeholder-phone.jpg'}
                alt={currentProduct.name}
                className="w-full h-[280px] sm:h-[400px] lg:h-[500px] object-contain"
              />
            </div>
            {currentProduct.images?.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {currentProduct.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === index 
                        ? 'border-[#3B82F6] ring-2 ring-[#3B82F6]/50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={image} alt={`${currentProduct.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">{currentProduct.name}</h1>
              <button
                onClick={handleToggleWishlist}
                className={`flex-shrink-0 p-3 rounded-xl border-2 transition-all ${
                  isInWishlist
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-500'
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 hover:text-red-500 hover:border-red-200'
                }`}
                title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <FiHeart className={`w-5 h-5 ${isInWishlist ? 'fill-red-500' : ''}`} />
              </button>
            </div>
            <p className="text-lg text-gray-500 mb-6">{currentProduct.brand} - {currentProduct.model}</p>
            
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FiStar
                    key={star}
                    className={`w-6 h-6 ${
                      star <= Math.round(currentProduct.ratings?.average || 0)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600 font-semibold">
                {currentProduct.ratings?.average || 0} ({currentProduct.ratings?.count || 0} reviews)
              </span>
            </div>

            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent mb-4 sm:mb-6">
              ${currentProduct.price}
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">{currentProduct.description}</p>

            <div className="mb-8">
              <p className="text-sm text-gray-500 mb-4">
                Stock: <span className={`font-semibold ${currentProduct.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {currentProduct.stock > 0 ? `${currentProduct.stock} available` : 'Out of stock'}
                </span>
              </p>
              {currentProduct.stock > 0 && (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3 bg-white rounded-lg p-2 border border-gray-200">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors font-bold"
                    >
                      -
                    </button>
                    <span className="w-16 text-center font-bold text-gray-900 text-lg">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(currentProduct.stock, quantity + 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={currentProduct.stock === 0}
                variant="secondary"
                className="flex-1 flex items-center justify-center space-x-2 py-3 sm:py-4 text-base sm:text-lg border-2 border-[#3B82F6] text-[#3B82F6] hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                <FiShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </Button>
              <Button
                onClick={handleBuyNow}
                disabled={currentProduct.stock === 0}
                className="flex-1 flex items-center justify-center space-x-2 py-3 sm:py-4 text-base sm:text-lg bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8]"
              >
                <FiZap className="w-5 h-5" />
                <span>Buy Now</span>
              </Button>
            </div>

            {/* Delivery & Trust Info */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center space-x-3 bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                <FiTruck className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Free Shipping</p>
                  <p className="text-xs text-green-600 dark:text-green-500">Orders over $50</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                <FiShield className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">1 Year Warranty</p>
                  <p className="text-xs text-blue-600 dark:text-blue-500">Official guarantee</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3">
                <FiRefreshCw className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-purple-700 dark:text-purple-400">Easy Returns</p>
                  <p className="text-xs text-purple-600 dark:text-purple-500">30-day return</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 dark:text-white">Specifications</h2>
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(currentProduct.specifications || {}).map(([key, value]) => (
                value && (
                  <div key={key} className="flex justify-between border-b border-gray-200 pb-3">
                    <span className="font-semibold text-gray-500 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="text-gray-800 font-medium">{value}</span>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Reviews</h2>
            {isAuthenticated && (
              <Button 
                onClick={() => setShowReviewForm(!showReviewForm)}
                variant={showReviewForm ? 'secondary' : 'primary'}
              >
                {showReviewForm ? 'Cancel' : 'Write Review'}
              </Button>
            )}
          </div>

          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="card mb-8">
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-600 mb-3">Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className="transition-transform hover:scale-110"
                    >
                      <FiStar
                        className={`w-8 h-8 ${
                          star <= reviewForm.rating 
                            ? 'text-yellow-400 fill-yellow-400' 
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <Input
                label="Comment"
                type="textarea"
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="min-h-[120px]"
                placeholder="Write your review..."
              />
              <Button type="submit" className="mt-6">Submit Review</Button>
            </form>
          )}

          <div className="space-y-4">
            {currentProduct.reviews?.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-500 text-lg">No reviews yet. Be the first to review!</p>
              </div>
            ) : (
              currentProduct.reviews?.map((review) => (
                <div key={review._id} className="card">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-gray-900 text-lg">
                        {review.userId?.username || 'Anonymous'}
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        {moment(review.createdAt).format('MMMM DD, YYYY')}
                      </p>
                    </div>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FiStar
                          key={star}
                          className={`w-5 h-5 ${
                            star <= review.rating 
                              ? 'text-yellow-400 fill-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  {review.comment && (
                    <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
