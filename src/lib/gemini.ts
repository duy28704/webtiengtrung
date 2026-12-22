import type { AIMode, ChatMessage, HSKLevel } from '../types';

export type GeminiModel =
  | 'gemini-3.5-flash'
  | 'gemini-3.5-flash-lite'
  | 'gemini-3.1-flash-lite'
  | 'gemini-3.1-pro-preview';

export function buildSystemPrompt(mode: AIMode, level: HSKLevel): string {
  const base =
    'Bạn là gia sư tiếng Trung thân thiện của Hán Ngữ Studio, giảng dạy cho người Việt Nam theo chuẩn HSK 3.0. ' +
    'QUY TẮC BẮT BUỘC: Chỉ dùng chữ Hán Giản thể (TUYỆT ĐỐI không dùng chữ Phồn thể và không ghi âm Hán Việt), ' +
    'luôn kèm Pinyin có dấu thanh điệu và giải thích bằng tiếng Việt ngắn gọn, rõ ràng, dễ hiểu.';

  if (mode === 'roleplay') {
    return `${base}
Chế độ hiện tại: ĐÓNG VAI HỘI THOẠI (trình độ HSK ${level}).
- Hãy nhập vai tự nhiên trong tình huống người học chọn.
- Chỉ dùng từ vựng và ngữ pháp phù hợp với HSK ${level}.
- Mỗi lượt trả lời theo cấu trúc:
  1. Câu trả lời bằng tiếng Trung Giản thể (1–3 câu).
  2. Pinyin đầy đủ.
  3. Dịch nghĩa tiếng Việt.
  4. Nếu câu vừa rồi của người học có lỗi nhỏ, thêm mục ngắn "Góp ý nhỏ:" để sửa nhẹ nhàng.`;
  }

  if (mode === 'correct') {
    return `${base}
Chế độ hiện tại: SỬA CÂU TIẾNG TRUNG (trình độ mục tiêu HSK ${level}).
- Nhận xét độ tự nhiên của câu tiếng Trung người học gửi.
- Chỉ ra từng lỗi ngữ pháp, từ vựng, trật tự từ hoặc dấu câu (nếu có).
- Đưa ra 1 câu sửa chuẩn nhất + 1 cách diễn đạt tự nhiên hơn (mỗi câu gồm Chữ Giản thể, Pinyin, Nghĩa tiếng Việt).`;
  }

  return `${base}
Chế độ hiện tại: GIẢI THÍCH NGỮ PHÁP & TỪ VỰNG (trình độ tham chiếu HSK ${level}).
- Giải thích cấu trúc ngữ pháp, cách dùng từ hoặc phân biệt từ gần nghĩa một cách súc tích, dễ nhớ.
- Luôn kèm 2–3 ví dụ thực tế (Chữ Giản thể + Pinyin + Nghĩa tiếng Việt).
- Nhắc ngắn gọn lỗi sai phổ biến của người Việt khi dùng điểm kiến thức đó.`;
}

export async function callGeminiAPI(params: {
  apiKey: string;
  model: GeminiModel;
  mode: AIMode;
  level: HSKLevel;
  messages: ChatMessage[];
}): Promise<string> {
  const { apiKey, model, mode, level, messages } = params;
  if (!apiKey.trim()) {
    throw new Error('Bạn chưa nhập Google Gemini API key trong trang Cài đặt.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const body = {
    system_instruction: {
      parts: [{ text: buildSystemPrompt(mode, level) }],
    },
    contents,
    generationConfig: {
      temperature: mode === 'roleplay' ? 0.75 : 0.4,
      maxOutputTokens: 1200,
    },
  };

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Không thể kết nối đến Google Gemini API. Vui lòng kiểm tra kết nối mạng.');
  }

  if (!response.ok) {
    let errDetail = '';
    try {
      const errJson = (await response.json()) as { error?: { message?: string } };
      errDetail = errJson.error?.message ?? '';
    } catch {
      // ignore
    }
    if (response.status === 400 || response.status === 403) {
      throw new Error(`API key không hợp lệ hoặc chưa được cấp quyền (${response.status}). ${errDetail}`.trim());
    }
    if (response.status === 404) {
      throw new Error(`Model "${model}" chưa khả dụng. Hãy thử đổi sang gemini-3.5-flash hoặc gemini-3.5-flash-lite.`);
    }
    if (response.status === 429) {
      throw new Error('Đã vượt giới hạn lượt gọi miễn phí (429). Vui lòng chờ một lát rồi thử lại.');
    }
    throw new Error(`Lỗi Gemini API (${response.status}): ${errDetail || 'Không xác định.'}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim();
  if (!reply) {
    throw new Error('Gemini không trả về nội dung. Vui lòng thử đặt câu hỏi khác.');
  }
  return reply;
}

export async function testGeminiConnection(apiKey: string, model: GeminiModel): Promise<string> {
  return callGeminiAPI({
    apiKey,
    model,
    mode: 'explain',
    level: 1,
    messages: [
      {
        id: 'test',
        role: 'user',
        content: 'Hãy trả lời ngắn gọn đúng 1 câu chào bằng tiếng Trung Giản thể + Pinyin + tiếng Việt để xác nhận kết nối.',
        timestamp: Date.now(),
      },
    ],
  });
}
