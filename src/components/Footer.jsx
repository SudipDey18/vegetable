// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Footer = () => {
  const { language } = useLanguage();
  
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <span className="mr-2">🥬</span>
              <span>{language === 'bn' ? 'সবজি বাজার' : 'Sabji Bazar'}</span>
            </h2>
            <p className="mb-4">
              {language === 'bn' 
                ? 'তাজা সবজি আপনার দরজায় পৌঁছে দেওয়ার প্রতিশ্রুতি।' 
                : 'Promise of delivering fresh vegetables to your doorstep.'}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'bn' ? 'দ্রুত লিংক' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'হোম' : 'Home'}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'পণ্য' : 'Products'}
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'আমার অর্ডার' : 'My Orders'}
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'লগইন' : 'Login'}
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'রেজিস্টার' : 'Register'}
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'bn' ? 'ক্যাটাগরি' : 'Categories'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'শাকসবজি' : 'Leafy Vegetables'}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'ফলমূল' : 'Fruits'}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'মসলা' : 'Spices'}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'শুকনো খাবার' : 'Dry Foods'}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white">
                  {language === 'bn' ? 'দুগ্ধজাত পণ্য' : 'Dairy Products'}
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'bn' ? 'যোগাযোগ' : 'Contact'}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-green-500" />
                <span>
                  {language === 'bn' 
                    ? '১২৩ সল্টলেক রোড, কলকাতা, পশ্চিমবঙ্গ' 
                    : '123 Salt Lake Road, Kolkata, West Bengal'}
                </span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-green-500" />
                <span>+৯১ ৯৮৭৬৫ ৪৩২১০</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-green-500" />
                <span>info@sabjibazar.in</span>
              </li>
              <li className="flex items-center">
                <FaClock className="mr-3 text-green-500" />
                <span>
                  {language === 'bn' ? 'সকাল ৮টা - রাত ১০টা' : '8 AM - 10 PM'}
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} {language === 'bn' ? 'সবজি বাজার' : 'Sabji Bazar'}. 
            {language === 'bn' ? ' সর্বস্বত্ব সংরক্ষিত।' : ' All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;