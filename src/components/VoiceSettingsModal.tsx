import React from 'react';
import { VoiceSettings } from '../types';
import { Volume2, Play, Check, X, Sparkles, Sliders } from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface VoiceSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  voiceSettings: VoiceSettings;
  setVoiceSettings: (settings: VoiceSettings) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const VoiceSettingsModal: React.FC<VoiceSettingsModalProps> = ({
  isOpen,
  onClose,
  voiceSettings,
  setVoiceSettings,
  onToast,
}) => {
  if (!isOpen) return null;

  const handleTestVoice = () => {
    audioSpeech.playClickSound();
    audioSpeech.speak(
      'Xin kính chào quý thầy cô! Tôi là Hoàng Thị Ngọc Bích, Hiệu trưởng Trường Tiểu học Tân Dĩnh. Tôi rất vui được đồng hành và tư vấn cùng quý thầy cô hôm nay.',
      voiceSettings,
      {
        onStart: () => onToast('Đang phát giọng đọc phát thanh viên mẫu...', 'info'),
        onEnd: () => onToast('Đã hoàn thành đoạn đọc mẫu.', 'success'),
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs font-times">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border-2 border-blue-900 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 to-slate-900 text-white p-4 sm:p-5 flex justify-between items-center border-b-2 border-amber-500">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500 rounded-xl text-slate-950">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base uppercase tracking-wide">
                Cài đặt Giọng đọc Nữ Phát thanh viên
              </h3>
              <p className="text-xs text-amber-200">
                Chuẩn Đài Truyền hình Việt Nam – Giọng Bắc to, rõ, tròn, giòn, nẩy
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

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-5 text-xs">
          {/* Natural speech info box */}
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-slate-800 space-y-1.5 shadow-2xs">
            <div className="font-bold text-amber-950 flex items-center gap-1.5 text-xs">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Chuẩn hóa âm thanh & Phiên âm tự động:</span>
            </div>
            <p className="text-[11.5px] leading-relaxed text-slate-700">
              Hệ thống tự động giải mã toàn bộ từ viết tắt ngành giáo dục (BGH, GV, HS, CMHS, GDPT 2018, QĐ 51, TT 27, TT 15, QĐ 2422, NĐ 30, STEM, AI) thành cụm từ Tiếng Việt hoàn chỉnh, phát âm tự nhiên, dõng dạc và truyền cảm.
            </p>
          </div>

          {/* Voice Style Choice */}
          <div className="space-y-2">
            <label className="font-bold text-slate-800 block">
              1. Phong cách giọng đọc Nữ miền Bắc:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: 'Aoede', label: 'VTV Hà Nội chuẩn', desc: 'Dõng dạc, giòn, nẩy' },
                { name: 'Leda', label: 'Ấm áp - Thân thiện', desc: 'Gần gũi, chia sẻ' },
                { name: 'Kore', label: 'Trang trọng - Sư phạm', desc: 'Rõ ràng, uyển chuyển' },
              ].map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    audioSpeech.playClickSound();
                    setVoiceSettings({ ...voiceSettings, voiceName: item.name });
                  }}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    voiceSettings.voiceName === item.name
                      ? 'bg-blue-950 text-white border-blue-900 shadow-md ring-2 ring-amber-400'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-blue-50'
                  }`}
                >
                  <div className="font-bold text-[12px]">{item.label}</div>
                  <div className="text-[10px] opacity-80 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Speed slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="font-bold text-slate-800">2. Tốc độ đọc:</label>
              <span className="bg-blue-100 text-blue-950 px-2 py-0.5 rounded font-mono font-bold">
                {voiceSettings.rate}x
              </span>
            </div>
            <input
              type="range"
              min="0.7"
              max="1.3"
              step="0.01"
              value={voiceSettings.rate}
              onChange={(e) => setVoiceSettings({ ...voiceSettings, rate: parseFloat(e.target.value) })}
              className="w-full accent-blue-950 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Chậm rãi (0.7x)</span>
              <span>Chuẩn phát thanh (1.0x)</span>
              <span>Nhanh nhạy (1.3x)</span>
            </div>
          </div>

          {/* Auto speak checkbox */}
          <label className="flex items-center space-x-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
            <input
              type="checkbox"
              checked={voiceSettings.autoSpeak}
              onChange={(e) => setVoiceSettings({ ...voiceSettings, autoSpeak: e.target.checked })}
              className="w-4 h-4 text-blue-900 rounded accent-blue-950 cursor-pointer"
            />
            <span className="font-bold text-slate-800 text-xs">
              Tự động phát âm thanh khi Hiệu trưởng trả lời xong
            </span>
          </label>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <button
            onClick={handleTestVoice}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Phát thử giọng đọc</span>
          </button>

          <button
            onClick={() => {
              audioSpeech.playClickSound();
              onToast('Đã lưu cấu hình giọng đọc thành công!', 'success');
              onClose();
            }}
            className="bg-blue-950 hover:bg-blue-900 text-white text-xs px-5 py-2 rounded-xl font-bold transition-all shadow-md active:scale-95 cursor-pointer"
          >
            Lưu cài đặt
          </button>
        </div>
      </div>
    </div>
  );
};
