// src/pages/ProductListPage.js (updated to remove quantity adjustment)
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { FaShoppingCart, FaSearch, FaFilter } from 'react-icons/fa';

const ProductListPage = () => {
  const { addToCart } = useCart();
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Mock products data
  const categories = [
    { id: 'all', name: language === 'bn' ? 'সব ক্যাটাগরি' : 'All Categories' },
    { id: 'leafy', name: language === 'bn' ? 'শাকসবজি' : 'Leafy Vegetables' },
    { id: 'root', name: language === 'bn' ? 'মূল সবজি' : 'Root Vegetables' },
    { id: 'fruit', name: language === 'bn' ? 'ফলমূল' : 'Fruits' },
    { id: 'spice', name: language === 'bn' ? 'মসলা' : 'Spices' },
  ];

  const products = [
    { id: 1, name: language === 'bn' ? 'টমেটো' : 'Tomato', nameEn: 'Tomato', price: 40, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'fruit', image: 'https://shorturl.at/K7kjs' },
    { id: 2, name: language === 'bn' ? 'পেঁয়াজ' : 'Onion', nameEn: 'Onion', price: 50, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'root', image: 'https://shorturl.at/fOPpW' },
    { id: 3, name: language === 'bn' ? 'আলু' : 'Potato', nameEn: 'Potato', price: 30, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'root', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAe_o048JGVyv2J6Lwh6GFN5wxwmnOCK6sbA&s' },
    { id: 4, name: language === 'bn' ? 'গাজর' : 'Carrot', nameEn: 'Carrot', price: 45, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'root', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80' },
    { id: 5, name: language === 'bn' ? 'পালং শাক' : 'Spinach', nameEn: 'Spinach', price: 25, unit: language === 'bn' ? 'আঁটি' : 'bunch', category: 'leafy', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn0t4jK2jG-PjFIg1jjS5IJtRaJTEuVS_41A&s' },
    { id: 6, name: language === 'bn' ? 'লাল শাক' : 'Red Spinach', nameEn: 'Red Spinach', price: 30, unit: language === 'bn' ? 'আঁটি' : 'bunch', category: 'leafy', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlCX-6MPaeckGDXLt9JbgtDVJoqFBbqKTO7Q&s' },
    { id: 7, name: language === 'bn' ? 'কাঁচা মরিচ' : 'Green Chili', nameEn: 'Green Chili', price: 80, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'spice', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfAJMOjtIR_RhMGb3qw3H2pcDhNyNWtx5Eaw&s' },
    { id: 8, name: language === 'bn' ? 'রসুন' : 'Garlic', nameEn: 'Garlic', price: 200, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'spice', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm7CXNc0ZPg2qljJzjSEkv-3Ib_URFubTBDw&s' },
    { id: 9, name: language === 'bn' ? 'বেগুন' : 'Eggplant', nameEn: 'Eggplant', price: 35, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'fruit', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6RhlOj93AJTDEFDZxsEQAympyrSVWuu-DdA&s' },
    { id: 10, name: language === 'bn' ? 'কুমড়া' : 'Pumpkin', nameEn: 'Pumpkin', price: 25, unit: language === 'bn' ? 'কেজি' : 'kg', category: 'fruit', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTooGdPqKeGqccnVcBZHbIOcblrz0KUhNEFaw&s' },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         product.nameEn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">
          {language === 'bn' ? 'সব পণ্য' : 'All Products'}
        </h1>
        
        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder={language === 'bn' ? 'পণ্য খুঁজুন...' : 'Search products...'}
              className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
          </div>
          
          <div className="relative">
            <select
              className="w-full md:w-64 p-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
            <FaFilter className="absolute left-3 top-3.5 text-gray-400" />
          </div>
        </div>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              </Link>
              <div className="p-4">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-gray-600 text-sm">{product.nameEn}</p>
                </Link>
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
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {language === 'bn' 
                ? 'কোন পণ্য পাওয়া যায়নি। অন্য কিওয়ার্ড দিয়ে চেষ্টা করুন।' 
                : 'No products found. Try with different keywords.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListPage;