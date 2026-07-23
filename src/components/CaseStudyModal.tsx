import React from 'react';
import { Project } from '../types';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-white text-[#1b1b1f] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between p-6 md:px-8 bg-[#f8f9fb] border-b border-gray-200">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-label uppercase tracking-widest text-white ${
              project.badgeType === 'primary' ? 'bg-[#00020a]' :
              project.badgeType === 'secondary' ? 'bg-[#0266ff]' : 'bg-[#ff4d00]'
            }`}>
              {project.badge}
            </span>
            <span className="font-label text-xs text-gray-500 uppercase">{project.category}</span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-black hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-10 overflow-y-auto space-y-8 font-body">
          {/* Title & Image */}
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-black leading-tight mb-4 whitespace-pre-line">
              {project.title}
            </h2>
            <p className="text-lg text-gray-700 font-medium">
              {project.caseStudy.summary}
            </p>
          </div>

          {project.image && (
            <div className="rounded-2xl overflow-hidden border border-gray-200 aspect-[16/9] max-h-80 bg-gray-100">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Key Metrics / Highlights if available */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#f8f9fb] p-6 rounded-2xl border border-gray-200">
            <div>
              <p className="font-label text-xs text-gray-400 uppercase mb-1">Problem Statement</p>
              <p className="text-sm font-semibold text-gray-800">{project.problem}</p>
            </div>
            <div>
              <p className="font-label text-xs text-[#0266ff] uppercase mb-1">Solution Core</p>
              <p className="text-sm font-semibold text-gray-800">{project.solution}</p>
            </div>
          </div>

          {/* Background & Context */}
          <div>
            <h3 className="text-xl font-display font-bold mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0266ff]">info</span>
              프로젝트 배경 및 기획 의도
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {project.caseStudy.background}
            </p>
          </div>

          {/* Key Deliverables */}
          <div>
            <h3 className="text-xl font-display font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0266ff]">task_alt</span>
              핵심 기획 산출물 (Key Deliverables)
            </h3>
            <ul className="space-y-2">
              {project.caseStudy.keyDeliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 bg-gray-50 p-3.5 rounded-xl border border-gray-100 text-sm font-medium">
                  <span className="text-[#0266ff] font-bold font-label">0{idx + 1}.</span>
                  <span className="text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* User Feedback & Retrospective */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
            <div>
              <h4 className="font-display font-bold text-base mb-2 text-gray-900">유저/이해관계자 피드백</h4>
              <p className="text-sm text-gray-600 leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                "{project.caseStudy.userFeedback}"
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-base mb-2 text-gray-900">기획 회고 및 배운 점</h4>
              <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-200">
                {project.caseStudy.retrospective}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="px-3.5 py-1.5 border border-gray-200 rounded-full text-xs font-label uppercase text-gray-600 bg-gray-50">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-[#f8f9fb] border-t border-gray-200 flex justify-between items-center">
          <span className="font-label text-xs text-gray-400 uppercase">DALMI SEO PORTFOLIO CASE STUDY</span>
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-[#00020a] text-white rounded-full text-xs font-label uppercase hover:bg-[#0266ff] transition-colors cursor-pointer"
          >
            닫기 (Close)
          </button>
        </div>
      </div>
    </div>
  );
};
