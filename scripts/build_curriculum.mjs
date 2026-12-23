import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'scripts', 'curriculum_src');
const DATA_DIR = path.join(ROOT, 'public', 'data');
const OUT_CATALOG = path.join(ROOT, 'src', 'data', 'lessonCatalog.ts');

// ==================== 1. POLYPHONE & GLOSS CLEANER ====================
const POLYPHONE_FIXES = {
  告诉: { pinyin: 'gào su', meaning: 'nói cho biết; bảo' },
  喝: { pinyin: 'hē', meaning: 'uống' },
  吗: { pinyin: 'ma', meaning: 'không; à (trợ từ nghi vấn cuối câu)' },
  吧: { pinyin: 'ba', meaning: 'nhé; đi; chắc là (trợ từ ngữ khí)' },
  没: { pinyin: 'méi', meaning: 'không có; chưa' },
  没有: { pinyin: 'méi yǒu', meaning: 'không có; chưa từng' },
  着: { pinyin: 'zhe', meaning: 'đang (trợ từ động thái chỉ trạng thái)' },
  重: { pinyin: 'zhòng', meaning: 'nặng; quan trọng; nghiêm trọng' },
  还: { pinyin: 'hái', meaning: 'vẫn; còn; ngoài ra' },
  行: { pinyin: 'xíng', meaning: 'được; ổn; đi lại' },
  干: { pinyin: 'gàn', meaning: 'làm; thực hiện' },
  长: { pinyin: 'cháng', meaning: 'dài; trường kỳ' },
  发: { pinyin: 'fā', meaning: 'gửi; phát; xuất phát' },
  只: { pinyin: 'zhǐ', meaning: 'chỉ; duy nhất' },
  种: { pinyin: 'zhǒng', meaning: 'loại; giống; trồng' },
  教: { pinyin: 'jiāo', meaning: 'dạy; hướng dẫn' },
  觉: { pinyin: 'jué', meaning: 'cảm thấy; nhận thấy' },
  乐: { pinyin: 'lè', meaning: 'vui vẻ; lạc quan' },
  得: { pinyin: 'de', meaning: 'được (trợ từ bổ ngữ trình độ); phải' },
  地: { pinyin: 'de', meaning: 'một cách (trợ từ trạng ngữ); mặt đất' },
  会: { pinyin: 'huì', meaning: 'biết (kỹ năng); sẽ; cuộc họp' },
  看: { pinyin: 'kàn', meaning: 'xem; nhìn; đọc; thăm' },
  为: { pinyin: 'wèi', meaning: 'vì; cho; để' },
  都: { pinyin: 'dōu', meaning: 'đều; tất cả' },
  好: { pinyin: 'hǎo', meaning: 'tốt; đẹp; khỏe; dễ' },
  难: { pinyin: 'nán', meaning: 'khó; khó khăn' },
  少: { pinyin: 'shǎo', meaning: 'ít; thiếu' },
  多: { pinyin: 'duō', meaning: 'nhiều; bao nhiêu' },
  谁: { pinyin: 'shéi', meaning: 'ai' },
  哪: { pinyin: 'nǎ', meaning: 'nào; cái nào' },
  那: { pinyin: 'nà', meaning: 'đó; kia; vậy thì' },
  和: { pinyin: 'hé', meaning: 'và; cùng với; hòa bình' },
  也: { pinyin: 'yě', meaning: 'cũng' },
  能: { pinyin: 'néng', meaning: 'có thể; có khả năng' },
  年: { pinyin: 'nián', meaning: 'năm' },
  水: { pinyin: 'shuǐ', meaning: 'nước' },
  钱: { pinyin: 'qián', meaning: 'tiền' },
  门: { pinyin: 'mén', meaning: 'cửa; cổng' },
  花: { pinyin: 'huā', meaning: 'hoa; tiêu (tiền/thời gian)' },
  坐: { pinyin: 'zuò', meaning: 'ngồi; đi (bằng phương tiện)' },
  路: { pinyin: 'lù', meaning: 'đường; con đường' },
  车: { pinyin: 'chē', meaning: 'xe; phương tiện giao thông' },
  三: { pinyin: 'sān', meaning: 'ba; số 3' },
  高: { pinyin: 'gāo', meaning: 'cao; trên mức trung bình' },
  新: { pinyin: 'xīn', meaning: 'mới' },
  后: { pinyin: 'hòu', meaning: 'sau; phía sau' },
  别: { pinyin: 'bié', meaning: 'đừng; khác; tạm biệt' },
  错: { pinyin: 'cuò', meaning: 'sai; lỗi' },
  中: { pinyin: 'zhōng', meaning: 'giữa; bên trong; Trung Quốc' },
  与: { pinyin: 'yǔ', meaning: 'và; cùng với' },
  于: { pinyin: 'yú', meaning: 'ở; tại; vào' },
  更: { pinyin: 'gèng', meaning: 'càng; hơn nữa' },
  差: { pinyin: 'chà', meaning: 'kém; thiếu; chênh lệch' },
  量: { pinyin: 'liàng', meaning: 'lượng; số lượng; đo' },
  数: { pinyin: 'shù', meaning: 'số; con số; đếm' },
  强: { pinyin: 'qiáng', meaning: 'mạnh; khỏe; cường' },
  转: { pinyin: 'zhuǎn', meaning: 'quay; chuyển; đổi' },
  处: { pinyin: 'chù', meaning: 'nơi; chỗ; xử lý' },
  度: { pinyin: 'dù', meaning: 'mức độ; nhiệt độ; lần' },
  应: { pinyin: 'yīng', meaning: 'nên; cần phải; đáp ứng' },
  相: { pinyin: 'xiāng', meaning: 'lẫn nhau; tương ứng' },
  调: { pinyin: 'tiáo', meaning: 'điều chỉnh; phối hợp' },
  结: { pinyin: 'jié', meaning: 'kết; buộc; kết thúc' },
  假: { pinyin: 'jiǎ', meaning: 'giả; kỳ nghỉ' },
  省: { pinyin: 'shěng', meaning: 'tiết kiệm; tỉnh' },
  倒: { pinyin: 'dào', meaning: 'ngược lại; rót; đổ' },
  切: { pinyin: 'qiē', meaning: 'cắt; thái; thiết thực' },
  似: { pinyin: 'sì', meaning: 'giống; như' },
  背: { pinyin: 'bèi', meaning: 'lưng; học thuộc; mang' },
  藏: { pinyin: 'cáng', meaning: 'giấu; cất trữ' },
  称: { pinyin: 'chēng', meaning: 'gọi là; xưng; khen ngợi' },
  降: { pinyin: 'jiàng', meaning: 'giảm; hạ xuống' },
  角: { pinyin: 'jiǎo', meaning: 'góc; vai diễn; hào (tiền)' },
  累: { pinyin: 'lèi', meaning: 'mệt; mệt mỏi' },
  漂: { pinyin: 'piào', meaning: 'đẹp (trong 漂亮); trôi' },
  兴: { pinyin: 'xìng', meaning: 'hứng thú; vui mừng' },
  弹: { pinyin: 'tán', meaning: 'đàn; gảy; bật' },
  传: { pinyin: 'chuán', meaning: 'truyền; gửi; lan truyền' },
};

