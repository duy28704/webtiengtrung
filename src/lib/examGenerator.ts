import type {
  ExamQuestion,
  ExerciseCategory,
  HSKLevel,
  QuestionAnswerState,
  VocabWord,
  WordBankOption,
} from '../types';
import {
  CURATED_FILL_QUESTIONS,
  CURATED_LISTENING_DIALOGUES,
  CURATED_ORDER_QUESTIONS,
  CURATED_QA_MATCHING,
  CURATED_TRUE_FALSE,
} from '../data/examBank';
import { CURATED_WORD_BANK_SETS } from '../data/wordBankData';
import { CURATED_PASSAGE_CLOZE, CURATED_READING_COMP } from '../data/readingBank';
import { gradeEssayOffline } from '../data/essayBank';

export const CATEGORY_META: Record<
  ExerciseCategory,
  { label: string; shortLabel: string; desc: string }
> = {
  mcq: {
    label: 'Trắc nghiệm mở rộng',
    shortLabel: 'Trắc nghiệm',
    desc: 'Hán→Việt, Việt→Hán, Pinyin & Đúng/Sai',
  },
  fill: {
    label: 'Điền từ câu đơn',
    shortLabel: 'Điền từ đơn',
    desc: 'Chọn hoặc tự gõ từ điền vào chỗ trống',
  },
  word_bank: {
    label: 'Ngân hàng từ (HSK Cloze)',
    shortLabel: 'Ngân hàng từ',
    desc: 'Hộp 5 từ cho sẵn điền vào 4 câu phù hợp',
  },
  order: {
    label: 'Sắp xếp câu',
    shortLabel: 'Sắp xếp câu',
    desc: 'Ghép các thẻ từ thành câu hoàn chỉnh',
  },
  matching: {
    label: 'Ghép cặp tương ứng',
    shortLabel: 'Ghép cặp',
    desc: 'Nối Hán–Việt hoặc Câu hỏi–Trả lời',
  },
  passage_cloze: {
    label: 'Điền từ đoạn văn',
    shortLabel: 'Đoạn văn Cloze',
    desc: 'Đọc đoạn văn và điền từ vào chỗ trống',
  },
  reading_comp: {
    label: 'Đọc hiểu đoạn văn',
    shortLabel: 'Đọc hiểu',
    desc: 'Đọc đoạn văn & trả lời 3 câu hỏi',
  },
  listening: {
    label: 'Nghe hiểu câu & từ',
    shortLabel: 'Nghe hiểu',
    desc: 'Nghe hội thoại ngắn & từ vựng HSK',
  },
  pinyin_write: {
    label: 'Nhìn Pinyin viết chữ Hán',
    shortLabel: 'Viết chữ Hán',
    desc: 'Gõ chữ Giản thể theo Pinyin & ngữ cảnh',
  },
  essay: {
    label: 'Tự luận / Viết đoạn văn',
    shortLabel: 'Viết đoạn văn',
    desc: 'Ghép từ khóa, viết chủ đề hoặc tóm tắt 缩写',
  },
};

export function getQuestionItemCount(q: ExamQuestion): number {
  if (q.category === 'word_bank' && q.bankItems) return q.bankItems.length;
  if (q.category === 'passage_cloze' && q.passageAnswers) return q.passageAnswers.length;
  if (q.category === 'reading_comp' && q.subQuestions) return q.subQuestions.length;
  if (q.category === 'matching' && q.pairs) return q.pairs.length;
  return 1;
}

