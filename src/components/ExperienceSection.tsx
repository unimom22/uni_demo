import React from 'react';
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 md:py-36 overflow-hidden relative bg-white">
      <div className="px-6 md:px-12 max-w-7xl mx-auto relative">
        {/* Decorative Watermark */}
        <h2 className="text-giant font-display font-black text-gray-200/50 absolute -top-10 -left-8 -z-10 select-none pointer-events-none">
          JOURNEY
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Experience Timeline */}
          <div className="lg:col-span-7">
            <h3 className="text-3xl md:text-4xl font-display font-black mb-12 uppercase tracking-tight flex items-center gap-4 text-[#1b1b1f]">
              Experience <span className="h-px flex-1 bg-gray-200"></span>
            </h3>

            <div className="space-y-16 border-l border-gray-200 pl-8 md:pl-12">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative group">
                  <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0266ff] border-4 border-white ring-4 ring-[#0266ff]/20"></div>
                  
                  <span className="font-label text-xs font-bold text-[#0266ff] uppercase tracking-widest block mb-1">
                    {exp.period}
                  </span>
                  
                  <h4 className="text-2xl font-display font-bold text-[#1b1b1f] mt-1">
                    {exp.role}
                  </h4>
                  <p className="font-label text-xs text-gray-500 uppercase mt-0.5 mb-4">{exp.company}</p>

                  <ul className="mt-4 space-y-3 text-sm md:text-base text-gray-600 leading-relaxed">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-[#0266ff] font-black font-label">/</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-black mb-8 uppercase tracking-tight text-[#1b1b1f]">
                Education
              </h3>

              <div className="p-8 md:p-10 rounded-3xl bg-[#00020a] text-white relative overflow-hidden shadow-xl group border border-white/10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -rotate-45 translate-x-12 -translate-y-12 pointer-events-none"></div>
                
                <h4 className="text-2xl font-display font-bold text-white">{EDUCATION.school}</h4>
                <p className="text-white/70 text-sm mt-1">{EDUCATION.degree}</p>
                <p className="font-label text-xs text-[#0266ff] mt-2 font-semibold">{EDUCATION.period}</p>

                <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-end">
                  <div>
                    <p className="font-label text-[10px] uppercase text-white/50 mb-1">GPA Score</p>
                    <p className="text-3xl md:text-4xl font-display font-black text-white">{EDUCATION.gpa}</p>
                  </div>
                  <span className="material-symbols-outlined text-[#0266ff] text-5xl">school</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-display font-black mb-8 uppercase tracking-tight text-[#1b1b1f]">
                Certifications
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div
                    key={idx}
                    className="px-5 py-3 bg-[#f8f9fb] border border-gray-200 rounded-xl font-label text-xs uppercase font-semibold text-gray-800 shadow-sm hover:border-[#0266ff] hover:text-[#0266ff] transition-colors cursor-default"
                  >
                    <span>{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
