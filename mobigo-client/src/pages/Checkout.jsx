import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../redux/slices/orderSlice';
import { fetchCart, clearCart } from '../redux/slices/cartSlice';
import Input from '../components/shared/Input';
import Button from '../components/shared/Button';
import Loading from '../components/shared/Loading';
import { toast } from 'react-hot-toast';
import { FiCreditCard, FiDollarSign, FiArrowRight } from 'react-icons/fi';

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading: cartLoading } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const { loading: orderLoading } = useSelector((state) => state.orders);

  const [formData, setFormData] = useState({
    fullName: user?.shippingAddress?.fullName || '',
    address: user?.shippingAddress?.address || '',
    city: user?.shippingAddress?.city || '',
    postalCode: user?.shippingAddress?.postalCode || '',
    country: user?.shippingAddress?.country || '',
    phoneNumber: user?.phoneNumber || '',
    paymentMethod: 'cash_on_delivery',
  });

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateTotal = () => {
    return products.reduce((total, item) => {
      const product = item.productId;
      if (!product) return total;
      return total + product.price * item.quantity;
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.address || !formData.city || !formData.postalCode || !formData.country) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const shippingAddress = {
        fullName: formData.fullName,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country,
        phoneNumber: formData.phoneNumber,
      };

      const order = await dispatch(createOrder({ shippingAddress, paymentMethod: formData.paymentMethod })).unwrap();
      await dispatch(clearCart());
      navigate('/thank-you', { state: { order, fromCheckout: true } });
    } catch (error) {
      toast.error(error || 'Failed to place order');
    }
  };

  if (cartLoading) {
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
          <p className="text-gray-500 mb-6 text-lg" role="status" aria-live="polite">Your cart is empty</p>
          <Button onClick={() => navigate('/products')} aria-label="Continue shopping">Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-10 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card space-y-6" aria-label="Checkout form" noValidate>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Shipping Address</h2>
              
              <Input
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                aria-required="true"
                autoComplete="name"
              />
              <Input
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                required
                aria-required="true"
                autoComplete="street-address"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                  aria-required="true"
                  autoComplete="address-level2"
                />
                <Input
                  label="Postal Code"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="Enter postal code"
                  required
                  aria-required="true"
                  autoComplete="postal-code"
                />
              </div>
              <Input
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Enter your country"
                required
                aria-required="true"
                autoComplete="country-name"
              />
              <Input
                label="Phone Number"
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Enter your phone number"
                autoComplete="tel"
              />

              <fieldset className="mt-8 pt-6 border-t border-gray-200">
                <legend className="text-xl font-bold mb-6 text-gray-900">Payment Method</legend>
                <div className="space-y-4" role="radiogroup" aria-label="Payment method selection">
                  <label className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-[#3B82F6] focus-within:ring-offset-2 ${
                    formData.paymentMethod === 'cash_on_delivery' 
                      ? 'border-[#3B82F6] bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash_on_delivery"
                      checked={formData.paymentMethod === 'cash_on_delivery'}
                      onChange={handleChange}
                      className="text-[#3B82F6] focus:ring-[#3B82F6] focus:outline-none"
                      aria-label="Cash on Delivery"
                    />
                    <FiDollarSign className="w-6 h-6 text-gray-500" aria-hidden="true" />
                    <span className="text-gray-700 font-semibold">Cash on Delivery</span>
                  </label>
                  <label className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-[#3B82F6] focus-within:ring-offset-2 ${
                    formData.paymentMethod === 'credit_card' 
                      ? 'border-[#3B82F6] bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit_card"
                      checked={formData.paymentMethod === 'credit_card'}
                      onChange={handleChange}
                      className="text-[#3B82F6] focus:ring-[#3B82F6] focus:outline-none"
                      aria-label="Credit Card"
                    />
                    <FiCreditCard className="w-6 h-6 text-gray-500" aria-hidden="true" />
                    <span className="text-gray-700 font-semibold">Credit Card</span>
                  </label>
                  <label className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-[#3B82F6] focus-within:ring-offset-2 ${
                    formData.paymentMethod === 'debit_card' 
                      ? 'border-[#3B82F6] bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="debit_card"
                      checked={formData.paymentMethod === 'debit_card'}
                      onChange={handleChange}
                      className="text-[#3B82F6] focus:ring-[#3B82F6] focus:outline-none"
                      aria-label="Debit Card"
                    />
                    <FiCreditCard className="w-6 h-6 text-gray-500" aria-hidden="true" />
                    <span className="text-gray-700 font-semibold">Debit Card</span>
                  </label>
                </div>
              </fieldset>

              <Button type="submit" disabled={orderLoading} className="w-full flex items-center justify-center space-x-2 py-4 text-lg" aria-label={orderLoading ? "Placing order..." : "Place order"}>
                {orderLoading ? (
                  <>
                    <Loading size="sm" />
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <>
                    <span>Place Order</span>
                    <FiArrowRight aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Order Summary</h2>
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {products.map((item) => {
                  const product = item.productId;
                  if (!product) return null;
                  return (
                    <div key={item._id || product._id} className="flex justify-between text-sm pb-3 border-b border-gray-200">
                      <span className="text-gray-500">
                        {product.name} x {item.quantity}
                      </span>
                      <span className="text-gray-700 font-semibold">
                        ${(product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${calculateTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
