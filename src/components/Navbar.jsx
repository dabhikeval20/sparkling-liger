import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaPhoneAlt } from 'react-icons/fa';
import mockData from '../data/mockData.json';

const Navbar = () => {
  const { companyInfo } = mockData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Update shadow/border on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Why Us', href: '#why' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-[5vw] h-[72px] bg-white/80 backdrop-blur-[12px] transition-all duration-300 ${
        scrolled ? 'border-b border-zinc-200 shadow-sm' : 'border-b border-zinc-100'
      }`}>
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 no-underline group">
          <div className="w-[38px] h-[38px] bg-amber-50 border border-amber-200 rounded-[8px] flex items-center justify-center font-black text-[20px] text-amber-600 transition-transform duration-200 group-hover:scale-105">
            S
          </div>
          <div className="flex flex-col leading-tight">
            <strong className="font-serif font-bold text-[1rem] tracking-[0.02em] text-zinc-800 group-hover:text-amber-600 transition-colors duration-200">
              {companyInfo.name}
            </strong>
            <span className="text-[0.68rem] text-amber-600 tracking-[0.08em] uppercase font-medium">
              Since {companyInfo.establishedYear} · Bhavnagar
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="no-underline text-zinc-500 hover:text-amber-600 text-[0.85rem] font-medium tracking-[0.04em] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={`tel:${companyInfo.phoneRaw}`}
          className="hidden md:flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 font-bold text-[0.82rem] px-[22px] py-[10px] rounded-[6px] transition-all duration-200 hover:-translate-y-[1px] no-underline shadow-sm"
        >
          <FaPhoneAlt size={12} />
          Call Now
        </a>

        {/* Hamburger Toggle */}
        <button
          className="md:hidden flex flex-col gap-[5px] text-zinc-600 hover:text-amber-600 transition-colors duration-200 p-2"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open Menu"
        >
          <HiMenu size={24} />
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm md:hidden"
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[280px] bg-white border-l border-zinc-150 text-zinc-800 p-6 shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif font-bold text-amber-600">Navigation</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-zinc-500 hover:text-amber-600 transition-colors duration-200 p-2"
                  aria-label="Close Menu"
                >
                  <HiX size={24} />
                </button>
              </div>

              {/* Links list */}
              <ul className="flex flex-col gap-6 list-none mb-8">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-[1rem] font-medium text-zinc-600 hover:text-amber-600 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Mobile CTA */}
              <a
                href={`tel:${companyInfo.phoneRaw}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 font-bold text-[0.95rem] py-[12px] rounded-[8px] transition-colors duration-200"
              >
                <FaPhoneAlt size={14} />
                Call Now
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
