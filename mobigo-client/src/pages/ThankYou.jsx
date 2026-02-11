import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../components/shared/Button';
import { FiCheckCircle, FiPackage, FiHome, FiShoppingBag } from 'react-icons/fi';

const ThankYou = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  
  // Get order data from location state if available
  const orderData = location.state?.order;

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // If no order data, redirect to home after a moment
  useEffect(() => {
    if (!orderData && !location.state?.fromCheckout) {
      const timer = setTimeout(() => {
        navigate('/');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [orderData, location.state, navigate]);

  return (
    <div className="bg-nature-cloud dark:bg-space-dark min-h-screen transition-colors duration-300 w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        <div className="text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center animate-scale-in">
              <FiCheckCircle className="w-12 h-12 sm:w-16 sm:h-16 text-green-500 dark:text-green-400" />
            </div>
          </div>

          {/* Thank You Message */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-nature-text dark:text-gray-100 mb-4">
            Thank You!
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-2">
            Your order has been placed successfully
          </p>
          {orderData && (
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-8">
              Order ID: #{orderData._id?.slice(-8) || 'N/A'}
            </p>
          )}

          {/* Order Details Card */}
          {orderData && (
            <div className="bg-white dark:bg-space-navy rounded-xl shadow-lg border border-gray-200 dark:border-space-gray/50 p-6 sm:p-8 mb-8 text-left">
              <div className="flex items-center space-x-3 mb-6">
                <FiPackage className="w-6 h-6 text-nature-sky dark:text-aurora-cyan" />
                <h2 className="text-xl sm:text-2xl font-display font-bold text-nature-text dark:text-gray-100">
                  Order Details
                </h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">Total Amount</p>
                  <p className="text-2xl font-bold text-nature-sky dark:text-aurora-cyan">
                    ${orderData.totalAmount?.toFixed(2) || '0.00'}
                  </p>
                </div>
                
                {orderData.shippingAddress && (
                  <div>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">Shipping Address</p>
                    <p className="text-gray-700 dark:text-gray-300">
                      {orderData.shippingAddress.fullName}<br />
                      {orderData.shippingAddress.address}<br />
                      {orderData.shippingAddress.city}, {orderData.shippingAddress.postalCode}<br />
                      {orderData.shippingAddress.country}
                    </p>
                  </div>
                )}
                
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">Payment Method</p>
                  <p className="text-gray-700 dark:text-gray-300 capitalize">
                    {orderData.paymentMethod?.replace(/_/g, ' ') || 'N/A'}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">Order Status</p>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 capitalize">
                    {orderData.orderStatus || 'Pending'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div className="bg-nature-cloudDark dark:bg-space-slate rounded-xl p-6 sm:p-8 mb-8">
            <h3 className="text-lg sm:text-xl font-display font-semibold text-nature-text dark:text-gray-100 mb-4">
              What's Next?
            </h3>
            <ul className="text-left space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start">
                <span className="text-nature-sky dark:text-aurora-cyan mr-2">•</span>
                <span>You will receive an email confirmation shortly</span>
              </li>
              <li className="flex items-start">
                <span className="text-nature-sky dark:text-aurora-cyan mr-2">•</span>
                <span>Track your order status in your profile</span>
              </li>
              <li className="flex items-start">
                <span className="text-nature-sky dark:text-aurora-cyan mr-2">•</span>
                <span>We'll notify you when your order ships</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/profile')}
              className="flex items-center justify-center space-x-2"
            >
              <FiPackage className="w-5 h-5" />
              <span>View My Orders</span>
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/products')}
              className="flex items-center justify-center space-x-2"
            >
              <FiShoppingBag className="w-5 h-5" />
              <span>Continue Shopping</span>
            </Button>
            <Link to="/">
              <Button
                variant="outline"
                className="flex items-center justify-center space-x-2 w-full sm:w-auto"
              >
                <FiHome className="w-5 h-5" />
                <span>Back to Home</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
