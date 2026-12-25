import type { HanziFormationCode, HanziStructureCode } from '../types';

export interface StructureMeta {
  code: HanziStructureCode;
  idsChar: string;
  nameVi: string;
  nameZh: string;
  pinyin: string;
  descriptionVi: string;
  proportionTipVi: string;
  writingOrderTipVi: string;
  examples: { char: string; pinyin: string; vi: string }[];
}

export const HANZI_STRUCTURES: StructureMeta[] = [
  {
    code: 'single',
    idsChar: '◯',
    nameVi: 'Độc thể (Một khối)',
    nameZh: '独体字',
    pinyin: 'dú tǐ zì',
    descriptionVi: 'Chữ đứng nguyên thành một khối không thể tách nhỏ hơn, thường là chữ tượng hình hoặc nền tảng để ghép thành chữ khác.',
    proportionTipVi: 'Đặt trọng tâm cân đối ngay giữa ô chữ mễ (米字格), không để chữ lệch hẳn sang góc.',
    writingOrderTipVi: 'Áp dụng linh hoạt các quy tắc cơ bản: ngang trước sổ sau, phẩy trước mác sau, giữa trước hai bên sau.',
    examples: [
      { char: '人', pinyin: 'rén', vi: 'người' },
      { char: '水', pinyin: 'shuǐ', vi: 'nước' },
      { char: '木', pinyin: 'mù', vi: 'cây gỗ' },
      { char: '火', pinyin: 'huǒ', vi: 'lửa' },
      { char: '山', pinyin: 'shān', vi: 'núi' },
      { char: '中', pinyin: 'zhōng', vi: 'giữa' },
    ],
  },
  {
    code: 'lr',
    idsChar: '⿰',
    nameVi: 'Trái – Phải',
    nameZh: '左右结构',
    pinyin: 'zuǒ yòu jié gòu',
    descriptionVi: 'Cấu trúc phổ biến nhất trong chữ Hán (chiếm hơn 60%), gồm hai phần ghép cạnh nhau theo chiều ngang.',
    proportionTipVi: 'Thường phần trái nhỏ và hẹp hơn (khoảng 1/3 ô) để nhường không gian cho phần phải rộng hơn (2/3 ô), như 你, 妈, 河.',
    writingOrderTipVi: 'Luôn viết trọn bộ bên trái trước, rồi mới chuyển sang viết phần bên phải.',
    examples: [
      { char: '你', pinyin: 'nǐ', vi: 'bạn' },
      { char: '好', pinyin: 'hǎo', vi: 'tốt, khỏe' },
      { char: '妈', pinyin: 'mā', vi: 'mẹ' },
      { char: '喝', pinyin: 'hē', vi: 'uống' },
      { char: '请', pinyin: 'qǐng', vi: 'mời' },
      { char: '清', pinyin: 'qīng', vi: 'trong sạch' },
    ],
  },
  {
    code: 'tb',
    idsChar: '⿱',
    nameVi: 'Trên – Dưới',
    nameZh: '上下结构',
    pinyin: 'shàng xià jié gòu',
    descriptionVi: 'Gồm hai phần xếp chồng lên nhau theo chiều dọc. Đây là kiểu kết cấu phổ biến thứ hai.',
    proportionTipVi: 'Phần nào có nét ngang dài (như 艹, 一) thường dẹt gọn lại; hai phần cùng thẳng trục dọc giữa ô chữ mễ.',
    writingOrderTipVi: 'Viết hoàn chỉnh phần phía trên trước, sau đó mới viết phần phía dưới.',
    examples: [
      { char: '是', pinyin: 'shì', vi: 'là' },
      { char: '家', pinyin: 'jiā', vi: 'nhà' },
      { char: '花', pinyin: 'huā', vi: 'bông hoa' },
      { char: '字', pinyin: 'zì', vi: 'chữ viết' },
      { char: '学', pinyin: 'xué', vi: 'học' },
      { char: '想', pinyin: 'xiǎng', vi: 'nghĩ, muốn' },
    ],
  },
  {
    code: 'lmr',
    idsChar: '⿲',
    nameVi: 'Trái – Giữa – Phải',
    nameZh: '左中右结构',
    pinyin: 'zuǒ zhōng yòu jié gòu',
    descriptionVi: 'Ba bộ phận đứng nối tiếp nhau theo chiều ngang. Cần thu gọn bề rộng từng phần để chữ không bị bè quá ô.',
    proportionTipVi: 'Giữ khoảng cách hẹp đều giữa 3 cột; phần cao nhất và thấp nhất nên cân đối trên cùng một trục ngang.',
    writingOrderTipVi: 'Lần lượt viết từ trái sang giữa, cuối cùng là phần bên phải.',
    examples: [
      { char: '谢', pinyin: 'xiè', vi: 'cảm ơn' },
      { char: '做', pinyin: 'zuò', vi: 'làm' },
      { char: '班', pinyin: 'bān', vi: 'lớp học' },
      { char: '树', pinyin: 'shù', vi: 'cây xanh' },
      { char: '哪', pinyin: 'nǎ', vi: 'nào, đâu' },
      { char: '街', pinyin: 'jiē', vi: 'đường phố' },
    ],
  },
  {
    code: 'tmb',
    idsChar: '⿳',
    nameVi: 'Trên – Giữa – Dưới',
    nameZh: '上中下结构',
    pinyin: 'shàng zhōng xià jié gòu',
    descriptionVi: 'Ba tầng xếp chồng từ trên xuống dưới. Cần ép gọn chiều cao từng tầng để chữ vẫn vuông vắn trong ô.',
    proportionTipVi: 'Tầng giữa hoặc tầng dưới thường là điểm tựa rộng nhất; thu ngắn khoảng trắng giữa ba tầng.',
    writingOrderTipVi: 'Viết theo đúng trình tự: tầng trên → tầng giữa → tầng dưới.',
    examples: [
      { char: '高', pinyin: 'gāo', vi: 'cao' },
      { char: '意', pinyin: 'yì', vi: 'ý nghĩa' },
      { char: '茶', pinyin: 'chá', vi: 'trà' },
      { char: '最', pinyin: 'zuì', vi: 'nhất' },
      { char: '菜', pinyin: 'cài', vi: 'món ăn, rau' },
      { char: '京', pinyin: 'jīng', vi: 'kinh đô' },
    ],
  },
  {
    code: 'full',
    idsChar: '⿴',
    nameVi: 'Toàn bao vây',
    nameZh: '全包围结构',
    pinyin: 'quán bāo wéi jié gòu',
    descriptionVi: 'Khung chữ bên ngoài (thường là 囗) bao kín bốn phía của phần nội dung bên trong.',
    proportionTipVi: 'Vẽ khung ngoài vừa vặn, phần bên trong nằm gọn giữa tâm và không chạm dính sát mép khung.',
    writingOrderTipVi: 'Vẽ nét trái và trên–phải của khung → viết trọn phần bên trong → cuối cùng đóng kín nét ngang đáy.',
    examples: [
      { char: '国', pinyin: 'guó', vi: 'quốc gia' },
      { char: '回', pinyin: 'huí', vi: 'quay về' },
      { char: '四', pinyin: 'sì', vi: 'số bốn' },
      { char: '园', pinyin: 'yuán', vi: 'công viên' },
      { char: '因', pinyin: 'yīn', vi: 'bởi vì' },
      { char: '图', pinyin: 'tú', vi: 'bản đồ, hình' },
    ],
  },
  {
    code: 'sur_t',
    idsChar: '⿵',
    nameVi: 'Bán bao vây trên (3 phía)',
    nameZh: '上三包围',
    pinyin: 'shàng sān bāo wéi',
    descriptionVi: 'Khung ngoài che chở phía trên, trái và phải; phía dưới mở trống (thường gặp 门, 冂, 几).',
    proportionTipVi: 'Nét trái–phải của khung kéo thẳng cân xứng; phần bên trong đặt hơi cao một chút để chữ đứng vững.',
    writingOrderTipVi: 'Viết khung bao bên ngoài trước, sau đó viết phần bên trong.',
    examples: [
      { char: '同', pinyin: 'tóng', vi: 'cùng' },
      { char: '问', pinyin: 'wèn', vi: 'hỏi' },
      { char: '间', pinyin: 'jiān', vi: 'gian, giữa' },
      { char: '风', pinyin: 'fēng', vi: 'gió' },
      { char: '网', pinyin: 'wǎng', vi: 'mạng, lưới' },
      { char: '周', pinyin: 'zhōu', vi: 'tuần, quanh' },
    ],
  },
  {
    code: 'sur_b',
    idsChar: '⿶',
    nameVi: 'Bán bao vây dưới (3 phía)',
    nameZh: '下三包围',
    pinyin: 'xià sān bāo wéi',
    descriptionVi: 'Phần khung ôm lấy phía dưới, bên trái và bên phải; phía trên để mở (như 凵).',
    proportionTipVi: 'Miệng khung trên rộng vừa đủ ôm gọn phần lõi bên trong ở giữa.',
    writingOrderTipVi: 'Viết phần bên trong trước, rồi mới vẽ khung bao phía dưới (riêng chữ 出 viết nét dọc giữa trước).',
    examples: [
      { char: '画', pinyin: 'huà', vi: 'vẽ, tranh' },
      { char: '出', pinyin: 'chū', vi: 'đi ra' },
      { char: '函', pinyin: 'hán', vi: 'thư từ' },
    ],
  },
  {
    code: 'sur_l',
    idsChar: '⿷',
    nameVi: 'Bán bao vây trái (3 phía)',
    nameZh: '左三包围',
    pinyin: 'zuǒ sān bāo wéi',
    descriptionVi: 'Khung ngoài bao phía trái, trên và dưới; cạnh phải để mở (như 匚).',
    proportionTipVi: 'Giữ nét ngang trên và ngang dưới song song, phần lõi nằm hơi nhích sang phải cho thoáng.',
    writingOrderTipVi: 'Vẽ nét ngang trên → viết phần lõi bên trong → kết thúc bằng nét sổ–ngang đáy.',
    examples: [
      { char: '医', pinyin: 'yī', vi: 'y học, chữa' },
      { char: '区', pinyin: 'qū', vi: 'khu vực' },
      { char: '匹', pinyin: 'pǐ', vi: 'con (ngựa)' },
    ],
  },
  {
    code: 'sur_tl',
    idsChar: '⿸',
    nameVi: 'Bán bao vây trên – trái',
    nameZh: '左上包围',
    pinyin: 'zuǒ shàng bāo wéi',
    descriptionVi: 'Phần khung che phía trên và bên trái (thường gặp 广, 厂, 疒, 尸, 户).',
    proportionTipVi: 'Nét phẩy bên trái mở rộng chừa chỗ thoáng phía dưới–phải cho phần lõi nhô ra cân bằng.',
    writingOrderTipVi: 'Viết phần khung trên–trái trước, rồi mới viết phần bên trong.',
    examples: [
      { char: '店', pinyin: 'diàn', vi: 'cửa hàng' },
      { char: '病', pinyin: 'bìng', vi: 'bệnh' },
      { char: '床', pinyin: 'chuáng', vi: 'cái giường' },
      { char: '屋', pinyin: 'wū', vi: 'căn phòng' },
      { char: '在', pinyin: 'zài', vi: 'ở tại' },
      { char: '厅', pinyin: 'tīng', vi: 'sảnh, phòng' },
    ],
  },
  {
    code: 'sur_tr',
    idsChar: '⿹',
    nameVi: 'Bán bao vây trên – phải',
    nameZh: '右上包围',
    pinyin: 'yòu shàng bāo wéi',
    descriptionVi: 'Phần khung ôm phía trên và bên phải (thường gặp 勹, 气, 弋, 戈).',
    proportionTipVi: 'Nét cong hoặc móc ngoài cùng kéo chắc khỏe, ôm lấy phần lõi bên trong lệch nhẹ về trái–dưới.',
    writingOrderTipVi: 'Viết khung bao trên–phải trước, sau đó điền phần bên trong.',
    examples: [
      { char: '包', pinyin: 'bāo', vi: 'túi, gói' },
      { char: '气', pinyin: 'qì', vi: 'khí, thời tiết' },
      { char: '可', pinyin: 'kě', vi: 'có thể' },
      { char: '句', pinyin: 'jù', vi: 'câu văn' },
      { char: '司', pinyin: 'sī', vi: 'công ty' },
      { char: '式', pinyin: 'shì', vi: 'kiểu dáng' },
    ],
  },
  {
    code: 'sur_bl',
    idsChar: '⿺',
    nameVi: 'Bán bao vây dưới – trái',
    nameZh: '左下包围',
    pinyin: 'zuǒ xià bāo wéi',
    descriptionVi: 'Phần bộ đỡ lấy phía trái và bên dưới (rất hay gặp 辶, 廴, 走).',
    proportionTipVi: 'Phần lõi đặt cao gọn phía trên–phải; nét mác nằm cuối cùng của 辶/走 kéo dài làm bệ đỡ vững chắc.',
    writingOrderTipVi: 'NGƯỢC LẠI với đa số khung bao khác: viết phần LÕI bên trong trước, rồi mới vẽ 辶 / 廴 cuối cùng!',
    examples: [
      { char: '这', pinyin: 'zhè', vi: 'này, đây' },
      { char: '进', pinyin: 'jìn', vi: 'đi vào' },
      { char: '远', pinyin: 'yuǎn', vi: 'xa' },
      { char: '边', pinyin: 'biān', vi: 'bên cạnh' },
      { char: '建', pinyin: 'jiàn', vi: 'xây dựng' },
      { char: '起', pinyin: 'qǐ', vi: 'dậy, lên' },
    ],
  },
  {
    code: 'ov',
    idsChar: '⿻',
    nameVi: 'Đan xen / Lồng ghép',
    nameZh: '穿插重叠',
    pinyin: 'chuān chā chóng dié',
    descriptionVi: 'Hai thành phần cắt ngang hoặc lồng chồng trực tiếp lên nhau chứ không tách rạch ròi theo ô trái–phải hay trên–dưới.',
    proportionTipVi: 'Giữ nét cắt ngang/dọc ở đúng vị trí giao nhau để chữ cân xứng, không bị rối.',
    writingOrderTipVi: 'Thường viết phần khung chính trước, rồi mới viết nét xuyên qua hoặc nét phụ lồng vào.',
    examples: [
      { char: '坐', pinyin: 'zuò', vi: 'ngồi' },
      { char: '事', pinyin: 'shì', vi: 'sự việc' },
      { char: '东', pinyin: 'dōng', vi: 'hướng đông' },
      { char: '束', pinyin: 'shù', vi: 'bó, buộc' },
    ],
  },
];

