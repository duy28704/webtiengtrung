import { useEffect, useState } from 'react';
import { CheckCircle2, Flag, Keyboard, MousePointerClick, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { ExamQuestion, QuestionAnswerState } from '../../types';
import { CATEGORY_META, normalizeChineseAnswer } from '../../lib/examGenerator';
import { extractCJKChars } from '../../lib/vietnamese';
import { gradeEssayOffline } from '../../data/essayBank';
import { speakChinese } from '../../lib/speech';
import { useAppStore } from '../../store/useAppStore';
import { AudioButton } from '../AudioButton';

interface QuestionRendererProps {
  question: ExamQuestion;
  answer?: QuestionAnswerState;
  onChange: (next: QuestionAnswerState) => void;
  mode: 'practice' | 'mock';
  checked: boolean;
  showPinyin: boolean;
  flagged?: boolean;
  onToggleFlag?: () => void;
  maxAudioPlays?: number;
  audioPlaysUsed?: number;
  onAudioPlayed?: () => void;
}

export function QuestionRenderer({
  question: q,
  answer,
  onChange,
  mode,
  checked,
  showPinyin,
  flagged = false,
  onToggleFlag,
  maxAudioPlays,
  audioPlaysUsed = 0,
  onAudioPlayed,
}: QuestionRendererProps) {
  const { progress } = useAppStore();
  const effectivePinyin = showPinyin;
  const [inputMode, setInputMode] = useState<'tap' | 'type'>('tap');
  const [activeBlankIdx, setActiveBlankIdx] = useState<number>(0);
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);
  const [isSpeakingLimited, setIsSpeakingLimited] = useState(false);

  // Reset local interactive pointers when switching questions
  useEffect(() => {
    setActiveBlankIdx(0);
    setActiveLeftId(null);
  }, [q.id]);

  const supportsTypeToggle =
    q.category === 'fill' || q.category === 'word_bank' || q.category === 'passage_cloze';

  const setSingle = (val: string) => onChange({ ...answer, single: val });
  const setBlank = (idx: number, val: string) => {
    const nextBlanks = { ...(answer?.blanks ?? {}), [idx]: val };
    onChange({ ...answer, blanks: nextBlanks });
  };

  const renderInputModeToggle = () => {
    if (!supportsTypeToggle || checked) return null;
    return (
      <div className="inline-flex items-center rounded-xl border border-line bg-subtle p-1 text-xs shrink-0">
        <button
          type="button"
          onClick={() => setInputMode('tap')}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-semibold transition-colors cursor-pointer ${
            inputMode === 'tap' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
          }`}
        >
          <MousePointerClick className="h-3.5 w-3.5" /> Chạm chọn
        </button>
        <button
          type="button"
          onClick={() => setInputMode('type')}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-semibold transition-colors cursor-pointer ${
            inputMode === 'type' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
          }`}
        >
          <Keyboard className="h-3.5 w-3.5" /> Tự gõ
        </button>
      </div>
    );
  };

  const handleBankWordClick = (word: string, totalBlanks: number) => {
    if (checked) return;
    const blanks = answer?.blanks ?? {};
    const targetIdx =
      activeBlankIdx < totalBlanks && !blanks[activeBlankIdx]
        ? activeBlankIdx
        : Array.from({ length: totalBlanks }, (_, i) => i).find((i) => !blanks[i]) ?? activeBlankIdx;

    const nextBlanks = { ...blanks, [targetIdx]: word };
    onChange({ ...answer, blanks: nextBlanks });
    // Auto advance to next empty blank
    const nextEmpty = Array.from({ length: totalBlanks }, (_, i) => i).find(
      (i) => !nextBlanks[i]
    );
    if (nextEmpty !== undefined) setActiveBlankIdx(nextEmpty);
  };

  const renderWordBank = (totalBlanks: number) => {
    if (!q.wordBank || inputMode === 'type') return null;
    const usedCounts: Record<string, number> = {};
    Object.values(answer?.blanks ?? {}).forEach((w) => {
      if (w) usedCounts[w] = (usedCounts[w] ?? 0) + 1;
    });
    return (
      <div className="rounded-2xl border border-line bg-paper p-3.5 space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
          Ngân hàng từ có sẵn — chạm để điền vào ô ({activeBlankIdx + 1})
        </div>
        <div className="flex flex-wrap gap-2">
          {q.wordBank.map((opt) => {
            const used = (usedCounts[opt.word] ?? 0) > 0;
            return (
              <button
                key={opt.key + opt.word}
                type="button"
                disabled={checked}
                onClick={() => handleBankWordClick(opt.word, totalBlanks)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer disabled:cursor-default ${
                  used
                    ? 'border-line bg-subtle text-ink-muted opacity-50 line-through'
                    : 'border-cinnabar/35 bg-surface text-ink hover:bg-cinnabar-soft hover:border-cinnabar'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-cinnabar-soft text-[11px] font-bold text-cinnabar">
                  {opt.key}
                </span>
                <span>
                  <span className="font-hanzi text-base sm:text-lg font-bold">{opt.word}</span>
                  {effectivePinyin && (
                    <span className="ml-1.5 text-[11px] text-cinnabar">{opt.pinyin}</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-6 space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {q.startNumber !== undefined && (
              <span className="rounded-full bg-cinnabar px-2.5 py-0.5 text-[11px] font-bold text-white">
                {q.endNumber !== undefined && q.endNumber > q.startNumber
                  ? `Câu ${q.startNumber}–${q.endNumber}`
                  : `Câu ${q.startNumber}`}
              </span>
            )}
            <span className="rounded-full bg-subtle px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary">
              {q.sectionPartLabel ?? CATEGORY_META[q.category].label}
            </span>
            {q.mcqVariant === 'true_false' && (
              <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-bold text-amber">
                Đúng / Sai
              </span>
            )}
            {q.mcqVariant === 'pinyin' && (
              <span className="rounded-full bg-indigo-soft px-2 py-0.5 text-[10px] font-bold text-indigo">
                Chọn Pinyin
              </span>
            )}
            {q.mcqVariant === 'vi2zh' && (
              <span className="rounded-full bg-jade-soft px-2 py-0.5 text-[10px] font-bold text-jade">
                Việt → Hán
              </span>
            )}
          </div>
          <h2 className="text-base sm:text-lg font-bold text-ink leading-relaxed font-hanzi-sans">
            {q.prompt}
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {renderInputModeToggle()}
          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                flagged
                  ? 'border-amber bg-amber-soft text-amber'
                  : 'border-line bg-paper text-ink-muted hover:text-amber hover:border-amber/40'
              }`}
              title={flagged ? 'Bỏ cắm cờ câu này' : 'Cắm cờ xem lại sau'}
            >
              <Flag className={`h-3.5 w-3.5 ${flagged ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{flagged ? 'Đã cắm cờ' : 'Cắm cờ'}</span>
            </button>
          )}
        </div>
      </div>

      {/* ==================== 1. MCQ ==================== */}
      {q.category === 'mcq' && (
        <div className="space-y-4">
          {q.mcqVariant === 'true_false' && q.claimText ? (
            <div className="rounded-2xl border border-line bg-paper p-4 space-y-3">
              {effectivePinyin && q.pinyin && (
                <div className="text-xs text-cinnabar">{q.pinyin}</div>
              )}
              <div className="flex items-center justify-between gap-3 rounded-xl bg-cinnabar-soft/60 border border-cinnabar/25 px-3.5 py-2.5">
                <div className="text-sm">
                  <span className="font-semibold text-cinnabar mr-1.5">Nhận định:</span>
                  <span className="font-hanzi text-base font-bold text-ink">{q.claimText}</span>
                </div>
                {mode === 'practice' && <AudioButton text={q.prompt} size="sm" />}
              </div>
            </div>
          ) : (
            q.subText && (
              <div className="flex flex-col items-center justify-center py-4 gap-2 rounded-2xl bg-paper border border-line">
                <div
                  className={`font-bold text-ink text-center px-3 ${
                    q.mcqVariant === 'vi2zh'
                      ? 'text-xl sm:text-2xl'
                      : 'font-hanzi text-4xl sm:text-5xl'
                  }`}
                >
                  {q.subText}
                </div>
                {mode === 'practice' && q.mcqVariant !== 'vi2zh' && (
                  <AudioButton text={q.subText} size="sm" label="Nghe từ" />
                )}
                {effectivePinyin && q.mcqVariant === 'zh2vi' && q.pinyin && (
                  <div className="text-sm font-semibold text-cinnabar">{q.pinyin}</div>
                )}
              </div>
            )
          )}

          <div
            className={`grid gap-2.5 ${
              q.mcqVariant === 'true_false' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {q.options?.map((opt, idx) => {
              const selected = answer?.single === opt;
              const isAnswer = opt === q.answer;
              let cls = 'border-line bg-paper text-ink hover:bg-subtle';
              if (checked) {
                if (isAnswer) cls = 'border-jade bg-jade-soft text-jade font-semibold';
                else if (selected) cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                else cls = 'border-line bg-paper text-ink-muted opacity-60';
              } else if (selected) {
                cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
              }
              return (
                <button
                  key={opt + idx}
                  type="button"
                  disabled={checked}
                  onClick={() => setSingle(opt)}
                  className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="font-bold mr-2">
                    {q.mcqVariant === 'true_false' ? (opt === 'Đúng' ? '✓' : '✗') : `${String.fromCharCode(65 + idx)}.`}
                  </span>
                  <span className={q.mcqVariant === 'vi2zh' ? 'font-hanzi text-lg font-semibold' : ''}>
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== 2. SINGLE FILL ==================== */}
      {q.category === 'fill' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-paper border border-line p-4 text-center space-y-2">
            <div className="font-hanzi text-xl sm:text-2xl font-bold text-ink">
              {q.prompt.replace('___', answer?.single ? `【${answer.single}】` : '（ ___ ）')}
            </div>
            {effectivePinyin && q.pinyin && <div className="text-xs text-cinnabar">{q.pinyin}</div>}
          </div>

          {inputMode === 'type' ? (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-ink-muted">
                Gõ từ tiếng Trung Giản thể vào ô trống:
              </label>
              <input
                type="text"
                disabled={checked}
                value={answer?.single ?? ''}
                onChange={(e) => setSingle(e.target.value)}
                placeholder="Ví dụ: 是, 应该, 但是..."
                className="w-full rounded-xl border border-line bg-paper px-4 py-3 font-hanzi text-lg text-ink focus:outline-none focus:border-cinnabar disabled:opacity-70"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {q.options?.map((opt, idx) => {
                const selected = answer?.single === opt;
                const isAnswer = opt === q.answer;
                let cls = 'border-line bg-paper text-ink hover:bg-subtle';
                if (checked) {
                  if (isAnswer) cls = 'border-jade bg-jade-soft text-jade font-semibold';
                  else if (selected) cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                  else cls = 'border-line bg-paper text-ink-muted opacity-60';
                } else if (selected) {
                  cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                }
                return (
                  <button
                    key={opt + idx}
                    type="button"
                    disabled={checked}
                    onClick={() => setSingle(opt)}
                    className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                    <span className="font-hanzi text-lg font-semibold">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== 3. WORD BANK CLOZE ==================== */}
      {q.category === 'word_bank' && q.bankItems && (
        <div className="space-y-4">
          {renderWordBank(q.bankItems.length)}

          <div className="space-y-3">
            {q.bankItems.map((item, idx) => {
              const val = answer?.blanks?.[idx] ?? '';
              const isOk =
                normalizeChineseAnswer(val) === normalizeChineseAnswer(item.answer);
              const isActive = !checked && activeBlankIdx === idx;
              const parts = item.sentence.split('___');
              return (
                <div
                  key={item.id}
                  onClick={() => !checked && setActiveBlankIdx(idx)}
                  className={`rounded-xl border p-3.5 sm:p-4 space-y-2 transition-colors ${
                    checked
                      ? isOk
                        ? 'border-jade/50 bg-jade-soft/35'
                        : 'border-cinnabar/50 bg-cinnabar-soft/35'
                      : isActive
                        ? 'border-cinnabar bg-cinnabar-soft/25'
                        : 'border-line bg-paper'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-1.5 font-hanzi text-base sm:text-lg text-ink leading-relaxed">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-subtle text-xs font-sans font-bold text-ink-secondary mr-1">
                      {idx + 1}
                    </span>
                    <span>{parts[0]}</span>
                    {inputMode === 'type' ? (
                      <input
                        type="text"
                        disabled={checked}
                        value={val}
                        onChange={(e) => setBlank(idx, e.target.value)}
                        placeholder="gõ từ..."
                        className="inline-block w-24 rounded-lg border border-line bg-surface px-2 py-0.5 text-center font-hanzi text-base text-ink focus:outline-none focus:border-cinnabar"
                      />
                    ) : (
                      <button
                        type="button"
                        disabled={checked}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (val) setBlank(idx, '');
                          setActiveBlankIdx(idx);
                        }}
                        className={`inline-flex min-w-[64px] items-center justify-center rounded-lg border-2 px-2.5 py-0.5 text-base font-bold transition-colors cursor-pointer disabled:cursor-default ${
                          checked
                            ? isOk
                              ? 'border-jade bg-jade-soft text-jade'
                              : 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                            : val
                              ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                              : isActive
                                ? 'border-cinnabar border-dashed bg-surface text-cinnabar'
                                : 'border-line border-dashed bg-surface text-ink-muted'
                        }`}
                      >
                        {val || '___'}
                      </button>
                    )}
                    <span>{parts[1] ?? ''}</span>
                  </div>

                  {effectivePinyin && (
                    <div className="text-xs text-cinnabar pl-7">{item.pinyin}</div>
                  )}

                  {checked && (
                    <div className="pl-7 text-xs space-y-0.5">
                      {!isOk && (
                        <div className="text-jade font-semibold">
                          Đáp án đúng: <span className="font-hanzi text-sm">{item.answer}</span>
                        </div>
                      )}
                      <div className="text-ink-secondary">{item.vi}</div>
                      <div className="text-ink-muted">{item.explanation}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== 4. PASSAGE CLOZE ==================== */}
      {q.category === 'passage_cloze' && q.passageSegments && q.passageAnswers && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {q.passageTitle && (
              <div className="text-sm font-bold text-ink">{q.passageTitle}</div>
            )}
            {mode === 'practice' && (
              <AudioButton
                text={q.passageSegments
                  .map((seg, i) => seg + (i < q.passageAnswers!.length ? q.passageAnswers![i].answer : ''))
                  .join('')}
                label="Nghe cả đoạn"
                size="sm"
              />
            )}
          </div>

          {renderWordBank(q.passageAnswers.length)}

          <div className="rounded-2xl border border-line bg-paper p-4 sm:p-5 font-hanzi text-base sm:text-lg leading-[2.2] text-ink">
            {q.passageSegments.map((seg, idx) => {
              const hasBlank = idx < q.passageAnswers!.length;
              const val = answer?.blanks?.[idx] ?? '';
              const correctAns = hasBlank ? q.passageAnswers![idx].answer : '';
              const isOk =
                normalizeChineseAnswer(val) === normalizeChineseAnswer(correctAns);
              const isActive = !checked && activeBlankIdx === idx;
              return (
                <span key={idx}>
                  <span>{seg}</span>
                  {hasBlank &&
                    (inputMode === 'type' ? (
                      <span className="inline-flex items-center mx-1 align-middle">
                        <span className="text-xs font-sans font-bold text-ink-muted mr-1">
                          ({idx + 1})
                        </span>
                        <input
                          type="text"
                          disabled={checked}
                          value={val}
                          onChange={(e) => setBlank(idx, e.target.value)}
                          placeholder="..."
                          className="w-24 rounded-lg border border-line bg-surface px-2 py-0.5 text-center font-hanzi text-base text-ink focus:outline-none focus:border-cinnabar"
                        />
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={checked}
                        onClick={() => {
                          if (val) setBlank(idx, '');
                          setActiveBlankIdx(idx);
                        }}
                        className={`inline-flex items-center gap-1 mx-1 rounded-lg border-2 px-2.5 py-0.5 text-sm sm:text-base font-bold align-baseline transition-colors cursor-pointer disabled:cursor-default ${
                          checked
                            ? isOk
                              ? 'border-jade bg-jade-soft text-jade'
                              : 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                            : val
                              ? 'border-cinnabar bg-cinnabar-soft text-cinnabar'
                              : isActive
                                ? 'border-cinnabar border-dashed bg-surface text-cinnabar'
                                : 'border-line border-dashed bg-surface text-ink-muted'
                        }`}
                      >
                        <span className="text-[11px] font-sans opacity-75">({idx + 1})</span>
                        <span>{val || '___'}</span>
                      </button>
                    ))}
                </span>
              );
            })}
          </div>

          {effectivePinyin && q.passagePinyin && (
            <div className="rounded-xl bg-subtle/70 px-3.5 py-2.5 text-xs text-cinnabar leading-relaxed">
              {q.passagePinyin}
            </div>
          )}

          {checked && (
            <div className="rounded-2xl border border-line bg-paper p-4 space-y-2.5 text-xs">
              <div className="font-bold text-ink">Giải thích từng ô trống:</div>
              {q.passageAnswers.map((pa, idx) => {
                const userVal = answer?.blanks?.[idx] ?? '';
                const ok = normalizeChineseAnswer(userVal) === normalizeChineseAnswer(pa.answer);
                return (
                  <div key={idx} className="flex items-start gap-2">
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-jade shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 text-cinnabar shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong className={ok ? 'text-jade' : 'text-cinnabar'}>
                        ({idx + 1}) {pa.answer}
                      </strong>
                      {!ok && userVal && (
                        <span className="text-ink-muted ml-1">(bạn điền: {userVal})</span>
                      )}
                      <span className="text-ink-secondary ml-1.5">— {pa.explanation}</span>
                    </div>
                  </div>
                );
              })}
              {q.passageVi && (
                <div className="pt-2 border-t border-line text-ink-secondary leading-relaxed">
                  <strong className="text-ink">Dịch nghĩa:</strong> {q.passageVi}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== 5. READING COMPREHENSION ==================== */}
      {q.category === 'reading_comp' && q.passageZh && q.subQuestions && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-paper p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-ink">{q.passageTitle ?? 'Đoạn văn đọc hiểu'}</span>
              {mode === 'practice' && (
                <div className="flex items-center gap-1.5">
                  <AudioButton text={q.passageZh} rate={0.75} label="0.75x" size="sm" />
                  <AudioButton text={q.passageZh} rate={1.0} label="1.0x" size="sm" />
                </div>
              )}
            </div>
            <p className="font-hanzi text-base sm:text-lg leading-relaxed text-ink">
              {q.passageZh}
            </p>
            {effectivePinyin && q.passagePinyin && (
              <p className="text-xs text-cinnabar leading-relaxed pt-2 border-t border-line">
                {q.passagePinyin}
              </p>
            )}
            {checked && q.passageVi && (
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed pt-2 border-t border-line">
                <strong className="text-ink">Dịch đoạn văn:</strong> {q.passageVi}
              </p>
            )}
          </div>

          <div className="space-y-3">
            {q.subQuestions.map((sq, sIdx) => {
              const picked = answer?.blanks?.[sIdx] ?? '';
              const ok = picked === sq.answer;
              return (
                <div key={sq.id} className="rounded-xl border border-line bg-paper p-3.5 sm:p-4 space-y-2.5">
                  <div className="text-sm font-bold text-ink">
                    Câu {sIdx + 1}: <span className="font-hanzi">{sq.question}</span>
                  </div>
                  {effectivePinyin && sq.questionPinyin && (
                    <div className="text-xs text-cinnabar -mt-1">{sq.questionPinyin}</div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {sq.options.map((opt, oIdx) => {
                      const isPicked = picked === opt;
                      const isAns = opt === sq.answer;
                      let cls = 'border-line bg-surface text-ink hover:bg-subtle';
                      if (checked) {
                        if (isAns) cls = 'border-jade bg-jade-soft text-jade font-semibold';
                        else if (isPicked) cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                        else cls = 'border-line bg-surface text-ink-muted opacity-60';
                      } else if (isPicked) {
                        cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                      }
                      return (
                        <button
                          key={opt + oIdx}
                          type="button"
                          disabled={checked}
                          onClick={() => setBlank(sIdx, opt)}
                          className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span className="font-bold mr-1.5">{String.fromCharCode(65 + oIdx)}.</span>
                          <span className="font-hanzi-sans">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {checked && (
                    <div
                      className={`rounded-lg px-3 py-2 text-xs ${
                        ok ? 'bg-jade-soft text-jade' : 'bg-cinnabar-soft text-cinnabar'
                      }`}
                    >
                      <strong>{ok ? 'Chính xác!' : `Đáp án đúng: ${sq.answer}.`}</strong> {sq.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== 6. SENTENCE ORDERING ==================== */}
      {q.category === 'order' && q.words && (() => {
        const pickedSeq = answer?.single ? answer.single.split('\u0001').filter(Boolean) : [];
        // Track exact selected token indices cleanly using remaining word counts
        const usedTokenIdx = new Set<number>();
        pickedSeq.forEach((tok) => {
          const foundIdx = q.words!.findIndex((w, idx) => w === tok && !usedTokenIdx.has(idx));
          if (foundIdx !== -1) usedTokenIdx.add(foundIdx);
        });

        const addToken = (tok: string) => {
          if (checked) return;
          setSingle([...pickedSeq, tok].join('\u0001'));
        };
        const removeAt = (pos: number) => {
          if (checked) return;
          const next = pickedSeq.filter((_, i) => i !== pos);
          setSingle(next.join('\u0001'));
        };

        return (
          <div className="space-y-4">
            <div className="min-h-[64px] rounded-xl border-2 border-dashed border-line bg-paper p-3 flex flex-wrap items-center gap-2">
              {pickedSeq.length === 0 ? (
                <span className="text-xs text-ink-muted">
                  Chạm vào các thẻ từ bên dưới theo đúng thứ tự câu…
                </span>
              ) : (
                pickedSeq.map((tok, pos) => (
                  <button
                    key={`${tok}-${pos}`}
                    type="button"
                    disabled={checked}
                    onClick={() => removeAt(pos)}
                    className="min-h-[42px] rounded-xl bg-cinnabar text-white px-3.5 py-2 font-hanzi text-base sm:text-lg font-semibold cursor-pointer disabled:cursor-default"
                  >
                    {tok}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {q.words.map((word, ti) => {
                const used = usedTokenIdx.has(ti);
                return (
                  <button
                    key={`${word}-${ti}`}
                    type="button"
                    disabled={used || checked}
                    onClick={() => addToken(word)}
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

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span>Nghĩa gợi ý: <strong className="text-ink-secondary">{q.vi}</strong></span>
              {!checked && pickedSeq.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSingle('')}
                  className="inline-flex items-center gap-1 font-semibold text-cinnabar hover:opacity-80 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Xếp lại
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {/* ==================== 7. MATCHING ==================== */}
      {q.category === 'matching' && q.pairs && q.shuffledRight && (() => {
        const matches = answer?.matches ?? {};
        const badgeColors = [
          'bg-cinnabar text-white',
          'bg-jade text-white',
          'bg-indigo text-white',
          'bg-amber text-white',
        ];
        const leftIdxByRight = new Map<string, number>();
        q.pairs.forEach((p, idx) => {
          const r = matches[p.id];
          if (r) leftIdxByRight.set(r, idx);
        });

        const handleLeftClick = (pairId: string) => {
          if (checked) return;
          if (matches[pairId]) {
            const next = { ...matches };
            delete next[pairId];
            onChange({ ...answer, matches: next });
            setActiveLeftId(null);
            return;
          }
          setActiveLeftId(activeLeftId === pairId ? null : pairId);
        };

        const handleRightClick = (rightVal: string) => {
          if (checked) return;
          // If already matched, unlink it
          const existingLeft = q.pairs!.find((p) => matches[p.id] === rightVal);
          if (existingLeft) {
            const next = { ...matches };
            delete next[existingLeft.id];
            onChange({ ...answer, matches: next });
            return;
          }
          const targetLeft =
            activeLeftId ?? q.pairs!.find((p) => !matches[p.id])?.id ?? null;
          if (!targetLeft) return;
          onChange({
            ...answer,
            matches: { ...matches, [targetLeft]: rightVal },
          });
          setActiveLeftId(null);
        };

        return (
          <div className="space-y-3">
            <div className="text-xs text-ink-muted">
              Chạm một mục ở cột trái, sau đó chạm đáp án tương ứng ở cột phải để ghép cặp (chạm lại để gỡ).
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Left column */}
              <div className="space-y-2">
                {q.pairs.map((p, idx) => {
                  const chosenRight = matches[p.id];
                  const isOk = checked && chosenRight === p.right;
                  const isBad = checked && chosenRight !== p.right;
                  const isActive = !checked && activeLeftId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={checked}
                      onClick={() => handleLeftClick(p.id)}
                      className={`w-full text-left flex items-center justify-between gap-2 rounded-xl border p-3 transition-colors cursor-pointer disabled:cursor-default ${
                        isOk
                          ? 'border-jade bg-jade-soft'
                          : isBad
                            ? 'border-cinnabar bg-cinnabar-soft'
                            : isActive
                              ? 'border-cinnabar bg-cinnabar-soft/50 ring-2 ring-cinnabar/25'
                              : chosenRight
                                ? 'border-line bg-subtle/80'
                                : 'border-line bg-paper hover:border-cinnabar/45'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-hanzi text-base font-bold text-ink">{p.left}</div>
                        {effectivePinyin && p.leftPinyin && (
                          <div className="text-[11px] text-cinnabar mt-0.5">{p.leftPinyin}</div>
                        )}
                        {checked && !isOk && (
                          <div className="text-[11px] text-jade font-semibold mt-1">
                            Đúng: {p.right}
                          </div>
                        )}
                      </div>
                      {chosenRight ? (
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            badgeColors[idx % badgeColors.length]
                          }`}
                        >
                          {idx + 1}
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-[11px] font-bold text-ink-muted">
                          {idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right column */}
              <div className="space-y-2">
                {q.shuffledRight.map((rightVal, rIdx) => {
                  const pairedLeftIdx = leftIdxByRight.get(rightVal);
                  const isPaired = pairedLeftIdx !== undefined;
                  return (
                    <button
                      key={rightVal + rIdx}
                      type="button"
                      disabled={checked}
                      onClick={() => handleRightClick(rightVal)}
                      className={`w-full text-left flex items-center justify-between gap-2 rounded-xl border p-3 transition-colors cursor-pointer disabled:cursor-default ${
                        isPaired
                          ? 'border-line bg-subtle/80'
                          : 'border-line bg-paper hover:border-jade/50'
                      }`}
                    >
                      <span
                        className={`text-sm ${
                          q.matchingMode === 'qa' ? 'font-hanzi font-medium text-ink' : 'text-ink'
                        }`}
                      >
                        {rightVal}
                      </span>
                      {isPaired && (
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            badgeColors[pairedLeftIdx % badgeColors.length]
                          }`}
                        >
                          {pairedLeftIdx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ==================== 8. LISTENING ==================== */}
      {q.category === 'listening' && (() => {
        const hasLimit = !checked && maxAudioPlays !== undefined && maxAudioPlays > 0;
        const remaining = hasLimit ? Math.max(0, maxAudioPlays! - audioPlaysUsed) : null;
        const exhausted = hasLimit && remaining === 0;

        const playLimited = (rate: number) => {
          if (!q.audioText || exhausted) return;
          onAudioPlayed?.();
          speakChinese(q.audioText, {
            rate,
            voiceURI: progress.settings.voiceURI,
            onStart: () => setIsSpeakingLimited(true),
            onEnd: () => setIsSpeakingLimited(false),
            onError: () => setIsSpeakingLimited(false),
          });
        };

        return (
          <div className="space-y-4">
            {q.audioText && (
              <div className="flex flex-col items-center gap-3 rounded-2xl bg-paper border border-line py-5 px-4">
                {hasLimit ? (
                  <>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        disabled={exhausted}
                        onClick={() => playLimited(0.8)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-subtle px-4 py-2 text-xs font-semibold text-ink hover:text-cinnabar disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Volume2 className={`h-4 w-4 ${isSpeakingLimited ? 'animate-pulse text-cinnabar' : ''}`} />
                        Nghe chậm (0.8x)
                      </button>
                      <button
                        type="button"
                        disabled={exhausted}
                        onClick={() => playLimited(1.0)}
                        className="inline-flex items-center gap-2 rounded-full bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white hover:bg-cinnabar-hover disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Volume2 className={`h-4 w-4 ${isSpeakingLimited ? 'animate-pulse' : ''}`} />
                        Nghe chuẩn (1.0x)
                      </button>
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        exhausted ? 'text-cinnabar' : 'text-ink-muted'
                      }`}
                    >
                      {exhausted
                        ? 'Bạn đã dùng hết 2 lượt nghe cho câu này.'
                        : `Còn ${remaining}/${maxAudioPlays} lượt nghe`}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <AudioButton text={q.audioText} rate={0.75} label="Nghe chậm (0.75x)" size="md" />
                    <AudioButton text={q.audioText} rate={1.0} label="Nghe chuẩn (1.0x)" size="lg" variant="solid" />
                  </div>
                )}
              </div>
            )}

            {q.claimText && q.mcqVariant === 'true_false' && (
              <div className="rounded-xl bg-cinnabar-soft/60 border border-cinnabar/25 px-3.5 py-2.5 text-sm">
                <span className="font-semibold text-cinnabar mr-1.5">Nhận định:</span>
                <span className="font-hanzi text-base font-bold text-ink">{q.claimText}</span>
              </div>
            )}

            <div
              className={`grid gap-2.5 ${
                q.mcqVariant === 'true_false' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {q.options?.map((opt, idx) => {
                const selected = answer?.single === opt;
                const isAnswer = opt === q.answer;
                let cls = 'border-line bg-paper text-ink hover:bg-subtle';
                if (checked) {
                  if (isAnswer) cls = 'border-jade bg-jade-soft text-jade font-semibold';
                  else if (selected) cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                  else cls = 'border-line bg-paper text-ink-muted opacity-60';
                } else if (selected) {
                  cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar font-semibold';
                }
                return (
                  <button
                    key={opt + idx}
                    type="button"
                    disabled={checked}
                    onClick={() => setSingle(opt)}
                    className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="font-bold mr-2">
                      {q.mcqVariant === 'true_false' ? (opt === 'Đúng' ? '✓' : '✗') : `${String.fromCharCode(65 + idx)}.`}
                    </span>
                    <span className="font-hanzi-sans">{opt}</span>
                  </button>
                );
              })}
            </div>

            {checked && q.transcript && (
              <div className="rounded-xl border border-line bg-paper p-3.5 text-xs space-y-1">
                <div className="font-bold text-ink">Nội dung nghe (Transcript):</div>
                <div className="whitespace-pre-wrap font-hanzi text-sm text-ink">{q.transcript}</div>
                {q.pinyin && <div className="text-cinnabar">{q.pinyin}</div>}
                {q.vi && <div className="text-ink-secondary">{q.vi}</div>}
              </div>
            )}
          </div>
        );
      })()}

      {/* ==================== 9. PINYIN WRITE (看拼音写汉字) ==================== */}
      {q.category === 'pinyin_write' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-paper border border-line p-4 sm:p-5 text-center space-y-2.5">
            {q.targetPinyin && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-cinnabar-soft px-3.5 py-1 text-sm font-bold text-cinnabar">
                Pinyin gợi ý: <span className="font-mono">{q.targetPinyin}</span>
              </div>
            )}
            <div className="font-hanzi text-xl sm:text-2xl font-bold text-ink leading-relaxed">
              {q.prompt.replace('___', answer?.single ? `【${answer.single}】` : '（ ___ ）')}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-ink-muted">
              Gõ chữ Hán Giản thể đúng với phiên âm <strong className="text-cinnabar">{q.targetPinyin}</strong>:
            </label>
            <input
              type="text"
              disabled={checked}
              value={answer?.single ?? ''}
              onChange={(e) => setSingle(e.target.value)}
              placeholder="Gõ chữ Hán Giản thể (VD: 进步)..."
              className="w-full rounded-xl border border-line bg-paper px-4 py-3 font-hanzi text-lg text-ink focus:outline-none focus:border-cinnabar disabled:opacity-70"
            />
          </div>
        </div>
      )}

      {/* ==================== 10. ESSAY (HSK 5–6 WRITING) ==================== */}
      {q.category === 'essay' && (() => {
        const text = answer?.single ?? '';
        const charCount = extractCJKChars(text).length;
        const minChars = q.minChars ?? 60;
        const targetChars = q.targetChars ?? 100;
        const required = q.requiredWords ?? [];
        const grade = checked ? gradeEssayOffline(q, text) : null;

        return (
          <div className="space-y-4">
            {q.sourcePassageZh && (
              <div className="rounded-2xl border border-line bg-paper p-4 sm:p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Bài đọc gốc (đọc kỹ rồi tóm tắt lại bằng lời của bạn)
                </div>
                <p className="font-hanzi text-base sm:text-lg leading-relaxed text-ink whitespace-pre-line">
                  {q.sourcePassageZh}
                </p>
              </div>
            )}

            {required.length > 0 && (
              <div className="rounded-2xl border border-line bg-paper p-3.5 space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  {q.essayType === 'keywords'
                    ? '5 từ khóa bắt buộc (tự động đánh dấu khi bạn dùng)'
                    : 'Từ khóa gợi ý nên có'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {required.map((w) => {
                    const hit = text.includes(w);
                    return (
                      <span
                        key={w}
                        className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 font-hanzi text-sm sm:text-base font-bold transition-colors ${
                          hit
                            ? 'border-jade bg-jade-soft text-jade'
                            : 'border-line bg-surface text-ink'
                        }`}
                      >
                        {hit && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {w}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {q.vi && (
              <div className="rounded-xl bg-subtle/60 px-3.5 py-2.5 text-xs text-ink-secondary leading-relaxed">
                <strong className="text-ink">Yêu cầu:</strong> {q.vi}
              </div>
            )}

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label className="font-semibold text-ink-muted">
                  Nhập bài viết bằng chữ Hán Giản thể:
                </label>
                <span
                  className={`font-mono font-bold ${
                    charCount >= minChars ? 'text-jade' : charCount > 0 ? 'text-amber' : 'text-ink-muted'
                  }`}
                >
                  {charCount} / {minChars}–{targetChars} chữ Hán
                </span>
              </div>
              <textarea
                rows={7}
                disabled={checked}
                value={text}
                onChange={(e) => setSingle(e.target.value)}
                placeholder={
                  q.essayType === 'summary'
                    ? 'Dùng lời của bạn để tóm tắt ngắn gọn câu chuyện trên…'
                    : 'Viết đoạn văn tiếng Trung Giản thể hoàn chỉnh tại đây…'
                }
                className="w-full rounded-2xl border border-line bg-paper p-4 font-hanzi text-base sm:text-lg leading-relaxed text-ink focus:outline-none focus:border-cinnabar disabled:opacity-75 resize-y"
              />
            </div>

            {checked && grade && (
              <div className="rounded-2xl border border-jade/35 bg-jade-soft/45 p-4 space-y-2 text-xs">
                <div className="font-bold text-ink">
                  Điểm tự động tham khảo: <span className="text-jade font-mono text-sm">{grade.score50}/50</span>
                </div>
                <div className="text-ink-secondary">{grade.feedback}</div>
                {q.sampleEssay && (
                  <div className="pt-2 border-t border-line space-y-1">
                    <div className="font-bold text-ink">Bài văn mẫu tham khảo:</div>
                    <p className="font-hanzi text-sm text-ink leading-relaxed">{q.sampleEssay}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* ==================== SHARED SINGLE-ITEM FEEDBACK ==================== */}
      {checked &&
        (q.category === 'mcq' ||
          q.category === 'fill' ||
          q.category === 'order' ||
          q.category === 'listening' ||
          q.category === 'pinyin_write') && (
          <div
            className={`rounded-xl border px-4 py-3 text-xs leading-relaxed space-y-1 ${
              (q.category === 'mcq' || q.category === 'listening'
                ? answer?.single === q.answer
                : normalizeChineseAnswer(answer?.single ?? '') ===
                  normalizeChineseAnswer(q.answer))
                ? 'border-jade/35 bg-jade-soft text-jade'
                : 'border-cinnabar/35 bg-cinnabar-soft text-cinnabar'
            }`}
          >
            <div className="font-bold">
              {(q.category === 'mcq' || q.category === 'listening'
                ? answer?.single === q.answer
                : normalizeChineseAnswer(answer?.single ?? '') ===
                  normalizeChineseAnswer(q.answer))
                ? 'Chính xác!'
                : `Chưa đúng. Đáp án đúng: ${q.answer}`}
            </div>
            {q.pinyin && q.category !== 'listening' && (
              <div className="opacity-90 font-medium">{q.pinyin}</div>
            )}
            {q.vi && q.category !== 'listening' && <div className="opacity-90">{q.vi}</div>}
            <div className="text-ink-secondary">{q.explanation}</div>
          </div>
        )}
    </div>
  );
}
