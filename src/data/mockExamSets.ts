import type {
  ExamQuestion,
  HSKLevel,
  HSKSectionKey,
  HSKSectionScores,
  QuestionAnswerState,
  VocabWord,
  WordBankOption,
} from '../types';
import {
  CURATED_LISTENING_DIALOGUES,
  CURATED_ORDER_QUESTIONS,
  CURATED_QA_MATCHING,
  CURATED_TRUE_FALSE,
} from './examBank';
import { CURATED_WORD_BANK_SETS } from './wordBankData';
import { CURATED_PASSAGE_CLOZE, CURATED_READING_COMP } from './readingBank';
import { gradeQuestion, shuffle } from '../lib/examGenerator';

export interface CuratedPinyinWriteItem {
  level: HSKLevel;
  sentence: string; // contains ___
  targetPinyin: string;
  answer: string;
  vi: string;
  explanation: string;
}

/** 40 curated 看拼音写汉字 / 填空 items (10 per level for HSK 3, 4, 5, 6) */
export const CURATED_PINYIN_WRITE: CuratedPinyinWriteItem[] = [
  // HSK 3 (10)
  { level: 3, sentence: '只有每天坚持练习，口语才会___。', targetPinyin: 'jìnbù', answer: '进步', vi: 'Chỉ có kiên trì luyện tập mỗi ngày, khẩu ngữ mới tiến bộ.', explanation: 'jìnbù → 进步 (tiến bộ).' },
  { level: 3, sentence: '我对中国的传统___非常感兴趣。', targetPinyin: 'wénhuà', answer: '文化', vi: 'Tôi rất hứng thú với văn hóa truyền thống Trung Quốc.', explanation: 'wénhuà → 文化 (văn hóa).' },
  { level: 3, sentence: '这个问题我们必须尽快___清楚。', targetPinyin: 'jiějué', answer: '解决', vi: 'Vấn đề này chúng ta phải giải quyết rõ ràng sớm nhất.', explanation: 'jiějué → 解决 (giải quyết).' },
  { level: 3, sentence: '明天的___被改到上午十点了。', targetPinyin: 'huìyì', answer: '会议', vi: 'Cuộc họp ngày mai được dời sang 10 giờ sáng.', explanation: 'huìyì → 会议 (cuộc họp).' },
  { level: 3, sentence: '遇到困难的时候，千万不要___。', targetPinyin: 'fàngqì', answer: '放弃', vi: 'Khi gặp khó khăn tuyệt đối đừng bỏ cuộc.', explanation: 'fàngqì → 放弃 (từ bỏ).' },
  { level: 3, sentence: '顾客对这家商店的服务非常___。', targetPinyin: 'mǎnyì', answer: '满意', vi: 'Khách hàng rất hài lòng với dịch vụ cửa hàng này.', explanation: 'mǎnyì → 满意 (hài lòng).' },
  { level: 3, sentence: '越早准备，考试就越有___。', targetPinyin: 'xìnxīn', answer: '信心', vi: 'Chuẩn bị càng sớm thì khi thi càng tự tin.', explanation: 'xìnxīn → 信心 (sự tự tin).' },
  { level: 3, sentence: '这道题看起来很简单，其实很___。', targetPinyin: 'fùzá', answer: '复杂', vi: 'Câu này trông rất đơn giản nhưng thực ra khá phức tạp.', explanation: 'fùzá → 复杂 (phức tạp).' },
  { level: 3, sentence: '为了健康，我们要养成好___。', targetPinyin: 'xíguàn', answer: '习惯', vi: 'Vì sức khỏe, chúng ta cần rèn thói quen tốt.', explanation: 'xíguàn → 习惯 (thói quen).' },
  { level: 3, sentence: '你能___一下这个生词的意思吗？', targetPinyin: 'jiěshì', answer: '解释', vi: 'Bạn có thể giải thích nghĩa từ mới này không?', explanation: 'jiěshì → 解释 (giải thích).' },

  // HSK 4 (10)
  { level: 4, sentence: '合理规划时间能提高工作___。', targetPinyin: 'xiàolǜ', answer: '效率', vi: 'Quy hoạch thời gian hợp lý giúp nâng cao hiệu suất làm việc.', explanation: 'xiàolǜ → 效率 (hiệu suất).' },
  { level: 4, sentence: '只要耐心___，误会很快就能消除。', targetPinyin: 'gōutōng', answer: '沟通', vi: 'Chỉ cần kiên nhẫn giao tiếp, hiểu lầm sẽ sớm được xóa bỏ.', explanation: 'gōutōng → 沟通 (giao tiếp).' },
  { level: 4, sentence: '保护___是每个公民共同的责任。', targetPinyin: 'huánjìng', answer: '环境', vi: 'Bảo vệ môi trường là trách nhiệm chung của mỗi công dân.', explanation: 'huánjìng → 环境 (môi trường).' },
  { level: 4, sentence: '这个新项目由李经理亲自___。', targetPinyin: 'fùzé', answer: '负责', vi: 'Dự án mới này do giám đốc Lý trực tiếp phụ trách.', explanation: 'fùzé → 负责 (phụ trách).' },
  { level: 4, sentence: '移动支付如今已经相当___。', targetPinyin: 'pǔbiàn', answer: '普遍', vi: 'Thanh toán di động hiện đã khá phổ biến.', explanation: 'pǔbiàn → 普遍 (phổ biến).' },
  { level: 4, sentence: '我们应该___用水用电，不要浪费。', targetPinyin: 'jiéyuē', answer: '节约', vi: 'Chúng ta nên tiết kiệm điện nước, đừng lãng phí.', explanation: 'jiéyuē → 节约 (tiết kiệm).' },
  { level: 4, sentence: '多读书可以丰富知识，开阔___。', targetPinyin: 'yǎnjiè', answer: '眼界', vi: 'Đọc nhiều sách giúp giàu kiến thức, mở rộng tầm nhìn.', explanation: 'yǎnjiè → 眼界 (tầm nhìn).' },
  { level: 4, sentence: '请___出发，以免高峰期堵车。', targetPinyin: 'tíqián', answer: '提前', vi: 'Hãy xuất phát sớm để tránh kẹt xe giờ cao điểm.', explanation: 'tíqián → 提前 (sớm hơn dự kiến).' },
  { level: 4, sentence: '他非常___地回答了每一个问题。', targetPinyin: 'nàixīn', answer: '耐心', vi: 'Anh ấy rất kiên nhẫn trả lời từng câu hỏi.', explanation: 'nàixīn → 耐心 (kiên nhẫn).' },
  { level: 4, sentence: '面对失败，老师总是___我们继续努力。', targetPinyin: 'gǔlì', answer: '鼓励', vi: 'Trước thất bại, thầy cô luôn khích lệ chúng tôi tiếp tục cố gắng.', explanation: 'gǔlì → 鼓励 (khích lệ).' },

  // HSK 5 (10)
  { level: 5, sentence: '在跨文化交流中，尊重___非常重要。', targetPinyin: 'chāyì', answer: '差异', vi: 'Trong giao lưu đa văn hóa, tôn trọng khác biệt rất quan trọng.', explanation: 'chāyì → 差异 (sự khác biệt).' },
  { level: 5, sentence: '适度运动有助于___工作带来的焦虑。', targetPinyin: 'huǎnjiě', answer: '缓解', vi: 'Vận động vừa phải giúp làm dịu lo âu từ công việc.', explanation: 'huǎnjiě → 缓解 (giảm bớt, làm dịu).' },
  { level: 5, sentence: '人类的创造力很难被机器完全___。', targetPinyin: 'qǔdài', answer: '取代', vi: 'Sức sáng tạo con người khó bị máy móc thay thế hoàn toàn.', explanation: 'qǔdài → 取代 (thay thế).' },
  { level: 5, sentence: '尽管市场___较大，公司依然稳健发展。', targetPinyin: 'bōdòng', answer: '波动', vi: 'Dù thị trường biến động mạnh, công ty vẫn phát triển vững chắc.', explanation: 'bōdòng → 波动 (biến động).' },
  { level: 5, sentence: '这项新政策引起了社会的___关注。', targetPinyin: 'guǎngfàn', answer: '广泛', vi: 'Chính sách mới gây sự quan tâm rộng rãi của xã hội.', explanation: 'guǎngfàn → 广泛 (rộng rãi).' },
  { level: 5, sentence: '唯有把理论与实践相___，才能掌握技能。', targetPinyin: 'jiéhé', answer: '结合', vi: 'Chỉ khi kết hợp lý luận và thực tiễn mới nắm vững kỹ năng.', explanation: 'jiéhé → 结合 (kết hợp).' },
  { level: 5, sentence: '我们应该以___理性的态度分析问题。', targetPinyin: 'kèguān', answer: '客观', vi: 'Chúng ta nên phân tích vấn đề bằng thái độ khách quan lý trí.', explanation: 'kèguān → 客观 (khách quan).' },
  { level: 5, sentence: '建立信任的___是双方坦诚沟通。', targetPinyin: 'qiántí', answer: '前提', vi: 'Tiền đề xây dựng niềm tin là hai bên trao đổi chân thành.', explanation: 'qiántí → 前提 (tiền đề).' },
  { level: 5, sentence: '经常自我___能帮助我们更快成长。', targetPinyin: 'fǎnsī', answer: '反思', vi: 'Thường xuyên tự phản tỉnh giúp chúng ta trưởng thành nhanh hơn.', explanation: 'fǎnsī → 反思 (tự suy ngẫm).' },
  { level: 5, sentence: '绿色出行能明显___城市交通状况。', targetPinyin: 'gǎishàn', answer: '改善', vi: 'Di chuyển xanh cải thiện rõ rệt tình trạng giao thông đô thị.', explanation: 'gǎishàn → 改善 (cải thiện).' },

  // HSK 6 (10)
  { level: 6, sentence: '任何结论都必须建立在___的事实之上。', targetPinyin: 'quèzáo', answer: '确凿', vi: 'Mọi kết luận phải đặt trên nền tảng sự thật xác thực.', explanation: 'quèzáo → 确凿 (xác thực).' },
  { level: 6, sentence: '他在演讲中的论述逻辑非常___。', targetPinyin: 'yánmì', answer: '严密', vi: 'Lập luận trong bài diễn thuyết của anh ấy rất chặt chẽ.', explanation: 'yánmì → 严密 (chặt chẽ).' },
  { level: 6, sentence: '语言是___民族记忆与文化的重要载体。', targetPinyin: 'chéngzài', answer: '承载', vi: 'Ngôn ngữ là phương tiện lưu giữ ký ức và văn hóa dân tộc.', explanation: 'chéngzài → 承载 (lưu giữ, mang chứa).' },
  { level: 6, sentence: '这一难题目前___各方协同解决。', targetPinyin: 'jídài', answer: '亟待', vi: 'Bài toán khó này đang cấp bách cần các bên phối hợp giải quyết.', explanation: 'jídài → 亟待 (rất cần gấp).' },
  { level: 6, sentence: '技术创新正___着产业结构不断升级。', targetPinyin: 'qūdòng', answer: '驱动', vi: 'Đổi mới công nghệ đang thúc đẩy cơ cấu ngành liên tục nâng cấp.', explanation: 'qūdòng → 驱动 (thúc đẩy).' },
  { level: 6, sentence: '传统手工艺有望借助现代设计___新生。', targetPinyin: 'huànfā', answer: '焕发', vi: 'Thủ công truyền thống có triển vọng tỏa sức sống mới nhờ thiết kế hiện đại.', explanation: 'huànfā → 焕发 (bừng lên, tỏa sáng).' },
  { level: 6, sentence: '面对海量新闻，我们要学会理性___真伪。', targetPinyin: 'zhēnbié', answer: '甄别', vi: 'Trước lượng tin khổng lồ cần học sàng lọc thật giả lý trí.', explanation: 'zhēnbié → 甄别 (sàng lọc, kiểm định).' },
  { level: 6, sentence: '多方合作有助于有效___生态恶化趋势。', targetPinyin: 'èzhì', answer: '遏制', vi: 'Hợp tác đa phương giúp kiềm chế hiệu quả xu hướng suy thoái sinh thái.', explanation: 'èzhì → 遏制 (kiềm chế, ngăn chặn).' },
  { level: 6, sentence: '如何在增长与保护间求得___是关键课题。', targetPinyin: 'pínghéng', answer: '平衡', vi: 'Làm sao cân bằng giữa tăng trưởng và bảo vệ là đề tài then chốt.', explanation: 'pínghéng → 平衡 (cân bằng).' },
  { level: 6, sentence: '创新源于对生活细节的长期观察与深刻___。', targetPinyin: 'dòngchá', answer: '洞察', vi: 'Sáng tạo bắt nguồn từ quan sát dài lâu và thấu hiểu sâu sắc chi tiết.', explanation: 'dòngchá → 洞察 (thấu hiểu sâu sắc).' },
];