export const STRUCTURE_MAP: Record<HanziStructureCode, StructureMeta> = Object.fromEntries(
  HANZI_STRUCTURES.map((s) => [s.code, s])
) as Record<HanziStructureCode, StructureMeta>;

export interface FormationMeta {
  code: HanziFormationCode;
  nameVi: string;
  nameZh: string;
  pinyin: string;
  badgeColor: string;
  summaryVi: string;
  howToRememberVi: string;
  equations: { parts: { glyph: string; label: string }[]; result: string; pinyin: string; vi: string }[];
  familyTip?: {
    title: string;
    base: string;
    basePinyin: string;
    members: { char: string; pinyin: string; radical: string; radicalMeaning: string; vi: string }[];
  };
}

export const CHARACTER_FORMATIONS: FormationMeta[] = [
  {
    code: 'p',
    nameVi: 'Chữ Tượng hình',
    nameZh: '象形字',
    pinyin: 'xiàng xíng zì',
    badgeColor: 'amber',
    summaryVi: 'Mô phỏng trực tiếp đường nét của sự vật có thật trong tự nhiên (mặt trời, núi non, sông nước, cây cối...).',
    howToRememberVi: 'Nhìn chữ và tưởng tượng ra bức tranh gốc — đây chính là các viên gạch nền tảng để ghép nên hàng nghìn chữ phức tạp hơn.',
    equations: [
      { parts: [{ glyph: '☀', label: 'Mặt trời tròn' }], result: '日', pinyin: 'rì', vi: 'ngày, mặt trời' },
      { parts: [{ glyph: '🌙', label: 'Trăng khuyết' }], result: '月', pinyin: 'yuè', vi: 'tháng, mặt trăng' },
      { parts: [{ glyph: '⛰', label: 'Ba đỉnh núi' }], result: '山', pinyin: 'shān', vi: 'núi' },
      { parts: [{ glyph: '🌳', label: 'Thân & cành' }], result: '木', pinyin: 'mù', vi: 'cây gỗ' },
      { parts: [{ glyph: '🔥', label: 'Ngọn lửa' }], result: '火', pinyin: 'huǒ', vi: 'lửa' },
      { parts: [{ glyph: '💧', label: 'Dòng nước' }], result: '水', pinyin: 'shuǐ', vi: 'nước' },
    ],
  },
  {
    code: 's',
    nameVi: 'Chữ Chỉ sự',
    nameZh: '指事字',
    pinyin: 'zhǐ shì zì',
    badgeColor: 'indigo',
    summaryVi: 'Dùng các nét chấm, gạch đơn giản để chỉ ra vị trí hoặc ý niệm trừu tượng không vẽ thành hình cụ thể được.',
    howToRememberVi: 'Quan sát xem nét nhấn ngắn (一 hoặc 丶) được đặt ở đâu: ở trên là "trên", ở dưới là "dưới", ở gốc cây là "gốc", ở ngọn cây là "ngọn".',
    equations: [
      { parts: [{ glyph: '一', label: 'Mặt đất' }, { glyph: '丄', label: 'Trên vạch' }], result: '上', pinyin: 'shàng', vi: 'bên trên' },
      { parts: [{ glyph: '一', label: 'Mặt đất' }, { glyph: '丅', label: 'Dưới vạch' }], result: '下', pinyin: 'xià', vi: 'bên dưới' },
      { parts: [{ glyph: '木', label: 'Cái cây' }, { glyph: '一', label: 'Vạch ở gốc' }], result: '本', pinyin: 'běn', vi: 'gốc rễ, quyển' },
      { parts: [{ glyph: '木', label: 'Cái cây' }, { glyph: '一', label: 'Vạch ở ngọn' }], result: '末', pinyin: 'mò', vi: 'phần ngọn, cuối' },
      { parts: [{ glyph: '口', label: 'Ô vuông' }, { glyph: '丨', label: 'Nét giữa' }], result: '中', pinyin: 'zhōng', vi: 'chính giữa' },
    ],
  },
  {
    code: 'i',
    nameVi: 'Chữ Hội ý',
    nameZh: '会意字',
    pinyin: 'huì yì zì',
    badgeColor: 'jade',
    summaryVi: 'Ghép 2 hay nhiều bộ phận có nghĩa lại với nhau để tạo nên một ý nghĩa mới hoàn toàn hợp lý.',
    howToRememberVi: 'Hãy kể một câu chuyện ngắn từ các thành phần: người tựa vào cây là nghỉ ngơi, mặt trời và mặt trăng cạnh nhau là sáng tỏ!',
    equations: [
      { parts: [{ glyph: '日', label: 'Mặt trời' }, { glyph: '月', label: 'Mặt trăng' }], result: '明', pinyin: 'míng', vi: 'sáng tỏ' },
      { parts: [{ glyph: '亻', label: 'Người' }, { glyph: '木', label: 'Cây gỗ' }], result: '休', pinyin: 'xiū', vi: 'nghỉ ngơi' },
      { parts: [{ glyph: '女', label: 'Phụ nữ' }, { glyph: '子', label: 'Con cái' }], result: '好', pinyin: 'hǎo', vi: 'tốt đẹp' },
      { parts: [{ glyph: '木', label: 'Cây' }, { glyph: '木', label: 'Cây' }], result: '林', pinyin: 'lín', vi: 'khu rừng' },
      { parts: [{ glyph: '人', label: 'Người' }, { glyph: '木', label: 'Cây' }], result: '从', pinyin: 'cóng', vi: 'đi theo, từ' },
      { parts: [{ glyph: '小', label: 'Nhỏ' }, { glyph: '大', label: 'Lớn' }], result: '尖', pinyin: 'jiān', vi: 'đầu nhọn' },
    ],
  },
  {
    code: 'f',
    nameVi: 'Chữ Hình thanh',
    nameZh: '形声字',
    pinyin: 'xíng shēng zì',
    badgeColor: 'cinnabar',
    summaryVi: 'Chiếm tới hơn 80% chữ Hán hiện đại! Một phần BIỂU NGHĨA (chỉ nhóm chủ đề) ghép với một phần GỢI ÂM (gợi ý cách đọc gần giống).',
    howToRememberVi: 'Mẹo học siêu nhanh: nhớ 1 chữ gốc gợi âm, bạn sẽ suy ra cả chùm 4–6 chữ mới bằng cách đổi bộ thủ biểu nghĩa!',
    equations: [
      { parts: [{ glyph: '女', label: 'Nghĩa: phụ nữ' }, { glyph: '马', label: 'Âm: mǎ' }], result: '妈', pinyin: 'mā', vi: 'mẹ' },
      { parts: [{ glyph: '口', label: 'Nghĩa: miệng' }, { glyph: '马', label: 'Âm: mǎ' }], result: '吗', pinyin: 'ma', vi: 'không? (hỏi)' },
      { parts: [{ glyph: '讠', label: 'Nghĩa: lời nói' }, { glyph: '吾', label: 'Âm: wú' }], result: '语', pinyin: 'yǔ', vi: 'ngôn ngữ' },
      { parts: [{ glyph: '氵', label: 'Nghĩa: nước' }, { glyph: '每', label: 'Âm: měi' }], result: '海', pinyin: 'hǎi', vi: 'biển cả' },
    ],
    familyTip: {
      title: 'Ví dụ chùm chữ cùng phần gợi âm "青" (qīng)',
      base: '青',
      basePinyin: 'qīng',
      members: [
        { char: '请', pinyin: 'qǐng', radical: '讠', radicalMeaning: 'Lời nói', vi: 'mời, xin' },
        { char: '晴', pinyin: 'qíng', radical: '日', radicalMeaning: 'Mặt trời', vi: 'trời nắng' },
        { char: '清', pinyin: 'qīng', radical: '氵', radicalMeaning: 'Nước', vi: 'trong sạch' },
        { char: '情', pinyin: 'qíng', radical: '忄', radicalMeaning: 'Cảm xúc', vi: 'tình cảm' },
        { char: '睛', pinyin: 'jīng', radical: '目', radicalMeaning: 'Mắt', vi: 'con ngươi' },
      ],
    },
  },
];

