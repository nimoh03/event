import React, { useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Users, 
  CreditCard,
  CheckCircle,
  Clock
} from 'lucide-react';
import { vendors } from '../data/vendors';

interface BookingFormData {
  eventName: string;
  eventDate: string;
  eventTime: string;
  guestCount: number;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  specialRequests: string;
  paymentMethod: 'card' | 'bank' | 'cash';
}

const Booking = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const selectedDate = searchParams.get('date') || '';
  const vendor = vendors.find(v => v.id === id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<BookingFormData>({
    defaultValues: {
      eventDate: selectedDate,
      paymentMethod: 'card'
    }
  });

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

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setBookingComplete(true);
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  if (bookingComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center"
      >
        <div className="max-w-md mx-auto text-center bg-white dark:bg-gray-800 rounded-xl p-8 shadow-xl">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Booking Confirmed!
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Your booking request has been sent to {vendor.name}. You'll receive a confirmation email shortly.
          </p>
          <div className="space-y-3">
            <Link
              to="/dashboard"
              className="block w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              View Dashboard
            </Link>
            <Link
              to="/vendors"
              className="block w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Find More Vendors
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Link
          to={`/vendor/${vendor.id}`}
          className="inline-flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Vendor Profile
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Book {vendor.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Complete your booking in a few simple steps
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= stepNumber
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                  }`}
                >
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div
                    className={`w-12 h-1 rounded ${
                      step > stepNumber
                        ? 'bg-gray-900 dark:bg-white'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              {/* Step 1: Event Details */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                    Event Details
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                        Event Name
                      </label>
                      <input
                        type="text"
                        {...register('eventName', { required: 'Event name is required' })}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="e.g., John & Jane's Wedding"
                      />
                      {errors.eventName && (
                        <p className="text-red-500 text-sm mt-1">{errors.eventName.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                          Event Date
                        </label>
                        <input
                          type="date"
                          {...register('eventDate', { required: 'Event date is required' })}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        {errors.eventDate && (
                          <p className="text-red-500 text-sm mt-1">{errors.eventDate.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                          Event Time
                        </label>
                        <input
                          type="time"
                          {...register('eventTime', { required: 'Event time is required' })}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        {errors.eventTime && (
                          <p className="text-red-500 text-sm mt-1">{errors.eventTime.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                        Expected Guest Count
                      </label>
                      <input
                        type="number"
                        {...register('guestCount', { 
                          required: 'Guest count is required',
                          min: { value: 1, message: 'Guest count must be at least 1' }
                        })}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="e.g., 100"
                      />
                      {errors.guestCount && (
                        <p className="text-red-500 text-sm mt-1">{errors.guestCount.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        {...register('specialRequests')}
                        rows={3}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Any special requirements or requests..."
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Contact Information */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                    Contact Information
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        {...register('clientName', { required: 'Name is required' })}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Your full name"
                      />
                      {errors.clientName && (
                        <p className="text-red-500 text-sm mt-1">{errors.clientName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...register('clientEmail', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="your@email.com"
                      />
                      {errors.clientEmail && (
                        <p className="text-red-500 text-sm mt-1">{errors.clientEmail.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        {...register('clientPhone', { required: 'Phone number is required' })}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="+234 800 123 4567"
                      />
                      {errors.clientPhone && (
                        <p className="text-red-500 text-sm mt-1">{errors.clientPhone.message}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                    Payment Method
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-4 text-gray-700 dark:text-gray-300">
                        Select Payment Method
                      </label>
                      <div className="space-y-3">
                        <label className="flex items-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                          <input
                            type="radio"
                            {...register('paymentMethod')}
                            value="card"
                            className="mr-3"
                          />
                          <CreditCard className="w-5 h-5 mr-3 text-gray-500" />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">Credit/Debit Card</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">Pay securely with your card</div>
                          </div>
                        </label>

                        <label className="flex items-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                          <input
                            type="radio"
                            {...register('paymentMethod')}
                            value="bank"
                            className="mr-3"
                          />
                          <div className="w-5 h-5 mr-3 bg-gray-400 rounded"></div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">Bank Transfer</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">Direct transfer to vendor's account</div>
                          </div>
                        </label>

                        <label className="flex items-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                          <input
                            type="radio"
                            {...register('paymentMethod')}
                            value="cash"
                            className="mr-3"
                          />
                          <div className="w-5 h-5 mr-3 bg-gray-400 rounded"></div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">Cash Payment</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">Pay cash on event day</div>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Payment Terms</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                        <li>• 50% deposit required to confirm booking</li>
                        <li>• Balance due 7 days before event</li>
                        <li>• Full refund if cancelled 30+ days in advance</li>
                        <li>• 50% refund if cancelled 14-29 days in advance</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Previous
                  </button>
                )}
                
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="ml-auto px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="ml-auto px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Processing...' : 'Complete Booking'}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Booking Summary */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg h-fit">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Booking Summary
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{vendor.name}</h4>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <MapPin className="w-4 h-4 mr-1" />
                    {vendor.location}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {vendor.price}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Final price will be confirmed by vendor
                </p>
              </div>

              {selectedDate && (
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date(selectedDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              )}

              <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300 mb-2">
                  <Clock className="w-4 h-4 mr-2" />
                  Response Time
                </div>
                <p className="text-sm">Vendor typically responds within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Booking;