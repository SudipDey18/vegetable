// src/pages/HomePage.js (updated with language support)
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { FaShoppingCart, FaLeaf, FaTruck, FaStar } from 'react-icons/fa';

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { language } = useLanguage();
  
  // Mock featured products
  const featuredProducts = [
    { 
      id: 1, 
      name: language === 'bn' ? 'টমেটো' : 'Tomato', 
      nameEn: 'Tomato', 
      price: 40, 
      unit: language === 'bn' ? 'কেজি' : 'kg', 
      image: 'https://shorturl.at/K7kjs' 
    },
    { 
      id: 2, 
      name: language === 'bn' ? 'পেঁয়াজ' : 'Onion', 
      nameEn: 'Onion', 
      price: 50, 
      unit: language === 'bn' ? 'কেজি' : 'kg', 
      image: 'https://shorturl.at/fOPpW' 
    },
    { 
      id: 3, 
      name: language === 'bn' ? 'আলু' : 'Potato', 
      nameEn: 'Potato', 
      price: 30, 
      unit: language === 'bn' ? 'কেজি' : 'kg', 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAe_o048JGVyv2J6Lwh6GFN5wxwmnOCK6sbA&s' 
    },
    { 
      id: 4, 
      name: language === 'bn' ? 'গাজর' : 'Carrot', 
      nameEn: 'Carrot', 
      price: 45, 
      unit: language === 'bn' ? 'কেজি' : 'kg', 
      image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80' 
    },
  ];

  const categories = [
    { id: 1, name: language === 'bn' ? 'শাকসবজি' : 'Leafy Vegetables', icon: <FaLeaf className="text-2xl" /> },
    { id: 2, name: language === 'bn' ? 'ফলমূল' : 'Fruits', icon: <FaLeaf className="text-2xl" /> },
    { id: 3, name: language === 'bn' ? 'মসলা' : 'Spices', icon: <FaLeaf className="text-2xl" /> },
    { id: 4, name: language === 'bn' ? 'শুকনো খাবার' : 'Dry Foods', icon: <FaLeaf className="text-2xl" /> },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-green-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">
            {language === 'bn' ? 'তাজা সবজি আপনার দরজায়' : 'Fresh Vegetables at Your Doorstep'}
          </h1>
          <p className="text-xl mb-8">
            {language === 'bn' 
              ? 'ঘরে বসেই অর্ডার করুন তাজা সবজি এবং পেতে দ্রুত ডেলিভারি' 
              : 'Order fresh vegetables from home and get fast delivery'}
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/products" className="bg-white text-green-700 px-6 py-3 rounded-md font-semibold hover:bg-green-100">
              {language === 'bn' ? 'এখনই কিনুন' : 'Shop Now'}
            </Link>
            {!isAuthenticated && (
              <Link to="/signup" className="bg-transparent border-2 border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-green-700">
                {language === 'bn' ? 'সাইন আপ করুন' : 'Sign Up'}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {language === 'bn' ? '100% তাজা পণ্য' : '100% Fresh Products'}
              </h3>
              <p className="text-gray-600">
                {language === 'bn' 
                  ? 'সরাসরি খামার থেকে আপনার কাছে তাজা সবজি' 
                  : 'Fresh vegetables directly from farms to your doorstep'}
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTruck className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {language === 'bn' ? 'দ্রুত ডেলিভারি' : 'Fast Delivery'}
              </h3>
              <p className="text-gray-600">
                {language === 'bn' 
                  ? 'অর্ডার করার ২৪ ঘন্টার মধ্যে হোম ডেলিভারি' 
                  : 'Home delivery within 24 hours of ordering'}
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaStar className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {language === 'bn' ? 'সেরা মানের' : 'Best Quality'}
              </h3>
              <p className="text-gray-600">
                {language === 'bn' 
                  ? 'সব পণ্য মান নিয়ন্ত্রণ ব্যবস্থার মাধ্যমে পরীক্ষিত' 
                  : 'All products tested through quality control measures'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            {language === 'bn' ? 'ক্যাটাগরি' : 'Categories'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map(category => (
              <Link key={category.id} to="/products" className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-green-600 mb-3 flex justify-center">
                  {category.icon}
                </div>
                <h3 className="font-semibold">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            {language === 'bn' ? 'বৈশিষ্ট্যযুক্ত পণ্য' : 'Featured Products'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <div key={product.id} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-gray-600 text-sm">{product.nameEn}</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="font-bold text-green-700">₹{product.price}/{product.unit}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700"
                    >
                      <FaShoppingCart />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/products" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700">
              {language === 'bn' ? 'সব পণ্য দেখুন' : 'View All Products'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;