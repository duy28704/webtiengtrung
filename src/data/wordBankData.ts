import type { HSKLevel, WordBankBlankItem, WordBankOption } from '../types';

export interface CuratedWordBankSet {
  id: string;
  level: HSKLevel;
  title: string;
  wordBank: WordBankOption[];
  items: WordBankBlankItem[];
}

export const CURATED_WORD_BANK_SETS: CuratedWordBankSet[] = [
  // ==================== HSK 1 (3 sets) ====================
  {
    id: 'wb1-1',
    level: 1,
    title: 'Động từ cơ bản trong giao tiếp',
    wordBank: [
      { key: 'A', word: '喝', pinyin: 'hē' },
      { key: 'B', word: '叫', pinyin: 'jiào' },
      { key: 'C', word: '去', pinyin: 'qù' },
      { key: 'D', word: '买', pinyin: 'mǎi' },
      { key: 'E', word: '看', pinyin: 'kàn' },
    ],
    items: [
      { id: '1', sentence: '你好，我___小兰。', pinyin: 'Nǐ hǎo, wǒ jiào Xiǎolán.', vi: 'Chào bạn, tôi tên là Tiểu Lan.', answer: '叫', explanation: 'Dùng "叫" (tên là/gọi là) khi giới thiệu tên.' },
      { id: '2', sentence: '我想___一杯热茶。', pinyin: 'Wǒ xiǎng hē yì bēi rè chá.', vi: 'Tôi muốn uống một cốc trà nóng.', answer: '喝', explanation: 'Cụm "喝茶" = uống trà.' },
      { id: '3', sentence: '明天上午我___学校上课。', pinyin: 'Míngtiān shàngwǔ wǒ qù xuéxiào shàngkè.', vi: 'Sáng mai tôi đi đến trường học.', answer: '去', explanation: 'Dùng "去 + địa điểm" để chỉ đi đâu.' },
      { id: '4', sentence: '爸爸在商店___水果呢。', pinyin: 'Bàba zài shāngdiàn mǎi shuǐguǒ ne.', vi: 'Bố đang mua hoa quả ở cửa hàng.', answer: '买', explanation: '"买水果" = mua hoa quả.' },
    ],
  },
  {
    id: 'wb1-2',
    level: 1,
    title: 'Từ để hỏi & trợ từ HSK 1',
    wordBank: [
      { key: 'A', word: '几', pinyin: 'jǐ' },
      { key: 'B', word: '哪儿', pinyin: 'nǎr' },
      { key: 'C', word: '吗', pinyin: 'ma' },
      { key: 'D', word: '什么', pinyin: 'shénme' },
      { key: 'E', word: '的', pinyin: 'de' },
    ],
    items: [
      { id: '1', sentence: '你家有___口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?', answer: '几', explanation: 'Dùng "几" để hỏi số lượng ít.' },
      { id: '2', sentence: '请问，医院在___？', pinyin: 'Qǐngwèn, yīyuàn zài nǎr?', vi: 'Xin hỏi, bệnh viện ở đâu?', answer: '哪儿', explanation: '"在哪儿" dùng hỏi vị trí địa điểm.' },
      { id: '3', sentence: '这是我朋友___汉语书。', pinyin: 'Zhè shì wǒ péngyou de Hànyǔ shū.', vi: 'Đây là sách tiếng Trung của bạn tôi.', answer: '的', explanation: 'Trợ từ sở hữu "的" nối chủ sở hữu và danh từ.' },
      { id: '4', sentence: '你是越南人___？', pinyin: 'Nǐ shì Yuènán rén ma?', vi: 'Bạn là người Việt Nam phải không?', answer: '吗', explanation: 'Trợ từ nghi vấn "吗" đặt cuối câu hỏi Có/Không.' },
    ],
  },
  {
    id: 'wb1-3',
    level: 1,
    title: 'Thời tiết, thời gian & tính từ',
    wordBank: [
      { key: 'A', word: '冷', pinyin: 'lěng' },
      { key: 'B', word: '高兴', pinyin: 'gāoxìng' },
      { key: 'C', word: '现在', pinyin: 'xiànzài' },
      { key: 'D', word: '好吃', pinyin: 'hǎochī' },
      { key: 'E', word: '下雨', pinyin: 'xià yǔ' },
    ],
    items: [
      { id: '1', sentence: '___是下午两点十分。', pinyin: 'Xiànzài shì xiàwǔ liǎng diǎn shí fēn.', vi: 'Bây giờ là 2 giờ 10 chiều.', answer: '现在', explanation: 'Dùng "现在" để nói thời điểm hiện tại.' },
      { id: '2', sentence: '今天外面很___，多穿点衣服。', pinyin: 'Jīntiān wàimiàn hěn lěng, duō chuān diǎn yīfu.', vi: 'Hôm nay ngoài trời rất lạnh, mặc thêm áo nhé.', answer: '冷', explanation: 'Vế sau khuyên mặc thêm áo nên thời tiết là "冷".' },
      { id: '3', sentence: '这个中国菜非常___。', pinyin: 'Zhège Zhōngguó cài fēicháng hǎochī.', vi: 'Món Trung Quốc này rất ngon.', answer: '好吃', explanation: '"好吃" dùng để khen đồ ăn ngon.' },
      { id: '4', sentence: '认识你我非常___。', pinyin: 'Rènshi nǐ wǒ fēicháng gāoxìng.', vi: 'Quen biết bạn tôi rất vui.', answer: '高兴', explanation: 'Cụm chào hỏi quen thuộc "认识你很高兴".' },
    ],
  },

  // ==================== HSK 2 (3 sets) ====================
  {
    id: 'wb2-1',
    level: 2,
    title: 'Giới từ & liên từ thông dụng HSK 2',
    wordBank: [
      { key: 'A', word: '离', pinyin: 'lí' },
      { key: 'B', word: '比', pinyin: 'bǐ' },
      { key: 'C', word: '把', pinyin: 'bǎ' },
      { key: 'D', word: '虽然', pinyin: 'suīrán' },
      { key: 'E', word: '从', pinyin: 'cóng' },
    ],
    items: [
      { id: '1', sentence: '我家___公司很近，走路十分钟。', pinyin: 'Wǒ jiā lí gōngsī hěn jìn.', vi: 'Nhà tôi cách công ty rất gần.', answer: '离', explanation: 'Nói khoảng cách giữa 2 địa điểm dùng "离".' },
      { id: '2', sentence: '今天___昨天冷多了。', pinyin: 'Jīntiān bǐ zuótiān lěng duō le.', vi: 'Hôm nay lạnh hơn hôm qua nhiều.', answer: '比', explanation: 'So sánh hơn dùng "比".' },
      { id: '3', sentence: '请___电脑打开。', pinyin: 'Qǐng bǎ diànnǎo dǎkāi.', vi: 'Vui lòng mở máy tính lên.', answer: '把', explanation: 'Câu chữ "把" nhấn mạnh tác động lên tân ngữ "电脑".' },
      { id: '4', sentence: '___很累，但是他还是坚持跑完了。', pinyin: 'Suīrán hěn lèi, dànshì tā háishi jiānchí pǎo wán le.', vi: 'Tuy rất mệt nhưng anh ấy vẫn chạy hết.', answer: '虽然', explanation: 'Cặp liên từ "虽然…但是…".' },
    ],
  },
  {
    id: 'wb2-2',
    level: 2,
    title: 'Đời sống, du lịch & sức khỏe',
    wordBank: [
      { key: 'A', word: '便宜', pinyin: 'piányi' },
      { key: 'B', word: '舒服', pinyin: 'shūfu' },
      { key: 'C', word: '打算', pinyin: 'dǎsuàn' },
      { key: 'D', word: '准备', pinyin: 'zhǔnbèi' },
      { key: 'E', word: '地铁', pinyin: 'dìtiě' },
    ],
    items: [
      { id: '1', sentence: '我___今年夏天去北京旅游。', pinyin: 'Wǒ dǎsuàn jīnnián xiàtiān qù Běijīng lǚyóu.', vi: 'Tôi dự định hè năm nay đi du lịch Bắc Kinh.', answer: '打算', explanation: '"打算" = dự định làm gì.' },
      { id: '2', sentence: '坐___去机场既快又不堵车。', pinyin: 'Zuò dìtiě qù jīchǎng jì kuài yòu bù dǔchē.', vi: 'Đi tàu điện ngầm ra sân bay vừa nhanh vừa không kẹt xe.', answer: '地铁', explanation: 'Phương tiện không kẹt xe là "地铁".' },
      { id: '3', sentence: '这件黑衣服比白的___五十块。', pinyin: 'Zhè jiàn hēi yīfu bǐ bái de piányi wǔshí kuài.', vi: 'Áo đen rẻ hơn áo trắng 50 tệ.', answer: '便宜', explanation: 'So sánh giá cả: "便宜五十块".' },
      { id: '4', sentence: '今天头疼，身体不太___。', pinyin: 'Jīntiān tóu téng, shēntǐ bú tài shūfu.', vi: 'Hôm nay đau đầu, trong người không khỏe lắm.', answer: '舒服', explanation: '"身体不舒服" = trong người không dễ chịu.' },
    ],
  },
  {
    id: 'wb2-3',
    level: 2,
    title: 'Phó từ & động từ năng nguyện',
    wordBank: [
      { key: 'A', word: '已经', pinyin: 'yǐjīng' },
      { key: 'B', word: '正在', pinyin: 'zhèngzài' },
      { key: 'C', word: '应该', pinyin: 'yīnggāi' },
      { key: 'D', word: '一直', pinyin: 'yìzhí' },
      { key: 'E', word: '觉得', pinyin: 'juéde' },
    ],
    items: [
      { id: '1', sentence: '别吵，妹妹___睡觉呢。', pinyin: 'Bié chǎo, mèimei zhèngzài shuìjiào ne.', vi: 'Đừng ồn, em gái đang ngủ.', answer: '正在', explanation: '"正在…呢" biểu thị hành động đang diễn ra.' },
      { id: '2', sentence: '我___把今天的作业做完了。', pinyin: 'Wǒ yǐjīng bǎ jīntiān de zuòyè zuò wán le.', vi: 'Tôi đã làm xong bài tập hôm nay rồi.', answer: '已经', explanation: 'Đi với "完/了" dùng "已经" (đã).' },
      { id: '3', sentence: '你每天___多喝水，早点休息。', pinyin: 'Nǐ měitiān yīnggāi duō hē shuǐ.', vi: 'Mỗi ngày bạn nên uống nhiều nước.', answer: '应该', explanation: 'Đưa ra lời khuyên dùng "应该".' },
      { id: '4', sentence: '我___学汉语很有意思。', pinyin: 'Wǒ juéde xué Hànyǔ hěn yǒuyìsi.', vi: 'Tôi cảm thấy học tiếng Trung rất thú vị.', answer: '觉得', explanation: 'Bày tỏ cảm nhận/quan điểm dùng "觉得".' },
    ],
  },

  // ==================== HSK 3 (3 sets) ====================
  {
    id: 'wb3-1',
    level: 3,
    title: 'Liên từ điều kiện & tăng tiến HSK 3',
    wordBank: [
      { key: 'A', word: '只有', pinyin: 'zhǐyǒu' },
      { key: 'B', word: '不仅', pinyin: 'bùjǐn' },
      { key: 'C', word: '即使', pinyin: 'jíshǐ' },
      { key: 'D', word: '除了', pinyin: 'chúle' },
      { key: 'E', word: '如果', pinyin: 'rúguǒ' },
    ],
    items: [
      { id: '1', sentence: '___每天坚持练习，口语才会进步。', pinyin: 'Zhǐyǒu měitiān jiānchí liànxí, kǒuyǔ cái huì jìnbù.', vi: 'Chỉ khi kiên trì luyện mỗi ngày thì nói mới tiến bộ.', answer: '只有', explanation: 'Cặp cố định "只有…才…".' },
      { id: '2', sentence: '她___会说汉语，而且会写书法。', pinyin: 'Tā bùjǐn huì shuō Hànyǔ, érqiě huì xiě shūfǎ.', vi: 'Cô ấy không những biết nói tiếng Trung mà còn biết viết thư pháp.', answer: '不仅', explanation: 'Cặp tăng tiến "不仅…而且…".' },
      { id: '3', sentence: '___遇到困难，也不要轻易放弃。', pinyin: 'Jíshǐ yùdào kùnnan, yě búyào qīngyì fàngqì.', vi: 'Ngay cả khi gặp khó khăn cũng đừng dễ dàng bỏ cuộc.', answer: '即使', explanation: 'Cặp nhượng bộ "即使…也…".' },
      { id: '4', sentence: '___星期一以外，每天我都去游泳。', pinyin: 'Chúle xīngqīyī yǐwài, měitiān wǒ dōu qù yóuyǒng.', vi: 'Ngoài thứ Hai ra ngày nào tôi cũng đi bơi.', answer: '除了', explanation: 'Cấu trúc ngoại trừ "除了…以外，…都…".' },
    ],
  },
  {
    id: 'wb3-2',
    level: 3,
    title: 'Động từ công sở & học tập',
    wordBank: [
      { key: 'A', word: '解决', pinyin: 'jiějué' },
      { key: 'B', word: '安排', pinyin: 'ānpái' },
      { key: 'C', word: '决定', pinyin: 'juédìng' },
      { key: 'D', word: '坚持', pinyin: 'jiānchí' },
      { key: 'E', word: '同意', pinyin: 'tóngyì' },
    ],
    items: [
      { id: '1', sentence: '这个问题必须尽快___清楚。', pinyin: 'Zhège wèntí bìxū jǐnkuài jiějué qīngchu.', vi: 'Vấn đề này phải giải quyết rõ ràng sớm nhất.', answer: '解决', explanation: 'Cụm "解决问题" = giải quyết vấn đề.' },
      { id: '2', sentence: '经理已经把会议时间___好了。', pinyin: 'Jīnglǐ yǐjīng bǎ huìyì shíjiān ānpái hǎo le.', vi: 'Giám đốc đã sắp xếp xong thời gian họp rồi.', answer: '安排', explanation: '"安排时间" = sắp xếp thời gian.' },
      { id: '3', sentence: '学外语最重要的就是每天___。', pinyin: 'Xué wàiyǔ zuì zhòngyào de jiùshì měitiān jiānchí.', vi: 'Học ngoại ngữ quan trọng nhất là kiên trì mỗi ngày.', answer: '坚持', explanation: '"坚持" = kiên trì bền bỉ.' },
      { id: '4', sentence: '大家都___你的新方案。', pinyin: 'Dàjiā dōu tóngyì nǐ de xīn fāng’àn.', vi: 'Mọi người đều đồng ý với phương án mới của bạn.', answer: '同意', explanation: '"同意方案" = đồng ý phương án.' },
    ],
  },
  {
    id: 'wb3-3',
    level: 3,
    title: 'Nhận xét, lựa chọn & giác quan',
    wordBank: [
      { key: 'A', word: '看起来', pinyin: 'kàn qǐlái' },
      { key: 'B', word: '还是', pinyin: 'háishi' },
      { key: 'C', word: '满意', pinyin: 'mǎnyì' },
      { key: 'D', word: '担心', pinyin: 'dānxīn' },
      { key: 'E', word: '或者', pinyin: 'huòzhě' },
    ],
    items: [
      { id: '1', sentence: '这道题___简单，其实挺复杂的。', pinyin: 'Zhè dào tí kàn qǐlái jiǎndān, qíshí tǐng fùzá de.', vi: 'Câu này nhìn có vẻ đơn giản nhưng khá phức tạp.', answer: '看起来', explanation: '"看起来" = nhìn có vẻ.' },
      { id: '2', sentence: '你明天坐地铁去___打车去？', pinyin: 'Nǐ míngtiān zuò dìtiě qù háishi dǎchē qù?', vi: 'Ngày mai bạn đi tàu điện ngầm hay đi taxi?', answer: '还是', explanation: 'Câu hỏi lựa chọn bắt buộc dùng "还是".' },
      { id: '3', sentence: '顾客对这家店的服务非常___。', pinyin: 'Gùkè duì zhè jiā diàn de fúwù fēicháng mǎnyì.', vi: 'Khách hàng rất hài lòng với dịch vụ quán này.', answer: '满意', explanation: 'Cụm "对…满意".' },
      { id: '4', sentence: '别___，一切都会慢慢好起来的。', pinyin: 'Bié dānxīn, yíqiè dōu huì mànmàn hǎo qǐlái de.', vi: 'Đừng lo lắng, mọi thứ sẽ dần tốt lên.', answer: '担心', explanation: '"别担心" = đừng lo lắng.' },
    ],
  },

  // ==================== HSK 4 (3 sets) ====================
  {
    id: 'wb4-1',
    level: 4,
    title: 'Liên từ logic HSK 4',
    wordBank: [
      { key: 'A', word: '以免', pinyin: 'yǐmiǎn' },
      { key: 'B', word: '否则', pinyin: 'fǒuzé' },
      { key: 'C', word: '反而', pinyin: 'fǎn’ér' },
      { key: 'D', word: '因此', pinyin: 'yīncǐ' },
      { key: 'E', word: '随着', pinyin: 'suízhe' },
    ],
    items: [
      { id: '1', sentence: '请提前备份资料，___电脑故障丢失。', pinyin: 'Qǐng tíqián bèifèn zīliào, yǐmiǎn diànnǎo gùzhàng diūshī.', vi: 'Hãy sao lưu trước để tránh máy hỏng làm mất dữ liệu.', answer: '以免', explanation: '"以免" = để tránh / kẻo.' },
      { id: '2', sentence: '你得加快速度，___会错过最后一班车。', pinyin: 'Nǐ děi jiākuài sùdù, fǒuzé huì cuòguò zuìhòu yì bān chē.', vi: 'Bạn phải nhanh hơn, nếu không sẽ lỡ chuyến xe cuối.', answer: '否则', explanation: '"否则" = nếu không / bằng không.' },
      { id: '3', sentence: '他没被批评打击，___更加努力学习了。', pinyin: 'Tā méi bèi pīpíng dǎjī, fǎn’ér gèngjiā nǔlì xuéxí le.', vi: 'Anh ấy không bị lời phê bình làm nản mà trái lại càng chăm chỉ.', answer: '反而', explanation: '"反而" = trái lại (ngược dự đoán).' },
      { id: '4', sentence: '___经济不断发展，城市交通日益完善。', pinyin: 'Suízhe jīngjì búduàn fāzhǎn, chéngshì jiāotōng rìyì wánshàn.', vi: 'Cùng với kinh tế phát triển, giao thông đô thị ngày càng hoàn thiện.', answer: '随着', explanation: 'Giới từ "随着" diễn đạt biến đổi song hành.' },
    ],
  },
  {
    id: 'wb4-2',
    level: 4,
    title: 'Quản lý công việc & giao tiếp',
    wordBank: [
      { key: 'A', word: '效率', pinyin: 'xiàolǜ' },
      { key: 'B', word: '沟通', pinyin: 'gōutōng' },
      { key: 'C', word: '负责', pinyin: 'fùzé' },
      { key: 'D', word: '误会', pinyin: 'wùhuì' },
      { key: 'E', word: '鼓励', pinyin: 'gǔlì' },
    ],
    items: [
      { id: '1', sentence: '合理制定计划可以大幅提高工作___。', pinyin: 'Hélǐ zhìdìng jìhuà kěyǐ dàfú tígāo gōngzuò xiàolǜ.', vi: 'Lập kế hoạch hợp lý giúp nâng cao hiệu suất công việc.', answer: '效率', explanation: 'Cụm "提高工作效率".' },
      { id: '2', sentence: '这次新产品发布活动由她全权___。', pinyin: 'Zhè cì xīn chǎnpǐn fābù huódòng yóu tā quánquán fùzé.', vi: 'Sự kiện ra mắt sản phẩm do cô ấy toàn quyền phụ trách.', answer: '负责', explanation: '"由…负责" = do ai phụ trách.' },
      { id: '3', sentence: '只要坦诚___，很多矛盾都能化解。', pinyin: 'Zhǐyào tǎnchéng gōutōng, hěn duō máodùn dōu néng huàjiě.', vi: 'Chỉ cần giao tiếp thẳng thắn, nhiều mâu thuẫn đều giải tỏa được.', answer: '沟通', explanation: '"坦诚沟通" = giao tiếp chân thành.' },
      { id: '4', sentence: '老师总是耐心___我们勇敢尝试。', pinyin: 'Lǎoshī zǒngshì nàixīn gǔlì wǒmen yǒnggǎn chángshì.', vi: 'Thầy cô luôn kiên nhẫn khích lệ chúng tôi mạnh dạn thử sức.', answer: '鼓励', explanation: '"鼓励" = động viên, khích lệ.' },
    ],
  },
  {
    id: 'wb4-3',
    level: 4,
    title: 'Xã hội, môi trường & đọc sách',
    wordBank: [
      { key: 'A', word: '开阔', pinyin: 'kāikuò' },
      { key: 'B', word: '节约', pinyin: 'jiéyuē' },
      { key: 'C', word: '普遍', pinyin: 'pǔbiàn' },
      { key: 'D', word: '保护', pinyin: 'bǎohù' },
      { key: 'E', word: '压力', pinyin: 'yālì' },
    ],
    items: [
      { id: '1', sentence: '坚持阅读能够丰富知识并___眼界。', pinyin: 'Jiānchí yuèdú nénggòu fēngfù zhīshi bìng kāikuò yǎnjiè.', vi: 'Kiên trì đọc giúp giàu kiến thức và mở rộng tầm nhìn.', answer: '开阔', explanation: 'Cụm cố định "开阔眼界".' },
      { id: '2', sentence: '移动支付如今在中国已经相当___。', pinyin: 'Yídòng zhīfù rújīn zài Zhōngguó yǐjīng xiāngdāng pǔbiàn.', vi: 'Thanh toán di động hiện đã khá phổ biến ở Trung Quốc.', answer: '普遍', explanation: '"相当普遍" = khá phổ biến.' },
      { id: '3', sentence: '每个人都应该___用水用电，避免浪费。', pinyin: 'Měi ge rén dōu yīnggāi jiéyuē yòngshuǐ yòngdiàn.', vi: 'Mỗi người đều nên tiết kiệm điện nước.', answer: '节约', explanation: 'Đối lập với "浪费" là "节约".' },
      { id: '4', sentence: '___生态环境是全社会共同的责任。', pinyin: 'Bǎohù shēngtài huánjìng shì quán shèhuì gòngtóng de zérèn.', vi: 'Bảo vệ môi trường sinh thái là trách nhiệm chung.', answer: '保护', explanation: 'Cụm "保护环境".' },
    ],
  },

  // ==================== HSK 5 (3 sets) ====================
  {
    id: 'wb5-1',
    level: 5,
    title: 'Phó từ & liên từ văn viết HSK 5',
    wordBank: [
      { key: 'A', word: '鉴于', pinyin: 'jiànyú' },
      { key: 'B', word: '宁可', pinyin: 'nìngkě' },
      { key: 'C', word: '难免', pinyin: 'nánmiǎn' },
      { key: 'D', word: '未免', pinyin: 'wèimiǎn' },
      { key: 'E', word: '何况', pinyin: 'hékuàng' },
    ],
    items: [
      { id: '1', sentence: '___当前气候恶劣，比赛将顺延至下周。', pinyin: 'Jiànyú dāngqián qìhòu èliè, bǐsài jiāng shùnyán zhì xià zhōu.', vi: 'Xét thấy thời tiết xấu, trận đấu lùi sang tuần sau.', answer: '鉴于', explanation: '"鉴于" = xét thấy, mở đầu căn cứ trang trọng.' },
      { id: '2', sentence: '他___推迟上线，也不愿忽略安全隐患。', pinyin: 'Tā nìngkě tuīchí shàngxiàn, yě bú yuàn hūlüè ānquán yǐnhuàn.', vi: 'Anh ấy thà lùi ngày ra mắt chứ không bỏ qua rủi ro bảo mật.', answer: '宁可', explanation: 'Cặp "宁可…也不…".' },
      { id: '3', sentence: '初次独立出差，___会感到有些紧张。', pinyin: 'Chūcì dúlì chūchāi, nánmiǎn huì gǎndào yǒuxiē jǐnzhāng.', vi: 'Lần đầu đi công tác một mình khó tránh khỏi căng thẳng.', answer: '难免', explanation: '"难免" = khó tránh khỏi.' },
      { id: '4', sentence: '仅凭一句话就否定别人，___太草率了。', pinyin: 'Jǐn píng yí jù huà jiù fǒudìng biérén, wèimiǎn tài cǎoshuài le.', vi: 'Chỉ dựa vào một câu mà phủ định người khác thì e là hơi vội.', answer: '未免', explanation: '"未免" = e là hơi quá mức.' },
    ],
  },
  {
    id: 'wb5-2',
    level: 5,
    title: 'Kinh doanh, công nghệ & xã hội',
    wordBank: [
      { key: 'A', word: '缓解', pinyin: 'huǎnjiě' },
      { key: 'B', word: '取代', pinyin: 'qǔdài' },
      { key: 'C', word: '改善', pinyin: 'gǎishàn' },
      { key: 'D', word: '广泛', pinyin: 'guǎngfàn' },
      { key: 'E', word: '波动', pinyin: 'bōdòng' },
    ],
    items: [
      { id: '1', sentence: '绿色出行不仅能___拥堵，还能减少排放。', pinyin: 'Lǜsè chūxíng bùjǐn néng huǎnjiě yōngdǔ.', vi: 'Di chuyển xanh không chỉ giảm ùn tắc mà còn giảm phát thải.', answer: '缓解', explanation: '"缓解拥堵/压力" = làm dịu, giảm bớt.' },
      { id: '2', sentence: '这项新技术引发了行业内的___关注。', pinyin: 'Zhè xiàng xīn jìshù yǐnqǐ le hángyè nèi de guǎngfàn guānzhù.', vi: 'Công nghệ mới gây sự quan tâm rộng rãi trong ngành.', answer: '广泛', explanation: 'Cụm "广泛关注".' },
      { id: '3', sentence: '人类的共情能力很难被机器完全___。', pinyin: 'Rénlèi de gòngqíng nénglì hěn nán bèi jīqì wánquán qǔdài.', vi: 'Khả năng đồng cảm của con người khó bị máy móc thay thế hoàn toàn.', answer: '取代', explanation: '"被取代" = bị thay thế.' },
      { id: '4', sentence: '尽管市场___较大，企业仍保持稳健增长。', pinyin: 'Jǐnguǎn shìchǎng bōdòng jiào dà.', vi: 'Dù thị trường biến động mạnh, doanh nghiệp vẫn tăng trưởng ổn định.', answer: '波动', explanation: '"市场波动" = biến động thị trường.' },
    ],
  },
  {
    id: 'wb5-3',
    level: 5,
    title: 'Tư duy, tâm thế & phát triển',
    wordBank: [
      { key: 'A', word: '反思', pinyin: 'fǎnsī' },
      { key: 'B', word: '客观', pinyin: 'kèguān' },
      { key: 'C', word: '前提', pinyin: 'qiántí' },
      { key: 'D', word: '结合', pinyin: 'jiéhé' },
      { key: 'E', word: '差异', pinyin: 'chāyì' },
    ],
    items: [
      { id: '1', sentence: '尊重文化___是建立跨国信任的关键。', pinyin: 'Zūnzhòng wénhuà chāyì shì jiànlì kuàguó xìnrèn de guānjiàn.', vi: 'Tôn trọng khác biệt văn hóa là then chốt xây dựng niềm tin.', answer: '差异', explanation: '"文化差异" = khác biệt văn hóa.' },
      { id: '2', sentence: '只有将理论与实践相___，才能学以致用。', pinyin: 'Zhǐyǒu jiāng lǐlùn yǔ shíjiàn xiāng jiéhé.', vi: 'Chỉ khi kết hợp lý luận với thực tiễn mới vận dụng được.', answer: '结合', explanation: 'Cụm "与…相结合".' },
      { id: '3', sentence: '我们应以___理性的态度看待网络观点。', pinyin: 'Wǒmen yīng yǐ kèguān lǐxìng de tàidù kàndài.', vi: 'Nên nhìn nhận các quan điểm trên mạng bằng thái độ khách quan lý trí.', answer: '客观', explanation: '"客观理性" = khách quan, lý trí.' },
      { id: '4', sentence: '经常自我___有助于发现不足并快速进步。', pinyin: 'Jīngcháng zìwǒ fǎnsī yǒuzhù yú fāxiàn bùzú.', vi: 'Thường xuyên tự suy ngẫm giúp nhận ra thiếu sót để tiến bộ.', answer: '反思', explanation: '"自我反思" = tự phản tỉnh, suy ngẫm.' },
    ],
  },

  // ==================== HSK 6 (3 sets) ====================
  {
    id: 'wb6-1',
    level: 6,
    title: 'Từ vựng nghị luận học thuật HSK 6',
    wordBank: [
      { key: 'A', word: '并非', pinyin: 'bìngfēi' },
      { key: 'B', word: '固然', pinyin: 'gùrán' },
      { key: 'C', word: '尚且', pinyin: 'shàngqiě' },
      { key: 'D', word: '亟待', pinyin: 'jídài' },
      { key: 'E', word: '尤为', pinyin: 'yóuwéi' },
    ],
    items: [
      { id: '1', sentence: '成功___偶然，而是源于日复一日的积累。', pinyin: 'Chénggōng bìngfēi ǒurán, érshì yuányú rì fù yí rì de jīlěi.', vi: 'Thành công chẳng phải ngẫu nhiên mà bắt nguồn từ tích lũy bền bỉ.', answer: '并非', explanation: 'Cặp phản biện "并非…而是…".' },
      { id: '2', sentence: '该方案___高效，但成本问题仍需慎重考量。', pinyin: 'Gāi fāng’àn gùrán gāoxiào, dàn chéngběn wèntí réng xū shènzhòng kǎoliáng.', vi: 'Phương án tuy hiệu quả nhưng vấn đề chi phí vẫn cần cân nhắc.', answer: '固然', explanation: 'Cặp "固然…但…".' },
      { id: '3', sentence: '这一老旧街区的排水问题___得到彻底改善。', pinyin: 'Zhè yì lǎojiù jiēqū de páishuǐ wèntí jídài dédào chèdǐ gǎishàn.', vi: 'Hệ thống thoát nước khu phố cũ đang cấp bách cần cải thiện.', answer: '亟待', explanation: '"亟待" = đang rất cần gấp.' },
      { id: '4', sentence: '在信息时代，保持独立思考显得___难得。', pinyin: 'Zài xìnxī shídài, bǎochí dúlì sīkǎo xiǎnde yóuwéi nándé.', vi: 'Trong thời đại thông tin, giữ tư duy độc lập đặc biệt quý giá.', answer: '尤为', explanation: '"尤为难得" = đặc biệt hiếm có.' },
    ],
  },
  {
    id: 'wb6-2',
    level: 6,
    title: 'Động từ văn viết chính luận & kinh tế',
    wordBank: [
      { key: 'A', word: '承载', pinyin: 'chéngzài' },
      { key: 'B', word: '驱动', pinyin: 'qūdòng' },
      { key: 'C', word: '遏制', pinyin: 'èzhì' },
      { key: 'D', word: '甄别', pinyin: 'zhēnbié' },
      { key: 'E', word: '焕发', pinyin: 'huànfā' },
    ],
    items: [
      { id: '1', sentence: '语言是___民族记忆与思维习惯的重要载体。', pinyin: 'Yǔyán shì chéngzài mínzú jìyì yǔ sīwéi xíguàn de zhòngyào zàitǐ.', vi: 'Ngôn ngữ là phương tiện lưu giữ ký ức và tư duy dân tộc.', answer: '承载', explanation: '"承载记忆" = mang giữ ký ức.' },
      { id: '2', sentence: '绿色技术创新正___产业结构加速优化升级。', pinyin: 'Lǜsè jìshù chuàngxīn zhèng qūdòng chǎnyè jiégòu jiāsù yōuhuà.', vi: 'Đổi mới công nghệ xanh đang thúc đẩy cơ cấu ngành tối ưu.', answer: '驱动', explanation: '"驱动" = thúc đẩy, tạo động lực.' },
      { id: '3', sentence: '读者面对海量新闻需学会理性___信息真伪。', pinyin: 'Dúzhě miànduì hǎiliàng xīnwén xū xuéhuì lǐxìng zhēnbié xìnxī zhēnwěi.', vi: 'Độc giả trước biển tin tức cần học sàng lọc thật giả.', answer: '甄别', explanation: '"甄别真伪" = sàng lọc, kiểm định thật giả.' },
      { id: '4', sentence: '只有多方协同，才能有效___生态恶化趋势。', pinyin: 'Zhǐyǒu duōfāng xiétóng, cái néng yǒuxiào èzhì shēngtài èhuà qūshì.', vi: 'Chỉ khi phối hợp đa phương mới kiềm chế hiệu quả suy thoái sinh thái.', answer: '遏制', explanation: '"遏制" = ngăn chặn, kiềm chế.' },
    ],
  },
  {
    id: 'wb6-3',
    level: 6,
    title: 'Thành ngữ 4 chữ chuẩn HSK 6',
    wordBank: [
      { key: 'A', word: '一蹴而就', pinyin: 'yícù’érjiù' },
      { key: 'B', word: '同舟共济', pinyin: 'tóngzhōu gòngjì' },
      { key: 'C', word: '循序渐进', pinyin: 'xúnxùjiànjìn' },
      { key: 'D', word: '切中要害', pinyin: 'qièzhòng yàohài' },
      { key: 'E', word: '生生不息', pinyin: 'shēngshēng bùxī' },
    ],
    items: [
      { id: '1', sentence: '任何重大技术革新都难以___，必须长期攻坚。', pinyin: 'Rènhé zhòngdà jìshù géxīn dōu nányǐ yícù’érjiù.', vi: 'Mọi cải tiến công nghệ lớn đều khó thành ngay lập tức.', answer: '一蹴而就', explanation: '"难以一蹴而就" = khó làm một bước mà thành.' },
      { id: '2', sentence: '他的评述逻辑严密，每一条建议都___。', pinyin: 'Tā de píngshù luóji yánmì, měi yì tiáo jiànyì dōu qièzhòng yàohài.', vi: 'Bài bình luận logic chặt chẽ, mỗi gợi ý đều trúng trọng tâm.', answer: '切中要害', explanation: '"切中要害" = đánh trúng mấu chốt.' },
      { id: '3', sentence: '面对行业低谷，全体成员___，共渡难关。', pinyin: 'Miànduì hángyè dīgǔ, quántǐ chéngyuán tóngzhōu gòngjì.', vi: 'Trước giai đoạn khó khăn, toàn đội đồng lòng vượt qua.', answer: '同舟共济', explanation: '"同舟共济" = đồng lòng lúc hoạn nạn.' },
      { id: '4', sentence: '文明在不断交流互鉴中才能___。', pinyin: 'Wénmíng zài búduàn jiāoliú hùjiàn zhōng cái néng shēngshēng bùxī.', vi: 'Văn minh nhờ giao lưu học hỏi lẫn nhau mới trường tồn.', answer: '生生不息', explanation: '"生生不息" = sinh sôi phát triển mãi.' },
    ],
  },
];
