import type { Lesson, LessonChapterMeta, LessonReadingPassage } from '../../src/types';

/**
 * HSK 2 Chapter Metadata (4 chapters covering units 1–20),
 * Reading Passages for Part 1 lessons (hsk2-u1..hsk2-u10),
 * and 10 new curated HSK 2 lessons (hsk2-u11..hsk2-u20).
 *
 * Strictly Simplified Chinese + tone-marked Pinyin + Vietnamese only.
 * Zero Traditional Chinese characters and zero Sino-Vietnamese readings.
 */
export const HSK2_CHAPTERS: LessonChapterMeta[] = [
  {
    chapter: 1,
    title: 'Di chuyển, Sinh hoạt & Mua sắm',
    subtitle: 'Bài 1–5 · Phương tiện, sức khỏe hằng ngày, miêu tả, mua sắm và thời tiết',
  },
  {
    chapter: 2,
    title: 'Lịch trình, Sức khỏe & Cuối tuần',
    subtitle: 'Bài 6–10 · Đặt vé khách sạn, khám bệnh, thi cử, hỏi đường và tiệc tùng',
  },
  {
    chapter: 3,
    title: 'Gia đình, Nhà ở & Sở thích',
    subtitle: 'Bài 11–15 · Sinh nhật, thuê nhà, bốn mùa, thể thao và phim ảnh âm nhạc',
  },
  {
    chapter: 4,
    title: 'Giao tiếp xã hội & Đời sống hiện đại',
    subtitle: 'Bài 16–20 · Nhà hàng, bưu phẩm online, nhờ giúp đỡ, điện thoại và kỳ nghỉ',
  },
];