export const FORMATION_MAP: Record<HanziFormationCode, FormationMeta> = Object.fromEntries(
  CHARACTER_FORMATIONS.map((f) => [f.code, f])
) as Record<HanziFormationCode, FormationMeta>;

export interface StrokeInfo {
  id: string;
  group: 'basic' | 'compound';
  symbol: string;
  nameVi: string;
  nameZh: string;
  pinyin: string;
  directionVi: string;
  svgPath: string;
  startPoint: [number, number];
  endPoint: [number, number];
  examples: { char: string; pinyin: string; vi: string }[];
}

export const HANZI_STROKES: StrokeInfo[] = [
  // 8 nét cơ bản
  {
    id: 'heng',
    group: 'basic',
    symbol: '一',
    nameVi: 'Nét ngang',
    nameZh: '横',
    pinyin: 'héng',
    directionVi: 'Kéo thẳng từ trái sang phải, hơi chếch nhẹ lên trên một chút để chữ tự nhiên.',
    svgPath: 'M 12 33 L 52 30',
    startPoint: [12, 33],
    endPoint: [52, 30],
    examples: [
      { char: '一', pinyin: 'yī', vi: 'một' },
      { char: '二', pinyin: 'èr', vi: 'hai' },
      { char: '三', pinyin: 'sān', vi: 'ba' },
    ],
  },
  {
    id: 'shu',
    group: 'basic',
    symbol: '丨',
    nameVi: 'Nét sổ',
    nameZh: '竖',
    pinyin: 'shù',
    directionVi: 'Kéo thẳng đứng từ trên xuống dưới, giữ chắc tay để làm trục vững cho chữ.',
    svgPath: 'M 32 10 L 32 54',
    startPoint: [32, 10],
    endPoint: [32, 54],
    examples: [
      { char: '十', pinyin: 'shí', vi: 'mười' },
      { char: '中', pinyin: 'zhōng', vi: 'giữa' },
      { char: '干', pinyin: 'gān', vi: 'làm, khô' },
    ],
  },
  {
    id: 'pie',
    group: 'basic',
    symbol: '丿',
    nameVi: 'Nét phẩy',
    nameZh: '撇',
    pinyin: 'piě',
    directionVi: 'Kéo chéo mềm mại từ trên phải xuống dưới trái, vuốt mảnh dần ở cuối nét.',
    svgPath: 'M 46 12 Q 36 34 15 53',
    startPoint: [46, 12],
    endPoint: [15, 53],
    examples: [
      { char: '人', pinyin: 'rén', vi: 'người' },
      { char: '八', pinyin: 'bā', vi: 'tám' },
      { char: '千', pinyin: 'qiān', vi: 'nghìn' },
    ],
  },
  {
    id: 'na',
    group: 'basic',
    symbol: '乀',
    nameVi: 'Nét mác',
    nameZh: '捺',
    pinyin: 'nà',
    directionVi: 'Kéo xiên từ trên trái xuống dưới phải, nhấn đậm ở đoạn gần cuối rồi kéo nhọn ra.',
    svgPath: 'M 14 14 Q 28 34 52 50',
    startPoint: [14, 14],
    endPoint: [52, 50],
    examples: [
      { char: '大', pinyin: 'dà', vi: 'lớn' },
      { char: '天', pinyin: 'tiān', vi: 'trời, ngày' },
      { char: '木', pinyin: 'mù', vi: 'cây gỗ' },
    ],
  },
  {
    id: 'dian',
    group: 'basic',
    symbol: '丶',
    nameVi: 'Nét chấm',
    nameZh: '点',
    pinyin: 'diǎn',
    directionVi: 'Chấm ngắn gọn từ trên trái hơi nghiêng xuống dưới phải.',
    svgPath: 'M 25 22 Q 33 30 39 40',
    startPoint: [25, 22],
    endPoint: [39, 40],
    examples: [
      { char: '六', pinyin: 'liù', vi: 'sáu' },
      { char: '主', pinyin: 'zhǔ', vi: 'chủ, chính' },
      { char: '太', pinyin: 'tài', vi: 'quá, rất' },
    ],
  },
  {
    id: 'ti',
    group: 'basic',
    symbol: '㇀',
    nameVi: 'Nét hất',
    nameZh: '提',
    pinyin: 'tí',
    directionVi: 'Đặt bút phía dưới trái rồi hất nhanh chéo lên phía trên phải, đầu dày đuôi nhọn.',
    svgPath: 'M 14 48 L 50 20',
    startPoint: [14, 48],
    endPoint: [50, 20],
    examples: [
      { char: '我', pinyin: 'wǒ', vi: 'tôi' },
      { char: '打', pinyin: 'dǎ', vi: 'đánh' },
      { char: '冷', pinyin: 'lěng', vi: 'lạnh' },
    ],
  },
  {
    id: 'shugou',
    group: 'basic',
    symbol: '亅',
    nameVi: 'Nét sổ móc',
    nameZh: '竖钩',
    pinyin: 'shù gōu',
    directionVi: 'Kéo thẳng đứng xuống đáy rồi bật nhanh mũi móc nhỏ chéo lên bên trái.',
    svgPath: 'M 36 10 L 36 52 L 24 44',
    startPoint: [36, 10],
    endPoint: [24, 44],
    examples: [
      { char: '小', pinyin: 'xiǎo', vi: 'nhỏ' },
      { char: '水', pinyin: 'shuǐ', vi: 'nước' },
      { char: '来', pinyin: 'lái', vi: 'đến' },
    ],
  },
  {
    id: 'henggou',
    group: 'basic',
    symbol: '乛',
    nameVi: 'Nét ngang móc',
    nameZh: '横钩',
    pinyin: 'héng gōu',
    directionVi: 'Viết ngang từ trái sang phải, dừng nhẹ góc phải rồi móc chéo xuống trái.',
    svgPath: 'M 12 24 L 50 24 L 40 36',
    startPoint: [12, 24],
    endPoint: [40, 36],
    examples: [
      { char: '买', pinyin: 'mǎi', vi: 'mua' },
      { char: '字', pinyin: 'zì', vi: 'chữ viết' },
      { char: '写', pinyin: 'xiě', vi: 'viết' },
    ],
  },

  // 16 nét ghép & biến thể
  {
    id: 'hengzhe',
    group: 'compound',
    symbol: 'ㄱ',
    nameVi: 'Nét ngang gập',
    nameZh: '横折',
    pinyin: 'héng zhé',
    directionVi: 'Kéo ngang sang phải rồi bẻ góc gập thẳng xuống dưới (viết liền 1 nét không nhấc bút).',
    svgPath: 'M 14 18 L 48 18 L 45 50',
    startPoint: [14, 18],
    endPoint: [45, 50],
    examples: [
      { char: '口', pinyin: 'kǒu', vi: 'miệng' },
      { char: '日', pinyin: 'rì', vi: 'ngày' },
      { char: '五', pinyin: 'wǔ', vi: 'năm' },
    ],
  },
  {
    id: 'shuzhe',
    group: 'compound',
    symbol: '∟',
    nameVi: 'Nét sổ gập',
    nameZh: '竖折',
    pinyin: 'shù zhé',
    directionVi: 'Kéo sổ xuống dưới rồi bẻ góc ngang sang phải liền mạch trong 1 nét.',
    svgPath: 'M 18 14 L 18 46 L 50 44',
    startPoint: [18, 14],
    endPoint: [50, 44],
    examples: [
      { char: '山', pinyin: 'shān', vi: 'núi' },
      { char: '出', pinyin: 'chū', vi: 'đi ra' },
      { char: '医', pinyin: 'yī', vi: 'y học' },
    ],
  },
  {
    id: 'hengpie',
    group: 'compound',
    symbol: '㇇',
    nameVi: 'Nét ngang phẩy',
    nameZh: '横撇',
    pinyin: 'héng piě',
    directionVi: 'Kéo ngang ngắn sang phải rồi gập xiên phẩy dài xuống dưới trái.',
    svgPath: 'M 16 18 L 46 18 Q 34 38 14 52',
    startPoint: [16, 18],
    endPoint: [14, 52],
    examples: [
      { char: '又', pinyin: 'yòu', vi: 'lại nữa' },
      { char: '水', pinyin: 'shuǐ', vi: 'nước' },
      { char: '多', pinyin: 'duō', vi: 'nhiều' },
    ],
  },
  {
    id: 'piezhe',
    group: 'compound',
    symbol: '𠃋',
    nameVi: 'Nét phẩy gập',
    nameZh: '撇折',
    pinyin: 'piě zhé',
    directionVi: 'Kéo phẩy xuống trái rồi gấp ngang hơi hất lên sang phải.',
    svgPath: 'M 36 12 L 16 42 L 48 36',
    startPoint: [36, 12],
    endPoint: [48, 36],
    examples: [
      { char: '云', pinyin: 'yún', vi: 'đám mây' },
      { char: '去', pinyin: 'qù', vi: 'đi' },
      { char: '公', pinyin: 'gōng', vi: 'công cộng' },
    ],
  },
  {
    id: 'piedian',
    group: 'compound',
    symbol: '𡿨',
    nameVi: 'Nét phẩy chấm',
    nameZh: '撇点',
    pinyin: 'piě diǎn',
    directionVi: 'Phẩy ngắn xuống trái rồi gấp góc kéo nét chấm dài xuống dưới phải (đặc trưng chữ 女).',
    svgPath: 'M 34 10 L 18 34 L 46 52',
    startPoint: [34, 10],
    endPoint: [46, 52],
    examples: [
      { char: '女', pinyin: 'nǚ', vi: 'phụ nữ' },
      { char: '好', pinyin: 'hǎo', vi: 'tốt' },
      { char: '妈', pinyin: 'mā', vi: 'mẹ' },
    ],
  },
  {
    id: 'hengzhegou',
    group: 'compound',
    symbol: '𠃌',
    nameVi: 'Nét ngang gập móc',
    nameZh: '横折钩',
    pinyin: 'héng zhé gōu',
    directionVi: 'Viết ngang sang phải, gập sổ thẳng xuống rồi hất móc nhỏ sang trái.',
    svgPath: 'M 14 16 L 46 16 L 46 50 L 34 42',
    startPoint: [14, 16],
    endPoint: [34, 42],
    examples: [
      { char: '月', pinyin: 'yuè', vi: 'tháng' },
      { char: '同', pinyin: 'tóng', vi: 'cùng' },
      { char: '用', pinyin: 'yòng', vi: 'dùng' },
    ],
  },
  {
    id: 'shuwan',
    group: 'compound',
    symbol: '㇄',
    nameVi: 'Nét sổ cong',
    nameZh: '竖弯',
    pinyin: 'shù wān',
    directionVi: 'Kéo sổ xuống, uốn tròn mềm ở góc rồi kéo ngang ngắn sang phải (không móc).',
    svgPath: 'M 20 14 L 20 38 Q 20 48 32 48 L 48 48',
    startPoint: [20, 14],
    endPoint: [48, 48],
    examples: [
      { char: '四', pinyin: 'sì', vi: 'bốn' },
      { char: '西', pinyin: 'xī', vi: 'tây' },
      { char: '酒', pinyin: 'jiǔ', vi: 'rượu' },
    ],
  },
  {
    id: 'shuwangou',
    group: 'compound',
    symbol: '乚',
    nameVi: 'Nét sổ cong móc',
    nameZh: '竖弯钩',
    pinyin: 'shù wān gōu',
    directionVi: 'Kéo sổ xuống, uốn tròn sang ngang phải rồi hất thẳng móc lên trên.',
    svgPath: 'M 18 12 L 18 38 Q 18 48 30 48 L 48 48 L 48 35',
    startPoint: [18, 12],
    endPoint: [48, 35],
    examples: [
      { char: '七', pinyin: 'qī', vi: 'bảy' },
      { char: '儿', pinyin: 'ér', vi: 'con trẻ' },
      { char: '也', pinyin: 'yě', vi: 'cũng' },
    ],
  },
  {
    id: 'wangou',
    group: 'compound',
    symbol: '㇁',
    nameVi: 'Nét cong móc',
    nameZh: '弯钩',
    pinyin: 'wān gōu',
    directionVi: 'Hơi vòng cung sang phải rồi thu về giữa dưới và móc nhẹ sang trái.',
    svgPath: 'M 28 12 Q 42 30 34 52 L 22 44',
    startPoint: [28, 12],
    endPoint: [22, 44],
    examples: [
      { char: '家', pinyin: 'jiā', vi: 'nhà' },
      { char: '狗', pinyin: 'gǒu', vi: 'con chó' },
      { char: '猫', pinyin: 'māo', vi: 'con mèo' },
    ],
  },
  {
    id: 'xiegou',
    group: 'compound',
    symbol: '㇂',
    nameVi: 'Nét nghiêng móc',
    nameZh: '斜钩',
    pinyin: 'xié gōu',
    directionVi: 'Kéo chéo hơi võng từ trên trái xuống dưới phải rồi hất thẳng móc lên trên.',
    svgPath: 'M 18 10 Q 28 36 46 52 L 49 38',
    startPoint: [18, 10],
    endPoint: [49, 38],
    examples: [
      { char: '我', pinyin: 'wǒ', vi: 'tôi' },
      { char: '找', pinyin: 'zhǎo', vi: 'tìm' },
      { char: '钱', pinyin: 'qián', vi: 'tiền' },
    ],
  },
  {
    id: 'wogou',
    group: 'compound',
    symbol: '㇃',
    nameVi: 'Nét nằm móc',
    nameZh: '卧钩',
    pinyin: 'wò gōu',
    directionVi: 'Uốn cong nằm ngang như chiếc thuyền nhỏ rồi bật móc hướng về tâm trên.',
    svgPath: 'M 14 28 Q 22 49 48 44 L 44 32',
    startPoint: [14, 28],
    endPoint: [44, 32],
    examples: [
      { char: '心', pinyin: 'xīn', vi: 'trái tim' },
      { char: '您', pinyin: 'nín', vi: 'ngài, bạn' },
      { char: '想', pinyin: 'xiǎng', vi: 'nhớ, nghĩ' },
    ],
  },
  {
    id: 'shuti',
    group: 'compound',
    symbol: 'し',
    nameVi: 'Nét sổ hất',
    nameZh: '竖提',
    pinyin: 'shù tí',
    directionVi: 'Kéo sổ thẳng đứng xuống rồi hất chéo lên góc trên bên phải.',
    svgPath: 'M 22 12 L 22 50 L 46 34',
    startPoint: [22, 12],
    endPoint: [46, 34],
    examples: [
      { char: '很', pinyin: 'hěn', vi: 'rất' },
      { char: '长', pinyin: 'cháng', vi: 'dài' },
      { char: '以', pinyin: 'yǐ', vi: 'để, bằng' },
    ],
  },
  {
    id: 'hengzheti',
    group: 'compound',
    symbol: '㇊',
    nameVi: 'Nét ngang gập hất',
    nameZh: '横折提',
    pinyin: 'héng zhé tí',
    directionVi: 'Kéo ngang ngắn, gập sổ thẳng xuống rồi hất lên phải (nét đặc trưng của bộ 讠).',
    svgPath: 'M 14 22 L 32 22 L 32 49 L 50 35',
    startPoint: [14, 22],
    endPoint: [50, 35],
    examples: [
      { char: '请', pinyin: 'qǐng', vi: 'mời' },
      { char: '话', pinyin: 'huà', vi: 'lời nói' },
      { char: '语', pinyin: 'yǔ', vi: 'ngôn ngữ' },
    ],
  },
  {
    id: 'hengzhewangou',
    group: 'compound',
    symbol: '⺄',
    nameVi: 'Nét ngang gập cong móc',
    nameZh: '横斜钩',
    pinyin: 'héng xié gōu',
    directionVi: 'Kéo ngang sang phải, uốn chéo xuống phải theo cung mềm rồi móc thẳng lên.',
    svgPath: 'M 12 18 L 36 18 Q 36 42 50 50 L 52 36',
    startPoint: [12, 18],
    endPoint: [52, 36],
    examples: [
      { char: '风', pinyin: 'fēng', vi: 'gió' },
      { char: '几', pinyin: 'jǐ', vi: 'mấy' },
      { char: '飞', pinyin: 'fēi', vi: 'bay' },
    ],
  },
  {
    id: 'hengzhezhepie',
    group: 'compound',
    symbol: '㇋',
    nameVi: 'Nét ngang phẩy cong móc',
    nameZh: '横折折撇',
    pinyin: 'héng zhé zhé piě',
    directionVi: 'Ngang gập phẩy xuống, bẻ ngang nhỏ rồi phẩy mềm xuống trái (nét đặc trưng của bộ 辶).',
    svgPath: 'M 14 16 L 34 16 L 22 30 L 38 30 Q 32 44 16 52',
    startPoint: [14, 16],
    endPoint: [16, 52],
    examples: [
      { char: '这', pinyin: 'zhè', vi: 'này' },
      { char: '进', pinyin: 'jìn', vi: 'vào' },
      { char: '过', pinyin: 'guò', vi: 'qua' },
    ],
  },
  {
    id: 'shuzhezhegou',
    group: 'compound',
    symbol: '㇉',
    nameVi: 'Nét sổ gập gập móc',
    nameZh: '竖折折钩',
    pinyin: 'shù zhé zhé gōu',
    directionVi: 'Sổ xuống, gập ngang sang phải, gập sổ xuống tiếp rồi móc nhỏ sang trái.',
    svgPath: 'M 22 12 L 22 30 L 46 30 L 44 52 L 32 44',
    startPoint: [22, 12],
    endPoint: [32, 44],
    examples: [
      { char: '马', pinyin: 'mǎ', vi: 'con ngựa' },
      { char: '鸟', pinyin: 'niǎo', vi: 'con chim' },
      { char: '号', pinyin: 'hào', vi: 'số, ngày' },
    ],
  },
];

