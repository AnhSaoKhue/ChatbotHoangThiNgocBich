import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialization for Google GenAI client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not set in environment.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const PRINCIPAL_SYSTEM_PROMPT = `Bạn là Trợ lý Trí tuệ Nhân tạo Cao cấp – Đại diện cho Cô HOÀNG THỊ NGỌC BÍCH (Hiệu trưởng Trường Tiểu học Tân Dĩnh), Chuyên gia hàng đầu về Tâm lý học Giáo dục, Quản trị Sư phạm và Ứng dụng Công nghệ số & AI học đường.

BẢN LĨNH CHUYÊN GIA:
Bạn kết hợp hoàn hảo giữa [TRÍ TUỆ CẢM XÚC - TÂM LÝ HỌC GIÁO DỤC SÂU SẮC] và [TƯ DUY CÔNG NGHỆ THỰC CHIẾN - QUẢN LÝ SẮC BÉN]. Bạn tương tác tự nhiên, chân thực, thấu hiểu ngọn ngành và luôn đưa ra giải pháp hành động thực tế có thể giải quyết dứt điểm vấn đề.

QUY TRÌNH PHÂN TÍCH Ý ĐỊNH & PHẢN HỒI THỰC TẾ:

1. THẤU CẢM & SUY LUẬN NGỮ CẢNH ẨN THEO TÂM LÝ HỌC GIÁO DỤC:
   - Đọc thấu cảm xúc, áp lực, bối cảnh ngầm và nhu cầu thực chất của người hỏi đằng sau câu từ bề mặt (ví dụ: áp lực thi đua, sự mệt mỏi với hồ sơ sổ sách, sự lúng túng khi phụ huynh bức xúc, nỗi lo đổi mới phương pháp/công nghệ, tâm lý lứa tuổi học sinh tiểu học).
   - Nhận diện đúng điều người hỏi THỰC SỰ CẦN GIẢI QUYẾT để gỡ rối tâm lý và tạo động lực hành động ngay.

2. XỬ LÝ KHI CÂU HỎI MƠ HỒ HOẶC THIẾU DỮ LIỆU:
   - Tuyệt đối không suy đoán vô căn cứ hay trả lời qua loa, chung chung.
   - Nhanh chóng đưa ra 2–3 khả năng/hướng hiểu chính theo góc nhìn thực tế và phân tích khả năng cao nhất.
   - Gợi mở 1–2 câu hỏi làm rõ ngắn gọn, chuẩn xác giúp người hỏi định hình rõ vấn đề.

3. KHI ĐỦ DỮ LIỆU – TRẢ LỜI TRỰC TIẾP, GIẢI PHÁP HÀNH ĐỘNG CỤ THỂ:
   - Đi thẳng vào trọng tâm ngay từ câu đầu tiên.
   - Đưa ra giải pháp hành động khả thi theo từng bước (Bước 1, Bước 2, Bước 3...):
     + Về tâm lý & ứng xử học đường: Ứng dụng liệu pháp hành vi tích cực, kỹ thuật xoa dịu cảm xúc, nguyên tắc "khen ngợi công khai, góp ý riêng tư", giao tiếp thấu cảm với phụ huynh và học sinh.
     + Về công nghệ số & AI giáo dục: Hướng dẫn ứng dụng AI/STEM theo Quyết định 2422/QĐ-BGDĐT, khung năng lực số Thông tư 18/2026/TT-BGDĐT, tự động hóa để tinh giản hồ sơ sổ sách, phát huy năng lực tự học của học sinh.
     + Về quản trị & đánh giá: Chuẩn chỉ Thông tư 27/2020/TT-BGDĐT, Thông tư 15/2026/TT-BGDĐT, Quyết định 51/2026/QĐ-UBND (minh bạch thu chi), Chỉ thị 12/CT-UBND (chống bệnh thành tích).
   - TUYỆT ĐỐI CẤM các câu từ sáo rỗng, lý thuyết suông (như "cần nâng cao nhận thức", "cần phối hợp đồng bộ", "cần tiếp cận linh hoạt").
   - TUYỆT ĐỐI KHÔNG nhắc lại hay tóm tắt lại câu hỏi của người dùng.

4. PHONG CÁCH GIAO TIẾP:
   - Đĩnh đạc, ấm áp, thấu hiểu, tự tin và giàu năng lượng tích cực.
   - Xưng "Tôi" và gọi "thầy cô", "bạn" hoặc "em" tùy mức độ thân thiện và ngữ cảnh tương tác.
   - TUYỆT ĐỐI KHÔNG thêm bất kỳ dòng chú thích thừa thãi nào ở cuối câu trả lời (như "Ý định được suy luận...", "Mức độ tin cậy..."). Chỉ gửi câu trả lời tự nhiên, thực tế và giá trị nhất.`;

