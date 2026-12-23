import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenText,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Flag,
  Headphones,
  Layers,
  Link2,
  ListChecks,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Shuffle,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ExamQuestion,
  ExerciseCategory,
  HSKLevel,
  PracticeDraft,
  QuestionAnswerState,
} from '../types';
import { loadLevelVocab } from '../lib/vocabLoader';
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  generateExamQuestions,
  gradeQuestion,
} from '../lib/examGenerator';
import { useAppStore } from '../store/useAppStore';
import { QuestionRenderer } from '../components/exam/QuestionRenderer';

const CATEGORY_ICONS: Record<ExerciseCategory, typeof ListChecks> = {
  mcq: ListChecks,
  fill: PenLine,
  word_bank: Layers,
  order: Shuffle,
  matching: Link2,
  passage_cloze: FileText,
  reading_comp: BookOpenText,
  listening: Headphones,
  pinyin_write: PenLine,
  essay: FileText,
};

function formatTimeAgo(ts: number): string {
  const diffMin = Math.floor((Date.now() - ts) / 60000);
  if (diffMin < 1) return 'vừa xong';
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `${diffH} giờ trước`;
  return new Date(ts).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
}

export function PracticePage() {
  const {
    selectedLevel,
    setSelectedLevel,
    lessonScope,
    clearLessonScope,
    progress,
    savePracticeDraft,
    recordExamResult,
  } = useAppStore();

  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [selectedCats, setSelectedCats] = useState<ExerciseCategory[]>(ALL_CATEGORIES);
  const [questionCount, setQuestionCount] = useState(8);
  const [loading, setLoading] = useState(false);

  const [sessionId, setSessionId] = useState<string>('');
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuestionAnswerState>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [onlyFlagged, setOnlyFlagged] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [startedAt, setStartedAt] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const draft = progress.practiceDraft;

  // Auto-save practice draft on every state change while running
  useEffect(() => {
    if (phase !== 'running' || questions.length === 0) return;
    const nextDraft: PracticeDraft = {
      id: sessionId || `prac-${Date.now()}`,
      level: selectedLevel,
      categories: selectedCats,
      questions,
      answers,
      checkedMap,
      flaggedIds,
      currentIdx,
      showPinyin,
      updatedAt: Date.now(),
    };
    savePracticeDraft(nextDraft);
  }, [
    phase,
    sessionId,
    selectedLevel,
    selectedCats,
    questions,
    answers,
    checkedMap,
    flaggedIds,
    currentIdx,
    showPinyin,
    savePracticeDraft,
  ]);

  const toggleCategory = (cat: ExerciseCategory) => {
    setSelectedCats((prev) => {
      if (prev.includes(cat)) {
        if (prev.length === 1) return prev;
        return prev.filter((c) => c !== cat);
      }
      return [...prev, cat];
    });
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const startNewPractice = async () => {
    setLoading(true);
    try {
      const vocab =
        lessonScope && lessonScope.words.length >= 4
          ? lessonScope.words
          : await loadLevelVocab(selectedLevel);
      const qs = generateExamQuestions({
        level: selectedLevel,
        categories: selectedCats,
        count: questionCount,
        vocab,
      });
      setSessionId(`prac-${Date.now()}`);
      setQuestions(qs);
      setAnswers({});
      setCheckedMap({});
      setFlaggedIds([]);
      setOnlyFlagged(false);
      setCurrentIdx(0);
      setStartedAt(Date.now());
      setPhase('running');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } finally {
      setLoading(false);
    }
  };

  const resumePractice = () => {
    if (!draft) return;
    setSessionId(draft.id);
    setSelectedLevel(draft.level);
    setSelectedCats(draft.categories);
    setQuestions(draft.questions);
    setAnswers(draft.answers);
    setCheckedMap(draft.checkedMap);
    setFlaggedIds(draft.flaggedIds);
    setOnlyFlagged(false);
    setShowPinyin(draft.showPinyin);
    setCurrentIdx(Math.min(draft.currentIdx, Math.max(0, draft.questions.length - 1)));
    setStartedAt(Date.now());
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const scoreTotals = useMemo(() => {
    let correctPts = 0;
    let totalPts = 0;
    const byCat: Partial<Record<ExerciseCategory, { correct: number; total: number }>> = {};
    for (const q of questions) {
      const g = gradeQuestion(q, answers[q.id]);
      correctPts += g.correct;
      totalPts += g.total;
      const prev = byCat[q.category] ?? { correct: 0, total: 0 };
      byCat[q.category] = { correct: prev.correct + g.correct, total: prev.total + g.total };
    }
    return {
      correctPts,
      totalPts,
      percent: totalPts > 0 ? Math.round((correctPts / totalPts) * 100) : 0,
      byCat,
    };
  }, [answers, questions]);

  const finishPractice = () => {
    const dur = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    setDurationSec(dur);
    savePracticeDraft(null);
    recordExamResult({
      id: `prac-${Date.now()}`,
      level: selectedLevel,
      mode: 'practice',
      total: scoreTotals.totalPts,
      correct: scoreTotals.correctPts,
      scorePercent: scoreTotals.percent,
      durationSec: dur,
      date: new Date().toISOString(),
    });
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== SETUP ====================
  if (phase === 'setup') {
    const draftAnswered = draft
      ? draft.questions.filter((q) => gradeQuestion(q, draft.answers[q.id]).isAnswered).length
      : 0;

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Luyện bài tập HSK 3.0</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Luyện tập tự do không bấm giờ theo 8 dạng bài. Có nút <strong>Kiểm tra ngay</strong>, bật/tắt Pinyin, tự động lưu tiến độ và cắm cờ câu hỏi khó.
          </p>
        </div>

        {lessonScope && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-indigo/35 bg-indigo-soft/55 px-4 py-3 text-xs sm:text-sm">
            <div className="text-ink">
              <span className="font-bold text-indigo">Luyện tập theo bài học:</span> HSK {lessonScope.level} · Bài{' '}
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

        {/* Resume Draft Banner */}
        {draft && (
          <div className="rounded-2xl border border-amber/40 bg-amber-soft/75 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber">
                <Pause className="h-3.5 w-3.5" />
                Bài luyện tập đang làm dở
              </div>
              <div className="text-sm font-bold text-ink">
                HSK {draft.level} · Đã trả lời {draftAnswered}/{draft.questions.length} bài
                {draft.flaggedIds.length > 0 && ` · ${draft.flaggedIds.length} câu cắm cờ`}
              </div>
              <div className="text-xs text-ink-secondary">
                Tự động lưu {formatTimeAgo(draft.updatedAt)}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={resumePractice}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cinnabar px-4 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> Tiếp tục làm
              </button>
              <button
                type="button"
                onClick={() => savePracticeDraft(null)}
                className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-line bg-surface text-ink-muted hover:text-cinnabar cursor-pointer"
                title="Xóa bản nháp"
                aria-label="Xóa bản nháp"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-6 space-y-6">
          {/* 1. Level */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              1. Chọn cấp độ HSK 3.0
            </label>
            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 sm:grid sm:grid-cols-6 sm:overflow-visible sm:pb-0">
              {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setSelectedLevel(lv)}
                  className={`shrink-0 min-w-[76px] rounded-xl py-2.5 px-3 text-sm font-bold border transition-colors cursor-pointer ${
                    selectedLevel === lv
                      ? 'border-cinnabar bg-cinnabar text-white'
                      : 'border-line bg-paper text-ink hover:bg-subtle'
                  }`}
                >
                  HSK {lv}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Categories */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                2. Chọn dạng bài tập ({selectedCats.length}/8)
              </label>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setSelectedCats(ALL_CATEGORIES)}
                  className="rounded-md bg-subtle px-2 py-1 font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                >
                  Tất cả
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCats(['fill', 'word_bank', 'passage_cloze', 'reading_comp'])
                  }
                  className="rounded-md bg-subtle px-2 py-1 font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                >
                  Đọc &amp; Điền từ
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCats(['mcq', 'order', 'matching', 'listening'])}
                  className="rounded-md bg-subtle px-2 py-1 font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                >
                  Trắc nghiệm &amp; Nghe
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {ALL_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat];
                const active = selectedCats.includes(cat);
                const meta = CATEGORY_META[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-cinnabar bg-cinnabar-soft/55'
                        : 'border-line bg-paper hover:bg-subtle opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon className={`h-4 w-4 ${active ? 'text-cinnabar' : 'text-ink-muted'}`} />
                      <span
                        className={`h-4 w-4 rounded-full border flex items-center justify-center text-[10px] font-bold ${
                          active
                            ? 'border-cinnabar bg-cinnabar text-white'
                            : 'border-line bg-surface'
                        }`}
                      >
                        {active ? '✓' : ''}
                      </span>
                    </div>
                    <div className="mt-2 text-xs font-bold text-ink">{meta.shortLabel}</div>
                    <div className="mt-0.5 text-[11px] text-ink-muted leading-snug">{meta.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Count */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              3. Số lượng bài luyện tập
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[5, 8, 12, 20].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setQuestionCount(c)}
                  className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                    questionCount === c
                      ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                      : 'border-line bg-paper text-ink-secondary'
                  }`}
                >
                  {c} bài
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void startNewPractice()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-jade py-3.5 text-sm font-bold text-white hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            {loading ? 'Đang tạo bộ bài tập…' : `Bắt đầu luyện tập HSK ${selectedLevel}`}
          </button>
        </div>
      </div>
    );
  }

  // ==================== RESULT ====================
  if (phase === 'result') {
    const pass = scoreTotals.percent >= 60;
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8 text-center space-y-4">
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
              pass ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
            }`}
          >
            <Award className="h-9 w-9" />
          </div>
          <h2 className="text-2xl font-bold text-ink">Hoàn thành phiên luyện tập!</h2>
          <div className="text-4xl font-bold">
            <span className={pass ? 'text-jade' : 'text-cinnabar'}>{scoreTotals.percent}%</span>
          </div>
          <p className="text-sm text-ink-secondary">
            Đúng <strong>{scoreTotals.correctPts}/{scoreTotals.totalPts}</strong> ý · Thời gian:{' '}
            {Math.floor(durationSec / 60)} phút {durationSec % 60} giây
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => void startNewPractice()}
              className="inline-flex items-center gap-2 rounded-xl bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" /> Luyện bộ mới
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:bg-subtle cursor-pointer"
            >
              Đổi cấp độ / dạng bài
            </button>
          </div>
        </div>

        {/* Category breakdown */}
        <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
          <h3 className="text-sm font-bold text-ink">Thống kê theo từng dạng bài</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(
              Object.entries(scoreTotals.byCat) as [
                ExerciseCategory,
                { correct: number; total: number },
              ][]
            ).map(([cat, stat]) => {
              const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
              return (
                <div key={cat} className="rounded-xl bg-paper border border-line p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink">{CATEGORY_META[cat].shortLabel}</span>
                    <span className={pct >= 60 ? 'font-bold text-jade' : 'font-bold text-cinnabar'}>
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-subtle overflow-hidden">
                    <div
                      className={`h-full rounded-full ${pct >= 60 ? 'bg-jade' : 'bg-cinnabar'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-ink">Xem lại đáp án &amp; Giải thích</h3>
          {questions.map((q, idx) => {
            const g = gradeQuestion(q, answers[q.id]);
            return (
              <div key={q.id} className="rounded-2xl border border-line bg-surface p-4 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-bold text-ink">
                    <span className="mr-2 rounded bg-subtle px-1.5 py-0.5 text-[11px] font-medium text-ink-muted">
                      {CATEGORY_META[q.category].shortLabel}
                    </span>
                    Bài {idx + 1}: <span className="font-hanzi-sans">{q.passageTitle ?? q.prompt}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold shrink-0 ${
                      g.isFullyCorrect
                        ? 'bg-jade-soft text-jade'
                        : 'bg-cinnabar-soft text-cinnabar'
                    }`}
                  >
                    {g.isFullyCorrect ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {g.correct}/{g.total}
                  </span>
                </div>
                <div className="text-xs text-ink-secondary leading-relaxed">{q.explanation}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== RUNNING ====================
  const visibleIndices = onlyFlagged
    ? questions.map((q, i) => (flaggedIds.includes(q.id) ? i : -1)).filter((i) => i >= 0)
    : questions.map((_, i) => i);
  const q = questions[currentIdx];
  const isChecked = Boolean(checkedMap[q.id]);
  const isFlagged = flaggedIds.includes(q.id);
  const currentGrade = gradeQuestion(q, answers[q.id]);

  return (
    <div className="space-y-4 sm:space-y-5 max-w-4xl mx-auto">
      {/* Sticky Top Bar */}
      <div className="sticky top-[60px] lg:top-0 z-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface/95 backdrop-blur px-3.5 sm:px-5 py-2.5 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-jade-soft px-2.5 py-1 text-xs font-bold text-jade">
            HSK {selectedLevel}
          </span>
          <span className="text-xs font-semibold text-ink">
            Bài {currentIdx + 1}/{questions.length}
          </span>
          <span className="hidden sm:inline text-[11px] text-ink-muted">· Đã tự lưu</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {flaggedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const next = !onlyFlagged;
                setOnlyFlagged(next);
                if (next && !flaggedIds.includes(q.id)) {
                  const firstFlagIdx = questions.findIndex((item) => flaggedIds.includes(item.id));
                  if (firstFlagIdx >= 0) setCurrentIdx(firstFlagIdx);
                }
              }}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                onlyFlagged
                  ? 'border-amber bg-amber text-white'
                  : 'border-amber/40 bg-amber-soft text-amber'
              }`}
            >
              <Flag className="h-3.5 w-3.5" /> {flaggedIds.length}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowPinyin((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              showPinyin
                ? 'border-cinnabar/40 bg-cinnabar-soft text-cinnabar'
                : 'border-line bg-paper text-ink-secondary'
            }`}
          >
            {showPinyin ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Pinyin
          </button>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-ink hover:bg-subtle cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" /> Lưu tạm
          </button>
          <button
            type="button"
            onClick={finishPractice}
            className="rounded-lg bg-jade px-3 py-1 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
          >
            Kết thúc
          </button>
        </div>
      </div>

      {/* Question Navigator Dots */}
      <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {visibleIndices.map((i) => {
          const item = questions[i];
          const g = gradeQuestion(item, answers[item.id]);
          const itemChecked = Boolean(checkedMap[item.id]);
          const itemFlagged = flaggedIds.includes(item.id);
          const active = i === currentIdx;
          let cls = 'bg-surface border border-line text-ink-muted hover:text-ink';
          if (active) cls = 'bg-cinnabar text-white';
          else if (itemChecked) {
            cls = g.isFullyCorrect
              ? 'bg-jade-soft text-jade border border-jade/40'
              : 'bg-cinnabar-soft text-cinnabar border border-cinnabar/40';
          } else if (g.isAnswered) {
            cls = 'bg-indigo-soft text-indigo border border-indigo/30';
          }
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIdx(i)}
              className={`relative shrink-0 h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${cls}`}
            >
              {i + 1}
              {itemFlagged && (
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber ring-2 ring-paper" />
              )}
            </button>
          );
        })}
      </div>

      {/* Question Renderer */}
      <QuestionRenderer
        question={q}
        answer={answers[q.id]}
        onChange={(next) => setAnswers((prev) => ({ ...prev, [q.id]: next }))}
        mode="practice"
        checked={isChecked}
        showPinyin={showPinyin}
        flagged={isFlagged}
        onToggleFlag={() => toggleFlag(q.id)}
      />

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="rounded-xl bg-subtle px-4 py-2.5 text-xs font-semibold text-ink disabled:opacity-40 cursor-pointer"
        >
          ← Bài trước
        </button>

        <div className="flex items-center gap-2 ml-auto">
          {!isChecked && (
            <button
              type="button"
              disabled={!currentGrade.isAnswered}
              onClick={() => setCheckedMap((prev) => ({ ...prev, [q.id]: true }))}
              className="rounded-xl bg-indigo px-4 py-2.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40 cursor-pointer"
            >
              Kiểm tra câu này
            </button>
          )}
          {currentIdx + 1 < questions.length ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="rounded-xl bg-cinnabar px-5 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              Bài tiếp →
            </button>
          ) : (
            <button
              type="button"
              onClick={finishPractice}
              className="rounded-xl bg-jade px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              Hoàn tất &amp; Xem điểm
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
