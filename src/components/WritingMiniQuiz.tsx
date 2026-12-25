import { useMemo, useState } from 'react';
import { Award, CheckCircle2, PenTool, RotateCcw, X, XCircle } from 'lucide-react';
import type { HanziStructureCode, HanziStructureDataset } from '../types';
import { RADICALS_214, findRadicalByGlyph } from '../data/radicalsData';
import { FORMATION_MAP, HANZI_STRUCTURES, RULE_QUIZ_BANK, STRUCTURE_MAP } from '../data/writingRulesData';
import { useAppStore } from '../store/useAppStore';
import { StructureDiagramSVG } from './HanziStructureDiagram';

type QuizMode = 'radical' | 'structure' | 'rules';

interface QuizOption {
  label: string;
  sub?: string;
  hanzi?: string;
  structureCode?: HanziStructureCode;
}

interface GeneratedQuizQuestion {
  id: string;
  prompt: string;
  displayChar?: string;
  displayPinyin?: string;
  displaySub?: string;
  options: QuizOption[];
  answerIndex: number;
  explanation: string;
  practiceChar: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuizQuestions(mode: QuizMode, structureData: HanziStructureDataset | null): GeneratedQuizQuestion[] {
  if (mode === 'rules') {
    return shuffle(RULE_QUIZ_BANK)
      .slice(0, 8)
      .map((item, idx) => {
        const correctOpt = item.options[item.answerIndex];
        const shuffledOpts = shuffle(item.options);
        return {
          id: `rule-${idx}-${item.char}`,
          prompt: item.question,
          displayChar: item.char,
          displayPinyin: item.pinyin,
          displaySub: item.vi,
          options: shuffledOpts.map((label) => ({ label })),
          answerIndex: shuffledOpts.indexOf(correctOpt),
          explanation: item.explanation,
          practiceChar: item.char,
        };
      });
  }

  if (mode === 'radical') {
    const core = RADICALS_214.filter((r) => r.isCore);
    const pool = shuffle(core).slice(0, 8);
    return pool.map((target, idx) => {
      const distractors = shuffle(RADICALS_214.filter((r) => r.id !== target.id && r.isCore)).slice(0, 3);
      if (idx % 3 === 0) {
        // Glyph -> Vietnamese name & meaning
        const opts = shuffle([target, ...distractors]);
        return {
          id: `rad-g-${target.id}`,
          prompt: 'Bộ thủ này mang ý nghĩa gì?',
          displayChar: target.variants[0] && ['亻', '氵', '扌', '讠', '忄', '艹', '辶', '钅', '饣', '纟', '犭', '刂', '衤', '礻'].includes(target.variants[0])
            ? target.variants[0]
            : target.glyph,
          displayPinyin: target.pinyin,
          displaySub: target.variants.length > 0 ? `Dạng gốc: ${target.glyph}` : undefined,
          options: opts.map((o) => ({ label: o.nameVi, sub: o.meaningVi.split(',')[0] })),
          answerIndex: opts.findIndex((o) => o.id === target.id),
          explanation: `${target.nameVi} (${target.glyph}${target.variants.length ? ' / ' + target.variants.join(', ') : ''} · ${target.pinyin}): ${target.meaningVi}.`,
          practiceChar: target.practiceChar,
        };
      }
      if (idx % 3 === 1) {
        // Vietnamese meaning -> Glyph
        const opts = shuffle([target, ...distractors]);
        return {
          id: `rad-m-${target.id}`,
          prompt: `Bộ thủ nào biểu thị ý nghĩa "${target.nameVi.replace(/^Bộ\s+/i, '')}"?`,
          displaySub: target.meaningVi,
          options: opts.map((o) => ({
            hanzi: o.glyph,
            label: o.variants[0] ? `${o.glyph} / ${o.variants[0]}` : o.glyph,
            sub: o.pinyin,
          })),
          answerIndex: opts.findIndex((o) => o.id === target.id),
          explanation: `${target.nameVi} viết là ${target.glyph}${target.variants.length ? ' (biến thể: ' + target.variants.join(', ') + ')' : ''}, đọc là ${target.pinyin}.`,
          practiceChar: target.practiceChar,
        };
      }
      // Real HSK char -> identify main radical
      const sampleChars = structureData
        ? Object.entries(structureData.chars).filter(([, e]) => e.lv && e.lv <= 3 && findRadicalByGlyph(e.r)?.id === target.id)
        : [];
      const chosen = sampleChars.length > 0 ? sampleChars[Math.floor(Math.random() * sampleChars.length)] : null;
      const opts = shuffle([target, ...distractors]);
      if (chosen) {
        const [ch, entry] = chosen;
        return {
          id: `rad-c-${target.id}-${ch}`,
          prompt: `Chữ Hán dưới đây thuộc bộ thủ chính nào?`,
          displayChar: ch,
          displayPinyin: entry.p,
          displaySub: entry.v,
          options: opts.map((o) => ({
            hanzi: o.glyph,
            label: o.nameVi,
            sub: o.variants.length ? `Biến thể: ${o.variants[0]}` : o.pinyin,
          })),
          answerIndex: opts.findIndex((o) => o.id === target.id),
          explanation: `Chữ ${ch} (${entry.p} – ${entry.v}) có bộ thủ chính là ${entry.r} (${target.nameVi}: ${target.meaningVi}).`,
          practiceChar: ch,
        };
      }
      return {
        id: `rad-fb-${target.id}`,
        prompt: 'Chọn đúng bộ thủ ứng với mô tả sau:',
        displaySub: `${target.meaningVi} · Vị trí: ${target.position}`,
        options: opts.map((o) => ({ hanzi: o.glyph, label: o.nameVi, sub: o.pinyin })),
        answerIndex: opts.findIndex((o) => o.id === target.id),
        explanation: `${target.nameVi} (${target.glyph} · ${target.pinyin}): ${target.meaningVi}.`,
        practiceChar: target.practiceChar,
      };
    });
  }

  // structure mode
  const allEntries = structureData
    ? Object.entries(structureData.chars).filter(([, e]) => e.lv && e.lv <= 3)
    : [];
  const structCodes: HanziStructureCode[] = ['single', 'lr', 'tb', 'lmr', 'tmb', 'full', 'sur_t', 'sur_tl', 'sur_tr', 'sur_bl'];
  const qs: GeneratedQuizQuestion[] = [];

  for (let i = 0; i < 6; i++) {
    if (allEntries.length === 0) break;
    const poolByCode = structCodes
      .map((code) => ({ code, items: allEntries.filter(([, e]) => e.s === code) }))
      .filter((g) => g.items.length > 0);
    const chosenGroup = poolByCode[i % poolByCode.length];
    const [ch, entry] = chosenGroup.items[Math.floor(Math.random() * chosenGroup.items.length)];
    const targetMeta = STRUCTURE_MAP[entry.s];
    const distractors = shuffle(HANZI_STRUCTURES.filter((s) => s.code !== entry.s && s.code !== 'ov')).slice(0, 3);
    const opts = shuffle([targetMeta, ...distractors]);
    qs.push({
      id: `struct-${i}-${ch}`,
      prompt: 'Chữ Hán này có kiểu kết cấu nào?',
      displayChar: ch,
      displayPinyin: entry.p,
      displaySub: entry.v,
      options: opts.map((s) => ({ label: s.nameVi, sub: s.nameZh, structureCode: s.code })),
      answerIndex: opts.findIndex((s) => s.code === entry.s),
      explanation: `Chữ ${ch} (${entry.p}) có kết cấu ${targetMeta.nameVi} (${targetMeta.idsChar}). ${targetMeta.writingOrderTipVi}`,
      practiceChar: ch,
    });
  }

  // Add 2 formation questions
  const formPool = allEntries.filter(([, e]) => e.t === 'p' || e.t === 'i' || e.t === 'f');
  for (let i = 0; i < 2; i++) {
    if (formPool.length === 0) break;
    const [ch, entry] = formPool[Math.floor(Math.random() * formPool.length)];
    const fm = FORMATION_MAP[entry.t!];
    const allForms = shuffle(Object.values(FORMATION_MAP));
    qs.push({
      id: `form-${i}-${ch}`,
      prompt: 'Chữ Hán này được tạo thành theo phương pháp nào?',
      displayChar: ch,
      displayPinyin: entry.p,
      displaySub: `${entry.v}${entry.c.length ? ` · Gồm: ${entry.c.join(' + ')}` : ''}`,
      options: allForms.map((f) => ({ label: f.nameVi, sub: f.nameZh })),
      answerIndex: allForms.findIndex((f) => f.code === entry.t),
      explanation: `Chữ ${ch} là ${fm.nameVi} (${fm.nameZh}): ${fm.summaryVi}`,
      practiceChar: ch,
    });
  }

  return shuffle(qs).slice(0, 8);
}

interface WritingMiniQuizProps {
  mode: QuizMode;
  structureData: HanziStructureDataset | null;
  onClose: () => void;
  onPracticeChar: (ch: string) => void;
}

export function WritingMiniQuiz({ mode, structureData, onClose, onPracticeChar }: WritingMiniQuizProps) {
  const { recordWritingQuizScore, progress } = useAppStore();
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => buildQuizQuestions(mode, structureData), [mode, structureData, seed]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const titles: Record<QuizMode, string> = {
    radical: 'Mini-Quiz Nhận diện Bộ thủ',
    structure: 'Mini-Quiz Kết cấu & Tạo chữ',
    rules: 'Mini-Quiz Quy tắc bút thuận',
  };

  const q = questions[currentIdx];

  const handleAnswer = (optIdx: number) => {
    if (selectedIdx !== null || !q) return;
    setSelectedIdx(optIdx);
    if (optIdx === q.answerIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      const percent = Math.round((correctCount / Math.max(1, questions.length)) * 100);
      recordWritingQuizScore(mode, percent);
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    }
  };

  const handleRestart = () => {
    setSeed((s) => s + 1);
    setCurrentIdx(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    const best = progress.writingQuizBest[mode] ?? percent;
    return (
      <div className="rounded-2xl border border-line bg-surface p-6 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-jade-soft text-jade">
          <Award className="h-8 w-8" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-ink">Hoàn thành {titles[mode]}!</h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Bạn trả lời đúng <strong className="text-jade">{correctCount}/{questions.length}</strong> câu ({percent}%) · Kỷ lục cao nhất: <strong>{best}%</strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cinnabar px-4 py-2.5 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Làm lượt mới
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:bg-subtle cursor-pointer"
          >
            Quay lại học
          </button>
        </div>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div className="rounded-2xl border border-cinnabar/35 bg-surface p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-cinnabar">{titles[mode]}</div>
          <div className="text-xs text-ink-muted">
            Câu {currentIdx + 1} / {questions.length} · Đúng: <strong className="text-jade">{correctCount}</strong>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer"
          aria-label="Đóng mini-quiz"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-subtle overflow-hidden">
        <div
          className="h-full bg-cinnabar transition-all duration-300"
          style={{ width: `${((currentIdx + (selectedIdx !== null ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-xl border border-line bg-paper p-5 text-center space-y-2">
        <p className="text-sm font-semibold text-ink">{q.prompt}</p>
        {q.displayChar && (
          <div className="font-hanzi text-5xl font-bold text-ink py-1">{q.displayChar}</div>
        )}
        {q.displayPinyin && <div className="text-sm font-semibold text-cinnabar">{q.displayPinyin}</div>}
        {q.displaySub && <div className="text-xs text-ink-secondary">{q.displaySub}</div>}
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {q.options.map((opt, idx) => {
          const isPicked = selectedIdx === idx;
          const isCorrect = idx === q.answerIndex;
          let cls = 'border-line bg-paper hover:border-cinnabar/50 hover:bg-cinnabar-soft/20 text-ink';
          if (selectedIdx !== null) {
            if (isCorrect) cls = 'border-jade bg-jade-soft text-jade';
            else if (isPicked) cls = 'border-cinnabar bg-cinnabar-soft text-cinnabar';
            else cls = 'border-line bg-paper/60 text-ink-muted opacity-70';
          }
          return (
            <button
              key={`${q.id}-${idx}`}
              type="button"
              disabled={selectedIdx !== null}
              onClick={() => handleAnswer(idx)}
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer disabled:cursor-default ${cls}`}
            >
              {opt.structureCode && (
                <StructureDiagramSVG code={opt.structureCode} size={38} active={isCorrect || isPicked} />
              )}
              {opt.hanzi && !opt.structureCode && (
                <span className="font-hanzi text-2xl font-bold shrink-0 w-9 text-center">{opt.hanzi}</span>
              )}
              <div className="min-w-0 flex-1">
                <div className="text-xs sm:text-sm font-semibold leading-snug">{opt.label}</div>
                {opt.sub && <div className="text-[11px] opacity-80 truncate">{opt.sub}</div>}
              </div>
              {selectedIdx !== null && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              {selectedIdx !== null && isPicked && !isCorrect && <XCircle className="h-4 w-4 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {selectedIdx !== null && (
        <div className="rounded-xl border border-line bg-paper p-4 space-y-3">
          <div className="text-xs sm:text-sm text-ink leading-relaxed">
            <strong className={selectedIdx === q.answerIndex ? 'text-jade' : 'text-cinnabar'}>
              {selectedIdx === q.answerIndex ? 'Chính xác! ' : 'Chưa đúng rồi! '}
            </strong>
            {q.explanation}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onPracticeChar(q.practiceChar)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink hover:border-cinnabar hover:text-cinnabar cursor-pointer"
            >
              <PenTool className="h-3.5 w-3.5" /> Tập viết chữ "{q.practiceChar}"
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cinnabar px-4 py-2 text-xs font-semibold text-white hover:bg-cinnabar-hover cursor-pointer"
            >
              {currentIdx + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