export const HSK2_PART1_READINGS: Record<string, LessonReadingPassage> = {
  'hsk2-u1': {
    title: '去机场',
    zh: '明天我姐姐要去北京旅游。她家离机场有点儿远，从她家坐公共汽车要两个小时，不太快。今天晚上她查了地铁线路，坐地铁只要五十分钟，比公共汽车快多了。可是她行李有点儿多，所以我建议她早上六点打车去。',
    pinyin:
      'Míngtiān wǒ jiějie yào qù Běijīng lǚyóu. Tā jiā lí jīchǎng yǒudiǎnr yuǎn, cóng tā jiā zuò gōnggòng qìchē yào liǎng ge xiǎoshí, bú tài kuài. Jīntiān wǎnshang tā chá le dìtiě xiànlù, zuò dìtiě zhǐ yào wǔshí fēnzhōng, bǐ gōnggòng qìchē kuài duō le. Kěshì tā xíngli yǒudiǎnr duō, suǒyǐ wǒ jiànyì tā zǎoshang liù diǎn dǎchē qù.',
    vi: 'Ngày mai chị gái tôi sẽ đi Bắc Kinh du lịch. Nhà chị ấy cách sân bay hơi xa, đi xe buýt từ nhà chị ấy mất hai tiếng, không nhanh lắm. Tối nay chị ấy tra tuyến tàu điện ngầm, đi tàu chỉ mất năm mươi phút, nhanh hơn xe buýt nhiều. Nhưng hành lý của chị ấy hơi nhiều nên tôi gợi ý chị ấy sáu giờ sáng bắt taxi đi.',
    questions: [
      {
        question: 'Từ nhà chị gái đi tàu điện ngầm đến sân bay mất bao lâu?',
        options: ['Hai tiếng', 'Năm mươi phút', 'Bốn mươi phút', 'Một tiếng'],
        answerIndex: 1,
        explanation: 'Trong bài viết: "坐地铁只要五十分钟".',
      },
      {
        question: 'Tại sao nhân vật "tôi" gợi ý chị gái bắt taxi?',
        options: [
          'Vì gần nhà không có tàu điện ngầm',
          'Vì vé tàu quá đắt',
          'Vì hành lý của chị gái hơi nhiều',
          'Vì trời sắp mưa to',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc nêu rõ: "可是她行李有点儿多，所以我建议她早上六点打车去".',
      },
    ],
  },
  'hsk2-u2': {
    title: '早睡早起身体好',
    zh: '小王每天早上六点起床，然后去公园跑步。他觉得多运动对身体非常好，所以很少生病。周末他有时去游泳，有时和同学一起踢足球或者打篮球。晚上他十点半就睡觉，从不晚睡。他的朋友都说，早睡早起真的很有用。',
    pinyin:
      'Xiǎo Wáng měitiān zǎoshang liù diǎn qǐchuáng, ránhòu qù gōngyuán pǎobù. Tā juéde duō yùndòng duì shēntǐ fēicháng hǎo, suǒyǐ hěn shǎo shēngbìng. Zhōumò tā yǒushí qù yóuyǒng, yǒushí hé tóngxué yìqǐ tī zúqiú huòzhě dǎ lánqiú. Wǎnshang tā shí diǎn bàn jiù shuìjiào, cóng bù wǎn shuì. Tā de péngyou dōu shuō, zǎo shuì zǎo qǐ zhēn de hěn yǒuyòng.',
    vi: 'Tiểu Vương mỗi ngày thức dậy lúc sáu giờ sáng, sau đó ra công viên chạy bộ. Anh ấy thấy vận động nhiều rất tốt cho sức khỏe nên rất ít khi bị ốm. Cuối tuần anh ấy lúc đi bơi, lúc cùng bạn học đá bóng hoặc chơi bóng rổ. Buổi tối mười giờ rưỡi anh ấy đã đi ngủ, chẳng bao giờ thức khuya. Bạn bè anh ấy đều nói ngủ sớm dậy sớm thật sự rất có ích.',
    questions: [
      {
        question: 'Sau khi thức dậy lúc sáu giờ sáng, Tiểu Vương làm gì?',
        options: ['Đi bơi', 'Ra công viên chạy bộ', 'Đá bóng', 'Đọc báo'],
        answerIndex: 1,
        explanation: 'Đoạn đầu ghi rõ: "然后去公园跑步".',
      },
      {
        question: 'Buổi tối Tiểu Vương đi ngủ lúc mấy giờ?',
        options: ['9 giờ', '10 giờ', '10 giờ rưỡi', '11 giờ'],
        answerIndex: 2,
        explanation: 'Bài đọc nói: "晚上他十点半就睡觉".',
      },
    ],
  },
  'hsk2-u3': {
    title: '桌子上的东西',
    zh: '这是我们家的书桌。桌子左边放着一本中文报纸，旁边有一块黑色的手表，那是爸爸每天上班戴的。右边有两个手机，一个是白色的，一个是红色的。红色的是我的，白色的是妈妈的。妈妈眼睛不大，可是头发黑黑的，非常漂亮。',
    pinyin:
      'Zhè shì wǒmen jiā de shūzhuō. Zhuōzi zuǒbian fàngzhe yì běn Zhōngwén bàozhǐ, pángbiān yǒu yí kuài hēisè de shǒubiǎo, nà shì bàba měitiān shàngbān dài de. Yòubian yǒu liǎng ge shǒujī, yí ge shì báisè de, yí ge shì hóngsè de. Hóngsè de shì wǒ de, báisè de shì māma de. Māma yǎnjing bú dà, kěshì tóufa hēihēi de, fēicháng piàoliang.',
    vi: 'Đây là bàn học của nhà chúng tôi. Bên trái bàn đặt một tờ báo tiếng Trung, bên cạnh có một chiếc đồng hồ màu đen, đó là chiếc bố đeo đi làm mỗi ngày. Bên phải có hai chiếc điện thoại, một chiếc màu trắng, một chiếc màu đỏ. Chiếc màu đỏ là của tôi, chiếc màu trắng là của mẹ. Mắt mẹ không to nhưng tóc đen mượt, vô cùng xinh đẹp.',
    questions: [
      {
        question: 'Chiếc đồng hồ màu đen ở bên trái bàn là của ai?',
        options: ['Của mẹ', 'Của bố', 'Của tôi', 'Của chị gái'],
        answerIndex: 1,
        explanation: 'Trong bài có câu: "那是爸爸每天上班戴的".',
      },
      {
        question: 'Điện thoại của nhân vật "tôi" có màu gì?',
        options: ['Màu trắng', 'Màu đen', 'Màu đỏ', 'Màu vàng'],
        answerIndex: 2,
        explanation: 'Bài viết ghi rõ: "红色的是我的".',
      },
    ],
  },
  'hsk2-u4': {
    title: '去商店买衣服',
    zh: '今天下午我和朋友去商店买东西。我想买一件衣服，白色的比黑色的贵三十块，但是我觉得白色的颜色更好看，穿起来也舒服。后来我们又去买了两公斤苹果，一共花了八十块。我没有零钱，最后用手机付了钱，非常方便。',
    pinyin:
      'Jīntiān xiàwǔ wǒ hé péngyou qù shāngdiàn mǎi dōngxi. Wǒ xiǎng mǎi yí jiàn yīfu, báisè de bǐ hēisè de guì sānshí kuài, dànshì wǒ juéde báisè de yánsè gèng hǎokàn, chuān qǐlái yě shūfu. Hòulái wǒmen yòu qù mǎi le liǎng gōngjīn píngguǒ, yígòng huā le bāshí kuài. Wǒ méiyǒu língqián, zuìhòu yòng shǒujī fù le qián, fēicháng fāngbiàn.',
    vi: 'Chiều nay tôi và bạn đi cửa hàng mua đồ. Tôi muốn mua một chiếc áo, chiếc màu trắng đắt hơn chiếc màu đen ba mươi tệ, nhưng tôi thấy màu trắng đẹp hơn, mặc vào cũng thoải mái. Sau đó chúng tôi lại đi mua hai ký táo, tổng cộng hết tám mươi tệ. Tôi không có tiền lẻ, cuối cùng dùng điện thoại trả tiền, rất tiện lợi.',
    questions: [
      {
        question: 'Chiếc áo màu trắng so với chiếc màu đen như thế nào?',
        options: ['Rẻ hơn 30 tệ', 'Đắt hơn 30 tệ', 'Bằng giá nhau', 'Đắt hơn 80 tệ'],
        answerIndex: 1,
        explanation: 'Trong bài viết: "白色的比黑色的贵三十块".',
      },
      {
        question: 'Cuối cùng nhân vật "tôi" trả tiền bằng cách nào?',
        options: ['Dùng tiền lẻ', 'Nhờ bạn trả hộ', 'Dùng điện thoại', 'Trả bằng thẻ ngân hàng'],
        answerIndex: 2,
        explanation: 'Câu cuối nêu rõ: "最后用手机付了钱".',
      },
    ],
  },
  'hsk2-u5': {
    title: '周末的天气和爱好',
    zh: '昨天还是晴天，今天早上就变阴了，外面还刮风了。虽然天气有点儿冷，但是我觉得在家很舒服。周末我喜欢听音乐、唱歌或者跳舞，有时候喝一杯热咖啡。我希望明天不要下雨也不要下雪，那样我可以和朋友一起出去玩儿。',
    pinyin:
      'Zuótiān háishi qíngtiān, jīntiān zǎoshang jiù biàn yīn le, wàimiàn hái guāfēng le. Suīrán tiānqì yǒudiǎnr lěng, dànshì wǒ juéde zài jiā hěn shūfu. Zhōumò wǒ xǐhuan tīng yīnyuè, chànggē huòzhě tiàowǔ, yǒushíhou hē yì bēi rè kāfēi. Wǒ xīwàng míngtiān bú yào xià yǔ yě bú yào xià xuě, nàyàng wǒ kěyǐ hé péngyou yìqǐ chūqù wánr.',
    vi: 'Hôm qua vẫn là ngày nắng, sáng nay đã chuyển sang âm u, bên ngoài còn có gió thổi. Tuy thời tiết hơi lạnh nhưng tôi cảm thấy ở nhà rất thoải mái. Cuối tuần tôi thích nghe nhạc, hát hoặc nhảy, thỉnh thoảng uống một cốc cà phê nóng. Tôi hy vọng ngày mai đừng mưa cũng đừng có tuyết, như vậy tôi có thể ra ngoài chơi cùng bạn bè.',
    questions: [
      {
        question: 'Thời tiết sáng nay như thế nào?',
        options: ['Nắng đẹp và ấm', 'Âm u và có gió', 'Mưa to cả ngày', 'Có tuyết rơi'],
        answerIndex: 1,
        explanation: 'Bài đọc nói: "今天早上就变阴了，外面还刮风了".',
      },
      {
        question: 'Nhân vật "tôi" hy vọng ngày mai trời ra sao?',
        options: ['Có tuyết rơi để đi chơi', 'Gió lớn hơn', 'Đừng mưa và đừng có tuyết', 'Âm u để ở nhà'],
        answerIndex: 2,
        explanation: 'Bài viết ghi rõ: "我希望明天不要下雨也不要下雪".',
      },
    ],
  },
  'hsk2-u6': {
    title: '去上海旅行',
    zh: '小李已经买好了两张去上海的火车票。因为行李不少，他和朋友准备早点儿去火车站。到了上海以后，他们住进了一家离地铁很近的宾馆。服务员看了他们的护照，很快给他们办好了房间。房间很干净，住起来非常舒服。',
    pinyin:
      'Xiǎo Lǐ yǐjīng mǎi hǎo le liǎng zhāng qù Shànghǎi de huǒchēpiào. Yīnwèi xíngli bù shǎo, tā hé péngyou zhǔnbèi zǎodiǎnr qù huǒchēzhàn. Dào le Shànghǎi yǐhòu, tāmen zhùjìn le yì jiā lí dìtiě hěn jìn de bīnguǎn. Fúwùyuán kàn le tāmen de hùzhào, hěn kuài gěi tāmen bàn hǎo le fángjiān. Fángjiān hěn gānjìng, zhù qǐlái fēicháng shūfu.',
    vi: 'Tiểu Lý đã mua xong hai tấm vé tàu đi Thượng Hải. Vì hành lý không ít nên anh ấy và bạn chuẩn bị ra ga tàu sớm một chút. Sau khi tới Thượng Hải, họ ở tại một khách sạn cách tàu điện ngầm rất gần. Nhân viên phục vụ xem hộ chiếu của họ rồi nhanh chóng làm xong thủ tục phòng. Phòng rất sạch sẽ, ở vô cùng thoải mái.',
    questions: [
      {
        question: 'Tại sao Tiểu Lý và bạn định ra ga tàu sớm?',
        options: ['Vì ga tàu rất xa', 'Vì hành lý không ít', 'Vì sợ hết vé', 'Vì muốn ăn sáng ở ga'],
        answerIndex: 1,
        explanation: 'Bài đọc nêu rõ: "因为行李不少，他和朋友准备早点儿去火车站".',
      },
      {
        question: 'Nhân viên phục vụ đã xem thứ gì để làm thủ tục phòng?',
        options: ['Vé tàu', 'Điện thoại', 'Hộ chiếu', 'Báo giấy'],
        answerIndex: 2,
        explanation: 'Câu văn ghi: "服务员看了他们的护照".',
      },
    ],
  },
  'hsk2-u7': {
    title: '感冒了要休息',
    zh: '昨天晚上小明忘了多穿衣服，今天早上就感冒了。他有点儿发烧，头很疼，也非常累。我帮他去药店买了药，告诉他应该多喝热水，别喝冷饮料。他吃过药以后需要好好休息，别担心今天的工作。希望他明天能好起来。',
    pinyin:
      'Zuótiān wǎnshang Xiǎo Míng wàng le duō chuān yīfu, jīntiān zǎoshang jiù gǎnmào le. Tā yǒudiǎnr fāshāo, tóu hěn téng, yě fēicháng lèi. Wǒ bāng tā qù yàodiàn mǎi le yào, gàosu tā yīnggāi duō hē rè shuǐ, bié hē lěng yǐnliào. Tā chīguo yào yǐhòu xūyào hǎohāo xiūxi, bié dānxīn jīntiān de gōngzuò. Xīwàng tā míngtiān néng hǎo qǐlái.',
    vi: 'Tối hôm qua Tiểu Minh quên mặc thêm áo, sáng nay đã bị cảm rồi. Anh ấy hơi sốt, đầu rất đau và cũng rất mệt. Tôi giúp anh ấy ra tiệm thuốc mua thuốc, dặn anh ấy nên uống nhiều nước nóng, đừng uống đồ lạnh. Sau khi uống thuốc anh ấy cần nghỉ ngơi cho khỏe, đừng lo chuyện công việc hôm nay. Hy vọng ngày mai anh ấy sẽ khỏe lại.',
    questions: [
      {
        question: 'Tại sao sáng nay Tiểu Minh bị cảm?',
        options: ['Vì uống quá nhiều nước lạnh', 'Vì tối qua quên mặc thêm áo', 'Vì ngủ quá muộn', 'Vì đi dưới trời mưa'],
        answerIndex: 1,
        explanation: 'Trong bài nói: "昨天晚上小明忘了多穿衣服，今天早上就感冒了".',
      },
      {
        question: 'Nhân vật "tôi" dặn Tiểu Minh không nên làm gì?',
        options: ['Đừng đi làm', 'Đừng uống thuốc', 'Đừng uống đồ lạnh', 'Đừng ra ngoài'],
        answerIndex: 2,
        explanation: 'Trong bài có câu: "别喝冷饮料".',
      },
    ],
  },
  'hsk2-u8': {
    title: '认真复习准备考试',
    zh: '下星期有汉语考试，所以小安每天都在教室里认真复习。她遇到不懂的词或者问题，就会马上去问老师。老师讲得非常清楚，小安很快就听懂了。她把每个词的意思都写下来，还做了很多题。她这么努力，成绩一定不会差。',
    pinyin:
      'Xià xīngqī yǒu Hànyǔ kǎoshì, suǒyǐ Xiǎo Ān měitiān dōu zài jiàoshì lǐ rènzhēn fùxí. Tā yùdào bù dǒng de cí huòzhě wèntí, jiù huì mǎshàng qù wèn lǎoshī. Lǎoshī jiǎng de fēicháng qīngchu, Xiǎo Ān hěn kuài jiù tīng dǒng le. Tā bǎ měi ge cí de yìsi dōu xiě xiàlái, hái zuò le hěn duō tí. Tā zhème nǔlì, chéngjì yídìng bú huì chà.',
    vi: 'Tuần sau có kỳ thi tiếng Trung nên ngày nào Tiểu An cũng chăm chỉ ôn bài trong phòng học. Gặp từ hoặc câu hỏi không hiểu là cô ấy lập tức đi hỏi thầy cô. Thầy cô giảng rất rõ ràng, Tiểu An nghe hiểu ngay. Cô ấy ghi lại nghĩa của từng từ, còn làm rất nhiều bài tập. Cô ấy nỗ lực thế này, điểm số nhất định sẽ không tệ.',
    questions: [
      {
        question: 'Khi gặp từ không hiểu, Tiểu An làm gì?',
        options: ['Bỏ qua không làm', 'Hỏi thầy cô ngay', 'Hỏi bạn cùng bàn', 'Đợi đến ngày thi'],
        answerIndex: 1,
        explanation: 'Bài viết nói: "她遇到不懂的词或者问题，就会马上去问老师".',
      },
      {
        question: 'Tiểu An ghi lại những gì để ôn thi?',
        options: ['Lịch thi', 'Nghĩa của từng từ', 'Điểm số các bạn', 'Tên các phòng học'],
        answerIndex: 1,
        explanation: 'Trong bài có câu: "她把每个词的意思都写下来".',
      },
    ],
  },
  'hsk2-u9': {
    title: '找银行的路',
    zh: '今天我要去银行换钱。一个老人告诉我，从超市门口一直往前走两百米，到路口往左拐就能看到银行。可是我走错了路，找了半个小时才找到公园旁边的银行。其实银行离我家只有一千米，如果问清楚路，十分钟就到了。',
    pinyin:
      'Jīntiān wǒ yào qù yínháng huàn qián. Yí ge lǎorén gàosu wǒ, cóng chāoshì ménkǒu yìzhí wǎng qián zǒu liǎng bǎi mǐ, dào lùkǒu wǎng zuǒ guǎi jiù néng kàndào yínháng. Kěshì wǒ zǒucuò le lù, zhǎo le bàn ge xiǎoshí cái zhǎodào gōngyuán pángbiān de yínháng. Qíshí yínháng lí wǒ jiā zhǐyǒu yìqiān mǐ, rúguǒ wèn qīngchu lù, shí fēnzhōng jiù dào le.',
    vi: 'Hôm nay tôi phải đến ngân hàng đổi tiền. Một bác lớn tuổi bảo tôi từ cửa siêu thị cứ đi thẳng hai trăm mét, đến ngã tư rẽ trái là thấy ngân hàng. Nhưng tôi đi nhầm đường, tìm nửa tiếng đồng hồ mới thấy ngân hàng cạnh công viên. Thực ra ngân hàng cách nhà tôi chỉ có một nghìn mét, nếu hỏi kỹ đường thì mười phút là tới rồi.',
    questions: [
      {
        question: 'Bác lớn tuổi chỉ rằng đến ngã tư thì rẽ hướng nào?',
        options: ['Rẽ phải', 'Đi thẳng tiếp', 'Rẽ trái', 'Quay lại'],
        answerIndex: 2,
        explanation: 'Trong bài có câu: "到路口往左拐就能看到银行".',
      },
      {
        question: 'Cuối cùng nhân vật "tôi" tìm mất bao lâu mới thấy ngân hàng?',
        options: ['Mười phút', 'Hai mươi phút', 'Nửa tiếng', 'Một tiếng'],
        answerIndex: 2,
        explanation: 'Bài đọc nói: "找了半个小时才找到公园旁边的银行".',
      },
    ],
  },
  'hsk2-u10': {
    title: '快乐的周末聚会',
    zh: '这个周末是小芳的生日，她邀请很多朋友去她家一起玩儿。我们带了小礼物，还买了一个大蛋糕。聚会上小芳给我们介绍了她的新朋友。大家以前没见过面，可是很快就很开心。这个蛋糕我以前吃过，非常好吃，下次再买。',
    pinyin:
      'Zhège zhōumò shì Xiǎo Fāng de shēngrì, tā yāoqǐng hěn duō péngyou qù tā jiā yìqǐ wánr. Wǒmen dài le xiǎo lǐwù, hái mǎi le yí ge dà dàngāo. Jùhuì shang Xiǎo Fāng gěi wǒmen jièshào le tā de xīn péngyou. Dàjiā yǐqián méi jiànguo miàn, kěshì hěn kuài jiù hěn kāixīn. Zhège dàngāo wǒ yǐqián chīguo, fēicháng hǎochī, xià cì zài mǎi.',
    vi: 'Cuối tuần này là sinh nhật Tiểu Phương, cô ấy mời rất nhiều bạn bè đến nhà cùng chơi. Chúng tôi mang theo quà nhỏ, còn mua một chiếc bánh kem lớn. Tại buổi tiệc Tiểu Phương giới thiệu bạn mới cho chúng tôi. Mọi người trước đây chưa từng gặp mặt nhưng nhanh chóng rất vui vẻ. Chiếc bánh kem này tôi từng ăn qua rồi, rất ngon, lần sau lại mua tiếp.',
    questions: [
      {
        question: 'Mọi người đã mang gì đến sinh nhật Tiểu Phương?',
        options: ['Báo giấy và cà phê', 'Quà nhỏ và bánh kem lớn', 'Quần áo mới', 'Sách và đồng hồ'],
        answerIndex: 1,
        explanation: 'Bài viết ghi rõ: "我们带了小礼物，还买了一个大蛋糕".',
      },
      {
        question: 'Về chiếc bánh kem, nhân vật "tôi" nói gì?',
        options: [
          'Chưa từng ăn qua',
          'Ăn thấy hơi đắt',
          'Từng ăn qua rồi và rất ngon',
          'Không thích ăn ngọt',
        ],
        answerIndex: 2,
        explanation: 'Câu cuối nói: "这个蛋糕我以前吃过，非常好吃，下次再买".',
      },
    ],
  },
};

export const HSK2_PART2_LESSONS: Lesson[] = [
  // ==================== BÀI 11 ====================
  {
    id: 'hsk2-u11',
    level: 2,
    unit: 11,
    chapter: 3,
    chapterTitle: 'Gia đình, Nhà ở & Sở thích',
    title: 'Mừng sinh nhật & Quà tặng',
    titleZh: '祝你生日快乐！',
    titlePinyin: 'Zhù nǐ shēngrì kuàilè!',
    description:
      'Học cách mời bạn dự tiệc, gửi lời chúc mừng, chuẩn bị hoa và quà sinh nhật, diễn tả cảm xúc vui vẻ khi nhận quà và chụp ảnh kỷ niệm.',
    vocabulary: [
      {
        hanzi: '祝',
        pinyin: 'zhù',
        meaning: 'chúc',
        pos: 'Động từ',
        collocations: [
          { zh: '祝你快乐', pinyin: 'zhù nǐ kuàilè', vi: 'chúc bạn vui vẻ' },
          { zh: '祝你顺利', pinyin: 'zhù nǐ shùnlì', vi: 'chúc bạn thuận lợi' },
        ],
        exampleZh: '祝你生日快乐，天天开心！',
        examplePinyin: 'Zhù nǐ shēngrì kuàilè, tiāntiān kāixīn!',
        exampleVi: 'Chúc bạn sinh nhật vui vẻ, ngày nào cũng hạnh phúc!',
      },
      {
        hanzi: '贺卡',
        pinyin: 'hèkǎ',
        meaning: 'thiệp chúc mừng',
        pos: 'Danh từ',
        collocations: [
          { zh: '一张贺卡', pinyin: 'yì zhāng hèkǎ', vi: 'một tấm thiệp chúc mừng' },
          { zh: '写贺卡', pinyin: 'xiě hèkǎ', vi: 'viết thiệp chúc mừng' },
        ],
        exampleZh: '我在贺卡上写了很多祝福的话。',
        examplePinyin: 'Wǒ zài hèkǎ shang xiě le hěn duō zhùfú de huà.',
        exampleVi: 'Tôi viết rất nhiều lời chúc lên tấm thiệp.',
      },
      {
        hanzi: '鲜花',
        pinyin: 'xiānhuā',
        meaning: 'hoa tươi',
        pos: 'Danh từ',
        collocations: [
          { zh: '送鲜花', pinyin: 'sòng xiānhuā', vi: 'tặng hoa tươi' },
          { zh: '一束鲜花', pinyin: 'yí shù xiānhuā', vi: 'một bó hoa tươi' },
        ],
        exampleZh: '他买了一束鲜花送给妈妈。',
        examplePinyin: 'Tā mǎi le yí shù xiānhuā sòng gěi māma.',
        exampleVi: 'Anh ấy mua một bó hoa tươi tặng mẹ.',
      },
      {
        hanzi: '巧克力',
        pinyin: 'qiǎokèlì',
        meaning: 'sô-cô-la',
        pos: 'Danh từ',
        collocations: [
          { zh: '黑巧克力', pinyin: 'hēi qiǎokèlì', vi: 'sô-cô-la đen' },
          { zh: '一盒巧克力', pinyin: 'yì hé qiǎokèlì', vi: 'một hộp sô-cô-la' },
        ],
        exampleZh: '妹妹最喜欢吃巧克力。',
        examplePinyin: 'Mèimei zuì xǐhuan chī qiǎokèlì.',
        exampleVi: 'Em gái thích ăn sô-cô-la nhất.',
      },
      {
        hanzi: '邀请',
        pinyin: 'yāoqǐng',
        meaning: 'mời',
        pos: 'Động từ',
        collocations: [
          { zh: '邀请朋友', pinyin: 'yāoqǐng péngyou', vi: 'mời bạn bè' },
          { zh: '受到邀请', pinyin: 'shòudào yāoqǐng', vi: 'nhận được lời mời' },
        ],
        exampleZh: '我邀请了五个好朋友来家里吃饭。',
        examplePinyin: 'Wǒ yāoqǐng le wǔ ge hǎo péngyou lái jiālǐ chīfàn.',
        exampleVi: 'Tôi mời năm người bạn thân đến nhà ăn cơm.',
      },
      {
        hanzi: '客人',
        pinyin: 'kèrén',
        meaning: 'khách',
        pos: 'Danh từ',
        collocations: [
          { zh: '请客人坐', pinyin: 'qǐng kèrén zuò', vi: 'mời khách ngồi' },
          { zh: '很多客人', pinyin: 'hěn duō kèrén', vi: 'nhiều khách' },
        ],
        exampleZh: '客人快到了，我们快准备吧。',
        examplePinyin: 'Kèrén kuài dào le, wǒmen kuài zhǔnbèi ba.',
        exampleVi: 'Khách sắp đến rồi, chúng ta mau chuẩn bị đi.',
      },
      {
        hanzi: '开心',
        pinyin: 'kāixīn',
        meaning: 'vui vẻ',
        pos: 'Tính từ',
        collocations: [
          { zh: '非常开心', pinyin: 'fēicháng kāixīn', vi: 'vô cùng vui vẻ' },
          { zh: '玩儿得开心', pinyin: 'wánr de kāixīn', vi: 'chơi thật vui' },
        ],
        exampleZh: '看到大家来，她非常开心。',
        examplePinyin: 'Kàndào dàjiā lái, tā fēicháng kāixīn.',
        exampleVi: 'Thấy mọi người đến, cô ấy vô cùng vui vẻ.',
      },
      {
        hanzi: '甜',
        pinyin: 'tián',
        meaning: 'ngọt',
        pos: 'Tính từ',
        collocations: [
          { zh: '不太甜', pinyin: 'bú tài tián', vi: 'không ngọt lắm' },
          { zh: '又香又甜', pinyin: 'yòu xiāng yòu tián', vi: 'vừa thơm vừa ngọt' },
        ],
        exampleZh: '这个蛋糕不太甜，刚刚好。',
        examplePinyin: 'Zhège dàngāo bú tài tián, gānggāng hǎo.',
        exampleVi: 'Chiếc bánh kem này không ngọt lắm, vừa vặn.',
      },
      {
        hanzi: '蜡烛',
        pinyin: 'làzhú',
        meaning: 'nến',
        pos: 'Danh từ',
        collocations: [
          { zh: '点蜡烛', pinyin: 'diǎn làzhú', vi: 'thắp nến' },
          { zh: '吹蜡烛', pinyin: 'chuī làzhú', vi: 'thổi nến' },
        ],
        exampleZh: '我们点上蜡烛，一起唱生日歌吧！',
        examplePinyin: 'Wǒmen diǎnshang làzhú, yìqǐ chàng shēngrìgē ba!',
        exampleVi: 'Chúng ta thắp nến lên, cùng hát bài chúc mừng sinh nhật đi!',
      },
      {
        hanzi: '拍照',
        pinyin: 'pāizhào',
        meaning: 'chụp ảnh',
        pos: 'Động từ',
        collocations: [
          { zh: '一起拍照', pinyin: 'yìqǐ pāizhào', vi: 'cùng chụp ảnh' },
          { zh: '帮我拍照', pinyin: 'bāng wǒ pāizhào', vi: 'chụp ảnh giúp tôi' },
        ],
        exampleZh: '大家笑一笑，我们来拍照吧。',
        examplePinyin: 'Dàjiā xiào yi xiào, wǒmen lái pāizhào ba.',
        exampleVi: 'Mọi người cười lên nào, chúng ta cùng chụp ảnh nhé.',
      },
      {
        hanzi: '收到',
        pinyin: 'shōudào',
        meaning: 'nhận được',
        pos: 'Động từ',
        collocations: [
          { zh: '收到礼物', pinyin: 'shōudào lǐwù', vi: 'nhận được quà' },
          { zh: '收到贺卡', pinyin: 'shōudào hèkǎ', vi: 'nhận được thiệp' },
        ],
        exampleZh: '今天我收到了一盒巧克力。',
        examplePinyin: 'Jīntiān wǒ shōudào le yì hé qiǎokèlì.',
        exampleVi: 'Hôm nay tôi nhận được một hộp sô-cô-la.',
      },
      {
        hanzi: '特别',
        pinyin: 'tèbié',
        meaning: 'đặc biệt',
        pos: 'Tính từ',
        collocations: [
          { zh: '特别高兴', pinyin: 'tèbié gāoxìng', vi: 'đặc biệt vui' },
          { zh: '特别的礼物', pinyin: 'tèbié de lǐwù', vi: 'món quà đặc biệt' },
        ],
        exampleZh: '这是她送给我的特别的礼物。',
        examplePinyin: 'Zhè shì tā sòng gěi wǒ de tèbié de lǐwù.',
        exampleVi: 'Đây là món quà đặc biệt cô ấy tặng cho tôi.',
      },
    ],
    grammar: [
      {
        pattern: '祝 + Người + Lời chúc (生日快乐 / 身体健康)',
        title: 'Nói lời chúc mừng với 祝',
        explanation:
          'Dùng động từ "祝" trước người nhận lời chúc rồi đến cụm lời chúc bốn chữ hoặc câu ngắn.',
        examples: [
          {
            zh: '祝你生日快乐！',
            pinyin: 'Zhù nǐ shēngrì kuàilè!',
            vi: 'Chúc bạn sinh nhật vui vẻ!',
          },
          {
            zh: '祝爷爷身体健康，天天开心。',
            pinyin: 'Zhù yéye shēntǐ jiànkāng, tiāntiān kāixīn.',
            vi: 'Chúc ông nội sức khỏe dồi dào, ngày nào cũng vui vẻ.',
          },
        ],
        commonMistake:
          'Không nói "我祝生日快乐你" theo kiểu đảo tân ngữ; người được chúc phải đứng ngay sau "祝".',
      },
      {
        pattern: '送给 + Người + Vật / 给 + Người + Động từ',
        title: 'Diễn tả hành động tặng, gửi cho ai',
        explanation:
          'Dùng "送给" ngay sau động từ khi nhấn mạnh món quà được chuyển tới tận tay người nhận.',
        examples: [
          {
            zh: '我买了一束鲜花送给你。',
            pinyin: 'Wǒ mǎi le yí shù xiānhuā sòng gěi nǐ.',
            vi: 'Tôi mua một bó hoa tươi tặng bạn.',
          },
          {
            zh: '妈妈送给我一张漂亮的贺卡。',
            pinyin: 'Māma sòng gěi wǒ yì zhāng piàoliang de hèkǎ.',
            vi: 'Mẹ tặng cho tôi một tấm thiệp rất đẹp.',
          },
        ],
        commonMistake:
          'Tránh nói "我送一束花你" thiếu chữ "给"; khi đứng trước người nhận kèm đồ vật thì giữ "给" để câu rõ ràng.',
      },
      {
        pattern: '特别 + Tính từ / Động từ tâm lý',
        title: 'Nhấn mạnh mức độ với 特别',
        explanation:
          '"特别" có nghĩa là "đặc biệt", nhưng khi đặt trước tính từ hoặc động từ chỉ cảm xúc nó mang nghĩa nhấn mạnh tương tự "vô cùng, cực kỳ".',
        examples: [
          {
            zh: '她今天特别开心。',
            pinyin: 'Tā jīntiān tèbié kāixīn.',
            vi: 'Hôm nay cô ấy vui vô cùng.',
          },
          {
            zh: '这盒巧克力特别好吃，不太甜。',
            pinyin: 'Zhè hé qiǎokèlì tèbié hǎochī, bú tài tián.',
            vi: 'Hộp sô-cô-la này ngon lắm, không ngọt quá.',
          },
        ],
        commonMistake:
          'Không ghép "特别" với "很" trong cùng cụm (sai: 特别很开心).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chuẩn bị quà trước tiệc sinh nhật',
        speaker: 'Hùng',
        zh: '小美邀请我们晚上去她家，你准备好礼物了吗？',
        pinyin: 'Xiǎo Měi yāoqǐng wǒmen wǎnshang qù tā jiā, nǐ zhǔnbèi hǎo lǐwù le ma?',
        vi: 'Tiểu Mỹ mời chúng ta tối nay đến nhà cô ấy, bạn chuẩn bị xong quà chưa?',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị quà trước tiệc sinh nhật',
        speaker: 'Hương',
        zh: '我买了一盒巧克力，还写了一张贺卡。',
        pinyin: 'Wǒ mǎi le yì hé qiǎokèlì, hái xiě le yì zhāng hèkǎ.',
        vi: 'Tôi mua một hộp sô-cô-la, còn viết một tấm thiệp chúc mừng nữa.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị quà trước tiệc sinh nhật',
        speaker: 'Hùng',
        zh: '太好了！我想再买一束鲜花送给她。',
        pinyin: 'Tài hǎo le! Wǒ xiǎng zài mǎi yí shù xiānhuā sòng gěi tā.',
        vi: 'Tuyệt quá! Tôi muốn mua thêm một bó hoa tươi tặng cô ấy.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị quà trước tiệc sinh nhật',
        speaker: 'Hương',
        zh: '她收到鲜花一定会特别开心！',
        pinyin: 'Tā shōudào xiānhuā yídìng huì tèbié kāixīn!',
        vi: 'Cô ấy nhận được hoa tươi chắc chắn sẽ đặc biệt vui vẻ!',
      },
      {
        scene: 'Tình huống 2 · Chúc mừng và chụp ảnh tại bữa tiệc',
        speaker: 'Hùng',
        zh: '祝你生日快乐！这是我和香香送给你的礼物。',
        pinyin: 'Zhù nǐ shēngrì kuàilè! Zhè shì wǒ hé Xiāngxiāng sòng gěi nǐ de lǐwù.',
        vi: 'Chúc bạn sinh nhật vui vẻ! Đây là quà tôi và Hương tặng bạn.',
      },
      {
        scene: 'Tình huống 2 · Chúc mừng và chụp ảnh tại bữa tiệc',
        speaker: 'Tiểu Mỹ',
        zh: '谢谢你们！今天来的客人真多，我太开心了。',
        pinyin: 'Xièxie nǐmen! Jīntiān lái de kèrén zhēn duō, wǒ tài kāixīn le.',
        vi: 'Cảm ơn hai bạn! Hôm nay khách đến đông thật, tôi vui quá.',
      },
      {
        scene: 'Tình huống 2 · Chúc mừng và chụp ảnh tại bữa tiệc',
        speaker: 'Hương',
        zh: '我们快点上蜡烛吧，大家先一起拍照！',
        pinyin: 'Wǒmen kuài diǎnshang làzhú ba, dàjiā xiān yìqǐ pāizhào!',
        vi: 'Chúng ta mau thắp nến lên đi, mọi người cùng chụp ảnh trước nhé!',
      },
      {
        scene: 'Tình huống 2 · Chúc mừng và chụp ảnh tại bữa tiệc',
        speaker: 'Tiểu Mỹ',
        zh: '好啊！这个蛋糕不太甜，大家多吃一点儿。',
        pinyin: 'Hǎo a! Zhège dàngāo bú tài tián, dàjiā duō chī yìdiǎnr.',
        vi: 'Được thôi! Bánh kem này không ngọt lắm đâu, mọi người ăn nhiều một chút nhé.',
      },
    ],
    readingPassage: {
      title: '一份特别的生日礼物',
      zh: '昨天是我妹妹的生日，家里来了不少客人。我邀请了她最好的朋友，大家一起唱歌、吹蜡烛，非常开心。我收到通知时就准备好了鲜花和一盒巧克力，还在贺卡上写了“祝你天天快乐”。妹妹吃了一口蛋糕，笑着说不太甜，真好吃。最后我们一起拍照，留下了特别美好的回忆。',
      pinyin:
        'Zuótiān shì wǒ mèimei de shēngrì, jiālǐ lái le bù shǎo kèrén. Wǒ yāoqǐng le tā zuì hǎo de péngyou, dàjiā yìqǐ chànggē, chuī làzhú, fēicháng kāixīn. Wǒ shōudào tōngzhī shí jiù zhǔnbèi hǎo le xiānhuā hé yì hé qiǎokèlì, hái zài hèkǎ shang xiě le “Zhù nǐ tiāntiān kuàilè”. Mèimei chī le yì kǒu dàngāo, xiàozhe shuō bú tài tián, zhēn hǎochī. Zuìhòu wǒmen yìqǐ pāizhào, liúxià le tèbié měihǎo de huíyì.',
      vi: 'Hôm qua là sinh nhật em gái tôi, ở nhà có khá nhiều khách đến. Tôi mời bạn thân nhất của em ấy, mọi người cùng hát, thổi nến, rất vui vẻ. Khi biết tin tôi đã chuẩn bị sẵn hoa tươi và một hộp sô-cô-la, còn viết trên thiệp "Chúc em ngày nào cũng vui vẻ". Em gái ăn một miếng bánh kem, cười nói không ngọt lắm, ngon thật. Cuối cùng chúng tôi cùng chụp ảnh, lưu lại kỷ niệm đặc biệt đẹp.',
      questions: [
        {
          question: 'Nhân vật "tôi" đã viết gì lên tấm thiệp?',
          options: ['Chúc em học giỏi', 'Chúc em ngày nào cũng vui vẻ', 'Chúc em ngủ ngon', 'Cảm ơn em'],
          answerIndex: 1,
          explanation: 'Trong bài ghi rõ: “祝你天天快乐”.',
        },
        {
          question: 'Mọi người đã làm gì vào cuối buổi tiệc?',
          options: ['Đi xem phim', 'Cùng chụp ảnh', 'Đi mua hoa', 'Chơi bóng rổ'],
          answerIndex: 1,
          explanation: 'Câu cuối nói: "最后我们一起拍照".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['开心', '快乐'],
        pinyins: ['kāixīn', 'kuàilè'],
        difference:
          '"开心" hay dùng trong giao tiếp hằng ngày để miêu tả cảm xúc vui sướng tức thời. "快乐" mang sắc thái trang trọng hơn, thường xuất hiện trong lời chúc (生日快乐, 新年快乐).',
        examples: [
          {
            zh: '今天和朋友见面，我非常开心。',
            pinyin: 'Jīntiān hé péngyou jiànmiàn, wǒ fēicháng kāixīn.',
            vi: 'Hôm nay gặp bạn bè, tôi vô cùng vui vẻ.',
          },
          {
            zh: '祝你生日快乐！',
            pinyin: 'Zhù nǐ shēngrì kuàilè!',
            vi: 'Chúc bạn sinh nhật vui vẻ!',
          },
        ],
      },
      {
        words: ['邀请', '请'],
        pinyins: ['yāoqǐng', 'qǐng'],
        difference:
          '"请" rất rộng nghĩa: mời, xin vui lòng, bao trả tiền. "邀请" chuyên chỉ việc mời trang trọng tới dự tiệc, sự kiện hoặc đến chơi nhà.',
        examples: [
          {
            zh: '他邀请我去参加他的生日聚会。',
            pinyin: 'Tā yāoqǐng wǒ qù cānjiā tā de shēngrì jùhuì.',
            vi: 'Anh ấy mời tôi đến dự tiệc sinh nhật của anh ấy.',
          },
          {
            zh: '请坐，喝点儿茶吧。',
            pinyin: 'Qǐng zuò, hē diǎnr chá ba.',
            vi: 'Mời ngồi, uống chút trà đi.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Cách tặng hoa và viết thiệp chúc mừng ở Trung Quốc',
      titleZh: '送花与写贺卡的小礼仪',
      content:
        'Trong các dịp sinh nhật, người Trung Quốc rất thích những món quà có con số mang ý nghĩa tốt lành như 6 hoặc 8, kèm một tấm thiệp nhỏ viết tay. Màu sắc tươi sáng như đỏ, hồng, cam tượng trưng cho niềm vui và sự ấm áp.',
      tips: [
        'Tránh tặng hoa cúc trắng hoặc vàng cho tiệc sinh nhật vì thường dùng trong dịp trang nghiêm.',
        'Khi thổi nến sinh nhật ("吹蜡烛"), người ta thường nhắm mắt ước một điều ước trước khi thổi.',
        'Trong nhóm bạn trẻ, câu chúc thân mật phổ biến là "祝你天天开心，越来越棒！".',
      ],
    },
    quiz: [
      {
        question: 'Lượng từ nào đi đúng với "贺卡" (thiệp chúc mừng)?',
        options: ['一盒', '一张', '一束', '一件'],
        answerIndex: 1,
        explanation: 'Thiệp giấy phẳng dùng lượng từ "张" (一张贺卡).',
      },
      {
        question: 'Cụm từ nào nghĩa là "thổi nến"?',
        options: ['点蜡烛', '吹蜡烛', '送蜡烛', '买蜡烛'],
        answerIndex: 1,
        explanation: '"吹" là thổi; "点" là thắp.',
      },
      {
        question: 'Câu nào chúc mừng tự nhiên và ĐÚNG ngữ pháp?',
        options: [
          '我祝生日快乐你！',
          '祝你生日快乐！',
          '你祝我特别快乐！',
          '祝特别你开心！',
        ],
        answerIndex: 1,
        explanation: 'Cấu trúc đúng là "祝 + Người nhận + Lời chúc".',
      },
      {
        question: '"我收到了一盒巧克力" có nghĩa là:',
        options: [
          'Tôi gửi một hộp sô-cô-la',
          'Tôi mua một hộp sô-cô-la',
          'Tôi nhận được một hộp sô-cô-la',
          'Tôi ăn hết một hộp sô-cô-la',
        ],
        answerIndex: 2,
        explanation: '"收到" nghĩa là nhận được.',
      },
      {
        question: 'Khi muốn mời bạn đến dự tiệc một cách trang trọng, nên dùng từ nào?',
        options: ['邀请', '拍照', '特别', '甜'],
        answerIndex: 0,
        explanation: '"邀请" là động từ chuyên dùng khi mời dự tiệc, sự kiện.',
      },
    ],
  },

  // ==================== BÀI 12 ====================
  {
    id: 'hsk2-u12',
    level: 2,
    unit: 12,
    chapter: 3,
    chapterTitle: 'Gia đình, Nhà ở & Sở thích',
    title: 'Thuê nhà & Phòng ở',
    titleZh: '这个房间又大又亮',
    titlePinyin: 'Zhège fángjiān yòu dà yòu liàng',
    description:
      'Học cách miêu tả căn hộ, hỏi về tiền thuê nhà, thang máy, ban công, các phòng chức năng và dùng cấu trúc song song 又…又….',
    vocabulary: [
      {
        hanzi: '租',
        pinyin: 'zū',
        meaning: 'thuê',
        pos: 'Động từ',
        collocations: [
          { zh: '租房子', pinyin: 'zū fángzi', vi: 'thuê nhà' },
          { zh: '租一年', pinyin: 'zū yì nián', vi: 'thuê một năm' },
        ],
        exampleZh: '我想在学校附近租一套房子。',
        examplePinyin: 'Wǒ xiǎng zài xuéxiào fùjìn zū yí tào fángzi.',
        exampleVi: 'Tôi muốn thuê một căn hộ ở gần trường.',
      },
      {
        hanzi: '房子',
        pinyin: 'fángzi',
        meaning: 'nhà, căn hộ',
        pos: 'Danh từ',
        collocations: [
          { zh: '新房子', pinyin: 'xīn fángzi', vi: 'nhà mới' },
          { zh: '看房子', pinyin: 'kàn fángzi', vi: 'đi xem nhà' },
        ],
        exampleZh: '这套房子离地铁站很近。',
        examplePinyin: 'Zhè tào fángzi lí dìtiězhàn hěn jìn.',
        exampleVi: 'Căn nhà này cách ga tàu điện ngầm rất gần.',
      },
      {
        hanzi: '客厅',
        pinyin: 'kètīng',
        meaning: 'phòng khách',
        pos: 'Danh từ',
        collocations: [
          { zh: '在客厅', pinyin: 'zài kètīng', vi: 'ở phòng khách' },
          { zh: '大客厅', pinyin: 'dà kètīng', vi: 'phòng khách rộng' },
        ],
        exampleZh: '客厅里有一张很大的沙发。',
        examplePinyin: 'Kètīng lǐ yǒu yì zhāng hěn dà de shāfā.',
        exampleVi: 'Trong phòng khách có một chiếc ghế sô-pha rất lớn.',
      },
      {
        hanzi: '厨房',
        pinyin: 'chúfáng',
        meaning: 'nhà bếp',
        pos: 'Danh từ',
        collocations: [
          { zh: '用厨房', pinyin: 'yòng chúfáng', vi: 'dùng nhà bếp' },
          { zh: '干净的厨房', pinyin: 'gānjìng de chúfáng', vi: 'nhà bếp sạch sẽ' },
        ],
        exampleZh: '妈妈正在厨房里做饭呢。',
        examplePinyin: 'Māma zhèngzài chúfáng lǐ zuòfàn ne.',
        exampleVi: 'Mẹ đang nấu cơm trong nhà bếp.',
      },
      {
        hanzi: '亮',
        pinyin: 'liàng',
        meaning: 'sáng',
        pos: 'Tính từ',
        collocations: [
          { zh: '又大又亮', pinyin: 'yòu dà yòu liàng', vi: 'vừa rộng vừa sáng' },
          { zh: '很亮', pinyin: 'hěn liàng', vi: 'rất sáng' },
        ],
        exampleZh: '这个房间又大又亮，我很满意。',
        examplePinyin: 'Zhège fángjiān yòu dà yòu liàng, wǒ hěn mǎnyì.',
        exampleVi: 'Phòng này vừa rộng vừa sáng, tôi rất hài lòng.',
      },
      {
        hanzi: '干净',
        pinyin: 'gānjìng',
        meaning: 'sạch sẽ',
        pos: 'Tính từ',
        collocations: [
          { zh: '非常干净', pinyin: 'fēicháng gānjìng', vi: 'rất sạch sẽ' },
          { zh: '打扫干净', pinyin: 'dǎsǎo gānjìng', vi: 'dọn sạch sẽ' },
        ],
        exampleZh: '厨房每天都要打扫干净。',
        examplePinyin: 'Chúfáng měitiān dōu yào dǎsǎo gānjìng.',
        exampleVi: 'Nhà bếp ngày nào cũng phải dọn sạch sẽ.',
      },
      {
        hanzi: '安静',
        pinyin: 'ānjìng',
        meaning: 'yên tĩnh',
        pos: 'Tính từ',
        collocations: [
          { zh: '很安静', pinyin: 'hěn ānjìng', vi: 'rất yên tĩnh' },
          { zh: '安静的地方', pinyin: 'ānjìng de dìfang', vi: 'nơi yên tĩnh' },
        ],
        exampleZh: '晚上这里非常安静，睡得很好。',
        examplePinyin: 'Wǎnshang zhèlǐ fēicháng ānjìng, shuì de hěn hǎo.',
        exampleVi: 'Buổi tối ở đây rất yên tĩnh, ngủ rất ngon.',
      },
      {
        hanzi: '房租',
        pinyin: 'fángzū',
        meaning: 'tiền thuê nhà',
        pos: 'Danh từ',
        collocations: [
          { zh: '交房租', pinyin: 'jiāo fángzū', vi: 'đóng tiền thuê nhà' },
          { zh: '房租贵', pinyin: 'fángzū guì', vi: 'tiền thuê đắt' },
        ],
        exampleZh: '每个月的房租是三千块。',
        examplePinyin: 'Měi ge yuè de fángzū shì sānqiān kuài.',
        exampleVi: 'Tiền thuê nhà mỗi tháng là ba nghìn tệ.',
      },
      {
        hanzi: '楼',
        pinyin: 'lóu',
        meaning: 'tầng, tòa nhà',
        pos: 'Danh từ',
        collocations: [
          { zh: '五楼', pinyin: 'wǔ lóu', vi: 'tầng năm' },
          { zh: '下楼', pinyin: 'xià lóu', vi: 'xuống tầng' },
        ],
        exampleZh: '我住在六楼，有电梯很方便。',
        examplePinyin: 'Wǒ zhù zài liù lóu, yǒu diàntī hěn fāngbiàn.',
        exampleVi: 'Tôi ở tầng sáu, có thang máy rất tiện.',
      },
      {
        hanzi: '电梯',
        pinyin: 'diàntī',
        meaning: 'thang máy',
        pos: 'Danh từ',
        collocations: [
          { zh: '坐电梯', pinyin: 'zuò diàntī', vi: 'đi thang máy' },
          { zh: '等电梯', pinyin: 'děng diàntī', vi: 'đợi thang máy' },
        ],
        exampleZh: '搬东西时坐电梯轻松多了。',
        examplePinyin: 'Bān dōngxi shí zuò diàntī qīngsōng duō le.',
        exampleVi: 'Lúc chuyển đồ đi thang máy nhẹ nhàng hơn nhiều.',
      },
      {
        hanzi: '阳台',
        pinyin: 'yángtái',
        meaning: 'ban công',
        pos: 'Danh từ',
        collocations: [
          { zh: '大阳台', pinyin: 'dà yángtái', vi: 'ban công rộng' },
          { zh: '在阳台上', pinyin: 'zài yángtái shang', vi: 'ở trên ban công' },
        ],
        exampleZh: '我喜欢在阳台上喝茶看书。',
        examplePinyin: 'Wǒ xǐhuan zài yángtái shang hē chá kànshū.',
        exampleVi: 'Tôi thích uống trà đọc sách ngoài ban công.',
      },
      {
        hanzi: '搬家',
        pinyin: 'bānjiā',
        meaning: 'chuyển nhà',
        pos: 'Động từ',
        collocations: [
          { zh: '准备搬家', pinyin: 'zhǔnbèi bānjiā', vi: 'chuẩn bị chuyển nhà' },
          { zh: '明天搬家', pinyin: 'míngtiān bānjiā', vi: 'ngày mai chuyển nhà' },
        ],
        exampleZh: '我们下个星期六就要搬家了。',
        examplePinyin: 'Wǒmen xià ge xīngqīliù jiù yào bānjiā le.',
        exampleVi: 'Thứ Bảy tuần sau chúng tôi sẽ chuyển nhà rồi.',
      },
    ],
    grammar: [
      {
        pattern: '又 + Tính từ 1 + 又 + Tính từ 2',
        title: 'Nêu đồng thời hai đặc điểm với 又…又…',
        explanation:
          'Dùng cấu trúc "又 A 又 B" để nhấn mạnh một người hoặc sự vật cùng lúc có cả hai đặc điểm giống nhau về sắc thái (cùng khen hoặc cùng chê).',
        examples: [
          {
            zh: '这个房间又大又亮。',
            pinyin: 'Zhège fángjiān yòu dà yòu liàng.',
            vi: 'Phòng này vừa rộng vừa sáng.',
          },
          {
            zh: '厨房又干净又舒服。',
            pinyin: 'Chúfáng yòu gānjìng yòu shūfu.',
            vi: 'Nhà bếp vừa sạch sẽ vừa dễ chịu.',
          },
          {
            zh: '老房子又小又吵。',
            pinyin: 'Lǎo fángzi yòu xiǎo yòu chǎo.',
            vi: 'Căn nhà cũ vừa nhỏ vừa ồn.',
          },
        ],
        commonMistake:
          'Không đặt phó từ "很" bên trong cấu trúc này (sai: 又很大又很亮). Hai tính từ phải cùng sắc thái (tránh nói: 又好又贵).',
      },
      {
        pattern: '在 + Địa điểm + 上 / 里',
        title: 'Xác định vị trí trong phòng hoặc trên ban công',
        explanation:
          'Không gian khép kín như phòng khách, nhà bếp thường dùng "里" (客厅里, 厨房里); còn ban công hoặc tầng lầu có thể dùng "阳台上", "五楼".',
        examples: [
          {
            zh: '他们在客厅里说话。',
            pinyin: 'Tāmen zài kètīng lǐ shuōhuà.',
            vi: 'Họ đang nói chuyện trong phòng khách.',
          },
          {
            zh: '阳台上种着很多花。',
            pinyin: 'Yángtái shang zhòngzhe hěn duō huā.',
            vi: 'Trên ban công trồng rất nhiều hoa.',
          },
        ],
        commonMistake:
          'Đừng quên phương vị từ "里" hoặc "上" sau danh từ địa điểm khi nói "ở trong/ở trên…".',
      },
      {
        pattern: 'Động từ + 得 + 怎么样 / Tính từ',
        title: 'Đánh giá không gian sống',
        explanation:
          'Có thể dùng "住得 + Tính từ" hoặc "打扫得 + 干净" để nhận xét chất lượng cuộc sống và việc dọn dẹp.',
        examples: [
          {
            zh: '他把房间打扫得很干净。',
            pinyin: 'Tā bǎ fángjiān dǎsǎo de hěn gānjìng.',
            vi: 'Anh ấy dọn phòng rất sạch sẽ.',
          },
          {
            zh: '这套房子住得挺舒服。',
            pinyin: 'Zhè tào fángzi zhù de tǐng shūfu.',
            vi: 'Căn nhà này ở khá thoải mái.',
          },
        ],
        commonMistake:
          'Tránh nói "打扫很干净" thiếu "得" khi đánh giá kết quả động tác.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Đi xem căn hộ mới',
        speaker: 'Lan',
        zh: '你看，这套房子怎么样？',
        pinyin: 'Nǐ kàn, zhè tào fángzi zěnmeyàng?',
        vi: 'Bạn xem, căn nhà này thế nào?',
      },
      {
        scene: 'Tình huống 1 · Đi xem căn hộ mới',
        speaker: 'Minh',
        zh: '客厅又大又亮，还有阳台！我很喜欢。',
        pinyin: 'Kètīng yòu dà yòu liàng, hái yǒu yángtái! Wǒ hěn xǐhuan.',
        vi: 'Phòng khách vừa rộng vừa sáng, lại có ban công nữa! Tôi rất thích.',
      },
      {
        scene: 'Tình huống 1 · Đi xem căn hộ mới',
        speaker: 'Lan',
        zh: '厨房也很干净，而且在八楼，有电梯。',
        pinyin: 'Chúfáng yě hěn gānjìng, érqiě zài bā lóu, yǒu diàntī.',
        vi: 'Nhà bếp cũng rất sạch sẽ, hơn nữa ở tầng tám có thang máy.',
      },
      {
        scene: 'Tình huống 1 · Đi xem căn hộ mới',
        speaker: 'Minh',
        zh: '晚上安静吗？每个月房租是多少？',
        pinyin: 'Wǎnshang ānjìng ma? Měi ge yuè fángzū shì duōshao?',
        vi: 'Buổi tối có yên tĩnh không? Tiền thuê nhà mỗi tháng bao nhiêu?',
      },
      {
        scene: 'Tình huống 2 · Quyết định thuê và chuyển nhà',
        speaker: 'Lan',
        zh: '房东说晚上非常安静，房租一个月两千八。',
        pinyin: 'Fángdōng shuō wǎnshang fēicháng ānjìng, fángzū yí ge yuè liǎngqiān bā.',
        vi: 'Chủ nhà bảo buổi tối rất yên tĩnh, tiền thuê một tháng hai nghìn tám.',
      },
      {
        scene: 'Tình huống 2 · Quyết định thuê và chuyển nhà',
        speaker: 'Minh',
        zh: '比我们现在租的那套便宜一点儿，也不错。',
        pinyin: 'Bǐ wǒmen xiànzài zū de nà tào piányi yìdiǎnr, yě búcuò.',
        vi: 'Rẻ hơn căn chúng ta đang thuê một chút, cũng ổn đấy.',
      },
      {
        scene: 'Tình huống 2 · Quyết định thuê và chuyển nhà',
        speaker: 'Lan',
        zh: '那我们就决定租这一套吧！',
        pinyin: 'Nà wǒmen jiù juédìng zū zhè yí tào ba!',
        vi: 'Vậy chúng ta quyết định thuê căn này nhé!',
      },
      {
        scene: 'Tình huống 2 · Quyết định thuê và chuyển nhà',
        speaker: 'Minh',
        zh: '好，下周末我们有时间，一起搬家吧。',
        pinyin: 'Hǎo, xià zhōumò wǒmen yǒu shíjiān, yìqǐ bānjiā ba.',
        vi: 'Được, cuối tuần sau chúng ta có thời gian, cùng chuyển nhà nhé.',
      },
    ],
    readingPassage: {
      title: '我的新房子',
      zh: '上个星期我搬家了，新租的房子在六楼。虽然楼不低，但是有电梯，每天上下很方便。客厅又大又亮，外面还有一个小阳台，我放了几盆花。厨房非常干净，晚上我也开始自己做饭。最重要的是这里特别安静，房租也不太贵，比以前住的地方舒服多了。',
      pinyin:
        'Shàng ge xīngqī wǒ bānjiā le, xīn zū de fángzi zài liù lóu. Suīrán lóu bù dī, dànshì yǒu diàntī, měitiān shàngxià hěn fāngbiàn. Kètīng yòu dà yòu liàng, wàimiàn hái yǒu yí ge xiǎo yángtái, wǒ fàng le jǐ pén huā. Chúfáng fēicháng gānjìng, wǎnshang wǒ yě kāishǐ zìjǐ zuòfàn. Zuì zhòngyào de shì zhèlǐ tèbié ānjìng, fángzū yě bú tài guì, bǐ yǐqián zhù de dìfang shūfu duō le.',
      vi: 'Tuần trước tôi đã chuyển nhà, căn nhà mới thuê ở tầng sáu. Tuy tầng không thấp nhưng có thang máy nên lên xuống hằng ngày rất tiện. Phòng khách vừa rộng vừa sáng, bên ngoài còn có một ban công nhỏ, tôi đặt mấy chậu hoa. Nhà bếp rất sạch sẽ, buổi tối tôi cũng bắt đầu tự nấu cơm. Quan trọng nhất là nơi đây cực kỳ yên tĩnh, tiền thuê cũng không đắt lắm, thoải mái hơn chỗ ở trước nhiều.',
      questions: [
        {
          question: 'Căn nhà mới thuê nằm ở tầng mấy?',
          options: ['Tầng 4', 'Tầng 5', 'Tầng 6', 'Tầng 8'],
          answerIndex: 2,
          explanation: 'Trong bài viết: "新租的房子在六楼".',
        },
        {
          question: 'Điều gì quan trọng nhất đối với nhân vật "tôi"?',
          options: [
            'Gần siêu thị',
            'Có phòng khách rộng',
            'Nơi đây cực kỳ yên tĩnh',
            'Có ban công lớn',
          ],
          answerIndex: 2,
          explanation: 'Bài đọc nói: "最重要的是这里特别安静".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['房子', '房间'],
        pinyins: ['fángzi', 'fángjiān'],
        difference:
          '"房子" là cả ngôi nhà hoặc một căn hộ (lượng từ: 套/间). "房间" là từng căn phòng bên trong ngôi nhà hoặc khách sạn (lượng từ: 间/个).',
        examples: [
          {
            zh: '这套房子有三个房间。',
            pinyin: 'Zhè tào fángzi yǒu sān ge fángjiān.',
            vi: 'Căn nhà này có ba phòng.',
          },
          {
            zh: '我的房间离客厅很近。',
            pinyin: 'Wǒ de fángjiān lí kètīng hěn jìn.',
            vi: 'Phòng của tôi cách phòng khách rất gần.',
          },
        ],
      },
      {
        words: ['安静', '干净'],
        pinyins: ['ānjìng', 'gānjìng'],
        difference:
          '"安静" (yên tĩnh) chỉ không gian ít tiếng ồn. "干净" (sạch sẽ) chỉ không gian gọn gàng, không bụi bẩn. Rất dễ đọc nhầm hai từ này vì đều có chữ 净!',
        examples: [
          {
            zh: '图书馆里非常安静。',
            pinyin: 'Túshūguǎn lǐ fēicháng ānjìng.',
            vi: 'Trong thư viện rất yên tĩnh.',
          },
          {
            zh: '这个厨房打扫得很干净。',
            pinyin: 'Zhège chúfáng dǎsǎo de hěn gānjìng.',
            vi: 'Nhà bếp này được dọn rất sạch sẽ.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Kinh nghiệm thuê nhà tại các thành phố lớn Trung Quốc',
      titleZh: '中国城市租房小贴士',
      content:
        'Ở Trung Quốc, khi thuê căn hộ người ta thường quan tâm tới hướng cửa sổ (nhà quay hướng Nam "朝南" đón nắng tốt và rất được ưa chuộng), khoảng cách tới ga tàu điện ngầm và cách đóng tiền thuê theo quý (thường là 押一付三: đặt cọc 1 tháng, đóng 3 tháng).',
      tips: [
        'Luôn kiểm tra thiết bị trong nhà bếp, điều hòa và thang máy trước khi ký hợp đồng.',
        'Xác nhận rõ tiền thuê nhà ("房租") đã bao gồm phí quản lý hay chưa.',
        'Nếu sống ở tầng cao, căn hộ có thang máy ("有电梯") sẽ giúp chuyển nhà nhẹ nhàng hơn rất nhiều.',
      ],
    },
    quiz: [
      {
        question: 'Câu nào dùng ĐÚNG cấu trúc "又…又…"?',
        options: [
          '这个房间又很大又很亮。',
          '这个房间又大又亮。',
          '这个房间又便宜又贵。',
          '厨房又干净又搬家。',
        ],
        answerIndex: 1,
        explanation: 'Không dùng "很" bên trong "又…又…" và hai tính từ phải cùng sắc thái.',
      },
      {
        question: 'Từ nào có nghĩa là "sạch sẽ"?',
        options: ['安静', '干净', '亮', '搬家'],
        answerIndex: 1,
        explanation: '"干净" là sạch sẽ; "安静" là yên tĩnh.',
      },
      {
        question: '"每个月交房租" có nghĩa là gì?',
        options: [
          'Mỗi tháng chuyển nhà',
          'Mỗi tháng đi thang máy',
          'Mỗi tháng đóng tiền thuê nhà',
          'Mỗi tháng dọn phòng khách',
        ],
        answerIndex: 2,
        explanation: '"房租" là tiền thuê nhà, "交房租" là đóng tiền thuê nhà.',
      },
      {
        question: 'Từ nào chỉ nơi để nấu ăn trong nhà?',
        options: ['客厅', '阳台', '厨房', '电梯'],
        answerIndex: 2,
        explanation: '"厨房" là nhà bếp.',
      },
      {
        question: 'Điền từ đúng: 这___房子有三个房间。',
        options: ['套', '张', '双', '瓶'],
        answerIndex: 0,
        explanation: 'Lượng từ chuẩn cho căn hộ, ngôi nhà là "套" (一套房子).',
      },
    ],
  },

  // ==================== BÀI 13 ====================
  {
    id: 'hsk2-u13',
    level: 2,
    unit: 13,
    chapter: 3,
    chapterTitle: 'Gia đình, Nhà ở & Sở thích',
    title: 'Bốn mùa & Khí hậu',
    titleZh: '北京的秋天非常舒服',
    titlePinyin: 'Běijīng de qiūtiān fēicháng shūfu',
    description:
      'Học tên bốn mùa trong năm, miêu tả thời tiết ấm áp, mát mẻ, khô hay ẩm, đọc dự báo thời tiết và nói về sự thay đổi nhiệt độ.',
    vocabulary: [
      {
        hanzi: '春天',
        pinyin: 'chūntiān',
        meaning: 'mùa xuân',
        pos: 'Danh từ',
        collocations: [
          { zh: '今年春天', pinyin: 'jīnnián chūntiān', vi: 'mùa xuân năm nay' },
          { zh: '春天的花', pinyin: 'chūntiān de huā', vi: 'hoa mùa xuân' },
        ],
        exampleZh: '春天到了，花都开了。',
        examplePinyin: 'Chūntiān dào le, huā dōu kāi le.',
        exampleVi: 'Mùa xuân đến rồi, hoa đều nở cả rồi.',
      },
      {
        hanzi: '夏天',
        pinyin: 'xiàtiān',
        meaning: 'mùa hè',
        pos: 'Danh từ',
        collocations: [
          { zh: '去夏天旅游', pinyin: 'qù xiàtiān lǚyóu', vi: 'du lịch mùa hè' },
          { zh: '炎热的夏天', pinyin: 'yánrè de xiàtiān', vi: 'mùa hè nóng bức' },
        ],
        exampleZh: '夏天非常热，我喜欢吃西瓜。',
        examplePinyin: 'Xiàtiān fēicháng rè, wǒ xǐhuan chī xīguā.',
        exampleVi: 'Mùa hè rất nóng, tôi thích ăn dưa hấu.',
      },
      {
        hanzi: '秋天',
        pinyin: 'qiūtiān',
        meaning: 'mùa thu',
        pos: 'Danh từ',
        collocations: [
          { zh: '北京的秋天', pinyin: 'Běijīng de qiūtiān', vi: 'mùa thu Bắc Kinh' },
          { zh: '秋天来了', pinyin: 'qiūtiān lái le', vi: 'mùa thu đến rồi' },
        ],
        exampleZh: '我觉得北京的秋天非常舒服。',
        examplePinyin: 'Wǒ juéde Běijīng de qiūtiān fēicháng shūfu.',
        exampleVi: 'Tôi thấy mùa thu Bắc Kinh vô cùng dễ chịu.',
      },
      {
        hanzi: '冬天',
        pinyin: 'dōngtiān',
        meaning: 'mùa đông',
        pos: 'Danh từ',
        collocations: [
          { zh: '冷冬天', pinyin: 'lěng dōngtiān', vi: 'mùa đông lạnh' },
          { zh: '过冬天', pinyin: 'guò dōngtiān', vi: 'trải qua mùa đông' },
        ],
        exampleZh: '冬天的时候北方常常下雪。',
        examplePinyin: 'Dōngtiān de shíhou běifāng chángcháng xià xuě.',
        exampleVi: 'Vào mùa đông miền Bắc thường có tuyết rơi.',
      },
      {
        hanzi: '季节',
        pinyin: 'jìjié',
        meaning: 'mùa',
        pos: 'Danh từ',
        collocations: [
          { zh: '四个季节', pinyin: 'sì ge jìjié', vi: 'bốn mùa' },
          { zh: '最喜欢的季节', pinyin: 'zuì xǐhuan de jìjié', vi: 'mùa thích nhất' },
        ],
        exampleZh: '你最喜欢哪个季节？',
        examplePinyin: 'Nǐ zuì xǐhuan nǎge jìjié?',
        exampleVi: 'Bạn thích nhất mùa nào?',
      },
      {
        hanzi: '暖和',
        pinyin: 'nuǎnhuo',
        meaning: 'ấm áp',
        pos: 'Tính từ',
        collocations: [
          { zh: '很暖和', pinyin: 'hěn nuǎnhuo', vi: 'rất ấm áp' },
          { zh: '暖和一点儿', pinyin: 'nuǎnhuo yìdiǎnr', vi: 'ấm hơn một chút' },
        ],
        exampleZh: '春天天气很暖和，不冷也不热。',
        examplePinyin: 'Chūntiān tiānqì hěn nuǎnhuo, bù lěng yě bú rè.',
        exampleVi: 'Mùa xuân thời tiết rất ấm áp, không lạnh cũng không nóng.',
      },
      {
        hanzi: '凉快',
        pinyin: 'liángkuai',
        meaning: 'mát mẻ',
        pos: 'Tính từ',
        collocations: [
          { zh: '非常凉快', pinyin: 'fēicháng liángkuai', vi: 'rất mát mẻ' },
          { zh: '晚上凉快', pinyin: 'wǎnshang liángkuai', vi: 'buổi tối mát mẻ' },
        ],
        exampleZh: '秋天风吹过来非常凉快。',
        examplePinyin: 'Qiūtiān fēng chuī guòlái fēicháng liángkuai.',
        exampleVi: 'Mùa thu gió thổi qua rất mát mẻ.',
      },
      {
        hanzi: '干',
        pinyin: 'gān',
        meaning: 'khô',
        pos: 'Tính từ',
        collocations: [
          { zh: '空气干', pinyin: 'kōngqì gān', vi: 'không khí khô' },
          { zh: '衣服干了', pinyin: 'yīfu gān le', vi: 'quần áo khô rồi' },
        ],
        exampleZh: '北方冬天空气有点儿干。',
        examplePinyin: 'Běifāng dōngtiān kōngqì yǒudiǎnr gān.',
        exampleVi: 'Không khí mùa đông miền Bắc hơi khô.',
      },
      {
        hanzi: '湿',
        pinyin: 'shī',
        meaning: 'ẩm, ướt',
        pos: 'Tính từ',
        collocations: [
          { zh: '很湿', pinyin: 'hěn shī', vi: 'rất ẩm/ướt' },
          { zh: '头发湿了', pinyin: 'tóufa shī le', vi: 'tóc ướt rồi' },
        ],
        exampleZh: '下雨以后地上非常湿。',
        examplePinyin: 'Xià yǔ yǐhòu dìshang fēicháng shī.',
        exampleVi: 'Sau khi mưa mặt đất rất ướt.',
      },
      {
        hanzi: '温度',
        pinyin: 'wēndù',
        meaning: 'nhiệt độ',
        pos: 'Danh từ',
        collocations: [
          { zh: '温度高', pinyin: 'wēndù gāo', vi: 'nhiệt độ cao' },
          { zh: '温度下降', pinyin: 'wēndù xiàjiàng', vi: 'nhiệt độ giảm' },
        ],
        exampleZh: '今天的温度大概二十二度。',
        examplePinyin: 'Jīntiān de wēndù dàgài èrshí’èr dù.',
        exampleVi: 'Nhiệt độ hôm nay khoảng hai mươi hai độ.',
      },
      {
        hanzi: '变',
        pinyin: 'biàn',
        meaning: 'thay đổi',
        pos: 'Động từ',
        collocations: [
          { zh: '变冷', pinyin: 'biàn lěng', vi: 'trở nên lạnh' },
          { zh: '变暖和', pinyin: 'biàn nuǎnhuo', vi: 'trở nên ấm hơn' },
        ],
        exampleZh: '天气慢慢变凉快了。',
        examplePinyin: 'Tiānqì mànmàn biàn liángkuai le.',
        exampleVi: 'Thời tiết dần dần trở nên mát mẻ hơn rồi.',
      },
      {
        hanzi: '天气预报',
        pinyin: 'tiānqì yùbào',
        meaning: 'dự báo thời tiết',
        pos: 'Danh từ',
        collocations: [
          { zh: '看天气预报', pinyin: 'kàn tiānqì yùbào', vi: 'xem dự báo thời tiết' },
          { zh: '天气预报说', pinyin: 'tiānqì yùbào shuō', vi: 'dự báo thời tiết nói' },
        ],
        exampleZh: '天气预报说明天有小雨。',
        examplePinyin: 'Tiānqì yùbào shuō míngtiān yǒu xiǎoyǔ.',
        exampleVi: 'Dự báo thời tiết nói ngày mai có mưa nhỏ.',
      },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 越来越 + Tính từ / Động từ',
        title: 'Diễn tả mức độ tăng dần theo thời gian',
        explanation:
          'Dùng "越来越" để nói sự thay đổi liên tục của khí hậu, nhiệt độ hoặc trạng thái (càng ngày càng…).',
        examples: [
          {
            zh: '天气越来越暖和了。',
            pinyin: 'Tiānqì yuèláiyuè nuǎnhuo le.',
            vi: 'Thời tiết càng ngày càng ấm áp rồi.',
          },
          {
            zh: '冬天的温度越来越低。',
            pinyin: 'Dōngtiān de wēndù yuèláiyuè dī.',
            vi: 'Nhiệt độ mùa đông càng ngày càng thấp.',
          },
        ],
        commonMistake:
          'Không đặt phó từ "很" hay "非常" sau "越来越" (sai: 越来越很冷).',
      },
      {
        pattern: 'A + 变 + Tính từ + 了',
        title: 'Nói sự chuyển biến trạng thái với 变',
        explanation:
          'Dùng động từ "变" trước tính từ và kết thúc bằng "了" để chỉ sự thay đổi từ trạng thái cũ sang mới (变冷了 = trở lạnh rồi, 变干了 = khô rồi).',
        examples: [
          {
            zh: '风吹了一天，衣服变干了。',
            pinyin: 'Fēng chuī le yì tiān, yīfu biàn gān le.',
            vi: 'Gió thổi cả ngày, quần áo khô rồi.',
          },
          {
            zh: '九月以后天气慢慢变凉快了。',
            pinyin: 'Jiǔyuè yǐhòu tiānqì mànmàn biàn liángkuai le.',
            vi: 'Sau tháng chín thời tiết dần mát mẻ hơn rồi.',
          },
        ],
        commonMistake:
          'Không dùng "变化冷了" thay cho "变冷了"; trước tính từ chỉ trạng thái ngắn dùng "变".',
      },
      {
        pattern: '最 + Tính từ / Động từ tâm lý',
        title: 'Cấu trúc so sánh nhất với 最',
        explanation:
          'Đặt phó từ "最" trước tính từ hoặc động từ như 喜欢, 害怕 để diễn đạt mức cao nhất (nhất).',
        examples: [
          {
            zh: '一年四个季节，我最喜欢秋天。',
            pinyin: 'Yì nián sì ge jìjié, wǒ zuì xǐhuan qiūtiān.',
            vi: 'Một năm bốn mùa, tôi thích mùa thu nhất.',
          },
          {
            zh: '夏天是温度最高的季节。',
            pinyin: 'Xiàtiān shì wēndù zuì gāo de jìjié.',
            vi: 'Mùa hè là mùa có nhiệt độ cao nhất.',
          },
        ],
        commonMistake:
          'Không đặt "最" sau tính từ theo kiểu tiếng Việt (sai: 喜欢最秋天).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · So sánh bốn mùa ở Bắc Kinh',
        speaker: 'Tùng',
        zh: '一年有四个季节，你最喜欢哪个？',
        pinyin: 'Yì nián yǒu sì ge jìjié, nǐ zuì xǐhuan nǎge?',
        vi: 'Một năm có bốn mùa, bạn thích mùa nào nhất?',
      },
      {
        scene: 'Tình huống 1 · So sánh bốn mùa ở Bắc Kinh',
        speaker: 'Thu',
        zh: '我最喜欢秋天，北京的秋天非常舒服。',
        pinyin: 'Wǒ zuì xǐhuan qiūtiān, Běijīng de qiūtiān fēicháng shūfu.',
        vi: 'Tôi thích mùa thu nhất, mùa thu Bắc Kinh vô cùng dễ chịu.',
      },
      {
        scene: 'Tình huống 1 · So sánh bốn mùa ở Bắc Kinh',
        speaker: 'Tùng',
        zh: '对啊，夏天太热了，冬天空气又有点儿干。',
        pinyin: 'Duì a, xiàtiān tài rè le, dōngtiān kōngqì yòu yǒudiǎnr gān.',
        vi: 'Đúng vậy, mùa hè nóng quá, còn mùa đông không khí hơi khô.',
      },
      {
        scene: 'Tình huống 1 · So sánh bốn mùa ở Bắc Kinh',
        speaker: 'Thu',
        zh: '春天也很不错，天气慢慢变暖和，花都开了。',
        pinyin: 'Chūntiān yě hěn búcuò, tiānqì mànmàn biàn nuǎnhuo, huā dōu kāi le.',
        vi: 'Mùa xuân cũng rất ổn, trời dần ấm áp hơn, hoa đều nở cả rồi.',
      },
      {
        scene: 'Tình huống 2 · Xem dự báo thời tiết ngày mai',
        speaker: 'Tùng',
        zh: '你看了明天的天气预报吗？',
        pinyin: 'Nǐ kàn le míngtiān de tiānqì yùbào ma?',
        vi: 'Bạn xem dự báo thời tiết ngày mai chưa?',
      },
      {
        scene: 'Tình huống 2 · Xem dự báo thời tiết ngày mai',
        speaker: 'Thu',
        zh: '看了，明天温度只有十六度，比今天低。',
        pinyin: 'Kàn le, míngtiān wēndù zhǐyǒu shíliù dù, bǐ jīntiān dī.',
        vi: 'Xem rồi, nhiệt độ ngày mai chỉ có mười sáu độ, thấp hơn hôm nay.',
      },
      {
        scene: 'Tình huống 2 · Xem dự báo thời tiết ngày mai',
        speaker: 'Tùng',
        zh: '那会下雨吗？地面湿的时候走路不太方便。',
        pinyin: 'Nà huì xià yǔ ma? Dìmiàn shī de shíhou zǒulù bú tài fāngbiàn.',
        vi: 'Vậy có mưa không? Lúc mặt đất ướt đi bộ không tiện lắm.',
      },
      {
        scene: 'Tình huống 2 · Xem dự báo thời tiết ngày mai',
        speaker: 'Thu',
        zh: '天气预报说不会下雨，很凉快，我们多穿一件衣服吧！',
        pinyin: 'Tiānqì yùbào shuō bú huì xià yǔ, hěn liángkuai, wǒmen duō chuān yí jiàn yīfu ba!',
        vi: 'Dự báo thời tiết bảo không mưa, rất mát mẻ, chúng ta mặc thêm một chiếc áo nhé!',
      },
    ],
    readingPassage: {
      title: '我最喜欢的季节',
      zh: '我的家乡有春天、夏天、秋天和冬天四个季节。春天天气暖和，但是有时候地面有点儿湿。夏天温度最高，常常让人觉得太热。冬天又冷又干，需要多喝热水。我最喜欢秋天，因为风很凉快，天也很蓝。看天气预报说下周温度还会变低，大家出门记得多穿衣服。',
      pinyin:
        'Wǒ de jiāxiāng yǒu chūntiān, xiàtiān, qiūtiān hé dōngtiān sì ge jìjié. Chūntiān tiānqì nuǎnhuo, dànshì yǒushíhou dìmiàn yǒudiǎnr shī. Xiàtiān wēndù zuì gāo, chángcháng ràng rén juéde tài rè. Dōngtiān yòu lěng yòu gān, xūyào duō hē rè shuǐ. Wǒ zuì xǐhuan qiūtiān, yīnwèi fēng hěn liángkuai, tiān yě hěn lán. Kàn tiānqì yùbào shuō xià zhōu wēndù hái huì biàn dī, dàjiā chūmén jìde duō chuān yīfu.',
      vi: 'Quê hương tôi có bốn mùa xuân, hạ, thu và đông. Mùa xuân thời tiết ấm áp, nhưng thỉnh thoảng mặt đất hơi ẩm. Mùa hè nhiệt độ cao nhất, thường khiến người ta thấy nóng quá. Mùa đông vừa lạnh vừa khô, cần uống nhiều nước nóng. Tôi thích mùa thu nhất vì gió rất mát mẻ, trời cũng rất xanh. Xem dự báo thời tiết nói tuần sau nhiệt độ còn giảm xuống, mọi người ra ngoài nhớ mặc thêm áo.',
      questions: [
        {
          question: 'Mùa đông ở quê nhân vật "tôi" như thế nào?',
          options: ['Ấm áp và ẩm', 'Vừa lạnh vừa khô', 'Mát mẻ và có hoa', 'Nóng và có mưa'],
          answerIndex: 1,
          explanation: 'Trong bài viết: "冬天又冷又干".',
        },
        {
          question: 'Tại sao nhân vật "tôi" thích mùa thu nhất?',
          options: [
            'Vì nhiệt độ cao nhất',
            'Vì được uống nước nóng',
            'Vì gió mát mẻ và trời xanh',
            'Vì có tuyết rơi',
          ],
          answerIndex: 2,
          explanation: 'Bài đọc nói: "因为风很凉快，天也很蓝".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['暖和', '热'],
        pinyins: ['nuǎnhuo', 'rè'],
        difference:
          '"暖和" là ấm áp dễ chịu (thường dùng cho mùa xuân, áo ấm, phòng kín mùa đông). "热" là nóng (có thể nóng khó chịu vào mùa hè).',
        examples: [
          {
            zh: '春天的太阳照着很暖和。',
            pinyin: 'Chūntiān de tàiyáng zhàozhe hěn nuǎnhuo.',
            vi: 'Nắng mùa xuân chiếu vào rất ấm áp.',
          },
          {
            zh: '今天温度三十八度，太热了。',
            pinyin: 'Jīntiān wēndù sānshíbā dù, tài rè le.',
            vi: 'Hôm nay ba mươi tám độ, nóng quá.',
          },
        ],
      },
      {
        words: ['凉快', '冷'],
        pinyins: ['liángkuai', 'lěng'],
        difference:
          '"凉快" là mát mẻ dễ chịu (thường dùng cho mùa thu hoặc buổi tối mùa hè). "冷" là lạnh, gây cảm giác rét buốt khi nhiệt độ xuống thấp.',
        examples: [
          {
            zh: '晚上公园里很凉快。',
            pinyin: 'Wǎnshang gōngyuán lǐ hěn liángkuai.',
            vi: 'Buổi tối trong công viên rất mát mẻ.',
          },
          {
            zh: '冬天外面很冷，多穿衣服。',
            pinyin: 'Dōngtiān wàimiàn hěn lěng, duō chuān yīfu.',
            vi: 'Mùa đông bên ngoài rất lạnh, mặc thêm áo đi.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Khác biệt khí hậu Bắc – Nam Trung Quốc',
      titleZh: '中国南北方的气候差别',
      content:
        'Trung Quốc rất rộng lớn nên khí hậu giữa hai miền rõ rệt. Miền Bắc có bốn mùa phân minh, mùa thu mát đẹp và mùa đông rất lạnh khô nhưng trong nhà có hệ thống sưởi trung tâm. Miền Nam ẩm hơn, mùa đông ít tuyết nhưng cảm giác lạnh ẩm.',
      tips: [
        'Mùa thu (tháng 9–11) là thời điểm lý tưởng nhất để du lịch Bắc Kinh hay Tây An.',
        'Khi xem dự báo thời tiết bằng tiếng Trung, chữ "℃" đọc là "度" (ví dụ: 20℃ = 二十度).',
        'Đi du lịch mùa đông miền Bắc nhớ mang kem dưỡng ẩm vì không khí rất khô ("干").',
      ],
    },
    quiz: [
      {
        question: 'Tính từ nào mô tả thời tiết mùa thu dễ chịu, mát mẻ?',
        options: ['热', '冷', '凉快', '湿'],
        answerIndex: 2,
        explanation: '"凉快" là mát mẻ, dễ chịu.',
      },
      {
        question: 'Câu nào sau đây ĐÚNG ngữ pháp?',
        options: [
          '天气越来越很暖和了。',
          '天气越来越暖和了。',
          '天气最越来越冷。',
          '今天温度很变低。',
        ],
        answerIndex: 1,
        explanation: 'Không thêm "很" sau "越来越".',
      },
      {
        question: '"天气预报说明天下雨" nghĩa là gì?',
        options: [
          'Hôm qua trời mưa to',
          'Dự báo thời tiết nói ngày mai mưa',
          'Tôi hy vọng ngày mai không mưa',
          'Nhiệt độ ngày mai rất cao',
        ],
        answerIndex: 1,
        explanation: '"天气预报" là dự báo thời tiết.',
      },
      {
        question: 'Cặp từ trái nghĩa chính xác là:',
        options: ['干 – 湿', '暖和 – 凉', '春天 – 秋天', '变 – 温度'],
        answerIndex: 0,
        explanation: '"干" (khô) trái nghĩa với "湿" (ẩm, ướt).',
      },
      {
        question: 'Cách đọc "22℃" trong tiếng Trung là:',
        options: ['二十二米', '二十二度', '二十二公斤', '二十二元'],
        answerIndex: 1,
        explanation: 'Đơn vị nhiệt độ dùng chữ "度".',
      },
    ],
  },

  // ==================== BÀI 14 ====================
  {
    id: 'hsk2-u14',
    level: 2,
    unit: 14,
    chapter: 3,
    chapterTitle: 'Gia đình, Nhà ở & Sở thích',
    title: 'Thể thao & Thi đấu',
    titleZh: '我们下午一起去踢足球',
    titlePinyin: 'Wǒmen xiàwǔ yìqǐ qù tī zúqiú',
    description:
      'Trao đổi về các trận thi đấu thể thao, cầu thủ, huấn luyện viên, thắng thua, ghi điểm, cổ vũ đồng đội và rèn luyện sức khỏe trên sân tập.',
    vocabulary: [
      {
        hanzi: '比赛',
        pinyin: 'bǐsài',
        meaning: 'trận đấu, thi đấu',
        pos: 'Danh từ',
        collocations: [
          { zh: '看比赛', pinyin: 'kàn bǐsài', vi: 'xem trận đấu' },
          { zh: '足球比赛', pinyin: 'zúqiú bǐsài', vi: 'trận đấu bóng đá' },
        ],
        exampleZh: '星期六下午有一场足球比赛。',
        examplePinyin: 'Xīngqīliù xiàwǔ yǒu yì chǎng zúqiú bǐsài.',
        exampleVi: 'Chiều thứ Bảy có một trận đấu bóng đá.',
      },
      {
        hanzi: '操场',
        pinyin: 'cāochǎng',
        meaning: 'sân tập, sân vận động trường',
        pos: 'Danh từ',
        collocations: [
          { zh: '在操场上', pinyin: 'zài cāochǎng shang', vi: 'trên sân tập' },
          { zh: '去操场', pinyin: 'qù cāochǎng', vi: 'ra sân tập' },
        ],
        exampleZh: '同学们正在操场上跑步。',
        examplePinyin: 'Tóngxuémen zhèngzài cāochǎng shang pǎobù.',
        exampleVi: 'Các bạn học đang chạy bộ trên sân tập.',
      },
      {
        hanzi: '赢',
        pinyin: 'yíng',
        meaning: 'thắng',
        pos: 'Động từ',
        collocations: [
          { zh: '赢了比赛', pinyin: 'yíng le bǐsài', vi: 'thắng trận đấu' },
          { zh: '一定会赢', pinyin: 'yídìng huì yíng', vi: 'nhất định sẽ thắng' },
        ],
        exampleZh: '我们班昨天赢了比赛！',
        examplePinyin: 'Wǒmen bān zuótiān yíng le bǐsài!',
        exampleVi: 'Lớp chúng tôi hôm qua đã thắng trận đấu rồi!',
      },
      {
        hanzi: '输',
        pinyin: 'shū',
        meaning: 'thua',
        pos: 'Động từ',
        collocations: [
          { zh: '输了', pinyin: 'shū le', vi: 'thua rồi' },
          { zh: '别怕输', pinyin: 'bié pà shū', vi: 'đừng sợ thua' },
        ],
        exampleZh: '虽然输了，但是大家都尽力了。',
        examplePinyin: 'Suīrán shū le, dànshì dàjiā dōu jìnlì le.',
        exampleVi: 'Tuy thua rồi nhưng ai cũng đã cố gắng hết sức.',
      },
      {
        hanzi: '队员',
        pinyin: 'duìyuán',
        meaning: 'thành viên đội, cầu thủ',
        pos: 'Danh từ',
        collocations: [
          { zh: '优秀队员', pinyin: 'yōuxiù duìyuán', vi: 'cầu thủ xuất sắc' },
          { zh: '所有队员', pinyin: 'suǒyǒu duìyuán', vi: 'tất cả thành viên đội' },
        ],
        exampleZh: '每个队员都跑得非常快。',
        examplePinyin: 'Měi ge duìyuán dōu pǎo de fēicháng kuài.',
        exampleVi: 'Cầu thủ nào cũng chạy rất nhanh.',
      },
      {
        hanzi: '教练',
        pinyin: 'jiàoliàn',
        meaning: 'huấn luyện viên',
        pos: 'Danh từ',
        collocations: [
          { zh: '足球教练', pinyin: 'zúqiú jiàoliàn', vi: 'huấn luyện viên bóng đá' },
          { zh: '听教练的话', pinyin: 'tīng jiàoliàn de huà', vi: 'nghe lời huấn luyện viên' },
        ],
        exampleZh: '教练每天下午教我们踢球。',
        examplePinyin: 'Jiàoliàn měitiān xiàwǔ jiāo wǒmen tīqiú.',
        exampleVi: 'Huấn luyện viên dạy chúng tôi đá bóng mỗi buổi chiều.',
      },
      {
        hanzi: '乒乓球',
        pinyin: 'pīngpāngqiú',
        meaning: 'bóng bàn',
        pos: 'Danh từ',
        collocations: [
          { zh: '打乒乓球', pinyin: 'dǎ pīngpāngqiú', vi: 'chơi bóng bàn' },
          { zh: '乒乓球拍', pinyin: 'pīngpāngqiúpāi', vi: 'vợt bóng bàn' },
        ],
        exampleZh: '爸爸非常喜欢打乒乓球。',
        examplePinyin: 'Bàba fēicháng xǐhuan dǎ pīngpāngqiú.',
        exampleVi: 'Bố rất thích chơi bóng bàn.',
      },
      {
        hanzi: '羽毛球',
        pinyin: 'yǔmáoqiú',
        meaning: 'cầu lông',
        pos: 'Danh từ',
        collocations: [
          { zh: '打羽毛球', pinyin: 'dǎ yǔmáoqiú', vi: 'đánh cầu lông' },
          { zh: '羽毛球比赛', pinyin: 'yǔmáoqiú bǐsài', vi: 'giải cầu lông' },
        ],
        exampleZh: '我们周末经常一起打羽毛球。',
        examplePinyin: 'Wǒmen zhōumò jīngcháng yìqǐ dǎ yǔmáoqiú.',
        exampleVi: 'Cuối tuần chúng tôi thường cùng nhau đánh cầu lông.',
      },
      {
        hanzi: '加油',
        pinyin: 'jiāyóu',
        meaning: 'cố lên',
        pos: 'Động từ',
        collocations: [
          { zh: '大家加油', pinyin: 'dàjiā jiāyóu', vi: 'mọi người cố lên' },
          { zh: '喊加油', pinyin: 'hǎn jiāyóu', vi: 'hô cổ vũ cố lên' },
        ],
        exampleZh: '我们在旁边为他们加油！',
        examplePinyin: 'Wǒmen zài pángbiān wèi tāmen jiāyóu!',
        exampleVi: 'Chúng tôi đứng bên cạnh cổ vũ cho họ!',
      },
      {
        hanzi: '锻炼',
        pinyin: 'duànliàn',
        meaning: 'rèn luyện',
        pos: 'Động từ',
        collocations: [
          { zh: '锻炼身体', pinyin: 'duànliàn shēntǐ', vi: 'rèn luyện sức khỏe' },
          { zh: '每天锻炼', pinyin: 'měitiān duànliàn', vi: 'tập luyện mỗi ngày' },
        ],
        exampleZh: '坚持锻炼身体会越来越好。',
        examplePinyin: 'Jiānchí duànliàn shēntǐ huì yuèláiyuè hǎo.',
        exampleVi: 'Kiên trì rèn luyện thì sức khỏe sẽ ngày càng tốt.',
      },
      {
        hanzi: '参加',
        pinyin: 'cānjiā',
        meaning: 'tham gia',
        pos: 'Động từ',
        collocations: [
          { zh: '参加比赛', pinyin: 'cānjiā bǐsài', vi: 'tham gia thi đấu' },
          { zh: '参加活动', pinyin: 'cānjiā huódòng', vi: 'tham gia hoạt động' },
        ],
        exampleZh: '你想参加学校的羽毛球比赛吗？',
        examplePinyin: 'Nǐ xiǎng cānjiā xuéxiào de yǔmáoqiú bǐsài ma?',
        exampleVi: 'Bạn có muốn tham gia giải cầu lông của trường không?',
      },
      {
        hanzi: '得分',
        pinyin: 'défēn',
        meaning: 'ghi điểm',
        pos: 'Động từ',
        collocations: [
          { zh: '先得分', pinyin: 'xiān défēn', vi: 'ghi điểm trước' },
          { zh: '连续得分', pinyin: 'liánxù défēn', vi: 'ghi điểm liên tục' },
        ],
        exampleZh: '我们的队员刚刚又得分了！',
        examplePinyin: 'Wǒmen de duìyuán gānggāng yòu défēn le!',
        exampleVi: 'Cầu thủ đội chúng tôi vừa mới ghi thêm điểm rồi!',
      },
    ],
    grammar: [
      {
        pattern: '正在 + Động từ (+ 呢)',
        title: 'Hành động đang diễn ra với 正在',
        explanation:
          'Dùng "正在" trước động từ (và có thể thêm "呢" ở cuối câu) để miêu tả hành động đang diễn ra ngay tại thời điểm nói.',
        examples: [
          {
            zh: '队员们正在操场上比赛呢。',
            pinyin: 'Duìyuánmen zhèngzài cāochǎng shang bǐsài ne.',
            vi: 'Các cầu thủ đang thi đấu trên sân tập đấy.',
          },
          {
            zh: '教练正在教新同学打羽毛球。',
            pinyin: 'Jiàoliàn zhèngzài jiāo xīn tóngxué dǎ yǔmáoqiú.',
            vi: 'Huấn luyện viên đang dạy bạn mới đánh cầu lông.',
          },
        ],
        commonMistake:
          'Không dùng "了" cùng câu đang diễn ra (sai: 正在踢足球了).',
      },
      {
        pattern: 'A + 比 + B + 赢 / 得分 + 多',
        title: 'Nói kết quả so sánh trong thi đấu',
        explanation:
          'Trong thể thao, có thể dùng tỉ số (三比二 = 3–2) hoặc "得的分比……多" để so sánh số điểm giữa hai đội.',
        examples: [
          {
            zh: '比赛结果是三比二，我们赢了。',
            pinyin: 'Bǐsài jiéguǒ shì sān bǐ èr, wǒmen yíng le.',
            vi: 'Kết quả trận đấu là ba hai, chúng tôi thắng rồi.',
          },
          {
            zh: '红队比蓝队多得了一分。',
            pinyin: 'Hóngduì bǐ lánduì duō dé le yì fēn.',
            vi: 'Đội đỏ ghi nhiều hơn đội xanh một điểm.',
          },
        ],
        commonMistake:
          'Tỉ số "3–2" luôn đọc là "三比二", không đọc "三二" khi nói về kết quả thi đấu.',
      },
      {
        pattern: '为 + Người + 加油',
        title: 'Nói hành động cổ vũ cho ai với 为',
        explanation:
          'Dùng giới từ "为" trước đối tượng để diễn đạt làm việc gì đó vì, cho ai đó.',
        examples: [
          {
            zh: '我们一起为队员们加油吧！',
            pinyin: 'Wǒmen yìqǐ wèi duìyuánmen jiāyóu ba!',
            vi: 'Chúng ta cùng cổ vũ cho các cầu thủ nhé!',
          },
          {
            zh: '谢谢大家为我加油。',
            pinyin: 'Xièxie dàjiā wèi wǒ jiāyóu.',
            vi: 'Cảm ơn mọi người đã cổ vũ cho tôi.',
          },
        ],
        commonMistake:
          'Cụm "为 + người" phải đứng TRƯỚC động từ "加油" (sai: 加油为他们).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Rủ bạn đi xem trận bóng đá',
        speaker: 'Phong',
        zh: '今天下午操场上有足球比赛，你去看吗？',
        pinyin: 'Jīntiān xiàwǔ cāochǎng shang yǒu zúqiú bǐsài, nǐ qù kàn ma?',
        vi: 'Chiều nay trên sân có trận bóng đá, bạn có đi xem không?',
      },
      {
        scene: 'Tình huống 1 · Rủ bạn đi xem trận bóng đá',
        speaker: 'Đức',
        zh: '去啊！我的朋友也是队员，我要去为他加油。',
        pinyin: 'Qù a! Wǒ de péngyou yě shì duìyuán, wǒ yào qù wèi tā jiāyóu.',
        vi: 'Đi chứ! Bạn tôi cũng là cầu thủ, tôi muốn đến cổ vũ cho cậu ấy.',
      },
      {
        scene: 'Tình huống 1 · Rủ bạn đi xem trận bóng đá',
        speaker: 'Phong',
        zh: '教练说他们最近练习很努力，今天一定会赢。',
        pinyin: 'Jiàoliàn shuō tāmen zuìjìn liànxí hěn nǔlì, jīntiān yídìng huì yíng.',
        vi: 'Huấn luyện viên bảo dạo này họ tập rất chăm chỉ, hôm nay nhất định sẽ thắng.',
      },
      {
        scene: 'Tình huống 1 · Rủ bạn đi xem trận bóng đá',
        speaker: 'Đức',
        zh: '就算输了也没关系，大家开心最重要！',
        pinyin: 'Jiùsuàn shū le yě méi guānxi, dàjiā kāixīn zuì zhòngyào!',
        vi: 'Cho dù thua cũng không sao, mọi người vui là quan trọng nhất!',
      },
      {
        scene: 'Tình huống 2 · Bàn về các môn thể thao khác',
        speaker: 'Phong',
        zh: '除了足球，你平时怎么锻炼身体？',
        pinyin: 'Chúle zúqiú, nǐ píngshí zěnme duànliàn shēntǐ?',
        vi: 'Ngoài bóng đá ra, bình thường bạn rèn luyện sức khỏe thế nào?',
      },
      {
        scene: 'Tình huống 2 · Bàn về các môn thể thao khác',
        speaker: 'Đức',
        zh: '我经常和爸爸打乒乓球，有时也打羽毛球。',
        pinyin: 'Wǒ jīngcháng hé bàba dǎ pīngpāngqiú, yǒushí yě dǎ yǔmáoqiú.',
        vi: 'Tôi hay chơi bóng bàn với bố, thỉnh thoảng cũng đánh cầu lông.',
      },
      {
        scene: 'Tình huống 2 · Bàn về các môn thể thao khác',
        speaker: 'Phong',
        zh: '太好了！下个月学校有羽毛球比赛，你参加吗？',
        pinyin: 'Tài hǎo le! Xià ge yuè xuéxiào yǒu yǔmáoqiú bǐsài, nǐ cānjiā ma?',
        vi: 'Tuyệt quá! Tháng sau trường có giải cầu lông, bạn tham gia không?',
      },
      {
        scene: 'Tình huống 2 · Bàn về các môn thể thao khác',
        speaker: 'Đức',
        zh: '我想参加！我们刚刚看的那场我们队又得分了，快看！',
        pinyin: 'Wǒ xiǎng cānjiā! Wǒmen gānggāng kàn de nà chǎng wǒmen duì yòu défēn le, kuài kàn!',
        vi: 'Tôi muốn tham gia! Trận vừa nãy đội mình lại ghi điểm nữa rồi kìa, mau nhìn đi!',
      },
    ],
    readingPassage: {
      title: '精彩的足球比赛',
      zh: '今天下午学校操场上有一场足球比赛。我班的队员们每天都在教练的帮助下努力锻炼，大家都想参加这场比赛。比赛开始以后，双方跑得非常快，我们在旁边大声喊“加油”。最后我们班连续得分，以三比二赢了。虽然对手输了，但是大家都非常开心，觉得运动真快乐。',
      pinyin:
        'Jīntiān xiàwǔ xuéxiào cāochǎng shang yǒu yì chǎng zúqiú bǐsài. Wǒ bān de duìyuánmen měitiān dōu zài jiàoliàn de bāngzhù xià nǔlì duànliàn, dàjiā dōu xiǎng cānjiā zhè chǎng bǐsài. Bǐsài kāishǐ yǐhòu, shuāngfāng pǎo de fēicháng kuài, wǒmen zài pángbiān dàshēng hǎn “jiāyóu”. Zuìhòu wǒmen bān liánxù défēn, yǐ sān bǐ èr yíng le. Suīrán duìshǒu shū le, dànshì dàjiā dōu fēicháng kāixīn, juéde yùndòng zhēn kuàilè.',
      vi: 'Chiều nay trên sân trường có một trận đấu bóng đá. Các cầu thủ lớp tôi ngày nào cũng nỗ lực tập luyện dưới sự giúp đỡ của huấn luyện viên, ai cũng muốn tham gia trận đấu này. Sau khi trận đấu bắt đầu, hai bên chạy rất nhanh, chúng tôi đứng bên cạnh hô lớn "cố lên". Cuối cùng lớp tôi ghi điểm liên tục, thắng với tỉ số ba hai. Tuy đối thủ thua nhưng ai cũng rất vui vẻ, cảm thấy thể thao thật hạnh phúc.',
      questions: [
        {
          question: 'Kết quả cuối cùng của trận đấu là bao nhiêu?',
          options: ['Hai một', 'Ba hai', 'Hai không', 'Một đều'],
          answerIndex: 1,
          explanation: 'Trong bài viết: "以三比二赢了".',
        },
        {
          question: 'Các bạn đứng bên cạnh đã làm gì trong lúc thi đấu?',
          options: ['Chạy bộ cùng', 'Chụp ảnh', 'Hô lớn cổ vũ cố lên', 'Đánh cầu lông'],
          answerIndex: 2,
          explanation: 'Bài đọc ghi rõ: "我们在旁边大声喊“加油”".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['赢', '输'],
        pinyins: ['yíng', 'shū'],
        difference:
          '"赢" là thắng cuộc, có thể mang tân ngữ trận đấu (赢了比赛). "输" là thua cuộc, cũng dùng tương tự (输了比赛) hoặc đi với tỉ số.',
        examples: [
          {
            zh: '我们队昨天赢了三场比赛。',
            pinyin: 'Wǒmen duì zuótiān yíng le sān chǎng bǐsài.',
            vi: 'Đội chúng tôi hôm qua thắng ba trận đấu.',
          },
          {
            zh: '别难过，下次再努力，不会再输了。',
            pinyin: 'Bié nánguò, xià cì zài nǔlì, bú huì zài shū le.',
            vi: 'Đừng buồn, lần sau cố gắng tiếp, sẽ không thua nữa đâu.',
          },
        ],
      },
      {
        words: ['运动', '锻炼'],
        pinyins: ['yùndòng', 'duànliàn'],
        difference:
          '"运动" chỉ chung các hoạt động thể chất và môn thể thao (nói chung). "锻炼" nhấn mạnh việc rèn luyện kiên trì để nâng cao sức khỏe hoặc thể lực.',
        examples: [
          {
            zh: '你喜欢什么运动？',
            pinyin: 'Nǐ xǐhuan shénme yùndòng?',
            vi: 'Bạn thích môn thể thao nào?',
          },
          {
            zh: '他每天早上都锻炼一个小时。',
            pinyin: 'Tā měitiān zǎoshang dōu duànliàn yí ge xiǎoshí.',
            vi: 'Sáng nào anh ấy cũng rèn luyện sức khỏe một tiếng.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Bóng bàn và cầu lông trong đời sống người Trung Quốc',
      titleZh: '中国人的乒乓球与羽毛球',
      content:
        'Bóng bàn được xem là môn thể thao biểu tượng của Trung Quốc. Từ trường học đến khu dân cư đều dễ dàng bắt gặp bàn bóng bàn và sân cầu lông. Cuối tuần, nhiều gia đình và đồng nghiệp thường hẹn nhau ra nhà thi đấu rèn luyện sức khỏe.',
      tips: [
        'Cả bóng bàn và cầu lông đều dùng động từ "打" (打乒乓球, 打羽毛球).',
        'Khi cổ vũ cho bạn bè trong bất kỳ trận đấu hay kỳ thi nào, câu nói quen thuộc nhất là "加油！".',
        'Lượng từ phổ biến cho một trận thi đấu là "场" (一场比赛).',
      ],
    },
    quiz: [
      {
        question: 'Lượng từ nào đi đúng với "比赛" (trận đấu)?',
        options: ['场', '张', '双', '套'],
        answerIndex: 0,
        explanation: 'Dùng lượng từ "场" cho trận đấu thể thao (一场比赛).',
      },
      {
        question: 'Cách đọc tỉ số "3–2" khi thi đấu là:',
        options: ['三二', '三比二', '三和二', '二比三'],
        answerIndex: 1,
        explanation: 'Trong thể thao dùng "比" giữa hai con số tỉ số.',
      },
      {
        question: '"打羽毛球" có nghĩa là gì?',
        options: ['Chơi bóng bàn', 'Đá bóng', 'Đánh cầu lông', 'Chạy bộ'],
        answerIndex: 2,
        explanation: '"羽毛球" nghĩa là cầu lông.',
      },
      {
        question: 'Điền giới từ đúng: 大家都在___他加油。',
        options: ['比', '为', '离', '往'],
        answerIndex: 1,
        explanation: 'Cấu trúc "为 + Người + 加油" nghĩa là cổ vũ cho ai.',
      },
      {
        question: 'Từ nào chỉ người hướng dẫn các cầu thủ tập luyện?',
        options: ['队员', '客人', '教练', '服务员'],
        answerIndex: 2,
        explanation: '"教练" là huấn luyện viên.',
      },
    ],
  },

  // ==================== BÀI 15 ====================
  {
    id: 'hsk2-u15',
    level: 2,
    unit: 15,
    chapter: 3,
    chapterTitle: 'Gia đình, Nhà ở & Sở thích',
    title: 'Xem phim & Âm nhạc',
    titleZh: '这首歌真好听',
    titlePinyin: 'Zhè shǒu gē zhēn hǎotīng',
    description:
      'Học cách khen một bài hát hay bộ phim đặc sắc, kể về câu chuyện và diễn viên, thói quen nghe nhạc thư giãn sau giờ học và làm việc.',
    vocabulary: [
      {
        hanzi: '电影',
        pinyin: 'diànyǐng',
        meaning: 'phim điện ảnh',
        pos: 'Danh từ',
        collocations: [
          { zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'xem phim' },
          { zh: '新电影', pinyin: 'xīn diànyǐng', vi: 'bộ phim mới' },
        ],
        exampleZh: '周末我们去看新电影吧。',
        examplePinyin: 'Zhōumò wǒmen qù kàn xīn diànyǐng ba.',
        exampleVi: 'Cuối tuần chúng ta đi xem phim mới nhé.',
      },
      {
        hanzi: '电影院',
        pinyin: 'diànyǐngyuàn',
        meaning: 'rạp chiếu phim',
        pos: 'Danh từ',
        collocations: [
          { zh: '去电影院', pinyin: 'qù diànyǐngyuàn', vi: 'đến rạp chiếu phim' },
          { zh: '电影院门口', pinyin: 'diànyǐngyuàn ménkǒu', vi: 'cổng rạp chiếu phim' },
        ],
        exampleZh: '我们在电影院门口见面。',
        examplePinyin: 'Wǒmen zài diànyǐngyuàn ménkǒu jiànmiàn.',
        exampleVi: 'Chúng ta gặp nhau ở cổng rạp chiếu phim.',
      },
      {
        hanzi: '歌',
        pinyin: 'gē',
        meaning: 'bài hát',
        pos: 'Danh từ',
        collocations: [
          { zh: '一首歌', pinyin: 'yì shǒu gē', vi: 'một bài hát' },
          { zh: '听歌', pinyin: 'tīng gē', vi: 'nghe hát' },
        ],
        exampleZh: '这首歌我已经听了很多遍了。',
        examplePinyin: 'Zhè shǒu gē wǒ yǐjīng tīng le hěn duō biàn le.',
        exampleVi: 'Bài hát này tôi đã nghe rất nhiều lần rồi.',
      },
      {
        hanzi: '音乐',
        pinyin: 'yīnyuè',
        meaning: 'âm nhạc',
        pos: 'Danh từ',
        collocations: [
          { zh: '听音乐', pinyin: 'tīng yīnyuè', vi: 'nghe nhạc' },
          { zh: '轻音乐', pinyin: 'qīng yīnyuè', vi: 'nhạc nhẹ' },
        ],
        exampleZh: '累的时候听点儿音乐很舒服。',
        examplePinyin: 'Lèi de shíhou tīng diǎnr yīnyuè hěn shūfu.',
        exampleVi: 'Lúc mệt nghe chút âm nhạc rất dễ chịu.',
      },
      {
        hanzi: '好听',
        pinyin: 'hǎotīng',
        meaning: 'hay, êm tai',
        pos: 'Tính từ',
        collocations: [
          { zh: '真好听', pinyin: 'zhēn hǎotīng', vi: 'hay thật đấy' },
          { zh: '很好听的歌', pinyin: 'hěn hǎotīng de gē', vi: 'bài hát rất hay' },
        ],
        exampleZh: '这首歌真好听，叫什么名字？',
        examplePinyin: 'Zhè shǒu gē zhēn hǎotīng, jiào shénme míngzi?',
        exampleVi: 'Bài hát này hay thật đấy, tên là gì vậy?',
      },
      {
        hanzi: '好看',
        pinyin: 'hǎokàn',
        meaning: 'đẹp, hay (phim/sách)',
        pos: 'Tính từ',
        collocations: [
          { zh: '非常好看', pinyin: 'fēicháng hǎokàn', vi: 'rất hay/đẹp' },
          { zh: '好看的电影', pinyin: 'hǎokàn de diànyǐng', vi: 'bộ phim hay' },
        ],
        exampleZh: '昨天看的那部电影非常好看。',
        examplePinyin: 'Zuótiān kàn de nà bù diànyǐng fēicháng hǎokàn.',
        exampleVi: 'Bộ phim xem hôm qua rất hay.',
      },
      {
        hanzi: '演员',
        pinyin: 'yǎnyuán',
        meaning: 'diễn viên',
        pos: 'Danh từ',
        collocations: [
          { zh: '好演员', pinyin: 'hǎo yǎnyuán', vi: 'diễn viên giỏi' },
          { zh: '喜欢的演员', pinyin: 'xǐhuan de yǎnyuán', vi: 'diễn viên yêu thích' },
        ],
        exampleZh: '这部电影里的演员演得真好。',
        examplePinyin: 'Zhè bù diànyǐng lǐ de yǎnyuán yǎn de zhēn hǎo.',
        exampleVi: 'Diễn viên trong bộ phim này diễn hay thật.',
      },
      {
        hanzi: '故事',
        pinyin: 'gùshi',
        meaning: 'câu chuyện',
        pos: 'Danh từ',
        collocations: [
          { zh: '讲故事', pinyin: 'jiǎng gùshi', vi: 'kể chuyện' },
          { zh: '有意思的故事', pinyin: 'yǒuyìsi de gùshi', vi: 'câu chuyện thú vị' },
        ],
        exampleZh: '电影里的故事非常有意思。',
        examplePinyin: 'Diànyǐng lǐ de gùshi fēicháng yǒuyìsi.',
        exampleVi: 'Câu chuyện trong phim rất thú vị.',
      },
      {
        hanzi: '结束',
        pinyin: 'jiéshù',
        meaning: 'kết thúc',
        pos: 'Động từ',
        collocations: [
          { zh: '电影结束', pinyin: 'diànyǐng jiéshù', vi: 'phim kết thúc' },
          { zh: '快结束了', pinyin: 'kuài jiéshù le', vi: 'sắp kết thúc rồi' },
        ],
        exampleZh: '电影九点半结束，然后我们回家。',
        examplePinyin: 'Diànyǐng jiǔ diǎn bàn jiéshù, ránhòu wǒmen huí jiā.',
        exampleVi: 'Phim kết thúc lúc chín rưỡi, sau đó chúng ta về nhà.',
      },
      {
        hanzi: '精彩',
        pinyin: 'jīngcǎi',
        meaning: 'đặc sắc, xuất sắc',
        pos: 'Tính từ',
        collocations: [
          { zh: '非常精彩', pinyin: 'fēicháng jīngcǎi', vi: 'rất đặc sắc' },
          { zh: '精彩的表演', pinyin: 'jīngcǎi de biǎoyǎn', vi: 'màn trình diễn đặc sắc' },
        ],
        exampleZh: '这场比赛和这部电影一样精彩！',
        examplePinyin: 'Zhè chǎng bǐsài hé zhè bù diànyǐng yíyàng jīngcǎi!',
        exampleVi: 'Trận đấu này đặc sắc như bộ phim kia vậy!',
      },
      {
        hanzi: '习惯',
        pinyin: 'xíguàn',
        meaning: 'thói quen, quen với',
        pos: 'Danh từ',
        collocations: [
          { zh: '好习惯', pinyin: 'hǎo xíguàn', vi: 'thói quen tốt' },
          { zh: '习惯了', pinyin: 'xíguàn le', vi: 'quen rồi' },
        ],
        exampleZh: '我习惯睡觉前听一会儿音乐。',
        examplePinyin: 'Wǒ xíguàn shuìjiào qián tīng yíhuìr yīnyuè.',
        exampleVi: 'Tôi quen nghe nhạc một lúc trước khi đi ngủ.',
      },
      {
        hanzi: '放松',
        pinyin: 'fàngsōng',
        meaning: 'thư giãn',
        pos: 'Động từ',
        collocations: [
          { zh: '放松一下', pinyin: 'fàngsōng yíxià', vi: 'thư giãn một chút' },
          { zh: '好好放松', pinyin: 'hǎohāo fàngsōng', vi: 'thư giãn thật thoải mái' },
        ],
        exampleZh: '看电影可以让人放松一下。',
        examplePinyin: 'Kàn diànyǐng kěyǐ ràng rén fàngsōng yíxià.',
        exampleVi: 'Xem phim có thể giúp người ta thư giãn một chút.',
      },
    ],
    grammar: [
      {
        pattern: 'A + 和 / 跟 + B + 一样 (+ Tính từ)',
        title: 'So sánh ngang bằng với 跟…一样',
        explanation:
          'Dùng cấu trúc "A 跟/和 B 一样" để nói hai người hoặc hai sự vật giống nhau về một đặc điểm (hay như nhau, đặc sắc như nhau).',
        examples: [
          {
            zh: '这首歌和那首歌一样好听。',
            pinyin: 'Zhè shǒu gē hé nà shǒu gē yíyàng hǎotīng.',
            vi: 'Bài hát này hay như bài hát kia.',
          },
          {
            zh: '他和我一样喜欢看电影。',
            pinyin: 'Tā hé wǒ yíyàng xǐhuan kàn diànyǐng.',
            vi: 'Anh ấy thích xem phim giống tôi.',
          },
        ],
        commonMistake:
          'Phủ định cấu trúc này là "A 跟/和 B 不一样" (không giống nhau), không đặt "不" sau "一样".',
      },
      {
        pattern: '……的时候',
        title: 'Diễn tả mốc thời gian "khi… / lúc…"',
        explanation:
          'Đặt "的时候" sau động từ hoặc danh từ để tạo thành mệnh đề chỉ thời điểm diễn ra hành động.',
        examples: [
          {
            zh: '累的时候，我喜欢听音乐放松。',
            pinyin: 'Lèi de shíhou, wǒ xǐhuan tīng yīnyuè fàngsōng.',
            vi: 'Lúc mệt, tôi thích nghe nhạc thư giãn.',
          },
          {
            zh: '电影结束的时候已经十点了。',
            pinyin: 'Diànyǐng jiéshù de shíhou yǐjīng shí diǎn le.',
            vi: 'Lúc phim kết thúc đã là mười giờ rồi.',
          },
        ],
        commonMistake:
          'Người Việt hay nói "当电影结束" thiếu "的时候". Hãy giữ "的时候" ở cuối vế thời gian.',
      },
      {
        pattern: 'Động từ + 过 + 几遍 / 很多遍',
        title: 'Chỉ số lần hoàn chỉnh với bổ ngữ 遍',
        explanation:
          'Dùng "遍" khi muốn nhấn mạnh thực hiện trọn vẹn từ đầu đến cuối một bài hát, bộ phim hoặc cuốn sách.',
        examples: [
          {
            zh: '这首歌我听过很多遍了。',
            pinyin: 'Zhè shǒu gē wǒ tīngguo hěn duō biàn le.',
            vi: 'Bài hát này tôi nghe qua nhiều lần rồi.',
          },
          {
            zh: '那部精彩的电影他看了两遍。',
            pinyin: 'Nà bù jīngcǎi de diànyǐng tā kàn le liǎng biàn.',
            vi: 'Bộ phim đặc sắc kia anh ấy xem hai lượt rồi.',
          },
        ],
        commonMistake:
          '"遍" nhấn mạnh từ đầu đến cuối; nếu chỉ nói số lần chung chung thì có thể dùng "次".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Nói về một bộ phim vừa xem',
        speaker: 'Mai',
        zh: '昨晚你在电影院看的那部电影怎么样？',
        pinyin: 'Zuówǎn nǐ zài diànyǐngyuàn kàn de nà bù diànyǐng zěnmeyàng?',
        vi: 'Bộ phim tối qua bạn xem ở rạp thế nào?',
      },
      {
        scene: 'Tình huống 1 · Nói về một bộ phim vừa xem',
        speaker: 'An',
        zh: '非常好看！故事很有意思，演员演得特别精彩。',
        pinyin: 'Fēicháng hǎokàn! Gùshi hěn yǒuyìsi, yǎnyuán yǎn de tèbié jīngcǎi.',
        vi: 'Rất hay! Câu chuyện thú vị lắm, diễn viên diễn đặc sắc vô cùng.',
      },
      {
        scene: 'Tình huống 1 · Nói về một bộ phim vừa xem',
        speaker: 'Mai',
        zh: '电影几点结束？',
        pinyin: 'Diànyǐng jǐ diǎn jiéshù?',
        vi: 'Phim kết thúc lúc mấy giờ?',
      },
      {
        scene: 'Tình huống 1 · Nói về một bộ phim vừa xem',
        speaker: 'An',
        zh: '九点半结束的。看完以后我觉得放松多了。',
        pinyin: 'Jiǔ diǎn bàn jiéshù de. Kàn wán yǐhòu wǒ juéde fàngsōng duō le.',
        vi: 'Chín rưỡi kết thúc. Xem xong tôi thấy thư giãn hơn nhiều.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ bài hát hay',
        speaker: 'Mai',
        zh: '对了，你手机里放的这首歌真好听！',
        pinyin: 'Duì le, nǐ shǒujī lǐ fàng de zhè shǒu gē zhēn hǎotīng!',
        vi: 'À đúng rồi, bài hát mở trên điện thoại bạn hay thật đấy!',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ bài hát hay',
        speaker: 'An',
        zh: '这就是电影里的音乐，我已经听了十遍了。',
        pinyin: 'Zhè jiù shì diànyǐng lǐ de yīnyuè, wǒ yǐjīng tīng le shí biàn le.',
        vi: 'Đây chính là nhạc trong bộ phim đó, tôi đã nghe mười lần rồi.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ bài hát hay',
        speaker: 'Mai',
        zh: '我也有每天睡觉前听音乐的习惯。',
        pinyin: 'Wǒ yě yǒu měitiān shuìjiào qián tīng yīnyuè de xíguàn.',
        vi: 'Tôi cũng có thói quen nghe nhạc mỗi ngày trước khi ngủ.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ bài hát hay',
        speaker: 'An',
        zh: '你和我一样！下次我把歌发给你。',
        pinyin: 'Nǐ hé wǒ yíyàng! Xià cì wǒ bǎ gē fā gěi nǐ.',
        vi: 'Bạn giống tôi đấy! Lần sau tôi gửi bài hát đó cho bạn.',
      },
    ],
    readingPassage: {
      title: '周末的电影和音乐',
      zh: '我非常喜欢听音乐和看电影，这是我放松的好习惯。工作累的时候，我常常打开手机听一首好听的歌。上周末我和朋友一起去电影院看了一部新电影。电影的故事特别精彩，里面的演员都很不错。两个小时很快就过去了，电影结束的时候大家还在说真好看。',
      pinyin:
        'Wǒ fēicháng xǐhuan tīng yīnyuè hé kàn diànyǐng, zhè shì wǒ fàngsōng de hǎo xíguàn. Gōngzuò lèi de shíhou, wǒ chángcháng dǎkāi shǒujī tīng yì shǒu hǎotīng de gē. Shàng zhōumò wǒ hé péngyou yìqǐ qù diànyǐngyuàn kàn le yí bù xīn diànyǐng. Diànyǐng de gùshi tèbié jīngcǎi, lǐmiàn de yǎnyuán dōu hěn búcuò. Liǎng ge xiǎoshí hěn kuài jiù guòqù le, diànyǐng jiéshù de shíhou dàjiā hái zài shuō zhēn hǎokàn.',
      vi: 'Tôi rất thích nghe nhạc và xem phim, đây là thói quen tốt để thư giãn của tôi. Lúc làm việc mệt, tôi thường mở điện thoại nghe một bài hát hay. Cuối tuần trước tôi và bạn cùng đến rạp chiếu phim xem một bộ phim mới. Câu chuyện trong phim cực kỳ đặc sắc, các diễn viên đều rất ổn. Hai tiếng trôi qua rất nhanh, lúc phim kết thúc mọi người vẫn còn nói hay thật.',
      questions: [
        {
          question: 'Lúc làm việc mệt, nhân vật "tôi" thường làm gì?',
          options: ['Đi ngủ sớm', 'Mở điện thoại nghe một bài hát hay', 'Đi chạy bộ', 'Nấu cơm'],
          answerIndex: 1,
          explanation: 'Trong bài viết: "我常常打开手机听一首好听的歌".',
        },
        {
          question: 'Bộ phim cuối tuần trước kéo dài bao lâu?',
          options: ['Một tiếng', 'Một tiếng rưỡi', 'Hai tiếng', 'Hai tiếng rưỡi'],
          answerIndex: 2,
          explanation: 'Bài đọc nói: "两个小时很快就过去了".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['好听', '好看'],
        pinyins: ['hǎotīng', 'hǎokàn'],
        difference:
          '"好听" dùng cho những gì nghe bằng tai (bài hát, âm nhạc, giọng nói). "好看" dùng cho những gì nhìn bằng mắt (phim ảnh, sách, quần áo, ngoại hình).',
        examples: [
          {
            zh: '这首中文歌真好听。',
            pinyin: 'Zhè shǒu Zhōngwén gē zhēn hǎotīng.',
            vi: 'Bài hát tiếng Trung này hay thật.',
          },
          {
            zh: '这部电影非常好看。',
            pinyin: 'Zhè bù diànyǐng fēicháng hǎokàn.',
            vi: 'Bộ phim này rất hay.',
          },
        ],
      },
      {
        words: ['次', '遍'],
        pinyins: ['cì', 'biàn'],
        difference:
          '"次" chỉ số lần xảy ra nói chung. "遍" nhấn mạnh làm trọn vẹn một lượt từ đầu đến cuối (thường dùng với đọc sách, nghe nhạc, xem phim).',
        examples: [
          {
            zh: '我去过电影院三次。',
            pinyin: 'Wǒ qùguo diànyǐngyuàn sān cì.',
            vi: 'Tôi từng đi rạp chiếu phim ba lần.',
          },
          {
            zh: '这个故事我读了两遍。',
            pinyin: 'Zhège gùshi wǒ dú le liǎng biàn.',
            vi: 'Câu chuyện này tôi đọc hai lượt rồi.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Xem phim ở rạp và âm nhạc tiếng Trung',
      titleZh: '看电影与听中文歌',
      content:
        'Người học tiếng Trung thường kết hợp xem phim có phụ đề và nghe nhạc để cải thiện nghe nói rất tự nhiên. Tại Trung Quốc, vé xem phim thường được đặt trước trên điện thoại để chọn ghế đẹp.',
      tips: [
        'Lượng từ đúng cho bài hát là "首" (一首歌) và cho bộ phim là "部" (一部电影).',
        'Khi rạp chiếu phim ở Trung Quốc kết thúc, đôi khi còn có đoạn ngắn ở cuối ("彩蛋"), khán giả thường ở lại xem thêm.',
        'Luyện nghe lại một bài hát nhiều lượt ("听几遍") giúp ghi nhớ thanh điệu rất nhanh.',
      ],
    },
    quiz: [
      {
        question: 'Lượng từ nào đi đúng với "歌" (bài hát)?',
        options: ['部', '首', '场', '套'],
        answerIndex: 1,
        explanation: 'Dùng lượng từ "首" cho bài hát (一首歌).',
      },
      {
        question: 'Cụm từ nào khen một bộ phim hay đúng nhất?',
        options: ['这部电影真好听', '这部电影真好看', '这首歌真好看', '这首电影真精彩'],
        answerIndex: 1,
        explanation: 'Phim dùng "好看" và lượng từ "部".',
      },
      {
        question: 'Phủ định đúng của "我和他一样喜欢音乐" là:',
        options: [
          '我和他一样不喜欢音乐。',
          '我和他不一样。',
          '我和他不跟一样。',
          '我一样和他不。',
        ],
        answerIndex: 1,
        explanation: 'Phủ định so sánh bằng dùng "不一样".',
      },
      {
        question: '"结束" có nghĩa trái ngược với từ nào?',
        options: ['习惯', '放松', '开始', '精彩'],
        answerIndex: 2,
        explanation: '"结束" (kết thúc) trái nghĩa với "开始" (bắt đầu).',
      },
      {
        question: 'Điền từ đúng: 我已经把这首歌听了三___了。',
        options: ['遍', '首', '部', '张'],
        answerIndex: 0,
        explanation: '"遍" dùng cho số lượt nghe trọn vẹn từ đầu đến cuối bài hát.',
      },
    ],
  },

  // ==================== BÀI 16 ====================
  {
    id: 'hsk2-u16',
    level: 2,
    unit: 16,
    chapter: 4,
    chapterTitle: 'Giao tiếp xã hội & Đời sống hiện đại',
    title: 'Gọi món ở nhà hàng',
    titleZh: '请给我们一份菜单',
    titlePinyin: 'Qǐng gěi wǒmen yí fèn càidān',
    description:
      'Tự tin gọi món tại nhà hàng Trung Quốc: hỏi thực đơn, yêu cầu độ cay mặn chua, gọi bát canh, thanh toán và xin gói đồ ăn mang về.',
    vocabulary: [
      {
        hanzi: '菜单',
        pinyin: 'càidān',
        meaning: 'thực đơn',
        pos: 'Danh từ',
        collocations: [
          { zh: '一份菜单', pinyin: 'yí fèn càidān', vi: 'một quyển thực đơn' },
          { zh: '看菜单', pinyin: 'kàn càidān', vi: 'xem thực đơn' },
        ],
        exampleZh: '服务员，请给我们一份菜单。',
        examplePinyin: 'Fúwùyuán, qǐng gěi wǒmen yí fèn càidān.',
        exampleVi: 'Nhân viên ơi, vui lòng cho chúng tôi một thực đơn.',
      },
      {
        hanzi: '点菜',
        pinyin: 'diǎncài',
        meaning: 'gọi món',
        pos: 'Động từ',
        collocations: [
          { zh: '开始点菜', pinyin: 'kāishǐ diǎncài', vi: 'bắt đầu gọi món' },
          { zh: '用手机点菜', pinyin: 'yòng shǒujī diǎncài', vi: 'gọi món bằng điện thoại' },
        ],
        exampleZh: '你来点菜吧，我不挑食。',
        examplePinyin: 'Nǐ lái diǎncài ba, wǒ bù tiāoshí.',
        exampleVi: 'Bạn gọi món đi, tôi không kén ăn đâu.',
      },
      {
        hanzi: '份',
        pinyin: 'fèn',
        meaning: 'phần, suất',
        pos: 'Lượng từ',
        collocations: [
          { zh: '一份炒饭', pinyin: 'yí fèn chǎofàn', vi: 'một suất cơm rang' },
          { zh: '两份菜', pinyin: 'liǎng fèn cài', vi: 'hai phần món ăn' },
        ],
        exampleZh: '我们要一份米饭和一份青菜。',
        examplePinyin: 'Wǒmen yào yí fèn mǐfàn hé yí fèn qīngcài.',
        exampleVi: 'Chúng tôi lấy một phần cơm và một phần rau xanh.',
      },
      {
        hanzi: '碗',
        pinyin: 'wǎn',
        meaning: 'bát',
        pos: 'Lượng từ',
        collocations: [
          { zh: '一碗面条', pinyin: 'yì wǎn miàntiáo', vi: 'một bát mì' },
          { zh: '两碗汤', pinyin: 'liǎng wǎn tāng', vi: 'hai bát canh' },
        ],
        exampleZh: '请给我一碗热汤。',
        examplePinyin: 'Qǐng gěi wǒ yì wǎn rè tāng.',
        exampleVi: 'Vui lòng cho tôi một bát canh nóng.',
      },
      {
        hanzi: '筷子',
        pinyin: 'kuàizi',
        meaning: 'đũa',
        pos: 'Danh từ',
        collocations: [
          { zh: '一双筷子', pinyin: 'yì shuāng kuàizi', vi: 'một đôi đũa' },
          { zh: '用筷子', pinyin: 'yòng kuàizi', vi: 'dùng đũa' },
        ],
        exampleZh: '他会用筷子吃面条了。',
        examplePinyin: 'Tā huì yòng kuàizi chī miàntiáo le.',
        exampleVi: 'Anh ấy biết dùng đũa ăn mì rồi.',
      },
      {
        hanzi: '辣',
        pinyin: 'là',
        meaning: 'cay',
        pos: 'Tính từ',
        collocations: [
          { zh: '不太辣', pinyin: 'bú tài là', vi: 'không cay lắm' },
          { zh: '不要放辣', pinyin: 'bú yào fàng là', vi: 'đừng cho cay' },
        ],
        exampleZh: '我不能吃辣，麻烦做不辣的。',
        examplePinyin: 'Wǒ bù néng chī là, máfan zuò bú là de.',
        exampleVi: 'Tôi không ăn được cay, phiền làm món không cay nhé.',
      },
      {
        hanzi: '咸',
        pinyin: 'xián',
        meaning: 'mặn',
        pos: 'Tính từ',
        collocations: [
          { zh: '有点儿咸', pinyin: 'yǒudiǎnr xián', vi: 'hơi mặn' },
          { zh: '太咸了', pinyin: 'tài xián le', vi: 'mặn quá' },
        ],
        exampleZh: '这个菜今天有一点儿咸。',
        examplePinyin: 'Zhège cài jīntiān yǒudiǎnr xián.',
        exampleVi: 'Món này hôm nay hơi mặn một chút.',
      },
      {
        hanzi: '酸',
        pinyin: 'suān',
        meaning: 'chua',
        pos: 'Tính từ',
        collocations: [
          { zh: '酸甜', pinyin: 'suāntián', vi: 'chua ngọt' },
          { zh: '酸辣汤', pinyin: 'suānlà tāng', vi: 'canh chua cay' },
        ],
        exampleZh: '酸甜的味道我非常喜欢。',
        examplePinyin: 'Suāntián de wèidào wǒ fēicháng xǐhuan.',
        exampleVi: 'Vị chua ngọt tôi rất thích.',
      },
      {
        hanzi: '汤',
        pinyin: 'tāng',
        meaning: 'canh, súp',
        pos: 'Danh từ',
        collocations: [
          { zh: '喝汤', pinyin: 'hē tāng', vi: 'húp/ăn canh' },
          { zh: '鸡蛋汤', pinyin: 'jīdàn tāng', vi: 'canh trứng' },
        ],
        exampleZh: '吃饭前我喜欢先喝一碗汤。',
        examplePinyin: 'Chīfàn qián wǒ xǐhuan xiān hē yì wǎn tāng.',
        exampleVi: 'Trước khi ăn cơm tôi thích uống một bát canh trước.',
      },
      {
        hanzi: '结账',
        pinyin: 'jiézhàng',
        meaning: 'thanh toán, tính tiền',
        pos: 'Động từ',
        collocations: [
          { zh: '请问结账', pinyin: 'qǐngwèn jiézhàng', vi: 'xin hỏi tính tiền' },
          { zh: '我来结账', pinyin: 'wǒ lái jiézhàng', vi: 'để tôi thanh toán' },
        ],
        exampleZh: '服务员，我们吃好了，请结账。',
        examplePinyin: 'Fúwùyuán, wǒmen chī hǎo le, qǐng jiézhàng.',
        exampleVi: 'Nhân viên ơi, chúng tôi ăn xong rồi, cho tính tiền ạ.',
      },
      {
        hanzi: '味道',
        pinyin: 'wèidào',
        meaning: 'hương vị',
        pos: 'Danh từ',
        collocations: [
          { zh: '味道很好', pinyin: 'wèidào hěn hǎo', vi: 'hương vị rất ngon' },
          { zh: '酸甜味道', pinyin: 'suāntián wèidào', vi: 'vị chua ngọt' },
        ],
        exampleZh: '这家饭店的菜味道真不错。',
        examplePinyin: 'Zhè jiā fàndiàn de cài wèidào zhēn búcuò.',
        exampleVi: 'Hương vị món ăn nhà hàng này rất ổn.',
      },
      {
        hanzi: '打包',
        pinyin: 'dǎbāo',
        meaning: 'gói mang về',
        pos: 'Động từ',
        collocations: [
          { zh: '帮我打包', pinyin: 'bāng wǒ dǎbāo', vi: 'gói mang về giúp tôi' },
          { zh: '打包带走', pinyin: 'dǎbāo dàizǒu', vi: 'gói mang đi' },
        ],
        exampleZh: '这些菜吃不完，帮我打包吧。',
        examplePinyin: 'Zhèxiē cài chī bu wán, bāng wǒ dǎbāo ba.',
        exampleVi: 'Mấy món này ăn không hết, gói mang về giúp tôi nhé.',
      },
    ],
    grammar: [
      {
        pattern: 'Động từ + 得 / 不 + 完 / 了',
        title: 'Bổ ngữ khả năng cơ bản (吃不完, 吃得下)',
        explanation:
          'Đặt "不" hoặc "得" giữa động từ và kết quả để nói có thể làm xong hay không thể làm xong (吃不完 = ăn không hết).',
        examples: [
          {
            zh: '我们点了太多菜，可能吃不完。',
            pinyin: 'Wǒmen diǎn le tài duō cài, kěnéng chī bu wán.',
            vi: 'Chúng ta gọi nhiều món quá, chắc ăn không hết.',
          },
          {
            zh: '这么辣的菜我吃不了。',
            pinyin: 'Zhème là de cài wǒ chī bu liǎo.',
            vi: 'Món cay thế này tôi ăn không nổi.',
          },
        ],
        commonMistake:
          'Không nói "不吃完" khi muốn diễn đạt "ăn không hết"; phải đặt "不" ở giữa: "吃不完".',
      },
      {
        pattern: '多 + Động từ / 少 + Động từ',
        title: 'Dặn dò khẩu vị khi gọi món',
        explanation:
          'Trong nhà hàng, đặt "多" hoặc "少" trước động từ như 放 (cho vào), 加 (thêm) để yêu cầu nêm nếm theo ý thích.',
        examples: [
          {
            zh: '麻烦少放盐，别太咸。',
            pinyin: 'Máfan shǎo fàng yán, bié tài xián.',
            vi: 'Phiền cho ít muối thôi, đừng mặn quá.',
          },
          {
            zh: '多放点儿青菜，不要放辣。',
            pinyin: 'Duō fàng diǎnr qīngcài, bú yào fàng là.',
            vi: 'Cho thêm chút rau xanh, đừng cho cay nhé.',
          },
        ],
        commonMistake:
          'Không nói "放少盐" theo trật tự tiếng Việt; tiếng Trung phải nói "少放盐".',
      },
      {
        pattern: '请给我们 + Số lượng + Danh từ',
        title: 'Mẫu câu lịch sự gọi đồ trong nhà hàng',
        explanation:
          'Dùng "请给我们…" hoặc "麻烦给…" khi nhờ nhân viên phục vụ mang thêm thực đơn, đũa hoặc bát canh.',
        examples: [
          {
            zh: '请给我们一份菜单和两双筷子。',
            pinyin: 'Qǐng gěi wǒmen yí fèn càidān hé liǎng shuāng kuàizi.',
            vi: 'Vui lòng cho chúng tôi một thực đơn và hai đôi đũa.',
          },
          {
            zh: '麻烦再给我一碗米饭。',
            pinyin: 'Máfan zài gěi wǒ yì wǎn mǐfàn.',
            vi: 'Phiền cho tôi thêm một bát cơm nữa.',
          },
        ],
        commonMistake:
          'Lưu ý dùng đúng lượng từ: "一双筷子" (một đôi đũa), "一份菜单" (một thực đơn), "一碗汤" (một bát canh).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Xem thực đơn và gọi món',
        speaker: 'Khách',
        zh: '服务员，请给我们一份菜单。',
        pinyin: 'Fúwùyuán, qǐng gěi wǒmen yí fèn càidān.',
        vi: 'Nhân viên ơi, vui lòng cho chúng tôi một thực đơn.',
      },
      {
        scene: 'Tình huống 1 · Xem thực đơn và gọi món',
        speaker: 'Nhân viên',
        zh: '给您！现在可以开始点菜了吗？',
        pinyin: 'Gěi nín! Xiànzài kěyǐ kāishǐ diǎncài le ma?',
        vi: 'Gửi quý khách! Bây giờ bắt đầu gọi món được chưa ạ?',
      },
      {
        scene: 'Tình huống 1 · Xem thực đơn và gọi món',
        speaker: 'Khách',
        zh: '我们要一份酸辣汤和两个菜。我不能吃辣，麻烦少放辣。',
        pinyin: 'Wǒmen yào yí fèn suānlà tāng hé liǎng ge cài. Wǒ bù néng chī là, máfan shǎo fàng là.',
        vi: 'Chúng tôi gọi một phần canh chua cay và hai món ăn. Tôi không ăn được cay, phiền cho ít cay thôi.',
      },
      {
        scene: 'Tình huống 1 · Xem thực đơn và gọi món',
        speaker: 'Nhân viên',
        zh: '好的，再给您两双筷子。请稍等！',
        pinyin: 'Hǎo de, zài gěi nín liǎng shuāng kuàizi. Qǐng shāoděng!',
        vi: 'Vâng ạ, gửi quý khách thêm hai đôi đũa. Xin đợi một chút!',
      },
      {
        scene: 'Tình huống 2 · Nhận xét món ăn và thanh toán',
        speaker: 'Khách',
        zh: '今天的菜味道真好，不咸也不太酸。',
        pinyin: 'Jīntiān de cài wèidào zhēn hǎo, bù xián yě bú tài suān.',
        vi: 'Món ăn hôm nay vị ngon thật, không mặn cũng không chua quá.',
      },
      {
        scene: 'Tình huống 2 · Nhận xét món ăn và thanh toán',
        speaker: 'Bạn',
        zh: '可是我们吃不完，还剩半碗汤。',
        pinyin: 'Kěshì wǒmen chī bu wán, hái shèng bàn wǎn tāng.',
        vi: 'Nhưng chúng ta ăn không hết, vẫn còn nửa bát canh.',
      },
      {
        scene: 'Tình huống 2 · Nhận xét món ăn và thanh toán',
        speaker: 'Khách',
        zh: '服务员，麻烦帮我们打包，然后结账。',
        pinyin: 'Fúwùyuán, máfan bāng wǒmen dǎbāo, ránhòu jiézhàng.',
        vi: 'Nhân viên ơi, phiền gói mang về giúp chúng tôi, rồi tính tiền ạ.',
      },
      {
        scene: 'Tình huống 2 · Nhận xét món ăn và thanh toán',
        speaker: 'Nhân viên',
        zh: '一共九十八块，您可以扫手机二维码结账。',
        pinyin: 'Yígòng jiǔshíbā kuài, nín kěyǐ sǎo shǒujī èrwéimǎ jiézhàng.',
        vi: 'Tổng cộng chín mươi tám tệ, quý khách có thể quét mã trên điện thoại để thanh toán ạ.',
      },
    ],
    readingPassage: {
      title: '一家好吃的小饭店',
      zh: '公司旁边新开了一家饭店，今天中午我和同事一起去吃饭。服务员马上给我们一份菜单和两双筷子。我点了一碗不辣的鸡蛋汤和两份菜，同事说不要放太多盐，别太咸。菜端上来以后，大家觉得味道非常好，酸甜的味道很舒服。最后吃不完，我们打包带走，结账也很方便。',
      pinyin:
        'Gōngsī pángbiān xīn kāi le yì jiā fàndiàn, jīntiān zhōngwǔ wǒ hé tóngshì yìqǐ qù chīfàn. Fúwùyuán mǎshàng gěi wǒmen yí fèn càidān hé liǎng shuāng kuàizi. Wǒ diǎn le yì wǎn bú là de jīdàn tāng hé liǎng fèn cài, tóngshì shuō bú yào fàng tài duō yán, bié tài xián. Cài duān shànglái yǐhòu, dàjiā juéde wèidào fēicháng hǎo, suāntián de wèidào hěn shūfu. Zuìhòu chī bu wán, wǒmen dǎbāo dàizǒu, jiézhàng yě hěn fāngbiàn.',
      vi: 'Bên cạnh công ty mới mở một nhà hàng, trưa nay tôi và đồng nghiệp cùng đi ăn. Nhân viên lập tức đưa cho chúng tôi một thực đơn và hai đôi đũa. Tôi gọi một bát canh trứng không cay và hai phần món ăn, đồng nghiệp dặn đừng cho nhiều muối quá, đừng quá mặn. Sau khi món ăn mang lên, mọi người thấy hương vị rất ngon, vị chua ngọt dễ chịu lắm. Cuối cùng ăn không hết, chúng tôi gói mang về, thanh toán cũng rất tiện.',
      questions: [
        {
          question: 'Đồng nghiệp dặn nhân viên điều gì?',
          options: ['Làm thật cay', 'Đừng cho nhiều muối quá', 'Mang thêm đũa', 'Thanh toán bằng tiền mặt'],
          answerIndex: 1,
          explanation: 'Trong bài nói: "同事说不要放太多盐，别太咸".',
        },
        {
          question: 'Khi không ăn hết món, họ đã làm gì?',
          options: ['Bỏ lại', 'Nhờ gói mang về', 'Tặng cho bạn khác', 'Đổi món mới'],
          answerIndex: 1,
          explanation: 'Câu cuối ghi rõ: "最后吃不完，我们打包带走".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['份', '碗'],
        pinyins: ['fèn', 'wǎn'],
        difference:
          '"份" là lượng từ chỉ một suất/phần (món ăn, cơm hộp, thực đơn, tài liệu). "碗" là cái bát, dùng cho canh, cơm, mì đựng trong bát.',
        examples: [
          {
            zh: '我要一份青菜和一份菜单。',
            pinyin: 'Wǒ yào yí fèn qīngcài hé yí fèn càidān.',
            vi: 'Tôi lấy một phần rau xanh và một thực đơn.',
          },
          {
            zh: '请给他一碗热汤。',
            pinyin: 'Qǐng gěi tā yì wǎn rè tāng.',
            vi: 'Vui lòng cho anh ấy một bát canh nóng.',
          },
        ],
      },
      {
        words: ['咸', '酸'],
        pinyins: ['xián', 'suān'],
        difference:
          '"咸" là vị mặn (do muối). "酸" là vị chua (như chanh, giấm, dứa). Kết hợp với "甜" (ngọt) và "辣" (cay) thành bốn vị cơ bản hay gặp trên bàn ăn.',
        examples: [
          {
            zh: '汤有点儿咸，再加点儿热水。',
            pinyin: 'Tāng yǒudiǎnr xián, zài jiā diǎnr rè shuǐ.',
            vi: 'Canh hơi mặn, cho thêm chút nước nóng đi.',
          },
          {
            zh: '这个苹果有点儿酸，但是很好吃。',
            pinyin: 'Zhège píngguǒ yǒudiǎnr suān, dànshì hěn hǎochī.',
            vi: 'Quả táo này hơi chua nhưng rất ngon.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Gọi món bằng mã QR và thói quen ăn uống ở Trung Quốc',
      titleZh: '扫码点菜与打包习惯',
      content:
        'Ngày nay ở hầu hết nhà hàng Trung Quốc, thực khách có thể quét mã trên bàn bằng điện thoại để xem hình ảnh món ăn, chọn mức cay ("微辣" ít cay, "不辣" không cay) và thanh toán trực tiếp. Nếu ăn không hết, gói đồ mang về ("打包") là thói quen rất văn minh và phổ biến.',
      tips: [
        'Không cắm thẳng đôi đũa đứng trên bát cơm vì đây là điều kiêng kỵ trong văn hóa bàn ăn.',
        'Nếu ăn không quen vị cay Tứ Xuyên, nhớ nhắc sớm câu: "不要放辣" hoặc "微辣".',
        'Khi gọi tính tiền ở nhà hàng đông khách, nói lớn rõ ràng "服务员，结账！" hoặc "买单！".',
      ],
    },
    quiz: [
      {
        question: 'Lượng từ nào đi đúng với "筷子" (đũa)?',
        options: ['一份', '一碗', '一双', '一张'],
        answerIndex: 2,
        explanation: 'Đồ dùng đi thành cặp như đũa, giày dùng lượng từ "双" (一双筷子).',
      },
      {
        question: 'Câu nào diễn đạt đúng "Cho ít muối thôi"?',
        options: ['放少盐。', '少放盐。', '多放盐。', '放盐少。'],
        answerIndex: 1,
        explanation: '"少" hoặc "多" đứng trước động từ: "少放盐".',
      },
      {
        question: '"吃不完" nghĩa là gì?',
        options: ['Chưa ăn xong', 'Ăn không hết', 'Ăn không ngon', 'Không muốn ăn'],
        answerIndex: 1,
        explanation: 'Bổ ngữ khả năng "吃不完" nghĩa là ăn không hết.',
      },
      {
        question: 'Muốn nhờ nhân viên gói đồ ăn mang về, nói từ nào?',
        options: ['结账', '点菜', '打包', '味道'],
        answerIndex: 2,
        explanation: '"打包" là gói đồ ăn mang về.',
      },
      {
        question: 'Tính từ nào có nghĩa là "cay"?',
        options: ['酸', '咸', '甜', '辣'],
        answerIndex: 3,
        explanation: '"辣" nghĩa là cay.',
      },
    ],
  },

  // ==================== BÀI 17 ====================
  {
    id: 'hsk2-u17',
    level: 2,
    unit: 17,
    chapter: 4,
    chapterTitle: 'Giao tiếp xã hội & Đời sống hiện đại',
    title: 'Gửi bưu phẩm & Mua đồ online',
    titleZh: '我明天去寄东西',
    titlePinyin: 'Wǒ míngtiān qù jì dōngxi',
    description:
      'Học cách mua sắm trên mạng, đặt hàng, đi bưu điện gửi bưu phẩm, ghi đúng địa chỉ, kiểm tra phí vận chuyển, ký nhận và đổi trả hàng.',
    vocabulary: [
      {
        hanzi: '寄',
        pinyin: 'jì',
        meaning: 'gửi (thư, bưu phẩm)',
        pos: 'Động từ',
        collocations: [
          { zh: '寄东西', pinyin: 'jì dōngxi', vi: 'gửi đồ' },
          { zh: '寄快递', pinyin: 'jì kuàidì', vi: 'gửi chuyển phát nhanh' },
        ],
        exampleZh: '我明天去邮局给家人寄东西。',
        examplePinyin: 'Wǒ míngtiān qù yóujú gěi jiārén jì dōngxi.',
        exampleVi: 'Ngày mai tôi ra bưu điện gửi đồ cho gia đình.',
      },
      {
        hanzi: '快递',
        pinyin: 'kuàidì',
        meaning: 'chuyển phát nhanh, đơn giao hàng',
        pos: 'Danh từ',
        collocations: [
          { zh: '拿快递', pinyin: 'ná kuàidì', vi: 'lấy hàng giao nhanh' },
          { zh: '发快递', pinyin: 'fā kuàidì', vi: 'gửi chuyển phát' },
        ],
        exampleZh: '你的快递已经放到楼下了。',
        examplePinyin: 'Nǐ de kuàidì yǐjīng fàngdào lóuxià le.',
        exampleVi: 'Hàng giao của bạn đã để ở dưới tầng rồi.',
      },
      {
        hanzi: '地址',
        pinyin: 'dìzhǐ',
        meaning: 'địa chỉ',
        pos: 'Danh từ',
        collocations: [
          { zh: '写地址', pinyin: 'xiě dìzhǐ', vi: 'ghi địa chỉ' },
          { zh: '新地址', pinyin: 'xīn dìzhǐ', vi: 'địa chỉ mới' },
        ],
        exampleZh: '请把你的新地址发给我。',
        examplePinyin: 'Qǐng bǎ nǐ de xīn dìzhǐ fā gěi wǒ.',
        exampleVi: 'Làm ơn gửi địa chỉ mới của bạn cho tôi.',
      },
      {
        hanzi: '网上',
        pinyin: 'wǎngshang',
        meaning: 'trên mạng',
        pos: 'Danh từ',
        collocations: [
          { zh: '在网上买', pinyin: 'zài wǎngshang mǎi', vi: 'mua trên mạng' },
          { zh: '网上商店', pinyin: 'wǎngshang shāngdiàn', vi: 'cửa hàng online' },
        ],
        exampleZh: '现在很多人喜欢在网上买东西。',
        examplePinyin: 'Xiànzài hěn duō rén xǐhuan zài wǎngshang mǎi dōngxi.',
        exampleVi: 'Bây giờ rất nhiều người thích mua đồ trên mạng.',
      },
      {
        hanzi: '下单',
        pinyin: 'xiàdān',
        meaning: 'đặt hàng',
        pos: 'Động từ',
        collocations: [
          { zh: '已经下单', pinyin: 'yǐjīng xiàdān', vi: 'đã đặt hàng rồi' },
          { zh: '手机下单', pinyin: 'shǒujī xiàdān', vi: 'đặt hàng qua điện thoại' },
        ],
        exampleZh: '我昨天晚上在网上刚下单。',
        examplePinyin: 'Wǒ zuótiān wǎnshang zài wǎngshang gāng xiàdān.',
        exampleVi: 'Tối qua tôi vừa mới đặt hàng trên mạng.',
      },
      {
        hanzi: '盒子',
        pinyin: 'hézi',
        meaning: 'hộp',
        pos: 'Danh từ',
        collocations: [
          { zh: '一个盒子', pinyin: 'yí ge hézi', vi: 'một cái hộp' },
          { zh: '打开盒子', pinyin: 'dǎkāi hézi', vi: 'mở hộp' },
        ],
        exampleZh: '我把礼物放进一个小盒子里。',
        examplePinyin: 'Wǒ bǎ lǐwù fàngjìn yí ge xiǎo hézi lǐ.',
        exampleVi: 'Tôi đặt món quà vào trong một cái hộp nhỏ.',
      },
      {
        hanzi: '邮局',
        pinyin: 'yóujú',
        meaning: 'bưu điện',
        pos: 'Danh từ',
        collocations: [
          { zh: '去邮局', pinyin: 'qù yóujú', vi: 'đến bưu điện' },
          { zh: '邮局旁边', pinyin: 'yóujú pángbiān', vi: 'bên cạnh bưu điện' },
        ],
        exampleZh: '学校对面就有一家邮局。',
        examplePinyin: 'Xuéxiào duìmiàn jiù yǒu yì jiā yóujú.',
        exampleVi: 'Đối diện trường có ngay một bưu điện.',
      },
      {
        hanzi: '运费',
        pinyin: 'yùnfèi',
        meaning: 'phí vận chuyển',
        pos: 'Danh từ',
        collocations: [
          { zh: '付运费', pinyin: 'fù yùnfèi', vi: 'trả phí vận chuyển' },
          { zh: '不要运费', pinyin: 'bú yào yùnfèi', vi: 'miễn phí vận chuyển' },
        ],
        exampleZh: '这件衣服的价格已经包括运费了。',
        examplePinyin: 'Zhè jiàn yīfu de jiàgé yǐjīng bāokuò yùnfèi le.',
        exampleVi: 'Giá chiếc áo này đã bao gồm phí vận chuyển rồi.',
      },
      {
        hanzi: '重量',
        pinyin: 'zhòngliàng',
        meaning: 'trọng lượng',
        pos: 'Danh từ',
        collocations: [
          { zh: '看重量', pinyin: 'kàn zhòngliàng', vi: 'xem trọng lượng' },
          { zh: '箱子的重量', pinyin: 'xiāngzi de zhòngliàng', vi: 'trọng lượng thùng hàng' },
        ],
        exampleZh: '运费要看盒子的重量。',
        examplePinyin: 'Yùnfèi yào kàn hézi de zhòngliàng.',
        exampleVi: 'Phí vận chuyển phải tùy theo trọng lượng của hộp.',
      },
      {
        hanzi: '签收',
        pinyin: 'qiānshōu',
        meaning: 'ký nhận',
        pos: 'Động từ',
        collocations: [
          { zh: '本人签收', pinyin: 'běnrén qiānshōu', vi: 'chính chủ ký nhận' },
          { zh: '已经签收', pinyin: 'yǐjīng qiānshōu', vi: 'đã ký nhận' },
        ],
        exampleZh: '收到东西以后请你签收一下。',
        examplePinyin: 'Shōudào dōngxi yǐhòu qǐng nǐ qiānshōu yíxià.',
        exampleVi: 'Sau khi nhận đồ vui lòng ký nhận giúp tôi nhé.',
      },
      {
        hanzi: '方便',
        pinyin: 'fāngbiàn',
        meaning: 'tiện lợi',
        pos: 'Tính từ',
        collocations: [
          { zh: '非常方便', pinyin: 'fēicháng fāngbiàn', vi: 'vô cùng tiện lợi' },
          { zh: '很方便', pinyin: 'hěn fāngbiàn', vi: 'rất tiện' },
        ],
        exampleZh: '在网上买东西又便宜又方便。',
        examplePinyin: 'Zài wǎngshang mǎi dōngxi yòu piányi yòu fāngbiàn.',
        exampleVi: 'Mua đồ trên mạng vừa rẻ vừa tiện lợi.',
      },
      {
        hanzi: '退货',
        pinyin: 'tuìhuò',
        meaning: 'trả hàng',
        pos: 'Động từ',
        collocations: [
          { zh: '申请退货', pinyin: 'shēnqǐng tuìhuò', vi: 'yêu cầu trả hàng' },
          { zh: '可以退货', pinyin: 'kěyǐ tuìhuò', vi: 'có thể trả hàng' },
        ],
        exampleZh: '如果尺寸不合适，可以退货。',
        examplePinyin: 'Rúguǒ chǐcùn bù héshì, kěyǐ tuìhuò.',
        exampleVi: 'Nếu kích cỡ không vừa, có thể trả hàng.',
      },
    ],
    grammar: [
      {
        pattern: '把 + Tân ngữ + Động từ + 在 / 到 / 进 + Địa điểm',
        title: 'Câu chữ 把 cơ bản chỉ sự di chuyển đồ vật',
        explanation:
          'Dùng "把" đưa đồ vật xác định lên trước động từ để nhấn mạnh đã đặt, gửi hoặc bỏ vật đó vào đâu.',
        examples: [
          {
            zh: '我把礼物放进盒子里了。',
            pinyin: 'Wǒ bǎ lǐwù fàngjìn hézi lǐ le.',
            vi: 'Tôi đã bỏ món quà vào trong hộp rồi.',
          },
          {
            zh: '请把新地址写清楚。',
            pinyin: 'Qǐng bǎ xīn dìzhǐ xiě qīngchu.',
            vi: 'Vui lòng ghi rõ địa chỉ mới.',
          },
        ],
        commonMistake:
          'Trong câu chữ 把, phía sau động từ bắt buộc phải có kết quả hoặc vị trí (sai: 我把东西寄; đúng: 我把东西寄出去了).',
      },
      {
        pattern: '如果……，(就)……',
        title: 'Câu điều kiện giả thiết với 如果',
        explanation:
          'Dùng "如果" ở vế đầu để nêu giả thiết ("nếu…") và "就" ở vế sau để nêu kết quả tương ứng.',
        examples: [
          {
            zh: '如果衣服太小，就可以退货。',
            pinyin: 'Rúguǒ yīfu tài xiǎo, jiù kěyǐ tuìhuò.',
            vi: 'Nếu áo nhỏ quá thì có thể trả hàng.',
          },
          {
            zh: '如果明天不忙，我就去邮局寄东西。',
            pinyin: 'Rúguǒ míngtiān bù máng, wǒ jiù qù yóujú jì dōngxi.',
            vi: 'Nếu ngày mai không bận thì tôi sẽ ra bưu điện gửi đồ.',
          },
        ],
        commonMistake:
          'Đừng bỏ sót "就" ở vế sau khi chủ ngữ đặt trước động từ để câu trôi chảy và tự nhiên.',
      },
      {
        pattern: '先……，再 / 然后……',
        title: 'Sắp xếp thứ tự các bước thực hiện',
        explanation:
          'Dùng "先" (trước tiên) rồi "再" hoặc "然后" (sau đó) để mô tả quy trình gửi hàng hoặc đặt đồ.',
        examples: [
          {
            zh: '先写好地址，再问运费是多少。',
            pinyin: 'Xiān xiě hǎo dìzhǐ, zài wèn yùnfèi shì duōshao.',
            vi: 'Trước tiên ghi xong địa chỉ, sau đó hỏi phí vận chuyển là bao nhiêu.',
          },
          {
            zh: '先在网上对比价格，然后再下单。',
            pinyin: 'Xiān zài wǎngshang duìbǐ jiàgé, ránhòu zài xiàdān.',
            vi: 'Trước tiên so sánh giá trên mạng, sau đó mới đặt hàng.',
          },
        ],
        commonMistake:
          'Phân biệt "再" ở tương lai và "然后" dùng cho cả quá khứ lẫn tương lai.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chuẩn bị đi bưu điện gửi đồ',
        speaker: 'Hoa',
        zh: '这个大盒子里面是什么？',
        pinyin: 'Zhège dà hézi lǐmiàn shì shénme?',
        vi: 'Bên trong cái hộp lớn này là gì vậy?',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị đi bưu điện gửi đồ',
        speaker: 'Long',
        zh: '是给我父母买的礼物，我明天去邮局寄东西。',
        pinyin: 'Shì gěi wǒ fùmǔ mǎi de lǐwù, wǒ míngtiān qù yóujú jì dōngxi.',
        vi: 'Là quà mua cho bố mẹ tôi, ngày mai tôi ra bưu điện gửi đồ.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị đi bưu điện gửi đồ',
        speaker: 'Hoa',
        zh: '你写清楚地址了吗？运费可能要看重量。',
        pinyin: 'Nǐ xiě qīngchu dìzhǐ le ma? Yùnfèi kěnéng yào kàn zhòngliàng.',
        vi: 'Bạn ghi rõ địa chỉ chưa? Phí vận chuyển chắc phải xem trọng lượng đấy.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị đi bưu điện gửi đồ',
        speaker: 'Long',
        zh: '写好了，现在寄快递非常方便，两天就到了。',
        pinyin: 'Xiě hǎo le, xiànzài jì kuàidì fēicháng fāngbiàn, liǎng tiān jiù dào le.',
        vi: 'Ghi xong rồi, giờ gửi chuyển phát nhanh tiện lắm, hai ngày là tới.',
      },
      {
        scene: 'Tình huống 2 · Kể về lần đặt hàng online',
        speaker: 'Hoa',
        zh: '我昨天在网上刚下单买了一双鞋。',
        pinyin: 'Wǒ zuótiān zài wǎngshang gāng xiàdān mǎi le yì shuāng xié.',
        vi: 'Hôm qua tôi vừa đặt mua một đôi giày trên mạng.',
      },
      {
        scene: 'Tình huống 2 · Kể về lần đặt hàng online',
        speaker: 'Long',
        zh: '需要自己付运费吗？',
        pinyin: 'Xūyào zìjǐ fù yùnfèi ma?',
        vi: 'Có cần tự trả phí vận chuyển không?',
      },
      {
        scene: 'Tình huống 2 · Kể về lần đặt hàng online',
        speaker: 'Hoa',
        zh: '不用，而且如果鞋不合适还可以退货。',
        pinyin: 'Bú yòng, érqiě rúguǒ xié bù héshì hái kěyǐ tuìhuò.',
        vi: 'Không cần, hơn nữa nếu giày không vừa còn có thể trả hàng.',
      },
      {
        scene: 'Tình huống 2 · Kể về lần đặt hàng online',
        speaker: 'Long',
        zh: '太好了！到时候记得本人签收。',
        pinyin: 'Tài hǎo le! Dào shíhou jìde běnrén qiānshōu.',
        vi: 'Tuyệt quá! Đến lúc đó nhớ chính mình ký nhận nhé.',
      },
    ],
    readingPassage: {
      title: '在网上买东西和寄快递',
      zh: '现在人们生活越来越方便，很多东西都可以在网上买。昨天我给妹妹挑了一本书，先看价格再下单，而且不要运费。今天上午快递已经到了，我签收以后发现如果包装不好也可以退货。明天我还要去邮局寄一个盒子给北京的朋友，我把地址写得很清楚，先称重量再交运费。',
      pinyin:
        'Xiànzài rénmen shēnghuó yuèláiyuè fāngbiàn, hěn duō dōngxi dōu kěyǐ zài wǎngshang mǎi. Zuótiān wǒ gěi mèimei tiāo le yì běn shū, xiān kàn jiàgé zài xiàdān, érqiě bú yào yùnfèi. Jīntiān shàngwǔ kuàidì yǐjīng dào le, wǒ qiānshōu yǐhòu fāxiàn rúguǒ bāozhuāng bù hǎo yě kěyǐ tuìhuò. Míngtiān wǒ hái yào qù yóujú jì yí ge hézi gěi Běijīng de péngyou, wǒ bǎ dìzhǐ xiě de hěn qīngchu, xiān chēng zhòngliàng zài jiāo yùnfèi.',
      vi: 'Cuộc sống con người bây giờ càng ngày càng tiện lợi, rất nhiều đồ đều có thể mua trên mạng. Hôm qua tôi chọn một quyển sách cho em gái, xem giá trước rồi đặt hàng, hơn nữa không mất phí vận chuyển. Sáng nay hàng chuyển phát đã tới, sau khi ký nhận tôi thấy nếu đóng gói không tốt cũng có thể trả hàng. Ngày mai tôi còn phải ra bưu điện gửi một cái hộp cho bạn ở Bắc Kinh, tôi ghi địa chỉ rất rõ, cân trọng lượng trước rồi trả phí vận chuyển.',
      questions: [
        {
          question: 'Quyển sách nhân vật "tôi" đặt cho em gái có mất phí vận chuyển không?',
          options: ['Có, 10 tệ', 'Có, tùy trọng lượng', 'Không mất phí', 'Chưa rõ'],
          answerIndex: 2,
          explanation: 'Trong bài viết: "而且不要运费".',
        },
        {
          question: 'Ngày mai nhân vật "tôi" ra bưu điện làm gì?',
          options: ['Lấy hàng', 'Gửi một cái hộp cho bạn ở Bắc Kinh', 'Trả sách', 'Hỏi địa chỉ mới'],
          answerIndex: 1,
          explanation: 'Bài đọc ghi rõ: "明天我还要去邮局寄一个盒子给北京的朋友".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['寄', '发'],
        pinyins: ['jì', 'fā'],
        difference:
          '"寄" dùng cho vật phẩm hữu hình gửi qua bưu điện hoặc chuyển phát (寄东西, 寄信, 寄包裹). "发" dùng cho tin nhắn, email, hình ảnh điện tử (发消息, 发邮件) và cũng dùng trong "发快递".',
        examples: [
          {
            zh: '我想去邮局寄一个盒子。',
            pinyin: 'Wǒ xiǎng qù yóujú jì yí ge hézi.',
            vi: 'Tôi muốn ra bưu điện gửi một cái hộp.',
          },
          {
            zh: '请把你的地址发到我手机上。',
            pinyin: 'Qǐng bǎ nǐ de dìzhǐ fā dào wǒ shǒujī shang.',
            vi: 'Làm ơn gửi địa chỉ của bạn vào điện thoại tôi.',
          },
        ],
      },
      {
        words: ['地址', '地方'],
        pinyins: ['dìzhǐ', 'dìfang'],
        difference:
          '"地址" là địa chỉ cụ thể (số nhà, tên đường, quận) dùng khi giao hàng. "地方" là địa điểm, nơi chốn nói chung.',
        examples: [
          {
            zh: '下单前请检查一下地址。',
            pinyin: 'Xiàdān qián qǐng jiǎnchá yíxià dìzhǐ.',
            vi: 'Trước khi đặt hàng vui lòng kiểm tra lại địa chỉ.',
          },
          {
            zh: '这个地方非常安静。',
            pinyin: 'Zhège dìfang fēicháng ānjìng.',
            vi: 'Nơi này rất yên tĩnh.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Tủ nhận hàng và văn hóa mua sắm trực tuyến',
      titleZh: '快递柜与网购生活',
      content:
        'Hệ thống chuyển phát nhanh ở Trung Quốc hoạt động cực kỳ nhanh chóng và phủ khắp các khu dân cư. Khi người nhận không có nhà, nhân viên giao hàng thường đặt bưu phẩm vào tủ khóa tự động hoặc trạm giữ hàng gần cổng khu nhà.',
      tips: [
        'Luôn kiểm tra kỹ số điện thoại và địa chỉ ("地址") trước khi nhấn đặt hàng ("下单").',
        'Khi cần gửi đồ nặng, phí vận chuyển sẽ tính dựa theo trọng lượng ("重量").',
        'Các cửa hàng online uy tín thường hỗ trợ đổi trả hàng ("退货") trong 7 ngày.',
      ],
    },
    quiz: [
      {
        question: 'Động từ nào dùng cho hành động "gửi đồ qua bưu điện"?',
        options: ['寄', '退货', '签收', '下单'],
        answerIndex: 0,
        explanation: '"寄" nghĩa là gửi thư, bưu phẩm, đồ vật.',
      },
      {
        question: 'Câu chữ 把 nào sau đây ĐÚNG ngữ pháp?',
        options: [
          '我把地址写。',
          '我把地址写清楚了。',
          '我写把地址清楚了。',
          '我把了礼物放盒子。',
        ],
        answerIndex: 1,
        explanation: 'Câu chữ 把 cần có bổ ngữ kết quả/vị trí phía sau động từ.',
      },
      {
        question: 'Điền từ đúng: ___衣服太小，___可以退货。',
        options: ['虽然……但是……', '因为……所以……', '如果……就……', '先……再……'],
        answerIndex: 2,
        explanation: 'Câu điều kiện giả thiết dùng "如果……就……".',
      },
      {
        question: '"运费要看重量" nghĩa là gì?',
        options: [
          'Phí vận chuyển rất rẻ',
          'Phí vận chuyển tùy thuộc trọng lượng',
          'Trọng lượng hộp rất nhẹ',
          'Không cần trả phí vận chuyển',
        ],
        answerIndex: 1,
        explanation: '"运费" là phí vận chuyển, "重量" là trọng lượng.',
      },
      {
        question: 'Khi nhận hàng chuyển phát tận tay và ký tên gọi là gì?',
        options: ['下单', '退货', '寄快递', '签收'],
        answerIndex: 3,
        explanation: '"签收" là ký nhận bưu phẩm.',
      },
    ],
  },

  // ==================== BÀI 18 ====================
  {
    id: 'hsk2-u18',
    level: 2,
    unit: 18,
    chapter: 4,
    chapterTitle: 'Giao tiếp xã hội & Đời sống hiện đại',
    title: 'Nhờ giúp đỡ & Hỏi thăm',
    titleZh: '你能帮我一个忙吗？',
    titlePinyin: 'Nǐ néng bāng wǒ yí ge máng ma?',
    description:
      'Giao tiếp lịch sự khi nhờ vả, xin lỗi làm phiền, mượn và trả đồ, nhắc việc quên nhớ và trao đổi ý kiến với đồng ý, quyết định.',
    vocabulary: [
      {
        hanzi: '帮忙',
        pinyin: 'bāngmáng',
        meaning: 'giúp đỡ',
        pos: 'Động từ',
        collocations: [
          { zh: '帮一个忙', pinyin: 'bāng yí ge máng', vi: 'giúp một tay' },
          { zh: '谢谢帮忙', pinyin: 'xièxie bāngmáng', vi: 'cảm ơn đã giúp' },
        ],
        exampleZh: '你能帮我一个忙吗？',
        examplePinyin: 'Nǐ néng bāng wǒ yí ge máng ma?',
        exampleVi: 'Bạn có thể giúp tôi một tay được không?',
      },
      {
        hanzi: '麻烦',
        pinyin: 'máfan',
        meaning: 'làm phiền, rắc rối',
        pos: 'Động từ',
        collocations: [
          { zh: '麻烦你了', pinyin: 'máfan nǐ le', vi: 'làm phiền bạn rồi' },
          { zh: '太麻烦了', pinyin: 'tài máfan le', vi: 'rắc rối quá' },
        ],
        exampleZh: '麻烦你帮我拿一下书。',
        examplePinyin: 'Máfan nǐ bāng wǒ ná yíxià shū.',
        exampleVi: 'Phiền bạn cầm giúp tôi quyển sách một chút.',
      },
      {
        hanzi: '客气',
        pinyin: 'kèqi',
        meaning: 'khách sáo',
        pos: 'Tính từ',
        collocations: [
          { zh: '别客气', pinyin: 'bié kèqi', vi: 'đừng khách sáo' },
          { zh: '不客气', pinyin: 'bú kèqi', vi: 'không có gì' },
        ],
        exampleZh: '我们是好朋友，别客气！',
        examplePinyin: 'Wǒmen shì hǎo péngyou, bié kèqi!',
        exampleVi: 'Chúng ta là bạn tốt mà, đừng khách sáo!',
      },
      {
        hanzi: '借',
        pinyin: 'jiè',
        meaning: 'mượn, cho mượn',
        pos: 'Động từ',
        collocations: [
          { zh: '借一本书', pinyin: 'jiè yì běn shū', vi: 'mượn một quyển sách' },
          { zh: '借给你', pinyin: 'jiè gěi nǐ', vi: 'cho bạn mượn' },
        ],
        exampleZh: '我可以借一下你的笔吗？',
        examplePinyin: 'Wǒ kěyǐ jiè yíxià nǐ de bǐ ma?',
        exampleVi: 'Tôi mượn cây bút của bạn một chút được không?',
      },
      {
        hanzi: '还',
        pinyin: 'huán',
        meaning: 'trả lại',
        pos: 'Động từ',
        collocations: [
          { zh: '还书', pinyin: 'huán shū', vi: 'trả sách' },
          { zh: '还给你', pinyin: 'huán gěi nǐ', vi: 'trả lại cho bạn' },
        ],
        exampleZh: '明天我一定把书还给你。',
        examplePinyin: 'Míngtiān wǒ yídìng bǎ shū huán gěi nǐ.',
        exampleVi: 'Ngày mai tôi nhất định trả sách lại cho bạn.',
      },
      {
        hanzi: '打扰',
        pinyin: 'dǎrǎo',
        meaning: 'làm phiền',
        pos: 'Động từ',
        collocations: [
          { zh: '打扰一下', pinyin: 'dǎrǎo yíxià', vi: 'cho làm phiền chút' },
          { zh: '不好意思打扰', pinyin: 'bù hǎoyìsi dǎrǎo', vi: 'ngại quá làm phiền' },
        ],
        exampleZh: '不好意思，打扰你休息了。',
        examplePinyin: 'Bù hǎoyìsi, dǎrǎo nǐ xiūxi le.',
        exampleVi: 'Ngại quá, làm phiền bạn nghỉ ngơi rồi.',
      },
      {
        hanzi: '忘记',
        pinyin: 'wàngjì',
        meaning: 'quên',
        pos: 'Động từ',
        collocations: [
          { zh: '别忘记', pinyin: 'bié wàngjì', vi: 'đừng quên' },
          { zh: '忘记带', pinyin: 'wàngjì dài', vi: 'quên mang' },
        ],
        exampleZh: '别忘记带你的钥匙。',
        examplePinyin: 'Bié wàngjì dài nǐ de yàoshi.',
        exampleVi: 'Đừng quên mang chìa khóa của bạn.',
      },
      {
        hanzi: '记得',
        pinyin: 'jìde',
        meaning: 'nhớ',
        pos: 'Động từ',
        collocations: [
          { zh: '记得还书', pinyin: 'jìde huán shū', vi: 'nhớ trả sách' },
          { zh: '我还记得', pinyin: 'wǒ hái jìde', vi: 'tôi vẫn nhớ' },
        ],
        exampleZh: '你记得他家的地址吗？',
        examplePinyin: 'Nǐ jìde tā jiā de dìzhǐ ma?',
        exampleVi: 'Bạn còn nhớ địa chỉ nhà anh ấy không?',
      },
      {
        hanzi: '同意',
        pinyin: 'tóngyì',
        meaning: 'đồng ý',
        pos: 'Động từ',
        collocations: [
          { zh: '我同意', pinyin: 'wǒ tóngyì', vi: 'tôi đồng ý' },
          { zh: '同意你的想法', pinyin: 'tóngyì nǐ de xiǎngfǎ', vi: 'đồng ý với ý kiến của bạn' },
        ],
        exampleZh: '我觉得很合理，我同意。',
        examplePinyin: 'Wǒ juéde hěn hélǐ, wǒ tóngyì.',
        exampleVi: 'Tôi thấy rất hợp lý, tôi đồng ý.',
      },
      {
        hanzi: '刚才',
        pinyin: 'gāngcái',
        meaning: 'vừa nãy',
        pos: 'Danh từ',
        collocations: [
          { zh: '刚才我说', pinyin: 'gāngcái wǒ shuō', vi: 'vừa nãy tôi nói' },
          { zh: '就在刚才', pinyin: 'jiù zài gāngcái', vi: 'ngay vừa nãy' },
        ],
        exampleZh: '刚才你找我有什么事吗？',
        examplePinyin: 'Gāngcái nǐ zhǎo wǒ yǒu shénme shì ma?',
        exampleVi: 'Vừa nãy bạn tìm tôi có việc gì thế?',
      },
      {
        hanzi: '决定',
        pinyin: 'juédìng',
        meaning: 'quyết định',
        pos: 'Động từ',
        collocations: [
          { zh: '已经决定', pinyin: 'yǐjīng juédìng', vi: 'đã quyết định rồi' },
          { zh: '做决定', pinyin: 'zuò juédìng', vi: 'đưa ra quyết định' },
        ],
        exampleZh: '我们决定星期六一起去参观。',
        examplePinyin: 'Wǒmen juédìng xīngqīliù yìqǐ qù cānguān.',
        exampleVi: 'Chúng tôi quyết định thứ Bảy cùng đi tham quan.',
      },
      {
        hanzi: '一定',
        pinyin: 'yídìng',
        meaning: 'nhất định',
        pos: 'Phó từ',
        collocations: [
          { zh: '一定会去', pinyin: 'yídìng huì qù', vi: 'nhất định sẽ đi' },
          { zh: '一定记得', pinyin: 'yídìng jìde', vi: 'nhất định nhớ' },
        ],
        exampleZh: '放心吧，我一定帮你办好。',
        examplePinyin: 'Fàngxīn ba, wǒ yídìng bāng nǐ bàn hǎo.',
        exampleVi: 'Yên tâm đi, tôi nhất định làm xong giúp bạn.',
      },
    ],
    grammar: [
      {
        pattern: '你能 / 可以 + 帮我 + Động từ + 吗？',
        title: 'Lời nhờ vả lịch sự trong giao tiếp',
        explanation:
          'Dùng "你能…吗？" hoặc "麻烦你…" trước khi nêu yêu cầu để giọng điệu lịch sự, mềm mại và dễ được đồng ý.',
        examples: [
          {
            zh: '你能帮我搬一下这个盒子吗？',
            pinyin: 'Nǐ néng bāng wǒ bān yíxià zhège hézi ma?',
            vi: 'Bạn có thể giúp tôi chuyển cái hộp này một chút không?',
          },
          {
            zh: '麻烦你借我一支笔。',
            pinyin: 'Máfan nǐ jiè wǒ yì zhī bǐ.',
            vi: 'Phiền bạn cho tôi mượn một cây bút.',
          },
        ],
        commonMistake:
          'Động từ ly hợp "帮忙" không được đặt tân ngữ ngay phía sau (sai: 帮忙我; đúng: 帮我忙 hoặc 帮我一个忙).',
      },
      {
        pattern: '向 / 跟 + Người + 借 / 还',
        title: 'Phân biệt mượn và trả với 借 – 还',
        explanation:
          'Dùng "跟/向 + Người + 借 + Vật" khi mượn từ ai. Khi trả lại, dùng "把 + Vật + 还给 + Người".',
        examples: [
          {
            zh: '我向同学借了一本中文书。',
            pinyin: 'Wǒ xiàng tóngxué jiè le yì běn Zhōngwén shū.',
            vi: 'Tôi mượn bạn học một quyển sách tiếng Trung.',
          },
          {
            zh: '我明天把书还给她。',
            pinyin: 'Wǒ míngtiān bǎ shū huán gěi tā.',
            vi: 'Ngày mai tôi trả sách lại cho cô ấy.',
          },
        ],
        commonMistake:
          'Lưu ý "还" mang nghĩa "trả lại" đọc là huán, không phải hái.',
      },
      {
        pattern: '刚才 + Mệnh đề (quá khứ gần)',
        title: 'Dùng danh từ thời gian 刚才',
        explanation:
          '"刚才" là danh từ chỉ thời điểm vừa mới qua (vừa nãy), có thể đứng trước hoặc sau chủ ngữ.',
        examples: [
          {
            zh: '刚才他去教室找你了。',
            pinyin: 'Gāngcái tā qù jiàoshì zhǎo nǐ le.',
            vi: 'Vừa nãy anh ấy ra lớp học tìm bạn đấy.',
          },
          {
            zh: '我刚才忘记告诉你这件事了。',
            pinyin: 'Wǒ gāngcái wàngjì gàosu nǐ zhè jiàn shì le.',
            vi: 'Vừa nãy tôi quên nói việc này cho bạn.',
          },
        ],
        commonMistake:
          'Khác với "刚" (phó từ chỉ đứng sau chủ ngữ), "刚才" có thể đứng ngay đầu câu trước chủ ngữ.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Nhờ bạn giúp và mượn sách',
        speaker: 'Thu',
        zh: '不好意思，打扰一下，你能帮我一个忙吗？',
        pinyin: 'Bù hǎoyìsi, dǎrǎo yíxià, nǐ néng bāng wǒ yí ge máng ma?',
        vi: 'Ngại quá, làm phiền một chút, bạn có thể giúp tôi một tay được không?',
      },
      {
        scene: 'Tình huống 1 · Nhờ bạn giúp và mượn sách',
        speaker: 'Quân',
        zh: '当然可以，别客气！什么事？',
        pinyin: 'Dāngrán kěyǐ, bié kèqi! Shénme shì?',
        vi: 'Tất nhiên được, đừng khách sáo! Có chuyện gì thế?',
      },
      {
        scene: 'Tình huống 1 · Nhờ bạn giúp và mượn sách',
        speaker: 'Thu',
        zh: '我刚才忘记带书了，能不能借你的看一下？',
        pinyin: 'Wǒ gāngcái wàngjì dài shū le, néng bu néng jiè nǐ de kàn yíxià?',
        vi: 'Vừa nãy tôi quên mang sách rồi, mượn của bạn xem một chút được không?',
      },
      {
        scene: 'Tình huống 1 · Nhờ bạn giúp và mượn sách',
        speaker: 'Quân',
        zh: '没问题，拿去吧！记得明天上课前还给我就行。',
        pinyin: 'Méi wèntí, ná qù ba! Jìde míngtiān shàngkè qián huán gěi wǒ jiù xíng.',
        vi: 'Không vấn đề gì, cầm lấy đi! Nhớ trả lại tôi trước giờ học ngày mai là được.',
      },
      {
        scene: 'Tình huống 2 · Bàn về lịch hẹn ôn bài',
        speaker: 'Thu',
        zh: '太感谢了，明天我一定还你。对了，下午我们一起复习吧？',
        pinyin: 'Tài gǎnxiè le, míngtiān wǒ yídìng huán nǐ. Duì le, xiàwǔ wǒmen yìqǐ fùxí ba?',
        vi: 'Cảm ơn nhiều lắm, ngày mai tôi nhất định trả bạn. À đúng rồi, chiều nay chúng ta cùng ôn bài nhé?',
      },
      {
        scene: 'Tình huống 2 · Bàn về lịch hẹn ôn bài',
        speaker: 'Quân',
        zh: '我同意！麻烦你帮我问问小李去不去。',
        pinyin: 'Wǒ tóngyì! Máfan nǐ bāng wǒ wènwen Xiǎo Lǐ qù bu qù.',
        vi: 'Tôi đồng ý! Phiền bạn hỏi giúp tôi Tiểu Lý có đi không nhé.',
      },
      {
        scene: 'Tình huống 2 · Bàn về lịch hẹn ôn bài',
        speaker: 'Thu',
        zh: '好，那我们决定下午三点在教室见。',
        pinyin: 'Hǎo, nà wǒmen juédìng xiàwǔ sān diǎn zài jiàoshì jiàn.',
        vi: 'Được, vậy chúng ta quyết định ba giờ chiều gặp nhau ở phòng học.',
      },
      {
        scene: 'Tình huống 2 · Bàn về lịch hẹn ôn bài',
        speaker: 'Quân',
        zh: '一言为定！别忘记了。',
        pinyin: 'Yì yán wéi dìng! Bié wàngjì le.',
        vi: 'Cứ thế nhé! Đừng quên đấy.',
      },
    ],
    readingPassage: {
      title: '互相帮忙的好朋友',
      zh: '昨天我忘记带中文课本了，心里很着急。刚才遇到同学小王，我就不好意思地说：“打扰一下，你能帮我一个忙吗？”他马上同意把自己的书借给我，还笑着说：“别客气！”我答应他今天下午一定把书还给他。有这样愿意帮忙的朋友真好，我决定明天请他喝一杯热咖啡。',
      pinyin:
        'Zuótiān wǒ wàngjì dài Zhōngwén kèběn le, xīnlǐ hěn zháojí. Gāngcái yùdào tóngxué Xiǎo Wáng, wǒ jiù bù hǎoyìsi de shuō: “Dǎrǎo yíxià, nǐ néng bāng wǒ yí ge máng ma?” Tā mǎshàng tóngyì bǎ zìjǐ de shū jiè gěi wǒ, hái xiàozhe shuō: “Bié kèqi!” Wǒ dāying tā jīntiān xiàwǔ yídìng bǎ shū huán gěi tā. Yǒu zhèyàng yuànyì bāngmáng de péngyou zhēn hǎo, wǒ juédìng míngtiān qǐng tā hē yì bēi rè kāfēi.',
      vi: 'Hôm qua tôi quên mang sách giáo khoa tiếng Trung, trong lòng rất sốt ruột. Vừa nãy gặp bạn học Tiểu Vương, tôi ngại ngùng nói: "Làm phiền một chút, bạn có thể giúp tôi một tay không?" Anh ấy lập tức đồng ý cho tôi mượn sách của mình, còn cười nói: "Đừng khách sáo!" Tôi hứa với anh ấy chiều nay nhất định trả sách lại. Có người bạn sẵn lòng giúp đỡ như thế thật tốt, tôi quyết định ngày mai mời anh ấy uống một cốc cà phê nóng.',
      questions: [
        {
          question: 'Nhân vật "tôi" hứa khi nào sẽ trả sách cho Tiểu Vương?',
          options: ['Tối nay', 'Chiều nay', 'Sáng mai', 'Tuần sau'],
          answerIndex: 1,
          explanation: 'Trong bài viết: "我答应他今天下午一定把书还给他".',
        },
        {
          question: 'Nhân vật "tôi" quyết định làm gì vào ngày mai để cảm ơn?',
          options: [
            'Tặng hoa tươi',
            'Mời Tiểu Vương uống cà phê nóng',
            'Mua sách mới',
            'Giúp dọn phòng',
          ],
          answerIndex: 1,
          explanation: 'Câu cuối nói: "我决定明天请他喝一杯热咖啡".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['帮忙', '帮'],
        pinyins: ['bāngmáng', 'bāng'],
        difference:
          '"帮忙" là động từ ly hợp, KHÔNG đặt tân ngữ trực tiếp phía sau (chỉ nói 帮忙 hoặc 帮个忙). "帮" là động từ thường, đặt tân ngữ trực tiếp phía sau được (帮我, 帮妈妈).',
        examples: [
          {
            zh: '谢谢你过来帮忙。',
            pinyin: 'Xièxie nǐ guòlái bāngmáng.',
            vi: 'Cảm ơn bạn qua giúp đỡ.',
          },
          {
            zh: '你可以帮我买一瓶水吗？',
            pinyin: 'Nǐ kěyǐ bāng wǒ mǎi yì píng shuǐ ma?',
            vi: 'Bạn có thể giúp tôi mua một chai nước không?',
          },
        ],
      },
      {
        words: ['忘记', '记得'],
        pinyins: ['wàngjì', 'jìde'],
        difference:
          'Cặp từ trái nghĩa: "忘记" là quên, không nhớ ra; "记得" là vẫn còn nhớ rõ hoặc nhắc nhở đừng quên làm điều gì.',
        examples: [
          {
            zh: '我忘记带手机了。',
            pinyin: 'Wǒ wàngjì dài shǒujī le.',
            vi: 'Tôi quên mang điện thoại rồi.',
          },
          {
            zh: '记得明天按时还书。',
            pinyin: 'Jìde míngtiān ànshí huán shū.',
            vi: 'Nhớ ngày mai trả sách đúng hạn.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Cách nói lời nhờ vả lịch sự trong tiếng Trung',
      titleZh: '礼貌求助与说“客气”',
      content:
        'Người Trung Quốc thường mở đầu khi cần nhờ vả bằng "不好意思" (ngại quá), "打扰一下" (làm phiền chút) hoặc "麻烦你" (phiền bạn). Đáp lại lời cảm ơn giữa bạn bè, người ta rất hay nói "别客气" hoặc "没事儿" để thể hiện sự gần gũi.',
      tips: [
        'Phân biệt hai cách đọc của chữ 还: hái (vẫn còn) và huán (trả lại).',
        'Đừng bao giờ nói "帮忙我"; hãy nói "帮我" hoặc "帮我一个忙".',
        'Khi nhờ người lạ, thêm "请问" hoặc "您" sẽ tạo ấn tượng rất tốt.',
      ],
    },
    quiz: [
      {
        question: 'Câu nào sau đây ĐÚNG ngữ pháp?',
        options: ['你能帮忙我吗？', '你能帮我一个忙吗？', '你麻烦帮我忙吗？', '我向他还了书。'],
        answerIndex: 1,
        explanation: 'Không đặt tân ngữ trực tiếp sau "帮忙"; phải tách thành "帮我一个忙".',
      },
      {
        question: 'Phiên âm đúng của "还" trong "把书还给你" là:',
        options: ['hái', 'huán', 'huàn', 'bān'],
        answerIndex: 1,
        explanation: 'Mang nghĩa trả lại đồ vật đọc là "huán".',
      },
      {
        question: 'Cụm từ nào dùng để mở đầu lịch sự khi làm phiền ai?',
        options: ['别客气', '刚才', '打扰一下', '我同意'],
        answerIndex: 2,
        explanation: '"打扰一下" nghĩa là xin làm phiền một chút.',
      },
      {
        question: 'Từ trái nghĩa với "忘记" là:',
        options: ['决定', '记得', '一定', '借'],
        answerIndex: 1,
        explanation: '"忘记" (quên) trái nghĩa với "记得" (nhớ).',
      },
      {
        question: '"刚才" là từ loại gì và đặt ở đâu?',
        options: [
          'Chỉ đứng sau động từ',
          'Danh từ thời gian, đứng trước hoặc sau chủ ngữ',
          'Phó từ chỉ đặt trước tính từ',
          'Lượng từ',
        ],
        answerIndex: 1,
        explanation: '"刚才" là danh từ chỉ thời gian vừa mới qua.',
      },
    ],
  },

  // ==================== BÀI 19 ====================
  {
    id: 'hsk2-u19',
    level: 2,
    unit: 19,
    chapter: 4,
    chapterTitle: 'Giao tiếp xã hội & Đời sống hiện đại',
    title: 'Thói quen dùng điện thoại',
    titleZh: '每天别看太长时间手机',
    titlePinyin: 'Měitiān bié kàn tài cháng shíjiān shǒujī',
    description:
      'Bàn về việc dùng điện thoại hợp lý: sạc pin, màn hình, tắt máy, gửi và trả lời tin nhắn, xem video, bảo vệ mắt và giảm bớt thời gian lên mạng.',
    vocabulary: [
      {
        hanzi: '屏幕',
        pinyin: 'píngmù',
        meaning: 'màn hình',
        pos: 'Danh từ',
        collocations: [
          { zh: '看屏幕', pinyin: 'kàn píngmù', vi: 'nhìn màn hình' },
          { zh: '大屏幕', pinyin: 'dà píngmù', vi: 'màn hình lớn' },
        ],
        exampleZh: '长时间看屏幕对眼睛不好。',
        examplePinyin: 'Cháng shíjiān kàn píngmù duì yǎnjing bù hǎo.',
        exampleVi: 'Nhìn màn hình lâu không tốt cho mắt.',
      },
      {
        hanzi: '充电',
        pinyin: 'chōngdiàn',
        meaning: 'sạc pin',
        pos: 'Động từ',
        collocations: [
          { zh: '给手机充电', pinyin: 'gěi shǒujī chōngdiàn', vi: 'sạc pin cho điện thoại' },
          { zh: '正在充电', pinyin: 'zhèngzài chōngdiàn', vi: 'đang sạc pin' },
        ],
        exampleZh: '我的手机没电了，需要充电。',
        examplePinyin: 'Wǒ de shǒujī méi diàn le, xūyào chōngdiàn.',
        exampleVi: 'Điện thoại của tôi hết pin rồi, cần sạc pin.',
      },
      {
        hanzi: '声音',
        pinyin: 'shēngyīn',
        meaning: 'âm thanh, giọng nói',
        pos: 'Danh từ',
        collocations: [
          { zh: '声音太大', pinyin: 'shēngyīn tài dà', vi: 'âm thanh lớn quá' },
          { zh: '调小声音', pinyin: 'tiáo xiǎo shēngyīn', vi: 'giảm nhỏ âm lượng' },
        ],
        exampleZh: '在教室里请把手机声音关小。',
        examplePinyin: 'Zài jiàoshì lǐ qǐng bǎ shǒujī shēngyīn guān xiǎo.',
        exampleVi: 'Trong phòng học vui lòng vặn nhỏ tiếng điện thoại.',
      },
      {
        hanzi: '关机',
        pinyin: 'guānjī',
        meaning: 'tắt máy',
        pos: 'Động từ',
        collocations: [
          { zh: '睡觉前关机', pinyin: 'shuìjiào qián guānjī', vi: 'tắt máy trước khi ngủ' },
          { zh: '手机关机', pinyin: 'shǒujī guānjī', vi: 'điện thoại tắt nguồn' },
        ],
        exampleZh: '考试的时候必须把手机关机。',
        examplePinyin: 'Kǎoshì de shíhou bìxū bǎ shǒujī guānjī.',
        exampleVi: 'Lúc thi bắt buộc phải tắt nguồn điện thoại.',
      },
      {
        hanzi: '消息',
        pinyin: 'xiāoxi',
        meaning: 'tin nhắn, tin tức',
        pos: 'Danh từ',
        collocations: [
          { zh: '发消息', pinyin: 'fā xiāoxi', vi: 'gửi tin nhắn' },
          { zh: '好消息', pinyin: 'hǎo xiāoxi', vi: 'tin tốt' },
        ],
        exampleZh: '我给你发了一个好消息。',
        examplePinyin: 'Wǒ gěi nǐ fā le yí ge hǎo xiāoxi.',
        exampleVi: 'Tôi gửi cho bạn một tin tốt rồi đấy.',
      },
      {
        hanzi: '短信',
        pinyin: 'duǎnxìn',
        meaning: 'tin nhắn ngắn',
        pos: 'Danh từ',
        collocations: [
          { zh: '发短信', pinyin: 'fā duǎnxìn', vi: 'gửi tin nhắn ngắn' },
          { zh: '收到短信', pinyin: 'shōudào duǎnxìn', vi: 'nhận được tin nhắn' },
        ],
        exampleZh: '有急事可以给我发短信。',
        examplePinyin: 'Yǒu jíshì kěyǐ gěi wǒ fā duǎnxìn.',
        exampleVi: 'Có việc gấp có thể gửi tin nhắn ngắn cho tôi.',
      },
      {
        hanzi: '发',
        pinyin: 'fā',
        meaning: 'gửi (tin nhắn, email)',
        pos: 'Động từ',
        collocations: [
          { zh: '发照片', pinyin: 'fā zhàopiàn', vi: 'gửi ảnh' },
          { zh: '发视频', pinyin: 'fā shìpín', vi: 'gửi video' },
        ],
        exampleZh: '拍完照记得把照片发给我。',
        examplePinyin: 'Pāi wán zhào jìde bǎ zhàopiàn fā gěi wǒ.',
        exampleVi: 'Chụp ảnh xong nhớ gửi ảnh cho tôi nhé.',
      },
      {
        hanzi: '回',
        pinyin: 'huí',
        meaning: 'trả lời, quay về',
        pos: 'Động từ',
        collocations: [
          { zh: '回消息', pinyin: 'huí xiāoxi', vi: 'trả lời tin nhắn' },
          { zh: '回电话', pinyin: 'huí diànhuà', vi: 'gọi lại' },
        ],
        exampleZh: '刚才在开会，没来得及回消息。',
        examplePinyin: 'Gāngcái zài kāihuì, méi láidejí huí xiāoxi.',
        exampleVi: 'Vừa nãy đang họp, không kịp trả lời tin nhắn.',
      },
      {
        hanzi: '上网',
        pinyin: 'shàngwǎng',
        meaning: 'lên mạng',
        pos: 'Động từ',
        collocations: [
          { zh: '上网查资料', pinyin: 'shàngwǎng chá zīliào', vi: 'lên mạng tra tài liệu' },
          { zh: '别总上网', pinyin: 'bié zǒng shàngwǎng', vi: 'đừng suốt ngày lên mạng' },
        ],
        exampleZh: '我每天晚上上网学习汉语。',
        examplePinyin: 'Wǒ měitiān wǎnshang shàngwǎng xuéxí Hànyǔ.',
        exampleVi: 'Mỗi tối tôi lên mạng học tiếng Trung.',
      },
      {
        hanzi: '视频',
        pinyin: 'shìpín',
        meaning: 'video',
        pos: 'Danh từ',
        collocations: [
          { zh: '看视频', pinyin: 'kàn shìpín', vi: 'xem video' },
          { zh: '拍视频', pinyin: 'pāi shìpín', vi: 'quay video' },
        ],
        exampleZh: '他喜欢在手机上看短视频。',
        examplePinyin: 'Tā xǐhuan zài shǒujī shang kàn duǎn shìpín.',
        exampleVi: 'Anh ấy thích xem video ngắn trên điện thoại.',
      },
      {
        hanzi: '保护',
        pinyin: 'bǎohù',
        meaning: 'bảo vệ',
        pos: 'Động từ',
        collocations: [
          { zh: '保护眼睛', pinyin: 'bǎohù yǎnjing', vi: 'bảo vệ mắt' },
          { zh: '保护身体', pinyin: 'bǎohù shēntǐ', vi: 'bảo vệ sức khỏe' },
        ],
        exampleZh: '少看手机可以保护眼睛。',
        examplePinyin: 'Shǎo kàn shǒujī kěyǐ bǎohù yǎnjing.',
        exampleVi: 'Xem điện thoại ít đi có thể bảo vệ mắt.',
      },
      {
        hanzi: '减少',
        pinyin: 'jiǎnshǎo',
        meaning: 'giảm bớt',
        pos: 'Động từ',
        collocations: [
          { zh: '减少时间', pinyin: 'jiǎnshǎo shíjiān', vi: 'giảm bớt thời gian' },
          { zh: '减少上网', pinyin: 'jiǎnshǎo shàngwǎng', vi: 'giảm lên mạng' },
        ],
        exampleZh: '我要减少每天玩儿手机的时间。',
        examplePinyin: 'Wǒ yào jiǎnshǎo měitiān wánr shǒujī de shíjiān.',
        exampleVi: 'Tôi muốn giảm bớt thời gian chơi điện thoại mỗi ngày.',
      },
    ],
    grammar: [
      {
        pattern: '别 + Động từ + 太 + Tính từ / 太长时间',
        title: 'Khuyên nhủ tránh làm quá mức',
        explanation:
          'Kết hợp "别" với "太 + Tính từ" để nhắc nhở ai không nên làm việc gì quá lâu, quá lớn hoặc quá muộn.',
        examples: [
          {
            zh: '每天别看太长时间手机。',
            pinyin: 'Měitiān bié kàn tài cháng shíjiān shǒujī.',
            vi: 'Mỗi ngày đừng xem điện thoại quá lâu.',
          },
          {
            zh: '晚上声音别放太大。',
            pinyin: 'Wǎnshang shēngyīn bié fàng tài dà.',
            vi: 'Buổi tối đừng mở âm thanh lớn quá.',
          },
        ],
        commonMistake:
          'Thời lượng "太长时间" đặt giữa động từ "看" và tân ngữ "手机", tự nhiên hơn là đặt ở cuối câu.',
      },
      {
        pattern: '一边 + Động từ 1，一边 + Động từ 2',
        title: 'Làm hai việc cùng lúc',
        explanation:
          'Dùng "一边…一边…" khi một người đồng thời thực hiện hai hành động (ví dụ: vừa ăn cơm vừa xem video).',
        examples: [
          {
            zh: '别一边吃饭一边看手机。',
            pinyin: 'Bié yìbiān chīfàn yìbiān kàn shǒujī.',
            vi: 'Đừng vừa ăn cơm vừa xem điện thoại.',
          },
          {
            zh: '我喜欢一边听音乐一边休息。',
            pinyin: 'Wǒ xǐhuan yìbiān tīng yīnyuè yìbiān xiūxi.',
            vi: 'Tôi thích vừa nghe nhạc vừa nghỉ ngơi.',
          },
        ],
        commonMistake:
          'Chỉ dùng khi cùng một chủ ngữ thực hiện hai hành động cùng lúc.',
      },
      {
        pattern: '给 + Người + 发 / 回 + 消息',
        title: 'Dùng giới từ 给 với hành động liên lạc',
        explanation:
          'Đặt "给 + Người" ngay trước động từ "发", "回" hoặc "充电" để chỉ đối tượng nhận tác động.',
        examples: [
          {
            zh: '到家以后给我发一条消息。',
            pinyin: 'Dào jiā yǐhòu gěi wǒ fā yì tiáo xiāoxi.',
            vi: 'Về đến nhà rồi gửi cho tôi một tin nhắn nhé.',
          },
          {
            zh: '我需要先给手机充电。',
            pinyin: 'Wǒ xūyào xiān gěi shǒujī chōngdiàn.',
            vi: 'Tôi cần sạc pin cho điện thoại trước.',
          },
        ],
        commonMistake:
          'Không nói "充电我的手机" theo kiểu tiếng Việt; đúng phải là "给手机充电".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Nhắc nhở bảo vệ mắt khi dùng điện thoại',
        speaker: 'Mẹ',
        zh: '你又在看视频呢！每天别看太长时间手机。',
        pinyin: 'Nǐ yòu zài kàn shìpín ne! Měitiān bié kàn tài cháng shíjiān shǒujī.',
        vi: 'Con lại đang xem video đấy à! Mỗi ngày đừng xem điện thoại quá lâu.',
      },
      {
        scene: 'Tình huống 1 · Nhắc nhở bảo vệ mắt khi dùng điện thoại',
        speaker: 'Nam',
        zh: '妈，我刚才在上网查学习资料呢。',
        pinyin: 'Mā, wǒ gāngcái zài shàngwǎng chá xuéxí zīliào ne.',
        vi: 'Mẹ ơi, vừa nãy con đang lên mạng tra tài liệu học mà.',
      },
      {
        scene: 'Tình huống 1 · Nhắc nhở bảo vệ mắt khi dùng điện thoại',
        speaker: 'Mẹ',
        zh: '眼睛要学会保护，晚上声音也别开太大。',
        pinyin: 'Yǎnjing yào xuéhuì bǎohù, wǎnshang shēngyīn yě bié kāi tài dà.',
        vi: 'Phải biết bảo vệ mắt chứ, buổi tối âm lượng cũng đừng mở lớn quá.',
      },
      {
        scene: 'Tình huống 1 · Nhắc nhở bảo vệ mắt khi dùng điện thoại',
        speaker: 'Nam',
        zh: '知道啦，我决定以后减少上网时间。',
        pinyin: 'Zhīdào la, wǒ juédìng yǐhòu jiǎnshǎo shàngwǎng shíjiān.',
        vi: 'Con biết rồi, con quyết định sau này giảm bớt thời gian lên mạng.',
      },
      {
        scene: 'Tình huống 2 · Điện thoại hết pin và gửi tin nhắn',
        speaker: 'Nam',
        zh: '糟糕，手机快没电关机了，我得去充电。',
        pinyin: 'Zāogāo, shǒujī kuài méi diàn guānjī le, wǒ děi qù chōngdiàn.',
        vi: 'Chết rồi, điện thoại sắp hết pin tắt máy rồi, con phải đi sạc pin.',
      },
      {
        scene: 'Tình huống 2 · Điện thoại hết pin và gửi tin nhắn',
        speaker: 'Mẹ',
        zh: '别一边充电一边看屏幕，那样很不安全。',
        pinyin: 'Bié yìbiān chōngdiàn yìbiān kàn píngmù, nàyàng hěn bù ānquán.',
        vi: 'Đừng vừa sạc pin vừa nhìn màn hình, như thế rất không an toàn.',
      },
      {
        scene: 'Tình huống 2 · Điện thoại hết pin và gửi tin nhắn',
        speaker: 'Nam',
        zh: '好，我先给朋友回一条短信，然后就放下。',
        pinyin: 'Hǎo, wǒ xiān gěi péngyou huí yì tiáo duǎnxìn, ránhòu jiù fàngxià.',
        vi: 'Vâng, con trả lời tin nhắn cho bạn trước một cái rồi đặt xuống ngay.',
      },
      {
        scene: 'Tình huống 2 · Điện thoại hết pin và gửi tin nhắn',
        speaker: 'Mẹ',
        zh: '早点儿休息，睡觉前把消息声音关掉。',
        pinyin: 'Zǎodiǎnr xiūxi, shuìjiào qián bǎ xiāoxi shēngyīn guāndiào.',
        vi: 'Nghỉ sớm đi con, trước khi ngủ tắt tiếng tin nhắn đi nhé.',
      },
    ],
    readingPassage: {
      title: '健康使用手机',
      zh: '手机让我们的生活非常方便，可以上网学习、看视频，还可以随时给家人发消息或者短信。可是如果每天看屏幕太久，对眼睛很不好。我也改掉了一边吃饭一边回消息的习惯。晚上睡觉前，我把手机放在客厅充电，或者直接关机。减少用手机的时间，才能更好地保护眼睛和身体。',
      pinyin:
        'Shǒujī ràng wǒmen de shēnghuó fēicháng fāngbiàn, kěyǐ shàngwǎng xuéxí, kàn shìpín, hái kěyǐ suíshí gěi jiārén fā xiāoxi huòzhě duǎnxìn. Kěshì rúguǒ měitiān kàn píngmù tài jiǔ, duì yǎnjing hěn bù hǎo. Wǒ yě gǎidiào le yìbiān chīfàn yìbiān huí xiāoxi de xíguàn. Wǎnshang shuìjiào qián, wǒ bǎ shǒujī fàng zài kètīng chōngdiàn, huòzhě zhíjiē guānjī. Jiǎnshǎo yòng shǒujī de shíjiān, cái néng gèng hǎo de bǎohù yǎnjing hé shēntǐ.',
      vi: 'Điện thoại giúp cuộc sống chúng ta rất tiện lợi, có thể lên mạng học tập, xem video, còn có thể gửi tin nhắn cho gia đình bất cứ lúc nào. Nhưng nếu mỗi ngày nhìn màn hình quá lâu thì rất không tốt cho mắt. Tôi cũng bỏ thói quen vừa ăn cơm vừa trả lời tin nhắn rồi. Buổi tối trước khi ngủ, tôi đặt điện thoại ở phòng khách sạc pin, hoặc tắt máy luôn. Giảm bớt thời gian dùng điện thoại mới bảo vệ mắt và sức khỏe tốt hơn được.',
      questions: [
        {
          question: 'Nhân vật "tôi" đã bỏ được thói quen nào?',
          options: [
            'Xem video sáng sớm',
            'Vừa ăn cơm vừa trả lời tin nhắn',
            'Tắt máy trước khi ngủ',
            'Sạc pin ở phòng khách',
          ],
          answerIndex: 1,
          explanation: 'Trong bài viết: "我也改掉了一边吃饭一边回消息的习惯".',
        },
        {
          question: 'Buổi tối trước khi ngủ, nhân vật "tôi" đặt điện thoại ở đâu sạc pin?',
          options: ['Trên giường', 'Trong nhà bếp', 'Ở phòng khách', 'Trên ban công'],
          answerIndex: 2,
          explanation: 'Bài đọc nói: "我把手机放在客厅充电".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['消息', '短信'],
        pinyins: ['xiāoxi', 'duǎnxìn'],
        difference:
          '"消息" là tin tức hoặc tin nhắn qua ứng dụng trò chuyện (微信消息). "短信" là tin nhắn SMS gửi qua mạng di động truyền thống (lượng từ chung: 条).',
        examples: [
          {
            zh: '他刚才给我发了一条好消息。',
            pinyin: 'Tā gāngcái gěi wǒ fā le yì tiáo hǎo xiāoxi.',
            vi: 'Anh ấy vừa gửi cho tôi một tin tốt.',
          },
          {
            zh: '银行给我发了取钱短信。',
            pinyin: 'Yínháng gěi wǒ fā le qǔqián duǎnxìn.',
            vi: 'Ngân hàng gửi tin nhắn SMS rút tiền cho tôi.',
          },
        ],
      },
      {
        words: ['关机', '声音'],
        pinyins: ['guānjī', 'shēngyīn'],
        difference:
          '"关机" là động từ tắt hẳn nguồn thiết bị (điện thoại, máy tính). Khi chỉ muốn im lặng mà vẫn nhận tin nhắn, người ta nói "把声音关掉" (tắt âm thanh).',
        examples: [
          {
            zh: '飞机起飞前请把手机关机。',
            pinyin: 'Fēijī qǐfēi qián qǐng bǎ shǒujī guānjī.',
            vi: 'Trước khi máy bay cất cánh vui lòng tắt nguồn điện thoại.',
          },
          {
            zh: '开会的时候请把声音关小一点儿。',
            pinyin: 'Kāihuì de shíhou qǐng bǎ shēngyīn guān xiǎo yìdiǎnr.',
            vi: 'Lúc họp vui lòng vặn nhỏ âm thanh một chút.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Thói quen sử dụng điện thoại nơi công cộng',
      titleZh: '公共场合使用手机的礼貌',
      content:
        'Trên tàu điện ngầm, thư viện hay phòng họp ở Trung Quốc, người ta khuyến khích đeo tai nghe hoặc vặn nhỏ âm lượng khi xem video để giữ không gian chung yên tĩnh. Việc giảm thời gian nhìn màn hình trước khi ngủ cũng được nhiều người trẻ áp dụng để ngủ ngon hơn.',
      tips: [
        'Lượng từ chuẩn cho một tin nhắn là "条" (一条消息, 一条短信).',
        'Khi pin điện thoại sắp cạn, nói tự nhiên nhất là "我的手机快没电了" (điện thoại tôi sắp hết pin rồi).',
        'Hạn chế dùng điện thoại 30 phút trước khi ngủ để bảo vệ mắt và ngủ ngon hơn.',
      ],
    },
    quiz: [
      {
        question: 'Lượng từ nào đi đúng với "消息" và "短信"?',
        options: ['个', '条', '份', '张'],
        answerIndex: 1,
        explanation: 'Tin nhắn dùng lượng từ "条" (一条消息 / 一条短信).',
      },
      {
        question: 'Câu nào diễn đạt đúng "sạc pin cho điện thoại"?',
        options: ['充电手机', '给手机充电', '手机充电我', '发充电手机'],
        answerIndex: 1,
        explanation: 'Cấu trúc chuẩn là "给 + thiết bị + 充电".',
      },
      {
        question: 'Câu nào khuyên đúng "Đừng vừa ăn vừa xem điện thoại"?',
        options: [
          '别一边吃饭一边看手机。',
          '别看手机一边吃饭。',
          '一边吃饭别看一边手机。',
          '别吃饭又看手机一边。',
        ],
        answerIndex: 0,
        explanation: 'Dùng "一边 + V1 + 一边 + V2" diễn tả hai việc đồng thời.',
      },
      {
        question: 'Muốn giảm bớt thời gian nhìn màn hình, dùng động từ nào?',
        options: ['保护', '减少', '充电', '关机'],
        answerIndex: 1,
        explanation: '"减少" nghĩa là giảm bớt.',
      },
      {
        question: '"保护眼睛" nghĩa là gì?',
        options: ['Tắt màn hình', 'Gửi tin nhắn', 'Bảo vệ mắt', 'Giảm âm lượng'],
        answerIndex: 2,
        explanation: '"保护" là bảo vệ, "眼睛" là mắt.',
      },
    ],
  },

  // ==================== BÀI 20 ====================
  {
    id: 'hsk2-u20',
    level: 2,
    unit: 20,
    chapter: 4,
    chapterTitle: 'Giao tiếp xã hội & Đời sống hiện đại',
    title: 'Dự định kỳ nghỉ & Tổng kết',
    titleZh: '寒假我打算去旅游',
    titlePinyin: 'Hánjià wǒ dǎsuàn qù lǚyóu',
    description:
      'Tổng kết chặng đường HSK 2: lập kế hoạch cho kỳ nghỉ đông và nghỉ hè, tham quan ngắm phong cảnh, nhìn lại sự tiến bộ, trình độ và tiếp tục luyện tập.',
    vocabulary: [
      {
        hanzi: '寒假',
        pinyin: 'hánjià',
        meaning: 'kỳ nghỉ đông',
        pos: 'Danh từ',
        collocations: [
          { zh: '过寒假', pinyin: 'guò hánjià', vi: 'đón kỳ nghỉ đông' },
          { zh: '今年寒假', pinyin: 'jīnnián hánjià', vi: 'kỳ nghỉ đông năm nay' },
        ],
        exampleZh: '寒假我打算去北方看雪。',
        examplePinyin: 'Hánjià wǒ dǎsuàn qù běifāng kàn xuě.',
        exampleVi: 'Kỳ nghỉ đông tôi dự định đi miền Bắc ngắm tuyết.',
      },
      {
        hanzi: '暑假',
        pinyin: 'shǔjià',
        meaning: 'kỳ nghỉ hè',
        pos: 'Danh từ',
        collocations: [
          { zh: '暑假计划', pinyin: 'shǔjià jìhuà', vi: 'kế hoạch nghỉ hè' },
          { zh: '放暑假', pinyin: 'fàng shǔjià', vi: 'bắt đầu nghỉ hè' },
        ],
        exampleZh: '暑假我们准备去海边玩儿。',
        examplePinyin: 'Shǔjià wǒmen zhǔnbèi qù hǎibiān wánr.',
        exampleVi: 'Kỳ nghỉ hè chúng tôi chuẩn bị ra biển chơi.',
      },
      {
        hanzi: '打算',
        pinyin: 'dǎsuàn',
        meaning: 'dự định',
        pos: 'Động từ',
        collocations: [
          { zh: '有什么打算', pinyin: 'yǒu shénme dǎsuàn', vi: 'có dự định gì' },
          { zh: '打算去旅游', pinyin: 'dǎsuàn qù lǚyóu', vi: 'dự định đi du lịch' },
        ],
        exampleZh: '这个假期你打算去哪儿？',
        examplePinyin: 'Zhège jiàqī nǐ dǎsuàn qù nǎr?',
        exampleVi: 'Kỳ nghỉ này bạn dự định đi đâu?',
      },
      {
        hanzi: '计划',
        pinyin: 'jìhuà',
        meaning: 'kế hoạch',
        pos: 'Danh từ',
        collocations: [
          { zh: '学习计划', pinyin: 'xuéxí jìhuà', vi: 'kế hoạch học tập' },
          { zh: '做计划', pinyin: 'zuò jìhuà', vi: 'lập kế hoạch' },
        ],
        exampleZh: '提前做计划会让旅行更顺利。',
        examplePinyin: 'Tíqián zuò jìhuà huì ràng lǚxíng gèng shùnlì.',
        exampleVi: 'Lập kế hoạch trước sẽ giúp chuyến đi thuận lợi hơn.',
      },
      {
        hanzi: '参观',
        pinyin: 'cānguān',
        meaning: 'tham quan',
        pos: 'Động từ',
        collocations: [
          { zh: '参观博物馆', pinyin: 'cānguān bówùguǎn', vi: 'tham quan bảo tàng' },
          { zh: '去参观', pinyin: 'qù cānguān', vi: 'đi tham quan' },
        ],
        exampleZh: '明天上午我们去参观博物馆。',
        examplePinyin: 'Míngtiān shàngwǔ wǒmen qù cānguān bówùguǎn.',
        exampleVi: 'Sáng mai chúng tôi đi tham quan bảo tàng.',
      },
      {
        hanzi: '风景',
        pinyin: 'fēngjǐng',
        meaning: 'phong cảnh',
        pos: 'Danh từ',
        collocations: [
          { zh: '风景真美', pinyin: 'fēngjǐng zhēn měi', vi: 'phong cảnh đẹp thật' },
          { zh: '看风景', pinyin: 'kàn fēngjǐng', vi: 'ngắm phong cảnh' },
        ],
        exampleZh: '这里的山和水风景非常漂亮。',
        examplePinyin: 'Zhèlǐ de shān hé shuǐ fēngjǐng fēicháng piàoliang.',
        exampleVi: 'Phong cảnh núi và nước nơi đây vô cùng đẹp.',
      },
      {
        hanzi: '提高',
        pinyin: 'tígāo',
        meaning: 'nâng cao',
        pos: 'Động từ',
        collocations: [
          { zh: '提高水平', pinyin: 'tígāo shuǐpíng', vi: 'nâng cao trình độ' },
          { zh: '提高成绩', pinyin: 'tígāo chéngjì', vi: 'nâng cao điểm số' },
        ],
        exampleZh: '多听多说可以提高汉语水平。',
        examplePinyin: 'Duō tīng duō shuō kěyǐ tígāo Hànyǔ shuǐpíng.',
        exampleVi: 'Nghe nhiều nói nhiều có thể nâng cao trình độ tiếng Trung.',
      },
      {
        hanzi: '进步',
        pinyin: 'jìnbù',
        meaning: 'tiến bộ',
        pos: 'Động từ',
        collocations: [
          { zh: '进步很大', pinyin: 'jìnbù hěn dà', vi: 'tiến bộ rất lớn' },
          { zh: '进步很快', pinyin: 'jìnbù hěn kuài', vi: 'tiến bộ rất nhanh' },
        ],
        exampleZh: '这一学期你的汉语进步很大！',
        examplePinyin: 'Zhè yì xuéqī nǐ de Hànyǔ jìnbù hěn dà!',
        exampleVi: 'Học kỳ này tiếng Trung của bạn tiến bộ lớn thật đấy!',
      },
      {
        hanzi: '练习',
        pinyin: 'liànxí',
        meaning: 'luyện tập',
        pos: 'Động từ',
        collocations: [
          { zh: '练习写字', pinyin: 'liànxí xiězì', vi: 'luyện viết chữ' },
          { zh: '每天练习', pinyin: 'měitiān liànxí', vi: 'luyện tập mỗi ngày' },
        ],
        exampleZh: '我每天都练习说半小时汉语。',
        examplePinyin: 'Wǒ měitiān dōu liànxí shuō bàn xiǎoshí Hànyǔ.',
        exampleVi: 'Ngày nào tôi cũng luyện nói tiếng Trung nửa tiếng.',
      },
      {
        hanzi: '水平',
        pinyin: 'shuǐpíng',
        meaning: 'trình độ',
        pos: 'Danh từ',
        collocations: [
          { zh: '汉语水平', pinyin: 'Hànyǔ shuǐpíng', vi: 'trình độ tiếng Trung' },
          { zh: '水平很高', pinyin: 'shuǐpíng hěn gāo', vi: 'trình độ rất cao' },
        ],
        exampleZh: '她的汉语水平比去年高多了。',
        examplePinyin: 'Tā de Hànyǔ shuǐpíng bǐ qùnián gāo duō le.',
        exampleVi: 'Trình độ tiếng Trung của cô ấy cao hơn năm ngoái nhiều.',
      },
      {
        hanzi: '收获',
        pinyin: 'shōuhuò',
        meaning: 'thu hoạch, kết quả đạt được',
        pos: 'Danh từ',
        collocations: [
          { zh: '很多收获', pinyin: 'hěn duō shōuhuò', vi: 'rất nhiều thu hoạch' },
          { zh: '最大的收获', pinyin: 'zuì dà de shōuhuò', vi: 'thành quả lớn nhất' },
        ],
        exampleZh: '学完二级课程，我有很多收获。',
        examplePinyin: 'Xué wán èrjí kèchéng, wǒ yǒu hěn duō shōuhuò.',
        exampleVi: 'Học xong chương trình cấp 2, tôi thu được rất nhiều điều.',
      },
      {
        hanzi: '继续',
        pinyin: 'jìxù',
        meaning: 'tiếp tục',
        pos: 'Động từ',
        collocations: [
          { zh: '继续努力', pinyin: 'jìxù nǔlì', vi: 'tiếp tục cố gắng' },
          { zh: '继续学习', pinyin: 'jìxù xuéxí', vi: 'tiếp tục học' },
        ],
        exampleZh: '加油，我们要继续学习三级！',
        examplePinyin: 'Jiāyóu, wǒmen yào jìxù xuéxí sānjí!',
        exampleVi: 'Cố lên, chúng ta sẽ tiếp tục học cấp 3!',
      },
    ],
    grammar: [
      {
        pattern: '打算 / 计划 + Động từ',
        title: 'Nêu dự định và kế hoạch tương lai',
        explanation:
          'Dùng "打算" cho dự định tự nhiên hằng ngày, dùng "计划" cho kế hoạch có sắp xếp rõ ràng hơn (có thể làm cả danh từ và động từ).',
        examples: [
          {
            zh: '寒假我打算去旅游。',
            pinyin: 'Hánjià wǒ dǎsuàn qù lǚyóu.',
            vi: 'Kỳ nghỉ đông tôi dự định đi du lịch.',
          },
          {
            zh: '我计划每天练习二十个汉字。',
            pinyin: 'Wǒ jìhuà měitiān liànxí èrshí ge Hànzì.',
            vi: 'Tôi lên kế hoạch mỗi ngày luyện hai mươi chữ Hán.',
          },
        ],
        commonMistake:
          '"打算" và "计划" đứng trước động từ hành động; khi làm danh từ thì nói "做一个计划" (lập một kế hoạch).',
      },
      {
        pattern: '只要……，就……',
        title: 'Câu điều kiện đủ "chỉ cần… thì…"',
        explanation:
          'Dùng để nhấn mạnh một điều kiện duy nhất đủ để đạt kết quả mong muốn trong học tập hoặc cuộc sống.',
        examples: [
          {
            zh: '只要继续练习，水平就会提高。',
            pinyin: 'Zhǐyào jìxù liànxí, shuǐpíng jiù huì tígāo.',
            vi: 'Chỉ cần tiếp tục luyện tập thì trình độ sẽ nâng cao.',
          },
          {
            zh: '只要认真准备，考试就没问题。',
            pinyin: 'Zhǐyào rènzhēn zhǔnbèi, kǎoshì jiù méi wèntí.',
            vi: 'Chỉ cần chuẩn bị nghiêm túc thì thi cử sẽ ổn thôi.',
          },
        ],
        commonMistake:
          'Đi cặp đúng là "只要……就……", không nhầm sang "只有……才……" ở cấp độ HSK 2.',
      },
      {
        pattern: '比 + Mốc thời gian trước + Tính từ + 多了',
        title: 'Tổng kết sự tiến bộ so với trước đây',
        explanation:
          'Kết hợp câu so sánh với mốc thời gian quá khứ (比去年, 比以前) và "多了" để nhấn mạnh sự thay đổi lớn.',
        examples: [
          {
            zh: '我的汉语比去年进步多了。',
            pinyin: 'Wǒ de Hànyǔ bǐ qùnián jìnbù duō le.',
            vi: 'Tiếng Trung của tôi tiến bộ hơn năm ngoái nhiều.',
          },
          {
            zh: '现在的水平比以前高多了。',
            pinyin: 'Xiànzài de shuǐpíng bǐ yǐqián gāo duō le.',
            vi: 'Trình độ hiện tại cao hơn trước đây nhiều.',
          },
        ],
        commonMistake:
          'Tránh thêm "很" trước "高" hoặc "进步" trong câu so sánh với "比".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chia sẻ dự định kỳ nghỉ đông',
        speaker: 'Khang',
        zh: '快放寒假了，你有什么打算？',
        pinyin: 'Kuài fàng hánjià le, nǐ yǒu shénme dǎsuàn?',
        vi: 'Sắp được nghỉ đông rồi, bạn có dự định gì chưa?',
      },
      {
        scene: 'Tình huống 1 · Chia sẻ dự định kỳ nghỉ đông',
        speaker: 'Trang',
        zh: '寒假我打算去旅游，顺便参观几个博物馆。',
        pinyin: 'Hánjià wǒ dǎsuàn qù lǚyóu, shùnbiàn cānguān jǐ ge bówùguǎn.',
        vi: 'Kỳ nghỉ đông tôi dự định đi du lịch, tiện thể tham quan mấy bảo tàng.',
      },
      {
        scene: 'Tình huống 1 · Chia sẻ dự định kỳ nghỉ đông',
        speaker: 'Khang',
        zh: '那太棒了！那里的风景一定很漂亮。',
        pinyin: 'Nà tài bàng le! Nàlǐ de fēngjǐng yídìng hěn piàoliang.',
        vi: 'Tuyệt quá! Phong cảnh ở đó nhất định rất đẹp.',
      },
      {
        scene: 'Tình huống 1 · Chia sẻ dự định kỳ nghỉ đông',
        speaker: 'Trang',
        zh: '对啊，我已经做好计划了。你呢？暑假有什么想法？',
        pinyin: 'Duì a, wǒ yǐjīng zuò hǎo jìhuà le. Nǐ ne? Shǔjià yǒu shénme xiǎngfǎ?',
        vi: 'Đúng rồi, tôi lập xong kế hoạch rồi. Còn bạn? Kỳ nghỉ hè có ý định gì chưa?',
      },
      {
        scene: 'Tình huống 2 · Nhìn lại thành quả và tiếp tục học',
        speaker: 'Khang',
        zh: '我想继续练习汉语，提高口语水平。',
        pinyin: 'Wǒ xiǎng jìxù liànxí Hànyǔ, tígāo kǒuyǔ shuǐpíng.',
        vi: 'Tôi muốn tiếp tục luyện tập tiếng Trung, nâng cao trình độ khẩu ngữ.',
      },
      {
        scene: 'Tình huống 2 · Nhìn lại thành quả và tiếp tục học',
        speaker: 'Trang',
        zh: '这一年你的进步很大，比去年高多了！',
        pinyin: 'Zhè yì nián nǐ de jìnbù hěn dà, bǐ qùnián gāo duō le!',
        vi: 'Năm nay bạn tiến bộ rất lớn, cao hơn năm ngoái nhiều!',
      },
      {
        scene: 'Tình huống 2 · Nhìn lại thành quả và tiếp tục học',
        speaker: 'Khang',
        zh: '谢谢！我觉得学完二级有很多收获。',
        pinyin: 'Xièxie! Wǒ juéde xué wán èrjí yǒu hěn duō shōuhuò.',
        vi: 'Cảm ơn! Tôi thấy học xong cấp 2 thu được rất nhiều điều.',
      },
      {
        scene: 'Tình huống 2 · Nhìn lại thành quả và tiếp tục học',
        speaker: 'Trang',
        zh: '只要我们继续努力，明年一定会更棒！',
        pinyin: 'Zhǐyào wǒmen jìxù nǔlì, míngnián yídìng huì gèng bàng!',
        vi: 'Chỉ cần chúng ta tiếp tục nỗ lực, năm sau nhất định sẽ còn giỏi hơn!',
      },
    ],
    readingPassage: {
      title: '我的学习收获与假期计划',
      zh: '学完这二十课以后，我有很多收获。我的汉语水平比以前提高多了，老师也表扬我进步很快。马上就要放寒假了，我打算和家人一起去旅游，参观有名的地方，看看美丽的风景。暑假的时候，我计划每天继续练习听说。我相信只要坚持努力，明年一定可以学得更好！',
      pinyin:
        'Xué wán zhè èrshí kè yǐhòu, wǒ yǒu hěn duō shōuhuò. Wǒ de Hànyǔ shuǐpíng bǐ yǐqián tígāo duō le, lǎoshī yě biǎoyáng wǒ jìnbù hěn kuài. Mǎshàng jiù yào fàng hánjià le, wǒ dǎsuàn hé jiārén yìqǐ qù lǚyóu, cānguān yǒumíng de dìfang, kànkan měilì de fēngjǐng. Shǔjià de shíhou, wǒ jìhuà měitiān jìxù liànxí tīngshuō. Wǒ xiāngxìn zhǐyào jiānchí nǔlì, míngnián yídìng kěyǐ xué de gèng hǎo!',
      vi: 'Sau khi học xong hai mươi bài này, tôi thu hoạch được rất nhiều. Trình độ tiếng Trung của tôi nâng cao hơn trước nhiều, thầy cô cũng khen tôi tiến bộ rất nhanh. Sắp đến kỳ nghỉ đông rồi, tôi dự định cùng gia đình đi du lịch, tham quan những nơi nổi tiếng, ngắm nhìn phong cảnh đẹp. Đến kỳ nghỉ hè, tôi lên kế hoạch mỗi ngày tiếp tục luyện nghe nói. Tôi tin chỉ cần kiên trì nỗ lực, năm sau nhất định sẽ học tốt hơn nữa!',
      questions: [
        {
          question: 'Nhân vật "tôi" dự định làm gì vào kỳ nghỉ đông?',
          options: [
            'Ở nhà ôn bài',
            'Đi du lịch và tham quan cùng gia đình',
            'Đi làm thêm',
            'Học bơi lội',
          ],
          answerIndex: 1,
          explanation: 'Trong bài viết: "我打算和家人一起去旅游，参观有名的地方，看看美丽的风景".',
        },
        {
          question: 'Kế hoạch cho kỳ nghỉ hè của nhân vật "tôi" là gì?',
          options: [
            'Đi xem phim mỗi ngày',
            'Mỗi ngày tiếp tục luyện nghe nói',
            'Đọc tiểu thuyết',
            'Chuyển nhà mới',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc nói: "暑假的时候，我计划每天继续练习听说".',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['打算', '计划'],
        pinyins: ['dǎsuàn', 'jìhuà'],
        difference:
          '"打算" thiên về dự định tự nhiên trong đầu, thường dùng trong giao tiếp thân mật. "计划" mang nghĩa kế hoạch cụ thể, có thể chia thành các bước rõ ràng.',
        examples: [
          {
            zh: '周末你打算怎么过？',
            pinyin: 'Zhōumò nǐ dǎsuàn zěnme guò?',
            vi: 'Cuối tuần bạn dự định trải qua thế nào?',
          },
          {
            zh: '我写好了一个学习计划。',
            pinyin: 'Wǒ xiě hǎo le yí ge xuéxí jìhuà.',
            vi: 'Tôi đã viết xong một kế hoạch học tập.',
          },
        ],
      },
      {
        words: ['提高', '进步'],
        pinyins: ['tígāo', 'jìnbù'],
        difference:
          '"提高" là ngoại động từ, đi với tân ngữ phía sau (提高水平, 提高成绩). "进步" diễn tả sự tiến bộ tự thân, không mang tân ngữ trực tiếp phía sau (进步很大).',
        examples: [
          {
            zh: '多练习可以提高你的水平。',
            pinyin: 'Duō liànxí kěyǐ tígāo nǐ de shuǐpíng.',
            vi: 'Luyện nhiều có thể nâng cao trình độ của bạn.',
          },
          {
            zh: '他这学期进步非常快。',
            pinyin: 'Tā zhè xuéqī jìnbù fēicháng kuài.',
            vi: 'Học kỳ này anh ấy tiến bộ rất nhanh.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Kỳ nghỉ đông và kỳ nghỉ hè tại Trung Quốc',
      titleZh: '中国的寒假与暑假',
      content:
        'Học sinh và sinh viên Trung Quốc có hai kỳ nghỉ dài trong năm: kỳ nghỉ đông ("寒假") thường trùng với dịp Tết cổ truyền vào tháng 1–2, là lúc cả nhà đoàn tụ; kỳ nghỉ hè ("暑假") rơi vào tháng 7–8, thuận lợi cho du lịch, tham quan và tự rèn luyện kỹ năng mới.',
      tips: [
        'Hoàn thành 20 bài HSK 2 nghĩa là bạn đã nắm vững vốn từ và mẫu câu giao tiếp thiết yếu hằng ngày.',
        'Đừng dừng lại sau kỳ thi: duy trì thói quen 15–20 phút luyện nghe đọc mỗi ngày để chuyển sang HSK 3 mượt mà.',
        'Khi đặt mục tiêu học tập, hãy kết hợp thời gian cụ thể ("每天练习半小时") thay vì nói chung chung.',
      ],
    },
    quiz: [
      {
        question: 'Kỳ nghỉ nào thường trùng với dịp Tết cổ truyền ở Trung Quốc?',
        options: ['暑假', '寒假', '周末', '秋天'],
        answerIndex: 1,
        explanation: '"寒假" (kỳ nghỉ đông) diễn ra vào tháng 1–2, trùng dịp Tết.',
      },
      {
        question: 'Câu nào dùng ĐÚNG từ "提高" và "进步"?',
        options: [
          '他进步了汉语水平。',
          '他的汉语水平提高了。',
          '他提高很大。',
          '我进步你的成绩。',
        ],
        answerIndex: 1,
        explanation: '"提高" đi với tân ngữ (水平, 成绩); "进步" không mang tân ngữ.',
      },
      {
        question: 'Điền cặp từ phù hợp: ___继续努力，___一定会成功。',
        options: ['虽然……但是……', '因为……所以……', '只要……就……', '还是……或者……'],
        answerIndex: 2,
        explanation: 'Câu điều kiện đủ "只要……就……".',
      },
      {
        question: '"参观博物馆" có nghĩa là gì?',
        options: ['Chụp ảnh phong cảnh', 'Tham quan bảo tàng', 'Lập kế hoạch', 'Mua vé tàu'],
        answerIndex: 1,
        explanation: '"参观" là tham quan.',
      },
      {
        question: 'Từ nào nghĩa là "tiếp tục"?',
        options: ['收获', '水平', '打算', '继续'],
        answerIndex: 3,
        explanation: '"继续" nghĩa là tiếp tục.',
      },
    ],
  },
];
