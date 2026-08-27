import { VoiceSettings } from '../types';

function base64ToInt16Array(base64: string): Int16Array {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer);
}

function base64ToBlob(base64: string, mimeType = 'audio/mp3'): Blob {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

function pcmToWav(pcm16Array: Int16Array, sampleRate = 24000): Blob {
  const numChannels = 1;
  const byteRate = sampleRate * numChannels * 2;
  const blockAlign = numChannels * 2;
  const buffer = new ArrayBuffer(44 + pcm16Array.length * 2);
  const view = new DataView(buffer);

  function writeString(v: DataView, offset: number, str: string) {
    for (let i = 0; i < str.length; i++) {
      v.setUint8(offset + i, str.charCodeAt(i));
    }
  }

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + pcm16Array.length * 2, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // bits per sample
  writeString(view, 36, 'data');
  view.setUint32(40, pcm16Array.length * 2, true);

  let offset = 44;
  for (let i = 0; i < pcm16Array.length; i++, offset += 2) {
    view.setInt16(offset, pcm16Array[i], true);
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

export class AudioSpeechController {
  private synth: SpeechSynthesis | null = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  private audioCtx: AudioContext | null = null;
  private currentAudio: HTMLAudioElement | null = null;
  private isCanceled = false;

  public getAudioContext(): AudioContext | null {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public playClickSound(): void {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.05);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) {
      // Ignored
    }
  }

  public playCelebrationChime(): void {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const chords = [523.25, 659.25, 783.99, 987.77, 1046.50];
      chords.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.001, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.15, now + idx * 0.07 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.85);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.9);
      });
    } catch (e) {
      // Ignored
    }
  }

  public preprocessVietnameseText(rawText: string): string {
    if (!rawText) return '';
    let text = rawText;

    // Remove URLs, markdown code blocks, HTML tags, emojis
    text = text.replace(/https?:\/\/\S+/gi, '');
    text = text.replace(/<[^>]*>/g, ' ');
    text = text.replace(/```[\s\S]*?```/g, ' ');
    text = text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F018}-\u{1F270}]/gu, ' ');

    // Standardize bullet points for broadcast delivery
    text = text.replace(/(?:^|\n)\s*1[\.\)]\s*/g, '\nMột là, ');
    text = text.replace(/(?:^|\n)\s*2[\.\)]\s*/g, '\nHai là, ');
    text = text.replace(/(?:^|\n)\s*3[\.\)]\s*/g, '\nBa là, ');
    text = text.replace(/(?:^|\n)\s*4[\.\)]\s*/g, '\nBốn là, ');
    text = text.replace(/(?:^|\n)\s*5[\.\)]\s*/g, '\nNăm là, ');
    text = text.replace(/(?:^|\n)\s*[\-\*\•]\s*/g, '\nTiếp theo, ');

    // Normalize legal references into natural spoken Vietnamese
    const legalPronunciations: [RegExp, string][] = [
      [/\b30\/2020\/NĐ-CP\b/gi, 'Nghị định số ba mươi năm hai nghìn hai mươi của Chính phủ'],
      [/\b27\/2020\/TT-BGDĐT\b/gi, 'Thông tư số hai mươi bảy năm hai nghìn hai mươi của Bộ Giáo dục và Đào tạo'],
      [/\b15\/2026\/TT-BGDĐT\b/gi, 'Thông tư số mười lăm năm hai nghìn hai mươi sáu của Bộ Giáo dục và Đào tạo'],
      [/\b18\/2026\/TT-BGDĐT\b/gi, 'Thông tư số mười tám năm hai nghìn hai mươi sáu của Bộ Giáo dục và Đào tạo'],
      [/\b2422\/QĐ-BGDĐT\b/gi, 'Quyết định số hai nghìn bốn trăm hai mươi hai của Bộ Giáo dục và Đào tạo'],
      [/\b51\/2026\/QĐ-UBND\b/gi, 'Quyết định số năm mươi mốt năm hai nghìn hai mươi sáu của Ủy ban nhân dân tỉnh Bắc Ninh'],
      [/\b12\/CT-UBND\b/gi, 'Chỉ thị số mười hai của Ủy ban nhân dân tỉnh Bắc Ninh'],
      [/\bGDPT\s*2018\b/gi, 'Chương trình Giáo dục phổ thông hai nghìn mười tám']
    ];

    for (const [regex, rep] of legalPronunciations) {
      text = text.replace(regex, rep);
    }

    // Expand common education abbreviations to full natural spoken words
    const acronyms: [RegExp, string][] = [
      [/\bNĐ-CP\b/g, 'Nghị định Chính phủ'],
      [/\bTT-BGDĐT\b/g, 'Thông tư Bộ Giáo dục và Đào tạo'],
      [/\bQĐ-UBND\b/g, 'Quyết định Ủy ban nhân dân'],
      [/\bCT-UBND\b/g, 'Chỉ thị Ủy ban nhân dân'],
      [/\bBGDĐT\b/g, 'Bộ Giáo dục và Đào tạo'],
      [/\bSGDĐT\b/g, 'Sở Giáo dục và Đào tạo'],
      [/\bPGDĐT\b/g, 'Phòng Giáo dục và Đào tạo'],
      [/\bUBND\b/g, 'Ủy ban nhân dân'],
      [/\bHĐND\b/g, 'Hội đồng nhân dân'],
      [/\bGDPT\b/gi, 'Giáo dục phổ thông'],
      [/\bBGH\b/g, 'Ban Giám hiệu'],
      [/\bHT\b/g, 'Hiệu trưởng'],
      [/\bPHT\b/g, 'Phó Hiệu trưởng'],
      [/\bHP\b/g, 'Phó Hiệu trưởng'],
      [/\bGV\b/g, 'giáo viên'],
      [/\bHS\b/g, 'học sinh'],
      [/\bPHHS\b/g, 'phụ huynh học sinh'],
      [/\bPH\b/g, 'phụ huynh'],
      [/\bCMHS\b/g, 'cha mẹ học sinh'],
      [/\bđ\/c\b/gi, 'đồng chí'],
      [/\bđc\b/gi, 'đồng chí'],
      [/\bSTEM\b/gi, 'giáo dục ét-tem'],
      [/\bSTEAM\b/gi, 'giáo dục ét-tim'],
      [/\bAI\b/g, 'Trí tuệ nhân tạo'],
      [/\bCNTT\b/gi, 'công nghệ thông tin'],
      [/\bCSVC\b/gi, 'cơ sở vật chất'],
      [/\bSHCM\b/gi, 'sinh hoạt chuyên môn'],
      [/\bNCBH\b/gi, 'nghiên cứu bài học'],
      [/\bKTTX\b/gi, 'kiểm tra thường xuyên'],
      [/\bKTĐK\b/gi, 'kiểm tra định kỳ'],
      [/\bTKB\b/gi, 'thời khóa biểu'],
      [/\bv\/v\b/gi, 'về việc'],
      [/\bv\.v\.\.\./gi, 'vân vân'],
      [/\bv\.v\b/gi, 'vân vân'],
      [/\bk\/g\b/gi, 'kính gửi'],
      [/\bTP\.\b/g, 'Thành phố '],
      [/\bTX\.\b/g, 'Thị xã '],
    ];

    for (const [regex, rep] of acronyms) {
      text = text.replace(regex, rep);
    }

    text = text.replace(/%/g, ' phần trăm ');
    text = text.replace(/\+/g, ' cộng ');
    text = text.replace(/&/g, ' và ');
    text = text.replace(/[*#_~[\]()]/g, ' ');
    text = text.replace(/\s+/g, ' ').trim();

    return text;
  }

  public async speak(
    text: string,
    settings: VoiceSettings,
    callbacks?: { onStart?: () => void; onEnd?: () => void; onError?: (err: any) => void }
  ): Promise<void> {
    this.stop();
    this.isCanceled = false;

    const cleanedText = this.preprocessVietnameseText(text);
    if (!cleanedText) {
      callbacks?.onEnd?.();
      return;
    }

    // High-Definition Google Studio Voice Engine via server
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanedText,
          voiceName: settings.voiceName || 'Aoede',
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.audioBase64) {
          let audioBlob: Blob;
          if (data.format === 'mp3' || data.mimeType === 'audio/mp3') {
            audioBlob = base64ToBlob(data.audioBase64, 'audio/mp3');
          } else {
            const pcm16 = base64ToInt16Array(data.audioBase64);
            audioBlob = pcmToWav(pcm16, data.sampleRate || 24000);
          }

          const audioUrl = URL.createObjectURL(audioBlob);
          const audio = new Audio(audioUrl);
          audio.volume = Math.min(1.0, Math.max(0.0, settings.volume || 1.0));
          audio.playbackRate = settings.rate || 1.0;
          this.currentAudio = audio;

          callbacks?.onStart?.();

          audio.onended = () => {
            this.currentAudio = null;
            URL.revokeObjectURL(audioUrl);
            if (!this.isCanceled) callbacks?.onEnd?.();
          };

          audio.onerror = () => {
            this.currentAudio = null;
            URL.revokeObjectURL(audioUrl);
            this.speakWithLocalSynth(cleanedText, settings, callbacks);
          };

          await audio.play();
          return;
        }
      }
    } catch (e) {
      // Fallback to local browser speech synthesis
    }

    this.speakWithLocalSynth(cleanedText, settings, callbacks);
  }

  private speakWithLocalSynth(
    text: string,
    settings: VoiceSettings,
    callbacks?: { onStart?: () => void; onEnd?: () => void; onError?: (err: any) => void }
  ): void {
    if (!this.synth) {
      callbacks?.onEnd?.();
      return;
    }

    try {
      if (this.synth.paused) {
        this.synth.resume();
      }
    } catch (e) {}

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = settings.rate || 0.97;
    utterance.pitch = settings.pitch || 1.06;
    utterance.volume = settings.volume || 1.0;

    const voices = this.synth.getVoices();
    const viFemale = voices.find(
      (v) =>
        (v.lang.startsWith('vi') || v.lang.includes('VN') || v.name.toLowerCase().includes('vietnam')) &&
        !v.name.toLowerCase().includes('male') &&
        !v.name.toLowerCase().includes('nam')
    );
    if (viFemale) utterance.voice = viFemale;

    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = (e) => callbacks?.onError?.(e);

    this.synth.speak(utterance);
  }

  public stop(): void {
    this.isCanceled = true;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (e) {}
      this.currentAudio = null;
    }
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const audioSpeech = new AudioSpeechController();
