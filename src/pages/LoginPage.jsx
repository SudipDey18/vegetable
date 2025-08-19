// src/pages/LoginPage.js (updated to handle JWT token)
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { FaMobileAlt, FaLock, FaEye, FaEyeSlash, FaInfoCircle } from 'react-icons/fa';

const LoginPage = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simple validation
    if (!mobileNumber || !password) {
      setError(language === 'bn' ? 'মোবাইল নম্বর এবং পাসওয়ার্ড প্রয়োজন' : 'Mobile number and password required');
      setIsLoading(false);
      return;
    }
    
    try {
      // In a real app, this would make an API call
      const response = await mockLoginApi(mobileNumber, password);
      
      if (response.success) {
        login(mobileNumber, response.token);
        
        // Redirect based on user role
        if (response.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (response.role === 'employee') {
          navigate('/employee/dashboard');
        } else {
          navigate('/');
        }
      } else {
        setError(language === 'bn' ? 'ভুল মোবাইল নম্বর বা পাসওয়ার্ড' : 'Wrong mobile number or password');
      }
    } catch (err) {
      setError(language === 'bn' ? 'লগইন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।' : 'Login failed. Please try again.');
    }
    
    setIsLoading(false);
  };
  
  // Mock API function
  const mockLoginApi = async (mobile, password) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Demo credentials
    if (mobile === '0987654321' && password === 'password') {
      return {
        success: true,
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJOYW1lIjoiVXNlciBEZW1vIiwiTW9iaWxlIjoiMDk4NzY1NDMyMSIsIlJvbGUiOiJ1c2VyIiwiQmxvY2tlZCI6ZmFsc2V9.signature',
        role: 'user'
      };
    } else if (mobile === '0987654322' && password === 'admin') {
      return {
        success: true,
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJOYW1lIjoiQWRtaW4gRGVtbyIsIk1vYmlsZSI6IjA5ODc2NTQzMjIiwiUm9sZSI6ImFkbWluIiwiQmxvY2tlZCI6ZmFsc2V9.signature',
        role: 'admin'
      };
    } else if (mobile === '0987654323' && password === 'employee') {
      return {
        success: true,
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJOYW1lIjoiRW1wbG95ZWUgRGVtbyIsIk1vYmlsZSI6IjA5ODc2NTQzMjMiLCJSb2xlIjoiZW1wbG95ZWUiLCJCbG9ja2VkIjpmYWxzZX0.signature',
        role: 'employee'
      };
    } else if (mobile === '0987654324' && password === 'blocked') {
      return {
        success: true,
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJOYW1lIjoiQmxvY2tlZCBVc2VyIiwiTW9iaWxlIjoiMDk4NzY1NDMyNCIsIlJvbGUiOiJ1c2VyIiwiQmxvY2tlZCI6dHJ1ZX0.signature',
        role: 'user'
      };
    }
    
    return { success: false };
  };
  
  // Auto-fill demo credentials
  const fillDemoCredentials = (type) => {
    switch (type) {
      case 'user':
        setMobileNumber('0987654321');
        setPassword('password');
        break;
      case 'admin':
        setMobileNumber('0987654322');
        setPassword('admin');
        break;
      case 'employee':
        setMobileNumber('0987654323');
        setPassword('employee');
        break;
      case 'blocked':
        setMobileNumber('0987654324');
        setPassword('blocked');
        break;
      default:
        setMobileNumber('0987654321');
        setPassword('password');
    }
  };
  
  return (
    <div className="bg-gray-50 py-12 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-green-600 text-white py-6 text-center">
            <h1 className="text-2xl font-bold">
              {language === 'bn' ? 'লগইন' : 'Login'}
            </h1>
            <p className="mt-2">
              {language === 'bn' ? 'আপনার অ্যাকাউন্টে লগইন করুন' : 'Login to your account'}
            </p>
          </div>
          
          <div className="p-8">
            {/* Demo Credentials Notice */}
            <div className="mb-6 p-4 bg-blue-50 rounded-md border border-blue-200">
              <div className="flex items-start">
                <FaInfoCircle className="text-blue-500 mt-1 mr-2" />
                <div>
                  <h3 className="font-semibold text-blue-800">
                    {language === 'bn' ? 'ডেমো অ্যাকাউন্ট' : 'Demo Accounts'}
                  </h3>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <button 
                      type="button" 
                      onClick={() => fillDemoCredentials('user')}
                      className="text-sm bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                    >
                      {language === 'bn' ? 'ইউজার' : 'User'}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => fillDemoCredentials('admin')}
                      className="text-sm bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                    >
                      {language === 'bn' ? 'অ্যাডমিন' : 'Admin'}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => fillDemoCredentials('employee')}
                      className="text-sm bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                    >
                      {language === 'bn' ? 'এমপ্লয়ী' : 'Employee'}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => fillDemoCredentials('blocked')}
                      className="text-sm bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                    >
                      {language === 'bn' ? 'ব্লকড' : 'Blocked'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {error && (
              <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-md">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaMobileAlt className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার মোবাইল নম্বর লিখুন' : 'Enter your mobile number'}
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার পাসওয়ার্ড লিখুন' : 'Enter your password'}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash className="text-gray-400" /> : <FaEye className="text-gray-400" />}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                    {language === 'bn' ? 'আমাকে মনে রাখুন' : 'Remember me'}
                  </label>
                </div>
                
                <a href="#" className="text-sm text-green-600 hover:text-green-800">
                  {language === 'bn' ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
                </a>
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {isLoading 
                  ? (language === 'bn' ? 'লগইন হচ্ছে...' : 'Logging in...') 
                  : (language === 'bn' ? 'লগইন' : 'Login')}
              </button>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                {language === 'bn' ? 'অ্যাকাউন্ট নেই? ' : "Don't have an account? "}
                <Link to="/signup" className="text-green-600 hover:text-green-800 font-semibold">
                  {language === 'bn' ? 'সাইন আপ করুন' : 'Sign Up'}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;