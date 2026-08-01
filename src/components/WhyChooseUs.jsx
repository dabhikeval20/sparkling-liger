import React from 'react';
import { motion } from 'framer-motion';
import mockData from '../data/mockData.json';

const WhyChooseUs = () => {
  const { whyUsStats, whyUsFeatures } = mockData;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="why" className="py-24 px-[5vw] bg-white relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-[580px] mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 text-amber-600 text-[0.75rem] font-bold tracking-[0.12em] uppercase mb-3.5 justify-center">
          <span className="w-6 h-[2px] bg-amber-600 block" />
          Why Choose Us
          <span className="w-6 h-[2px] bg-amber-600 block" />
        </div>
        <h2 className="font-serif text-[1.9rem] md:text-[2.8rem] text-zinc-800 font-bold leading-tight mb-4">
          The Sainath Advantage
        </h2>
        <p className="text-zinc-500 text-[1rem] leading-[1.7] mx-auto">
          Thousands of satisfied clients choose us year after year. Here's why.
        </p>
      </motion.div>

      {/* Numerical Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {whyUsStats.map((stat, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -6, boxShadow: '0 20px 48px rgba(0,0,0,0.04)' }}
            className="bg-white rounded-[16px] p-8 text-center border border-zinc-200/80 transition-all duration-300 cursor-default shadow-sm"
          >
            <div className="font-serif text-[3rem] text-amber-600 font-extrabold leading-none mb-1.5">
              {stat.value}
            </div>
            <div className="font-bold text-zinc-800 text-[0.9rem] mb-2">
              {stat.label}
            </div>
            <div className="text-zinc-500 text-[0.82rem] leading-[1.6]">
              {stat.description}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Feature Details Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {whyUsFeatures.map((feat, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -3, boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}
            className="bg-white rounded-[14px] p-6 border border-zinc-200/80 flex items-start gap-4 transition-all duration-300 cursor-default shadow-sm"
          >
            <div className="text-[24px] flex-shrink-0 mt-0.5">{feat.icon}</div>
            <div>
              <h4 className="font-bold text-zinc-800 text-[0.9rem] mb-1.5">{feat.title}</h4>
              <p className="text-zinc-500 text-[0.8rem] leading-[1.5]">{feat.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WhyChooseUs;
