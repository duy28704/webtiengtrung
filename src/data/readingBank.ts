import type { HSKLevel, PassageAnswerItem, ReadingSubQuestion, WordBankOption } from '../types';

export interface CuratedPassageCloze {
  id: string;
  level: HSKLevel;
  title: string;
  /** Length must be answers.length + 1 (segments between blanks) */
  segments: string[];
  pinyin: string;
  vi: string;
  wordBank: WordBankOption[];
  answers: PassageAnswerItem[];
}

export interface CuratedReadingComp {
  id: string;
  level: HSKLevel;
  title: string;
  passageZh: string;
  passagePinyin: string;
  passageVi: string;
  subQuestions: ReadingSubQuestion[];
}

export const CURATED_PASSAGE_CLOZE: CuratedPassageCloze[] = [
  // ==================== HSK 1 (2) ====================
  {
    id: 'pc1-1',
    level: 1,
    title: 'Một ngày của Minh An',
    segments: [
      '我叫明安，是越南人。我每天早上七点起床，八点',
      '学校学习汉语。中午十二点，我和朋友在商店旁边',
      '午饭。我喜欢喝热',
      '，不喝咖啡。晚上九点，我在家看书，十一点睡觉。',
    ],
    pinyin: 'Wǒ jiào Míng’ān, shì Yuènán rén. Wǒ měitiān zǎoshang qī diǎn qǐchuáng, bā diǎn qù xuéxiào xuéxí Hànyǔ. Zhōngwǔ shí’èr diǎn, wǒ hé péngyou zài shāngdiàn pángbiān chī wǔfàn. Wǒ xǐhuan hē rè chá, bù hē kāfēi. Wǎnshang jiǔ diǎn, wǒ zài jiā kànshū, shíyī diǎn shuìjiào.',
    vi: 'Tôi tên Minh An, là người Việt Nam. Mỗi sáng 7 giờ tôi thức dậy, 8 giờ đi đến trường học tiếng Trung. 12 giờ trưa tôi và bạn ăn trưa bên cạnh cửa hàng. Tôi thích uống trà nóng, không uống cà phê. 9 giờ tối tôi ở nhà đọc sách, 11 giờ đi ngủ.',
    wordBank: [
      { key: 'A', word: '去', pinyin: 'qù' },
      { key: 'B', word: '吃', pinyin: 'chī' },
      { key: 'C', word: '茶', pinyin: 'chá' },
      { key: 'D', word: '买', pinyin: 'mǎi' },
    ],
    answers: [
      { answer: '去', explanation: 'Cụm "去学校" = đi đến trường học.' },
      { answer: '吃', explanation: 'Cụm "吃午饭" = ăn bữa trưa.' },
      { answer: '茶', explanation: 'Vế sau nói "không uống cà phê", nên đồ uống nóng thích hợp là "茶" (trà).' },
    ],
  },
  {
    id: 'pc1-2',
    level: 1,
    title: 'Gia đình nhỏ của tôi',
    segments: [
      '我家有四',
      '人：爸爸、妈妈、妹妹和我。爸爸是医生，他在医院',
      '。妈妈是老师，她在学校教书。妹妹今年十',
      '，她很喜欢学习。我爱我的家！',
    ],
    pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, mèimei hé wǒ. Bàba shì yīshēng, tā zài yīyuàn gōngzuò. Māma shì lǎoshī, tā zài xuéxiào jiāoshū. Mèimei jīnnián shí suì, tā hěn xǐhuan xuéxí. Wǒ ài wǒ de jiā!',
    vi: 'Nhà tôi có 4 người: bố, mẹ, em gái và tôi. Bố là bác sĩ, làm việc ở bệnh viện. Mẹ là giáo viên, dạy ở trường. Em gái năm nay 10 tuổi, rất thích học. Tôi yêu gia đình mình!',
    wordBank: [
      { key: 'A', word: '口', pinyin: 'kǒu' },
      { key: 'B', word: '工作', pinyin: 'gōngzuò' },
      { key: 'C', word: '岁', pinyin: 'suì' },
      { key: 'D', word: '杯', pinyin: 'bēi' },
    ],
    answers: [
      { answer: '口', explanation: 'Lượng từ chuẩn cho số thành viên gia đình là "口".' },
      { answer: '工作', explanation: '"在医院工作" = làm việc ở bệnh viện.' },
      { answer: '岁', explanation: 'Đơn vị nói tuổi tác là "岁".' },
    ],
  },

  // ==================== HSK 2 (2) ====================
  {
    id: 'pc2-1',
    level: 2,
    title: 'Chuyến đi công viên cuối tuần',
    segments: [
      '这个周末天气很好，不冷也不热。我',
      '和好朋友一起去新开的公园拍照。公园',
      '我家有点儿远，所以我们坐',
      '去。公园里的花真漂亮，我们玩得非常开心。',
    ],
    pinyin: 'Zhège zhōumò tiānqì hěn hǎo, bù lěng yě bú rè. Wǒ dǎsuàn hé hǎo péngyou yìqǐ qù xīn kāi de gōngyuán pāizhào. Gōngyuán lí wǒ jiā yǒudiǎnr yuǎn, suǒyǐ wǒmen zuò dìtiě qù. Gōngyuán lǐ de huā zhēn piàoliang, wǒmen wán de fēicháng kāixīn.',
    vi: 'Cuối tuần này thời tiết rất đẹp, không lạnh cũng không nóng. Tôi dự định cùng bạn thân đến công viên mới mở chụp ảnh. Công viên cách nhà tôi hơi xa nên chúng tôi đi tàu điện ngầm. Hoa trong công viên rất đẹp, chúng tôi chơi cực kỳ vui.',
    wordBank: [
      { key: 'A', word: '打算', pinyin: 'dǎsuàn' },
      { key: 'B', word: '离', pinyin: 'lí' },
      { key: 'C', word: '地铁', pinyin: 'dìtiě' },
      { key: 'D', word: '便宜', pinyin: 'piányi' },
    ],
    answers: [
      { answer: '打算', explanation: '"打算 + hành động" diễn đạt dự định.' },
      { answer: '离', explanation: 'Dùng "离" khi nói khoảng cách giữa hai địa điểm.' },
      { answer: '地铁', explanation: '"坐地铁" = đi tàu điện ngầm.' },
    ],
  },
  {
    id: 'pc2-2',
    level: 2,
    title: 'Thói quen sống lành mạnh',
    segments: [
      '以前我每天晚上都睡得很晚，',
      '早上起床很累。后来我生病了，医生说我',
      '早睡早起，还要多',
      '。现在我每天跑步半小时，身体比以前舒服多了。',
    ],
    pinyin: 'Yǐqián wǒ měitiān wǎnshang dōu shuì de hěn wǎn, suǒyǐ zǎoshang qǐchuáng hěn lèi. Hòulái wǒ shēngbìng le, yīshēng shuō wǒ yīnggāi zǎo shuì zǎo qǐ, hái yào duō yùndòng. Xiànzài wǒ měitiān pǎobù bàn xiǎoshí, shēntǐ bǐ yǐqián shūfu duō le.',
    vi: 'Trước đây mỗi tối tôi đều ngủ muộn nên sáng dậy rất mệt. Sau đó tôi bị ốm, bác sĩ bảo tôi nên ngủ sớm dậy sớm và vận động nhiều. Giờ mỗi ngày tôi chạy bộ nửa tiếng, cơ thể khỏe hơn trước nhiều.',
    wordBank: [
      { key: 'A', word: '所以', pinyin: 'suǒyǐ' },
      { key: 'B', word: '应该', pinyin: 'yīnggāi' },
      { key: 'C', word: '运动', pinyin: 'yùndòng' },
      { key: 'D', word: '但是', pinyin: 'dànshì' },
    ],
    answers: [
      { answer: '所以', explanation: 'Mối quan hệ nguyên nhân (ngủ muộn) → kết quả (sáng mệt) dùng "所以".' },
      { answer: '应该', explanation: 'Lời khuyên của bác sĩ dùng "应该" (nên).' },
      { answer: '运动', explanation: 'Câu sau nhắc tới "chạy bộ mỗi ngày" nên từ hợp nhất là "运动".' },
    ],
  },

  // ==================== HSK 3 (2) ====================
  {
    id: 'pc3-1',
    level: 3,
    title: 'Bí quyết học tốt tiếng Trung',
    segments: [
      '很多朋友问我怎么提高汉语水平。其实方法很简单：',
      '每天坚持练习，才能慢慢进步。我每天一边听中文播客，',
      '记新词。',
      '遇到不懂的地方，就马上去查词典或者问老师。这样坚持半年，你一定更有信心！',
    ],
    pinyin: 'Hěn duō péngyou wèn wǒ zěnme tígāo Hànyǔ shuǐpíng. Qíshí fāngfǎ hěn jiǎndān: zhǐyǒu měitiān jiānchí liànxí, cái néng mànmàn jìnbù. Wǒ měitiān yìbiān tīng Zhōngwén bōkè, yìbiān jì xīncí. Rúguǒ yùdào bù dǒng de dìfang, jiù mǎshàng qù chá cídiǎn huòzhě wèn lǎoshī.',
    vi: 'Nhiều bạn hỏi tôi làm sao nâng cao trình độ tiếng Trung. Thật ra cách rất đơn giản: chỉ khi kiên trì luyện mỗi ngày mới tiến bộ dần. Mỗi ngày tôi vừa nghe podcast tiếng Trung vừa ghi từ mới. Nếu gặp chỗ không hiểu thì tra từ điển hoặc hỏi giáo viên ngay. Kiên trì nửa năm như vậy chắc chắn bạn sẽ tự tin hơn!',
    wordBank: [
      { key: 'A', word: '只有', pinyin: 'zhǐyǒu' },
      { key: 'B', word: '一边', pinyin: 'yìbiān' },
      { key: 'C', word: '如果', pinyin: 'rúguǒ' },
      { key: 'D', word: '虽然', pinyin: 'suīrán' },
    ],
    answers: [
      { answer: '只有', explanation: 'Đi cặp với "才能" phía sau dùng "只有".' },
      { answer: '一边', explanation: 'Hai hành động đồng thời dùng "一边…一边…".' },
      { answer: '如果', explanation: 'Đi cặp với "就" chỉ giả thiết dùng "如果".' },
    ],
  },
  {
    id: 'pc3-2',
    level: 3,
    title: 'Trải nghiệm ẩm thực phố cổ',
    segments: [
      '上个月我去西安旅游，对那里的历史和饮食',
      '非常感兴趣。小巷子里的小吃',
      '便宜，而且味道特别棒。虽然排队花了不少时间，但我',
      '觉得很值得，下次还想再去一次。',
    ],
    pinyin: 'Shàng ge yuè wǒ qù Xī’ān lǚyóu, duì nàlǐ de lìshǐ hé yǐnshí wénhuà fēicháng gǎn xìngqù. Xiǎo xiàngzi lǐ de xiǎochī bùjǐn piányi, érqiě wèidào tèbié bàng. Suīrán páiduì huā le bùshǎo shíjiān, dàn wǒ háishi juéde hěn zhídé.',
    vi: 'Tháng trước tôi đi du lịch Tây An và đặc biệt thích văn hóa lịch sử lẫn ẩm thực ở đó. Món ăn vặt trong ngõ nhỏ không chỉ rẻ mà vị còn cực ngon. Tuy xếp hàng tốn khá nhiều thời gian nhưng tôi vẫn thấy rất đáng, lần sau còn muốn quay lại.',
    wordBank: [
      { key: 'A', word: '文化', pinyin: 'wénhuà' },
      { key: 'B', word: '不仅', pinyin: 'bùjǐn' },
      { key: 'C', word: '还是', pinyin: 'háishi' },
      { key: 'D', word: '马上', pinyin: 'mǎshàng' },
    ],
    answers: [
      { answer: '文化', explanation: 'Cụm "饮食文化" = văn hóa ẩm thực.' },
      { answer: '不仅', explanation: 'Đi cặp với "而且" tạo câu tăng tiến.' },
      { answer: '还是', explanation: 'Kết hợp với "虽然…但…" nhấn mạnh "vẫn thấy đáng".' },
    ],
  },

  // ==================== HSK 4 (2) ====================
  {
    id: 'pc4-1',
    level: 4,
    title: 'Thanh toán số và thói quen mới',
    segments: [
      '',
      '互联网科技的发展，移动支付如今变得相当',
      '。无论是商场购物还是菜市场买菜，人们都可以用手机扫码付款。这样不仅大大提高了交易',
      '，也避免了找零钱的麻烦。不过大家也要注意保护个人信息，',
      '遇到网络诈骗。',
    ],
    pinyin: 'Suízhe hùliánwǎng kējì de fāzhǎn, yídòng zhīfù rújīn biàn de xiāngdāng pǔbiàn. Wúlùn shì shāngchǎng gòuwù háishi càishìchǎng mǎicài, rénmen dōu kěyǐ yòng shǒujī sǎomǎ fùkuǎn. Zhèyàng bùjǐn dàdà tígāo le jiāoyì xiàolǜ, yě bìmiǎn le zhǎo língqián de máfan. Búguò dàjiā yě yào zhùyì bǎohù gèrén xìnxī, yǐmiǎn yùdào wǎngluò zhàpiàn.',
    vi: 'Cùng với sự phát triển của công nghệ Internet, thanh toán di động hiện đã trở nên khá phổ biến. Dù mua ở trung tâm thương mại hay chợ, mọi người đều quét mã trả tiền. Điều này vừa nâng cao hiệu suất giao dịch, vừa đỡ phiền thối tiền lẻ. Tuy nhiên cần bảo vệ thông tin cá nhân để tránh lừa đảo mạng.',
    wordBank: [
      { key: 'A', word: '随着', pinyin: 'suízhe' },
      { key: 'B', word: '普遍', pinyin: 'pǔbiàn' },
      { key: 'C', word: '效率', pinyin: 'xiàolǜ' },
      { key: 'D', word: '以免', pinyin: 'yǐmiǎn' },
      { key: 'E', word: '否则', pinyin: 'fǒuzé' },
    ],
    answers: [
      { answer: '随着', explanation: 'Giới từ "随着…" mở đầu bối cảnh biến đổi song hành.' },
      { answer: '普遍', explanation: '"相当普遍" = khá phổ biến.' },
      { answer: '效率', explanation: '"提高交易效率" = nâng cao hiệu suất giao dịch.' },
      { answer: '以免', explanation: '"以免 + hậu quả xấu" = để tránh bị lừa đảo.' },
    ],
  },
  {
    id: 'pc4-2',
    level: 4,
    title: 'Đọc sách mỗi tối',
    segments: [
      '现在不少人下班后习惯刷短视频，但我觉得',
      '沉迷手机，不如留出半小时安静阅读。阅读不仅能丰富知识、',
      '眼界，还能让浮躁的心情慢慢平静下来。一开始可能觉得难坚持，但养成习惯后，你',
      '会觉得一天不看书少了点什么。',
    ],
    pinyin: 'Xiànzài bùshǎo rén xiàbān hòu xíguàn shuā duǎn shìpín, dàn wǒ juéde yǔqí chénmí shǒujī, bùrú liúchū bàn xiǎoshí ānjìng yuèdú. Yuèdú bùjǐn néng fēngfù zhīshi, kāikuò yǎnjiè, hái néng ràng fúzào de xīnqíng mànmàn píngjìng xiàlái. Yì kāishǐ kěnéng juéde nán jiānchí, dàn yǎngchéng xíguàn hòu, nǐ fǎn’ér huì juéde yì tiān bú kànshū shǎo le diǎn shénme.',
    vi: 'Hiện nay nhiều người sau giờ làm hay lướt video ngắn, nhưng tôi thấy thay vì mải mê điện thoại chi bằng dành nửa tiếng đọc sách yên tĩnh. Đọc không chỉ giúp giàu kiến thức, mở rộng tầm nhìn mà còn làm tâm trí lắng dịu. Lúc đầu có thể khó kiên trì, nhưng thành thói quen rồi bạn trái lại sẽ thấy thiếu thiếu nếu một ngày không đọc.',
    wordBank: [
      { key: 'A', word: '与其', pinyin: 'yǔqí' },
      { key: 'B', word: '开阔', pinyin: 'kāikuò' },
      { key: 'C', word: '反而', pinyin: 'fǎn’ér' },
      { key: 'D', word: '因为', pinyin: 'yīnwèi' },
    ],
    answers: [
      { answer: '与其', explanation: 'Cặp so sánh lựa chọn "与其…不如…".' },
      { answer: '开阔', explanation: 'Cụm cố định "开阔眼界".' },
      { answer: '反而', explanation: 'Kết quả trái ngược dự đoán ban đầu dùng "反而".' },
    ],
  },

  // ==================== HSK 5 (2) ====================
  {
    id: 'pc5-1',
    level: 5,
    title: 'Giao lưu đa văn hóa nơi công sở',
    segments: [
      '在全球化趋势下，跨文化团队越来越常见。由于成员的背景不同，合作初期',
      '会出现一些沟通摩擦。此时若互相指责，',
      '太不理智了。我们应当尊重',
      '，并通过坦诚交流建立长久的信任。唯有如此，团队才能发挥最大潜力。',
    ],
    pinyin: 'Zài quánqiúhuà qūshì xià, kuà wénhuà tuánduì yuèláiyuè chángjiàn. Yóuyú chéngyuán de bèijǐng bùtóng, hézuò chūqī nánmiǎn huì chūxiàn yìxiē gōutōng mócā. Cǐshí ruò hùxiāng zhǐzé, wèimiǎn tài bù lǐzhì le. Wǒmen yīngdāng zūnzhòng chāyì, bìng tōngguò tǎnchéng jiāoliú jiànlì chángjiǔ de xìnrèn.',
    vi: 'Trong xu hướng toàn cầu hóa, đội ngũ đa văn hóa ngày càng phổ biến. Do nền tảng khác nhau, đầu hợp tác khó tránh khỏi va chạm giao tiếp. Lúc này nếu đổ lỗi cho nhau thì e là thiếu lý trí. Chúng ta nên tôn trọng khác biệt và xây dựng niềm tin dài lâu qua trao đổi chân thành.',
    wordBank: [
      { key: 'A', word: '难免', pinyin: 'nánmiǎn' },
      { key: 'B', word: '未免', pinyin: 'wèimiǎn' },
      { key: 'C', word: '差异', pinyin: 'chāyì' },
      { key: 'D', word: '鉴于', pinyin: 'jiànyú' },
    ],
    answers: [
      { answer: '难免', explanation: '"难免" = khó tránh khỏi do hoàn cảnh khách quan.' },
      { answer: '未免', explanation: '"未免" = nhận xét chủ quan "e là hơi quá".' },
      { answer: '差异', explanation: '"尊重差异" = tôn trọng sự khác biệt.' },
    ],
  },
  {
    id: 'pc5-2',
    level: 5,
    title: 'Quản trị áp lực thời hiện đại',
    segments: [
      '现代职场竞争激烈，许多人长期处于高压状态。其实，合理安排休闲时间非常',
      '身心平衡。工作之余适度运动，能够有效',
      '积累的焦虑感。',
      '面临多大的挑战，学会停下来自我反思并调整心态，才是走得更远的关键。',
    ],
    pinyin: 'Xiàndài zhíchǎng jìngzhēng jīliè, xǔduō rén chángqī chǔyú gāoyā zhuàngtài. Qíshí, hélǐ ānpái xiūxián shíjiān fēicháng yǒuzhù yú shēnxīn pínghéng. Gōngzuò zhīyú shìdù yùndòng, nénggòu yǒuxiào huǎnjiě jīlěi de jiāolǜgǎn. Wúlùn miànlín duō dà de tiǎozhàn, xuéhuì tíng xiàlái zìwǒ fǎnsī bìng tiáozhěng xīntài, cái shì zǒu de gèng yuǎn de guānjiàn.',
    vi: 'Cạnh tranh công sở hiện đại gay gắt khiến nhiều người chịu áp lực kéo dài. Thật ra sắp xếp nghỉ ngơi hợp lý rất giúp ích cho cân bằng thân tâm. Vận động vừa phải sau giờ làm giúp giảm hiệu quả lo âu tích tụ. Dù đối mặt thách thức lớn đến đâu, biết dừng lại tự suy ngẫm và điều chỉnh tâm thế mới là chìa khóa đi xa.',
    wordBank: [
      { key: 'A', word: '有助于', pinyin: 'yǒuzhù yú' },
      { key: 'B', word: '缓解', pinyin: 'huǎnjiě' },
      { key: 'C', word: '无论', pinyin: 'wúlùn' },
      { key: 'D', word: '宁可', pinyin: 'nìngkě' },
    ],
    answers: [
      { answer: '有助于', explanation: '"有助于 + mục tiêu tích cực" = có ích cho.' },
      { answer: '缓解', explanation: '"缓解焦虑感" = làm dịu cảm giác lo âu.' },
      { answer: '无论', explanation: 'Cặp "无论…才/都…" = bất kể…' },
    ],
  },

  // ==================== HSK 6 (2) ====================
  {
    id: 'pc6-1',
    level: 6,
    title: 'Đổi mới sáng tạo và thực chứng',
    segments: [
      '真正的学术创新',
      '凭空臆想，而是建立在长期观察与确凿实证之上。一项新假说',
      '新颖引人注目，但在经过严密论证之前，学者仍需保持审慎态度。科研突破难以',
      '，唯有脚踏实地、',
      '，方能不断逼近真理。',
    ],
    pinyin: 'Zhēnzhèng de xuéshù chuàngxīn bìngfēi píngkōng yìxiǎng, érshì jiànlì zài chángqī guānchá yǔ quèzáo shízhèng zhīshàng. Yí xiàng xīn jiǎshuō gùrán xīnyǐng yǐnrén zhùmù, dàn zài jīngguò yánmì lùnzhèng zhīqián, xuézhě réng xū bǎochí shěnshèn tàidù. Kēyán tūpò nányǐ yícù’érjiù, wéiyǒu jiǎotàshídì, xúnxùjiànjìn, fāng néng búduàn bījìn zhēnlǐ.',
    vi: 'Đổi mới học thuật thật sự không hề là suy đoán viển vông mà đặt trên quan sát lâu dài và thực chứng xác thực. Một giả thuyết mới tuy mới lạ thu hút, nhưng trước khi được lập luận chặt chẽ, học giả vẫn cần thận trọng. Đột phá khoa học khó thành ngay tức thì, chỉ có vững bước tuần tự mới tiến gần tới chân lý.',
    wordBank: [
      { key: 'A', word: '并非', pinyin: 'bìngfēi' },
      { key: 'B', word: '固然', pinyin: 'gùrán' },
      { key: 'C', word: '一蹴而就', pinyin: 'yícù’érjiù' },
      { key: 'D', word: '循序渐进', pinyin: 'xúnxùjiànjìn' },
      { key: 'E', word: '同舟共济', pinyin: 'tóngzhōu gòngjì' },
    ],
    answers: [
      { answer: '并非', explanation: 'Cặp "并非…而是…" phủ định để khẳng định bản chất.' },
      { answer: '固然', explanation: 'Cặp nhượng bộ học thuật "固然…但…".' },
      { answer: '一蹴而就', explanation: '"难以一蹴而就" = khó thành công trong một bước.' },
      { answer: '循序渐进', explanation: 'Đi song song với "脚踏实地" chỉ tiến hành từng bước vững chắc.' },
    ],
  },
  {
    id: 'pc6-2',
    level: 6,
    title: 'Di sản thủ công trong đời sống đương đại',
    segments: [
      '传统手工艺',
      '着几代匠人的心血与智慧，然而在工业化浪潮下一度陷入困境。如今，这些珍贵技艺',
      '通过现代设计重新融入日常生活，从而',
      '新的生命力。当古老韵味与当代审美实现有机融合，文化便能在传承与创新中',
      '。',
    ],
    pinyin: 'Chuántǒng shǒugōngyì chéngzàizhe jǐ dài jiàngrén de xīnxuè yǔ zhìhuì, rán’ér zài gōngyèhuà làngcháo xià yídù xiànrù kùnjìng. Rújīn, zhèxiē zhēnguì jìyì jídài tōngguò xiàndài shèjì chóngxīn róngrù rìcháng shēnghuó, cóng’ér huànfā xīn de shēngmìnglì. Dāng gǔlǎo yùnwèi yǔ dāngdài shěnměi shíxiàn yǒujī rónghé, wénhuà biàn néng zài chuánchéng yǔ chuàngxīn zhōng shēngshēng bùxī.',
    vi: 'Thủ công truyền thống mang giữ tâm huyết và trí tuệ nhiều đời nghệ nhân, song trước làn sóng công nghiệp từng gặp khó. Nay những kỹ nghệ quý ấy rất cần hòa vào đời sống thường ngày qua thiết kế hiện đại để bừng lên sức sống mới. Khi nét xưa hòa quyện thẩm mỹ nay, văn hóa sẽ trường tồn qua kế thừa và sáng tạo.',
    wordBank: [
      { key: 'A', word: '承载', pinyin: 'chéngzài' },
      { key: 'B', word: '亟待', pinyin: 'jídài' },
      { key: 'C', word: '焕发', pinyin: 'huànfā' },
      { key: 'D', word: '生生不息', pinyin: 'shēngshēng bùxī' },
      { key: 'E', word: '遏制', pinyin: 'èzhì' },
    ],
    answers: [
      { answer: '承载', explanation: '"承载着心血与智慧" = lưu giữ/mang chứa.' },
      { answer: '亟待', explanation: '"亟待" = đang rất cần gấp.' },
      { answer: '焕发', explanation: '"焕发新的生命力" = bừng lên sức sống mới.' },
      { answer: '生生不息', explanation: '"生生不息" = sinh sôi trường tồn mãi.' },
    ],
  },
];

