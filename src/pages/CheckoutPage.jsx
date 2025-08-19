// src/pages/CheckoutPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { FaArrowLeft, FaMapMarkerAlt, FaCreditCard, FaMobileAlt, FaCashRegister } from 'react-icons/fa';

const CheckoutPage = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { language } = useLanguage();
  const navigate = useNavigate();
  
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    mobile: currentUser?.mobileNumber || '',
    address: '',
    city: '',
    postalCode: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeliveryInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handlePlaceOrder = () => {
    // In a real app, this would make an API call to place the order
    const newOrderId = 'ORD' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(newOrderId);
    setOrderPlaced(true);
    clearCart();
  };
  
  if (!isAuthenticated) {
    return (
      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              {language === 'bn' ? 'অর্ডার করতে লগইন করুন' : 'Login to Place Order'}
            </h2>
            <p className="text-gray-600 mb-8">
              {language === 'bn' 
                ? 'চেকআউট করার জন্য আপনাকে অবশ্যই লগইন করতে হবে।' 
                : 'You must be logged in to checkout.'}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/login" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700">
                {language === 'bn' ? 'লগইন' : 'Login'}
              </Link>
              <Link to="/signup" className="bg-white text-green-600 border border-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-50">
                {language === 'bn' ? 'সাইন আপ' : 'Sign Up'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              {language === 'bn' ? 'আপনার কার্ট খালি' : 'Your Cart is Empty'}
            </h2>
            <p className="text-gray-600 mb-8">
              {language === 'bn' 
                ? 'চেকআউট করার জন্য আপনার কার্টে অন্তত একটি পণ্য থাকতে হবে।' 
                : 'You need at least one item in your cart to checkout.'}
            </p>
            <Link to="/products" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700">
              {language === 'bn' ? 'পণ্য দেখুন' : 'View Products'}
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  if (orderPlaced) {
    return (
      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto text-center">
            <div className="text-green-600 text-6xl mb-6">✓</div>
            <h1 className="text-3xl font-bold mb-4">
              {language === 'bn' ? 'অর্ডার সফল হয়েছে!' : 'Order Placed Successfully!'}
            </h1>
            <p className="text-gray-600 mb-2">
              {language === 'bn' ? 'আপনার অর্ডার সফলভাবে পেয়েছে।' : 'Your order has been received successfully.'}
            </p>
            <p className="text-xl font-semibold mb-6">
              {language === 'bn' ? 'অর্ডার ID: ' : 'Order ID: '}{orderId}
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-xl font-bold mb-4">
                {language === 'bn' ? 'অর্ডার বিবরণ' : 'Order Details'}
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>{language === 'bn' ? 'ডেলিভারি ঠিকানা:' : 'Delivery Address:'}</span>
                  <span>{deliveryInfo.address}, {deliveryInfo.city}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'bn' ? 'মোবাইল নম্বর:' : 'Mobile Number:'}</span>
                  <span>{deliveryInfo.mobile}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'bn' ? 'পেমেন্ট পদ্ধতি:' : 'Payment Method:'}</span>
                  <span>
                    {paymentMethod === 'cash' 
                      ? (language === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery') 
                      : (language === 'bn' ? 'মোবাইল ব্যাংকিং' : 'Mobile Banking')}
                  </span>
                </div>
                <div className="flex justify-between font-bold mt-4 pt-4 border-t border-gray-200">
                  <span>{language === 'bn' ? 'মোট পরিমাণ:' : 'Total Amount:'}</span>
                  <span>₹{(getCartTotal() + 40).toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/orders" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700">
                {language === 'bn' ? 'আমার অর্ডার দেখুন' : 'View My Orders'}
              </Link>
              <Link to="/" className="bg-white text-green-600 border border-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-50">
                {language === 'bn' ? 'হোমে যান' : 'Go to Home'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">
          {language === 'bn' ? 'চেকআউট' : 'Checkout'}
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <FaMapMarkerAlt className="mr-2 text-green-600" /> 
                {language === 'bn' ? 'ডেলিভারি তথ্য' : 'Delivery Information'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    {language === 'bn' ? 'পূর্ণ নাম' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={deliveryInfo.name}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার পূর্ণ নাম' : 'Your full name'}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">
                    {language === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    value={deliveryInfo.mobile}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার মোবাইল নম্বর' : 'Your mobile number'}
                    required
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-gray-700 mb-2">
                    {language === 'bn' ? 'ঠিকানা' : 'Address'}
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={deliveryInfo.address}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার ঠিকানা' : 'Your address'}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">
                    {language === 'bn' ? 'শহর' : 'City'}
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={deliveryInfo.city}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'আপনার শহর' : 'Your city'}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">
                    {language === 'bn' ? 'পোস্টাল কোড' : 'Postal Code'}
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    value={deliveryInfo.postalCode}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder={language === 'bn' ? 'পোস্টাল কোড' : 'Postal code'}
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <FaCreditCard className="mr-2 text-green-600" /> 
                {language === 'bn' ? 'পেমেন্ট পদ্ধতি' : 'Payment Method'}
              </h2>
              
              <div className="space-y-4">
                <div 
                  className={`flex items-center p-4 border rounded-lg cursor-pointer ${paymentMethod === 'cash' ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}
                  onClick={() => setPaymentMethod('cash')}
                >
                  <div className={`w-6 h-6 rounded-full border mr-4 flex items-center justify-center ${paymentMethod === 'cash' ? 'border-green-500' : 'border-gray-400'}`}>
                    {paymentMethod === 'cash' && <div className="w-3 h-3 rounded-full bg-green-500"></div>}
                  </div>
                  <div className="flex items-center">
                    <FaCashRegister className="text-green-600 mr-3 text-xl" />
                    <div>
                      <h3 className="font-semibold">
                        {language === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery'}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {language === 'bn' 
                          ? 'ডেলিভারির সময় নগদ অর্থ প্রদান করুন' 
                          : 'Pay cash when your order is delivered'}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div 
                  className={`flex items-center p-4 border rounded-lg cursor-pointer ${paymentMethod === 'mobile' ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}
                  onClick={() => setPaymentMethod('mobile')}
                >
                  <div className={`w-6 h-6 rounded-full border mr-4 flex items-center justify-center ${paymentMethod === 'mobile' ? 'border-green-500' : 'border-gray-400'}`}>
                    {paymentMethod === 'mobile' && <div className="w-3 h-3 rounded-full bg-green-500"></div>}
                  </div>
                  <div className="flex items-center">
                    <FaMobileAlt className="text-green-600 mr-3 text-xl" />
                    <div>
                      <h3 className="font-semibold">
                        {language === 'bn' ? 'মোবাইল ব্যাংকিং' : 'Mobile Banking'}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {language === 'bn' 
                          ? 'পেটিএম, ফোনপে, গুগল পে ইত্যাদি' 
                          : 'Paytm, PhonePe, Google Pay, etc.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">
                {language === 'bn' ? 'অর্ডার সারাংশ' : 'Order Summary'}
              </h2>
              
              <div className="mb-6 max-h-96 overflow-y-auto">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center py-3 border-b border-gray-200">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded mr-4" />
                    <div className="flex-grow">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-gray-600 text-sm">{item.quantity} × ₹{item.price}</p>
                    </div>
                    <div className="font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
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
              
              <button 
                onClick={handlePlaceOrder}
                className="w-full bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700"
              >
                {language === 'bn' ? 'অর্ডার প্রদান করুন' : 'Place Order'}
              </button>
              
              <div className="mt-6 text-center text-sm text-gray-500">
                <p>
                  {language === 'bn' 
                    ? 'অর্ডার করার মাধ্যমে আপনি আমাদের শর্তাবলীতে সম্মত হচ্ছেন।' 
                    : 'By placing an order, you agree to our terms and conditions.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;