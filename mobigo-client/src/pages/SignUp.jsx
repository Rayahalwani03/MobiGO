import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { signup, getMe } from '../redux/slices/authSlice';
import Input from '../components/shared/Input';
import Button from '../components/shared/Button';
import Loading from '../components/shared/Loading';
import { toast } from 'react-hot-toast';

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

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
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (!acceptTerms || !acceptPrivacy) {
      toast.error('Please accept the terms and privacy policy');
      return;
    }

    try {
      await dispatch(signup({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      })).unwrap();
      await dispatch(getMe());
      toast.success('Account created successfully');
      navigate('/');
    } catch (error) {
      toast.error(error || 'Sign up failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="card">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center">
              <span className="h-px w-8 bg-gray-300 mr-4" aria-hidden="true"></span>
              Sign up
              <span className="h-px w-8 bg-gray-300 ml-4" aria-hidden="true"></span>
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" aria-label="Sign up form" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Name"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                variant="underlined"
                required
                aria-required="true"
                autoComplete="username"
              />
              <Input
                label="Surename"
                type="text"
                name="surename"
                variant="underlined"
                autoComplete="family-name"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                autoComplete="new-password"
                aria-describedby="password-requirements"
              />
              <span id="password-requirements" className="sr-only">Password must be at least 6 characters</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="w-4 h-4 text-[#3B82F6] border-gray-300 rounded focus:ring-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-offset-2"
                  aria-required="true"
                  aria-label="Accept terms and conditions"
                />
                <span className="text-gray-600 text-sm">I accept these terms and conditions.</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptPrivacy}
                  onChange={(e) => setAcceptPrivacy(e.target.checked)}
                  className="w-4 h-4 text-[#3B82F6] border-gray-300 rounded focus:ring-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-offset-2"
                  aria-required="true"
                  aria-label="Accept privacy policy"
                />
                <span className="text-gray-600 text-sm">I accept the privacy policy.</span>
              </label>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3" role="alert" aria-live="assertive">
                <p className="text-red-600 text-sm font-medium">{error}</p>
              </div>
            )}
            
            <Button type="submit" disabled={loading} variant="primary" className="w-full" aria-label={loading ? "Creating account..." : "Sign up"}>
              {loading ? (
                <span className="flex items-center justify-center">
                  <Loading size="sm" />
                  <span className="ml-2">Creating account...</span>
                </span>
              ) : (
                'Sign up'
              )}
            </Button>

            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">Already a member</span>
                <Link to="/signin" className="focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded">
                  <Button variant="outline" aria-label="Go to login page">Login</Button>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
