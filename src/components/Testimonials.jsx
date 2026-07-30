import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import mockData from '../data/mockData.json';

const Testimonials = () => {
  const { testimonials } = mockData;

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
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="testimonials" className="py-24 px-[5vw] bg-navy text-white relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-[560px] mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 text-gold text-[0.75rem] font-bold tracking-[0.12em] uppercase mb-3.5 justify-center">
          <span className="w-6 h-[2px] bg-gold block" />
          Client Reviews
          <span className="w-6 h-[2px] bg-gold block" />
        </div>
        <h2 className="font-serif text-[1.9rem] md:text-[2.8rem] text-white font-bold leading-tight">
          What Our Clients Say
        </h2>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {testimonials.map((testi, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.07)', y: -4 }}
            className="bg-white/5 border border-gold/18 rounded-[16px] p-7 flex flex-col justify-between transition-all duration-300 relative cursor-default"
          >
            <div>
              {/* Star Rating */}
              <div className="flex gap-1 text-gold text-[0.75rem] mb-3.5">
                {[...Array(testi.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Quote Mark Decorator */}
              <div className="text-gold text-[3.5rem] font-serif leading-[1] opacity-60 absolute top-4 right-6 pointer-events-none">
                &ldquo;
              </div>

              {/* Quote Text */}
              <p className="text-white/75 text-[0.9rem] leading-[1.75] mb-6 relative z-10">
                {testi.text}
              </p>
            </div>

            {/* Author */}
            <div className="flex items-center gap-3.5 mt-auto border-t border-white/8 pt-4">
              <div className="w-[44px] h-[44px] rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center font-bold text-navy text-[1rem] flex-shrink-0">
                {testi.avatarLetter}
              </div>
              <div>
                <div className="text-white font-semibold text-[0.88rem]">{testi.author}</div>
                <div className="text-silver text-[0.76rem] mt-0.5">{testi.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;
