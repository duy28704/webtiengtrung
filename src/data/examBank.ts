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

  // Expanded HSK 1 (+6 -> 16)
  { level: 1, words: ['这是', '我', '妈妈', '的', '书'], answer: '这是我妈妈的书', pinyin: 'Zhè shì wǒ māma de shū.', vi: 'Đây là sách của mẹ tôi.', explanation: 'Trật tự sở hữu: 我妈妈的书.' },
  { level: 1, words: ['你', '喜欢', '吃', '中国菜', '吗'], answer: '你喜欢吃中国菜吗', pinyin: 'Nǐ xǐhuan chī Zhōngguó cài ma?', vi: 'Bạn có thích ăn món Trung Quốc không?', explanation: 'Trợ từ nghi vấn "吗" đặt cuối câu.' },
  { level: 1, words: ['医院', '在', '学校', '前面'], answer: '医院在学校前面', pinyin: 'Yīyuàn zài xuéxiào qiánmian.', vi: 'Bệnh viện ở phía trước trường học.', explanation: 'Cấu trúc chỉ vị trí: A + 在 + B + phương vị từ.' },
  { level: 1, words: ['我', '有', '两', '个', '朋友'], answer: '我有两个朋友', pinyin: 'Wǒ yǒu liǎng gè péngyou.', vi: 'Tôi có hai người bạn.', explanation: 'Số 2 đi với lượng từ dùng "两", không dùng "二".' },
  { level: 1, words: ['他', '明天', '上午', '来', '北京'], answer: '他明天上午来北京', pinyin: 'Tā míngtiān shàngwǔ lái Běijīng.', vi: 'Sáng mai anh ấy đến Bắc Kinh.', explanation: 'Thời gian sắp xếp từ lớn đến nhỏ trước động từ.' },
  { level: 1, words: ['今天', '非常', '冷'], answer: '今天非常冷', pinyin: 'Jīntiān fēicháng lěng.', vi: 'Hôm nay rất lạnh.', explanation: 'Phó từ mức độ "非常" đứng trước tính từ "冷".' },

  // Expanded HSK 2 (+6 -> 16)
  { level: 2, words: ['外面', '太冷', '你', '多穿点', '衣服'], answer: '外面太冷你多穿点衣服', pinyin: 'Wàimiàn tài lěng nǐ duō chuān diǎn yīfu.', vi: 'Ngoài trời lạnh quá bạn mặc thêm chút áo đi.', explanation: '"多 + Động từ + 点" biểu đạt lời khuyên làm thêm một chút.' },
  { level: 2, words: ['我', '昨天', '买了一本', '很有趣的', '书'], answer: '我昨天买了一本很有趣的书', pinyin: 'Wǒ zuótiān mǎi le yì běn hěn yǒuqù de shū.', vi: 'Hôm qua tôi mua một cuốn sách rất thú vị.', explanation: 'Lượng từ cho sách là "本", định ngữ "很有趣的" đứng trước "书".' },
  { level: 2, words: ['他', '跑得', '比', '哥哥', '快多了'], answer: '他跑得比哥哥快多了', pinyin: 'Tā pǎo de bǐ gēge kuài duō le.', vi: 'Cậu ấy chạy nhanh hơn anh trai nhiều.', explanation: 'Bổ ngữ trạng thái với "得" kết hợp câu so sánh "比".' },
  { level: 2, words: ['你', '以前', '去过', '上海', '吗'], answer: '你以前去过上海吗', pinyin: 'Nǐ yǐqián qùguo Shànghǎi ma?', vi: 'Trước đây bạn đã từng đi Thượng Hải chưa?', explanation: 'Trợ từ trải nghiệm "过" đứng ngay sau động từ "去".' },
  { level: 2, words: ['因为', '堵车', '所以', '我', '迟到了'], answer: '因为堵车所以我迟到了', pinyin: 'Yīnwèi dǔchē suǒyǐ wǒ chídào le.', vi: 'Vì kẹt xe nên tôi bị trễ.', explanation: 'Cặp liên từ nhân quả chuẩn "因为…所以…".' },
  { level: 2, words: ['我们', '先', '吃饭', '再', '看电影'], answer: '我们先吃饭再看电影', pinyin: 'Wǒmen xiān chīfàn zài kàn diànyǐng.', vi: 'Chúng ta ăn cơm trước rồi xem phim sau.', explanation: 'Trình tự hành động dùng cặp "先…再…".' },

  // Expanded HSK 3 (+6 -> 16)
  { level: 3, words: ['我', '终于', '找到了', '丢失的', '钥匙'], answer: '我终于找到了丢失的钥匙', pinyin: 'Wǒ zhōngyú zhǎodào le diūshī de yàoshi.', vi: 'Cuối cùng tôi cũng tìm thấy chiếc chìa khóa bị mất.', explanation: 'Phó từ "终于" (cuối cùng) đứng trước động từ "找到".' },
  { level: 3, words: ['天气', '变得', '越来越', '暖和了'], answer: '天气变得越来越暖和了', pinyin: 'Tiānqì biàn de yuèláiyuè nuǎnhuo le.', vi: 'Thời tiết trở nên ngày càng ấm áp rồi.', explanation: 'Cụm "越来越 + tính từ" chỉ sự biến đổi tăng dần.' },
  { level: 3, words: ['这个', '问题', '已经', '被', '解决了'], answer: '这个问题已经被解决了', pinyin: 'Zhège wèntí yǐjīng bèi jiějué le.', vi: 'Vấn đề này đã được giải quyết rồi.', explanation: 'Phó từ "已经" đứng trước giới từ bị động "被".' },
  { level: 3, words: ['他', '认真地', '完成了', '所有的', '任务'], answer: '他认真地完成了所有的任务', pinyin: 'Tā rènzhēn de wánchéng le suǒyǒu de rènwu.', vi: 'Anh ấy nghiêm túc hoàn thành toàn bộ nhiệm vụ.', explanation: 'Trạng ngữ tính từ dùng trợ từ "地" trước động từ.' },
  { level: 3, words: ['不管', '多忙', '她都', '坚持', '锻炼'], answer: '不管多忙她都坚持锻炼', pinyin: 'Bùguǎn duō máng tā dōu jiānchí duànliàn.', vi: 'Bất kể bận đến đâu cô ấy vẫn kiên trì tập luyện.', explanation: 'Cặp "不管…都…" biểu đạt không thay đổi điều kiện.' },
  { level: 3, words: ['这里', '不仅', '安静', '而且', '交通方便'], answer: '这里不仅安静而且交通方便', pinyin: 'Zhèlǐ bùjǐn ānjìng érqiě jiāotōng fāngbiàn.', vi: 'Nơi đây không những yên tĩnh mà giao thông còn thuận tiện.', explanation: 'Cặp liên từ tăng tiến "不仅…而且…".' },

  // Expanded HSK 4 (+6 -> 16)
  { level: 4, words: ['这次', '经历', '让我', '学到了', '很多道理'], answer: '这次经历让我学到了很多道理', pinyin: 'Zhè cì jīnglì ràng wǒ xuédào le hěn duō dàolǐ.', vi: 'Trải nghiệm lần này giúp tôi học được nhiều bài học.', explanation: 'Câu kiêm ngữ dùng động từ sai khiến "让".' },
  { level: 4, words: ['即使', '失败了', '也', '不要', '失去信心'], answer: '即使失败了也不要失去信心', pinyin: 'Jíshǐ shībài le yě búyào shīqù xìnxīn.', vi: 'Dù thất bại cũng đừng đánh mất niềm tin.', explanation: 'Cặp nhượng bộ "即使…也…".' },
  { level: 4, words: ['我们', '必须', '按时', '完成', '这项工作'], answer: '我们必须按时完成这项工作', pinyin: 'Wǒmen bìxū ànshí wánchéng zhè xiàng gōngzuò.', vi: 'Chúng ta bắt buộc phải hoàn thành đúng hạn công việc này.', explanation: 'Trạng ngữ "按时" (đúng hạn) đứng trước "完成".' },
  { level: 4, words: ['由于', '缺乏经验', '他', '犯了', '几个错误'], answer: '由于缺乏经验他犯了几个错误', pinyin: 'Yóuyú quēfá jīngyàn tā fàn le jǐ ge cuòwù.', vi: 'Do thiếu kinh nghiệm nên anh ấy mắc vài sai sót.', explanation: 'Giới từ nguyên nhân trang trọng "由于…" đứng đầu câu.' },
  { level: 4, words: ['保持', '良好心态', '对健康', '十分', '重要'], answer: '保持良好心态对健康十分重要', pinyin: 'Bǎochí liánghǎo xīntài duì jiànkāng shífēn zhòngyào.', vi: 'Giữ tâm thế tốt rất quan trọng đối với sức khỏe.', explanation: 'Cấu trúc "对…十分重要" diễn tả tầm quan trọng.' },
  { level: 4, words: ['他', '非但', '没放弃', '反而', '更努力了'], answer: '他非但没放弃反而更努力了', pinyin: 'Tā fēidàn méi fàngqì fǎn’ér gèng nǔlì le.', vi: 'Anh ấy chẳng những không bỏ cuộc mà trái lại còn cố gắng hơn.', explanation: 'Cặp tương phản tăng tiến "非但…反而…".' },

  // Expanded HSK 5 (+6 -> 16)
  { level: 5, words: ['经过', '反复讨论', '大家', '达成了', '一致意见'], answer: '经过反复讨论大家达成了一致意见', pinyin: 'Jīngguò fǎnfù tǎolùn dàjiā dáchéng le yízhì yìjiàn.', vi: 'Qua thảo luận kỹ lưỡng, mọi người đã đạt được đồng thuận.', explanation: 'Cụm từ cố định "达成一致意见".' },
  { level: 5, words: ['这一', '举措', '明显', '缓解了', '交通拥堵'], answer: '这一举措明显缓解了交通拥堵', pinyin: 'Zhè yì jǔcuò míngxiǎn huǎnjiě le jiāotōng yōngdǔ.', vi: 'Biện pháp này đã giảm rõ rệt tình trạng ùn tắc giao thông.', explanation: 'Cụm động-tân chuẩn: 缓解 + 交通拥堵.' },
  { level: 5, words: ['他', '凭借', '扎实功底', '赢得了', '评委认可'], answer: '他凭借扎实功底赢得了评委认可', pinyin: 'Tā píngjiè zhashí gōngdǐ yíngdé le píngwěi rènkě.', vi: 'Anh ấy nhờ nền tảng vững chắc mà giành được sự công nhận từ giám khảo.', explanation: 'Giới từ "凭借" nghĩa là "dựa vào / nhờ vào".' },
  { level: 5, words: ['我们', '不应', '仅凭', '表面现象', '下结论'], answer: '我们不应仅凭表面现象下结论', pinyin: 'Wǒmen bù yīng jǐn píng biǎomiàn xiànxiàng xià jiélùn.', vi: 'Chúng ta không nên chỉ dựa vào hiện tượng bề ngoài mà kết luận.', explanation: 'Cụm từ cố định "下结论" (đưa ra kết luận).' },
  { level: 5, words: ['合理', '规划时间', '有助于', '提升', '学习效率'], answer: '合理规划时间有助于提升学习效率', pinyin: 'Hélǐ guīhuà shíjiān yǒuzhù yú tíshēng xuéxí xiàolǜ.', vi: 'Quy hoạch thời gian hợp lý giúp nâng cao hiệu quả học tập.', explanation: 'Cụm động từ chủ ngữ + "有助于" + mục tiêu.' },
  { level: 5, words: ['尽管', '阻力重重', '她依然', '坚定地', '推进项目'], answer: '尽管阻力重重她依然坚定地推进项目', pinyin: 'Jǐnguǎn zǔlì chóngchóng tā yīrán jiāndìng de tuījìn xiàngmù.', vi: 'Dù gặp nhiều trở ngại, cô ấy vẫn kiên định thúc đẩy dự án.', explanation: 'Cặp nhượng bộ văn viết "尽管…依然…".' },

  // Expanded HSK 6 (+6 -> 16)
  { level: 6, words: ['传统', '与现代', '并非', '对立', '而是相辅相成'], answer: '传统与现代并非对立而是相辅相成', pinyin: 'Chuántǒng yǔ xiàndài bìngfēi duìlì érshì xiāngfǔxiāngchéng.', vi: 'Truyền thống và hiện đại không hề đối lập mà bổ trợ lẫn nhau.', explanation: 'Cặp phản biện "并非…而是…" kết hợp thành ngữ 相辅相成.' },
  { level: 6, words: ['这一', '发现', '为后续研究', '奠定了', '坚实基础'], answer: '这一发现为后续研究奠定了坚实基础', pinyin: 'Zhè yì fāxiàn wèi hòuxù yánjiū diàndìng le jiānshí jīchǔ.', vi: 'Phát hiện này đặt nền móng vững chắc cho nghiên cứu tiếp theo.', explanation: 'Cụm học thuật chuẩn: 为…奠定了坚实基础.' },
  { level: 6, words: ['唯有', '统筹兼顾', '方能', '实现', '长远发展'], answer: '唯有统筹兼顾方能实现长远发展', pinyin: 'Wéiyǒu tǒngchóu jiāngù fāng néng shíxiàn chángyuǎn fāzhǎn.', vi: 'Chỉ khi điều phối toàn diện mới có thể phát triển dài hạn.', explanation: 'Cặp văn viết trang trọng "唯有…方能…".' },
  { level: 6, words: ['面对', '质疑声', '他始终', '以数据', '做出回应'], answer: '面对质疑声他始终以数据做出回应', pinyin: 'Miànduì zhìyíshēng tā shǐzhōng yǐ shùjù zuòchū huíyìng.', vi: 'Trước những ý kiến nghi ngờ, anh ấy luôn đáp lại bằng dữ liệu.', explanation: 'Giới từ "以 + căn cứ" đứng trước động từ.' },
  { level: 6, words: ['文化', '交流', '旨在', '增进', '相互理解'], answer: '文化交流旨在增进相互理解', pinyin: 'Wénhuà jiāoliú zhǐzài zēngjìn xiānghù lǐjiě.', vi: 'Giao lưu văn hóa nhằm mục đích tăng cường sự hiểu biết lẫn nhau.', explanation: 'Động từ trang trọng "旨在" nghĩa là "nhằm mục đích".' },
  { level: 6, words: ['该项目', '历时', '两年半', '于上月', '顺利落成'], answer: '该项目历时两年半于上月顺利落成', pinyin: 'Zhège xiàngmù lìshí liǎng nián bàn yú shàngyuè shùnlì luòchéng.', vi: 'Dự án này kéo dài hai năm rưỡi và hoàn thành thuận lợi vào tháng trước.', explanation: 'Cấu trúc tin tức báo chí: 历时…于…顺利落成.' },
];

