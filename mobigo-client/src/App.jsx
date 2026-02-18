import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';
import HelpChat from './components/shared/HelpChat';
import ScrollToTop from './components/shared/ScrollToTop';
import StarField from './components/shared/StarField';
import Loading from './components/shared/Loading';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';
import ThankYou from './pages/ThankYou';
import PrivateRoute from './components/shared/PrivateRoute';
import AdminRoute from './components/shared/AdminRoute';

// Lazy load admin pages (not needed for initial homepage load)
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('./pages/admin/Products'));
const AdminOrders = lazy(() => import('./pages/admin/Orders'));
const AdminUsers = lazy(() => import('./pages/admin/Users'));
const AdminReviews = lazy(() => import('./pages/admin/Reviews'));
const HomePageContent = lazy(() => import('./pages/admin/HomePageContent'));

function App() {
  return (
    <Router>
      {/* Skip to main content link for keyboard navigation */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <StarField />
      <Navbar />
      <div className="min-h-screen flex flex-col bg-nature-cloud dark:bg-space-dark transition-colors duration-300 relative pt-14 sm:pt-16">
        <div className="aurora-background fixed inset-0 pointer-events-none dark:block hidden"></div>
        <main id="main-content" className="flex-grow relative z-10" role="main" aria-label="Main content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route
              path="/checkout"
              element={
                <PrivateRoute>
                  <Checkout />
                </PrivateRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <AdminRoute>
                  <Suspense fallback={<Loading />}>
                    <AdminDashboard />
                  </Suspense>
                </AdminRoute>
              }
            />
            <Route
              path="/admin/products"
              element={
                <AdminRoute>
                  <Suspense fallback={<Loading />}>
                    <AdminProducts />
                  </Suspense>
                </AdminRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <AdminRoute>
                  <Suspense fallback={<Loading />}>
                    <AdminOrders />
                  </Suspense>
                </AdminRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <AdminRoute>
                  <Suspense fallback={<Loading />}>
                    <AdminUsers />
                  </Suspense>
                </AdminRoute>
              }
            />
            <Route
              path="/admin/reviews"
              element={
                <AdminRoute>
                  <Suspense fallback={<Loading />}>
                    <AdminReviews />
                  </Suspense>
                </AdminRoute>
              }
            />
            <Route
              path="/admin/homepage"
              element={
                <AdminRoute>
                  <Suspense fallback={<Loading />}>
                    <HomePageContent />
                  </Suspense>
                </AdminRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
        <HelpChat />
        <Toaster 
          position="top-right" 
          toastOptions={{
            style: {
              background: '#FFFFFF',
              color: '#111827',
              border: '1px solid #E5E7EB',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            },
            success: {
              iconTheme: {
                primary: '#10B981',
                secondary: '#FFFFFF',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#FFFFFF',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
