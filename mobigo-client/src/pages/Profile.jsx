import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { getMe } from '../redux/slices/authSlice';
import { fetchOrders } from '../redux/slices/orderSlice';
import Input from '../components/shared/Input';
import Select from '../components/shared/Select';
import Button from '../components/shared/Button';
import Loading from '../components/shared/Loading';
import moment from 'moment';
import { FiPackage, FiMapPin, FiUser, FiLock, FiPlus, FiEdit, FiTrash2, FiCheck, FiX } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const countryCodes = [
  { code: '+90', country: 'Turkey' },
  { code: '+1', country: 'USA / Canada' },
  { code: '+44', country: 'United Kingdom' },
  { code: '+49', country: 'Germany' },
  { code: '+33', country: 'France' },
  { code: '+39', country: 'Italy' },
  { code: '+34', country: 'Spain' },
  { code: '+31', country: 'Netherlands' },
  { code: '+46', country: 'Sweden' },
  { code: '+47', country: 'Norway' },
  { code: '+45', country: 'Denmark' },
  { code: '+358', country: 'Finland' },
  { code: '+48', country: 'Poland' },
  { code: '+43', country: 'Austria' },
  { code: '+41', country: 'Switzerland' },
  { code: '+32', country: 'Belgium' },
  { code: '+351', country: 'Portugal' },
  { code: '+30', country: 'Greece' },
  { code: '+7', country: 'Russia' },
  { code: '+380', country: 'Ukraine' },
  { code: '+91', country: 'India' },
  { code: '+86', country: 'China' },
  { code: '+81', country: 'Japan' },
  { code: '+82', country: 'South Korea' },
  { code: '+61', country: 'Australia' },
  { code: '+55', country: 'Brazil' },
  { code: '+52', country: 'Mexico' },
  { code: '+54', country: 'Argentina' },
  { code: '+20', country: 'Egypt' },
  { code: '+27', country: 'South Africa' },
  { code: '+234', country: 'Nigeria' },
  { code: '+966', country: 'Saudi Arabia' },
  { code: '+971', country: 'UAE' },
  { code: '+972', country: 'Israel' },
  { code: '+974', country: 'Qatar' },
  { code: '+965', country: 'Kuwait' },
  { code: '+962', country: 'Jordan' },
  { code: '+961', country: 'Lebanon' },
  { code: '+964', country: 'Iraq' },
  { code: '+98', country: 'Iran' },
  { code: '+92', country: 'Pakistan' },
  { code: '+880', country: 'Bangladesh' },
  { code: '+60', country: 'Malaysia' },
  { code: '+65', country: 'Singapore' },
  { code: '+62', country: 'Indonesia' },
  { code: '+63', country: 'Philippines' },
  { code: '+66', country: 'Thailand' },
  { code: '+84', country: 'Vietnam' },
];

const countryList = [
  'Turkey', 'United States', 'United Kingdom', 'Germany', 'France', 'Italy', 'Spain',
  'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Poland', 'Austria', 'Switzerland',
  'Belgium', 'Portugal', 'Greece', 'Russia', 'Ukraine', 'India', 'China', 'Japan',
  'South Korea', 'Australia', 'Brazil', 'Mexico', 'Argentina', 'Egypt', 'South Africa',
  'Nigeria', 'Saudi Arabia', 'UAE', 'Israel', 'Qatar', 'Kuwait', 'Jordan', 'Lebanon',
  'Iraq', 'Iran', 'Pakistan', 'Bangladesh', 'Malaysia', 'Singapore', 'Indonesia',
  'Philippines', 'Thailand', 'Vietnam', 'Canada',
];

