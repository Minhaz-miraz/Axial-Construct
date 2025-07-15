import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Facebook, Instagram, Twitter, MessageCircle, Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const {register,handleSubmit,formState: { errors },reset} = useForm({mode: 'onChange'});

  // Form submission handler
  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Replace this with your actual API endpoint
      const response = await fetch('/public-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          timestamp: new Date().toISOString()
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const result = await response.json();
      console.log('Form submitted successfully:', result);
      
      setSubmitStatus('success');
      reset(); // Clear form after successful submission
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      
      // Auto-hide error message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left Section - Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-1 bg-yellow-500 mr-4"></div>
                <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  CONTACT US
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Do You Have
              </h2>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                any <span className="text-emerald-500">Questions?</span>
              </h2>
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                <p className="text-green-800">Message sent successfully! We'll get back to you soon.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
                <p className="text-red-800">Failed to send message. Please try again.</p>
              </div>
            )}

            {/* Contact Form */}
            <div onSubmit={handleSubmit(onSubmit)}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Full Name */}
                <div>
                  <input
                    {...register('fullName', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Name must be at least 2 characters'
                      },
                      pattern: {
                        value: /^[A-Za-z\s]+$/,
                        message: 'Name can only contain letters and spaces'
                      }
                    })}
                    type="text"
                    placeholder="Full name"
                    className={`w-full px-4 py-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors ${
                      errors.fullName ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <input
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[\+]?[\d\s\-\(\)]{10,}$/,
                        message: 'Please enter a valid phone number'
                      }
                    })}
                    type="tel"
                    placeholder="Phone"
                    className={`w-full px-4 py-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="mb-6">
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  type="email"
                  placeholder="Email Address"
                  className={`w-full px-4 py-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              {/* Message */}
              <div className="mb-6">
                <textarea
                  {...register('message', {
                    required: 'Message is required',
                    minLength: {
                      value: 10,
                      message: 'Message must be at least 10 characters'
                    },
                    maxLength: {
                      value: 500,
                      message: 'Message must not exceed 500 characters'
                    }
                  })}
                  placeholder="Message"
                  rows="5"
                  className={`w-full px-4 py-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors resize-none ${
                    errors.message ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                className={`w-full md:w-auto px-8 py-4 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-yellow-500 hover:bg-yellow-600 text-white hover:shadow-lg'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Section - Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Are You Going to Implement
              </h3>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">
                Project?
              </h3>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Address */}
              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  ADDRESS
                </h4>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-emerald-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-medium">2047 Cyrus Viaduct East</p>
                    <p className="text-gray-900 font-medium">Jadynchester</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  EMAIL
                </h4>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-medium">info@construct.com</p>
                    <p className="text-gray-900 font-medium">support@construct.com</p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  PHONE
                </h4>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-medium">1 - 313 - 645 - 3395</p>
                    <p className="text-gray-900 font-medium">1 - 469 - 970 - 2609</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 pt-6">
              <a
                href="#"
                className="w-12 h-12 bg-slate-800 text-white rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-slate-800 text-white rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-slate-800 text-white rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-slate-800 text-white rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;