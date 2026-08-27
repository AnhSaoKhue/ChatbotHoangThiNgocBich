import React, { useState } from 'react';
import { ChatMessage } from '../types';
import { PRINCIPAL_INFO } from '../data/advisoryData';
import { Lock, Unlock, Printer, Download, Search, X, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface BackupDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const BackupDashboardModal: React.FC<BackupDashboardModalProps> = ({
  isOpen,
  onClose,
  messages,
  onToast,
}) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSender, setFilterSender] = useState<'all' | 'user' | 'assistant'>('all');

  if (!isOpen) return null;

  const handleUnlock = () => {
    audioSpeech.playClickSound();
    if (passwordInput === PRINCIPAL_INFO.backupPassword) {
      setIsUnlocked(true);
      audioSpeech.playCelebrationChime();
      onToast('Đã mở khóa Dashboard Sao lưu Quản trị thành công!', 'success');
    } else {
      onToast('Mật khẩu quản trị không chính xác!', 'error');
    }
  };

  const handlePrintReport = () => {
    audioSpeech.playClickSound();
    window.print();
  };

  const handleDownloadTxt = () => {
    audioSpeech.playClickSound();
    const content =
      `UBND HUYỆN LẠNG GIANG\nTRƯỜNG TIỂU HỌC TÂN DĨNH\nSố: .../BC-THTD\n\nCỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM\nĐộc lập - Tự do - Hạnh phúc\nTân Dĩnh, ngày ${new Date().getDate()} tháng ${
        new Date().getMonth() + 1
      } năm ${new Date().getFullYear()}\n\n` +
      `BẢNG TRÍCH XUẤT LỊCH SỬ TƯ VẤN QUẢN TRỊ & SƯ PHẠM\n` +
      `Hiệu trưởng: Hoàng Thị Ngọc Bích - Hotline: ${PRINCIPAL_INFO.hotline}\n` +
      `Thời gian trích xuất: ${new Date().toLocaleString('vi-VN')}\n` +
      `Tổng số lượt tương tác: ${messages.length}\n` +
      `===============================================================\n\n` +
      messages
        .map(
          (m, idx) =>
            `[MỤC #${idx + 1}] [${new Date(m.timestamp).toLocaleString('vi-VN')}] [${
              m.sender === 'user' ? 'GIÁO VIÊN' : 'HIỆU TRƯỜNG HOÀNG THỊ NGỌC BÍCH'
            }]:\n${m.text}\n` +
            (m.legalCitations?.length ? `Căn cứ: ${m.legalCitations.join(', ')}\n` : '') +
            `---------------------------------------------------------------`
        )
        .join('\n\n') +
      `\n\nHIỆU TRƯỜNG\n(Ký, đóng dấu)\n\nHoàng Thị Ngọc Bích`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lich_Su_Tu_Van_HoangThiNgocBich_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onToast('Đã tải xuống toàn bộ lịch sử tin nhắn dạng văn bản (.txt)!', 'success');
  };

  const handleDownloadJSON = () => {
    audioSpeech.playClickSound();
    const dataStr = JSON.stringify(messages, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Du_Lieu_Sao_Luu_Tin_Nhan_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onToast('Đã tải xuống file sao lưu JSON an toàn!', 'success');
  };

  const filteredMessages = messages.filter((m) => {
    const matchSearch =
      m.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.legalCitations && m.legalCitations.some((c) => c.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchSender = filterSender === 'all' || m.sender === filterSender;
    return matchSearch && matchSender;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs font-times">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border-2 border-blue-900 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-950 to-slate-900 text-white p-4 sm:p-5 flex justify-between items-center border-b-2 border-amber-500">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500 rounded-xl text-slate-950">
              {isUnlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg uppercase tracking-wide">
                Dashboard Sao lưu & Quản trị Lịch sử Tương tác
              </h3>
              <p className="text-xs text-amber-200">
                Trường Tiểu học Tân Dĩnh – Admin: Hiệu trưởng Hoàng Thị Ngọc Bích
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

        {/* Modal Body */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto">
          {!isUnlocked ? (
            /* Password Authentication View */
            <div className="max-w-md mx-auto my-8 p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 mx-auto bg-amber-100 text-amber-700 rounded-full flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-blue-950">Xác thực Quyền Quản trị</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Vui lòng nhập mật khẩu quản trị để mở khóa sao lưu dữ liệu, tải báo cáo và in ấn lịch sử tư vấn.
                </p>
              </div>

              <div className="space-y-3">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleUnlock();
                  }}
                  placeholder="Nhập mật khẩu quản trị..."
                  className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white text-center font-mono"
                />

                <button
                  onClick={handleUnlock}
                  className="w-full bg-blue-950 hover:bg-blue-900 text-amber-300 font-bold text-sm py-2.5 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Mở khóa Dashboard
                </button>
              </div>
            </div>
          ) : (
            /* Unlocked Management Dashboard */
            <div className="space-y-6">
              {/* Status & Export Controls */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center space-x-2 text-xs text-blue-950 font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span>
                    Đã mở khóa toàn quyền quản trị ({messages.length} lượt tin nhắn được lưu trữ thời gian thực).
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handlePrintReport}
                    className="bg-blue-950 hover:bg-blue-900 text-white text-xs px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-400" />
                    <span>In ấn báo cáo (A4)</span>
                  </button>

                  <button
                    onClick={handleDownloadTxt}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Tải văn bản (.txt)</span>
                  </button>

                  <button
                    onClick={handleDownloadJSON}
                    className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Sao lưu JSON</span>
                  </button>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Tìm kiếm nội dung tư vấn, trích dẫn văn bản..."
                    className="w-full pl-10 pr-4 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5 w-full sm:w-auto">
                  {(['all', 'user', 'assistant'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilterSender(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                        filterSender === type
                          ? 'bg-blue-950 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {type === 'all' ? 'Tất cả' : type === 'user' ? 'Giáo viên' : 'Hiệu trưởng'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages Table / List */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 text-xs font-bold text-slate-700 flex justify-between">
                  <span>DANH SÁCH LỊCH SỬ TIN NHẮN TƯ VẤN ({filteredMessages.length})</span>
                  <span>Thời gian thực</span>
                </div>

                <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                  {filteredMessages.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-400">
                      Không tìm thấy tin nhắn phù hợp với tiêu chí tìm kiếm.
                    </div>
                  ) : (
                    filteredMessages.map((msg, idx) => (
                      <div key={msg.id} className="p-3.5 hover:bg-slate-50 transition-colors text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                              msg.sender === 'user'
                                ? 'bg-blue-100 text-blue-900'
                                : 'bg-amber-100 text-amber-950 font-extrabold'
                            }`}
                          >
                            #{idx + 1} {msg.sender === 'user' ? 'Giáo viên hỏi' : 'Hiệu trưởng Hoàng Thị Ngọc Bích'}
                          </span>
                          <span className="text-slate-400 text-[11px]">
                            {new Date(msg.timestamp).toLocaleString('vi-VN')}
                          </span>
                        </div>
                        <p className="text-slate-800 whitespace-pre-wrap font-times text-[13px] leading-relaxed pt-1">
                          {msg.text}
                        </p>
                        {msg.legalCitations && msg.legalCitations.length > 0 && (
                          <div className="pt-1 flex flex-wrap gap-1">
                            {msg.legalCitations.map((cite, cIdx) => (
                              <span key={cIdx} className="text-[10.5px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">
                                {cite}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
