export interface PinyinSymbol {
  symbol: string;
  sample: string; // Real Chinese character for accurate TTS playback
  samplePinyin: string;
  tip: string;
  group: string;
}

export const INITIALS: PinyinSymbol[] = [
  // Âm hai môi & môi răng
  { symbol: 'b', sample: '八', samplePinyin: 'bā', tip: 'Gần giống "p" tiếng Việt nhưng không bật hơi, khép môi rồi mở nhẹ.', group: 'Môi & Môi răng' },
  { symbol: 'p', sample: '怕', samplePinyin: 'pà', tip: 'Bật hơi mạnh từ hai môi (đặt tờ giấy trước miệng sẽ bay).', group: 'Môi & Môi răng' },
  { symbol: 'm', sample: '妈', samplePinyin: 'mā', tip: 'Giống "m" trong tiếng Việt.', group: 'Môi & Môi răng' },
  { symbol: 'f', sample: '发', samplePinyin: 'fā', tip: 'Giống "ph" tiếng Việt, răng trên chạm nhẹ môi dưới.', group: 'Môi & Môi răng' },

  // Âm đầu lưỡi giữa
  { symbol: 'd', sample: '大', samplePinyin: 'dà', tip: 'Gần giống "t" tiếng Việt, không bật hơi.', group: 'Đầu lưỡi giữa' },
  { symbol: 't', sample: '他', samplePinyin: 'tā', tip: 'Giống "th" tiếng Việt nhưng bật hơi rõ hơn.', group: 'Đầu lưỡi giữa' },
  { symbol: 'n', sample: '你', samplePinyin: 'nǐ', tip: 'Giống "n" tiếng Việt.', group: 'Đầu lưỡi giữa' },
  { symbol: 'l', sample: '来', samplePinyin: 'lái', tip: 'Giống "l" tiếng Việt.', group: 'Đầu lưỡi giữa' },

  // Âm cuống lưỡi
  { symbol: 'g', sample: '哥', samplePinyin: 'gē', tip: 'Giống "c/k" tiếng Việt, không bật hơi.', group: 'Cuống lưỡi' },
  { symbol: 'k', sample: '卡', samplePinyin: 'kǎ', tip: 'Giống "kh" nhẹ nhưng bật hơi mạnh từ cuống họng.', group: 'Cuống lưỡi' },
  { symbol: 'h', sample: '喝', samplePinyin: 'hē', tip: 'Lai giữa "h" và "kh" tiếng Việt, xát nhẹ ở cổ họng.', group: 'Cuống lưỡi' },

  // Âm mặt lưỡi
  { symbol: 'j', sample: '家', samplePinyin: 'jiā', tip: 'Gần giống "ch" tiếng Việt, đầu lưỡi hạ xuống sau răng dưới, không bật hơi.', group: 'Mặt lưỡi' },
  { symbol: 'q', sample: '七', samplePinyin: 'qī', tip: 'Cùng vị trí với "j" nhưng bật hơi mạnh, môi hơi dẹt.', group: 'Mặt lưỡi' },
  { symbol: 'x', sample: '西', samplePinyin: 'xī', tip: 'Gần giống "x" tiếng Việt, đẩy hơi qua mặt lưỡi, khóe miệng dẹt.', group: 'Mặt lưỡi' },

  // Âm đầu lưỡi sau (uốn lưỡi)
  { symbol: 'zh', sample: '知', samplePinyin: 'zhī', tip: 'Uốn đầu lưỡi lên vòm miệng, gần giống "tr" miền Nam, không bật hơi.', group: 'Đầu lưỡi sau (uốn lưỡi)' },
  { symbol: 'ch', sample: '吃', samplePinyin: 'chī', tip: 'Cùng vị trí với "zh" nhưng bật hơi mạnh.', group: 'Đầu lưỡi sau (uốn lưỡi)' },
  { symbol: 'sh', sample: '是', samplePinyin: 'shì', tip: 'Uốn lưỡi, gần giống "s" nặng tiếng Việt, xát rõ.', group: 'Đầu lưỡi sau (uốn lưỡi)' },
  { symbol: 'r', sample: '日', samplePinyin: 'rì', tip: 'Uốn lưỡi giống "sh" nhưng rung nhẹ dây thanh, không rung như "r" Việt.', group: 'Đầu lưỡi sau (uốn lưỡi)' },

  // Âm đầu lưỡi trước
  { symbol: 'z', sample: '字', samplePinyin: 'zì', tip: 'Đầu lưỡi thẳng sau răng cửa, gần giống "tx/ch" nhẹ, không bật hơi.', group: 'Đầu lưỡi trước' },
  { symbol: 'c', sample: '词', samplePinyin: 'cí', tip: 'Cùng vị trí với "z" nhưng bật hơi mạnh (gần như "ts" + bật hơi).', group: 'Đầu lưỡi trước' },
  { symbol: 's', sample: '四', samplePinyin: 'sì', tip: 'Giống "x" nhẹ tiếng Việt, đầu lưỡi thẳng không uốn.', group: 'Đầu lưỡi trước' },
];

