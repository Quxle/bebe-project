import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

const Login: React.FC = () => {
  const { login, services, allUsers } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); // Just for UI, logic uses name for simplicity
  
  // Admin Security Code State
  const [adminCode, setAdminCode] = useState('');
  
  // Password Visibility State
  const [showPassword, setShowPassword] = useState(false);

  // Forgot Password State
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    
    // Security Check for Admin
    if (role === UserRole.ADMIN) {
        // Hardcoded security code for demonstration
        if (adminCode !== 'search12345') {
            alert('Invalid Admin Security Code! Access Denied.');
            return;
        }
    }
    
    // Simulating auth
    login(role, name);

    // Redirect logic based on role
    if (role === UserRole.CUSTOMER) {
      navigate('/');
    } else if (role === UserRole.PROVIDER) {
      // For providers, try to redirect to their public page if it exists
      const existingUser = allUsers.find(u => u.name === name && u.role === role);
      if (existingUser) {
          const userService = services.find(s => s.providerId === existingUser.id);
          if (userService) {
              navigate(`/service/${userService.id}`);
              return;
          }
      }
      navigate('/dashboard');
    } else {
      // Admin and Job Seeker go to dashboard
      navigate('/dashboard');
    }
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (email) {
          alert(`Password reset instructions have been sent to ${email}. Please check your inbox.`);
          setIsForgotPassword(false);
      } else {
          alert('Please enter your registered email address.');
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {isForgotPassword ? 'Reset Password' : (activeTab === 'login' ? 'Sign in to your account' : 'Create a new account')}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          
          {/* Tabs - Hide in forgot password mode */}
          {!isForgotPassword && (
            <div className="flex border-b border-gray-200 mb-6">
               <button 
                  onClick={() => setActiveTab('login')} 
                  className={`flex-1 py-2 text-center text-sm font-medium ${activeTab === 'login' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
               >
                  Login
               </button>
               <button 
                  onClick={() => setActiveTab('register')} 
                  className={`flex-1 py-2 text-center text-sm font-medium ${activeTab === 'register' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
               >
                  Register
               </button>
            </div>
          )}

          {isForgotPassword ? (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-6">
                  <div>
                      <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700">Email Address</label>
                      <div className="mt-1">
                          <input
                            id="reset-email"
                            name="reset-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="Enter your registered email"
                          />
                      </div>
                      <p className="mt-2 text-xs text-gray-500">We'll send you a link to reset your password.</p>
                  </div>

                  <div className="flex flex-col gap-3">
                      <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Send Reset Link
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsForgotPassword(false)}
                        className="w-full flex justify-center items-center gap-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                      >
                        <ArrowLeft className="h-4 w-4" /> Back to Login
                      </button>
                  </div>
              </form>
          ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                
                {/* Role Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">I am a...</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                  >
                    <option value={UserRole.CUSTOMER}>Customer (Looking for services)</option>
                    <option value={UserRole.PROVIDER}>Provider (Offering services)</option>
                    <option value={UserRole.JOB_SEEKER}>Job Seeker (Looking for work)</option>
                    <option value={UserRole.ADMIN}>Admin</option>
                  </select>
                </div>

                {/* Name Input */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="mt-1">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                  </div>
                </div>

                {/* Admin Security Code Input */}
                {role === UserRole.ADMIN && (
                    <div className="bg-red-50 p-4 rounded-md border border-red-200">
                        <label htmlFor="adminCode" className="block text-sm font-bold text-red-700 mb-1 flex items-center gap-2">
                            <Lock className="h-4 w-4" /> Admin Security Code
                        </label>
                        <input
                            id="adminCode"
                            name="adminCode"
                            type="password"
                            required
                            value={adminCode}
                            onChange={(e) => setAdminCode(e.target.value)}
                            placeholder="Enter admin code"
                            className="appearance-none block w-full px-3 py-2 border border-red-300 rounded-md shadow-sm placeholder-red-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        />
                    </div>
                )}

                {/* Email Input (Mock) */}
                 <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                  </div>
                </div>

                {/* Password (Mock) */}
                 <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="mt-1 relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm pr-10"
                    />
                    <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? (
                            <EyeOff className="h-5 w-5" aria-hidden="true" />
                        ) : (
                            <Eye className="h-5 w-5" aria-hidden="true" />
                        )}
                    </button>
                  </div>
                </div>

                {/* Forgot Password Link */}
                <div className="flex items-center justify-end">
                    <div className="text-sm">
                      <button 
                        type="button" 
                        onClick={() => setIsForgotPassword(true)} 
                        className="font-medium text-indigo-600 hover:text-indigo-500 bg-transparent border-none p-0 focus:outline-none"
                      >
                        Forgot your password?
                      </button>
                    </div>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    {activeTab === 'login' ? 'Sign In' : 'Register'}
                  </button>
                </div>
              </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;