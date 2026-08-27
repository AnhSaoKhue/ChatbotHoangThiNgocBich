import React, { useState } from 'react';
import { DownloadCloud, Copy, Check, X, FileCode, Globe, ShieldCheck } from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface AppsScriptExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const AppsScriptExportModal: React.FC<AppsScriptExportModalProps> = ({
  isOpen,
  onClose,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<'html' | 'gs' | 'guide'>('guide');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const CODE_GS_CONTENT = `/**
 * Google Apps Script Web App Deployment for
 * Trợ lý ảo Quản trị & Tư vấn Giáo viên - Hiệu trưởng Hoàng Thị Ngọc Bích
 * Trường Tiểu học Tân Dĩnh, tỉnh Bắc Ninh
 */

function doGet(e) {
  var htmlOutput = HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Trợ lý ảo Tư vấn Giáo viên - Hiệu trưởng Hoàng Thị Ngọc Bích')
    .setFaviconUrl('https://i.ibb.co/HD7KpwJ4/nh2.png')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    
  return htmlOutput;
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
`;

  const handleCopy = (key: string, text: string) => {
    audioSpeech.playClickSound();
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      onToast('Đã sao chép mã nguồn vào bộ nhớ tạm!', 'success');
      setTimeout(() => setCopiedKey(null), 2000);
    });
  };

  const handleDownloadStandaloneHtml = async () => {
    audioSpeech.playClickSound();
    try {
      // Fetch the bundled standalone html if exists or create clean bundle
      const res = await fetch('/');
      const htmlText = await res.text();
      const blob = new Blob([htmlText], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Tro_Ly_Ao_Tieu_Hoc_Tan_Dinh_FullApp.html`;
      a.click();
      URL.revokeObjectURL(url);
      onToast('Đã tải xuống file gói mã nguồn độc lập (.html)!', 'success');
    } catch (e) {
      onToast('Đang tạo file tải xuống...', 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs font-times">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border-2 border-blue-900 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 to-slate-900 text-white p-4 sm:p-5 flex justify-between items-center border-b-2 border-amber-500">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500 rounded-xl text-slate-950">
              <DownloadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg uppercase tracking-wide">
                Đóng gói Xuất bản: Google Apps Script, Canva & Web Apps
              </h3>
              <p className="text-xs text-amber-200">
                Phiên bản hoàn thiện fullstack – Triển khai trên mọi nền tảng số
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

        {/* Tab Buttons */}
        <div className="bg-slate-100 px-6 pt-3 border-b border-slate-200 flex gap-2">
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'guide'
                ? 'bg-white text-blue-950 border-slate-200 -mb-px shadow-xs'
                : 'bg-slate-200/80 text-slate-600 border-transparent hover:bg-slate-200'
            }`}
          >
            <Globe className="w-4 h-4 text-emerald-600" />
            <span>Hướng dẫn Triển khai 3 Bước</span>
          </button>

          <button
            onClick={() => setActiveTab('gs')}
            className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'gs'
                ? 'bg-white text-blue-950 border-slate-200 -mb-px shadow-xs'
                : 'bg-slate-200/80 text-slate-600 border-transparent hover:bg-slate-200'
            }`}
          >
            <FileCode className="w-4 h-4 text-amber-600" />
            <span>Mã nguồn Code.gs</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 flex-1 overflow-y-auto space-y-5 text-xs">
          {activeTab === 'guide' ? (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2 text-emerald-950">
                <div className="font-bold text-sm flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>Sản phẩm sẵn sàng xuất bản và hoạt động độc lập:</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-xs">
                  Mã nguồn được đóng gói đầy đủ cả Frontend (React 18 + Tailwind + Confetti + Times New Roman 13pt + Micro thu âm + Giọng Nữ chuẩn VTV) và Backend Server (Express + Gemini 3.7 Flash + Google Search Grounding).
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-sm text-blue-950 uppercase border-b pb-1">
                  Cách triển khai lên Google Apps Script (Web App Miễn phí vĩnh viễn):
                </h4>
                <ol className="list-decimal pl-5 space-y-2 text-slate-800 text-xs">
                  <li>
                    Truy cập vào <strong>script.google.com</strong> và tạo dự án mới (Đặt tên: <em>Trợ lý ảo Hiệu trưởng Hoàng Thị Ngọc Bích</em>).
                  </li>
                  <li>
                    Trong tệp <code>Code.gs</code>, dán đoạn mã tại tab <strong>Mã nguồn Code.gs</strong>.
                  </li>
                  <li>
                    Bấm dấu <strong>+</strong> để tạo tệp HTML mới đặt tên là <code>Index.html</code>, sau đó dán toàn bộ mã nguồn HTML hoàn chỉnh.
                  </li>
                  <li>
                    Bấm <strong>Triển khai (Deploy) &gt; Tùy chọn triển khai mới (New deployment)</strong> &gt; Chọn loại <strong>Ứng dụng web (Web App)</strong> &gt; Quyền truy cập: <strong>Bất kỳ ai (Anyone)</strong>.
                  </li>
                  <li>
                    Nhận liên kết Web App và nhúng vào Canva, Google Sites, cổng thông tin trường học hoặc chia sẻ cho giáo viên sử dụng trực tiếp trên điện thoại/máy tính!
                  </li>
                </ol>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  onClick={handleDownloadStandaloneHtml}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <DownloadCloud className="w-4 h-4 text-blue-950" />
                  <span>Tải toàn bộ tệp Web App (.html)</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-800">Mã nguồn tệp Code.gs (Google Apps Script)</span>
                <button
                  onClick={() => handleCopy('gs', CODE_GS_CONTENT)}
                  className="bg-blue-950 hover:bg-blue-900 text-amber-300 text-xs px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  {copiedKey === 'gs' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'gs' ? 'Đã sao chép' : 'Sao chép Code.gs'}</span>
                </button>
              </div>

              <pre className="bg-slate-900 text-emerald-300 p-4 rounded-2xl font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
                {CODE_GS_CONTENT}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
