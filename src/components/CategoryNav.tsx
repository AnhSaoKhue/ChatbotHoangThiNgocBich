import React from 'react';
import { ADVISORY_CATEGORIES } from '../data/advisoryData';
import {
  Layers,
  HeartHandshake,
  GraduationCap,
  ClipboardCheck,
  Users,
  ShieldAlert,
} from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface CategoryNavProps {
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake className="w-3.5 h-3.5" />,
  GraduationCap: <GraduationCap className="w-3.5 h-3.5" />,
  ClipboardCheck: <ClipboardCheck className="w-3.5 h-3.5" />,
  Users: <Users className="w-3.5 h-3.5" />,
  ShieldAlert: <ShieldAlert className="w-3.5 h-3.5" />,
};

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <nav className="bg-white border-b border-[#CBD5E1] shadow-2xs font-times">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => {
            audioSpeech.playClickSound();
            onSelectCategory('all');
          }}
          className={`flex-shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
            activeCategory === 'all'
              ? 'administrative-blue text-white border-[#002244] shadow-sm'
              : 'bg-[#F4F6F9] text-slate-700 hover:bg-[#E1E8F0] border-[#CBD5E1]'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span>Tổng hợp 5 Chuyên đề</span>
        </button>

        {ADVISORY_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                audioSpeech.playClickSound();
                onSelectCategory(cat.id);
              }}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
                isActive
                  ? 'administrative-blue text-white border-[#002244] shadow-sm font-bold'
                  : 'bg-[#F4F6F9] text-slate-700 hover:bg-[#E1E8F0] border-[#CBD5E1]'
              }`}
            >
              <span className={isActive ? 'text-amber-300' : 'text-[#003366]'}>
                {ICON_MAP[cat.icon] || <Layers className="w-3.5 h-3.5" />}
              </span>
              <span>{cat.shortTitle}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
