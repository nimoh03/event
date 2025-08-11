import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  CreditCard, 
  CheckCircle, 
  AlertCircle,
  Eye,
  Filter
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'events' | 'payments'>('bookings');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed'>('all');

  // Mock user data - in real app this would come from API
  const userBookings = [
    {
      id: '1',
      vendorName: 'Crystal Banquet Hall',
      vendorCategory: 'Event Halls',
      eventName: 'Sarah & Mike\'s Wedding',
      eventDate: '2025-03-15',
      eventTime: '18:00',
      guestCount: 150,
      status: 'confirmed',
      amount: '₦350,000',
      bookingDate: '2025-01-15',
      vendorImage: 'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg',
      vendorPhone: '+234 801 234 5678',
      vendorEmail: 'info@crystalbanquet.com'
    },
    {
      id: '2',
      vendorName: 'Naija Groove Band',
      vendorCategory: 'Music & Entertainment',
      eventName: 'Corporate Annual Dinner',
      eventDate: '2025-02-28',
      eventTime: '19:30',
      guestCount: 200,
      status: 'pending',
      amount: '₦200,000',
      bookingDate: '2025-01-20',
      vendorImage: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg',
      vendorPhone: '+234 804 567 8901',
      vendorEmail: 'bookings@naijagroove.com'
    },
    {
      id: '3',
      vendorName: 'Elegant Touch Decor',
      vendorCategory: 'Decorators',
      eventName: 'Birthday Celebration',
      eventDate: '2025-01-30',
      eventTime: '16:00',
      guestCount: 50,
      status: 'completed',
      amount: '₦150,000',
      bookingDate: '2025-01-05',
      vendorImage: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg',
      vendorPhone: '+234 810 123 4567',
      vendorEmail: 'info@eleganttouch.com'
    }
  ];

  const paymentHistory = [
    {
      id: '1',
      bookingId: '1',
      vendor: 'Crystal Banquet Hall',
      amount: '₦175,000',
      type: 'Deposit',
      date: '2025-01-15',
      status: 'completed',
      method: 'Card'
    },
    {
      id: '2',
      bookingId: '2',
      vendor: 'Naija Groove Band',
      amount: '₦100,000',
      type: 'Deposit',
      date: '2025-01-20',
      status: 'pending',
      method: 'Bank Transfer'
    },
    {
      id: '3',
      bookingId: '3',
      vendor: 'Elegant Touch Decor',
      amount: '₦150,000',
      type: 'Full Payment',
      date: '2025-01-05',
      status: 'completed',
      method: 'Cash'
    }
  ];

  const filteredBookings = userBookings.filter(booking => 
    statusFilter === 'all' || booking.status === statusFilter
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
      case 'completed':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Manage your bookings, events, and payment history
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">3</p>
              </div>
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
              </div>
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">₦700,000</p>
              </div>
              <CreditCard className="w-8 h-8 text-gray-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Completed Events</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">1</p>
              </div>
              <CheckCircle className="w-8 h-8 text-gray-400" />
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              {[
                { id: 'bookings', label: 'My Bookings', count: userBookings.length },
                { id: 'events', label: 'Events Calendar', count: 2 },
                { id: 'payments', label: 'Payment History', count: paymentHistory.length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-gray-900 dark:border-white text-gray-900 dark:text-white'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div>
              {/* Filters */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Filter className="w-5 h-5 text-gray-500" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  {filteredBookings.length} booking{filteredBookings.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Bookings List */}
              <div className="space-y-6">
                {filteredBookings.map((booking) => (
                  <div key={booking.id} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <img
                          src={booking.vendorImage}
                          alt={booking.vendorName}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {booking.eventName}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300">
                            {booking.vendorName} • {booking.vendorCategory}
                          </p>
                          <div className="flex items-center mt-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                              {getStatusIcon(booking.status)}
                              <span className="ml-1 capitalize">{booking.status}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {booking.amount}
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Booked on {new Date(booking.bookingDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center text-gray-600 dark:text-gray-300">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(booking.eventDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-300">
                        <Clock className="w-4 h-4 mr-2" />
                        {booking.eventTime}
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-300">
                        <MapPin className="w-4 h-4 mr-2" />
                        {booking.guestCount} guests
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-4">
                        <a
                          href={`tel:${booking.vendorPhone}`}
                          className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                        >
                          <Phone className="w-4 h-4 mr-1" />
                          Call Vendor
                        </a>
                        <a
                          href={`mailto:${booking.vendorEmail}`}
                          className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                        >
                          <Mail className="w-4 h-4 mr-1" />
                          Email
                        </a>
                      </div>
                      <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Events Calendar Tab */}
          {activeTab === 'events' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg text-center">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Events Calendar
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Calendar view of your upcoming events will be displayed here.
              </p>
            </div>
          )}

          {/* Payments Tab */}
          {activeTab === 'payments' && (
            <div>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Vendor
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Method
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {paymentHistory.map((payment) => (
                        <tr key={payment.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">
                            {payment.vendor}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900 dark:text-white">
                            {payment.amount}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">
                            {payment.type}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">
                            {new Date(payment.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                              {getStatusIcon(payment.status)}
                              <span className="ml-1 capitalize">{payment.status}</span>
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">
                            {payment.method}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;