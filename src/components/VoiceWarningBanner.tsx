import { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { getChineseVoices, isTTSSupported } from '../lib/speech';
import { useAppStore } from '../store/useAppStore';

export function VoiceWarningBanner() {
  const { progress, updateSettings, setRoute } = useAppStore();
  const [missingVoice, setMissingVoice] = useState(false);

  useEffect(() => {
    if (!isTTSSupported()) {
      setMissingVoice(true);
      return;
    }
    const check = () => {
      const voices = getChineseVoices();
      setMissingVoice(voices.length === 0);
    };
    const timer = window.setTimeout(check, 600);
    window.speechSynthesis.addEventListener('voiceschanged', check);
    return () => {
      window.clearTimeout(timer);
      window.speechSynthesis.removeEventListener('voiceschanged', check);
    };
  }, []);

  if (!missingVoice || progress.settings.voiceWarningDismissed) return null;

  return (
    <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber/35 bg-amber-soft px-4 py-3 text-sm text-ink">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
      <div className="flex-1 leading-relaxed">
        <p className="font-semibold text-ink">Chưa phát hiện gói giọng tiếng Trung (zh-CN) trên trình duyệt</p>
        <p className="mt-0.5 text-xs text-ink-secondary">
          Trên Windows, vào <strong>Settings → Time &amp; language → Speech / Language &amp; region</strong> và cài đặt gói{' '}
          <strong>Chinese (Simplified, China)</strong>. Sau đó tải lại trình duyệt (nên dùng Chrome hoặc Edge).{' '}
          <button
            type="button"
            onClick={() => setRoute('settings')}
            className="font-semibold text-cinnabar underline hover:opacity-80 cursor-pointer"
          >
            Xem hướng dẫn
          </button>
        </p>
      </div>
      <button
        type="button"
        onClick={() => updateSettings({ voiceWarningDismissed: true })}
        className="rounded-lg p-1 text-ink-secondary hover:bg-subtle hover:text-ink cursor-pointer"
        aria-label="Đóng thông báo"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
