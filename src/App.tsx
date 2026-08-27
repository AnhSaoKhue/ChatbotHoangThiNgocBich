import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, VoiceSettings } from './types';
import { PRINCIPAL_INFO, ADVISORY_CATEGORIES } from './data/advisoryData';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { ChatBox } from './components/ChatBox';
import { VoiceInputBar } from './components/VoiceInputBar';
import { BackupDashboardModal } from './components/BackupDashboardModal';
import { LegalDocsModal } from './components/LegalDocsModal';
import { VoiceSettingsModal } from './components/VoiceSettingsModal';
import { AppsScriptExportModal } from './components/AppsScriptExportModal';
import { audioSpeech } from './utils/audioSpeech';
import { triggerCelebration } from './utils/confettiAndFlowers';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('hoang_thi_ngoc_bich_chat');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: 'msg_welcome',
        sender: 'assistant',
        text: `Kính chào quý thầy cô! Tôi là **${PRINCIPAL_INFO.name}** – Hiệu trưởng Trường Tiểu học Tân Dĩnh.\n\nVới hơn 30 năm kinh nghiệm công tác quản lý và giảng dạy cấp Tiểu học, tôi luôn sẵn sàng lắng nghe, thấu cảm và tư vấn giải quyết mọi vấn đề cùng quý thầy cô:\n\n1. 💖 **Tư vấn Tâm lý & Giải tỏa Áp lực**: Vượt qua stress sổ sách, kiệt sức nghề nghiệp (burnout), cân bằng gia đình - giảng dạy.\n2. 🎓 **Phương pháp Dạy học GDPT 2018 & AI**: Thiết kế bài học STEM/STEAM, tích hợp giáo dục AI (QĐ 2422/QĐ-BGDĐT), mô hình 4C & Kể chuyện.\n3. 📋 **Kiểm tra & Đánh giá Học sinh**: Đánh giá vì sự tiến bộ theo đúng Thông tư 27/2020/TT-BGDĐT, khống chế bệnh thành tích (Chỉ thị 12/CT-UBND).\n4. 👨‍👩‍👧‍👦 **Ứng xử với Cha mẹ Học sinh**: Giao tiếp thấu cảm, nguyên tắc "Khen công khai, góp ý riêng", khung giờ 07h-19h, quy trình 5 bước thu chi QĐ 51/2026/QĐ-UBND.\n5. 🤝 **Tháo gỡ Mâu thuẫn Đồng nghiệp**: Xây dựng khối đoàn kết theo Điều lệ (TT 15/2026/TT-BGDĐT), sinh hoạt chuyên môn nghiên cứu bài học.\n\nThầy cô có thể **nhập câu hỏi bất kỳ** hoặc **nhấp biểu tượng Micro** để nói trực tiếp, hệ thống sẽ tự động gửi câu hỏi khi ngưng nói!`,
        timestamp: new Date().toISOString(),
        legalCitations: [
          'Thông tư 27/2020/TT-BGDĐT',
          'Quyết định 51/2026/QĐ-UBND tỉnh Bắc Ninh',
          'Quyết định 2422/QĐ-BGDĐT (Giáo dục AI)',
          'Thông tư 15/2026/TT-BGDĐT',
        ],
      },
    ];
  });

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);

  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>(() => {
    try {
      const saved = localStorage.getItem('voice_settings');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      rate: 1.0,
      pitch: 1.05,
      volume: 1.0,
      autoSpeak: false,
      voiceName: 'Aoede',
    };
  });

  // Modals state
  const [isDocsOpen, setIsDocsOpen] = useState<boolean>(false);
  const [isBackupOpen, setIsBackupOpen] = useState<boolean>(false);
  const [isVoiceSettingsOpen, setIsVoiceSettingsOpen] = useState<boolean>(false);
  const [isAppsScriptOpen, setIsAppsScriptOpen] = useState<boolean>(false);

  // Notifications
  const [toast, setToast] = useState<{ message: string; type: 'info' | 'success' | 'error' } | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
  } | null>(null);

  const isProcessingRef = useRef<boolean>(false);

  const showToast = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Prewarm audio context on user interaction
  useEffect(() => {
    const handleFirstTouch = () => {
      audioSpeech.getAudioContext();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
      }
      window.removeEventListener('click', handleFirstTouch);
      window.removeEventListener('touchstart', handleFirstTouch);
    };
    window.addEventListener('click', handleFirstTouch);
    window.addEventListener('touchstart', handleFirstTouch);
    return () => {
      window.removeEventListener('click', handleFirstTouch);
      window.removeEventListener('touchstart', handleFirstTouch);
    };
  }, []);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('hoang_thi_ngoc_bich_chat', JSON.stringify(messages));
    } catch (e) {}
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('voice_settings', JSON.stringify(voiceSettings));
    } catch (e) {}
  }, [voiceSettings]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isProcessingRef.current) return;
    isProcessingRef.current = true;

    audioSpeech.playClickSound();
    setInputText('');

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toISOString(),
      category: activeCategory,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    let replyText = '';
    let citations: string[] = [];
    let sources: { title: string; uri: string }[] = [];

    try {
      // Send to server-side Gemini API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-6),
          category: activeCategory,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        replyText = data.reply;
        citations = data.legalCitations || [];
        sources = data.groundingSources || [];
      } else {
        throw new Error('Server response error');
      }
    } catch (err) {
      console.warn('API call error, using smart contextual fallback engine:', err);
      // Fallback local pedagogical reasoning
      const lower = query.toLowerCase();
      if (lower.includes('chào') || lower.includes('khoẻ') || lower.includes('khỏe') || lower.includes('bạn là ai') || lower.includes('xin chào') || lower.includes('hello') || lower.includes('hi')) {
        replyText = `Rất vui được kết nối cùng bạn! Tôi tràn đầy năng lượng tích cực và luôn sẵn sàng đồng hành, chia sẻ giải pháp chuyên môn, tâm lý học đường và công nghệ giáo dục cùng bạn.`;
        citations = [];
      } else if (lower.includes('áp lực') || lower.includes('stress') || lower.includes('sổ sách') || lower.includes('kiệt sức') || lower.includes('burnout')) {
        replyText = `Giải pháp tâm lý và hành động giúp giải tỏa áp lực sư phạm ngay hôm nay:
1. Giải tỏa cảm xúc tức thì: Thực hành hít thở sâu 4-7-8 và đặt ranh giới tâm lý rõ ràng giữa giờ giảng dạy và không gian nghỉ ngơi cá nhân.
2. Tối ưu hóa hồ sơ sổ sách bằng công nghệ: Chuyển toàn bộ kế hoạch bài dạy, minh chứng lên Google Drive/Classroom, dùng mẫu số hóa dùng chung để giảm 50% thời gian giấy tờ.
3. Phân quyền và hỗ trợ đồng nghiệp: Áp dụng mô hình "1 kèm 1" theo Điều lệ Trường Tiểu học (Thông tư 15/2026/TT-BGDĐT) để chia sẻ khối lượng công việc.`;
        citations = ['Thông tư 15/2026/TT-BGDĐT'];
      } else if (lower.includes('stem') || lower.includes('steam') || lower.includes('ai') || lower.includes('2422') || lower.includes('phương pháp') || lower.includes('công nghệ')) {
        replyText = `Chiến lược đổi mới phương pháp giảng dạy tích hợp AI & STEM thực chiến:
1. Ứng dụng Quyết định 2422/QĐ-BGDĐT: Đưa AI vào tiết học theo hướng trải nghiệm tương tác, giáo dục đạo đức số và kỹ năng an toàn trên không gian mạng.
2. Thiết kế bài giảng theo mô hình 4C (Bối cảnh - Thử thách - Khái niệm - Kết luận): Giúp học sinh tiểu học chủ động giải quyết vấn đề từ các tình huống thực tế gần gũi.
3. Tận dụng công cụ AI trợ giảng: Dùng AI tạo ngân hàng câu hỏi phân hóa theo 3 mức độ và tạo học liệu trực quan nhanh chóng.`;
        citations = ['Quyết định 2422/QĐ-BGDĐT (Giáo dục AI)', 'Thông tư 18/2026/TT-BGDĐT (Khung năng lực số)'];
      } else if (lower.includes('thông tư 27') || lower.includes('đánh giá') || lower.includes('nhận xét') || lower.includes('thành tích') || lower.includes('kiểm tra')) {
        replyText = `Phương pháp đánh giá học sinh chuẩn mực theo tâm lý học giáo dục:
1. Đánh giá thường xuyên theo Thông tư 27/2020/TT-BGDĐT: Nhận xét bằng lời mang tính khích lệ, chỉ rõ điểm mạnh và hướng dẫn cụ thể bước cần cải thiện thay vì chỉ chấm điểm.
2. Thực hiện nghiêm Chỉ thị 12/CT-UBND tỉnh Bắc Ninh: Kiên quyết chống bệnh thành tích, tuyệt đối không giao chỉ tiêu điểm số tạo áp lực tâm lý cho học sinh và giáo viên.
3. Đề kiểm tra định kỳ: Thiết kế đúng ma trận 3 mức độ (Nhận biết - Kết nối - Vận dụng), đánh giá đúng năng lực thực tế.`;
        citations = ['Thông tư 27/2020/TT-BGDĐT', 'Chỉ thị 12/CT-UBND'];
      } else if (lower.includes('phụ huynh') || lower.includes('zalo') || lower.includes('thu chi') || lower.includes('51/2026')) {
        replyText = `Nghệ thuật ứng xử sư phạm với phụ huynh và minh bạch tài chính học đường:
1. Nguyên tắc tâm lý học tiếp cận: "Khen ngợi công khai trên nhóm lớp, góp ý và trao đổi riêng tư trực tiếp hoặc gọi điện".
2. Thiết lập ranh giới giao tiếp: Thống nhất khung giờ liên lạc từ 07h00 - 19h00 để đảm bảo tính chuyên nghiệp.
3. Quản lý thu chi dịch vụ giáo dục: Thực hiện đúng quy trình 5 bước công khai, dân chủ, tự nguyện theo Quyết định 51/2026/QĐ-UBND tỉnh Bắc Ninh.`;
        citations = ['Quyết định 51/2026/QĐ-UBND tỉnh Bắc Ninh'];
      } else {
        replyText = `Tôi đã tiếp nhận vấn đề của bạn. Để tư vấn giải pháp tâm lý và hành động chính xác nhất theo từng bối cảnh cụ thể:
- Bạn đang cần giải quyết khúc mắc về: (1) Phương pháp giảng dạy/công nghệ, (2) Tâm lý ứng xử học đường, hay (3) Quy định quản trị chuyên môn?
- Hãy chia sẻ thêm 1–2 chi tiết cụ thể để tôi đưa ra giải pháp trực diện ngay nhé!`;
        citations = [];
      }
    } finally {
      const assistantMsg: ChatMessage = {
        id: `ast_${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toISOString(),
        legalCitations: citations.length ? citations : undefined,
        groundingSources: sources.length ? sources : undefined,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsLoading(false);
      isProcessingRef.current = false;

      // Joyful celebratory effects
      triggerCelebration();

      // Auto speech playback if enabled
      if (voiceSettings.autoSpeak) {
        audioSpeech.speak(assistantMsg.text, voiceSettings, {
          onStart: () => setActiveSpeakingId(assistantMsg.id),
          onEnd: () => setActiveSpeakingId(null),
          onError: () => setActiveSpeakingId(null),
        });
      }
    }
  };

  const handleSpeakMessage = (msgId: string, text: string) => {
    if (activeSpeakingId === msgId) {
      audioSpeech.stop();
      setActiveSpeakingId(null);
    } else {
      setActiveSpeakingId(msgId);
      audioSpeech.speak(text, voiceSettings, {
        onStart: () => setActiveSpeakingId(msgId),
        onEnd: () => setActiveSpeakingId(null),
        onError: () => setActiveSpeakingId(null),
      });
    }
  };

  const handleDeleteMessage = (id: string) => {
    if (activeSpeakingId === id) {
      audioSpeech.stop();
      setActiveSpeakingId(null);
    }
    setMessages((prev) => prev.filter((m) => m.id !== id));
    showToast('Đã xóa tin nhắn thành công!', 'info');
  };

  const handleClearMessages = () => {
    audioSpeech.playClickSound();
    setConfirmDialog({
      title: 'Làm mới phiên tư vấn',
      message: 'Thầy cô có chắc chắn muốn xóa toàn bộ lịch sử trò chuyện hiện tại trên màn hình không?',
      onConfirm: () => {
        audioSpeech.stop();
        setActiveSpeakingId(null);
        setMessages([
          {
            id: 'msg_welcome',
            sender: 'assistant',
            text: `Chào mừng thầy cô quay trở lại! Tôi là **${PRINCIPAL_INFO.name}** – Hiệu trưởng Trường Tiểu học Tân Dĩnh. Thầy cô đang cần tôi tư vấn về nội dung nào hôm nay?`,
            timestamp: new Date().toISOString(),
          },
        ]);
        showToast('Đã làm mới phiên tư vấn thành công!', 'success');
      },
    });
  };

  const currentCategoryObj = ADVISORY_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-slate-900 font-times selection:bg-amber-200 selection:text-[#003366]">
      {/* Header with Avatar, Marquee Ticker & Action Buttons */}
      <Header
        onOpenDocs={() => setIsDocsOpen(true)}
        onOpenBackup={() => setIsBackupOpen(true)}
        onOpenVoiceSettings={() => setIsVoiceSettingsOpen(true)}
        onOpenAppsScript={() => setIsAppsScriptOpen(true)}
      />

      {/* 5 Advisory Category Navigation Bar */}
      <CategoryNav
        activeCategory={activeCategory}
        onSelectCategory={(id) => setActiveCategory(id)}
      />

      {/* Main Advisory Chat Container in Geometric Balance Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto flex flex-col bg-white shadow-md border-x border-[#CBD5E1]">
        <ChatBox
          messages={messages}
          isLoading={isLoading}
          activeCategoryObj={currentCategoryObj}
          activeSpeakingId={activeSpeakingId}
          onSpeakMessage={handleSpeakMessage}
          onSelectSuggestion={(q) => handleSendMessage(q)}
          onClearMessages={handleClearMessages}
          onDeleteMessage={handleDeleteMessage}
          onCopySuccess={(msg) => showToast(msg, 'success')}
        />

        {/* Microphone and Multimodal Voice Input Controls */}
        <VoiceInputBar
          inputText={inputText}
          setInputText={setInputText}
          isLoading={isLoading}
          onSendMessage={handleSendMessage}
          onToast={showToast}
        />
      </main>

      {/* Modals */}
      <BackupDashboardModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        messages={messages}
        onToast={showToast}
      />

      <LegalDocsModal
        isOpen={isDocsOpen}
        onClose={() => setIsDocsOpen(false)}
        onToast={showToast}
      />

      <VoiceSettingsModal
        isOpen={isVoiceSettingsOpen}
        onClose={() => setIsVoiceSettingsOpen(false)}
        voiceSettings={voiceSettings}
        setVoiceSettings={setVoiceSettings}
        onToast={showToast}
      />

      <AppsScriptExportModal
        isOpen={isAppsScriptOpen}
        onClose={() => setIsAppsScriptOpen(false)}
        onToast={showToast}
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl shadow-2xl text-xs font-bold font-times border flex items-center space-x-2.5 transition-all animate-bounce ${
            toast.type === 'success'
              ? 'bg-[#003366] text-emerald-300 border-emerald-400'
              : toast.type === 'error'
              ? 'bg-red-950 text-red-200 border-red-500'
              : 'administrative-blue text-amber-300 border-amber-400'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          ) : toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-red-400" />
          ) : (
            <Info className="w-4 h-4 text-amber-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Confirmation Dialog */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs font-times">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl border border-[#CBD5E1] space-y-4 text-slate-900">
            <h3 className="font-bold text-base text-[#003366] uppercase tracking-wide">
              {confirmDialog.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {confirmDialog.message}
            </p>
            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  audioSpeech.playClickSound();
                  setConfirmDialog(null);
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-lg transition-all cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                onClick={() => {
                  audioSpeech.playClickSound();
                  confirmDialog.onConfirm();
                  setConfirmDialog(null);
                }}
                className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2 rounded-lg transition-all shadow-md cursor-pointer"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
