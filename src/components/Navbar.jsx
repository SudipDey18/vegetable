// src/components/Navbar.js (updated to fix language dropdown hover issue)
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { FaShoppingCart, FaUser, FaHome, FaList, FaHistory, FaSignOutAlt, FaBars, FaTimes, FaGlobe, FaChevronDown } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, currentUser, logout } = useAuth();
  const { getCartCount } = useCart();
  const { language, changeLanguage } = useLanguage();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const sidebarRef = useRef(null);
  const languageDropdownRef = useRef(null);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
      
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target)) {
        setIsLanguageDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  };

  const navItems = [
    { to: '/', icon: <FaHome />, label: language === 'bn' ? 'হোম' : 'Home' },
    { to: '/products', icon: <FaList />, label: language === 'bn' ? 'পণ্য' : 'Products' },
  ];

  const authItems = isAuthenticated ? [
    { to: '/orders', icon: <FaHistory />, label: language === 'bn' ? 'অর্ডার' : 'Orders' },
    { to: '/cart', icon: <FaShoppingCart />, label: language === 'bn' ? 'কার্ট' : 'Cart' },
  ] : [];

  return (
    <>
      <nav className="bg-green-600 text-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              {/* Mobile menu button */}
              <button 
                onClick={toggleSidebar}
                className="md:hidden mr-3 text-white focus:outline-none"
              >
                {isSidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
              
              <Link to="/" className="text-xl font-bold flex items-center">
                <span className="mr-2">🥬</span>
                <span>{language === 'bn' ? 'সবজি বাজার' : 'Sabji Bazar'}</span>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} className="flex items-center hover:text-green-200">
                  {item.icon}
                  <span className="ml-1">{item.label}</span>
                </Link>
              ))}
              
              {authItems.map((item) => (
                <Link key={item.to} to={item.to} className="flex items-center hover:text-green-200">
                  {item.icon}
                  <span className="ml-1">{item.label}</span>
                  {item.to === '/cart' && getCartCount() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {getCartCount()}
                    </span>
                  )}
                </Link>
              ))}
              
              {/* Language Switcher */}
              <div className="relative" ref={languageDropdownRef}>
                <button 
                  onClick={toggleLanguageDropdown}
                  className="flex items-center hover:text-green-200 focus:outline-none"
                >
                  <FaGlobe className="mr-1" />
                  <span>{language === 'bn' ? 'বাংলা' : 'English'}</span>
                  <FaChevronDown className="ml-1 text-xs" />
                </button>
                <div className={`absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg py-1 z-50 transition-all duration-200 ${
                  isLanguageDropdownOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'
                }`}>
                  <button 
                    onClick={() => {
                      changeLanguage('bn');
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 hover:bg-green-100 ${language === 'bn' ? 'bg-green-100' : ''}`}
                  >
                    বাংলা
                  </button>
                  <button 
                    onClick={() => {
                      changeLanguage('en');
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 hover:bg-green-100 ${language === 'en' ? 'bg-green-100' : ''}`}
                  >
                    English
                  </button>
                </div>
              </div>
              
              {isAuthenticated ? (
                <div className="flex items-center">
                  <FaUser className="mr-1" />
                  <span className="mr-2">{currentUser.mobileNumber}</span>
                  <button onClick={logout} className="flex items-center hover:text-green-200">
                    <FaSignOutAlt className="mr-1" />
                    <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="hover:text-green-200">
                    {language === 'bn' ? 'লগইন' : 'Login'}
                  </Link>
                  <Link to="/signup" className="bg-white text-green-600 px-3 py-1 rounded-md hover:bg-green-100">
                    {language === 'bn' ? 'রেজিস্টার' : 'Register'}
                  </Link>
                </>
              )}
            </div>
            
            {/* Mobile Cart Icon */}
            <div className="md:hidden relative">
              <Link to="/cart" className="text-white">
                <FaShoppingCart size={20} />
                {getCartCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Mobile Sidebar */}
      <div 
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full w-64 bg-white text-gray-800 shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-xl font-bold flex items-center text-green-600">
              <span className="mr-2">🥬</span>
              <span>{language === 'bn' ? 'সবজি বাজার' : 'Sabji Bazar'}</span>
            </Link>
            <button 
              onClick={toggleSidebar}
              className="text-gray-500 hover:text-gray-700"
            >
              <FaTimes size={20} />
            </button>
          </div>
        </div>
        
        <div className="p-4">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-500 mb-2">{language === 'bn' ? 'নেভিগেশন' : 'Navigation'}</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link 
                    to={item.to} 
                    onClick={toggleSidebar}
                    className="flex items-center py-2 px-3 rounded-md hover:bg-green-50"
                  >
                    {item.icon}
                    <span className="ml-3">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {authItems.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-500 mb-2">{language === 'bn' ? 'অ্যাকাউন্ট' : 'Account'}</h3>
              <ul className="space-y-2">
                {authItems.map((item) => (
                  <li key={item.to}>
                    <Link 
                      to={item.to} 
                      onClick={toggleSidebar}
                      className="flex items-center py-2 px-3 rounded-md hover:bg-green-50"
                    >
                      {item.icon}
                      <span className="ml-3">{item.label}</span>
                      {item.to === '/cart' && getCartCount() > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {getCartCount()}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="mb-6">
            <h3 className="font-semibold text-gray-500 mb-2">{language === 'bn' ? 'ভাষা' : 'Language'}</h3>
            <div className="space-y-2">
              <button 
                onClick={() => {
                  changeLanguage('bn');
                  toggleSidebar();
                }}
                className={`w-full text-left py-2 px-3 rounded-md ${language === 'bn' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`}
              >
                বাংলা
              </button>
              <button 
                onClick={() => {
                  changeLanguage('en');
                  toggleSidebar();
                }}
                className={`w-full text-left py-2 px-3 rounded-md ${language === 'en' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`}
              >
                English
              </button>
            </div>
          </div>
          
          {isAuthenticated ? (
            <div className="border-t pt-4">
              <div className="flex items-center mb-3">
                <div className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  <FaUser className="text-green-600" />
                </div>
                <div>
                  <p className="font-medium">{currentUser.mobileNumber}</p>
                  <p className="text-sm text-gray-500">{language === 'bn' ? 'গ্রাহক' : 'Customer'}</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  logout();
                  toggleSidebar();
                }}
                className="flex items-center w-full py-2 px-3 rounded-md hover:bg-red-50 text-red-600"
              >
                <FaSignOutAlt className="mr-3" />
                {language === 'bn' ? 'লগআউট' : 'Logout'}
              </button>
            </div>
          ) : (
            <div className="border-t pt-4 space-y-2">
              <Link 
                to="/login" 
                onClick={toggleSidebar}
                className="block w-full py-2 px-3 rounded-md hover:bg-gray-100 text-center"
              >
                {language === 'bn' ? 'লগইন' : 'Login'}
              </Link>
              <Link 
                to="/signup" 
                onClick={toggleSidebar}
                className="block w-full py-2 px-3 rounded-md bg-green-600 text-white hover:bg-green-700 text-center"
              >
                {language === 'bn' ? 'রেজিস্টার' : 'Register'}
              </Link>
            </div>
          )}
        </div>
      </div>
      
      {/* Overlay when sidebar is open */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
};

export default Navbar;