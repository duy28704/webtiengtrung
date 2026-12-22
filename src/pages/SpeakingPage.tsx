import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Mic, MicOff, RotateCcw } from 'lucide-react';
import type { HSKLevel } from '../types';
import { SPEAKING_PROMPTS } from '../data/speakingPrompts';
import {
  createChineseRecognizer,
  evaluatePronunciation,
  isSpeechRecognitionSupported,
  type PronunciationEvaluation,
} from '../lib/speech';
import { AudioButton } from '../components/AudioButton';
import { useAppStore } from '../store/useAppStore';

export function SpeakingPage() {
  const { recordActivity } = useAppStore();
  const [level, setLevel] = useState<HSKLevel>(1);
  const [idx, setIdx] = useState(0);
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState('我想学习汉语。');

  const [listening, setListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<PronunciationEvaluation | null>(null);

  const recognizerRef = useRef<ReturnType<typeof createChineseRecognizer>>(null);
  const supported = isSpeechRecognitionSupported();

  const prompts = useMemo(
    () => SPEAKING_PROMPTS.filter((p) => p.level === level),
    [level]
  );

  const activePrompt = prompts[Math.min(idx, prompts.length - 1)];
  const targetText = customMode ? customText : activePrompt?.zh ?? '';

  useEffect(() => {
    setIdx(0);
    setSpokenText('');
    setInterimText('');
    setEvaluation(null);
    setErrorMsg(null);
  }, [level, customMode]);

  useEffect(() => {
    return () => {
      recognizerRef.current?.abort();
    };
  }, []);

  const toggleRecording = () => {
    if (!supported) return;
    if (listening) {
      recognizerRef.current?.stop();
      setListening(false);
      return;
    }

    setErrorMsg(null);
    setInterimText('');
    setSpokenText('');
    setEvaluation(null);

    const rec = createChineseRecognizer({
      onInterim: (t) => setInterimText(t),
      onFinal: (finalT) => {
        setSpokenText(finalT);
        setInterimText('');
        const result = evaluatePronunciation(targetText, finalT);
        setEvaluation(result);
        recordActivity(1);
      },
      onError: (msg) => {
        setErrorMsg(msg);
        setListening(false);
      },
      onEnd: () => {
        setListening(false);
      },
    });

    if (!rec) {
      setErrorMsg('Trình duyệt không hỗ trợ nhận diện giọng nói.');
      return;
    }

    recognizerRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      setErrorMsg('Không thể khởi động micro. Vui lòng thử lại.');
      setListening(false);
    }
  };

  const navigatePrompt = (delta: number) => {
    const next = (idx + delta + prompts.length) % prompts.length;
    setIdx(next);
    setSpokenText('');
    setInterimText('');
    setEvaluation(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Luyện nói &amp; Chấm phát âm qua Micro</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Đọc theo câu mẫu tiếng Trung bằng giọng <code className="font-mono text-xs bg-subtle px-1 rounded">zh-CN</code>, hệ thống sẽ so khớp từng chữ và chấm điểm độ chính xác.
        </p>
      </div>

      {!supported && (
        <div className="rounded-xl border border-amber/40 bg-amber-soft px-4 py-3 text-sm text-ink flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Trình duyệt hiện tại chưa hỗ trợ Web Speech Recognition</p>
            <p className="text-xs text-ink-secondary mt-0.5">
              Vui lòng mở website bằng <strong>Google Chrome</strong> (trên máy tính hoặc Android) hoặc <strong>Microsoft Edge</strong> để luyện nói và chấm điểm qua micro.
            </p>
          </div>
        </div>
      )}

      {/* Level + Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                setCustomMode(false);
                setLevel(lv);
              }}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                !customMode && level === lv
                  ? 'bg-cinnabar text-white'
                  : 'bg-surface border border-line text-ink-secondary hover:text-ink'
              }`}
            >
              HSK {lv}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setCustomMode((v) => !v)}
          className={`rounded-lg px-3 py-2 text-xs font-semibold border cursor-pointer shrink-0 ${
            customMode
              ? 'border-indigo bg-indigo-soft text-indigo'
              : 'border-line bg-surface text-ink-secondary hover:text-ink'
          }`}
        >
          {customMode ? 'Đang tự nhập câu' : '+ Tự nhập câu luyện nói'}
        </button>
      </div>

      {/* Main Speaking Card */}
      <div className="rounded-3xl border border-line bg-surface p-4 sm:p-8 space-y-5 sm:space-y-6">
        {customMode ? (
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1.5">
              Nhập câu tiếng Trung Giản thể bạn muốn đọc:
            </label>
            <input
              type="text"
              value={customText}
              onChange={(e) => {
                setCustomText(e.target.value);
                setEvaluation(null);
              }}
              className="w-full rounded-xl border border-line bg-paper px-4 py-3 font-hanzi text-xl text-ink focus:outline-none focus:border-cinnabar"
            />
          </div>
        ) : activePrompt ? (
          <div className="space-y-3 text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="rounded-full bg-cinnabar-soft px-3 py-0.5 text-xs font-bold text-cinnabar">
                HSK {activePrompt.level} · {activePrompt.category}
              </span>
              <span className="text-xs text-ink-muted">
                {idx + 1} / {prompts.length}
              </span>
            </div>
            <div className="font-hanzi text-xl sm:text-3xl font-bold text-ink leading-relaxed">
              {activePrompt.zh}
            </div>
            <div className="text-sm sm:text-base font-medium text-cinnabar">{activePrompt.pinyin}</div>
            <div className="text-sm text-ink-secondary">{activePrompt.vi}</div>
            <div className="inline-block rounded-xl bg-amber-soft/70 px-3.5 py-2 text-xs text-ink-secondary">
              <strong className="text-amber">Mẹo phát âm:</strong> {activePrompt.tip}
            </div>
          </div>
        ) : null}

        {/* Audio Reference + Mic Controls */}
        <div className="flex flex-col items-center gap-4 pt-2">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <AudioButton text={targetText} rate={0.75} label="Nghe chậm (0.75x)" size="md" />
            <AudioButton text={targetText} rate={1.0} label="Nghe chuẩn (1.0x)" size="md" />
          </div>

          <button
            type="button"
            disabled={!supported || !targetText.trim()}
            onClick={toggleRecording}
            className={`relative flex h-24 w-24 items-center justify-center rounded-full shadow-lg transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              listening
                ? 'bg-cinnabar text-white ring-8 ring-cinnabar/25 animate-pulse'
                : 'bg-jade text-white hover:opacity-90'
            }`}
            aria-label={listening ? 'Dừng ghi âm' : 'Bắt đầu ghi âm'}
          >
            {listening ? <MicOff className="h-9 w-9" /> : <Mic className="h-9 w-9" />}
          </button>

          <div className="text-xs font-medium text-ink-muted">
            {listening
              ? 'Đang lắng nghe tiếng Trung… Hãy đọc rõ ràng vào micro.'
              : 'Bấm vào Micro để bắt đầu đọc câu mẫu'}
          </div>
        </div>

        {/* Live Transcript / Error */}
        {interimText && (
          <div className="rounded-xl bg-subtle px-4 py-3 text-center">
            <div className="text-[11px] text-ink-muted mb-1">Đang nhận diện:</div>
            <div className="font-hanzi text-lg text-ink-secondary">{interimText}</div>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl bg-cinnabar-soft border border-cinnabar/30 px-4 py-3 text-xs text-cinnabar text-center">
            {errorMsg}
          </div>
        )}

        {/* Evaluation Result */}
        {evaluation && (
          <div className="rounded-2xl border border-line bg-paper p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Kết quả chấm phát âm
                </div>
                <div className="mt-1 text-sm text-ink-secondary">
                  Hệ thống nghe được:{' '}
                  <span className="font-hanzi font-semibold text-ink">{spokenText}</span>
                </div>
              </div>
              <div
                className={`rounded-2xl px-4 py-2 text-center ${
                  evaluation.score >= 80
                    ? 'bg-jade-soft text-jade'
                    : evaluation.score >= 50
                      ? 'bg-amber-soft text-amber'
                      : 'bg-cinnabar-soft text-cinnabar'
                }`}
              >
                <div className="text-2xl font-bold">{evaluation.score}%</div>
                <div className="text-[10px] font-semibold">
                  {evaluation.matchedCount}/{evaluation.totalCount} chữ khớp
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center pt-2">
              {evaluation.tokens.map((tok, i) => (
                <span
                  key={i}
                  className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl border px-2 font-hanzi text-2xl font-bold ${
                    tok.matched
                      ? 'border-jade/40 bg-jade-soft text-jade'
                      : 'border-cinnabar/40 bg-cinnabar-soft text-cinnabar'
                  }`}
                  title={tok.matched ? 'Phát âm khớp' : 'Chưa khớp — hãy đọc rõ hơn chữ này'}
                >
                  {tok.char}
                </span>
              ))}
            </div>

            <div className="text-center text-xs text-ink-muted">
              <span className="text-jade font-semibold">Xanh:</span> Khớp ·{' '}
              <span className="text-cinnabar font-semibold">Đỏ:</span> Chưa rõ / bị lệch
            </div>
          </div>
        )}

        {/* Nav Buttons */}
        {!customMode && (
          <div className="flex items-center justify-between gap-2 pt-3 border-t border-line">
            <button
              type="button"
              onClick={() => navigatePrompt(-1)}
              className="inline-flex items-center gap-1 rounded-xl bg-subtle px-3 sm:px-4 py-2.5 text-xs font-semibold text-ink hover:bg-line/50 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" /> Câu trước
            </button>
            <button
              type="button"
              onClick={() => {
                setEvaluation(null);
                setSpokenText('');
              }}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 sm:px-3 py-2.5 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Thử lại
            </button>
            <button
              type="button"
              onClick={() => navigatePrompt(1)}
              className="inline-flex items-center gap-1 rounded-xl bg-cinnabar px-3 sm:px-4 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              Câu tiếp <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
