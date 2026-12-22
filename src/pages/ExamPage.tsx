import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenText,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Layers,
  Link2,
  ListChecks,
  PenLine,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { ExamQuestion, ExerciseCategory, HSKLevel, QuestionAnswerState } from '../types';
import { loadLevelVocab } from '../lib/vocabLoader';
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  generateExamQuestions,
  gradeQuestion,
} from '../lib/examGenerator';
import { useAppStore } from '../store/useAppStore';
import { formatShortDate } from '../lib/vietnamese';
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
};

export function ExamPage() {
  const { selectedLevel, setSelectedLevel, progress, recordExamResult } = useAppStore();
  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [examMode, setExamMode] = useState<'practice' | 'mock'>('practice');
  const [selectedCats, setSelectedCats] = useState<ExerciseCategory[]>(ALL_CATEGORIES);
  const [questionCount, setQuestionCount] = useState(8);
  const [loading, setLoading] = useState(false);

  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuestionAnswerState>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [showPinyin, setShowPinyin] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const toggleCategory = (cat: ExerciseCategory) => {
    setSelectedCats((prev) => {
      if (prev.includes(cat)) {
        if (prev.length === 1) return prev; // Keep at least 1 selected
        return prev.filter((c) => c !== cat);
      }
      return [...prev, cat];
    });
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
    const percent = totalPts > 0 ? Math.round((correctPts / totalPts) * 100) : 0;
    return { correctPts, totalPts, percent, byCat };
  }, [answers, questions]);

  const finishExam = useCallback(() => {
    const dur = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    setDurationSec(dur);
    let correctPts = 0;
    let totalPts = 0;
    for (const q of questions) {
      const g = gradeQuestion(q, answers[q.id]);
      correctPts += g.correct;
      totalPts += g.total;
    }
    const pct = totalPts > 0 ? Math.round((correctPts / totalPts) * 100) : 0;
    recordExamResult({
      id: `exam-${Date.now()}`,
      level: selectedLevel,
      mode: examMode,
      total: totalPts,
      correct: correctPts,
      scorePercent: pct,
      durationSec: dur,
      date: new Date().toISOString(),
    });
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answers, examMode, questions, recordExamResult, selectedLevel, startedAt]);

  // Countdown timer in mock mode
  useEffect(() => {
    if (phase !== 'running' || examMode !== 'mock') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase, examMode, secondsLeft, finishExam]);

  const startExam = async () => {
    setLoading(true);
    try {
      const vocab = await loadLevelVocab(selectedLevel);
      const cats = examMode === 'mock' ? ALL_CATEGORIES : selectedCats;
      const qs = generateExamQuestions({
        level: selectedLevel,
        categories: cats,
        count: questionCount,
        vocab,
      });
      setQuestions(qs);
      setAnswers({});
      setCheckedMap({});
      setCurrentIdx(0);
      setStartedAt(Date.now());
      // Generous time based on sub-item count (45s/point, min 60s)
      const totalSub = qs.reduce((s, q) => {
        if (q.bankItems) return s + q.bankItems.length;
        if (q.passageAnswers) return s + q.passageAnswers.length;
        if (q.subQuestions) return s + q.subQuestions.length;
        if (q.pairs) return s + q.pairs.length;
        return s + 1;
      }, 0);
      setSecondsLeft(Math.max(90, totalSub * 40));
      setPhase('running');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } finally {
      setLoading(false);
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ==================== SETUP ====================
  if (phase === 'setup') {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Bài tập &amp; Thi thử HSK 3.0
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Luyện sâu 8 dạng bài tập (Trắc nghiệm mở rộng, Điền từ đơn, Ngân hàng từ, Sắp xếp câu, Ghép cặp, Điền đoạn văn, Đọc hiểu &amp; Nghe hiểu) hoặc thi thử bấm giờ.
          </p>
        </div>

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

          {/* 2. Mode */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              2. Chọn chế độ học
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setExamMode('practice')}
                className={`text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                  examMode === 'practice'
                    ? 'border-jade bg-jade-soft/70'
                    : 'border-line bg-paper hover:bg-subtle'
                }`}
              >
                <div className={`text-sm font-bold ${examMode === 'practice' ? 'text-jade' : 'text-ink'}`}>
                  Luyện tập theo dạng bài
                </div>
                <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                  Tự chọn dạng bài muốn luyện, có nút <strong>Kiểm tra ngay</strong>, giải thích chi tiết, bật/tắt Pinyin và nghe đoạn văn.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setExamMode('mock')}
                className={`text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                  examMode === 'mock'
                    ? 'border-indigo bg-indigo-soft/70'
                    : 'border-line bg-paper hover:bg-subtle'
                }`}
              >
                <div className={`text-sm font-bold ${examMode === 'mock' ? 'text-indigo' : 'text-ink'}`}>
                  Thi thử HSK (Bấm giờ)
                </div>
                <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                  Trộn đầy đủ cả 8 dạng bài, đếm ngược thời gian, <strong>ẩn Pinyin &amp; đáp án</strong> cho tới khi nộp bài.
                </p>
              </button>
            </div>
          </div>

          {/* 3. Category picker (Practice mode) */}
          {examMode === 'practice' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  3. Chọn dạng bài tập ({selectedCats.length}/8)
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
          )}

          {/* 4. Count */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              {examMode === 'practice' ? '4.' : '3.'} Số lượng bài tập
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
            onClick={() => void startExam()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-cinnabar py-3.5 text-sm font-bold text-white hover:bg-cinnabar-hover transition-colors cursor-pointer disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            {loading
              ? 'Đang tạo bộ bài tập…'
              : `Bắt đầu ${examMode === 'mock' ? 'thi thử' : 'luyện tập'} HSK ${selectedLevel}`}
          </button>
        </div>

        {/* History */}
        {progress.examHistory.length > 0 && (
          <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
            <h2 className="text-sm font-bold text-ink">Lịch sử làm bài gần đây</h2>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {progress.examHistory.slice(0, 10).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 rounded-xl border border-line bg-paper px-4 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-ink">HSK {item.level}</span> ·{' '}
                    <span className="text-ink-secondary">
                      {item.mode === 'mock' ? 'Thi thử' : 'Luyện tập'}
                    </span>{' '}
                    · <span className="text-ink-muted">{formatShortDate(item.date)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-ink-muted">
                      {item.correct}/{item.total} ý ({Math.floor(item.durationSec / 60)}p
                      {item.durationSec % 60}s)
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-bold ${
                        item.scorePercent >= 60
                          ? 'bg-jade-soft text-jade'
                          : 'bg-cinnabar-soft text-cinnabar'
                      }`}
                    >
                      {item.scorePercent}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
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
          <h2 className="text-2xl font-bold text-ink">
            {pass ? 'Xuất sắc! Bạn đã vượt mốc đạt' : 'Cần ôn tập thêm một chút nữa!'}
          </h2>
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
              onClick={() => void startExam()}
              className="inline-flex items-center gap-2 rounded-xl bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" /> Làm bộ mới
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
            {(Object.entries(scoreTotals.byCat) as [ExerciseCategory, { correct: number; total: number }][]).map(
              ([cat, stat]) => {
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
              }
            )}
          </div>
        </div>

        {/* Detailed review */}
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
  const q = questions[currentIdx];
  const isChecked = Boolean(checkedMap[q.id]);
  const currentGrade = gradeQuestion(q, answers[q.id]);

  return (
    <div className="space-y-4 sm:space-y-5 max-w-4xl mx-auto">
      {/* Sticky Top Bar */}
      <div className="sticky top-[60px] lg:top-0 z-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface/95 backdrop-blur px-3.5 sm:px-5 py-2.5 shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-cinnabar-soft px-2.5 py-1 text-xs font-bold text-cinnabar">
            HSK {selectedLevel}
          </span>
          <span className="text-xs font-semibold text-ink">
            Bài {currentIdx + 1}/{questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {examMode === 'practice' && (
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
          )}
          {examMode === 'mock' && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-mono font-bold ${
                secondsLeft < 60 ? 'bg-cinnabar-soft text-cinnabar' : 'bg-subtle text-ink'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatTimer(secondsLeft)}
            </span>
          )}
          <button
            type="button"
            onClick={finishExam}
            className="rounded-lg bg-jade px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
          >
            Nộp bài
          </button>
        </div>
      </div>

      {/* Question Navigator Dots */}
      <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {questions.map((item, i) => {
          const g = gradeQuestion(item, answers[item.id]);
          const itemChecked = Boolean(checkedMap[item.id]);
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
              className={`shrink-0 h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${cls}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Question Renderer */}
      <QuestionRenderer
        question={q}
        answer={answers[q.id]}
        onChange={(next) => setAnswers((prev) => ({ ...prev, [q.id]: next }))}
        mode={examMode}
        checked={isChecked}
        showPinyin={showPinyin}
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
          {examMode === 'practice' && !isChecked && (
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
              onClick={finishExam}
              className="rounded-xl bg-jade px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              Hoàn tất &amp; Nộp bài
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
