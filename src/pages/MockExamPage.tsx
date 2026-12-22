import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Flag,
  Headphones,
  BookOpen,
  PenTool,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  AIEssayFeedback,
  ExamQuestion,
  HSKLevel,
  HSKSectionKey,
  MockExamDraft,
  QuestionAnswerState,
} from '../types';
import { loadLevelVocab } from '../lib/vocabLoader';
import {
  buildStructuredMockExam,
  computeHSKScores,
  getLevelScale,
  getMockExamSetsForLevel,
  type HSKScoringReport,
} from '../data/mockExamSets';
import { gradeEssayOffline } from '../data/essayBank';
import { gradeEssayWithGemini } from '../lib/gemini';
import { CATEGORY_META, getQuestionItemCount, gradeQuestion } from '../lib/examGenerator';
import { useAppStore } from '../store/useAppStore';
import { formatShortDate } from '../lib/vietnamese';
import { QuestionRenderer } from '../components/exam/QuestionRenderer';

const SECTION_META: Record<HSKSectionKey, { label: string; zh: string; icon: typeof Headphones }> = {
  listening: { label: 'Phần I: Nghe hiểu', zh: '听力', icon: Headphones },
  reading: { label: 'Phần II: Đọc hiểu', zh: '阅读', icon: BookOpen },
  writing: { label: 'Phần III: Viết', zh: '书写', icon: PenTool },
};

