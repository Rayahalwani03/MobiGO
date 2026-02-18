import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchCart, updateCartItem, removeFromCart } from '../redux/slices/cartSlice';
import Loading from '../components/shared/Loading';
import Button from '../components/shared/Button';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart());
    }
  }, [dispatch, isAuthenticated]);

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await dispatch(updateCartItem({ productId, quantity: newQuantity })).unwrap();
    } catch (error) {
      toast.error(error || 'Failed to update cart');
    }
  };

  const handleRemove = async (productId) => {
    try {
      await dispatch(removeFromCart(productId)).unwrap();
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error(error || 'Failed to remove item');
    }
  };

  const calculateTotal = () => {
    return products.reduce((total, item) => {
      const product = item.productId;
      if (!product) return total;
      return total + product.price * item.quantity;
    }, 0);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-gray-500 mb-6 text-lg" role="status">Please sign in to view your cart</p>
          <Link to="/signin" className="btn-primary inline-flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2" aria-label="Sign in to view cart">
            <span>Sign In</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Loading />
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <FiShoppingBag className="w-32 h-32 mx-auto text-gray-300 mb-6" aria-hidden="true" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Start adding products to your cart</p>
          <Link to="/products" className="btn-primary inline-flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2" aria-label="Continue shopping">
            <span>Continue Shopping</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-10 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4" role="list" aria-label="Shopping cart items">
            {products.map((item) => {
              const product = item.productId;
              if (!product) return null;

              return (
                <div key={item._id || product._id} className="card flex flex-col md:flex-row gap-6" role="listitem">
                  <div className="w-full md:w-40 h-40 bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
                    <img
                      src={product.images?.[0] || '/placeholder-phone.jpg'}
                      alt={`${product.name} product image`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <Link to={`/products/${product._id}`} className="focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-[#3B82F6] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-gray-500 mb-3">{product.brand}</p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent mb-6" aria-label={`Price: $${product.price}`}>
                      ${product.price}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-2 border border-gray-200" role="group" aria-label={`Quantity for ${product.name}`}>
                        <button
                          onClick={() => handleQuantityChange(product._id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${product.name}`}
                          title="Decrease quantity"
                        >
                          <FiMinus aria-hidden="true" />
                        </button>
                        <span className="w-12 text-center font-bold text-gray-900" aria-label={`Quantity: ${item.quantity}`} role="status">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(product._id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                          disabled={item.quantity >= product.stock}
                          aria-label={`Increase quantity of ${product.name}`}
                          title="Increase quantity"
                        >
                          <FiPlus aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemove(product._id)}
                        className="text-red-500 hover:text-red-600 p-3 rounded-lg hover:bg-red-50 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                        aria-label={`Remove ${product.name} from cart`}
                        title={`Remove ${product.name} from cart`}
                      >
                        <FiTrash2 className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-24" role="complementary" aria-label="Order summary">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Order Summary</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold" aria-label={`Subtotal: $${calculateTotal().toFixed(2)}`}>${calculateTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600" aria-label="Shipping: Free">Free</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent" aria-label={`Total: $${calculateTotal().toFixed(2)}`}>
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
              <Button
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center space-x-2"
                aria-label="Proceed to checkout"
                title="Proceed to checkout"
              >
                <span>Proceed to Checkout</span>
                <FiArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
