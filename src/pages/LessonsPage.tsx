import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Bot,
  CheckCircle2,
  Eye,
  EyeOff,
  PenTool,
  Play,
  Plus,
  Square,
} from 'lucide-react';
import type { HSKLevel } from '../types';
import { getLessonById, getLessonsByLevel } from '../data/lessons';
import { useAppStore } from '../store/useAppStore';
import { getCardStatus, makeCardKey } from '../lib/srs';
import { speakChinese, stopSpeaking } from '../lib/speech';
import { AudioButton } from '../components/AudioButton';

type LessonTab = 'vocab' | 'grammar' | 'dialogue' | 'quiz';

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
    saveLessonDraft,
    toggleBookmarkLesson,
    openWriterFor,
    openAIWithPrompt,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<LessonTab>('vocab');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const stopSequenceRef = useRef(false);

  const lessons = getLessonsByLevel(selectedLevel);
  const activeLesson = selectedLessonId ? getLessonById(selectedLessonId) : undefined;

  // Restore saved draft if resuming the same lesson
  useEffect(() => {
    const draft = progress.lessonDraft;
    if (selectedLessonId && draft && draft.lessonId === selectedLessonId) {
      setActiveTab(draft.tab);
      setQuizAnswers(draft.quizAnswers ?? {});
    } else {
      setActiveTab('vocab');
      setQuizAnswers({});
    }
    stopSequenceRef.current = true;
    setPlayingLineIdx(null);
    stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLessonId]);

  // Auto-save lesson draft while studying
  useEffect(() => {
    if (!activeLesson) return;
    if (progress.completedLessons.includes(activeLesson.id) && Object.keys(quizAnswers).length === 0) {
      return;
    }
    saveLessonDraft({
      lessonId: activeLesson.id,
      level: activeLesson.level,
      tab: activeTab,
      quizAnswers,
      updatedAt: Date.now(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLesson?.id, activeTab, quizAnswers]);

  useEffect(() => {
    return () => {
      stopSequenceRef.current = true;
      stopSpeaking();
    };
  }, []);

  const showPinyin = progress.settings.showPinyin;
  const showVi = progress.settings.showVietnamese;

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

  // Level overview list
  if (!activeLesson) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Lộ trình bài học HSK 3.0</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            30 bài học chọn lọc trải đều 6 cấp độ (HSK 1–6), gồm từ vựng, ngữ pháp, hội thoại song ngữ và kiểm tra nhanh.
          </p>
        </div>

        {/* Level Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {([1, 2, 3, 4, 5, 6] as HSKLevel[]).map((lv) => {
            const active = selectedLevel === lv;
            return (
              <button
                key={lv}
                type="button"
                onClick={() => setSelectedLevel(lv)}
                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-cinnabar text-white'
                    : 'bg-surface border border-line text-ink-secondary hover:text-ink hover:bg-subtle'
                }`}
              >
                HSK {lv}
              </button>
            );
          })}
        </div>

        {/* Unit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => {
            const completed = progress.completedLessons.includes(lesson.id);
            const bookmarked = progress.bookmarkedLessons.includes(lesson.id);
            const isInProgress =
              progress.lessonDraft?.lessonId === lesson.id && !completed;
            return (
              <div
                key={lesson.id}
                onClick={() => setSelectedLessonId(lesson.id)}
                className="text-left rounded-2xl border border-line bg-surface p-5 hover:border-cinnabar/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-cinnabar-soft px-2.5 py-0.5 text-xs font-bold text-cinnabar">
                        Bài {lesson.unit}
                      </span>
                      {isInProgress && (
                        <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-bold text-amber">
                          Đang học dở
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      {completed && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-jade-soft px-2.5 py-0.5 text-xs font-semibold text-jade">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Đã học xong
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmarkLesson(lesson.id);
                        }}
                        className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                          bookmarked
                            ? 'text-amber bg-amber-soft'
                            : 'text-ink-muted hover:text-amber hover:bg-subtle'
                        }`}
                        title={bookmarked ? 'Bỏ đánh dấu bài học' : 'Đánh dấu bài học'}
                        aria-label="Đánh dấu bài học"
                      >
                        <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 font-hanzi text-xl font-bold text-ink">{lesson.titleZh}</div>
                  {showPinyin && (
                    <div className="text-xs font-medium text-cinnabar mt-0.5">{lesson.titlePinyin}</div>
                  )}
                  <h3 className="mt-2 text-base font-bold text-ink">{lesson.title}</h3>
                  <p className="mt-1 text-xs text-ink-secondary leading-relaxed">{lesson.description}</p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-line text-xs text-ink-muted">
                  <span>{lesson.vocabulary.length} từ trọng tâm</span>
                  <span>·</span>
                  <span>{lesson.grammar.length} ngữ pháp</span>
                  <span>·</span>
                  <span>{lesson.dialogue.length} câu hội thoại</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const isCompleted = progress.completedLessons.includes(activeLesson.id);
  const quizCorrectCount = activeLesson.quiz.filter(
    (q, idx) => quizAnswers[idx] === q.answerIndex
  ).length;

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
          <div className="flex items-center gap-2 mb-1">
            <span className="rounded-md bg-cinnabar-soft px-2 py-0.5 text-xs font-bold text-cinnabar">
              HSK {activeLesson.level} · Bài {activeLesson.unit}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-jade-soft px-2.5 py-0.5 text-xs font-semibold text-jade">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Đã hoàn thành
              </span>
            )}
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
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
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
            {progress.bookmarkedLessons.includes(activeLesson.id) ? 'Đã đánh dấu' : 'Đánh dấu'}
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ showPinyin: !showPinyin })}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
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
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              showVi
                ? 'border-jade/40 bg-jade-soft text-jade'
                : 'border-line bg-surface text-ink-secondary'
            }`}
          >
            {showVi ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Tiếng Việt
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl bg-subtle p-1.5 border border-line">
        {(
          [
            { id: 'vocab', label: `Từ vựng (${activeLesson.vocabulary.length})` },
            { id: 'grammar', label: `Ngữ pháp (${activeLesson.grammar.length})` },
            { id: 'dialogue', label: `Hội thoại (${activeLesson.dialogue.length})` },
            { id: 'quiz', label: `Kiểm tra (${activeLesson.quiz.length})` },
          ] as { id: LessonTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-2.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* VOCAB TAB */}
      {activeTab === 'vocab' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {activeLesson.vocabulary.map((v) => {
            const cardKey = makeCardKey(activeLesson.level, v.hanzi);
            const saved = progress.srsCards[cardKey];
            const status = getCardStatus(saved);

            return (
              <div
                key={v.hanzi}
                className="rounded-2xl border border-line bg-surface p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="font-hanzi text-2xl font-bold text-ink">{v.hanzi}</span>
                      {v.pos && (
                        <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                          {v.pos}
                        </span>
                      )}
                    </div>
                    {showPinyin && (
                      <div className="mt-0.5 text-sm font-medium text-cinnabar">{v.pinyin}</div>
                    )}
                    {showVi && (
                      <div className="mt-1 text-sm text-ink-secondary">{v.meaning}</div>
                    )}
                  </div>
                  <AudioButton text={v.hanzi} />
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-line">
                  <button
                    type="button"
                    onClick={() =>
                      saved
                        ? toggleMasteredWord({ ...v, level: activeLesson.level })
                        : addOrGetCard({ ...v, level: activeLesson.level })
                    }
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
          })}
        </div>
      )}

      {/* GRAMMAR TAB */}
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
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Ví dụ minh họa</div>
                {g.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-3 rounded-xl bg-paper border border-line p-3.5"
                  >
                    <div>
                      <div className="font-hanzi text-lg font-semibold text-ink">{ex.zh}</div>
                      {showPinyin && <div className="text-xs text-cinnabar mt-0.5">{ex.pinyin}</div>}
                      {showVi && <div className="text-sm text-ink-secondary mt-1">{ex.vi}</div>}
                    </div>
                    <AudioButton text={ex.zh} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DIALOGUE TAB */}
      {activeTab === 'dialogue' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
            <span className="text-sm font-semibold text-ink">Hội thoại tình huống</span>
            <button
              type="button"
              onClick={playDialogueSequence}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                playingLineIdx !== null
                  ? 'bg-cinnabar text-white'
                  : 'bg-subtle text-ink hover:bg-cinnabar hover:text-white'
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
              return (
                <div
                  key={idx}
                  className={`flex ${isRight ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[78%] rounded-2xl border p-4 transition-all ${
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
                          {line.zh}
                        </div>
                        {showPinyin && (
                          <div className="mt-1 text-xs font-medium text-cinnabar">{line.pinyin}</div>
                        )}
                        {showVi && (
                          <div className="mt-1 text-sm text-ink-secondary">{line.vi}</div>
                        )}
                      </div>
                      <AudioButton text={line.zh} size="sm" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* QUIZ TAB */}
      {activeTab === 'quiz' && (
        <div className="space-y-4">
          {activeLesson.quiz.map((q, qIdx) => {
            const picked = quizAnswers[qIdx];
            const answered = picked !== undefined;
            const correct = picked === q.answerIndex;
            return (
              <div key={qIdx} className="rounded-2xl border border-line bg-surface p-5 space-y-3">
                <div className="text-sm font-bold text-ink">
                  Câu {qIdx + 1}: <span className="font-hanzi-sans">{q.question}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    let cls =
                      'border-line bg-paper text-ink hover:bg-subtle';
                    if (answered) {
                      if (oIdx === q.answerIndex) {
                        cls = 'border-jade bg-jade-soft text-jade font-semibold';
                      } else if (oIdx === picked) {
                        cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                      } else {
                        cls = 'border-line bg-paper text-ink-muted opacity-65';
                      }
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`rounded-xl border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span className="font-semibold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                        <span className="font-hanzi-sans">{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      correct ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
                    }`}
                  >
                    <strong>{correct ? 'Chính xác!' : 'Chưa đúng.'}</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}

          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-ink-secondary">
              Kết quả kiểm tra nhanh:{' '}
              <strong className="text-ink">
                {quizCorrectCount}/{activeLesson.quiz.length}
              </strong>{' '}
              câu đúng
            </div>
            <button
              type="button"
              onClick={() => completeLesson(activeLesson.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-jade-soft text-jade'
                  : 'bg-cinnabar text-white hover:bg-cinnabar-hover'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành bài học'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
