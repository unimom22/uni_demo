import React from 'react';

export const StatsTicker: React.FC = () => {
  const stats = [
    { label: 'PROJECTS', value: '04' },
    { label: 'INTERVIEWS', value: '19' },
    { label: 'COMPETITION', value: '3RD' },
    { label: 'GPA', value: '3.6' },
  ];

  return (
    <div className="bg-[#00020a] py-5 text-white border-y border-white/10 overflow-hidden shadow-inner select-none">
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {/* Repeating content for seamless infinite marquee */}
        {[...Array(4)].map((_, loopIndex) => (
          <React.Fragment key={loopIndex}>
            {stats.map((stat, i) => (
              <React.Fragment key={`${loopIndex}-${i}`}>
                <div className="flex items-center gap-3 group cursor-default">
                  <span className="text-xl md:text-2xl font-display font-black uppercase tracking-wider text-white/90 group-hover:text-white transition-colors">
                    {stat.label}
                  </span>
                  <span className="text-xl md:text-2xl font-display font-black text-[#0266ff]">
                    {stat.value}
                  </span>
                </div>
                <span className="text-xl md:text-2xl font-display font-black text-white/20">/</span>
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