export const FINALS: PinyinSymbol[] = [
  // Vận mẫu đơn
  { symbol: 'a', sample: '啊', samplePinyin: 'ā', tip: 'Há miệng rộng, giống "a" tiếng Việt.', group: 'Vận mẫu đơn' },
  { symbol: 'o', sample: '哦', samplePinyin: 'ō', tip: 'Tròn môi, lai giữa "o" và "ô" tiếng Việt.', group: 'Vận mẫu đơn' },
  { symbol: 'e', sample: '鹅', samplePinyin: 'é', tip: 'Gần giống "ơ" tiếng Việt, hơi kéo về sau cuống họng.', group: 'Vận mẫu đơn' },
  { symbol: 'i', sample: '一', samplePinyin: 'yī', tip: 'Giống "i" tiếng Việt; sau z/c/s/zh/ch/sh/r đọc thành âm "ư" ngắn.', group: 'Vận mẫu đơn' },
  { symbol: 'u', sample: '五', samplePinyin: 'wǔ', tip: 'Tròn môi cao, giống "u" tiếng Việt.', group: 'Vận mẫu đơn' },
  { symbol: 'ü', sample: '鱼', samplePinyin: 'yú', tip: 'Phát âm "i" nhưng giữ môi tròn như đang huýt sáo ("uy" tròn môi).', group: 'Vận mẫu đơn' },

  // Vận mẫu kép
  { symbol: 'ai', sample: '爱', samplePinyin: 'ài', tip: 'Đọc gần giống "ai" tiếng Việt.', group: 'Vận mẫu kép' },
  { symbol: 'ei', sample: '杯', samplePinyin: 'bēi', tip: 'Đọc gần giống "ây" tiếng Việt.', group: 'Vận mẫu kép' },
  { symbol: 'ao', sample: '好', samplePinyin: 'hǎo', tip: 'Đọc gần giống "ao" nhưng kết thúc tròn môi kiểu "âu".', group: 'Vận mẫu kép' },
  { symbol: 'ou', sample: '口', samplePinyin: 'kǒu', tip: 'Đọc gần giống "âu" nhưng mở đầu bằng âm "ô".', group: 'Vận mẫu kép' },
  { symbol: 'ia', sample: '家', samplePinyin: 'jiā', tip: 'Lướt nhanh "i" sang "a" ("i-a").', group: 'Vận mẫu kép' },
  { symbol: 'ie', sample: '姐', samplePinyin: 'jiě', tip: 'Đọc gần giống "iê" tiếng Việt.', group: 'Vận mẫu kép' },
  { symbol: 'ua', sample: '花', samplePinyin: 'huā', tip: 'Lướt nhanh "u" sang "a" ("oa").', group: 'Vận mẫu kép' },
  { symbol: 'uo', sample: '多', samplePinyin: 'duō', tip: 'Lướt nhanh "u" sang "ô" ("uô").', group: 'Vận mẫu kép' },
  { symbol: 'üe', sample: '月', samplePinyin: 'yuè', tip: 'Tròn môi "ü" rồi lướt sang "ê".', group: 'Vận mẫu kép' },
  { symbol: 'iao', sample: '小', samplePinyin: 'xiǎo', tip: 'Lướt nhanh "i" sang "ao" ("i-ao").', group: 'Vận mẫu kép' },
  { symbol: 'iu', sample: '六', samplePinyin: 'liù', tip: 'Viết tắt của "iou", đọc gần giống "i-âu".', group: 'Vận mẫu kép' },
  { symbol: 'uai', sample: '快', samplePinyin: 'kuài', tip: 'Đọc gần giống "oai" tiếng Việt.', group: 'Vận mẫu kép' },
  { symbol: 'ui', sample: '水', samplePinyin: 'shuǐ', tip: 'Viết tắt của "uei", đọc gần giống "uây".', group: 'Vận mẫu kép' },
  { symbol: 'er', sample: '二', samplePinyin: 'èr', tip: 'Đọc "ơ" rồi uốn đầu lưỡi lên ngay.', group: 'Vận mẫu kép' },

  // Vận mẫu mũi trước (-n)
  { symbol: 'an', sample: '安', samplePinyin: 'ān', tip: 'Đọc gần giống "an" tiếng Việt.', group: 'Vận mẫu mũi trước (-n)' },
  { symbol: 'en', sample: '恩', samplePinyin: 'ēn', tip: 'Đọc gần giống "ân" tiếng Việt.', group: 'Vận mẫu mũi trước (-n)' },
  { symbol: 'in', sample: '心', samplePinyin: 'xīn', tip: 'Đọc gần giống "in" tiếng Việt.', group: 'Vận mẫu mũi trước (-n)' },
  { symbol: 'un', sample: '春', samplePinyin: 'chūn', tip: 'Viết tắt của "uen", đọc gần giống "uân".', group: 'Vận mẫu mũi trước (-n)' },
  { symbol: 'ün', sample: '云', samplePinyin: 'yún', tip: 'Giữ môi tròn "ü" rồi đóng lưỡi bằng âm "-n".', group: 'Vận mẫu mũi trước (-n)' },
  { symbol: 'ian', sample: '天', samplePinyin: 'tiān', tip: 'Đọc gần giống "iên" tiếng Việt (không phải "i-an").', group: 'Vận mẫu mũi trước (-n)' },
  { symbol: 'uan', sample: '欢', samplePinyin: 'huān', tip: 'Đọc gần giống "oan" tiếng Việt.', group: 'Vận mẫu mũi trước (-n)' },
  { symbol: 'üan', sample: '全', samplePinyin: 'quán', tip: 'Đọc tròn môi "ü" rồi lướt sang "ên" ("uyên").', group: 'Vận mẫu mũi trước (-n)' },

  // Vận mẫu mũi sau (-ng)
  { symbol: 'ang', sample: '忙', samplePinyin: 'máng', tip: 'Mở miệng sâu, kết thúc bằng âm mũi "-ng" ("ang" vang).', group: 'Vận mẫu mũi sau (-ng)' },
  { symbol: 'eng', sample: '风', samplePinyin: 'fēng', tip: 'Đọc gần giống "âng" nhưng vang ở cuống họng.', group: 'Vận mẫu mũi sau (-ng)' },
  { symbol: 'ing', sample: '听', samplePinyin: 'tīng', tip: 'Đọc gần giống "ing/inh" tiếng Việt, ng ở sau.', group: 'Vận mẫu mũi sau (-ng)' },
  { symbol: 'ong', sample: '东', samplePinyin: 'dōng', tip: 'Đọc gần giống "ung" tiếng Việt.', group: 'Vận mẫu mũi sau (-ng)' },
  { symbol: 'iang', sample: '想', samplePinyin: 'xiǎng', tip: 'Lướt nhanh "i" sang "ang" vang.', group: 'Vận mẫu mũi sau (-ng)' },
  { symbol: 'uang', sample: '黄', samplePinyin: 'huáng', tip: 'Lướt nhanh "u" sang "ang" vang.', group: 'Vận mẫu mũi sau (-ng)' },
  { symbol: 'iong', sample: '用', samplePinyin: 'yòng', tip: 'Đọc lướt "i" sang "ung" ("i-ung").', group: 'Vận mẫu mũi sau (-ng)' },
];

