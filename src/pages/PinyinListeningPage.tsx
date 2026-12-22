import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Headphones, Volume2, XCircle } from 'lucide-react';
import type { HSKLevel, VocabWord } from '../types';
import { FINALS, INITIALS, TONES, TONE_DRILLS, type PinyinSymbol, type ToneDrillItem } from '../data/pinyinData';
import { speakChinese } from '../lib/speech';
import { loadLevelVocab } from '../lib/vocabLoader';
import { useAppStore } from '../store/useAppStore';
import { VoiceWarningBanner } from '../components/VoiceWarningBanner';

type Tab = 'chart' | 'tones' | 'listening';

export function PinyinListeningPage() {
  const { progress, updateSettings, recordActivity } = useAppStore();
  const [tab, setTab] = useState<Tab>('chart');
  const [selectedSymbol, setSelectedSymbol] = useState<PinyinSymbol>(INITIALS[0]);

  // Tone quiz state
  const [toneTarget, setToneTarget] = useState<ToneDrillItem>(
    () => TONE_DRILLS[Math.floor(Math.random() * TONE_DRILLS.length)]
  );
  const [tonePicked, setTonePicked] = useState<number | null>(null);
  const [toneScore, setToneScore] = useState({ correct: 0, total: 0 });

  // Listening drill state
  const [listenLevel, setListenLevel] = useState<HSKLevel>(1);
  const [vocab, setVocab] = useState<VocabWord[]>([]);
  const [question, setQuestion] = useState<{ target: VocabWord; options: VocabWord[] } | null>(null);
  const [listenPickedId, setListenPickedId] = useState<string | null>(null);
  const [listenScore, setListenScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    loadLevelVocab(listenLevel)
      .then((list) => setVocab(list))
      .catch(() => setVocab([]));
  }, [listenLevel]);

  const generateListenQuestion = useCallback((list: VocabWord[]) => {
    if (list.length < 4) return;
    const pool = list.slice(0, Math.min(list.length, 400));
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors: VocabWord[] = [];
    const seen = new Set([target.hanzi]);
    while (distractors.length < 3) {
      const cand = pool[Math.floor(Math.random() * pool.length)];
      if (!seen.has(cand.hanzi)) {
        seen.add(cand.hanzi);
        distractors.push(cand);
      }
    }
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    setQuestion({ target, options });
    setListenPickedId(null);
  }, []);

  useEffect(() => {
    if (vocab.length >= 4) {
      generateListenQuestion(vocab);
    }
  }, [vocab, generateListenQuestion]);

  const play = (text: string, rate?: number) => {
    speakChinese(text, {
      rate: rate ?? progress.settings.ttsRate,
      voiceURI: progress.settings.voiceURI,
    });
  };

  const handleSelectSymbol = (item: PinyinSymbol) => {
    setSelectedSymbol(item);
    play(item.sample, Math.min(0.85, progress.settings.ttsRate));
  };

  const handlePickTone = (tone: number) => {
    if (tonePicked !== null) return;
    setTonePicked(tone);
    const ok = tone === toneTarget.tone;
    setToneScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    recordActivity(1);
  };

  const nextToneQuestion = () => {
    const next = TONE_DRILLS[Math.floor(Math.random() * TONE_DRILLS.length)];
    setToneTarget(next);
    setTonePicked(null);
    play(next.zh, 0.78);
  };

  const handlePickListenOption = (w: VocabWord) => {
    if (!question || listenPickedId !== null) return;
    setListenPickedId(w.id);
    const ok = w.id === question.target.id;
    setListenScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    recordActivity(1);
  };

  return (
    <div className="space-y-6">
      <VoiceWarningBanner />

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Pinyin, Thanh điệu &amp; Luyện nghe</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Bảng thanh mẫu / vận mẫu chuẩn, nhận diện 4 thanh điệu và luyện nghe từ vựng HSK 1–6.
          </p>
        </div>

        {/* Speed control */}
        <div className="flex items-center justify-between sm:justify-start gap-1.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs w-full sm:w-auto shrink-0">
          <span className="text-ink-muted mr-1">Tốc độ:</span>
          <div className="flex items-center gap-1">
            {[0.5, 0.75, 1.0, 1.25].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => updateSettings({ ttsRate: r })}
                className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${
                  Math.abs(progress.settings.ttsRate - r) < 0.05
                    ? 'bg-cinnabar text-white'
                    : 'text-ink-secondary hover:bg-subtle'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-subtle p-1.5 border border-line">
        {(
          [
            { id: 'chart', label: 'Bảng Pinyin' },
            { id: 'tones', label: 'Thanh điệu' },
            { id: 'listening', label: 'Luyện nghe' },
          ] as { id: Tab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-2 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              tab === t.id ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PINYIN CHART */}
      {tab === 'chart' && (
        <div className="space-y-5">
          {/* Active Tip Banner */}
          <div className="rounded-2xl border border-cinnabar/30 bg-cinnabar-soft/50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => play(selectedSymbol.sample, 0.8)}
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cinnabar text-white text-2xl font-bold font-mono shrink-0 hover:bg-cinnabar-hover cursor-pointer"
              >
                {selectedSymbol.symbol}
              </button>
              <div>
                <div className="text-xs font-semibold text-cinnabar">{selectedSymbol.group}</div>
                <div className="text-sm font-semibold text-ink mt-0.5">
                  Chữ mẫu: <span className="font-hanzi text-lg">{selectedSymbol.sample}</span> ({selectedSymbol.samplePinyin})
                </div>
                <p className="text-xs text-ink-secondary mt-1">{selectedSymbol.tip}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => play(selectedSymbol.sample, 0.8)}
              className="inline-flex items-center gap-2 rounded-xl bg-surface border border-line px-4 py-2 text-xs font-semibold text-ink hover:text-cinnabar cursor-pointer shrink-0"
            >
              <Volume2 className="h-4 w-4" /> Nghe lại
            </button>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
            <h2 className="text-sm font-bold text-ink">21 Thanh mẫu (Phụ âm đầu)</h2>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {INITIALS.map((item) => {
                const active = selectedSymbol.symbol === item.symbol;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => handleSelectSymbol(item)}
                    className={`rounded-xl border py-3 px-2 flex flex-col items-center transition-colors cursor-pointer ${
                      active
                        ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                        : 'border-line bg-paper text-ink hover:border-cinnabar/40'
                    }`}
                  >
                    <span className="font-mono text-base font-bold">{item.symbol}</span>
                    <span className="font-hanzi text-xs text-ink-muted mt-0.5">{item.sample}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
            <h2 className="text-sm font-bold text-ink">35 Vận mẫu (Nguyên âm &amp; Vần)</h2>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {FINALS.map((item) => {
                const active = selectedSymbol.symbol === item.symbol;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => handleSelectSymbol(item)}
                    className={`rounded-xl border py-3 px-2 flex flex-col items-center transition-colors cursor-pointer ${
                      active
                        ? 'border-jade bg-jade-soft text-jade'
                        : 'border-line bg-paper text-ink hover:border-jade/40'
                    }`}
                  >
                    <span className="font-mono text-base font-bold">{item.symbol}</span>
                    <span className="font-hanzi text-xs text-ink-muted mt-0.5">{item.sample}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TONES */}
      {tab === 'tones' && (
        <div className="space-y-5">
          {/* Pitch Contour Chart */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
            {TONES.map((t) => (
              <button
                key={t.tone}
                type="button"
                onClick={() => play(t.exampleZh, 0.75)}
                className="text-left rounded-2xl border border-line bg-surface p-4 hover:border-cinnabar/45 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-ink">{t.name.split(' ')[0]} {t.name.split(' ')[1]}</span>
                  <span className="font-mono text-[11px] font-semibold" style={{ color: t.color }}>
                    {t.contour}
                  </span>
                </div>
                <svg viewBox="0 0 120 110" className="w-full h-20 my-2">
                  <line x1="15" y1="22" x2="105" y2="22" stroke="var(--border-line)" strokeDasharray="3 3" />
                  <line x1="15" y1="55" x2="105" y2="55" stroke="var(--border-line)" strokeDasharray="3 3" />
                  <line x1="15" y1="88" x2="105" y2="88" stroke="var(--border-line)" strokeDasharray="3 3" />
                  <path d={t.svgPath} fill="none" stroke={t.color} strokeWidth="6" strokeLinecap="round" />
                </svg>
                <div className="flex items-baseline justify-between">
                  <span className="font-hanzi text-lg font-bold text-ink">{t.exampleZh}</span>
                  <span className="text-xs font-semibold text-cinnabar">{t.examplePinyin}</span>
                </div>
                <div className="text-[11px] text-ink-muted mt-0.5">{t.exampleVi}</div>
              </button>
            ))}
          </div>

          {/* Interactive Tone Quiz */}
          <div className="rounded-2xl border border-line bg-surface p-6 space-y-5 max-w-2xl mx-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-ink">Bài tập nhận diện thanh điệu</h3>
              <span className="text-xs font-semibold text-jade">
                Đúng: {toneScore.correct} / {toneScore.total}
              </span>
            </div>

            <div className="text-center py-4 space-y-3">
              <button
                type="button"
                onClick={() => play(toneTarget.zh, 0.78)}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cinnabar text-white shadow-md hover:bg-cinnabar-hover transition-transform active:scale-95 cursor-pointer"
                aria-label="Nghe âm tiết"
              >
                <Volume2 className="h-9 w-9" />
              </button>
              <div className="text-xs text-ink-muted">Bấm loa để nghe và chọn đúng thanh điệu (1–4)</div>
              {tonePicked !== null && (
                <div className="pt-2">
                  <span className="font-hanzi text-3xl font-bold text-ink">{toneTarget.zh}</span>
                  <span className="ml-3 text-xl font-bold text-cinnabar">{toneTarget.pinyin}</span>
                  <div className="text-sm text-ink-secondary mt-1">{toneTarget.vi}</div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[1, 2, 3, 4].map((tone) => {
                const answered = tonePicked !== null;
                let cls = 'border-line bg-paper text-ink hover:bg-subtle';
                if (answered) {
                  if (tone === toneTarget.tone) cls = 'border-jade bg-jade-soft text-jade font-bold';
                  else if (tone === tonePicked) cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-bold';
                  else cls = 'border-line bg-paper text-ink-muted opacity-60';
                }
                const marks = ['ˉ (Ngữ bằng)', 'ˊ (Đi lên)', 'ˇ (Uốn xuống)', 'ˋ (Rơi nhanh)'];
                return (
                  <button
                    key={tone}
                    type="button"
                    disabled={answered}
                    onClick={() => handlePickTone(tone)}
                    className={`rounded-xl border py-3 px-2 text-center transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <div className="text-sm font-bold">Thanh {tone}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">{marks[tone - 1]}</div>
                  </button>
                );
              })}
            </div>

            {tonePicked !== null && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-subtle px-4 py-3">
                <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${tonePicked === toneTarget.tone ? 'text-jade' : 'text-cinnabar'}`}>
                  {tonePicked === toneTarget.tone ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Chính xác! Thanh {toneTarget.tone}
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" /> Đáp án đúng là Thanh {toneTarget.tone}
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={nextToneQuestion}
                  className="rounded-lg bg-cinnabar px-4 py-1.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
                >
                  Câu tiếp →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: HSK LISTENING DRILL */}
      {tab === 'listening' && (
        <div className="space-y-5 max-w-2xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setListenLevel(lv)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    listenLevel === lv
                      ? 'bg-cinnabar text-white'
                      : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                  }`}
                >
                  HSK {lv}
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-jade">
              Điểm: {listenScore.correct}/{listenScore.total}
            </span>
          </div>

          {question ? (
            <div className="rounded-2xl border border-line bg-surface p-6 space-y-5">
              <div className="text-center py-3 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Nghe và chọn nghĩa tiếng Việt đúng (HSK {listenLevel})
                </div>
                <button
                  type="button"
                  onClick={() => play(question.target.hanzi)}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo text-white shadow-md hover:opacity-90 transition-transform active:scale-95 cursor-pointer"
                  aria-label="Phát từ cần nghe"
                >
                  <Headphones className="h-9 w-9" />
                </button>
                {listenPickedId !== null && (
                  <div className="pt-2">
                    <div className="font-hanzi text-3xl font-bold text-ink">{question.target.hanzi}</div>
                    <div className="text-base font-semibold text-cinnabar">{question.target.pinyin}</div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {question.options.map((opt) => {
                  const answered = listenPickedId !== null;
                  const isTarget = opt.id === question.target.id;
                  const isPicked = opt.id === listenPickedId;
                  let cls = 'border-line bg-paper text-ink hover:bg-subtle';
                  if (answered) {
                    if (isTarget) cls = 'border-jade bg-jade-soft text-jade font-semibold';
                    else if (isPicked) cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                    else cls = 'border-line bg-paper text-ink-muted opacity-60';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePickListenOption(opt)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      {opt.meaning}
                      {answered && (
                        <div className="mt-1 text-xs opacity-80">
                          <span className="font-hanzi">{opt.hanzi}</span> · {opt.pinyin}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {listenPickedId !== null && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => generateListenQuestion(vocab)}
                    className="rounded-xl bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
                  >
                    Câu nghe tiếp theo →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center text-sm text-ink-muted">
              Đang tải từ vựng luyện nghe HSK {listenLevel}…
            </div>
          )}
        </div>
      )}
    </div>
  );
}