function formatTimer(secs: number): string {
  const m = Math.floor(Math.max(0, secs) / 60);
  const s = Math.max(0, secs) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamPage() {
  const {
    selectedLevel,
    setSelectedLevel,
    progress,
    resumeMockSetId,
    setResumeMockSetId,
    saveMockExamDraft,
    deleteMockExamDraft,
    toggleBookmarkExam,
    recordExamResult,
  } = useAppStore();

  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [limitListening, setLimitListening] = useState(true);
  const [loading, setLoading] = useState(false);

  // Active exam state
  const [examSetId, setExamSetId] = useState('');
  const [examTitle, setExamTitle] = useState('');
  const [totalDurationSec, setTotalDurationSec] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, QuestionAnswerState>>({});
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [onlyFlagged, setOnlyFlagged] = useState(false);

  // Result state
  const [report, setReport] = useState<HSKScoringReport | null>(null);
  const [reviewSection, setReviewSection] = useState<HSKSectionKey>('listening');
  const [finalDurationSec, setFinalDurationSec] = useState(0);
  const [aiFeedbackMap, setAiFeedbackMap] = useState<Record<string, AIEssayFeedback>>({});
  const [aiGradingId, setAiGradingId] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const scale = getLevelScale(selectedLevel);
  const fixedSets = getMockExamSetsForLevel(selectedLevel);

  // Refs for clean auto-save timer snapshots without recreating intervals
  const secondsRef = useRef(secondsLeft);
  secondsRef.current = secondsLeft;

  const persistCurrentDraft = useCallback(
    (overrideSeconds?: number) => {
      if (phase !== 'running' || !examSetId || questions.length === 0) return;
      const sc = getLevelScale(selectedLevel);
      const draft: MockExamDraft = {
        examSetId,
        examTitle,
        level: selectedLevel,
        maxScore: sc.maxScore,
        passScore: sc.passScore,
        totalDurationSec,
        secondsLeft: overrideSeconds ?? secondsRef.current,
        limitListening,
        playCounts,
        questions,
        answers,
        flaggedIds,
        currentIdx,
        updatedAt: Date.now(),
      };
      saveMockExamDraft(draft);
    },
    [
      phase,
      examSetId,
      examTitle,
      selectedLevel,
      totalDurationSec,
      limitListening,
      playCounts,
      questions,
      answers,
      flaggedIds,
      currentIdx,
      saveMockExamDraft,
    ]
  );

  // Auto-save whenever answer, flag, audio count, or currentIdx changes
  useEffect(() => {
    if (phase === 'running') {
      persistCurrentDraft();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, flaggedIds, playCounts, currentIdx, phase]);

  const finishExam = useCallback(() => {
    const sc = getLevelScale(selectedLevel);
    const used = Math.max(1, totalDurationSec - secondsRef.current);
    const rpt = computeHSKScores(selectedLevel, questions, answers);
    setReport(rpt);
    setAiFeedbackMap({});
    setAiError(null);
    setAiGradingId(null);
    setFinalDurationSec(used);
    setReviewSection('listening');
    deleteMockExamDraft(examSetId);
    recordExamResult({
      id: `mock-${Date.now()}`,
      level: selectedLevel,
      mode: 'mock',
      total: rpt.totalPts,
      correct: rpt.totalCorrectPts,
      scorePercent: rpt.percent,
      durationSec: used,
      date: new Date().toISOString(),
      examSetId,
      examTitle,
      hskScore: rpt.totalScore,
      hskMaxScore: sc.maxScore,
      passed: rpt.passed,
      sectionScores: rpt.sectionScores,
    });
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [
    answers,
    deleteMockExamDraft,
    examSetId,
    examTitle,
    questions,
    recordExamResult,
    selectedLevel,
    totalDurationSec,
  ]);

  // Countdown timer + periodic auto-save every 5s
  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          window.setTimeout(() => finishExam(), 0);
          return 0;
        }
        if (next % 5 === 0) {
          persistCurrentDraft(next);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const resumeDraft = useCallback(
    (draft: MockExamDraft) => {
      setSelectedLevel(draft.level);
      setExamSetId(draft.examSetId);
      setExamTitle(draft.examTitle);
      setTotalDurationSec(draft.totalDurationSec);
      setSecondsLeft(draft.secondsLeft);
      setLimitListening(draft.limitListening);
      setPlayCounts(draft.playCounts);
      setQuestions(draft.questions);
      setAnswers(draft.answers);
      setFlaggedIds(draft.flaggedIds);
      setCurrentIdx(Math.min(draft.currentIdx, Math.max(0, draft.questions.length - 1)));
      setOnlyFlagged(false);
      setPhase('running');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [setSelectedLevel]
  );

  // Auto-resume when launched from Dashboard "Tiếp tục ngay"
  useEffect(() => {
    if (!resumeMockSetId) return;
    const draft = progress.mockExamDrafts[resumeMockSetId];
    setResumeMockSetId(null);
    if (draft) {
      resumeDraft(draft);
    }
  }, [resumeMockSetId, progress.mockExamDrafts, resumeDraft, setResumeMockSetId]);

  const startMockSet = async (setId: string, title: string) => {
    setLoading(true);
    try {
      const vocab = await loadLevelVocab(selectedLevel);
      const qs = buildStructuredMockExam({ setId, level: selectedLevel, vocab });
      const sc = getLevelScale(selectedLevel);
      const durSec = sc.durationMin * 60;
      setExamSetId(setId);
      setExamTitle(title);
      setTotalDurationSec(durSec);
      setSecondsLeft(durSec);
      setPlayCounts({});
      setQuestions(qs);
      setAnswers({});
      setFlaggedIds([]);
      setCurrentIdx(0);
      setOnlyFlagged(false);
      setPhase('running');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } finally {
      setLoading(false);
    }
  };

  const pauseAndExit = () => {
    persistCurrentDraft(secondsRef.current);
    setPhase('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const bestScoreForSet = useCallback(
    (setId: string) => {
      const matches = progress.examHistory.filter((r) => r.examSetId === setId && r.hskScore !== undefined);
      if (matches.length === 0) return null;
      return matches.reduce((best, cur) => ((cur.hskScore ?? 0) > (best.hskScore ?? 0) ? cur : best));
    },
    [progress.examHistory]
  );

  const mockHistory = useMemo(
    () => progress.examHistory.filter((r) => r.mode === 'mock'),
    [progress.examHistory]
  );

  const handleGradeEssayAI = async (item: ExamQuestion) => {
    const essayText = (answers[item.id]?.single ?? '').trim();
    if (!essayText) {
      setAiError('Bài viết đang trống, không thể gửi AI chấm.');
      return;
    }
    const apiKey = progress.settings.geminiApiKey.trim();
    if (!apiKey) {
      setAiError('Bạn chưa nhập Gemini API key trong trang Cài đặt.');
      return;
    }
    setAiError(null);
    setAiGradingId(item.id);
    try {
      const feedback = await gradeEssayWithGemini({
        apiKey,
        model: progress.settings.geminiModel,
        question: item,
        essayText,
      });
      setAiFeedbackMap((prev) => {
        const next = { ...prev, [item.id]: feedback };
        const updated = computeHSKScores(selectedLevel, questions, answers, next);
        setReport(updated);
        return next;
      });
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi khi chấm bài bằng AI Gemini.');
    } finally {
      setAiGradingId(null);
    }
  };

  const countSectionItems = (qs: ExamQuestion[], ansMap: Record<string, QuestionAnswerState>) => {
    let total = 0;
    let answered = 0;
    for (const item of qs) {
      total += getQuestionItemCount(item);
      answered += gradeQuestion(item, ansMap[item.id]).answeredCount;
    }
    return { answered, total };
  };

  const formatRangeLabel = (item: ExamQuestion, fallbackIdx: number) => {
    if (item.startNumber === undefined) return `${fallbackIdx + 1}`;
    if (item.endNumber !== undefined && item.endNumber > item.startNumber) {
      return `${item.startNumber}–${item.endNumber}`;
    }
    return `${item.startNumber}`;
  };

  const allPausedDrafts = useMemo(
    () => Object.values(progress.mockExamDrafts).sort((a, b) => b.updatedAt - a.updatedAt),
    [progress.mockExamDrafts]
  );

  // ==================== SETUP ====================
  if (phase === 'setup') {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Thi thử HSK 3.0 chuẩn thực tế</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Đúng số lượng câu hỏi (40–82 câu), thời lượng (35–120 phút) và quy tắc thi thật: <strong>HSK 1 có Pinyin (200đ)</strong>, <strong>HSK 2–6 không Pinyin và có phần Viết (300đ)</strong>. Tự động lưu bài làm dở khi thoát web.
          </p>
        </div>

        {/* Paused mock exams banner */}
        {allPausedDrafts.length > 0 && (
          <div className="rounded-2xl border border-amber/40 bg-amber-soft/75 p-4 sm:p-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber">
              <Pause className="h-3.5 w-3.5" />
              Đề thi đang làm dở ({allPausedDrafts.length})
            </div>
            <div className="space-y-2">
              {allPausedDrafts.map((d) => {
                const { answered, total } = countSectionItems(d.questions, d.answers);
                return (
                  <div
                    key={d.examSetId}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl bg-surface border border-line px-4 py-3"
                  >
                    <div className="text-xs sm:text-sm">
                      <div className="font-bold text-ink">{d.examTitle}</div>
                      <div className="text-xs text-ink-muted mt-0.5">
                        Đã làm {answered}/{total} câu · Còn lại{' '}
                        <strong className="font-mono text-cinnabar">{formatTimer(d.secondsLeft)}</strong>
                        {d.flaggedIds.length > 0 && ` · ${d.flaggedIds.length} câu cắm cờ`}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => resumeDraft(d)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cinnabar px-3.5 py-2 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5" /> Tiếp tục thi
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMockExamDraft(d.examSetId)}
                        className="inline-flex items-center justify-center h-9 w-9 rounded-xl border border-line bg-paper text-ink-muted hover:text-cinnabar cursor-pointer"
                        aria-label="Xóa đề đang làm dở"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Level selector + scale strip */}
        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 space-y-4">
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

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-paper border border-line px-4 py-3 text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-ink">
                HSK {selectedLevel} chuẩn 3.0: {scale.totalQuestions} câu · {scale.durationMin} phút · Thang {scale.maxScore}đ (Đạt ≥ {scale.passScore}đ · 合格)
              </div>
              <div className="text-ink-muted">
                Nghe {scale.targets.listening} câu (100đ) · Đọc {scale.targets.reading} câu (100đ)
                {scale.hasWriting ? ` · Viết ${scale.targets.writing} câu (100đ)` : ''}{' '}
                · {scale.showPinyin ? 'Có hiển thị Pinyin' : 'Ẩn Pinyin như thi thật'}
              </div>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer shrink-0 select-none">
              <input
                type="checkbox"
                checked={limitListening}
                onChange={(e) => setLimitListening(e.target.checked)}
                className="h-4 w-4 accent-cinnabar rounded"
              />
              <span className="font-semibold text-ink-secondary">Giới hạn nghe 2 lần/câu</span>
            </label>
          </div>
        </div>

        {/* 2 Fixed Sets + 1 Random Set */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fixedSets.map((setMeta) => {
            const best = bestScoreForSet(setMeta.id);
            const paused = progress.mockExamDrafts[setMeta.id];
            const bookmarked = progress.bookmarkedExams.includes(setMeta.id);

            return (
              <div
                key={setMeta.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 space-y-4 hover:border-cinnabar/45 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-lg bg-cinnabar-soft px-2.5 py-1 text-xs font-bold text-cinnabar">
                      Đề số {setMeta.setNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmarkExam(setMeta.id)}
                      className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                        bookmarked
                          ? 'text-amber bg-amber-soft'
                          : 'text-ink-muted hover:text-amber hover:bg-subtle'
                      }`}
                      title={bookmarked ? 'Bỏ đánh dấu đề thi' : 'Đánh dấu đề thi lên Dashboard'}
                      aria-label="Đánh dấu đề thi"
                    >
                      <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-ink">{setMeta.title}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{setMeta.subtitle}</p>
                  <div className="text-[11px] font-medium text-ink-secondary pt-1">
                    {setMeta.sectionsSummary}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <Clock className="h-3.5 w-3.5" /> {setMeta.durationMin} phút · Thang {setMeta.maxScore}đ
                  </div>

                  {best && (
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        best.passed ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
                      }`}
                    >
                      Cao nhất: {best.hskScore}/{best.hskMaxScore} · {best.passed ? '合格 Đạt' : '未合格 Chưa đạt'}
                    </div>
                  )}
                </div>

                {paused ? (
                  <button
                    type="button"
                    onClick={() => resumeDraft(paused)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber px-4 py-2.5 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> Tiếp tục ({formatTimer(paused.secondsLeft)})
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => void startMockSet(setMeta.id, setMeta.title)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cinnabar px-4 py-2.5 text-xs font-bold text-white hover:bg-cinnabar-hover cursor-pointer disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5" /> {best ? 'Thi lại đề này' : 'Vào phòng thi'}
                  </button>
                )}
              </div>
            );
          })}

          {/* Random Authentic Set */}
          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-indigo/45 bg-indigo-soft/25 p-5 space-y-4">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-soft px-2.5 py-1 text-xs font-bold text-indigo">
                <Shuffle className="h-3.5 w-3.5" /> Ngẫu nhiên
              </span>
              <h3 className="text-base font-bold text-ink">
                Tạo đề chuẩn HSK {selectedLevel} mới
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Sinh ngẫu nhiên một đề thi đủ cấu trúc Nghe / Đọc{scale.hasWriting ? ' / Viết' : ''} từ toàn bộ kho ngữ liệu &amp; 5.363 từ HSK 3.0.
              </p>
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <Clock className="h-3.5 w-3.5" /> {scale.durationMin} phút · Thang {scale.maxScore}đ
              </div>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={() =>
                void startMockSet(
                  `hsk${selectedLevel}-random-${Date.now()}`,
                  `Đề thi ngẫu nhiên HSK ${selectedLevel}`
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo px-4 py-2.5 text-xs font-bold text-white hover:opacity-90 cursor-pointer disabled:opacity-50"
            >
              <Shuffle className="h-3.5 w-3.5" /> {loading ? 'Đang tạo đề…' : 'Tạo đề thi mới'}
            </button>
          </div>
        </div>

        {/* Official Exam History */}
        {mockHistory.length > 0 && (
          <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
            <h2 className="text-sm font-bold text-ink">Bảng điểm các lần thi thử HSK</h2>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {mockHistory.slice(0, 12).map((item) => {
                const hasOfficial = item.hskScore !== undefined && item.hskMaxScore !== undefined;
                const pass = hasOfficial ? Boolean(item.passed) : item.scorePercent >= 60;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-line bg-paper px-4 py-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-ink">
                        {item.examTitle ?? `Thi thử HSK ${item.level}`}
                      </div>
                      <div className="text-ink-muted mt-0.5">
                        {formatShortDate(item.date)}
                        {item.sectionScores && (
                          <>
                            {' '}· Nghe {item.sectionScores.listening} · Đọc {item.sectionScores.reading}
                            {item.sectionScores.writing !== undefined
                              ? ` · Viết ${item.sectionScores.writing}`
                              : ''}
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-ink">
                        {hasOfficial ? `${item.hskScore}/${item.hskMaxScore}` : `${item.scorePercent}%`}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-bold ${
                          pass ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
                        }`}
                      >
                        {pass ? '合格 Đạt' : '未合格 Chưa đạt'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== OFFICIAL HSK SCORE REPORT ====================
  if (phase === 'result' && report) {
    const reviewItems = questions.filter((q) => (q.section ?? 'reading') === reviewSection);
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Certificate-style Score Card */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-cinnabar/35 bg-surface p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-widest text-cinnabar">
                Phiếu kết quả thi thử HSK 3.0 · 成绩报告
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-ink">{examTitle}</h2>
              <p className="text-xs text-ink-secondary">
                Cấp độ: <strong>HSK {selectedLevel}</strong> · Mốc đạt:{' '}
                <strong>{report.passScore}/{report.maxScore}</strong> · Thời gian làm bài:{' '}
                {Math.floor(finalDurationSec / 60)} phút {finalDurationSec % 60} giây
              </p>
            </div>

            {/* Stamp */}
            <div
              className={`shrink-0 flex flex-col items-center justify-center h-24 w-24 rounded-2xl border-4 rotate-[-6deg] ${
                report.passed
                  ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                  : 'border-ink-muted bg-subtle text-ink-muted'
              }`}
            >
              <span className="font-hanzi text-2xl font-bold leading-none">
                {report.passed ? '合格' : '未合格'}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider mt-1">
                {report.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
              </span>
            </div>
          </div>

          {/* Total Official Score */}
          <div className="mt-6 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Tổng điểm chính thức (总分)
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span
                  className={`text-5xl font-bold font-mono ${
                    report.passed ? 'text-jade' : 'text-cinnabar'
                  }`}
                >
                  {report.totalScore}
                </span>
                <span className="text-xl font-bold text-ink-muted">/ {report.maxScore}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void startMockSet(examSetId, examTitle)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cinnabar px-4 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Thi lại đề này
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:bg-subtle cursor-pointer"
              >
                Về danh sách đề
              </button>
            </div>
          </div>

          {/* Skill Scores / 100 */}
          <div
            className={`mt-6 grid gap-3 ${
              scale.hasWriting ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {scale.sections.map((sec) => {
              const sScore = report.sectionScores[sec] ?? 0;
              const raw = report.sectionRaw[sec];
              const meta = SECTION_META[sec];
              return (
                <div key={sec} className="rounded-2xl border border-line bg-paper p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-ink">{meta.label}</span>
                    <span className="font-hanzi text-sm text-ink-muted">{meta.zh}</span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold font-mono text-ink">{sScore}</span>
                    <span className="text-sm font-semibold text-ink-muted">/ 100</span>
                  </div>
                  <div className="h-2 rounded-full bg-subtle overflow-hidden">
                    <div
                      className={`h-full rounded-full ${sScore >= 60 ? 'bg-jade' : 'bg-cinnabar'}`}
                      style={{ width: `${sScore}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-ink-muted">
                    Đúng {raw.correct}/{raw.total} ý
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Review by Section */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-subtle p-1.5 border border-line">
            {scale.sections.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setReviewSection(sec)}
                className={`flex-1 min-w-[120px] rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer ${
                  reviewSection === sec
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {SECTION_META[sec].label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {aiError && reviewSection === 'writing' && (
              <div className="rounded-xl border border-cinnabar/40 bg-cinnabar-soft px-4 py-2.5 text-xs text-cinnabar font-medium">
                {aiError}
              </div>
            )}
            {reviewItems.map((item, idx) => {
              const g = gradeQuestion(item, answers[item.id]);
              const isEssay = item.category === 'essay';
              const offlineEssay = isEssay ? gradeEssayOffline(item, answers[item.id]?.single ?? '') : null;
              const aiFeedback = aiFeedbackMap[item.id];
              const displayCorrect = aiFeedback ? aiFeedback.score50 : g.correct;
              const displayFullyCorrect = aiFeedback ? aiFeedback.score50 >= 30 : g.isFullyCorrect;
              const numLabel = formatRangeLabel(item, idx);

              return (
                <div key={item.id} className="rounded-2xl border border-line bg-surface p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-bold text-ink">
                      <span className="mr-2 rounded bg-subtle px-1.5 py-0.5 text-[11px] font-medium text-ink-muted">
                        {CATEGORY_META[item.category].shortLabel}
                      </span>
                      Câu {numLabel}:{' '}
                      <span className="font-hanzi-sans">{item.passageTitle ?? item.prompt}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold shrink-0 ${
                        displayFullyCorrect
                          ? 'bg-jade-soft text-jade'
                          : 'bg-cinnabar-soft text-cinnabar'
                      }`}
                    >
                      {displayFullyCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      {displayCorrect}/{g.total}
                    </span>
                  </div>

                  {isEssay ? (
                    <div className="space-y-2.5 text-xs">
                      <div className="rounded-xl bg-paper border border-line p-3 space-y-1">
                        <div className="font-bold text-ink">Bài viết của bạn ({offlineEssay?.charCount ?? 0} chữ Hán):</div>
                        <div className="font-hanzi text-sm text-ink whitespace-pre-wrap leading-relaxed">
                          {(answers[item.id]?.single ?? '').trim() || '(Chưa nhập bài viết)'}
                        </div>
                      </div>

                      {offlineEssay && (
                        <div className="text-ink-secondary leading-relaxed">
                          <strong className="text-ink">Chấm nhanh offline:</strong> {offlineEssay.feedback}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={aiGradingId === item.id || !(answers[item.id]?.single ?? '').trim()}
                          onClick={() => void handleGradeEssayAI(item)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo px-3.5 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-45 cursor-pointer"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          {aiGradingId === item.id
                            ? 'AI đang chấm bài…'
                            : aiFeedback
                              ? 'Chấm lại bằng AI Gemini'
                              : 'Chấm & nhận xét chi tiết bằng AI Gemini'}
                        </button>
                      </div>

                      {aiFeedback && (
                        <div className="rounded-xl border border-indigo/35 bg-indigo-soft/40 p-3.5 space-y-1.5">
                          <div className="font-bold text-indigo">
                            Nhận xét từ AI Gemini: {aiFeedback.score50}/50 điểm
                          </div>
                          <div className="text-ink-secondary">
                            <strong className="text-ink">Điểm mạnh:</strong> {aiFeedback.strengths}
                          </div>
                          <div className="text-ink-secondary">
                            <strong className="text-ink">Lỗi &amp; góp ý sửa:</strong> {aiFeedback.errors}
                          </div>
                          {aiFeedback.improvedSample && (
                            <div className="pt-1.5 border-t border-indigo/20">
                              <strong className="text-ink">Phiên bản nâng cấp gợi ý:</strong>
                              <p className="mt-1 font-hanzi text-sm text-ink leading-relaxed">
                                {aiFeedback.improvedSample}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {item.sampleEssay && (
                        <div className="rounded-xl border border-line bg-paper p-3 space-y-1">
                          <div className="font-bold text-ink">Bài văn mẫu tham khảo:</div>
                          <p className="font-hanzi text-sm text-ink leading-relaxed">{item.sampleEssay}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-xs text-ink-secondary leading-relaxed">{item.explanation}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==================== RUNNING EXAM ROOM ====================
  const q = questions[currentIdx];
  const activeSection: HSKSectionKey = q.section ?? 'reading';
  const sectionTabs = scale.sections;
  const visibleIndices = onlyFlagged
    ? questions.map((item, i) => (flaggedIds.includes(item.id) ? i : -1)).filter((i) => i >= 0)
    : questions.map((item, i) => ((item.section ?? 'reading') === activeSection ? i : -1)).filter((i) => i >= 0);
  const isFlagged = flaggedIds.includes(q.id);

  const jumpToSection = (sec: HSKSectionKey) => {
    setOnlyFlagged(false);
    const idx = questions.findIndex((item) => (item.section ?? 'reading') === sec);
    if (idx >= 0) setCurrentIdx(idx);
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* Sticky Top Bar */}
      <div className="sticky top-[60px] lg:top-0 z-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface/95 backdrop-blur px-3.5 sm:px-5 py-2.5 shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="rounded-lg bg-cinnabar-soft px-2 py-1 text-xs font-bold text-cinnabar shrink-0">
            HSK {selectedLevel}
          </span>
          <span className="text-xs font-semibold text-ink truncate hidden sm:inline">
            {examTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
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
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold cursor-pointer ${
                onlyFlagged
                  ? 'border-amber bg-amber text-white'
                  : 'border-amber/40 bg-amber-soft text-amber'
              }`}
            >
              <Flag className="h-3.5 w-3.5" /> {flaggedIds.length}
            </button>
          )}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-mono font-bold ${
              secondsLeft < 180 ? 'bg-cinnabar-soft text-cinnabar' : 'bg-subtle text-ink'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {formatTimer(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={pauseAndExit}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-ink hover:bg-subtle cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Tạm dừng &amp; Lưu</span>
          </button>
          <button
            type="button"
            onClick={finishExam}
            className="rounded-lg bg-jade px-3 py-1 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
          >
            Nộp bài
          </button>
        </div>
      </div>

      {/* Section Switcher Bar */}
      <div
        className={`grid gap-1.5 rounded-xl bg-subtle p-1.5 border border-line ${
          sectionTabs.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
        }`}
      >
        {sectionTabs.map((sec) => {
          const secQs = questions.filter((item) => (item.section ?? 'reading') === sec);
          const { answered, total } = countSectionItems(secQs, answers);
          const active = !onlyFlagged && activeSection === sec;
          const Icon = SECTION_META[sec].icon;
          return (
            <button
              key={sec}
              type="button"
              onClick={() => jumpToSection(sec)}
              className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 ${
                active ? 'bg-surface text-cinnabar shadow-xs' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{SECTION_META[sec].zh} · {answered}/{total}</span>
            </button>
          );
        })}
      </div>

      {/* Navigator Dots */}
      <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {visibleIndices.map((i, localIdx) => {
          const item = questions[i];
          const g = gradeQuestion(item, answers[item.id]);
          const itemFlagged = flaggedIds.includes(item.id);
          const active = i === currentIdx;
          const label = formatRangeLabel(item, localIdx);
          const isRange = label.includes('–');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIdx(i)}
              className={`relative shrink-0 h-9 sm:h-8 ${
                isRange ? 'px-2.5 min-w-[46px]' : 'w-9 sm:w-8'
              } rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-cinnabar text-white'
                  : g.isAnswered
                    ? 'bg-jade-soft text-jade border border-jade/40'
                    : 'bg-surface border border-line text-ink-muted hover:text-ink'
              }`}
            >
              {label}
              {itemFlagged && (
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber ring-2 ring-paper" />
              )}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <QuestionRenderer
        question={q}
        answer={answers[q.id]}
        onChange={(next) => setAnswers((prev) => ({ ...prev, [q.id]: next }))}
        mode="mock"
        checked={false}
        showPinyin={scale.showPinyin}
        flagged={isFlagged}
        onToggleFlag={() => toggleFlag(q.id)}
        maxAudioPlays={limitListening && q.category === 'listening' ? 2 : undefined}
        audioPlaysUsed={playCounts[q.id] ?? 0}
        onAudioPlayed={() =>
          setPlayCounts((prev) => ({ ...prev, [q.id]: (prev[q.id] ?? 0) + 1 }))
        }
      />

      {/* Footer Nav */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="rounded-xl bg-subtle px-4 py-2.5 text-xs font-semibold text-ink disabled:opacity-40 cursor-pointer"
        >
          ← Câu trước
        </button>
        {currentIdx + 1 < questions.length ? (
          <button
            type="button"
            onClick={() => setCurrentIdx((i) => i + 1)}
            className="rounded-xl bg-cinnabar px-5 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
          >
            Câu tiếp →
          </button>
        ) : (
          <button
            type="button"
            onClick={finishExam}
            className="rounded-xl bg-jade px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
          >
            Nộp bài &amp; Xem phiếu điểm
          </button>
        )}
      </div>
    </div>
  );
}