export interface CuratedTrueFalseItem {
  level: HSKLevel;
  passage: string;
  claim: string;
  isTrue: boolean;
  pinyin: string;
  vi: string;
  explanation: string;
}

export const CURATED_TRUE_FALSE: CuratedTrueFalseItem[] = [
  // HSK 1
  { level: 1, passage: '我叫大卫，我是美国人，现在在北京学习汉语。', claim: '大卫是中国人。', isTrue: false, pinyin: 'Wǒ jiào Dàwèi, wǒ shì Měiguó rén, xiànzài zài Běijīng xuéxí Hànyǔ.', vi: 'David là người Mỹ, hiện học tiếng Trung ở Bắc Kinh.', explanation: 'Đoạn văn nói David là người Mỹ (美国人), không phải người Trung Quốc.' },
  { level: 1, passage: '我家有四口人：爸爸、妈妈、姐姐和我。', claim: '他家有四个人。', isTrue: true, pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', vi: 'Nhà tôi có 4 người: bố, mẹ, chị gái và tôi.', explanation: 'Thông tin khớp hoàn toàn với câu gốc.' },
  { level: 1, passage: '今天上午九点我有课，下午三点去商店买水果。', claim: '他下午要去商店。', isTrue: true, pinyin: 'Jīntiān shàngwǔ jiǔ diǎn wǒ yǒu kè, xiàwǔ sān diǎn qù shāngdiàn mǎi shuǐguǒ.', vi: '9 giờ sáng nay tôi có tiết, 3 giờ chiều đi cửa hàng mua hoa quả.', explanation: 'Đúng: 下午三点去商店.' },
  { level: 1, passage: '我不喜欢喝咖啡，我每天早上都喝热茶。', claim: '他每天早上喝咖啡。', isTrue: false, pinyin: 'Wǒ bù xǐhuan hē kāfēi, wǒ měitiān zǎoshang dōu hē rè chá.', vi: 'Tôi không thích uống cà phê, mỗi sáng đều uống trà nóng.', explanation: 'Sai: anh ấy uống trà nóng (热茶), không thích cà phê.' },
  { level: 1, passage: '现在是晚上八点，妈妈在厨房做晚饭。', claim: '现在是上午八点。', isTrue: false, pinyin: 'Xiànzài shì wǎnshang bā diǎn, māma zài chúfáng zuò wǎnfàn.', vi: 'Bây giờ là 8 giờ tối, mẹ đang nấu cơm tối trong bếp.', explanation: 'Sai: câu gốc là 8 giờ tối (晚上八点), không phải buổi sáng.' },
  { level: 1, passage: '这个手机很漂亮，也不太贵，我非常喜欢。', claim: '他觉得这个手机很好。', isTrue: true, pinyin: 'Zhège shǒujī hěn piàoliang, yě bú tài guì, wǒ fēicháng xǐhuan.', vi: 'Chiếc điện thoại này rất đẹp, không quá đắt, tôi rất thích.', explanation: 'Đúng: anh ấy rất thích (非常喜欢).' },

  // HSK 2
  { level: 2, passage: '我家离公司很远，所以每天坐地铁上班，要四十分钟。', claim: '他每天走路上班。', isTrue: false, pinyin: 'Wǒ jiā lí gōngsī hěn yuǎn, suǒyǐ měitiān zuò dìtiě shàngbān, yào sìshí fēnzhōng.', vi: 'Nhà xa công ty nên ngày nào tôi cũng đi tàu điện ngầm mất 40 phút.', explanation: 'Sai: đi tàu điện ngầm (坐地铁), không đi bộ.' },
  { level: 2, passage: '哥哥今年二十八岁，比我大三岁。', claim: '“我”今年二十五岁。', isTrue: true, pinyin: 'Gēge jīnnián èrshíbā suì, bǐ wǒ dà sān suì.', vi: 'Anh trai năm nay 28 tuổi, lớn hơn tôi 3 tuổi.', explanation: 'Đúng: 28 - 3 = 25 tuổi.' },
  { level: 2, passage: '虽然今天下雨了，但是我们还是按计划去公园拍照了。', claim: '因为下雨，他们没去公园。', isTrue: false, pinyin: 'Suīrán jīntiān xià yǔ le, dànshì wǒmen háishi àn jìhuà qù gōngyuán pāizhào le.', vi: 'Tuy hôm nay trời mưa nhưng chúng tôi vẫn đi công viên chụp ảnh theo kế hoạch.', explanation: 'Sai: họ vẫn đi công viên chụp ảnh.' },
  { level: 2, passage: '这件白衣服二百元，那件黑衣服比白衣服便宜五十元。', claim: '黑衣服一百五十元。', isTrue: true, pinyin: 'Zhè jiàn bái yīfu èrbǎi yuán, nà jiàn hēi yīfu bǐ bái yīfu piányi wǔshí yuán.', vi: 'Áo trắng 200 tệ, áo đen rẻ hơn áo trắng 50 tệ.', explanation: 'Đúng: 200 - 50 = 150 tệ.' },
  { level: 2, passage: '我昨天去过那家新开的饭馆，菜又便宜又好吃。', claim: '他以前没去过那家饭馆。', isTrue: false, pinyin: 'Wǒ zuótiān qùguo nà jiā xīn kāi de fànguǎn, cài yòu piányi yòu hǎochī.', vi: 'Hôm qua tôi đã đến quán mới mở đó, món ăn vừa rẻ vừa ngon.', explanation: 'Sai: hôm qua anh ấy đã từng đi rồi.' },
  { level: 2, passage: '因为最近睡得太晚，他今天感冒了，医生让他多休息。', claim: '他应该早点睡觉多休息。', isTrue: true, pinyin: 'Yīnwèi zuìjìn shuì de tài wǎn, tā jīntiān gǎnmào le, yīshēng ràng tā duō xiūxi.', vi: 'Vì dạo này ngủ muộn nên nay anh ấy bị cảm, bác sĩ bảo nghỉ ngơi nhiều.', explanation: 'Đúng với lời khuyên của bác sĩ.' },

  // HSK 3
  { level: 3, passage: '小兰除了工作以外，每周三晚上还去大学学习书法。', claim: '小兰只工作，不学习别的东西。', isTrue: false, pinyin: 'Xiǎolán chúle gōngzuò yǐwài, měi zhōusān wǎnshang hái qù dàxué xuéxí shūfǎ.', vi: 'Ngoài công việc, tối thứ Tư nào Tiểu Lan cũng đến trường học thư pháp.', explanation: 'Sai: cô ấy còn học thư pháp.' },
  { level: 3, passage: '会议原来定在下午两点，现在被经理改到明天上午十点。', claim: '会议今天下午两点开。', isTrue: false, pinyin: 'Huìyì yuánlái dìng zài xiàwǔ liǎng diǎn, xiànzài bèi jīnglǐ gǎidào míngtiān shàngwǔ shí diǎn.', vi: 'Cuộc họp vốn định 2h chiều nay, giờ giám đốc dời sang 10h sáng mai.', explanation: 'Sai: cuộc họp đã được dời sang 10h sáng mai.' },
  { level: 3, passage: '这本小说看起来很厚，其实故事情节非常吸引人，我两天就读完了。', claim: '他很喜欢这本小说。', isTrue: true, pinyin: 'Zhè běn xiǎoshuō kàn qǐlái hěn hòu, qíshí gùshi qíngjié fēicháng xīyǐn rén, wǒ liǎng tiān jiù dú wán le.', vi: 'Cuốn tiểu thuyết trông rất dày nhưng tình tiết cực cuốn, tôi đọc xong trong 2 ngày.', explanation: 'Đúng: cuốn sách rất cuốn hút.' },
  { level: 3, passage: '如果明天不下雪，我们就开车去山上看风景。', claim: '他们决定只有下雪才去山上。', isTrue: false, pinyin: 'Rúguǒ míngtiān bú xià xuě, wǒmen jiù kāichē qù shānshàng kàn fēngjǐng.', vi: 'Nếu mai không có tuyết rơi, chúng tôi sẽ lái xe lên núi ngắm cảnh.', explanation: 'Sai: không có tuyết mới đi.' },
  { level: 3, passage: '他一边听汉语播客，一边记生词，所以听力进步很快。', claim: '听播客帮助他提高了听力。', isTrue: true, pinyin: 'Tā yìbiān tīng Hànyǔ bōkè, yìbiān jì shēngcí, suǒyǐ tīnglì jìnbù hěn kuài.', vi: 'Anh ấy vừa nghe podcast tiếng Trung vừa ghi từ mới nên nghe tiến bộ nhanh.', explanation: 'Đúng với kết quả trong câu.' },
  { level: 3, passage: '我对中国的传统节日特别感兴趣，尤其是中秋节和春节。', claim: '他最讨厌中秋节。', isTrue: false, pinyin: 'Wǒ duì Zhōngguó de chuántǒng jiérì tèbié gǎn xìngqù, yóuqí shì Zhōngqiūjié hé Chūnjié.', vi: 'Tôi đặc biệt thích lễ hội truyền thống Trung Quốc, nhất là Trung thu và Tết.', explanation: 'Sai: anh ấy đặc biệt thích Trung thu.' },

  // HSK 4
  { level: 4, passage: '与其花时间后悔过去，不如总结经验，把眼前的工作做好。', claim: '作者建议我们多关注现在和行动。', isTrue: true, pinyin: 'Yǔqí huā shíjiān hòuhuǐ guòqù, bùrú zǒngjié jīngyàn, bǎ yǎnqián de gōngzuò zuò hǎo.', vi: 'Thay vì tốn thời gian hối tiếc quá khứ, chi bằng rút kinh nghiệm và làm tốt việc trước mắt.', explanation: 'Đúng: "不如把眼前的工作做好".' },
  { level: 4, passage: '他这次提前一小时来到机场，以免高峰期堵车误了航班。', claim: '他害怕错过飞机。', isTrue: true, pinyin: 'Tā zhè cì tíqián yì xiǎoshí láidào jīchǎng, yǐmiǎn gāofēngqī dǔchē wù le hángbān.', vi: 'Lần này anh ấy đến sân bay sớm 1 tiếng kẻo kẹt xe giờ cao điểm lỡ chuyến.', explanation: 'Đúng: "以免误了航班".' },
  { level: 4, passage: '本以为他会反对这个计划，没想到他反而第一个表示支持。', claim: '他拒绝支持这个计划。', isTrue: false, pinyin: 'Běn yǐwéi tā huì fǎnduì zhège jìhuà, méi xiǎngdào tā fǎn’ér dì yí ge biǎoshì zhīchí.', vi: 'Vốn tưởng anh ấy phản đối kế hoạch này, nào ngờ trái lại anh ấy ủng hộ đầu tiên.', explanation: 'Sai: anh ấy là người đầu tiên ủng hộ.' },
  { level: 4, passage: '随着移动支付越来越普及，年轻人出门几乎不再带大量现金。', claim: '现在年轻人更习惯带很多现金。', isTrue: false, pinyin: 'Suízhe yídòng zhīfù yuèláiyuè pǔjí, niánqīngrén chūmén jīhū bú zài dài dàliàng xiànjīn.', vi: 'Cùng với thanh toán di động phổ biến, người trẻ hầu như không mang nhiều tiền mặt nữa.', explanation: 'Sai: ngược hoàn toàn với ý câu.' },
  { level: 4, passage: '只要双方愿意耐心沟通，大多数误会都可以顺利消除。', claim: '耐心沟通有助于解决误会。', isTrue: true, pinyin: 'Zhǐyào shuāngfāng yuànyì nàixīn gōutōng, dà duōshù wùhuì dōu kěyǐ shùnlì xiāochú.', vi: 'Chỉ cần hai bên kiên nhẫn giao tiếp, đa số hiểu lầm đều xóa bỏ thuận lợi.', explanation: 'Đúng.' },
  { level: 4, passage: '这家公司不仅重视员工的工作效率，也十分关心大家的身心健康。', claim: '公司只关心效率，不管员工健康。', isTrue: false, pinyin: 'Zhè jiā gōngsī bùjǐn zhòngshì yuángōng de gōngzuò xiàolǜ, yě shífēn guānxīn dàjiā de shēnxīn jiànkāng.', vi: 'Công ty không chỉ coi trọng hiệu suất mà còn quan tâm sức khỏe thể chất tinh thần nhân viên.', explanation: 'Sai: công ty quan tâm cả hai.' },

  // HSK 5
  { level: 5, passage: '鉴于近期连续暴雨，原定于本周末的户外音乐节推迟至下月举行。', claim: '户外音乐节将按原计划本周末举办。', isTrue: false, pinyin: 'Jiànyú jìnqī liánxù bàoyǔ, yuándìng yú běn zhōumò de hùwài yīnyuèjié tuīchí zhì xià yuè jǔxíng.', vi: 'Xét thấy mưa lớn liên tục gần đây, lễ hội âm nhạc ngoài trời dời sang tháng sau.', explanation: 'Sai: đã bị hoãn sang tháng sau (推迟至下月).' },
  { level: 5, passage: '他宁可延后一周发布新版本，也不愿意向用户交付存在明显漏洞的产品。', claim: '他更看重产品质量而不是盲目抢速度。', isTrue: true, pinyin: 'Tā nìngkě yánhòu yì zhōu fābù xīn bǎnběn, yě bú yuànyì xiàng yònghù jiāofù cúnzài míngxiǎn lòudòng de chǎnpǐn.', vi: 'Anh ấy thà lùi phát hành 1 tuần chứ không giao sản phẩm có lỗi rõ ràng.', explanation: 'Đúng: ưu tiên chất lượng sản phẩm.' },
  { level: 5, passage: '初入职场时难免会犯错，如果主管因此立刻否定新人，未免太武断了。', claim: '作者认为新人犯错是绝不能原谅的。', isTrue: false, pinyin: 'Chū rù zhíchǎng shí nánmiǎn huì fàncuò, rúguǒ zhǔguǎn yīncǐ lìkè fǒudìng xīnrén, wèimiǎn tài wǔduàn le.', vi: 'Mới đi làm khó tránh sai sót, nếu sếp lập tức phủ định người mới thì e là hơi võ đoán.', explanation: 'Sai: tác giả cho rằng người mới khó tránh sai sót.' },
  { level: 5, passage: '人工智能虽提升了办公效率，但创造性思维与情感共鸣仍难以被机器取代。', claim: '机器已经完全取代人类的创造力。', isTrue: false, pinyin: 'Réngōng zhìnéng suī tíshēng le bàngōng xiàolǜ, dàn chuàngzàoxìng sīwéi yǔ qínggǎn gòngmíng réng nányǐ bèi jīqì qǔdài.', vi: 'AI tuy nâng hiệu suất nhưng tư duy sáng tạo và đồng cảm khó bị thay thế.', explanation: 'Sai: khó bị thay thế (难以被机器取代).' },
  { level: 5, passage: '合理安排休闲活动并保持规律作息，有助于缓解日常工作积累的焦虑情绪。', claim: '规律作息能帮助减轻焦虑。', isTrue: true, pinyin: 'Hélǐ ānpái xiūxián huódòng bìng bǎochí guīlǜ zuòxī, yǒuzhù yú huǎnjiě rìcháng gōngzuò jīlěi de jiāolǜ qíngxù.', vi: 'Sắp xếp nghỉ ngơi hợp lý và sinh hoạt điều độ giúp giảm lo âu công việc.', explanation: 'Đúng.' },
  { level: 5, passage: '唯有把理论知识与实际项目相结合，学习者才能真正掌握核心技能。', claim: '只背诵理论就能完全掌握技能。', isTrue: false, pinyin: 'Wéiyǒu bǎ lǐlùn zhīshi yǔ shíjì xiàngmù xiāng jiéhé, xuéxízhě cái néng zhēnzhèng zhǎngwò héxīn jìnéng.', vi: 'Chỉ khi kết hợp lý thuyết với dự án thực tế mới nắm vững kỹ năng cốt lõi.', explanation: 'Sai: cần kết hợp cả thực tế.' },

  // HSK 6
  { level: 6, passage: '这项制度固然在一定阶段推动了效率提升，但其引发的公平性争议亦亟待解决。', claim: '该制度完全没有任何缺陷。', isTrue: false, pinyin: 'Zhè xiàng zhìdù gùrán zài yídìng jiēduàn tuīdòng le xiàolǜ tíshēng, dàn qí yǐnfā de gōngpíngxìng zhēngyì yì jídài jiějué.', vi: 'Cơ chế này tuy thúc đẩy hiệu suất nhưng tranh cãi về công bằng vẫn cấp bách cần xử lý.', explanation: 'Sai: vẫn còn tranh cãi về tính công bằng.' },
  { level: 6, passage: '任何一项突破性改革都难以一蹴而就，必须秉持循序渐进的原则稳步推进。', claim: '作者认为重大改革需要长期稳妥推进。', isTrue: true, pinyin: 'Rènhé yí xiàng tūpòxìng gǎigé dōu nányǐ yícù’érjiù, bìxū bǐngchí xúnxùjiànjìn de yuánzé wěnbù tuījìn.', vi: 'Mọi cải cách đột phá đều khó thành ngay, cần tuần tự vững chắc.', explanation: 'Đúng.' },
  { level: 6, passage: '语言并非单纯的沟通工具，更是承载民族记忆、文化认同与思维习惯的重要载体。', claim: '作者认为语言的作用仅限于传递日常信息。', isTrue: false, pinyin: 'Yǔyán bìngfēi dānchún de gōutōng gōngjù, gèng shì chéngzài mínzú jìyì, wénhuà rèntóng yǔ sīwéi xíguàn de zhòngyào zàitǐ.', vi: 'Ngôn ngữ không chỉ là công cụ giao tiếp mà còn lưu giữ ký ức dân tộc và tư duy.', explanation: 'Sai: tác giả phủ định quan điểm hạn hẹp đó.' },
  { level: 6, passage: '面对纷繁复杂的舆论信息，理性甄别信源并避免盲目跟风，显得尤为难得。', claim: '文章提倡在信息时代保持独立思考。', isTrue: true, pinyin: 'Miànduì fēnfán fùzá de yúlùn xìnxī, lǐxìng zhēnbié xìnyuán bìng bìmiǎn mángmù gēnfēng, xiǎnde yóuwéi nándé.', vi: 'Trước thông tin phức tạp, sàng lọc nguồn tin lý trí là điều đặc biệt quý giá.', explanation: 'Đúng.' },
  { level: 6, passage: '传统工艺之所以得以在当代焕发新生，正因其与现代审美及生活场景实现了有机融合。', claim: '传统工艺只能原封不动地放在博物馆里。', isTrue: false, pinyin: 'Chuántǒng gōngyì zhī suǒyǐ déyǐ zài dāngdài huànfā xīnshēng, zhèng yīn qí yǔ xiàndài shěnměi jí shēnghuó chǎngjǐng shíxiàn le yǒujī rónghé.', vi: 'Thủ công truyền thống sống lại nhờ hòa quyện với thẩm mỹ và đời sống hiện đại.', explanation: 'Sai: nó kết hợp với đời sống hiện đại.' },
  { level: 6, passage: '资深学者尚且需要反复核查原始文献，何况刚接触该领域的研究生呢？', claim: '研究生做研究同样需要严谨求证。', isTrue: true, pinyin: 'Zīshēn xuézhě shàngqiě xūyào fǎnfù héchá yuánshǐ wénxiàn, hékuàng gāng jiēchù gāi lǐngyù de yánjiūshēng ne?', vi: 'Học giả lâu năm còn phải đối chiếu tư liệu gốc nhiều lần, huống chi nghiên cứu sinh mới?', explanation: 'Đúng: nhấn mạnh yêu cầu严谨 (nghiêm ngặt).' },
];

export interface CuratedListeningDialogue {
  level: HSKLevel;
  audioText: string;
  transcript: string;
  question: string;
  options: string[];
  answer: string;
  pinyin: string;
  vi: string;
  explanation: string;
}

export const CURATED_LISTENING_DIALOGUES: CuratedListeningDialogue[] = [
  // HSK 1
  { level: 1, audioText: '你好，请问你叫什么名字？我叫小兰，我是越南人。', transcript: 'A: 你好，请问你叫什么名字？\nB: 我叫小兰，我是越南人。', question: '小兰是哪国人？', options: ['中国', '越南', '美国', '日本'], answer: '越南', pinyin: 'A: Nǐ hǎo, qǐngwèn nǐ jiào shénme míngzi? B: Wǒ jiào Xiǎolán, wǒ shì Yuènán rén.', vi: 'Tiểu Lan là người Việt Nam.', explanation: 'Người B nói rõ: 我是越南人.' },
  { level: 1, audioText: '现在几点了？现在下午三点半。', transcript: 'A: 现在几点了？\nB: 现在下午三点半。', question: '现在几点？', options: ['上午三点', '下午三点半', '晚上八点', '中午十二点'], answer: '下午三点半', pinyin: 'A: Xiànzài jǐ diǎn le? B: Xiànzài xiàwǔ sān diǎn bàn.', vi: 'Bây giờ là 3 giờ 30 chiều.', explanation: 'Đáp án nghe rõ là 下午三点半.' },
  { level: 1, audioText: '你想喝什么？给我一杯热茶，谢谢。', transcript: 'A: 你想喝什么？\nB: 给我一杯热茶，谢谢。', question: '他想喝什么？', options: ['咖啡', '牛奶', '热茶', '冰水'], answer: '热茶', pinyin: 'A: Nǐ xiǎng hē shénme? B: Gěi wǒ yì bēi rè chá, xièxie.', vi: 'Anh ấy muốn uống một cốc trà nóng.', explanation: 'Người B gọi 一杯热茶.' },
  { level: 1, audioText: '这个苹果多少钱？一共十二块。', transcript: 'A: 这个苹果多少钱？\nB: 一共十二块。', question: '苹果多少钱？', options: ['十块', '十二块', '二十块', '两块'], answer: '十二块', pinyin: 'A: Zhège píngguǒ duōshao qián? B: Yígòng shí’èr kuài.', vi: 'Tổng cộng 12 tệ.', explanation: 'Nghe rõ 十二块.' },
  { level: 1, audioText: '你家有几口人？我家有五口人。', transcript: 'A: 你家有几口人？\nB: 我家有五口人。', question: '他家有几口人？', options: ['三口', '四口', '五口', '六口'], answer: '五口', pinyin: 'A: Nǐ jiā yǒu jǐ kǒu rén? B: Wǒ jiā yǒu wǔ kǒu rén.', vi: 'Nhà anh ấy có 5 người.', explanation: 'Người B trả lời 五口人.' },
  { level: 1, audioText: '明天天气怎么样？明天会下雨，很冷。', transcript: 'A: 明天天气怎么样？\nB: 明天会下雨，很冷。', question: '明天天气怎么样？', options: ['很热', '会下雨', '很好', '下雪'], answer: '会下雨', pinyin: 'A: Míngtiān tiānqì zěnmeyàng? B: Míngtiān huì xià yǔ, hěn lěng.', vi: 'Ngày mai trời sẽ mưa và rất lạnh.', explanation: 'Nghe rõ 明天会下雨.' },

  // HSK 2
  { level: 2, audioText: '你打算怎么去机场？从我家坐地铁只要三十分钟。', transcript: 'A: 你打算怎么去机场？\nB: 从我家坐地铁只要三十分钟。', question: '他坐什么去机场？', options: ['公交车', '地铁', '飞机', '出租车'], answer: '地铁', pinyin: 'A: Nǐ dǎsuàn zěnme qù jīchǎng? B: Cóng wǒ jiā zuò dìtiě zhǐ yào sānshí fēnzhōng.', vi: 'Từ nhà tôi đi tàu điện ngầm chỉ mất 30 phút.', explanation: 'Nghe rõ cụm 坐地铁.' },
  { level: 2, audioText: '这件黑衣服多少钱？比那件白的便宜三十块，只要一百二。', transcript: 'A: 这件黑衣服多少钱？\nB: 比那件白的便宜三十块，只要一百二。', question: '黑衣服多少钱？', options: ['九十块', '一百二', '一百五', '二百块'], answer: '一百二', pinyin: 'A: Zhè jiàn hēi yīfu duōshao qián? B: Bǐ nà jiàn bái de piányi sānshí kuài, zhǐ yào yìbǎi èr.', vi: 'Áo đen chỉ có 120 tệ.', explanation: 'Giá trực tiếp được nói là 一百二.' },
  { level: 2, audioText: '你昨天怎么没来上课？我生病了，去医院看了医生。', transcript: 'A: 你昨天怎么没来上课？\nB: 我生病了，去医院看了医生。', question: '他昨天为什么没上课？', options: ['去旅游了', '工作很忙', '生病看医生', '睡过头了'], answer: '生病看医生', pinyin: 'A: Nǐ zuótiān zěnme méi lái shàngkè? B: Wǒ shēngbìng le, qù yīyuàn kàn le yīshēng.', vi: 'Hôm qua tôi bị ốm nên đi bệnh viện khám.', explanation: 'Nghe rõ 生病了，去医院看了医生.' },
  { level: 2, audioText: '你去过北京吗？去过两次，我非常喜欢那里的冬天。', transcript: 'A: 你去过北京吗？\nB: 去过两次，我非常喜欢那里的冬天。', question: '他去过几次北京？', options: ['一次', '两次', '三次', '没去过'], answer: '两次', pinyin: 'A: Nǐ qùguo Běijīng ma? B: Qùguo liǎng cì, wǒ fēicháng xǐhuan nàlǐ de dōngtiān.', vi: 'Tôi đã đi Bắc Kinh hai lần.', explanation: 'Nghe rõ 去过两次.' },
  { level: 2, audioText: '今天的作业你写完了吗？我已经写完了，正在听音乐呢。', transcript: 'A: 今天的作业你写完了吗？\nB: 我已经写完了，正在听音乐呢。', question: '他现在正在做什么？', options: ['写作业', '做饭', '听音乐', '跑步'], answer: '听音乐', pinyin: 'A: Jīntiān de zuòyè nǐ xiě wán le ma? B: Wǒ yǐjīng xiě wán le, zhèngzài tīng yīnyuè ne.', vi: 'Tôi làm xong bài rồi, đang nghe nhạc.', explanation: 'Hành động hiện tại là 正在听音乐.' },
  { level: 2, audioText: '周末我们一起去爬山吧？好啊，星期六早上八点见。', transcript: 'A: 周末我们一起去爬山吧？\nB: 好啊，星期六早上八点见。', question: '他们什么时候见面？', options: ['星期五晚上', '星期六早上八点', '星期天下午', '明天中午'], answer: '星期六早上八点', pinyin: 'A: Zhōumò wǒmen yìqǐ qù páshān ba? B: Hǎo a, xīngqīliù zǎoshang bā diǎn jiàn.', vi: 'Hẹn 8 giờ sáng thứ Bảy.', explanation: 'Thời gian hẹn là 星期六早上八点.' },

  // HSK 3
  { level: 3, audioText: '会议马上就要开始了，你把文件准备好了吗？放心，已经放到桌子上啦。', transcript: 'A: 会议马上就要开始了，你把文件准备好了吗？\nB: 放心，已经放到桌子上啦。', question: '文件现在在哪里？', options: ['在家里', '在电脑里', '在桌子上', '被借走了'], answer: '在桌子上', pinyin: 'A: Huìyì mǎshàng jiù yào kāishǐ le, nǐ bǎ wénjiàn zhǔnbèi hǎo le ma? B: Fàngxīn, yǐjīng fàngdào zhuōzi shàng la.', vi: 'Tài liệu đã được đặt trên bàn rồi.', explanation: 'Nghe rõ 已经放到桌子上.' },
  { level: 3, audioText: '你对这次比赛有信心吗？虽然对手很强，但我每天都坚持练习。', transcript: 'A: 你对这次比赛有信心吗？\nB: 虽然对手很强，但我每天都坚持练习。', question: '说话人的态度是什么？', options: ['打算放弃', '积极努力', '觉得很简单', '不想参加'], answer: '积极努力', pinyin: 'A: Nǐ duì zhè cì bǐsài yǒu xìnxīn ma? B: Suīrán duìshǒu hěn qiáng, dàn wǒ měitiān dōu jiānchí liànxí.', vi: 'Tuy đối thủ mạnh nhưng tôi kiên trì luyện tập mỗi ngày.', explanation: 'Người nói kiên trì và tích cực.' },
  { level: 3, audioText: '请问这趟高铁去上海吗？不去，您需要到五号站台换车。', transcript: 'A: 请问这趟高铁去上海吗？\nB: 不去，您需要到五号站台换车。', question: '对方建议去几号站台？', options: ['二号', '三号', '五号', '八号'], answer: '五号', pinyin: 'A: Qǐngwèn zhè tàng gāotiě qù Shànghǎi ma? B: Bú qù, nín xūyào dào wǔ hào zhàntái huànchē.', vi: 'Bạn cần đến sân ga số 5 để đổi tàu.', explanation: 'Nghe rõ 五号站台.' },
  { level: 3, audioText: '这道新菜闻起来真香，是你做的吗？不是，是我妈妈教我阿姨做的。', transcript: 'A: 这道新菜闻起来真香，是你做的吗？\nB: 不是，是我妈妈教我阿姨做的。', question: '这道菜是谁做的？', options: ['说话人A', '说话人B', 'B的妈妈', 'B的阿姨'], answer: 'B的阿姨', pinyin: 'A: Zhè dào xīn cài wén qǐlái zhēn xiāng, shì nǐ zuò de ma? B: Bú shì, shì wǒ māma jiāo wǒ āyí zuò de.', vi: 'Là dì của tôi nấu do mẹ tôi dạy.', explanation: 'Người làm món ăn trực tiếp là 阿姨.' },
  { level: 3, audioText: '除了星期一以外，这个博物馆每天九点开门，下午五点关门。', transcript: 'A: 除了星期一以外，这个博物馆每天九点开门，下午五点关门。', question: '博物馆哪天不开门？', options: ['星期一', '星期三', '星期六', '星期天'], answer: '星期一', pinyin: 'Chúle xīngqīyī yǐwài, zhège bówùguǎn měitiān jiǔ diǎn kāimén.', vi: 'Bảo tàng đóng cửa vào thứ Hai.', explanation: 'Cấu trúc "除了星期一以外" chỉ ngày đóng cửa.' },
  { level: 3, audioText: '你打算坐飞机去还是坐火车去？坐高铁更舒服，也不容易晚点。', transcript: 'A: 你打算坐飞机去还是坐火车去？\nB: 坐高铁更舒服，也不容易晚点。', question: 'B更倾向哪种交通工具？', options: ['飞机', '高铁', '轮船', '骑车'], answer: '高铁', pinyin: 'A: Nǐ dǎsuàn zuò fēijī qù háishi zuò huǒchē qù? B: Zuò gāotiě gèng shūfu, yě bù róngyì wǎndiǎn.', vi: 'Đi tàu cao tốc thoải mái hơn và ít trễ giờ.', explanation: 'Người B chọn 高铁.' },

  // HSK 4
  { level: 4, audioText: '你提前订好酒店了吗？订好了，以免节假日房间紧张或者涨价。', transcript: 'A: 你提前订好酒店了吗？\nB: 订好了，以免节假日房间紧张或者涨价。', question: 'B为什么提前订酒店？', options: ['因为忘了带钱', '避免节假日没房或涨价', '想换个城市', '不喜欢这家酒店'], answer: '避免节假日没房或涨价', pinyin: 'A: Nǐ tíqián dìng hǎo jiǔdiàn le ma? B: Dìng hǎo le, yǐmiǎn jiéjiàrì fángjiān jǐnzhāng huòzhě zhǎngjià.', vi: 'Đặt trước để tránh dịp lễ hết phòng hoặc tăng giá.', explanation: 'Lý do nằm sau liên từ "以免".' },
  { level: 4, audioText: '昨天你跟王经理沟通得怎么样？本以为他会反对，没想到反而同意了我们的方案。', transcript: 'A: 昨天你跟王经理沟通得怎么样？\nB: 本以为他会反对，没想到反而同意了我们的方案。', question: '王经理对方案的态度如何？', options: ['坚决反对', '表示同意', '要求推迟', '没有表态'], answer: '表示同意', pinyin: 'A: Zuótiān nǐ gēn Wáng jīnglǐ gōutōng de zěnmeyàng? B: Běn yǐwéi tā huì fǎnduì, méi xiǎngdào fǎn’ér tóngyì le wǒmen de fāng’àn.', vi: 'Nào ngờ anh ấy trái lại đồng ý phương án.', explanation: 'Từ "反而同意了" nêu rõ kết quả.' },
  { level: 4, audioText: '这份报告明天上午必须交给客户，你今晚得加快进度，否则会来不及。', transcript: '这份报告明天上午必须交给客户，你今晚得加快进度，否则会来不及。', question: '报告什么时候要交给客户？', options: ['今天下午', '明天上午', '下周一', '月底'], answer: '明天上午', pinyin: 'Zhè fèn bàogào míngtiān shàngwǔ bìxū jiāo gěi kèhù.', vi: 'Báo cáo phải giao khách sáng mai.', explanation: 'Hạn chót là 明天上午.' },
  { level: 4, audioText: '随着环保意识提高，越来越多的市民选择骑自行车或者乘地铁出行。', transcript: '随着环保意识提高，越来越多的市民选择骑自行车或者乘地铁出行。', question: '这段话主要说了什么？', options: ['市民越来越喜欢绿色出行', '地铁票价上涨了', '自行车越来越贵', '城市没有汽车了'], answer: '市民越来越喜欢绿色出行', pinyin: 'Suízhe huánbǎo yìshí tígāo, yuèláiyuè duō de shìmín xuǎnzé qí zìxíngchē huòzhě chéng dìtiě chūxíng.', vi: 'Ngày càng nhiều người dân chọn đi xe đạp hoặc tàu điện ngầm.', explanation: 'Ý chính nói về xu hướng giao thông xanh.' },
  { level: 4, audioText: '与其天天抱怨工作压力大，不如试着合理规划每天的任务。', transcript: '与其天天抱怨工作压力大，不如试着合理规划每天的任务。', question: '说话人提出了什么建议？', options: ['立刻辞职', '合理规划任务', '每天加班', '忽略压力'], answer: '合理规划任务', pinyin: 'Yǔqí tiāntiān bàoyuàn gōngzuò yālì dà, bùrú shìzhe hélǐ guīhuà měitiān de rènwu.', vi: 'Thay vì phàn nàn, chi bằng lập kế hoạch hợp lý.', explanation: 'Lời khuyên nằm sau "不如".' },
  { level: 4, audioText: '这个新项目由李娜负责，有任何技术问题都可以直接联系她。', transcript: '这个新项目由李娜负责，有任何技术问题都可以直接联系她。', question: '遇到技术问题应该找谁？', options: ['王经理', '李娜', '客户', '新同事'], answer: '李娜', pinyin: 'Zhège xīn xiàngmù yóu Lǐ Nà fùzé.', vi: 'Dự án mới do Lý Na phụ trách.', explanation: 'Giới từ "由" chỉ người phụ trách là 李娜.' },

  // HSK 5
  { level: 5, audioText: '鉴于台风即将在明天凌晨登陆，所有跨海航班均已临时取消。', transcript: '鉴于台风即将在明天凌晨登陆，所有跨海航班均已临时取消。', question: '航班取消的原因是什么？', options: ['机场维修', '台风即将登陆', '乘客太少', '燃油不足'], answer: '台风即将登陆', pinyin: 'Jiànyú táifēng jíjiāng zài míngtiān língchén dēnglù, suǒyǒu kuàhǎi hángbān jūn yǐ línshí qǔxiāo.', vi: 'Do bão sắp đổ bộ rạng sáng mai, mọi chuyến bay vượt biển tạm hủy.', explanation: 'Nguyên nhân đứng sau "鉴于".' },
  { level: 5, audioText: '这款产品虽然价格略高，但凭借稳定的性能和周到的售后，赢得了广泛好评。', transcript: '这款产品虽然价格略高，但凭借稳定的性能和周到的售后，赢得了广泛好评。', question: '这款产品受到好评的主要原因是？', options: ['价格最便宜', '性能稳定且售后好', '广告最多', '包装豪华'], answer: '性能稳定且售后好', pinyin: 'Zhè kuǎn chǎnpǐn suīrán jiàgé lüè gāo, dàn píngjiè wěndìng de xìngnéng hé zhōudào de shòuhòu, yíngdé le guǎngfàn hǎopíng.', vi: 'Dù giá hơi cao nhưng nhờ hiệu năng ổn định và hậu mãi chu đáo nên được khen ngợi.', explanation: 'Cụm "凭借稳定的性能和周到的售后".' },
  { level: 5, audioText: '他宁可少睡两个小时，也要在出发前把所有数据重新核实一遍。', transcript: '他宁可少睡两个小时，也要在出发前把所有数据重新核实一遍。', question: '他是一个什么样的人？', options: ['粗心大意', '做事严谨认真', '喜欢偷懒', '容易焦虑'], answer: '做事严谨认真', pinyin: 'Tā nìngkě shǎo shuì liǎng ge xiǎoshí, yě yào zài chūfā qián bǎ suǒyǒu shùjù chóngxīn héshí yí biàn.', vi: 'Anh ấy thà ngủ ít hơn 2 tiếng cũng phải kiểm chứng lại toàn bộ số liệu.', explanation: 'Thể hiện sự tỉ mỉ, nghiêm túc.' },
  { level: 5, audioText: '面对不同文化背景的合作方，保持尊重与包容是建立长期信任的前提。', transcript: '面对不同文化背景的合作方，保持尊重与包容是建立长期信任的前提。', question: '建立跨文化信任的前提是什么？', options: ['强硬谈判', '尊重与包容', '完全妥协', '只看利润'], answer: '尊重与包容', pinyin: 'Bǎochí zūnzhòng yǔ bāoróng shì jiànlì chángqī xìnrèn de qiántí.', vi: 'Giữ sự tôn trọng và bao dung là tiền đề xây dựng niềm tin dài lâu.', explanation: 'Nghe trực tiếp 尊重与包容.' },
  { level: 5, audioText: '这部纪录片从普通手工艺人的视角出发，细腻地记录了老街区三十年的变迁。', transcript: '这部纪录片从普通手工艺人的视角出发，细腻地记录了老街区三十年的变迁。', question: '这部纪录片记录了多少年的变化？', options: ['十年', '二十年', '三十年', '五十年'], answer: '三十年', pinyin: 'Jìlù le lǎo jiēqū sānshí nián de biànqiān.', vi: 'Ghi lại sự đổi thay 30 năm của khu phố cổ.', explanation: 'Nghe rõ 三十年.' },
  { level: 5, audioText: '你觉得最近工作压力很大吗？其实通过每天慢跑半小时，我的焦虑感缓解了不少。', transcript: 'A: 你觉得最近工作压力很大吗？\nB: 其实通过每天慢跑半小时，我的焦虑感缓解了不少。', question: 'B用什么方法缓解焦虑？', options: ['每天看电影', '每天慢跑', '减少吃饭', '辞职旅游'], answer: '每天慢跑', pinyin: 'Tōngguò měitiān mànpǎo bàn xiǎoshí, wǒ de jiāolǜgǎn huǎnjiě le bùshǎo.', vi: 'Nhờ chạy bộ chậm mỗi ngày nửa tiếng, cảm giác lo âu giảm hẳn.', explanation: 'Nghe rõ 每天慢跑半小时.' },

  // HSK 6
  { level: 6, audioText: '专家强调，城市可持续发展并非单纯追求经济增速，而是在增长与生态保护间求得平衡。', transcript: '专家强调，城市可持续发展并非单纯追求经济增速，而是在增长与生态保护间求得平衡。', question: '专家认为可持续发展的核心在于？', options: ['只追求GDP速度', '平衡经济增长与生态保护', '停止所有工业活动', '完全依赖旅游业'], answer: '平衡经济增长与生态保护', pinyin: 'Zài zēngzhǎng yǔ shēngtài bǎohù jiān qiúdé pínghéng.', vi: 'Cân bằng giữa tăng trưởng và bảo vệ sinh thái.', explanation: 'Đáp án nằm sau 而是.' },
  { level: 6, audioText: '尽管该方案在成本控制方面固然出色，但长期扩展性仍有待进一步论证。', transcript: '尽管该方案在成本控制方面固然出色，但长期扩展性仍有待进一步论证。', question: '该方案目前的不足之处是？', options: ['成本太高', '长期扩展性尚待论证', '无法短期落地', '团队不支持'], answer: '长期扩展性尚待论证', pinyin: 'Chángqī kuòzhǎnxìng réng yǒudài jìnyíbù lùnzhèng.', vi: 'Khả năng mở rộng dài hạn vẫn cần chứng minh thêm.', explanation: 'Vế sau chữ "但" nêu rõ hạn chế.' },
  { level: 6, audioText: '在信息过载的时代，唯有理性甄别来源并保持独立思考，方能避免陷入情绪化偏见。', transcript: '在信息过载的时代，唯有理性甄别来源并保持独立思考，方能避免陷入情绪化偏见。', question: '这段话主要想表达什么？', options: ['不要使用互联网', '信息时代需要理性甄别与独立思考', '所有新闻都不可信', '情绪比事实更重要'], answer: '信息时代需要理性甄别与独立思考', pinyin: 'Wéiyǒu lǐxìng zhēnbié láiyuán bìng bǎochí dúlì sīkǎo.', vi: 'Chỉ có sàng lọc nguồn lý trí và tư duy độc lập mới tránh được định kiến cảm tính.', explanation: 'Tư tưởng chủ đạo của câu.' },
  { level: 6, audioText: '历经两年半的筹备与施工，这座融合了绿色节能理念的新图书馆终于顺利落成。', transcript: '历经两年半的筹备与施工，这座融合了绿色节能理念的新图书馆终于顺利落成。', question: '这座图书馆耗时多久建成？', options: ['一年', '一年半', '两年半', '五年'], answer: '两年半', pinyin: 'Lìjīng liǎng nián bàn de chóubèi yǔ shīgōng.', vi: 'Trải qua hai năm rưỡi chuẩn bị và thi công.', explanation: 'Nghe rõ 两年半.' },
  { level: 6, audioText: '科学精神之所以可贵，正因其勇于质疑既有结论，并以确凿的实证予以检验。', transcript: '科学精神之所以可贵，正因其勇于质疑既有结论，并以确凿的实证予以检验。', question: '科学精神强调什么？', options: ['盲目服从权威', '勇于质疑并用实证检验', '只凭直觉判断', '避免提出新问题'], answer: '勇于质疑并用实证检验', pinyin: 'Yǒngyú zhìyí jìyǒu jiélùn, bìng yǐ quèzáo de shízhèng yǔyǐ jiǎnyàn.', vi: 'Dám đặt nghi vấn với kết luận có sẵn và kiểm chứng bằng thực chứng xác thực.', explanation: 'Nêu rõ sau cụm 正因其.' },
  { level: 6, audioText: '传统手工艺要想走出困境，亟待借助现代设计焕发新生，而非局限于静态保存。', transcript: '传统手工艺要想走出困境，亟待借助现代设计焕发新生，而非局限于静态保存。', question: '说话人认为传统手工艺应如何发展？', options: ['完全放弃传统', '借助现代设计焕发新生', '只供博物馆收藏', '禁止商业推广'], answer: '借助现代设计焕发新生', pinyin: 'Jídài jièzhù xiàndài shèjì huànfā xīnshēng.', vi: 'Rất cần nhờ thiết kế hiện đại để tỏa sức sống mới.', explanation: 'Đáp án nằm sau 亟待.' },
];

export interface CuratedQAMatchingSet {
  level: HSKLevel;
  title: string;
  pairs: { left: string; leftPinyin: string; right: string }[];
}

export const CURATED_QA_MATCHING: CuratedQAMatchingSet[] = [
  // HSK 1 (3 sets)
  {
    level: 1,
    title: 'Ghép câu hỏi & trả lời giao tiếp cơ bản',
    pairs: [
      { left: '你叫什么名字？', leftPinyin: 'Nǐ jiào shénme míngzi?', right: '我叫明安。' },
      { left: '你是哪国人？', leftPinyin: 'Nǐ shì nǎ guó rén?', right: '我是越南人。' },
      { left: '现在几点了？', leftPinyin: 'Xiànzài jǐ diǎn le?', right: '现在下午三点。' },
      { left: '这个多少钱？', leftPinyin: 'Zhège duōshao qián?', right: '一共二十块。' },
    ],
  },
  {
    level: 1,
    title: 'Ghép câu hỏi & trả lời đời sống hằng ngày',
    pairs: [
      { left: '你家有几口人？', leftPinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', right: '我家有四口人。' },
      { left: '你想喝什么？', leftPinyin: 'Nǐ xiǎng hē shénme?', right: '我想喝一杯茶。' },
      { left: '商店在哪里？', leftPinyin: 'Shāngdiàn zài nǎlǐ?', right: '在学校前面。' },
      { left: '今天天气怎么样？', leftPinyin: 'Jīntiān tiānqì zěnmeyàng?', right: '今天很热。' },
    ],
  },
  {
    level: 1,
    title: 'Ghép lời nói & phản hồi lịch sự',
    pairs: [
      { left: '谢谢你的帮助！', leftPinyin: 'Xièxie nǐ de bāngzhù!', right: '不客气！' },
      { left: '对不起，我来晚了。', leftPinyin: 'Duìbuqǐ, wǒ lái wǎn le.', right: '没关系，请坐。' },
      { left: '明天见！', leftPinyin: 'Míngtiān jiàn!', right: '再见，路上小心。' },
      { left: '你好吗？', leftPinyin: 'Nǐ hǎo ma?', right: '我很好，谢谢。' },
    ],
  },

  // HSK 2 (3 sets)
  {
    level: 2,
    title: 'Ghép câu hỏi & trả lời về di chuyển, mua sắm',
    pairs: [
      { left: '你打算怎么去机场？', leftPinyin: 'Nǐ dǎsuàn zěnme qù jīchǎng?', right: '我坐地铁去。' },
      { left: '从这儿到公司远吗？', leftPinyin: 'Cóng zhèr dào gōngsī yuǎn ma?', right: '不远，走路十分钟。' },
      { left: '这件衣服可以试吗？', leftPinyin: 'Zhè jiàn yīfu kěyǐ shì ma?', right: '当然可以，试衣间在那边。' },
      { left: '你以前去过北京吗？', leftPinyin: 'Nǐ yǐqián qùguo Běijīng ma?', right: '去过两次。' },
    ],
  },
  {
    level: 2,
    title: 'Ghép câu hỏi & trả lời về sức khỏe, công việc',
    pairs: [
      { left: '你怎么了，看起来很累？', leftPinyin: 'Nǐ zěnme le, kàn qǐlái hěn lèi?', right: '昨天睡得太晚，头有点疼。' },
      { left: '作业写完了吗？', leftPinyin: 'Zuòyè xiě wán le ma?', right: '已经写完了。' },
      { left: '周末有什么打算？', leftPinyin: 'Zhōumò yǒu shénme dǎsuàn?', right: '我想去看电影。' },
      { left: '那家饭馆的菜怎么样？', leftPinyin: 'Nà jiā fànguǎn de cài zěnmeyàng?', right: '既便宜又好吃。' },
    ],
  },
  {
    level: 2,
    title: 'Ghép tình huống & phản hồi tự nhiên',
    pairs: [
      { left: '你能再说一遍吗？', leftPinyin: 'Nǐ néng zài shuō yí biàn ma?', right: '好的，我说慢一点。' },
      { left: '为什么今天迟到了？', leftPinyin: 'Wèishénme jīntiān chídào le?', right: '因为路上堵车了。' },
      { left: '哥哥比你大几岁？', leftPinyin: 'Gēge bǐ nǐ dà jǐ suì?', right: '他比我大三岁。' },
      { left: '你正在忙什么呢？', leftPinyin: 'Nǐ zhèngzài máng shénme ne?', right: '我正在准备明天的报告。' },
    ],
  },

  // HSK 3 (3 sets)
  {
    level: 3,
    title: 'Ghép câu hỏi & trả lời về học tập, sở thích',
    pairs: [
      { left: '你怎么提高口语的？', leftPinyin: 'Nǐ zěnme tígāo kǒuyǔ de?', right: '只有每天坚持练习。' },
      { left: '你对什么感兴趣？', leftPinyin: 'Nǐ duì shénme gǎn xìngqù?', right: '我对中国传统历史很感兴趣。' },
      { left: '明天打算坐高铁还是飞机？', leftPinyin: 'Míngtiān dǎsuàn zuò gāotiě háishi fēijī?', right: '坐高铁更舒服。' },
      { left: '这道菜难不难做？', leftPinyin: 'Zhè dào cài nán bu nán zuò?', right: '看起来复杂，其实很简单。' },
    ],
  },
  {
    level: 3,
    title: 'Ghép tình huống công sở & sinh hoạt',
    pairs: [
      { left: '会议几点开始？', leftPinyin: 'Huìyì jǐ diǎn kāishǐ?', right: '被改到下午三点了。' },
      { left: '要是明天下雨怎么办？', leftPinyin: 'Yàoshi míngtiān xià yǔ zěnme bàn?', right: '那我们就改去博物馆。' },
      { left: '除了小李，大家都来了吗？', leftPinyin: 'Chúle Xiǎolǐ, dàjiā dōu lái le ma?', right: '对，就差他一个人。' },
      { left: '你的手机去哪儿了？', leftPinyin: 'Nǐ de shǒujī qù nǎr le?', right: '被我弟弟借走了。' },
    ],
  },
  {
    level: 3,
    title: 'Ghép vế trước & vế sau (liên từ HSK 3)',
    pairs: [
      { left: '虽然路很远，', leftPinyin: 'Suīrán lù hěn yuǎn,', right: '但是他还是坚持走路去。' },
      { left: '越早准备，', leftPinyin: 'Yuè zǎo zhǔnbèi,', right: '考试的时候就越有信心。' },
      { left: '不仅风景美，', leftPinyin: 'Bùjǐn fēngjǐng měi,', right: '而且空气也很新鲜。' },
      { left: '为了保持健康，', leftPinyin: 'Wèile bǎochí jiànkāng,', right: '她每天坚持跑步半小时。' },
    ],
  },

  // HSK 4 (3 sets)
  {
    level: 4,
    title: 'Ghép vế câu liên từ nâng cao HSK 4',
    pairs: [
      { left: '与其一直抱怨环境，', leftPinyin: 'Yǔqí yìzhí bàoyuàn huánjìng,', right: '不如主动做出改变。' },
      { left: '我们提前出发吧，', leftPinyin: 'Wǒmen tíqián chūfā ba,', right: '以免高峰期堵车迟到。' },
      { left: '你得按时吃药，', leftPinyin: 'Nǐ děi ànshí chī yào,', right: '否则身体恢复会很慢。' },
      { left: '随着科技不断进步，', leftPinyin: 'Suízhe kējì búduàn jìnbù,', right: '人们的生活越来越方便。' },
    ],
  },
  {
    level: 4,
    title: 'Ghép câu hỏi & trả lời giao tiếp công việc',
    pairs: [
      { left: '这个项目由谁负责？', leftPinyin: 'Zhège xiàngmù yóu shéi fùzé?', right: '由李经理亲自负责。' },
      { left: '怎么避免团队误会？', leftPinyin: 'Zěnme bìmiǎn tuánduì wùhuì?', right: '只要双方愿意耐心沟通就行。' },
      { left: '你对结果满意吗？', leftPinyin: 'Nǐ duì jiéguǒ mǎnyì ma?', right: '整体发挥相当不错。' },
      { left: '为什么要少用塑料袋？', leftPinyin: 'Wèishénme yào shǎo yòng sùliàodài?', right: '保护环境是大家的责任。' },
    ],
  },
  {
    level: 4,
    title: 'Ghép mệnh đề nguyên nhân – chuyển ngoặt',
    pairs: [
      { left: '他非但没有生气，', leftPinyin: 'Tā fēidàn méiyǒu shēngqì,', right: '反而耐心地解释了一遍。' },
      { left: '既然已经决定了，', leftPinyin: 'Jìrán yǐjīng juédìng le,', right: '就认真地坚持下去吧。' },
      { left: '哪怕任务再困难，', leftPinyin: 'Nǎpà rènwu zài kùnnan,', right: '团队也没有人轻言放弃。' },
      { left: '由于准备充分，', leftPinyin: 'Yóuyú zhǔnbèi chōngfèn,', right: '这次演讲获得了热烈掌声。' },
    ],
  },

  // HSK 5 (3 sets)
  {
    level: 5,
    title: 'Ghép vế câu nghị luận HSK 5',
    pairs: [
      { left: '鉴于天气过于恶劣，', leftPinyin: 'Jiànyú tiānqì guòyú èliè,', right: '航班不得不推迟起飞。' },
      { left: '他宁可加班核对，', leftPinyin: 'Tā nìngkě jiābān héduì,', right: '也不愿交付有误的报告。' },
      { left: '唯有不断自我反思，', leftPinyin: 'Wéiyǒu búduàn zìwǒ fǎnsī,', right: '才能实现真正的成长。' },
      { left: '连专家都感到棘手，', leftPinyin: 'Lián zhuānjiā dōu gǎndào jíshǒu,', right: '何况经验不足的新人呢？' },
    ],
  },
  {
    level: 5,
    title: 'Ghép cụm từ cố định & ý nghĩa HSK 5',
    pairs: [
      { left: '绿色出行有助于', leftPinyin: 'Lǜsè chūxíng yǒuzhù yú', right: '减少城市的碳排放量。' },
      { left: '这项政策引起了', leftPinyin: 'Zhè xiàng zhèngcè yǐnqǐ le', right: '社会各界的广泛关注。' },
      { left: '在跨文化交流中，', leftPinyin: 'Zài kuà wénhuà jiāoliú zhōng,', right: '尊重差异是信任的前提。' },
      { left: '新项目必须将理论', leftPinyin: 'Xīn xiàngmù bìxū jiāng lǐlùn', right: '与实践紧密相结合。' },
    ],
  },
  {
    level: 5,
    title: 'Ghép tình huống phỏng vấn & báo cáo',
    pairs: [
      { left: '如何应对市场波动？', leftPinyin: 'Rúhé yìngduì shìchǎng bōdòng?', right: '提前储备并保持稳健策略。' },
      { left: '怎样缓解日常焦虑？', leftPinyin: 'Zěnyàng huǎnjiě rìcháng jiāolǜ?', right: '保持规律作息与适度运动。' },
      { left: 'AI会完全取代人类吗？', leftPinyin: 'AI huì wánquán qǔdài rénlèi ma?', right: '创造力与共情难以被替代。' },
      { left: '该评价是否太武断？', leftPinyin: 'Gāi píngjià shìfǒu tài wǔduàn?', right: '确实未免有些过于片面。' },
    ],
  },

  // HSK 6 (3 sets)
  {
    level: 6,
    title: 'Ghép vế câu văn viết học thuật HSK 6',
    pairs: [
      { left: '创新并非凭空而来，', leftPinyin: 'Chuàngxīn bìngfēi píngkōng ér lái,', right: '而是源于长期观察与洞察。' },
      { left: '该理论固然精巧，', leftPinyin: 'Gāi lǐlùn gùrán jīngqiǎo,', right: '但仍缺乏足够的实证支撑。' },
      { left: '资深人员尚且谨慎，', leftPinyin: 'Zīshēn rényuán shàngqiě jǐnshèn,', right: '何况初涉此道的新学者？' },
      { left: '经典作品之所以动人，', leftPinyin: 'Jīngdiǎn zuòpǐn zhī suǒyǐ dòngrén,', right: '正因其触及人类共通情感。' },
    ],
  },
  {
    level: 6,
    title: 'Ghép thành ngữ 4 chữ với ngữ cảnh chuẩn',
    pairs: [
      { left: '面对突发的企业危机，团队必须', leftPinyin: 'Miànduì tūfā wēijī, tuánduì bìxū', right: '同舟共济，共渡难关。' },
      { left: '大型制度改革绝不可能', leftPinyin: 'Dàxíng zhìdù gǎigé jué bù kěnéng', right: '一蹴而就，需要长期推进。' },
      { left: '不同文明唯有交流互鉴、', leftPinyin: 'Bùtóng wénmíng wéiyǒu jiāoliú hùjiàn,', right: '兼收并蓄，方能生生不息。' },
      { left: '整篇论文逻辑严密，分析', leftPinyin: 'Zhěng piān lùnwén luóji yánmì, fēnxī', right: '切中要害，令人信服。' },
    ],
  },
  {
    level: 6,
    title: 'Ghép cụm động từ báo chí HSK 6',
    pairs: [
      { left: '这项研究为后续工作', leftPinyin: 'Zhè xiàng yánjiū wèi hòuxù gōngzuò', right: '奠定了坚实的理论基础。' },
      { left: '传统手工艺如今亟待', leftPinyin: 'Chuántǒng shǒugōngyì rújīn jídài', right: '借助现代设计焕发新生。' },
      { left: '各国应在生态保护中', leftPinyin: 'Gèguó yīng zài shēngtài bǎohù zhōng', right: '协同合作，遏制环境恶化。' },
      { left: '任何权威结论都必须', leftPinyin: 'Rènhé quánwēi jiélùn dōu bìxū', right: '建立在确凿的事实之上。' },
    ],
  },
];
