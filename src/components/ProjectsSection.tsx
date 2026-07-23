import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filteredProjects = activeFilter === 'ALL' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category.toUpperCase() === activeFilter);

  return (
    <section id="projects" className="py-24 md:py-36 bg-white">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <header className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 pb-12">
          <div>
            <p className="font-label text-[#0266ff] font-bold tracking-widest uppercase mb-3 text-xs md:text-sm">
              Selected Works
            </p>
            <h2 className="text-5xl md:text-8xl font-display font-black leading-none tracking-tight">
              LOGIC-DRIVEN<br />SOLUTIONS
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {['ALL', 'SERVICE PLANNING', 'AI & UX', 'DATA & GROWTH'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full font-label text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#00020a] text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        <div className="space-y-32 md:space-y-44">
          {/* Project 1 */}
          {(activeFilter === 'ALL' || activeFilter === 'SERVICE PLANNING') && (
            <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-7 relative order-2 lg:order-1 cursor-pointer" onClick={() => onSelectProject(PROJECTS_DATA[0])}>
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#f8f9fb] border border-gray-200 shadow-xl transition-all duration-500 group-hover:shadow-2xl group-hover:scale-[1.015]">
                  <img 
                    src={PROJECTS_DATA[0].image} 
                    alt={PROJECTS_DATA[0].title}
                    className="w-full h-full object-cover transition-all duration-700" 
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#0266ff]/10 backdrop-blur-xl rounded-full -z-10 pointer-events-none"></div>
              </div>

              <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
                <div>
                  <span className="font-label text-xs bg-[#00020a] text-white px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block font-semibold">
                    {PROJECTS_DATA[0].badge}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-display font-bold leading-tight text-[#1b1b1f] whitespace-pre-line">
                    {PROJECTS_DATA[0].title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-6 border-y border-gray-200 py-6">
                  <div>
                    <p className="font-label text-[10px] uppercase text-gray-400 mb-1">Execution</p>
                    <p className="font-body text-sm font-semibold text-gray-800">{PROJECTS_DATA[0].execution}</p>
                  </div>
                  <div>
                    <p className="font-label text-[10px] uppercase text-gray-400 mb-1">Research</p>
                    <p className="font-body text-sm font-semibold text-gray-800">{PROJECTS_DATA[0].research}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-base md:text-lg text-[#1b1b1f]/90 font-medium">
                    <span className="text-[#0266ff] font-bold">PROBLEM:</span> {PROJECTS_DATA[0].problem}
                  </p>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {PROJECTS_DATA[0].solution}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {PROJECTS_DATA[0].tags.map((tag, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 border border-gray-200 rounded-full text-xs font-label uppercase text-gray-700 bg-gray-50">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => onSelectProject(PROJECTS_DATA[0])}
                    className="flex items-center gap-1 text-xs font-label uppercase font-bold text-[#0266ff] hover:text-[#00020a] transition-colors cursor-pointer group/btn"
                  >
                    <span>케이스 스터디 상세</span>
                    <span className="material-symbols-outlined text-base group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Project 2 */}
          {(activeFilter === 'ALL' || activeFilter === 'AI & UX') && (
            <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="font-label text-xs bg-[#0266ff] text-white px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block font-semibold">
                    {PROJECTS_DATA[1].badge}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-display font-bold leading-tight text-[#1b1b1f] whitespace-pre-line">
                    {PROJECTS_DATA[1].title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-6 border-y border-gray-200 py-6">
                  <div>
                    <p className="font-label text-[10px] uppercase text-gray-400 mb-1">Role</p>
                    <p className="font-body text-sm font-semibold text-gray-800">{PROJECTS_DATA[1].role}</p>
                  </div>
                  <div>
                    <p className="font-label text-[10px] uppercase text-gray-400 mb-1">Scope</p>
                    <p className="font-body text-sm font-semibold text-gray-800">{PROJECTS_DATA[1].scope}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-base md:text-lg text-[#1b1b1f]/90 font-medium">
                    <span className="text-[#0266ff] font-bold">PROBLEM:</span> {PROJECTS_DATA[1].problem}
                  </p>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {PROJECTS_DATA[1].solution}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {PROJECTS_DATA[1].tags.map((tag, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 border border-gray-200 rounded-full text-xs font-label uppercase text-gray-700 bg-gray-50">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => onSelectProject(PROJECTS_DATA[1])}
                    className="flex items-center gap-1 text-xs font-label uppercase font-bold text-[#0266ff] hover:text-[#00020a] transition-colors cursor-pointer group/btn"
                  >
                    <span>케이스 스터디 상세</span>
                    <span className="material-symbols-outlined text-base group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 relative cursor-pointer" onClick={() => onSelectProject(PROJECTS_DATA[1])}>
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#f8f9fb] border border-gray-200 shadow-xl transition-all duration-500 group-hover:shadow-2xl group-hover:scale-[1.015]">
                  <img 
                    src={PROJECTS_DATA[1].image} 
                    alt={PROJECTS_DATA[1].title}
                    className="w-full h-full object-cover transition-all duration-700" 
                  />
                </div>
              </div>
            </div>
          )}

          {/* Project 3 - Metric Case Card */}
          {(activeFilter === 'ALL' || activeFilter === 'DATA & GROWTH') && (
            <div className="bg-[#00020a] rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 lg:p-20 text-white overflow-hidden relative shadow-2xl border border-white/10">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0266ff]/15 blur-[120px] pointer-events-none"></div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="space-y-10">
                  <div>
                    <span className="font-label text-xs text-[#0266ff] tracking-widest uppercase mb-4 inline-block font-bold">
                      {PROJECTS_DATA[2].badge}
                    </span>
                    <h3 className="text-3xl md:text-5xl font-display font-black leading-tight text-white whitespace-pre-line">
                      {PROJECTS_DATA[2].title}
                    </h3>
                  </div>

                  {/* Visual Progress Meters */}
                  <div className="space-y-8 bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-md">
                    <div>
                      <div className="flex justify-between items-end mb-3">
                        <p className="font-label text-xs md:text-sm uppercase text-white/70">Engagement Growth</p>
                        <p className="text-3xl md:text-4xl font-display font-bold text-[#0266ff]">
                          {PROJECTS_DATA[2].metrics?.engagementGrowth}
                        </p>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0266ff] rounded-full transition-all duration-1000 w-[68%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-end mb-3">
                        <p className="font-label text-xs md:text-sm uppercase text-white/70">Information Quality Ratio</p>
                        <p className="text-3xl md:text-4xl font-display font-bold text-[#0266ff]">
                          {PROJECTS_DATA[2].metrics?.infoQuality}
                        </p>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0266ff] rounded-full transition-all duration-1000 w-[40%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="text-xl md:text-2xl font-display font-medium text-white/90 leading-relaxed">
                    유입 키워드 분석을 통해 단순 흥미 위주에서 직무별 핵심 Q&A 시리즈로 기획 방향을 전환하였습니다.
                  </p>
                  <p className="text-base text-white/60 leading-relaxed">
                    인포그래픽 중심의 카드뉴스로 UI를 재설계하여 저장수와 체류 시간을 대폭 개선했습니다.
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
                    <div className="flex flex-wrap gap-2">
                      {PROJECTS_DATA[2].tags.map((tag, idx) => (
                        <span key={idx} className="px-4 py-2 bg-white/10 rounded-full font-label text-xs uppercase text-white/90 border border-white/10">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => onSelectProject(PROJECTS_DATA[2])}
                      className="px-6 py-3 bg-[#0266ff] hover:bg-white hover:text-[#00020a] text-white rounded-full font-label text-xs font-bold uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-lg"
                    >
                      <span>케이스 리포트 보기</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
