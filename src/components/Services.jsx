import React from 'react';
import { motion } from 'framer-motion';
import mockData from '../data/mockData.json';

const Services = () => {
  const { services } = mockData;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="services" className="py-24 px-[5vw] bg-white relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 text-amber-600 text-[0.75rem] font-bold tracking-[0.12em] uppercase mb-3.5">
          <span className="w-6 h-[2px] bg-amber-600 block" />
          What We Offer
        </div>
        <h2 className="font-serif text-[1.9rem] md:text-[2.8rem] text-zinc-800 font-bold leading-tight mb-4">
          Complete Insurance &<br />RTO Solutions
        </h2>
        <p className="text-zinc-500 text-[1rem] leading-[1.7] max-w-[540px]">
          Everything you need under one roof — handled by experts with decades of experience at Bhavnagar RTO.
        </p>
      </motion.div>

      {/* Services Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            whileHover={{ y: -6, boxShadow: '0 20px 48px rgba(0,0,0,0.04)' }}
            className="group relative bg-white border border-zinc-200/80 rounded-[16px] p-8 transition-all duration-300 overflow-hidden cursor-default shadow-sm"
          >
            {/* Hover Side Accent Line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom rounded-l-[16px]" />

            {/* Icon */}
            <div className="w-[52px] h-[52px] bg-amber-50 rounded-[12px] flex items-center justify-center text-[26px] mb-5 group-hover:bg-amber-100 transition-colors duration-300">
              {service.icon}
            </div>

            {/* Details */}
            <h3 className="font-serif text-[1.15rem] font-bold text-zinc-800 mb-2.5">
              {service.title}
            </h3>
            <p className="text-zinc-500 text-[0.88rem] leading-[1.65]">
              {service.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-5">
              {service.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-amber-50 text-amber-700 border border-amber-100/50 rounded-[4px] px-2.5 py-0.5 text-[0.7rem] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Custom Assistance CTA Card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6, boxShadow: '0 20px 48px rgba(0,0,0,0.04)' }}
          className="bg-amber-50/50 border border-amber-100 rounded-[16px] p-8 flex flex-col justify-between transition-all duration-300 shadow-sm"
        >
          <div>
            <div className="w-[52px] h-[52px] bg-amber-100 rounded-[12px] flex items-center justify-center text-[26px] mb-5">
              📞
            </div>
            <h3 className="font-serif text-[1.15rem] font-bold text-zinc-800 mb-2.5">
              Need Custom Assistance?
            </h3>
            <p className="text-zinc-650 text-[0.88rem] leading-[1.65]">
              Not sure which service you need? Contact us and our expert team will guide you through the right process.
            </p>
          </div>
          <a
            href="#contact"
            className="mt-6 inline-flex justify-center items-center bg-white hover:bg-amber-50 text-amber-700 border border-amber-200 font-bold text-[0.88rem] py-3.5 px-6 rounded-[8px] no-underline transition-all duration-200"
          >
            Talk to Expert →
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Services;