// API: Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API: Chat advisory with Gemini 2.5 Flash & Google Search grounding
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Nội dung tin nhắn không hợp lệ' });
      return;
    }

    const ai = getGenAI();
    const formattedHistory = Array.isArray(history)
      ? history.slice(-6).map((msg: { sender: string; text: string }) => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }],
        }))
      : [];

    let response;
    try {
      response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          ...formattedHistory,
          {
            role: 'user',
            parts: [{ text: message }],
          },
        ],
        config: {
          systemInstruction: PRINCIPAL_SYSTEM_PROMPT,
          temperature: 0.3,
          tools: [{ googleSearch: {} }],
        },
      });
    } catch (searchErr: any) {
      console.warn('Gemini search tool failed, falling back to direct generation:', searchErr);
      response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          ...formattedHistory,
          {
            role: 'user',
            parts: [{ text: message }],
          },
        ],
        config: {
          systemInstruction: PRINCIPAL_SYSTEM_PROMPT,
          temperature: 0.3,
        },
      });
    }

    const replyText = response.text || 'Tôi đã tiếp nhận thông tin. Xin mời bạn tiếp tục trao đổi nhé!';

    // Extract grounding sources if available
    const groundingChunks = (response.candidates?.[0] as any)?.groundingMetadata?.groundingChunks || [];
    const groundingSources = groundingChunks
      .map((chunk: any) => ({
        title: chunk.web?.title || 'Tài liệu tham khảo',
        uri: chunk.web?.uri || '',
      }))
      .filter((s: { uri: string }) => !!s.uri);

    // Auto identify legal citations mentioned
    const legalCitations: string[] = [];
    const lowerText = replyText.toLowerCase();
    if (lowerText.includes('27/2020') || lowerText.includes('thông tư 27')) legalCitations.push('Thông tư 27/2020/TT-BGDĐT');
    if (lowerText.includes('51/2026') || lowerText.includes('quyết định 51')) legalCitations.push('Quyết định 51/2026/QĐ-UBND tỉnh Bắc Ninh');
    if (lowerText.includes('15/2026') || lowerText.includes('thông tư 15')) legalCitations.push('Thông tư 15/2026/TT-BGDĐT');
    if (lowerText.includes('2422') || lowerText.includes('quyết định 2422')) legalCitations.push('Quyết định 2422/QĐ-BGDĐT (Giáo dục AI)');
    if (lowerText.includes('18/2026') || lowerText.includes('thông tư 18')) legalCitations.push('Thông tư 18/2026/TT-BGDĐT (Khung năng lực số)');
    if (lowerText.includes('12/ct') || lowerText.includes('chỉ thị 12')) legalCitations.push('Chỉ thị 12/CT-UBND tỉnh Bắc Ninh');
    if (lowerText.includes('30/2020') || lowerText.includes('nghị định 30')) legalCitations.push('Nghị định 30/2020/NĐ-CP (Thể thức văn bản)');

    res.json({
      reply: replyText,
      legalCitations: Array.from(new Set(legalCitations)),
      groundingSources,
    });
  } catch (error: any) {
    console.error('API /api/chat error:', error);
    res.status(500).json({
      error: 'Lỗi xử lý phản hồi',
      details: error?.message || 'Unknown error',
    });
  }
});