function removeDiacritics(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'v')
    .replace(/Ü/g, 'v')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function cleanMeaning(hanzi, rawMeaning) {
  const fix = POLYPHONE_FIXES[hanzi];
  if (fix) return fix.meaning;

  let parts = String(rawMeaning || '')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((s) => {
      const low = removeDiacritics(s);
      if (low === 'ho') return false;
      if (low.startsWith('bien the cu cua')) return false;
      if (low.startsWith('dung trong ')) return false;
      if (low.includes('cung doc la')) return false;
      if (low.includes('dai loan')) return false;
      if (low.includes('nguon goc tieng') && partsLenSafe(rawMeaning) > 1) return false;
      if (low.startsWith('bieu thi su ') && s.length < 18) return true;
      return true;
    });

  if (parts.length === 0) {
    parts = [String(rawMeaning || '').trim()];
  }
  const cleaned = parts
    .map((p) =>
      p
        .replace(/\(cách đọc ở Đài Loan\)/gi, '')
        .replace(/\(tiếng Bắc Kinh\)/gi, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter(Boolean)
    .slice(0, 4)
    .join('; ');

  return cleaned || String(rawMeaning || '').trim();
}

function partsLenSafe(s) {
  return String(s || '').split(';').length;
}

function shortVi(meaning) {
  const first = String(meaning || '')
    .split(';')[0]
    .replace(/\([^)]*\)/g, '')
    .replace(/~/g, '')
    .trim();
  const res = first || String(meaning || '').split(';')[0].trim() || meaning;
  return res.slice(0, 48).trim();
}

function classifyGroupLabel(pos, hanzi) {
  const p = removeDiacritics(pos || '');
  if (p.includes('dong tu') || p.includes('danh dong')) return 'Động từ & Hành động';
  if (p.includes('tinh tu')) return 'Tính từ & Miêu tả';
  if (
    p.includes('pho tu') ||
    p.includes('lien tu') ||
    p.includes('gioi tu') ||
    p.includes('tro tu') ||
    p.includes('luong tu') ||
    p.includes('so tu') ||
    p.includes('dai tu') ||
    p.includes('thoi gian') ||
    p.includes('phuong vi') ||
    p.includes('hau to') ||
    p.includes('than tu')
  ) {
    return 'Phó từ, Lượng từ & Cấu trúc';
  }
  if (p.includes('danh tu') || p.includes('dia danh') || p.includes('ten rieng') || p.includes('noi chon')) {
    return 'Danh từ & Chủ đề';
  }
  return hanzi.length === 1 ? 'Phó từ, Lượng từ & Cấu trúc' : 'Danh từ & Chủ đề';
}

// ==================== 2. COLLOCATION & EXAMPLE SYNTHESIS ====================
function compactPinyin(py) {
  return String(py || '').trim().replace(/\s+/g, ' ');
}

function buildCollocations(w, group) {
  const z = w.hanzi;
  const p = compactPinyin(w.pinyin);
  const v = shortVi(w.meaning);
  const pos = removeDiacritics(w.pos || '');

  if (pos.includes('so tu')) {
    return [
      { zh: `${z}个`, pinyin: `${p} ge`, vi: `${v} cái` },
      { zh: `${z}次`, pinyin: `${p} cì`, vi: `${v} lần` },
    ];
  }
  if (pos.includes('luong tu')) {
    return [
      { zh: `一${z}`, pinyin: `yī ${p}`, vi: `một ${v}` },
      { zh: `几${z}`, pinyin: `jǐ ${p}`, vi: `mấy ${v}` },
    ];
  }
  if (pos.includes('thoi gian')) {
    return [
      { zh: `${z}的时候`, pinyin: `${p} de shíhou`, vi: `vào lúc ${v}` },
      { zh: `在${z}`, pinyin: `zài ${p}`, vi: `ở thời điểm ${v}` },
    ];
  }
  if (pos.includes('phuong vi')) {
    return [
      { zh: `在${z}`, pinyin: `zài ${p}`, vi: `ở ${v}` },
      { zh: `往${z}走`, pinyin: `wǎng ${p} zǒu`, vi: `đi về phía ${v}` },
    ];
  }
  if (pos.includes('dai tu')) {
    return [
      { zh: `${z}的事`, pinyin: `${p} de shì`, vi: `việc liên quan (${v})` },
      { zh: `和${z}一起`, pinyin: `hé ${p} yìqǐ`, vi: `cùng với (${v})` },
    ];
  }
  if (pos.includes('pho tu') || pos.includes('lien tu') || pos.includes('tro tu') || pos.includes('gioi tu')) {
    return [
      { zh: `${z}很好`, pinyin: `${p} hěn hǎo`, vi: `cách dùng "${v}" trước vị ngữ` },
      { zh: `${z}需要`, pinyin: `${p} xūyào`, vi: `kết hợp "${v}" trong câu` },
    ];
  }
  if (group === 'Động từ & Hành động') {
    if (w.level <= 2) {
      return [
        { zh: `想${z}`, pinyin: `xiǎng ${p}`, vi: `muốn ${v}` },
        { zh: `一起${z}`, pinyin: `yìqǐ ${p}`, vi: `cùng nhau ${v}` },
      ];
    }
    return [
      { zh: `认真${z}`, pinyin: `rènzhēn ${p}`, vi: `${v} một cách nghiêm túc` },
      { zh: `继续${z}`, pinyin: `jìxù ${p}`, vi: `tiếp tục ${v}` },
    ];
  }
  if (group === 'Tính từ & Miêu tả') {
    if (w.level <= 2) {
      return [
        { zh: `很${z}`, pinyin: `hěn ${p}`, vi: `rất ${v}` },
        { zh: `非常${z}`, pinyin: `fēicháng ${p}`, vi: `vô cùng ${v}` },
      ];
    }
    return [
      { zh: `非常${z}`, pinyin: `fēicháng ${p}`, vi: `hết sức ${v}` },
      { zh: `变得${z}`, pinyin: `biàn de ${p}`, vi: `trở nên ${v}` },
    ];
  }
  // Nouns
  if (w.level <= 2) {
    return [
      { zh: `这个${z}`, pinyin: `zhège ${p}`, vi: `${v} này` },
      { zh: `我的${z}`, pinyin: `wǒ de ${p}`, vi: `${v} của tôi` },
    ];
  }
  return [
    { zh: `重要的${z}`, pinyin: `zhòngyào de ${p}`, vi: `${v} quan trọng` },
    { zh: `关于${z}`, pinyin: `guānyú ${p}`, vi: `về ${v}` },
  ];
}

function synthesizeExample(w, group, idx) {
  const z = w.hanzi;
  const p = compactPinyin(w.pinyin);
  const v = shortVi(w.meaning);
  const pos = removeDiacritics(w.pos || '');

  if (pos.includes('so tu')) {
    return {
      exampleZh: `我每天学习${z}个小时汉语。`,
      examplePinyin: `Wǒ měitiān xuéxí ${p} ge xiǎoshí Hànyǔ.`,
      exampleVi: `Mỗi ngày tôi học tiếng Trung ${v} tiếng.`,
    };
  }
  if (pos.includes('luong tu')) {
    return {
      exampleZh: `请给我一${z}新的。`,
      examplePinyin: `Qǐng gěi wǒ yī ${p} xīn de.`,
      exampleVi: `Xin hãy cho tôi một (${v}) cái mới.`,
    };
  }
  if (pos.includes('thoi gian')) {
    return {
      exampleZh: `${z}我们一起去学校学习吧。`,
      examplePinyin: `${p} wǒmen yìqǐ qù xuéxiào xuéxí ba.`,
      exampleVi: `Vào lúc ${v} chúng ta cùng đi trường học nhé.`,
    };
  }
  if (pos.includes('phuong vi')) {
    return {
      exampleZh: `书店就在学校的${z}。`,
      examplePinyin: `Shūdiàn jiù zài xuéxiào de ${p}.`,
      exampleVi: `Hiệu sách nằm ngay ở ${v} trường học.`,
    };
  }
  if (pos.includes('pho tu')) {
    return w.level <= 2
      ? {
          exampleZh: `我${z}觉得这个办法很好。`,
          examplePinyin: `Wǒ ${p} juéde zhège bànfǎ hěn hǎo.`,
          exampleVi: `Dùng "${z}" (${v}): Tôi cảm thấy cách này rất tốt.`,
        }
      : {
          exampleZh: `在工作中，我们${z}要保持耐心。`,
          examplePinyin: `Zài gōngzuò zhōng, wǒmen ${p} yào bǎochí nàixīn.`,
          exampleVi: `Trong công việc, chúng ta (${v}) cần giữ sự kiên nhẫn.`,
        };
  }
  if (pos.includes('lien tu') || pos.includes('gioi tu') || pos.includes('tro tu') || pos.includes('dai tu')) {
    return {
      exampleZh: `请记住“${z}”在句子里的常用位置。`,
      examplePinyin: `Qǐng jìzhù “${p}” zài jùzi lǐ de chángyòng wèizhì.`,
      exampleVi: `Hãy ghi nhớ vị trí thường dùng của "${z}" (${v}) trong câu.`,
    };
  }
  if (group === 'Động từ & Hành động') {
    const templates = [
      {
        zh: `我们应该认真学习怎么${z}。`,
        py: `Wǒmen yīnggāi rènzhēn xuéxí zěnme ${p}.`,
        vi: `Chúng ta nên học thật kỹ cách ${v}.`,
      },
      {
        zh: `明天有时间的话，我想去${z}。`,
        py: `Míngtiān yǒu shíjiān de huà, wǒ xiǎng qù ${p}.`,
        vi: `Nếu ngày mai rảnh, tôi muốn đi ${v}.`,
      },
      {
        zh: `他每天都练习${z}，进步很快。`,
        py: `Tā měitiān dōu liànxí ${p}, jìnbù hěn kuài.`,
        vi: `Anh ấy mỗi ngày đều luyện ${v}, tiến bộ rất nhanh.`,
      },
    ];
    const t = templates[idx % templates.length];
    return { exampleZh: t.zh, examplePinyin: t.py, exampleVi: t.vi };
  }
  if (group === 'Tính từ & Miêu tả') {
    const templates = [
      {
        zh: `今天的情况比昨天更${z}了。`,
        py: `Jīntiān de qíngkuàng bǐ zuótiān gèng ${p} le.`,
        vi: `Tình hình hôm nay ${v} hơn hôm qua rồi.`,
      },
      {
        zh: `大家都觉得这个方法非常${z}。`,
        py: `Dàjiā dōu juéde zhège fāngfǎ fēicháng ${p}.`,
        vi: `Mọi người đều thấy phương pháp này rất ${v}.`,
      },
      {
        zh: `只要多注意细节，结果就会很${z}。`,
        py: `Zhǐyào duō zhùyì xìjié, jiéguǒ jiù huì hěn ${p}.`,
        vi: `Chỉ cần chú ý chi tiết hơn, kết quả sẽ rất ${v}.`,
      },
    ];
    const t = templates[idx % templates.length];
    return { exampleZh: t.zh, examplePinyin: t.py, exampleVi: t.vi };
  }
  // Noun templates
  const templates =
    w.level <= 2
      ? [
          {
            zh: `这是我非常喜欢的${z}。`,
            py: `Zhè shì wǒ fēicháng xǐhuan de ${p}.`,
            vi: `Đây là ${v} mà tôi rất thích.`,
          },
          {
            zh: `请问，这个${z}多少钱？`,
            py: `Qǐngwèn, zhège ${p} duōshao qián?`,
            vi: `Xin hỏi, ${v} này bao nhiêu tiền?`,
          },
          {
            zh: `你在哪里买到这个${z}的？`,
            py: `Nǐ zài nǎlǐ mǎi dào zhège ${p} de?`,
            vi: `Bạn mua được ${v} này ở đâu thế?`,
          },
        ]
      : [
          {
            zh: `我们对${z}进行了认真的讨论。`,
            py: `Wǒmen duì ${p} jìnxíng le rènzhēn de tǎolùn.`,
            vi: `Chúng tôi đã thảo luận nghiêm túc về ${v}.`,
          },
          {
            zh: `在现代社会中，${z}越来越受到关注。`,
            py: `Zài xiàndài shèhuì zhōng, ${p} yuèláiyuè shòudào guānzhù.`,
            vi: `Trong xã hội hiện đại, ${v} ngày càng được quan tâm.`,
          },
          {
            zh: `老师举了一个关于${z}的生动例子。`,
            py: `Lǎoshī jǔ le yí ge guānyú ${p} de shēngdòng lìzi.`,
            vi: `Thầy cô đã nêu một ví dụ sinh động về ${v}.`,
          },
        ];
  const t = templates[idx % templates.length];
  return { exampleZh: t.zh, examplePinyin: t.py, exampleVi: t.vi };
}

// ==================== 3. SEMANTIC AFFINITY SCORING ====================
function scoreLessonAffinity(word, lesson) {
  const wChars = Array.from(word.hanzi);
  const titleText = `${lesson.titleZh} ${lesson.vocabulary.map((v) => v.hanzi).join('')}`;
  const viText = removeDiacritics(
    `${lesson.title} ${lesson.description} ${lesson.vocabulary.map((v) => v.meaning).join(' ')}`
  );
  const wordViTokens = removeDiacritics(word.meaning)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3);

  let score = 0;
  for (const ch of wChars) {
    if (titleText.includes(ch)) score += 3;
  }
  if (lesson.vocabulary.some((v) => v.hanzi.includes(word.hanzi) || word.hanzi.includes(v.hanzi))) {
    score += 6;
  }
  for (const tok of wordViTokens) {
    if (viText.includes(tok)) score += 1.5;
  }
  return score;
}