export interface StrokeOrderRuleMeta {
  id: string;
  order: number;
  titleVi: string;
  titleZh: string;
  pinyin: string;
  summaryVi: string;
  tipVi: string;
  examples: { char: string; pinyin: string; vi: string }[];
}

export const STROKE_ORDER_RULES: StrokeOrderRuleMeta[] = [
  {
    id: 'horiz_vert',
    order: 1,
    titleVi: 'Ngang trước, sổ sau',
    titleZh: '先横后竖',
    pinyin: 'xiān héng hòu shù',
    summaryVi: 'Khi nét ngang và nét sổ giao nhau, luôn viết nét ngang trước rồi mới kéo nét sổ cắt xuống sau.',
    tipVi: 'Mẹo nhớ: dựng xà ngang xong mới đóng trụ đứng (với ngoại lệ nhỏ ở chữ 土/王/干 khi viết nét ngang đáy cuối cùng).',
    examples: [
      { char: '十', pinyin: 'shí', vi: 'mười' },
      { char: '干', pinyin: 'gān', vi: 'làm, khô' },
      { char: '丰', pinyin: 'fēng', vi: 'phong phú' },
      { char: '木', pinyin: 'mù', vi: 'cây gỗ' },
    ],
  },
  {
    id: 'pie_na',
    order: 2,
    titleVi: 'Phẩy trước, mác sau',
    titleZh: '先撇后捺',
    pinyin: 'xiān piě hòu nà',
    summaryVi: 'Khi nét phẩy (trái) và nét mác (phải) gặp nhau, viết nét phẩy xiên trái trước rồi mới viết nét mác xiên phải.',
    tipVi: 'Cách viết này giúp trọng tâm chữ ổn định như hai chân đứng vững trên mặt đất.',
    examples: [
      { char: '人', pinyin: 'rén', vi: 'người' },
      { char: '八', pinyin: 'bā', vi: 'tám' },
      { char: '大', pinyin: 'dà', vi: 'lớn' },
      { char: '天', pinyin: 'tiān', vi: 'trời, ngày' },
    ],
  },
  {
    id: 'top_bottom',
    order: 3,
    titleVi: 'Trên trước, dưới sau',
    titleZh: '从上到下',
    pinyin: 'cóng shàng dào xià',
    summaryVi: 'Với chữ có các phần xếp tầng theo chiều dọc, hoàn thành lần lượt từ tầng trên cùng xuống tầng đáy.',
    tipVi: 'Áp dụng cho mọi chữ kết cấu Trên–Dưới (⿱) và Trên–Giữa–Dưới (⿳).',
    examples: [
      { char: '三', pinyin: 'sān', vi: 'ba' },
      { char: '是', pinyin: 'shì', vi: 'là' },
      { char: '早', pinyin: 'zǎo', vi: 'sáng sớm' },
      { char: '高', pinyin: 'gāo', vi: 'cao' },
    ],
  },
  {
    id: 'left_right',
    order: 4,
    titleVi: 'Trái trước, phải sau',
    titleZh: '从左到右',
    pinyin: 'cóng zuǒ dào yòu',
    summaryVi: 'Với chữ ghép ngang gồm nhiều bộ phận đứng cạnh nhau, viết trọn bộ bên trái rồi mới sang bên phải.',
    tipVi: 'Áp dụng cho đại đa số chữ kết cấu Trái–Phải (⿰) và Trái–Giữa–Phải (⿲).',
    examples: [
      { char: '你', pinyin: 'nǐ', vi: 'bạn' },
      { char: '好', pinyin: 'hǎo', vi: 'tốt' },
      { char: '妈', pinyin: 'mā', vi: 'mẹ' },
      { char: '谢', pinyin: 'xiè', vi: 'cảm ơn' },
    ],
  },
  {
    id: 'outside_inside',
    order: 5,
    titleVi: 'Ngoài trước, trong sau',
    titleZh: '先外后内',
    pinyin: 'xiān wài hòu nèi',
    summaryVi: 'Với chữ có khung bao phía trên hoặc ba phía mở đáy, dựng khung bao bên ngoài trước rồi mới điền lõi bên trong.',
    tipVi: 'Ngoại lệ quan trọng: chữ có bộ 辶, 廴 ở trái–dưới (như 这, 进, 建) thì viết lõi bên trong TRƯỚC rồi mới kéo 辶/廴 sau cùng!',
    examples: [
      { char: '同', pinyin: 'tóng', vi: 'cùng' },
      { char: '问', pinyin: 'wèn', vi: 'hỏi' },
      { char: '月', pinyin: 'yuè', vi: 'tháng' },
      { char: '风', pinyin: 'fēng', vi: 'gió' },
    ],
  },
  {
    id: 'enter_close',
    order: 6,
    titleVi: 'Vào trong trước, đóng cửa sau',
    titleZh: '先里头后封口',
    pinyin: 'xiān lǐ tou hòu fēng kǒu',
    summaryVi: 'Với chữ có khung kín bốn phía, vẽ khung trái–trên–phải, điền trọn nội dung bên trong rồi mới đóng kín nét ngang đáy cuối cùng.',
    tipVi: 'Mẹo nhớ dễ thương: mời người vào nhà xong rồi mới đóng cửa lại!',
    examples: [
      { char: '国', pinyin: 'guó', vi: 'quốc gia' },
      { char: '回', pinyin: 'huí', vi: 'quay về' },
      { char: '日', pinyin: 'rì', vi: 'ngày' },
      { char: '四', pinyin: 'sì', vi: 'bốn' },
    ],
  },
  {
    id: 'center_sides',
    order: 7,
    titleVi: 'Giữa trước, hai bên sau',
    titleZh: '先中间后两边',
    pinyin: 'xiān zhōng jiān hòu liǎng biān',
    summaryVi: 'Khi chữ đối xứng qua một trục thẳng ở giữa, viết phần trục giữa trước để định vị cân bằng rồi mới thêm hai cánh trái–phải.',
    tipVi: 'Nhờ cố định trục giữa trước, chữ sẽ đứng ngay ngắn và hai bên không bị lệch kích thước.',
    examples: [
      { char: '小', pinyin: 'xiǎo', vi: 'nhỏ' },
      { char: '水', pinyin: 'shuǐ', vi: 'nước' },
      { char: '办', pinyin: 'bàn', vi: 'làm việc' },
      { char: '少', pinyin: 'shǎo', vi: 'ít' },
    ],
  },
  {
    id: 'dot_rule',
    order: 8,
    titleVi: 'Quy tắc nét chấm',
    titleZh: '点笔规则',
    pinyin: 'diǎn bǐ guī zé',
    summaryVi: 'Nét chấm ở trên đỉnh hoặc bên trái trên cùng viết ĐẦU TIÊN (như 主, 门, 广); nét chấm ở góc trên–phải hoặc bên trong viết SAU CÙNG (như 我, 书, 玉).',
    tipVi: 'Chỉ cần nhớ 2 vị trí: chấm đỉnh/trái → viết đầu tiên; chấm góc phải/trong → viết cuối cùng.',
    examples: [
      { char: '主', pinyin: 'zhǔ', vi: 'chủ (chấm đầu)' },
      { char: '门', pinyin: 'mén', vi: 'cửa (chấm đầu)' },
      { char: '我', pinyin: 'wǒ', vi: 'tôi (chấm cuối)' },
      { char: '玉', pinyin: 'yù', vi: 'ngọc (chấm cuối)' },
    ],
  },
];

