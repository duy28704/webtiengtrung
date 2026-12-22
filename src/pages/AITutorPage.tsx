import { useEffect, useRef, useState } from 'react';
import { Bot, Copy, KeyRound, Send, Settings, Trash2, Volume2 } from 'lucide-react';
import type { AIMode, ChatMessage, HSKLevel } from '../types';
import { callGeminiAPI } from '../lib/gemini';
import { speakChinese } from '../lib/speech';
import { extractChineseSegments } from '../lib/vietnamese';
import { useAppStore } from '../store/useAppStore';

const MODE_INFO: Record<AIMode, { label: string; desc: string; starters: string[] }> = {
  roleplay: {
    label: 'Đóng vai hội thoại',
    desc: 'Thực hành giao tiếp tự nhiên đúng trình độ HSK bạn chọn.',
    starters: [
      'Hãy đóng vai nhân viên quán cà phê, bắt đầu hỏi tôi muốn uống gì.',
      'Đóng vai người phỏng vấn xin việc ở công ty Trung Quốc.',
      'Đóng vai tài xế taxi ở Bắc Kinh chào hỏi tôi.',
      'Đóng vai chủ tiệm quần áo giúp tôi mặc cả giá.',
    ],
  },
  correct: {
    label: 'Sửa câu tiếng Trung',
    desc: 'Gửi câu bạn tự viết để AI sửa lỗi ngữ pháp và gợi ý cách nói tự nhiên hơn.',
    starters: [
      'Sửa giúp tôi câu: 我昨天去商店买了很多的苹果了。',
      'Sửa giúp tôi câu: 我很喜欢听音乐一边做作业。',
      'Sửa giúp tôi câu: 虽然下雨，我还是去跑步。',
    ],
  },
  explain: {
    label: 'Giải thích ngữ pháp',
    desc: 'Hỏi cách dùng từ, cấu trúc câu hoặc phân biệt các cặp từ gần nghĩa.',
    starters: [
      'Phân biệt cách dùng "还是" và "或者" kèm ví dụ.',
      'Khi nào dùng "不" và khi nào dùng "没"?',
      'Giải thích cấu trúc câu chữ "把" dễ nhớ nhất.',
    ],
  },
};

