import type {
  AIEssayFeedback,
  ExamQuestion,
  HSKLevel,
  HSKSectionKey,
  HSKSectionScores,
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
} from './examBank';
import { CURATED_WORD_BANK_SETS } from './wordBankData';
import { CURATED_PASSAGE_CLOZE, CURATED_READING_COMP } from './readingBank';
import { CURATED_ESSAYS, gradeEssayOffline } from './essayBank';
import { getQuestionItemCount, gradeQuestion, shuffle } from '../lib/examGenerator';

export interface CuratedPinyinWriteItem {
  level: HSKLevel;
  sentence: string; // contains ___
  targetPinyin: string;
  answer: string;
  vi: string;
  explanation: string;
}

/** 50 curated 看拼音写汉字 / 填空 items (10 per level for HSK 2, 3, 4, 5, 6) */
export const CURATED_PINYIN_WRITE: CuratedPinyinWriteItem[] = [
  // HSK 2 (10)
  { level: 2, sentence: '今天天气很___，我们去公园散步吧。', targetPinyin: 'qínglǎng', answer: '晴朗', vi: 'Hôm nay thời tiết rất quang đãng, chúng ta đi công viên dạo bộ nhé.', explanation: 'qínglǎng → 晴朗 (nắng đẹp, quang đãng).' },
  { level: 2, sentence: '早上起床以后，我先去___。', targetPinyin: 'xǐshǒu', answer: '洗手', vi: 'Sau khi ngủ dậy buổi sáng, tôi đi rửa tay trước.', explanation: 'xǐshǒu → 洗手 (rửa tay).' },
  { level: 2, sentence: '请问，从这里去___怎么走？', targetPinyin: 'jīchǎng', answer: '机场', vi: 'Xin hỏi, từ đây đi sân bay đi thế nào?', explanation: 'jīchǎng → 机场 (sân bay).' },
  { level: 2, sentence: '这本书非常有___，你应该看看。', targetPinyin: 'yìsi', answer: '意思', vi: 'Cuốn sách này rất thú vị, bạn nên đọc thử.', explanation: 'yìsi → 意思 (thú vị, ý nghĩa).' },
  { level: 2, sentence: '他每天晚上都___学习一个小时。', targetPinyin: 'rènzhēn', answer: '认真', vi: 'Mỗi tối anh ấy đều học tập chăm chỉ một tiếng.', explanation: 'rènzhēn → 认真 (nghiêm túc, chăm chỉ).' },
  { level: 2, sentence: '别担心，明天我一定会___来。', targetPinyin: 'zhǔnshí', answer: '准时', vi: 'Đừng lo, ngày mai tôi nhất định đến đúng giờ.', explanation: 'zhǔnshí → 准时 (đúng giờ).' },
  { level: 2, sentence: '我想在___买一件红色的衣服。', targetPinyin: 'shāngdiàn', answer: '商店', vi: 'Tôi muốn mua một chiếc áo màu đỏ ở cửa hàng.', explanation: 'shāngdiàn → 商店 (cửa hàng).' },
  { level: 2, sentence: '弟弟___踢足球，每天下午都去操场。', targetPinyin: 'xǐhuan', answer: '喜欢', vi: 'Em trai thích đá bóng, chiều nào cũng ra sân tập.', explanation: 'xǐhuan → 喜欢 (thích).' },
  { level: 2, sentence: '这道菜的味道很___，大家都爱吃。', targetPinyin: 'búcuò', answer: '不错', vi: 'Vị món này rất ngon, mọi người đều thích ăn.', explanation: 'búcuò → 不错 (khá tốt, ngon).' },
  { level: 2, sentence: '快点儿吧，考试___就要开始了。', targetPinyin: 'mǎshàng', answer: '马上', vi: 'Nhanh lên nào, kỳ thi sắp bắt đầu rồi.', explanation: 'mǎshàng → 马上 (ngay lập tức, sắp).' },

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
  totalQuestions: number;
  showPinyin: boolean;
  sectionsSummary: string;
}

