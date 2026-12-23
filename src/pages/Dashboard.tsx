import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Clock,
  Flame,
  Layers,
  Pause,
  PenLine,
  PenTool,
  Play,
  Search,
  Sparkles,
} from 'lucide-react';
import type { ExamQuestion, HSKLevel, QuestionAnswerState, VocabIndex } from '../types';
import { useAppStore } from '../store/useAppStore';
import {
  LESSON_CATALOG,
  TOTAL_LESSONS_COUNT,
  getLessonMetaById,
} from '../data/lessonCatalog';
import { loadVocabIndex } from '../lib/vocabLoader';
import { getCardStatus, isDueToday } from '../lib/srs';
import { formatShortDate, getTodayKey } from '../lib/vietnamese';
import { VoiceWarningBanner } from '../components/VoiceWarningBanner';

function getDraftItemCount(q: ExamQuestion): number {
  if (q.category === 'word_bank' && q.bankItems) return q.bankItems.length;
  if (q.category === 'passage_cloze' && q.passageAnswers) return q.passageAnswers.length;
  if (q.category === 'reading_comp' && q.subQuestions) return q.subQuestions.length;
  if (q.category === 'matching' && q.pairs) return q.pairs.length;
  return 1;
}

function getDraftAnsweredCount(q: ExamQuestion, ans?: QuestionAnswerState): number {
  if (!ans) return 0;
  if (q.category === 'word_bank' && q.bankItems) {
    return q.bankItems.filter((_, i) => Boolean(ans.blanks?.[i]?.trim())).length;
  }
  if (q.category === 'passage_cloze' && q.passageAnswers) {
    return q.passageAnswers.filter((_, i) => Boolean(ans.blanks?.[i]?.trim())).length;
  }
  if (q.category === 'reading_comp' && q.subQuestions) {
    return q.subQuestions.filter((_, i) => Boolean(ans.blanks?.[i]?.trim())).length;
  }
  if (q.category === 'matching' && q.pairs) {
    return q.pairs.filter((p) => Boolean(ans.matches?.[p.id])).length;
  }
  return ans.single?.trim() ? 1 : 0;
}

function parseBookmarkedExamMeta(id: string): { id: string; level: HSKLevel; title: string } | null {
  const m = id.match(/^hsk([1-6])-set([12])$/);
  if (!m) return null;
  const level = Number(m[1]) as HSKLevel;
  const setNum = m[2];
  return { id, level, title: `Đề thi chuẩn HSK ${level} — Đề số ${setNum}` };
}

const LEVEL_META: Record<HSKLevel, { name: string; subtitle: string; badge: string }> = {
  1: { name: 'HSK 1', subtitle: 'Sơ cấp 1 · Nền tảng giao tiếp', badge: '一' },
  2: { name: 'HSK 2', subtitle: 'Sơ cấp 2 · Sinh hoạt hằng ngày', badge: '二' },
  3: { name: 'HSK 3', subtitle: 'Sơ cấp 3 · Giao tiếp tự tin', badge: '三' },
  4: { name: 'HSK 4', subtitle: 'Trung cấp 1 · Công việc & xã hội', badge: '四' },
  5: { name: 'HSK 5', subtitle: 'Trung cấp 2 · Thảo luận chuyên sâu', badge: '五' },
  6: { name: 'HSK 6', subtitle: 'Trung cấp 3 · Học thuật & báo chí', badge: '六' },
};

