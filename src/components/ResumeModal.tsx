import React from 'react';
import { EXPERIENCES, EDUCATION, CERTIFICATIONS, SKILLS_DATA, TOOLS_LIST } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-3xl bg-white text-[#1b1b1f] rounded-3xl overflow-hidden shadow-2xl my-auto flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 md:p-8 bg-[#00020a] text-white flex justify-between items-center border-b border-white/10">
          <div>
            <span className="font-label text-xs uppercase text-[#0266ff] font-bold tracking-widest block mb-1">
              PORTFOLIO RESUME
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight">
              서달미 (Dalmi Seo)
            </h2>
            <p className="text-xs font-label text-white/70 uppercase mt-0.5">
              Service Planner & Product Manager | dalmi.seo@example.com
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrint}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-label uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">print</span>
              <span>인쇄/PDF</span>
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white rounded-full transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-6 md:p-10 overflow-y-auto space-y-8 text-sm font-body">
          {/* Summary */}
          <div>
            <h3 className="font-display font-bold text-lg border-b border-gray-200 pb-2 mb-3 text-[#00020a] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0266ff] text-xl">person</span>
              기획자 소개 (Summary)
            </h3>
            <p className="text-gray-700 leading-relaxed">
              복잡한 비즈니스 문제를 단순하고 가치 있는 유저 경험으로 전환하는 서비스 기획자 서달미입니다. 정성적 데이터와 정량 지표를 기반으로 MVP 스코프를 효율적으로 설정하고, 팀 간 원활한 커뮤니케이션으로 가설을 빠르게 검증합니다.
            </p>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-display font-bold text-lg border-b border-gray-200 pb-2 mb-4 text-[#00020a] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0266ff] text-xl">work</span>
              주요 경력 (Experience)
            </h3>
            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-base text-gray-900">{exp.role}</h4>
                    <span className="font-label text-xs text-[#0266ff] font-semibold">{exp.period}</span>
                  </div>
                  <p className="text-xs text-gray-500 font-label">{exp.company}</p>
                  <ul className="mt-2 space-y-1.5 text-gray-600">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#0266ff] font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display font-bold text-lg border-b border-gray-200 pb-2 mb-3 text-[#00020a] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0266ff] text-xl">school</span>
                학력 (Education)
              </h3>
              <p className="font-bold text-gray-900">{EDUCATION.school}</p>
              <p className="text-xs text-gray-600">{EDUCATION.degree} ({EDUCATION.period})</p>
              <p className="text-xs text-[#0266ff] font-semibold font-label mt-1">학점: {EDUCATION.gpa}</p>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg border-b border-gray-200 pb-2 mb-3 text-[#00020a] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0266ff] text-xl">verified</span>
                자격증 (Certifications)
              </h3>
              <ul className="space-y-1 text-xs text-gray-700">
                {CERTIFICATIONS.map((cert, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0266ff]"></span>
                    <span className="font-semibold">{cert.name}</span>
                    <span className="text-gray-400">({cert.issuer})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Skills & Tools */}
          <div>
            <h3 className="font-display font-bold text-lg border-b border-gray-200 pb-2 mb-3 text-[#00020a] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0266ff] text-xl">build</span>
              보유 역량 & Tooling
            </h3>
            <div className="flex flex-wrap gap-2">
              {TOOLS_LIST.map((tool) => (
                <span key={tool} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-md text-xs font-label uppercase font-semibold">
                  {tool}
                </span>
              ))}
              {SKILLS_DATA.map((skill) => (
                <span key={skill.id} className="px-3 py-1 bg-blue-50 text-[#0266ff] rounded-md text-xs font-label uppercase font-semibold border border-blue-100">
                  {skill.title}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
          <button 
            onClick={onClose}
            className="px-8 py-2.5 bg-[#00020a] text-white rounded-full text-xs font-label uppercase hover:bg-[#0266ff] transition-colors cursor-pointer"
          >
            닫기 (Close)
          </button>
        </div>
      </div>
    </div>
  );
};
