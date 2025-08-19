// src/pages/OrderHistoryPage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { FaBox, FaEye, FaCalendarAlt, FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa';

const OrderHistoryPage = () => {
  const { isAuthenticated } = useAuth();
  const { language } = useLanguage();
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    // Mock orders data
    if (isAuthenticated) {
      setOrders([
        {
          id: 'ORD123456',
          date: '2023-06-15',
          status: 'delivered',
          total: 580,
          items: [
            { id: 1, name: language === 'bn' ? 'টমেটো' : 'Tomato', quantity: 2, price: 40 },
            { id: 2, name: language === 'bn' ? 'পেঁয়াজ' : 'Onion', quantity: 1, price: 50 },
            { id: 3, name: language === 'bn' ? 'আলু' : 'Potato', quantity: 3, price: 30 }
          ],
          deliveryAddress: language === 'bn' 
            ? '১২৩ সল্টলেক রোড, কলকাতা' 
            : '123 Salt Lake Road, Kolkata',
          paymentMethod: 'cash'
        },
        {
          id: 'ORD789012',
          date: '2023-06-10',
          status: 'delivered',
          total: 420,
          items: [
            { id: 4, name: language === 'bn' ? 'গাজর' : 'Carrot', quantity: 2, price: 45 },
            { id: 5, name: language === 'bn' ? 'পালং শাক' : 'Spinach', quantity: 3, price: 25 },
            { id: 6, name: language === 'bn' ? 'কাঁচা মরিচ' : 'Green Chili', quantity: 1, price: 80 }
          ],
          deliveryAddress: language === 'bn' 
            ? '৪৫৬ পার্ক স্ট্রিট, কলকাতা' 
            : '456 Park Street, Kolkata',
          paymentMethod: 'mobile'
        },
        {
          id: 'ORD345678',
          date: '2023-06-05',
          status: 'processing',
          total: 350,
          items: [
            { id: 7, name: language === 'bn' ? 'বেগুন' : 'Eggplant', quantity: 2, price: 35 },
            { id: 8, name: language === 'bn' ? 'রসুন' : 'Garlic', quantity: 1, price: 200 }
          ],
          deliveryAddress: language === 'bn' 
            ? '৭৮৯ সাউথ এভিনিউ, কলকাতা' 
            : '789 South Avenue, Kolkata',
          paymentMethod: 'cash'
        }
      ]);
    }
  }, [isAuthenticated, language]);
  
  if (!isAuthenticated) {
    return (
      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              {language === 'bn' ? 'অর্ডার দেখতে লগইন করুন' : 'Login to View Orders'}
            </h2>
            <p className="text-gray-600 mb-8">
              {language === 'bn' 
                ? 'আপনার অর্ডার ইতিহাস দেখার জন্য অনুগ্রহ করে লগইন করুন।' 
                : 'Please log in to view your order history.'}
            </p>
            <Link to="/login" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700">
              {language === 'bn' ? 'লগইন' : 'Login'}
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return language === 'bn' ? 'ডেলিভারি হয়েছে' : 'Delivered';
      case 'processing':
        return language === 'bn' ? 'প্রক্রিয়াধীন' : 'Processing';
      case 'cancelled':
        return language === 'bn' ? 'বাতিল করা হয়েছে' : 'Cancelled';
      default:
        return status;
    }
  };
  
  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">
          {language === 'bn' ? 'আমার অর্ডার' : 'My Orders'}
        </h1>
        
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-green-600 text-6xl mb-6 flex justify-center">
              <FaBox />
            </div>
            <h2 className="text-2xl font-bold mb-4">
              {language === 'bn' ? 'কোনো অর্ডার নেই' : 'No Orders Found'}
            </h2>
            <p className="text-gray-600 mb-8">
              {language === 'bn' ? 'আপনি এখনও কোনো অর্ডার করেননি।' : "You haven't placed any orders yet."}
            </p>
            <Link to="/products" className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700">
              {language === 'bn' ? 'পণ্য দেখুন' : 'View Products'}
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold">
                        {language === 'bn' ? 'অর্ডার #' : 'Order #'}{order.id}
                      </h2>
                      <div className="flex items-center text-gray-600 mt-1">
                        <FaCalendarAlt className="mr-2" />
                        <span>{order.date}</span>
                      </div>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h3 className="font-semibold mb-2">
                          {language === 'bn' ? 'পণ্য' : 'Products'}
                        </h3>
                        <ul className="space-y-1">
                          {order.items.map((item, index) => (
                            <li key={index} className="text-gray-600">
                              {item.quantity} × {item.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold mb-2 flex items-center">
                          <FaMapMarkerAlt className="mr-2 text-green-600" /> 
                          {language === 'bn' ? 'ডেলিভারি ঠিকানা' : 'Delivery Address'}
                        </h3>
                        <p className="text-gray-600">{order.deliveryAddress}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold mb-2 flex items-center">
                          <FaMoneyBillWave className="mr-2 text-green-600" /> 
                          {language === 'bn' ? 'পেমেন্ট' : 'Payment'}
                        </h3>
                        <p className="text-gray-600">
                          {order.paymentMethod === 'cash' 
                            ? (language === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery') 
                            : (language === 'bn' ? 'মোবাইল ব্যাংকিং' : 'Mobile Banking')}
                        </p>
                        <p className="font-bold mt-2">
                          {language === 'bn' ? 'মোট: ' : 'Total: '}₹{order.total}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-end">
                    <Link 
                      to={`/order-tracking/${order.id}`}
                      className="flex items-center text-green-600 hover:text-green-800"
                    >
                      <FaEye className="mr-2" /> 
                      {language === 'bn' ? 'অর্ডার ট্র্যাক করুন' : 'Track Order'}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;