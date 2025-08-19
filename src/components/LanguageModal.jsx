// src/components/LanguageModal.js
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FaGlobe } from 'react-icons/fa';

const LanguageModal = () => {
  const { showLanguageModal, changeLanguage } = useLanguage();

  if (!showLanguageModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaGlobe className="text-green-600 text-2xl" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Choose Your Language</h2>
          <p className="text-gray-600">আপনার ভাষা নির্বাচন করুন</p>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={() => changeLanguage('en')}
            className="w-full bg-white border-2 border-green-600 text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
          >
            English
          </button>
          <button
            onClick={() => changeLanguage('bn')}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            বাংলা
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageModal;