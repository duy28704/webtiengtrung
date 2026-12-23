import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  BookOpenText,
  Bot,
  CheckCircle2,
  ClipboardList,
  Download,
  Eye,
  EyeOff,
  GitCompareArrows,
  Globe,
  LayoutGrid,
  Layers,
  List,
  PenTool,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  WifiOff,
  Zap,
} from 'lucide-react';
import type {
  ExamQuestion,
  HSKLevel,
  Lesson,
  LessonPracticeScope,
  LessonStepTab,
  LessonVocabItem,
  QuestionAnswerState,
  VocabWord,
} from '../types';
import {
  CHAPTERS_BY_LEVEL,
  LESSON_CATALOG,
  TOTAL_LESSONS_COUNT,
  getCatalogByLevel,
} from '../data/lessonCatalog';
import {
  loadLevelCurriculum,
  prefetchAllCurriculumOffline,
} from '../lib/curriculumLoader';
import { gradeQuestion, shuffle } from '../lib/examGenerator';
import { useAppStore } from '../store/useAppStore';
import { getCardStatus, makeCardKey } from '../lib/srs';
import { speakChinese, stopSpeaking } from '../lib/speech';
import { AudioButton } from '../components/AudioButton';
import { InteractiveChineseText } from '../components/InteractiveChineseText';
import { QuestionRenderer } from '../components/exam/QuestionRenderer';

const STEP_META: { id: LessonStepTab; label: string; short: string; stepNum: number }[] = [
  { id: 'vocab', label: '1. Từ vựng', short: 'Từ vựng', stepNum: 1 },
  { id: 'grammar', label: '2. Ngữ pháp', short: 'Ngữ pháp', stepNum: 2 },
  { id: 'dialogue', label: '3. Bài khóa', short: 'Bài khóa', stepNum: 3 },
  { id: 'expand', label: '4. Mở rộng', short: 'Mở rộng', stepNum: 4 },
  { id: 'practice', label: '5. Bài tập', short: 'Bài tập', stepNum: 5 },
  { id: 'summary', label: '6. Tổng kết', short: 'Tổng kết', stepNum: 6 },
];

function normalizeDraftTab(tab: string): LessonStepTab {
  if (tab === 'phonetics' || tab === 'compare') return 'expand';
  if (tab === 'quiz') return 'practice';
  if (['vocab', 'grammar', 'dialogue', 'expand', 'practice', 'summary'].includes(tab)) {
    return tab as LessonStepTab;
  }
  return 'vocab';
}

function shortMeaning(meaning: string): string {
  return (meaning.split(';')[0] ?? meaning).replace(/\([^)]*\)/g, '').trim().slice(0, 56);
}

function buildSweepRound(
  lesson: Lesson,
  appliedSet: Set<string>,
  roundSeed: number
): ExamQuestion[] {
  const allWords = [...lesson.vocabulary, ...(lesson.extendedVocabulary ?? [])];
  const unmastered = allWords.filter((w) => !appliedSet.has(w.hanzi));
  const pool = unmastered.length > 0 ? unmastered : allWords;
  const targets = shuffle(pool).slice(0, 8);
  const questions: ExamQuestion[] = [];

  targets.forEach((w, idx) => {
    const qId = `sweep-${lesson.id}-${roundSeed}-${idx}-${w.hanzi}`;
    const others = shuffle(allWords.filter((x) => x.hanzi !== w.hanzi)).slice(0, 3);
    const kind = idx % 4;

    if (kind === 0 && w.exampleZh && w.exampleZh.includes(w.hanzi) && others.length >= 3) {
      questions.push({
        id: qId,
        category: 'fill',
        level: lesson.level,
        prompt: w.exampleZh.replace(w.hanzi, '___'),
        options: shuffle([w.hanzi, ...others.map((o) => o.hanzi)]),
        answer: w.hanzi,
        pinyin: w.examplePinyin,
        vi: w.exampleVi,
        explanation: `Đáp án đúng: ${w.hanzi} (${w.pinyin}) — ${shortMeaning(w.meaning)}.`,
      });
    } else if (kind === 1 && others.length >= 3) {
      questions.push({
        id: qId,
        category: 'listening',
        level: lesson.level,
        prompt: 'Nghe phát âm và chọn nghĩa đúng:',
        audioText: w.hanzi,
        transcript: w.hanzi,
        options: shuffle([shortMeaning(w.meaning), ...others.map((o) => shortMeaning(o.meaning))]),
        answer: shortMeaning(w.meaning),
        pinyin: w.pinyin,
        vi: w.meaning,
        explanation: `Từ được đọc là "${w.hanzi}" (${w.pinyin}) — ${w.meaning}.`,
      });
    } else if (kind === 2 && others.length >= 3) {
      questions.push({
        id: qId,
        category: 'mcq',
        mcqVariant: 'vi2zh',
        level: lesson.level,
        prompt: 'Chọn chữ Hán đúng cho nghĩa tiếng Việt sau:',
        subText: shortMeaning(w.meaning),
        options: shuffle([w.hanzi, ...others.map((o) => o.hanzi)]),
        answer: w.hanzi,
        pinyin: w.pinyin,
        vi: w.meaning,
        explanation: `${w.hanzi} (${w.pinyin}) nghĩa là "${w.meaning}".`,
      });
    } else if (others.length >= 3) {
      questions.push({
        id: qId,
        category: 'mcq',
        mcqVariant: 'zh2vi',
        level: lesson.level,
        prompt: 'Chọn nghĩa tiếng Việt đúng của từ sau:',
        subText: w.hanzi,
        options: shuffle([shortMeaning(w.meaning), ...others.map((o) => shortMeaning(o.meaning))]),
        answer: shortMeaning(w.meaning),
        pinyin: w.pinyin,
        vi: w.meaning,
        explanation: `${w.hanzi} (${w.pinyin}) nghĩa là "${w.meaning}".`,
      });
    }
  });

  return questions;
}

export function LessonsPage() {
  const {
    selectedLevel,
    setSelectedLevel,
    selectedLessonId,
    setSelectedLessonId,
    progress,
    updateSettings,
    addOrGetCard,
    toggleMasteredWord,
    completeLesson,
    markLessonWordsApplied,
    markLessonMastered,
    setOfflineReadyAt,
    saveLessonDraft,
    toggleBookmarkLesson,
    openWriterFor,
    openAIWithPrompt,
    openFlashcardsForLesson,
    openWritingForLesson,
    openPracticeForLesson,
  } = useAppStore();

  const [levelLessons, setLevelLessons] = useState<Lesson[]>([]);
  const [loadingLesson, setLoadingLesson] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<LessonStepTab>('vocab');
  const [vocabTier, setVocabTier] = useState<'core' | 'extended' | 'all'>('core');
  const [vocabStatus, setVocabStatus] = useState<'all' | 'unmastered' | 'mastered'>('all');
  const [vocabView, setVocabView] = useState<'card' | 'table'>('card');

  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const stopSequenceRef = useRef(false);

  // Practice Step (Step 5) state
  const [practiceSubMode, setPracticeSubMode] = useState<'standard' | 'sweep'>('standard');
  const [exAnswers, setExAnswers] = useState<Record<string, QuestionAnswerState>>({});
  const [exChecked, setExChecked] = useState<Record<string, boolean>>({});
  const [sweepSeed, setSweepSeed] = useState(1);
  const [sweepQs, setSweepQs] = useState<ExamQuestion[]>([]);
  const [sweepAnswers, setSweepAnswers] = useState<Record<string, QuestionAnswerState>>({});
  const [sweepChecked, setSweepChecked] = useState<Record<string, boolean>>({});

  // Offline prefetch state
  const [offlineBusy, setOfflineBusy] = useState(false);
  const [offlineProgress, setOfflineProgress] = useState<{ done: number; total: number } | null>(null);

  const showPinyin = progress.settings.showPinyin;
  const showVi = progress.settings.showVietnamese;

  // Lazy load full lesson JSON only when user opens a lesson
  useEffect(() => {
    if (!selectedLessonId) return;
    const meta = LESSON_CATALOG.find((l) => l.id === selectedLessonId);
    const targetLevel: HSKLevel = meta?.level ?? selectedLevel;
    let alive = true;
    setLoadingLesson(true);
    setLoadError(null);
    loadLevelCurriculum(targetLevel)
      .then((list) => {
        if (alive) setLevelLessons(list);
      })
      .catch((err) => {
        if (alive) setLoadError(err instanceof Error ? err.message : 'Không thể tải bài học.');
      })
      .finally(() => {
        if (alive) setLoadingLesson(false);
      });
    return () => {
      alive = false;
    };
  }, [selectedLessonId, selectedLevel]);

  const activeLesson = useMemo(
    () => (selectedLessonId ? levelLessons.find((l) => l.id === selectedLessonId) : undefined),
    [levelLessons, selectedLessonId]
  );

  // Restore draft tab on lesson switch
  useEffect(() => {
    const draft = progress.lessonDraft;
    if (selectedLessonId && draft && draft.lessonId === selectedLessonId) {
      setActiveTab(normalizeDraftTab(draft.tab));
    } else {
      setActiveTab('vocab');
    }
    setVocabTier('core');
    setVocabStatus('all');
    setReadingAnswers({});
    setExAnswers({});
    setExChecked({});
    setSweepAnswers({});
    setSweepChecked({});
    setPracticeSubMode('standard');
    stopSequenceRef.current = true;
    setPlayingLineIdx(null);
    stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLessonId]);

  // Auto-save lesson draft
  useEffect(() => {
    if (!activeLesson) return;
    saveLessonDraft({
      lessonId: activeLesson.id,
      level: activeLesson.level,
      tab: activeTab,
      quizAnswers: readingAnswers,
      updatedAt: Date.now(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLesson?.id, activeTab]);

  useEffect(() => {
    return () => {
      stopSequenceRef.current = true;
      stopSpeaking();
    };
  }, []);

  const allLessonVocab = useMemo<LessonVocabItem[]>(() => {
    if (!activeLesson) return [];
    return [...activeLesson.vocabulary, ...(activeLesson.extendedVocabulary ?? [])];
  }, [activeLesson]);

  const vocabMap = useMemo(() => {
    const map = new Map<string, LessonVocabItem>();
    for (const v of allLessonVocab) {
      map.set(v.hanzi, v);
    }
    return map;
  }, [allLessonVocab]);

  const appliedSet = useMemo(
    () => new Set(activeLesson ? progress.lessonWordMastery[activeLesson.id] ?? [] : []),
    [activeLesson, progress.lessonWordMastery]
  );

  const startNewSweepRound = useCallback(
    (lesson: Lesson, nextSeed: number) => {
      const used = new Set(progress.lessonWordMastery[lesson.id] ?? []);
      setSweepQs(buildSweepRound(lesson, used, nextSeed));
      setSweepAnswers({});
      setSweepChecked({});
      setSweepSeed(nextSeed);
    },
    [progress.lessonWordMastery]
  );

  useEffect(() => {
    if (activeLesson && practiceSubMode === 'sweep' && sweepQs.length === 0) {
      startNewSweepRound(activeLesson, sweepSeed);
    }
  }, [activeLesson, practiceSubMode, sweepQs.length, sweepSeed, startNewSweepRound]);

  const handleOfflineDownload = async () => {
    if (offlineBusy) return;
    setOfflineBusy(true);
    setOfflineProgress({ done: 0, total: 13 });
    try {
      const res = await prefetchAllCurriculumOffline((done, total) => {
        setOfflineProgress({ done, total });
      });
      if (res.ok) {
        setOfflineReadyAt(new Date().toISOString());
      }
    } finally {
      setOfflineBusy(false);
    }
  };

  const makeLessonScope = (lesson: Lesson): LessonPracticeScope => {
    const words: VocabWord[] = [...lesson.vocabulary, ...(lesson.extendedVocabulary ?? [])].map(
      (v, idx) => ({
        id: v.id ?? `${lesson.id}-w-${idx}`,
        hanzi: v.hanzi,
        pinyin: v.pinyin,
        pinyinPlain: v.pinyin
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase(),
        meaning: v.meaning,
        pos: v.pos ?? '',
        radical: v.radical ?? '',
        level: lesson.level,
        freq: idx + 1,
      })
    );
    return {
      lessonId: lesson.id,
      level: lesson.level,
      unit: lesson.unit,
      title: lesson.title,
      words,
    };
  };

  const playDialogueSequence = () => {
    if (!activeLesson) return;
    if (playingLineIdx !== null) {
      stopSequenceRef.current = true;
      stopSpeaking();
      setPlayingLineIdx(null);
      return;
    }
    stopSequenceRef.current = false;
    const playAt = (idx: number) => {
      if (stopSequenceRef.current || idx >= activeLesson.dialogue.length) {
        setPlayingLineIdx(null);
        return;
      }
      setPlayingLineIdx(idx);
      speakChinese(activeLesson.dialogue[idx].zh, {
        rate: progress.settings.ttsRate,
        voiceURI: progress.settings.voiceURI,
        onEnd: () => {
          if (!stopSequenceRef.current) {
            window.setTimeout(() => playAt(idx + 1), 350);
          }
        },
        onError: () => setPlayingLineIdx(null),
      });
    };
    playAt(0);
  };

  // ==================== CHAPTER-GROUPED OVERVIEW ====================
  if (!selectedLessonId) {
    const chapters = CHAPTERS_BY_LEVEL[selectedLevel];
    const catalogItems = getCatalogByLevel(selectedLevel);
    const totalLevelWords = catalogItems.reduce(
      (sum, item) => sum + item.coreCount + item.extendedCount,
      0
    );

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink">
              Giáo trình HSK 3.0 toàn diện
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              <strong>23 Chương · {TOTAL_LESSONS_COUNT} bài học</strong> · Ứng dụng{' '}
              <strong>100% kho 5.363 từ vựng</strong> theo mô hình 6 bước khép kín.
            </p>
          </div>

          <button
            type="button"
            disabled={offlineBusy}
            onClick={() => void handleOfflineDownload()}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 disabled:opacity-60 ${
              progress.offlineReadyAt && !offlineBusy
                ? 'border-jade/40 bg-jade-soft text-jade'
                : 'border-line bg-surface text-ink hover:border-cinnabar hover:text-cinnabar'
            }`}
          >
            {offlineBusy ? (
              <>
                <Download className="h-4 w-4 animate-bounce" />
                Đang tải Offline ({offlineProgress?.done ?? 0}/{offlineProgress?.total ?? 13})…
              </>
            ) : progress.offlineReadyAt ? (
              <>
                <WifiOff className="h-4 w-4" /> Đã tải sẵn Offline ({TOTAL_LESSONS_COUNT} bài)
              </>
            ) : (
              <>
                <Download className="h-4 w-4" /> Tải sẵn {TOTAL_LESSONS_COUNT} bài Offline
              </>
            )}
          </button>
        </div>

        {/* Offline progress bar */}
        {offlineBusy && offlineProgress && (
          <div className="h-2 rounded-full bg-subtle overflow-hidden">
            <div
              className="h-full bg-jade transition-all duration-300"
              style={{
                width: `${Math.round((offlineProgress.done / offlineProgress.total) * 100)}%`,
              }}
            />
          </div>
        )}

        {/* Level Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 sm:grid sm:grid-cols-6 sm:overflow-visible sm:pb-0">
          {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => {
            const active = selectedLevel === lv;
            const lvItems = getCatalogByLevel(lv);
            const lvWords = lvItems.reduce((s, it) => s + it.coreCount + it.extendedCount, 0);
            return (
              <button
                key={lv}
                type="button"
                onClick={() => setSelectedLevel(lv)}
                className={`shrink-0 min-w-[96px] rounded-xl px-3 py-2.5 text-center border transition-colors cursor-pointer ${
                  active
                    ? 'border-cinnabar bg-cinnabar text-white'
                    : 'border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle'
                }`}
              >
                <div className="text-sm font-bold">HSK {lv}</div>
                <div className={`text-[10px] ${active ? 'text-white/85' : 'text-ink-muted'}`}>
                  {lvItems.length} bài · {lvWords} từ
                </div>
              </button>
            );
          })}
        </div>

        {/* Level Summary Bar */}
        <div className="rounded-xl border border-line bg-surface px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-ink-secondary">
            <strong className="text-ink">HSK {selectedLevel}:</strong> {chapters.length} Chương ·{' '}
            {catalogItems.length} Bài học · Phủ trọn{' '}
            <strong className="text-jade">{totalLevelWords.toLocaleString('vi-VN')} từ</strong>
          </span>
          <span className="text-ink-muted">Tự do chọn bài học bất kỳ (không khóa cứng)</span>
        </div>

        {/* Chapter Groups */}
        <div className="space-y-6">
          {chapters.map((ch) => {
            const chLessons = catalogItems.filter((l) => l.chapter === ch.chapter);
            return (
              <section key={ch.chapter} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cinnabar">
                      Chương {ch.chapter}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-ink">{ch.title}</h2>
                  </div>
                  <span className="text-xs text-ink-muted">{ch.subtitle}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {chLessons.map((lesson) => {
                    const completed = progress.completedLessons.includes(lesson.id);
                    const mastered = progress.masteredLessons.includes(lesson.id);
                    const bookmarked = progress.bookmarkedLessons.includes(lesson.id);
                    const isInProgress =
                      progress.lessonDraft?.lessonId === lesson.id && !completed;
                    const totalWords = lesson.coreCount + lesson.extendedCount;
                    const appliedCount = Math.min(
                      totalWords,
                      (progress.lessonWordMastery[lesson.id] ?? []).length
                    );
                    const pct = totalWords > 0 ? Math.round((appliedCount / totalWords) * 100) : 0;

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className="rounded-2xl border border-line bg-surface p-4 sm:p-5 hover:border-cinnabar/50 transition-all cursor-pointer flex flex-col justify-between gap-3.5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded-lg bg-cinnabar-soft px-2.5 py-0.5 text-xs font-bold text-cinnabar">
                                Bài {lesson.unit}
                              </span>
                              {mastered ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-jade-soft px-2 py-0.5 text-[10px] font-bold text-jade">
                                  <Award className="h-3 w-3" /> Thành thạo 精通
                                </span>
                              ) : completed ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-soft px-2 py-0.5 text-[10px] font-bold text-indigo">
                                  <CheckCircle2 className="h-3 w-3" /> Đã học
                                </span>
                              ) : isInProgress ? (
                                <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-bold text-amber">
                                  Đang học dở
                                </span>
                              ) : null}
                              {lesson.hasCulture && (
                                <span className="rounded-full bg-subtle px-2 py-0.5 text-[10px] font-semibold text-ink-secondary">
                                  Văn hóa
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleBookmarkLesson(lesson.id);
                              }}
                              className={`rounded-lg p-1.5 transition-colors cursor-pointer shrink-0 ${
                                bookmarked
                                  ? 'text-amber bg-amber-soft'
                                  : 'text-ink-muted hover:text-amber hover:bg-subtle'
                              }`}
                              aria-label="Đánh dấu bài học"
                            >
                              <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                            </button>
                          </div>

                          <div className="mt-2.5 font-hanzi text-lg font-bold text-ink">
                            {lesson.titleZh}
                          </div>
                          {showPinyin && (
                            <div className="text-[11px] font-medium text-cinnabar">
                              {lesson.titlePinyin}
                            </div>
                          )}
                          <h3 className="mt-1.5 text-sm sm:text-base font-bold text-ink">
                            {lesson.title}
                          </h3>
                          <p className="mt-1 text-xs text-ink-secondary line-clamp-2 leading-relaxed">
                            {lesson.description}
                          </p>
                        </div>

                        <div className="space-y-2 pt-2.5 border-t border-line">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-ink-muted">
                              {lesson.coreCount} cốt lõi + {lesson.extendedCount} mở rộng
                            </span>
                            <span className="font-semibold text-jade">
                              {appliedCount}/{totalWords} từ ({pct}%)
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                            <div
                              className="h-full rounded-full bg-jade transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== LOADING / ERROR STATE ====================
  if (loadingLesson || !activeLesson) {
    return (
      <div className="space-y-4 max-w-4xl mx-auto">
        <button
          type="button"
          onClick={() => setSelectedLessonId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-cinnabar cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại danh sách bài học
        </button>
        {loadError ? (
          <div className="rounded-2xl border border-cinnabar/40 bg-cinnabar-soft p-6 text-sm text-cinnabar">
            {loadError}
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-surface p-16 text-center text-sm text-ink-muted animate-pulse">
            Đang tải nội dung bài học…
          </div>
        )}
      </div>
    );
  }

  // ==================== ACTIVE 6-STEP LESSON VIEW ====================
  const isCompleted = progress.completedLessons.includes(activeLesson.id);
  const isMastered = progress.masteredLessons.includes(activeLesson.id);
  const totalLessonWords = allLessonVocab.length;
  const appliedCount = Math.min(totalLessonWords, appliedSet.size);
  const masteryPct = totalLessonWords > 0 ? Math.round((appliedCount / totalLessonWords) * 100) : 0;

  const catalogForLevel = getCatalogByLevel(activeLesson.level);
  const curIdx = catalogForLevel.findIndex((l) => l.id === activeLesson.id);
  const prevMeta = curIdx > 0 ? catalogForLevel[curIdx - 1] : null;
  const nextMeta =
    curIdx >= 0 && curIdx < catalogForLevel.length - 1 ? catalogForLevel[curIdx + 1] : null;

  const savedVocabCount = allLessonVocab.filter((v) =>
    Boolean(progress.srsCards[makeCardKey(activeLesson.level, v.hanzi)])
  ).length;
  const allVocabSaved = totalLessonWords > 0 && savedVocabCount === totalLessonWords;

  const handleAddAllToSRS = () => {
    allLessonVocab.forEach((v) => {
      const k = makeCardKey(activeLesson.level, v.hanzi);
      if (!progress.srsCards[k]) {
        addOrGetCard({ ...v, level: activeLesson.level });
      }
    });
  };

  // Filtered vocab list for Step 1
  const filteredVocab = (() => {
    const base =
      vocabTier === 'core'
        ? activeLesson.vocabulary
        : vocabTier === 'extended'
          ? activeLesson.extendedVocabulary ?? []
          : allLessonVocab;
    return base.filter((v) => {
      const k = makeCardKey(activeLesson.level, v.hanzi);
      const isMem = getCardStatus(progress.srsCards[k]) === 'mastered' || appliedSet.has(v.hanzi);
      if (vocabStatus === 'mastered') return isMem;
      if (vocabStatus === 'unmastered') return !isMem;
      return true;
    });
  })();

  const groupedExtended = (() => {
    if (vocabTier !== 'extended') return null;
    const groups = new Map<string, LessonVocabItem[]>();
    for (const v of filteredVocab) {
      const g = v.groupLabel ?? 'Từ vựng mở rộng';
      const arr = groups.get(g) ?? [];
      arr.push(v);
      groups.set(g, arr);
    }
    return Array.from(groups.entries());
  })();

  const handleCheckExercise = (q: ExamQuestion, isSweep: boolean) => {
    const ans = isSweep ? sweepAnswers[q.id] : exAnswers[q.id];
    const g = gradeQuestion(q, ans);
    if (isSweep) {
      setSweepChecked((prev) => ({ ...prev, [q.id]: true }));
    } else {
      setExChecked((prev) => ({ ...prev, [q.id]: true }));
    }
    if (g.isFullyCorrect) {
      const targets: string[] = [];
      if (q.category === 'fill' || q.category === 'order') {
        targets.push(q.answer);
      } else if (q.category === 'word_bank' && q.bankItems) {
        q.bankItems.forEach((b) => targets.push(b.answer));
      } else if (q.category === 'matching' && q.pairs) {
        q.pairs.forEach((p) => targets.push(p.left));
      } else if (q.category === 'listening' && q.audioText) {
        targets.push(q.audioText);
      } else if (q.subText) {
        targets.push(q.subText);
      } else if (q.category === 'mcq' && q.mcqVariant === 'vi2zh') {
        targets.push(q.answer);
      }
      const cleanTargets = targets.filter((t) => vocabMap.has(t));
      if (cleanTargets.length > 0) {
        markLessonWordsApplied(activeLesson.id, cleanTargets, totalLessonWords);
      }
    }
  };

  const renderVocabCard = (v: LessonVocabItem) => {
    const cardKey = makeCardKey(activeLesson.level, v.hanzi);
    const saved = progress.srsCards[cardKey];
    const status = getCardStatus(saved);
    const applied = appliedSet.has(v.hanzi);

    return (
      <div
        key={`${v.hanzi}-${v.isCore ? 'c' : 'e'}`}
        className="rounded-2xl border border-line bg-surface p-4 flex flex-col justify-between gap-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="font-hanzi text-2xl font-bold text-ink">{v.hanzi}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  v.isCore !== false
                    ? 'bg-cinnabar-soft text-cinnabar'
                    : 'bg-indigo-soft text-indigo'
                }`}
              >
                {v.isCore !== false ? 'Cốt lõi' : 'Mở rộng'}
              </span>
              {v.pos && (
                <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                  {v.pos}
                </span>
              )}
              {applied && (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-jade">
                  <CheckCircle2 className="h-3 w-3" /> Đã vận dụng
                </span>
              )}
            </div>
            {showPinyin && <div className="mt-0.5 text-sm font-medium text-cinnabar">{v.pinyin}</div>}
            {showVi && <div className="mt-1 text-sm text-ink-secondary">{v.meaning}</div>}
          </div>
          <AudioButton text={v.hanzi} />
        </div>

        {/* Collocations */}
        {v.collocations && v.collocations.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {v.collocations.slice(0, 2).map((col, i) => (
              <button
                key={i}
                type="button"
                onClick={() =>
                  speakChinese(col.zh, {
                    rate: progress.settings.ttsRate,
                    voiceURI: progress.settings.voiceURI,
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-paper px-2.5 py-1 text-[11px] hover:border-cinnabar/45 cursor-pointer"
                title="Bấm để nghe cụm từ"
              >
                <span className="font-hanzi font-bold text-ink">{col.zh}</span>
                {showPinyin && <span className="text-cinnabar">{col.pinyin}</span>}
                {showVi && <span className="text-ink-muted">· {col.vi}</span>}
              </button>
            ))}
          </div>
        )}

        {/* Example sentence */}
        {v.exampleZh && (
          <div className="rounded-xl bg-paper border border-line/80 px-3 py-2 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-hanzi text-sm font-medium text-ink leading-snug">
                {v.exampleZh}
              </div>
              {showPinyin && v.examplePinyin && (
                <div className="text-[11px] text-cinnabar mt-0.5">{v.examplePinyin}</div>
              )}
              {showVi && v.exampleVi && (
                <div className="text-[11px] text-ink-muted mt-0.5">{v.exampleVi}</div>
              )}
            </div>
            <AudioButton text={v.exampleZh} size="sm" variant="ghost" />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-line">
          <button
            type="button"
            onClick={() => {
              if (saved) toggleMasteredWord({ ...v, level: activeLesson.level });
              else addOrGetCard({ ...v, level: activeLesson.level });
              markLessonWordsApplied(activeLesson.id, [v.hanzi], totalLessonWords);
            }}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
              status === 'mastered'
                ? 'bg-jade-soft text-jade'
                : saved
                  ? 'bg-amber-soft text-amber'
                  : 'bg-subtle text-ink-secondary hover:text-ink'
            }`}
          >
            {status === 'mastered' ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> Đã thuộc
              </>
            ) : saved ? (
              'Đánh dấu thuộc'
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" /> Thêm SRS
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => openWriterFor(v.hanzi)}
            className="inline-flex items-center gap-1 rounded-lg bg-subtle px-2.5 py-1.5 text-[11px] font-semibold text-ink-secondary hover:text-indigo cursor-pointer"
          >
            <PenTool className="h-3.5 w-3.5" /> Tập viết
          </button>
          <button
            type="button"
            onClick={() =>
              openAIWithPrompt({
                mode: 'explain',
                level: activeLesson.level,
                prompt: `Hãy giải thích cách dùng từ "${v.hanzi}" (${v.pinyin} - ${v.meaning}) kèm 3 ví dụ thực tế.`,
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-subtle px-2.5 py-1.5 text-[11px] font-semibold text-ink-secondary hover:text-cinnabar cursor-pointer"
          >
            <Bot className="h-3.5 w-3.5" /> Hỏi AI
          </button>
        </div>
      </div>
    );
  };

  const renderVocabTable = (items: LessonVocabItem[]) => (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full text-left text-xs">
        <thead className="bg-subtle text-ink-muted uppercase tracking-wider text-[10px]">
          <tr>
            <th className="px-3.5 py-2.5">Từ Hán</th>
            <th className="px-3.5 py-2.5">Nghĩa &amp; Cụm ghép</th>
            <th className="px-3.5 py-2.5 hidden sm:table-cell">Ví dụ</th>
            <th className="px-3.5 py-2.5 text-right">Nghe</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {items.map((v) => (
            <tr key={`${v.hanzi}-t`} className="hover:bg-paper/70">
              <td className="px-3.5 py-2.5 align-top whitespace-nowrap">
                <div className="font-hanzi text-base font-bold text-ink">{v.hanzi}</div>
                {showPinyin && <div className="text-[11px] text-cinnabar">{v.pinyin}</div>}
              </td>
              <td className="px-3.5 py-2.5 align-top">
                <div className="text-ink-secondary">{v.meaning}</div>
                {v.collocations && v.collocations[0] && (
                  <div className="mt-0.5 text-[11px] text-ink-muted">
                    <span className="font-hanzi text-ink">{v.collocations[0].zh}</span> (
                    {v.collocations[0].vi})
                  </div>
                )}
              </td>
              <td className="px-3.5 py-2.5 align-top hidden sm:table-cell">
                <div className="font-hanzi text-xs text-ink">{v.exampleZh}</div>
                {showVi && <div className="text-[11px] text-ink-muted">{v.exampleVi}</div>}
              </td>
              <td className="px-3.5 py-2.5 align-top text-right">
                <AudioButton text={v.hanzi} size="sm" variant="ghost" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const hasExpandContent =
    Boolean(activeLesson.phonetics?.length) ||
    Boolean(activeLesson.hanziNotes) ||
    Boolean(activeLesson.wordComparisons?.length) ||
    Boolean(activeLesson.cultureNote);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => setSelectedLessonId(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-cinnabar mb-3 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại danh sách HSK {activeLesson.level}
          </button>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="rounded-md bg-cinnabar-soft px-2 py-0.5 text-xs font-bold text-cinnabar">
              HSK {activeLesson.level} · Chương {activeLesson.chapter ?? 1} · Bài {activeLesson.unit}
            </span>
            {isMastered ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-jade-soft px-2.5 py-0.5 text-xs font-bold text-jade">
                <Award className="h-3.5 w-3.5" /> Thành thạo 精通
              </span>
            ) : isCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-soft px-2.5 py-0.5 text-xs font-bold text-indigo">
                <CheckCircle2 className="h-3.5 w-3.5" /> Đã học
              </span>
            ) : null}
          </div>
          <h1 className="text-2xl font-bold text-ink">{activeLesson.title}</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-hanzi text-lg text-ink-secondary">{activeLesson.titleZh}</span>
            <AudioButton text={activeLesson.titleZh} size="sm" variant="ghost" />
          </div>
          {showPinyin && (
            <div className="text-sm text-cinnabar font-medium">{activeLesson.titlePinyin}</div>
          )}
        </div>

        {/* Display toggles */}
        <div className="sticky top-[60px] z-10 sm:static flex items-center gap-2 rounded-xl sm:rounded-none border border-line sm:border-0 bg-paper/95 sm:bg-transparent backdrop-blur px-2.5 py-2 sm:p-0 shrink-0">
          <button
            type="button"
            onClick={() => toggleBookmarkLesson(activeLesson.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
              progress.bookmarkedLessons.includes(activeLesson.id)
                ? 'border-amber/50 bg-amber-soft text-amber'
                : 'border-line bg-surface text-ink-secondary hover:text-amber'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${
                progress.bookmarkedLessons.includes(activeLesson.id) ? 'fill-current' : ''
              }`}
            />
            <span className="hidden sm:inline">
              {progress.bookmarkedLessons.includes(activeLesson.id) ? 'Đã lưu' : 'Đánh dấu'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ showPinyin: !showPinyin })}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
              showPinyin
                ? 'border-cinnabar/40 bg-cinnabar-soft text-cinnabar'
                : 'border-line bg-surface text-ink-secondary'
            }`}
          >
            {showPinyin ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Pinyin
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ showVietnamese: !showVi })}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
              showVi
                ? 'border-jade/40 bg-jade-soft text-jade'
                : 'border-line bg-surface text-ink-secondary'
            }`}
          >
            {showVi ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Việt
          </button>
        </div>
      </div>

      {/* Live Vocabulary Mastery Strip */}
      <div className="rounded-xl border border-line bg-surface px-4 py-2.5 flex flex-wrap items-center gap-3 text-xs">
        <span className="font-semibold text-ink">
          Tiến độ vận dụng từ vựng bài này: {appliedCount}/{totalLessonWords} từ ({masteryPct}%)
        </span>
        <div className="flex-1 min-w-[120px] h-2 rounded-full bg-subtle overflow-hidden">
          <div
            className="h-full rounded-full bg-jade transition-all duration-300"
            style={{ width: `${masteryPct}%` }}
          />
        </div>
      </div>

      {/* 6-Step Tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 rounded-xl bg-subtle p-1.5 border border-line">
        {STEP_META.map((step) => (
          <button
            key={step.id}
            type="button"
            onClick={() => setActiveTab(step.id)}
            className={`rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === step.id
                ? 'bg-surface text-cinnabar shadow-xs'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <span className="hidden sm:inline">{step.label}</span>
            <span className="sm:hidden">
              {step.stepNum}. {step.short}
            </span>
          </button>
        ))}
      </div>

      {/* ==================== STEP 1: 2-TIER VOCABULARY ==================== */}
      {activeTab === 'vocab' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'core', label: `Từ cốt lõi (${activeLesson.vocabulary.length})` },
                  {
                    id: 'extended',
                    label: `Từ mở rộng (${(activeLesson.extendedVocabulary ?? []).length})`,
                  },
                  { id: 'all', label: `Tất cả (${totalLessonWords})` },
                ] as { id: 'core' | 'extended' | 'all'; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setVocabTier(t.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    vocabTier === t.id
                      ? 'bg-cinnabar text-white'
                      : 'bg-paper border border-line text-ink-secondary hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={vocabStatus}
                onChange={(e) => setVocabStatus(e.target.value as 'all' | 'unmastered' | 'mastered')}
                className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs text-ink focus:outline-none"
              >
                <option value="all">Mọi trạng thái</option>
                <option value="unmastered">Chưa thuộc</option>
                <option value="mastered">Đã thuộc / Vận dụng</option>
              </select>

              <div className="inline-flex rounded-lg border border-line bg-subtle p-0.5">
                <button
                  type="button"
                  onClick={() => setVocabView('card')}
                  className={`rounded-md p-1.5 cursor-pointer ${
                    vocabView === 'card' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted'
                  }`}
                  title="Dạng thẻ chi tiết"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setVocabView('table')}
                  className={`rounded-md p-1.5 cursor-pointer ${
                    vocabView === 'table' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted'
                  }`}
                  title="Dạng bảng gọn"
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={allVocabSaved}
                onClick={handleAddAllToSRS}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer disabled:cursor-default ${
                  allVocabSaved
                    ? 'bg-jade-soft text-jade'
                    : 'bg-jade text-white hover:opacity-90'
                }`}
              >
                {allVocabSaved ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Đã thêm hết
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" /> Thêm cả bài vào SRS
                  </>
                )}
              </button>
            </div>
          </div>

          {groupedExtended ? (
            <div className="space-y-5">
              {groupedExtended.map(([gName, items]) => (
                <div key={gName} className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-indigo flex items-center gap-2">
                    <span>{gName}</span>
                    <span className="rounded-full bg-indigo-soft px-2 py-0.5 text-[10px]">
                      {items.length} từ
                    </span>
                  </h3>
                  {vocabView === 'table' ? (
                    renderVocabTable(items)
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {items.map(renderVocabCard)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : filteredVocab.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center text-sm text-ink-muted">
              Không có từ nào khớp bộ lọc hiện tại.
            </div>
          ) : vocabView === 'table' ? (
            renderVocabTable(filteredVocab)
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredVocab.map(renderVocabCard)}
            </div>
          )}
        </div>
      )}

      {/* ==================== STEP 2: GRAMMAR ==================== */}
      {activeTab === 'grammar' && (
        <div className="space-y-4">
          {activeLesson.grammar.map((g, idx) => (
            <div key={idx} className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cinnabar">
                  Điểm ngữ pháp {idx + 1}
                </span>
                <h3 className="mt-1 text-lg font-bold text-ink">{g.title}</h3>
                <div className="mt-2.5 rounded-xl bg-cinnabar-soft/70 border border-cinnabar/25 px-3.5 sm:px-4 py-2.5 font-mono text-xs sm:text-sm font-semibold text-cinnabar break-words">
                  {g.pattern}
                </div>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">{g.explanation}</p>
              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Ví dụ minh họa (chạm từ gạch chân để tra nhanh)
                </div>
                {g.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-3 rounded-xl bg-paper border border-line p-3.5"
                  >
                    <div>
                      <div className="font-hanzi text-lg font-semibold text-ink">
                        <InteractiveChineseText
                          text={ex.zh}
                          vocabMap={vocabMap}
                          level={activeLesson.level}
                          lessonId={activeLesson.id}
                          totalLessonWords={totalLessonWords}
                        />
                      </div>
                      {showPinyin && <div className="text-xs text-cinnabar mt-0.5">{ex.pinyin}</div>}
                      {showVi && <div className="text-sm text-ink-secondary mt-1">{ex.vi}</div>}
                    </div>
                    <AudioButton text={ex.zh} size="sm" />
                  </div>
                ))}
              </div>
              {g.commonMistake && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber/35 bg-amber-soft/55 px-4 py-3 text-xs sm:text-sm">
                  <AlertTriangle className="h-4 w-4 text-amber shrink-0 mt-0.5" />
                  <div className="text-ink-secondary leading-relaxed">
                    <strong className="text-amber">Lưu ý lỗi hay sai của người Việt:</strong>{' '}
                    {g.commonMistake}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ==================== STEP 3: INTERACTIVE DIALOGUE & READING ==================== */}
      {activeTab === 'dialogue' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-cinnabar/25 bg-cinnabar-soft/45 px-4 py-2.5 text-xs text-ink-secondary flex flex-wrap items-center justify-between gap-2">
            <span>
              💡 <strong>Mẹo:</strong> Chạm vào bất kỳ từ nào có gạch chân nét đứt để tra nhanh Pinyin, nghĩa, cụm ghép &amp; lưu Flashcard ngay tại chỗ!
            </span>
            <button
              type="button"
              onClick={playDialogueSequence}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                playingLineIdx !== null
                  ? 'bg-cinnabar text-white'
                  : 'bg-surface border border-line text-ink hover:bg-cinnabar hover:text-white'
              }`}
            >
              {playingLineIdx !== null ? (
                <>
                  <Square className="h-3.5 w-3.5" /> Dừng đọc
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Đọc cả hội thoại
                </>
              )}
            </button>
          </div>

          <div className="space-y-3">
            {activeLesson.dialogue.map((line, idx) => {
              const active = playingLineIdx === idx;
              const isRight = idx % 2 === 1;
              const showSceneHeader =
                Boolean(line.scene) &&
                (idx === 0 || activeLesson.dialogue[idx - 1].scene !== line.scene);
              return (
                <div key={idx} className="space-y-3">
                  {showSceneHeader && (
                    <div className="flex items-center gap-2 pt-2">
                      <span className="h-px flex-1 bg-line" />
                      <span className="rounded-full border border-cinnabar/25 bg-cinnabar-soft px-3 py-1 text-[11px] font-bold text-cinnabar">
                        {line.scene}
                      </span>
                      <span className="h-px flex-1 bg-line" />
                    </div>
                  )}
                  <div className={`flex ${isRight ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[92%] sm:max-w-[80%] rounded-2xl border p-4 transition-all ${
                        active
                          ? 'border-cinnabar bg-cinnabar-soft/50 ring-2 ring-cinnabar/25'
                          : isRight
                            ? 'border-jade/25 bg-jade-soft/55'
                            : 'border-line bg-surface'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-bold text-ink-muted uppercase tracking-wider">
                            {line.speaker}
                          </span>
                          <div className="mt-1 font-hanzi text-lg sm:text-xl font-medium text-ink leading-relaxed">
                            <InteractiveChineseText
                              text={line.zh}
                              vocabMap={vocabMap}
                              level={activeLesson.level}
                              lessonId={activeLesson.id}
                              totalLessonWords={totalLessonWords}
                            />
                          </div>
                          {showPinyin && (
                            <div className="mt-1 text-xs font-medium text-cinnabar">
                              {line.pinyin}
                            </div>
                          )}
                          {showVi && (
                            <div className="mt-1 text-sm text-ink-secondary">{line.vi}</div>
                          )}
                        </div>
                        <AudioButton text={line.zh} size="sm" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {activeLesson.readingPassage && (
            <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <BookOpenText className="h-4 w-4 text-jade" />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-jade">
                      Bài đọc ứng dụng · 课文
                    </div>
                    <h3 className="text-base font-bold text-ink">
                      {activeLesson.readingPassage.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <AudioButton
                    text={activeLesson.readingPassage.zh}
                    rate={0.75}
                    label="0.75x"
                    size="sm"
                  />
                  <AudioButton
                    text={activeLesson.readingPassage.zh}
                    rate={1.0}
                    label="1.0x"
                    size="sm"
                  />
                </div>
              </div>

              <p className="font-hanzi text-base sm:text-lg leading-[2.1] text-ink whitespace-pre-line">
                <InteractiveChineseText
                  text={activeLesson.readingPassage.zh}
                  vocabMap={vocabMap}
                  level={activeLesson.level}
                  lessonId={activeLesson.id}
                  totalLessonWords={totalLessonWords}
                />
              </p>

              {showPinyin && (
                <p className="text-xs sm:text-sm text-cinnabar leading-relaxed pt-3 border-t border-line whitespace-pre-line">
                  {activeLesson.readingPassage.pinyin}
                </p>
              )}
              {showVi && (
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed pt-3 border-t border-line whitespace-pre-line">
                  <strong className="text-ink">Dịch nghĩa:</strong> {activeLesson.readingPassage.vi}
                </p>
              )}

              {/* Reading Comprehension Questions */}
              {activeLesson.readingPassage.questions &&
                activeLesson.readingPassage.questions.length > 0 && (
                  <div className="pt-4 border-t border-line space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      Câu hỏi hiểu nội dung bài đọc
                    </div>
                    {activeLesson.readingPassage.questions.map((rq, rIdx) => {
                      const picked = readingAnswers[rIdx];
                      const answered = picked !== undefined;
                      const ok = picked === rq.answerIndex;
                      return (
                        <div
                          key={rIdx}
                          className="rounded-xl border border-line bg-paper p-4 space-y-2.5"
                        >
                          <div className="text-sm font-bold text-ink">
                            Câu {rIdx + 1}: <span className="font-hanzi-sans">{rq.question}</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {rq.options.map((opt, oIdx) => {
                              let cls = 'border-line bg-surface text-ink hover:bg-subtle';
                              if (answered) {
                                if (oIdx === rq.answerIndex) {
                                  cls = 'border-jade bg-jade-soft text-jade font-semibold';
                                } else if (oIdx === picked) {
                                  cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                                } else {
                                  cls = 'border-line bg-surface text-ink-muted opacity-65';
                                }
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  disabled={answered}
                                  onClick={() =>
                                    setReadingAnswers((prev) => ({ ...prev, [rIdx]: oIdx }))
                                  }
                                  className={`rounded-xl border px-3 py-2 text-left text-xs sm:text-sm cursor-pointer disabled:cursor-default ${cls}`}
                                >
                                  <span className="font-bold mr-1.5">
                                    {String.fromCharCode(65 + oIdx)}.
                                  </span>
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div
                              className={`rounded-lg px-3 py-2 text-xs ${
                                ok ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
                              }`}
                            >
                              <strong>{ok ? 'Chính xác!' : 'Chưa đúng.'}</strong> {rq.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
            </section>
          )}
        </div>
      )}

      {/* ==================== STEP 4: EXPAND (PHONETICS / HANZI / COMPARE / CULTURE) ==================== */}
      {activeTab === 'expand' && (
        <div className="space-y-6">
          {!hasExpandContent && (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center text-sm text-ink-muted">
              Bài học này chưa có mục mở rộng thêm. Hãy chuyển sang Bước 5 (Bài tập).
            </div>
          )}

          {/* Phonetics (HSK 1) */}
          {activeLesson.phonetics && activeLesson.phonetics.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4 text-cinnabar" />
                <h2 className="text-base font-bold text-ink">Phần Phát âm (拼音)</h2>
              </div>
              {activeLesson.phonetics.map((pt, idx) => (
                <div key={idx} className="rounded-2xl border border-line bg-surface p-5 space-y-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-ink">{pt.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {pt.explanation}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {pt.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-2.5 rounded-xl border border-line bg-paper px-3.5 py-2.5"
                      >
                        <div>
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-hanzi text-lg font-bold text-ink">{ex.zh}</span>
                            <span className="text-xs font-semibold text-cinnabar">{ex.pinyin}</span>
                          </div>
                          {ex.vi && <div className="text-xs text-ink-muted mt-0.5">{ex.vi}</div>}
                        </div>
                        <AudioButton text={ex.zh.replace(/\s*\(.*?\)/g, '')} size="sm" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Hanzi Notes (HSK 1) */}
          {activeLesson.hanziNotes && (
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <PenTool className="h-4 w-4 text-indigo" />
                <h2 className="text-base font-bold text-ink">Phần Chữ Hán (汉字)</h2>
              </div>

              {activeLesson.hanziNotes.strokes && activeLesson.hanziNotes.strokes.length > 0 && (
                <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
                  <h3 className="text-sm font-bold text-ink">Các nét cơ bản mới</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {activeLesson.hanziNotes.strokes.map((st, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => openWriterFor(st.example)}
                        className="inline-flex items-center gap-2.5 rounded-xl border border-line bg-paper px-3.5 py-2.5 hover:border-indigo cursor-pointer"
                      >
                        <span className="font-hanzi text-2xl font-bold text-indigo leading-none">
                          {st.symbol}
                        </span>
                        <div className="text-left">
                          <div className="text-xs font-semibold text-ink">{st.name}</div>
                          <div className="text-[11px] text-ink-muted">
                            Ví dụ: <span className="font-hanzi font-bold text-ink">{st.example}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeLesson.hanziNotes.singleChars && activeLesson.hanziNotes.singleChars.length > 0 && (
                <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
                  <h3 className="text-sm font-bold text-ink">Chữ độc thể (chạm để Tập viết)</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                    {activeLesson.hanziNotes.singleChars.map((sc) => (
                      <button
                        key={sc.char}
                        type="button"
                        onClick={() => openWriterFor(sc.char)}
                        className="flex flex-col items-center gap-1 rounded-xl border border-line bg-paper p-3 hover:border-indigo hover:bg-indigo-soft/30 cursor-pointer"
                      >
                        <span className="font-hanzi text-3xl font-bold text-ink">{sc.char}</span>
                        <span className="text-xs font-semibold text-cinnabar">{sc.pinyin}</span>
                        <span className="text-[11px] text-ink-muted text-center">{sc.meaning}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeLesson.hanziNotes.strokeOrderRule && (
                <div className="rounded-2xl border border-line bg-surface p-5 space-y-2.5">
                  <h3 className="text-sm font-bold text-ink">
                    {activeLesson.hanziNotes.strokeOrderRule.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary">
                    {activeLesson.hanziNotes.strokeOrderRule.rule}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeLesson.hanziNotes.strokeOrderRule.examples.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => openWriterFor(ch)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo/30 bg-indigo-soft/40 px-3 py-1.5 text-sm font-hanzi font-bold text-indigo cursor-pointer"
                      >
                        <PenTool className="h-3.5 w-3.5" /> {ch}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeLesson.hanziNotes.structureRule && (
                <div className="rounded-2xl border border-line bg-surface p-5 space-y-2.5">
                  <h3 className="text-sm font-bold text-ink">
                    {activeLesson.hanziNotes.structureRule.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary">
                    {activeLesson.hanziNotes.structureRule.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeLesson.hanziNotes.structureRule.examples.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => openWriterFor(ch)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo/30 bg-indigo-soft/40 px-3 py-1.5 text-sm font-hanzi font-bold text-indigo cursor-pointer"
                      >
                        <PenTool className="h-3.5 w-3.5" /> {ch}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeLesson.hanziNotes.radicals && activeLesson.hanziNotes.radicals.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeLesson.hanziNotes.radicals.map((rad, idx) => (
                    <div key={idx} className="rounded-2xl border border-line bg-surface p-5 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-soft font-hanzi text-2xl font-bold text-indigo shrink-0">
                          {rad.radical}
                        </span>
                        <div>
                          <div className="text-sm font-bold text-ink">{rad.name}</div>
                          <div className="text-xs text-ink-secondary">{rad.meaning}</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {rad.examples.map((ex) => (
                          <button
                            key={ex.zh}
                            type="button"
                            onClick={() => openWriterFor(ex.zh)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-1.5 text-xs hover:border-indigo cursor-pointer"
                          >
                            <span className="font-hanzi text-base font-bold text-ink">{ex.zh}</span>
                            <span className="text-cinnabar font-medium">{ex.pinyin}</span>
                            <span className="text-ink-muted">· {ex.vi}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Word Comparisons (HSK 2-6) */}
          {activeLesson.wordComparisons && activeLesson.wordComparisons.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <GitCompareArrows className="h-4 w-4 text-indigo" />
                <h2 className="text-base font-bold text-ink">Phân biệt từ gần nghĩa</h2>
              </div>
              {activeLesson.wordComparisons.map((cmp, idx) => (
                <div key={idx} className="rounded-2xl border border-line bg-surface p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[0, 1].map((side) => (
                      <div
                        key={side}
                        className={`rounded-xl border p-4 space-y-2 ${
                          side === 0
                            ? 'border-cinnabar/30 bg-cinnabar-soft/30'
                            : 'border-jade/30 bg-jade-soft/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="font-hanzi text-2xl font-bold text-ink">
                              {cmp.words[side]}
                            </span>
                            {showPinyin && (
                              <span className="ml-2 text-xs font-semibold text-cinnabar">
                                {cmp.pinyins[side]}
                              </span>
                            )}
                          </div>
                          <AudioButton text={cmp.words[side]} size="sm" />
                        </div>
                        <div className="rounded-lg bg-surface/90 border border-line/70 px-3 py-2 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-hanzi text-sm font-medium text-ink">
                              {cmp.examples[side].zh}
                            </div>
                            {showPinyin && (
                              <div className="text-[11px] text-cinnabar mt-0.5">
                                {cmp.examples[side].pinyin}
                              </div>
                            )}
                            {showVi && (
                              <div className="text-xs text-ink-secondary mt-0.5">
                                {cmp.examples[side].vi}
                              </div>
                            )}
                          </div>
                          <AudioButton text={cmp.examples[side].zh} size="sm" variant="ghost" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl bg-paper border border-line px-4 py-3 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    <strong className="text-ink">Điểm khác biệt chính:</strong> {cmp.difference}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Culture Note */}
          {activeLesson.cultureNote && (
            <section className="rounded-2xl border border-amber/40 bg-amber-soft/45 p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber">
                <Globe className="h-4 w-4 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Góc Văn hóa Trung Quốc
                </span>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-ink">
                  {activeLesson.cultureNote.title}
                </h3>
                <div className="font-hanzi text-sm font-semibold text-cinnabar mt-0.5">
                  {activeLesson.cultureNote.titleZh}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {activeLesson.cultureNote.content}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary list-disc pl-5">
                {activeLesson.cultureNote.tips.map((tip, i) => (
                  <li key={i} className="leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* ==================== STEP 5: INTEGRATED EXERCISES + 100% VOCAB SWEEP ==================== */}
      {activeTab === 'practice' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setPracticeSubMode('standard')}
              className={`text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                practiceSubMode === 'standard'
                  ? 'border-cinnabar bg-cinnabar-soft/50'
                  : 'border-line bg-surface hover:bg-subtle'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-cinnabar">
                <ClipboardList className="h-4 w-4" /> (A) Bộ bài tập chuẩn của bài
              </div>
              <p className="text-xs text-ink-secondary mt-1">
                {(activeLesson.exercises ?? []).length} bài tập đa dạng (Ngân hàng từ, Sắp xếp câu, Ghép cặp, Nghe, Điền từ &amp; MCQ).
              </p>
            </button>

            <button
              type="button"
              onClick={() => setPracticeSubMode('sweep')}
              className={`text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                practiceSubMode === 'sweep'
                  ? 'border-jade bg-jade-soft/50'
                  : 'border-line bg-surface hover:bg-subtle'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-jade">
                <Zap className="h-4 w-4" /> (B) Quét sạch 100% từ vựng bài này
              </div>
              <p className="text-xs text-ink-secondary mt-1">
                Đã vận dụng <strong>{appliedCount}/{totalLessonWords} từ ({masteryPct}%)</strong>. Tự xoay vòng tới khi thuộc hết!
              </p>
            </button>
          </div>

          {practiceSubMode === 'standard' ? (
            <div className="space-y-4">
              {(activeLesson.exercises ?? []).map((q) => {
                const checked = Boolean(exChecked[q.id]);
                const g = gradeQuestion(q, exAnswers[q.id]);
                return (
                  <div key={q.id} className="space-y-2">
                    <QuestionRenderer
                      question={q}
                      answer={exAnswers[q.id]}
                      onChange={(next) => setExAnswers((prev) => ({ ...prev, [q.id]: next }))}
                      mode="practice"
                      checked={checked}
                      showPinyin={showPinyin}
                    />
                    {!checked && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={!g.isAnswered}
                          onClick={() => handleCheckExercise(q, false)}
                          className="rounded-xl bg-indigo px-4 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40 cursor-pointer"
                        >
                          Kiểm tra câu này
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4">
                <span className="text-xs sm:text-sm text-ink-secondary">
                  Đã kiểm tra:{' '}
                  <strong className="text-ink">
                    {Object.keys(exChecked).length}/{(activeLesson.exercises ?? []).length}
                  </strong>{' '}
                  câu
                </span>
                <button
                  type="button"
                  onClick={() => {
                    (activeLesson.exercises ?? []).forEach((q) => handleCheckExercise(q, false));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-jade px-4 py-2.5 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" /> Chấm tất cả
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-jade/35 bg-jade-soft/35 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm">
                  <div className="font-bold text-ink">
                    Vòng quét #{sweepSeed} — Còn{' '}
                    <span className="text-cinnabar">
                      {Math.max(0, totalLessonWords - appliedCount)}
                    </span>{' '}
                    từ chưa vận dụng
                  </div>
                  <div className="text-xs text-ink-secondary mt-0.5">
                    Mỗi câu trả lời đúng sẽ tự động đánh dấu từ đó là “Đã vận dụng” trong bài học!
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startNewSweepRound(activeLesson, sweepSeed + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-jade px-4 py-2 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Tạo vòng 8 câu mới
                </button>
              </div>

              {sweepQs.map((q) => {
                const checked = Boolean(sweepChecked[q.id]);
                const g = gradeQuestion(q, sweepAnswers[q.id]);
                return (
                  <div key={q.id} className="space-y-2">
                    <QuestionRenderer
                      question={q}
                      answer={sweepAnswers[q.id]}
                      onChange={(next) => setSweepAnswers((prev) => ({ ...prev, [q.id]: next }))}
                      mode="practice"
                      checked={checked}
                      showPinyin={showPinyin}
                    />
                    {!checked && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={!g.isAnswered}
                          onClick={() => handleCheckExercise(q, true)}
                          className="rounded-xl bg-indigo px-4 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40 cursor-pointer"
                        >
                          Kiểm tra
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== STEP 6: SUMMARY & 1-CLICK LAUNCHERS ==================== */}
      {activeTab === 'summary' && (
        <div className="space-y-5">
          <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cinnabar">
                  <Sparkles className="h-3.5 w-3.5" /> Tổng kết Bài {activeLesson.unit}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-ink">{activeLesson.title}</h2>
                <p className="text-xs sm:text-sm text-ink-secondary">
                  Đã vận dụng <strong>{appliedCount}/{totalLessonWords}</strong> từ vựng ({masteryPct}%) ·{' '}
                  Đã lưu Flashcard SRS: <strong>{savedVocabCount}/{totalLessonWords}</strong> từ
                </p>
              </div>

              <div
                className={`shrink-0 rounded-2xl border-2 px-5 py-3 text-center ${
                  isMastered
                    ? 'border-jade bg-jade-soft text-jade'
                    : isCompleted
                      ? 'border-indigo bg-indigo-soft text-indigo'
                      : 'border-line bg-paper text-ink-muted'
                }`}
              >
                <div className="text-2xl font-bold font-mono">{masteryPct}%</div>
                <div className="text-[11px] font-bold uppercase mt-0.5">
                  {isMastered ? 'Thành thạo 精通' : isCompleted ? 'Đã học' : 'Đang học'}
                </div>
              </div>
            </div>

            <div className="h-2.5 rounded-full bg-subtle overflow-hidden">
              <div
                className="h-full rounded-full bg-jade transition-all duration-300"
                style={{ width: `${masteryPct}%` }}
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => completeLesson(activeLesson.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer ${
                  isCompleted
                    ? 'bg-indigo-soft text-indigo'
                    : 'bg-cinnabar text-white hover:bg-cinnabar-hover'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? 'Đã đánh dấu Đã học' : 'Đánh dấu Đã học xong'}
              </button>
              <button
                type="button"
                onClick={() => markLessonMastered(activeLesson.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer ${
                  isMastered
                    ? 'bg-jade-soft text-jade'
                    : 'bg-jade text-white hover:opacity-90'
                }`}
              >
                <Award className="h-4 w-4" />
                {isMastered ? 'Đã đạt Thành thạo 精通' : 'Đánh dấu Thành thạo (≥80%)'}
              </button>
            </div>
          </div>

          {/* 3 Cross-Module 1-Click Launchers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <button
              type="button"
              onClick={() => openFlashcardsForLesson(makeLessonScope(activeLesson))}
              className="text-left rounded-2xl border border-line bg-surface p-5 hover:border-cinnabar/50 transition-colors cursor-pointer space-y-2"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cinnabar-soft text-cinnabar">
                <Layers className="h-5 w-5" />
              </span>
              <div className="text-sm font-bold text-ink">Ôn Flashcard riêng bài này</div>
              <p className="text-xs text-ink-secondary">
                Học {totalLessonWords} từ (cốt lõi + mở rộng) bằng thẻ 3D có ảnh minh họa &amp; SM-2.
              </p>
            </button>

            <button
              type="button"
              onClick={() => openWritingForLesson(makeLessonScope(activeLesson))}
              className="text-left rounded-2xl border border-line bg-surface p-5 hover:border-indigo/50 transition-colors cursor-pointer space-y-2"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-soft text-indigo">
                <PenTool className="h-5 w-5" />
              </span>
              <div className="text-sm font-bold text-ink">Tập viết từ vựng bài này</div>
              <p className="text-xs text-ink-secondary">
                Mở HanziWriter lọc sẵn đúng {totalLessonWords} từ của Bài {activeLesson.unit}.
              </p>
            </button>

            <button
              type="button"
              onClick={() => openPracticeForLesson(makeLessonScope(activeLesson))}
              className="text-left rounded-2xl border border-line bg-surface p-5 hover:border-jade/50 transition-colors cursor-pointer space-y-2"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-jade-soft text-jade">
                <BookOpen className="h-5 w-5" />
              </span>
              <div className="text-sm font-bold text-ink">Phòng Luyện tập bài này</div>
              <p className="text-xs text-ink-secondary">
                Sinh đề luyện tự do 8 dạng bài dùng đúng vốn từ vựng của Bài {activeLesson.unit}.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* Prev / Next Lesson Footer */}
      {(prevMeta || nextMeta) && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-2">
          {prevMeta ? (
            <button
              type="button"
              onClick={() => {
                setSelectedLessonId(prevMeta.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-xs sm:text-sm font-semibold text-ink hover:border-cinnabar/50 cursor-pointer text-left"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-ink-muted" />
              <span className="truncate">
                Bài {prevMeta.unit}: {prevMeta.title}
              </span>
            </button>
          ) : (
            <div />
          )}
          {nextMeta && (
            <button
              type="button"
              onClick={() => {
                setSelectedLessonId(nextMeta.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-between sm:justify-end gap-2 rounded-xl bg-cinnabar px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-cinnabar-hover cursor-pointer text-right"
            >
              <span className="truncate">
                Bài {nextMeta.unit}: {nextMeta.title}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