export function AITutorPage() {
  const { progress, aiPrefill, clearAIPrefill, setRoute } = useAppStore();
  const [mode, setMode] = useState<AIMode>('roleplay');
  const [level, setLevel] = useState<HSKLevel>(1);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement | null>(null);
  const hasApiKey = Boolean(progress.settings.geminiApiKey.trim());

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textToSend?: string, overrideMode?: AIMode, overrideLevel?: HSKLevel) => {
    const content = (textToSend ?? input).trim();
    if (!content || loading) return;

    const useMode = overrideMode ?? mode;
    const useLevel = overrideLevel ?? level;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const reply = await callGeminiAPI({
        apiKey: progress.settings.geminiApiKey,
        model: progress.settings.geminiModel,
        mode: useMode,
        level: useLevel,
        messages: nextHistory,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: reply,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi khi gọi Gemini API.');
    } finally {
      setLoading(false);
    }
  };

  // Handle cross-module prefill (e.g. "Hỏi AI giải thích" from Dictionary/Flashcard/Lessons)
  useEffect(() => {
    if (!aiPrefill) return;
    setMode(aiPrefill.mode);
    setLevel(aiPrefill.level);
    setInput(aiPrefill.prompt);
    clearAIPrefill();
    // Only auto-send if user already configured a key
    if (progress.settings.geminiApiKey.trim()) {
      void sendMessage(aiPrefill.prompt, aiPrefill.mode, aiPrefill.level);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aiPrefill]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Trợ lý AI (Google Gemini)</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Luyện hội thoại đóng vai, sửa câu tiếng Trung và giải thích ngữ pháp theo cấp độ HSK 1–6.
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink-secondary hover:text-cinnabar cursor-pointer shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" /> Cuộc trò chuyện mới
          </button>
        )}
      </div>

      {/* Missing API Key Banner */}
      {!hasApiKey && (
        <div className="rounded-2xl border border-amber/40 bg-amber-soft p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <KeyRound className="h-5 w-5 text-amber shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-ink">Cần nhập Google Gemini API key để trò chuyện</h3>
              <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                Key chỉ được lưu cục bộ trong trình duyệt (<code className="font-mono">localStorage</code>) và gọi trực tiếp tới Google Gemini API. Bạn có thể tạo key miễn phí tại{' '}
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-cinnabar underline"
                >
                  aistudio.google.com/apikey
                </a>
                .
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRoute('settings')}
            className="inline-flex items-center gap-2 rounded-xl bg-cinnabar px-4 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer shrink-0"
          >
            <Settings className="h-4 w-4" /> Nhập API key
          </button>
        </div>
      )}

      {/* Mode + Level selectors */}
      <div className="rounded-2xl border border-line bg-surface p-3.5 sm:p-4 space-y-3">
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {(['roleplay', 'correct', 'explain'] as AIMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === m
                  ? 'bg-cinnabar text-white'
                  : 'bg-subtle text-ink-secondary hover:text-ink'
              }`}
            >
              {MODE_INFO[m].label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-line">
          <span className="text-xs text-ink-secondary">{MODE_INFO[mode].desc}</span>
          <div className="flex overflow-x-auto no-scrollbar items-center gap-1 pb-0.5 sm:overflow-visible sm:pb-0">
            {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-bold cursor-pointer ${
                  level === lv ? 'bg-jade-soft text-jade' : 'bg-paper text-ink-muted hover:text-ink'
                }`}
              >
                HSK {lv}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="rounded-2xl border border-line bg-surface flex flex-col h-[calc(100dvh-17.5rem)] min-h-[360px] sm:h-auto sm:min-h-[440px] sm:max-h-[620px]">
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.length === 0 ? (
            <div className="py-8 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-cinnabar-soft text-cinnabar">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-ink">
                  {MODE_INFO[mode].label} · Trình độ HSK {level}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">Chọn nhanh một gợi ý bên dưới hoặc tự nhập câu hỏi của bạn</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl mx-auto text-left">
                {MODE_INFO[mode].starters.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => (hasApiKey ? void sendMessage(s) : setInput(s))}
                    className="rounded-xl border border-line bg-paper px-3.5 py-2.5 text-xs text-ink-secondary hover:border-cinnabar/45 hover:text-ink transition-colors cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              const zhSegments = !isUser ? extractChineseSegments(msg.content) : [];
              return (
                <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-cinnabar text-white'
                        : 'bg-paper border border-line text-ink'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-hanzi-sans">{msg.content}</div>
                    {!isUser && (
                      <div className="mt-2.5 pt-2 border-t border-line flex flex-wrap items-center gap-2">
                        {zhSegments.length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              speakChinese(zhSegments.slice(0, 3).join('。'), {
                                rate: progress.settings.ttsRate,
                                voiceURI: progress.settings.voiceURI,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-subtle px-2 py-1 text-[11px] font-medium text-ink-secondary hover:text-cinnabar cursor-pointer"
                          >
                            <Volume2 className="h-3 w-3" /> Nghe tiếng Trung
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.content)}
                          className="inline-flex items-center gap-1 rounded-lg bg-subtle px-2 py-1 text-[11px] font-medium text-ink-secondary hover:text-ink cursor-pointer"
                        >
                          <Copy className="h-3 w-3" /> {copiedId === msg.id ? 'Đã chép' : 'Sao chép'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-line bg-paper px-4 py-3 text-xs text-ink-muted animate-pulse">
                Gia sư AI đang soạn câu trả lời…
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-cinnabar/35 bg-cinnabar-soft px-4 py-2.5 text-xs text-cinnabar">
              {error}
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage();
          }}
          className="border-t border-line p-3 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              hasApiKey
                ? 'Nhập tin nhắn bằng tiếng Trung hoặc tiếng Việt...'
                : 'Nhập câu hỏi (hãy thêm Gemini API key ở Cài đặt để gửi)...'
            }
            className="flex-1 rounded-xl border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-cinnabar"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading || !hasApiKey}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl bg-cinnabar px-3.5 sm:px-4 text-sm font-semibold text-white hover:bg-cinnabar-hover disabled:opacity-40 cursor-pointer shrink-0"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Gửi</span>
          </button>
        </form>
      </div>
    </div>
  );
}
