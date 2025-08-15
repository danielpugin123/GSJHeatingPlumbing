import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Lock, Mail, Eye, EyeOff, UserPlus, LogIn } from 'lucide-react';

interface AdminAuthProps {
  onAuthSuccess: () => void;
}

const AdminAuth: React.FC<AdminAuthProps> = ({ onAuthSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccessMessage('');

    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      let error;
      
      if (isSignUp) {
        const result = await supabase.auth.signUp({
          email,
          password,
        });
        error = result.error;
        
        if (!error && result.data.user) {
          if (!result.data.user.email_confirmed_at) {
            setSuccessMessage('Account created! Please check your email and click the confirmation link to complete signup, then return here to login.');
            setIsSignUp(false);
          } else {
            // User is immediately confirmed
            onAuthSuccess();
          }
          setIsLoading(false);
          return;
        }
      } else {
        const result = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        error = result.error;
      }

      if (error) {
        setError(error.message);
      } else {
        onAuthSuccess();
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError('');
    setSuccessMessage('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-800 flex items-center justify-center p-4 -mt-32 pt-32">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4 p-2">
            <img
              src="/Untitled_design__2___1_-removebg-preview.png"
              alt="GSJ Plumbing & Heating Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex items-center justify-center mb-4">
            {isSignUp ? (
              <UserPlus className="w-6 h-6 text-custom-blue-300 mr-2" />
            ) : (
              <LogIn className="w-6 h-6 text-blue-600 mr-2" />
            )}
            <h1 className="text-2xl font-bold text-gray-800">
              {isSignUp ? 'Create Admin Account' : 'Admin Login'}
            </h1>
          </div>
          <p className="text-gray-600">
            {isSignUp 
              ? 'Create your admin account to manage the website' 
              : 'Sign in to access your website dashboard'
            }
          </p>
        </div>

        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-green-700 text-sm">{successMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300 focus:border-custom-blue-300"
                placeholder={isSignUp ? "your-email@example.com" : "admin@gsjplumbing.co.uk"}
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300 focus:border-custom-blue-300"
                placeholder={isSignUp ? "Create a strong password (min 6 characters)" : "Enter your password"}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {isSignUp && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300 focus:border-custom-blue-300"
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full ${
              isSignUp 
                ? 'bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44]' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            } disabled:bg-gray-400 disabled:cursor-not-allowed py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2`}
          >
            {isLoading ? (
              <span>{isSignUp ? 'Creating Account...' : 'Signing In...'}</span>
            ) : (
              <>
                {isSignUp ? (
                  <>
                    <UserPlus className="w-5 h-5" />
                    <span>Create Admin Account</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    <span>Sign In to Dashboard</span>
                  </>
                )}
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={toggleMode}
            className={`${
              isSignUp 
                ? 'text-blue-600 hover:text-blue-700' 
                : 'text-custom-blue-300 hover:text-custom-blue-400'
            } font-medium text-sm transition-colors`}
          >
            {isSignUp 
              ? '← Back to Sign In' 
              : "Need an admin account? Create one →"
            }
          </button>
        </div>
        
        {isSignUp && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Account Setup:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Use a strong, unique password</li>
              <li>• You'll receive a confirmation email</li>
              <li>• Click the link to activate your account</li>
              <li>• Return here to sign in</li>
            </ul>
          </div>
        )}
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Secure admin access for GSJ Plumbing & Heating Ltd
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminAuth;