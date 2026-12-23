import { useEffect, useMemo, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { Eye, EyeOff, PenTool, Play, Repeat, RotateCcw, Search, X } from 'lucide-react';
import type { HSKLevel, VocabWord } from '../types';
import { useAppStore } from '../store/useAppStore';
import { loadLevelVocab } from '../lib/vocabLoader';
import { extractCJKChars } from '../lib/vietnamese';
import { AudioButton } from '../components/AudioButton';

export function WritingPage() {
  const { writerTarget, lessonScope, clearLessonScope, progress, recordActivity } = useAppStore();

  const [level, setLevel] = useState<HSKLevel>(1);
  const [words, setWords] = useState<VocabWord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [customInput, setCustomInput] = useState(writerTarget || '你好');
  const [selectedWord, setSelectedWord] = useState<VocabWord | null>(null);
  const [activeCharIdx, setActiveCharIdx] = useState(0);

  const [showOutline, setShowOutline] = useState(true);
  const [highlightRadical, setHighlightRadical] = useState(true);
  const [mode, setMode] = useState<'animate' | 'quiz'>('animate');
  const [strokeCount, setStrokeCount] = useState<number | null>(null);
  const [quizMistakes, setQuizMistakes] = useState(0);
  const [quizStrokeIdx, setQuizStrokeIdx] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [canvasSize, setCanvasSize] = useState(() =>
    typeof window !== 'undefined'
      ? Math.min(280, Math.max(200, Math.floor(window.innerWidth - 88)))
      : 260
  );

  useEffect(() => {
    const onResize = () => {
      setCanvasSize(Math.min(280, Math.max(200, Math.floor(window.innerWidth - 88))));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  // Sync incoming cross-module target (e.g. from Flashcard or Dictionary)
  useEffect(() => {
    if (writerTarget) {
      setCustomInput(writerTarget);
      setActiveCharIdx(0);
      setSelectedWord(null);
    }
  }, [writerTarget]);

  useEffect(() => {
    if (lessonScope && lessonScope.words.length > 0) {
      setWords(lessonScope.words);
      return;
    }
    loadLevelVocab(level)
      .then((list) => setWords(list))
      .catch(() => setWords([]));
  }, [level, lessonScope]);

  const chars = useMemo(() => {
    const extracted = extractCJKChars(customInput);
    return extracted.length > 0 ? extracted : ['你'];
  }, [customInput]);

  const activeChar = chars[Math.min(activeCharIdx, chars.length - 1)] ?? '你';

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? words.filter(
          (w) =>
            w.hanzi.includes(q) ||
            w.pinyinPlain.includes(q) ||
            w.meaning.toLowerCase().includes(q)
        )
      : words;
    return list.slice(0, 60);
  }, [words, searchQuery]);

  // Create / recreate HanziWriter instance cleanly
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';
    writerRef.current = null;
    setLoadError(null);
    setStrokeCount(null);
    setQuizMistakes(0);
    setQuizStrokeIdx(0);
    setQuizDone(false);

    const isDark = progress.settings.theme === 'dark';
    const strokeColor = isDark ? '#F3EFE7' : '#1C1B18';
    const outlineColor = isDark ? '#403B34' : '#DDD4C5';
    const radicalColor = isDark ? '#E05A47' : '#C83E2B';
    const drawingColor = isDark ? '#41A682' : '#2A7F62';

    const size = canvasSize;

    try {
      const writer = HanziWriter.create(container, activeChar, {
        width: size,
        height: size,
        padding: 16,
        showOutline,
        showCharacter: mode === 'animate',
        strokeAnimationSpeed: 1.1,
        delayBetweenStrokes: 180,
        strokeColor,
        outlineColor,
        radicalColor: highlightRadical ? radicalColor : strokeColor,
        drawingColor,
        drawingWidth: 16,
        highlightOnComplete: true,
        highlightColor: drawingColor,
      });

      writerRef.current = writer;

      HanziWriter.loadCharacterData(activeChar)
        .then((charData) => {
          if (charData && Array.isArray(charData.strokes)) {
            setStrokeCount(charData.strokes.length);
          }
        })
        .catch(() => {
          setLoadError(`Không tải được dữ liệu nét vẽ cho chữ "${activeChar}". Kiểm tra kết nối Internet.`);
        });

      if (mode === 'quiz') {
        writer.quiz({
          showHintAfterMisses: 2,
          highlightOnComplete: true,
          onMistake: () => setQuizMistakes((m) => m + 1),
          onCorrectStroke: (data) => {
            setQuizStrokeIdx(data.strokeNum + 1);
          },
          onComplete: () => {
            setQuizDone(true);
            recordActivity(1);
          },
        });
      }
    } catch {
      setLoadError(`Không thể khởi tạo khung tập viết cho chữ "${activeChar}".`);
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
      writerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChar, mode, showOutline, highlightRadical, progress.settings.theme, canvasSize]);

  const handleAnimate = () => {
    setMode('animate');
    window.setTimeout(() => {
      writerRef.current?.animateCharacter();
    }, 60);
  };

  const handleLoop = () => {
    setMode('animate');
    window.setTimeout(() => {
      writerRef.current?.loopCharacterAnimation();
    }, 60);
  };

  const handleStartQuiz = () => {
    setQuizDone(false);
    setQuizMistakes(0);
    setQuizStrokeIdx(0);
    if (mode === 'quiz' && writerRef.current) {
      writerRef.current.quiz({
        showHintAfterMisses: 2,
        highlightOnComplete: true,
        onMistake: () => setQuizMistakes((m) => m + 1),
        onCorrectStroke: (data) => setQuizStrokeIdx(data.strokeNum + 1),
        onComplete: () => {
          setQuizDone(true);
          recordActivity(1);
        },
      });
    } else {
      setMode('quiz');
    }
  };

  const pickWord = (w: VocabWord) => {
    setSelectedWord(w);
    setCustomInput(w.hanzi);
    setActiveCharIdx(0);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Luyện viết chữ Hán</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Xem thứ tự nét bút chuẩn và luyện viết tương tác trực tiếp bằng chuột hoặc cảm ứng trên ô chữ mễ (米字格).
        </p>
      </div>

      {lessonScope && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-indigo/35 bg-indigo-soft/55 px-4 py-3 text-xs sm:text-sm">
          <div className="text-ink">
            <span className="font-bold text-indigo">Tập viết theo bài học:</span> HSK {lessonScope.level} · Bài{' '}
            {lessonScope.unit} — <strong>{lessonScope.title}</strong> ({lessonScope.words.length} từ)
          </div>
          <button
            type="button"
            onClick={clearLessonScope}
            className="inline-flex items-center gap-1 rounded-lg border border-indigo/30 bg-surface px-2.5 py-1 text-xs font-semibold text-indigo hover:bg-indigo hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" /> Thoát chế độ theo bài
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Canvas Area */}
        <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-5">
          {/* Custom input + multi-char tabs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                Nhập chữ Giản thể muốn luyện
              </label>
              <input
                type="text"
                value={customInput}
                onChange={(e) => {
                  setCustomInput(e.target.value);
                  setActiveCharIdx(0);
                  setSelectedWord(null);
                }}
                placeholder="Ví dụ: 学习, 你好..."
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2 font-hanzi text-lg text-ink focus:outline-none focus:border-cinnabar"
              />
            </div>
            <div className="flex items-end">
              <AudioButton text={chars.join('')} label="Nghe từ" size="md" />
            </div>
          </div>

          {chars.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-ink-muted">Chọn từng chữ:</span>
              {chars.map((ch, idx) => (
                <button
                  key={`${ch}-${idx}`}
                  type="button"
                  onClick={() => setActiveCharIdx(idx)}
                  className={`h-10 w-10 rounded-xl font-hanzi text-xl font-bold border transition-colors cursor-pointer ${
                    idx === activeCharIdx
                      ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                      : 'border-line bg-paper text-ink hover:bg-subtle'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          )}

          {/* Selected word info */}
          {selectedWord && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-paper border border-line px-4 py-2.5 text-sm">
              <span className="font-hanzi font-bold text-ink text-base">{selectedWord.hanzi}</span>
              <span className="font-semibold text-cinnabar">{selectedWord.pinyin}</span>
              <span className="text-ink-secondary">{selectedWord.meaning}</span>
              <span className="text-xs text-ink-muted ml-auto">
                Bộ thủ: <span className="font-hanzi text-ink">{selectedWord.radical}</span>
              </span>
            </div>
          )}

          {/* Rice-grid SVG Canvas */}
          <div className="flex flex-col items-center justify-center py-2">
            <div className="relative rounded-2xl border-2 border-cinnabar/35 bg-paper p-2 shadow-inner overflow-hidden select-none touch-none">
              {/* Rice-grid (米字格) guide lines */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)]"
                viewBox="0 0 100 100"
              >
                <line x1="50" y1="0" x2="50" y2="100" stroke="var(--grid-stroke)" strokeWidth="0.6" strokeDasharray="2 2" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="var(--grid-stroke)" strokeWidth="0.6" strokeDasharray="2 2" />
                <line x1="0" y1="0" x2="100" y2="100" stroke="var(--grid-stroke)" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="100" y1="0" x2="0" y2="100" stroke="var(--grid-stroke)" strokeWidth="0.5" strokeDasharray="2 2" />
              </svg>
              <div ref={containerRef} className="relative z-10 touch-none" />
            </div>

            {loadError && (
              <p className="mt-3 text-xs text-cinnabar text-center max-w-sm">{loadError}</p>
            )}

            {/* Status badges */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              <span className="rounded-full bg-subtle px-3 py-1 font-medium text-ink-secondary">
                Số nét: <strong className="text-ink">{strokeCount ?? '…'}</strong>
              </span>
              {mode === 'quiz' && (
                <>
                  <span className="rounded-full bg-jade-soft px-3 py-1 font-semibold text-jade">
                    Đã vẽ đúng: {quizStrokeIdx}/{strokeCount ?? '?'}
                  </span>
                  <span className="rounded-full bg-cinnabar-soft px-3 py-1 font-semibold text-cinnabar">
                    Sai nét: {quizMistakes}
                  </span>
                </>
              )}
              {quizDone && (
                <span className="rounded-full bg-jade px-3 py-1 font-bold text-white">
                  Xuất sắc! Hoàn thành chữ {activeChar}
                </span>
              )}
            </div>
          </div>

          {/* Control Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleAnimate}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 sm:px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'animate'
                  ? 'bg-cinnabar text-white'
                  : 'bg-subtle text-ink hover:bg-cinnabar hover:text-white'
              }`}
            >
              <Play className="h-3.5 w-3.5 shrink-0" /> Xem thứ tự nét
            </button>
            <button
              type="button"
              onClick={handleLoop}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-subtle px-3 sm:px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-subtle/80 cursor-pointer"
            >
              <Repeat className="h-3.5 w-3.5 shrink-0" /> Lặp lại
            </button>
            <button
              type="button"
              onClick={handleStartQuiz}
              className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'quiz'
                  ? 'bg-jade text-white'
                  : 'bg-jade-soft text-jade hover:bg-jade hover:text-white'
              }`}
            >
              {mode === 'quiz' ? <RotateCcw className="h-3.5 w-3.5 shrink-0" /> : <PenTool className="h-3.5 w-3.5 shrink-0" />}
              {mode === 'quiz' ? 'Vẽ lại' : 'Tập viết tương tác'}
            </button>
            <button
              type="button"
              onClick={() => setShowOutline((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2.5 text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer"
            >
              {showOutline ? <Eye className="h-3.5 w-3.5 shrink-0" /> : <EyeOff className="h-3.5 w-3.5 shrink-0" />}
              Nét mờ
            </button>
            <button
              type="button"
              onClick={() => setHighlightRadical((v) => !v)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
                highlightRadical
                  ? 'border-cinnabar/40 bg-cinnabar-soft text-cinnabar'
                  : 'border-line bg-paper text-ink-secondary'
              }`}
            >
              Tô màu bộ thủ
            </button>
          </div>
        </div>

        {/* Right: HSK 1-6 Word Picker */}
        <div className="lg:col-span-5 rounded-2xl border border-line bg-surface p-4 sm:p-5 flex flex-col max-h-[380px] lg:max-h-[600px]">
          <div className="flex overflow-x-auto no-scrollbar gap-1.5 mb-3 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  level === lv
                    ? 'bg-cinnabar text-white'
                    : 'bg-subtle text-ink-secondary hover:text-ink'
                }`}
              >
                HSK {lv}
              </button>
            ))}
          </div>

          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm từ để tập viết..."
              className="w-full rounded-xl border border-line bg-paper pl-9 pr-3 py-2 text-xs text-ink focus:outline-none focus:border-cinnabar"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {filteredWords.map((w) => {
              const isSelected = customInput === w.hanzi;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => pickWord(w)}
                  className={`w-full text-left flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-cinnabar bg-cinnabar-soft/60'
                      : 'border-line bg-paper hover:bg-subtle'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-hanzi text-lg font-bold text-ink">{w.hanzi}</span>
                      <span className="text-xs font-medium text-cinnabar">{w.pinyin}</span>
                    </div>
                    <div className="text-xs text-ink-secondary truncate">{w.meaning}</div>
                  </div>
                  <span className="text-[10px] font-medium text-ink-muted shrink-0 font-hanzi">
                    {w.radical}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
