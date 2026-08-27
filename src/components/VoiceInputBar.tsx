import React, { useRef, useEffect, useState } from 'react';
import { Mic, MicOff, Send, Radio } from 'lucide-react';
import { audioSpeech } from '../utils/audioSpeech';

interface VoiceInputBarProps {
  inputText: string;
  setInputText: (text: string) => void;
  isLoading: boolean;
  onSendMessage: (textToSend?: string) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const VoiceInputBar: React.FC<VoiceInputBarProps> = ({
  inputText,
  setInputText,
  isLoading,
  onSendMessage,
  onToast,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const speechRecognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<any>(null);
  const latestTranscriptRef = useRef<string>('');
  const silenceTimerRef = useRef<any>(null);
  const isSubmittingRecordingRef = useRef<boolean>(false);

  useEffect(() => {
    if (isRecording) {
      setRecordingSeconds(0);
      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    }
    return () => {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    };
  }, [isRecording]);

  const toggleRecording = () => {
    audioSpeech.playClickSound();
    if (isRecording) {
      finishAndSendRecording();
      return;
    }
    startRecording();
  };

  const startRecording = async () => {
    audioSpeech.getAudioContext();
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    latestTranscriptRef.current = '';
    isSubmittingRecordingRef.current = false;

    let speechStarted = false;
    let mediaStarted = false;

    // 1. Web Speech Recognition
    if (SpeechRecognitionClass) {
      try {
        const recognition = new SpeechRecognitionClass();
        recognition.lang = 'vi-VN';
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = (event: any) => {
          const transcript = Array.from(event.results)
            .map((res: any) => res[0].transcript)
            .join('');
          setInputText(transcript);
          latestTranscriptRef.current = transcript;

          if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = setTimeout(() => {
            if (latestTranscriptRef.current.trim() && !isSubmittingRecordingRef.current) {
              finishAndSendRecording();
            }
          }, 2000);
        };

        recognition.onerror = (err: any) => {
          console.warn('SpeechRecognition status:', err);
          if (err.error === 'not-allowed') {
            setIsRecording(false);
            onToast('Vui lòng cấp quyền Microphone trên trình duyệt để sử dụng tính năng thoại.', 'error');
          }
        };

        recognition.onend = () => {
          if (!isSubmittingRecordingRef.current && latestTranscriptRef.current.trim()) {
            finishAndSendRecording();
          } else if (!mediaStarted) {
            setIsRecording(false);
          }
        };

        speechRecognitionRef.current = recognition;
        recognition.start();
        speechStarted = true;
      } catch (e) {
        console.warn('SpeechRecognition initialization skipped:', e);
      }
    }

    // 2. MediaRecorder stream
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        const mediaRecorder = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          stream.getTracks().forEach((track) => track.stop());
        };

        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.start(100);
        mediaStarted = true;
      } catch (err) {
        if (!speechStarted) {
          setIsRecording(false);
          onToast('Không thể kích hoạt Micro. Vui lòng kiểm tra quyền truy cập Microphone.', 'error');
          return;
        }
      }
    }

