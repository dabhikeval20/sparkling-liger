import React from 'react';

const Marquee = () => {
  const items = [
    { text: 'All Type Insurance', icon: '🛡️' },
    { text: 'Vehicle Name Transfer', icon: '🚗' },
    { text: 'RTO Vehicle Licence', icon: '📋' },
    { text: 'Re-Registration', icon: '🔄' },
    { text: 'Bhavnagar, Gujarat', icon: '📍' },
    { text: 'Since 2004', icon: '⭐' }
  ];

  // Double list to create seamless infinite scrolling effect
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-gold py-3 overflow-hidden flex w-full select-none border-y border-gold-light/20 relative z-10">
      <div className="flex whitespace-nowrap min-w-full animate-marquee">
        {marqueeItems.map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-4 px-7 font-bold text-[0.82rem] text-navy uppercase tracking-[0.06em]">
            <span>{item.icon} {item.text}</span>
            <span className="text-navy/35 text-[1.1rem] ml-1">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
