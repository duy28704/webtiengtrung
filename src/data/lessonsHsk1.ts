import type { Lesson } from '../types';

/**
 * 15 curated lessons following "Giáo trình Chuẩn HSK 1" (HSK 标准教程 1).
 * Strictly Simplified Chinese + Pinyin + Vietnamese meanings only.
 * Preserves IDs `hsk1-u1`..`hsk1-u5` for backwards-compatible user progress.
 */
export const LESSONS_HSK1: Lesson[] = [
  // ==================== BÀI 1 ====================
  {
    id: 'hsk1-u1',
    level: 1,
    unit: 1,
    title: 'Chào bạn!',
    titleZh: '你好！',
    titlePinyin: 'Nǐ hǎo!',
    description: 'Cách chào hỏi cơ bản, chào kính trọng người lớn tuổi, xin lỗi và đáp lại lời xin lỗi. Nền tảng phát âm Pinyin và 4 thanh điệu.',
    vocabulary: [
      { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn, anh, chị', pos: 'Đại từ' },
      { hanzi: '好', pinyin: 'hǎo', meaning: 'tốt, khỏe, đẹp', pos: 'Tính từ' },
      { hanzi: '您', pinyin: 'nín', meaning: 'ngài, ông, bà (kính trọng)', pos: 'Đại từ' },
      { hanzi: '你们', pinyin: 'nǐmen', meaning: 'các bạn', pos: 'Đại từ' },
      { hanzi: '对不起', pinyin: 'duìbuqǐ', meaning: 'xin lỗi', pos: 'Giao tiếp' },
      { hanzi: '没关系', pinyin: 'méi guānxi', meaning: 'không sao đâu', pos: 'Giao tiếp' },
    ],
    grammar: [
      {
        pattern: '你好！ / 您好！ / 你们好！',
        title: 'Cách chào hỏi cơ bản và lịch sự',
        explanation: 'Dùng "你好" chào bạn bè hoặc người ngang hàng. Dùng "您好" với người lớn tuổi, thầy cô, cấp trên để tỏ ý tôn kính. Dùng "你们好" khi chào từ hai người trở lên.',
        examples: [
          { zh: '你好！', pinyin: 'Nǐ hǎo!', vi: 'Chào bạn!' },
          { zh: '老师，您好！', pinyin: 'Lǎoshī, nín hǎo!', vi: 'Em chào thầy/cô ạ!' },
          { zh: '你们好！', pinyin: 'Nǐmen hǎo!', vi: 'Chào các bạn!' },
        ],
      },
      {
        pattern: '对不起！ → 没关系！',
        title: 'Xin lỗi và đáp lại lời xin lỗi',
        explanation: 'Khi làm phiền hoặc mắc lỗi nhỏ, nói "对不起". Người nghe đáp lại nhẹ nhàng bằng "没关系" (không sao đâu).',
        examples: [
          { zh: '对不起！', pinyin: 'Duìbuqǐ!', vi: 'Xin lỗi nhé!' },
          { zh: '没关系！', pinyin: 'Méi guānxi!', vi: 'Không sao đâu!' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Chào hỏi bạn bè & thầy cô', speaker: 'A', zh: '你好！', pinyin: 'Nǐ hǎo!', vi: 'Chào bạn!' },
      { scene: 'Tình huống 1 · Chào hỏi bạn bè & thầy cô', speaker: 'B', zh: '你好！', pinyin: 'Nǐ hǎo!', vi: 'Chào bạn!' },
      { scene: 'Tình huống 1 · Chào hỏi bạn bè & thầy cô', speaker: 'A', zh: '您好！', pinyin: 'Nín hǎo!', vi: 'Cháu/em chào bác/thầy cô ạ!' },
      { scene: 'Tình huống 1 · Chào hỏi bạn bè & thầy cô', speaker: 'B', zh: '你们好！', pinyin: 'Nǐmen hǎo!', vi: 'Chào các em!' },
      { scene: 'Tình huống 2 · Xin lỗi & đáp lại', speaker: 'A', zh: '对不起！', pinyin: 'Duìbuqǐ!', vi: 'Xin lỗi!' },
      { scene: 'Tình huống 2 · Xin lỗi & đáp lại', speaker: 'B', zh: '没关系！', pinyin: 'Méi guānxi!', vi: 'Không sao đâu!' },
    ],
    phonetics: [
      {
        title: 'Thanh mẫu & Vận mẫu (1)',
        explanation: '14 thanh mẫu đầu tiên: b, p, m, f, d, t, n, l, g, k, h, j, q, x. Nhóm vận mẫu đơn và kép: i, u, ü, er, a, ia, ua, o, uo, e, ie, üe, ai, uai, ei, uei (ui), ao, iao.',
        examples: [
          { zh: '八', pinyin: 'bā', vi: 'số 8 (thanh mẫu b)' },
          { zh: '米', pinyin: 'mǐ', vi: 'gạo (thanh mẫu m)' },
          { zh: '好', pinyin: 'hǎo', vi: 'tốt (vận mẫu ao)' },
          { zh: '六', pinyin: 'liù', vi: 'số 6 (vận mẫu iu)' },
        ],
      },
      {
        title: '4 thanh điệu cơ bản',
        explanation: 'Thanh 1 (ā) cao đều; Thanh 2 (á) đi lên dứt khoát; Thanh 3 (ǎ) xuống thấp rồi nhích lên; Thanh 4 (à) hạ mạnh từ cao xuống thấp.',
        examples: [
          { zh: '妈', pinyin: 'mā', vi: 'mẹ (thanh 1)' },
          { zh: '麻', pinyin: 'má', vi: 'tê, vừng (thanh 2)' },
          { zh: '马', pinyin: 'mǎ', vi: 'con ngựa (thanh 3)' },
          { zh: '骂', pinyin: 'mà', vi: 'mắng (thanh 4)' },
        ],
      },
      {
        title: 'Biến điệu hai thanh 3 đi liền nhau',
        explanation: 'Khi hai âm tiết thanh 3 đứng cạnh nhau, âm tiết thứ nhất đọc thành thanh 2, nhưng khi viết Pinyin vẫn giữ dấu thanh 3 gốc.',
        examples: [
          { zh: '你好', pinyin: 'nǐ hǎo → ní hǎo', vi: 'xin chào' },
          { zh: '可以', pinyin: 'kěyǐ → kéyǐ', vi: 'có thể' },
          { zh: '很好', pinyin: 'hěn hǎo → hén hǎo', vi: 'rất tốt' },
        ],
      },
    ],
    hanziNotes: {
      strokes: [
        { symbol: '一', name: 'Nét ngang (横)', example: '一' },
        { symbol: '丨', name: 'Nét sổ (竖)', example: '十' },
        { symbol: '丿', name: 'Nét phẩy (撇)', example: '八' },
        { symbol: '丶', name: 'Nét chấm (点)', example: '六' },
        { symbol: '㇏', name: 'Nét mác (捺)', example: '八' },
      ],
      singleChars: [
        { char: '一', pinyin: 'yī', meaning: 'một' },
        { char: '二', pinyin: 'èr', meaning: 'hai' },
        { char: '三', pinyin: 'sān', meaning: 'ba' },
        { char: '十', pinyin: 'shí', meaning: 'mười' },
        { char: '八', pinyin: 'bā', meaning: 'tám' },
        { char: '六', pinyin: 'liù', meaning: 'sáu' },
      ],
    },
    quiz: [
      { question: 'Khi chào thầy cô giáo lớn tuổi, nên nói câu nào lịch sự nhất?', options: ['你好！', '您好！', '没关系！', '对不起！'], answerIndex: 1, explanation: '"您好" thể hiện sự kính trọng đối với người lớn tuổi hoặc thầy cô.' },
      { question: 'Đáp lại lời xin lỗi "对不起！", ta nói:', options: ['你好！', '谢谢！', '没关系！', '你们好！'], answerIndex: 2, explanation: '"没关系" nghĩa là "không sao đâu".' },
      { question: 'Hai âm tiết thanh 3 trong "你好" (nǐ hǎo) thực tế được đọc thành:', options: ['nī hǎo', 'ní hǎo', 'nǐ hào', 'nì hào'], answerIndex: 1, explanation: 'Thanh 3 + thanh 3 → âm đầu đổi đọc thành thanh 2 (ní hǎo).' },
      { question: 'Từ "你们" có nghĩa là gì?', options: ['Tôi', 'Bạn', 'Các bạn', 'Ngài'], answerIndex: 2, explanation: 'Hậu tố "们" tạo số nhiều cho đại từ nhân xưng chỉ người.' },
      { question: 'Chữ độc thể nào sau đây có nghĩa là "tám"?', options: ['六', '十', '三', '八'], answerIndex: 3, explanation: '"八" (bā) nghĩa là số 8; "六" là 6, "十" là 10.' },
    ],
  },

  // ==================== BÀI 2 ====================
  {
    id: 'hsk1-u2',
    level: 1,
    unit: 2,
    title: 'Cảm ơn bạn!',
    titleZh: '谢谢你！',
    titlePinyin: 'Xièxie nǐ!',
    description: 'Cách nói lời cảm ơn, đáp lại lịch sự, tạm biệt. Làm quen nhóm thanh mẫu uốn lưỡi, thanh nhẹ và quy tắc ghi dấu thanh điệu.',
    vocabulary: [
      { hanzi: '谢谢', pinyin: 'xièxie', meaning: 'cảm ơn', pos: 'Động từ' },
      { hanzi: '不', pinyin: 'bù', meaning: 'không', pos: 'Phó từ' },
      { hanzi: '不客气', pinyin: 'bú kèqi', meaning: 'đừng khách sáo, không có gì', pos: 'Giao tiếp' },
      { hanzi: '再见', pinyin: 'zàijiàn', meaning: 'tạm biệt, hẹn gặp lại', pos: 'Giao tiếp' },
    ],
    grammar: [
      {
        pattern: '谢谢 (你)！ → 不客气！',
        title: 'Cảm ơn và đáp lại lời cảm ơn',
        explanation: 'Dùng "谢谢" hoặc "谢谢你 / 谢谢您" để cảm ơn. Người nhận lời cảm ơn đáp lại bằng "不客气" (đừng khách sáo).',
        examples: [
          { zh: '谢谢你！', pinyin: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!' },
          { zh: '不客气！', pinyin: 'Bú kèqi!', vi: 'Không có gì!' },
        ],
      },
      {
        pattern: '再见！',
        title: 'Lời chào tạm biệt thông dụng',
        explanation: '"再" nghĩa là lại, "见" nghĩa là gặp. Ghép thành "再见" mang nghĩa tạm biệt, hẹn gặp lại.',
        examples: [
          { zh: '老师，再见！', pinyin: 'Lǎoshī, zàijiàn!', vi: 'Tạm biệt thầy/cô ạ!' },
          { zh: '再见！', pinyin: 'Zàijiàn!', vi: 'Tạm biệt!' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Cảm ơn & đáp lại', speaker: 'A', zh: '谢谢你！', pinyin: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!' },
      { scene: 'Tình huống 1 · Cảm ơn & đáp lại', speaker: 'B', zh: '不客气！', pinyin: 'Bú kèqi!', vi: 'Không có gì đâu!' },
      { scene: 'Tình huống 1 · Cảm ơn & đáp lại', speaker: 'A', zh: '谢谢您！', pinyin: 'Xièxie nín!', vi: 'Cảm ơn ông/bà ạ!' },
      { scene: 'Tình huống 1 · Cảm ơn & đáp lại', speaker: 'B', zh: '不客气！', pinyin: 'Bú kèqi!', vi: 'Đừng khách sáo!' },
      { scene: 'Tình huống 2 · Tạm biệt', speaker: 'A', zh: '再见！', pinyin: 'Zàijiàn!', vi: 'Tạm biệt!' },
      { scene: 'Tình huống 2 · Tạm biệt', speaker: 'B', zh: '再见！', pinyin: 'Zàijiàn!', vi: 'Hẹn gặp lại!' },
    ],
    phonetics: [
      {
        title: 'Thanh mẫu & Vận mẫu (2)',
        explanation: '7 thanh mẫu còn lại: zh, ch, sh, r (uốn lưỡi) và z, c, s (đầu lưỡi thẳng). Nhóm vận mẫu mũi & sau: ou, iou(iu), an, ian, uan, üan, en, in, uen(un), ün, ang, iang, uang, eng, ing, ueng, ong, iong.',
        examples: [
          { zh: '再见', pinyin: 'zàijiàn', vi: 'tạm biệt (z, j)' },
          { zh: '山', pinyin: 'shān', vi: 'núi (sh, an)' },
          { zh: '口', pinyin: 'kǒu', vi: 'miệng (ou)' },
          { zh: '中国', pinyin: 'Zhōngguó', vi: 'Trung Quốc (zh, ong)' },
        ],
      },
      {
        title: 'Thanh nhẹ (轻声)',
        explanation: 'Âm tiết mang thanh nhẹ đọc ngắn, nhẹ và không đánh dấu thanh điệu (ví dụ âm thứ hai của 谢谢, 客气).',
        examples: [
          { zh: '谢谢', pinyin: 'xièxie', vi: 'cảm ơn' },
          { zh: '妈妈', pinyin: 'māma', vi: 'mẹ' },
          { zh: '你们', pinyin: 'nǐmen', vi: 'các bạn' },
        ],
      },
      {
        title: 'Quy tắc ghi dấu & viết giản lược',
        explanation: 'Dấu thanh điệu ưu tiên đặt theo thứ tự: a → o/e → i/u/ü; riêng "iu" và "ui" đặt dấu ở chữ cái đứng sau. Viết tắt: iou → iu, uei → ui, uen → un khi ghép với thanh mẫu.',
        examples: [
          { zh: '六', pinyin: 'liù', vi: 'dấu đặt trên u' },
          { zh: '对', pinyin: 'duì', vi: 'dấu đặt trên i' },
          { zh: '好', pinyin: 'hǎo', vi: 'dấu đặt trên a' },
        ],
      },
    ],
    hanziNotes: {
      strokes: [
        { symbol: '㇆', name: 'Nét ngang gập móc (横折钩)', example: '见' },
        { symbol: '㇄', name: 'Nét sổ gập (竖折)', example: '山' },
        { symbol: '亅', name: 'Nét sổ móc (竖钩)', example: '小' },
        { symbol: '┐', name: 'Nét ngang gập (横折)', example: '口' },
      ],
      singleChars: [
        { char: '口', pinyin: 'kǒu', meaning: 'cái miệng' },
        { char: '见', pinyin: 'jiàn', meaning: 'thấy, gặp' },
        { char: '山', pinyin: 'shān', meaning: 'núi' },
        { char: '小', pinyin: 'xiǎo', meaning: 'nhỏ, bé' },
        { char: '不', pinyin: 'bù', meaning: 'không' },
      ],
    },
    quiz: [
      { question: 'Khi ai đó nói "谢谢你！", câu đáp lại tự nhiên nhất là:', options: ['没关系！', '不客气！', '再见！', '对不起！'], answerIndex: 1, explanation: '"不客气" = không có gì / đừng khách sáo.' },
      { question: 'Âm tiết thứ hai trong "谢谢" (xièxie) mang thanh điệu nào?', options: ['Thanh 1', 'Thanh 2', 'Thanh 4', 'Thanh nhẹ'], answerIndex: 3, explanation: 'Từ láy "谢谢" có âm tiết sau đọc nhẹ (không đánh dấu thanh).' },
      { question: 'Từ nào sau đây có nghĩa là "tạm biệt"?', options: ['你好', '谢谢', '再见', '不客气'], answerIndex: 2, explanation: '"再见" (zàijiàn) nghĩa là tạm biệt.' },
      { question: 'Trong vận mẫu "iu", dấu thanh điệu luôn đặt trên chữ cái nào?', options: ['i', 'u', 'Đặt giữa i và u', 'Không đặt dấu'], answerIndex: 1, explanation: 'Với "iu" và "ui", dấu thanh điệu luôn đặt ở nguyên âm đứng sau (liù, duì).' },
      { question: 'Chữ độc thể "山" có nghĩa là gì?', options: ['Nước', 'Núi', 'Miệng', 'Nhỏ'], answerIndex: 1, explanation: '"山" (shān) là núi; "口" là miệng, "小" là nhỏ.' },
    ],
  },

  // ==================== BÀI 3 ====================
  {
    id: 'hsk1-u3',
    level: 1,
    unit: 3,
    title: 'Bạn tên là gì?',
    titleZh: '你叫什么名字？',
    titlePinyin: 'Nǐ jiào shénme míngzi?',
    description: 'Cách hỏi và giới thiệu tên, nghề nghiệp, quốc tịch. Làm quen câu phán đoán 是, đại từ 什么 và câu hỏi có từ 吗.',
    vocabulary: [
      { hanzi: '叫', pinyin: 'jiào', meaning: 'tên là, gọi là', pos: 'Động từ' },
      { hanzi: '什么', pinyin: 'shénme', meaning: 'gì, cái gì', pos: 'Đại từ' },
      { hanzi: '名字', pinyin: 'míngzi', meaning: 'tên', pos: 'Danh từ' },
      { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi, mình', pos: 'Đại từ' },
      { hanzi: '是', pinyin: 'shì', meaning: 'là', pos: 'Động từ' },
      { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'giáo viên', pos: 'Danh từ' },
      { hanzi: '吗', pinyin: 'ma', meaning: 'không, à (trợ từ nghi vấn)', pos: 'Trợ từ' },
      { hanzi: '学生', pinyin: 'xuésheng', meaning: 'học sinh, sinh viên', pos: 'Danh từ' },
      { hanzi: '人', pinyin: 'rén', meaning: 'người', pos: 'Danh từ' },
      { hanzi: '中国', pinyin: 'Zhōngguó', meaning: 'Trung Quốc', pos: 'Địa danh' },
      { hanzi: '美国', pinyin: 'Měiguó', meaning: 'nước Mỹ', pos: 'Địa danh' },
      { hanzi: '越南', pinyin: 'Yuènán', meaning: 'Việt Nam', pos: 'Địa danh' },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 叫 + 什么 (名字)？',
        title: 'Đại từ nghi vấn 什么',
        explanation: '"什么" đặt đúng tại vị trí thông tin cần hỏi (sau động từ hoặc trước danh từ), không đảo lên đầu câu.',
        examples: [
          { zh: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?' },
          { zh: '我叫李月。', pinyin: 'Wǒ jiào Lǐ Yuè.', vi: 'Tôi tên là Lý Nguyệt.' },
        ],
      },
      {
        pattern: 'Chủ ngữ + 是 / 不是 + Danh từ',
        title: 'Câu phán đoán với 是',
        explanation: 'Dùng "是" để giới thiệu danh tính, nghề nghiệp hoặc quốc tịch. Phủ định luôn là "不是" (đọc biến điệu bú shì).',
        examples: [
          { zh: '我是老师。', pinyin: 'Wǒ shì lǎoshī.', vi: 'Tôi là giáo viên.' },
          { zh: '我不是美国人。', pinyin: 'Wǒ bú shì Měiguó rén.', vi: 'Tôi không phải người Mỹ.' },
        ],
      },
      {
        pattern: 'Câu trần thuật + 吗？',
        title: 'Câu hỏi có–không với 吗',
        explanation: 'Chỉ cần thêm "吗" vào cuối câu trần thuật để tạo câu hỏi xác nhận "có phải... không?".',
        examples: [
          { zh: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?', vi: 'Bạn là học sinh phải không?' },
          { zh: '你是中国人吗？', pinyin: 'Nǐ shì Zhōngguó rén ma?', vi: 'Bạn là người Trung Quốc à?' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở trường học (hỏi tên)', speaker: 'A', zh: '你好！你叫什么名字？', pinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', vi: 'Chào bạn! Bạn tên là gì?' },
      { scene: 'Tình huống 1 · Ở trường học (hỏi tên)', speaker: 'B', zh: '我叫李月。', pinyin: 'Wǒ jiào Lǐ Yuè.', vi: 'Tôi tên là Lý Nguyệt.' },
      { scene: 'Tình huống 2 · Trong lớp học (hỏi nghề nghiệp)', speaker: 'A', zh: '你是老师吗？', pinyin: 'Nǐ shì lǎoshī ma?', vi: 'Bạn là giáo viên à?' },
      { scene: 'Tình huống 2 · Trong lớp học (hỏi nghề nghiệp)', speaker: 'B', zh: '我不是老师，我是学生。', pinyin: 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', vi: 'Tôi không phải giáo viên, tôi là học sinh.' },
      { scene: 'Tình huống 3 · Hỏi quốc tịch', speaker: 'A', zh: '你是中国人吗？', pinyin: 'Nǐ shì Zhōngguó rén ma?', vi: 'Bạn là người Trung Quốc phải không?' },
      { scene: 'Tình huống 3 · Hỏi quốc tịch', speaker: 'B', zh: '我不是中国人，我是越南人。', pinyin: 'Wǒ bú shì Zhōngguó rén, wǒ shì Yuènán rén.', vi: 'Tôi không phải người Trung Quốc, tôi là người Việt Nam.' },
    ],
    phonetics: [
      {
        title: 'Phân biệt thanh mẫu j, q, x và z, c, s',
        explanation: 'Nhóm j, q, x phát âm mặt lưỡi (đi với i, ü); nhóm z, c, s phát âm đầu lưỡi thẳng (không bao giờ đi với ü).',
        examples: [
          { zh: '叫', pinyin: 'jiào', vi: 'gọi là (j)' },
          { zh: '七', pinyin: 'qī', vi: 'số 7 (q)' },
          { zh: '学生', pinyin: 'xuésheng', vi: 'học sinh (x)' },
          { zh: '字', pinyin: 'zì', vi: 'chữ (z)' },
        ],
      },
      {
        title: 'Biến điệu của 不 (bù)',
        explanation: 'Khi "不" đứng trước âm tiết thanh 4, nó đổi sang đọc thanh 2 (bú). Trước thanh 1, 2, 3 vẫn đọc là bù.',
        examples: [
          { zh: '不是', pinyin: 'bú shì', vi: 'không phải' },
          { zh: '不客气', pinyin: 'bú kèqi', vi: 'không có gì' },
          { zh: '不好', pinyin: 'bù hǎo', vi: 'không tốt' },
        ],
      },
      {
        title: 'Quy tắc bỏ hai chấm của ü sau j, q, x',
        explanation: 'Khi "ü" ghép với j, q, x thì viết bỏ hai chấm thành u nhưng vẫn đọc âm tròn môi /ü/.',
        examples: [
          { zh: '学', pinyin: 'xué', vi: 'học (thực chất là x + üé)' },
          { zh: '去', pinyin: 'qù', vi: 'đi (thực chất là q + ü)' },
        ],
      },
    ],
    hanziNotes: {
      strokes: [
        { symbol: '乛', name: 'Nét ngang móc (横钩)', example: '字' },
        { symbol: '㇇', name: 'Nét ngang phẩy (横撇)', example: '月' },
      ],
      singleChars: [
        { char: '月', pinyin: 'yuè', meaning: 'tháng, mặt trăng' },
        { char: '心', pinyin: 'xīn', meaning: 'trái tim' },
        { char: '中', pinyin: 'zhōng', meaning: 'ở giữa' },
        { char: '人', pinyin: 'rén', meaning: 'người' },
      ],
      strokeOrderRule: {
        title: 'Quy tắc bút thuận (1): Ngang trước sổ sau · Phẩy trước mác sau',
        rule: 'Khi nét ngang và nét sổ giao nhau, viết nét ngang trước rồi mới viết nét sổ (十). Khi nét phẩy và nét mác gặp nhau, viết nét phẩy trước (人, 八).',
        examples: ['十', '人', '八'],
      },
    },
    quiz: [
      { question: 'Câu nào hỏi tên đúng ngữ pháp?', options: ['什么你叫名字？', '你叫什么名字？', '你什么叫名字？', '名字什么你叫？'], answerIndex: 1, explanation: '"什么" đứng ngay trước danh từ "名字".' },
      { question: 'Từ "不" trong cụm "不是" được đọc là:', options: ['bū', 'bú', 'bǔ', 'bù'], answerIndex: 1, explanation: 'Trước thanh 4 (shì), "不" biến điệu thành thanh 2 (bú).' },
      { question: 'Chữ "学" (xué) thực chất ghép với vận mẫu nào?', options: ['ue (thường)', 'üe (tròn môi)', 'uo', 'ui'], answerIndex: 1, explanation: 'Sau j, q, x thì ü viết thành u nhưng vẫn đọc âm ü.' },
      { question: 'Chọn từ hoàn thành câu: 你是中国人___？', options: ['叫', '是', '吗', '不'], answerIndex: 2, explanation: 'Thêm "吗" cuối câu để tạo câu hỏi xác nhận.' },
      { question: 'Quy tắc bút thuận của chữ "十" là:', options: ['Sổ trước ngang sau', 'Ngang trước sổ sau', 'Mác trước phẩy sau', 'Trong trước ngoài sau'], answerIndex: 1, explanation: 'Chữ "十" áp dụng quy tắc "先横后竖" (ngang trước sổ sau).' },
    ],
  },

  // ==================== BÀI 4 ====================
  {
    id: 'hsk1-u4',
    level: 1,
    unit: 4,
    title: 'Cô ấy là cô giáo tiếng Trung của tôi.',
    titleZh: '她是我的汉语老师。',
    titlePinyin: 'Tā shì wǒ de Hànyǔ lǎoshī.',
    description: 'Cách hỏi "ai", "nước nào", dùng trợ từ sở hữu 的 và hỏi ngược lại bằng 呢. Học biến điệu của 一 và cách dùng y, w.',
    vocabulary: [
      { hanzi: '她', pinyin: 'tā', meaning: 'cô ấy, chị ấy', pos: 'Đại từ' },
      { hanzi: '谁', pinyin: 'shéi', meaning: 'ai', pos: 'Đại từ' },
      { hanzi: '的', pinyin: 'de', meaning: 'của (trợ từ sở hữu)', pos: 'Trợ từ' },
      { hanzi: '汉语', pinyin: 'Hànyǔ', meaning: 'tiếng Trung Quốc', pos: 'Danh từ' },
      { hanzi: '哪', pinyin: 'nǎ', meaning: 'nào', pos: 'Đại từ' },
      { hanzi: '国', pinyin: 'guó', meaning: 'nước, quốc gia', pos: 'Danh từ' },
      { hanzi: '呢', pinyin: 'ne', meaning: 'còn... thì sao?', pos: 'Trợ từ' },
      { hanzi: '他', pinyin: 'tā', meaning: 'anh ấy, ông ấy', pos: 'Đại từ' },
      { hanzi: '同学', pinyin: 'tóngxué', meaning: 'bạn học', pos: 'Danh từ' },
      { hanzi: '朋友', pinyin: 'péngyou', meaning: 'bạn bè', pos: 'Danh từ' },
    ],
    grammar: [
      {
        pattern: '谁？ / 哪 + (Lượng từ/国) + Danh từ？',
        title: 'Đại từ nghi vấn 谁 và 哪',
        explanation: '"谁" hỏi người (ai), "哪" hỏi lựa chọn ("nào"). Hỏi quốc tịch dùng "哪国人".',
        examples: [
          { zh: '她是谁？', pinyin: 'Tā shì shéi?', vi: 'Cô ấy là ai?' },
          { zh: '你是哪国人？', pinyin: 'Nǐ shì nǎ guó rén?', vi: 'Bạn là người nước nào?' },
        ],
      },
      {
        pattern: 'Người sở hữu + 的 + Danh từ',
        title: 'Trợ từ kết cấu 的',
        explanation: 'Nối chủ sở hữu với danh từ phía sau (tương đương "của" trong tiếng Việt nhưng đảo ngược thứ tự).',
        examples: [
          { zh: '她是我的汉语老师。', pinyin: 'Tā shì wǒ de Hànyǔ lǎoshī.', vi: 'Cô ấy là cô giáo tiếng Trung của tôi.' },
          { zh: '他是我的朋友。', pinyin: 'Tā shì wǒ de péngyou.', vi: 'Anh ấy là bạn của tôi.' },
        ],
      },
      {
        pattern: 'Danh từ / Đại từ + 呢？',
        title: 'Trợ từ nghi vấn 呢 (1)',
        explanation: 'Đặt sau đại từ hoặc danh từ để hỏi ngược lại dựa trên ngữ cảnh câu trước.',
        examples: [
          { zh: '我是越南人，你呢？', pinyin: 'Wǒ shì Yuènán rén, nǐ ne?', vi: 'Tôi là người Việt Nam, còn bạn?' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Trong lớp học', speaker: 'A', zh: '她是谁？', pinyin: 'Tā shì shéi?', vi: 'Cô ấy là ai?' },
      { scene: 'Tình huống 1 · Trong lớp học', speaker: 'B', zh: '她是我的汉语老师，她叫李月。', pinyin: 'Tā shì wǒ de Hànyǔ lǎoshī, tā jiào Lǐ Yuè.', vi: 'Cô ấy là cô giáo tiếng Trung của tôi, cô tên Lý Nguyệt.' },
      { scene: 'Tình huống 2 · Ở thư viện', speaker: 'A', zh: '你是哪国人？', pinyin: 'Nǐ shì nǎ guó rén?', vi: 'Bạn là người nước nào?' },
      { scene: 'Tình huống 2 · Ở thư viện', speaker: 'B', zh: '我是美国人。你呢？', pinyin: 'Wǒ shì Měiguó rén. Nǐ ne?', vi: 'Tôi là người Mỹ. Còn bạn?' },
      { scene: 'Tình huống 2 · Ở thư viện', speaker: 'A', zh: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.' },
      { scene: 'Tình huống 3 · Xem ảnh bạn cùng lớp', speaker: 'A', zh: '他是谁？', pinyin: 'Tā shì shéi?', vi: 'Anh ấy là ai?' },
      { scene: 'Tình huống 3 · Xem ảnh bạn cùng lớp', speaker: 'B', zh: '他是我同学，他不是我朋友。', pinyin: 'Tā shì wǒ tóngxué, tā bú shì wǒ péngyou.', vi: 'Anh ấy là bạn học của tôi, chưa phải bạn thân.' },
    ],
    phonetics: [
      {
        title: 'Phân biệt thanh mẫu zh, ch, sh, r và mũi -n / -ng',
        explanation: 'Nhóm zh, ch, sh, r uốn đầu lưỡi lên vòm miệng trên. Vận mẫu đuôi -n (an, en, in) đầu lưỡi chạm lợi trên; đuôi -ng (ang, eng, ing) âm vang trong khoang mũi sau.',
        examples: [
          { zh: '老师', pinyin: 'lǎoshī', vi: 'giáo viên (sh)' },
          { zh: '人', pinyin: 'rén', vi: 'người (r, -n)' },
          { zh: '朋友', pinyin: 'péngyou', vi: 'bạn bè (-ng)' },
          { zh: '中国', pinyin: 'Zhōngguó', vi: 'Trung Quốc (zh, -ng)' },
        ],
      },
      {
        title: 'Biến điệu của 一 (yī)',
        explanation: 'Đọc gốc yī khi đứng một mình/số đếm; đọc yí trước thanh 4; đọc yì trước thanh 1, 2, 3.',
        examples: [
          { zh: '一个', pinyin: 'yí ge', vi: 'một cái (trước thanh 4)' },
          { zh: '一天', pinyin: 'yì tiān', vi: 'một ngày (trước thanh 1)' },
          { zh: '一起', pinyin: 'yìqǐ', vi: 'cùng nhau (trước thanh 3)' },
        ],
      },
      {
        title: 'Cách dùng y và w',
        explanation: 'Khi i, u, ü đứng đầu âm tiết không có thanh mẫu, thêm y trước i/ü (bỏ hai chấm ü) và w trước u.',
        examples: [
          { zh: '月', pinyin: 'yuè', vi: 'tháng (y + üe)' },
          { zh: '我', pinyin: 'wǒ', vi: 'tôi (w + o)' },
          { zh: '语', pinyin: 'yǔ', vi: 'ngôn ngữ (y + ü)' },
        ],
      },
    ],
    hanziNotes: {
      strokes: [
        { symbol: '乚', name: 'Nét sổ cong móc (竖弯钩)', example: '儿' },
        { symbol: '乙', name: 'Nét ngang gập cong móc (横斜钩)', example: '九' },
      ],
      singleChars: [
        { char: '七', pinyin: 'qī', meaning: 'số 7' },
        { char: '儿', pinyin: 'ér', meaning: 'con cái, trẻ nhỏ' },
        { char: '几', pinyin: 'jǐ', meaning: 'mấy' },
        { char: '九', pinyin: 'jiǔ', meaning: 'số 9' },
      ],
      strokeOrderRule: {
        title: 'Quy tắc bút thuận (2): Trên trước dưới sau · Trái trước phải sau',
        rule: 'Viết các nét ở trên trước rồi xuống dưới (二, 三). Viết bộ phận bên trái trước rồi sang bên phải (她, 你).',
        examples: ['二', '三', '她', '你'],
      },
    },
    quiz: [
      { question: 'Câu nào dịch đúng "cô giáo tiếng Trung của tôi"?', options: ['我汉语的老师', '我的汉语老师', '老师我的汉语', '汉语老师我的'], answerIndex: 1, explanation: 'Danh từ chính "汉语老师" đứng sau "我的".' },
      { question: 'Chữ "一" trong "一天" (yī tiān) thực tế đọc thành:', options: ['yī', 'yí', 'yǐ', 'yì'], answerIndex: 3, explanation: 'Trước thanh 1, 2, 3 thì "一" biến điệu thành thanh 4 (yì).' },
      { question: 'Hỏi người đối diện "còn bạn thì sao?", ta dùng trợ từ nào?', options: ['吗', '的', '呢', '吧'], answerIndex: 2, explanation: '"你呢？" dùng để hỏi ngược lại câu hỏi vừa nêu.' },
      { question: 'Từ nào chỉ "bạn cùng lớp"?', options: ['朋友', '同学', '老师', '学生'], answerIndex: 1, explanation: '"同学" (tóngxué) là bạn học / bạn cùng lớp.' },
      { question: 'Phân biệt đúng "他" và "她":', options: ['他 chỉ nữ, 她 chỉ nam', '他 chỉ nam, 她 chỉ nữ', 'Cả hai chỉ đồ vật', 'Cách đọc khác nhau'], answerIndex: 1, explanation: 'Cả hai đều đọc là tā, "他" có bộ nhân đứng (nam), "她" có bộ nữ.' },
    ],
  },

  // ==================== BÀI 5 ====================
  {
    id: 'hsk1-u5',
    level: 1,
    unit: 5,
    title: 'Con gái cô ấy năm nay 20 tuổi.',
    titleZh: '她女儿今年二十岁。',
    titlePinyin: 'Tā nǚ’ér jīnnián èrshí suì.',
    description: 'Giới thiệu gia đình, đếm số dưới 100, hỏi tuổi với 几 và 多大. Tìm hiểu văn hóa hỏi tuổi của người Trung Quốc.',
    vocabulary: [
      { hanzi: '家', pinyin: 'jiā', meaning: 'nhà, gia đình', pos: 'Danh từ' },
      { hanzi: '有', pinyin: 'yǒu', meaning: 'có', pos: 'Động từ' },
      { hanzi: '口', pinyin: 'kǒu', meaning: 'người (lượng từ gia đình)', pos: 'Lượng từ' },
      { hanzi: '女儿', pinyin: 'nǚ’ér', meaning: 'con gái', pos: 'Danh từ' },
      { hanzi: '几', pinyin: 'jǐ', meaning: 'mấy', pos: 'Đại từ' },
      { hanzi: '岁', pinyin: 'suì', meaning: 'tuổi', pos: 'Lượng từ' },
      { hanzi: '了', pinyin: 'le', meaning: 'rồi (chỉ sự thay đổi)', pos: 'Trợ từ' },
      { hanzi: '今年', pinyin: 'jīnnián', meaning: 'năm nay', pos: 'Thời gian' },
      { hanzi: '多', pinyin: 'duō', meaning: 'bao nhiêu, nhiều', pos: 'Phó từ' },
      { hanzi: '大', pinyin: 'dà', meaning: 'lớn, lớn tuổi', pos: 'Tính từ' },
    ],
    grammar: [
      {
        pattern: '几 + Lượng từ + Danh từ？',
        title: 'Đại từ nghi vấn 几 và số dưới 100',
        explanation: '"几" hỏi số lượng nhỏ (thường dưới 10) và bắt buộc có lượng từ phía sau (几口人, 几岁). Số 20–99 ghép trục 十 (二十 = 20, 五十三 = 53).',
        examples: [
          { zh: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' },
          { zh: '我家有三口人。', pinyin: 'Wǒ jiā yǒu sān kǒu rén.', vi: 'Nhà tôi có 3 người.' },
        ],
      },
      {
        pattern: '…了 (biến đổi trạng thái)',
        title: 'Trợ từ 了 chỉ sự thay đổi',
        explanation: 'Đặt "了" ở cuối câu để biểu thị tuổi tác hoặc tình trạng mới đã thay đổi so với trước.',
        examples: [
          { zh: '李老师今年五十岁了。', pinyin: 'Lǐ lǎoshī jīnnián wǔshí suì le.', vi: 'Cô Lý năm nay đã 50 tuổi rồi.' },
        ],
      },
      {
        pattern: 'Chủ ngữ + 多大 (了)？',
        title: 'Hỏi tuổi bằng 多 + 大',
        explanation: 'Dùng "几岁" cho trẻ em dưới 10 tuổi; dùng "多大" cho bạn bè, thanh niên hoặc người trưởng thành.',
        examples: [
          { zh: '你女儿今年几岁了？', pinyin: 'Nǐ nǚ’ér jīnnián jǐ suì le?', vi: 'Con gái chị năm nay mấy tuổi rồi?' },
          { zh: '她今年二十岁。', pinyin: 'Tā jīnnián èrshí suì.', vi: 'Em ấy năm nay 20 tuổi.' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở trường học', speaker: 'A', zh: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' },
      { scene: 'Tình huống 1 · Ở trường học', speaker: 'B', zh: '我家有三口人。', pinyin: 'Wǒ jiā yǒu sān kǒu rén.', vi: 'Nhà tôi có 3 người.' },
      { scene: 'Tình huống 2 · Ở văn phòng', speaker: 'A', zh: '你女儿几岁了？', pinyin: 'Nǐ nǚ’ér jǐ suì le?', vi: 'Con gái chị mấy tuổi rồi?' },
      { scene: 'Tình huống 2 · Ở văn phòng', speaker: 'B', zh: '她今年四岁了。', pinyin: 'Tā jīnnián sì suì le.', vi: 'Cháu năm nay 4 tuổi rồi.' },
      { scene: 'Tình huống 3 · Hỏi thăm giáo viên', speaker: 'A', zh: '李老师多大了？', pinyin: 'Lǐ lǎoshī duō dà le?', vi: 'Cô Lý bao nhiêu tuổi rồi?' },
      { scene: 'Tình huống 3 · Hỏi thăm giáo viên', speaker: 'B', zh: '她今年五十岁了。', pinyin: 'Tā jīnnián wǔshí suì le.', vi: 'Cô năm nay 50 tuổi rồi.' },
      { scene: 'Tình huống 3 · Hỏi thăm giáo viên', speaker: 'A', zh: '她女儿呢？', pinyin: 'Tā nǚ’ér ne?', vi: 'Còn con gái cô ấy?' },
      { scene: 'Tình huống 3 · Hỏi thăm giáo viên', speaker: 'B', zh: '她女儿今年二十岁。', pinyin: 'Tā nǚ’ér jīnnián èrshí suì.', vi: 'Con gái cô năm nay 20 tuổi.' },
    ],
    phonetics: [
      {
        title: 'Âm cuốn lưỡi (儿化)',
        explanation: 'Khi phát âm đến cuối nguyên âm, cuộn nhẹ đầu lưỡi lên vòm miệng trên để tạo âm "r" tự nhiên (viết thêm chữ 儿).',
        examples: [
          { zh: '哪儿', pinyin: 'nǎr', vi: 'ở đâu' },
          { zh: '这儿', pinyin: 'zhèr', vi: 'ở đây' },
          { zh: '女儿', pinyin: 'nǚ’ér', vi: 'con gái (2 âm tiết riêng)' },
        ],
      },
      {
        title: 'Thanh mẫu bật hơi & không bật hơi',
        explanation: '6 cặp dễ nhầm: b/p, d/t, g/k, j/q, z/c, zh/ch. Nhóm sau (p, t, k, q, c, ch) bật luồng hơi mạnh hơn rõ rệt.',
        examples: [
          { zh: '大 / 太', pinyin: 'dà / tài', vi: 'to / quá (d vs t)' },
          { zh: '个 / 口', pinyin: 'gè / kǒu', vi: 'cái / miệng (g vs k)' },
        ],
      },
      {
        title: 'Dấu cách âm (\')',
        explanation: 'Dùng giữa hai âm tiết liền nhau khi âm sau mở đầu bằng a, o, e để tránh đọc nhầm ranh giới âm tiết.',
        examples: [
          { zh: '女儿', pinyin: 'nǚ’ér', vi: 'con gái' },
          { zh: '西安', pinyin: 'Xī’ān', vi: 'Tây An' },
        ],
      },
    ],
    hanziNotes: {
      strokes: [
        { symbol: '㇛', name: 'Nét phẩy chấm (撇点)', example: '女' },
        { symbol: '乛', name: 'Nét ngang phẩy (横撇)', example: '水' },
      ],
      singleChars: [
        { char: '水', pinyin: 'shuǐ', meaning: 'nước' },
        { char: '女', pinyin: 'nǚ', meaning: 'nữ giới' },
        { char: '了', pinyin: 'le', meaning: 'rồi' },
        { char: '大', pinyin: 'dà', meaning: 'to, lớn' },
      ],
      strokeOrderRule: {
        title: 'Quy tắc bút thuận (3): Ngoài trước trong sau · Giữa trước hai bên sau',
        rule: 'Với chữ có cấu trúc bao, viết khung ngoài trước (月, 国). Với chữ đối xứng theo trục giữa, viết nét giữa trước rồi mới đến trái và phải (水, 小).',
        examples: ['小', '水', '月'],
      },
    },
    cultureNote: {
      title: 'Cách hỏi tuổi của người Trung Quốc',
      titleZh: '中国人对年龄的询问方法',
      content: 'Trong giao tiếp tiếng Trung, cách hỏi tuổi thay đổi tùy theo lứa tuổi của người nghe để giữ phép lịch sự.',
      tips: [
        'Hỏi trẻ nhỏ (dưới 10 tuổi): dùng "你几岁了？" (Cháu mấy tuổi rồi?).',
        'Hỏi bạn bè, người trẻ hoặc đồng nghiệp ngang tuổi: dùng "你多大？" hoặc "你今年多大了？".',
        'Hỏi người lớn tuổi: dùng kính ngữ "您多大年纪了？" (Bác/ông/bà bao nhiêu tuổi ạ?).',
        'Lưu ý: Tránh hỏi thẳng tuổi phụ nữ mới quen hoặc đối tác trong lần gặp đầu.',
      ],
    },
    quiz: [
      { question: 'Hỏi tuổi một em bé 5 tuổi, nên nói câu nào?', options: ['你今年几岁了？', '您多大年纪了？', '你哪国人？', '你叫什么名字？'], answerIndex: 0, explanation: 'Với trẻ dưới 10 tuổi, dùng "几岁".' },
      { question: 'Số "38" viết bằng chữ Hán là:', options: ['八十三', '三十八', '三八', '三百八'], answerIndex: 1, explanation: '38 = 三十 (30) + 八 (8) → 三十八.' },
      { question: 'Dấu cách âm trong "nǚ’ér" dùng để:', options: ['Nhấn mạnh thanh điệu', 'Tách rõ ranh giới hai âm tiết', 'Báo hiệu thanh nhẹ', 'Thay thế chữ r'], answerIndex: 1, explanation: 'Dấu \' đặt trước âm tiết bắt đầu bằng a, o, e.' },
      { question: 'Lượng từ đúng khi nói "nhà tôi có 4 người" là:', options: ['我家有四个人', '我家有四口人', '我家有四岁人', '我家有四本'], answerIndex: 1, explanation: 'Trong văn nói chuẩn HSK 1, dùng lượng từ "口" cho số người trong nhà.' },
      { question: 'Chữ "水" viết theo quy tắc bút thuận nào?', options: ['Trái trước phải sau', 'Ngang trước sổ sau', 'Giữa trước hai bên sau', 'Dưới trước trên sau'], answerIndex: 2, explanation: 'Chữ "水" và "小" đều viết nét sổ giữa trước rồi hai bên sau.' },
    ],
  },

  // ==================== BÀI 6 ====================
  {
    id: 'hsk1-u6',
    level: 1,
    unit: 6,
    title: 'Tôi biết nói tiếng Trung.',
    titleZh: '我会说汉语。',
    titlePinyin: 'Wǒ huì shuō Hànyǔ.',
    description: 'Diễn tả kỹ năng học được với 会, câu vị ngữ tính từ với 很 và hỏi cách làm với 怎么.',
    vocabulary: [
      { hanzi: '会', pinyin: 'huì', meaning: 'biết (kỹ năng do học được)', pos: 'Động từ năng nguyện' },
      { hanzi: '说', pinyin: 'shuō', meaning: 'nói', pos: 'Động từ' },
      { hanzi: '妈妈', pinyin: 'māma', meaning: 'mẹ', pos: 'Danh từ' },
      { hanzi: '菜', pinyin: 'cài', meaning: 'món ăn, rau', pos: 'Danh từ' },
      { hanzi: '很', pinyin: 'hěn', meaning: 'rất', pos: 'Phó từ' },
      { hanzi: '好吃', pinyin: 'hǎochī', meaning: 'ngon', pos: 'Tính từ' },
      { hanzi: '做', pinyin: 'zuò', meaning: 'làm, nấu', pos: 'Động từ' },
      { hanzi: '写', pinyin: 'xiě', meaning: 'viết', pos: 'Động từ' },
      { hanzi: '汉字', pinyin: 'Hànzì', meaning: 'chữ Hán', pos: 'Danh từ' },
      { hanzi: '字', pinyin: 'zì', meaning: 'chữ', pos: 'Danh từ' },
      { hanzi: '怎么', pinyin: 'zěnme', meaning: 'như thế nào, thế nào', pos: 'Đại từ' },
      { hanzi: '读', pinyin: 'dú', meaning: 'đọc', pos: 'Động từ' },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 会 / 不会 + Động từ',
        title: 'Động từ năng nguyện 会 (1)',
        explanation: 'Diễn tả khả năng biết làm việc gì nhờ học tập, rèn luyện (nói tiếng Trung, nấu ăn, viết chữ Hán).',
        examples: [
          { zh: '我会说汉语。', pinyin: 'Wǒ huì shuō Hànyǔ.', vi: 'Tôi biết nói tiếng Trung.' },
          { zh: '我不会写这个字。', pinyin: 'Wǒ bú huì xiě zhège zì.', vi: 'Tôi không biết viết chữ này.' },
        ],
      },
      {
        pattern: 'Chủ ngữ + 很 / 不 + Tính từ',
        title: 'Câu có vị ngữ là tính từ',
        explanation: 'Trong câu khẳng định, tính từ làm vị ngữ thường có phó từ "很" đứng trước (không dùng "是").',
        examples: [
          { zh: '中国菜很好吃。', pinyin: 'Zhōngguó cài hěn hǎochī.', vi: 'Món ăn Trung Quốc rất ngon.' },
          { zh: '这个字不好写。', pinyin: 'Zhège zì bù hǎo xiě.', vi: 'Chữ này không dễ viết.' },
        ],
      },
      {
        pattern: 'Chủ ngữ + 怎么 + Động từ？',
        title: 'Đại từ nghi vấn 怎么 (1)',
        explanation: 'Đặt trước động từ để hỏi cách thức thực hiện hành động ("đọc thế nào?", "viết ra sao?").',
        examples: [
          { zh: '这个汉字怎么读？', pinyin: 'Zhège Hànzì zěnme dú?', vi: 'Chữ Hán này đọc thế nào?' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở trường học', speaker: 'A', zh: '你会说汉语吗？', pinyin: 'Nǐ huì shuō Hànyǔ ma?', vi: 'Bạn biết nói tiếng Trung không?' },
      { scene: 'Tình huống 1 · Ở trường học', speaker: 'B', zh: '我会说汉语。你妈妈会说汉语吗？', pinyin: 'Wǒ huì shuō Hànyǔ. Nǐ māma huì shuō Hànyǔ ma?', vi: 'Tôi biết nói tiếng Trung. Mẹ bạn biết nói không?' },
      { scene: 'Tình huống 1 · Ở trường học', speaker: 'A', zh: '她不会说。', pinyin: 'Tā bú huì shuō.', vi: 'Mẹ tôi không biết nói.' },
      { scene: 'Tình huống 2 · Trong bếp', speaker: 'A', zh: '中国菜好吃吗？', pinyin: 'Zhōngguó cài hǎochī ma?', vi: 'Món Trung Quốc có ngon không?' },
      { scene: 'Tình huống 2 · Trong bếp', speaker: 'B', zh: '中国菜很好吃！我会做中国菜。', pinyin: 'Zhōngguó cài hěn hǎochī! Wǒ huì zuò Zhōngguó cài.', vi: 'Rất ngon! Tôi biết nấu món Trung Quốc.' },
      { scene: 'Tình huống 3 · Ở thư viện', speaker: 'A', zh: '你会写汉字吗？', pinyin: 'Nǐ huì xiě Hànzì ma?', vi: 'Bạn biết viết chữ Hán không?' },
      { scene: 'Tình huống 3 · Ở thư viện', speaker: 'B', zh: '我会写，这个字怎么读？', pinyin: 'Wǒ huì xiě, zhège zì zěnme dú?', vi: 'Tôi biết viết, chữ này đọc thế nào?' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 2 âm tiết (1): Thanh 1 + Thanh 1/2/3/4',
        explanation: 'Luyện giữ cao độ chuẩn ở âm tiết đầu (thanh 1 luôn phẳng và cao) rồi nối sang 4 thanh điệu khác.',
        examples: [
          { zh: '今天', pinyin: 'jīntiān', vi: '1 + 1 (hôm nay)' },
          { zh: '中国', pinyin: 'Zhōngguó', vi: '1 + 2 (Trung Quốc)' },
          { zh: '黑板', pinyin: 'hēibǎn', vi: '1 + 3 (bảng đen)' },
          { zh: '高兴', pinyin: 'gāoxìng', vi: '1 + 4 (vui vẻ)' },
        ],
      },
    ],
    hanziNotes: {
      strokes: [
        { symbol: 'ㄥ', name: 'Nét gập ngang (撇折)', example: '东' },
        { symbol: '㇁', name: 'Nét cong móc (弯钩)', example: '我' },
        { symbol: '㇀', name: 'Nét hất (提)', example: '我' },
      ],
      singleChars: [
        { char: '东', pinyin: 'dōng', meaning: 'phía đông' },
        { char: '我', pinyin: 'wǒ', meaning: 'tôi' },
        { char: '西', pinyin: 'xī', meaning: 'phía tây' },
      ],
      structureRule: {
        title: 'Kết cấu chữ Hán (1): Chữ độc thể & chữ hợp thể',
        desc: 'Chữ độc thể là một khối đơn không tách được (人, 口, 东, 西). Chữ hợp thể gồm từ hai thành phần trở lên ghép lại (好 = 女 + 子, 你 = 亻 + 尔).',
        examples: ['东', '西', '好', '说'],
      },
    },
    quiz: [
      { question: 'Câu nào nói "Món ăn Trung Quốc rất ngon" đúng nhất?', options: ['中国菜是好吃。', '中国菜很好吃。', '中国菜会好吃。', '中国菜好吃很。'], answerIndex: 1, explanation: 'Không dùng "是" trước tính từ; dùng phó từ "很".' },
      { question: 'Từ "怎么" đặt ở vị trí nào trong câu hỏi cách đọc chữ Hán?', options: ['这个字怎么读？', '怎么这个字读？', '这个字读怎么？', '读怎么这个字？'], answerIndex: 0, explanation: '"怎么" luôn đứng trước động từ.' },
      { question: 'Phủ định của "我会写汉字" là:', options: ['我没会写汉字', '我不会写汉字', '我写不会汉字', '我不写会汉字'], answerIndex: 1, explanation: 'Phủ định động từ năng nguyện "会" dùng "不会" (bú huì).' },
      { question: 'Cặp từ nào mang tổ hợp thanh điệu (1 + 4)?', options: ['今天', '中国', '高兴', '好吃'], answerIndex: 2, explanation: 'gāoxìng = thanh 1 + thanh 4.' },
      { question: 'Chữ nào sau đây là chữ độc thể?', options: ['好', '说', '西', '妈'], answerIndex: 2, explanation: '"西" (xī) là chữ độc thể; 好, 说, 妈 đều là chữ hợp thể.' },
    ],
  },

  // ==================== BÀI 7 ====================
  {
    id: 'hsk1-u7',
    level: 1,
    unit: 7,
    title: 'Hôm nay là ngày mấy?',
    titleZh: '今天几号？',
    titlePinyin: 'Jīntiān jǐ hào?',
    description: 'Cách nói ngày, tháng, thứ trong tuần, câu vị ngữ danh từ và câu liên động 去 + nơi chốn + làm gì.',
    vocabulary: [
      { hanzi: '请', pinyin: 'qǐng', meaning: 'mời, xin', pos: 'Động từ' },
      { hanzi: '问', pinyin: 'wèn', meaning: 'hỏi', pos: 'Động từ' },
      { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay', pos: 'Thời gian' },
      { hanzi: '号', pinyin: 'hào', meaning: 'ngày (khẩu ngữ)', pos: 'Lượng từ' },
      { hanzi: '月', pinyin: 'yuè', meaning: 'tháng', pos: 'Danh từ' },
      { hanzi: '星期', pinyin: 'xīngqī', meaning: 'tuần, thứ', pos: 'Danh từ' },
      { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'hôm qua', pos: 'Thời gian' },
      { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai', pos: 'Thời gian' },
      { hanzi: '去', pinyin: 'qù', meaning: 'đi', pos: 'Động từ' },
      { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học', pos: 'Danh từ' },
      { hanzi: '看', pinyin: 'kàn', meaning: 'xem, đọc, nhìn', pos: 'Động từ' },
      { hanzi: '书', pinyin: 'shū', meaning: 'sách', pos: 'Danh từ' },
    ],
    grammar: [
      {
        pattern: 'X月 Y号 / 日 星期Z',
        title: 'Cách diễn đạt ngày tháng (1)',
        explanation: 'Tiếng Trung nói đơn vị lớn trước nhỏ sau: Tháng → Ngày (号 dùng khi nói, 日 dùng khi viết) → Thứ. Chủ nhật là "星期天" hoặc "星期日".',
        examples: [
          { zh: '今天九月一号，星期三。', pinyin: 'Jīntiān jiǔ yuè yī hào, xīngqīsān.', vi: 'Hôm nay ngày 1 tháng 9, thứ Tư.' },
        ],
      },
      {
        pattern: '今天 + 星期三 / 九月一号',
        title: 'Câu có vị ngữ là danh từ',
        explanation: 'Khi nói ngày tháng, thứ hoặc tuổi, không cần thêm động từ "是" ở giữa.',
        examples: [
          { zh: '昨天星期二。', pinyin: 'Zuótiān xīngqī’èr.', vi: 'Hôm qua thứ Ba.' },
          { zh: '明天星期四。', pinyin: 'Míngtiān xīngqīsì.', vi: 'Ngày mai thứ Năm.' },
        ],
      },
      {
        pattern: 'Chủ ngữ + 去 + Địa điểm + Động từ',
        title: 'Câu liên động (1)',
        explanation: 'Diễn tả hành động đi đến một nơi để thực hiện một mục đích cụ thể ("đi trường đọc sách").',
        examples: [
          { zh: '明天我去学校看书。', pinyin: 'Míngtiān wǒ qù xuéxiào kàn shū.', vi: 'Ngày mai tôi đi trường đọc sách.' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở ngân hàng', speaker: 'A', zh: '请问，今天几号？', pinyin: 'Qǐngwèn, jīntiān jǐ hào?', vi: 'Xin hỏi, hôm nay ngày mấy?' },
      { scene: 'Tình huống 1 · Ở ngân hàng', speaker: 'B', zh: '今天九月一号。', pinyin: 'Jīntiān jiǔ yuè yī hào.', vi: 'Hôm nay ngày 1 tháng 9.' },
      { scene: 'Tình huống 2 · Xem lịch', speaker: 'A', zh: '昨天星期几？', pinyin: 'Zuótiān xīngqī jǐ?', vi: 'Hôm qua thứ mấy?' },
      { scene: 'Tình huống 2 · Xem lịch', speaker: 'B', zh: '昨天星期二，今天星期三，明天星期四。', pinyin: 'Zuótiān xīngqī’èr, jīntiān xīngqīsān, míngtiān xīngqīsì.', vi: 'Hôm qua thứ Ba, hôm nay thứ Tư, ngày mai thứ Năm.' },
      { scene: 'Tình huống 3 · Ở quán cà phê', speaker: 'A', zh: '明天星期六，你去学校吗？', pinyin: 'Míngtiān xīngqīliù, nǐ qù xuéxiào ma?', vi: 'Mai thứ Bảy, bạn có đi trường không?' },
      { scene: 'Tình huống 3 · Ở quán cà phê', speaker: 'B', zh: '我去学校看书。', pinyin: 'Wǒ qù xuéxiào kàn shū.', vi: 'Tôi đi trường đọc sách.' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 2 âm tiết (2): Thanh 2 + Thanh 1/2/3/4',
        explanation: 'Luyện âm đầu đi lên rõ nét (thanh 2) rồi chuyển linh hoạt sang 4 thanh tiếp theo.',
        examples: [
          { zh: '国家', pinyin: 'guójiā', vi: '2 + 1 (quốc gia)' },
          { zh: '学习', pinyin: 'xuéxí', vi: '2 + 2 (học tập)' },
          { zh: '牛奶', pinyin: 'niúnǎi', vi: '2 + 3 (sữa bò)' },
          { zh: '学校', pinyin: 'xuéxiào', vi: '2 + 4 (trường học)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '四', pinyin: 'sì', meaning: 'số 4' },
        { char: '五', pinyin: 'wǔ', meaning: 'số 5' },
        { char: '书', pinyin: 'shū', meaning: 'sách' },
      ],
      structureRule: {
        title: 'Kết cấu chữ Hán (2): Trái–phải & Trái–giữa–phải',
        desc: 'Các chữ hợp thể phổ biến nhất có cấu trúc trái–phải (你, 好, 请) hoặc trái–giữa–phải (谢, 树).',
        examples: ['你', '请', '谢'],
      },
      radicals: [
        {
          radical: '氵',
          name: 'Bộ ba chấm thủy',
          meaning: 'Liên quan đến nước, chất lỏng',
          examples: [
            { zh: '汉', pinyin: 'Hàn', vi: 'Hán (trong 汉语)' },
            { zh: '没', pinyin: 'méi', vi: 'không có' },
          ],
        },
        {
          radical: '讠',
          name: 'Bộ ngôn',
          meaning: 'Liên quan đến lời nói, ngôn ngữ',
          examples: [
            { zh: '语', pinyin: 'yǔ', vi: 'ngôn ngữ' },
            { zh: '请', pinyin: 'qǐng', vi: 'mời, xin' },
          ],
        },
      ],
    },
    quiz: [
      { question: 'Cách nói "ngày 15 tháng 8" đúng trong tiếng Trung là:', options: ['十五号八月', '八月十五号', '八号十五月', '月八十五号'], answerIndex: 1, explanation: 'Luôn nói đơn vị lớn trước: tháng (月) → ngày (号/日).' },
      { question: '"昨天星期五" nghĩa là:', options: ['Hôm nay thứ Năm', 'Hôm qua thứ Sáu', 'Ngày mai thứ Bảy', 'Hôm qua thứ Năm'], answerIndex: 1, explanation: '"昨天" là hôm qua, "星期五" là thứ Sáu.' },
      { question: 'Câu liên động đúng trật tự là:', options: ['我看书去学校。', '我去学校看书。', '去学校我看书。', '看书我去学校。'], answerIndex: 1, explanation: 'Cấu trúc: 去 + địa điểm + mục đích (động từ).' },
      { question: 'Bộ thủ "讠" trong chữ "请" và "语" gợi ý nghĩa gì?', options: ['Nước', 'Cây cối', 'Lời nói, ngôn ngữ', 'Miệng'], answerIndex: 2, explanation: 'Bộ ngôn (讠) liên quan đến lời nói, giao tiếp.' },
      { question: 'Trong văn nói hằng ngày, người Trung Quốc gọi Chủ nhật là:', options: ['星期七', '星期天', '星期一', '星期六'], answerIndex: 1, explanation: 'Chủ nhật dùng "星期天" hoặc "星期日" (không dùng 星期七).' },
    ],
  },

  // ==================== BÀI 8 ====================
  {
    id: 'hsk1-u8',
    level: 1,
    unit: 8,
    title: 'Tôi muốn uống trà.',
    titleZh: '我想喝茶。',
    titlePinyin: 'Wǒ xiǎng hē chá.',
    description: 'Diễn đạt mong muốn với 想, hỏi giá tiền bằng 多少, lượng từ 个/口 và mua sắm cơ bản.',
    vocabulary: [
      { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn, nhớ', pos: 'Động từ năng nguyện' },
      { hanzi: '喝', pinyin: 'hē', meaning: 'uống', pos: 'Động từ' },
      { hanzi: '茶', pinyin: 'chá', meaning: 'trà', pos: 'Danh từ' },
      { hanzi: '吃', pinyin: 'chī', meaning: 'ăn', pos: 'Động từ' },
      { hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'cơm trắng', pos: 'Danh từ' },
      { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'buổi chiều', pos: 'Thời gian' },
      { hanzi: '商店', pinyin: 'shāngdiàn', meaning: 'cửa hàng', pos: 'Danh từ' },
      { hanzi: '买', pinyin: 'mǎi', meaning: 'mua', pos: 'Động từ' },
      { hanzi: '个', pinyin: 'gè', meaning: 'cái, chiếc (lượng từ chung)', pos: 'Lượng từ' },
      { hanzi: '杯子', pinyin: 'bēizi', meaning: 'cốc, ly', pos: 'Danh từ' },
      { hanzi: '这', pinyin: 'zhè', meaning: 'này, đây', pos: 'Đại từ' },
      { hanzi: '多少', pinyin: 'duōshao', meaning: 'bao nhiêu', pos: 'Đại từ' },
      { hanzi: '钱', pinyin: 'qián', meaning: 'tiền', pos: 'Danh từ' },
      { hanzi: '块', pinyin: 'kuài', meaning: 'tệ, đồng (khẩu ngữ)', pos: 'Lượng từ' },
      { hanzi: '那', pinyin: 'nà', meaning: 'đó, kia', pos: 'Đại từ' },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 想 + Động từ + Tân ngữ',
        title: 'Động từ năng nguyện 想',
        explanation: 'Dùng "想" để bày tỏ mong muốn, ý định một cách lịch sự ("muốn uống trà", "muốn mua cốc").',
        examples: [
          { zh: '我想喝茶。', pinyin: 'Wǒ xiǎng hē chá.', vi: 'Tôi muốn uống trà.' },
          { zh: '下午我想去商店买杯子。', pinyin: 'Xiàwǔ wǒ xiǎng qù shāngdiàn mǎi bēizi.', vi: 'Buổi chiều tôi muốn đi cửa hàng mua cốc.' },
        ],
      },
      {
        pattern: 'Danh từ + 多少钱？ / 数字 + 块',
        title: 'Hỏi giá tiền với 多少 và nói đơn vị 块',
        explanation: '"多少" dùng hỏi số lượng từ 10 trở lên hoặc hỏi giá tiền nói chung. Đơn vị tiền khẩu ngữ Trung Quốc là "块" (tệ).',
        examples: [
          { zh: '这个杯子多少钱？', pinyin: 'Zhège bēizi duōshao qián?', vi: 'Cái cốc này bao nhiêu tiền?' },
          { zh: '二十八块。', pinyin: 'Èrshíbā kuài.', vi: '28 tệ.' },
        ],
      },
      {
        pattern: 'Số từ + 个 / 口 + Danh từ',
        title: 'Lượng từ 个 và 口',
        explanation: 'Tiếng Trung bắt buộc có lượng từ giữa số từ/đại từ (这/那) và danh từ. "个" là lượng từ phổ biến nhất.',
        examples: [
          { zh: '一个杯子', pinyin: 'yí ge bēizi', vi: 'một cái cốc' },
          { zh: '三口人', pinyin: 'sān kǒu rén', vi: 'ba người (trong nhà)' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở nhà ăn', speaker: 'A', zh: '你想喝什么？', pinyin: 'Nǐ xiǎng hē shénme?', vi: 'Bạn muốn uống gì?' },
      { scene: 'Tình huống 1 · Ở nhà ăn', speaker: 'B', zh: '我想喝茶。你呢？', pinyin: 'Wǒ xiǎng hē chá. Nǐ ne?', vi: 'Tôi muốn uống trà. Còn bạn?' },
      { scene: 'Tình huống 1 · Ở nhà ăn', speaker: 'A', zh: '我想吃米饭。', pinyin: 'Wǒ xiǎng chī mǐfàn.', vi: 'Tôi muốn ăn cơm.' },
      { scene: 'Tình huống 2 · Ở phòng khách', speaker: 'A', zh: '下午你想做什么？', pinyin: 'Xiàwǔ nǐ xiǎng zuò shénme?', vi: 'Chiều nay bạn định làm gì?' },
      { scene: 'Tình huống 2 · Ở phòng khách', speaker: 'B', zh: '我想去商店买一个杯子。', pinyin: 'Wǒ xiǎng qù shāngdiàn mǎi yí ge bēizi.', vi: 'Tôi muốn đi cửa hàng mua một cái cốc.' },
      { scene: 'Tình huống 3 · Ở cửa hàng', speaker: 'A', zh: '你好！这个杯子多少钱？', pinyin: 'Nǐ hǎo! Zhège bēizi duōshao qián?', vi: 'Chào chị! Cái cốc này bao nhiêu tiền?' },
      { scene: 'Tình huống 3 · Ở cửa hàng', speaker: 'B', zh: '二十八块。那个杯子十八块。', pinyin: 'Èrshíbā kuài. Nàge bēizi shíbā kuài.', vi: '28 tệ ạ. Cái cốc kia 18 tệ.' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 2 âm tiết (3): Thanh 3 + Thanh 1/2/3/4',
        explanation: 'Khi thanh 3 đứng trước thanh 1, 2, 4 thì đọc thành nửa thanh 3 (chỉ hạ thấp xuống, không hất lên). Trước thanh 3 thì đọc thành thanh 2.',
        examples: [
          { zh: '老师', pinyin: 'lǎoshī', vi: '3 + 1 (giáo viên)' },
          { zh: '语言', pinyin: 'yǔyán', vi: '3 + 2 (ngôn ngữ)' },
          { zh: '你好', pinyin: 'nǐ hǎo', vi: '3 + 3 → 2 + 3' },
          { zh: '米饭', pinyin: 'mǐfàn', vi: '3 + 4 (cơm trắng)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '少', pinyin: 'shǎo', meaning: 'ít' },
        { char: '个', pinyin: 'gè', meaning: 'cái, chiếc' },
      ],
      structureRule: {
        title: 'Kết cấu chữ Hán (3): Trên–dưới & Trên–giữa–dưới',
        desc: 'Các chữ xếp theo chiều dọc từ trên xuống dưới (茶, 是, 买, 星) hoặc 3 tầng trên–giữa–dưới (意, 高).',
        examples: ['茶', '买', '是'],
      },
      radicals: [
        {
          radical: '钅',
          name: 'Bộ kim',
          meaning: 'Liên quan đến kim loại, tiền tệ',
          examples: [
            { zh: '钱', pinyin: 'qián', vi: 'tiền' },
            { zh: '钟', pinyin: 'zhōng', vi: 'đồng hồ' },
          ],
        },
        {
          radical: '口',
          name: 'Bộ khẩu',
          meaning: 'Liên quan đến miệng, ăn uống',
          examples: [
            { zh: '吃', pinyin: 'chī', vi: 'ăn' },
            { zh: '喝', pinyin: 'hē', vi: 'uống' },
          ],
        },
      ],
    },
    quiz: [
      { question: 'Điền từ đúng: 我___吃米饭。', options: ['叫', '想', '岁', '呢'], answerIndex: 1, explanation: '"想" nghĩa là muốn làm gì.' },
      { question: 'Hỏi giá một chiếc cốc trong cửa hàng, ta nói:', options: ['这个杯子几岁？', '这个杯子多少钱？', '这个杯子在哪儿？', '这个杯子怎么读？'], answerIndex: 1, explanation: '"多少钱" dùng để hỏi giá cả.' },
      { question: 'Từ "买" (mǎi) và "卖" (mài) khác nhau ở nghĩa là:', options: ['买 = bán, 卖 = mua', '买 = mua, 卖 = bán', 'Đều nghĩa là uống', 'Đều nghĩa là xem'], answerIndex: 1, explanation: '"买" (thanh 3) là mua.' },
      { question: 'Bộ thủ "口" trong "吃" và "喝" biểu thị:', options: ['Nước', 'Kim loại', 'Miệng, ăn uống', 'Đất đai'], answerIndex: 2, explanation: 'Cả ăn và uống đều liên quan đến miệng.' },
      { question: 'Từ "米饭" mang tổ hợp thanh điệu nào?', options: ['3 + 1', '3 + 2', '3 + 3', '3 + 4'], answerIndex: 3, explanation: 'mǐfàn = thanh 3 + thanh 4.' },
    ],
  },

  // ==================== BÀI 9 ====================
  {
    id: 'hsk1-u9',
    level: 1,
    unit: 9,
    title: 'Con trai anh làm việc ở đâu?',
    titleZh: '你儿子在哪儿工作？',
    titlePinyin: 'Nǐ érzi zài nǎr gōngzuò?',
    description: 'Cách nói vị trí đồ vật/người bằng 在, hỏi nơi chốn với 哪儿 và phân biệt động từ 在 với giới từ 在.',
    vocabulary: [
      { hanzi: '小', pinyin: 'xiǎo', meaning: 'nhỏ, bé', pos: 'Tính từ' },
      { hanzi: '猫', pinyin: 'māo', meaning: 'con mèo', pos: 'Danh từ' },
      { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại', pos: 'Động từ / Giới từ' },
      { hanzi: '那儿', pinyin: 'nàr', meaning: 'ở kia, đằng đó', pos: 'Đại từ' },
      { hanzi: '狗', pinyin: 'gǒu', meaning: 'con chó', pos: 'Danh từ' },
      { hanzi: '椅子', pinyin: 'yǐzi', meaning: 'cái ghế', pos: 'Danh từ' },
      { hanzi: '下面', pinyin: 'xiàmiàn', meaning: 'phía dưới', pos: 'Phương vị từ' },
      { hanzi: '哪儿', pinyin: 'nǎr', meaning: 'đâu, ở đâu', pos: 'Đại từ' },
      { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'làm việc, công việc', pos: 'Động từ' },
      { hanzi: '儿子', pinyin: 'érzi', meaning: 'con trai', pos: 'Danh từ' },
      { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'bệnh viện', pos: 'Danh từ' },
      { hanzi: '医生', pinyin: 'yīshēng', meaning: 'bác sĩ', pos: 'Danh từ' },
      { hanzi: '爸爸', pinyin: 'bàba', meaning: 'bố', pos: 'Danh từ' },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 在 + Vị trí / 哪儿？',
        title: 'Động từ 在 và đại từ 哪儿',
        explanation: 'Khi đứng một mình làm vị ngữ, "在" nghĩa là "ở tại đâu". Hỏi nơi chốn dùng "哪儿".',
        examples: [
          { zh: '小猫在哪儿？', pinyin: 'Xiǎo māo zài nǎr?', vi: 'Con mèo nhỏ ở đâu?' },
          { zh: '小狗在椅子下面。', pinyin: 'Xiǎo gǒu zài yǐzi xiàmiàn.', vi: 'Con chó nhỏ ở dưới ghế.' },
        ],
      },
      {
        pattern: 'Chủ ngữ + 在 + Địa điểm + Động từ',
        title: 'Giới từ 在 (ai ở đâu làm gì)',
        explanation: 'Khác với tiếng Việt, cụm "在 + địa điểm" LUÔN đặt TRƯỚC động từ chính.',
        examples: [
          { zh: '我儿子在医院工作。', pinyin: 'Wǒ érzi zài yīyuàn gōngzuò.', vi: 'Con trai tôi làm việc ở bệnh viện.' },
        ],
      },
      {
        pattern: 'Danh từ + 呢？ (hỏi vị trí)',
        title: 'Trợ từ nghi vấn 呢 (2)',
        explanation: 'Đặt sau người hoặc vật để hỏi nhanh "…đâu rồi?".',
        examples: [
          { zh: '你爸爸呢？', pinyin: 'Nǐ bàba ne?', vi: 'Bố bạn đâu rồi?' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở nhà', speaker: 'A', zh: '小猫在哪儿？', pinyin: 'Xiǎo māo zài nǎr?', vi: 'Con mèo nhỏ ở đâu?' },
      { scene: 'Tình huống 1 · Ở nhà', speaker: 'B', zh: '小猫在那儿。', pinyin: 'Xiǎo māo zài nàr.', vi: 'Con mèo ở đằng kia kìa.' },
      { scene: 'Tình huống 1 · Ở nhà', speaker: 'A', zh: '小狗在哪儿？', pinyin: 'Xiǎo gǒu zài nǎr?', vi: 'Thế con chó ở đâu?' },
      { scene: 'Tình huống 1 · Ở nhà', speaker: 'B', zh: '小狗在椅子下面。', pinyin: 'Xiǎo gǒu zài yǐzi xiàmiàn.', vi: 'Con chó ở phía dưới ghế.' },
      { scene: 'Tình huống 2 · Ở công ty', speaker: 'A', zh: '你在哪儿工作？', pinyin: 'Nǐ zài nǎr gōngzuò?', vi: 'Bạn làm việc ở đâu?' },
      { scene: 'Tình huống 2 · Ở công ty', speaker: 'B', zh: '我在学校工作。你儿子呢？', pinyin: 'Wǒ zài xuéxiào gōngzuò. Nǐ érzi ne?', vi: 'Tôi làm ở trường học. Còn con trai anh?' },
      { scene: 'Tình huống 2 · Ở công ty', speaker: 'A', zh: '他在医院工作，他是医生。', pinyin: 'Tā zài yīyuàn gōngzuò, tā shì yīshēng.', vi: 'Cháu làm ở bệnh viện, cháu là bác sĩ.' },
      { scene: 'Tình huống 3 · Gọi hỏi ở nhà', speaker: 'A', zh: '你爸爸在家吗？', pinyin: 'Nǐ bàba zài jiā ma?', vi: 'Bố bạn có ở nhà không?' },
      { scene: 'Tình huống 3 · Gọi hỏi ở nhà', speaker: 'B', zh: '不在家，他在医院。', pinyin: 'Bú zài jiā, tā zài yīyuàn.', vi: 'Không ở nhà, bố đang ở bệnh viện.' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 2 âm tiết (4): Thanh 4 + Thanh 1/2/3/4',
        explanation: 'Thanh 4 rơi dứt khoát từ cao xuống thấp, sau đó nâng hoặc hạ đúng theo thanh tiếp theo.',
        examples: [
          { zh: '面包', pinyin: 'miànbāo', vi: '4 + 1 (bánh mì)' },
          { zh: '问题', pinyin: 'wèntí', vi: '4 + 2 (câu hỏi)' },
          { zh: '电脑', pinyin: 'diànnǎo', vi: '4 + 3 (máy tính)' },
          { zh: '再见', pinyin: 'zàijiàn', vi: '4 + 4 (tạm biệt)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '在', pinyin: 'zài', meaning: 'ở, tại' },
        { char: '子', pinyin: 'zǐ', meaning: 'con cái, hạt' },
        { char: '工', pinyin: 'gōng', meaning: 'công việc' },
      ],
      structureRule: {
        title: 'Kết cấu chữ Hán (4): Bán bao vây (半包围)',
        desc: 'Một bộ phận bao quanh một nửa chữ (2 hoặc 3 mặt), ví dụ: 这, 问, 医.',
        examples: ['这', '问', '医'],
      },
      radicals: [
        {
          radical: '辶',
          name: 'Bộ quai xước',
          meaning: 'Liên quan đến đi lại, chuyển động',
          examples: [
            { zh: '这', pinyin: 'zhè', vi: 'này, đây' },
            { zh: '还', pinyin: 'hái', vi: 'vẫn, còn' },
          ],
        },
        {
          radical: '门',
          name: 'Bộ môn',
          meaning: 'Liên quan đến cửa, phòng ốc',
          examples: [
            { zh: '问', pinyin: 'wèn', vi: 'hỏi' },
            { zh: '间', pinyin: 'jiān', vi: 'gian, phòng' },
          ],
        },
      ],
    },
    quiz: [
      { question: 'Câu nào đúng trật tự tiếng Trung?', options: ['我工作在医院。', '我在医院工作。', '工作我在医院。', '医院我在工作。'], answerIndex: 1, explanation: 'Giới từ "在 + địa điểm" luôn đứng trước động từ "工作".' },
      { question: '"小狗在椅子下面" nghĩa là:', options: ['Con mèo trên ghế', 'Con chó dưới ghế', 'Con chó cạnh bàn', 'Con mèo dưới bàn'], answerIndex: 1, explanation: '"小狗" là chó con, "下面" là phía dưới.' },
      { question: 'Từ nào chỉ nơi bác sĩ làm việc?', options: ['商店', '学校', '医院', '家'], answerIndex: 2, explanation: '"医院" (yīyuàn) = bệnh viện.' },
      { question: 'Phủ định của "他在家" là:', options: ['他没在家', '他不在家', '他在没家', '他不家在'], answerIndex: 1, explanation: 'Phủ định vị trí với động từ "在" dùng "不在".' },
      { question: 'Bộ thủ "辶" gợi ý liên quan đến:', options: ['Cửa', 'Đi lại, di chuyển', 'Tiền bạc', 'Thời tiết'], answerIndex: 1, explanation: 'Bộ quai xước (辶) thường mang nghĩa đi lại, đường sá.' },
    ],
  },

  // ==================== BÀI 10 ====================
  {
    id: 'hsk1-u10',
    level: 1,
    unit: 10,
    title: 'Tôi có thể ngồi đây không?',
    titleZh: '我能坐这儿吗？',
    titlePinyin: 'Wǒ néng zuò zhèr ma?',
    description: 'Diễn tả sự tồn tại bằng 有, nối danh từ bằng 和, xin phép lịch sự với 能 và câu cầu khiến 请. Góc văn hóa về họ tên người Trung Quốc.',
    vocabulary: [
      { hanzi: '桌子', pinyin: 'zhuōzi', meaning: 'cái bàn', pos: 'Danh từ' },
      { hanzi: '上', pinyin: 'shàng', meaning: 'trên, phía trên', pos: 'Phương vị từ' },
      { hanzi: '电脑', pinyin: 'diànnǎo', meaning: 'máy tính', pos: 'Danh từ' },
      { hanzi: '和', pinyin: 'hé', meaning: 'và', pos: 'Liên từ' },
      { hanzi: '本', pinyin: 'běn', meaning: 'cuốn, quyển (lượng từ sách)', pos: 'Lượng từ' },
      { hanzi: '里', pinyin: 'lǐ', meaning: 'trong, bên trong', pos: 'Phương vị từ' },
      { hanzi: '前面', pinyin: 'qiánmiàn', meaning: 'phía trước', pos: 'Phương vị từ' },
      { hanzi: '后面', pinyin: 'hòumiàn', meaning: 'phía sau', pos: 'Phương vị từ' },
      { hanzi: '这儿', pinyin: 'zhèr', meaning: 'ở đây, chỗ này', pos: 'Đại từ' },
      { hanzi: '没有', pinyin: 'méiyǒu', meaning: 'không có', pos: 'Động từ' },
      { hanzi: '能', pinyin: 'néng', meaning: 'có thể (cho phép / điều kiện)', pos: 'Động từ năng nguyện' },
      { hanzi: '坐', pinyin: 'zuò', meaning: 'ngồi', pos: 'Động từ' },
    ],
    grammar: [
      {
        pattern: 'Vị trí + 有 / 没有 + Vật / Người',
        title: 'Câu có từ 有 chỉ sự tồn tại',
        explanation: 'Dùng để mô tả ở một vị trí nào đó có gì. Phủ định của "有" luôn là "没有" (không dùng 不有).',
        examples: [
          { zh: '桌子上有一个电脑和一本书。', pinyin: 'Zhuōzi shàng yǒu yí ge diànnǎo hé yì běn shū.', vi: 'Trên bàn có một máy tính và một quyển sách.' },
          { zh: '这儿没有人。', pinyin: 'Zhèr méiyǒu rén.', vi: 'Ở đây không có ai.' },
        ],
      },
      {
        pattern: 'Danh từ A + 和 + Danh từ B',
        title: 'Liên từ 和',
        explanation: '"和" dùng nối hai danh từ hoặc đại từ ngang hàng (không dùng nối hai mệnh đề dài).',
        examples: [
          { zh: '我和你去商店。', pinyin: 'Wǒ hé nǐ qù shāngdiàn.', vi: 'Tôi và bạn đi cửa hàng.' },
        ],
      },
      {
        pattern: '我能 + Động từ + 吗？ / 请 + Động từ',
        title: 'Xin phép với 能 & câu cầu khiến với 请',
        explanation: 'Dùng "能……吗？" để xin phép lịch sự. Dùng "请" đầu câu để mời hoặc đề nghị ai đó làm gì.',
        examples: [
          { zh: '我能坐这儿吗？', pinyin: 'Wǒ néng zuò zhèr ma?', vi: 'Tôi có thể ngồi đây không?' },
          { zh: '请坐！', pinyin: 'Qǐng zuò!', vi: 'Mời ngồi!' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở văn phòng', speaker: 'A', zh: '桌子上有什么？', pinyin: 'Zhuōzi shàng yǒu shénme?', vi: 'Trên bàn có gì vậy?' },
      { scene: 'Tình huống 1 · Ở văn phòng', speaker: 'B', zh: '桌子上有一个电脑和一本书。', pinyin: 'Zhuōzi shàng yǒu yí ge diànnǎo hé yì běn shū.', vi: 'Trên bàn có một máy tính và một quyển sách.' },
      { scene: 'Tình huống 2 · Ở phòng tập', speaker: 'A', zh: '前面那个人是谁？', pinyin: 'Qiánmiàn nàge rén shì shéi?', vi: 'Người phía trước kia là ai?' },
      { scene: 'Tình huống 2 · Ở phòng tập', speaker: 'B', zh: '他叫王方。我后面那个人是谢朋。', pinyin: 'Tā jiào Wáng Fāng. Wǒ hòumiàn nàge rén shì Xiè Péng.', vi: 'Anh ấy tên Vương Phương. Người sau tôi là Tạ Bằng.' },
      { scene: 'Tình huống 3 · Ở thư viện', speaker: 'A', zh: '这儿有人吗？我能坐这儿吗？', pinyin: 'Zhèr yǒu rén ma? Wǒ néng zuò zhèr ma?', vi: 'Chỗ này có ai ngồi không? Tôi ngồi đây được không?' },
      { scene: 'Tình huống 3 · Ở thư viện', speaker: 'B', zh: '没有人。请坐！', pinyin: 'Méiyǒu rén. Qǐng zuò!', vi: 'Không có ai đâu. Mời bạn ngồi!' },
    ],
    phonetics: [
      {
        title: 'Thanh nhẹ trong từ láy & hậu tố',
        explanation: 'Từ láy danh từ gia đình (bàba, māma) và các hậu tố -们, -子, -头 đều đọc thanh nhẹ.',
        examples: [
          { zh: '爸爸', pinyin: 'bàba', vi: 'bố' },
          { zh: '桌子', pinyin: 'zhuōzi', vi: 'cái bàn' },
          { zh: '我们', pinyin: 'wǒmen', vi: 'chúng tôi' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '上', pinyin: 'shàng', meaning: 'trên' },
        { char: '下', pinyin: 'xià', meaning: 'dưới' },
        { char: '本', pinyin: 'běn', meaning: 'quyển, gốc' },
        { char: '来', pinyin: 'lái', meaning: 'đến' },
      ],
      structureRule: {
        title: 'Kết cấu chữ Hán (5): Toàn bao vây (全包围)',
        desc: 'Khung ngoài bao kín bốn phía (luôn viết nét đóng đáy sau cùng theo quy tắc "先进入后关门").',
        examples: ['国', '回', '四'],
      },
      radicals: [
        {
          radical: '囗',
          name: 'Bộ vi',
          meaning: 'Vòng bao quanh, ranh giới',
          examples: [
            { zh: '国', pinyin: 'guó', vi: 'đất nước' },
            { zh: '四', pinyin: 'sì', vi: 'số 4' },
          ],
        },
        {
          radical: '木',
          name: 'Bộ mộc',
          meaning: 'Liên quan đến cây gỗ, đồ gỗ',
          examples: [
            { zh: '桌', pinyin: 'zhuō', vi: 'cái bàn' },
            { zh: '椅', pinyin: 'yǐ', vi: 'cái ghế' },
          ],
        },
      ],
    },
    cultureNote: {
      title: 'Họ tên của người Trung Quốc',
      titleZh: '中国人姓名的特点',
      content: 'Họ tên người Trung Quốc luôn đặt họ (姓) trước và tên (名) sau, ngắn gọn và thường giàu ý nghĩa tốt đẹp.',
      tips: [
        'Đa số họ chỉ có 1 chữ như 王 (Wáng), 李 (Lǐ), 张 (Zhāng), 刘 (Liú), 陈 (Chén). Một số ít họ kép 2 chữ như 欧阳 (Ōuyáng), 司马 (Sīmǎ).',
        'Trong công việc, thường gọi "Họ + Chức danh": 李老师 (cô/thầy Lý), 王经理 (giám đốc Vương).',
        'Giữa bạn bè hoặc đồng nghiệp thân thiết, hay gọi "小 + Họ" (người trẻ) hoặc "老 + Họ" (người lớn tuổi hơn): 小王, 老李.',
      ],
    },
    quiz: [
      { question: 'Phủ định đúng của "这儿有人" là:', options: ['这儿不有人', '这儿没有人', '这儿有没人', '这儿不是人'], answerIndex: 1, explanation: 'Phủ định của "有" luôn là "没有".' },
      { question: 'Lượng từ thích hợp cho "书" (sách) là:', options: ['个', '口', '本', '块'], answerIndex: 2, explanation: '一本书 = một quyển sách.' },
      { question: 'Muốn xin phép ngồi ở ghế trống, bạn hỏi:', options: ['我能坐这儿吗？', '你叫什么名字？', '多少钱？', '桌子上有什么？'], answerIndex: 0, explanation: '"能……吗？" dùng để xin phép lịch sự.' },
      { question: 'Bộ thủ "木" trong "桌" và "椅" cho thấy đặc điểm gì?', options: ['Liên quan đến đồ gỗ', 'Liên quan đến nước', 'Liên quan đến lời nói', 'Liên quan đến tiền'], answerIndex: 0, explanation: 'Bàn ghế truyền thống làm từ gỗ nên mang bộ mộc (木).' },
      { question: 'Người Trung Quốc thường gọi giáo viên họ 李 là:', options: ['老师李', '李老师', '小老师', '老李师'], answerIndex: 1, explanation: 'Họ luôn đứng trước chức danh: 李老师.' },
    ],
  },

  // ==================== BÀI 11 ====================
  {
    id: 'hsk1-u11',
    level: 1,
    unit: 11,
    title: 'Bây giờ là mấy giờ?',
    titleZh: '现在几点？',
    titlePinyin: 'Xiànzài jǐ diǎn?',
    description: 'Cách nói giờ giấc, trạng ngữ thời gian trong câu và cách dùng danh từ 前 (trước một mốc thời gian).',
    vocabulary: [
      { hanzi: '现在', pinyin: 'xiànzài', meaning: 'bây giờ', pos: 'Thời gian' },
      { hanzi: '点', pinyin: 'diǎn', meaning: 'giờ', pos: 'Lượng từ' },
      { hanzi: '分', pinyin: 'fēn', meaning: 'phút', pos: 'Lượng từ' },
      { hanzi: '中午', pinyin: 'zhōngwǔ', meaning: 'buổi trưa', pos: 'Thời gian' },
      { hanzi: '吃饭', pinyin: 'chī fàn', meaning: 'ăn cơm', pos: 'Động từ' },
      { hanzi: '时候', pinyin: 'shíhou', meaning: 'khi, lúc', pos: 'Danh từ' },
      { hanzi: '回', pinyin: 'huí', meaning: 'về, quay lại', pos: 'Động từ' },
      { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng tôi, chúng ta', pos: 'Đại từ' },
      { hanzi: '电影', pinyin: 'diànyǐng', meaning: 'phim điện ảnh', pos: 'Danh từ' },
      { hanzi: '住', pinyin: 'zhù', meaning: 'sống, ở', pos: 'Động từ' },
      { hanzi: '前', pinyin: 'qián', meaning: 'trước', pos: 'Danh từ thời gian' },
      { hanzi: '北京', pinyin: 'Běijīng', meaning: 'Bắc Kinh', pos: 'Địa danh' },
    ],
    grammar: [
      {
        pattern: 'Số giờ + 点 (+ Số phút + 分 / 半)',
        title: 'Cách diễn đạt giờ giấc',
        explanation: 'Dùng "点" cho giờ và "分" cho phút. Giờ chẵn nói "X点". 2 giờ đọc "两点" (không dùng 二点).',
        examples: [
          { zh: '现在十点十分。', pinyin: 'Xiànzài shí diǎn shí fēn.', vi: 'Bây giờ là 10 giờ 10 phút.' },
          { zh: '中午十二点吃饭。', pinyin: 'Zhōngwǔ shí’èr diǎn chī fàn.', vi: '12 giờ trưa ăn cơm.' },
        ],
      },
      {
        pattern: 'Thời gian + Chủ ngữ + Động từ / Chủ ngữ + Thời gian + Động từ',
        title: 'Từ chỉ thời gian làm trạng ngữ',
        explanation: 'Cụm từ chỉ thời gian đứng trước động từ chính (hoặc đầu câu).',
        examples: [
          { zh: '我下午五点回家。', pinyin: 'Wǒ xiàwǔ wǔ diǎn huí jiā.', vi: 'Tôi về nhà lúc 5 giờ chiều.' },
        ],
      },
      {
        pattern: 'Mốc thời gian + 前',
        title: 'Danh từ 前 (trước khi / trước một thời điểm)',
        explanation: 'Đặt "前" ngay sau mốc thời gian để nói "trước ...".',
        examples: [
          { zh: '星期五前我回北京。', pinyin: 'Xīngqīwǔ qián wǒ huí Běijīng.', vi: 'Trước thứ Sáu tôi về Bắc Kinh.' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở thư viện', speaker: 'A', zh: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ mấy giờ rồi?' },
      { scene: 'Tình huống 1 · Ở thư viện', speaker: 'B', zh: '现在十点十分。', pinyin: 'Xiànzài shí diǎn shí fēn.', vi: 'Bây giờ là 10 giờ 10 phút.' },
      { scene: 'Tình huống 2 · Hỏi lịch trong ngày', speaker: 'A', zh: '我们中午几点吃饭？', pinyin: 'Wǒmen zhōngwǔ jǐ diǎn chī fàn?', vi: 'Trưa nay chúng ta mấy giờ ăn cơm?' },
      { scene: 'Tình huống 2 · Hỏi lịch trong ngày', speaker: 'B', zh: '十二点。', pinyin: 'Shí’èr diǎn.', vi: '12 giờ.' },
      { scene: 'Tình huống 2 · Hỏi lịch trong ngày', speaker: 'A', zh: '爸爸什么时候回家？', pinyin: 'Bàba shénme shíhou huí jiā?', vi: 'Khi nào bố về nhà?' },
      { scene: 'Tình huống 2 · Hỏi lịch trong ngày', speaker: 'B', zh: '下午五点。', pinyin: 'Xiàwǔ wǔ diǎn.', vi: '5 giờ chiều.' },
      { scene: 'Tình huống 3 · Trước cửa rạp phim', speaker: 'A', zh: '我们什么时候去看电影？', pinyin: 'Wǒmen shénme shíhou qù kàn diànyǐng?', vi: 'Khi nào chúng ta đi xem phim?' },
      { scene: 'Tình huống 3 · Trước cửa rạp phim', speaker: 'B', zh: '六点三十分。我在北京住三天，星期五前回家。', pinyin: 'Liù diǎn sānshí fēn. Wǒ zài Běijīng zhù sān tiān, xīngqīwǔ qián huí jiā.', vi: '6 giờ 30. Tôi ở Bắc Kinh 3 ngày, về nhà trước thứ Sáu.' },
    ],
    phonetics: [
      {
        title: 'Chức năng phân biệt nghĩa của thanh nhẹ',
        explanation: 'Cùng viết chữ Hán giống nhau nhưng âm tiết sau đọc thanh nhẹ hay giữ thanh gốc sẽ tạo nghĩa khác nhau.',
        examples: [
          { zh: '东西 (đồ vật)', pinyin: 'dōngxi', vi: 'đồ đạc (thanh nhẹ)' },
          { zh: '东西 (đông tây)', pinyin: 'dōngxī', vi: 'phương đông và tây' },
          { zh: '时候', pinyin: 'shíhou', vi: 'lúc, khi (thanh nhẹ)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '午', pinyin: 'wǔ', meaning: 'buổi trưa' },
        { char: '电', pinyin: 'diàn', meaning: 'điện' },
      ],
      radicals: [
        {
          radical: '阝',
          name: 'Bộ phụ / ấp',
          meaning: 'Đứng trái chỉ gò đất/công trình; đứng phải chỉ thành phố/nơi chốn',
          examples: [
            { zh: '院', pinyin: 'yuàn', vi: 'bệnh viện, sân' },
            { zh: '那', pinyin: 'nà', vi: 'kia, đó' },
          ],
        },
        {
          radical: '亻',
          name: 'Bộ nhân đứng',
          meaning: 'Liên quan đến con người, hành động của người',
          examples: [
            { zh: '你', pinyin: 'nǐ', vi: 'bạn' },
            { zh: '住', pinyin: 'zhù', vi: 'sống, ở' },
          ],
        },
      ],
    },
    quiz: [
      { question: 'Cách nói "9 giờ 25 phút" đúng là:', options: ['九分二十五点', '九点二十五分', '二十五分九点', '点九二十五分'], answerIndex: 1, explanation: 'Luôn nói giờ (点) trước rồi mới đến phút (分).' },
      { question: 'Câu hỏi "Khi nào bạn về nhà?" nói thế nào?', options: ['你什么时候回家？', '你回家几岁？', '你在哪儿回家？', '你回家怎么样？'], answerIndex: 0, explanation: '"什么时候" nghĩa là khi nào / lúc nào.' },
      { question: 'Vị trí đúng của từ chỉ thời gian trong câu:', options: ['我回家五点。', '我五点回家。', '回家我五点。', '五点回家我。'], answerIndex: 1, explanation: 'Trạng ngữ thời gian đứng trước động từ.' },
      { question: '"星期五前" có nghĩa là:', options: ['Sau thứ Sáu', 'Trước thứ Sáu', 'Vào thứ Sáu', 'Từ thứ Sáu'], answerIndex: 1, explanation: '"前" đặt sau mốc thời gian mang nghĩa "trước".' },
      { question: 'Từ "东西" đọc là dōngxi (thanh nhẹ) có nghĩa là:', options: ['Đông và Tây', 'Đồ vật, đồ đạc', 'Phía trước', 'Bây giờ'], answerIndex: 1, explanation: 'Đọc thanh nhẹ "dōngxi" nghĩa là đồ vật.' },
    ],
  },

  // ==================== BÀI 12 ====================
  {
    id: 'hsk1-u12',
    level: 1,
    unit: 12,
    title: 'Ngày mai thời tiết thế nào?',
    titleZh: '明天天气怎么样？',
    titlePinyin: 'Míngtiān tiānqì zěnmeyàng?',
    description: 'Cách hỏi và miêu tả thời tiết, câu vị ngữ chủ–vị, cấu trúc cảm thán 太……了 và nghĩa dự đoán của 会 (2).',
    vocabulary: [
      { hanzi: '天气', pinyin: 'tiānqì', meaning: 'thời tiết', pos: 'Danh từ' },
      { hanzi: '怎么样', pinyin: 'zěnmeyàng', meaning: 'như thế nào', pos: 'Đại từ' },
      { hanzi: '太', pinyin: 'tài', meaning: 'quá, lắm', pos: 'Phó từ' },
      { hanzi: '热', pinyin: 'rè', meaning: 'nóng', pos: 'Tính từ' },
      { hanzi: '冷', pinyin: 'lěng', meaning: 'lạnh', pos: 'Tính từ' },
      { hanzi: '下雨', pinyin: 'xià yǔ', meaning: 'trời mưa', pos: 'Động từ' },
      { hanzi: '小姐', pinyin: 'xiǎojiě', meaning: 'cô, tiểu thư', pos: 'Danh từ' },
      { hanzi: '来', pinyin: 'lái', meaning: 'đến, tới', pos: 'Động từ' },
      { hanzi: '身体', pinyin: 'shēntǐ', meaning: 'sức khỏe, cơ thể', pos: 'Danh từ' },
      { hanzi: '爱', pinyin: 'ài', meaning: 'yêu, thích', pos: 'Động từ' },
      { hanzi: '些', pinyin: 'xiē', meaning: 'một vài, một số', pos: 'Lượng từ' },
      { hanzi: '水果', pinyin: 'shuǐguǒ', meaning: 'trái cây, hoa quả', pos: 'Danh từ' },
      { hanzi: '水', pinyin: 'shuǐ', meaning: 'nước', pos: 'Danh từ' },
    ],
    grammar: [
      {
        pattern: 'Danh từ + 怎么样？',
        title: 'Đại từ nghi vấn 怎么样',
        explanation: 'Đặt cuối câu để hỏi tình trạng, chất lượng hoặc thời tiết ("thế nào?").',
        examples: [
          { zh: '昨天北京的天气怎么样？', pinyin: 'Zuótiān Běijīng de tiānqì zěnmeyàng?', vi: 'Thời tiết Bắc Kinh hôm qua thế nào?' },
        ],
      },
      {
        pattern: 'Chủ ngữ lớn + [Chủ ngữ nhỏ + Vị ngữ]',
        title: 'Câu có vị ngữ là kết cấu chủ–vị',
        explanation: 'Thường dùng miêu tả sức khỏe hoặc tính chất của một bộ phận thuộc chủ ngữ lớn.',
        examples: [
          { zh: '我身体不太好。', pinyin: 'Wǒ shēntǐ bú tài hǎo.', vi: 'Sức khỏe tôi không được tốt lắm.' },
        ],
      },
      {
        pattern: '太 + Tính từ + 了！ / 不太 + Tính từ',
        title: 'Phó từ mức độ 太',
        explanation: '"太……了" diễn tả cảm thán mức độ cao ("nóng quá rồi!"). Phủ định dùng "不太" (không ... lắm) và không thêm "了".',
        examples: [
          { zh: '今天太热了！', pinyin: 'Jīntiān tài rè le!', vi: 'Hôm nay nóng quá!' },
        ],
      },
      {
        pattern: 'Chủ ngữ + 会 / 不会 + Động từ (dự đoán)',
        title: 'Động từ năng nguyện 会 (2)',
        explanation: 'Dùng để dự đoán khả năng có thể xảy ra trong tương lai ("sẽ mưa", "sẽ đến").',
        examples: [
          { zh: '明天不会下雨。', pinyin: 'Míngtiān bú huì xià yǔ.', vi: 'Ngày mai trời sẽ không mưa đâu.' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Trên đường', speaker: 'A', zh: '昨天北京的天气怎么样？', pinyin: 'Zuótiān Běijīng de tiānqì zěnmeyàng?', vi: 'Thời tiết Bắc Kinh hôm qua thế nào?' },
      { scene: 'Tình huống 1 · Trên đường', speaker: 'B', zh: '太热了！今天不热也不冷。', pinyin: 'Tài rè le! Jīntiān bú rè yě bù lěng.', vi: 'Nóng quá trời! Hôm nay không nóng cũng không lạnh.' },
      { scene: 'Tình huống 2 · Ở phòng tập', speaker: 'A', zh: '明天会下雨吗？', pinyin: 'Míngtiān huì xià yǔ ma?', vi: 'Ngày mai có mưa không?' },
      { scene: 'Tình huống 2 · Ở phòng tập', speaker: 'B', zh: '明天不会下雨。王小姐明天会来吗？', pinyin: 'Míngtiān bú huì xià yǔ. Wáng xiǎojiě míngtiān huì lái ma?', vi: 'Ngày mai sẽ không mưa đâu. Cô Vương mai có tới không?' },
      { scene: 'Tình huống 3 · Ở bệnh viện', speaker: 'A', zh: '你身体怎么样？', pinyin: 'Nǐ shēntǐ zěnmeyàng?', vi: 'Sức khỏe bạn thế nào rồi?' },
      { scene: 'Tình huống 3 · Ở bệnh viện', speaker: 'B', zh: '我身体不太好。我爱吃些水果，多喝水。', pinyin: 'Wǒ shēntǐ bú tài hǎo. Wǒ ài chī xiē shuǐguǒ, duō hē shuǐ.', vi: 'Sức khỏe tôi chưa ổn lắm. Tôi thích ăn ít trái cây và uống nhiều nước.' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 3 âm tiết (1): mở đầu bằng thanh 1',
        explanation: 'Giữ chắc cao độ thanh 1 ở âm tiết đầu tiên rồi đọc nhịp nhàng hai âm tiết tiếp theo.',
        examples: [
          { zh: '星期天', pinyin: 'xīngqītiān', vi: '1 + 1 + 1 (Chủ nhật)' },
          { zh: '出租车', pinyin: 'chūzūchē', vi: '1 + 1 + 1 (xe taxi)' },
          { zh: '飞机场', pinyin: 'fēijīchǎng', vi: '1 + 1 + 3 (sân bay)' },
          { zh: '咖啡店', pinyin: 'kāfēidiàn', vi: '1 + 1 + 4 (quán cà phê)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '天', pinyin: 'tiān', meaning: 'trời, ngày' },
        { char: '气', pinyin: 'qì', meaning: 'khí, thời tiết' },
        { char: '雨', pinyin: 'yǔ', meaning: 'mưa' },
      ],
      radicals: [
        {
          radical: '女',
          name: 'Bộ nữ',
          meaning: 'Liên quan đến phụ nữ, phái nữ',
          examples: [
            { zh: '好', pinyin: 'hǎo', vi: 'tốt' },
            { zh: '姐', pinyin: 'jiě', vi: 'chị gái' },
          ],
        },
        {
          radical: '饣',
          name: 'Bộ thực',
          meaning: 'Liên quan đến thức ăn, bữa ăn',
          examples: [
            { zh: '饭', pinyin: 'fàn', vi: 'cơm' },
            { zh: '饮', pinyin: 'yǐn', vi: 'đồ uống' },
          ],
        },
      ],
    },
    quiz: [
      { question: 'Câu nào hỏi thời tiết ngày mai đúng nhất?', options: ['明天天气什么？', '明天天气怎么样？', '明天天气几？', '明天天气哪儿？'], answerIndex: 1, explanation: '"怎么样" dùng để hỏi tình trạng thời tiết.' },
      { question: 'Trong câu "明天不会下雨", từ "会" diễn tả ý nghĩa gì?', options: ['Kỹ năng học được', 'Dự đoán khả năng xảy ra', 'Xin phép', 'Sở hữu'], answerIndex: 1, explanation: 'Nghĩa (2) của "会" dùng để dự đoán sự việc sẽ xảy ra.' },
      { question: 'Câu cảm thán "Hôm nay lạnh quá rồi!" là:', options: ['今天不太冷。', '今天太冷了！', '今天很冷不。', '今天冷了太。'], answerIndex: 1, explanation: 'Cấu trúc cảm thán: 太 + Tính từ + 了！' },
      { question: 'Từ "水果" có nghĩa là gì?', options: ['Nước lọc', 'Trái cây', 'Thời tiết', 'Sức khỏe'], answerIndex: 1, explanation: '"水果" (shuǐguǒ) = trái cây, hoa quả.' },
      { question: 'Bộ thủ "饣" trong "饭" liên quan đến:', options: ['Cơm nước, thức ăn', 'Con người', 'Trời mưa', 'Đồ gỗ'], answerIndex: 0, explanation: 'Bộ thực (饣) liên quan đến việc ăn uống.' },
    ],
  },

  // ==================== BÀI 13 ====================
  {
    id: 'hsk1-u13',
    level: 1,
    unit: 13,
    title: 'Anh ấy đang học nấu món Trung Quốc.',
    titleZh: '他在学做中国菜呢。',
    titlePinyin: 'Tā zài xué zuò Zhōngguó cài ne.',
    description: 'Cách nói chuyện điện thoại, diễn tả hành động đang diễn ra với 在……呢, đọc số điện thoại và trợ từ 吧.',
    vocabulary: [
      { hanzi: '喂', pinyin: 'wèi', meaning: 'a-lô (nghe điện thoại)', pos: 'Thán từ' },
      { hanzi: '也', pinyin: 'yě', meaning: 'cũng', pos: 'Phó từ' },
      { hanzi: '学习', pinyin: 'xuéxí', meaning: 'học, học tập', pos: 'Động từ' },
      { hanzi: '上午', pinyin: 'shàngwǔ', meaning: 'buổi sáng', pos: 'Thời gian' },
      { hanzi: '睡觉', pinyin: 'shuìjiào', meaning: 'ngủ, đi ngủ', pos: 'Động từ' },
      { hanzi: '电视', pinyin: 'diànshì', meaning: 'tivi', pos: 'Danh từ' },
      { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích', pos: 'Động từ' },
      { hanzi: '给', pinyin: 'gěi', meaning: 'cho', pos: 'Giới từ' },
      { hanzi: '打电话', pinyin: 'dǎ diànhuà', meaning: 'gọi điện thoại', pos: 'Động từ' },
      { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, đi (trợ từ gợi ý)', pos: 'Trợ từ' },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 在 + Động từ + (Tân ngữ) + 呢',
        title: 'Cấu trúc 在……呢 (hành động đang diễn ra)',
        explanation: 'Dùng để diễn tả hành động đang xảy ra ngay tại thời điểm nói. Có thể dùng riêng "在" hoặc riêng "呢".',
        examples: [
          { zh: '他在学做中国菜呢。', pinyin: 'Tā zài xué zuò Zhōngguó cài ne.', vi: 'Anh ấy đang học nấu món Trung Quốc.' },
          { zh: '我在睡觉呢。', pinyin: 'Wǒ zài shuìjiào ne.', vi: 'Tôi đang ngủ đây.' },
        ],
      },
      {
        pattern: 'Cách đọc số điện thoại (1 đọc là yāo)',
        title: 'Đọc từng chữ số trong số điện thoại',
        explanation: 'Đọc từng số một; riêng chữ số "1" trong số điện thoại, số phòng thường đọc là "yāo" để khỏi nhầm với "7" (qī).',
        examples: [
          { zh: '82304155', pinyin: 'bā èr sān líng sì yāo wǔ wǔ', vi: 'Đọc số điện thoại từng chữ số' },
        ],
      },
      {
        pattern: 'Câu + 吧！',
        title: 'Trợ từ ngữ khí 吧',
        explanation: 'Đặt cuối câu để đưa ra lời đề nghị, rủ rê hoặc phỏng đoán nhẹ nhàng ("nhé", "đi", "chắc là").',
        examples: [
          { zh: '你给他打电话吧。', pinyin: 'Nǐ gěi tā dǎ diànhuà ba.', vi: 'Bạn gọi điện cho anh ấy nhé.' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Gọi điện thoại', speaker: 'A', zh: '喂，你在做什么呢？', pinyin: 'Wèi, nǐ zài zuò shénme ne?', vi: 'A-lô, bạn đang làm gì đấy?' },
      { scene: 'Tình huống 1 · Gọi điện thoại', speaker: 'B', zh: '我在看书呢。大卫也在学做中国菜呢。', pinyin: 'Wǒ zài kàn shū ne. Dàwèi yě zài xué zuò Zhōngguó cài ne.', vi: 'Tôi đang đọc sách. David cũng đang học nấu món Trung Quốc.' },
      { scene: 'Tình huống 2 · Ở quán cà phê', speaker: 'A', zh: '昨天上午你在做什么？', pinyin: 'Zuótiān shàngwǔ nǐ zài zuò shénme?', vi: 'Sáng hôm qua bạn làm gì thế?' },
      { scene: 'Tình huống 2 · Ở quán cà phê', speaker: 'B', zh: '我在睡觉呢。你喜欢看电视吗？', pinyin: 'Wǒ zài shuìjiào ne. Nǐ xǐhuan kàn diànshì ma?', vi: 'Tôi ngủ ấy mà. Bạn có thích xem tivi không?' },
      { scene: 'Tình huống 3 · Ở văn phòng', speaker: 'A', zh: '你给李老师打电话吧！', pinyin: 'Nǐ gěi Lǐ lǎoshī dǎ diànhuà ba!', vi: 'Bạn gọi điện cho cô Lý đi!' },
      { scene: 'Tình huống 3 · Ở văn phòng', speaker: 'B', zh: '好啊，她电话号码是多少？', pinyin: 'Hǎo a, tā diànhuà hàomǎ shì duōshao?', vi: 'Được đấy, số điện thoại cô ấy là bao nhiêu?' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 3 âm tiết (2): mở đầu bằng thanh 2',
        explanation: 'Luyện cụm 3 âm tiết bắt đầu bằng thanh 2 vút lên dứt khoát rồi nối âm mượt mà.',
        examples: [
          { zh: '图书馆', pinyin: 'túshūguǎn', vi: '2 + 1 + 3 (thư viện)' },
          { zh: '银行卡', pinyin: 'yínhángkǎ', vi: '2 + 2 + 3 (thẻ ngân hàng)' },
          { zh: '篮球场', pinyin: 'lánqiúchǎng', vi: '2 + 2 + 3 (sân bóng rổ)' },
          { zh: '明天见', pinyin: 'míngtiān jiàn', vi: '2 + 1 + 4 (mai gặp)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '日', pinyin: 'rì', meaning: 'mặt trời, ngày' },
        { char: '目', pinyin: 'mù', meaning: 'mắt' },
        { char: '习', pinyin: 'xí', meaning: 'học tập, luyện tập' },
      ],
      radicals: [
        {
          radical: '目',
          name: 'Bộ mục',
          meaning: 'Liên quan đến đôi mắt, nhìn ngắm',
          examples: [
            { zh: '看', pinyin: 'kàn', vi: 'xem, nhìn' },
            { zh: '睡', pinyin: 'shuì', vi: 'ngủ' },
          ],
        },
        {
          radical: '月',
          name: 'Bộ nguyệt',
          meaning: 'Liên quan đến thời gian, mặt trăng',
          examples: [
            { zh: '明', pinyin: 'míng', vi: 'ngày mai, sáng' },
            { zh: '期', pinyin: 'qī', vi: 'tuần, kỳ' },
          ],
        },
      ],
    },
    quiz: [
      { question: 'Câu nào diễn tả hành động ĐANG xảy ra?', options: ['我学习汉语。', '我在学习汉语呢。', '我会学习汉语。', '我想学习汉语。'], answerIndex: 1, explanation: 'Cấu trúc "在……呢" diễn tả hành động đang diễn ra.' },
      { question: 'Khi đọc số điện thoại, số "1" thường đọc là:', options: ['yī', 'yāo', 'yì', 'èr'], answerIndex: 1, explanation: 'Đọc "yāo" để phân biệt rõ với số 7 (qī).' },
      { question: 'Câu "你给妈妈打电话吧" dùng từ nào nối trước người nhận cuộc gọi?', options: ['在', '和', '给', '去'], answerIndex: 2, explanation: 'Cấu trúc cố định: 给 + ai đó + 打电话.' },
      { question: 'Từ "睡觉" có nghĩa là:', options: ['Xem tivi', 'Đi ngủ', 'Học tập', 'Nấu ăn'], answerIndex: 1, explanation: '"睡觉" (shuìjiào) = ngủ.' },
      { question: 'Bộ thủ "目" trong "看" và "睡" mang nghĩa gốc là:', options: ['Tay', 'Mắt', 'Tai', 'Miệng'], answerIndex: 1, explanation: 'Nhìn và ngủ đều liên quan đến mắt.' },
    ],
  },

  // ==================== BÀI 14 ====================
  {
    id: 'hsk1-u14',
    level: 1,
    unit: 14,
    title: 'Cô ấy đã mua nhiều quần áo.',
    titleZh: '她买了不少衣服。',
    titlePinyin: 'Tā mǎi le bùshǎo yīfu.',
    description: 'Cách dùng trợ từ 了 biểu thị hành động đã hoàn thành, danh từ 后 (sau), phó từ 都 và trợ từ ngữ khí 啊.',
    vocabulary: [
      { hanzi: '东西', pinyin: 'dōngxi', meaning: 'đồ vật, đồ đạc', pos: 'Danh từ' },
      { hanzi: '一点儿', pinyin: 'yìdiǎnr', meaning: 'một chút, một ít', pos: 'Số lượng' },
      { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'quả táo', pos: 'Danh từ' },
      { hanzi: '看见', pinyin: 'kànjiàn', meaning: 'nhìn thấy', pos: 'Động từ' },
      { hanzi: '先生', pinyin: 'xiānsheng', meaning: 'ông, ngài, anh', pos: 'Danh từ' },
      { hanzi: '开', pinyin: 'kāi', meaning: 'lái (xe), mở', pos: 'Động từ' },
      { hanzi: '车', pinyin: 'chē', meaning: 'xe', pos: 'Danh từ' },
      { hanzi: '回来', pinyin: 'huílai', meaning: 'quay về, trở lại', pos: 'Động từ' },
      { hanzi: '分钟', pinyin: 'fēnzhōng', meaning: 'phút (khoảng thời gian)', pos: 'Danh từ' },
      { hanzi: '后', pinyin: 'hòu', meaning: 'sau', pos: 'Danh từ thời gian' },
      { hanzi: '衣服', pinyin: 'yīfu', meaning: 'quần áo', pos: 'Danh từ' },
      { hanzi: '漂亮', pinyin: 'piàoliang', meaning: 'đẹp, xinh đẹp', pos: 'Tính từ' },
      { hanzi: '啊', pinyin: 'a', meaning: 'à, ơi, nhỉ (trợ từ cảm thán)', pos: 'Trợ từ' },
      { hanzi: '少', pinyin: 'shǎo', meaning: 'ít', pos: 'Tính từ' },
      { hanzi: '这些', pinyin: 'zhèxiē', meaning: 'những cái này', pos: 'Đại từ' },
      { hanzi: '都', pinyin: 'dōu', meaning: 'đều', pos: 'Phó từ' },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + Động từ + 了 + Tân ngữ',
        title: 'Trợ từ 了 biểu thị hoàn thành',
        explanation: 'Đặt ngay sau động từ để nói sự việc đã xảy ra hoặc đã hoàn thành ("đã mua táo", "đã mua quần áo"). Phủ định dùng "没 + Động từ" (bỏ 了).',
        examples: [
          { zh: '她买了不少衣服。', pinyin: 'Tā mǎi le bùshǎo yīfu.', vi: 'Cô ấy đã mua không ít quần áo.' },
          { zh: '我买了一点儿苹果。', pinyin: 'Wǒ mǎi le yìdiǎnr píngguǒ.', vi: 'Tôi đã mua một ít táo.' },
        ],
      },
      {
        pattern: 'Khoảng thời gian + 后',
        title: 'Danh từ 后 (sau bao lâu)',
        explanation: 'Đặt "后" sau khoảng thời gian (ví dụ: 四十分钟后 = sau 40 phút nữa).',
        examples: [
          { zh: '他四十分钟后回来。', pinyin: 'Tā sìshí fēnzhōng hòu huílai.', vi: 'Anh ấy 40 phút nữa sẽ về.' },
        ],
      },
      {
        pattern: 'Chủ ngữ (số nhiều) + 都 + Động từ / Tính từ',
        title: 'Phó từ 都 và trợ từ cảm thán 啊',
        explanation: '"都" (đều) luôn đứng trước động từ/tính từ. "啊" ở cuối câu làm giọng điệu tự nhiên, thân thiện hơn.',
        examples: [
          { zh: '这些衣服都很大。', pinyin: 'Zhèxiē yīfu dōu hěn dà.', vi: 'Những bộ quần áo này đều rất rộng.' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở ký túc xá', speaker: 'A', zh: '昨天上午你去哪儿了？', pinyin: 'Zuótiān shàngwǔ nǐ qù nǎr le?', vi: 'Sáng qua bạn đi đâu thế?' },
      { scene: 'Tình huống 1 · Ở ký túc xá', speaker: 'B', zh: '我去商店买东西了，买了一点儿苹果。', pinyin: 'Wǒ qù shāngdiàn mǎi dōngxi le, mǎi le yìdiǎnr píngguǒ.', vi: 'Tôi đi siêu thị mua đồ, mua một ít táo.' },
      { scene: 'Tình huống 2 · Ở công ty', speaker: 'A', zh: '你看见张先生了吗？', pinyin: 'Nǐ kànjiàn Zhāng xiānsheng le ma?', vi: 'Bạn có nhìn thấy anh Trương không?' },
      { scene: 'Tình huống 2 · Ở công ty', speaker: 'B', zh: '看见了，他开车出去了，四十分钟后回来。', pinyin: 'Kànjiàn le, tā kāichē chūqù le, sìshí fēnzhōng hòu huílai.', vi: 'Thấy rồi, anh ấy lái xe ra ngoài, 40 phút nữa về.' },
      { scene: 'Tình huống 3 · Ở cửa hàng', speaker: 'A', zh: '王方的衣服真漂亮啊！', pinyin: 'Wáng Fāng de yīfu zhēn piàoliang a!', vi: 'Quần áo của Vương Phương đẹp quá à!' },
      { scene: 'Tình huống 3 · Ở cửa hàng', speaker: 'B', zh: '是的，她买了不少衣服，这些都是她的。', pinyin: 'Shì de, tā mǎi le bùshǎo yīfu, zhèxiē dōu shì tā de.', vi: 'Đúng rồi, cô ấy mua không ít đồ, chỗ này đều là của cô ấy.' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 3 âm tiết (3): mở đầu bằng thanh 3',
        explanation: 'Luyện tổ hợp 3 âm tiết bắt đầu bằng thanh 3 (chú ý biến điệu nếu âm 2 cũng là thanh 3).',
        examples: [
          { zh: '打电话', pinyin: 'dǎ diànhuà', vi: '3 + 4 + 4 (gọi điện thoại)' },
          { zh: '写汉字', pinyin: 'xiě Hànzì', vi: '3 + 4 + 4 (viết chữ Hán)' },
          { zh: '买东西', pinyin: 'mǎi dōngxi', vi: '3 + 1 + nhẹ (mua đồ)' },
          { zh: '很漂亮', pinyin: 'hěn piàoliang', vi: '3 + 4 + nhẹ (rất đẹp)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '开', pinyin: 'kāi', meaning: 'mở, lái xe' },
        { char: '车', pinyin: 'chē', meaning: 'xe cộ' },
        { char: '回', pinyin: 'huí', meaning: 'về, quay lại' },
      ],
      radicals: [
        {
          radical: '月',
          name: 'Bộ nhục (thân thể)',
          meaning: 'Khi làm bộ thủ nhiều chữ chỉ bộ phận cơ thể người',
          examples: [
            { zh: '朋', pinyin: 'péng', vi: 'bạn bè' },
            { zh: '胖', pinyin: 'pàng', vi: 'mập, béo' },
          ],
        },
        {
          radical: '扌',
          name: 'Bộ tài gẩy',
          meaning: 'Liên quan đến động tác bàn tay',
          examples: [
            { zh: '打', pinyin: 'dǎ', vi: 'đánh, gọi (điện)' },
            { zh: '找', pinyin: 'zhǎo', vi: 'tìm kiếm' },
          ],
        },
      ],
    },
    quiz: [
      { question: 'Phủ định của câu "我买了苹果" là:', options: ['我不买了苹果', '我没买苹果', '我没买了苹果', '我买不苹果'], answerIndex: 1, explanation: 'Phủ định hành động quá khứ dùng "没 + động từ" và bỏ "了".' },
      { question: '"不少" trong "买了不少衣服" có nghĩa là:', options: ['Rất ít', 'Không ít, khá nhiều', 'Rất đắt', 'Không đẹp'], answerIndex: 1, explanation: '"不少" = không ít (nghĩa tích cực là khá nhiều).' },
      { question: 'Cụm "四十分钟后" nghĩa là:', options: ['Trước 40 phút', 'Sau 40 phút nữa', 'Khoảng 4 giờ', '40 giờ sau'], answerIndex: 1, explanation: 'Khoảng thời gian + 后 = sau khoảng thời gian đó.' },
      { question: 'Từ "都" đứng ở vị trí nào trong câu?', options: ['我买都了苹果', '这些衣服都很漂亮', '都这些衣服很漂亮', '这些衣服很漂亮都'], answerIndex: 1, explanation: 'Phó từ "都" luôn đứng trước động từ/tính từ.' },
      { question: 'Bộ thủ "扌" trong "打" và "找" gợi ý nghĩa:', options: ['Chân bước đi', 'Hành động của tay', 'Đồ vật bằng gỗ', 'Lời nói'], answerIndex: 1, explanation: 'Bộ tài gẩy (扌) liên quan đến động tác bàn tay.' },
    ],
  },

  // ==================== BÀI 15 ====================
  {
    id: 'hsk1-u15',
    level: 1,
    unit: 15,
    title: 'Tôi đi máy bay đến đây.',
    titleZh: '我是坐飞机来的。',
    titlePinyin: 'Wǒ shì zuò fēijī lái de.',
    description: 'Cấu trúc nhấn mạnh 是……的 cho sự việc đã xảy ra, diễn đạt ngày tháng đầy đủ và góc văn hóa phương tiện liên lạc tại Trung Quốc.',
    vocabulary: [
      { hanzi: '认识', pinyin: 'rènshi', meaning: 'quen biết', pos: 'Động từ' },
      { hanzi: '年', pinyin: 'nián', meaning: 'năm', pos: 'Danh từ' },
      { hanzi: '大学', pinyin: 'dàxué', meaning: 'trường đại học', pos: 'Danh từ' },
      { hanzi: '饭店', pinyin: 'fàndiàn', meaning: 'nhà hàng, khách sạn', pos: 'Danh từ' },
      { hanzi: '出租车', pinyin: 'chūzūchē', meaning: 'xe taxi', pos: 'Danh từ' },
      { hanzi: '一起', pinyin: 'yìqǐ', meaning: 'cùng nhau', pos: 'Phó từ' },
      { hanzi: '高兴', pinyin: 'gāoxìng', meaning: 'vui vẻ, mừng', pos: 'Tính từ' },
      { hanzi: '听', pinyin: 'tīng', meaning: 'nghe', pos: 'Động từ' },
      { hanzi: '飞机', pinyin: 'fēijī', meaning: 'máy bay', pos: 'Danh từ' },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 是 + [Thời gian / Địa điểm / Phương thức] + Động từ + 的',
        title: 'Cấu trúc nhấn mạnh 是……的',
        explanation: 'Dùng cho sự việc ĐÃ xảy ra, nhằm nhấn mạnh chi tiết "lúc nào", "ở đâu" hoặc "bằng cách nào".',
        examples: [
          { zh: '我是坐飞机来的。', pinyin: 'Wǒ shì zuò fēijī lái de.', vi: 'Tôi đi máy bay đến đây.' },
          { zh: '我们是2023年认识的。', pinyin: 'Wǒmen shì èr líng èr sān nián rènshi de.', vi: 'Chúng tôi quen nhau vào năm 2023.' },
          { zh: '她是在大学认识他的。', pinyin: 'Tā shì zài dàxué rènshi tā de.', vi: 'Cô ấy quen anh ấy ở trường đại học.' },
        ],
      },
      {
        pattern: 'XXXX年 + X月 + X日/号 + 星期X',
        title: 'Diễn đạt ngày tháng đầy đủ (2)',
        explanation: 'Khi đọc năm, đọc từng chữ số riêng lẻ (2025年 = èr líng èr wǔ nián). Sau đó lần lượt đến tháng, ngày, thứ.',
        examples: [
          { zh: '2025年9月1日星期一。', pinyin: 'Èr líng èr wǔ nián jiǔ yuè yī rì xīngqīyī.', vi: 'Thứ Hai, ngày 1 tháng 9 năm 2025.' },
        ],
      },
    ],
    dialogue: [
      { scene: 'Tình huống 1 · Ở bàn ăn', speaker: 'A', zh: '你和李小姐是什么时候认识的？', pinyin: 'Nǐ hé Lǐ xiǎojiě shì shénme shíhou rènshi de?', vi: 'Bạn và cô Lý quen nhau khi nào thế?' },
      { scene: 'Tình huống 1 · Ở bàn ăn', speaker: 'B', zh: '我们是2022年九月认识的，在大学认识的。', pinyin: 'Wǒmen shì èr líng èr èr nián jiǔ yuè rènshi de, zài dàxué rènshi de.', vi: 'Chúng tôi quen nhau tháng 9 năm 2022, ở trường đại học.' },
      { scene: 'Tình huống 2 · Ở khách sạn', speaker: 'A', zh: '你们是怎么来饭店的？', pinyin: 'Nǐmen shì zěnme lái fàndiàn de?', vi: 'Các bạn đến khách sạn bằng cách nào vậy?' },
      { scene: 'Tình huống 2 · Ở khách sạn', speaker: 'B', zh: '我们是坐出租车来的。我是坐飞机来北京的。', pinyin: 'Wǒmen shì zuò chūzūchē lái de. Wǒ shì zuò fēijī lái Běijīng de.', vi: 'Chúng tôi đi taxi tới. Còn tôi đi máy bay đến Bắc Kinh.' },
      { scene: 'Tình huống 3 · Ở văn phòng', speaker: 'A', zh: '很高兴认识你！我们一起去吃饭吧。', pinyin: 'Hěn gāoxìng rènshi nǐ! Wǒmen yìqǐ qù chī fàn ba.', vi: 'Rất vui được quen bạn! Chúng ta cùng đi ăn cơm nhé.' },
      { scene: 'Tình huống 3 · Ở văn phòng', speaker: 'B', zh: '好啊！我也很高兴认识你。', pinyin: 'Hǎo a! Wǒ yě hěn gāoxìng rènshi nǐ.', vi: 'Được lắm! Tôi cũng rất vui được quen bạn.' },
    ],
    phonetics: [
      {
        title: 'Phối hợp thanh điệu từ 3 âm tiết (4): mở đầu bằng thanh 4',
        explanation: 'Hoàn thiện bảng ghép 3 âm tiết bằng các từ phổ biến mở đầu bằng thanh 4.',
        examples: [
          { zh: '电视机', pinyin: 'diànshìjī', vi: '4 + 4 + 1 (máy tivi)' },
          { zh: '坐飞机', pinyin: 'zuò fēijī', vi: '4 + 1 + 1 (đi máy bay)' },
          { zh: '看电影', pinyin: 'kàn diànyǐng', vi: '4 + 4 + 3 (xem phim)' },
          { zh: '下个月', pinyin: 'xià ge yuè', vi: '4 + nhẹ + 4 (tháng sau)' },
        ],
      },
    ],
    hanziNotes: {
      singleChars: [
        { char: '年', pinyin: 'nián', meaning: 'năm' },
        { char: '出', pinyin: 'chū', meaning: 'ra ngoài' },
        { char: '飞', pinyin: 'fēi', meaning: 'bay' },
      ],
      radicals: [
        {
          radical: '艹',
          name: 'Bộ thảo đầu',
          meaning: 'Liên quan đến cây cỏ, rau quả, trà',
          examples: [
            { zh: '茶', pinyin: 'chá', vi: 'trà' },
            { zh: '菜', pinyin: 'cài', vi: 'rau, món ăn' },
          ],
        },
        {
          radical: '宀',
          name: 'Bộ miên',
          meaning: 'Liên quan đến mái nhà, chỗ ở',
          examples: [
            { zh: '家', pinyin: 'jiā', vi: 'nhà' },
            { zh: '字', pinyin: 'zì', vi: 'chữ viết' },
          ],
        },
      ],
    },
    cultureNote: {
      title: 'Các phương tiện liên lạc thường dùng của người Trung Quốc',
      titleZh: '中国人经常使用的通信工具',
      content: 'Bên cạnh gọi điện và nhắn tin truyền thống, hầu hết người dân Trung Quốc dùng ứng dụng siêu tích hợp cho giao tiếp và thanh toán hằng ngày.',
      tips: [
        'WeChat (微信 · Wēixìn) là ứng dụng phổ biến nhất để nhắn tin, gửi tin nhắn thoại, gọi video và kết bạn bằng mã QR.',
        'Số điện thoại di động tại Trung Quốc gồm 11 chữ số, bắt đầu bằng số 1 (khi đọc thường phát âm là "yāo").',
        'Khi mở đầu cuộc gọi, người Trung Quốc luôn nói "喂" (wèi) trước khi hỏi thăm hoặc nêu mục đích.',
      ],
    },
    quiz: [
      { question: 'Câu nào nhấn mạnh đúng phương tiện đã đi đến Bắc Kinh?', options: ['我坐飞机是来的。', '我是坐飞机来的。', '我是来坐飞机的。', '是坐飞机我来的。'], answerIndex: 1, explanation: 'Cấu trúc "是 + phương thức + động từ + 的".' },
      { question: 'Năm "2024" đọc đúng trong tiếng Trung là:', options: ['两千零二十四', '二零二四年', '二十二四年', '二千二四'], answerIndex: 1, explanation: 'Năm luôn đọc từng chữ số riêng lẻ: èr líng èr sì nián.' },
      { question: 'Từ "出租车" nghĩa là:', options: ['Máy bay', 'Xe taxi', 'Tàu hỏa', 'Xe đạp'], answerIndex: 1, explanation: '"出租车" (chūzūchē) = xe taxi.' },
      { question: 'Bộ thủ "艹" trong "茶" và "菜" gợi ý:', options: ['Thảo mộc, thực vật', 'Mái nhà', 'Động vật', 'Kim loại'], answerIndex: 0, explanation: 'Bộ thảo đầu (艹) thường gặp trong tên rau, quả, cây cỏ.' },
      { question: 'Ứng dụng nhắn tin & gọi điện phổ biến nhất tại Trung Quốc là:', options: ['微信 (WeChat)', 'Telegram', 'Viber', 'Skype'], answerIndex: 0, explanation: 'WeChat (微信) là công cụ liên lạc hằng ngày số 1 tại Trung Quốc.' },
    ],
  },
];