export interface MockExamSetMeta {
  id: string;
  level: HSKLevel;
  setNumber: 1 | 2;
  title: string;
  subtitle: string;
  durationMin: number;
  maxScore: 200 | 300;
  passScore: 120 | 180;
  sectionsSummary: string;
}

export function getLevelScale(level: HSKLevel): {
  maxScore: 200 | 300;
  passScore: 120 | 180;
  hasWriting: boolean;
  durationMin: number;
  sections: HSKSectionKey[];
} {
  const durations: Record<HSKLevel, number> = {
    1: 25,
    2: 30,
    3: 35,
    4: 40,
    5: 45,
    6: 45,
  };
  const hasWriting = level >= 3;
  return {
    maxScore: hasWriting ? 300 : 200,
    passScore: hasWriting ? 180 : 120,
    hasWriting,
    durationMin: durations[level],
    sections: hasWriting ? ['listening', 'reading', 'writing'] : ['listening', 'reading'],
  };
}

export function getMockExamSetsForLevel(level: HSKLevel): MockExamSetMeta[] {
  const scale = getLevelScale(level);
  const summary = scale.hasWriting
    ? 'Phần I Nghe (100đ) · Phần II Đọc (100đ) · Phần III Viết (100đ)'
    : 'Phần I Nghe (100đ) · Phần II Đọc (100đ)';

  return [
    {
      id: `hsk${level}-set1`,
      level,
      setNumber: 1,
      title: `Đề thi chuẩn HSK ${level} — Đề số 1`,
      subtitle: 'Bộ đề cố định A · Đầy đủ cấu trúc phần thi & thang điểm HSK',
      durationMin: scale.durationMin,
      maxScore: scale.maxScore,
      passScore: scale.passScore,
      sectionsSummary: summary,
    },
    {
      id: `hsk${level}-set2`,
      level,
      setNumber: 2,
      title: `Đề thi chuẩn HSK ${level} — Đề số 2`,
      subtitle: 'Bộ đề cố định B · Ngữ liệu khác hoàn toàn Đề số 1',
      durationMin: scale.durationMin,
      maxScore: scale.maxScore,
      passScore: scale.passScore,
      sectionsSummary: summary,
    },
  ];
}

