// src/pages/ProductDetailPage.js (updated to remove reviews and fix nutrition info)
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { FaShoppingCart, FaArrowLeft } from 'react-icons/fa';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('description');
  const [product, setProduct] = useState(null);
  
  useEffect(() => {
    // Mock product data based on ID
    const products = {
      1: { 
        id: 1, 
        name: language === 'bn' ? 'টমেটো' : 'Tomato', 
        nameEn: 'Tomato', 
        price: 40, 
        unit: language === 'bn' ? 'কেজি' : 'kg', 
        description: language === 'bn' 
          ? 'তাজা ও মিষ্টি টমেটো। স্যালাড এবং রান্নার জন্য আদর্শ। ভিটামিন সি এবং অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ।' 
          : 'Fresh and sweet tomatoes. Ideal for salads and cooking. Rich in Vitamin C and antioxidants.', 
        nutrition: {
          calories: 18,
          protein: '0.9g',
          carbs: '3.9g',
          fat: '0.2g',
          fiber: '1.2g',
          vitaminC: '28%',
          potassium: '7%'
        },
        image: 'https://images.unsplash.com/photo-1592924359999-db81aa82226f?auto=format&fit=crop&w=800&q=80'
      },
      2: { 
        id: 2, 
        name: language === 'bn' ? 'পেঁয়াজ' : 'Onion', 
        nameEn: 'Onion', 
        price: 50, 
        unit: language === 'bn' ? 'কেজি' : 'kg', 
        description: language === 'bn' 
          ? 'তাজা পেঁয়াজ যা রান্নার স্বাদ বাড়ায়। ভিটামিন সি এবং ফাইবার সমৃদ্ধ।' 
          : 'Fresh onions that enhance the flavor of cooking. Rich in Vitamin C and fiber.', 
        nutrition: {
          calories: 40,
          protein: '1.1g',
          carbs: '9.3g',
          fat: '0.1g',
          fiber: '1.7g',
          vitaminC: '12%',
          potassium: '4%'
        },
        image: 'https://images.unsplash.com/photo-1518977676601-b5e4d005e8f1?auto=format&fit=crop&w=800&q=80'
      },
      3: { 
        id: 3, 
        name: language === 'bn' ? 'আলু' : 'Potato', 
        nameEn: 'Potato', 
        price: 30, 
        unit: language === 'bn' ? 'কেজি' : 'kg', 
        description: language === 'bn' 
          ? 'উচ্চমানের আলু যা বিভিন্ন রান্নায় ব্যবহার করা যায়। কার্বোহাইড্রেট এবং পটাশিয়াম সমৃদ্ধ।' 
          : 'High-quality potatoes that can be used in various cooking. Rich in carbohydrates and potassium.', 
        nutrition: {
          calories: 77,
          protein: '2g',
          carbs: '17g',
          fat: '0.1g',
          fiber: '2.2g',
          vitaminC: '32%',
          potassium: '15%'
        },
        image: 'https://images.unsplash.com/photo-1518977676601-b5e4d005e8f1?auto=format&fit=crop&w=800&q=80'
      },
      4: { 
        id: 4, 
        name: language === 'bn' ? 'গাজর' : 'Carrot', 
        nameEn: 'Carrot', 
        price: 45, 
        unit: language === 'bn' ? 'কেজি' : 'kg', 
        description: language === 'bn' 
          ? 'মিষ্টি এবং কুমড়ো গাজর যা ভিটামিন এ এবং বিটা-ক্যারোটিনে সমৃদ্ধ। চোখের স্বাস্থ্যের জন্য উপকারী।' 
          : 'Sweet and orange carrots rich in Vitamin A and beta-carotene. Beneficial for eye health.', 
        nutrition: {
          calories: 41,
          protein: '0.9g',
          carbs: '9.6g',
          fat: '0.2g',
          fiber: '2.8g',
          vitaminA: '184%',
          vitaminK: '13%'
        },
        image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80'
      },
    };
    
    setProduct(products[id] || null);
  }, [id, language]);
  
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-xl">
          {language === 'bn' ? 'পণ্য পাওয়া যায়নি।' : 'Product not found.'}
        </p>
        <Link to="/products" className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
          {language === 'bn' ? 'পণ্যের তালিকায় ফিরে যান' : 'Back to Product List'}
        </Link>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    addToCart(product, 1);
  };
  
  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Link to="/products" className="flex items-center text-green-600 mb-6 hover:text-green-800">
          <FaArrowLeft className="mr-2" /> 
          {language === 'bn' ? 'পণ্যের তালিকায় ফিরে যান' : 'Back to Product List'}
        </Link>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img src={product.image} alt={product.name} className="w-full h-96 object-cover" />
            </div>
            <div className="md:w-1/2 p-8">
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-gray-600 mb-4">{product.nameEn}</p>
              
              <p className="text-2xl font-bold text-green-700 mb-6">₹{product.price}/{product.unit}</p>
              
              <p className="text-gray-700 mb-8">{product.description}</p>
              
              <div className="flex space-x-4">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700 flex items-center justify-center"
                >
                  <FaShoppingCart className="mr-2" /> 
                  {language === 'bn' ? 'কার্টে যোগ করুন' : 'Add to Cart'}
                </button>
                <button className="bg-green-100 text-green-700 py-3 px-6 rounded-md font-semibold hover:bg-green-200">
                  {language === 'bn' ? 'এখনই কিনুন' : 'Buy Now'}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Details Tabs */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <div className="border-b border-gray-200 mb-6">
            <div className="flex space-x-8">
              <button 
                className={`pb-3 px-1 border-b-2 font-semibold ${activeTab === 'description' ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-green-600'}`}
                onClick={() => setActiveTab('description')}
              >
                {language === 'bn' ? 'বিবরণ' : 'Description'}
              </button>
              <button 
                className={`pb-3 px-1 border-b-2 font-semibold ${activeTab === 'nutrition' ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-green-600'}`}
                onClick={() => setActiveTab('nutrition')}
              >
                {language === 'bn' ? 'পুষ্টি তথ্য' : 'Nutrition Info'}
              </button>
            </div>
          </div>
          
          <div>
            {activeTab === 'description' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {language === 'bn' ? 'পণ্যের বিবরণ' : 'Product Description'}
                </h3>
                <p className="text-gray-700 mb-4">
                  {language === 'bn' 
                    ? `আমাদের ${product.name} সরাসরি স্থানীয় খামার থেকে সংগ্রহ করা হয়, যা নিশ্চিত করে যে আপনি সবচেয়ে তাজা এবং মানসম্পন্ন পণ্য পাচ্ছেন। আমরা কঠোর মান নিয়ন্ত্রণ ব্যবস্থা অনুসরণ করি এবং নিশ্চিত করি যে প্রতিটি পণ্য আমাদের মান মেনে চলে।` 
                    : `Our ${product.name} is collected directly from local farms, ensuring that you get the freshest and highest quality products. We follow strict quality control measures and ensure that every product meets our standards.`}
                </p>
                <p className="text-gray-700">
                  {language === 'bn' 
                    ? `আমাদের ${product.name} সম্পূর্ণ প্রাকৃতিক এবং কোনো ক্ষতিকারক রাসায়নিক ছাড়াই উৎপাদিত হয়। এটি আপনার পরিবারের জন্য একটি স্বাস্থ্যকর পছন্দ।` 
                    : `Our ${product.name} is completely natural and produced without any harmful chemicals. It is a healthy choice for your family.`}
                </p>
              </div>
            )}
            
            {activeTab === 'nutrition' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {language === 'bn' ? 'পুষ্টি তথ্য' : 'Nutrition Information'}
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'পুষ্টি' : 'Nutrient'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'পরিমাণ (প্রতি 100g)' : 'Amount (per 100g)'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'দৈনিক মূল্যের %' : '% Daily Value*'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {language === 'bn' ? 'ক্যালরি' : 'Calories'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.nutrition.calories}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {Math.round((product.nutrition.calories / 2000) * 100)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {language === 'bn' ? 'প্রোটিন' : 'Protein'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.nutrition.protein}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {Math.round((parseFloat(product.nutrition.protein) / 50) * 100)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {language === 'bn' ? 'কার্বোহাইড্রেট' : 'Carbohydrates'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.nutrition.carbs}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {Math.round((parseFloat(product.nutrition.carbs) / 300) * 100)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {language === 'bn' ? 'চর্বি' : 'Fat'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.nutrition.fat}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {Math.round((parseFloat(product.nutrition.fat) / 65) * 100)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {language === 'bn' ? 'ফাইবার' : 'Fiber'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.nutrition.fiber}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {Math.round((parseFloat(product.nutrition.fiber) / 25) * 100)}%
                        </td>
                      </tr>
                      {product.nutrition.vitaminC && (
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {language === 'bn' ? 'ভিটামিন সি' : 'Vitamin C'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.vitaminC}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.vitaminC}
                          </td>
                        </tr>
                      )}
                      {product.nutrition.vitaminA && (
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {language === 'bn' ? 'ভিটামিন এ' : 'Vitamin A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.vitaminA}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.vitaminA}
                          </td>
                        </tr>
                      )}
                      {product.nutrition.vitaminK && (
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {language === 'bn' ? 'ভিটামিন কে' : 'Vitamin K'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.vitaminK}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.vitaminK}
                          </td>
                        </tr>
                      )}
                      {product.nutrition.potassium && (
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {language === 'bn' ? 'পটাশিয়াম' : 'Potassium'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.potassium}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.nutrition.potassium}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  *{language === 'bn' 
                    ? 'দৈনিক মূল্যের শতাংশ ২,০০০ ক্যালরি ডায়েটের উপর ভিত্তি করে।' 
                    : 'Percent Daily Values are based on a 2,000 calorie diet.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;