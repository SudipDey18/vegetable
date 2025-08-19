// src/pages/OrderTrackingPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { FaBox, FaTruck, FaCheckCircle, FaMapMarkerAlt, FaCalendarAlt, FaUser, FaMoneyBillWave } from 'react-icons/fa';

const OrderTrackingPage = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const [order, setOrder] = useState(null);
  
  useEffect(() => {
    // Mock order data based on ID
    const orders = {
      'ORD123456': {
        id: 'ORD123456',
        date: '2023-06-15',
        status: 'delivered',
        estimatedDelivery: '2023-06-16',
        total: 580,
        items: [
          { id: 1, name: language === 'bn' ? 'টমেটো' : 'Tomato', quantity: 2, price: 40 },
          { id: 2, name: language === 'bn' ? 'পেঁয়াজ' : 'Onion', quantity: 1, price: 50 },
          { id: 3, name: language === 'bn' ? 'আলু' : 'Potato', quantity: 3, price: 30 }
        ],
        deliveryAddress: language === 'bn' 
          ? '১২৩ সল্টলেক রোড, কলকাতা' 
          : '123 Salt Lake Road, Kolkata',
        customerName: language === 'bn' ? 'রহিমা আক্তার' : 'Rahima Akter',
        mobile: '0987654321',
        paymentMethod: 'cash',
        trackingSteps: [
          { id: 1, name: language === 'bn' ? 'অর্ডার প্রাপ্ত' : 'Order Received', time: '2023-06-15 10:30 AM', completed: true },
          { id: 2, name: language === 'bn' ? 'প্রক্রিয়াধীন' : 'Processing', time: '2023-06-15 11:45 AM', completed: true },
          { id: 3, name: language === 'bn' ? 'শিপিং' : 'Shipping', time: '2023-06-15 02:15 PM', completed: true },
          { id: 4, name: language === 'bn' ? 'ডেলিভারি হয়েছে' : 'Delivered', time: '2023-06-16 11:30 AM', completed: true }
        ]
      },
      'ORD789012': {
        id: 'ORD789012',
        date: '2023-06-10',
        status: 'delivered',
        estimatedDelivery: '2023-06-11',
        total: 420,
        items: [
          { id: 4, name: language === 'bn' ? 'গাজর' : 'Carrot', quantity: 2, price: 45 },
          { id: 5, name: language === 'bn' ? 'পালং শাক' : 'Spinach', quantity: 3, price: 25 },
          { id: 6, name: language === 'bn' ? 'কাঁচা মরিচ' : 'Green Chili', quantity: 1, price: 80 }
        ],
        deliveryAddress: language === 'bn' 
          ? '৪৫৬ পার্ক স্ট্রিট, কলকাতা' 
          : '456 Park Street, Kolkata',
        customerName: language === 'bn' ? 'কামাল হোসেন' : 'Kamal Hossain',
        mobile: '0987654321',
        paymentMethod: 'mobile',
        trackingSteps: [
          { id: 1, name: language === 'bn' ? 'অর্ডার প্রাপ্ত' : 'Order Received', time: '2023-06-10 09:15 AM', completed: true },
          { id: 2, name: language === 'bn' ? 'প্রক্রিয়াধীন' : 'Processing', time: '2023-06-10 10:30 AM', completed: true },
          { id: 3, name: language === 'bn' ? 'শিপিং' : 'Shipping', time: '2023-06-10 01:45 PM', completed: true },
          { id: 4, name: language === 'bn' ? 'ডেলিভারি হয়েছে' : 'Delivered', time: '2023-06-11 10:00 AM', completed: true }
        ]
      },
      'ORD345678': {
        id: 'ORD345678',
        date: '2023-06-05',
        status: 'processing',
        estimatedDelivery: '2023-06-06',
        total: 350,
        items: [
          { id: 7, name: language === 'bn' ? 'বেগুন' : 'Eggplant', quantity: 2, price: 35 },
          { id: 8, name: language === 'bn' ? 'রসুন' : 'Garlic', quantity: 1, price: 200 }
        ],
        deliveryAddress: language === 'bn' 
          ? '৭৮৯ সাউথ এভিনিউ, কলকাতা' 
          : '789 South Avenue, Kolkata',
        customerName: language === 'bn' ? 'সুমাইয়া খাতুন' : 'Sumaiya Khatun',
        mobile: '0987654321',
        paymentMethod: 'cash',
        trackingSteps: [
          { id: 1, name: language === 'bn' ? 'অর্ডার প্রাপ্ত' : 'Order Received', time: '2023-06-05 11:20 AM', completed: true },
          { id: 2, name: language === 'bn' ? 'প্রক্রিয়াধীন' : 'Processing', time: '2023-06-05 12:45 PM', completed: true },
          { id: 3, name: language === 'bn' ? 'শিপিং' : 'Shipping', time: '2023-06-05 03:30 PM', completed: false },
          { id: 4, name: language === 'bn' ? 'ডেলিভারি হয়েছে' : 'Delivered', time: '2023-06-06 11:00 AM', completed: false }
        ]
      }
    };
    
    setOrder(orders[id] || null);
  }, [id, language]);
  
  if (!order) {
    return (
      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              {language === 'bn' ? 'অর্ডার পাওয়া যায়নি' : 'Order Not Found'}
            </h2>
            <p className="text-gray-600 mb-8">
              {language === 'bn' 
                ? 'আপনি যে অর্ডারটি খুঁজছেন তা আমাদের সিস্টেমে পাওয়া যায়নি।' 
                : 'The order you are looking for could not be found in our system.'}
            </p>
            <Link to="/orders" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700">
              {language === 'bn' ? 'আমার অর্ডার দেখুন' : 'View My Orders'}
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link to="/orders" className="text-green-600 hover:text-green-800">
            ← {language === 'bn' ? 'আমার অর্ডারে ফিরে যান' : 'Back to My Orders'}
          </Link>
        </div>
        
        <h1 className="text-3xl font-bold mb-2">
          {language === 'bn' ? 'অর্ডার ট্র্যাকিং' : 'Order Tracking'}
        </h1>
        <p className="text-gray-600 mb-8">
          {language === 'bn' ? 'অর্ডার ID: #' : 'Order ID: #'}{order.id}
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tracking Steps */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-6">
                {language === 'bn' ? 'অর্ডার স্ট্যাটাস' : 'Order Status'}
              </h2>
              
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-gray-200"></div>
                
                <div className="space-y-8">
                  {order.trackingSteps.map((step, index) => (
                    <div key={step.id} className="relative flex">
                      <div className={`z-10 flex items-center justify-center w-8 h-8 rounded-full ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`}>
                        {step.completed ? <FaCheckCircle className="text-white" /> : <span className="text-white font-bold">{index + 1}</span>}
                      </div>
                      <div className="ml-6">
                        <h3 className={`font-semibold ${step.completed ? 'text-green-600' : 'text-gray-600'}`}>{step.name}</h3>
                        <p className="text-gray-500 text-sm">{step.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {order.status === 'processing' && (
                <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-yellow-700">
                    {language === 'bn' 
                      ? 'আপনার অর্ডার প্রক্রিয়াধীন আছে। অনুগ্রহ করে অপেক্ষা করুন।' 
                      : 'Your order is being processed. Please wait.'}
                  </p>
                </div>
              )}
              
              {order.status === 'delivered' && (
                <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-green-700">
                    {language === 'bn' 
                      ? 'আপনার অর্ডার সফলভাবে ডেলিভারি করা হয়েছে। ধন্যবাদ!' 
                      : 'Your order has been successfully delivered. Thank you!'}
                  </p>
                </div>
              )}
            </div>
          </div>
          
          {/* Order Details */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6">
                {language === 'bn' ? 'অর্ডার বিবরণ' : 'Order Details'}
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <FaCalendarAlt className="text-green-600 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold">
                      {language === 'bn' ? 'অর্ডার তারিখ' : 'Order Date'}
                    </h3>
                    <p className="text-gray-600">{order.date}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <FaTruck className="text-green-600 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold">
                      {language === 'bn' ? 'আনুমানিক ডেলিভারি' : 'Estimated Delivery'}
                    </h3>
                    <p className="text-gray-600">{order.estimatedDelivery}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <FaMapMarkerAlt className="text-green-600 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold">
                      {language === 'bn' ? 'ডেলিভারি ঠিকানা' : 'Delivery Address'}
                    </h3>
                    <p className="text-gray-600">{order.deliveryAddress}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <FaUser className="text-green-600 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold">
                      {language === 'bn' ? 'গ্রাহক' : 'Customer'}
                    </h3>
                    <p className="text-gray-600">{order.customerName}</p>
                    <p className="text-gray-600">{order.mobile}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <FaMoneyBillWave className="text-green-600 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold">
                      {language === 'bn' ? 'পেমেন্ট' : 'Payment'}
                    </h3>
                    <p className="text-gray-600">
                      {order.paymentMethod === 'cash' 
                        ? (language === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery') 
                        : (language === 'bn' ? 'মোবাইল ব্যাংকিং' : 'Mobile Banking')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-6">
                {language === 'bn' ? 'পণ্য তালিকা' : 'Product List'}
              </h2>
              
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-gray-600 text-sm">
                        {language === 'bn' ? 'পরিমাণ: ' : 'Quantity: '}{item.quantity}
                      </p>
                    </div>
                    <div className="font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
                
                <div className="pt-3 flex justify-between font-bold">
                  <span>{language === 'bn' ? 'মোট:' : 'Total:'}</span>
                  <span>₹{order.total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;