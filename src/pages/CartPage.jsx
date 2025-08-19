// src/pages/CartPage.js (updated to ensure quantity adjustment only works in cart page)
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { FaTrash, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { language } = useLanguage();
  
  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
            <div className="text-green-600 text-6xl mb-6 flex justify-center">
              <FaShoppingCart />
            </div>
            <h2 className="text-2xl font-bold mb-4">
              {language === 'bn' ? 'আপনার কার্ট খালি' : 'Your Cart is Empty'}
            </h2>
            <p className="text-gray-600 mb-8">
              {language === 'bn' 
                ? 'আপনার কার্টে কোনো পণ্য নেই। পণ্য যোগ করতে আমাদের পণ্যের পাতায় যান।' 
                : 'There are no items in your cart. Go to our products page to add items.'}
            </p>
            <Link to="/products" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 inline-block">
              {language === 'bn' ? 'পণ্য দেখুন' : 'View Products'}
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">
          {language === 'bn' ? 'আপনার কার্ট' : 'Your Cart'}
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="border-b border-gray-200 p-4 hidden md:block">
                <div className="grid grid-cols-12 gap-4 font-semibold text-gray-600">
                  <div className="col-span-6">
                    {language === 'bn' ? 'পণ্য' : 'Product'}
                  </div>
                  <div className="col-span-2 text-center">
                    {language === 'bn' ? 'মূল্য' : 'Price'}
                  </div>
                  <div className="col-span-2 text-center">
                    {language === 'bn' ? 'পরিমাণ' : 'Quantity'}
                  </div>
                  <div className="col-span-2 text-center">
                    {language === 'bn' ? 'মোট' : 'Total'}
                  </div>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200">
                {cartItems.map(item => (
                  <div key={item.id} className="p-4">
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-12 md:col-span-6 flex items-center">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded mr-4" />
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-gray-600 text-sm">{item.nameEn}</p>
                        </div>
                      </div>
                      
                      <div className="col-span-4 md:col-span-2 text-center">
                        <span className="md:hidden">
                          {language === 'bn' ? 'মূল্য: ' : 'Price: '}
                        </span>
                        ₹{item.price}
                      </div>
                      
                      <div className="col-span-4 md:col-span-2">
                        <div className="flex items-center justify-center border border-gray-300 rounded">
                          <button 
                            className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="px-3 py-1">{item.quantity}</span>
                          <button 
                            className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-span-4 md:col-span-2 text-center font-semibold">
                        <span className="md:hidden">
                          {language === 'bn' ? 'মোট: ' : 'Total: '}
                        </span>
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </div>
                      
                      <div className="col-span-12 md:col-span-0 flex justify-end mt-2 md:mt-0">
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 flex justify-between items-center">
                <Link to="/products" className="flex items-center text-green-600 hover:text-green-800">
                  <FaArrowLeft className="mr-2" /> 
                  {language === 'bn' ? 'আরও পণ্য যোগ করুন' : 'Add More Products'}
                </Link>
                <button 
                  onClick={() => cartItems.forEach(item => removeFromCart(item.id))}
                  className="text-red-500 hover:text-red-700 flex items-center"
                >
                  <FaTrash className="mr-2" /> 
                  {language === 'bn' ? 'সব মুছে ফেলুন' : 'Clear All'}
                </button>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4">
                {language === 'bn' ? 'অর্ডার সারাংশ' : 'Order Summary'}
              </h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>{language === 'bn' ? 'সাবটোটাল:' : 'Subtotal:'}</span>
                  <span>₹{getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'bn' ? 'ডেলিভারি চার্জ:' : 'Delivery Charge:'}</span>
                  <span>₹40.00</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'bn' ? 'ছাড়:' : 'Discount:'}</span>
                  <span className="text-green-600">-₹0.00</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-lg">
                  <span>{language === 'bn' ? 'মোট:' : 'Total:'}</span>
                  <span>₹{(getCartTotal() + 40).toFixed(2)}</span>
                </div>
              </div>
              
              <Link to="/checkout" className="w-full bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700 block text-center">
                {language === 'bn' ? 'চেকআউট করুন' : 'Checkout'}
              </Link>
              
              <div className="mt-6 text-center text-sm text-gray-500">
                <p>
                  {language === 'bn' 
                    ? 'ডেলিভারি সম্পর্কে তথ্য:' 
                    : 'Delivery Information:'}
                </p>
                <p>
                  {language === 'bn' 
                    ? 'অর্ডার কনফার্মেশনের ২৪ ঘন্টার মধ্যে ডেলিভারি করা হবে।' 
                    : 'Delivery will be made within 24 hours of order confirmation.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;