export interface ToneInfo {
  tone: 1 | 2 | 3 | 4 | 5;
  name: string;
  mark: string;
  contour: string; // Chao scale e.g. 55
  description: string;
  exampleZh: string;
  examplePinyin: string;
  exampleVi: string;
  svgPath: string;
  color: string;
}

export const TONES: ToneInfo[] = [
  {
    tone: 1,
    name: 'Thanh 1 (Âm bình)',
    mark: 'ā',
    contour: '5 → 5',
    description: 'Cao, đều và phẳng — giống tiếng ngân nhẹ ở nốt cao.',
    exampleZh: '妈',
    examplePinyin: 'mā',
    exampleVi: 'mẹ',
    svgPath: 'M 20 22 L 100 22',
    color: '#C83E2B',
  },
  {
    tone: 2,
    name: 'Thanh 2 (Dương bình)',
    mark: 'á',
    contour: '3 → 5',
    description: 'Lên cao dần từ giữa — gần giống dấu sắc nhưng dứt khoát và cao hơn.',
    exampleZh: '麻',
    examplePinyin: 'má',
    exampleVi: 'cây gai / tê',
    svgPath: 'M 20 56 L 100 22',
    color: '#2A7F62',
  },
  {
    tone: 3,
    name: 'Thanh 3 (Thượng thanh)',
    mark: 'ǎ',
    contour: '2 → 1 → 4',
    description: 'Đi xuống trầm rồi hơi nâng lên — gần giống dấu hỏi kéo dài và sâu hơn.',
    exampleZh: '马',
    examplePinyin: 'mǎ',
    exampleVi: 'con ngựa',
    svgPath: 'M 20 66 Q 55 96 100 38',
    color: '#C88A2B',
  },
  {
    tone: 4,
    name: 'Thanh 4 (Khứ thanh)',
    mark: 'à',
    contour: '5 → 1',
    description: 'Rơi nhanh, mạnh và dứt khoát từ đỉnh xuống đáy.',
    exampleZh: '骂',
    examplePinyin: 'mà',
    exampleVi: 'mắng',
    svgPath: 'M 20 22 L 100 88',
    color: '#3B5B8A',
  },
  {
    tone: 5,
    name: 'Thanh nhẹ (Khinh thanh)',
    mark: 'a',
    contour: 'nhẹ & ngắn',
    description: 'Không có dấu thanh, đọc ngắn, nhẹ và lướt theo âm tiết đứng trước.',
    exampleZh: '吗',
    examplePinyin: 'ma',
    exampleVi: 'không? (nghi vấn)',
    svgPath: 'M 48 56 L 68 56',
    color: '#8B8477',
  },
];

