// src/pages/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { FaUsers, FaShoppingCart, FaBox, FaSignOutAlt, FaUserTimes, FaUserCheck, FaHome, FaList, FaCog } from 'react-icons/fa';

const AdminDashboard = () => {
  const { currentUser, logout } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data fetching
    const fetchUsers = async () => {
      // In a real app, this would be an API call
      setTimeout(() => {
        setUsers([
          { id: 1, name: 'User Demo', mobile: '0987654321', role: 'user', blocked: false },
          { id: 2, name: 'Employee Demo', mobile: '0987654323', role: 'employee', blocked: false },
          { id: 3, name: 'Blocked User', mobile: '0987654324', role: 'user', blocked: true },
        ]);
        setLoading(false);
      }, 1000);
    };

    const fetchOrders = async () => {
      // In a real app, this would be an API call
      setTimeout(() => {
        setOrders([
          {
            id: 'ORD123456',
            date: '2023-06-15',
            status: 'delivered',
            customer: 'User Demo',
            mobile: '0987654321',
            total: 580,
            items: [
              { id: 1, name: 'Tomato', quantity: 2, price: 40 },
              { id: 2, name: 'Onion', quantity: 1, price: 50 }
            ]
          },
          {
            id: 'ORD789012',
            date: '2023-06-10',
            status: 'processing',
            customer: 'User Demo',
            mobile: '0987654321',
            total: 420,
            items: [
              { id: 4, name: 'Carrot', quantity: 2, price: 45 }
            ]
          }
        ]);
        setLoading(false);
      }, 1000);
    };

    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'orders') {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [activeTab]);

  const toggleUserBlockStatus = (userId, currentStatus) => {
    // In a real app, this would be an API call
    setUsers(users.map(user => 
      user.id === userId ? { ...user, blocked: !currentStatus } : user
    ));
  };

  const updateOrderStatus = (orderId, status) => {
    // In a real app, this would be an API call
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const cancelOrder = (orderId) => {
    // In a real app, this would be an API call
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: 'cancelled' } : order
    ));
  };

  const cancelOrderItem = (orderId, itemId) => {
    // In a real app, this would be an API call
    setOrders(orders.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          items: order.items.filter(item => item.id !== itemId)
        };
      }
      return order;
    }));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {language === 'bn' ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Dashboard'}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-semibold">{currentUser?.name}</p>
              <p className="text-sm text-gray-600">{language === 'bn' ? 'অ্যাডমিন' : 'Admin'}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
            >
              <FaSignOutAlt className="mr-2" />
              {language === 'bn' ? 'লগআউট' : 'Logout'}
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 h-fit">
            <nav>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className={`w-full flex items-center p-3 rounded-md ${activeTab === 'dashboard' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`}
                  >
                    <FaHome className="mr-3" />
                    {language === 'bn' ? 'ড্যাশবোর্ড' : 'Dashboard'}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('users')}
                    className={`w-full flex items-center p-3 rounded-md ${activeTab === 'users' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`}
                  >
                    <FaUsers className="mr-3" />
                    {language === 'bn' ? 'ব্যবহারকারী' : 'Users'}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className={`w-full flex items-center p-3 rounded-md ${activeTab === 'orders' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`}
                  >
                    <FaShoppingCart className="mr-3" />
                    {language === 'bn' ? 'অর্ডার' : 'Orders'}
                  </button>
                </li>
                <li>
                  <Link
                    to="/"
                    className="flex items-center p-3 rounded-md hover:bg-gray-100 w-full"
                  >
                    <FaBox className="mr-3" />
                    {language === 'bn' ? 'সাইট দেখুন' : 'View Site'}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'dashboard' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-6">
                  {language === 'bn' ? 'ড্যাশবোর্ড ওভারভিউ' : 'Dashboard Overview'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-green-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">
                      {language === 'bn' ? 'মোট ব্যবহারকারী' : 'Total Users'}
                    </h3>
                    <p className="text-3xl font-bold text-green-700">3</p>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">
                      {language === 'bn' ? 'মোট অর্ডার' : 'Total Orders'}
                    </h3>
                    <p className="text-3xl font-bold text-blue-700">2</p>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">
                      {language === 'bn' ? 'ব্লকড ব্যবহারকারী' : 'Blocked Users'}
                    </h3>
                    <p className="text-3xl font-bold text-purple-700">1</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-6">
                  {language === 'bn' ? 'ব্যবহারকারী ব্যবস্থাপনা' : 'User Management'}
                </h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'নাম' : 'Name'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'মোবাইল' : 'Mobile'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'ভূমিকা' : 'Role'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'অবস্থা' : 'Status'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'ক্রিয়া' : 'Actions'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">{user.mobile}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">{user.role}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              user.blocked 
                                ? 'bg-red-100 text-red-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {user.blocked 
                                ? (language === 'bn' ? 'ব্লকড' : 'Blocked') 
                                : (language === 'bn' ? 'সক্রিয়' : 'Active')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => toggleUserBlockStatus(user.id, user.blocked)}
                              className={`p-2 rounded-md ${
                                user.blocked 
                                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                                  : 'bg-red-100 text-red-700 hover:bg-red-200'
                              }`}
                            >
                              {user.blocked ? (
                                <>
                                  <FaUserCheck className="inline mr-1" />
                                  {language === 'bn' ? 'আনব্লক করুন' : 'Unblock'}
                                </>
                              ) : (
                                <>
                                  <FaUserTimes className="inline mr-1" />
                                  {language === 'bn' ? 'ব্লক করুন' : 'Block'}
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-6">
                  {language === 'bn' ? 'অর্ডার ব্যবস্থাপনা' : 'Order Management'}
                </h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'অর্ডার ID' : 'Order ID'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'তারিখ' : 'Date'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'গ্রাহক' : 'Customer'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'মোট' : 'Total'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'অবস্থা' : 'Status'}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {language === 'bn' ? 'ক্রিয়া' : 'Actions'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{order.id}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">{order.date}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">
                              <div>{order.customer}</div>
                              <div className="text-xs">{order.mobile}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">₹{order.total}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              order.status === 'delivered' 
                                ? 'bg-green-100 text-green-800' 
                                : order.status === 'processing' 
                                  ? 'bg-yellow-100 text-yellow-800' 
                                  : 'bg-red-100 text-red-800'
                            }`}>
                              {order.status === 'delivered' 
                                ? (language === 'bn' ? 'ডেলিভারি হয়েছে' : 'Delivered') 
                                : order.status === 'processing' 
                                  ? (language === 'bn' ? 'প্রক্রিয়াধীন' : 'Processing') 
                                  : (language === 'bn' ? 'বাতিল' : 'Cancelled')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              {order.status !== 'cancelled' && (
                                <>
                                  <button
                                    onClick={() => updateOrderStatus(order.id, 'delivered')}
                                    className="p-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
                                    title={language === 'bn' ? 'ডেলিভারি হয়েছে' : 'Mark as Delivered'}
                                  >
                                    ✓
                                  </button>
                                  <button
                                    onClick={() => updateOrderStatus(order.id, 'processing')}
                                    className="p-1 bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200"
                                    title={language === 'bn' ? 'প্রক্রিয়াধীন' : 'Mark as Processing'}
                                  >
                                    ⟳
                                  </button>
                                  <button
                                    onClick={() => cancelOrder(order.id)}
                                    className="p-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                                    title={language === 'bn' ? 'বাতিল' : 'Cancel Order'}
                                  >
                                    ✕
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;