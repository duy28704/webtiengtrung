import type { AIEssayFeedback, AIMode, ChatMessage, ExamQuestion, HSKLevel } from '../types';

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

export async function gradeEssayWithGemini(params: {
  apiKey: string;
  model: GeminiModel;
  question: ExamQuestion;
  essayText: string;
}): Promise<AIEssayFeedback> {
  const { apiKey, model, question, essayText } = params;
  if (!apiKey.trim()) {
    throw new Error('Bạn chưa nhập Google Gemini API key trong trang Cài đặt.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

  const taskDesc = [
    `Cấp độ: HSK ${question.level} (${question.essayType === 'summary' ? 'Tóm tắt 缩写' : question.essayType === 'keywords' ? 'Ghép từ khóa viết đoạn' : 'Nghị luận / Chủ đề'}).`,
    `Đề bài: ${question.prompt}`,
    question.requiredWords?.length ? `Từ khóa yêu cầu: ${question.requiredWords.join('、')}` : '',
    question.sourcePassageZh ? `Bài đọc gốc: ${question.sourcePassageZh}` : '',
    `Độ dài khuyến nghị: ${question.minChars ?? 60}–${question.targetChars ?? 100} chữ Hán.`,
    `Bài làm của thí sinh:\n${essayText.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const systemText =
    'Bạn là giám khảo chấm thi viết HSK 3.0 chuyên nghiệp cho người Việt Nam. ' +
    'QUY TẮC BẮT BUỘC: Chỉ dùng chữ Hán Giản thể (KHÔNG dùng Phồn thể, KHÔNG ghi âm Hán Việt). ' +
    'Chấm điểm nghiêm túc nhưng khích lệ theo thang 0–50 điểm dựa trên: độ hoàn thành yêu cầu/từ khóa, ngữ pháp, từ vựng, độ mạch lạc và độ dài. ' +
    'BẮT BUỘC chỉ trả về đúng 1 JSON object hợp lệ với 4 khóa: ' +
    '{"score50": number (0..50), "strengths": string (tiếng Việt ngắn gọn), "errors": string (tiếng Việt, chỉ rõ lỗi ngữ pháp/từ vựng/dấu câu và cách sửa), "improvedSample": string (bài viết nâng cấp bằng tiếng Trung Giản thể)}.';

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemText }] },
        contents: [{ role: 'user', parts: [{ text: taskDesc }] }],
        generationConfig: {
          temperature: 0.25,
          maxOutputTokens: 1200,
          responseMimeType: 'application/json',
        },
      }),
    });
  } catch {
    throw new Error('Không thể kết nối đến Google Gemini API. Vui lòng kiểm tra mạng.');
  }

  if (!response.ok) {
    let errDetail = '';
    try {
      const errJson = (await response.json()) as { error?: { message?: string } };
      errDetail = errJson.error?.message ?? '';
    } catch {
      // ignore
    }
    throw new Error(`Lỗi chấm bài AI Gemini (${response.status}): ${errDetail || 'Không xác định.'}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const raw = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim() ?? '';
  if (!raw) {
    throw new Error('Gemini không trả về kết quả chấm bài.');
  }

  const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  try {
    const parsed = JSON.parse(cleaned) as Partial<AIEssayFeedback>;
    const score = Math.max(0, Math.min(50, Math.round(Number(parsed.score50) || 0)));
    return {
      score50: score,
      strengths: String(parsed.strengths ?? 'Đã hoàn thành ý chính của đề bài.'),
      errors: String(parsed.errors ?? 'Không phát hiện lỗi nghiêm trọng.'),
      improvedSample: String(parsed.improvedSample ?? question.sampleEssay ?? ''),
    };
  } catch {
    // Safe fallback if model returned prose instead of strict JSON
    const numMatch = cleaned.match(/(\d{1,2})\s*\/\s*50/);
    const score = numMatch ? Math.max(0, Math.min(50, Number(numMatch[1]))) : 30;
    return {
      score50: score,
      strengths: 'Đã chấm sơ bộ bằng AI Gemini.',
      errors: cleaned.slice(0, 600),
      improvedSample: question.sampleEssay ?? '',
    };
  }
}

export async function analyzeHanziWithGemini(params: {
  apiKey: string;
  model: GeminiModel;
  char: string;
  knownInfo?: string;
}): Promise<string> {
  const { apiKey, model, char, knownInfo } = params;
  if (!apiKey.trim()) {
    throw new Error('Bạn chưa nhập Google Gemini API key trong trang Cài đặt.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

  const systemText =
    'Bạn là chuyên gia phân tích cấu tạo chữ Hán Giản thể của Hán Ngữ Studio, giảng dạy cho người Việt Nam. ' +
    'QUY TẮC BẮT BUỘC: ' +
    '1. Chỉ dùng chữ Hán Giản thể (TUYỆT ĐỐI KHÔNG dùng chữ Phồn thể). ' +
    '2. TUYỆT ĐỐI KHÔNG ghi âm Hán Việt và KHÔNG gọi tên bộ thủ bằng tiếng Hán Việt (ví dụ: không viết "tam điểm thủy", "nhân đứng", "tài gẩy", "mộc", "thảo đầu"; hãy gọi thuần Việt như "Bộ Nước", "Bộ Người", "Bộ Tay", "Bộ Cây gỗ", "Bộ Cỏ cây"). ' +
    '3. Mọi chữ Hán nhắc đến đều kèm Pinyin có dấu thanh điệu và nghĩa tiếng Việt dễ hiểu. ' +
    '4. Trình bày ngắn gọn, rõ ràng theo đúng 4 mục sau (mỗi mục 1–3 dòng):\n' +
    '**1. Kết cấu & Bộ thủ chính**\n' +
    '**2. Chiết tự từng thành phần** (chỉ rõ phần biểu nghĩa / gợi âm nếu là chữ hình thanh)\n' +
    '**3. Mẹo nhớ sinh động**\n' +
    '**4. Lưu ý bút thuận & 2 từ ghép thông dụng**';

  const userPrompt = knownInfo
    ? `Hãy phân tích chiết tự sâu chữ "${char}".\nThông tin sẵn có: ${knownInfo}`
    : `Hãy phân tích chiết tự sâu chữ "${char}".`;

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemText }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 900,
        },
      }),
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
      throw new Error(`API key không hợp lệ (${response.status}). ${errDetail}`.trim());
    }
    if (response.status === 429) {
      throw new Error('Đã vượt giới hạn lượt gọi miễn phí (429). Vui lòng thử lại sau ít phút.');
    }
    throw new Error(`Lỗi Gemini API (${response.status}): ${errDetail || 'Không xác định.'}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim();
  if (!reply) {
    throw new Error('Gemini không trả về nội dung phân tích. Vui lòng thử lại.');
  }
  return reply;
}