export interface ToneDrillItem {
  id: string;
  zh: string;
  pinyin: string;
  vi: string;
  tone: 1 | 2 | 3 | 4;
  group: string;
}

export const TONE_DRILLS: ToneDrillItem[] = [
  { id: 'td1', zh: '妈', pinyin: 'mā', vi: 'mẹ', tone: 1, group: 'ma' },
  { id: 'td2', zh: '麻', pinyin: 'má', vi: 'tê / cây gai', tone: 2, group: 'ma' },
  { id: 'td3', zh: '马', pinyin: 'mǎ', vi: 'con ngựa', tone: 3, group: 'ma' },
  { id: 'td4', zh: '骂', pinyin: 'mà', vi: 'mắng', tone: 4, group: 'ma' },

  { id: 'td5', zh: '八', pinyin: 'bā', vi: 'số 8', tone: 1, group: 'ba' },
  { id: 'td6', zh: '拔', pinyin: 'bá', vi: 'nhổ lên', tone: 2, group: 'ba' },
  { id: 'td7', zh: '把', pinyin: 'bǎ', vi: 'cầm / nắm', tone: 3, group: 'ba' },
  { id: 'td8', zh: '爸', pinyin: 'bà', vi: 'bố', tone: 4, group: 'ba' },

  { id: 'td9', zh: '一', pinyin: 'yī', vi: 'số 1', tone: 1, group: 'yi' },
  { id: 'td10', zh: '姨', pinyin: 'yí', vi: 'dì', tone: 2, group: 'yi' },
  { id: 'td11', zh: '椅', pinyin: 'yǐ', vi: 'ghế', tone: 3, group: 'yi' },
  { id: 'td12', zh: '意', pinyin: 'yì', vi: 'ý nghĩa', tone: 4, group: 'yi' },

  { id: 'td13', zh: '诗', pinyin: 'shī', vi: 'bài thơ', tone: 1, group: 'shi' },
  { id: 'td14', zh: '十', pinyin: 'shí', vi: 'số 10', tone: 2, group: 'shi' },
  { id: 'td15', zh: '史', pinyin: 'shǐ', vi: 'lịch sử', tone: 3, group: 'shi' },
  { id: 'td16', zh: '是', pinyin: 'shì', vi: 'là', tone: 4, group: 'shi' },

  { id: 'td17', zh: '温', pinyin: 'wēn', vi: 'ấm áp', tone: 1, group: 'wen' },
  { id: 'td18', zh: '文', pinyin: 'wén', vi: 'văn hóa', tone: 2, group: 'wen' },
  { id: 'td19', zh: '吻', pinyin: 'wěn', vi: 'hôn', tone: 3, group: 'wen' },
  { id: 'td20', zh: '问', pinyin: 'wèn', vi: 'hỏi', tone: 4, group: 'wen' },

  { id: 'td21', zh: '他', pinyin: 'tā', vi: 'anh ấy', tone: 1, group: 'ta' },
  { id: 'td22', zh: '塔', pinyin: 'tǎ', vi: 'ngọn tháp', tone: 3, group: 'ta' },
  { id: 'td23', zh: '踏', pinyin: 'tà', vi: 'bước chân', tone: 4, group: 'ta' },
  { id: 'td24', zh: '茶', pinyin: 'chá', vi: 'trà', tone: 2, group: 'cha' },

  { id: 'td25', zh: '书', pinyin: 'shū', vi: 'sách', tone: 1, group: 'shu' },
  { id: 'td26', zh: '熟', pinyin: 'shú', vi: 'chín / quen', tone: 2, group: 'shu' },
  { id: 'td27', zh: '数', pinyin: 'shǔ', vi: 'đếm', tone: 3, group: 'shu' },
  { id: 'td28', zh: '树', pinyin: 'shù', vi: 'cái cây', tone: 4, group: 'shu' },

  { id: 'td29', zh: '买', pinyin: 'mǎi', vi: 'mua', tone: 3, group: 'mai' },
  { id: 'td30', zh: '卖', pinyin: 'mài', vi: 'bán', tone: 4, group: 'mai' },
  { id: 'td31', zh: '水饺', pinyin: 'shuǐjiǎo', vi: 'sủi cảo', tone: 3, group: 'pair' },
  { id: 'td32', zh: '睡觉', pinyin: 'shuìjiào', vi: 'đi ngủ', tone: 4, group: 'pair' },
];
