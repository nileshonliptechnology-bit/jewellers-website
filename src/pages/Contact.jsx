import React, { useState } from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    details: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const phoneRegex = /^[\+]?[0-9\s\-()]{7,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.details.trim()) {
      newErrors.details = 'Enquiry details are required.';
    } else if (formData.details.trim().length < 10) {
      newErrors.details = 'Please enter at least 10 characters for your enquiry.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus(null);

    const emailBody = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #e5e5e5; margin: 0; padding: 40px 20px;">
        
        <!-- Logo Area -->
        <div style="text-align: center; margin-bottom: 20px;">
          <h2 style="color: #333; margin: 0; font-size: 24px; font-weight: bold; letter-spacing: 2px;">TC JEWELLERS</h2>
        </div>

        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
          
          <!-- Top Illustration/Gradient Area -->
          <div style="background: linear-gradient(180deg, #b0e0e6 0%, #7b68ee 100%); text-align: center; padding: 40px 20px;">
             <!-- Website Logo -->
             <img src="http://tcjewellers.com/assets/41-DM8DFSBy.png" alt="TC Jewellers Logo" style="max-width: 100%; height: auto; max-height: 150px; filter: drop-shadow(0px 4px 6px rgba(0,0,0,0.1));" />
          </div>
          
          <!-- Content Area -->
          <div style="padding: 50px 40px; text-align: center;">
            <h1 style="color: #111111; font-size: 28px; margin-top: 0; margin-bottom: 15px; font-weight: 700;">New Enquiry Received</h1>
            
            <p style="color: #555555; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
              You have received a new contact request from the TC Jewellers website. Below are the details provided by the customer.
            </p>
            
            <div style="background-color: #f8f9fa; padding: 20px; text-align: left; margin-bottom: 30px; border-left: 4px solid #63c0d8;">
              <p style="margin: 0 0 10px 0; font-size: 16px; color: #333;">
                <strong style="color: #000;">Name:</strong> ${formData.name.trim()}
              </p>
              <p style="margin: 0 0 10px 0; font-size: 16px; color: #333;">
                <strong style="color: #000;">Phone:</strong> ${formData.phone.trim()}
              </p>
              <p style="margin: 0; font-size: 16px; color: #333;">
                <strong style="color: #000;">Details:</strong><br/>
                <span style="display: block; margin-top: 8px; white-space: pre-wrap; color: #555; line-height: 1.5;">${formData.details.trim()}</span>
              </p>
            </div>

            <a href="tel:${formData.phone.trim()}" style="background-color: #63c0d8; color: #ffffff; text-decoration: none; padding: 14px 40px; border-radius: 4px; font-weight: bold; display: inline-block; font-size: 16px; letter-spacing: 1px; text-transform: uppercase;">CALL CUSTOMER</a>
          </div>
        </div>

        <!-- Footer Area -->
        <div style="max-width: 600px; margin: 30px auto 0 auto; text-align: center;">
          <p style="color: #888888; font-size: 12px; line-height: 1.5; margin: 0;">
            &copy; ${new Date().getFullYear()} TC Jewellers. All Rights Reserved.<br/>
            31/07/04, Swarn Path, Mansarovar Sector 3, Mansarovar, Jaipur, Rajasthan 302020
          </p>
        </div>
      </div>
    `;

    try {
      const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const apiUrl = isLocalhost ? '/api/send-mail' : 'https://news-mailer-loo3.onrender.com/send-mail';
      const recipients = ['info.tcjewellers@gmail.com'];

      // Send to all three recipients in parallel to comply with the single-email recipient backend API restriction
      const sendRequests = recipients.map(async (email) => {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            to: email,
            subject: 'New Enquiry For TC Jewellers',
            body: emailBody
          })
        });

        if (!response.ok) {
          throw new Error(`Failed to send email to ${email}`);
        }

        const data = await response.json();
        if (!data.success) {
          throw new Error(data.message || `Failed to send email to ${email}`);
        }

        return data;
      });

      await Promise.all(sendRequests);

      setSubmitStatus('success');
      setFormData({ name: '', phone: '', details: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="antialiased text-zinc-800 bg-[#F6F1E8] font-sans min-h-screen"
    >
      {/* --- header image --- */}
      <div className="h-[40vh] max-h-[350px] overflow-hidden relative">
        <img
          src="https://mandc-bl-assets.s3.amazonaws.com/live/meadowhall/2023/03/12124647/img-20190829-wa0001_2.jpg"
          alt="Store Front"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://placehold.co/1920x700/e0e0e0/b0b0b0?text=Image+Not+Found';
            e.target.alt = 'Placeholder Image';
          }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Main content block */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* --- Title --- */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-serif text-4xl md:text-5xl font-medium text-zinc-900 tracking-wide mb-4"
          >
            FEEL FREE TO CONTACT US
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="h-0.5 bg-[#5A4A3A] w-24 mx-auto"
          />
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">

          {/* Column 1: Contact Info (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-5 bg-white/85 backdrop-blur-sm p-8 md:p-10 rounded-2xl shadow-sm border border-zinc-200/50 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-serif text-2xl font-semibold text-zinc-900 mb-8 flex items-center gap-3">
                <span>Our Showroom</span>
              </h2>

              <div className="space-y-8">
                {/* Address */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-[#F6F1E8] text-[#5A4A3A] shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-1">Location</h3>
                    <p className="text-zinc-700 leading-relaxed text-sm md:text-base">
                      31/07/04, Swarn Path, Mansarovar Sector 3, Mansarovar, Jaipur, Rajasthan 302020
                    </p>
                  </div>
                </div>

                {/* Telephone & Email */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-[#F6F1E8] text-[#5A4A3A] shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-1">Appointments</h3>
                    <p className="text-zinc-700 font-medium">
                      <a href="tel:+91-9829207675" className="hover:text-[#5A4A3A] hover:underline transition-colors block">
                        +91 - 9829207675
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-[#F6F1E8] text-[#5A4A3A] shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-1">Email Us</h3>
                    <p className="text-zinc-700 font-medium">
                      <a href="mailto:info.tcjewellers@gmail.com" className="hover:text-[#5A4A3A] hover:underline transition-colors block break-all text-sm md:text-base">
                        info.tcjewellers@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-12 pt-8 border-t border-zinc-100">
              <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Be a part of our community</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-[#F6F1E8] flex items-center justify-center text-zinc-700 hover:bg-[#5A4A3A] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-[#F6F1E8] flex items-center justify-center text-zinc-700 hover:bg-[#5A4A3A] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Form (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-zinc-200/50"
          >
            <h2 className="font-serif text-2xl font-semibold text-zinc-900 mb-6 pb-2 border-b border-zinc-100">
              Send an Enquiry
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border bg-zinc-50/50 text-zinc-950 placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all duration-200 ${errors.name
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                      : 'border-zinc-200 focus:border-[#5A4A3A] focus:ring-[#5A4A3A]/20'
                    }`}
                  placeholder="Enter your full name"
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="mt-2 text-sm text-red-600 flex items-center gap-1.5"
                    >
                      <AlertCircle size={14} className="shrink-0" />
                      {errors.name}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Phone Number Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-zinc-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border bg-zinc-50/50 text-zinc-950 placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all duration-200 ${errors.phone
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                      : 'border-zinc-200 focus:border-[#5A4A3A] focus:ring-[#5A4A3A]/20'
                    }`}
                  placeholder="Enter your phone number"
                />
                <AnimatePresence>
                  {errors.phone && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="mt-2 text-sm text-red-600 flex items-center gap-1.5"
                    >
                      <AlertCircle size={14} className="shrink-0" />
                      {errors.phone}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Enquiry Details Field */}
              <div>
                <label htmlFor="details" className="block text-sm font-medium text-zinc-700 mb-2">
                  Enquiry Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg border bg-zinc-50/50 text-zinc-950 placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all duration-200 resize-none ${errors.details
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                      : 'border-zinc-200 focus:border-[#5A4A3A] focus:ring-[#5A4A3A]/20'
                    }`}
                  placeholder="Tell us what you are looking for..."
                />
                <AnimatePresence>
                  {errors.details && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="mt-2 text-sm text-red-600 flex items-center gap-1.5"
                    >
                      <AlertCircle size={14} className="shrink-0" />
                      {errors.details}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-lg text-white font-medium text-center bg-[#5A4A3A] hover:bg-[#4a3d30] active:scale-[0.99] disabled:bg-[#5A4A3A]/70 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-serif tracking-wide text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin animate-infinite duration-1000" size={20} />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <span>Submit Enquiry</span>
                  )}
                </button>
              </div>

              {/* Status Banners */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-800 flex items-start gap-3"
                  >
                    <CheckCircle2 className="text-emerald-500 mt-0.5 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Thank you!</p>
                      <p className="text-sm text-emerald-700">Your enquiry has been successfully sent. We will get back to you shortly.</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-lg bg-red-50 border border-red-100 text-red-800 flex items-start gap-3"
                  >
                    <AlertCircle className="text-red-500 mt-0.5 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Submission Failed</p>
                      <p className="text-sm text-red-700">Something went wrong while sending your enquiry. Please try again or contact us directly.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="rounded-2xl overflow-hidden shadow-md border border-zinc-200/50"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.432247514787!2d75.7663360752011!3d26.85764037667822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4818c156c7f%3A0x867993b04193531!2s31%2F7%2F4%2C%20Swarn%20Path%2C%20Mansarovar%20Sector%203%2C%20Mansarovar%2C%20Jaipur%2C%20Rajasthan%20302020!5e0!3m2!1sen!2sin!4v1730018654817!5m2!1sen!2sin"
            className="w-full h-96"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Contact;

