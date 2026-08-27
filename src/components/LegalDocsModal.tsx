import React, { useState } from 'react';
import { LEGAL_DOCUMENTS, ADMINISTRATIVE_TEMPLATES } from '../data/advisoryData';
import { BookOpen, FileText, Copy, Check, X, Scale } from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface LegalDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const LegalDocsModal: React.FC<LegalDocsModalProps> = ({
  isOpen,
  onClose,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<'docs' | 'templates'>('docs');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyTemplate = (id: string, content: string) => {
    audioSpeech.playClickSound();
    navigator.clipboard.writeText(content).then(() => {
      setCopiedId(id);
      onToast('Đã sao chép mẫu thể thức hành chính chuẩn Nghị định 30!', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs font-times">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border-2 border-blue-900 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-950 to-slate-900 text-white p-4 sm:p-5 flex justify-between items-center border-b-2 border-amber-500">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500 rounded-xl text-slate-950">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg uppercase tracking-wide">
                Kho Văn bản Pháp quy Giáo dục & Thể thức Hành chính
              </h3>
              <p className="text-xs text-amber-200">
                Chuẩn hóa văn bản hành chính theo Nghị định 30/2020/NĐ-CP
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              audioSpeech.playClickSound();
              onClose();
            }}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100 px-6 pt-3 border-b border-slate-200 flex gap-2">
          <button
            onClick={() => {
              audioSpeech.playClickSound();
              setActiveTab('docs');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'docs'
                ? 'bg-white text-blue-950 border-slate-200 -mb-px shadow-xs'
                : 'bg-slate-200/80 text-slate-600 border-transparent hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4 text-blue-900" />
            <span>Văn bản Quy phạm Giáo dục ({LEGAL_DOCUMENTS.length})</span>
          </button>

          <button
            onClick={() => {
              audioSpeech.playClickSound();
              setActiveTab('templates');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'templates'
                ? 'bg-white text-blue-950 border-slate-200 -mb-px shadow-xs'
                : 'bg-slate-200/80 text-slate-600 border-transparent hover:bg-slate-200'
            }`}
          >
            <FileText className="w-4 h-4 text-amber-600" />
            <span>Mẫu Thể thức Hành chính (Nghị định 30) ({ADMINISTRATIVE_TEMPLATES.length})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-6">
          {activeTab === 'docs' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LEGAL_DOCUMENTS.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 hover:border-blue-300 transition-colors shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="bg-blue-950 text-amber-300 text-[11px] font-bold px-2 py-0.5 rounded-md">
                      {doc.number}
                    </span>
                    <span className="text-[11px] text-slate-500 font-semibold">{doc.date}</span>
                  </div>

                  <h4 className="font-bold text-sm text-blue-950 leading-snug">{doc.title}</h4>
                  <div className="text-xs text-slate-600">
                    Cơ quan ban hành: <strong className="text-slate-800">{doc.issuingAuthority}</strong>
                  </div>
                  <p className="text-xs text-slate-700 italic bg-white p-2 rounded-lg border border-slate-100">
                    {doc.summary}
                  </p>

                  {doc.keyPoints && (
                    <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1 pt-1">
                      {doc.keyPoints.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {ADMINISTRATIVE_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="p-5 bg-amber-50/40 border border-amber-200 rounded-2xl space-y-3 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 pb-2">
                    <div>
                      <h4 className="font-bold text-sm text-blue-950">{tpl.name}</h4>
                      <p className="text-xs text-slate-600">{tpl.description} • Chuẩn: <strong>{tpl.standard}</strong></p>
                    </div>

                    <button
                      onClick={() => handleCopyTemplate(tpl.id, tpl.sampleContent)}
                      className="bg-blue-950 hover:bg-blue-900 text-amber-300 text-xs px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer self-start sm:self-auto"
                    >
                      {copiedId === tpl.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === tpl.id ? 'Đã chép mẫu' : 'Sao chép mẫu'}</span>
                    </button>
                  </div>

                  <pre className="bg-white p-4 rounded-xl border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap font-times leading-relaxed max-h-60 overflow-y-auto">
                    {tpl.sampleContent}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