const Profile = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { user, loading: userLoading } = useSelector((state) => state.auth);
  const { orders, loading: ordersLoading } = useSelector((state) => state.orders);

  const tabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabFromUrl || 'profile');

  // Profile form
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+90');

  // Password form
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  // Addresses
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [addressForm, setAddressForm] = useState({
    label: 'Home',
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Turkey',
    phoneNumber: '',
    isDefault: false,
  });

  useEffect(() => {
    dispatch(getMe());
    dispatch(fetchOrders());
    fetchAddresses();
  }, [dispatch]);

  useEffect(() => {
    if (tabFromUrl) setActiveTab(tabFromUrl);
  }, [tabFromUrl]);

  useEffect(() => {
    if (user) {
      setPhoneNumber(user.phoneNumber || '');
      setCountryCode(user.countryCode || '+90');
    }
  }, [user]);

  const fetchAddresses = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/auth/addresses`, { withCredentials: true });
      setAddresses(data);
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('Failed to fetch addresses');
      }
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/auth/me`, { phoneNumber, countryCode }, { withCredentials: true });
      await dispatch(getMe());
      toast.success('Profile updated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    try {
      await axios.put(`${API_URL}/auth/change-password`, {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      }, { withCredentials: true });
      toast.success('Password changed successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    }
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAddress) {
        await axios.put(`${API_URL}/auth/addresses/${editingAddress._id}`, addressForm, { withCredentials: true });
        toast.success('Address updated');
      } else {
        await axios.post(`${API_URL}/auth/addresses`, addressForm, { withCredentials: true });
        toast.success('Address added');
      }
      fetchAddresses();
      resetAddressForm();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save address');
    }
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm('Delete this address?')) return;
    try {
      await axios.delete(`${API_URL}/auth/addresses/${id}`, { withCredentials: true });
      toast.success('Address deleted');
      fetchAddresses();
    } catch (error) {
      toast.error('Failed to delete address');
    }
  };

  const handleEditAddress = (addr) => {
    setEditingAddress(addr);
    setAddressForm({
      label: addr.label || 'Home',
      fullName: addr.fullName,
      address: addr.address,
      city: addr.city,
      postalCode: addr.postalCode,
      country: addr.country,
      phoneNumber: addr.phoneNumber || '',
      isDefault: addr.isDefault,
    });
    setShowAddressForm(true);
  };

  const resetAddressForm = () => {
    setShowAddressForm(false);
    setEditingAddress(null);
    setAddressForm({ label: 'Home', fullName: '', address: '', city: '', postalCode: '', country: 'Turkey', phoneNumber: '', isDefault: false });
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700',
      processing: 'bg-blue-100 text-blue-700',
      shipped: 'bg-purple-100 text-purple-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    return colors[status] || colors.pending;
  };

  if (userLoading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><Loading /></div>
      </div>
    );
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'orders', label: 'Orders', icon: FiPackage },
    { id: 'addresses', label: 'Addresses', icon: FiMapPin },
    { id: 'security', label: 'Security', icon: FiLock },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen w-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold text-white">{user?.username?.charAt(0)?.toUpperCase()}</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.username}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-1.5 overflow-x-auto" role="tablist" aria-label="Profile sections">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 ${
                  activeTab === tab.id
                    ? 'bg-[#3B82F6] text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`${tab.id}-panel`}
                id={`${tab.id}-tab`}
                aria-label={tab.label}
                title={tab.label}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div id="profile-panel" role="tabpanel" aria-labelledby="profile-tab">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Profile Information</h2>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Username</label>
                  <p className="text-gray-900 dark:text-white font-medium bg-gray-50 dark:bg-gray-800 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700" aria-label={`Username: ${user?.username}`}>{user?.username}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</label>
                  <p className="text-gray-900 dark:text-white font-medium bg-gray-50 dark:bg-gray-800 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700" aria-label={`Email: ${user?.email}`}>{user?.email}</p>
                </div>
              </div>

              <form onSubmit={handleProfileUpdate} className="space-y-4" aria-label="Update profile form">
                <div>
                  <label htmlFor="phone-country-code" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <label htmlFor="phone-country-code" className="sr-only">Country code</label>
                    <select
                      id="phone-country-code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 w-full sm:w-48"
                      aria-label="Country code"
                    >
                      {countryCodes.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code} {c.country}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="phone-number" className="sr-only">Phone number</label>
                    <input
                      id="phone-number"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="555 123 4567"
                      className="flex-1 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                      aria-label="Phone number"
                      autoComplete="tel"
                    />
                  </div>
                </div>
                <Button type="submit" aria-label="Save profile changes">Save Changes</Button>
              </form>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div id="orders-panel" role="tabpanel" aria-labelledby="orders-tab" className="space-y-4">
            {ordersLoading ? (
              <Loading />
            ) : orders.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-12 text-center" role="status">
                <FiPackage className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700 mb-4" aria-hidden="true" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">No orders yet</p>
              </div>
            ) : (
              <div role="list" aria-label="Order history">
                {orders.map((order) => (
                  <article key={order._id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5" role="listitem">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white" aria-label={`Order number: ${order._id.slice(-8)}`}>Order #{order._id.slice(-8)}</p>
                        <time className="text-xs text-gray-500 dark:text-gray-400 mt-0.5" dateTime={order.createdAt} aria-label={`Order date: ${moment(order.createdAt).format('MMMM DD, YYYY')}`}>
                          {moment(order.createdAt).format('MMMM DD, YYYY')}
                        </time>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.orderStatus)}`} role="status" aria-label={`Order status: ${order.orderStatus}`}>
                        {order.orderStatus}
                      </span>
                    </div>
                    <div className="space-y-1.5 mb-3" role="list" aria-label="Order items">
                      {order.products.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm" role="listitem">
                          <span className="text-gray-600 dark:text-gray-400" aria-label={`${item.name}, quantity: ${item.quantity}`}>{item.name} x {item.quantity}</span>
                          <span className="font-medium text-gray-900 dark:text-white" aria-label={`Price: $${(item.price * item.quantity).toFixed(2)}`}>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold">
                      <span className="text-gray-900 dark:text-white">Total</span>
                      <span className="text-[#3B82F6]" aria-label={`Total: $${order.totalAmount.toFixed(2)}`}>${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Addresses Tab */}
        {activeTab === 'addresses' && (
          <div id="addresses-panel" role="tabpanel" aria-labelledby="addresses-tab">
            {!showAddressForm && (
              <button
                onClick={() => { resetAddressForm(); setShowAddressForm(true); }}
                className="mb-6 flex items-center space-x-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white px-5 py-2.5 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                aria-label="Add new address"
                title="Add new address"
              >
                <FiPlus className="w-4 h-4" aria-hidden="true" />
                <span>Add New Address</span>
              </button>
            )}

            {showAddressForm && (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {editingAddress ? 'Edit Address' : 'New Address'}
                  </h3>
                  <button onClick={resetAddressForm} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 rounded" aria-label="Close address form" title="Close">
                    <FiX className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
                <form onSubmit={handleAddressSubmit} className="space-y-4" aria-label={editingAddress ? "Edit address form" : "Add new address form"}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="address-label" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Label</label>
                      <select
                        id="address-label"
                        value={addressForm.label}
                        onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })}
                        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                        aria-label="Address label"
                      >
                        <option value="Home">Home</option>
                        <option value="Work">Work</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <Input label="Full Name" value={addressForm.fullName} onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })} required />
                  </div>
                  <Input label="Street Address" value={addressForm.address} onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })} required />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Input label="City" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} required />
                    <Input label="Postal Code" value={addressForm.postalCode} onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })} required />
                    <Select
                      label="Country"
                      value={addressForm.country}
                      onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                      options={countryList.map(c => ({ label: c, value: c }))}
                      placeholder="Select country"
                      required
                    />
                  </div>
                  <Input label="Phone (optional)" value={addressForm.phoneNumber} onChange={(e) => setAddressForm({ ...addressForm, phoneNumber: e.target.value })} />
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addressForm.isDefault}
                      onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                      className="rounded border-gray-300 text-[#3B82F6] focus:ring-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-offset-2"
                      aria-label="Set as default address"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Set as default address</span>
                  </label>
                  <div className="flex gap-3">
                    <Button type="submit" aria-label={editingAddress ? "Update address" : "Save address"}>{editingAddress ? 'Update' : 'Save'} Address</Button>
                    <Button type="button" variant="secondary" onClick={resetAddressForm} aria-label="Cancel">Cancel</Button>
                  </div>
                </form>
              </div>
            )}

            {addresses.length === 0 && !showAddressForm ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-12 text-center" role="status">
                <FiMapPin className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700 mb-4" aria-hidden="true" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">No addresses saved</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="list" aria-label="Saved addresses">
                {addresses.map((addr) => (
                  <article key={addr._id} className={`bg-white dark:bg-gray-900 border rounded-xl p-5 relative ${addr.isDefault ? 'border-[#3B82F6] ring-1 ring-[#3B82F6]/20' : 'border-gray-200 dark:border-gray-800'}`} role="listitem">
                    {addr.isDefault && (
                      <span className="absolute top-3 right-3 bg-[#3B82F6] text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1" role="status" aria-label="Default address">
                        <FiCheck className="w-3 h-3" aria-hidden="true" />
                        <span>Default</span>
                      </span>
                    )}
                    <p className="text-xs font-semibold text-[#3B82F6] uppercase mb-1">{addr.label}</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{addr.fullName}</p>
                    <address className="text-sm text-gray-600 dark:text-gray-400 mt-1 not-italic">
                      <p>{addr.address}</p>
                      <p>{addr.city}, {addr.postalCode}</p>
                      <p>{addr.country}</p>
                      {addr.phoneNumber && <p className="mt-1">{addr.phoneNumber}</p>}
                    </address>
                    <div className="flex gap-2 mt-3" role="group" aria-label={`Actions for ${addr.label} address`}>
                      <button onClick={() => handleEditAddress(addr)} className="text-[#3B82F6] hover:bg-blue-50 dark:hover:bg-blue-900/20 p-1.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2" aria-label={`Edit ${addr.label} address`} title={`Edit ${addr.label} address`}>
                        <FiEdit className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button onClick={() => handleDeleteAddress(addr._id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2" aria-label={`Delete ${addr.label} address`} title={`Delete ${addr.label} address`}>
                        <FiTrash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div id="security-panel" role="tabpanel" aria-labelledby="security-tab" className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Change Password</h2>
            <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md" aria-label="Change password form">
              <div>
                <label htmlFor="current-password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                <input
                  id="current-password"
                  type="password"
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                  required
                  aria-required="true"
                  autoComplete="current-password"
                />
              </div>
              <div>
                <label htmlFor="new-password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                <input
                  id="new-password"
                  type="password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                  required
                  aria-required="true"
                  minLength={6}
                  aria-describedby="new-password-requirements"
                  autoComplete="new-password"
                />
                <span id="new-password-requirements" className="sr-only">Password must be at least 6 characters</span>
              </div>
              <div>
                <label htmlFor="confirm-password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                <input
                  id="confirm-password"
                  type="password"
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                  required
                  aria-required="true"
                  minLength={6}
                  autoComplete="new-password"
                />
              </div>
              <Button type="submit" aria-label="Change password">Change Password</Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