export const CURATED_READING_COMP: CuratedReadingComp[] = [
  // ==================== HSK 1 (2) ====================
  {
    id: 'rc1-1',
    level: 1,
    title: 'Buổi sáng đi học của Lan',
    passageZh: '我叫小兰，今年十九岁，是大学生。我每天早上六点半起床，喝一杯牛奶，吃一点儿面包。七点半我和朋友一起去学校。今天上午九点我有汉语课，下午没有课，我想去商店买一件新衣服。',
    passagePinyin: 'Wǒ jiào Xiǎolán, jīnnián shíjiǔ suì, shì dàxuéshēng. Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng, hē yì bēi niúnǎi, chī yìdiǎnr miànbāo. Qī diǎn bàn wǒ hé péngyou yìqǐ qù xuéxiào. Jīntiān shàngwǔ jiǔ diǎn wǒ yǒu Hànyǔ kè, xiàwǔ méiyǒu kè, wǒ xiǎng qù shāngdiàn mǎi yí jiàn xīn yīfu.',
    passageVi: 'Tôi tên Tiểu Lan, năm nay 19 tuổi, là sinh viên đại học. Mỗi sáng 6 giờ rưỡi tôi thức dậy, uống một ly sữa, ăn chút bánh mì. 7 giờ rưỡi tôi đi học cùng bạn. 9 giờ sáng nay tôi có tiết tiếng Trung, buổi chiều không có tiết nên tôi muốn ra cửa hàng mua một chiếc áo mới.',
    subQuestions: [
      {
        id: 'q1',
        question: '小兰每天几点起床？',
        questionPinyin: 'Xiǎolán měitiān jǐ diǎn qǐchuáng?',
        options: ['六点', '六点半', '七点半', '九点'],
        answer: '六点半',
        explanation: 'Câu thứ hai nói rõ: 每天早上六点半起床.',
      },
      {
        id: 'q2',
        question: '小兰今天上午有什么课？',
        questionPinyin: 'Xiǎolán jīntiān shàngwǔ yǒu shénme kè?',
        options: ['英语课', '汉语课', '体育课', '没有课'],
        answer: '汉语课',
        explanation: 'Đoạn văn nói: 今天上午九点我有汉语课.',
      },
      {
        id: 'q3',
        question: '小兰下午想做什么？',
        questionPinyin: 'Xiǎolán xiàwǔ xiǎng zuò shénme?',
        options: ['去医院', '在家睡觉', '去商店买衣服', '喝热茶'],
        answer: '去商店买衣服',
        explanation: 'Câu cuối nêu: 我想去商店买一件新衣服.',
      },
    ],
  },
  {
    id: 'rc1-2',
    level: 1,
    title: 'Quán ăn ngon gần nhà',
    passageZh: '我家前面有一个小饭馆。这家饭馆不大，但是很干净，菜也很好吃。我爸爸妈妈星期六经常去那里吃晚饭。我最喜欢那里的牛肉面和热茶，一共只要三十块。',
    passagePinyin: 'Wǒ jiā qiánmian yǒu yí ge xiǎo fànguǎn. Zhè jiā fànguǎn bú dà, dànshì hěn gānjìng, cài yě hěn hǎochī. Wǒ bàba māma xīngqīliù jīngcháng qù nàlǐ chī wǎnfàn. Wǒ zuì xǐhuan nàlǐ de niúròumiàn hé rè chá, yígòng zhǐ yào sānshí kuài.',
    passageVi: 'Phía trước nhà tôi có một quán ăn nhỏ. Quán không lớn nhưng rất sạch sẽ, món ăn cũng rất ngon. Bố mẹ tôi thứ Bảy hay đến đó ăn tối. Tôi thích nhất mì bò và trà nóng ở đó, tổng cộng chỉ mất 30 tệ.',
    subQuestions: [
      {
        id: 'q1',
        question: '饭馆在哪里？',
        questionPinyin: 'Fànguǎn zài nǎlǐ?',
        options: ['学校前面', '我家前面', '商店后面', '医院旁边'],
        answer: '我家前面',
        explanation: 'Câu đầu nói: 我家前面有一个小饭馆.',
      },
      {
        id: 'q2',
        question: '“我”最喜欢吃什么？',
        questionPinyin: '“Wǒ” zuì xǐhuan chī shénme?',
        options: ['苹果', '牛肉面', '米饭', '面包'],
        answer: '牛肉面',
        explanation: 'Câu cuối nói: 我最喜欢那里的牛肉面和热茶.',
      },
      {
        id: 'q3',
        question: '牛肉面和热茶一共多少钱？',
        questionPinyin: 'Niúròumiàn hé rè chá yígòng duōshao qián?',
        options: ['十块', '二十块', '三十块', '四十块'],
        answer: '三十块',
        explanation: 'Đoạn văn nói rõ: 一共只要三十块.',
      },
    ],
  },

  // ==================== HSK 2 (2) ====================
  {
    id: 'rc2-1',
    level: 2,
    title: 'Kế hoạch du lịch mùa hè',
    passageZh: '今年夏天，小王打算和哥哥一起去北京旅游。他们以前没去过北京，所以准备了很多东西，还提前买了火车票。坐火车虽然比坐飞机慢一点儿，但是便宜多了，还可以看外面的风景。',
    passagePinyin: 'Jīnnián xiàtiān, Xiǎowáng dǎsuàn hé gēge yìqǐ qù Běijīng lǚyóu. Tāmen yǐqián méi qùguo Běijīng, suǒyǐ zhǔnbèi le hěn duō dōngxi, hái tíqián mǎi le huǒchēpiào. Zuò huǒchē suīrán bǐ zuò fēijī màn yìdiǎnr, dànshì piányi duō le, hái kěyǐ kàn wàimiàn de fēngjǐng.',
    passageVi: 'Mùa hè năm nay, Tiểu Vương dự định đi du lịch Bắc Kinh cùng anh trai. Trước đây họ chưa từng đến Bắc Kinh nên đã chuẩn bị nhiều đồ và mua vé tàu hỏa trước. Đi tàu tuy chậm hơn máy bay một chút nhưng rẻ hơn nhiều, lại ngắm được cảnh bên ngoài.',
    subQuestions: [
      {
        id: 'q1',
        question: '小王和谁去北京旅游？',
        options: ['同学', '哥哥', '老师', '朋友'],
        answer: '哥哥',
        explanation: 'Đoạn văn nói: 和哥哥一起去北京旅游.',
      },
      {
        id: 'q2',
        question: '他们打算怎么去北京？',
        options: ['坐飞机', '坐地铁', '坐火车', '开车'],
        answer: '坐火车',
        explanation: 'Họ đã mua vé tàu hỏa trước (提前买了火车票).',
      },
      {
        id: 'q3',
        question: '为什么他们选择坐火车？',
        options: ['因为比飞机快', '因为便宜而且能看风景', '因为机场太远', '因为天气不好'],
        answer: '因为便宜而且能看风景',
        explanation: 'Câu cuối giải thích: 便宜多了，还可以看外面的风景.',
      },
    ],
  },
  {
    id: 'rc2-2',
    level: 2,
    title: 'Đổi áo ở cửa hàng',
    passageZh: '昨天我在网上买了一件白衣服，一百五十块。今天衣服到了，我觉得这件有点儿小，而且白色容易脏。所以我去旁边的商店换了一件黑色的。这件黑衣服虽然贵了二十块，但是穿起来非常舒服。',
    passagePinyin: 'Zuótiān wǒ zài wǎngshàng mǎi le yí jiàn bái yīfu, yìbǎi wǔshí kuài. Jīntiān yīfu dào le, wǒ juéde zhè jiàn yǒudiǎnr xiǎo, érqiě báisè róngyì zāng. Suǒyǐ wǒ qù pángbiān de shāngdiàn huàn le yí jiàn hēisè de. Zhè jiàn hēi yīfu suīrán guì le èrshí kuài, dànshì chuān qǐlái fēicháng shūfu.',
    passageVi: 'Hôm qua tôi mua online một cái áo trắng giá 150 tệ. Hôm nay hàng tới, tôi thấy hơi nhỏ lại màu trắng dễ bẩn. Nên tôi ra cửa hàng bên cạnh đổi sang áo màu đen. Áo đen tuy đắt hơn 20 tệ nhưng mặc rất thoải mái.',
    subQuestions: [
      {
        id: 'q1',
        question: '那件白衣服多少钱？',
        options: ['一百二', '一百五', '一百七', '二百'],
        answer: '一百五',
        explanation: 'Câu đầu nêu rõ giá áo trắng là 150 tệ.',
      },
      {
        id: 'q2',
        question: '他为什么换掉白衣服？',
        options: ['太贵了', '太长了', '有点儿小而且容易脏', '颜色不好看'],
        answer: '有点儿小而且容易脏',
        explanation: 'Lý do ở câu 2: 有点儿小，而且白色容易脏.',
      },
      {
        id: 'q3',
        question: '那件黑衣服多少钱？',
        options: ['一百三十块', '一百五十块', '一百七十块', '两百块'],
        answer: '一百七十块',
        explanation: '150 + 20 = 170 tệ.',
      },
    ],
  },

  // ==================== HSK 3 (2) ====================
  {
    id: 'rc3-1',
    level: 3,
    title: 'Niềm vui từ thói quen chạy bộ',
    passageZh: '一年以前，李明每天下班后都只喜欢坐在沙发上看电视，很少运动。后来他发现自己容易累，睡眠也不太好。于是他决定从每天跑步十五分钟开始改变。刚开始腿很酸，但他没有放弃。现在他不仅瘦了不少，而且精神越来越好，还交到了很多爱运动的新朋友。',
    passagePinyin: 'Yì nián yǐqián, Lǐ Míng měitiān xiàbān hòu dōu zhǐ xǐhuan zuò zài shāfā shàng kàn diànshì, hěn shǎo yùndòng. Hòulái tā fāxiàn zìjǐ róngyì lèi, shuìmián yě bú tài hǎo. Yúshì tā juédìng cóng měitiān pǎobù shíwǔ fēnzhōng kāishǐ gǎibiàn. Gāng kāishǐ tuǐ hěn suān, dàn tā méiyǒu fàngqì. Xiànzài tā bùjǐn shòu le bùshǎo, érqiě jīngshén yuèláiyuè hǎo, hái jiāodào le hěn duō ài yùndòng de xīn péngyou.',
    passageVi: 'Một năm trước, Lý Minh tan làm chỉ thích ngồi ghế sofa xem TV, rất ít vận động. Sau đó anh thấy dễ mệt và ngủ không ngon. Thế là anh quyết định thay đổi từ việc chạy bộ 15 phút mỗi ngày. Mới đầu chân rất mỏi nhưng anh không bỏ cuộc. Giờ anh không những gầy đi nhiều mà tinh thần càng tốt hơn, còn kết giao thêm nhiều bạn mới mê thể thao.',
    subQuestions: [
      {
        id: 'q1',
        question: '李明为什么决定开始跑步？',
        options: ['为了参加比赛', '因为容易累、睡不好', '因为医生要求', '为了省钱'],
        answer: '因为容易累、睡不好',
        explanation: 'Câu 2 nói rõ: 发现自己容易累，睡眠也不太好.',
      },
      {
        id: 'q2',
        question: '他刚开始跑步时遇到了什么困难？',
        options: ['下雨不能跑', '腿很酸', '没有跑鞋', '找不到朋友'],
        answer: '腿很酸',
        explanation: 'Câu 4 nói: 刚开始腿很酸，但他没有放弃.',
      },
      {
        id: 'q3',
        question: '这段话告诉我们什么？',
        options: ['看电视很健康', '坚持运动带来很多好处', '跑步一定要很快', '晚上不能运动'],
        answer: '坚持运动带来很多好处',
        explanation: 'Ý chính ca ngợi lợi ích của kiên trì vận động.',
      },
    ],
  },
  {
    id: 'rc3-2',
    level: 3,
    title: 'Buổi họp dời lịch',
    passageZh: '各位同事：原定于今天下午三点召开的项目讨论会，由于王经理临时要去机场接重要客户，现改为明天上午十点在三楼会议室举行。请大家提前把各自的任务报告准备好，并在明天九点半前发到我的邮箱里。谢谢大家的配合！',
    passagePinyin: 'Gèwèi tóngshì: yuándìng yú jīntiān xiàwǔ sān diǎn zhàokāi de xiàngmù tǎolùnhuì, yóuyú Wáng jīnglǐ línshí yào qù jīchǎng jiē zhòngyào kèhù, xiàn gǎiwéi míngtiān shàngwǔ shí diǎn zài sān lóu huìyìshì jǔxíng. Qǐng dàjiā tíqián bǎ gèzì de rènwu bàogào zhǔnbèi hǎo, bìng zài míngtiān jiǔ diǎn bàn qián fā dào wǒ de yóuxiāng lǐ.',
    passageVi: 'Các đồng nghiệp thân mến: Cuộc họp thảo luận dự án dự kiến lúc 3 giờ chiều nay, do giám đốc Vương đột xuất phải ra sân bay đón khách quan trọng nên nay đổi sang 10 giờ sáng mai tại phòng họp tầng 3. Vui lòng chuẩn bị sẵn báo cáo và gửi vào email của tôi trước 9 giờ rưỡi sáng mai. Cảm ơn mọi người!',
    subQuestions: [
      {
        id: 'q1',
        question: '会议为什么改时间？',
        options: ['会议室被借用了', '王经理要去接客户', '大家没准备好', '外面下大雨'],
        answer: '王经理要去接客户',
        explanation: 'Nêu ngay sau "由于": 王经理临时要去机场接重要客户.',
      },
      {
        id: 'q2',
        question: '新的会议地点在哪里？',
        options: ['一楼大厅', '机场', '三楼会议室', '王经理办公室'],
        answer: '三楼会议室',
        explanation: 'Thông báo ghi rõ: 在三楼会议室举行.',
      },
      {
        id: 'q3',
        question: '任务报告最晚什么时候要发？',
        options: ['今天下午三点', '明天上午九点半前', '明天上午十点后', '下周一'],
        answer: '明天上午九点半前',
        explanation: 'Thông báo yêu cầu: 在明天九点半前发到我的邮箱里.',
      },
    ],
  },

  // ==================== HSK 4 (2) ====================
  {
    id: 'rc4-1',
    level: 4,
    title: 'Quản lý thời gian thông minh',
    passageZh: '很多人总觉得一天时间不够用，每天忙得团团转，却还是完不成重要任务。其实，问题往往不是时间太少，而是缺乏合理规划。如果每天早上先花十分钟列出三件最核心的工作，并优先处理它们，同时关掉不必要的消息提醒以免分心，你会发现工作效率竟然提高了一倍。与其熬夜加班补进度，不如白天集中注意力。',
    passagePinyin: 'Hěn duō rén zǒng juéde yì tiān shíjiān bú gòu yòng, měitiān máng de tuántuánzhuàn, què háishi wán bu chéng zhòngyào rènwu. Qíshí, wèntí wǎngwǎng bú shì shíjiān tài shǎo, érshì quēfá hélǐ guīhuà. Rúguǒ měitiān zǎoshang xiān huā shí fēnzhōng lièchū sān jiàn zuì héxīn de gōngzuò, bìng yōuxiān chǔlǐ tāmen, tóngshí guāndiào bú bìyào de xiāoxi tíxǐng yǐmiǎn fēnxīn, nǐ huì fāxiàn gōngzuò xiàolǜ jìngrán tígāo le yí bèi.',
    passageVi: 'Nhiều người luôn thấy một ngày không đủ thời gian, bận tối mắt nhưng vẫn chẳng xong việc quan trọng. Thực ra vấn đề không phải thiếu thời gian mà thiếu quy hoạch hợp lý. Nếu mỗi sáng dành 10 phút liệt kê 3 việc cốt lõi nhất, ưu tiên xử lý và tắt thông báo không cần thiết để tránh mất tập trung, hiệu suất có thể tăng gấp đôi. Thay vì thức khuya tăng ca chi bằng ban ngày tập trung cao độ.',
    subQuestions: [
      {
        id: 'q1',
        question: '作者认为很多人完不成任务的主要原因是？',
        options: ['时间真的太少', '缺乏合理规划', '任务太难', '工资太低'],
        answer: '缺乏合理规划',
        explanation: 'Câu 2 khẳng định: 问题往往不是时间太少，而是缺乏合理规划.',
      },
      {
        id: 'q2',
        question: '为什么要关掉不必要的消息提醒？',
        options: ['为了省电', '以免分散注意力', '避免老板联系', '让手机更快'],
        answer: '以免分散注意力',
        explanation: 'Nêu rõ: 关掉不必要的消息提醒以免分心.',
      },
      {
        id: 'q3',
        question: '作者最赞成哪种做法？',
        options: ['每天熬夜加班', '白天集中精力完成核心任务', '同时做十件事', '把所有工作留到周末'],
        answer: '白天集中精力完成核心任务',
        explanation: 'Câu cuối: 与其熬夜加班补进度，不如白天集中注意力.',
      },
    ],
  },
  {
    id: 'rc4-2',
    level: 4,
    title: 'Giá trị của lời xin lỗi chân thành',
    passageZh: '在日常交往中，误会几乎难以完全避免。很多人犯错后担心丢面子，宁愿选择沉默或者找借口。然而，沉默非但不能解决问题，反而会让对方心生不满，伤害彼此的感情。其实，只要勇于承认错误并耐心沟通，大多数人都会选择理解和原谅。真诚的态度往往比完美的解释更有力量。',
    passagePinyin: 'Zài rìcháng jiāowǎng zhōng, wùhuì jīhū nányǐ wánquán bìmiǎn. Hěn duō rén fàncuò hòu dānxīn diū miànzi, nìngyuàn xuǎnzé chénmò huòzhě zhǎo jièkǒu. Rán’ér, chénmò fēidàn bù néng jiějué wèntí, fǎn’ér huì ràng duìfāng xīnshēng bùmǎn, shānghài bǐcǐ de gǎnqíng. Qíshí, zhǐyào yǒngyú chéngrèn cuòwù bìng nàixīn gōutōng, dà duōshù rén dōu huì xuǎnzé lǐjiě hé yuánliàng.',
    passageVi: 'Trong giao tiếp hằng ngày, hiểu lầm khó tránh khỏi hoàn toàn. Nhiều người sau khi sai sợ mất mặt nên chọn im lặng hoặc tìm cớ. Song im lặng chẳng những không giải quyết được mà trái lại khiến đối phương bất mãn, làm tổn thương tình cảm. Thực ra chỉ cần dũng cảm nhận lỗi và kiên nhẫn trao đổi, đa số đều sẽ cảm thông và tha thứ.',
    subQuestions: [
      {
        id: 'q1',
        question: '很多人在犯错后为什么选择沉默？',
        options: ['不知道自己错了', '担心丢面子', '太忙没空说话', '想换新朋友'],
        answer: '担心丢面子',
        explanation: 'Câu 2: 担心丢面子，宁愿选择沉默或者找借口.',
      },
      {
        id: 'q2',
        question: '犯错后一直找借口会带来什么后果？',
        options: ['立刻消除误会', '伤害彼此感情', '赢得大家尊重', '让对方更开心'],
        answer: '伤害彼此感情',
        explanation: 'Câu 3: 让对方心生不满，伤害彼此的感情.',
      },
      {
        id: 'q3',
        question: '作者最强调哪种沟通品质？',
        options: ['完美的借口', '真诚的态度', '大声争辩', '长久沉默'],
        answer: '真诚的态度',
        explanation: 'Câu cuối: 真诚的态度往往比完美的解释更有力量.',
      },
    ],
  },

  // ==================== HSK 5 (2) ====================
  {
    id: 'rc5-1',
    level: 5,
    title: 'Trí tuệ nhân tạo và giá trị con người',
    passageZh: '近年来，人工智能在数据分析、翻译与文案生成等领域展现出惊人效率，不少人因此焦虑自己的职业会被迅速取代。然而，冷静审视不难发现，技术真正擅长的是处理规律性、重复性的任务；而在复杂伦理判断、深度跨文化沟通以及富有温度的情感共鸣方面，机器依然难以企及人类。对职场人而言，与其陷入恐慌，不如主动拥抱工具，将精力投入到培养创造力与解决开放性问题的核心能力上。',
    passagePinyin: 'Jìnnián lái, réngōng zhìnéng zài shùjù fēnxī, fānyì yǔ wén’àn shēngchéng děng lǐngyù zhǎnxiàn chū jīngrén xiàolǜ, bùshǎo rén yīncǐ jiāolǜ zìjǐ de zhíyè huì bèi xùnsù qǔdài. Rán’ér, lěngjìng shěnshì bù nán fāxiàn, jìshù zhēnzhèng shàncháng de shì chǔlǐ guīlǜxìng, chóngfùxìng de rènwu.',
    passageVi: 'Những năm gần đây, AI thể hiện hiệu suất đáng kinh ngạc trong phân tích dữ liệu, dịch thuật và viết nội dung, khiến nhiều người lo sợ bị thay thế. Song nhìn nhận bình tĩnh sẽ thấy công nghệ giỏi nhất ở việc có quy luật lặp lại; còn ở phán đoán đạo đức phức tạp, giao tiếp đa văn hóa sâu và sự đồng cảm ấm áp, máy móc vẫn khó sánh bằng con người. Thay vì hoang mang, hãy chủ động dùng công cụ và rèn luyện tư duy sáng tạo.',
    subQuestions: [
      {
        id: 'q1',
        question: '人工智能目前最擅长处理哪类任务？',
        options: ['复杂伦理判断', '规律性、重复性任务', '深度情感共鸣', '跨文化外交'],
        answer: '规律性、重复性任务',
        explanation: 'Câu 2 nêu rõ: 技术真正擅长的是处理规律性、重复性的任务.',
      },
      {
        id: 'q2',
        question: '作者建议职场人如何应对人工智能？',
        options: ['抵制一切新技术', '陷入焦虑等待变化', '拥抱工具并提升创造力', '放弃本专业'],
        answer: '拥抱工具并提升创造力',
        explanation: 'Câu cuối: 主动拥抱工具，将精力投入到培养创造力.',
      },
      {
        id: 'q3',
        question: '文章的整体基调是什么？',
        options: ['极度悲观', '理性客观且积极', '讽刺嘲笑', '冷漠消极'],
        answer: '理性客观且积极',
        explanation: 'Tác giả phân tích khách quan mặt mạnh/yếu và đưa ra hướng đi tích cực.',
      },
    ],
  },
  {
    id: 'rc5-2',
    level: 5,
    title: 'Thành phố xanh và giao thông bền vững',
    passageZh: '随着城市化进程加快，不少大都市面临着严重的交通拥堵与空气污染挑战。为改善这一状况，越来越多城市开始倡导“绿色出行”理念：扩建地铁网络、增设专用自行车道，并鼓励企业推行弹性办公。调查显示，当公共交通足够便捷准时，超过六成通勤者愿意减少私家车使用。可见，环保政策的落地不仅需要理念宣传，更离不开配套基础设施的切实完善。',
    passagePinyin: 'Suízhe chéngshìhuà jìnchéng jiākuài, bùshǎo dà dūshì miànlínzhe yánzhòng de jiāotōng yōngdǔ yǔ kōngqì wūrǎn tiǎozhàn. Wèi gǎishàn zhè yí zhuàngkuàng, yuèláiyuè duō chéngshì kāishǐ chàngdǎo “lǜsè chūxíng” lǐniàn.',
    passageVi: 'Cùng với tốc độ đô thị hóa, nhiều thành phố lớn đối mặt ùn tắc và ô nhiễm nghiêm trọng. Để cải thiện, nhiều nơi khởi xướng "di chuyển xanh": mở rộng tàu điện ngầm, thêm làn xe đạp, khuyến khích làm việc linh hoạt. Khảo sát cho thấy khi phương tiện công cộng đủ tiện và đúng giờ, hơn 60% người đi làm sẵn sàng giảm dùng xe riêng.',
    subQuestions: [
      {
        id: 'q1',
        question: '城市倡导“绿色出行”的主要目的是？',
        options: ['提高汽车销量', '缓解拥堵并减少污染', '吸引更多游客', '降低地铁速度'],
        answer: '缓解拥堵并减少污染',
        explanation: 'Câu đầu và thứ hai nêu rõ mục tiêu cải thiện ùn tắc và ô nhiễm.',
      },
      {
        id: 'q2',
        question: '调查显示有多少通勤者愿意减少开私家车？',
        options: ['不足三成', '刚好一半', '超过六成', '几乎全部'],
        answer: '超过六成',
        explanation: 'Đoạn văn nói: 超过六成通勤者愿意减少私家车使用.',
      },
      {
        id: 'q3',
        question: '作者强调环保政策落地还离不开什么？',
        options: ['完善的配套基础设施', '严厉罚款', '取消公交车', '单纯靠口号宣传'],
        answer: '完善的配套基础设施',
        explanation: 'Câu cuối nhấn mạnh: 更离不开配套基础设施的切实完善.',
      },
    ],
  },

  // ==================== HSK 6 (2) ====================
  {
    id: 'rc6-1',
    level: 6,
    title: 'Tư duy độc lập trong kỷ nguyên bùng nổ thông tin',
    passageZh: '当今时代，信息传播速度前所未有，人们每天被动接收大量碎片化内容。然而，信息量的膨胀并不等同于认知水平的提升。面对纷繁复杂乃至彼此矛盾的观点，缺乏甄别能力的读者极易被情绪化标题牵着鼻子走，从而陷入狭隘的认知偏见。学者指出，保持独立思考的核心并非一味标新立异，而是养成追问信源、交叉求证并理性论证的习惯。唯有如此，方能在喧嚣的舆论场中保持清醒与客观。',
    passagePinyin: 'Dāngjīn shídài, xìnxī chuánbō sùdù qiánsuǒwèiyǒu, rénmen měitiān bèidòng jiēshōu dàliàng suìpiànhuà nèiróng. Rán’ér, xìnxīliàng de péngzhàng bìng bù děngtóng yú rènzhī shuǐpíng de tíshēng. Miànduì fēnfán fùzá nǎizhì bǐcǐ máodùn de guāndiǎn, quēfá zhēnbié nénglì de dúzhě jíyì bèi qíngxùhuà biāotí qiānzhe bízi zǒu.',
    passageVi: 'Thời nay tốc độ lan truyền thông tin chưa từng có, con người thụ động tiếp nhận lượng lớn nội dung rời rạc. Song lượng thông tin phình to không đồng nghĩa nhận thức nâng cao. Trước các quan điểm mâu thuẫn, độc giả thiếu sàng lọc dễ bị tiêu đề giật gân dẫn dắt và rơi vào định kiến. Học giả chỉ ra cốt lõi của tư duy độc lập không phải cố tỏ ra khác biệt, mà là thói quen truy nguồn, đối chiếu chéo và lập luận lý trí.',
    subQuestions: [
      {
        id: 'q1',
        question: '作者认为“信息量膨胀”与“认知提升”之间是什么关系？',
        options: ['完全成正比', '并不等同', '毫无关联', '前者必导致后者'],
        answer: '并不等同',
        explanation: 'Câu 2 khẳng định: 信息量的膨胀并不等同于认知水平的提升.',
      },
      {
        id: 'q2',
        question: '独立思考的核心是什么？',
        options: ['刻意与大众唱反调', '拒绝一切网络信息', '追问信源、交叉求证与理性论证', '相信点赞最多的观点'],
        answer: '追问信源、交叉求证与理性论证',
        explanation: 'Câu 4 nêu rõ: 养成追问信源、交叉求证并理性论证的习惯.',
      },
      {
        id: 'q3',
        question: '文中“牵着鼻子走”最接近以下哪种意思？',
        options: ['主动引领他人', '被动盲目受人操控引导', '冷静独立判断', '互相合作共赢'],
        answer: '被动盲目受人操控引导',
        explanation: 'Thành ngữ miêu tả việc bị tiêu đề cảm tính dẫn dắt thụ động.',
      },
    ],
  },
  {
    id: 'rc6-2',
    level: 6,
    title: 'Định vị lại giá trị của giáo dục nhân văn',
    passageZh: '在算法与自动化日益渗透各行各业的当下，社会一度出现了“唯技能论”的倾向，部分观点认为只要精通技术工具便足以应对未来。诚然，专业技能固然是安身立命之本，但若教育仅停留于功利性的操作训练，而忽视了历史视野、审美素养与批判思维的培育，人便极易沦为工具的附庸。正如教育家所言，技术解答“如何做”，而人文关怀追问“为何做”。唯有二者兼收并蓄、相辅相成，文明才能在高速演进中不迷失方向。',
    passagePinyin: 'Zài suànfǎ yǔ zìdònghuà rìyì shèntòu gèhánggèyè de dāngxià, shèhuì yídù chūxiàn le “wéi jìnéng lùn” de qīngxiàng. Chéngrán, zhuānyè jìnéng gùrán shì ānshēn lìmìng zhī běn, dàn ruò jiàoyù jǐn tíngliú yú gōnglìxìng de cāozuò xùnliàn, ér hūshì le lìshǐ shìyě, shěnměi sùyǎng yǔ pīpàn sīwéi de péiyù, rén biàn jíyì lúnwéi gōngjù de fùyōng.',
    passageVi: 'Khi thuật toán và tự động hóa len lỏi mọi ngành, xã hội từng xuất hiện xu hướng "chỉ coi trọng kỹ năng". Đúng là chuyên môn là nền tảng lập nghiệp, nhưng nếu giáo dục chỉ dừng ở huấn luyện thao tác thực dụng mà bỏ quên tầm nhìn lịch sử, thẩm mỹ và tư duy phản biện, con người dễ trở thành phụ thuộc của công cụ. Kỹ thuật giải đáp "làm thế nào", còn nhân văn đặt câu hỏi "tại sao phải làm". Chỉ khi cả hai bổ trợ nhau, nền văn minh mới không lạc lối.',
    subQuestions: [
      {
        id: 'q1',
        question: '文章反对的是哪种片面倾向？',
        options: ['重视历史教育', '忽视人文培育的“唯技能论”', '学习现代技术', '培养批判思维'],
        answer: '忽视人文培育的“唯技能论”',
        explanation: 'Tác giả phê phán việc chỉ đào tạo thao tác mà bỏ qua giáo dục nhân văn.',
      },
      {
        id: 'q2',
        question: '根据文章，人文关怀主要回答什么问题？',
        options: ['“如何做”', '“为何做”', '“赚多少钱”', '“花多少时间”'],
        answer: '“为何做”',
        explanation: 'Câu 3: 技术解答“如何做”，而人文关怀追问“为何做”.',
      },
      {
        id: 'q3',
        question: '作者对技术与人文关系的态度是？',
        options: ['技术应取代人文', '人文排斥技术', '二者兼收并蓄、相辅相成', '二者完全无关'],
        answer: '二者兼收并蓄、相辅相成',
        explanation: 'Câu kết: 唯有二者兼收并蓄、相辅相成.',
      },
    ],
  },
];
