import type { ExamQuestion, HSKLevel } from '../types';
import { extractCJKChars } from '../lib/vietnamese';

export interface EssayPromptItem {
  id: string;
  level: HSKLevel;
  setNumber: 1 | 2;
  essayType: 'keywords' | 'topic' | 'summary';
  title: string;
  prompt: string;
  requiredWords?: string[];
  sourcePassageZh?: string;
  minChars: number;
  targetChars: number;
  sampleEssay: string;
  vi: string;
  explanation: string;
}

export interface OfflineEssayGrade {
  score50: number;
  charCount: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  feedback: string;
}

/**
 * 8 curated essays for HSK 5 & HSK 6 (Set 1 & Set 2 × 2 essays each).
 * Strictly Simplified Chinese + Pinyin/Vietnamese guidance.
 */
export const CURATED_ESSAYS: EssayPromptItem[] = [
  // ==================== HSK 5 — SET 1 ====================
  {
    id: 'hsk5-s1-e1',
    level: 5,
    setNumber: 1,
    essayType: 'keywords',
    title: 'HSK 5 · Đề 1 · Bài viết 1: Ghép 5 từ khóa thành đoạn văn',
    prompt: '请结合下列五个词语写一篇约80字的短文：',
    requiredWords: ['坚持', '习惯', '效率', '收获', '改变'],
    minChars: 60,
    targetChars: 80,
    sampleEssay:
      '以前我学习总是三分钟热度，效率很低。后来，我决定改变这种状态，每天坚持早上背二十个生词，慢慢养成了早起学习的好习惯。半年以后，我的汉语水平提高了很多，不仅能轻松看懂短文，还收获了满满的自信。只要愿意迈出第一步并长期坚持，生活就一定会变得更好。',
    vi: 'Dùng cả 5 từ khóa (坚持 kiên trì, 习惯 thói quen, 效率 hiệu suất, 收获 thu hoạch, 改变 thay đổi) viết đoạn văn ngắn khoảng 80 chữ Hán.',
    explanation:
      'Bài viết đạt yêu cầu khi lồng ghép tự nhiên đủ 5 từ khóa, có mở–thân–kết rõ ràng, mạch lạc, đúng ngữ pháp HSK 5 và độ dài khoảng 80 chữ Hán.',
  },
  {
    id: 'hsk5-s1-e2',
    level: 5,
    setNumber: 1,
    essayType: 'topic',
    title: 'HSK 5 · Đề 1 · Bài viết 2: Viết đoạn văn theo chủ đề',
    prompt: '请围绕“我最喜欢的一本书或一部电影”写一篇约80–120字的短文，说明你为什么喜欢它以及它给你带来的启发。',
    requiredWords: ['喜欢', '因为', '故事', '感动', '启发'],
    minChars: 70,
    targetChars: 100,
    sampleEssay:
      '我最喜欢的电影是《阿甘正传》。它虽然讲述的是一个普通人的成长故事，却让人非常感动。因为主人公阿甘不管遇到什么困难，都始终保持善良和乐观，一步一步向前奔跑。这部电影给我带来了很大的启发：人生不需要和别人比较，只要认真做好眼前的每一件事，就一定能走出属于自己的精彩道路。',
    vi: 'Viết đoạn văn khoảng 80–120 chữ Hán về chủ đề “Cuốn sách hoặc bộ phim tôi thích nhất”, nêu lý do yêu thích và điều gợi mở cho bản thân.',
    explanation:
      'Nên nêu rõ tên sách/phim, tóm tắt ngắn gọn nội dung gây ấn tượng, sau đó chia sẻ bài học hoặc cảm nhận cá nhân.',
  },

  // ==================== HSK 5 — SET 2 ====================
  {
    id: 'hsk5-s2-e1',
    level: 5,
    setNumber: 2,
    essayType: 'keywords',
    title: 'HSK 5 · Đề 2 · Bài viết 1: Ghép 5 từ khóa thành đoạn văn',
    prompt: '请结合下列五个词语写一篇约80字的短文：',
    requiredWords: ['沟通', '误会', '耐心', '解决', '信任'],
    minChars: 60,
    targetChars: 80,
    sampleEssay:
      '前几天，我和同事因为工作安排发生了一点误会，气氛一度很紧张。冷静下来后，我主动找他坐下来沟通，双方都很有耐心地听对方说完想法。很快，问题就得到了顺利解决，我们的关系反而比以前更好了。这件事让我明白，坦诚交流是建立彼此信任最重要的桥梁。',
    vi: 'Dùng cả 5 từ khóa (沟通 giao tiếp, 误会 hiểu lầm, 耐心 kiên nhẫn, 解决 giải quyết, 信任 tin tưởng) viết đoạn văn ngắn khoảng 80 chữ Hán.',
    explanation:
      'Cần sử dụng chính xác loại từ và vị trí ngữ pháp của 5 từ khóa, kể một tình huống cụ thể và rút ra ý nghĩa.',
  },
  {
    id: 'hsk5-s2-e2',
    level: 5,
    setNumber: 2,
    essayType: 'topic',
    title: 'HSK 5 · Đề 2 · Bài viết 2: Viết đoạn văn theo chủ đề',
    prompt: '请以“运动让生活更健康”为题，写一篇约80–120字的短文，谈谈你平时的运动习惯和运动带来的好处。',
    requiredWords: ['运动', '健康', '缓解', '压力', '坚持'],
    minChars: 70,
    targetChars: 100,
    sampleEssay:
      '如今人们的工作和学习都很忙碌，因此运动显得格外重要。我每周会抽三天时间在公园慢跑半个小时。每次跑完步，虽然身体有一点累，但心情变得轻松愉快，一天的压力也得到了很好的缓解。长期坚持运动不仅让我的身体更加健康，还让我的精力更加充沛，学习和工作的状态都明显提高了。',
    vi: 'Viết đoạn văn khoảng 80–120 chữ Hán với tiêu đề “Vận động giúp cuộc sống khỏe mạnh hơn”, nói về thói quen và lợi ích của việc tập luyện.',
    explanation:
      'Nêu thực trạng ngắn gọn, chia sẻ thói quen vận động thực tế, dùng các liên từ như 因此, 不仅……还…… để tăng điểm mạch lạc.',
  },

  // ==================== HSK 6 — SET 1 ====================
  {
    id: 'hsk6-s1-e1',
    level: 6,
    setNumber: 1,
    essayType: 'summary',
    title: 'HSK 6 · Đề 1 · Bài viết 1: Tóm tắt bài đọc (缩写)',
    prompt: '请仔细阅读以下短文，然后用自己的话缩写成一篇约150–200字的短文，保留主要情节和核心观点：',
    sourcePassageZh:
      '从前有一位老木匠，在小镇上做了四十年的家具，手艺非常精湛，他做的桌子、椅子不仅结实耐用，而且样式美观。年纪大了以后，他打算退休，便告诉老板自己想回家和家人一起生活。老板虽然十分舍不得，但还是尊重了他的决定。临走前，老板诚恳地请求老木匠再为自己建最后一座房子。老木匠勉强答应了，可是他心里已经想着早点退休，因此在工作中不再像过去那样用心。他随便选了便宜的木材，有些细节也没有仔细打磨，只想着赶紧交差。几个月后，房子建好了。老板带着老木匠来到新房子前，微笑着把钥匙递给了他，说：“这是送给你的退休礼物，谢谢你这么多年的付出。”老木匠愣在原地，心里充满悔恨。如果他早知道这座房子是为自己建的，他一定会投入全部精力，把它打造成最完美的杰作。其实，我们每个人每天都在建造自己的人生之屋，今天偷工减料，明天住进去的人往往就是我们自己。',
    requiredWords: ['木匠', '退休', '房子', '礼物', '人生'],
    minChars: 110,
    targetChars: 160,
    sampleEssay:
      '一位手艺精湛的老木匠工作四十年后准备退休。老板请他建最后一座房子，他却因急于退休而敷衍了事，选用了较差的材料，也没有认真打磨细节。房子完工后，老板将钥匙送给他作为退休礼物。老木匠追悔莫及，因为如果知道房子是建给自己的，他一定会全力以赴。这个故事告诉我们：我们每天的努力都在建造自己的人生之屋，对待任何事情都应认真负责，否则最终承担结果的还是自己。',
    vi: 'Đọc kỹ câu chuyện về người thợ mộc già và viết lại bài tóm tắt (缩写) khoảng 150–200 chữ Hán, giữ đúng diễn biến chính và bài học.',
    explanation:
      'Phần 缩写 của HSK 6 yêu cầu thuật lại ngắn gọn, khách quan, không thêm bình luận dài ngoài ý gốc và không sao chép nguyên văn cả đoạn.',
  },
  {
    id: 'hsk6-s1-e2',
    level: 6,
    setNumber: 1,
    essayType: 'topic',
    title: 'HSK 6 · Đề 1 · Bài viết 2: Nghị luận xã hội (议论文)',
    prompt: '随着人工智能技术的迅速发展，有人认为AI将取代许多传统工作，也有人认为AI会创造新的机遇。请就此写一篇约200–250字的议论文，表达你的观点。',
    requiredWords: ['人工智能', '挑战', '机遇', '创造力', '平衡'],
    minChars: 130,
    targetChars: 200,
    sampleEssay:
      '人工智能的崛起无疑给现代职场带来了深刻变革。一方面，重复性高、规律性强的岗位确实面临被自动化取代的挑战；另一方面，历史经验证明，每一次技术进步在淘汰旧职业的同时，也会催生全新的机遇与行业。人工智能擅长处理海量数据，却难以真正取代人类的创造力、共情能力与复杂决策判断。因此，与其盲目担忧，不如主动拥抱变化，提升自身的核心竞争力，学会与技术协作。只有在效率与人文价值之间找到平衡，我们才能在智能化时代走得更稳更远。',
    vi: 'Viết bài nghị luận ngắn khoảng 200–250 chữ Hán về cơ hội và thách thức của trí tuệ nhân tạo (AI) đối với việc làm truyền thống.',
    explanation:
      'Cần nêu rõ luận điểm, phân tích hai mặt (挑战 và 机遇), dùng từ vựng trang trọng chuẩn HSK 6 như 一方面……另一方面……, 与其……不如…….',
  },

  // ==================== HSK 6 — SET 2 ====================
  {
    id: 'hsk6-s2-e1',
    level: 6,
    setNumber: 2,
    essayType: 'summary',
    title: 'HSK 6 · Đề 2 · Bài viết 1: Tóm tắt bài đọc (缩写)',
    prompt: '请仔细阅读以下短文，然后用自己的话缩写成一篇约150–200字的短文，保留主要情节和核心观点：',
    sourcePassageZh:
      '一家大型超市的经理发现，顾客结账时常常因为排队时间太长而感到烦躁，甚至有不少人直接放下商品离开。为了解决这一问题，团队起初提出增加收银台和招募更多员工，但这样做不仅成本很高，而且超市空间有限，根本难以实现。正当大家一筹莫展时，一位年轻的实习生提出了一个意想不到的想法：在每个收银台旁边摆放一面大镜子，并放置一些免费杂志和糖果。经理抱着试一试的态度采纳了这个建议。没想到一个月后，顾客关于排队的投诉大幅减少了，虽然实际等待时间并没有明显缩短，但大家的心情似乎好了许多。心理学专家解释说，人在无所事事时会觉得时间格外漫长，而照镜子或浏览杂志能够分散注意力，从而降低焦虑感。这个案例说明，解决难题未必总是依赖巨额投入，有时换个角度思考，从人的心理需求出发，反而能收到事半功倍的效果。',
    requiredWords: ['排队', '成本', '镜子', '注意力', '角度'],
    minChars: 110,
    targetChars: 160,
    sampleEssay:
      '一家超市因顾客结账排队太久而引发抱怨，但增加收银台既增加成本又受空间限制。一位实习生建议在收银台旁摆放镜子、免费杂志和糖果。实施一个月后，尽管实际等待时间未变，顾客投诉却大幅下降，因为这些物品分散了大家的注意力，缓解了焦虑情绪。这一案例表明，解决问题不一定需要高昂投入，有时从人的心理需求出发、换个角度思考，反而能取得事半功倍的效果。',
    vi: 'Tóm tắt lại tình huống siêu thị giảm phàn nàn xếp hàng bằng gương và tạp chí (缩写) khoảng 150–200 chữ Hán.',
    explanation:
      'Giữ đúng trình tự: vấn đề → giải pháp ban đầu khó thực hiện → ý tưởng mới → kết quả → kết luận ngắn gọn.',
  },
  {
    id: 'hsk6-s2-e2',
    level: 6,
    setNumber: 2,
    essayType: 'topic',
    title: 'HSK 6 · Đề 2 · Bài viết 2: Nghị luận xã hội (议论文)',
    prompt: '在信息碎片化的时代，有人认为刷短视频更高效，也有人坚持认为深度阅读不可替代。请写一篇约200–250字的议论文，谈谈你的看法。',
    requiredWords: ['碎片化', '阅读', '思考', '积累', '专注'],
    minChars: 130,
    targetChars: 200,
    sampleEssay:
      '如今，短视频凭借直观生动的优势，成为许多人获取资讯的主要渠道。然而，长期沉溺于信息碎片化的环境，容易使人的注意力变得分散，缺乏系统思考的耐心。相比之下，深度阅读虽然需要投入更多时间与精力，却能帮助我们构建完整的知识体系，在反复咀嚼文字的过程中完成思想的积累。当然，这并不意味着我们要完全拒绝短视频，而是应当合理分配时间：用碎片时间了解动态，用整块时间保持专注、静心阅读。唯有如此，才能在快节奏的社会中守住独立思考的能力。',
    vi: 'Viết bài nghị luận khoảng 200–250 chữ Hán so sánh giữa tiếp nhận thông tin ngắn gọn (video ngắn) và đọc sâu trong thời đại số.',
    explanation:
      'Bố cục rõ ràng: đặt vấn đề → phân tích hạn chế của 碎片化 → khẳng định giá trị của 深度阅读 → giải pháp dung hòa hợp lý.',
  },
];