export function Dashboard() {
  const {
    progress,
    effectiveStreak,
    todayActivity,
    setRoute,
    openLessonsForLevel,
    openFlashcardsForLevel,
    openPracticeForLevel,
    openMockExamForLevel,
    openExamForLevel,
  } = useAppStore();

  const pausedMockList = useMemo(
    () => Object.values(progress.mockExamDrafts).sort((a, b) => b.updatedAt - a.updatedAt),
    [progress.mockExamDrafts]
  );
  const pausedPractice = progress.practiceDraft;
  const lessonDraftObj = progress.lessonDraft
    ? getLessonMetaById(progress.lessonDraft.lessonId)
    : undefined;
  const bookmarkedLessonObjs = progress.bookmarkedLessons
    .map((id) => getLessonMetaById(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const bookmarkedExamObjs = progress.bookmarkedExams
    .map((id) => parseBookmarkedExamMeta(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const hasResumeItems =
    pausedMockList.length > 0 ||
    Boolean(pausedPractice) ||
    Boolean(lessonDraftObj) ||
    bookmarkedLessonObjs.length > 0 ||
    bookmarkedExamObjs.length > 0;

  const [vocabIndex, setVocabIndex] = useState<VocabIndex | null>(null);

  useEffect(() => {
    loadVocabIndex().then(setVocabIndex).catch(() => undefined);
  }, []);

  const stats = useMemo(() => {
    const cards = Object.values(progress.srsCards);
    const mastered = cards.filter((c) => getCardStatus(c) === 'mastered').length;
    const due = cards.filter((c) => isDueToday(c)).length;
    const masteredByLevel: Record<number, number> = {};
    for (const c of cards) {
      if (getCardStatus(c) === 'mastered') {
        masteredByLevel[c.level] = (masteredByLevel[c.level] ?? 0) + 1;
      }
    }
    const avgExam =
      progress.examHistory.length > 0
        ? Math.round(
            progress.examHistory.reduce((sum, r) => sum + r.scorePercent, 0) /
              progress.examHistory.length
          )
        : null;
    return { mastered, due, masteredByLevel, avgExam, savedCards: cards.length };
  }, [progress.srsCards, progress.examHistory]);

  const totalVocab = vocabIndex?.total ?? 5363;
  const dailyGoalPct = Math.min(100, Math.round((todayActivity / Math.max(1, progress.settings.dailyGoal)) * 100));

  // Last 28 days activity heatmap
  const heatmapDays = useMemo(() => {
    const arr: { key: string; count: number; label: string }[] = [];
    for (let i = 27; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getTodayKey(d);
      arr.push({
        key,
        count: progress.activityLog[key] ?? 0,
        label: d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
      });
    }
    return arr;
  }, [progress.activityLog]);

  return (
    <div className="space-y-7">
      <VoiceWarningBanner />

      {/* Editorial Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4 sm:p-8 shadow-xs">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -top-6 font-hanzi text-[100px] sm:text-[160px] font-bold leading-none text-cinnabar/[0.06]"
        >
          学
        </div>
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-cinnabar-soft px-3 py-1 text-xs font-semibold text-cinnabar mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Lộ trình chuẩn HSK 3.0 · {totalVocab.toLocaleString('vi-VN')} từ vựng
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-ink">
              Chào mừng trở lại, bắt đầu bài học hôm nay nhé!
            </h1>
            <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
              Học chữ Giản thể, Pinyin và nghĩa tiếng Việt rõ ràng. Tất cả tiến độ được lưu tự động ngay trên trình duyệt của bạn.
            </p>
            <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setRoute('lessons')}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cinnabar px-4 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-hover transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Vào lộ trình HSK
              </button>
              <button
                type="button"
                onClick={() => setRoute('flashcards')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-paper px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink hover:bg-subtle transition-colors cursor-pointer"
              >
                <Layers className="h-4 w-4 text-jade shrink-0" />
                <span className="truncate">Flashcard ({stats.due})</span>
              </button>
              <button
                type="button"
                onClick={() => setRoute('writing')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-paper px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink hover:bg-subtle transition-colors cursor-pointer"
              >
                <PenTool className="h-4 w-4 text-indigo shrink-0" />
                <span className="truncate">Tập viết Hán</span>
              </button>
            </div>
          </div>

          {/* Daily goal ring */}
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-4 sm:p-5 shrink-0">
            <div className="relative h-16 w-16 sm:h-20 sm:w-20 flex items-center justify-center shrink-0">
              <svg className="h-16 w-16 sm:h-20 sm:w-20 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="33"
                  fill="none"
                  stroke="var(--border-line)"
                  strokeWidth="7"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="33"
                  fill="none"
                  stroke="var(--accent-jade)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 33}`}
                  strokeDashoffset={`${2 * Math.PI * 33 * (1 - dailyGoalPct / 100)}`}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute text-base font-bold text-ink">{dailyGoalPct}%</span>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Mục tiêu hôm nay</div>
              <div className="mt-1 text-xl font-bold text-ink">
                {todayActivity} / {progress.settings.dailyGoal}
              </div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-cinnabar">
                <Flame className="h-3.5 w-3.5" />
                Streak {effectiveStreak} ngày (Kỷ lục: {progress.streak.best})
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume & Bookmarks Hub */}
      {hasResumeItems && (
        <section className="rounded-2xl border border-amber/35 bg-surface p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-soft text-amber">
              <Bookmark className="h-4 w-4 fill-current" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-ink">Đang làm dở &amp; Đã đánh dấu — Tiếp tục ngay</h2>
              <p className="text-[11px] text-ink-muted">Mọi tiến độ tự động lưu cục bộ trong trình duyệt</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {pausedMockList.slice(0, 2).map((d) => {
              const answered = d.questions.reduce(
                (sum, q) => sum + getDraftAnsweredCount(q, d.answers[q.id]),
                0
              );
              const totalItems = d.questions.reduce(
                (sum, q) => sum + getDraftItemCount(q),
                0
              );
              const mins = Math.floor(d.secondsLeft / 60);
              const secs = String(d.secondsLeft % 60).padStart(2, '0');
              return (
                <button
                  key={d.examSetId}
                  type="button"
                  onClick={() => openMockExamForLevel(d.level, d.examSetId)}
                  className="text-left flex items-center justify-between gap-3 rounded-xl border border-amber/40 bg-amber-soft/45 px-4 py-3 hover:border-amber transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-amber">
                      <Pause className="h-3 w-3" /> Đề thi đang làm dở
                    </div>
                    <div className="text-xs font-bold text-ink truncate mt-0.5">{d.examTitle}</div>
                    <div className="text-[11px] text-ink-secondary inline-flex items-center gap-1.5 mt-0.5">
                      <span>{answered}/{totalItems} câu</span>
                      <span>·</span>
                      <Clock className="h-3 w-3" />
                      <span className="font-mono">{mins}:{secs}</span>
                    </div>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cinnabar text-white">
                    <Play className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}

            {pausedPractice && (
              <button
                type="button"
                onClick={() => openPracticeForLevel(pausedPractice.level)}
                className="text-left flex items-center justify-between gap-3 rounded-xl border border-jade/35 bg-jade-soft/45 px-4 py-3 hover:border-jade transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-jade">
                    <PenLine className="h-3 w-3" /> Luyện tập đang dở
                  </div>
                  <div className="text-xs font-bold text-ink truncate mt-0.5">
                    Luyện bài tập HSK {pausedPractice.level}
                  </div>
                  <div className="text-[11px] text-ink-secondary mt-0.5">
                    {pausedPractice.questions.filter((q) => getDraftAnsweredCount(q, pausedPractice.answers[q.id]) > 0).length}/{pausedPractice.questions.length} bài đã làm
                    {pausedPractice.flaggedIds.length > 0 && ` · ${pausedPractice.flaggedIds.length} cắm cờ`}
                  </div>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-jade text-white">
                  <Play className="h-3.5 w-3.5" />
                </span>
              </button>
            )}

            {lessonDraftObj && !progress.completedLessons.includes(lessonDraftObj.id) && (
              <button
                type="button"
                onClick={() => openLessonsForLevel(lessonDraftObj.level, lessonDraftObj.id)}
                className="text-left flex items-center justify-between gap-3 rounded-xl border border-indigo/35 bg-indigo-soft/45 px-4 py-3 hover:border-indigo transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-indigo">
                    <BookOpen className="h-3 w-3" /> Bài học gần nhất
                  </div>
                  <div className="text-xs font-bold text-ink truncate mt-0.5">
                    HSK {lessonDraftObj.level} · {lessonDraftObj.title}
                  </div>
                  <div className="text-[11px] text-ink-secondary font-hanzi mt-0.5">
                    {lessonDraftObj.titleZh}
                  </div>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            )}

            {bookmarkedLessonObjs.slice(0, 2).map((l) => (
              <button
                key={`bm-l-${l.id}`}
                type="button"
                onClick={() => openLessonsForLevel(l.level, l.id)}
                className="text-left flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3 hover:border-cinnabar/45 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-amber">
                    <Bookmark className="h-3 w-3 fill-current" /> Bài học đã đánh dấu
                  </div>
                  <div className="text-xs font-bold text-ink truncate mt-0.5">
                    HSK {l.level} · {l.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-ink-muted shrink-0" />
              </button>
            ))}

            {bookmarkedExamObjs.slice(0, 2).map((ex) => (
              <button
                key={`bm-e-${ex.id}`}
                type="button"
                onClick={() => openMockExamForLevel(ex.level)}
                className="text-left flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3 hover:border-cinnabar/45 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-amber">
                    <Bookmark className="h-3 w-3 fill-current" /> Đề thi đã đánh dấu
                  </div>
                  <div className="text-xs font-bold text-ink truncate mt-0.5">{ex.title}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-ink-muted shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 4 Summary Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Từ đã thuộc</span>
            <span className="rounded-lg bg-jade-soft p-1.5 text-jade">
              <Search className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-2xl font-bold text-ink">{stats.mastered.toLocaleString('vi-VN')}</div>
          <div className="mt-0.5 text-xs text-ink-muted">/ {totalVocab.toLocaleString('vi-VN')} từ HSK 3.0</div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Thẻ SRS cần ôn</span>
            <span className="rounded-lg bg-cinnabar-soft p-1.5 text-cinnabar">
              <Layers className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-2xl font-bold text-ink">{stats.due}</div>
          <div className="mt-0.5 text-xs text-ink-muted">Đã lưu: {stats.savedCards} thẻ</div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Bài học hoàn thành</span>
            <span className="rounded-lg bg-indigo-soft p-1.5 text-indigo">
              <BookOpen className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-2xl font-bold text-ink">{progress.completedLessons.length}</div>
          <div className="mt-0.5 text-xs text-ink-muted">
            / {TOTAL_LESSONS_COUNT} bài · {progress.masteredLessons.length} thành thạo
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Điểm thi trung bình</span>
            <span className="rounded-lg bg-amber-soft p-1.5 text-amber">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-2xl font-bold text-ink">
            {stats.avgExam !== null ? `${stats.avgExam}%` : '—'}
          </div>
          <div className="mt-0.5 text-xs text-ink-muted">{progress.examHistory.length} lượt làm bài</div>
        </div>
      </section>

      {/* HSK 1-6 Level Roadmap */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-ink">Lộ trình HSK 3.0 (Cấp 1–6)</h2>
            <p className="text-xs text-ink-muted mt-0.5">Chọn cấp độ để học bài, ôn từ vựng hoặc thi thử ngay</p>
          </div>
          <button
            type="button"
            onClick={() => setRoute('dictionary')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-cinnabar hover:opacity-80 cursor-pointer"
          >
            Tra cứu tất cả từ vựng <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((level) => {
            const meta = LEVEL_META[level];
            const totalWords = vocabIndex?.levels[String(level)] ?? 0;
            const masteredCount = stats.masteredByLevel[level] ?? 0;
            const levelLessons = LESSON_CATALOG.filter((l) => l.level === level);
            const doneLessons = levelLessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;
            const wordPct = totalWords > 0 ? Math.min(100, Math.round((masteredCount / totalWords) * 100)) : 0;

            return (
              <div
                key={level}
                className="flex flex-col rounded-2xl border border-line bg-surface p-5 hover:border-cinnabar/45 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-ink">{meta.name}</span>
                      <span className="rounded-md bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                        {totalWords > 0 ? `${totalWords.toLocaleString('vi-VN')} từ` : 'Đang tải…'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">{meta.subtitle}</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cinnabar-soft font-hanzi text-xl font-bold text-cinnabar shrink-0">
                    {meta.badge}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-ink-secondary">Từ đã thuộc: {masteredCount}</span>
                    <span className="font-semibold text-jade">{wordPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-subtle overflow-hidden">
                    <div
                      className="h-full rounded-full bg-jade transition-all duration-300"
                      style={{ width: `${wordPct}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-ink-muted">
                    Bài học: {doneLessons}/{levelLessons.length} hoàn thành
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-line flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openLessonsForLevel(level)}
                    className="flex-1 rounded-lg bg-subtle px-2.5 py-2 text-xs font-semibold text-ink hover:bg-cinnabar hover:text-white transition-colors cursor-pointer"
                  >
                    Bài học
                  </button>
                  <button
                    type="button"
                    onClick={() => openFlashcardsForLevel(level)}
                    className="flex-1 rounded-lg bg-subtle px-2.5 py-2 text-xs font-semibold text-ink hover:bg-jade hover:text-white transition-colors cursor-pointer"
                  >
                    Flashcard
                  </button>
                  <button
                    type="button"
                    onClick={() => openExamForLevel(level)}
                    className="flex-1 rounded-lg bg-subtle px-2.5 py-2 text-xs font-semibold text-ink hover:bg-indigo hover:text-white transition-colors cursor-pointer"
                  >
                    Thi thử
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity Heatmap + Recent Exam History */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-ink">Hoạt động 28 ngày gần nhất</h3>
              <p className="text-xs text-ink-muted">Ghi nhận khi ôn thẻ, làm bài kiểm tra, học bài</p>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {heatmapDays.map((day) => {
              const levelClass =
                day.count === 0
                  ? 'bg-subtle'
                  : day.count < 5
                    ? 'bg-jade/30'
                    : day.count < 15
                      ? 'bg-jade/65'
                      : 'bg-jade';
              return (
                <div
                  key={day.key}
                  title={`${day.label}: ${day.count} lượt học`}
                  className={`aspect-square rounded-lg ${levelClass} flex items-center justify-center text-[10px] font-medium transition-colors ${
                    day.count >= 15 ? 'text-white' : 'text-ink-muted'
                  }`}
                >
                  {day.label.slice(0, 2)}
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-ink-muted">
            <span>Ít</span>
            <span className="h-3 w-3 rounded bg-subtle" />
            <span className="h-3 w-3 rounded bg-jade/30" />
            <span className="h-3 w-3 rounded bg-jade/65" />
            <span className="h-3 w-3 rounded bg-jade" />
            <span>Nhiều</span>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-line bg-surface p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-ink">Lịch sử thi thử gần đây</h3>
            <button
              type="button"
              onClick={() => setRoute('mock_exam')}
              className="text-xs font-semibold text-cinnabar hover:opacity-80 cursor-pointer"
            >
              Thi ngay
            </button>
          </div>
          {progress.examHistory.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-ink-muted">
              <ClipboardCheck className="h-8 w-8 mb-2 opacity-40" />
              <p className="text-xs">Chưa có lượt thi nào.</p>
              <p className="text-[11px] mt-0.5">Hãy thử một đề thi chuẩn HSK 1–6!</p>
            </div>
          ) : (
            <div className="space-y-2.5 overflow-y-auto max-h-56 pr-1">
              {progress.examHistory.slice(0, 6).map((item) => {
                const hasOfficial = item.hskScore !== undefined && item.hskMaxScore !== undefined;
                const pass = hasOfficial ? Boolean(item.passed) : item.scorePercent >= 60;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl bg-paper border border-line px-3.5 py-2.5 gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ink truncate">
                        {item.examTitle ?? `HSK ${item.level} · ${item.mode === 'mock' ? 'Thi thử' : 'Luyện tập'}`}
                      </div>
                      <div className="text-[11px] text-ink-muted">
                        {formatShortDate(item.date)} · {item.correct}/{item.total} ý
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold shrink-0 ${
                        pass ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
                      }`}
                    >
                      {hasOfficial ? `${item.hskScore}/${item.hskMaxScore}` : `${item.scorePercent}%`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
