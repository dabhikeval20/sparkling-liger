import React from 'react';
import { motion } from 'framer-motion';
import mockData from '../data/mockData.json';

const Hero = () => {
  const { stats, companyInfo } = mockData;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  const cardStackVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' } },
  };

  return (
    <section id="hero" className="min-h-screen bg-white text-zinc-650 grid grid-cols-1 lg:grid-cols-2 items-center px-[5vw] gap-10 relative overflow-hidden pt-[110px] pb-16 lg:py-0">
      {/* Background Overlay Visuals */}
      <div className="hero-bg-pattern" />
      <div className="hero-grid-lines" />

      {/* Hero Left Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-start"
      >
        {/* Pulsing Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 bg-amber-50 border border-amber-100 px-4 py-1.5 rounded-full mb-7"
        >
          <div className="w-[7px] h-[7px] bg-amber-600 rounded-full animate-ping" />
          <span className="text-[0.75rem] text-amber-700 font-semibold tracking-[0.1em] uppercase">
            Trusted · Bhavnagar · Since {companyInfo.establishedYear}
          </span>
        </motion.div>

        {/* Big Headline */}
        <motion.h1
          variants={itemVariants}
          className="font-serif text-[2.4rem] md:text-[3.2rem] lg:text-[3.8rem] leading-[1.13] font-bold text-zinc-800 mb-5"
        >
          Your Trusted Partner for<br />
          <em className="text-amber-600 not-italic block mt-1">Insurance & RTO Services</em>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-zinc-500 text-[1rem] leading-[1.75] max-w-[480px] mb-9"
        >
          From vehicle insurance to RTO registrations, licence transfers and name changes — Sainath Auto Advisor handles it all with speed, accuracy, and 20+ years of expertise.
        </motion.p>

        {/* Call to Actions */}
        <motion.div variants={itemVariants} className="flex gap-4 flex-wrap mb-12">
          <a
            href="#contact"
            className="bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 px-[30px] py-[14px] rounded-[8px] font-bold text-[0.9rem] no-underline transition-all duration-200 hover:-translate-y-[2px] shadow-sm flex items-center gap-2"
          >
            Get Free Consultation →
          </a>
          <a
            href="#services"
            className="bg-white text-zinc-500 border border-zinc-200 hover:border-zinc-300 hover:text-zinc-800 px-[30px] py-[14px] rounded-[8px] font-semibold text-[0.9rem] no-underline transition-all duration-200 flex items-center gap-2"
          >
            Our Services
          </a>
        </motion.div>

        {/* Counter Stats row */}
        <motion.div
          variants={itemVariants}
          className="flex gap-9 md:gap-12 w-full pt-9 border-t border-zinc-200"
        >
          {stats.map((stat, idx) => (
            <div key={idx}>
              <div className="font-serif text-[2rem] md:text-[2.2rem] text-amber-600 font-bold leading-none">
                {stat.value}
              </div>
              <div className="text-[0.78rem] text-zinc-400 mt-1.5 tracking-[0.04em]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Hero Right Visual Card Stack */}
      <motion.div
        variants={cardStackVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 hidden lg:flex justify-center items-center h-[500px]"
      >
        <div className="relative w-[340px] h-[420px]">
          {/* Back Card 1 */}
          <motion.div
            animate={{ rotate: [-4, -3, -4], y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-[280px] h-[360px] bg-white/60 border border-zinc-200/50 rounded-[20px] -rotate-[4deg] shadow-sm"
          />
          {/* Back Card 2 */}
          <motion.div
            animate={{ rotate: [-2, -1, -2], y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
            className="absolute top-2 left-[15px] w-[280px] h-[360px] bg-white/80 border border-zinc-200/70 rounded-[20px] -rotate-[2deg] shadow-sm"
          />
          {/* Main Overlay Card */}
          <motion.div
            whileHover={{ scale: 1.03, rotate: 0 }}
            className="absolute top-5 left-[30px] z-10 w-[280px] bg-white border border-zinc-200 rounded-[20px] p-7 shadow-[0_16px_40px_rgba(0,0,0,0.06)] cursor-default transition-all duration-300"
          >
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-[44px] h-[44px] bg-amber-50 border border-amber-200 rounded-[10px] flex items-center justify-center text-[22px]">
                🛡️
              </div>
              <div>
                <div className="font-serif text-zinc-800 font-bold text-[1rem]">
                  Sainath Auto Advisor
                </div>
                <div className="text-zinc-400 text-[0.72rem]">
                  Bhavnagar, Gujarat
                </div>
              </div>
            </div>
            
            <div className="h-[1px] bg-zinc-100 my-4" />

            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                <div className="text-zinc-600 text-[0.8rem]">All Type of Insurance</div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                <div className="text-zinc-600 text-[0.8rem]">Vehicle Name Transfer</div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                <div className="text-zinc-600 text-[0.8rem]">RTO Vehicle Licence</div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                <div className="text-zinc-600 text-[0.8rem]">Vehicle Re-Registration</div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                <div className="text-zinc-650 text-[0.8rem]">All RTO Related Work</div>
              </div>
            </div>

            <div className="flex gap-2 mt-6 flex-wrap">
              <span className="bg-amber-50 border border-amber-100 rounded-[6px] px-2.5 py-1 text-amber-700 text-[0.7rem] font-semibold">
                Since 2004
              </span>
              <span className="bg-amber-50 border border-amber-100 rounded-[6px] px-2.5 py-1 text-amber-700 text-[0.7rem] font-semibold">
                Bhavnagar
              </span>
              <span className="bg-amber-50 border border-amber-100 rounded-[6px] px-2.5 py-1 text-amber-700 text-[0.7rem] font-semibold">
                RTO Expert
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