/**
 * Deterministic offline grader for HSK 5–6 essays on a 0..50 scale:
 * - Length (up to 25 pts)
 * - Required keywords / concepts (up to 20 pts)
 * - Punctuation & sentence completeness (up to 5 pts)
 */
export function gradeEssayOffline(q: ExamQuestion, rawText: string): OfflineEssayGrade {
  const text = rawText.trim();
  const cjkChars = extractCJKChars(text);
  const charCount = cjkChars.length;
  const required = q.requiredWords ?? [];
  const matchedKeywords = required.filter((w) => text.includes(w));
  const missingKeywords = required.filter((w) => !text.includes(w));

  if (charCount === 0) {
    return {
      score50: 0,
      charCount: 0,
      matchedKeywords,
      missingKeywords,
      feedback: 'Bạn chưa nhập nội dung bài viết (0 chữ Hán).',
    };
  }

  const minChars = q.minChars ?? 60;
  const targetChars = q.targetChars ?? 100;

  // 1. Length score (0..25)
  let lengthScore = 0;
  if (charCount >= targetChars) {
    lengthScore = 25;
  } else if (charCount >= minChars) {
    const ratio = (charCount - minChars) / Math.max(1, targetChars - minChars);
    lengthScore = Math.round(20 + ratio * 5);
  } else {
    lengthScore = Math.round((charCount / Math.max(1, minChars)) * 20);
  }

  // 2. Keyword score (0..20)
  const keywordScore =
    required.length > 0 ? Math.round((matchedKeywords.length / required.length) * 20) : 16;

  // 3. Punctuation & clause variety (0..5)
  const hasEndPunct = /[。！？]/.test(text);
  const hasComma = /[，、；]/.test(text);
  const punctScore = (hasEndPunct ? 3 : 0) + (hasComma ? 2 : 0);

  const score50 = Math.max(0, Math.min(50, lengthScore + keywordScore + punctScore));

  const notes: string[] = [];
  notes.push(
    `Độ dài: ${charCount} chữ Hán (khuyến nghị ${minChars}–${targetChars}+ chữ, ${lengthScore}/25đ).`
  );
  if (required.length > 0) {
    notes.push(
      `Từ khóa: đạt ${matchedKeywords.length}/${required.length} (${keywordScore}/20đ)` +
        (missingKeywords.length > 0 ? ` — còn thiếu: ${missingKeywords.join('、')}.` : ' — đầy đủ!')
    );
  }
  notes.push(
    `Dấu câu: ${punctScore}/5đ` +
      (hasEndPunct && hasComma ? ' (câu văn có ngắt nghỉ chuẩn).' : ' (nên dùng thêm dấu 。， tiếng Trung).')
  );

  return {
    score50,
    charCount,
    matchedKeywords,
    missingKeywords,
    feedback: notes.join(' '),
  };
}
