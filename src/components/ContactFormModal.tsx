import React, { useState } from 'react';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactFormModal: React.FC<ContactFormModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div 
        className="relative w-full max-w-lg bg-white text-[#1b1b1f] rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <span className="font-label text-xs uppercase text-[#0266ff] font-bold tracking-widest block mb-1">
              DIRECT MESSAGE
            </span>
            <h2 className="text-2xl font-display font-black text-[#00020a]">
              메시지 보내기
            </h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-black cursor-pointer">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <span className="material-symbols-outlined text-5xl text-green-5 shadow-sm p-3 bg-green-50 rounded-full">
              check_circle
            </span>
            <h3 className="text-xl font-display font-bold text-gray-900">메시지가 성공적으로 전달되었습니다!</h3>
            <p className="text-sm text-gray-600">입력하신 이메일로 빠른 시일 내 답변 드리겠습니다.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-body">
            <div>
              <label className="block text-xs font-label uppercase font-bold text-gray-600 mb-1">성함 / 성명</label>
              <input 
                type="text" 
                required
                placeholder="홍길동"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0266ff] focus:ring-2 focus:ring-[#0266ff]/20 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-label uppercase font-bold text-gray-600 mb-1">답변받으실 이메일</label>
              <input 
                type="email" 
                required
                placeholder="your.email@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0266ff] focus:ring-2 focus:ring-[#0266ff]/20 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-label uppercase font-bold text-gray-600 mb-1">문의 및 제안 내용</label>
              <textarea 
                required
                rows={4}
                placeholder="프로젝트 합류 제안, 커피챗 요청 등 자유롭게 내용을 작성해주세요."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0266ff] focus:ring-2 focus:ring-[#0266ff]/20 outline-none text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#00020a] hover:bg-[#0266ff] text-white rounded-xl text-xs font-label uppercase font-bold tracking-wider transition-colors cursor-pointer shadow-md mt-2 flex items-center justify-center gap-2"
            >
              <span>전송하기 (Send Message)</span>
              <span className="material-symbols-outlined text-base">send</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
