// src/pages/SignupPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { FaUser, FaMobileAlt, FaLock, FaEye, FaEyeSlash, FaMapMarkerAlt, FaHome, FaInfoCircle } from 'react-icons/fa';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    address: '',
    city: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Validation
    if (!formData.name || !formData.mobile || !formData.password || !formData.confirmPassword || !formData.address || !formData.city) {
      setError(language === 'bn' ? 'সব ফিল্ড পূরণ করুন' : 'Please fill all fields');
      setIsLoading(false);
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError(language === 'bn' ? 'পাসওয়ার্ড মেলেনি' : 'Passwords do not match');
      setIsLoading(false);
      return;
    }
    
    if (formData.password.length < 6) {
      setError(language === 'bn' ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে' : 'Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }
    
    // Mock signup
    setTimeout(() => {
      // In a real app, this would make an API call
      login(formData.mobile);
      navigate('/');
      setIsLoading(false);
    }, 1000);
  };
  
  return (
    <div className="bg-gray-50 py-12 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-green-600 text-white py-6 text-center">
            <h1 className="text-2xl font-bold">
              {language === 'bn' ? 'সাইন আপ' : 'Sign Up'}
            </h1>
            <p className="mt-2">
              {language === 'bn' ? 'নতুন অ্যাকাউন্ট তৈরি করুন' : 'Create a new account'}
            </p>
          </div>
          
          <div className="p-8">
            {/* Demo Credentials Notice */}
            <div className="mb-6 p-4 bg-blue-50 rounded-md border border-blue-200">
              <div className="flex items-start">
                <FaInfoCircle className="text-blue-500 mt-1 mr-2" />
                <div>
                  <h3 className="font-semibold text-blue-800">
                    {language === 'bn' ? 'ডেমো অ্যাকাউন্ট' : 'Demo Account'}
                  </h3>
                  <p className="text-blue-700 text-sm">
                    {language === 'bn' 
                      ? 'ডেমো অ্যাকাউন্ট ব্যবহার করতে লগইন পেজে যান।' 
                      : 'To use demo account, go to login page.'}
                  </p>
                  <Link 
                    to="/login" 
                    className="mt-2 inline-block text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                  >
                    {language === 'bn' ? 'লগইন পেজে যান' : 'Go to Login Page'}
                  </Link>
                </div>
              </div>
            </div>
            
            {error && (
              <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-md">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'পূর্ণ নাম' : 'Full Name'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার পূর্ণ নাম' : 'Your full name'}
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaMobileAlt className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার মোবাইল নম্বর' : 'Your mobile number'}
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'পাসওয়ার্ড তৈরি করুন' : 'Create password'}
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
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-400" />
                  </div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'পাসওয়ার্ড আবার লিখুন' : 'Enter password again'}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FaEyeSlash className="text-gray-400" /> : <FaEye className="text-gray-400" />}
                  </button>
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'ঠিকানা' : 'Address'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaHome className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার ঠিকানা' : 'Your address'}
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">
                  {language === 'bn' ? 'শহর' : 'City'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaMapMarkerAlt className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার শহর' : 'Your city'}
                  />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {isLoading 
                  ? (language === 'bn' ? 'অ্যাকাউন্ট তৈরি হচ্ছে...' : 'Creating account...') 
                  : (language === 'bn' ? 'সাইন আপ' : 'Sign Up')}
              </button>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                {language === 'bn' ? 'ইতিমধ্যে অ্যাকাউন্ট আছে? ' : "Already have an account? "}
                <Link to="/login" className="text-green-600 hover:text-green-800 font-semibold">
                  {language === 'bn' ? 'লগইন করুন' : 'Login'}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;