export const ALL_MOCK_EXAM_SETS: MockExamSetMeta[] = ([1, 2, 3, 4, 5, 6] as HSKLevel[]).flatMap(
  getMockExamSetsForLevel
);

export function getMockExamSetById(id: string): MockExamSetMeta | undefined {
  return ALL_MOCK_EXAM_SETS.find((s) => s.id === id);
}

/** Deterministic seeded PRNG so fixed Set 1 & Set 2 remain consistent across sessions */
function createSeededRng(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shortMeaning(meaning: string): string {
  const parts = meaning.split(';').map((s) => s.trim()).filter(Boolean);
  return (parts[0] ?? meaning).slice(0, 64);
}

function bankWithKeys(bank: WordBankOption[], rng: () => number): WordBankOption[] {
  return seededShuffle(bank, rng).map((opt, idx) => ({
    ...opt,
    key: String.fromCharCode(65 + idx),
  }));
}

export function buildStructuredMockExam(params: {
  setId: string; // 'hsk1-set1', 'hsk1-set2', or 'random'
  level: HSKLevel;
  vocab: VocabWord[];
}): ExamQuestion[] {
  const { setId, level, vocab } = params;
  const isSet1 = setId.endsWith('-set1');
  const isSet2 = setId.endsWith('-set2');
  const isFixed = isSet1 || isSet2;
  const rng = isFixed ? createSeededRng(`hanngu:${setId}`) : Math.random;
  const pickSlice = <T,>(arr: T[], startA: number, startB: number, count: number): T[] => {
    if (!isFixed) return shuffle(arr).slice(0, count);
    const start = isSet1 ? startA : startB;
    return arr.slice(start, start + count);
  };

  const questions: ExamQuestion[] = [];
  let seq = 0;
  const id = (p: string) => `${setId}-${p}-${++seq}`;

  const poolBase = vocab.slice(0, Math.min(vocab.length, 420));
  const vocabPool = isFixed ? seededShuffle(poolBase, rng) : shuffle(poolBase);

  const pickVocabDistractors = (target: VocabWord): VocabWord[] => {
    const seen = new Set([target.hanzi]);
    const res: VocabWord[] = [];
    for (let k = 0; k < vocabPool.length && res.length < 3; k += 1) {
      const c = vocabPool[Math.floor(rng() * vocabPool.length)];
      if (!seen.has(c.hanzi) && c.pinyin !== target.pinyin) {
        seen.add(c.hanzi);
        res.push(c);
      }
    }
    return res;
  };

  // ==================== PHẦN I — NGHE HIỂU (听力 · 100 điểm) ====================
  const listenDials = CURATED_LISTENING_DIALOGUES.filter((d) => d.level === level);
  const chosenDials = pickSlice(listenDials, 0, 3, 3);
  chosenDials.forEach((d) => {
    questions.push({
      id: id('l-d'),
      category: 'listening',
      section: 'listening',
      sectionPartLabel: 'Phần I · Mục 1: Nghe hội thoại & câu ngắn',
      level,
      prompt: d.question,
      audioText: d.audioText,
      transcript: d.transcript,
      options: seededShuffle(d.options, rng),
      answer: d.answer,
      pinyin: d.pinyin,
      vi: d.vi,
      explanation: d.explanation,
    });
  });

  const listenVocabStart = isSet2 ? 12 : 0;
  for (let i = 0; i < 5 && listenVocabStart + i < vocabPool.length; i += 1) {
    const target = vocabPool[listenVocabStart + i];
    const distractors = pickVocabDistractors(target);
    questions.push({
      id: id('l-w'),
      category: 'listening',
      section: 'listening',
      sectionPartLabel: 'Phần I · Mục 2: Nghe từ vựng chuẩn HSK',
      level,
      prompt: 'Nghe phát âm và chọn nghĩa tiếng Việt đúng:',
      audioText: target.hanzi,
      transcript: target.hanzi,
      options: seededShuffle([target, ...distractors], rng).map((w) => shortMeaning(w.meaning)),
      answer: shortMeaning(target.meaning),
      pinyin: target.pinyin,
      vi: target.meaning,
      explanation: `Từ được đọc là "${target.hanzi}" (${target.pinyin}) — ${target.meaning}.`,
    });
  }

  // ==================== PHẦN II — ĐỌC HIỂU (阅读 · 100 điểm) ====================
  const qaSets = CURATED_QA_MATCHING.filter((s) => s.level === level);
  const qaSet = pickSlice(qaSets, 0, 1, 1)[0] ?? qaSets[0];
  if (qaSet) {
    const pairs = qaSet.pairs.map((p, idx) => ({
      id: `p-${idx}`,
      left: p.left,
      leftPinyin: p.leftPinyin,
      right: p.right,
    }));
    questions.push({
      id: id('r-match'),
      category: 'matching',
      matchingMode: 'qa',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 1: Ghép cặp câu phù hợp',
      level,
      prompt: qaSet.title,
      pairs,
      shuffledRight: seededShuffle(pairs.map((p) => p.right), rng),
      answer: pairs.map((p) => p.right).join('|'),
      explanation: pairs.map((p) => `${p.left} → ${p.right}`).join(' | '),
    });
  }

  const tfList = CURATED_TRUE_FALSE.filter((t) => t.level === level);
  const chosenTf = pickSlice(tfList, 0, 3, 3);
  chosenTf.forEach((tf) => {
    questions.push({
      id: id('r-tf'),
      category: 'mcq',
      mcqVariant: 'true_false',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 2: Phán đoán Đúng / Sai',
      level,
      prompt: tf.passage,
      claimText: tf.claim,
      options: ['Đúng', 'Sai'],
      answer: tf.isTrue ? 'Đúng' : 'Sai',
      pinyin: tf.pinyin,
      vi: tf.vi,
      explanation: tf.explanation,
    });
  });

  const wbSets = CURATED_WORD_BANK_SETS.filter((w) => w.level === level);
  const wbSet = pickSlice(wbSets, 0, 1, 1)[0] ?? wbSets[0];
  if (wbSet) {
    questions.push({
      id: id('r-wb'),
      category: 'word_bank',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 3: Ngân hàng từ điền vào câu',
      level,
      prompt: `Chọn từ phù hợp trong ngân hàng từ (${wbSet.title}):`,
      wordBank: bankWithKeys(wbSet.wordBank, rng),
      bankItems: wbSet.items,
      answer: wbSet.items.map((it) => it.answer).join('|'),
      explanation: wbSet.items.map((it, idx) => `(${idx + 1}) ${it.answer}`).join(' · '),
    });
  }

  const pcSets = CURATED_PASSAGE_CLOZE.filter((p) => p.level === level);
  const pcSet = pickSlice(pcSets, 0, 1, 1)[0] ?? pcSets[0];
  if (pcSet) {
    questions.push({
      id: id('r-pc'),
      category: 'passage_cloze',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 4: Đọc đoạn văn điền từ',
      level,
      prompt: 'Đọc đoạn văn và điền từ phù hợp vào từng chỗ trống:',
      passageTitle: pcSet.title,
      passageSegments: pcSet.segments,
      passagePinyin: pcSet.pinyin,
      passageVi: pcSet.vi,
      wordBank: bankWithKeys(pcSet.wordBank, rng),
      passageAnswers: pcSet.answers,
      answer: pcSet.answers.map((a) => a.answer).join('|'),
      explanation: pcSet.answers.map((a, idx) => `(${idx + 1}) ${a.answer}`).join(' · '),
    });
  }

  const rcSets = CURATED_READING_COMP.filter((r) => r.level === level);
  const rcSet = pickSlice(rcSets, 0, 1, 1)[0] ?? rcSets[0];
  if (rcSet) {
    questions.push({
      id: id('r-rc'),
      category: 'reading_comp',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 5: Đọc hiểu trả lời câu hỏi',
      level,
      prompt: 'Đọc kỹ đoạn văn và chọn đáp án đúng cho mỗi câu hỏi:',
      passageTitle: rcSet.title,
      passageZh: rcSet.passageZh,
      passagePinyin: rcSet.passagePinyin,
      passageVi: rcSet.passageVi,
      subQuestions: rcSet.subQuestions.map((sq) => ({
        ...sq,
        options: seededShuffle(sq.options, rng),
      })),
      answer: rcSet.subQuestions.map((sq) => sq.answer).join('|'),
      explanation: rcSet.subQuestions.map((sq, idx) => `Câu ${idx + 1}: ${sq.answer}`).join(' · '),
    });
  }

  // ==================== PHẦN III — VIẾT (书写 · 100 điểm, HSK 3–6) ====================
  if (level >= 3) {
    const orders = CURATED_ORDER_QUESTIONS.filter((o) => o.level === level);
    const chosenOrders = pickSlice(orders, 0, 5, 5);
    chosenOrders.forEach((o) => {
      questions.push({
        id: id('w-ord'),
        category: 'order',
        section: 'writing',
        sectionPartLabel: 'Phần III · Mục 1: Sắp xếp từ thành câu (连词成句)',
        level,
        prompt: 'Sắp xếp các từ sau thành câu tiếng Trung hoàn chỉnh:',
        words: seededShuffle(o.words, rng),
        answer: o.answer,
        pinyin: o.pinyin,
        vi: o.vi,
        explanation: o.explanation,
      });
    });

    const pws = CURATED_PINYIN_WRITE.filter((p) => p.level === level);
    const chosenPws = pickSlice(pws, 0, 5, 5);
    chosenPws.forEach((pw) => {
      questions.push({
        id: id('w-pw'),
        category: 'pinyin_write',
        section: 'writing',
        sectionPartLabel: 'Phần III · Mục 2: Nhìn Pinyin gõ chữ Hán (看拼音写汉字)',
        level,
        prompt: pw.sentence,
        targetPinyin: pw.targetPinyin,
        answer: pw.answer,
        vi: pw.vi,
        explanation: pw.explanation,
      });
    });
  }

  return questions;
}

export interface HSKScoringReport {
  sectionRaw: Record<HSKSectionKey, { correct: number; total: number }>;
  sectionScores: HSKSectionScores;
  totalScore: number;
  maxScore: 200 | 300;
  passScore: 120 | 180;
  passed: boolean;
  totalCorrectPts: number;
  totalPts: number;
  percent: number;
}

export function computeHSKScores(
  level: HSKLevel,
  questions: ExamQuestion[],
  answers: Record<string, QuestionAnswerState>
): HSKScoringReport {
  const scale = getLevelScale(level);
  const sectionRaw: Record<HSKSectionKey, { correct: number; total: number }> = {
    listening: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    writing: { correct: 0, total: 0 },
  };

  for (const q of questions) {
    const sec: HSKSectionKey = q.section ?? 'reading';
    const g = gradeQuestion(q, answers[q.id]);
    sectionRaw[sec].correct += g.correct;
    sectionRaw[sec].total += g.total;
  }

  const to100 = (s: { correct: number; total: number }) =>
    s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;

  const listeningScore = to100(sectionRaw.listening);
  const readingScore = to100(sectionRaw.reading);
  const writingScore = scale.hasWriting ? to100(sectionRaw.writing) : undefined;

  const sectionScores: HSKSectionScores = scale.hasWriting
    ? { listening: listeningScore, reading: readingScore, writing: writingScore }
    : { listening: listeningScore, reading: readingScore };

  const totalScore = listeningScore + readingScore + (writingScore ?? 0);
  const totalCorrectPts =
    sectionRaw.listening.correct +
    sectionRaw.reading.correct +
    (scale.hasWriting ? sectionRaw.writing.correct : 0);
  const totalPts =
    sectionRaw.listening.total +
    sectionRaw.reading.total +
    (scale.hasWriting ? sectionRaw.writing.total : 0);

  return {
    sectionRaw,
    sectionScores,
    totalScore,
    maxScore: scale.maxScore,
    passScore: scale.passScore,
    passed: totalScore >= scale.passScore,
    totalCorrectPts,
    totalPts,
    percent: scale.maxScore > 0 ? Math.round((totalScore / scale.maxScore) * 100) : 0,
  };
}
