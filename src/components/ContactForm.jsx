import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitContactForm } from '../services/api';
import mockData from '../data/mockData.json';

const ContactForm = () => {
  const { companyInfo } = mockData;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
      setErrorMsg('Please fill in Name, Phone, and select a Service.');
      setTimeout(() => setErrorMsg(null), 3000);
      return;
    }

    setLoading(true);
    setResponseMsg(null);
    setErrorMsg(null);

    try {
      const response = await submitContactForm(formData);
      if (response.success) {
        setResponseMsg(response.message);
        setFormData({
          name: '',
          phone: '',
          service: '',
          message: ''
        });
      } else {
        setErrorMsg('Something went wrong. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const servicesOptions = [
    'Vehicle Insurance',
    'RTO Vehicle Licence',
    'Vehicle Name Transfer',
    'Vehicle Re-Registration',
    'Other RTO Work'
  ];

  return (
    <section id="contact" className="py-24 px-[5vw] bg-white relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 text-gold text-[0.75rem] font-bold tracking-[0.12em] uppercase mb-3.5">
          <span className="w-6 h-[2px] bg-gold block" />
          Get In Touch
        </div>
        <h2 className="font-serif text-[1.9rem] md:text-[2.8rem] text-navy font-bold leading-tight mb-4">
          Talk to Our Experts<br />Today
        </h2>
        <p className="text-[#5a6e84] text-[1rem] leading-[1.7]">
          Have a question? Fill the form or reach us directly. We respond fast.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-16 items-start">
        {/* Contact Info Cards (Left) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-5 w-full"
        >
          {/* Address */}
          <div className="flex items-start gap-4.5 gap-4 bg-off-white border border-navy/6 rounded-[14px] p-5">
            <div className="w-[44px] h-[44px] bg-gold/12 rounded-[10px] flex items-center justify-center text-[20px] flex-shrink-0 text-gold">
              📍
            </div>
            <div>
              <div className="text-[0.72rem] text-silver font-bold uppercase tracking-[0.08em]">
                Office Address
              </div>
              <div className="text-navy text-[0.9rem] font-medium mt-1 leading-relaxed">
                G 10, White House, Opp ARTO Gate No. 3,<br />
                Gadhechi Vadla, Near R.T.O Road,<br />
                Vijayrajnagar, Bhavnagar – 364002
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4.5 gap-4 bg-off-white border border-navy/6 rounded-[14px] p-5">
            <div className="w-[44px] h-[44px] bg-gold/12 rounded-[10px] flex items-center justify-center text-[20px] flex-shrink-0 text-gold">
              ✉️
            </div>
            <div>
              <div className="text-[0.72rem] text-silver font-bold uppercase tracking-[0.08em]">
                Email
              </div>
              <div className="text-navy text-[0.9rem] font-medium mt-1">
                <a href={`mailto:${companyInfo.email}`} className="text-navy hover:text-gold transition-colors duration-200">
                  {companyInfo.email}
                </a>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-4.5 gap-4 bg-off-white border border-navy/6 rounded-[14px] p-5">
            <div className="w-[44px] h-[44px] bg-gold/12 rounded-[10px] flex items-center justify-center text-[20px] flex-shrink-0 text-gold">
              📞
            </div>
            <div>
              <div className="text-[0.72rem] text-silver font-bold uppercase tracking-[0.08em]">
                Phone
              </div>
              <div className="text-navy text-[0.9rem] font-medium mt-1">
                <a href={`tel:${companyInfo.phoneRaw}`} className="text-navy hover:text-gold transition-colors duration-200">
                  {companyInfo.phone}
                </a>
                <br />
                <span className="text-[0.78rem] text-silver font-medium">Mon–Sat, 9AM–7PM</span>
              </div>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex items-start gap-4.5 gap-4 bg-off-white border border-navy/6 rounded-[14px] p-5">
            <div className="w-[44px] h-[44px] bg-gold/12 rounded-[10px] flex items-center justify-center text-[20px] flex-shrink-0 text-gold">
              💬
            </div>
            <div>
              <div className="text-[0.72rem] text-silver font-bold uppercase tracking-[0.08em]">
                WhatsApp
              </div>
              <div className="text-navy text-[0.9rem] font-medium mt-1">
                <a
                  href={`https://wa.me/${companyInfo.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy hover:text-gold font-semibold transition-colors duration-200"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form (Right) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="bg-off-white border border-navy/7 rounded-[20px] p-9 w-full relative overflow-hidden"
        >
          {/* SKELETON LOADER OVERLAY DURING FORM SUBMISSION */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-off-white/95 z-20 p-9 flex flex-col gap-6"
              >
                <div className="h-7 w-48 bg-navy/10 rounded animate-pulse" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="h-4 w-20 bg-navy/10 rounded animate-pulse" />
                    <div className="h-11 bg-white border border-navy/10 rounded animate-pulse" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="h-4 w-28 bg-navy/10 rounded animate-pulse" />
                    <div className="h-11 bg-white border border-navy/10 rounded animate-pulse" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-4 w-24 bg-navy/10 rounded animate-pulse" />
                  <div className="h-11 bg-white border border-navy/10 rounded animate-pulse" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-4 w-32 bg-navy/10 rounded animate-pulse" />
                  <div className="h-28 bg-white border border-navy/10 rounded animate-pulse" />
                </div>
                <div className="h-12 bg-navy/10 rounded animate-pulse" />
              </motion.div>
            )}
          </AnimatePresence>

          <h3 className="font-serif text-[1.5rem] font-bold text-navy mb-6">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Input Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-[0.78rem] font-bold text-navy mb-2 tracking-[0.04em]">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  disabled={loading}
                  className="bg-white border border-navy/12 rounded-[8px] px-3.5 py-3 text-[0.88rem] text-navy outline-none transition-all duration-200 focus:border-gold focus:ring-3 focus:ring-gold/12"
                  required
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[0.78rem] font-bold text-navy mb-2 tracking-[0.04em]">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 00000 00000"
                  disabled={loading}
                  className="bg-white border border-navy/12 rounded-[8px] px-3.5 py-3 text-[0.88rem] text-navy outline-none transition-all duration-200 focus:border-gold focus:ring-3 focus:ring-gold/12"
                  required
                />
              </div>
            </div>

            {/* Service Selection */}
            <div className="flex flex-col">
              <label className="text-[0.78rem] font-bold text-navy mb-2 tracking-[0.04em]">
                Service Required
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                disabled={loading}
                className="bg-white border border-navy/12 rounded-[8px] px-3.5 py-3 text-[0.88rem] text-navy outline-none transition-all duration-200 focus:border-gold focus:ring-3 focus:ring-gold/12 cursor-pointer"
                required
              >
                <option value="">Select a service...</option>
                {servicesOptions.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Message Textarea */}
            <div className="flex flex-col">
              <label className="text-[0.78rem] font-bold text-navy mb-2 tracking-[0.04em]">
                Message / Details
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Describe your requirement briefly..."
                disabled={loading}
                className="bg-white border border-navy/12 rounded-[8px] px-3.5 py-3 text-[0.88rem] text-navy outline-none transition-all duration-200 focus:border-gold focus:ring-3 focus:ring-gold/12 min-h-[110px] resize-y"
              />
            </div>

            {/* Notifications */}
            {responseMsg && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-[8px] p-4 text-[0.88rem] font-medium">
                {responseMsg}
              </div>
            )}
            {errorMsg && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-[8px] p-4 text-[0.88rem] font-medium">
                {errorMsg}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="bg-navy hover:bg-gold hover:text-navy text-white font-bold text-[0.95rem] py-3.5 rounded-[10px] transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_8px_24px_rgba(200,151,26,0.3)] mt-2"
            >
              Send Message →
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
