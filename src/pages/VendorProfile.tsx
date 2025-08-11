import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  CheckCircle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { vendors, categories } from '../data/vendors';

const VendorProfile = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');

  const vendor = vendors.find(v => v.id === id);

  if (!vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Vendor not found</h2>
          <Link to="/vendors" className="text-blue-600 hover:text-blue-800">
            ← Back to vendors
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === vendor.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? vendor.images.length - 1 : prev - 1
    );
  };

  const category = categories.find(c => c.id === vendor.category);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link
          to="/vendors"
          className="inline-flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Vendors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Image Gallery */}
          <div className="relative">
            <div className="relative h-96 rounded-xl overflow-hidden">
              <img
                src={vendor.images[currentImageIndex]}
                alt={vendor.name}
                className="w-full h-full object-cover"
              />
              {vendor.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Image Thumbnails */}
            {vendor.images.length > 1 && (
              <div className="flex space-x-2 mt-4 overflow-x-auto">
                {vendor.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      currentImageIndex === index
                        ? 'border-gray-900 dark:border-white'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${vendor.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Vendor Info */}
          <div>
            <div className="mb-6">
              <span className="inline-block bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                {category?.label}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {vendor.name}
              </h1>
              <div className="flex items-center mb-4">
                <MapPin className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-gray-600 dark:text-gray-300">{vendor.location}</span>
              </div>
              <div className="flex items-center mb-6">
                <Star className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="text-xl font-semibold text-gray-900 dark:text-white mr-2">
                  {vendor.rating}
                </span>
                <span className="text-gray-600 dark:text-gray-300">
                  ({vendor.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Pricing
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {vendor.price}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Contact Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-gray-500 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">{vendor.contact.phone}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-gray-500 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">{vendor.contact.email}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-gray-500 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">{vendor.contact.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description and Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                About
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {vendor.description}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {vendor.services.map((service, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700 dark:text-gray-300">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Availability and Booking */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Available Dates
              </h3>
              <div className="space-y-2">
                {vendor.availability.map((date, index) => (
                  <label key={index} className="flex items-center">
                    <input
                      type="radio"
                      name="selectedDate"
                      value={date}
                      checked={selectedDate === date}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="mr-3"
                    />
                    <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                    <span className="text-gray-700 dark:text-gray-300">
                      {new Date(date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <Link
              to={`/booking/${vendor.id}${selectedDate ? `?date=${selectedDate}` : ''}`}
              className={`block w-full text-center py-4 rounded-xl font-semibold transition-all duration-200 ${
                selectedDate
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100'
                  : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              }`}
            >
              {selectedDate ? 'Book Now' : 'Select a Date to Book'}
            </Link>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
            Customer Reviews
          </h2>
          <div className="text-center py-8">
            <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-300">
              Customer reviews coming soon. Be the first to book and review this vendor!
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default VendorProfile;