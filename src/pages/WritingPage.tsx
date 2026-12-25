import { useEffect, useMemo, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Grid2x2,
  HelpCircle,
  Layers,
  PenTool,
  Play,
  Repeat,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  HSKLevel,
  HanziStructureCode,
  HanziStructureDataset,
  RadicalCategory,
  VocabWord,
} from '../types';
import { useAppStore } from '../store/useAppStore';
import { loadAllVocab, loadLevelVocab } from '../lib/vocabLoader';
import { loadHanziStructureData } from '../lib/hanziStructureLoader';
import { extractCJKChars, removeVietnameseTones } from '../lib/vietnamese';
import {
  RADICALS_214,
  RADICAL_CATEGORIES,
  getRadicalById,
  wordMatchesRadical,
} from '../data/radicalsData';
import {
  CHARACTER_FORMATIONS,
  HANZI_STROKES,
  HANZI_STRUCTURES,
  STROKE_ORDER_RULES,
  STRUCTURE_MAP,
} from '../data/writingRulesData';
import { AudioButton } from '../components/AudioButton';
import { CharBreakdownCard } from '../components/CharBreakdownCard';
import { StrokeDiagramSVG, StructureDiagramSVG } from '../components/HanziStructureDiagram';
import { WritingMiniQuiz } from '../components/WritingMiniQuiz';

type WritingTab = 'practice' | 'radicals' | 'structure' | 'rules';
type RadicalScope = 'core' | 'all' | 'mastered' | 'unmastered';
type StrokeRange = 'all' | '1-2' | '3-4' | '5-6' | '7-9' | '10+';

const CORE_RADICAL_COUNT = RADICALS_214.filter((r) => r.isCore).length;

