import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Moon,
  Sun,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { getChineseVoices, isTTSSupported, speakChinese } from '../lib/speech';
import { testGeminiConnection, type GeminiModel } from '../lib/gemini';
import { useAppStore } from '../store/useAppStore';

export function SettingsPage() {
  const {
    progress,
    updateSettings,
    exportProgressJSON,
    importProgressJSON,
    resetAllProgress,
  } = useAppStore();

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [showKey, setShowKey] = useState(false);
  const [testState, setTestState] = useState<{ status: 'idle' | 'loading' | 'ok' | 'err'; message: string }>({
    status: 'idle',
    message: '',
  });
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isTTSSupported()) return;
    const load = () => setVoices(getChineseVoices());
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  const handleTestGemini = async () => {
    setTestState({ status: 'loading', message: 'Đang kiểm tra kết nối…' });
    try {
      const reply = await testGeminiConnection(
        progress.settings.geminiApiKey,
        progress.settings.geminiModel
      );
      setTestState({ status: 'ok', message: `Kết nối thành công! Phản hồi: ${reply}` });
    } catch (err) {
      setTestState({
        status: 'err',
        message: err instanceof Error ? err.message : 'Kết nối thất bại.',
      });
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importProgressJSON(String(reader.result ?? ''));
      setBackupMsg({ ok: result.ok, text: result.message });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Cài đặt &amp; Sao lưu</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Tùy chỉnh giao diện, giọng đọc tiếng Trung, Google Gemini API key và sao lưu tiến độ học tập.
        </p>
      </div>

      {/* Appearance & Study Goal */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-5">
        <h2 className="text-base font-bold text-ink">Giao diện &amp; Mục tiêu học</h2>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-ink">Chế độ màu</div>
            <div className="text-xs text-ink-muted">Phong cách giấy ấm (Sáng) hoặc mực đá (Tối)</div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => updateSettings({ theme: 'light' })}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                progress.settings.theme === 'light'
                  ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                  : 'border-line bg-paper text-ink-secondary'
              }`}
            >
              <Sun className="h-4 w-4" /> Sáng
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ theme: 'dark' })}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                progress.settings.theme === 'dark'
                  ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                  : 'border-line bg-paper text-ink-secondary'
              }`}
            >
              <Moon className="h-4 w-4" /> Tối
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line">
          <div>
            <div className="text-sm font-semibold text-ink">Mục tiêu mỗi ngày</div>
            <div className="text-xs text-ink-muted">Số lượt ôn thẻ, nghe hoặc làm bài để đạt 100%</div>
          </div>
          <div className="flex gap-1.5">
            {[10, 20, 30, 50].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => updateSettings({ dailyGoal: g })}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  progress.settings.dailyGoal === g
                    ? 'bg-jade text-white'
                    : 'bg-subtle text-ink-secondary hover:text-ink'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Voice / TTS */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-ink">Phát âm tiếng Trung (Web Speech API)</h2>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-ink-muted">Tốc độ đọc mặc định</label>
          <div className="flex flex-wrap gap-2">
            {[0.5, 0.75, 0.9, 1.0, 1.25].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => updateSettings({ ttsRate: r })}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  Math.abs(progress.settings.ttsRate - r) < 0.04
                    ? 'bg-cinnabar text-white'
                    : 'bg-subtle text-ink-secondary'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-ink-muted">
            Chọn giọng đọc ({voices.length} giọng tiếng Trung khả dụng)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={progress.settings.voiceURI}
              onChange={(e) => updateSettings({ voiceURI: e.target.value })}
              className="flex-1 rounded-xl border border-line bg-paper px-3 py-2 text-xs text-ink focus:outline-none focus:border-cinnabar"
            >
              <option value="">Tự động chọn giọng zh-CN tốt nhất</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() =>
                speakChinese('你好，欢迎来到汉语学堂！', {
                  rate: progress.settings.ttsRate,
                  voiceURI: progress.settings.voiceURI,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-subtle border border-line px-4 py-2 text-xs font-semibold text-ink hover:text-cinnabar cursor-pointer"
            >
              <Volume2 className="h-4 w-4" /> Nghe thử giọng
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-paper border border-line p-3.5 text-xs text-ink-secondary leading-relaxed">
          <strong className="text-ink">Hướng dẫn cài giọng tiếng Trung (nếu máy chưa có):</strong>
          <ul className="list-disc pl-5 mt-1 space-y-0.5">
            <li><strong>Windows 10/11:</strong> Settings → Time &amp; language → Language &amp; region → Add a language → <em>Chinese (Simplified, China)</em> (tích chọn Text-to-speech).</li>
            <li><strong>macOS:</strong> System Settings → Accessibility → Spoken Content → Manage Voices → Chinese (Mandarin).</li>
            <li><strong>Khuyên dùng:</strong> Google Chrome hoặc Microsoft Edge để có giọng đọc tự nhiên nhất và hỗ trợ Micro luyện nói.</li>
          </ul>
        </div>
      </section>

      {/* Gemini API Key */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-cinnabar" />
          <h2 className="text-base font-bold text-ink">Cấu hình Google Gemini API</h2>
        </div>

        <p className="text-xs text-ink-secondary leading-relaxed">
          Key chỉ lưu trên thiết bị của bạn (<code className="font-mono">localStorage</code>) để gọi trực tiếp Google Gemini cho mô-đun Trợ lý AI. Tạo key miễn phí tại{' '}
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

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Gemini API Key</label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={progress.settings.geminiApiKey}
                onChange={(e) => {
                  updateSettings({ geminiApiKey: e.target.value });
                  setTestState({ status: 'idle', message: '' });
                }}
                placeholder="AIza... hoặc AQ..."
                className="w-full rounded-xl border border-line bg-paper pl-3.5 pr-10 py-2.5 text-sm font-mono text-ink focus:outline-none focus:border-cinnabar"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Hiện/ẩn API key"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-ink-muted mb-1">Model Gemini</label>
              <select
                value={progress.settings.geminiModel}
                onChange={(e) => updateSettings({ geminiModel: e.target.value as GeminiModel })}
                className="w-full rounded-xl border border-line bg-paper px-3 py-2 text-xs text-ink focus:outline-none focus:border-cinnabar"
              >
                <option value="gemini-3.5-flash">gemini-3.5-flash (Nhanh &amp; khuyên dùng)</option>
                <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Siêu nhanh, nhẹ)</option>
                <option value="gemini-3.1-flash-lite">gemini-3.1-flash-lite (Ổn định, tiết kiệm)</option>
                <option value="gemini-3.1-pro-preview">gemini-3.1-pro-preview (Suy luận sâu)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                disabled={!progress.settings.geminiApiKey.trim() || testState.status === 'loading'}
                onClick={() => void handleTestGemini()}
                className="w-full sm:w-auto rounded-xl bg-cinnabar px-4 py-2 text-xs font-semibold text-white hover:bg-cinnabar-hover disabled:opacity-40 cursor-pointer"
              >
                {testState.status === 'loading' ? 'Đang thử…' : 'Kiểm tra kết nối'}
              </button>
            </div>
          </div>

          {testState.status !== 'idle' && (
            <div
              className={`rounded-xl px-3.5 py-2.5 text-xs ${
                testState.status === 'ok'
                  ? 'bg-jade-soft text-jade'
                  : testState.status === 'err'
                    ? 'bg-cinnabar-soft text-cinnabar'
                    : 'bg-subtle text-ink-secondary'
              }`}
            >
              {testState.message}
            </div>
          )}
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-ink">Sao lưu &amp; Khôi phục tiến độ</h2>
        <p className="text-xs text-ink-secondary">
          Xuất toàn bộ thẻ SRS, bài học đã hoàn thành, lịch sử thi và streak ra tệp JSON để lưu trữ hoặc chuyển sang thiết bị khác.
        </p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
          <button
            type="button"
            onClick={exportProgressJSON}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-jade-soft border border-jade/30 px-4 py-2.5 text-xs font-semibold text-jade hover:bg-jade hover:text-white transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" /> Xuất file JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:bg-subtle cursor-pointer"
          >
            <Upload className="h-4 w-4" /> Nhập file JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImportFile}
          />
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-cinnabar/35 bg-cinnabar-soft px-4 py-2.5 text-xs font-semibold text-cinnabar hover:bg-cinnabar hover:text-white transition-colors cursor-pointer sm:ml-auto"
            >
              <Trash2 className="h-4 w-4" /> Xóa tiến độ học
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:ml-auto pt-1 sm:pt-0">
              <span className="text-xs text-cinnabar font-semibold">Chắc chắn xóa?</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllProgress();
                    setConfirmReset(false);
                    setBackupMsg({ ok: true, text: 'Đã đặt lại toàn bộ tiến độ học.' });
                  }}
                  className="rounded-lg bg-cinnabar px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Xác nhận
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg bg-subtle px-3.5 py-2 text-xs font-medium text-ink cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            </div>
          )}
        </div>

        {backupMsg && (
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium ${
              backupMsg.ok ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {backupMsg.text}
          </div>
        )}
      </section>

      {/* Attribution */}
      <footer className="rounded-2xl border border-line bg-paper p-5 text-xs text-ink-muted leading-relaxed">
        <div className="font-semibold text-ink mb-1">Nguồn dữ liệu mở &amp; Ghi công</div>
        <ul className="list-disc pl-5 space-y-0.5">
          <li>Danh sách từ vựng chuẩn HSK 3.0 (Cấp 1–6, 5.363 từ): <strong>drkameleon/complete-hsk-vocabulary</strong>.</li>
          <li>Nghĩa tiếng Việt: <strong>ph0ngp/CVDICT</strong> (giấy phép CC BY-SA 4.0).</li>
          <li>Dữ liệu thứ tự nét chữ Hán: <strong>Hanzi Writer / Make Me a Hanzi</strong>.</li>
        </ul>
      </footer>
    </div>
  );
}