export const ALL_CATEGORIES: ExerciseCategory[] = [
  'mcq',
  'fill',
  'word_bank',
  'order',
  'matching',
  'passage_cloze',
  'reading_comp',
  'listening',
];

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function normalizeChineseAnswer(input: string): string {
  return input
    .replace(/[\s，。！？、；：“”‘’（）().,!?;:'"[\]{}]/g, '')
    .trim()
    .toLowerCase();
}

function reassignBankKeys(bank: WordBankOption[]): WordBankOption[] {
  return shuffle(bank).map((opt, idx) => ({
    ...opt,
    key: String.fromCharCode(65 + idx),
  }));
}

function shortMeaning(meaning: string): string {
  const parts = meaning.split(';').map((s) => s.trim()).filter(Boolean);
  return (parts[0] ?? meaning).slice(0, 64);
}

function pickDistractors(pool: VocabWord[], target: VocabWord, n = 3): VocabWord[] {
  const seen = new Set([target.hanzi]);
  const res: VocabWord[] = [];
  for (let k = 0; k < pool.length * 2 && res.length < n; k += 1) {
    const c = pool[Math.floor(Math.random() * pool.length)];
    if (!seen.has(c.hanzi) && c.pinyin !== target.pinyin) {
      seen.add(c.hanzi);
      res.push(c);
    }
  }
  return res;
}

export function generateExamQuestions(params: {
  level: HSKLevel;
  categories: ExerciseCategory[];
  count: number;
  vocab: VocabWord[];
}): ExamQuestion[] {
  const { level, count, vocab } = params;
  const activeCats = params.categories.length > 0 ? params.categories : ALL_CATEGORIES;
  const pool = shuffle(vocab.slice(0, Math.min(vocab.length, 480)));

  // Prepare shuffled curated pools per level
  const fillsPool = shuffle(CURATED_FILL_QUESTIONS.filter((q) => q.level === level));
  const ordersPool = shuffle(CURATED_ORDER_QUESTIONS.filter((q) => q.level === level));
  const tfPool = shuffle(CURATED_TRUE_FALSE.filter((q) => q.level === level));
  const wbPool = shuffle(CURATED_WORD_BANK_SETS.filter((q) => q.level === level));
  const pcPool = shuffle(CURATED_PASSAGE_CLOZE.filter((q) => q.level === level));
  const rcPool = shuffle(CURATED_READING_COMP.filter((q) => q.level === level));
  const qaMatchPool = shuffle(CURATED_QA_MATCHING.filter((q) => q.level === level));
  const listenDialPool = shuffle(CURATED_LISTENING_DIALOGUES.filter((q) => q.level === level));

  const cursors: Record<string, number> = {};
  const nextIndex = (key: string) => {
    const cur = cursors[key] ?? 0;
    cursors[key] = cur + 1;
    return cur;
  };

  let vocabCursor = 0;
  const nextVocab = (): VocabWord | null => {
    if (pool.length < 4) return null;
    const item = pool[vocabCursor % pool.length];
    vocabCursor += 1;
    return item;
  };

  // Distribute count evenly across selected categories
  const desiredCounts: Record<ExerciseCategory, number> = {
    mcq: 0,
    fill: 0,
    word_bank: 0,
    order: 0,
    matching: 0,
    passage_cloze: 0,
    reading_comp: 0,
    listening: 0,
    pinyin_write: 0,
    essay: 0,
  };

  for (let i = 0; i < count; i += 1) {
    const cat = activeCats[i % activeCats.length];
    desiredCounts[cat] += 1;
  }

  const results: ExamQuestion[] = [];
  let seq = 0;
  const uid = (prefix: string) => `${prefix}-${++seq}`;

  const pushMCQ = () => {
    const variantIdx = nextIndex('mcqVar') % 4;
    // Try true/false first when variant === 3 and curated pool has remaining
    if (variantIdx === 3) {
      const ti = nextIndex('tf');
      if (ti < tfPool.length) {
        const tf = tfPool[ti];
        results.push({
          id: uid('mcq-tf'),
          category: 'mcq',
          mcqVariant: 'true_false',
          level,
          prompt: tf.passage,
          claimText: tf.claim,
          options: ['Đúng', 'Sai'],
          answer: tf.isTrue ? 'Đúng' : 'Sai',
          pinyin: tf.pinyin,
          vi: tf.vi,
          explanation: tf.explanation,
        });
        return;
      }
    }

    const target = nextVocab();
    if (!target) return;
    const distractors = pickDistractors(pool, target, 3);

    if (variantIdx === 0) {
      // zh -> vi
      results.push({
        id: uid('mcq-z2v'),
        category: 'mcq',
        mcqVariant: 'zh2vi',
        level,
        prompt: 'Chọn nghĩa tiếng Việt đúng của từ sau:',
        subText: target.hanzi,
        options: shuffle([target, ...distractors]).map((w) => shortMeaning(w.meaning)),
        answer: shortMeaning(target.meaning),
        pinyin: target.pinyin,
        vi: target.meaning,
        explanation: `"${target.hanzi}" (${target.pinyin}) có nghĩa là "${target.meaning}".`,
      });
    } else if (variantIdx === 1) {
      // vi -> zh
      results.push({
        id: uid('mcq-v2z'),
        category: 'mcq',
        mcqVariant: 'vi2zh',
        level,
        prompt: 'Chọn chữ Hán đúng tương ứng với nghĩa sau:',
        subText: shortMeaning(target.meaning),
        options: shuffle([target, ...distractors]).map((w) => w.hanzi),
        answer: target.hanzi,
        pinyin: target.pinyin,
        vi: target.meaning,
        explanation: `Đáp án đúng là "${target.hanzi}" (${target.pinyin}) — ${target.meaning}.`,
      });
    } else {
      // pinyin selection
      results.push({
        id: uid('mcq-py'),
        category: 'mcq',
        mcqVariant: 'pinyin',
        level,
        prompt: 'Chọn phiên âm Pinyin đúng của từ sau:',
        subText: target.hanzi,
        options: shuffle([target, ...distractors]).map((w) => w.pinyin),
        answer: target.pinyin,
        pinyin: target.pinyin,
        vi: target.meaning,
        explanation: `"${target.hanzi}" đọc là "${target.pinyin}" (${target.meaning}).`,
      });
    }
  };

  const pushFill = () => {
    const i = nextIndex('fill');
    if (i < fillsPool.length) {
      const q = fillsPool[i];
      results.push({
        id: uid('fill'),
        category: 'fill',
        level,
        prompt: q.prompt,
        options: shuffle(q.options),
        answer: q.answer,
        pinyin: q.pinyin,
        vi: q.vi,
        explanation: q.explanation,
      });
      return;
    }
    // Dynamic fill fallback if requesting more than curated 10
    pushMCQ();
  };

  const pushOrder = () => {
    const i = nextIndex('order');
    if (i < ordersPool.length) {
      const q = ordersPool[i];
      results.push({
        id: uid('order'),
        category: 'order',
        level,
        prompt: 'Sắp xếp các từ sau thành câu tiếng Trung hoàn chỉnh:',
        words: shuffle(q.words),
        answer: q.answer,
        pinyin: q.pinyin,
        vi: q.vi,
        explanation: q.explanation,
      });
      return;
    }
    pushMCQ();
  };

  const pushWordBank = () => {
    const i = nextIndex('wb');
    if (i < wbPool.length) {
      const set = wbPool[i];
      results.push({
        id: uid('wb'),
        category: 'word_bank',
        level,
        prompt: `Chọn từ phù hợp trong ngân hàng từ (${set.title}):`,
        wordBank: reassignBankKeys(set.wordBank),
        bankItems: set.items,
        answer: set.items.map((it) => it.answer).join('|'),
        explanation: `Hoàn thành 4 câu với các từ trong ngân hàng: ${set.items
          .map((it, idx) => `(${idx + 1}) ${it.answer}`)
          .join(', ')}.`,
      });
      return;
    }
    pushFill();
  };

  const pushPassageCloze = () => {
    const i = nextIndex('pc');
    if (i < pcPool.length) {
      const pc = pcPool[i];
      results.push({
        id: uid('pc'),
        category: 'passage_cloze',
        level,
        prompt: 'Đọc đoạn văn và chọn từ thích hợp điền vào từng chỗ trống:',
        passageTitle: pc.title,
        passageSegments: pc.segments,
        passagePinyin: pc.pinyin,
        passageVi: pc.vi,
        wordBank: reassignBankKeys(pc.wordBank),
        passageAnswers: pc.answers,
        answer: pc.answers.map((a) => a.answer).join('|'),
        explanation: `Đáp án đoạn văn: ${pc.answers
          .map((a, idx) => `(${idx + 1}) ${a.answer}`)
          .join(', ')}.`,
      });
      return;
    }
    pushWordBank();
  };

  const pushReadingComp = () => {
    const i = nextIndex('rc');
    if (i < rcPool.length) {
      const rc = rcPool[i];
      results.push({
        id: uid('rc'),
        category: 'reading_comp',
        level,
        prompt: 'Đọc kỹ đoạn văn sau và trả lời các câu hỏi:',
        passageTitle: rc.title,
        passageZh: rc.passageZh,
        passagePinyin: rc.passagePinyin,
        passageVi: rc.passageVi,
        subQuestions: rc.subQuestions.map((sq) => ({
          ...sq,
          options: shuffle(sq.options),
        })),
        answer: rc.subQuestions.map((sq) => sq.answer).join('|'),
        explanation: rc.subQuestions.map((sq, idx) => `Câu ${idx + 1}: ${sq.answer}`).join(' · '),
      });
      return;
    }
    pushMCQ();
  };

  const pushMatching = () => {
    const i = nextIndex('match');
    if (i % 2 === 0 && i / 2 < qaMatchPool.length) {
      const set = qaMatchPool[Math.floor(i / 2)];
      const pairs = set.pairs.map((p, idx) => ({
        id: `p-${idx}`,
        left: p.left,
        leftPinyin: p.leftPinyin,
        right: p.right,
      }));
      results.push({
        id: uid('match-qa'),
        category: 'matching',
        matchingMode: 'qa',
        level,
        prompt: set.title,
        pairs,
        shuffledRight: shuffle(pairs.map((p) => p.right)),
        answer: pairs.map((p) => p.right).join('|'),
        explanation: pairs.map((p) => `${p.left} → ${p.right}`).join(' | '),
      });
      return;
    }
    // Dynamic vocab matching from 5,363 HSK words
    const chosen: VocabWord[] = [];
    const seen = new Set<string>();
    for (let k = 0; k < 20 && chosen.length < 4; k += 1) {
      const w = nextVocab();
      if (w && !seen.has(w.hanzi)) {
        seen.add(w.hanzi);
        chosen.push(w);
      }
    }
    if (chosen.length === 4) {
      const pairs = chosen.map((w, idx) => ({
        id: `v-${idx}`,
        left: w.hanzi,
        leftPinyin: w.pinyin,
        right: shortMeaning(w.meaning),
      }));
      results.push({
        id: uid('match-v'),
        category: 'matching',
        matchingMode: 'vocab',
        level,
        prompt: `Ghép cặp từ vựng HSK ${level} với nghĩa tiếng Việt đúng:`,
        pairs,
        shuffledRight: shuffle(pairs.map((p) => p.right)),
        answer: pairs.map((p) => p.right).join('|'),
        explanation: pairs.map((p) => `${p.left} (${p.leftPinyin}) → ${p.right}`).join(' | '),
      });
    } else {
      pushMCQ();
    }
  };

  const pushListening = () => {
    const i = nextIndex('listen');
    if (i % 2 === 0 && Math.floor(i / 2) < listenDialPool.length) {
      const d = listenDialPool[Math.floor(i / 2)];
      results.push({
        id: uid('listen-d'),
        category: 'listening',
        level,
        prompt: d.question,
        audioText: d.audioText,
        transcript: d.transcript,
        options: shuffle(d.options),
        answer: d.answer,
        pinyin: d.pinyin,
        vi: d.vi,
        explanation: d.explanation,
      });
      return;
    }
    const target = nextVocab();
    if (!target) return;
    const distractors = pickDistractors(pool, target, 3);
    results.push({
      id: uid('listen-w'),
      category: 'listening',
      level,
      prompt: 'Nghe phát âm từ vựng và chọn nghĩa tiếng Việt đúng:',
      audioText: target.hanzi,
      transcript: target.hanzi,
      options: shuffle([target, ...distractors]).map((w) => shortMeaning(w.meaning)),
      answer: shortMeaning(target.meaning),
      pinyin: target.pinyin,
      vi: target.meaning,
      explanation: `Từ được đọc là "${target.hanzi}" (${target.pinyin}), nghĩa là "${target.meaning}".`,
    });
  };

  const builders: Record<ExerciseCategory, () => void> = {
    mcq: pushMCQ,
    fill: pushFill,
    word_bank: pushWordBank,
    order: pushOrder,
    matching: pushMatching,
    passage_cloze: pushPassageCloze,
    reading_comp: pushReadingComp,
    listening: pushListening,
    pinyin_write: pushFill,
    essay: pushFill,
  };

  for (const cat of activeCats) {
    for (let k = 0; k < desiredCounts[cat]; k += 1) {
      builders[cat]();
    }
  }

  return shuffle(results);
}

export interface GradeSummary {
  correct: number;
  total: number;
  isFullyCorrect: boolean;
  isAnswered: boolean;
  answeredCount: number;
}

export function gradeQuestion(q: ExamQuestion, ans?: QuestionAnswerState): GradeSummary {
  if (q.category === 'essay') {
    const res = gradeEssayOffline(q, ans?.single ?? '');
    const isAnswered = res.charCount > 0;
    return {
      correct: res.score50,
      total: 50,
      isFullyCorrect: res.score50 >= 30,
      isAnswered,
      answeredCount: isAnswered ? 1 : 0,
    };
  }

  if (q.category === 'word_bank' && q.bankItems) {
    const total = q.bankItems.length;
    let correct = 0;
    let answeredCount = 0;
    q.bankItems.forEach((item, idx) => {
      const val = ans?.blanks?.[idx] ?? '';
      if (val.trim()) answeredCount += 1;
      if (normalizeChineseAnswer(val) === normalizeChineseAnswer(item.answer)) {
        correct += 1;
      }
    });
    return {
      correct,
      total,
      isFullyCorrect: correct === total,
      isAnswered: answeredCount > 0,
      answeredCount,
    };
  }

  if (q.category === 'passage_cloze' && q.passageAnswers) {
    const total = q.passageAnswers.length;
    let correct = 0;
    let answeredCount = 0;
    q.passageAnswers.forEach((item, idx) => {
      const val = ans?.blanks?.[idx] ?? '';
      if (val.trim()) answeredCount += 1;
      if (normalizeChineseAnswer(val) === normalizeChineseAnswer(item.answer)) {
        correct += 1;
      }
    });
    return {
      correct,
      total,
      isFullyCorrect: correct === total,
      isAnswered: answeredCount > 0,
      answeredCount,
    };
  }

  if (q.category === 'reading_comp' && q.subQuestions) {
    const total = q.subQuestions.length;
    let correct = 0;
    let answeredCount = 0;
    q.subQuestions.forEach((sq, idx) => {
      const val = ans?.blanks?.[idx] ?? '';
      if (val.trim()) answeredCount += 1;
      if (val === sq.answer) {
        correct += 1;
      }
    });
    return {
      correct,
      total,
      isFullyCorrect: correct === total,
      isAnswered: answeredCount > 0,
      answeredCount,
    };
  }

  if (q.category === 'matching' && q.pairs) {
    const total = q.pairs.length;
    let correct = 0;
    let answeredCount = 0;
    q.pairs.forEach((pair) => {
      const val = ans?.matches?.[pair.id] ?? '';
      if (val) answeredCount += 1;
      if (val === pair.right) {
        correct += 1;
      }
    });
    return {
      correct,
      total,
      isFullyCorrect: correct === total,
      isAnswered: answeredCount > 0,
      answeredCount,
    };
  }

  // Single-answer questions: mcq, fill, order, listening, pinyin_write
  const userVal = ans?.single ?? '';
  const isAnswered = userVal.trim().length > 0;
  const isCorrect =
    q.category === 'mcq' || q.category === 'listening'
      ? userVal === q.answer
      : normalizeChineseAnswer(userVal) === normalizeChineseAnswer(q.answer);

  return {
    correct: isCorrect ? 1 : 0,
    total: 1,
    isFullyCorrect: isCorrect,
    isAnswered,
    answeredCount: isAnswered ? 1 : 0,
  };
}