// ==================== 4. EXERCISE BUILDER (13 cards per lesson) ====================
function tokenizeForOrder(zh) {
  const clean = zh.replace(/[。！？，、；：“”‘’]/g, '').trim();
  if (clean.length < 4 || clean.length > 26) return null;
  const chunks = [];
  let i = 0;
  const sizes = [2, 2, 2, 2, 2, 3, 2, 2];
  let sIdx = 0;
  while (i < clean.length) {
    const rem = clean.length - i;
    if (rem <= 3) {
      chunks.push(clean.slice(i));
      break;
    }
    const sz = Math.min(rem - 1, sizes[sIdx % sizes.length]);
    chunks.push(clean.slice(i, i + sz));
    i += sz;
    sIdx += 1;
  }
  return chunks.length >= 3 && chunks.length <= 7 ? chunks : null;
}

function deterministicShuffle(arr, seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rng = () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildLessonExercises(lesson) {
  const allWords = [...lesson.vocabulary, ...(lesson.extendedVocabulary || [])];
  const ex = [];
  let seq = 0;
  const id = (p) => `${lesson.id}-ex-${p}-${++seq}`;

  // 1. Word Bank Cloze (1 card = 4 blanks using words from this lesson)
  const bankCandidates = allWords.filter(
    (w) => w.exampleZh && w.exampleZh.includes(w.hanzi) && w.hanzi.length >= 1
  );
  if (bankCandidates.length >= 5) {
    const chosen = bankCandidates.slice(0, 4);
    const extra = bankCandidates[4];
    const bankOpts = deterministicShuffle([...chosen, extra], `${lesson.id}:wb`).map((w, i) => ({
      key: String.fromCharCode(65 + i),
      word: w.hanzi,
      pinyin: w.pinyin,
    }));
    const items = chosen.map((w, i) => ({
      id: `b-${i}`,
      sentence: w.exampleZh.replace(w.hanzi, '___'),
      pinyin: w.examplePinyin || '',
      vi: w.exampleVi || '',
      answer: w.hanzi,
      explanation: `"${w.hanzi}" (${w.pinyin}) nghĩa là "${shortVi(w.meaning)}".`,
    }));
    ex.push({
      id: id('wb'),
      category: 'word_bank',
      level: lesson.level,
      prompt: `Chọn từ phù hợp trong ngân hàng từ của Bài ${lesson.unit}:`,
      wordBank: bankOpts,
      bankItems: items,
      answer: items.map((it) => it.answer).join('|'),
      explanation: items.map((it, i) => `(${i + 1}) ${it.answer}`).join(' · '),
    });
  }

  // 2. Sentence Ordering (2 items from dialogue or grammar examples)
  const sentencePool = [
    ...lesson.grammar.flatMap((g) => g.examples),
    ...lesson.dialogue.map((d) => ({ zh: d.zh, pinyin: d.pinyin, vi: d.vi })),
  ];
  let orderAdded = 0;
  for (const s of sentencePool) {
    if (orderAdded >= 2) break;
    const chunks = tokenizeForOrder(s.zh);
    if (!chunks) continue;
    ex.push({
      id: id('ord'),
      category: 'order',
      level: lesson.level,
      prompt: 'Sắp xếp các mảnh từ thành câu đúng trong bài học:',
      words: deterministicShuffle(chunks, `${lesson.id}:ord:${orderAdded}`),
      answer: s.zh.replace(/[。！？]/g, '').trim(),
      pinyin: s.pinyin,
      vi: s.vi,
      explanation: `Câu hoàn chỉnh: ${s.zh} (${s.vi})`,
    });
    orderAdded += 1;
  }

  // 3. Matching (1 card = 4 pairs mixing core & extended words)
  const matchWords = [
    ...lesson.vocabulary.slice(0, 2),
    ...(lesson.extendedVocabulary || []).slice(0, 2),
  ];
  const uniqueMatch = [];
  const seenM = new Set();
  for (const w of [...matchWords, ...allWords]) {
    if (!seenM.has(w.hanzi) && uniqueMatch.length < 4) {
      seenM.add(w.hanzi);
      uniqueMatch.push(w);
    }
  }
  if (uniqueMatch.length === 4) {
    const pairs = uniqueMatch.map((w, i) => ({
      id: `p-${i}`,
      left: w.hanzi,
      leftPinyin: w.pinyin,
      right: shortVi(w.meaning),
    }));
    ex.push({
      id: id('match'),
      category: 'matching',
      matchingMode: 'vocab',
      level: lesson.level,
      prompt: `Ghép cặp 4 từ vựng trọng tâm của Bài ${lesson.unit} với nghĩa tiếng Việt:`,
      pairs,
      shuffledRight: deterministicShuffle(
        pairs.map((p) => p.right),
        `${lesson.id}:match`
      ),
      answer: pairs.map((p) => p.right).join('|'),
      explanation: pairs.map((p) => `${p.left} (${p.leftPinyin}) → ${p.right}`).join(' | '),
    });
  }

  // 4. Listening (2 items: 1 dialogue line + 1 vocab word)
  if (lesson.dialogue.length >= 1) {
    const line = lesson.dialogue[0];
    const otherLines = lesson.dialogue.slice(1).map((d) => d.vi);
    const distractors = [...new Set(otherLines.filter((v) => v !== line.vi))].slice(0, 3);
    while (distractors.length < 3) {
      const fb = allWords[distractors.length % allWords.length];
      distractors.push(shortVi(fb.meaning));
    }
    ex.push({
      id: id('lis-d'),
      category: 'listening',
      level: lesson.level,
      prompt: 'Nghe câu hội thoại trong bài và chọn nghĩa tiếng Việt đúng:',
      audioText: line.zh,
      transcript: line.zh,
      options: deterministicShuffle([line.vi, ...distractors], `${lesson.id}:lisd`),
      answer: line.vi,
      pinyin: line.pinyin,
      vi: line.vi,
      explanation: `Nội dung nghe: "${line.zh}" (${line.pinyin}) — ${line.vi}.`,
    });
  }

  const lisTarget = allWords[Math.min(5, allWords.length - 1)];
  if (lisTarget) {
    const distractorMeanings = [];
    const seen = new Set([shortVi(lisTarget.meaning)]);
    for (const w of allWords) {
      const sv = shortVi(w.meaning);
      if (!seen.has(sv) && distractorMeanings.length < 3) {
        seen.add(sv);
        distractorMeanings.push(sv);
      }
    }
    if (distractorMeanings.length === 3) {
      ex.push({
        id: id('lis-w'),
        category: 'listening',
        level: lesson.level,
        prompt: 'Nghe phát âm từ vựng trong bài và chọn nghĩa đúng:',
        audioText: lisTarget.hanzi,
        transcript: lisTarget.hanzi,
        options: deterministicShuffle(
          [shortVi(lisTarget.meaning), ...distractorMeanings],
          `${lesson.id}:lisw`
        ),
        answer: shortVi(lisTarget.meaning),
        pinyin: lisTarget.pinyin,
        vi: lisTarget.meaning,
        explanation: `Từ được đọc là "${lisTarget.hanzi}" (${lisTarget.pinyin}) — ${lisTarget.meaning}.`,
      });
    }
  }

  // 5. Fill-in-the-blank (2 items from core/extended examples)
  const fillPool = bankCandidates.slice(4);
  const fills = (fillPool.length >= 2 ? fillPool : bankCandidates).slice(0, 2);
  fills.forEach((target, fIdx) => {
    const opts = [target.hanzi];
    for (const cand of deterministicShuffle(allWords, `${lesson.id}:fill:${fIdx}`)) {
      if (!opts.includes(cand.hanzi) && opts.length < 4) opts.push(cand.hanzi);
    }
    ex.push({
      id: id('fill'),
      category: 'fill',
      level: lesson.level,
      prompt: target.exampleZh.replace(target.hanzi, '___'),
      options: deterministicShuffle(opts, `${lesson.id}:fillo:${fIdx}`),
      answer: target.hanzi,
      pinyin: target.examplePinyin,
      vi: target.exampleVi,
      explanation: `Điền "${target.hanzi}" (${target.pinyin}) — ${target.exampleVi}`,
    });
  });

  // 6. Convert 5 curated quiz items into MCQ
  lesson.quiz.forEach((q, qIdx) => {
    ex.push({
      id: id('mcq'),
      category: 'mcq',
      level: lesson.level,
      prompt: q.question,
      options: q.options,
      answer: q.options[q.answerIndex] ?? q.options[0],
      explanation: q.explanation,
      mcqVariant: 'zh2vi',
      subText: '',
      vi: '',
    });
  });

  return ex;
}

function ensureReadingQuestions(lesson, sameLevelLessons) {
  if (!lesson.readingPassage) return;
  if (Array.isArray(lesson.readingPassage.questions) && lesson.readingPassage.questions.length >= 2) {
    return;
  }
  const others = deterministicShuffle(
    sameLevelLessons.filter((x) => x.id !== lesson.id),
    `${lesson.id}:rq-others`
  );
  const q1 = {
    question: `Chủ đề chính của bài đọc “${lesson.readingPassage.title}” là gì?`,
    options: deterministicShuffle(
      [
        lesson.title,
        ...others.slice(0, 3).map((o) => o.title),
      ],
      `${lesson.id}:rq1`
    ),
    answerIndex: 0,
    explanation: `Bài đọc xoay quanh chủ đề "${lesson.title}" (${lesson.titleZh}).`,
  };
  q1.answerIndex = q1.options.indexOf(lesson.title);

  // Pick a core vocab word actually appearing in the reading passage
  const inTextWord =
    lesson.vocabulary.find((v) => lesson.readingPassage.zh.includes(v.hanzi)) ||
    lesson.vocabulary[0];
  const distractors = deterministicShuffle(
    lesson.vocabulary.filter((v) => v.hanzi !== inTextWord.hanzi),
    `${lesson.id}:rq2-d`
  )
    .slice(0, 3)
    .map((d) => shortVi(d.meaning));
  const correctVi = shortVi(inTextWord.meaning);
  const q2Opts = deterministicShuffle([correctVi, ...distractors], `${lesson.id}:rq2`);
  const q2 = {
    question: `Trong bài đọc, từ “${inTextWord.hanzi}” (${inTextWord.pinyin}) có nghĩa nào phù hợp nhất?`,
    options: q2Opts,
    answerIndex: q2Opts.indexOf(correctVi),
    explanation: `“${inTextWord.hanzi}” (${inTextWord.pinyin}) trong bài có nghĩa là "${inTextWord.meaning}".`,
  };

  lesson.readingPassage.questions = [q1, q2];
}

// ==================== 5. MAIN BUILD PIPELINE ====================
async function bundleModule(entryPath, name) {
  const tmpFile = path.join(os.tmpdir(), `hanngu_build_${name}_${Date.now()}.mjs`);
  execFileSync(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['esbuild', entryPath, '--bundle', '--platform=node', '--format=esm', `--outfile=${tmpFile}`],
    { stdio: 'pipe', shell: process.platform === 'win32' }
  );
  const mod = await import(`file:///${tmpFile.replace(/\\/g, '/')}`);
  fs.rmSync(tmpFile, { force: true });
  return mod;
}

async function main() {
  console.log('Bundling curriculum source modules...');
  const [
    h1p1, h1r,
    h2p1, h2p2,
    h3p1, h3p2,
    h4p1, h4p2,
    h5p1, h5p2,
    h6p1, h6p2,
  ] = await Promise.all([
    bundleModule(path.join(SRC_DIR, 'hsk1_part1.ts'), 'h1p1'),
    bundleModule(path.join(SRC_DIR, 'hsk1_readings.ts'), 'h1r'),
    bundleModule(path.join(SRC_DIR, 'hsk2_part1.ts'), 'h2p1'),
    bundleModule(path.join(SRC_DIR, 'hsk2_part2.ts'), 'h2p2'),
    bundleModule(path.join(SRC_DIR, 'hsk3_part1.ts'), 'h3p1'),
    bundleModule(path.join(SRC_DIR, 'hsk3_part2.ts'), 'h3p2'),
    bundleModule(path.join(SRC_DIR, 'hsk4_part1.ts'), 'h4p1'),
    bundleModule(path.join(SRC_DIR, 'hsk4_part2.ts'), 'h4p2'),
    bundleModule(path.join(SRC_DIR, 'hsk5_part1.ts'), 'h5p1'),
    bundleModule(path.join(SRC_DIR, 'hsk5_part2.ts'), 'h5p2'),
    bundleModule(path.join(SRC_DIR, 'hsk6_part1.ts'), 'h6p1'),
    bundleModule(path.join(SRC_DIR, 'hsk6_part2.ts'), 'h6p2'),
  ]);

  const rawByLevel = {
    1: {
      chapters: h1r.HSK1_CHAPTERS,
      lessons: h1p1.LESSONS_HSK1.map((l) => ({
        ...l,
        readingPassage: h1r.HSK1_READINGS[l.id] ?? l.readingPassage,
        vocabulary: l.vocabulary.map((v) => ({
          ...v,
          ...(h1r.HSK1_CORE_ENRICHMENT[v.hanzi] ?? {}),
        })),
      })),
    },
    2: {
      chapters: h2p2.HSK2_CHAPTERS,
      lessons: [
        ...h2p1.LESSONS_HSK2.map((l) => ({
          ...l,
          readingPassage: h2p2.HSK2_PART1_READINGS[l.id] ?? l.readingPassage,
        })),
        ...h2p2.HSK2_PART2_LESSONS,
      ],
    },
    3: {
      chapters: h3p2.HSK3_CHAPTERS,
      lessons: [
        ...h3p1.LESSONS_HSK3.map((l) => ({
          ...l,
          readingPassage: h3p2.HSK3_PART1_READINGS[l.id] ?? l.readingPassage,
        })),
        ...h3p2.HSK3_PART2_LESSONS,
      ],
    },
    4: {
      chapters: h4p2.HSK4_CHAPTERS,
      lessons: [...h4p1.LESSONS_HSK4, ...h4p2.HSK4_PART2_LESSONS],
    },
    5: {
      chapters: h5p2.HSK5_CHAPTERS,
      lessons: [...h5p1.LESSONS_HSK5, ...h5p2.HSK5_PART2_LESSONS],
    },
    6: {
      chapters: h6p2.HSK6_CHAPTERS,
      lessons: [...h6p1.LESSONS_HSK6, ...h6p2.HSK6_PART2_LESSONS],
    },
  };

  // Build corpus sentence index for real-sentence mining
  const corpusSentences = [];
  for (let lv = 1; lv <= 6; lv += 1) {
    for (const l of rawByLevel[lv].lessons) {
      for (const d of l.dialogue || []) {
        if (d.zh && d.pinyin && d.vi) corpusSentences.push({ zh: d.zh, pinyin: d.pinyin, vi: d.vi });
      }
      for (const g of l.grammar || []) {
        for (const e of g.examples || []) {
          if (e.zh && e.pinyin && e.vi) corpusSentences.push({ zh: e.zh, pinyin: e.pinyin, vi: e.vi });
        }
      }
      for (const v of l.vocabulary || []) {
        if (v.exampleZh && v.examplePinyin && v.exampleVi) {
          corpusSentences.push({ zh: v.exampleZh, pinyin: v.examplePinyin, vi: v.exampleVi });
        }
      }
    }
  }

  const chaptersByLevel = {};
  const catalog = [];
  let grandOfficial = 0;
  let grandCovered = 0;

  for (let lv = 1; lv <= 6; lv += 1) {
    const vocabPath = path.join(DATA_DIR, `hsk-${lv}.json`);
    const rawOfficial = JSON.parse(fs.readFileSync(vocabPath, 'utf8'));

    // 1. Clean official vocab & persist cleaned file
    const cleanedOfficial = rawOfficial.map((w) => {
      const fix = POLYPHONE_FIXES[w.hanzi];
      const pinyin = fix ? fix.pinyin : w.pinyin;
      const meaning = cleanMeaning(w.hanzi, w.meaning);
      const pinyinPlain = removeDiacritics(pinyin).replace(/[0-9]/g, '').replace(/\s+/g, ' ').trim();
      return { ...w, pinyin, pinyinPlain, meaning };
    });
    fs.writeFileSync(vocabPath, JSON.stringify(cleanedOfficial), 'utf8');

    const officialByHanzi = new Map(cleanedOfficial.map((w) => [w.hanzi, w]));
    const { chapters, lessons } = rawByLevel[lv];
    chaptersByLevel[lv] = chapters;

    // 2. Attach chapter meta & mark core vocabulary
    const coveredSet = new Set();
    const processedLessons = lessons.map((l) => {
      const chapterNum = Math.ceil(l.unit / 5);
      const chMeta = chapters.find((c) => c.chapter === chapterNum) || chapters[0];
      const enrichedCore = l.vocabulary.map((v, idx) => {
        const off = officialByHanzi.get(v.hanzi);
        coveredSet.add(v.hanzi);
        const groupLabel = classifyGroupLabel(v.pos || off?.pos || '', v.hanzi);
        const baseWord = {
          hanzi: v.hanzi,
          pinyin: v.pinyin,
          meaning: v.meaning,
          pos: v.pos || off?.pos || '',
          radical: off?.radical || '',
          level: lv,
        };
        const exFallback = synthesizeExample(baseWord, groupLabel, idx);
        return {
          id: off?.id,
          hanzi: v.hanzi,
          pinyin: v.pinyin,
          meaning: v.meaning,
          pos: v.pos || off?.pos || '',
          radical: off?.radical || '',
          isCore: true,
          groupLabel,
          collocations:
            Array.isArray(v.collocations) && v.collocations.length >= 2
              ? v.collocations
              : buildCollocations(baseWord, groupLabel),
          exampleZh: v.exampleZh || exFallback.exampleZh,
          examplePinyin: v.examplePinyin || exFallback.examplePinyin,
          exampleVi: v.exampleVi || exFallback.exampleVi,
        };
      });

      return {
        ...l,
        chapter: chapterNum,
        chapterTitle: chMeta ? chMeta.title : `Chương ${chapterNum}`,
        vocabulary: enrichedCore,
        extendedVocabulary: [],
      };
    });

    // 3. Assign 100% of remaining official words evenly via semantic affinity + load cap
    const remaining = cleanedOfficial.filter((w) => !coveredSet.has(w.hanzi));
    const maxExtPerLesson = Math.ceil(remaining.length / processedLessons.length) + 1;

    remaining.forEach((w, rIdx) => {
      let bestLesson = processedLessons[0];
      let bestScore = -999999;

      for (const l of processedLessons) {
        const load = l.extendedVocabulary.length;
        if (load >= maxExtPerLesson) continue;
        const aff = scoreLessonAffinity(w, l);
        const loadPenalty = load * 0.35;
        const score = aff - loadPenalty;
        if (score > bestScore) {
          bestScore = score;
          bestLesson = l;
        }
      }

      const groupLabel = classifyGroupLabel(w.pos, w.hanzi);
      // Try to mine a real sentence from the corpus first
      const mined =
        w.hanzi.length >= 2
          ? corpusSentences.find((s) => s.zh.includes(w.hanzi) && s.zh.length <= 54)
          : undefined;
      const exObj = mined
        ? { exampleZh: mined.zh, examplePinyin: mined.pinyin, exampleVi: mined.vi }
        : synthesizeExample(w, groupLabel, rIdx);

      bestLesson.extendedVocabulary.push({
        id: w.id,
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        meaning: w.meaning,
        pos: w.pos,
        radical: w.radical,
        isCore: false,
        groupLabel,
        collocations: buildCollocations(w, groupLabel),
        ...exObj,
      });
      coveredSet.add(w.hanzi);
    });

    // 4. Build Step 5 exercises for every lesson & push catalog metadata
    let officialCovered = 0;
    for (const w of cleanedOfficial) {
      if (coveredSet.has(w.hanzi)) officialCovered += 1;
    }

    for (const l of processedLessons) {
      ensureReadingQuestions(l, processedLessons);
      l.exercises = buildLessonExercises(l);
      catalog.push({
        id: l.id,
        level: lv,
        unit: l.unit,
        chapter: l.chapter,
        chapterTitle: l.chapterTitle,
        title: l.title,
        titleZh: l.titleZh,
        titlePinyin: l.titlePinyin,
        description: l.description,
        coreCount: l.vocabulary.length,
        extendedCount: l.extendedVocabulary.length,
        hasCulture: Boolean(l.cultureNote),
        hasPhonetics: Boolean((l.phonetics && l.phonetics.length > 0) || l.hanziNotes),
      });
    }

    // 5. Emit per-level JSON
    const outPath = path.join(DATA_DIR, `curriculum-hsk-${lv}.json`);
    fs.writeFileSync(outPath, JSON.stringify(processedLessons), 'utf8');
    const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(
      `HSK ${lv}: ${processedLessons.length} lessons | official covered ${officialCovered}/${cleanedOfficial.length} (${((officialCovered / cleanedOfficial.length) * 100).toFixed(1)}%) | JSON ${kb} KB`
    );

    grandOfficial += cleanedOfficial.length;
    grandCovered += officialCovered;
    if (officialCovered !== cleanedOfficial.length) {
      throw new Error(`HSK ${lv} missing ${cleanedOfficial.length - officialCovered} official words!`);
    }
  }

  // 6. Emit lightweight synchronous catalog
  const catalogSrc = `import type { HSKLevel, LessonCatalogItem, LessonChapterMeta } from '../types';

/**
 * Lightweight synchronous catalog of all 23 chapters & 115 HSK 3.0 lessons.
 * Generated by scripts/build_curriculum.mjs — do not edit manually.
 */
export const CHAPTERS_BY_LEVEL: Record<HSKLevel, LessonChapterMeta[]> = ${JSON.stringify(chaptersByLevel, null, 2)};

export const LESSON_CATALOG: LessonCatalogItem[] = ${JSON.stringify(catalog, null, 2)};

export const TOTAL_LESSONS_COUNT = LESSON_CATALOG.length;

export function getCatalogByLevel(level: HSKLevel): LessonCatalogItem[] {
  return LESSON_CATALOG.filter((l) => l.level === level);
}

export function getLessonMetaById(id: string): LessonCatalogItem | undefined {
  return LESSON_CATALOG.find((l) => l.id === id);
}
`;
  fs.writeFileSync(OUT_CATALOG, catalogSrc, 'utf8');
  console.log(
    `\nDONE! Total lessons: ${catalog.length} | Grand official vocab coverage: ${grandCovered}/${grandOfficial} (100.0%)`
  );
  console.log(`Catalog emitted: ${OUT_CATALOG} (${(fs.statSync(OUT_CATALOG).size / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