export interface HSKLevelScale {
  maxScore: 200 | 300;
  passScore: 120 | 180;
  hasWriting: boolean;
  showPinyin: boolean;
  durationMin: number;
  totalQuestions: number;
  targets: {
    listening: number;
    reading: number;
    writing: number;
  };
  sections: HSKSectionKey[];
}

export function getLevelScale(level: HSKLevel): HSKLevelScale {
  const table: Record<HSKLevel, HSKLevelScale> = {
    1: {
      maxScore: 200,
      passScore: 120,
      hasWriting: false,
      showPinyin: true,
      durationMin: 35,
      totalQuestions: 40,
      targets: { listening: 20, reading: 20, writing: 0 },
      sections: ['listening', 'reading'],
    },
    2: {
      maxScore: 300,
      passScore: 180,
      hasWriting: true,
      showPinyin: false,
      durationMin: 55,
      totalQuestions: 60,
      targets: { listening: 25, reading: 25, writing: 10 },
      sections: ['listening', 'reading', 'writing'],
    },
    3: {
      maxScore: 300,
      passScore: 180,
      hasWriting: true,
      showPinyin: false,
      durationMin: 80,
      totalQuestions: 70,
      targets: { listening: 30, reading: 30, writing: 10 },
      sections: ['listening', 'reading', 'writing'],
    },
    4: {
      maxScore: 300,
      passScore: 180,
      hasWriting: true,
      showPinyin: false,
      durationMin: 85,
      totalQuestions: 70,
      targets: { listening: 32, reading: 32, writing: 6 },
      sections: ['listening', 'reading', 'writing'],
    },
    5: {
      maxScore: 300,
      passScore: 180,
      hasWriting: true,
      showPinyin: false,
      durationMin: 105,
      totalQuestions: 72,
      targets: { listening: 35, reading: 35, writing: 2 },
      sections: ['listening', 'reading', 'writing'],
    },
    6: {
      maxScore: 300,
      passScore: 180,
      hasWriting: true,
      showPinyin: false,
      durationMin: 120,
      totalQuestions: 82,
      targets: { listening: 40, reading: 40, writing: 2 },
      sections: ['listening', 'reading', 'writing'],
    },
  };
  return table[level];
}

