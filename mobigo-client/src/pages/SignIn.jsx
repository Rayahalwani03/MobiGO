import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { signin, getMe } from '../redux/slices/authSlice';
import Input from '../components/shared/Input';
import Button from '../components/shared/Button';
import Loading from '../components/shared/Loading';
import { toast } from 'react-hot-toast';

const SignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(signin(formData)).unwrap();
      await dispatch(getMe());
      toast.success('Signed in successfully');
      navigate('/');
    } catch (error) {
      toast.error(error || 'Sign in failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="card">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center">
              <span className="h-px w-12 bg-gray-300 mr-4" aria-hidden="true"></span>
              Login
              <span className="h-px w-12 bg-gray-300 ml-4" aria-hidden="true"></span>
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" aria-label="Sign in form" noValidate>
            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              variant="underlined"
              required
              aria-required="true"
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              variant="underlined"
              required
              aria-required="true"
              autoComplete="current-password"
            />
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3" role="alert" aria-live="assertive">
                <p className="text-red-600 text-sm font-medium">{error}</p>
              </div>
            )}
            <Button type="submit" disabled={loading} variant="outline" className="w-full" aria-label={loading ? "Signing in..." : "Sign in"}>
              {loading ? (
                <span className="flex items-center justify-center">
                  <Loading size="sm" />
                  <span className="ml-2">Signing in...</span>
                </span>
              ) : (
                'Login'
              )}
            </Button>
            
            <div className="text-center">
              <Link to="#" className="text-[#3B82F6] hover:text-[#60A5FA] text-sm transition-colors">
                Forget Password
              </Link>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">Don't have account ?</span>
                <Link to="/signup">
                  <Button variant="outline">Sign up</Button>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