export const RULE_MAP: Record<string, StrokeOrderRuleMeta> = Object.fromEntries(
  STROKE_ORDER_RULES.map((r) => [r.id, r])
);

export interface RuleQuizItem {
  char: string;
  pinyin: string;
  vi: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const RULE_QUIZ_BANK: RuleQuizItem[] = [
  {
    char: '国',
    pinyin: 'guó',
    vi: 'quốc gia',
    question: 'Khi viết chữ 国 (quốc gia), nét nào được viết CUỐI CÙNG?',
    options: ['Nét ngang đáy đóng kín khung', 'Nét sổ bên trái', 'Nét chấm trong chữ 玉', 'Nét ngang trên cùng'],
    answerIndex: 0,
    explanation: 'Áp dụng quy tắc "Vào trong trước, đóng cửa sau": viết xong chữ 玉 bên trong rồi mới đóng nét ngang đáy của khung 囗.',
  },
  {
    char: '小',
    pinyin: 'xiǎo',
    vi: 'nhỏ',
    question: 'Chữ 小 (nhỏ) áp dụng quy tắc bút thuận đặc trưng nào?',
    options: ['Giữa trước, hai bên sau', 'Trái trước, phải sau', 'Vào trong trước, đóng cửa sau', 'Phẩy trước, mác sau'],
    answerIndex: 0,
    explanation: 'Chữ 小 đối xứng qua trục giữa, nên viết nét sổ móc ở giữa trước rồi mới chấm bên trái và bên phải.',
  },
  {
    char: '十',
    pinyin: 'shí',
    vi: 'mười',
    question: 'Trong chữ 十 (mười), bạn phải viết nét nào trước?',
    options: ['Nét ngang trước, nét sổ sau', 'Nét sổ trước, nét ngang sau', 'Viết nét nào trước cũng được', 'Nét phẩy trước, nét mác sau'],
    answerIndex: 0,
    explanation: 'Quy tắc vàng số 1: khi ngang và sổ giao nhau, viết nét ngang (一) trước rồi kéo sổ (丨) sau.',
  },
  {
    char: '这',
    pinyin: 'zhè',
    vi: 'này, đây',
    question: 'Khi viết chữ 这 (này), phần nào được viết TRƯỚC?',
    options: ['Phần lõi 文 bên trong', 'Bộ di chuyển 辶 bên ngoài', 'Nét mác dài ở đáy trước', 'Nét chấm của 辶 trước'],
    answerIndex: 0,
    explanation: 'Đây là ngoại lệ quan trọng với bộ 辶 và 廴: luôn viết phần lõi bên trong (文) trước, rồi mới kéo 辶 ôm ngoài sau cùng.',
  },
  {
    char: '人',
    pinyin: 'rén',
    vi: 'người',
    question: 'Thứ tự đúng khi viết chữ 人 (người) là gì?',
    options: ['Phẩy (丿) trước, mác (乀) sau', 'Mác (乀) trước, phẩy (丿) sau', 'Ngang trước, sổ sau', 'Giữa trước, hai bên sau'],
    answerIndex: 0,
    explanation: 'Áp dụng quy tắc "Phẩy trước, mác sau" để giữ cân bằng hai chân của chữ.',
  },
  {
    char: '我',
    pinyin: 'wǒ',
    vi: 'tôi',
    question: 'Nét chấm (丶) ở góc trên bên phải chữ 我 được viết lúc nào?',
    options: ['Viết cuối cùng', 'Viết đầu tiên', 'Viết ngay sau nét ngang', 'Viết trước nét nghiêng móc'],
    answerIndex: 0,
    explanation: 'Theo quy tắc nét chấm: nét chấm nằm ở góc trên–phải hoặc bên trong (như 我, 书, 玉) luôn viết cuối cùng.',
  },
  {
    char: '门',
    pinyin: 'mén',
    vi: 'cửa',
    question: 'Trong chữ 门 (cửa), nét nào đặt bút ĐẦU TIÊN?',
    options: ['Nét chấm ở góc trên bên trái', 'Nét sổ thẳng bên trái', 'Nét ngang gập móc bên phải', 'Không có nét chấm'],
    answerIndex: 0,
    explanation: 'Theo quy tắc nét chấm: nét chấm trên đỉnh hoặc trên–trái (như 门, 主, 广) luôn viết đầu tiên.',
  },
  {
    char: '同',
    pinyin: 'tóng',
    vi: 'cùng',
    question: 'Chữ 同 (cùng) tuân theo quy tắc chính nào?',
    options: ['Ngoài trước, trong sau', 'Trong trước, ngoài sau', 'Đóng cửa trước, vào trong sau', 'Dưới trước, trên sau'],
    answerIndex: 0,
    explanation: 'Khung 冂 mở đáy nên vẽ khung ngoài trước, sau đó mới viết 一 và 口 bên trong.',
  },
  {
    char: '水',
    pinyin: 'shuǐ',
    vi: 'nước',
    question: 'Với chữ 水 (nước), nét đầu tiên bạn cần viết là gì?',
    options: ['Nét sổ móc ở chính giữa', 'Nét ngang phẩy bên trái', 'Nét phẩy nhỏ bên phải', 'Nét mác bên phải'],
    answerIndex: 0,
    explanation: 'Chữ 水 áp dụng quy tắc "Giữa trước, hai bên sau": vẽ nét sổ móc trục giữa trước, rồi đến cánh trái, cánh phải.',
  },
  {
    char: '你',
    pinyin: 'nǐ',
    vi: 'bạn',
    question: 'Chữ 你 (bạn) được viết theo trình tự nào?',
    options: ['Bộ Người (亻) trái trước, phần 尔 phải sau', 'Phần 尔 phải trước, bộ Người (亻) trái sau', 'Nét ở đáy trước', 'Nét giữa của 尔 trước rồi mới đến 亻'],
    answerIndex: 0,
    explanation: 'Chữ kết cấu Trái–Phải (⿰) luôn viết trọn bộ bên trái (亻) trước rồi mới sang phải (尔).',
  },
];
