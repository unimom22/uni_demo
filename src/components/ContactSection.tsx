import React, { useState } from 'react';

interface ContactSectionProps {
  onOpenResume: () => void;
  onOpenMessageModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume, onOpenMessageModal }) => {
  const [copied, setCopied] = useState(false);
  const email = 'dalmi.seo@example.com';

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-32 md:py-48 relative overflow-hidden bg-vibrant-gradient text-white">
      {/* Background Glow Overlay */}
      <div className="absolute top-1/4 left-[-10%] w-[40%] h-[40%] bg-[#0266ff]/30 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="px-6 md:px-12 max-w-7xl mx-auto text-center relative z-10">
        <h2 className="text-giant font-display uppercase mb-8 md:mb-12 tracking-tight select-none">
          CONNECT
        </h2>
        
        <p className="text-xl md:text-3xl font-display font-medium max-w-3xl mx-auto mb-16 md:mb-20 leading-relaxed text-white/90">
          문제를 정의하고 핵심 가치에 집중하는<br className="hidden md:block" />
          서비스 기획의 여정에 함께하고 싶습니다.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8">
          {/* Email Copy Box */}
          <div className="relative group">
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-6 px-8 md:px-12 py-6 md:py-8 bg-white text-[#00020a] rounded-2xl hover:scale-105 transition-all duration-300 shadow-2xl cursor-pointer text-left w-full md:w-auto border border-white"
            >
              <div>
                <p className="font-label text-[10px] uppercase tracking-widest text-[#0266ff] font-bold mb-1">
                  {copied ? 'Copied to clipboard!' : "Let's talk"}
                </p>
                <p className="text-xl md:text-3xl font-display font-black tracking-tight">
                  {email}
                </p>
              </div>
              <span className="material-symbols-outlined text-3xl md:text-4xl text-[#0266ff] group-hover:translate-x-1 transition-transform">
                {copied ? 'check_circle' : 'content_copy'}
              </span>
            </button>

            {/* Toast tooltip */}
            {copied && (
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#00020a] text-white px-4 py-2 rounded-full font-label text-xs tracking-wider animate-bounce shadow-xl border border-white/20 whitespace-nowrap">
                이메일 주소가 복사되었습니다!
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={onOpenMessageModal}
              title="메시지 남기기"
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 flex flex-col items-center justify-center hover:bg-white/20 transition-all cursor-pointer group"
            >
              <span className="material-symbols-outlined text-2xl md:text-3xl text-white group-hover:scale-110 transition-transform">
                send
              </span>
              <span className="font-label text-[9px] uppercase tracking-wider text-white/80 mt-1">Message</span>
            </button>

            <button
              onClick={onOpenResume}
              title="이력서 미리보기"
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 flex flex-col items-center justify-center hover:bg-white/20 transition-all cursor-pointer group"
            >
              <span className="material-symbols-outlined text-2xl md:text-3xl text-white group-hover:scale-110 transition-transform">
                description
              </span>
              <span className="font-label text-[9px] uppercase tracking-wider text-white/80 mt-1">Resume</span>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-white/10"></div>
    </section>
  );
};