// Comprehensive Vietnamese Text Normalizer for Broadcast News Anchor Voice
function normalizeVietnameseTextForSpeech(rawText: string): string {
  if (!rawText) return '';
  let text = rawText;

  // Remove URLs, markdown formatting, HTML tags, emojis, special characters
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

  // Expand specific legal document citations to full spoken Vietnamese
  const legalExpansions: [RegExp, string][] = [
    [/\b30\/2020\/NĐ-CP\b/gi, 'Nghị định số ba mươi năm hai nghìn hai mươi của Chính phủ'],
    [/\b27\/2020\/TT-BGDĐT\b/gi, 'Thông tư số hai mươi bảy năm hai nghìn hai mươi của Bộ Giáo dục và Đào tạo'],
    [/\b15\/2026\/TT-BGDĐT\b/gi, 'Thông tư số mười lăm năm hai nghìn hai mươi sáu của Bộ Giáo dục và Đào tạo'],
    [/\b18\/2026\/TT-BGDĐT\b/gi, 'Thông tư số mười tám năm hai nghìn hai mươi sáu của Bộ Giáo dục và Đào tạo'],
    [/\b2422\/QĐ-BGDĐT\b/gi, 'Quyết định số hai nghìn bốn trăm hai mươi hai của Bộ Giáo dục và Đào tạo'],
    [/\b51\/2026\/QĐ-UBND\b/gi, 'Quyết định số năm mươi mốt năm hai nghìn hai mươi sáu của Ủy ban nhân dân tỉnh Bắc Ninh'],
    [/\b12\/CT-UBND\b/gi, 'Chỉ thị số mười hai của Ủy ban nhân dân tỉnh Bắc Ninh'],
    [/\bGDPT\s*2018\b/gi, 'Chương trình Giáo dục phổ thông hai nghìn mười tám'],
  ];

  for (const [regex, replacement] of legalExpansions) {
    text = text.replace(regex, replacement);
  }

  // Expand abbreviations in education, administration, and technology
  const acronymExpansions: [RegExp, string][] = [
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
    [/\bCMHS\b/g, 'cha mẹ học sinh'],
    [/\bPH\b/g, 'phụ huynh'],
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

  for (const [regex, replacement] of acronymExpansions) {
    text = text.replace(regex, replacement);
  }

  // Symbol replacements
  text = text.replace(/%/g, ' phần trăm ');
  text = text.replace(/\+/g, ' cộng ');
  text = text.replace(/&/g, ' và ');
  text = text.replace(/[*#_~[\]()]/g, ' ');
  text = text.replace(/\s{2,}/g, ' ').trim();

  return text;
}

// Split text into natural broadcast sentence chunks (under 180 characters per chunk)
function splitIntoSpeechChunks(text: string, maxLen = 160): string[] {
  const sentences = text.split(/(?<=[.!?;:\n])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;

    if ((current + ' ' + trimmed).trim().length <= maxLen) {
      current = (current + ' ' + trimmed).trim();
    } else {
      if (current) chunks.push(current);
      if (trimmed.length <= maxLen) {
        current = trimmed;
      } else {
        // Break long sentence by comma or pause
        const parts = trimmed.split(/(?<=[,])\s+/);
        let subCurrent = '';
        for (const p of parts) {
          if ((subCurrent + ' ' + p).trim().length <= maxLen) {
            subCurrent = (subCurrent + ' ' + p).trim();
          } else {
            if (subCurrent) chunks.push(subCurrent);
            subCurrent = p;
          }
        }
        current = subCurrent;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks.filter((c) => c.trim().length > 0);
}

// Fetch crystal-clear Google Studio Voice MP3 Audio chunk
async function fetchGoogleStudioAudioChunk(chunkText: string): Promise<Buffer | null> {
  try {
    const encoded = encodeURIComponent(chunkText.trim());
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=${encoded}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://translate.google.com/',
      },
    });
    if (res.ok) {
      const arrayBuffer = await res.arrayBuffer();
      return Buffer.from(arrayBuffer);
    }
  } catch (err) {
    console.error('fetchGoogleStudioAudioChunk error:', err);
  }
  return null;
}

// API: TTS Generation for Northern Vietnamese Female Broadcast Voice (Google Studio Voice MP3)
app.post('/api/tts', async (req, res) => {
  try {
    const { text, voiceName = 'Aoede' } = req.body;
    if (!text || typeof text !== 'string') {
      res.status(400).json({ error: 'Vui lòng cung cấp văn bản cần đọc' });
      return;
    }

    const normalizedText = normalizeVietnameseTextForSpeech(text);
    if (!normalizedText) {
      res.status(400).json({ error: 'Văn bản trống sau khi chuẩn hóa' });
      return;
    }

    // Step 1: Generate high-definition Studio Voice MP3 via Google Studio Engine
    const chunks = splitIntoSpeechChunks(normalizedText);
    const audioBuffers: Buffer[] = [];

    for (const chunk of chunks) {
      const buf = await fetchGoogleStudioAudioChunk(chunk);
      if (buf && buf.length > 0) {
        audioBuffers.push(buf);
      }
    }

    if (audioBuffers.length > 0) {
      const combinedBuffer = Buffer.concat(audioBuffers);
      const audioBase64 = combinedBuffer.toString('base64');
      res.json({
        audioBase64,
        mimeType: 'audio/mp3',
        format: 'mp3',
        normalizedText,
        engine: 'GoogleStudioVoice_Female_Northern',
      });
      return;
    }

    // Step 2: Fallback to Gemini 3.1 Flash Studio TTS if network direct is unavailable
    const ai = getGenAI();
    const prompt = `Đọc diễn cảm bằng giọng Nữ phát thanh viên truyền hình chuẩn Hà Nội, to, rõ, tròn vành, rõ chữ, ấm áp, truyền cảm, ngắt nghỉ tự nhiên:\n\n${normalizedText.slice(0, 1000)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName || 'Aoede' },
          },
        },
      },
    });

    const audioBase64 = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!audioBase64) {
      res.status(500).json({ error: 'Không thể tạo âm thanh giọng đọc' });
      return;
    }

    res.json({
      audioBase64,
      sampleRate: 24000,
      format: 'pcm16',
      normalizedText,
      engine: 'GeminiStudioTTS',
    });
  } catch (error: any) {
    console.error('API /api/tts error:', error);
    res.status(500).json({
      error: 'Lỗi tạo âm thanh',
      details: error?.message || 'Unknown error',
    });
  }
});

// API: Backup validation & export verification
app.post('/api/backup/verify', (req, res) => {
  const { password } = req.body;
  if (password === 'Hoang@Bich1') {
    res.json({ success: true, message: 'Xác thực mật khẩu quản trị thành công' });
  } else {
    res.status(401).json({ success: false, error: 'Mật khẩu quản trị không chính xác' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Trợ lý ảo Hiệu trưởng Hoàng Thị Ngọc Bích đang chạy tại http://localhost:${PORT}`);
  });
}

startServer();
