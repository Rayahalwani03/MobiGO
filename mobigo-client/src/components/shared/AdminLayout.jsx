import { Link, useLocation } from 'react-router-dom';
import { FiBarChart2, FiPackage, FiUsers, FiShoppingBag, FiStar, FiPlus, FiHome } from 'react-icons/fi';

const AdminLayout = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: FiBarChart2 },
    { label: 'Home Page', path: '/admin/homepage', icon: FiHome },
    { label: 'Orders', path: '/admin/orders', icon: FiPackage },
    { label: 'Products', path: '/admin/products', icon: FiShoppingBag },
    { label: 'Users', path: '/admin/users', icon: FiUsers },
    { label: 'Reviews', path: '/admin/reviews', icon: FiStar },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm p-4 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1 px-3">Admin Panel</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 px-3">Manage your store</p>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-[#3B82F6] text-white shadow-md'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-gray-200 dark:border-gray-800 mt-4 pt-4">
                <Link
                  to="/admin/products"
                  state={{ openAdd: true }}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/40 transition-all"
                >
                  <FiPlus className="w-5 h-5" />
                  <span>Post New Product</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