    if (speechStarted || mediaStarted) {
      setIsRecording(true);
      onToast('🎙️ Micro đang thu âm! Hệ thống sẽ tự động gửi câu hỏi khi thầy cô dừng nói.', 'info');
    } else {
      setIsRecording(false);
      onToast('Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói tự động.', 'error');
    }
  };

  const finishAndSendRecording = () => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (isSubmittingRecordingRef.current) return;
    isSubmittingRecordingRef.current = true;

    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.onend = null;
        speechRecognitionRef.current.stop();
      } catch (e) {}
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {}
    }

    setIsRecording(false);

    const textToSend = latestTranscriptRef.current.trim() || inputText.trim();
    latestTranscriptRef.current = '';
    setInputText('');

    if (textToSend) {
      onSendMessage(textToSend);
    }
  };

  return (
    <footer className="bg-[#F4F6F9] border-t border-[#BDC7D3] p-3 sm:p-4 shadow-md font-times">
      <div className="max-w-4xl mx-auto flex flex-col gap-2.5">
        {/* Active Recording Waveform Indicator */}
        {isRecording && (
          <div className="administrative-blue text-white text-xs px-4 py-2 rounded-xl border border-red-400 flex items-center justify-between shadow-md animate-pulse">
            <div className="flex items-center space-x-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
              </span>
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-amber-400 animate-spin" />
                <span className="font-bold text-amber-300 text-xs">
                  Đang thu âm trực tiếp ({recordingSeconds}s)... Tự động gửi khi ngưng nói
                </span>
              </div>
            </div>

            <button
              onClick={finishAndSendRecording}
              className="bg-red-600 hover:bg-red-500 text-white text-xs px-3 py-1 rounded font-bold shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-1"
            >
              <span>Gửi ngay</span>
              <Send className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Geometric Balance Input Bar */}
        <div className="flex items-center gap-3">
          {/* Round Administrative Blue Microphone Button */}
          <button
            onClick={toggleRecording}
            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full flex-shrink-0 flex items-center justify-center text-white shadow-lg active:scale-95 transition-all cursor-pointer ${
              isRecording
                ? 'bg-red-600 ring-4 ring-red-300 animate-pulse'
                : 'administrative-blue hover:bg-[#002244] border-2 border-white'
            }`}
            title={
              isRecording
                ? 'Bấm để hoàn tất và gửi câu hỏi'
                : 'Bấm để nói trực tiếp qua Micro (Tự động nhận diện và gửi)'
            }
          >
            {isRecording ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
          </button>

          {/* Text Input Area with Rounded Pill Style */}
          <div className="flex-1 relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (inputText.trim() && !isLoading) {
                    onSendMessage();
                  }
                }
              }}
              placeholder="Nhập câu hỏi hoặc nhấp mic để thu âm trực tiếp (tâm lý, GDPT 2018, TT 27, phụ huynh, đồng nghiệp...)"
              rows={1}
              disabled={isLoading}
              className="w-full py-3 px-4 pr-12 text-[13.5px] font-times border border-[#BDC7D3] rounded-full focus:outline-none focus:ring-2 focus:ring-[#003366] resize-none bg-white text-slate-900 shadow-inner placeholder:text-slate-400"
            />

            {/* Inset Send Button */}
            <button
              onClick={() => onSendMessage()}
              disabled={isLoading || !inputText.trim()}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-all flex items-center justify-center cursor-pointer ${
                !inputText.trim() || isLoading
                  ? 'text-slate-300 cursor-not-allowed'
                  : 'text-[#003366] hover:bg-slate-100 hover:scale-110 active:scale-95'
              }`}
              title="Gửi câu hỏi"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Reaction Companion Buttons */}
          <div className="hidden sm:flex gap-1.5 flex-shrink-0">
            <button
              onClick={() => onToast('Hiệu trưởng Hoàng Thị Ngọc Bích gửi lời tri ân sâu sắc tới quý thầy cô! ❤️', 'success')}
              className="w-10 h-10 bg-white border border-[#BDC7D3] rounded-lg flex items-center justify-center text-red-500 shadow-xs hover:bg-red-50 active:scale-95 transition-transform cursor-pointer"
              title="Gửi lời tri ân"
            >
              ❤️
            </button>
            <button
              onClick={() => onToast('Hệ thống đang tự động lưu trữ và đồng bộ hóa lịch sử tư vấn. 💾', 'info')}
              className="w-10 h-10 bg-white border border-[#BDC7D3] rounded-lg flex items-center justify-center text-[#003366] shadow-xs hover:bg-blue-50 active:scale-95 transition-transform cursor-pointer"
              title="Trạng thái lưu trữ"
            >
              💾
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
