import type { HSKLevel } from '../types';

export interface CuratedFillQuestion {
  level: HSKLevel;
  prompt: string; // sentence with ___
  options: string[];
  answer: string;
  pinyin: string;
  vi: string;
  explanation: string;
}

export interface CuratedOrderQuestion {
  level: HSKLevel;
  words: string[];
  answer: string;
  pinyin: string;
  vi: string;
  explanation: string;
}

export const CURATED_FILL_QUESTIONS: CuratedFillQuestion[] = [
  // HSK 1
  { level: 1, prompt: '我___越南人。', options: ['是', '有', '在', '叫'], answer: '是', pinyin: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.', explanation: 'Dùng "是" (shì) để nối chủ ngữ với danh từ chỉ quốc tịch/nghề nghiệp.' },
  { level: 1, prompt: '现在___点了？', options: ['几', '谁', '哪', '么'], answer: '几', pinyin: 'Xiànzài jǐ diǎn le?', vi: 'Bây giờ là mấy giờ rồi?', explanation: 'Dùng "几" (jǐ) khi hỏi số lượng nhỏ như giờ giấc.' },
  { level: 1, prompt: '他___书呢。', options: ['看', '吃', '喝', '去'], answer: '看', pinyin: 'Tā kàn shū ne.', vi: 'Anh ấy đang đọc sách.', explanation: 'Cụm từ cố định "看书" nghĩa là đọc sách.' },
  { level: 1, prompt: '你___叫什么名字？', options: ['的', '呢', '吧', '们'], answer: '的', pinyin: 'Nǐ de míngzi...', vi: 'Dùng để nối sở hữu (tên của bạn).', explanation: 'Ghi chú: Câu chuẩn là "你叫什么名字？" — hãy chú ý trợ từ sở hữu "的" trong "你的名字".' },
  { level: 1, prompt: '这是我___朋友。', options: ['的', '了', '吗', '不'], answer: '的', pinyin: 'Zhè shì wǒ de péngyou.', vi: 'Đây là bạn của tôi.', explanation: 'Dùng trợ từ kết cấu "的" để biểu thị quan hệ sở hữu.' },
  { level: 1, prompt: '明天我___去北京。', options: ['想', '喝', '叫', '住'], answer: '想', pinyin: 'Míngtiān wǒ xiǎng qù Běijīng.', vi: 'Ngày mai tôi muốn đi Bắc Kinh.', explanation: 'Động từ năng nguyện "想" (muốn/định) đứng trước động từ "去".' },
  { level: 1, prompt: '这个苹果___块钱？', options: ['几', '谁', '哪儿', '怎么'], answer: '几', pinyin: 'Zhège píngguǒ jǐ kuài qián?', vi: 'Quả táo này mấy tệ?', explanation: 'Hỏi giá tiền nhỏ dưới 10 thường dùng "几块钱".' },
  { level: 1, prompt: '妈妈___家做饭。', options: ['在', '是', '有', '去'], answer: '在', pinyin: 'Māma zài jiā zuò fàn.', vi: 'Mẹ ở nhà nấu cơm.', explanation: 'Giới từ "在 + địa điểm + động từ" chỉ nơi diễn ra hành động.' },
  { level: 1, prompt: '我___喝咖啡。', options: ['不', '没', '哪', '很'], answer: '不', pinyin: 'Wǒ bù hē kāfēi.', vi: 'Tôi không uống cà phê.', explanation: 'Dùng "不" để phủ định thói quen hoặc ý muốn ở hiện tại/tương lai.' },
  { level: 1, prompt: '你是老师___？', options: ['吗', '的', '了', '也'], answer: '吗', pinyin: 'Nǐ shì lǎoshī ma?', vi: 'Bạn là giáo viên phải không?', explanation: 'Đặt trợ từ nghi vấn "吗" cuối câu trần thuật để tạo câu hỏi Có/Không.' },

  // HSK 2
  { level: 2, prompt: '虽然下雨了，___我们还是去玩了。', options: ['但是', '因为', '所以', '而且'], answer: '但是', pinyin: 'Suīrán xià yǔ le, dànshì wǒmen háishi qù wán le.', vi: 'Tuy trời mưa nhưng chúng tôi vẫn đi chơi.', explanation: 'Cặp liên từ tương phản chuẩn là "虽然…但是…" (tuy…nhưng…).' },
  { level: 2, prompt: '我比哥哥___两岁。', options: ['大', '高', '远', '长'], answer: '大', pinyin: 'Wǒ bǐ gēge dà liǎng suì.', vi: 'Tôi lớn hơn anh trai 2 tuổi.', explanation: 'So sánh tuổi tác dùng tính từ "大" (lớn hơn) hoặc "小" (nhỏ hơn).' },
  { level: 2, prompt: '你___每天早睡早起，对身体好。', options: ['应该', '正在', '已经', '刚才'], answer: '应该', pinyin: 'Nǐ yīnggāi měitiān zǎo shuì zǎo qǐ.', vi: 'Bạn nên ngủ sớm dậy sớm mỗi ngày.', explanation: 'Động từ năng nguyện "应该" diễn đạt lời khuyên "nên".' },
  { level: 2, prompt: '请___窗户打开。', options: ['把', '被', '比', '向'], answer: '把', pinyin: 'Qǐng bǎ chuānghu dǎkāi.', vi: 'Hãy mở cửa sổ ra.', explanation: 'Câu chữ "把" đưa tân ngữ xác định lên trước động từ để nhấn mạnh sự tác động.' },
  { level: 2, prompt: '她正在___音乐呢。', options: ['听', '看', '买', '穿'], answer: '听', pinyin: 'Tā zhèngzài tīng yīnyuè ne.', vi: 'Cô ấy đang nghe nhạc.', explanation: 'Cụm từ đúng là "听音乐" (nghe nhạc).' },
  { level: 2, prompt: '北京的冬天___越南冷多了。', options: ['比', '跟', '从', '离'], answer: '比', pinyin: 'Běijīng de dòngtiān bǐ Yuènán lěng duō le.', vi: 'Mùa đông Bắc Kinh lạnh hơn Việt Nam nhiều.', explanation: 'Cấu trúc so sánh hơn: A + 比 + B + tính từ + 多了.' },
  { level: 2, prompt: '我___在学习汉语。', options: ['一直', '一下', '一起', '一边'], answer: '一直', pinyin: 'Wǒ yìzhí zài xuéxí Hànyǔ.', vi: 'Tôi vẫn luôn học tiếng Trung.', explanation: 'Phó từ "一直" diễn đạt hành động liên tục kéo dài.' },
  { level: 2, prompt: '你___什么时候回家的？', options: ['是', '有', '会', '能'], answer: '是', pinyin: 'Nǐ shì shénme shíhou huí jiā de?', vi: 'Bạn về nhà lúc nào thế?', explanation: 'Cấu trúc nhấn mạnh "是…的" dùng cho hành động đã xảy ra.' },
  { level: 2, prompt: '这件衣服太___了，有大一点的吗？', options: ['小', '快', '贵', '远'], answer: '小', pinyin: 'Zhè jiàn yīfu tài xiǎo le, yǒu dà yìdiǎn de ma?', vi: 'Cái áo này nhỏ quá, có cái lớn hơn chút không?', explanation: 'Vế sau hỏi "có cái lớn hơn không" nên vế trước phải là "小" (nhỏ).' },
  { level: 2, prompt: '昨天我___学校打篮球。', options: ['去', '来', '从', '到'], answer: '去', pinyin: 'Zuótiān wǒ qù xuéxiào dǎ lánqiú.', vi: 'Hôm qua tôi đến trường chơi bóng rổ.', explanation: 'Câu liên động "去 + địa điểm + hành động".' },

  // HSK 3
  { level: 3, prompt: '___努力学习，才能取得好成绩。', options: ['只有', '只要', '除了', '虽然'], answer: '只有', pinyin: 'Zhǐyǒu nǔlì xuéxí, cái néng qǔdé hǎo chéngjì.', vi: 'Chỉ có chăm chỉ học tập mới đạt thành tích tốt.', explanation: 'Cặp cố định "只有…才…" (chỉ khi…mới…).' },
  { level: 3, prompt: '我对画画儿非常感___。', options: ['兴趣', '意思', '满意', '清楚'], answer: '兴趣', pinyin: 'Wǒ duì huàhuàr fēicháng gǎn xìngqù.', vi: 'Tôi rất hứng thú với việc vẽ tranh.', explanation: 'Cấu trúc cố định "对…感兴趣" (có hứng thú với…).' },
  { level: 3, prompt: '他一边吃饭，___看新闻。', options: ['一边', '而且', '或者', '还是'], answer: '一边', pinyin: 'Tā yìbiān chī fàn, yìbiān kàn xīnwén.', vi: 'Anh ấy vừa ăn cơm vừa xem tin tức.', explanation: 'Cấu trúc "一边…一边…" diễn tả 2 hành động đồng thời.' },
  { level: 3, prompt: '___下雨了，运动会还是照常举行。', options: ['即使', '因为', '既然', '所以'], answer: '即使', pinyin: 'Jíshǐ xià yǔ le, yùndònghuì háishi zhàocháng jǔxíng.', vi: 'Dù trời mưa thì hội thao vẫn diễn ra bình thường.', explanation: '"即使…也/还是…" diễn đạt nhượng bộ "ngay cả khi…vẫn…".' },
  { level: 3, prompt: '你___感冒了，就多喝点热水吧。', options: ['既然', '除非', '不仅', '无论'], answer: '既然', pinyin: 'Nǐ jìrán gǎnmào le, jiù duō hē diǎn rè shuǐ ba.', vi: 'Đã bị cảm rồi thì uống nhiều nước nóng chút nhé.', explanation: 'Cấu trúc "既然…就…" (đã…thì…) nêu sự việc đã rõ rồi đưa ra đề nghị.' },
  { level: 3, prompt: '这个问题___简单，其实很复杂。', options: ['看起来', '听起来', '吃起来', '走起来'], answer: '看起来', pinyin: 'Zhège wèntí kàn qǐlái jiǎndān, qíshí hěn fùzá.', vi: 'Vấn đề này nhìn có vẻ đơn giản, thực ra rất phức tạp.', explanation: '"看起来" nghĩa là "nhìn có vẻ / xem ra".' },
  { level: 3, prompt: '我的手机___弟弟借走了。', options: ['被', '把', '对', '比'], answer: '被', pinyin: 'Wǒ de shǒujī bèi dìdi jiè zǒu le.', vi: 'Điện thoại của tôi bị em trai mượn mất rồi.', explanation: 'Câu bị động dùng giới từ "被" đặt trước người thực hiện hành động.' },
  { level: 3, prompt: '越往北走，天气就___冷。', options: ['越', '更', '最', '挺'], answer: '越', pinyin: 'Yuè wǎng běi zǒu, tiānqì jiù yuè lěng.', vi: 'Càng đi về phía bắc thời tiết càng lạnh.', explanation: 'Cặp cấu trúc tăng tiến "越…越…".' },
  { level: 3, prompt: '___周一以外，每天我都有空。', options: ['除了', '为了', '由于', '关于'], answer: '除了', pinyin: 'Chúle zhōuyī yǐwài, měitiān wǒ dōu yǒu kòng.', vi: 'Ngoài thứ Hai ra, ngày nào tôi cũng rảnh.', explanation: 'Cấu trúc "除了…以外，…都…" biểu thị ngoại trừ.' },
  { level: 3, prompt: '你打算坐飞机去___坐高铁去？', options: ['还是', '或者', '但是', '并且'], answer: '还是', pinyin: 'Nǐ dǎsuàn zuò fēijī qù háishi zuò gāotiě qù?', vi: 'Bạn định đi máy bay hay đi tàu cao tốc?', explanation: 'Câu hỏi lựa chọn dùng "还是", câu trần thuật dùng "或者".' },

  // HSK 4
  { level: 4, prompt: '___你提前告诉我，我也不会等这么久。', options: ['要是', '尽管', '既然', '与其'], answer: '要是', pinyin: 'Yàoshi nǐ tíqián gàosu wǒ, wǒ yě búhuì děng zhème jiǔ.', vi: 'Nếu bạn báo trước cho tôi thì tôi đã không chờ lâu thế.', explanation: '"要是" dùng trong câu điều kiện giả định giống "如果".' },
  { level: 4, prompt: '这次考试我没复习好，___没通过。', options: ['因此', '反而', '况且', '哪怕'], answer: '因此', pinyin: 'Zhè cì kǎoshì wǒ méi fùxí hǎo, yīncǐ méi tōngguò.', vi: 'Kỳ thi này tôi ôn chưa tốt, do đó chưa đỗ.', explanation: '"因此" (do đó/vì vậy) nối nguyên nhân và kết quả.' },
  { level: 4, prompt: '他非但没生气，___耐心地解释了一遍。', options: ['反而', '从而', '甚至', '何况'], answer: '反而', pinyin: 'Tā fēidàn méi shēngqì, fǎn’ér nàixīn de jiěshì le yí biàn.', vi: 'Anh ấy chẳng những không giận mà trái lại còn kiên nhẫn giải thích.', explanation: '"反而" (ngược lại/trái lại) biểu thị kết quả đi ngược dự đoán.' },
  { level: 4, prompt: '___在家看电视，不如出去散散步。', options: ['与其', '宁可', '哪怕', '除非'], answer: '与其', pinyin: 'Yǔqí zài jiā kàn diànshì, bùrú chūqù sànsanbù.', vi: 'Thay vì ở nhà xem TV, chi bằng ra ngoài đi dạo.', explanation: 'Cặp "与其…不如…" biểu đạt so sánh lựa chọn.' },
  { level: 4, prompt: '___是周末，图书馆也挤满了学生。', options: ['哪怕', '既然', '否则', '以便'], answer: '哪怕', pinyin: 'Nǎpà shì zhōumò, túshūguǎn yě jǐmǎn le xuéshēng.', vi: 'Ngay cả cuối tuần, thư viện vẫn đông kín sinh viên.', explanation: '"哪怕…也…" nhấn mạnh nhượng bộ giả định.' },
  { level: 4, prompt: '你得赶紧出发，___会错过火车。', options: ['否则', '而且', '甚至', '于是'], answer: '否则', pinyin: 'Nǐ děi gǎnjǐn chūfā, fǒuzé huì cuòguò huǒchē.', vi: 'Bạn phải xuất phát ngay, nếu không sẽ lỡ tàu.', explanation: '"否则" nghĩa là "nếu không / bằng không".' },
  { level: 4, prompt: '我提前订好票，___当天排队买票。', options: ['以免', '由于', '尽管', '除非'], answer: '以免', pinyin: 'Wǒ tíqián dìng hǎo piào, yǐmiǎn dāngtiān páiduì mǎi piào.', vi: 'Tôi đặt vé trước để tránh hôm đó phải xếp hàng mua vé.', explanation: '"以免" nghĩa là "để tránh / kẻo".' },
  { level: 4, prompt: '这本书的内容___丰富，语言也很生动。', options: ['相当', '略微', '未免', '何必'], answer: '相当', pinyin: 'Zhè běn shū de nèiróng xiāngdāng fēngfù.', vi: 'Nội dung cuốn sách này khá phong phú.', explanation: 'Phó từ mức độ "相当" nghĩa là "khá / tương đối".' },
  { level: 4, prompt: '___经济水平提高，人们越来越注重健康。', options: ['随着', '按照', '至于', '趁着'], answer: '随着', pinyin: 'Suízhe jīngjì shuǐpíng tígāo, rénmen yuèláiyuè zhùzhòng jiànkāng.', vi: 'Cùng với mức sống kinh tế tăng, người ta càng chú trọng sức khỏe.', explanation: 'Giới từ "随着" (cùng với sự...) diễn tả sự biến đổi song hành.' },
  { level: 4, prompt: '这件事情___他负责，你不用担心。', options: ['由', '被', '比', '往'], answer: '由', pinyin: 'Zhè jiàn shìqing yóu tā fùzé.', vi: 'Việc này do anh ấy phụ trách.', explanation: 'Giới từ "由" dùng để chỉ người chịu trách nhiệm thực hiện.' },

  // HSK 5
  { level: 5, prompt: '___遇到什么突发情况，我们都要保持冷静。', options: ['无论', '何况', '乃至', '鉴于'], answer: '无论', pinyin: 'Wúlùn yùdào shénme tūfā qíngkuàng, wǒmen dōu yào bǎochí lěngjìng.', vi: 'Dù gặp tình huống bất ngờ nào, chúng ta đều phải giữ bình tĩnh.', explanation: 'Cấu trúc "无论…都…" (bất kể…đều…).' },
  { level: 5, prompt: '连他这么优秀的人都没考上，___我呢？', options: ['何况', '何必', '宁可', '既然'], answer: '何况', pinyin: 'Lián tā zhème yōuxiù de rén dōu méi kǎoshàng, hékuàng wǒ ne?', vi: 'Ngay cả người giỏi như anh ấy còn trượt, huống chi là tôi?', explanation: '"何况" nghĩa là "huống chi / huống hồ" dùng trong câu phản vấn.' },
  { level: 5, prompt: '___当前天气恶劣，航班将推迟两小时起飞。', options: ['鉴于', '除非', '尽管', '以便'], answer: '鉴于', pinyin: 'Jiànyú dāngqián tiānqì èliè, hángbān jiāng tuīchí liǎng xiǎoshí qǐfēi.', vi: 'Xét thấy thời tiết hiện tại xấu, chuyến bay sẽ hoãn 2 tiếng.', explanation: '"鉴于" (xét thấy / căn cứ vào) dùng trong văn viết trang trọng.' },
  { level: 5, prompt: '他___少赚一点钱，也不愿意失去客户信任。', options: ['宁可', '与其', '哪怕', '否则'], answer: '宁可', pinyin: 'Tā nìngkě shǎo zhuàn yìdiǎn qián, yě bú yuànyì shīqù kèhù xìnrèn.', vi: 'Anh ấy thà kiếm ít tiền hơn chứ không muốn mất niềm tin khách hàng.', explanation: 'Cặp "宁可…也不…" diễn đạt sự lựa chọn dứt khoát.' },
  { level: 5, prompt: '这项政策惠及了国内___周边地区的企业。', options: ['乃至', '何况', '以免', '未免'], answer: '乃至', pinyin: 'Zhè xiàng zhèngcè huìjí le guónèi nǎizhì zhōubiān dìqū de qǐyè.', vi: 'Chính sách này mang lại lợi ích cho doanh nghiệp trong nước và cả khu vực lân cận.', explanation: '"乃至" nghĩa là "thậm chí đến cả / cho tới".' },
  { level: 5, prompt: '他仅仅因为一点小事就发脾气，___太冲动了。', options: ['未免', '难免', '不免', '固然'], answer: '未免', pinyin: 'Tā jǐnjǐn yīnwèi yìdiǎn xiǎoshì jiù fā píqi, wèimiǎn tài chōngdòng le.', vi: 'Anh ấy chỉ vì chuyện nhỏ mà nổi nóng, e là hơi bốc đồng.', explanation: '"未免" biểu đạt sự đánh giá nhẹ nhàng "quả thực có phần hơi...".' },
  { level: 5, prompt: '这项新发明在医学界引起了___的关注。', options: ['广泛', '急剧', '敏锐', '严密'], answer: '广泛', pinyin: 'Zhè xiàng xīn fāmíng zài yīxuéjiè yǐnqǐ le guǎngfàn de guānzhù.', vi: 'Phát minh mới này gây ra sự quan tâm rộng rãi trong giới y học.', explanation: 'Cụm từ cố định "广泛的关注" (sự quan tâm rộng rãi).' },
  { level: 5, prompt: '刚来陌生城市生活，___会感到有些不适应。', options: ['难免', '未免', '何必', '固然'], answer: '难免', pinyin: 'Gāng lái mòshēng chéngshì shēnghuó, nánmiǎn huì gǎndào yǒuxiē bú shìyìng.', vi: 'Mới đến thành phố xa lạ sinh sống, khó tránh khỏi cảm thấy chưa quen.', explanation: '"难免" nghĩa là "khó tránh khỏi".' },
  { level: 5, prompt: '___你已经尽了全力，就不要再自责了。', options: ['既然', '即使', '除非', '尽管'], answer: '既然', pinyin: 'Jìrán nǐ yǐjīng jìn le quánlì, jiù búyào zài zìzé le.', vi: 'Đã cố gắng hết sức rồi thì đừng tự trách nữa.', explanation: '"既然…就…" dựa vào sự thật đã xảy ra để đưa ra lời khuyên.' },
  { level: 5, prompt: '他们___深入调查，终于查明了事故的真正原因。', options: ['经过', '通过', '关于', '依照'], answer: '经过', pinyin: 'Tāmen jīngguò shēnrù diàochá, zhōngyú chámíng le shìgù de zhēnzhèng yuányīn.', vi: 'Sau khi điều tra sâu rộng, họ cuối cùng đã làm rõ nguyên nhân vụ tai nạn.', explanation: '"经过" nhấn mạnh quá trình trải qua rồi đạt kết quả.' },

  // HSK 6
  { level: 6, prompt: '这一观点___有其合理之处，但也存在明显的局限性。', options: ['固然', '尚且', '岂止', '况且'], answer: '固然', pinyin: 'Zhè yì guāndiǎn gùrán yǒu qí hélǐ zhī chù, dàn yě cúnzài míngxiǎn de júxiànxìng.', vi: 'Quan điểm này tuy có điểm hợp lý, nhưng cũng tồn tại hạn chế rõ rệt.', explanation: '"固然…但…" thừa nhận một sự thật rồi chuyển ý phản biện.' },
  { level: 6, prompt: '这项改革并非___，需要长期坚持才能看到成效。', options: ['一蹴而就', '半途而废', '画蛇添足', '雪中送炭'], answer: '一蹴而就', pinyin: 'Zhè xiàng gǎigé bìngfēi yícù’érjiù.', vi: 'Cuộc cải cách này không thể thành công ngay lập tức.', explanation: '"一蹴而就" nghĩa là làm một phát ăn ngay / đạt được tức thì.' },
  { level: 6, prompt: '专业人员___难以解决这一难题，更别说初学者了。', options: ['尚且', '未免', '宁愿', '反而'], answer: '尚且', pinyin: 'Zhuānyè rényuán shàngqiě nányǐ jiějué zhè yì nántí, gèng biéshuō chūxuézhě le.', vi: 'Chuyên gia còn khó giải quyết vấn đề này, huống chi người mới học.', explanation: 'Cặp "尚且…何况/更别说…" (ngay cả…còn…, huống chi…).' },
  { level: 6, prompt: '我们应___长远眼光看待当前面临的挑战。', options: ['以', '于', '令', '把'], answer: '以', pinyin: 'Wǒmen yīng yǐ chángyuǎn yǎnguāng kàndài dāngqián miànlín de tiǎozhàn.', vi: 'Chúng ta nên nhìn nhận thách thức hiện tại bằng tầm nhìn dài hạn.', explanation: 'Giới từ văn viết "以 + danh từ" nghĩa là "dùng / bằng".' },
  { level: 6, prompt: '他在演讲中引经据典，论述十分___。', options: ['严密', '潦草', '粗糙', '琐碎'], answer: '严密', pinyin: 'Tā zài yǎnjiǎng zhōng yǐnjīngjùdiǎn, lùnshù shífēn yánmì.', vi: 'Trong bài diễn thuyết anh ấy dẫn chứng phong phú, lập luận rất chặt chẽ.', explanation: '"严密" (chặt chẽ, kín kẽ) dùng cho logic và lập luận.' },
  { level: 6, prompt: '该项目历时三年，终于圆满___。', options: ['竣工', '诞生', '萌芽', '流逝'], answer: '竣工', pinyin: 'Zhège xiàngmù lìshí sān nián, zhōngyú yuánmǎn jùngōng.', vi: 'Dự án kéo dài 3 năm cuối cùng đã hoàn thành tốt đẹp.', explanation: '"竣工" dùng cho công trình/dự án hoàn tất xây dựng.' },
  { level: 6, prompt: '任何结论都必须建立在___的事实基础之上。', options: ['确凿', '模糊', '偶然', '空洞'], answer: '确凿', pinyin: 'Rènhé jiélùn dōu bìxū jiànlì zài quèzáo de shìshí jīchǔ zhīshàng.', vi: 'Mọi kết luận đều phải đặt trên cơ sở sự thật xác thực.', explanation: '"确凿" nghĩa là xác thực, chắc chắn không thể nghi ngờ.' },
  { level: 6, prompt: '新旧动能转换正___着产业结构不断优化升级。', options: ['驱动', '遏制', '削弱', '耽误'], answer: '驱动', pinyin: 'Xīn jiù dòngnéng zhuǎnhuàn zhèng qūdòngzhe chǎnyè jiégòu búduàn yōuhuà.', vi: 'Chuyển đổi động lực mới cũ đang thúc đẩy cơ cấu ngành nghề tối ưu.', explanation: '"驱动" nghĩa là thúc đẩy, tạo động lực cho quá trình phát triển.' },
  { level: 6, prompt: '面对危机，团队成员___，共同渡过了难关。', options: ['同舟共济', '各自为政', '袖手旁观', '一盘散沙'], answer: '同舟共济', pinyin: 'Miànduì wēijī, tuánduì chéngyuán tóngzhōu gòngjì.', vi: 'Trước khủng hoảng, cả đội đồng lòng vượt qua khó khăn.', explanation: '"同舟共济" (cùng thuyền vượt sông) chỉ sự đoàn kết lúc hoạn nạn.' },
  { level: 6, prompt: '他的发言切中___，赢得了全场听众的热烈掌声。', options: ['要害', '皮毛', '角落', '边缘'], answer: '要害', pinyin: 'Tā de fāyán qièzhòng yàohài.', vi: 'Bài phát biểu của anh ấy đánh trúng điểm cốt lõi.', explanation: 'Cụm từ cố định "切中要害" (đánh trúng trọng tâm/mấu chốt).' },
];

export const CURATED_ORDER_QUESTIONS: CuratedOrderQuestion[] = [
  // HSK 1
  { level: 1, words: ['我', '是', '越南', '人'], answer: '我是越南人', pinyin: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.', explanation: 'Trật tự câu cơ bản: Chủ ngữ + 是 + Danh từ.' },
  { level: 1, words: ['你', '叫', '什么', '名字'], answer: '你叫什么名字', pinyin: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?', explanation: 'Trong câu hỏi tiếng Trung, từ nghi vấn "什么" đứng ở vị trí câu trả lời.' },
  { level: 1, words: ['今天', '天气', '很', '好'], answer: '今天天气很好', pinyin: 'Jīntiān tiānqì hěn hǎo.', vi: 'Thời tiết hôm nay rất đẹp.', explanation: 'Thời gian đứng đầu câu, sau đó là Chủ ngữ + 很 + Tính từ.' },
  { level: 1, words: ['我', '想', '喝', '中国茶'], answer: '我想喝中国茶', pinyin: 'Wǒ xiǎng hē Zhōngguó chá.', vi: 'Tôi muốn uống trà Trung Quốc.', explanation: 'Chủ ngữ + 想 + Động từ + Tân ngữ.' },
  { level: 1, words: ['妈妈', '在', '家', '看书'], answer: '妈妈在家看书', pinyin: 'Māma zài jiā kànshū.', vi: 'Mẹ ở nhà đọc sách.', explanation: 'Chủ ngữ + 在 + Địa điểm + Động từ.' },
  { level: 1, words: ['这', '个', '多少钱'], answer: '这个多少钱', pinyin: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?', explanation: 'Đại từ chỉ thị "这" + lượng từ "个" + 多少钱.' },
  { level: 1, words: ['明天', '我', '去', '学校'], answer: '明天我去学校', pinyin: 'Míngtiān wǒ qù xuéxiào.', vi: 'Ngày mai tôi đi đến trường.', explanation: 'Trạng ngữ thời gian "明天" đứng trước hoặc sau chủ ngữ.' },
  { level: 1, words: ['他', '会', '说', '汉语'], answer: '他会说汉语', pinyin: 'Tā huì shuō Hànyǔ.', vi: 'Anh ấy biết nói tiếng Trung.', explanation: 'Dùng "会" trước động từ chỉ kỹ năng học được.' },
  { level: 1, words: ['我', '每天', '晚上', '睡觉'], answer: '我每天晚上睡觉', pinyin: 'Wǒ měitiān wǎnshang shuìjiào.', vi: 'Mỗi tối tôi đi ngủ.', explanation: 'Thời gian sắp xếp từ lớn đến nhỏ: 每天 → 晚上.' },
  { level: 1, words: ['现在', '是', '下午', '三点'], answer: '现在是下午三点', pinyin: 'Xiànzài shì xiàwǔ sān diǎn.', vi: 'Bây giờ là 3 giờ chiều.', explanation: 'Buổi "下午" đặt trước giờ cụ thể "三点".' },

  // HSK 2
  { level: 2, words: ['我', '比', '你', '高', '一点'], answer: '我比你高一点', pinyin: 'Wǒ bǐ nǐ gāo yìdiǎn.', vi: 'Tôi cao hơn bạn một chút.', explanation: 'Cấu trúc so sánh: A + 比 + B + Tính từ + 一点.' },
  { level: 2, words: ['他', '正在', '房间', '听音乐'], answer: '他正在房间听音乐', pinyin: 'Tā zhèngzài fángjiān tīng yīnyuè.', vi: 'Anh ấy đang nghe nhạc trong phòng.', explanation: 'Chủ ngữ + 正在 + Địa điểm + Động từ.' },
  { level: 2, words: ['请', '你', '把', '门', '关上'], answer: '请你把门关上', pinyin: 'Qǐng nǐ bǎ mén guānshang.', vi: 'Phiền bạn đóng cửa lại.', explanation: 'Câu chữ "把": 主语 + 把 + Tân ngữ + Động từ + Bổ ngữ.' },
  { level: 2, words: ['坐', '地铁', '去', '公司', '很快'], answer: '坐地铁去公司很快', pinyin: 'Zuò dìtiě qù gōngsī hěn kuài.', vi: 'Đi tàu điện ngầm đến công ty rất nhanh.', explanation: 'Phương tiện "坐地铁" đứng trước hành động chính "去公司".' },
  { level: 2, words: ['虽然', '很累', '但是', '我', '很开心'], answer: '虽然很累但是我很开心', pinyin: 'Suīrán hěn lèi dànshì wǒ hěn kāixīn.', vi: 'Tuy rất mệt nhưng tôi rất vui.', explanation: 'Cặp liên từ "虽然…但是…" nối 2 mệnh đề tương phản.' },
  { level: 2, words: ['我', '已经', '吃过', '早饭', '了'], answer: '我已经吃过早饭了', pinyin: 'Wǒ yǐjīng chīguo zǎofàn le.', vi: 'Tôi đã ăn sáng rồi.', explanation: 'Phó từ "已经" đứng trước động từ, "了" ở cuối câu.' },
  { level: 2, words: ['她', '打算', '下个月', '去', '旅游'], answer: '她打算下个月去旅游', pinyin: 'Tā dǎsuàn xià ge yuè qù lǚyóu.', vi: 'Cô ấy dự định tháng sau đi du lịch.', explanation: 'Chủ ngữ + 打算 + Thời gian + Động từ.' },
  { level: 2, words: ['从', '这儿', '到', '机场', '很远'], answer: '从这儿到机场很远', pinyin: 'Cóng zhèr dào jīchǎng hěn yuǎn.', vi: 'Từ đây đến sân bay rất xa.', explanation: 'Cấu trúc "从 A 到 B" chỉ khoảng cách.' },
  { level: 2, words: ['你', '能', '帮', '我', '吗'], answer: '你能帮我吗', pinyin: 'Nǐ néng bāng wǒ ma?', vi: 'Bạn có thể giúp tôi không?', explanation: 'Động từ năng nguyện "能" đứng trước "帮我".' },
  { level: 2, words: ['这道菜', '既', '便宜', '又', '好吃'], answer: '这道菜既便宜又好吃', pinyin: 'Zhè dào cài jì piányi yòu hǎochī.', vi: 'Món này vừa rẻ vừa ngon.', explanation: 'Cấu trúc song song "既…又…".' },

  // HSK 3
  { level: 3, words: ['我', '对', '音乐', '很', '感兴趣'], answer: '我对音乐很感兴趣', pinyin: 'Wǒ duì yīnyuè hěn gǎn xìngqù.', vi: 'Tôi rất hứng thú với âm nhạc.', explanation: 'Cấu trúc cố định: Chủ ngữ + 对 + Đối tượng + 很感兴趣.' },
  { level: 3, words: ['只有', '坚持', '才能', '成功'], answer: '只有坚持才能成功', pinyin: 'Zhǐyǒu jiānchí cái néng chénggōng.', vi: 'Chỉ có kiên trì mới thành công.', explanation: 'Cặp điều kiện duy nhất "只有…才…".' },
  { level: 3, words: ['书', '被', '他', '借走', '了'], answer: '书被他借走了', pinyin: 'Shū bèi tā jiè zǒu le.', vi: 'Sách đã bị anh ấy mượn mất rồi.', explanation: 'Câu bị động: Đối tượng + 被 + Chủ thể + Động từ + 了.' },
  { level: 3, words: ['越', '努力', '成绩', '越', '好'], answer: '越努力成绩越好', pinyin: 'Yuè nǔlì chéngjì yuè hǎo.', vi: 'Càng nỗ lực thành tích càng tốt.', explanation: 'Cấu trúc tăng tiến "越 A 越 B".' },
  { level: 3, words: ['他', '一边', '听歌', '一边', '跑步'], answer: '他一边听歌一边跑步', pinyin: 'Tā yìbiān tīng gē yìbiān pǎobù.', vi: 'Anh ấy vừa nghe nhạc vừa chạy bộ.', explanation: 'Hai hành động diễn ra đồng thời dùng "一边…一边…".' },
  { level: 3, words: ['除了', '汉语', '我', '也', '学英语'], answer: '除了汉语我也学英语', pinyin: 'Chúle Hànyǔ wǒ yě xué Yīngyǔ.', vi: 'Ngoài tiếng Trung ra tôi còn học tiếng Anh.', explanation: 'Cấu trúc bổ sung "除了…，…也/还…".' },
  { level: 3, words: ['为了', '健康', '他', '每天', '锻炼'], answer: '为了健康他每天锻炼', pinyin: 'Wèile jiànkāng tā měitiān duànliàn.', vi: 'Vì sức khỏe anh ấy tập thể dục mỗi ngày.', explanation: 'Cụm mục đích "为了…" thường đứng đầu câu.' },
  { level: 3, words: ['这', '部', '电影', '看起来', '很有趣'], answer: '这部电影看起来很有趣', pinyin: 'Zhè bù diànyǐng kàn qǐlái hěn yǒuqù.', vi: 'Bộ phim này xem ra rất thú vị.', explanation: 'Lượng từ cho phim là "部", sau đó là "看起来".' },
  { level: 3, words: ['如果', '有时间', '我', '一定', '去'], answer: '如果有时间我一定去', pinyin: 'Rúguǒ yǒu shíjiān wǒ yídìng qù.', vi: 'Nếu có thời gian tôi nhất định đi.', explanation: 'Mệnh đề điều kiện "如果…" đứng trước kết quả.' },
  { level: 3, words: ['请', '把', '作业', '放到', '桌子上'], answer: '请把作业放到桌子上', pinyin: 'Qǐng bǎ zuòyè fàngdào zhuōzi shàng.', vi: 'Vui lòng đặt bài tập lên trên bàn.', explanation: 'Câu chữ 把 với bổ ngữ kết quả "放到".' },

  // HSK 4
  { level: 4, words: ['随着', '科技发展', '生活', '越来越', '方便'], answer: '随着科技发展生活越来越方便', pinyin: 'Suízhe kējì fāzhǎn shēnghuó yuèláiyuè fāngbiàn.', vi: 'Cùng với công nghệ phát triển, cuộc sống ngày càng tiện lợi.', explanation: 'Mở đầu bằng giới từ "随着…".' },
  { level: 4, words: ['与其', '等', '机会', '不如', '创造机会'], answer: '与其等机会不如创造机会', pinyin: 'Yǔqí děng jīhuì bùrú chuàngzào jīhuì.', vi: 'Thay vì chờ cơ hội chi bằng tự tạo cơ hội.', explanation: 'Cặp so sánh lựa chọn "与其…不如…".' },
  { level: 4, words: ['通过', '努力', '他', '实现了', '梦想'], answer: '通过努力他实现了梦想', pinyin: 'Tōngguò nǔlì tā shíxiàn le mèngxiǎng.', vi: 'Nhờ nỗ lực anh ấy đã thực hiện được ước mơ.', explanation: 'Giới từ "通过 + cách thức" đứng trước mệnh đề chính.' },
  { level: 4, words: ['既然', '决定了', '就', '坚持', '下去'], answer: '既然决定了就坚持下去', pinyin: 'Jìrán juédìng le jiù jiānchí xiàqù.', vi: 'Đã quyết định rồi thì hãy kiên trì tiếp tục.', explanation: 'Cặp "既然…就…" nối căn cứ và hành động.' },
  { level: 4, words: ['保护', '环境', '是', '大家的', '责任'], answer: '保护环境是大家的责任', pinyin: 'Bǎohù huánjìng shì dàjiā de zérèn.', vi: 'Bảo vệ môi trường là trách nhiệm của mọi người.', explanation: 'Cụm động-tân "保护环境" làm chủ ngữ.' },
  { level: 4, words: ['他', '提前', '到达', '以免', '迟到'], answer: '他提前到达以免迟到', pinyin: 'Tā tíqián dàodá yǐmiǎn chídào.', vi: 'Anh ấy đến sớm để tránh bị muộn.', explanation: '"以免" đứng trước hậu quả muốn tránh.' },
  { level: 4, words: ['不管', '多难', '我', '都不会', '放弃'], answer: '不管多难我都不会放弃', pinyin: 'Bùguǎn duō nán wǒ dōu búhuì fàngqì.', vi: 'Dù khó đến đâu tôi cũng không bỏ cuộc.', explanation: 'Cấu trúc "不管…都…" biểu thị không thay đổi dù hoàn cảnh nào.' },
  { level: 4, words: ['这个', '计划', '由', '她', '负责'], answer: '这个计划由她负责', pinyin: 'Zhège jìhuà yóu tā fùzé.', vi: 'Kế hoạch này do cô ấy phụ trách.', explanation: 'Giới từ "由" chỉ người đảm nhận trách nhiệm.' },
  { level: 4, words: ['阅读', '能', '开阔', '我们的', '眼界'], answer: '阅读能开阔我们的眼界', pinyin: 'Yuèdú néng kāikuò wǒmen de yǎnjiè.', vi: 'Đọc sách có thể mở rộng tầm mắt chúng ta.', explanation: 'Cụm từ cố định "开阔眼界".' },
  { level: 4, words: ['天气', '太冷', '因此', '活动', '推迟了'], answer: '天气太冷因此活动推迟了', pinyin: 'Tiānqì tài lěng yīncǐ huódòng tuīchí le.', vi: 'Trời quá lạnh do đó hoạt động bị hoãn.', explanation: '"因此" đặt giữa nguyên nhân và kết quả.' },

  // HSK 5
  { level: 5, words: ['唯有', '不断学习', '才能', '适应', '变化'], answer: '唯有不断学习才能适应变化', pinyin: 'Wéiyǒu búduàn xuéxí cái néng shìyìng biànhuà.', vi: 'Chỉ có không ngừng học hỏi mới thích ứng được thay đổi.', explanation: 'Văn viết trang trọng dùng "唯有…才能…".' },
  { level: 5, words: ['他', '宁可', '加班', '也不', '推迟交付'], answer: '他宁可加班也不推迟交付', pinyin: 'Tā nìngkě jiābān yě bù tuīchí jiāofù.', vi: 'Anh ấy thà tăng ca chứ không trì hoãn bàn giao.', explanation: 'Cấu trúc "宁可…也不…".' },
  { level: 5, words: ['沟通', '是', '消除', '误会的', '关键'], answer: '沟通是消除误会的关键', pinyin: 'Gōutōng shì xiāochú wùhuì de guānjiàn.', vi: 'Giao tiếp là chìa khóa xóa bỏ hiểu lầm.', explanation: 'Cụm "消除误会" (xóa bỏ hiểu lầm) làm định ngữ cho "关键".' },
  { level: 5, words: ['鉴于', '情况', '紧急', '会议', '提前举行'], answer: '鉴于情况紧急会议提前举行', pinyin: 'Jiànyú qíngkuàng jǐnjí huìyì tíqián jǔxíng.', vi: 'Xét thấy tình hình khẩn cấp, cuộc họp được tổ chức sớm.', explanation: 'Mệnh đề căn cứ "鉴于…" đứng đầu câu.' },
  { level: 5, words: ['我们', '应该', '以', '理性态度', '分析问题'], answer: '我们应该以理性态度分析问题', pinyin: 'Wǒmen yīnggāi yǐ lǐxìng tàidù fēnxī wèntí.', vi: 'Chúng ta nên dùng thái độ lý trí để phân tích vấn đề.', explanation: 'Giới từ "以…" đặt trước động từ "分析".' },
  { level: 5, words: ['这项', '研究', '引起了', '广泛的', '关注'], answer: '这项研究引起了广泛的关注', pinyin: 'Zhè xiàng yánjiū yǐnqǐ le guǎngfàn de guānzhù.', vi: 'Nghiên cứu này gây được sự quan tâm rộng rãi.', explanation: 'Cụm động-tân chuẩn: 引起 + 广泛的关注.' },
  { level: 5, words: ['无论', '结果', '如何', '我都', '无怨无悔'], answer: '无论结果如何我都无怨无悔', pinyin: 'Wúlùn jiéguǒ rúhé wǒ dōu wúyuànwúhuǐ.', vi: 'Dù kết quả thế nào tôi cũng không hối hận.', explanation: 'Thành ngữ "无怨无悔" kết thúc cấu trúc 无论…都…' },
  { level: 5, words: ['理论', '必须', '与', '实践', '相结合'], answer: '理论必须与实践相结合', pinyin: 'Lǐlùn bìxū yǔ shíjiàn xiāng jiéhé.', vi: 'Lý luận bắt buộc phải kết hợp với thực tiễn.', explanation: 'Cụm văn viết cố định "与…相结合".' },
  { level: 5, words: ['尊重', '差异', '有助于', '建立', '信任'], answer: '尊重差异有助于建立信任', pinyin: 'Zūnzhòng chāyì yǒuzhù yú jiànlì xìnrèn.', vi: 'Tôn trọng khác biệt giúp xây dựng niềm tin.', explanation: 'Cụm từ cố định "有助于" đứng trước mục tiêu tích cực.' },
  { level: 5, words: ['他', '反而', '更', '加倍', '努力了'], answer: '他反而更加倍努力了', pinyin: 'Tā fǎn’ér gèng jiābèi nǔlì le.', vi: 'Anh ấy trái lại càng nỗ lực gấp bội.', explanation: 'Phó từ "反而" biểu thị chuyển hướng bất ngờ.' },

  // HSK 6
  { level: 6, words: ['创新', '并非', '一蹴而就', '而是', '长期积累'], answer: '创新并非一蹴而就而是长期积累', pinyin: 'Chuàngxīn bìngfēi yícù’érjiù érshì chángqī jīlěi.', vi: 'Đổi mới không thể thành ngay mà là tích lũy lâu dài.', explanation: 'Cặp phản biện trang trọng "并非…而是…".' },
  { level: 6, words: ['任何', '结论', '都需', '建立在', '事实之上'], answer: '任何结论都需建立在事实之上', pinyin: 'Rènhé jiélùn dōu xū jiànlì zài shìshí zhīshàng.', vi: 'Mọi kết luận đều cần đặt trên nền tảng sự thật.', explanation: 'Cụm cấu trúc học thuật "建立在…之上".' },
  { level: 6, words: ['该', '方案', '固然', '可行', '但成本偏高'], answer: '该方案固然可行但成本偏高', pinyin: 'Gāi fāng’àn gùrán kěxíng dàn chéngběn piāngāo.', vi: 'Phương án này tuy khả thi nhưng chi phí hơi cao.', explanation: 'Cặp "固然…但…" dùng nhiều trong báo cáo.' },
  { level: 6, words: ['团队', '成员', '同舟共济', '共渡', '难关'], answer: '团队成员同舟共济共渡难关', pinyin: 'Tuánduì chéngyuán tóngzhōu gòngjì gòng dù nánguān.', vi: 'Các thành viên đồng lòng cùng vượt qua khó khăn.', explanation: 'Hai cụm 4 chữ nhịp nhàng: 同舟共济 + 共渡难关.' },
  { level: 6, words: ['语言', '承载着', '民族', '深厚的', '历史记忆'], answer: '语言承载着民族深厚的历史记忆', pinyin: 'Yǔyán chéngzàizhe mínzú shēnhòu de lìshǐ jìyì.', vi: 'Ngôn ngữ lưu giữ ký ức lịch sử sâu dày của dân tộc.', explanation: 'Động từ "承载着" đi với tân ngữ trừu tượng.' },
  { level: 6, words: ['改革', '需要', '循序渐进', '稳步', '推进'], answer: '改革需要循序渐进稳步推进', pinyin: 'Gǎigé xūyào xúnxùjiànjìn wěnbù tuījìn.', vi: 'Cải cách cần tiến hành từng bước vững chắc.', explanation: 'Trạng ngữ "循序渐进" bổ nghĩa cho "稳步推进".' },
  { level: 6, words: ['保持', '独立思考', '在', '当下', '尤为难得'], answer: '保持独立思考在当下尤为难得', pinyin: 'Bǎochí dúlì sīkǎo zài dāngxià yóuwéi nándé.', vi: 'Giữ tư duy độc lập hiện nay là điều đặc biệt quý giá.', explanation: 'Cụm "尤为难得" mang sắc thái nhấn mạnh trang trọng.' },
  { level: 6, words: ['他的', '论述', '逻辑', '严密', '切中要害'], answer: '他的论述逻辑严密切中要害', pinyin: 'Tā de lùnshù luóji yánmì qièzhòng yàohài.', vi: 'Lập luận của anh ấy chặt chẽ và đánh trúng trọng tâm.', explanation: 'Hai vị ngữ song song mô tả chất lượng bài viết.' },
  { level: 6, words: ['文明', '在', '交流', '互鉴中', '生生不息'], answer: '文明在交流互鉴中生生不息', pinyin: 'Wénmíng zài jiāoliú hùjiàn zhōng shēngshēng bùxī.', vi: 'Văn minh trường tồn qua sự giao lưu và học hỏi lẫn nhau.', explanation: 'Giới từ "在…中" bao trọn cụm "交流互鉴".' },
  { level: 6, words: ['专家', '尚且', '谨慎', '何况', '普通读者'], answer: '专家尚且谨慎何况普通读者', pinyin: 'Zhuānjiā shàngqiě jǐnshèn hékuàng pǔtōng dúzhě.', vi: 'Chuyên gia còn thận trọng huống chi độc giả bình thường.', explanation: 'Cặp so sánh tăng tiến "尚且…何况…".' },
];
