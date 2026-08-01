import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import mockData from '../data/mockData.json';

const About = () => {
  const { companyInfo } = mockData;

  const checkmarks = [
    'Fully registered and authorized service provider',
    'Expert knowledge of Gujarat RTO regulations and procedures',
    'Personalized assistance for each client\'s unique situation',
    'Transparent pricing — no hidden charges, ever'
  ];

  return (
    <section id="about" className="py-24 px-[5vw] bg-white text-zinc-650 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 text-amber-600 text-[0.75rem] font-bold tracking-[0.12em] uppercase mb-3.5">
          <span className="w-6 h-[2px] bg-amber-600 block" />
          Our Story
        </div>
        <h2 className="font-serif text-[1.9rem] md:text-[2.8rem] text-zinc-800 font-bold leading-tight">
          20+ Years of Trust<br />in Bhavnagar
        </h2>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Details & Checklist */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start"
        >
          {/* Established Year Badge */}
          <div className="bg-amber-50 border border-amber-100 rounded-[8px] flex items-center gap-5 px-5 py-2 mb-7">
            <div className="font-serif text-amber-600 text-[1.3rem] font-bold">
              {companyInfo.establishedYear}
            </div>
            <div className="text-zinc-550 text-[0.8rem]">
              Year Established
            </div>
          </div>

          <p className="text-zinc-500 text-[0.95rem] leading-[1.8] mb-6">
            Sainath Auto Advisor was founded with a single mission: to make RTO and insurance processes simple, transparent, and stress-free for every citizen of Bhavnagar and surrounding areas.
          </p>
          <p className="text-zinc-500 text-[0.95rem] leading-[1.8] mb-7">
            Located strategically near the RTO Gate No. 3, we have served thousands of clients — individuals, families, and businesses — across two decades of dedicated service.
          </p>

          {/* Checklist */}
          <div className="flex flex-col gap-3.5 w-full">
            {checkmarks.map((check, idx) => (
              <div key={idx} className="flex items-start gap-3.5">
                <div className="w-6 h-6 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-amber-600 mt-0.5">
                  <FaCheckCircle size={12} />
                </div>
                <div className="text-zinc-600 text-[0.88rem] leading-normal">
                  {check}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Contact Cards & Google Maps */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-5 w-full"
        >
          {/* Address Card */}
          <div className="bg-white border border-zinc-200/80 rounded-[14px] p-5 flex items-center gap-4 shadow-sm">
            <div className="text-[28px] flex-shrink-0">📍</div>
            <div>
              <div className="text-zinc-400 text-[0.75rem] uppercase tracking-[0.07em] font-semibold">
                Office Address
              </div>
              <div className="text-zinc-700 text-[0.9rem] font-medium mt-1 leading-relaxed">
                {companyInfo.fullAddress}
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className="bg-white border border-zinc-200/80 rounded-[14px] p-5 flex items-center gap-4 shadow-sm">
            <div className="text-[28px] flex-shrink-0">✉️</div>
            <div>
              <div className="text-zinc-400 text-[0.75rem] uppercase tracking-[0.07em] font-semibold">
                Email
              </div>
              <div className="text-zinc-700 text-[0.9rem] font-medium mt-1">
                <a href={`mailto:${companyInfo.email}`} className="text-zinc-700 hover:text-amber-600 transition-colors duration-200">
                  {companyInfo.email}
                </a>
              </div>
            </div>
          </div>

          {/* Business Hours Card */}
          <div className="bg-white border border-zinc-200/80 rounded-[14px] p-5 flex items-center gap-4 shadow-sm">
            <div className="text-[28px] flex-shrink-0">🕐</div>
            <div>
              <div className="text-zinc-400 text-[0.75rem] uppercase tracking-[0.07em] font-semibold">
                Business Hours
              </div>
              <div className="text-zinc-700 text-[0.9rem] font-medium mt-1">
                {companyInfo.businessHours}
              </div>
            </div>
          </div>

          {/* Google Maps Widget */}
          <div className="rounded-[14px] overflow-hidden border border-zinc-200 h-[200px] w-full shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.0!2d72.1!3d21.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDQ1JzM2LjAiTiA3MsKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sainath Auto Advisor Location"
              className="w-full h-full border-none grayscale-[0.2]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
