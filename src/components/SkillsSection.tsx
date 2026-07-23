import React, { useState } from 'react';
import { SKILLS_DATA, TOOLS_LIST } from '../data/portfolioData';
import { SkillCategory } from '../types';

export const SkillsSection: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillCategory | null>(null);

  return (
    <section id="skills" className="py-24 md:py-36 bg-[#f8f9fb] border-y border-gray-200">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left Column */}
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase mb-6 leading-tight tracking-tight text-[#1b1b1f]">
              SKILLSET<br />& TOOLING
            </h2>
            <p className="text-[#1b1b1f]/70 text-base leading-relaxed max-w-sm mb-10 font-body">
              비즈니스 목표와 유저 니즈를 연결하기 위한 기획 실무 도구들을 능숙하게 활용합니다.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {TOOLS_LIST.map((tool) => (
                <span 
                  key={tool}
                  className="px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm font-label text-xs uppercase text-gray-800 font-semibold tracking-wider hover:border-[#0266ff] hover:text-[#0266ff] transition-colors cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - 2x2 Grid */}
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200 overflow-hidden rounded-3xl border border-gray-200 shadow-sm">
            {SKILLS_DATA.map((skill) => (
              <div
                key={skill.id}
                onClick={() => setSelectedSkill(skill)}
                className="bg-white p-8 md:p-10 flex flex-col justify-between group hover:bg-[#00020a] hover:text-white transition-all duration-500 cursor-pointer min-h-[260px]"
              >
                <div className="flex justify-between items-start mb-8">
                  <span className="material-symbols-outlined text-4xl text-gray-800 group-hover:text-[#0266ff] transition-colors">
                    {skill.icon}
                  </span>
                  <span className="material-symbols-outlined text-gray-300 group-hover:text-white/40 text-sm">
                    arrow_outward
                  </span>
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-display font-bold mb-3 uppercase tracking-wide">
                    {skill.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 group-hover:text-white/70 leading-relaxed transition-colors">
                    {skill.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deliverables Popover / Modal */}
      {selectedSkill && (
        <div 
          className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedSkill(null)}
        >
          <div 
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl border border-gray-200 text-[#1b1b1f]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-3xl text-[#0266ff]">{selectedSkill.icon}</span>
                <h3 className="font-display font-bold text-xl">{selectedSkill.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedSkill(null)}
                className="text-gray-400 hover:text-black p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">{selectedSkill.description}</p>

            <h4 className="font-label text-xs uppercase font-bold text-gray-400 mb-3">주요 실무 산출물 (Key Deliverables)</h4>
            <div className="space-y-2">
              {selectedSkill.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-xs font-semibold text-gray-800">
                  <span className="material-symbols-outlined text-base text-[#0266ff]">check_circle</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setSelectedSkill(null)}
              className="mt-6 w-full py-2.5 bg-[#00020a] text-white rounded-xl text-xs font-label uppercase hover:bg-[#0266ff] transition-colors cursor-pointer"
            >
              확인 (Close)
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