export function WritingPage() {
  const {
    writerTarget,
    lessonScope,
    clearLessonScope,
    progress,
    recordActivity,
    toggleMasteredRadical,
    markCharMastered,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<WritingTab>('practice');
  const [structureData, setStructureData] = useState<HanziStructureDataset | null>(null);
  const [allVocab, setAllVocab] = useState<VocabWord[]>([]);

  // --- Tab 1: Practice state ---
  const [level, setLevel] = useState<HSKLevel>(1);
  const [words, setWords] = useState<VocabWord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [customInput, setCustomInput] = useState(writerTarget || '你好');
  const [selectedWord, setSelectedWord] = useState<VocabWord | null>(null);
  const [activeCharIdx, setActiveCharIdx] = useState(0);
  const [parentContext, setParentContext] = useState<{ char: string; label: string } | null>(null);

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

  // --- Tab 2: Radicals state ---
  const [radScope, setRadScope] = useState<RadicalScope>('core');
  const [radCategory, setRadCategory] = useState<RadicalCategory | 'all'>('all');
  const [radStrokeRange, setRadStrokeRange] = useState<StrokeRange>('all');
  const [radSearch, setRadSearch] = useState('');
  const [selectedRadId, setSelectedRadId] = useState<number>(85); // 水 / 氵 default
  const [radWordLevelFilter, setRadWordLevelFilter] = useState<HSKLevel | 0>(0);
  const [radQuizOpen, setRadQuizOpen] = useState(false);
  const radDetailRef = useRef<HTMLDivElement | null>(null);

  // --- Tab 3: Structure state ---
  const [structSubTab, setStructSubTab] = useState<'structures' | 'formations' | 'quiz'>('structures');
  const [selectedStructCode, setSelectedStructCode] = useState<HanziStructureCode>('lr');
  const [structLevelFilter, setStructLevelFilter] = useState<HSKLevel | 0>(1);

  // --- Tab 4: Rules & Strokes state ---
  const [rulesSubTab, setRulesSubTab] = useState<'strokes' | 'rules' | 'quiz'>('rules');
  const [strokeGroupFilter, setStrokeGroupFilter] = useState<'all' | 'basic' | 'compound'>('all');
  const [highlightedRuleId, setHighlightedRuleId] = useState<string | null>(null);

  useEffect(() => {
    const onResize = () => {
      setCanvasSize(Math.min(280, Math.max(200, Math.floor(window.innerWidth - 88))));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lazy load character decomposition dataset once
  useEffect(() => {
    loadHanziStructureData()
      .then((data) => setStructureData(data))
      .catch(() => setStructureData(null));
  }, []);

  // Lazy load full vocab when Radicals tab is opened
  useEffect(() => {
    if (activeTab === 'radicals' && allVocab.length === 0) {
      loadAllVocab()
        .then((list) => setAllVocab(list))
        .catch(() => setAllVocab([]));
    }
  }, [activeTab, allVocab.length]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  // Sync incoming cross-module target (e.g. from Flashcard, Dictionary, or Lessons)
  useEffect(() => {
    if (writerTarget) {
      setCustomInput(writerTarget);
      setActiveCharIdx(0);
      setSelectedWord(null);
      setParentContext(null);
      setActiveTab('practice');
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
  const isCharMastered = progress.masteredChars.includes(activeChar);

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

  // Create / recreate HanziWriter instance cleanly when in practice tab
  useEffect(() => {
    if (activeTab !== 'practice') return;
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

    try {
      const writer = HanziWriter.create(container, activeChar, {
        width: canvasSize,
        height: canvasSize,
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
            markCharMastered(activeChar);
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
  }, [activeTab, activeChar, mode, showOutline, highlightRadical, progress.settings.theme, canvasSize]);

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
          markCharMastered(activeChar);
          recordActivity(1);
        },
      });
    } else {
      setMode('quiz');
    }
  };

  const jumpToPractice = (target: string, context?: { char: string; label: string }) => {
    setCustomInput(target);
    setActiveCharIdx(0);
    setSelectedWord(null);
    setParentContext(context ?? null);
    setActiveTab('practice');
    setMode('animate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRadicalTab = (radId: number) => {
    setSelectedRadId(radId);
    setRadQuizOpen(false);
    const entry = getRadicalById(radId);
    if (entry && !entry.isCore && radScope === 'core') {
      setRadScope('all');
    }
    setActiveTab('radicals');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openStructureTab = (code: HanziStructureCode) => {
    setSelectedStructCode(code);
    setStructSubTab('structures');
    setActiveTab('structure');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRuleTab = (ruleId: string) => {
    setHighlightedRuleId(ruleId);
    setRulesSubTab('rules');
    setActiveTab('rules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pickWord = (w: VocabWord) => {
    setSelectedWord(w);
    setCustomInput(w.hanzi);
    setActiveCharIdx(0);
    setParentContext(null);
  };

  // --- Radicals derived lists ---
  const filteredRadicals = useMemo(() => {
    const qRaw = radSearch.trim();
    const qNoTone = removeVietnameseTones(qRaw);
    const masteredSet = new Set(progress.masteredRadicals);

    const list = RADICALS_214.filter((r) => {
      if (radScope === 'core' && !r.isCore) return false;
      if (radScope === 'mastered' && !masteredSet.has(r.id)) return false;
      if (radScope === 'unmastered' && masteredSet.has(r.id)) return false;
      if (radCategory !== 'all' && r.category !== radCategory) return false;
      if (radStrokeRange !== 'all') {
        if (radStrokeRange === '1-2' && r.strokes > 2) return false;
        if (radStrokeRange === '3-4' && (r.strokes < 3 || r.strokes > 4)) return false;
        if (radStrokeRange === '5-6' && (r.strokes < 5 || r.strokes > 6)) return false;
        if (radStrokeRange === '7-9' && (r.strokes < 7 || r.strokes > 9)) return false;
        if (radStrokeRange === '10+' && r.strokes < 10) return false;
      }
      if (!qRaw) return true;
      if (r.glyph.includes(qRaw) || r.variants.some((v) => v.includes(qRaw))) return true;
      if (r.pinyin.toLowerCase().includes(qRaw.toLowerCase())) return true;
      if (qNoTone && (removeVietnameseTones(r.nameVi).includes(qNoTone) || removeVietnameseTones(r.meaningVi).includes(qNoTone))) {
        return true;
      }
      return false;
    });

    // Core radicals always float to top
    return list.sort((a, b) => Number(b.isCore) - Number(a.isCore) || a.strokes - b.strokes || a.id - b.id);
  }, [progress.masteredRadicals, radCategory, radScope, radSearch, radStrokeRange]);

  const radVocabCounts = useMemo(() => {
    const map = new Map<number, number>();
    if (allVocab.length === 0) return map;
    for (const r of RADICALS_214) {
      let count = 0;
      for (const w of allVocab) {
        if (wordMatchesRadical(w.radical, w.hanzi, r)) count++;
      }
      map.set(r.id, count);
    }
    return map;
  }, [allVocab]);

  const selectedRad = getRadicalById(selectedRadId) ?? RADICALS_214[0];

  const selectedRadWords = useMemo(() => {
    if (allVocab.length === 0 || !selectedRad) return [];
    return allVocab
      .filter((w) => {
        if (radWordLevelFilter !== 0 && w.level !== radWordLevelFilter) return false;
        return wordMatchesRadical(w.radical, w.hanzi, selectedRad);
      })
      .slice(0, 60);
  }, [allVocab, radWordLevelFilter, selectedRad]);

  // --- Structure derived lists ---
  const structCounts = useMemo(() => {
    const map = new Map<HanziStructureCode, number>();
    if (!structureData) return map;
    for (const entry of Object.values(structureData.chars)) {
      map.set(entry.s, (map.get(entry.s) ?? 0) + 1);
    }
    return map;
  }, [structureData]);

  const selectedStructMeta = STRUCTURE_MAP[selectedStructCode];

  const matchingStructChars = useMemo(() => {
    if (!structureData) return [];
    return Object.entries(structureData.chars)
      .filter(([, entry]) => {
        if (entry.s !== selectedStructCode) return false;
        if (structLevelFilter !== 0 && entry.lv !== structLevelFilter) return false;
        return true;
      })
      .slice(0, 64);
  }, [selectedStructCode, structLevelFilter, structureData]);

  // --- Strokes derived list ---
  const filteredStrokes = useMemo(() => {
    if (strokeGroupFilter === 'all') return HANZI_STROKES;
    return HANZI_STROKES.filter((s) => s.group === strokeGroupFilter);
  }, [strokeGroupFilter]);

  const bestQuizOverall = Math.max(
    progress.writingQuizBest.radical ?? 0,
    progress.writingQuizBest.structure ?? 0,
    progress.writingQuizBest.rules ?? 0
  );

  return (
    <div className="space-y-5">
      {/* Header + Mastery Strip */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Luyện viết chữ Hán</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Tập viết chuẩn thứ tự nét kèm tra cứu 214 bộ thủ, cấu tạo chiết tự 1.799 chữ HSK 1–6 và 7 quy tắc bút thuận.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="rounded-xl border border-line bg-surface px-3 py-1.5 text-ink-secondary">
            Chữ đạt chuẩn: <strong className="text-jade">{progress.masteredChars.length}</strong>
          </span>
          <span className="rounded-xl border border-line bg-surface px-3 py-1.5 text-ink-secondary">
            Bộ thủ thuộc: <strong className="text-cinnabar">{progress.masteredRadicals.length}/214</strong>
          </span>
          {bestQuizOverall > 0 && (
            <span className="rounded-xl border border-line bg-surface px-3 py-1.5 text-ink-secondary">
              Quiz cao nhất: <strong className="text-indigo">{bestQuizOverall}%</strong>
            </span>
          )}
        </div>
      </div>

      {/* 4-Tab Bar */}
      <div className="flex overflow-x-auto no-scrollbar gap-1.5 rounded-2xl border border-line bg-surface p-1.5">
        {(
          [
            { id: 'practice', label: 'Tập viết & Chiết tự', short: 'Tập viết', icon: PenTool },
            { id: 'radicals', label: 'Bảng 214 Bộ thủ', short: '214 Bộ thủ', icon: Grid2x2 },
            { id: 'structure', label: 'Cấu tạo chữ Hán', short: 'Cấu tạo', icon: Layers },
            { id: 'rules', label: 'Nét & 7 Quy tắc', short: 'Nét & Quy tắc', icon: BookOpen },
          ] as { id: WritingTab; label: string; short: string; icon: typeof PenTool }[]
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-cinnabar text-white shadow-xs'
                  : 'text-ink-secondary hover:bg-subtle hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="sm:hidden">{tab.short}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: PRACTICE & BREAKDOWN ==================== */}
      {activeTab === 'practice' && (
        <div className="space-y-5">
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

          {parentContext && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber/35 bg-amber-soft/50 px-4 py-2.5 text-xs">
              <span className="text-ink">
                Đang tập viết: <strong>{parentContext.label}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  const back = parentContext.char;
                  setParentContext(null);
                  setCustomInput(back);
                  setActiveCharIdx(0);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-surface border border-amber/40 px-2.5 py-1 font-semibold text-ink hover:border-cinnabar hover:text-cinnabar cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Quay lại chữ "{parentContext.char}"
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Canvas + Breakdown */}
            <div className="lg:col-span-7 space-y-5">
              <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-5">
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
                        setParentContext(null);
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
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs">
                    <span className="rounded-full bg-subtle px-3 py-1 font-medium text-ink-secondary">
                      Số nét: <strong className="text-ink">{strokeCount ?? '…'}</strong>
                    </span>
                    {isCharMastered && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-jade-soft px-3 py-1 font-semibold text-jade">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Đã viết đạt chuẩn
                      </span>
                    )}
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

              {/* Integrated Character Structure & Radical Breakdown */}
              <CharBreakdownCard
                char={activeChar}
                structureData={structureData}
                onPracticeChar={(target, label) =>
                  jumpToPractice(target, { char: activeChar, label: label ?? `Thành phần của chữ ${activeChar}` })
                }
                onOpenRadical={openRadicalTab}
                onOpenStructure={openStructureTab}
                onOpenRule={openRuleTab}
              />
            </div>

            {/* Right: HSK 1-6 Word Picker */}
            <div className="lg:col-span-5 rounded-2xl border border-line bg-surface p-4 sm:p-5 flex flex-col max-h-[420px] lg:max-h-[760px] lg:sticky lg:top-6">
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
                  const allCharsDone = [...w.hanzi].every((c) => progress.masteredChars.includes(c));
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
                        <div className="flex items-center gap-2">
                          <span className="font-hanzi text-lg font-bold text-ink">{w.hanzi}</span>
                          <span className="text-xs font-medium text-cinnabar">{w.pinyin}</span>
                          {allCharsDone && <CheckCircle2 className="h-3.5 w-3.5 text-jade shrink-0" />}
                        </div>
                        <div className="text-xs text-ink-secondary truncate">{w.meaning}</div>
                      </div>
                      <span className="text-[11px] font-medium text-ink-muted shrink-0 font-hanzi">
                        {w.radical}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: 214 RADICALS ==================== */}
      {activeTab === 'radicals' && (
        <div className="space-y-5">
          {radQuizOpen ? (
            <WritingMiniQuiz
              mode="radical"
              structureData={structureData}
              onClose={() => setRadQuizOpen(false)}
              onPracticeChar={(ch) => jumpToPractice(ch)}
            />
          ) : (
            <>
              {/* Filter Bar */}
              <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                    <input
                      type="text"
                      value={radSearch}
                      onChange={(e) => setRadSearch(e.target.value)}
                      placeholder="Tìm bộ thủ: ký tự (氵, 女), Pinyin (shui), nghĩa tiếng Việt (nuoc, nguoi)..."
                      className="w-full rounded-xl border border-line bg-paper pl-10 pr-9 py-2.5 text-sm text-ink focus:outline-none focus:border-cinnabar"
                    />
                    {radSearch && (
                      <button
                        type="button"
                        onClick={() => setRadSearch('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setRadQuizOpen(true)}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cinnabar px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
                  >
                    <HelpCircle className="h-4 w-4" /> Mini-Quiz Bộ thủ
                  </button>
                </div>

                {/* Scope + Stroke count */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                  <div className="flex overflow-x-auto no-scrollbar gap-1.5">
                    {(
                      [
                        { id: 'core', label: `Cốt lõi HSK (${CORE_RADICAL_COUNT})` },
                        { id: 'all', label: 'Tất cả 214 bộ' },
                        { id: 'mastered', label: `Đã thuộc (${progress.masteredRadicals.length})` },
                        { id: 'unmastered', label: 'Chưa thuộc' },
                      ] as { id: RadicalScope; label: string }[]
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setRadScope(s.id)}
                        className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                          radScope === s.id ? 'bg-ink text-paper' : 'bg-subtle text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex overflow-x-auto no-scrollbar gap-1.5">
                    {(['all', '1-2', '3-4', '5-6', '7-9', '10+'] as StrokeRange[]).map((sr) => (
                      <button
                        key={sr}
                        type="button"
                        onClick={() => setRadStrokeRange(sr)}
                        className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                          radStrokeRange === sr
                            ? 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold'
                            : 'border-line bg-paper text-ink-secondary'
                        }`}
                      >
                        {sr === 'all' ? 'Mọi số nét' : `${sr} nét`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Thematic categories */}
                <div className="flex overflow-x-auto no-scrollbar gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => setRadCategory('all')}
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      radCategory === 'all'
                        ? 'bg-jade-soft text-jade'
                        : 'bg-paper border border-line text-ink-secondary hover:text-ink'
                    }`}
                  >
                    Tất cả chủ đề
                  </button>
                  {RADICAL_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setRadCategory(cat.id)}
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                        radCategory === cat.id
                          ? 'bg-jade-soft text-jade'
                          : 'bg-paper border border-line text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {cat.short}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2-col layout: Grid + Detail */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="text-xs text-ink-muted px-1">
                    Hiển thị <strong className="text-ink">{filteredRadicals.length}</strong> bộ thủ (ưu tiên bộ cốt lõi HSK lên đầu)
                  </div>
                  {filteredRadicals.length === 0 ? (
                    <div className="rounded-2xl border border-line bg-surface p-10 text-center text-xs text-ink-muted">
                      Không tìm thấy bộ thủ phù hợp bộ lọc hiện tại.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                      {filteredRadicals.map((r) => {
                        const selected = r.id === selectedRad?.id;
                        const mastered = progress.masteredRadicals.includes(r.id);
                        const wordCount = radVocabCounts.get(r.id) ?? 0;
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => {
                              setSelectedRadId(r.id);
                              setRadWordLevelFilter(0);
                              if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                                window.setTimeout(() => {
                                  radDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }, 50);
                              }
                            }}
                            className={`relative rounded-2xl border p-3 text-left transition-colors cursor-pointer ${
                              selected
                                ? 'border-cinnabar bg-cinnabar-soft/50'
                                : 'border-line bg-surface hover:border-cinnabar/40'
                            }`}
                          >
                            {mastered && (
                              <CheckCircle2 className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-jade" />
                            )}
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-hanzi text-3xl font-bold text-ink">{r.glyph}</span>
                              {r.variants.length > 0 && (
                                <span className="font-hanzi text-sm text-cinnabar font-semibold">
                                  /{r.variants[0]}
                                </span>
                              )}
                            </div>
                            <div className="mt-1 text-xs font-semibold text-ink truncate">
                              {r.nameVi.replace(/^Bộ\s+/i, '')}
                            </div>
                            <div className="mt-0.5 flex items-center justify-between text-[10px] text-ink-muted">
                              <span>{r.strokes} nét</span>
                              {wordCount > 0 ? (
                                <span className="font-semibold text-indigo">{wordCount} từ</span>
                              ) : r.isCore ? (
                                <span className="font-semibold text-cinnabar">Cốt lõi</span>
                              ) : (
                                <span>#{r.id}</span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Sticky Detail Panel */}
                {selectedRad && (
                  <div
                    ref={radDetailRef}
                    className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 space-y-4 lg:sticky lg:top-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="h-16 w-16 shrink-0 rounded-2xl border-2 border-cinnabar/35 bg-paper flex items-center justify-center font-hanzi text-4xl font-bold text-cinnabar">
                          {selectedRad.glyph}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="text-base font-bold text-ink">{selectedRad.nameVi}</h2>
                            {selectedRad.isCore && (
                              <span className="rounded-full bg-cinnabar-soft px-2 py-0.5 text-[10px] font-bold text-cinnabar">
                                Cốt lõi HSK
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-semibold text-cinnabar mt-0.5">
                            {selectedRad.pinyin} · {selectedRad.strokes} nét · Bộ #{selectedRad.id}
                          </div>
                          {selectedRad.variants.length > 0 && (
                            <div className="mt-1 text-xs text-ink-secondary">
                              Biến thể hay gặp:{' '}
                              <span className="font-hanzi font-bold text-ink text-sm">
                                {selectedRad.variants.join(' · ')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-line bg-paper p-3.5 space-y-1.5 text-xs">
                      <div className="text-ink leading-relaxed">
                        <strong className="text-ink-muted">Ý nghĩa:</strong> {selectedRad.meaningVi}.
                      </div>
                      <div className="text-ink-secondary">
                        <strong className="text-ink-muted">Vị trí thường đứng:</strong> {selectedRad.position}.
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          jumpToPractice(selectedRad.practiceChar, {
                            char: selectedRad.practiceChar,
                            label: `Chữ mẫu của ${selectedRad.nameVi} (${selectedRad.glyph})`,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cinnabar px-3 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
                      >
                        <PenTool className="h-3.5 w-3.5" /> Tập viết "{selectedRad.practiceChar}"
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMasteredRadical(selectedRad.id)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          progress.masteredRadicals.includes(selectedRad.id)
                            ? 'bg-jade text-white'
                            : 'bg-jade-soft text-jade hover:bg-jade hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {progress.masteredRadicals.includes(selectedRad.id) ? 'Đã thuộc bộ này' : 'Đánh dấu thuộc'}
                      </button>
                    </div>

                    {/* Matching HSK words */}
                    <div className="pt-2 border-t border-line space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-ink">
                          Từ HSK 1–6 chứa bộ này ({radVocabCounts.get(selectedRad.id) ?? 0})
                        </span>
                      </div>

                      <div className="flex overflow-x-auto no-scrollbar gap-1">
                        <button
                          type="button"
                          onClick={() => setRadWordLevelFilter(0)}
                          className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold cursor-pointer ${
                            radWordLevelFilter === 0 ? 'bg-ink text-paper' : 'bg-subtle text-ink-secondary'
                          }`}
                        >
                          Tất cả
                        </button>
                        {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
                          <button
                            key={lv}
                            type="button"
                            onClick={() => setRadWordLevelFilter(lv)}
                            className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold cursor-pointer ${
                              radWordLevelFilter === lv ? 'bg-cinnabar text-white' : 'bg-subtle text-ink-secondary'
                            }`}
                          >
                            HSK {lv}
                          </button>
                        ))}
                      </div>

                      <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
                        {allVocab.length === 0 ? (
                          <p className="text-xs text-ink-muted py-4 text-center">Đang tải danh sách từ HSK…</p>
                        ) : selectedRadWords.length === 0 ? (
                          <p className="text-xs text-ink-muted py-4 text-center">
                            Không có từ nào trong cấp độ đã chọn chứa bộ thủ này.
                          </p>
                        ) : (
                          selectedRadWords.map((w) => (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => jumpToPractice(w.hanzi)}
                              className="w-full text-left flex items-center justify-between gap-2 rounded-xl border border-line bg-paper px-3 py-2 hover:border-cinnabar/45 transition-colors cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-hanzi text-base font-bold text-ink">{w.hanzi}</span>
                                  <span className="text-[11px] font-semibold text-cinnabar">{w.pinyin}</span>
                                  <span className="rounded bg-subtle px-1.5 py-0.5 text-[9px] font-bold text-ink-muted">
                                    HSK {w.level}
                                  </span>
                                </div>
                                <div className="text-[11px] text-ink-secondary truncate">{w.meaning}</div>
                              </div>
                              <PenTool className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* ==================== TAB 3: CHARACTER STRUCTURE & FORMATION ==================== */}
      {activeTab === 'structure' && (
        <div className="space-y-5">
          {/* Sub-tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl border border-line bg-surface p-1 gap-1">
              {(
                [
                  { id: 'structures', label: '12+1 Kiểu kết cấu' },
                  { id: 'formations', label: '4 Phép tạo chữ' },
                  { id: 'quiz', label: 'Mini-Quiz' },
                ] as { id: 'structures' | 'formations' | 'quiz'; label: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStructSubTab(st.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    structSubTab === st.id
                      ? 'bg-ink text-paper'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {structSubTab === 'quiz' && (
            <WritingMiniQuiz
              mode="structure"
              structureData={structureData}
              onClose={() => setStructSubTab('structures')}
              onPracticeChar={(ch) => jumpToPractice(ch)}
            />
          )}

          {structSubTab === 'structures' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: selector grid */}
              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {HANZI_STRUCTURES.map((st) => {
                  const active = st.code === selectedStructCode;
                  const count = structCounts.get(st.code) ?? 0;
                  return (
                    <button
                      key={st.code}
                      type="button"
                      onClick={() => setSelectedStructCode(st.code)}
                      className={`rounded-2xl border p-3 text-left transition-colors cursor-pointer space-y-2 ${
                        active
                          ? 'border-cinnabar bg-cinnabar-soft/45'
                          : 'border-line bg-surface hover:border-cinnabar/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <StructureDiagramSVG code={st.code} size={42} active={active} />
                        <span className="rounded-md bg-paper border border-line px-1.5 py-0.5 font-hanzi text-xs text-ink-muted">
                          {st.idsChar}
                        </span>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-ink leading-tight">{st.nameVi}</div>
                        <div className="text-[10px] text-ink-muted mt-0.5">
                          {count > 0 ? `${count} chữ HSK` : st.nameZh}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Detail card + HSK chars */}
              <div className="lg:col-span-6 rounded-2xl border border-line bg-surface p-5 space-y-4 lg:sticky lg:top-6">
                <div className="flex items-start gap-4">
                  <StructureDiagramSVG code={selectedStructMeta.code} size={68} active />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-lg font-bold text-ink">{selectedStructMeta.nameVi}</h2>
                      <span className="rounded bg-subtle px-2 py-0.5 font-hanzi text-xs text-ink-secondary">
                        {selectedStructMeta.nameZh} · {selectedStructMeta.idsChar}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-cinnabar">{selectedStructMeta.pinyin}</div>
                    <p className="text-xs text-ink-secondary leading-relaxed">{selectedStructMeta.descriptionVi}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-line bg-paper p-3 space-y-1">
                    <div className="font-bold text-indigo">Mẹo căn tỷ lệ trong ô chữ mễ</div>
                    <p className="text-ink-secondary leading-relaxed">{selectedStructMeta.proportionTipVi}</p>
                  </div>
                  <div className="rounded-xl border border-line bg-paper p-3 space-y-1">
                    <div className="font-bold text-jade">Thứ tự viết chuẩn</div>
                    <p className="text-ink-secondary leading-relaxed">{selectedStructMeta.writingOrderTipVi}</p>
                  </div>
                </div>

                {/* Curated examples */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-ink">Chữ mẫu tiêu biểu (bấm để tập viết)</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedStructMeta.examples.map((ex) => (
                      <button
                        key={ex.char}
                        type="button"
                        onClick={() => jumpToPractice(ex.char)}
                        className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-1.5 hover:border-cinnabar hover:bg-cinnabar-soft/30 transition-colors cursor-pointer"
                      >
                        <span className="font-hanzi text-xl font-bold text-ink">{ex.char}</span>
                        <div className="text-left">
                          <div className="text-[10px] font-semibold text-cinnabar leading-none">{ex.pinyin}</div>
                          <div className="text-[10px] text-ink-muted leading-tight">{ex.vi}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* All matching HSK chars */}
                <div className="pt-3 border-t border-line space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-ink">
                      Kho chữ HSK 1–6 thuộc kiểu kết cấu này ({structCounts.get(selectedStructCode) ?? 0})
                    </span>
                    <div className="flex gap-1 overflow-x-auto no-scrollbar">
                      <button
                        type="button"
                        onClick={() => setStructLevelFilter(0)}
                        className={`rounded-md px-2 py-1 text-[10px] font-semibold cursor-pointer ${
                          structLevelFilter === 0 ? 'bg-ink text-paper' : 'bg-subtle text-ink-secondary'
                        }`}
                      >
                        Tất cả
                      </button>
                      {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
                        <button
                          key={lv}
                          type="button"
                          onClick={() => setStructLevelFilter(lv)}
                          className={`rounded-md px-2 py-1 text-[10px] font-semibold cursor-pointer ${
                            structLevelFilter === lv ? 'bg-cinnabar text-white' : 'bg-subtle text-ink-secondary'
                          }`}
                        >
                          {lv}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto pr-1">
                    {matchingStructChars.map(([ch, entry]) => (
                      <button
                        key={ch}
                        type="button"
                        title={`${entry.p} — ${entry.v}`}
                        onClick={() => jumpToPractice(ch)}
                        className="h-11 w-11 rounded-xl border border-line bg-paper flex flex-col items-center justify-center hover:border-cinnabar hover:bg-cinnabar-soft/30 transition-colors cursor-pointer"
                      >
                        <span className="font-hanzi text-lg font-bold text-ink leading-none">{ch}</span>
                        <span className="text-[8px] text-ink-muted truncate max-w-[38px] leading-tight mt-0.5">
                          {entry.p.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                    {matchingStructChars.length === 0 && (
                      <p className="text-xs text-ink-muted py-3">
                        Chưa có chữ ở cấp HSK {structLevelFilter}. Hãy chọn "Tất cả".
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {structSubTab === 'formations' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CHARACTER_FORMATIONS.map((fm) => (
                <div key={fm.code} className="rounded-2xl border border-line bg-surface p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-bold text-ink">{fm.nameVi}</h3>
                        <span className="rounded-full bg-subtle px-2.5 py-0.5 font-hanzi text-xs text-ink-secondary">
                          {fm.nameZh} · {fm.pinyin}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-ink-secondary leading-relaxed">{fm.summaryVi}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-jade/25 bg-jade-soft/30 px-3.5 py-2.5 text-xs text-ink flex items-start gap-2">
                    <Sparkles className="h-4 w-4 text-jade shrink-0 mt-0.5" />
                    <span>{fm.howToRememberVi}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {fm.equations.map((eq) => (
                      <button
                        key={eq.result}
                        type="button"
                        onClick={() => jumpToPractice(eq.result)}
                        className="rounded-xl border border-line bg-paper p-2.5 text-left hover:border-cinnabar/50 transition-colors cursor-pointer space-y-1"
                      >
                        <div className="flex items-center gap-1.5 flex-wrap text-xs">
                          {eq.parts.map((pt, i) => (
                            <span key={i} className="inline-flex items-center gap-1">
                              {i > 0 && <span className="text-ink-muted">+</span>}
                              <span className="font-hanzi text-sm font-semibold text-ink">{pt.glyph}</span>
                            </span>
                          ))}
                          <span className="text-ink-muted">→</span>
                          <span className="font-hanzi text-xl font-bold text-cinnabar">{eq.result}</span>
                        </div>
                        <div className="text-[11px] text-ink-secondary">
                          <strong className="text-ink">{eq.pinyin}</strong> — {eq.vi}
                        </div>
                        <div className="text-[10px] text-ink-muted">
                          {eq.parts.map((pt) => pt.label).join(' + ')}
                        </div>
                      </button>
                    ))}
                  </div>

                  {fm.familyTip && (
                    <div className="rounded-xl border border-cinnabar/30 bg-cinnabar-soft/25 p-3.5 space-y-2.5">
                      <div className="text-xs font-bold text-cinnabar">{fm.familyTip.title}</div>
                      <div className="flex flex-wrap gap-2">
                        {fm.familyTip.members.map((mem) => (
                          <button
                            key={mem.char}
                            type="button"
                            onClick={() => jumpToPractice(mem.char)}
                            className="rounded-xl border border-line bg-surface px-2.5 py-1.5 text-left hover:border-cinnabar cursor-pointer"
                          >
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-hanzi text-lg font-bold text-ink">{mem.char}</span>
                              <span className="text-[10px] font-semibold text-cinnabar">{mem.pinyin}</span>
                            </div>
                            <div className="text-[10px] text-ink-muted">
                              <span className="font-hanzi text-ink">{mem.radical}</span> ({mem.radicalMeaning}) → {mem.vi}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 4: 24 STROKES & 7 RULES ==================== */}
      {activeTab === 'rules' && (
        <div className="space-y-5">
          {/* Sub-tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl border border-line bg-surface p-1 gap-1">
              {(
                [
                  { id: 'rules', label: '7 Quy tắc (+ nét chấm)' },
                  { id: 'strokes', label: '24 Nét chữ Hán' },
                  { id: 'quiz', label: 'Mini-Quiz' },
                ] as { id: 'strokes' | 'rules' | 'quiz'; label: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setRulesSubTab(st.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    rulesSubTab === st.id
                      ? 'bg-ink text-paper'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {rulesSubTab === 'quiz' && (
            <WritingMiniQuiz
              mode="rules"
              structureData={structureData}
              onClose={() => setRulesSubTab('rules')}
              onPracticeChar={(ch) => jumpToPractice(ch)}
            />
          )}

          {rulesSubTab === 'rules' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STROKE_ORDER_RULES.map((rule) => {
                const isHighlighted = highlightedRuleId === rule.id;
                return (
                  <div
                    key={rule.id}
                    className={`rounded-2xl border p-5 space-y-3 transition-colors ${
                      isHighlighted
                        ? 'border-cinnabar bg-cinnabar-soft/30'
                        : 'border-line bg-surface'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cinnabar text-xs font-bold text-white">
                        {rule.order}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-ink">{rule.titleVi}</h3>
                        <div className="text-xs text-ink-muted">
                          <span className="font-hanzi text-ink">{rule.titleZh}</span> ·{' '}
                          <span className="text-cinnabar font-medium">{rule.pinyin}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{rule.summaryVi}</p>

                    <div className="rounded-xl border border-line bg-paper px-3 py-2 text-[11px] text-ink">
                      <strong className="text-jade">Lưu ý:</strong> {rule.tipVi}
                    </div>

                    <div className="pt-1 flex flex-wrap gap-2">
                      {rule.examples.map((ex) => (
                        <button
                          key={`${rule.id}-${ex.char}`}
                          type="button"
                          onClick={() => jumpToPractice(ex.char, { char: ex.char, label: `Áp dụng quy tắc "${rule.titleVi}"` })}
                          className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-1.5 hover:border-cinnabar hover:bg-cinnabar-soft/35 transition-colors cursor-pointer"
                        >
                          <span className="font-hanzi text-lg font-bold text-ink">{ex.char}</span>
                          <div className="text-left">
                            <div className="text-[10px] font-semibold text-cinnabar leading-none">{ex.pinyin}</div>
                            <div className="text-[10px] text-ink-muted leading-tight">{ex.vi}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {rulesSubTab === 'strokes' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: `Tất cả (${HANZI_STROKES.length})` },
                    { id: 'basic', label: '8 Nét cơ bản' },
                    { id: 'compound', label: '16 Nét ghép & biến thể' },
                  ] as { id: 'all' | 'basic' | 'compound'; label: string }[]
                ).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setStrokeGroupFilter(g.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      strokeGroupFilter === g.id
                        ? 'bg-cinnabar text-white'
                        : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredStrokes.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-2xl border border-line bg-surface p-4 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <StrokeDiagramSVG
                        path={st.svgPath}
                        startPoint={st.startPoint}
                        endPoint={st.endPoint}
                        size={60}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-bold text-ink">{st.nameVi}</h3>
                          <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted">
                            {st.group === 'basic' ? 'Cơ bản' : 'Nét ghép'}
                          </span>
                        </div>
                        <div className="text-xs mt-0.5">
                          <span className="font-hanzi font-bold text-ink">{st.nameZh}</span>{' '}
                          <span className="text-cinnabar font-medium">({st.pinyin})</span>
                        </div>
                        <p className="mt-1 text-[11px] text-ink-secondary leading-snug">{st.directionVi}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1 border-t border-line/70">
                      <span className="text-[10px] text-ink-muted self-center mr-1">Viết thử:</span>
                      {st.examples.map((ex) => (
                        <button
                          key={`${st.id}-${ex.char}`}
                          type="button"
                          onClick={() => jumpToPractice(ex.char, { char: ex.char, label: `Luyện "${st.nameVi}" (${st.nameZh})` })}
                          className="inline-flex items-center gap-1 rounded-lg border border-line bg-paper px-2 py-1 text-[11px] hover:border-cinnabar hover:text-cinnabar cursor-pointer"
                        >
                          <span className="font-hanzi font-bold text-ink">{ex.char}</span>
                          <span className="text-ink-muted">{ex.vi}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
