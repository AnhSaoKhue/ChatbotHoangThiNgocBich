import React, { useRef, useEffect } from 'react';
import { ChatMessage, AdvisoryCategory } from '../types';
import { Volume2, VolumeX, Copy, Check, ExternalLink, BookOpen, Trash2, Bot, User, Sparkles } from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface ChatBoxProps {
  messages: ChatMessage[];
  isLoading: boolean;
  activeCategoryObj?: AdvisoryCategory;
  activeSpeakingId: string | null;
  onSpeakMessage: (id: string, text: string) => void;
  onSelectSuggestion: (question: string) => void;
  onClearMessages: () => void;
  onDeleteMessage: (id: string) => void;
  onCopySuccess: (text: string) => void;
}

export const ChatBox: React.FC<ChatBoxProps> = ({
  messages,
  isLoading,
  activeCategoryObj,
  activeSpeakingId,
  onSpeakMessage,
  onSelectSuggestion,
  onClearMessages,
  onDeleteMessage,
  onCopySuccess,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleCopy = (id: string, text: string) => {
    audioSpeech.playClickSound();
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      onCopySuccess('Đã sao chép nội dung văn bản thành công!');
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden font-times relative">
      {/* Category Banner */}
      <div className="bg-[#F4F6F9] px-4 py-2 border-b border-[#BDC7D3] flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 bg-[#003366] rounded-full animate-pulse" />
          <span className="font-bold text-[#003366] uppercase tracking-wide">
            {activeCategoryObj ? activeCategoryObj.title : 'Trợ lý ảo Tư vấn Giáo viên - Đa Chuyên đề'}
          </span>
        </div>

        <button
          onClick={onClearMessages}
          className="text-red-700 hover:text-red-900 bg-red-50 hover:bg-red-100 font-semibold px-2.5 py-1 rounded border border-red-200 flex items-center gap-1 transition-all cursor-pointer text-xs"
          title="Xóa làm mới phiên hội thoại"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Làm mới</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 min-h-[380px] bg-[#F4F6F9] relative">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const isSpeaking = activeSpeakingId === msg.id;

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-start' : 'items-end'} max-w-[85%] ${
                isUser ? 'mr-auto' : 'ml-auto'
              }`}
            >
              {/* Message Identity & Timestamp Header */}
              <div
                className={`flex items-center space-x-2 text-[11px] text-slate-500 mb-1 px-1 ${
                  isUser ? 'self-start' : 'self-end'
                }`}
              >
                <span className="font-bold text-slate-700">
                  {isUser ? 'Giáo viên gửi câu hỏi' : 'Hiệu trưởng Hoàng Thị Ngọc Bích'}
                </span>
                <span>•</span>
                <span>
                  {new Date(msg.timestamp).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>

              {/* Geometric Balance Chat Bubble */}
              <div
                className={`p-4 sm:p-5 text-[13pt] leading-relaxed shadow-sm transition-all relative ${
                  isUser
                    ? 'chat-bubble-admin text-[#003366]'
                    : 'chat-bubble-bot text-white'
                }`}
              >
                {/* Bubble Heading */}
                <div
                  className={`font-bold mb-1.5 text-xs uppercase tracking-wide ${
                    isUser ? 'text-[#003366]' : 'text-yellow-300'
                  }`}
                >
                  {isUser ? 'Giáo viên câu hỏi tư vấn:' : 'Hiệu trưởng Hoàng Thị Ngọc Bích (Phát thanh viên VTV):'}
                </div>

                {/* Text Content */}
                <div className={`whitespace-pre-wrap font-times selection:bg-amber-300 selection:text-slate-900 ${
                  isUser ? 'text-slate-800' : 'text-white'
                }`}>
                  {msg.text}
                </div>

                {/* Legal Citations Box */}
                {msg.legalCitations && msg.legalCitations.length > 0 && (
                  <div
                    className={`mt-3.5 pt-2.5 border-t flex flex-wrap gap-1.5 items-center ${
                      isUser ? 'border-[#BDC7D3]' : 'border-white/20'
                    }`}
                  >
                    <span
                      className={`text-[11.5px] font-bold uppercase flex items-center gap-1 ${
                        isUser ? 'text-[#003366]' : 'text-amber-300'
                      }`}
                    >
                      <BookOpen className="w-3 h-3" />
                      Căn cứ pháp lý:
                    </span>
                    {msg.legalCitations.map((cite, idx) => (
                      <span
                        key={idx}
                        className={`text-[11.5px] px-2.5 py-0.5 rounded border font-semibold ${
                          isUser
                            ? 'bg-white text-[#003366] border-[#BDC7D3]'
                            : 'bg-white/15 text-white border-white/30'
                        }`}
                      >
                        {cite}
                      </span>
                    ))}
                  </div>
                )}

                {/* Grounding Web Sources */}
                {msg.groundingSources && msg.groundingSources.length > 0 && (
                  <div
                    className={`mt-2.5 pt-2 border-t flex flex-wrap gap-1.5 items-center ${
                      isUser ? 'border-[#BDC7D3]' : 'border-white/20'
                    }`}
                  >
                    <span className="text-[11px] font-bold text-emerald-300 uppercase flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      Nguồn internet:
                    </span>
                    {msg.groundingSources.slice(0, 3).map((src, idx) => (
                      <a
                        key={idx}
                        href={src.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-950/40 text-emerald-200 border border-emerald-500/40 text-[11px] px-2 py-0.5 rounded font-medium truncate max-w-[220px] transition-colors hover:bg-emerald-900/60"
                      >
                        🔗 {src.title}
                      </a>
                    ))}
                  </div>
                )}

                {/* Message Action Bar */}
                <div
                  className={`mt-3 pt-2.5 flex items-center justify-end gap-2 text-xs border-t ${
                    isUser ? 'border-[#BDC7D3]/80 text-[#003366]' : 'border-white/20 text-white'
                  }`}
                >
                  <button
                    onClick={() => onSpeakMessage(msg.id, msg.text)}
                    className={`px-3 py-1 rounded flex items-center space-x-1.5 font-bold transition-all cursor-pointer text-xs ${
                      isSpeaking
                        ? 'bg-amber-400 text-slate-950 ring-2 ring-white animate-pulse'
                        : isUser
                        ? 'bg-[#CBD5E1] hover:bg-[#BDC7D3] text-[#003366]'
                        : 'bg-white/20 hover:bg-white/30 text-amber-300 border border-white/30'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isSpeaking ? 'Đang đọc...' : 'Nghe giọng Nữ Bắc'}</span>
                  </button>

                  <button
                    onClick={() => handleCopy(msg.id, msg.text)}
                    className={`p-1.5 rounded transition-all cursor-pointer ${
                      isUser
                        ? 'hover:bg-[#CBD5E1] text-[#003366] border border-[#CBD5E1]'
                        : 'hover:bg-white/20 text-white border border-white/30'
                    }`}
                    title="Sao chép toàn bộ nội dung"
                  >
                    {copiedId === msg.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    onClick={() => {
                      audioSpeech.playClickSound();
                      onDeleteMessage(msg.id);
                    }}
                    className={`p-1.5 rounded transition-all cursor-pointer ${
                      isUser
                        ? 'hover:bg-red-100 text-red-600 hover:text-red-700 border border-[#CBD5E1]'
                        : 'hover:bg-red-500/30 text-rose-300 hover:text-rose-200 border border-white/30'
                    }`}
                    title="Xoá tin nhắn này"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center space-x-3 text-xs text-slate-700 italic bg-white p-3.5 rounded-xl max-w-md border border-[#BDC7D3] shadow-sm animate-pulse">
            <div className="w-3 h-3 bg-[#003366] rounded-full animate-ping" />
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
              <span className="font-bold text-[#003366]">
                Hiệu trưởng Hoàng Thị Ngọc Bích đang suy nghĩ và tra cứu dữ liệu sư phạm...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions Section in Geometric Balance Bar */}
      <div className="bg-[#F4F6F9] border-t border-[#BDC7D3] p-3">
        <div className="max-w-4xl mx-auto">
          <div className="text-xs text-slate-700 font-bold mb-1.5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[#003366]">Gợi ý câu hỏi tình huống thực tế ({activeCategoryObj ? activeCategoryObj.shortTitle : '5 Chuyên đề'}):</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {activeCategoryObj?.suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onSelectSuggestion(q)}
                className="flex-shrink-0 bg-white hover:bg-[#E1E8F0] text-[#003366] text-xs px-3 py-1 rounded border border-[#CBD5E1] hover:border-[#003366] transition-all shadow-2xs font-times cursor-pointer font-medium"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
