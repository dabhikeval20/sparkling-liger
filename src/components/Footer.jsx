import React from 'react';
import mockData from '../data/mockData.json';

const Footer = () => {
  const { companyInfo } = mockData;

  return (
    <footer className="bg-navy border-t border-gold/18 px-[5vw] pt-14 pb-7 text-white relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1fr_1fr] gap-12 mb-12">
        {/* Brand Col */}
        <div>
          <h3 className="font-serif text-[1.3rem] font-bold text-white mb-1.5">
            {companyInfo.name}
          </h3>
          <div className="text-gold text-[0.78rem] font-semibold">
            Established June 2004
          </div>
          <p className="text-silver text-[0.85rem] leading-[1.7] mt-3.5 max-w-[300px]">
            Your trusted partner for all insurance and RTO services in Bhavnagar, Gujarat. Licensed, experienced, and committed to your peace of mind.
          </p>
        </div>

        {/* Services Col */}
        <div>
          <h4 className="text-white text-[0.85rem] font-bold tracking-[0.07em] uppercase mb-4.5 mb-4">
            Services
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            <li>
              <a href="#services" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                All Insurance Types
              </a>
            </li>
            <li>
              <a href="#services" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                RTO Vehicle Licence
              </a>
            </li>
            <li>
              <a href="#services" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                Name Transfer
              </a>
            </li>
            <li>
              <a href="#services" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                Re-Registration
              </a>
            </li>
            <li>
              <a href="#services" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                All RTO Work
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links Col */}
        <div>
          <h4 className="text-white text-[0.85rem] font-bold tracking-[0.07em] uppercase mb-4.5 mb-4">
            Quick Links
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            <li>
              <a href="#hero" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                About Us
              </a>
            </li>
            <li>
              <a href="#why" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#testimonials" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                Reviews
              </a>
            </li>
            <li>
              <a href="#contact" className="no-underline text-silver text-[0.85rem] hover:text-gold transition-colors duration-200">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/6 text-center sm:text-left">
        <p className="text-white/35 text-[0.78rem] m-0">
          &copy; {new Date().getFullYear()} Sainath Auto Advisor. All rights reserved. &middot; Bhavnagar, Gujarat 364002
        </p>
        <p className="text-white/25 text-[0.72rem] m-0">
          Insurance &middot; RTO &middot; Licensing &middot; Vehicle Registration
        </p>
      </div>
    </footer>
  );
};

export default Footer;
