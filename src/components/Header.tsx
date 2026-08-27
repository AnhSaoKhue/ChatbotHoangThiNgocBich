import React from 'react';
import { PRINCIPAL_INFO } from '../data/advisoryData';
import { FileText, Database, Volume2, Phone } from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface HeaderProps {
  onOpenDocs: () => void;
  onOpenBackup: () => void;
  onOpenVoiceSettings: () => void;
  onOpenAppsScript?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenDocs,
  onOpenBackup,
  onOpenVoiceSettings,
}) => {
  return (
    <header className="administrative-blue text-white shadow-lg border-b border-white/10 sticky top-0 z-40 font-times">
      {/* Top Banner Marquee Ticker in Administrative Blue */}
      <div className="administrative-blue h-7 overflow-hidden flex items-center border-b border-white/20 px-4">
        <div className="flex items-center gap-2 flex-shrink-0 mr-3">
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-ping" />
          <span className="text-[11px] uppercase font-bold text-amber-300 tracking-wider">
            THÔNG BÁO QUẢN TRỊ:
          </span>
        </div>
        <div className="whitespace-nowrap overflow-hidden flex-1">
          <div className="animate-marquee-slow text-xs text-white/95 font-medium tracking-wide">
            {PRINCIPAL_INFO.marqueeText}
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Principal Identity & School Information */}
        <div className="flex items-center space-x-4 text-center md:text-left">
          <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden bg-white shadow-md flex-shrink-0">
            <img
              src={PRINCIPAL_INFO.avatarUrl}
              alt={PRINCIPAL_INFO.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.currentTarget;
                target.src = 'https://ui-avatars.com/api/?name=Hoang+Bich&background=003366&color=ffffff&size=128';
              }}
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-0.5">
              <span className="bg-white/10 text-amber-300 text-[11px] px-2.5 py-0.5 rounded border border-white/20 font-bold uppercase tracking-wider">
                {PRINCIPAL_INFO.school}
              </span>
            </div>
            <h1 className="text-xl font-bold uppercase tracking-wide text-white">
              Hệ thống Trợ lý ảo quản trị nhà trường
            </h1>
            <p className="text-sm text-white/90">
              Hiệu trưởng: <strong className="text-amber-300">{PRINCIPAL_INFO.name}</strong> – {PRINCIPAL_INFO.school}, Bắc Ninh
            </p>
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => {
              audioSpeech.playClickSound();
              onOpenDocs();
            }}
            className="bg-white/15 hover:bg-white/25 text-white text-xs px-3 py-1.5 rounded-lg border border-white/30 font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Văn bản 30</span>
          </button>

          <button
            onClick={() => {
              audioSpeech.playClickSound();
              onOpenBackup();
            }}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Database className="w-3.5 h-3.5 text-slate-950" />
            <span>Sao lưu / In</span>
          </button>

          <button
            onClick={() => {
              audioSpeech.playClickSound();
              onOpenVoiceSettings();
            }}
            className="bg-white/15 hover:bg-white/25 text-amber-300 p-2 rounded-lg border border-white/30 text-xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            title="Cài đặt giọng đọc phát thanh viên"
          >
            <Volume2 className="w-4 h-4 text-amber-300" />
          </button>

          <a
            href={`tel:${PRINCIPAL_INFO.hotline.replace(/[^0-9+]/g, '')}`}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{PRINCIPAL_INFO.hotline}</span>
          </a>
        </div>
      </div>
    </header>
  );
};