export function getMockExamSetsForLevel(level: HSKLevel): MockExamSetMeta[] {
  const scale = getLevelScale(level);
  const summary = scale.hasWriting
    ? `Nghe ${scale.targets.listening} câu · Đọc ${scale.targets.reading} câu · Viết ${scale.targets.writing} câu (${scale.totalQuestions} câu)`
    : `Nghe ${scale.targets.listening} câu · Đọc ${scale.targets.reading} câu (${scale.totalQuestions} câu · có Pinyin)`;

  return [
    {
      id: `hsk${level}-set1`,
      level,
      setNumber: 1,
      title: `Đề thi chuẩn HSK ${level} — Đề số 1`,
      subtitle: 'Bộ đề cố định A · Đúng số câu & thời lượng chuẩn HSK 3.0',
      durationMin: scale.durationMin,
      maxScore: scale.maxScore,
      passScore: scale.passScore,
      totalQuestions: scale.totalQuestions,
      showPinyin: scale.showPinyin,
      sectionsSummary: summary,
    },
    {
      id: `hsk${level}-set2`,
      level,
      setNumber: 2,
      title: `Đề thi chuẩn HSK ${level} — Đề số 2`,
      subtitle: 'Bộ đề cố định B · Đổi bộ ngữ liệu khác hoàn toàn Đề số 1',
      durationMin: scale.durationMin,
      maxScore: scale.maxScore,
      passScore: scale.passScore,
      totalQuestions: scale.totalQuestions,
      showPinyin: scale.showPinyin,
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
  const scale = getLevelScale(level);
  const isSet1 = setId.endsWith('-set1');
  const isSet2 = setId.endsWith('-set2');
  const isFixed = isSet1 || isSet2;
  const rng = isFixed ? createSeededRng(`hanngu:${setId}`) : Math.random;

  const pickWrap = <T,>(arr: T[], startA: number, startB: number, count: number): T[] => {
    if (arr.length === 0 || count <= 0) return [];
    const pool = isFixed ? arr : shuffle(arr);
    const start = isFixed ? (isSet1 ? startA : startB) : 0;
    const out: T[] = [];
    for (let i = 0; i < count; i += 1) {
      out.push(pool[(start + i) % pool.length]);
    }
    return out;
  };

  const questions: ExamQuestion[] = [];
  let seq = 0;
  const id = (p: string) => `${setId}-${p}-${++seq}`;

  // Use full level vocab (506..1123 words) so Set 1 & Set 2 have zero overlap
  const vocabPool = isFixed ? seededShuffle(vocab, rng) : shuffle(vocab);
  const usedVocabHanzi = new Set<string>();
  let vocabCursor = isSet2 ? Math.min(80, Math.floor(vocabPool.length / 2)) : 0;

  const nextVocab = (): VocabWord | null => {
    if (vocabPool.length < 4) return null;
    for (let tries = 0; tries < vocabPool.length; tries += 1) {
      const candidate = vocabPool[(vocabCursor + tries) % vocabPool.length];
      if (!usedVocabHanzi.has(candidate.hanzi)) {
        vocabCursor = (vocabCursor + tries + 1) % vocabPool.length;
        usedVocabHanzi.add(candidate.hanzi);
        return candidate;
      }
    }
    const fallback = vocabPool[vocabCursor % vocabPool.length];
    vocabCursor = (vocabCursor + 1) % vocabPool.length;
    return fallback;
  };

  const pickVocabDistractors = (target: VocabWord): VocabWord[] => {
    const seen = new Set([target.hanzi]);
    const res: VocabWord[] = [];
    for (let k = 0; k < vocabPool.length * 2 && res.length < 3; k += 1) {
      const c = vocabPool[Math.floor(rng() * vocabPool.length)];
      if (!seen.has(c.hanzi) && c.pinyin !== target.pinyin) {
        seen.add(c.hanzi);
        res.push(c);
      }
    }
    return res;
  };

  // ==================== PHẦN I — NGHE HIỂU (听力 · 100 điểm) ====================
  const listenTarget = scale.targets.listening;
  const tfListenCount = level <= 2 ? 5 : 6;
  const dialListenCount = level <= 2 ? 5 : 6;

  // Mục 1: Listening True/False
  const tfAll = CURATED_TRUE_FALSE.filter((t) => t.level === level);
  const chosenListenTf = pickWrap(tfAll, 0, Math.floor(tfAll.length / 2), tfListenCount);
  chosenListenTf.forEach((tf) => {
    questions.push({
      id: id('l-tf'),
      category: 'listening',
      mcqVariant: 'true_false',
      section: 'listening',
      sectionPartLabel: 'Phần I · Mục 1: Nghe phán đoán Đúng / Sai',
      level,
      prompt: 'Nghe đoạn audio ngắn và cho biết nhận định sau Đúng hay Sai:',
      audioText: tf.passage,
      transcript: tf.passage,
      claimText: tf.claim,
      options: ['Đúng', 'Sai'],
      answer: tf.isTrue ? 'Đúng' : 'Sai',
      pinyin: tf.pinyin,
      vi: tf.vi,
      explanation: tf.explanation,
    });
  });

  // Mục 2: Short Dialogue Listening
  const listenDials = CURATED_LISTENING_DIALOGUES.filter((d) => d.level === level);
  const chosenDials = pickWrap(listenDials, 0, Math.floor(listenDials.length / 2), dialListenCount);
  chosenDials.forEach((d) => {
    questions.push({
      id: id('l-d'),
      category: 'listening',
      section: 'listening',
      sectionPartLabel: 'Phần I · Mục 2: Nghe hội thoại & câu ngắn',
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

  // Mục 3: HSK 3.0 Vocab Listening (fills exact remaining count)
  const vocabListenCount = Math.max(0, listenTarget - chosenListenTf.length - chosenDials.length);
  for (let i = 0; i < vocabListenCount; i += 1) {
    const target = nextVocab();
    if (!target) break;
    const distractors = pickVocabDistractors(target);
    questions.push({
      id: id('l-w'),
      category: 'listening',
      section: 'listening',
      sectionPartLabel: 'Phần I · Mục 3: Nghe từ vựng chuẩn HSK',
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
  const readingTarget = scale.targets.reading;
  let readingCount = 0;
  const pushReading = (q: ExamQuestion) => {
    questions.push(q);
    readingCount += getQuestionItemCount(q);
  };

  // Mục 1: Q&A Matching (4 items)
  const qaSets = CURATED_QA_MATCHING.filter((s) => s.level === level);
  const qaSet = pickWrap(qaSets, 0, 1, 1)[0];
  if (qaSet && readingCount + qaSet.pairs.length <= readingTarget) {
    const pairs = qaSet.pairs.map((p, idx) => ({
      id: `p-${idx}`,
      left: p.left,
      leftPinyin: p.leftPinyin,
      right: p.right,
    }));
    pushReading({
      id: id('r-match-qa'),
      category: 'matching',
      matchingMode: 'qa',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 1: Ghép cặp câu hỏi – trả lời',
      level,
      prompt: qaSet.title,
      pairs,
      shuffledRight: seededShuffle(pairs.map((p) => p.right), rng),
      answer: pairs.map((p) => p.right).join('|'),
      explanation: pairs.map((p) => `${p.left} → ${p.right}`).join(' | '),
    });
  }

  // Mục 2: Vocab Matching (4 items, HSK 2–6)
  if (level >= 2 && readingCount + 4 <= readingTarget) {
    const chosenWords: VocabWord[] = [];
    for (let k = 0; k < 4; k += 1) {
      const w = nextVocab();
      if (w) chosenWords.push(w);
    }
    if (chosenWords.length === 4) {
      const pairs = chosenWords.map((w, idx) => ({
        id: `v-${idx}`,
        left: w.hanzi,
        leftPinyin: w.pinyin,
        right: shortMeaning(w.meaning),
      }));
      pushReading({
        id: id('r-match-v'),
        category: 'matching',
        matchingMode: 'vocab',
        section: 'reading',
        sectionPartLabel: 'Phần II · Mục 2: Ghép từ vựng với nghĩa',
        level,
        prompt: `Ghép 4 từ vựng HSK ${level} với nghĩa tiếng Việt tương ứng:`,
        pairs,
        shuffledRight: seededShuffle(pairs.map((p) => p.right), rng),
        answer: pairs.map((p) => p.right).join('|'),
        explanation: pairs.map((p) => `${p.left} (${p.leftPinyin}) → ${p.right}`).join(' | '),
      });
    }
  }

  // Mục 3: Word Bank Cloze (4 items)
  const wbSets = CURATED_WORD_BANK_SETS.filter((w) => w.level === level);
  const wbSet = pickWrap(wbSets, 0, 1, 1)[0];
  if (wbSet && readingCount + wbSet.items.length <= readingTarget) {
    pushReading({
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

  // Mục 4: Passage Cloze (3–4 items)
  const pcSets = CURATED_PASSAGE_CLOZE.filter((p) => p.level === level);
  const pcSet = pickWrap(pcSets, 0, 1, 1)[0];
  if (pcSet && readingCount + pcSet.answers.length <= readingTarget) {
    pushReading({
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

  // Mục 5: Reading Comp (3 items)
  const rcSets = CURATED_READING_COMP.filter((r) => r.level === level);
  const rcSet = pickWrap(rcSets, 0, 1, 1)[0];
  if (rcSet && readingCount + rcSet.subQuestions.length <= readingTarget) {
    pushReading({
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

  // Mục 6: Reading True/False (take 2–3 that don't overlap Set 1/2 primary slice)
  const tfReadCount = Math.min(3, Math.max(0, readingTarget - readingCount));
  const chosenReadTf = pickWrap(tfAll, 3, 0, tfReadCount);
  chosenReadTf.forEach((tf) => {
    pushReading({
      id: id('r-tf'),
      category: 'mcq',
      mcqVariant: 'true_false',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 6: Phán đoán Đúng / Sai',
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

  // Mục 7: Curated Fill-in-the-blank (up to 4 or 5)
  const fillAll = CURATED_FILL_QUESTIONS.filter((f) => f.level === level);
  const fillDesired = level === 1 ? 2 : level === 2 ? 3 : 5;
  const fillCount = Math.min(fillDesired, Math.max(0, readingTarget - readingCount));
  const chosenFills = pickWrap(fillAll, 0, 5, fillCount);
  chosenFills.forEach((f) => {
    pushReading({
      id: id('r-fill'),
      category: 'fill',
      section: 'reading',
      sectionPartLabel: 'Phần II · Mục 7: Chọn từ điền vào câu',
      level,
      prompt: f.prompt,
      options: seededShuffle(f.options, rng),
      answer: f.answer,
      pinyin: f.pinyin,
      vi: f.vi,
      explanation: f.explanation,
    });
  });

  // Mục 8: HSK 3.0 Vocab MCQ top-up to hit EXACT readingTarget
  const vocabMcqVariants = ['zh2vi', 'vi2zh', 'pinyin'] as const;
  let mcqIdx = 0;
  while (readingCount < readingTarget) {
    const target = nextVocab();
    if (!target) break;
    const distractors = pickVocabDistractors(target);
    const variant = vocabMcqVariants[mcqIdx % vocabMcqVariants.length];
    mcqIdx += 1;

    if (variant === 'zh2vi') {
      pushReading({
        id: id('r-z2v'),
        category: 'mcq',
        mcqVariant: 'zh2vi',
        section: 'reading',
        sectionPartLabel: 'Phần II · Mục 8: Trắc nghiệm từ vựng HSK',
        level,
        prompt: 'Chọn nghĩa tiếng Việt đúng của từ sau:',
        subText: target.hanzi,
        options: seededShuffle([target, ...distractors], rng).map((w) => shortMeaning(w.meaning)),
        answer: shortMeaning(target.meaning),
        pinyin: target.pinyin,
        vi: target.meaning,
        explanation: `"${target.hanzi}" (${target.pinyin}) có nghĩa là "${target.meaning}".`,
      });
    } else if (variant === 'vi2zh') {
      pushReading({
        id: id('r-v2z'),
        category: 'mcq',
        mcqVariant: 'vi2zh',
        section: 'reading',
        sectionPartLabel: 'Phần II · Mục 8: Trắc nghiệm từ vựng HSK',
        level,
        prompt: 'Chọn chữ Hán đúng tương ứng với nghĩa sau:',
        subText: shortMeaning(target.meaning),
        options: seededShuffle([target, ...distractors], rng).map((w) => w.hanzi),
        answer: target.hanzi,
        pinyin: target.pinyin,
        vi: target.meaning,
        explanation: `Đáp án đúng là "${target.hanzi}" (${target.pinyin}) — ${target.meaning}.`,
      });
    } else {
      pushReading({
        id: id('r-py'),
        category: 'mcq',
        mcqVariant: 'pinyin',
        section: 'reading',
        sectionPartLabel: 'Phần II · Mục 8: Trắc nghiệm từ vựng HSK',
        level,
        prompt: 'Chọn phiên âm Pinyin đúng của từ sau:',
        subText: target.hanzi,
        options: seededShuffle([target, ...distractors], rng).map((w) => w.pinyin),
        answer: target.pinyin,
        pinyin: target.pinyin,
        vi: target.meaning,
        explanation: `"${target.hanzi}" đọc là "${target.pinyin}" (${target.meaning}).`,
      });
    }
  }

  // ==================== PHẦN III — VIẾT (书写 · 100 điểm, HSK 2–6) ====================
  if (level >= 2 && level <= 4) {
    const orderCount = level === 4 ? 3 : 5;
    const pwCount = level === 4 ? 3 : 5;
    const orders = CURATED_ORDER_QUESTIONS.filter((o) => o.level === level);
    const chosenOrders = pickWrap(orders, 0, orderCount, orderCount);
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
    const chosenPws = pickWrap(pws, 0, pwCount, pwCount);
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
  } else if (level >= 5) {
    const levelEssays = CURATED_ESSAYS.filter((e) => e.level === level);
    const targetSetNum: 1 | 2 = isSet2 ? 2 : isSet1 ? 1 : Math.random() < 0.5 ? 1 : 2;
    const chosenEssays = levelEssays.filter((e) => e.setNumber === targetSetNum).slice(0, 2);
    chosenEssays.forEach((e, idx) => {
      questions.push({
        id: id('w-essay'),
        category: 'essay',
        section: 'writing',
        sectionPartLabel:
          e.essayType === 'summary'
            ? `Phần III · Bài ${idx + 1}: Tóm tắt bài đọc (缩写 · 50đ)`
            : e.essayType === 'keywords'
              ? `Phần III · Bài ${idx + 1}: Viết đoạn từ 5 từ khóa (50đ)`
              : `Phần III · Bài ${idx + 1}: Viết bài theo chủ đề (50đ)`,
        level,
        prompt: e.prompt,
        essayType: e.essayType,
        requiredWords: e.requiredWords,
        sourcePassageZh: e.sourcePassageZh,
        minChars: e.minChars,
        targetChars: e.targetChars,
        sampleEssay: e.sampleEssay,
        answer: e.sampleEssay,
        vi: e.vi,
        explanation: e.explanation,
      });
    });
  }

  // ==================== CONTINUOUS QUESTION NUMBERING (1..totalQuestions) ====================
  let numCursor = 1;
  for (const q of questions) {
    const span = getQuestionItemCount(q);
    q.startNumber = numCursor;
    q.endNumber = numCursor + span - 1;
    numCursor += span;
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
  answers: Record<string, QuestionAnswerState>,
  aiEssayOverrides?: Record<string, AIEssayFeedback>
): HSKScoringReport {
  const scale = getLevelScale(level);
  const sectionRaw: Record<HSKSectionKey, { correct: number; total: number }> = {
    listening: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    writing: { correct: 0, total: 0 },
  };

  for (const q of questions) {
    const sec: HSKSectionKey = q.section ?? 'reading';
    if (q.category === 'essay') {
      const override = aiEssayOverrides?.[q.id];
      const essayScore = override
        ? Math.max(0, Math.min(50, Math.round(override.score50)))
        : gradeEssayOffline(q, answers[q.id]?.single ?? '').score50;
      sectionRaw[sec].correct += essayScore;
      sectionRaw[sec].total += 50;
    } else {
      const g = gradeQuestion(q, answers[q.id]);
      sectionRaw[sec].correct += g.correct;
      sectionRaw[sec].total += g.total;
    }
  }

  const to100 = (s: { correct: number; total: number }) =>
    s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;

  const listeningScore = to100(sectionRaw.listening);
  const readingScore = to100(sectionRaw.reading);
  const writingScore = scale.hasWriting
    ? level >= 5
      ? Math.max(0, Math.min(100, sectionRaw.writing.correct))
      : to100(sectionRaw.writing)
    : undefined;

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
