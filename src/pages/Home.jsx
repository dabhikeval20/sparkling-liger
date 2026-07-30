import React from 'react';
import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import Services from '../components/Services.jsx';
import About from '../components/About.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Testimonials from '../components/Testimonials.jsx';
import ContactForm from '../components/ContactForm.jsx';

const Home = () => {
  return (
    <div className="w-full min-h-screen">
      {/* Hero Header Presentation */}
      <Hero />

      {/* Infinite scrolling banner */}
      <Marquee />

      {/* Main details sections */}
      <Services />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <ContactForm />
    </div>
  );
};

export default Home;
