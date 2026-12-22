import { useCallback, useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import type { ExamQuestion, HSKLevel, VocabWord } from '../types';
import { CURATED_FILL_QUESTIONS, CURATED_ORDER_QUESTIONS } from '../data/examBank';
import { loadLevelVocab } from '../lib/vocabLoader';
import { useAppStore } from '../store/useAppStore';
import { AudioButton } from '../components/AudioButton';
import { formatShortDate } from '../lib/vietnamese';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildExamQuestions(level: HSKLevel, vocab: VocabWord[], totalCount: number): ExamQuestion[] {
  const questions: ExamQuestion[] = [];
  const pool = shuffle(vocab.slice(0, Math.min(vocab.length, 450)));

  const listeningCount = Math.max(2, Math.round(totalCount * 0.25));
  const vocabCount = Math.max(2, Math.round(totalCount * 0.25));
  const fillCount = Math.max(2, Math.round(totalCount * 0.25));
  const orderCount = Math.max(1, totalCount - listeningCount - vocabCount - fillCount);

  let poolIdx = 0;
  const pickDistractors = (target: VocabWord, n = 3): VocabWord[] => {
    const seen = new Set([target.hanzi]);
    const res: VocabWord[] = [];
    for (let k = 0; k < pool.length && res.length < n; k += 1) {
      const c = pool[Math.floor(Math.random() * pool.length)];
      if (!seen.has(c.hanzi)) {
        seen.add(c.hanzi);
        res.push(c);
      }
    }
    return res;
  };

  // Listening
  for (let i = 0; i < listeningCount && poolIdx < pool.length; i += 1, poolIdx += 1) {
    const target = pool[poolIdx];
    const options = shuffle([target, ...pickDistractors(target)]).map((w) => w.meaning);
    questions.push({
      id: `l-${i}`,
      type: 'listening',
      level,
      prompt: 'Nghe phát âm và chọn nghĩa tiếng Việt đúng:',
      audioText: target.hanzi,
      options,
      answer: target.meaning,
      pinyin: target.pinyin,
      vi: `${target.hanzi} — ${target.meaning}`,
      explanation: `Từ được đọc là "${target.hanzi}" (${target.pinyin}), nghĩa là "${target.meaning}".`,
    });
  }

  // Vocab meaning
  for (let i = 0; i < vocabCount && poolIdx < pool.length; i += 1, poolIdx += 1) {
    const target = pool[poolIdx];
    const options = shuffle([target, ...pickDistractors(target)]).map((w) => w.meaning);
    questions.push({
      id: `v-${i}`,
      type: 'vocab',
      level,
      prompt: `Từ "${target.hanzi}" có nghĩa là gì?`,
      subText: target.hanzi,
      options,
      answer: target.meaning,
      pinyin: target.pinyin,
      vi: target.meaning,
      explanation: `"${target.hanzi}" đọc là "${target.pinyin}", nghĩa là "${target.meaning}".`,
    });
  }

  // Fill in the blank (curated)
  const fills = shuffle(CURATED_FILL_QUESTIONS.filter((q) => q.level === level)).slice(0, fillCount);
  fills.forEach((q, i) => {
    questions.push({
      id: `f-${i}`,
      type: 'fill',
      level,
      prompt: q.prompt,
      options: shuffle(q.options),
      answer: q.answer,
      pinyin: q.pinyin,
      vi: q.vi,
      explanation: q.explanation,
    });
  });

  // Sentence order (curated)
  const orders = shuffle(CURATED_ORDER_QUESTIONS.filter((q) => q.level === level)).slice(0, orderCount);
  orders.forEach((q, i) => {
    questions.push({
      id: `o-${i}`,
      type: 'order',
      level,
      prompt: 'Sắp xếp các từ sau thành câu tiếng Trung hoàn chỉnh:',
      words: shuffle(q.words),
      answer: q.answer,
      pinyin: q.pinyin,
      vi: q.vi,
      explanation: q.explanation,
    });
  });

  return shuffle(questions);
}

const TYPE_LABELS = {
  listening: 'Nghe hiểu',
  vocab: 'Từ vựng',
  fill: 'Điền từ',
  order: 'Sắp xếp câu',
};

export function ExamPage() {
  const { selectedLevel, setSelectedLevel, progress, recordExamResult } = useAppStore();
  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [examMode, setExamMode] = useState<'practice' | 'mock'>('mock');
  const [questionCount, setQuestionCount] = useState(10);
  const [loading, setLoading] = useState(false);

  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  // For sentence-ordering, track selected token indices per question
  const [orderPicked, setOrderPicked] = useState<Record<string, number[]>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const finishExam = useCallback(() => {
    const dur = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    setDurationSec(dur);
    let correct = 0;
    for (const q of questions) {
      if ((answers[q.id] ?? '').replace(/\s+/g, '') === q.answer.replace(/\s+/g, '')) {
        correct += 1;
      }
    }
    const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    recordExamResult({
      id: `exam-${Date.now()}`,
      level: selectedLevel,
      mode: examMode,
      total: questions.length,
      correct,
      scorePercent: pct,
      durationSec: dur,
      date: new Date().toISOString(),
    });
    setPhase('result');
  }, [answers, examMode, questions, recordExamResult, selectedLevel, startedAt]);

  // Countdown timer for mock mode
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
      const qs = buildExamQuestions(selectedLevel, vocab, questionCount);
      setQuestions(qs);
      setAnswers({});
      setOrderPicked({});
      setCurrentIdx(0);
      setStartedAt(Date.now());
      setSecondsLeft(questionCount * 45);
      setPhase('running');
    } finally {
      setLoading(false);
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const correctCount = useMemo(
    () =>
      questions.filter(
        (q) => (answers[q.id] ?? '').replace(/\s+/g, '') === q.answer.replace(/\s+/g, '')
      ).length,
    [answers, questions]
  );

  // ==================== SETUP ====================
  if (phase === 'setup') {
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Luyện tập &amp; Thi thử HSK 3.0</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Đề thi tổng hợp 4 dạng bài: Nghe hiểu, Từ vựng, Điền từ vào chỗ trống và Sắp xếp câu chuẩn HSK 1–6.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              1. Chọn cấp độ HSK
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setSelectedLevel(lv)}
                  className={`rounded-xl py-2.5 text-sm font-bold border transition-colors cursor-pointer ${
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                2. Chế độ làm bài
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setExamMode('mock')}
                  className={`rounded-xl border py-2.5 text-xs font-semibold cursor-pointer ${
                    examMode === 'mock'
                      ? 'border-indigo bg-indigo-soft text-indigo'
                      : 'border-line bg-paper text-ink-secondary'
                  }`}
                >
                  Thi thử (bấm giờ)
                </button>
                <button
                  type="button"
                  onClick={() => setExamMode('practice')}
                  className={`rounded-xl border py-2.5 text-xs font-semibold cursor-pointer ${
                    examMode === 'practice'
                      ? 'border-jade bg-jade-soft text-jade'
                      : 'border-line bg-paper text-ink-secondary'
                  }`}
                >
                  Luyện tập (tự do)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                3. Số lượng câu hỏi
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[10, 20, 30].map((c) => (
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
                    {c} câu
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void startExam()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-cinnabar py-3.5 text-sm font-bold text-white hover:bg-cinnabar-hover transition-colors cursor-pointer disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            {loading ? 'Đang tạo đề thi…' : `Bắt đầu ${examMode === 'mock' ? 'thi thử' : 'luyện tập'} HSK ${selectedLevel}`}
          </button>
        </div>

        {/* History */}
        {progress.examHistory.length > 0 && (
          <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
            <h2 className="text-sm font-bold text-ink">Lịch sử làm bài</h2>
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
                      {item.correct}/{item.total} câu ({Math.floor(item.durationSec / 60)}p{item.durationSec % 60}s)
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-bold ${
                        item.scorePercent >= 60 ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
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
    const pct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    const pass = pct >= 60;
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <div className="rounded-3xl border border-line bg-surface p-8 text-center space-y-4">
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
              pass ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
            }`}
          >
            <Award className="h-9 w-9" />
          </div>
          <h2 className="text-2xl font-bold text-ink">
            {pass ? 'Chúc mừng! Bạn đã đạt yêu cầu' : 'Cần ôn tập thêm một chút nữa!'}
          </h2>
          <div className="text-4xl font-bold text-ink">
            <span className={pass ? 'text-jade' : 'text-cinnabar'}>{pct}%</span>
          </div>
          <p className="text-sm text-ink-secondary">
            Trả lời đúng <strong>{correctCount}/{questions.length}</strong> câu · Thời gian: {Math.floor(durationSec / 60)} phút {durationSec % 60} giây
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => void startExam()}
              className="inline-flex items-center gap-2 rounded-xl bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" /> Làm đề mới
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:bg-subtle cursor-pointer"
            >
              Chọn cấp độ khác
            </button>
          </div>
        </div>

        {/* Review list */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-ink">Chi tiết đáp án &amp; Giải thích</h3>
          {questions.map((q, i) => {
            const userAns = answers[q.id] ?? '';
            const ok = userAns.replace(/\s+/g, '') === q.answer.replace(/\s+/g, '');
            return (
              <div key={q.id} className="rounded-2xl border border-line bg-surface p-4 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-bold text-ink">
                    <span className="mr-2 rounded bg-subtle px-1.5 py-0.5 text-[11px] font-medium text-ink-muted">
                      {TYPE_LABELS[q.type]}
                    </span>
                    Câu {i + 1}: <span className="font-hanzi-sans">{q.prompt}</span>
                    {q.subText && <span className="ml-2 font-hanzi text-base text-cinnabar">{q.subText}</span>}
                  </div>
                  {ok ? (
                    <CheckCircle2 className="h-5 w-5 text-jade shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-cinnabar shrink-0" />
                  )}
                </div>
                <div className="text-xs space-y-1">
                  <div>
                    Bạn chọn:{' '}
                    <strong className={ok ? 'text-jade' : 'text-cinnabar'}>
                      {userAns || '(bỏ trống)'}
                    </strong>
                  </div>
                  {!ok && (
                    <div>
                      Đáp án đúng: <strong className="text-jade font-hanzi-sans">{q.answer}</strong>
                    </div>
                  )}
                  <div className="text-ink-secondary pt-1">{q.explanation}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== RUNNING ====================
  const q = questions[currentIdx];
  const currentAnswer = answers[q.id] ?? '';
  const pickedIndices = orderPicked[q.id] ?? [];

  const toggleOrderToken = (tokIdx: number) => {
    if (!q.words) return;
    const exists = pickedIndices.includes(tokIdx);
    const next = exists ? pickedIndices.filter((x) => x !== tokIdx) : [...pickedIndices, tokIdx];
    setOrderPicked((prev) => ({ ...prev, [q.id]: next }));
    const sentence = next.map((i) => q.words![i]).join('');
    setAnswers((prev) => ({ ...prev, [q.id]: sentence }));
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Top Bar */}
      <div className="sticky top-[60px] lg:top-0 z-10 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-line bg-surface/95 backdrop-blur px-4 sm:px-5 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-cinnabar-soft px-2.5 py-1 text-xs font-bold text-cinnabar">
            HSK {selectedLevel}
          </span>
          <span className="text-xs font-semibold text-ink">
            Câu {currentIdx + 1} / {questions.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {examMode === 'mock' && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono font-bold ${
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
          const hasAns = Boolean(answers[item.id]);
          const active = i === currentIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIdx(i)}
              className={`shrink-0 h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-cinnabar text-white'
                  : hasAns
                    ? 'bg-jade-soft text-jade border border-jade/30'
                    : 'bg-surface border border-line text-ink-muted hover:text-ink'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-line bg-surface p-6 space-y-5">
        <div className="space-y-2">
          <span className="rounded-full bg-subtle px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary">
            {TYPE_LABELS[q.type]}
          </span>
          <h2 className="text-lg font-bold text-ink leading-relaxed font-hanzi-sans">{q.prompt}</h2>
        </div>

        {q.type === 'listening' && q.audioText && (
          <div className="flex items-center justify-center py-4">
            <AudioButton text={q.audioText} label="Bấm để nghe phát âm" size="lg" variant="solid" />
          </div>
        )}

        {q.type === 'vocab' && q.subText && (
          <div className="text-center py-4">
            <span className="font-hanzi text-5xl font-bold text-ink">{q.subText}</span>
          </div>
        )}

        {q.type === 'order' && q.words ? (
          <div className="space-y-4">
            {/* Answer drop zone */}
            <div className="min-h-[60px] rounded-xl border-2 border-dashed border-line bg-paper p-3 flex flex-wrap items-center gap-2">
              {pickedIndices.length === 0 ? (
                <span className="text-xs text-ink-muted">Bấm vào các thẻ từ bên dưới theo đúng thứ tự…</span>
              ) : (
                pickedIndices.map((ti) => (
                  <button
                    key={ti}
                    type="button"
                    onClick={() => toggleOrderToken(ti)}
                    className="rounded-xl bg-cinnabar text-white px-3.5 py-2 font-hanzi text-lg font-semibold cursor-pointer"
                  >
                    {q.words![ti]}
                  </button>
                ))
              )}
            </div>

            {/* Token pool */}
            <div className="flex flex-wrap gap-2">
              {q.words.map((word, ti) => {
                const used = pickedIndices.includes(ti);
                return (
                  <button
                    key={`${word}-${ti}`}
                    type="button"
                    disabled={used}
                    onClick={() => toggleOrderToken(ti)}
                    className={`min-h-[42px] rounded-xl border px-3.5 sm:px-4 py-2 font-hanzi text-base sm:text-lg font-semibold transition-colors cursor-pointer ${
                      used
                        ? 'border-line bg-subtle text-ink-muted opacity-35 cursor-default'
                        : 'border-line bg-surface text-ink hover:border-cinnabar hover:bg-cinnabar-soft'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
            <div className="text-xs text-ink-muted">Nghĩa gợi ý: {q.vi}</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.options?.map((opt, idx) => {
              const selected = currentAnswer === opt;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                    selected
                      ? 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold'
                      : 'border-line bg-paper text-ink hover:bg-subtle'
                  }`}
                >
                  <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  <span className="font-hanzi-sans">{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-line">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="rounded-xl bg-subtle px-4 py-2 text-xs font-semibold text-ink disabled:opacity-40 cursor-pointer"
          >
            ← Câu trước
          </button>
          {currentIdx + 1 < questions.length ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="rounded-xl bg-cinnabar px-5 py-2 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              Câu tiếp →
            </button>
          ) : (
            <button
              type="button"
              onClick={finishExam}
              className="rounded-xl bg-jade px-5 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              Hoàn tất &amp; Nộp bài
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
