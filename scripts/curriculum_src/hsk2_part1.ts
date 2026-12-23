import type { Lesson } from '../types';

/**
 * 10 curated HSK 2 lessons aligned with the HSK 3.0 standard.
 * Strictly Simplified Chinese + tone-marked Pinyin + Vietnamese meanings only.
 * No Traditional Chinese characters and no Sino-Vietnamese readings.
 */
export const LESSONS_HSK2: Lesson[] = [
  // ==================== BÀI 1 ====================
  {
    id: 'hsk2-u1',
    level: 2,
    unit: 1,
    title: 'Du lịch & Phương tiện',
    titleZh: '坐地铁去机场',
    titlePinyin: 'Zuò dìtiě qù jīchǎng',
    description:
      'Học cách nói về phương tiện đi lại, khoảng cách giữa hai địa điểm, thời lượng di chuyển và diễn đạt sự việc sắp xảy ra khi đi du lịch hoặc ra sân bay.',
    vocabulary: [
      {
        hanzi: '旅游',
        pinyin: 'lǚyóu',
        meaning: 'du lịch',
        pos: 'Động từ',
        exampleZh: '我们打算下个月去北京旅游。',
        examplePinyin: 'Wǒmen dǎsuàn xià ge yuè qù Běijīng lǚyóu.',
        exampleVi: 'Chúng tôi dự định tháng sau đi Bắc Kinh du lịch.',
      },
      {
        hanzi: '地铁',
        pinyin: 'dìtiě',
        meaning: 'tàu điện ngầm',
        pos: 'Danh từ',
        exampleZh: '坐地铁去机场很快。',
        examplePinyin: 'Zuò dìtiě qù jīchǎng hěn kuài.',
        exampleVi: 'Đi tàu điện ngầm đến sân bay rất nhanh.',
      },
      {
        hanzi: '机场',
        pinyin: 'jīchǎng',
        meaning: 'sân bay',
        pos: 'Danh từ',
        exampleZh: '你几点到机场？',
        examplePinyin: 'Nǐ jǐ diǎn dào jīchǎng?',
        exampleVi: 'Mấy giờ bạn đến sân bay?',
      },
      {
        hanzi: '公共汽车',
        pinyin: 'gōnggòng qìchē',
        meaning: 'xe buýt',
        pos: 'Danh từ',
        exampleZh: '我每天坐公共汽车上班。',
        examplePinyin: 'Wǒ měitiān zuò gōnggòng qìchē shàngbān.',
        exampleVi: 'Mỗi ngày tôi đi làm bằng xe buýt.',
      },
      {
        hanzi: '打车',
        pinyin: 'dǎchē',
        meaning: 'bắt taxi',
        pos: 'Động từ',
        exampleZh: '太晚了，我们打车回家吧。',
        examplePinyin: 'Tài wǎn le, wǒmen dǎchē huí jiā ba.',
        exampleVi: 'Muộn quá rồi, chúng ta bắt taxi về nhà đi.',
      },
      {
        hanzi: '从',
        pinyin: 'cóng',
        meaning: 'từ',
        pos: 'Giới từ',
        exampleZh: '从这儿到火车站不远。',
        examplePinyin: 'Cóng zhèr dào huǒchēzhàn bù yuǎn.',
        exampleVi: 'Từ đây đến ga tàu hỏa không xa.',
      },
      {
        hanzi: '离',
        pinyin: 'lí',
        meaning: 'cách',
        pos: 'Giới từ',
        exampleZh: '我家离公司很近。',
        examplePinyin: 'Wǒ jiā lí gōngsī hěn jìn.',
        exampleVi: 'Nhà tôi cách công ty rất gần.',
      },
      {
        hanzi: '远',
        pinyin: 'yuǎn',
        meaning: 'xa',
        pos: 'Tính từ',
        exampleZh: '机场离市中心有点儿远。',
        examplePinyin: 'Jīchǎng lí shìzhōngxīn yǒudiǎnr yuǎn.',
        exampleVi: 'Sân bay cách trung tâm thành phố hơi xa.',
      },
      {
        hanzi: '近',
        pinyin: 'jìn',
        meaning: 'gần',
        pos: 'Tính từ',
        exampleZh: '学校离地铁站很近。',
        examplePinyin: 'Xuéxiào lí dìtiězhàn hěn jìn.',
        exampleVi: 'Trường học cách ga tàu điện ngầm rất gần.',
      },
      {
        hanzi: '小时',
        pinyin: 'xiǎoshí',
        meaning: 'giờ, tiếng đồng hồ',
        pos: 'Danh từ',
        exampleZh: '坐飞机要两个小时。',
        examplePinyin: 'Zuò fēijī yào liǎng ge xiǎoshí.',
        exampleVi: 'Đi máy bay mất hai tiếng.',
      },
      {
        hanzi: '分钟',
        pinyin: 'fēnzhōng',
        meaning: 'phút',
        pos: 'Danh từ',
        exampleZh: '再等十分钟车就来了。',
        examplePinyin: 'Zài děng shí fēnzhōng chē jiù lái le.',
        exampleVi: 'Đợi thêm mười phút nữa là xe đến.',
      },
      {
        hanzi: '快',
        pinyin: 'kuài',
        meaning: 'nhanh, sắp',
        pos: 'Tính từ',
        exampleZh: '快点儿，我们要迟到了！',
        examplePinyin: 'Kuài diǎnr, wǒmen yào chídào le!',
        exampleVi: 'Nhanh lên một chút, chúng ta sắp trễ rồi!',
      },
    ],
    grammar: [
      {
        pattern: 'A + 离 + B + (很/不) 远 / 近',
        title: 'Nói khoảng cách giữa hai địa điểm',
        explanation:
          'Dùng giới từ "离" giữa hai địa điểm A và B để mô tả khoảng cách xa, gần hoặc cụ thể bao xa (ví dụ: 离这儿五公里).',
        examples: [
          {
            zh: '我家离机场很远。',
            pinyin: 'Wǒ jiā lí jīchǎng hěn yuǎn.',
            vi: 'Nhà tôi cách sân bay rất xa.',
          },
          {
            zh: '宾馆离地铁站近不近？',
            pinyin: 'Bīnguǎn lí dìtiězhàn jìn bu jìn?',
            vi: 'Khách sạn cách ga tàu điện ngầm có gần không?',
          },
          {
            zh: '学校离公园只有十分钟。',
            pinyin: 'Xuéxiào lí gōngyuán zhǐyǒu shí fēnzhōng.',
            vi: 'Trường cách công viên chỉ mất mười phút.',
          },
        ],
        commonMistake:
          'Người Việt hay dịch thẳng "cách" thành "从" và nói nhầm "我家从学校很近". Khi chỉ nêu khoảng cách tĩnh giữa hai nơi, bắt buộc phải dùng "离", không dùng "从".',
      },
      {
        pattern: '从 + A + 到 + B + Phương tiện + 要 + Thời lượng',
        title: 'Diễn tả hành trình và thời gian di chuyển',
        explanation:
          'Dùng cấu trúc "从 A 到 B" để nêu điểm xuất phát và đích đến, sau đó thêm phương tiện (坐地铁, 坐公共汽车, 打车) và thời lượng cần thiết.',
        examples: [
          {
            zh: '从我家到机场坐地铁要四十分钟。',
            pinyin: 'Cóng wǒ jiā dào jīchǎng zuò dìtiě yào sìshí fēnzhōng.',
            vi: 'Từ nhà tôi đến sân bay đi tàu điện ngầm mất bốn mươi phút.',
          },
          {
            zh: '从这儿到公司坐公共汽车要半个小时。',
            pinyin: 'Cóng zhèr dào gōngsī zuò gōnggòng qìchē yào bàn ge xiǎoshí.',
            vi: 'Từ đây đến công ty đi xe buýt mất nửa tiếng.',
          },
        ],
        commonMistake:
          'Nhiều người Việt đặt "小时" không có lượng từ "个" (nói nhầm "两小时" khi mới học). Ở HSK 2, hãy luôn nhớ nói "两个小时" và "半个小时"; còn "分钟" không cần lượng từ "个" ("二十分钟").',
      },
      {
        pattern: 'Chủ ngữ + 要 / 快要 / 就要 + Động từ + 了',
        title: 'Diễn tả sự việc sắp xảy ra',
        explanation:
          'Dùng "要…了" hoặc "快要…了" để báo hiệu hành động sắp sửa diễn ra. Nếu trong câu có mốc thời gian cụ thể thì ưu tiên dùng "就要…了" thay vì "快要…了".',
        examples: [
          {
            zh: '飞机快要起飞了，快走吧。',
            pinyin: 'Fēijī kuàiyào qǐfēi le, kuài zǒu ba.',
            vi: 'Máy bay sắp cất cánh rồi, đi nhanh thôi.',
          },
          {
            zh: '下个月我就要去中国旅游了。',
            pinyin: 'Xià ge yuè wǒ jiù yào qù Zhōngguó lǚyóu le.',
            vi: 'Tháng sau tôi sắp đi Trung Quốc du lịch rồi.',
          },
          {
            zh: '公共汽车要来了。',
            pinyin: 'Gōnggòng qìchē yào lái le.',
            vi: 'Xe buýt sắp đến rồi.',
          },
        ],
        commonMistake:
          'Khi đã có thời gian cụ thể như "明天" hay "五点", tránh dùng "快要…了" (sai: 明天快要下雨了). Hãy dùng "就要…了" (đúng: 明天就要下雨了).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hỏi cách đi sân bay',
        speaker: 'Minh',
        zh: '你明天去北京旅游，打算怎么去机场？',
        pinyin: 'Nǐ míngtiān qù Běijīng lǚyóu, dǎsuàn zěnme qù jīchǎng?',
        vi: 'Ngày mai bạn đi Bắc Kinh du lịch, dự định ra sân bay bằng cách nào?',
      },
      {
        scene: 'Tình huống 1 · Hỏi cách đi sân bay',
        speaker: 'Lan',
        zh: '我想坐地铁去。坐公共汽车太慢了。',
        pinyin: 'Wǒ xiǎng zuò dìtiě qù. Zuò gōnggòng qìchē tài màn le.',
        vi: 'Tôi muốn đi tàu điện ngầm. Đi xe buýt chậm quá.',
      },
      {
        scene: 'Tình huống 1 · Hỏi cách đi sân bay',
        speaker: 'Minh',
        zh: '你家离机场远吗？',
        pinyin: 'Nǐ jiā lí jīchǎng yuǎn ma?',
        vi: 'Nhà bạn cách sân bay có xa không?',
      },
      {
        scene: 'Tình huống 1 · Hỏi cách đi sân bay',
        speaker: 'Lan',
        zh: '有点儿远，从我家到机场坐地铁要一个小时。',
        pinyin: 'Yǒudiǎnr yuǎn, cóng wǒ jiā dào jīchǎng zuò dìtiě yào yí ge xiǎoshí.',
        vi: 'Hơi xa, từ nhà tôi đến sân bay đi tàu điện ngầm mất một tiếng.',
      },
      {
        scene: 'Tình huống 1 · Hỏi cách đi sân bay',
        speaker: 'Minh',
        zh: '那你明天早点儿出门，打车可能快二十分钟。',
        pinyin: 'Nà nǐ míngtiān zǎodiǎnr chūmén, dǎchē kěnéng kuài èrshí fēnzhōng.',
        vi: 'Vậy mai bạn ra khỏi nhà sớm chút, bắt taxi có khi nhanh hơn hai mươi phút.',
      },
      {
        scene: 'Tình huống 2 · Trên đường ra sân bay',
        speaker: 'Lan',
        zh: '司机师傅，请问到机场还要多长时间？',
        pinyin: 'Sījī shīfu, qǐngwèn dào jīchǎng hái yào duō cháng shíjiān?',
        vi: 'Bác tài ơi, cho hỏi đến sân bay còn mất bao lâu nữa ạ?',
      },
      {
        scene: 'Tình huống 2 · Trên đường ra sân bay',
        speaker: 'Tài xế',
        zh: '现在路上车不多，大概十五分钟就到了。',
        pinyin: 'Xiànzài lùshang chē bù duō, dàgài shíwǔ fēnzhōng jiù dào le.',
        vi: 'Giờ trên đường không đông xe, khoảng mười lăm phút là tới.',
      },
      {
        scene: 'Tình huống 2 · Trên đường ra sân bay',
        speaker: 'Lan',
        zh: '太好了！飞机九点半就要起飞了。',
        pinyin: 'Tài hǎo le! Fēijī jiǔ diǎn bàn jiù yào qǐfēi le.',
        vi: 'Tốt quá! Máy bay chín rưỡi là sắp cất cánh rồi.',
      },
      {
        scene: 'Tình huống 2 · Trên đường ra sân bay',
        speaker: 'Tài xế',
        zh: '别担心，一定来得及。祝你旅游愉快！',
        pinyin: 'Bié dānxīn, yídìng láidejí. Zhù nǐ lǚyóu yúkuài!',
        vi: 'Đừng lo, chắc chắn kịp thôi. Chúc bạn du lịch vui vẻ!',
      },
    ],
    wordComparisons: [
      {
        words: ['离', '从'],
        pinyins: ['lí', 'cóng'],
        difference:
          '"离" nhấn mạnh khoảng cách xa hay gần giữa hai địa điểm (thường đi với 远/近). "从" nhấn mạnh điểm xuất phát của một hành trình hoặc mốc thời gian (thường đi cặp với 到).',
        examples: [
          {
            zh: '我家离地铁站很近。',
            pinyin: 'Wǒ jiā lí dìtiězhàn hěn jìn.',
            vi: 'Nhà tôi cách ga tàu điện ngầm rất gần.',
          },
          {
            zh: '我从地铁站走路去学校。',
            pinyin: 'Wǒ cóng dìtiězhàn zǒulù qù xuéxiào.',
            vi: 'Tôi đi bộ từ ga tàu điện ngầm đến trường.',
          },
        ],
      },
      {
        words: ['快', '马上'],
        pinyins: ['kuài', 'mǎshàng'],
        difference:
          '"快" có thể làm tính từ ("nhanh") hoặc phó từ chỉ sắp sửa xảy ra ("快要…了"). "马上" chỉ là phó từ, nhấn mạnh hành động sẽ xảy ra ngay lập tức sau vài giây hoặc vài phút.',
        examples: [
          {
            zh: '坐地铁去机场非常快。',
            pinyin: 'Zuò dìtiě qù jīchǎng fēicháng kuài.',
            vi: 'Đi tàu điện ngầm đến sân bay vô cùng nhanh.',
          },
          {
            zh: '你等一下，我马上就到。',
            pinyin: 'Nǐ děng yíxià, wǒ mǎshàng jiù dào.',
            vi: 'Bạn đợi một chút, tôi tới ngay bây giờ.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Tàu điện ngầm và tàu cao tốc ở Trung Quốc',
      titleZh: '中国的高铁与地铁',
      content:
        'Ở các thành phố lớn của Trung Quốc như Bắc Kinh, Thượng Hải hay Quảng Châu, mạng lưới tàu điện ngầm rất dày đặc, giá vé rẻ và đúng giờ. Trước khi vào ga tàu điện ngầm, hành khách luôn phải qua cửa kiểm tra an ninh cho túi xách và hành lý.',
      tips: [
        'Luôn dành thêm 5–10 phút để qua cửa kiểm tra an ninh trước khi lên tàu điện ngầm.',
        'Ở sân bay và ga tàu, hãy nhớ giữ khoảng cách ở vạch vàng và ưu tiên người xuống tàu trước.',
        'Bạn có thể dùng ứng dụng gọi xe hoặc quét mã điện thoại trực tiếp tại cổng soát vé rất tiện lợi.',
      ],
    },
    quiz: [
      {
        question: 'Chọn giới từ đúng để điền vào chỗ trống: 机场___我住的宾馆很远。',
        options: ['从', '离', '到', '在'],
        answerIndex: 1,
        explanation: 'Dùng "离" để nói khoảng cách xa hoặc gần giữa hai địa điểm.',
      },
      {
        question: 'Cụm từ "打车去机场" có nghĩa là gì?',
        options: [
          'Đi xe buýt ra sân bay',
          'Đi bộ ra sân bay',
          'Bắt taxi ra sân bay',
          'Đi tàu điện ngầm ra sân bay',
        ],
        answerIndex: 2,
        explanation: '"打车" nghĩa là bắt xe taxi.',
      },
      {
        question: 'Cách nói "hai tiếng mười lăm phút" chuẩn nhất là:',
        options: [
          '两小时十五个分钟',
          '两个小时十五分钟',
          '二个小时十五分钟',
          '两个分钟十五小时',
        ],
        answerIndex: 1,
        explanation: 'Dùng "两" + "个" trước "小时", còn "分钟" không cần "个".',
      },
      {
        question: 'Câu nào sau đây diễn đạt đúng "Tôi tới ngay đây"?',
        options: ['我马上就到。', '我离开就到。', '我从就到。', '我旅游就到。'],
        answerIndex: 0,
        explanation: '"马上" nhấn mạnh hành động sắp xảy ra ngay lập tức.',
      },
      {
        question: 'Điền cặp từ thích hợp: ___这儿___地铁站要走十分钟。',
        options: ['离……到……', '从……离……', '从……到……', '在……离……'],
        answerIndex: 2,
        explanation: 'Dùng "从 A 到 B" để diễn tả hành trình từ điểm xuất phát đến đích.',
      },
    ],
  },

  // ==================== BÀI 2 ====================
  {
    id: 'hsk2-u2',
    level: 2,
    unit: 2,
    title: 'Sức khỏe & Tập thể dục',
    titleZh: '我每天六点起床',
    titlePinyin: 'Wǒ měitiān liù diǎn qǐchuáng',
    description:
      'Trao đổi về giờ giấc sinh hoạt hằng ngày, các môn thể thao phổ biến và cách đưa ra lời khuyên để giữ gìn sức khỏe.',
    vocabulary: [
      {
        hanzi: '起床',
        pinyin: 'qǐchuáng',
        meaning: 'thức dậy',
        pos: 'Động từ',
        exampleZh: '我每天早上六点起床。',
        examplePinyin: 'Wǒ měitiān zǎoshang liù diǎn qǐchuáng.',
        exampleVi: 'Mỗi ngày tôi thức dậy lúc sáu giờ sáng.',
      },
      {
        hanzi: '运动',
        pinyin: 'yùndòng',
        meaning: 'vận động, tập thể dục',
        pos: 'Động từ',
        exampleZh: '多运动对身体非常好。',
        examplePinyin: 'Duō yùndòng duì shēntǐ fēicháng hǎo.',
        exampleVi: 'Vận động nhiều rất tốt cho sức khỏe.',
      },
      {
        hanzi: '跑步',
        pinyin: 'pǎobù',
        meaning: 'chạy bộ',
        pos: 'Động từ',
        exampleZh: '爸爸喜欢在公园跑步。',
        examplePinyin: 'Bàba xǐhuan zài gōngyuán pǎobù.',
        exampleVi: 'Bố thích chạy bộ trong công viên.',
      },
      {
        hanzi: '身体',
        pinyin: 'shēntǐ',
        meaning: 'cơ thể, sức khỏe',
        pos: 'Danh từ',
        exampleZh: '你最近身体怎么样？',
        examplePinyin: 'Nǐ zuìjìn shēntǐ zěnmeyàng?',
        exampleVi: 'Gần đây sức khỏe của bạn thế nào?',
      },
      {
        hanzi: '每天',
        pinyin: 'měitiān',
        meaning: 'mỗi ngày',
        pos: 'Danh từ',
        exampleZh: '她每天都喝两杯牛奶。',
        examplePinyin: 'Tā měitiān dōu hē liǎng bēi niúnǎi.',
        exampleVi: 'Mỗi ngày cô ấy đều uống hai cốc sữa.',
      },
      {
        hanzi: '早上',
        pinyin: 'zǎoshang',
        meaning: 'buổi sáng sớm',
        pos: 'Danh từ',
        exampleZh: '早上空气真好。',
        examplePinyin: 'Zǎoshang kōngqì zhēn hǎo.',
        exampleVi: 'Không khí buổi sáng thật dễ chịu.',
      },
      {
        hanzi: '晚上',
        pinyin: 'wǎnshang',
        meaning: 'buổi tối',
        pos: 'Danh từ',
        exampleZh: '你晚上几点睡觉？',
        examplePinyin: 'Nǐ wǎnshang jǐ diǎn shuìjiào?',
        exampleVi: 'Buổi tối mấy giờ bạn đi ngủ?',
      },
      {
        hanzi: '游泳',
        pinyin: 'yóuyǒng',
        meaning: 'bơi lội',
        pos: 'Động từ',
        exampleZh: '夏天我经常去游泳。',
        examplePinyin: 'Xiàtiān wǒ jīngcháng qù yóuyǒng.',
        exampleVi: 'Mùa hè tôi thường xuyên đi bơi.',
      },
      {
        hanzi: '踢足球',
        pinyin: 'tī zúqiú',
        meaning: 'đá bóng',
        pos: 'Cụm động từ',
        exampleZh: '弟弟最喜欢踢足球。',
        examplePinyin: 'Dìdi zuì xǐhuan tī zúqiú.',
        exampleVi: 'Em trai thích nhất là đá bóng.',
      },
      {
        hanzi: '打篮球',
        pinyin: 'dǎ lánqiú',
        meaning: 'chơi bóng rổ',
        pos: 'Cụm động từ',
        exampleZh: '下午我们一起去打篮球吧。',
        examplePinyin: 'Xiàwǔ wǒmen yìqǐ qù dǎ lánqiú ba.',
        exampleVi: 'Chiều nay chúng ta cùng đi chơi bóng rổ nhé.',
      },
      {
        hanzi: '生病',
        pinyin: 'shēngbìng',
        meaning: 'bị ốm',
        pos: 'Động từ',
        exampleZh: '他生病了，今天没来上课。',
        examplePinyin: 'Tā shēngbìng le, jīntiān méi lái shàngkè.',
        exampleVi: 'Anh ấy bị ốm rồi, hôm nay không đến lớp.',
      },
      {
        hanzi: '早',
        pinyin: 'zǎo',
        meaning: 'sớm',
        pos: 'Tính từ',
        exampleZh: '早睡早起身体好。',
        examplePinyin: 'Zǎo shuì zǎo qǐ shēntǐ hǎo.',
        exampleVi: 'Ngủ sớm dậy sớm sức khỏe tốt.',
      },
    ],
    grammar: [
      {
        pattern: '每 + (Lượng từ) + Danh từ + 都 + Vị ngữ',
        title: 'Nói thói quen lặp lại với 每…都…',
        explanation:
          'Khi dùng "每" (mỗi) như "每天", "每个人", "每星期", phía sau vị ngữ thường đi kèm phó từ "都" để nhấn mạnh tính toàn bộ, đều đặn.',
        examples: [
          {
            zh: '我每天都六点起床。',
            pinyin: 'Wǒ měitiān dōu liù diǎn qǐchuáng.',
            vi: 'Ngày nào tôi cũng dậy lúc sáu giờ.',
          },
          {
            zh: '他每天早上都去跑步。',
            pinyin: 'Tā měitiān zǎoshang dōu qù pǎobù.',
            vi: 'Sáng nào anh ấy cũng đi chạy bộ.',
          },
          {
            zh: '每个人都喜欢运动。',
            pinyin: 'Měi ge rén dōu xǐhuan yùndòng.',
            vi: 'Ai cũng thích vận động.',
          },
        ],
        commonMistake:
          'Trong tiếng Trung giao tiếp có thể lược "都" ở câu ngắn như "我每天六点起床", nhưng trong bài thi HSK 2 hãy ưu tiên thêm "都" ngay sau cụm thời gian để câu chặt chẽ và tránh đặt "都" trước "每天" (sai: 我都每天六点起床).',
      },
      {
        pattern: 'Chủ ngữ + 是不是 + ...？',
        title: 'Câu hỏi xác nhận với 是不是',
        explanation:
          'Dùng "是不是" khi người nói đã có suy đoán nhất định và muốn người nghe xác nhận lại thông tin đó ("có phải… không?").',
        examples: [
          {
            zh: '你是不是生病了？',
            pinyin: 'Nǐ shì bu shì shēngbìng le?',
            vi: 'Bạn bị ốm phải không?',
          },
          {
            zh: '你每天早上是不是都去游泳？',
            pinyin: 'Nǐ měitiān zǎoshang shì bu shì dōu qù yóuyǒng?',
            vi: 'Có phải sáng nào bạn cũng đi bơi không?',
          },
        ],
        commonMistake:
          'Tránh thêm trợ từ "吗" vào cuối câu đã có "是不是" (sai: 你是不是生病了吗？). Vì "是不是" đã tự tạo thành câu hỏi rồi.',
      },
      {
        pattern: 'A + 对 + B + (很) 好 / 不好',
        title: 'Nói tác động tốt hoặc xấu đối với sức khỏe',
        explanation:
          'Dùng giới từ "对" trước đối tượng chịu tác động, sau đó là tính từ đánh giá như 好 (tốt), 不好 (không tốt), 有用 (có ích).',
        examples: [
          {
            zh: '跑步对身体很好。',
            pinyin: 'Pǎobù duì shēntǐ hěn hǎo.',
            vi: 'Chạy bộ rất tốt cho sức khỏe.',
          },
          {
            zh: '晚上睡得太晚对身体不好。',
            pinyin: 'Wǎnshang shuì de tài wǎn duì shēntǐ bù hǎo.',
            vi: 'Tối ngủ muộn quá không tốt cho sức khỏe.',
          },
        ],
        commonMistake:
          'Không nói "运动好身体" theo trật tự tiếng Việt. Phải đưa cụm "对身体" lên trước tính từ: "运动对身体好".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hỏi thăm thói quen buổi sáng',
        speaker: 'Hùng',
        zh: '你每天早上都很早起床吗？',
        pinyin: 'Nǐ měitiān zǎoshang dōu hěn zǎo qǐchuáng ma?',
        vi: 'Sáng nào bạn cũng thức dậy rất sớm à?',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm thói quen buổi sáng',
        speaker: 'Mai',
        zh: '对，我每天六点起床，然后去公园跑步。',
        pinyin: 'Duì, wǒ měitiān liù diǎn qǐchuáng, ránhòu qù gōngyuán pǎobù.',
        vi: 'Đúng rồi, mỗi ngày tôi dậy lúc sáu giờ, sau đó ra công viên chạy bộ.',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm thói quen buổi sáng',
        speaker: 'Hùng',
        zh: '难怪你很少生病！你晚上几点睡？',
        pinyin: 'Nánguài nǐ hěn shǎo shēngbìng! Nǐ wǎnshang jǐ diǎn shuì?',
        vi: 'Thảo nào bạn ít khi bị ốm! Buổi tối mấy giờ bạn ngủ?',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm thói quen buổi sáng',
        speaker: 'Mai',
        zh: '我十点半就睡了。早睡早起对身体很好。',
        pinyin: 'Wǒ shí diǎn bàn jiù shuì le. Zǎo shuì zǎo qǐ duì shēntǐ hěn hǎo.',
        vi: 'Mười giờ rưỡi tôi đã ngủ rồi. Ngủ sớm dậy sớm rất tốt cho sức khỏe.',
      },
      {
        scene: 'Tình huống 2 · Rủ bạn tập thể thao',
        speaker: 'Hùng',
        zh: '你除了跑步，还喜欢什么运动？',
        pinyin: 'Nǐ chúle pǎobù, hái xǐhuan shénme yùndòng?',
        vi: 'Ngoài chạy bộ ra, bạn còn thích môn thể thao nào khác?',
      },
      {
        scene: 'Tình huống 2 · Rủ bạn tập thể thao',
        speaker: 'Mai',
        zh: '我喜欢游泳，有时候也和朋友打篮球。',
        pinyin: 'Wǒ xǐhuan yóuyǒng, yǒushíhou yě hé péngyou dǎ lánqiú.',
        vi: 'Tôi thích bơi lội, thỉnh thoảng cũng chơi bóng rổ với bạn bè.',
      },
      {
        scene: 'Tình huống 2 · Rủ bạn tập thể thao',
        speaker: 'Hùng',
        zh: '你是不是也喜欢踢足球？',
        pinyin: 'Nǐ shì bu shì yě xǐhuan tī zúqiú?',
        vi: 'Có phải bạn cũng thích đá bóng không?',
      },
      {
        scene: 'Tình huống 2 · Rủ bạn tập thể thao',
        speaker: 'Mai',
        zh: '不太喜欢，但是我喜欢看足球比赛！',
        pinyin: 'Bú tài xǐhuan, dànshì wǒ xǐhuan kàn zúqiú bǐsài!',
        vi: 'Không thích lắm, nhưng tôi thích xem các trận bóng đá!',
      },
    ],
    wordComparisons: [
      {
        words: ['早上', '上午'],
        pinyins: ['zǎoshang', 'shàngwǔ'],
        difference:
          '"早上" chỉ buổi sáng sớm (khoảng 6 giờ đến 8–9 giờ). "上午" chỉ khoảng thời gian từ khoảng 8–9 giờ sáng đến trước 12 giờ trưa.',
        examples: [
          {
            zh: '我每天早上六点半起床跑步。',
            pinyin: 'Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng pǎobù.',
            vi: 'Mỗi ngày sáu rưỡi sáng tôi dậy chạy bộ.',
          },
          {
            zh: '上午九点到十一点我有课。',
            pinyin: 'Shàngwǔ jiǔ diǎn dào shíyī diǎn wǒ yǒu kè.',
            vi: 'Từ chín giờ đến mười một giờ sáng tôi có tiết học.',
          },
        ],
      },
      {
        words: ['打', '踢'],
        pinyins: ['dǎ', 'tī'],
        difference:
          'Trong thể thao, "打" dùng cho các môn chơi bằng tay hoặc vợt (打篮球, 打乒乓球). "踢" dùng cho các môn dùng chân đá (踢足球).',
        examples: [
          {
            zh: '哥哥喜欢和同学打篮球。',
            pinyin: 'Gēge xǐhuan hé tóngxué dǎ lánqiú.',
            vi: 'Anh trai thích chơi bóng rổ với bạn học.',
          },
          {
            zh: '孩子们正在操场上踢足球。',
            pinyin: 'Háizimen zhèngzài cāochǎng shang tī zúqiú.',
            vi: 'Lũ trẻ đang đá bóng trên sân.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Văn hóa tập thể dục buổi sáng trong công viên',
      titleZh: '中国公园里的晨练',
      content:
        'Tại Trung Quốc, từ sáng sớm ở khắp các công viên luôn rất nhộn nhịp. Người lớn tuổi thường tập thái cực quyền, đi bộ nhanh, chơi cờ hoặc khiêu vũ theo nhạc; thanh niên thì chạy bộ và tập xà.',
      tips: [
        'Nếu du lịch Trung Quốc, hãy dậy sớm khoảng 6–7 giờ để ghé công viên trải nghiệm không khí sinh hoạt địa phương.',
        'Khi giao tiếp hỏi thăm người lớn tuổi, bạn có thể khen: "您身体真好！" (Sức khỏe bác tốt thật đấy!).',
        'Nhiều công viên công cộng mở cửa miễn phí từ rất sớm và có sẵn dụng cụ tập thể dục ngoài trời.',
      ],
    },
    quiz: [
      {
        question: 'Động từ nào đi đúng với môn "足球" (bóng đá)?',
        options: ['打足球', '踢足球', '游足球', '跑足球'],
        answerIndex: 1,
        explanation: 'Môn thể thao dùng chân phải đi với động từ "踢" (踢足球).',
      },
      {
        question: 'Câu nào sau đây ĐÚNG ngữ pháp?',
        options: [
          '你是不是生病了吗？',
          '运动好身体很。',
          '我每天早上都去跑步。',
          '他都每天去游泳。',
        ],
        answerIndex: 2,
        explanation: 'Cấu trúc chuẩn là "每天早上 + 都 + Động từ".',
      },
      {
        question: '"起床" nghĩa là gì?',
        options: ['Đi ngủ', 'Thức dậy', 'Chạy bộ', 'Bị ốm'],
        answerIndex: 1,
        explanation: '"起床" nghĩa là rời giường, thức dậy.',
      },
      {
        question: 'Điền từ đúng: 多喝水___身体很好。',
        options: ['在', '离', '对', '比'],
        answerIndex: 2,
        explanation: 'Cấu trúc "对 + Danh từ + 好/不好" diễn tả tác động tốt hay xấu.',
      },
      {
        question: 'Khung thời gian từ 9 giờ đến 11 giờ trưa thường gọi là gì?',
        options: ['早上', '上午', '晚上', '昨天'],
        answerIndex: 1,
        explanation: '"早上" là sáng sớm; "上午" là buổi sáng muộn trước 12 giờ trưa.',
      },
    ],
  },

  // ==================== BÀI 3 ====================
  {
    id: 'hsk2-u3',
    level: 2,
    unit: 3,
    title: 'Miêu tả người & Đồ vật',
    titleZh: '左边那个红色的是我的',
    titlePinyin: 'Zuǒbian nàge hóngsè de shì wǒ de',
    description:
      'Xác định vị trí đồ vật xung quanh, miêu tả màu sắc, ngoại hình người thân quen và sử dụng cấu trúc rút gọn với 的.',
    vocabulary: [
      {
        hanzi: '左边',
        pinyin: 'zuǒbian',
        meaning: 'bên trái',
        pos: 'Danh từ',
        exampleZh: '左边那个杯子是我的。',
        examplePinyin: 'Zuǒbian nàge bēizi shì wǒ de.',
        exampleVi: 'Cái cốc bên trái kia là của tôi.',
      },
      {
        hanzi: '右边',
        pinyin: 'yòubian',
        meaning: 'bên phải',
        pos: 'Danh từ',
        exampleZh: '右边坐着我的老师。',
        examplePinyin: 'Yòubian zuòzhe wǒ de lǎoshī.',
        exampleVi: 'Bên phải đang ngồi là thầy giáo của tôi.',
      },
      {
        hanzi: '旁边',
        pinyin: 'pángbiān',
        meaning: 'bên cạnh',
        pos: 'Danh từ',
        exampleZh: '银行旁边有一家超市。',
        examplePinyin: 'Yínháng pángbiān yǒu yì jiā chāoshì.',
        exampleVi: 'Bên cạnh ngân hàng có một siêu thị.',
      },
      {
        hanzi: '红色',
        pinyin: 'hóngsè',
        meaning: 'màu đỏ',
        pos: 'Danh từ',
        exampleZh: '我喜欢那件红色的衣服。',
        examplePinyin: 'Wǒ xǐhuan nà jiàn hóngsè de yīfu.',
        exampleVi: 'Tôi thích chiếc áo màu đỏ kia.',
      },
      {
        hanzi: '黑色',
        pinyin: 'hēisè',
        meaning: 'màu đen',
        pos: 'Danh từ',
        exampleZh: '他买了一块黑色的手表。',
        examplePinyin: 'Tā mǎi le yí kuài hēisè de shǒubiǎo.',
        exampleVi: 'Anh ấy đã mua một chiếc đồng hồ màu đen.',
      },
      {
        hanzi: '白色',
        pinyin: 'báisè',
        meaning: 'màu trắng',
        pos: 'Danh từ',
        exampleZh: '桌子上有一个白色的手机。',
        examplePinyin: 'Zhuōzi shang yǒu yí ge báisè de shǒujī.',
        exampleVi: 'Trên bàn có một chiếc điện thoại màu trắng.',
      },
      {
        hanzi: '眼睛',
        pinyin: 'yǎnjing',
        meaning: 'mắt',
        pos: 'Danh từ',
        exampleZh: '妹妹的眼睛又大又漂亮。',
        examplePinyin: 'Mèimei de yǎnjing yòu dà yòu piàoliang.',
        exampleVi: 'Mắt em gái vừa to vừa đẹp.',
      },
      {
        hanzi: '手机',
        pinyin: 'shǒujī',
        meaning: 'điện thoại di động',
        pos: 'Danh từ',
        exampleZh: '你的新手机真好看！',
        examplePinyin: 'Nǐ de xīn shǒujī zhēn hǎokàn!',
        exampleVi: 'Chiếc điện thoại mới của bạn đẹp thật!',
      },
      {
        hanzi: '手表',
        pinyin: 'shǒubiǎo',
        meaning: 'đồng hồ đeo tay',
        pos: 'Danh từ',
        exampleZh: '这块手表是爸爸送的。',
        examplePinyin: 'Zhè kuài shǒubiǎo shì bàba sòng de.',
        exampleVi: 'Chiếc đồng hồ này là do bố tặng.',
      },
      {
        hanzi: '报纸',
        pinyin: 'bàozhǐ',
        meaning: 'báo giấy',
        pos: 'Danh từ',
        exampleZh: '爷爷每天都看报纸。',
        examplePinyin: 'Yéye měitiān dōu kàn bàozhǐ.',
        exampleVi: 'Ông nội ngày nào cũng đọc báo.',
      },
      {
        hanzi: '送',
        pinyin: 'sòng',
        meaning: 'tặng, đưa tiễn',
        pos: 'Động từ',
        exampleZh: '她送给我一本书。',
        examplePinyin: 'Tā sòng gěi wǒ yì běn shū.',
        exampleVi: 'Cô ấy tặng cho tôi một quyển sách.',
      },
      {
        hanzi: '头发',
        pinyin: 'tóufa',
        meaning: 'tóc',
        pos: 'Danh từ',
        exampleZh: '我的老师头发黑黑的。',
        examplePinyin: 'Wǒ de lǎoshī tóufa hēihēi de.',
        exampleVi: 'Thầy giáo của tôi có mái tóc đen mượt.',
      },
    ],
    grammar: [
      {
        pattern: 'Định ngữ + 的 (+ lược bỏ danh từ)',
        title: 'Cụm danh từ lược bỏ với 的',
        explanation:
          'Khi cả người nói và người nghe đều rõ đang nhắc đến đồ vật nào, có thể lược bỏ danh từ sau "的" để tránh lặp từ (ví dụ: 红色的 = cái màu đỏ, 我的 = cái của tôi).',
        examples: [
          {
            zh: '左边那个红色的是我的。',
            pinyin: 'Zuǒbian nàge hóngsè de shì wǒ de.',
            vi: 'Cái màu đỏ bên trái kia là của tôi.',
          },
          {
            zh: '这两个手机，你喜欢白色的还是黑色的？',
            pinyin: 'Zhè liǎng ge shǒujī, nǐ xǐhuan báisè de háishi hēisè de?',
            vi: 'Hai chiếc điện thoại này, bạn thích chiếc trắng hay chiếc đen?',
          },
          {
            zh: '报纸旁边的是我的手表。',
            pinyin: 'Bàozhǐ pángbiān de shì wǒ de shǒubiǎo.',
            vi: 'Cái ở bên cạnh tờ báo là đồng hồ của tôi.',
          },
        ],
        commonMistake:
          'Người Việt hay nói thiếu chữ "的" khi dịch "cái màu đỏ" thành "红色". Phải có "的" ở cuối ("红色的") mới biến thành cụm chỉ đồ vật.',
      },
      {
        pattern: 'Động từ + 一下 (+ Tân ngữ)',
        title: 'Hành động diễn ra nhanh, nhẹ nhàng',
        explanation:
          'Đặt "一下" ngay sau động từ để làm ngữ khí mềm mại hơn, biểu thị hành động diễn ra trong thời gian ngắn hoặc mang ý "một chút, thử chút".',
        examples: [
          {
            zh: '我看一下你的新手机。',
            pinyin: 'Wǒ kàn yíxià nǐ de xīn shǒujī.',
            vi: 'Cho tôi xem qua điện thoại mới của bạn một chút nhé.',
          },
          {
            zh: '请你帮我找一下报纸。',
            pinyin: 'Qǐng nǐ bāng wǒ zhǎo yíxià bàozhǐ.',
            vi: 'Làm ơn giúp tôi tìm tờ báo một chút.',
          },
        ],
        commonMistake:
          'Không đặt "一下" ở cuối câu khi có tân ngữ là đồ vật cụ thể như "我看你的手机一下". Trật tự tự nhiên nhất là "我看一下你的手机".',
      },
      {
        pattern: '真 + Tính từ (+ 啊)!',
        title: 'Câu cảm thán với 真',
        explanation:
          'Dùng phó từ "真" trước tính từ để bộc lộ cảm xúc khen ngợi, ngạc nhiên chân thành ("thật là…!", "quá!").',
        examples: [
          {
            zh: '这块手表真漂亮！',
            pinyin: 'Zhè kuài shǒubiǎo zhēn piàoliang!',
            vi: 'Chiếc đồng hồ này đẹp thật đấy!',
          },
          {
            zh: '她的眼睛真大！',
            pinyin: 'Tā de yǎnjing zhēn dà!',
            vi: 'Mắt cô ấy to thật!',
          },
        ],
        commonMistake:
          'Không ghép "真" với "很" (sai: 真很漂亮). "真" đã là phó từ chỉ mức độ cảm thán rồi.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Tìm đồ vật trên bàn',
        speaker: 'Nam',
        zh: '你看到我的手机了吗？',
        pinyin: 'Nǐ kàndào wǒ de shǒujī le ma?',
        vi: 'Bạn có thấy điện thoại của tôi không?',
      },
      {
        scene: 'Tình huống 1 · Tìm đồ vật trên bàn',
        speaker: 'Thu',
        zh: '是不是在报纸旁边？',
        pinyin: 'Shì bu shì zài bàozhǐ pángbiān?',
        vi: 'Có phải ở bên cạnh tờ báo không?',
      },
      {
        scene: 'Tình huống 1 · Tìm đồ vật trên bàn',
        speaker: 'Nam',
        zh: '右边那个白色的不是我的，是妈妈的。',
        pinyin: 'Yòubian nàge báisè de bú shì wǒ de, shì māma de.',
        vi: 'Cái màu trắng bên phải không phải của tôi, là của mẹ.',
      },
      {
        scene: 'Tình huống 1 · Tìm đồ vật trên bàn',
        speaker: 'Thu',
        zh: '哦，左边那个红色的是你的吗？',
        pinyin: 'Ò, zuǒbian nàge hóngsè de shì nǐ de ma?',
        vi: 'À, cái màu đỏ bên trái kia có phải của bạn không?',
      },
      {
        scene: 'Tình huống 1 · Tìm đồ vật trên bàn',
        speaker: 'Nam',
        zh: '对，找到了！谢谢你！',
        pinyin: 'Duì, zhǎodào le! Xièxie nǐ!',
        vi: 'Đúng rồi, tìm thấy rồi! Cảm ơn bạn!',
      },
      {
        scene: 'Tình huống 2 · Xem ảnh bạn mới',
        speaker: 'Thu',
        zh: '我看一下你和朋友的照片。旁边这个女生是谁？',
        pinyin: 'Wǒ kàn yíxià nǐ hé péngyou de zhàopiàn. Pángbiān zhège nǚshēng shì shéi?',
        vi: 'Cho tôi xem qua ảnh bạn với bạn bè chút nào. Cô gái bên cạnh này là ai vậy?',
      },
      {
        scene: 'Tình huống 2 · Xem ảnh bạn mới',
        speaker: 'Nam',
        zh: '她是我姐姐。她头发长长的，眼睛很大。',
        pinyin: 'Tā shì wǒ jiějie. Tā tóufa chángcháng de, yǎnjing hěn dà.',
        vi: 'Đó là chị gái tôi. Tóc chị ấy dài dài, mắt rất to.',
      },
      {
        scene: 'Tình huống 2 · Xem ảnh bạn mới',
        speaker: 'Thu',
        zh: '她真漂亮！她手上戴的手表也很好看。',
        pinyin: 'Tā zhēn piàoliang! Tā shǒushang dài de shǒubiǎo yě hěn hǎokàn.',
        vi: 'Chị ấy xinh thật! Chiếc đồng hồ chị ấy đeo trên tay cũng rất đẹp.',
      },
      {
        scene: 'Tình huống 2 · Xem ảnh bạn mới',
        speaker: 'Nam',
        zh: '那是黑色的，去年我生日她送了我一块一样的。',
        pinyin: 'Nà shì hēisè de, qùnián wǒ shēngrì tā sòng le wǒ yí kuài yíyàng de.',
        vi: 'Đó là màu đen, sinh nhật năm ngoái chị ấy tặng tôi một chiếc giống hệt.',
      },
    ],
    wordComparisons: [
      {
        words: ['旁边', '附近'],
        pinyins: ['pángbiān', 'fùjìn'],
        difference:
          '"旁边" chỉ vị trí sát ngay bên cạnh (khoảng cách rất gần). "附近" chỉ khu vực lân cận xung quanh một địa điểm nào đó (phạm vi rộng hơn).',
        examples: [
          {
            zh: '手机就在报纸旁边。',
            pinyin: 'Shǒujī jiù zài bàozhǐ pángbiān.',
            vi: 'Điện thoại ở ngay bên cạnh tờ báo.',
          },
          {
            zh: '学校附近有很多咖啡店。',
            pinyin: 'Xuéxiào fùjìn yǒu hěn duō kāfēidiàn.',
            vi: 'Gần trường học có rất nhiều quán cà phê.',
          },
        ],
      },
      {
        words: ['手表', '钟'],
        pinyins: ['shǒubiǎo', 'zhōng'],
        difference:
          '"手表" là đồng hồ đeo tay (lượng từ: 块). "钟" là đồng hồ treo tường hoặc đồng hồ để bàn; lưu ý tránh tặng "钟" vì cách phát âm giống cụm "送终" (tiễn biệt người mất).',
        examples: [
          {
            zh: '他送给我一块白色的手表。',
            pinyin: 'Tā sòng gěi wǒ yí kuài báisè de shǒubiǎo.',
            vi: 'Anh ấy tặng tôi một chiếc đồng hồ đeo tay màu trắng.',
          },
          {
            zh: '教室前面有一个大钟。',
            pinyin: 'Jiàoshì qiánmiàn yǒu yí ge dà zhōng.',
            vi: 'Phía trước lớp học có một chiếc đồng hồ treo tường lớn.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Ý nghĩa màu sắc trong văn hóa Trung Quốc',
      titleZh: '中国文化中的颜色',
      content:
        'Màu đỏ tượng trưng cho may mắn, niềm vui và thịnh vượng nên xuất hiện khắp nơi trong dịp Tết và đám cưới. Màu trắng và màu đen truyền thống gắn với sự trang nghiêm, trong khi ngày nay giới trẻ vẫn mặc rất phổ biến vì sự thanh lịch.',
      tips: [
        'Tặng phong bao lì xì hoặc quà gói giấy đỏ rất được yêu thích trong các dịp lễ vui.',
        'Đừng tặng đồng hồ treo tường ("送钟") cho người lớn tuổi vì bị xem là không may mắn.',
        'Khi miêu tả màu sắc trang phục, bạn có thể nói gọn "红衣服" hoặc đầy đủ "红色的衣服".',
      ],
    },
    quiz: [
      {
        question: 'Lượng từ nào thường đi với "手表" (đồng hồ đeo tay)?',
        options: ['本', '杯', '块', '张'],
        answerIndex: 2,
        explanation: 'Dùng lượng từ "块" cho đồng hồ đeo tay ("一块手表").',
      },
      {
        question: 'Câu nào dịch đúng nghĩa "Cái màu đỏ bên trái là của tôi"?',
        options: [
          '左边红色是我的。',
          '左边那个红色的是我的。',
          '右边那个红色的是我的。',
          '左边那个红色是我的。',
        ],
        answerIndex: 1,
        explanation: 'Phải có "的" sau "红色" khi lược bỏ danh từ chính.',
      },
      {
        question: 'Từ nào chỉ khu vực lân cận nói chung chứ không phải sát bên cạnh?',
        options: ['左边', '右边', '旁边', '附近'],
        answerIndex: 3,
        explanation: '"附近" chỉ khu vực xung quanh gần đó; "旁边" là sát bên cạnh.',
      },
      {
        question: 'Câu cảm thán nào ĐÚNG ngữ pháp?',
        options: ['这件衣服真很红！', '这件衣服真红色！', '她的眼睛真大！', '他的手表很真贵！'],
        answerIndex: 2,
        explanation: 'Cấu trúc "真 + Tính từ" không đi cùng "很".',
      },
      {
        question: '"我问一下老师" có sắc thái gì?',
        options: [
          'Hỏi thầy thật lâu',
          'Hỏi thầy một chút / nhẹ nhàng',
          'Không dám hỏi thầy',
          'Đã hỏi thầy xong rồi',
        ],
        answerIndex: 1,
        explanation: 'Động từ + "一下" biểu thị hành động nhanh, nhẹ nhàng, lịch sự.',
      },
    ],
  },

  // ==================== BÀI 4 ====================
  {
    id: 'hsk2-u4',
    level: 2,
    unit: 4,
    title: 'So sánh & Mua sắm',
    titleZh: '这个比那个便宜',
    titlePinyin: 'Zhège bǐ nàge piányi',
    description:
      'Sử dụng thành thạo câu so sánh hơn với 比, so sánh kém với 没有, hỏi giá cả, số lượng cân nặng và thanh toán khi mua sắm.',
    vocabulary: [
      {
        hanzi: '比',
        pinyin: 'bǐ',
        meaning: 'so với, hơn',
        pos: 'Giới từ',
        exampleZh: '这个比那个便宜一点儿。',
        examplePinyin: 'Zhège bǐ nàge piányi yìdiǎnr.',
        exampleVi: 'Cái này rẻ hơn cái kia một chút.',
      },
      {
        hanzi: '便宜',
        pinyin: 'piányi',
        meaning: 'rẻ',
        pos: 'Tính từ',
        exampleZh: '这家商店的东西很便宜。',
        examplePinyin: 'Zhè jiā shāngdiàn de dōngxi hěn piányi.',
        exampleVi: 'Đồ ở cửa hàng này rất rẻ.',
      },
      {
        hanzi: '贵',
        pinyin: 'guì',
        meaning: 'đắt',
        pos: 'Tính từ',
        exampleZh: '这件衣服太贵了。',
        examplePinyin: 'Zhè jiàn yīfu tài guì le.',
        exampleVi: 'Chiếc áo này đắt quá.',
      },
      {
        hanzi: '件',
        pinyin: 'jiàn',
        meaning: 'chiếc, cái (áo, việc)',
        pos: 'Lượng từ',
        exampleZh: '我想买两件新衣服。',
        examplePinyin: 'Wǒ xiǎng mǎi liǎng jiàn xīn yīfu.',
        exampleVi: 'Tôi muốn mua hai chiếc áo mới.',
      },
      {
        hanzi: '颜色',
        pinyin: 'yánsè',
        meaning: 'màu sắc',
        pos: 'Danh từ',
        exampleZh: '你喜欢什么颜色？',
        examplePinyin: 'Nǐ xǐhuan shénme yánsè?',
        exampleVi: 'Bạn thích màu gì?',
      },
      {
        hanzi: '穿',
        pinyin: 'chuān',
        meaning: 'mặc, đi (giày/tất)',
        pos: 'Động từ',
        exampleZh: '她今天穿了一件白衣服。',
        examplePinyin: 'Tā jīntiān chuān le yí jiàn bái yīfu.',
        exampleVi: 'Hôm nay cô ấy mặc một chiếc áo trắng.',
      },
      {
        hanzi: '卖',
        pinyin: 'mài',
        meaning: 'bán',
        pos: 'Động từ',
        exampleZh: '这个西瓜怎么卖？',
        examplePinyin: 'Zhège xīguā zěnme mài?',
        exampleVi: 'Quả dưa hấu này bán thế nào?',
      },
      {
        hanzi: '公斤',
        pinyin: 'gōngjīn',
        meaning: 'ki-lô-gam (kg)',
        pos: 'Lượng từ',
        exampleZh: '我要买两公斤苹果。',
        examplePinyin: 'Wǒ yào mǎi liǎng gōngjīn píngguǒ.',
        exampleVi: 'Tôi muốn mua hai ký táo.',
      },
      {
        hanzi: '一共',
        pinyin: 'yígòng',
        meaning: 'tổng cộng',
        pos: 'Phó từ',
        exampleZh: '请问一共多少钱？',
        examplePinyin: 'Qǐngwèn yígòng duōshao qián?',
        exampleVi: 'Xin hỏi tổng cộng bao nhiêu tiền?',
      },
      {
        hanzi: '零钱',
        pinyin: 'língqián',
        meaning: 'tiền lẻ',
        pos: 'Danh từ',
        exampleZh: '对不起，我没有零钱。',
        examplePinyin: 'Duìbuqǐ, wǒ méiyǒu língqián.',
        exampleVi: 'Xin lỗi, tôi không có tiền lẻ.',
      },
      {
        hanzi: '一点儿',
        pinyin: 'yìdiǎnr',
        meaning: 'một chút',
        pos: 'Phó từ',
        exampleZh: '可以再便宜一点儿吗？',
        examplePinyin: 'Kěyǐ zài piányi yìdiǎnr ma?',
        exampleVi: 'Có thể rẻ hơn một chút nữa không?',
      },
      {
        hanzi: '错',
        pinyin: 'cuò',
        meaning: 'sai, nhầm',
        pos: 'Tính từ',
        exampleZh: '不错，这件你穿很好看！',
        examplePinyin: 'Búcuò, zhè jiàn nǐ chuān hěn hǎokàn!',
        exampleVi: 'Không tệ đâu, chiếc này bạn mặc rất đẹp!',
      },
    ],
    grammar: [
      {
        pattern: 'A + 比 + B + Tính từ (+ 一点儿 / 多了 / Số lượng)',
        title: 'Câu so sánh hơn với 比',
        explanation:
          'Để nói A hơn B về một đặc điểm, dùng "A 比 B + Tính từ". Muốn nêu mức độ chênh lệch ít hay nhiều, đặt "一点儿" (một chút), "多了" (nhiều) hoặc con số cụ thể ngay SAU tính từ.',
        examples: [
          {
            zh: '这个比那个便宜多了。',
            pinyin: 'Zhège bǐ nàge piányi duō le.',
            vi: 'Cái này rẻ hơn cái kia nhiều.',
          },
          {
            zh: '这件红的比白的贵五十块。',
            pinyin: 'Zhè jiàn hóng de bǐ bái de guì wǔshí kuài.',
            vi: 'Chiếc đỏ này đắt hơn chiếc trắng năm mươi tệ.',
          },
          {
            zh: '今天的西瓜比昨天甜一点儿。',
            pinyin: 'Jīntiān de xīguā bǐ zuótiān tián yìdiǎnr.',
            vi: 'Dưa hấu hôm nay ngọt hơn hôm qua một chút.',
          },
        ],
        commonMistake:
          'Tuyệt đối KHÔNG thêm "很" hoặc "非常" trước tính từ trong câu 比 (sai: 这件比那件很贵). Nếu muốn nhấn mạnh "hơn nhiều", hãy thêm "多了" phía sau tính từ.',
      },
      {
        pattern: 'A + 没有 + B + (那么) + Tính từ',
        title: 'Câu so sánh kém hơn với 没有',
        explanation:
          'Dùng "没有" để biểu thị A không bằng B ở một đặc điểm nào đó. Có thể thêm "那么" trước tính từ để câu nói tự nhiên hơn.',
        examples: [
          {
            zh: '这个苹果没有那个大。',
            pinyin: 'Zhège píngguǒ méiyǒu nàge dà.',
            vi: 'Quả táo này không to bằng quả kia.',
          },
          {
            zh: '坐公共汽车没有坐地铁那么快。',
            pinyin: 'Zuò gōnggòng qìchē méiyǒu zuò dìtiě nàme kuài.',
            vi: 'Đi xe buýt không nhanh bằng đi tàu điện ngầm.',
          },
        ],
        commonMistake:
          'Nhiều người quen dịch "không hơn" là "不比". Lưu ý "A 没有 B…" phổ biến hơn nhiều khi so sánh tự nhiên "A không bằng B".',
      },
      {
        pattern: '可能 + Động từ / Tính từ / Mệnh đề',
        title: 'Diễn tả phỏng đoán với 可能',
        explanation:
          'Dùng phó từ/động từ năng nguyện "可能" (có lẽ, có thể) để đưa ra dự đoán không chắc chắn tuyệt đối.',
        examples: [
          {
            zh: '这件衣服可能有点儿大。',
            pinyin: 'Zhè jiàn yīfu kěnéng yǒudiǎnr dà.',
            vi: 'Chiếc áo này có lẽ hơi rộng một chút.',
          },
          {
            zh: '他可能去超市买东西了。',
            pinyin: 'Tā kěnéng qù chāoshì mǎi dōngxi le.',
            vi: 'Có lẽ anh ấy đi siêu thị mua đồ rồi.',
          },
        ],
        commonMistake:
          'Đừng nhầm "可能" (suy đoán khả năng xảy ra) với "可以" (sự cho phép). Muốn hỏi "Tôi thử được không?" phải nói "我可以试一下吗？", không nói "我可能试一下吗？".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Mua quần áo ở cửa hàng',
        speaker: 'Khách',
        zh: '请问，这件白色的衣服多少钱？',
        pinyin: 'Qǐngwèn, zhè jiàn báisè de yīfu duōshao qián?',
        vi: 'Xin hỏi, chiếc áo màu trắng này bao nhiêu tiền?',
      },
      {
        scene: 'Tình huống 1 · Mua quần áo ở cửa hàng',
        speaker: 'Chủ tiệm',
        zh: '这件二百块。旁边那件黑色的比这件便宜五十块。',
        pinyin: 'Zhè jiàn èrbǎi kuài. Pángbiān nà jiàn hēisè de bǐ zhè jiàn piányi wǔshí kuài.',
        vi: 'Chiếc này hai trăm tệ. Chiếc màu đen bên cạnh rẻ hơn chiếc này năm mươi tệ.',
      },
      {
        scene: 'Tình huống 1 · Mua quần áo ở cửa hàng',
        speaker: 'Khách',
        zh: '颜色不错！我可以试一下吗？',
        pinyin: 'Yánsè búcuò! Wǒ kěyǐ shì yíxià ma?',
        vi: 'Màu sắc đẹp đấy! Tôi mặc thử một chút được không?',
      },
      {
        scene: 'Tình huống 1 · Mua quần áo ở cửa hàng',
        speaker: 'Chủ tiệm',
        zh: '当然可以。您穿这件真好看！',
        pinyin: 'Dāngrán kěyǐ. Nín chuān zhè jiàn zhēn hǎokàn!',
        vi: 'Tất nhiên được ạ. Bạn mặc chiếc này đẹp thật!',
      },
      {
        scene: 'Tình huống 1 · Mua quần áo ở cửa hàng',
        speaker: 'Khách',
        zh: '可能有点儿大，有没有小一点儿的？',
        pinyin: 'Kěnéng yǒudiǎnr dà, yǒu méiyǒu xiǎo yìdiǎnr de?',
        vi: 'Có lẽ hơi rộng chút, có chiếc nhỏ hơn một chút không?',
      },
      {
        scene: 'Tình huống 2 · Mua trái cây và thanh toán',
        speaker: 'Khách',
        zh: '老板，苹果怎么卖？',
        pinyin: 'Lǎobǎn, píngguǒ zěnme mài?',
        vi: 'Ông chủ ơi, táo bán thế nào?',
      },
      {
        scene: 'Tình huống 2 · Mua trái cây và thanh toán',
        speaker: 'Chủ tiệm',
        zh: '十二块一公斤，今天的没有昨天的贵。',
        pinyin: 'Shí’èr kuài yì gōngjīn, jīntiān de méiyǒu zuótiān de guì.',
        vi: 'Mười hai tệ một ký, hôm nay không đắt bằng hôm qua.',
      },
      {
        scene: 'Tình huống 2 · Mua trái cây và thanh toán',
        speaker: 'Khách',
        zh: '好，那给我两公斤吧。一共多少钱？',
        pinyin: 'Hǎo, nà gěi wǒ liǎng gōngjīn ba. Yígòng duōshao qián?',
        vi: 'Được, vậy lấy cho tôi hai ký nhé. Tổng cộng bao nhiêu tiền?',
      },
      {
        scene: 'Tình huống 2 · Mua trái cây và thanh toán',
        speaker: 'Chủ tiệm',
        zh: '一共二十四块。您有零钱吗？',
        pinyin: 'Yígòng èrshísì kuài. Nín yǒu língqián ma?',
        vi: 'Tổng cộng hai mươi tư tệ. Bạn có tiền lẻ không?',
      },
      {
        scene: 'Tình huống 2 · Mua trái cây và thanh toán',
        speaker: 'Khách',
        zh: '没有零钱，我用手机给您吧。',
        pinyin: 'Méiyǒu língqián, wǒ yòng shǒujī gěi nín ba.',
        vi: 'Không có tiền lẻ, tôi chuyển bằng điện thoại cho bác nhé.',
      },
    ],
    wordComparisons: [
      {
        words: ['一点儿', '有点儿'],
        pinyins: ['yìdiǎnr', 'yǒudiǎnr'],
        difference:
          '"一点儿" đứng SAU tính từ (ví dụ: 便宜一点儿 = rẻ hơn chút) hoặc trước danh từ (一点儿水). "有点儿" đứng TRƯỚC tính từ và thường mang sắc thái chưa hài lòng (ví dụ: 有点儿贵 = hơi đắt).',
        examples: [
          {
            zh: '这件衣服可以便宜一点儿吗？',
            pinyin: 'Zhè jiàn yīfu kěyǐ piányi yìdiǎnr ma?',
            vi: 'Chiếc áo này có thể rẻ hơn một chút không?',
          },
          {
            zh: '这件衣服有点儿贵，我不买了。',
            pinyin: 'Zhè jiàn yīfu yǒudiǎnr guì, wǒ bù mǎi le.',
            vi: 'Chiếc áo này hơi đắt, tôi không mua nữa.',
          },
        ],
      },
      {
        words: ['穿', '戴'],
        pinyins: ['chuān', 'dài'],
        difference:
          '"穿" dùng cho quần, áo, váy, giày, tất (những thứ mặc hoặc xỏ vào người). "戴" dùng cho phụ kiện đeo trên người như đồng hồ, kính, mũ, nhẫn.',
        examples: [
          {
            zh: '他今天穿了一件黑色的衣服。',
            pinyin: 'Tā jīntiān chuān le yí jiàn hēisè de yīfu.',
            vi: 'Hôm nay anh ấy mặc một chiếc áo màu đen.',
          },
          {
            zh: '妹妹喜欢戴红色的手表。',
            pinyin: 'Mèimei xǐhuan dài hóngsè de shǒubiǎo.',
            vi: 'Em gái thích đeo chiếc đồng hồ màu đỏ.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Thanh toán di động và đơn vị cân nặng 斤 vs 公斤',
      titleZh: '手机支付与斤、公斤',
      content:
        'Ở Trung Quốc, khi đi chợ mua rau quả người dân thường báo giá theo "斤" (jīn = 500g, nửa ký), khác với "公斤" (1kg = 2斤). Ngoài ra, thanh toán bằng mã QR trên điện thoại rất phổ biến nên ít khi cần dùng đến tiền mặt hay tiền lẻ.',
      tips: [
        'Thấy bảng giá "6块一斤" nghĩa là 12 tệ một ký (1公斤 = 2斤), tránh bị hiểu nhầm khi mua trái cây.',
        'Khi mặc cả nhẹ ở chợ truyền thống, bạn có thể nói vui vẻ: "便宜一点儿吧！" (Bớt chút nhé!).',
        'Trong siêu thị và trung tâm thương mại, giá luôn niêm yết cố định và thanh toán quét mã rất nhanh.',
      ],
    },
    quiz: [
      {
        question: 'Câu so sánh nào sau đây ĐÚNG ngữ pháp?',
        options: [
          '这个比那个很便宜。',
          '这个比那个便宜多了。',
          '这个非常比那个贵。',
          '这个没有那个比贵。',
        ],
        answerIndex: 1,
        explanation: 'Không dùng 很/非常 trước tính từ trong câu 比; thêm 多了 sau tính từ.',
      },
      {
        question: 'Điền đúng "一点儿" hoặc "有点儿": 这件衣服___贵。',
        options: ['一点儿', '有点儿', '一共', '零钱'],
        answerIndex: 1,
        explanation: '"有点儿" đứng trước tính từ mang sắc thái hơi không hài lòng.',
      },
      {
        question: 'Động từ nào dùng cho áo quần, giày dép?',
        options: ['戴', '穿', '卖', '送'],
        answerIndex: 1,
        explanation: 'Dùng "穿" cho quần áo, giày dép; dùng "戴" cho phụ kiện như đồng hồ, mũ.',
      },
      {
        question: 'Câu "这个苹果没有那个大" có nghĩa là:',
        options: [
          'Quả táo này to hơn quả kia',
          'Quả táo này không to bằng quả kia',
          'Không có quả táo nào to',
          'Hai quả táo to bằng nhau',
        ],
        answerIndex: 1,
        explanation: 'Cấu trúc "A 没有 B + Tính từ" biểu thị A không bằng B.',
      },
      {
        question: '"两公斤" tương đương với bao nhiêu "斤" ở chợ Trung Quốc?',
        options: ['两斤', '三斤', '四斤', '五斤'],
        answerIndex: 2,
        explanation: '1公斤 = 2斤, vì vậy 两公斤 (2kg) = 四斤.',
      },
    ],
  },

  // ==================== BÀI 5 ====================
  {
    id: 'hsk2-u5',
    level: 2,
    unit: 5,
    title: 'Thời tiết, Sở thích & Chọn lựa',
    titleZh: '你喜欢喝咖啡还是茶？',
    titlePinyin: 'Nǐ xǐhuan hē kāfēi háishi chá?',
    description:
      'Học cách hỏi lựa chọn với 还是, nêu khả năng thay thế với 或者, diễn đạt sự tương phản bằng 虽然…但是… và nói về thời tiết, sở thích.',
    vocabulary: [
      {
        hanzi: '咖啡',
        pinyin: 'kāfēi',
        meaning: 'cà phê',
        pos: 'Danh từ',
        exampleZh: '我早上喜欢喝一杯咖啡。',
        examplePinyin: 'Wǒ zǎoshang xǐhuan hē yì bēi kāfēi.',
        exampleVi: 'Buổi sáng tôi thích uống một cốc cà phê.',
      },
      {
        hanzi: '还是',
        pinyin: 'háishi',
        meaning: 'hay là (trong câu hỏi)',
        pos: 'Liên từ',
        exampleZh: '你想喝咖啡还是茶？',
        examplePinyin: 'Nǐ xiǎng hē kāfēi háishi chá?',
        exampleVi: 'Bạn muốn uống cà phê hay là trà?',
      },
      {
        hanzi: '或者',
        pinyin: 'huòzhě',
        meaning: 'hoặc là (trong câu kể)',
        pos: 'Liên từ',
        exampleZh: '晚上我可以看电影或者听音乐。',
        examplePinyin: 'Wǎnshang wǒ kěyǐ kàn diànyǐng huòzhě tīng yīnyuè.',
        exampleVi: 'Buổi tối tôi có thể xem phim hoặc nghe nhạc.',
      },
      {
        hanzi: '晴',
        pinyin: 'qíng',
        meaning: 'nắng, trời quang',
        pos: 'Tính từ',
        exampleZh: '明天是晴天，我们去公园吧。',
        examplePinyin: 'Míngtiān shì qíngtiān, wǒmen qù gōngyuán ba.',
        exampleVi: 'Ngày mai trời nắng, chúng ta đi công viên nhé.',
      },
      {
        hanzi: '阴',
        pinyin: 'yīn',
        meaning: 'âm u, râm mát',
        pos: 'Tính từ',
        exampleZh: '今天阴天，可能要下雨。',
        examplePinyin: 'Jīntiān yīntiān, kěnéng yào xià yǔ.',
        exampleVi: 'Hôm nay trời âm u, có lẽ sắp mưa.',
      },
      {
        hanzi: '雪',
        pinyin: 'xuě',
        meaning: 'tuyết',
        pos: 'Danh từ',
        exampleZh: '冬天北京常常下雪。',
        examplePinyin: 'Dōngtiān Běijīng chángcháng xià xuě.',
        exampleVi: 'Mùa đông ở Bắc Kinh thường có tuyết rơi.',
      },
      {
        hanzi: '刮风',
        pinyin: 'guāfēng',
        meaning: 'có gió thổi',
        pos: 'Động từ',
        exampleZh: '外面刮风了，多穿点儿衣服。',
        examplePinyin: 'Wàimiàn guāfēng le, duō chuān diǎnr yīfu.',
        exampleVi: 'Bên ngoài có gió rồi, mặc thêm chút áo đi.',
      },
      {
        hanzi: '觉得',
        pinyin: 'juéde',
        meaning: 'cảm thấy, cho rằng',
        pos: 'Động từ',
        exampleZh: '我觉得今天很舒服。',
        examplePinyin: 'Wǒ juéde jīntiān hěn shūfu.',
        exampleVi: 'Tôi cảm thấy hôm nay rất dễ chịu.',
      },
      {
        hanzi: '希望',
        pinyin: 'xīwàng',
        meaning: 'hy vọng',
        pos: 'Động từ',
        exampleZh: '我希望明天不要刮风。',
        examplePinyin: 'Wǒ xīwàng míngtiān bú yào guāfēng.',
        exampleVi: 'Tôi hy vọng ngày mai đừng có gió lớn.',
      },
      {
        hanzi: '非常',
        pinyin: 'fēicháng',
        meaning: 'vô cùng, rất',
        pos: 'Phó từ',
        exampleZh: '我非常喜欢唱歌。',
        examplePinyin: 'Wǒ fēicháng xǐhuan chànggē.',
        exampleVi: 'Tôi vô cùng thích hát.',
      },
      {
        hanzi: '唱歌',
        pinyin: 'chànggē',
        meaning: 'hát',
        pos: 'Động từ',
        exampleZh: '你唱歌真好听！',
        examplePinyin: 'Nǐ chànggē zhēn hǎotīng!',
        exampleVi: 'Bạn hát hay thật đấy!',
      },
      {
        hanzi: '跳舞',
        pinyin: 'tiàowǔ',
        meaning: 'nhảy múa',
        pos: 'Động từ',
        exampleZh: '她每天晚上都学跳舞。',
        examplePinyin: 'Tā měitiān wǎnshang dōu xué tiàowǔ.',
        exampleVi: 'Tối nào cô ấy cũng học nhảy.',
      },
    ],
    grammar: [
      {
        pattern: 'A + 还是 + B？',
        title: 'Câu hỏi lựa chọn với 还是',
        explanation:
          'Dùng "还是" trong câu hỏi để yêu cầu người nghe chọn một trong hai phương án A hoặc B. Không thêm "吗" ở cuối câu.',
        examples: [
          {
            zh: '你喜欢喝咖啡还是茶？',
            pinyin: 'Nǐ xǐhuan hē kāfēi háishi chá?',
            vi: 'Bạn thích uống cà phê hay trà?',
          },
          {
            zh: '我们星期六去还是星期天去？',
            pinyin: 'Wǒmen xīngqīliù qù háishi xīngqītiān qù?',
            vi: 'Chúng ta đi thứ Bảy hay Chủ nhật?',
          },
        ],
        commonMistake:
          'Lỗi rất hay gặp là thêm "吗" cuối câu hỏi lựa chọn (sai: 你喝咖啡还是茶吗？). Hãy bỏ hẳn "吗".',
      },
      {
        pattern: 'A + 或者 + B',
        title: 'Nêu lựa chọn trong câu trần thuật',
        explanation:
          'Dùng "或者" trong câu khẳng định khi người nói đưa ra gợi ý hoặc cho biết cả hai phương án đều được.',
        examples: [
          {
            zh: '喝咖啡或者喝茶都可以。',
            pinyin: 'Hē kāfēi huòzhě hē chá dōu kěyǐ.',
            vi: 'Uống cà phê hoặc uống trà đều được.',
          },
          {
            zh: '下雨天我喜欢在家唱歌或者跳舞。',
            pinyin: 'Xià yǔ tiān wǒ xǐhuan zài jiā chànggē huòzhě tiàowǔ.',
            vi: 'Ngày mưa tôi thích ở nhà hát hoặc nhảy.',
          },
        ],
        commonMistake:
          'Người Việt hay dùng một chữ "hoặc/hay" cho cả câu hỏi và câu kể nên nhầm lẫn "还是" và "或者". Nhớ: hỏi dùng "还是", kể dùng "或者".',
      },
      {
        pattern: '虽然……，但是……',
        title: 'Cặp liên từ nhượng bộ "tuy… nhưng…"',
        explanation:
          'Dùng để nối hai mệnh đề có nghĩa tương phản. Tiếng Trung thường giữ đủ cả cặp "虽然…但是…" để mạch câu chặt chẽ.',
        examples: [
          {
            zh: '虽然外面刮风了，但是不冷。',
            pinyin: 'Suīrán wàimiàn guāfēng le, dànshì bù lěng.',
            vi: 'Tuy bên ngoài có gió nhưng không lạnh.',
          },
          {
            zh: '虽然她唱歌一般，但是跳舞非常棒。',
            pinyin: 'Suīrán tā chànggē yìbān, dànshì tiàowǔ fēicháng bàng.',
            vi: 'Tuy cô ấy hát bình thường nhưng nhảy rất giỏi.',
          },
          {
            zh: '虽然下雪了，但是我觉得非常漂亮。',
            pinyin: 'Suīrán xià xuě le, dànshì wǒ juéde fēicháng piàoliang.',
            vi: 'Tuy trời có tuyết rơi nhưng tôi thấy đẹp lắm.',
          },
        ],
        commonMistake:
          'Ở HSK 2, người Việt hay quên vế "但是" hoặc ghép sai "虽然…所以…" lẫn với "因为…所以…". Hãy luyện phản xạ đi cặp "虽然…但是…" (hoặc "虽然…可是…").',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chọn đồ uống tại quán',
        speaker: 'Vy',
        zh: '你喜欢喝咖啡还是茶？',
        pinyin: 'Nǐ xǐhuan hē kāfēi háishi chá?',
        vi: 'Bạn thích uống cà phê hay trà?',
      },
      {
        scene: 'Tình huống 1 · Chọn đồ uống tại quán',
        speaker: 'Phong',
        zh: '我上午喜欢喝咖啡，下午喝茶或者果汁都可以。',
        pinyin: 'Wǒ shàngwǔ xǐhuan hē kāfēi, xiàwǔ hē chá huòzhě guǒzhī dōu kěyǐ.',
        vi: 'Buổi sáng tôi thích uống cà phê, buổi chiều uống trà hoặc nước trái cây đều được.',
      },
      {
        scene: 'Tình huống 1 · Chọn đồ uống tại quán',
        speaker: 'Vy',
        zh: '我觉得这家店的咖啡非常香！',
        pinyin: 'Wǒ juéde zhè jiā diàn de kāfēi fēicháng xiāng!',
        vi: 'Tôi thấy cà phê quán này thơm vô cùng!',
      },
      {
        scene: 'Tình huống 1 · Chọn đồ uống tại quán',
        speaker: 'Phong',
        zh: '那我点一杯热咖啡，外面刮风了，有点儿冷。',
        pinyin: 'Nà wǒ diǎn yì bēi rè kāfēi, wàimiàn guāfēng le, yǒudiǎnr lěng.',
        vi: 'Vậy tôi gọi một cốc cà phê nóng, bên ngoài gió rồi, hơi lạnh.',
      },
      {
        scene: 'Tình huống 1 · Chọn đồ uống tại quán',
        speaker: 'Vy',
        zh: '好，希望明天是晴天，不要像今天这样阴天。',
        pinyin: 'Hǎo, xīwàng míngtiān shì qíngtiān, bú yào xiàng jīntiān zhèyàng yīntiān.',
        vi: 'Ừ, hy vọng ngày mai trời nắng, đừng âm u như hôm nay nữa.',
      },
      {
        scene: 'Tình huống 2 · Nói về tuyết và sở thích',
        speaker: 'Phong',
        zh: '你见过下雪吗？',
        pinyin: 'Nǐ jiànguo xià xuě ma?',
        vi: 'Bạn từng thấy tuyết rơi chưa?',
      },
      {
        scene: 'Tình huống 2 · Nói về tuyết và sở thích',
        speaker: 'Vy',
        zh: '没有，我希望今年冬天能去北京看雪。',
        pinyin: 'Méiyǒu, wǒ xīwàng jīnnián dōngtiān néng qù Běijīng kàn xuě.',
        vi: 'Chưa, tôi hy vọng mùa đông năm nay có thể đi Bắc Kinh ngắm tuyết.',
      },
      {
        scene: 'Tình huống 2 · Nói về tuyết và sở thích',
        speaker: 'Phong',
        zh: '虽然冬天很冷，但是下雪以后非常好玩！',
        pinyin: 'Suīrán dōngtiān hěn lěng, dànshì xià xuě yǐhòu fēicháng hǎowán!',
        vi: 'Tuy mùa đông rất lạnh nhưng sau khi tuyết rơi thì vui lắm!',
      },
      {
        scene: 'Tình huống 2 · Nói về tuyết và sở thích',
        speaker: 'Vy',
        zh: '对了，你平时在家喜欢唱歌还是跳舞？我两个都喜欢！',
        pinyin: 'Duì le, nǐ píngshí zài jiā xǐhuan chànggē háishi tiàowǔ? Wǒ liǎng ge dōu xǐhuan!',
        vi: 'À đúng rồi, bình thường ở nhà bạn thích hát hay nhảy? Tôi thích cả hai!',
      },
    ],
    wordComparisons: [
      {
        words: ['还是', '或者'],
        pinyins: ['háishi', 'huòzhě'],
        difference:
          '"还是" dùng trong câu hỏi lựa chọn (hoặc câu chứa vế nghi vấn). "或者" dùng trong câu trần thuật để nêu ra các khả năng lựa chọn.',
        examples: [
          {
            zh: '明天你想去唱歌还是跳舞？',
            pinyin: 'Míngtiān nǐ xiǎng qù chànggē háishi tiàowǔ?',
            vi: 'Ngày mai bạn muốn đi hát hay đi nhảy?',
          },
          {
            zh: '周末我可以唱歌或者去旅游。',
            pinyin: 'Zhōumò wǒ kěyǐ chànggē huòzhě qù lǚyóu.',
            vi: 'Cuối tuần tôi có thể đi hát hoặc đi du lịch.',
          },
        ],
      },
      {
        words: ['觉得', '以为'],
        pinyins: ['juéde', 'yǐwéi'],
        difference:
          '"觉得" nêu cảm nhận, quan điểm hiện tại một cách trung lập. "以为" chỉ suy nghĩ trước đó mà sau này phát hiện ra là NHẦM hoặc không đúng thực tế.',
        examples: [
          {
            zh: '我觉得这杯咖啡很好喝。',
            pinyin: 'Wǒ juéde zhè bēi kāfēi hěn hǎohē.',
            vi: 'Tôi thấy cốc cà phê này rất ngon.',
          },
          {
            zh: '我以为今天是晴天，没想到刮风了。',
            pinyin: 'Wǒ yǐwéi jīntiān shì qíngtiān, méi xiǎngdào guāfēng le.',
            vi: 'Tôi tưởng hôm nay trời nắng, không ngờ lại có gió.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Văn hóa uống trà và quán cà phê hiện đại',
      titleZh: '茶文化与现代咖啡馆',
      content:
        'Trung Quốc nổi tiếng với truyền thống uống trà hàng nghìn năm như trà xanh, trà ô long hay trà phổ nhĩ. Bên cạnh đó, tại các thành phố lớn hiện nay, quán cà phê mọc lên dày đặc và trở thành điểm hẹn học tập, làm việc quen thuộc của giới trẻ.',
      tips: [
        'Khi đến nhà bạn người Trung Quốc chơi, chủ nhà thường rót sẵn trà nóng thay vì nước đá.',
        'Trong quán cà phê hay trà sữa, nhân viên thường hỏi bạn chọn nóng hay đá ("热的还是冰的？") và mức đường.',
        'Khi hỏi thời tiết mùa đông ở miền Bắc, đừng quên chuẩn bị áo ấm vì gió lạnh khô rất khác miền Nam.',
      ],
    },
    quiz: [
      {
        question: 'Điền từ đúng vào câu hỏi: 你想今天去___明天去？',
        options: ['或者', '还是', '虽然', '但是'],
        answerIndex: 1,
        explanation: 'Câu hỏi lựa chọn bắt buộc dùng "还是".',
      },
      {
        question: 'Điền từ đúng vào câu trần thuật: 喝茶___喝咖啡都可以。',
        options: ['还是', '或者', '但是', '因为'],
        answerIndex: 1,
        explanation: 'Câu trần thuật nêu khả năng lựa chọn dùng "或者".',
      },
      {
        question: 'Câu nào dịch đúng "Tôi tưởng hôm nay trời nắng, hóa ra trời âm u"?',
        options: [
          '我觉得今天是晴天，但是阴天了。',
          '我以为今天是晴天，没想到是阴天。',
          '我希望今天是晴天，还是阴天。',
          '虽然今天晴天，但是下雪了。',
        ],
        answerIndex: 1,
        explanation: 'Dùng "以为" khi nói về nhận định sai lệch so với thực tế.',
      },
      {
        question: 'Cặp liên từ nào đi đúng với nhau?',
        options: ['虽然……所以……', '因为……但是……', '虽然……但是……', '还是……或者……'],
        answerIndex: 2,
        explanation: 'Cặp liên từ nhượng bộ chuẩn là "虽然……但是……".',
      },
      {
        question: 'Cụm từ "刮风" có nghĩa là gì?',
        options: ['Tuyết rơi', 'Trời nắng', 'Có gió thổi', 'Trời mưa'],
        answerIndex: 2,
        explanation: '"刮风" nghĩa là có gió thổi; "下雪" là tuyết rơi.',
      },
    ],
  },

  // ==================== BÀI 6 ====================
  {
    id: 'hsk2-u6',
    level: 2,
    unit: 6,
    title: 'Đặt vé & Khách sạn',
    titleZh: '我买了一张去上海的火车票',
    titlePinyin: 'Wǒ mǎi le yì zhāng qù Shànghǎi de huǒchēpiào',
    description:
      'Học cách mua vé tàu, làm thủ tục nhận phòng khách sạn, diễn đạt hành động đã hoàn tất với 了 và giải thích lý do bằng 因为…所以…',
    vocabulary: [
      {
        hanzi: '火车站',
        pinyin: 'huǒchēzhàn',
        meaning: 'ga tàu hỏa',
        pos: 'Danh từ',
        exampleZh: '从这儿到火车站要二十分钟。',
        examplePinyin: 'Cóng zhèr dào huǒchēzhàn yào èrshí fēnzhōng.',
        exampleVi: 'Từ đây đến ga tàu hỏa mất hai mươi phút.',
      },
      {
        hanzi: '票',
        pinyin: 'piào',
        meaning: 'vé',
        pos: 'Danh từ',
        exampleZh: '我买了一张去上海的票。',
        examplePinyin: 'Wǒ mǎi le yì zhāng qù Shànghǎi de piào.',
        exampleVi: 'Tôi đã mua một tấm vé đi Thượng Hải.',
      },
      {
        hanzi: '张',
        pinyin: 'zhāng',
        meaning: 'tấm, tờ, chiếc (lượng từ)',
        pos: 'Lượng từ',
        exampleZh: '请给我两张火车票。',
        examplePinyin: 'Qǐng gěi wǒ liǎng zhāng huǒchēpiào.',
        exampleVi: 'Vui lòng cho tôi hai tấm vé tàu.',
      },
      {
        hanzi: '宾馆',
        pinyin: 'bīnguǎn',
        meaning: 'khách sạn',
        pos: 'Danh từ',
        exampleZh: '这家宾馆离火车站很近。',
        examplePinyin: 'Zhè jiā bīnguǎn lí huǒchēzhàn hěn jìn.',
        exampleVi: 'Khách sạn này cách ga tàu hỏa rất gần.',
      },
      {
        hanzi: '房间',
        pinyin: 'fángjiān',
        meaning: 'phòng',
        pos: 'Danh từ',
        exampleZh: '我的房间又干净又大。',
        examplePinyin: 'Wǒ de fángjiān yòu gānjìng yòu dà.',
        exampleVi: 'Phòng của tôi vừa sạch sẽ vừa rộng.',
      },
      {
        hanzi: '服务员',
        pinyin: 'fúwùyuán',
        meaning: 'nhân viên phục vụ',
        pos: 'Danh từ',
        exampleZh: '服务员，请帮我开一下门。',
        examplePinyin: 'Fúwùyuán, qǐng bāng wǒ kāi yíxià mén.',
        exampleVi: 'Nhân viên ơi, vui lòng giúp tôi mở cửa một chút.',
      },
      {
        hanzi: '准备',
        pinyin: 'zhǔnbèi',
        meaning: 'chuẩn bị',
        pos: 'Động từ',
        exampleZh: '我已经准备好行李了。',
        examplePinyin: 'Wǒ yǐjīng zhǔnbèi hǎo xíngli le.',
        exampleVi: 'Tôi đã chuẩn bị xong hành lý rồi.',
      },
      {
        hanzi: '开始',
        pinyin: 'kāishǐ',
        meaning: 'bắt đầu',
        pos: 'Động từ',
        exampleZh: '明天我们就开始旅游了。',
        examplePinyin: 'Míngtiān wǒmen jiù kāishǐ lǚyóu le.',
        exampleVi: 'Ngày mai chúng tôi bắt đầu đi du lịch rồi.',
      },
      {
        hanzi: '已经',
        pinyin: 'yǐjīng',
        meaning: 'đã',
        pos: 'Phó từ',
        exampleZh: '他已经到宾馆了。',
        examplePinyin: 'Tā yǐjīng dào bīnguǎn le.',
        exampleVi: 'Anh ấy đã đến khách sạn rồi.',
      },
      {
        hanzi: '护照',
        pinyin: 'hùzhào',
        meaning: 'hộ chiếu',
        pos: 'Danh từ',
        exampleZh: '住宾馆请给我看一下您的护照。',
        examplePinyin: 'Zhù bīnguǎn qǐng gěi wǒ kàn yíxià nín de hùzhào.',
        exampleVi: 'Nhận phòng khách sạn vui lòng cho tôi xem hộ chiếu của bạn.',
      },
      {
        hanzi: '行李',
        pinyin: 'xíngli',
        meaning: 'hành lý',
        pos: 'Danh từ',
        exampleZh: '我的行李有点儿多。',
        examplePinyin: 'Wǒ de xíngli yǒudiǎnr duō.',
        exampleVi: 'Hành lý của tôi hơi nhiều.',
      },
      {
        hanzi: '舒服',
        pinyin: 'shūfu',
        meaning: 'thoải mái, dễ chịu',
        pos: 'Tính từ',
        exampleZh: '这个房间住着很舒服。',
        examplePinyin: 'Zhège fángjiān zhùzhe hěn shūfu.',
        exampleVi: 'Ở phòng này rất thoải mái.',
      },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + Động từ + 了 + Số lượng + Tân ngữ',
        title: 'Trợ từ 了 diễn tả hành động đã hoàn thành',
        explanation:
          'Đặt "了" ngay sau động từ (và trước tân ngữ có số lượng) để nhấn mạnh hành động đã thực sự hoàn tất.',
        examples: [
          {
            zh: '我买了一张去上海的火车票。',
            pinyin: 'Wǒ mǎi le yì zhāng qù Shànghǎi de huǒchēpiào.',
            vi: 'Tôi đã mua một tấm vé tàu đi Thượng Hải.',
          },
          {
            zh: '她订了两个大房间。',
            pinyin: 'Tā dìng le liǎng ge dà fángjiān.',
            vi: 'Cô ấy đã đặt hai phòng lớn.',
          },
        ],
        commonMistake:
          'Khi phủ định hành động đã qua, bắt buộc phải dùng "没" và BỎ chữ "了" (đúng: 我没买票; sai: 我没买了票).',
      },
      {
        pattern: '因为……，所以……',
        title: 'Cặp liên từ nguyên nhân – kết quả',
        explanation:
          'Dùng "因为" ở mệnh đề nêu lý do và "所以" ở mệnh đề nêu kết quả ("bởi vì… cho nên…").',
        examples: [
          {
            zh: '因为行李很多，所以我们打车去火车站。',
            pinyin: 'Yīnwèi xíngli hěn duō, suǒyǐ wǒmen dǎchē qù huǒchēzhàn.',
            vi: 'Vì hành lý rất nhiều nên chúng tôi bắt taxi ra ga tàu.',
          },
          {
            zh: '因为这家宾馆很舒服，所以我很喜欢住这儿。',
            pinyin: 'Yīnwèi zhè jiā bīnguǎn hěn shūfu, suǒyǐ wǒ hěn xǐhuan zhù zhèr.',
            vi: 'Vì khách sạn này rất thoải mái nên tôi rất thích ở đây.',
          },
        ],
        commonMistake:
          'Lưu ý trong tiếng Trung khi đã có "因为" ở đầu câu, không lặp thêm "因为" hay dùng lẫn "但是" ở vế kết quả.',
      },
      {
        pattern: '已经 + Động từ / Tính từ + 了',
        title: 'Nhấn mạnh trạng thái đã xảy ra với 已经…了',
        explanation:
          'Phó từ "已经" thường phối hợp với trợ từ "了" ở cuối câu để nhấn mạnh sự việc đã hoàn thành tính đến thời điểm nói.',
        examples: [
          {
            zh: '我已经准备好护照了。',
            pinyin: 'Wǒ yǐjīng zhǔnbèi hǎo hùzhào le.',
            vi: 'Tôi đã chuẩn bị xong hộ chiếu rồi.',
          },
          {
            zh: '火车已经开了。',
            pinyin: 'Huǒchē yǐjīng kāi le.',
            vi: 'Tàu đã chạy rồi.',
          },
        ],
        commonMistake:
          'Không đặt "已经" trước đại từ nhân xưng nếu chủ ngữ không mang nghĩa so sánh đặc biệt (tránh: 已经我买了票; đúng: 我已经买票了).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Mua vé tàu đi Thượng Hải',
        speaker: 'Tùng',
        zh: '我买了一张去上海的火车票，你买了吗？',
        pinyin: 'Wǒ mǎi le yì zhāng qù Shànghǎi de huǒchēpiào, nǐ mǎi le ma?',
        vi: 'Tôi đã mua một tấm vé tàu đi Thượng Hải rồi, bạn mua chưa?',
      },
      {
        scene: 'Tình huống 1 · Mua vé tàu đi Thượng Hải',
        speaker: 'An',
        zh: '我也已经买好了！你准备好了吗？',
        pinyin: 'Wǒ yě yǐjīng mǎi hǎo le! Nǐ zhǔnbèi hǎo le ma?',
        vi: 'Tôi cũng đã mua xong rồi! Bạn chuẩn bị xong chưa?',
      },
      {
        scene: 'Tình huống 1 · Mua vé tàu đi Thượng Hải',
        speaker: 'Tùng',
        zh: '差不多了，我带了护照和行李，还有一本书。',
        pinyin: 'Chàbuduō le, wǒ dài le hùzhào hé xíngli, hái yǒu yì běn shū.',
        vi: 'Gần xong rồi, tôi mang theo hộ chiếu, hành lý và cả một quyển sách.',
      },
      {
        scene: 'Tình huống 1 · Mua vé tàu đi Thượng Hải',
        speaker: 'An',
        zh: '因为行李不少，我们早点儿打车去火车站吧。',
        pinyin: 'Yīnwèi xíngli bù shǎo, wǒmen zǎodiǎnr dǎchē qù huǒchēzhàn ba.',
        vi: 'Vì hành lý không ít, chúng ta bắt taxi ra ga tàu sớm một chút nhé.',
      },
      {
        scene: 'Tình huống 2 · Nhận phòng khách sạn',
        speaker: 'Tùng',
        zh: '你好，我们之前订了一个房间。',
        pinyin: 'Nǐ hǎo, wǒmen zhīqián dìng le yí ge fángjiān.',
        vi: 'Chào bạn, trước đó chúng tôi đã đặt một phòng.',
      },
      {
        scene: 'Tình huống 2 · Nhận phòng khách sạn',
        speaker: 'Nhân viên',
        zh: '欢迎光临！请给我看一下你们的护照。',
        pinyin: 'Huānyíng guānglín! Qǐng gěi wǒ kàn yíxià nǐmen de hùzhào.',
        vi: 'Chào mừng quý khách! Vui lòng cho tôi xem hộ chiếu của hai bạn.',
      },
      {
        scene: 'Tình huống 2 · Nhận phòng khách sạn',
        speaker: 'An',
        zh: '给你。请问房间在几楼？',
        pinyin: 'Gěi nǐ. Qǐngwèn fángjiān zài jǐ lóu?',
        vi: 'Gửi bạn. Cho hỏi phòng ở tầng mấy vậy?',
      },
      {
        scene: 'Tình huống 2 · Nhận phòng khách sạn',
        speaker: 'Nhân viên',
        zh: '在五楼508号，房间很大，住着很舒服。',
        pinyin: 'Zài wǔ lóu wǔ líng bā hào, fángjiān hěn dà, zhùzhe hěn shūfu.',
        vi: 'Ở tầng năm phòng 508, phòng rất rộng, ở rất thoải mái ạ.',
      },
      {
        scene: 'Tình huống 2 · Nhận phòng khách sạn',
        speaker: 'Tùng',
        zh: '谢谢服务员！早餐几点开始？',
        pinyin: 'Xièxie fúwùyuán! Zǎocān jǐ diǎn kāishǐ?',
        vi: 'Cảm ơn nhân viên! Bữa sáng bắt đầu lúc mấy giờ?',
      },
    ],
    wordComparisons: [
      {
        words: ['宾馆', '饭店'],
        pinyins: ['bīnguǎn', 'fàndiàn'],
        difference:
          '"宾馆" chuyên chỉ nơi lưu trú (khách sạn). "饭店" ở ngữ cảnh hiện đại thường chỉ nhà hàng ăn uống, nhưng với các khách sạn lớn lâu đời cũng có thể gọi là "大饭店" (ví dụ: 北京饭店).',
        examples: [
          {
            zh: '我们晚上住在这家宾馆。',
            pinyin: 'Wǒmen wǎnshang zhù zài zhè jiā bīnguǎn.',
            vi: 'Tối nay chúng tôi nghỉ tại khách sạn này.',
          },
          {
            zh: '中午我们去旁边的饭店吃饭吧。',
            pinyin: 'Zhōngwǔ wǒmen qù pángbiān de fàndiàn chīfàn ba.',
            vi: 'Buổi trưa chúng ta sang nhà hàng bên cạnh ăn cơm đi.',
          },
        ],
      },
      {
        words: ['已经', '刚'],
        pinyins: ['yǐjīng', 'gāng'],
        difference:
          '"已经" nhấn mạnh sự việc đã hoàn thành tính đến hiện tại (không nhấn mạnh mới hay lâu). "刚" nhấn mạnh hành động VỪA MỚI xảy ra cách đây rất ngắn.',
        examples: [
          {
            zh: '我已经到火车站了。',
            pinyin: 'Wǒ yǐjīng dào huǒchēzhàn le.',
            vi: 'Tôi đã tới ga tàu rồi.',
          },
          {
            zh: '我刚买到去上海的票。',
            pinyin: 'Wǒ gāng mǎidào qù Shànghǎi de piào.',
            vi: 'Tôi vừa mới mua được vé đi Thượng Hải.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Lưu ý khi đi tàu và nhận phòng khách sạn tại Trung Quốc',
      titleZh: '乘火车与住宾馆须知',
      content:
        'Vé tàu ở Trung Quốc hiện nay chủ yếu là vé điện tử gắn trực tiếp với hộ chiếu hoặc căn cước. Khi làm thủ tục nhận phòng khách sạn, du khách nước ngoài bắt buộc phải xuất trình hộ chiếu gốc có thị thực hợp lệ.',
      tips: [
        'Luôn mang theo hộ chiếu gốc bên người khi đi tàu hỏa và nhận phòng khách sạn.',
        'Đừng quên kiểm tra xem khách sạn có đón khách nước ngoài hay không trước khi đặt phòng.',
        'Ở nhà ga tàu cao tốc thường có cửa riêng kiểm tra hộ chiếu thủ công nếu máy tự động không quét được.',
      ],
    },
    quiz: [
      {
        question: 'Lượng từ nào đi đúng với "火车票" (vé tàu)?',
        options: ['件', '张', '块', '本'],
        answerIndex: 1,
        explanation: 'Vật phẳng mỏng như vé, giấy, ảnh dùng lượng từ "张".',
      },
      {
        question: 'Phủ định đúng của câu "我买了票" là:',
        options: ['我不买票', '我没买了票', '我没买票', '我已经不买票'],
        answerIndex: 2,
        explanation: 'Phủ định hành động đã xảy ra dùng "没 + Động từ" và bỏ "了".',
      },
      {
        question: 'Điền cặp từ hợp lý: ___行李很多，___我们打车去吧。',
        options: ['虽然……但是……', '因为……所以……', '还是……或者……', '比……更……'],
        answerIndex: 1,
        explanation: 'Cặp nguyên nhân – kết quả là "因为……所以……".',
      },
      {
        question: 'Muốn nhấn mạnh "Tôi VỪA MỚI đến khách sạn", nên dùng từ nào?',
        options: ['已经', '刚', '准备', '开始'],
        answerIndex: 1,
        explanation: '"刚" diễn tả hành động vừa mới xảy ra tức thì.',
      },
      {
        question: 'Khi làm thủ tục nhận phòng khách sạn ở Trung Quốc, du khách bắt buộc phải đưa giấy tờ gì?',
        options: ['报纸', '手表', '护照', '零钱'],
        answerIndex: 2,
        explanation: '"护照" (hộ chiếu) là giấy tờ bắt buộc khi nhận phòng khách sạn.',
      },
    ],
  },

  // ==================== BÀI 7 ====================
  {
    id: 'hsk2-u7',
    level: 2,
    unit: 7,
    title: 'Khám bệnh & Nghỉ ngơi',
    titleZh: '我有点儿发烧，需要休息',
    titlePinyin: 'Wǒ yǒudiǎnr fāshāo, xūyào xiūxi',
    description:
      'Biết cách miêu tả triệu chứng ốm đau cơ bản, dùng 有点儿, đưa ra lời khuyên với 需要/应该, nhắc nhở bằng 别 và động viên người bệnh.',
    vocabulary: [
      {
        hanzi: '发烧',
        pinyin: 'fāshāo',
        meaning: 'bị sốt',
        pos: 'Động từ',
        exampleZh: '我昨天晚上发烧了。',
        examplePinyin: 'Wǒ zuótiān wǎnshang fāshāo le.',
        exampleVi: 'Tối hôm qua tôi bị sốt rồi.',
      },
      {
        hanzi: '感冒',
        pinyin: 'gǎnmào',
        meaning: 'bị cảm',
        pos: 'Động từ',
        exampleZh: '天气冷，小心感冒。',
        examplePinyin: 'Tiānqì lěng, xiǎoxīn gǎnmào.',
        exampleVi: 'Trời lạnh rồi, cẩn thận bị cảm nhé.',
      },
      {
        hanzi: '疼',
        pinyin: 'téng',
        meaning: 'đau',
        pos: 'Tính từ',
        exampleZh: '我今天头很疼。',
        examplePinyin: 'Wǒ jīntiān tóu hěn téng.',
        exampleVi: 'Hôm nay tôi rất đau đầu.',
      },
      {
        hanzi: '药',
        pinyin: 'yào',
        meaning: 'thuốc',
        pos: 'Danh từ',
        exampleZh: '你别忘了吃药。',
        examplePinyin: 'Nǐ bié wàng le chī yào.',
        exampleVi: 'Bạn đừng quên uống thuốc nhé.',
      },
      {
        hanzi: '休息',
        pinyin: 'xiūxi',
        meaning: 'nghỉ ngơi',
        pos: 'Động từ',
        exampleZh: '你应该在家好好休息。',
        examplePinyin: 'Nǐ yīnggāi zài jiā hǎohāo xiūxi.',
        exampleVi: 'Bạn nên ở nhà nghỉ ngơi cho khỏe.',
      },
      {
        hanzi: '应该',
        pinyin: 'yīnggāi',
        meaning: 'nên',
        pos: 'Động từ',
        exampleZh: '生病了应该去看医生。',
        examplePinyin: 'Shēngbìng le yīnggāi qù kàn yīshēng.',
        exampleVi: 'Bị ốm rồi thì nên đi khám bác sĩ.',
      },
      {
        hanzi: '需要',
        pinyin: 'xūyào',
        meaning: 'cần',
        pos: 'Động từ',
        exampleZh: '我现在需要喝点儿热水。',
        examplePinyin: 'Wǒ xiànzài xūyào hē diǎnr rè shuǐ.',
        exampleVi: 'Bây giờ tôi cần uống chút nước nóng.',
      },
      {
        hanzi: '有点儿',
        pinyin: 'yǒudiǎnr',
        meaning: 'hơi, có chút',
        pos: 'Phó từ',
        exampleZh: '我今天有点儿不舒服。',
        examplePinyin: 'Wǒ jīntiān yǒudiǎnr bù shūfu.',
        exampleVi: 'Hôm nay tôi hơi không khỏe.',
      },
      {
        hanzi: '累',
        pinyin: 'lèi',
        meaning: 'mệt',
        pos: 'Tính từ',
        exampleZh: '工作了一天，他很累。',
        examplePinyin: 'Gōngzuò le yì tiān, tā hěn lèi.',
        exampleVi: 'Làm việc cả ngày, anh ấy rất mệt.',
      },
      {
        hanzi: '别',
        pinyin: 'bié',
        meaning: 'đừng',
        pos: 'Phó từ',
        exampleZh: '你别喝冷咖啡了。',
        examplePinyin: 'Nǐ bié hē lěng kāfēi le.',
        exampleVi: 'Bạn đừng uống cà phê lạnh nữa.',
      },
      {
        hanzi: '担心',
        pinyin: 'dānxīn',
        meaning: 'lo lắng',
        pos: 'Động từ',
        exampleZh: '别担心，我休息一下就好了。',
        examplePinyin: 'Bié dānxīn, wǒ xiūxi yíxià jiù hǎo le.',
        exampleVi: 'Đừng lo lắng, tôi nghỉ chút là khỏi thôi.',
      },
      {
        hanzi: '帮',
        pinyin: 'bāng',
        meaning: 'giúp đỡ',
        pos: 'Động từ',
        exampleZh: '你可以帮我买药吗？',
        examplePinyin: 'Nǐ kěyǐ bāng wǒ mǎi yào ma?',
        exampleVi: 'Bạn có thể giúp tôi mua thuốc không?',
      },
    ],
    grammar: [
      {
        pattern: '有点儿 + Tính từ / Động từ tâm lý',
        title: 'Nói mức độ nhẹ không mong muốn với 有点儿',
        explanation:
          'Đặt "有点儿" trước tính từ (累, 疼, 冷) hoặc động từ chỉ trạng thái tâm lý (担心, 感冒) để diễn tả mức độ nhẹ, thường là cảm giác không dễ chịu.',
        examples: [
          {
            zh: '我有点儿发烧，需要休息。',
            pinyin: 'Wǒ yǒudiǎnr fāshāo, xūyào xiūxi.',
            vi: 'Tôi hơi sốt, cần nghỉ ngơi.',
          },
          {
            zh: '今天工作有点儿累。',
            pinyin: 'Jīntiān gōngzuò yǒudiǎnr lèi.',
            vi: 'Hôm nay làm việc hơi mệt.',
          },
          {
            zh: '妈妈有点儿担心我的身体。',
            pinyin: 'Māma yǒudiǎnr dānxīn wǒ de shēntǐ.',
            vi: 'Mẹ hơi lo lắng cho sức khỏe của tôi.',
          },
        ],
        commonMistake:
          'Người Việt hay nói "我有点儿高兴" (hơi vui). Thực tế "有点儿" thường đi với tính chất tiêu cực hoặc ngoài mong đợi; khen nhẹ vui vẻ thì hay dùng "很高兴" hoặc "蛮高兴".',
      },
      {
        pattern: '别 + Động từ (+ 了)',
        title: 'Khuyên nhủ, ngăn cản với 别',
        explanation:
          'Dùng "别" trước động từ để nhắc nhở ai đó đừng làm một việc nào đó. Thêm "了" cuối câu khi khuyên ngừng hành động đang tiếp diễn.',
        examples: [
          {
            zh: '别担心，很快就会好起来的。',
            pinyin: 'Bié dānxīn, hěn kuài jiù huì hǎo qǐlái de.',
            vi: 'Đừng lo, sẽ nhanh khỏe lại thôi.',
          },
          {
            zh: '你感冒了，别工作了，快去休息吧。',
            pinyin: 'Nǐ gǎnmào le, bié gōngzuò le, kuài qù xiūxi ba.',
            vi: 'Bạn bị cảm rồi, đừng làm việc nữa, mau đi nghỉ đi.',
          },
        ],
        commonMistake:
          'Không đặt "没" hay "不" ngay sau "别" (sai: 别不吃药). Nếu muốn nói "đừng quên uống thuốc", hãy dùng "别忘了吃药".',
      },
      {
        pattern: '需要 / 应该 + Động từ (hoặc 需要 + Danh từ)',
        title: 'Diễn tả nhu cầu và lời khuyên',
        explanation:
          '"需要" chỉ nhu cầu thực tế cần có (cần thuốc, cần nghỉ ngơi), theo sau có thể là danh từ hoặc động từ. "应该" chỉ lời khuyên theo lẽ phải (nên đi khám, nên uống nước), chỉ đi với động từ.',
        examples: [
          {
            zh: '你需要休息两天。',
            pinyin: 'Nǐ xūyào xiūxi liǎng tiān.',
            vi: 'Bạn cần nghỉ ngơi hai ngày.',
          },
          {
            zh: '你应该多喝热水，按时吃药。',
            pinyin: 'Nǐ yīnggāi duō hē rè shuǐ, ànshí chī yào.',
            vi: 'Bạn nên uống nhiều nước nóng và uống thuốc đúng giờ.',
          },
        ],
        commonMistake:
          'Không ghép "应该" trực tiếp với danh từ như "应该药" (sai). Phải nói "需要药" (cần thuốc) hoặc "应该吃药" (nên uống thuốc).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Xin nghỉ vì bị sốt',
        speaker: 'Linh',
        zh: '经理，我今天有点儿发烧，头很疼。',
        pinyin: 'Jīnglǐ, wǒ jīntiān yǒudiǎnr fāshāo, tóu hěn téng.',
        vi: 'Giám đốc ơi, hôm nay tôi hơi sốt, đầu rất đau.',
      },
      {
        scene: 'Tình huống 1 · Xin nghỉ vì bị sốt',
        speaker: 'Sếp',
        zh: '是不是感冒了？你今天需要好好休息。',
        pinyin: 'Shì bu shì gǎnmào le? Nǐ jīntiān xūyào hǎohāo xiūxi.',
        vi: 'Có phải bị cảm rồi không? Hôm nay bạn cần nghỉ ngơi cho khỏe.',
      },
      {
        scene: 'Tình huống 1 · Xin nghỉ vì bị sốt',
        speaker: 'Linh',
        zh: '谢谢经理，我吃完早饭就去看医生。',
        pinyin: 'Xièxie jīnglǐ, wǒ chī wán zǎofàn jiù qù kàn yīshēng.',
        vi: 'Cảm ơn giám đốc, ăn sáng xong tôi sẽ đi khám bác sĩ.',
      },
      {
        scene: 'Tình huống 1 · Xin nghỉ vì bị sốt',
        speaker: 'Sếp',
        zh: '别担心公司的事，好好照顾自己。',
        pinyin: 'Bié dānxīn gōngsī de shì, hǎohāo zhàogù zìjǐ.',
        vi: 'Đừng lo chuyện công ty, hãy chăm sóc bản thân thật tốt nhé.',
      },
      {
        scene: 'Tình huống 2 · Bạn bè chăm sóc nhau',
        speaker: 'Khoa',
        zh: '医生怎么说？拿药了吗？',
        pinyin: 'Yīshēng zěnme shuō? Ná yào le ma?',
        vi: 'Bác sĩ nói sao rồi? Bạn lấy thuốc chưa?',
      },
      {
        scene: 'Tình huống 2 · Bạn bè chăm sóc nhau',
        speaker: 'Linh',
        zh: '拿了，但是我非常累，没力气做饭。',
        pinyin: 'Ná le, dànshì wǒ fēicháng lèi, méi lìqi zuòfàn.',
        vi: 'Lấy rồi, nhưng tôi mệt lắm, không còn sức nấu cơm.',
      },
      {
        scene: 'Tình huống 2 · Bạn bè chăm sóc nhau',
        speaker: 'Khoa',
        zh: '我帮你买热粥吧。吃完粥应该马上吃药。',
        pinyin: 'Wǒ bāng nǐ mǎi rè zhōu ba. Chī wán zhōu yīnggāi mǎshàng chī yào.',
        vi: 'Tôi giúp bạn mua cháo nóng nhé. Ăn cháo xong nên uống thuốc ngay.',
      },
      {
        scene: 'Tình huống 2 · Bạn bè chăm sóc nhau',
        speaker: 'Linh',
        zh: '太谢谢你了！你真好。',
        pinyin: 'Tài xièxie nǐ le! Nǐ zhēn hǎo.',
        vi: 'Cảm ơn bạn nhiều lắm! Bạn tốt thật.',
      },
      {
        scene: 'Tình huống 2 · Bạn bè chăm sóc nhau',
        speaker: 'Khoa',
        zh: '不客气！这几天别熬夜了，多喝热水。',
        pinyin: 'Bú kèqi! Zhè jǐ tiān bié áoyè le, duō hē rè shuǐ.',
        vi: 'Không có gì! Mấy hôm nay đừng thức khuya nữa, uống nhiều nước nóng nhé.',
      },
    ],
    wordComparisons: [
      {
        words: ['需要', '应该'],
        pinyins: ['xūyào', 'yīnggāi'],
        difference:
          '"需要" nhấn mạnh sự cần thiết khách quan hoặc nhu cầu (đi được với danh từ và động từ). "应该" nhấn mạnh lời khuyên, nghĩa vụ hoặc điều hợp lý nên làm (chỉ đi với động từ).',
        examples: [
          {
            zh: '病人需要很多水和休息。',
            pinyin: 'Bìngrén xūyào hěn duō shuǐ hé xiūxi.',
            vi: 'Người bệnh cần nhiều nước và sự nghỉ ngơi.',
          },
          {
            zh: '你感冒了，应该多喝热水。',
            pinyin: 'Nǐ gǎnmào le, yīnggāi duō hē rè shuǐ.',
            vi: 'Bạn bị cảm rồi, nên uống nhiều nước nóng.',
          },
        ],
      },
      {
        words: ['别', '不要'],
        pinyins: ['bié', 'bú yào'],
        difference:
          'Cả hai đều mang nghĩa "đừng". "别" ngắn gọn, tự nhiên hơn trong giao tiếp thân mật hằng ngày. "不要" nghe rõ ràng, nghiêm túc hoặc dứt khoát hơn.',
        examples: [
          {
            zh: '别担心，我会帮你的。',
            pinyin: 'Bié dānxīn, wǒ huì bāng nǐ de.',
            vi: 'Đừng lo, tôi sẽ giúp bạn.',
          },
          {
            zh: '医生说不要喝冷的饮料。',
            pinyin: 'Yīshēng shuō bú yào hē lěng de yǐnliào.',
            vi: 'Bác sĩ dặn không được uống đồ lạnh.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Thói quen "uống nhiều nước nóng" của người Trung Quốc',
      titleZh: '多喝热水的习惯',
      content:
        'Ở Trung Quốc, bất kể bị cảm, sốt, đau đầu hay chỉ hơi mệt, câu hỏi thăm phổ biến nhất bạn sẽ nghe là "多喝热水" (uống nhiều nước nóng đi). Gần như mọi nhà hàng, trường học và sân bay đều có sẵn máy nước ấm nóng miễn phí.',
      tips: [
        'Khi nói uống thuốc trong tiếng Trung, luôn dùng động từ "吃药" (ăn thuốc) chứ không nói "喝药" cho thuốc viên.',
        'Khám bệnh trong tiếng Trung gọi là "看医生" hoặc "看病", không dịch trực tiếp chữ "khám".',
        'Khi đi bệnh viện tại Trung Quốc, hãy chuẩn bị hộ chiếu và đặt số trước nếu đến bệnh viện lớn.',
      ],
    },
    quiz: [
      {
        question: 'Trong tiếng Trung, cụm từ nào diễn đạt đúng "uống thuốc"?',
        options: ['喝药', '吃药', '买药', '看药'],
        answerIndex: 1,
        explanation: 'Tiếng Trung dùng "吃药" cho hành động uống thuốc.',
      },
      {
        question: 'Câu nào sau đây dùng ĐÚNG từ "应该" hoặc "需要"?',
        options: ['我应该一杯水。', '我需要去药店买药。', '他应该感冒药。', '你别应该工作。'],
        answerIndex: 1,
        explanation: '"需要" đi được với cả động từ và danh từ; "应该" chỉ đi với động từ.',
      },
      {
        question: '"头疼" nghĩa là gì?',
        options: ['Bị sốt', 'Bị cảm', 'Đau đầu', 'Mệt mỏi'],
        answerIndex: 2,
        explanation: '"头" là đầu, "疼" là đau.',
      },
      {
        question: 'Chọn câu khuyên ngăn tự nhiên nhất: "Đừng lo lắng nữa nhé!"',
        options: ['没担心了！', '别担心了！', '不担心了呢！', '有点儿担心！'],
        answerIndex: 1,
        explanation: 'Dùng "别 + Động từ + 了" để khuyên ai ngừng một việc hoặc cảm xúc.',
      },
      {
        question: 'Điền từ đúng: 我今天___累，想早点儿睡觉。',
        options: ['一点儿', '有点儿', '应该', '担心'],
        answerIndex: 1,
        explanation: '"有点儿" đứng trước tính từ (累) chỉ mức độ nhẹ không thoải mái.',
      },
    ],
  },

  // ==================== BÀI 8 ====================
  {
    id: 'hsk2-u8',
    level: 2,
    unit: 8,
    title: 'Học tập & Thi cử',
    titleZh: '你考得怎么样？',
    titlePinyin: 'Nǐ kǎo de zěnmeyàng?',
    description:
      'Làm quen với bổ ngữ trạng thái (V + 得 + tính từ), bổ ngữ kết quả cơ bản (懂, 清楚, 完, 错) để nói về việc học và kết quả thi cử.',
    vocabulary: [
      {
        hanzi: '考试',
        pinyin: 'kǎoshì',
        meaning: 'kỳ thi, thi cử',
        pos: 'Danh từ',
        exampleZh: '下星期一我们有汉语考试。',
        examplePinyin: 'Xià xīngqīyī wǒmen yǒu Hànyǔ kǎoshì.',
        exampleVi: 'Thứ Hai tuần sau chúng tôi có kỳ thi tiếng Trung.',
      },
      {
        hanzi: '题',
        pinyin: 'tí',
        meaning: 'câu hỏi, đề bài',
        pos: 'Danh từ',
        exampleZh: '今天的考试题不难。',
        examplePinyin: 'Jīntiān de kǎoshìtí bù nán.',
        exampleVi: 'Đề thi hôm nay không khó.',
      },
      {
        hanzi: '成绩',
        pinyin: 'chéngjì',
        meaning: 'thành tích, điểm số',
        pos: 'Danh từ',
        exampleZh: '她的考试成绩非常好。',
        examplePinyin: 'Tā de kǎoshì chéngjì fēicháng hǎo.',
        exampleVi: 'Điểm thi của cô ấy rất cao.',
      },
      {
        hanzi: '懂',
        pinyin: 'dǒng',
        meaning: 'hiểu',
        pos: 'Động từ',
        exampleZh: '老师说的话我听懂了。',
        examplePinyin: 'Lǎoshī shuō de huà wǒ tīng dǒng le.',
        exampleVi: 'Những lời thầy nói tôi nghe hiểu rồi.',
      },
      {
        hanzi: '清楚',
        pinyin: 'qīngchu',
        meaning: 'rõ ràng',
        pos: 'Tính từ',
        exampleZh: '黑板上的字我看清楚了。',
        examplePinyin: 'Hēibǎn shang de zì wǒ kàn qīngchu le.',
        exampleVi: 'Chữ trên bảng tôi nhìn rõ rồi.',
      },
      {
        hanzi: '教室',
        pinyin: 'jiàoshì',
        meaning: 'phòng học',
        pos: 'Danh từ',
        exampleZh: '同学们都在教室里复习。',
        examplePinyin: 'Tóngxuémen dōu zài jiàoshì lǐ fùxí.',
        exampleVi: 'Các bạn học đều đang ôn bài trong phòng học.',
      },
      {
        hanzi: '认真',
        pinyin: 'rènzhēn',
        meaning: 'chăm chỉ, nghiêm túc',
        pos: 'Tính từ',
        exampleZh: '他学习非常认真。',
        examplePinyin: 'Tā xuéxí fēicháng rènzhēn.',
        exampleVi: 'Anh ấy học hành vô cùng nghiêm túc.',
      },
      {
        hanzi: '努力',
        pinyin: 'nǔlì',
        meaning: 'nỗ lực, cố gắng',
        pos: 'Tính từ',
        exampleZh: '只要努力，成绩就会更好。',
        examplePinyin: 'Zhǐyào nǔlì, chéngjì jiù huì gèng hǎo.',
        exampleVi: 'Chỉ cần cố gắng thì điểm số sẽ càng tốt hơn.',
      },
      {
        hanzi: '告诉',
        pinyin: 'gàosu',
        meaning: 'nói cho biết, bảo',
        pos: 'Động từ',
        exampleZh: '请你告诉我答案吧。',
        examplePinyin: 'Qǐng nǐ gàosu wǒ dá’àn ba.',
        exampleVi: 'Làm ơn nói cho tôi biết đáp án nhé.',
      },
      {
        hanzi: '意思',
        pinyin: 'yìsi',
        meaning: 'ý nghĩa',
        pos: 'Danh từ',
        exampleZh: '这个词是什么意思？',
        examplePinyin: 'Zhège cí shì shénme yìsi?',
        exampleVi: 'Từ này có nghĩa là gì?',
      },
      {
        hanzi: '复习',
        pinyin: 'fùxí',
        meaning: 'ôn tập',
        pos: 'Động từ',
        exampleZh: '我昨天晚上复习到十一点。',
        examplePinyin: 'Wǒ zuótiān wǎnshang fùxí dào shíyī diǎn.',
        exampleVi: 'Tối qua tôi ôn bài đến mười một giờ.',
      },
      {
        hanzi: '问题',
        pinyin: 'wèntí',
        meaning: 'câu hỏi, vấn đề',
        pos: 'Danh từ',
        exampleZh: '有问题可以随时问老师。',
        examplePinyin: 'Yǒu wèntí kěyǐ suíshí wèn lǎoshī.',
        exampleVi: 'Có câu hỏi nào có thể hỏi thầy cô bất cứ lúc nào.',
      },
    ],
    grammar: [
      {
        pattern: 'Động từ + 得 + 很 / 不错 / 怎么样',
        title: 'Bổ ngữ trạng thái với 得',
        explanation:
          'Dùng trợ từ kết cấu "得" sau động từ để đánh giá mức độ, chất lượng của hành động. Nếu động từ có tân ngữ thì phải lặp lại động từ (ví dụ: 写汉字写得很好).',
        examples: [
          {
            zh: '你这次考试考得怎么样？',
            pinyin: 'Nǐ zhè cì kǎoshì kǎo de zěnmeyàng?',
            vi: 'Kỳ thi lần này bạn thi thế nào?',
          },
          {
            zh: '她说汉语说得很清楚。',
            pinyin: 'Tā shuō Hànyǔ shuō de hěn qīngchu.',
            vi: 'Cô ấy nói tiếng Trung rất rõ ràng.',
          },
          {
            zh: '他复习得非常认真。',
            pinyin: 'Tā fùxí de fēicháng rènzhēn.',
            vi: 'Anh ấy ôn tập vô cùng nghiêm túc.',
          },
        ],
        commonMistake:
          'Rất nhiều người Việt nói thiếu lặp động từ: "她说汉语得很好" (SAI). Phải lặp lại động từ: "她说汉语说得很好" hoặc lược động từ đầu: "她汉语说得很好".',
      },
      {
        pattern: 'Động từ + 懂 / 清楚 / 完 / 错',
        title: 'Bổ ngữ kết quả cơ bản',
        explanation:
          'Đặt ngay một động từ hoặc tính từ kết quả phía sau động từ chính để cho biết kết quả của hành động (听懂 = nghe hiểu, 看清楚 = nhìn rõ, 做完 = làm xong, 写错 = viết sai).',
        examples: [
          {
            zh: '这道题我没看懂。',
            pinyin: 'Zhè dào tí wǒ méi kàn dǒng.',
            vi: 'Câu hỏi này tôi đọc chưa hiểu.',
          },
          {
            zh: '老师讲得很清楚，我听懂了。',
            pinyin: 'Lǎoshī jiǎng de hěn qīngchu, wǒ tīng dǒng le.',
            vi: 'Thầy giảng rất rõ ràng, tôi nghe hiểu rồi.',
          },
          {
            zh: '他做完考试题就回教室了。',
            pinyin: 'Tā zuò wán kǎoshìtí jiù huí jiàoshì le.',
            vi: 'Anh ấy làm xong đề thi là về lớp rồi.',
          },
        ],
        commonMistake:
          'Phủ định của bổ ngữ kết quả thường dùng "没" (không dùng "不"): nói "我没听懂" (tôi nghe chưa hiểu), không nói "我不听懂".',
      },
      {
        pattern: '还 + Động từ / Tính từ',
        title: 'Phó từ 还 diễn tả sự tiếp diễn',
        explanation:
          'Dùng "还" trước động từ hoặc tính từ mang nghĩa "vẫn còn", "còn chưa".',
        examples: [
          {
            zh: '他还在教室里复习呢。',
            pinyin: 'Tā hái zài jiàoshì lǐ fùxí ne.',
            vi: 'Anh ấy vẫn còn đang ôn bài trong phòng học đấy.',
          },
          {
            zh: '我还有两个问题想问老师。',
            pinyin: 'Wǒ hái yǒu liǎng ge wèntí xiǎng wèn lǎoshī.',
            vi: 'Tôi vẫn còn hai câu hỏi muốn hỏi thầy.',
          },
        ],
        commonMistake:
          'Để diễn tả "vẫn chưa", hãy dùng "还没" (我还没做完 = tôi vẫn chưa làm xong), tránh dùng "还不".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hỏi thăm kết quả thi',
        speaker: 'Thảo',
        zh: '昨天的汉语考试你考得怎么样？',
        pinyin: 'Zuótiān de Hànyǔ kǎoshì nǐ kǎo de zěnmeyàng?',
        vi: 'Bài thi tiếng Trung hôm qua bạn thi thế nào?',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm kết quả thi',
        speaker: 'Quân',
        zh: '我觉得还可以，题不太多，我都做完了。',
        pinyin: 'Wǒ juéde hái kěyǐ, tí bú tài duō, wǒ dōu zuò wán le.',
        vi: 'Tôi thấy cũng ổn, đề không nhiều lắm, tôi làm xong hết rồi.',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm kết quả thi',
        speaker: 'Thảo',
        zh: '你听力题都听懂了吗？',
        pinyin: 'Nǐ tīnglìtí dōu tīng dǒng le ma?',
        vi: 'Phần câu hỏi nghe bạn đều nghe hiểu hết chứ?',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm kết quả thi',
        speaker: 'Quân',
        zh: '大部分听懂了，但是最后一题我没听清楚。',
        pinyin: 'Dà bùfen tīng dǒng le, dànshì zuìhòu yì tí wǒ méi tīng qīngchu.',
        vi: 'Phần lớn đều hiểu, nhưng câu cuối cùng tôi nghe không rõ.',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm kết quả thi',
        speaker: 'Thảo',
        zh: '别担心，你平时那么努力，成绩一定不错！',
        pinyin: 'Bié dānxīn, nǐ píngshí nàme nǔlì, chéngjì yídìng búcuò!',
        vi: 'Đừng lo, bình thường bạn chăm chỉ thế mà, điểm số nhất định ổn thôi!',
      },
      {
        scene: 'Tình huống 2 · Ôn bài trong lớp học',
        speaker: 'Quân',
        zh: '你还在教室里复习呢？',
        pinyin: 'Nǐ hái zài jiàoshì lǐ fùxí ne?',
        vi: 'Bạn vẫn đang ôn bài trong phòng học à?',
      },
      {
        scene: 'Tình huống 2 · Ôn bài trong lớp học',
        speaker: 'Thảo',
        zh: '对，这个词的意思我还不太清楚。你能告诉我吗？',
        pinyin: 'Duì, zhège cí de yìsi wǒ hái bú tài qīngchu. Nǐ néng gàosu wǒ ma?',
        vi: 'Ừ, nghĩa của từ này tôi vẫn chưa rõ lắm. Bạn nói cho tôi biết được không?',
      },
      {
        scene: 'Tình huống 2 · Ôn bài trong lớp học',
        speaker: 'Quân',
        zh: '没问题！有问题我们一起问老师也行。',
        pinyin: 'Méi wèntí! Yǒu wèntí wǒmen yìqǐ wèn lǎoshī yě xíng.',
        vi: 'Không vấn đề gì! Có câu hỏi nào chúng ta cùng hỏi thầy cũng được.',
      },
      {
        scene: 'Tình huống 2 · Ôn bài trong lớp học',
        speaker: 'Thảo',
        zh: '你学习这么认真，怪不得进步这么快！',
        pinyin: 'Nǐ xuéxí zhème rènzhēn, guàibude jìnbù zhème kuài!',
        vi: 'Bạn học nghiêm túc thế này, thảo nào tiến bộ nhanh quá!',
      },
    ],
    wordComparisons: [
      {
        words: ['懂', '知道'],
        pinyins: ['dǒng', 'zhīdào'],
        difference:
          '"懂" là hiểu rõ bản chất, nắm được nghĩa hoặc cách làm (ngôn ngữ, bài học). "知道" là biết một thông tin, sự thật hay địa chỉ nào đó.',
        examples: [
          {
            zh: '这个词的意思我懂了。',
            pinyin: 'Zhège cí de yìsi wǒ dǒng le.',
            vi: 'Nghĩa của từ này tôi hiểu rồi.',
          },
          {
            zh: '你知道教室在几楼吗？',
            pinyin: 'Nǐ zhīdào jiàoshì zài jǐ lóu ma?',
            vi: 'Bạn có biết phòng học ở tầng mấy không?',
          },
        ],
      },
      {
        words: ['认真', '努力'],
        pinyins: ['rènzhēn', 'nǔlì'],
        difference:
          '"认真" nhấn mạnh thái độ cẩn thận, tập trung, nghiêm túc trong từng chi tiết. "努力" nhấn mạnh sự bỏ nhiều công sức, bền bỉ cố gắng hướng tới mục tiêu.',
        examples: [
          {
            zh: '她听课听得很认真。',
            pinyin: 'Tā tīngkè tīng de hěn rènzhēn.',
            vi: 'Cô ấy nghe giảng rất tập trung, nghiêm túc.',
          },
          {
            zh: '为了考试，他每天都努力复习。',
            pinyin: 'Wèile kǎoshì, tā měitiān dōu nǔlì fùxí.',
            vi: 'Vì kỳ thi, ngày nào anh ấy cũng nỗ lực ôn tập.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Kỳ thi và tinh thần học tập ở Trung Quốc',
      titleZh: '中国的学习与考试文化',
      content:
        'Người Trung Quốc rất coi trọng sự kiên trì và kỷ luật trong học tập. Khi chúc bạn bè chuẩn bị thi, người ta thường chúc "考试顺利" (thi cử thuận lợi) hoặc "加油" (cố lên!). Với người học tiếng Trung, luyện nghe – nói mỗi ngày hiệu quả hơn học dồn trước kỳ thi.',
      tips: [
        'Cổ vũ bạn trước kỳ thi hãy nói: "加油，你一定考得很好！" (Cố lên, bạn nhất định sẽ thi tốt!).',
        'Khi chưa nghe kịp lời người bản xứ, lịch sự nói: "对不起，我没听清楚，请再说一遍。"',
        'Nên học thuộc từ vựng theo cả câu ví dụ để nhớ cách kết hợp bổ ngữ tự nhiên.',
      ],
    },
    quiz: [
      {
        question: 'Câu bổ ngữ trạng thái nào sau đây ĐÚNG ngữ pháp?',
        options: [
          '她说汉语得很好。',
          '她汉语说得很好。',
          '她很说汉语好。',
          '她得说汉语很好。',
        ],
        answerIndex: 1,
        explanation: 'Khi có tân ngữ, phải đặt tân ngữ trước hoặc lặp lại động từ trước "得".',
      },
      {
        question: 'Phủ định đúng của "我听懂了" là:',
        options: ['我不听懂', '我没听懂', '我没听懂了', '我懂不听'],
        answerIndex: 1,
        explanation: 'Phủ định bổ ngữ kết quả dùng "没" và bỏ "了".',
      },
      {
        question: 'Điền từ đúng: 你___明天几点考试吗？',
        options: ['懂', '知道', '清楚', '认真'],
        answerIndex: 1,
        explanation: 'Dùng "知道" khi hỏi biết một thông tin cụ thể (giờ thi).',
      },
      {
        question: '"成绩" có nghĩa là gì?',
        options: ['Đề thi', 'Phòng học', 'Thành tích, điểm số', 'Câu hỏi'],
        answerIndex: 2,
        explanation: '"成绩" nghĩa là thành tích, điểm số.',
      },
      {
        question: 'Cụm từ nào diễn tả "vẫn chưa làm xong bài"?',
        options: ['还不做完', '还没做完', '已经做完', '做完了'],
        answerIndex: 1,
        explanation: 'Dùng "还没" để nói một hành động vẫn chưa hoàn thành.',
      },
    ],
  },

  // ==================== BÀI 9 ====================
  {
    id: 'hsk2-u9',
    level: 2,
    unit: 9,
    title: 'Hỏi đường & Địa điểm',
    titleZh: '往前走两百米就到了',
    titlePinyin: 'Wǎng qián zǒu liǎng bǎi mǐ jiù dào le',
    description:
      'Học cách hỏi và chỉ đường trong thành phố với 往, diễn tả số trăm/nghìn, hỏi khoảng cách bằng 多远 và phân biệt cặp phó từ 就 – 才.',
    vocabulary: [
      {
        hanzi: '往',
        pinyin: 'wǎng',
        meaning: 'về phía, hướng về',
        pos: 'Giới từ',
        exampleZh: '一直往前走就是银行。',
        examplePinyin: 'Yìzhí wǎng qián zǒu jiù shì yínháng.',
        exampleVi: 'Cứ đi thẳng về phía trước là tới ngân hàng.',
      },
      {
        hanzi: '米',
        pinyin: 'mǐ',
        meaning: 'mét',
        pos: 'Lượng từ',
        exampleZh: '往右走两百米就到了。',
        examplePinyin: 'Wǎng yòu zǒu liǎng bǎi mǐ jiù dào le.',
        exampleVi: 'Rẽ phải đi hai trăm mét là tới.',
      },
      {
        hanzi: '百',
        pinyin: 'bǎi',
        meaning: 'trăm',
        pos: 'Số từ',
        exampleZh: '学校离这儿三百米。',
        examplePinyin: 'Xuéxiào lí zhèr sānbǎi mǐ.',
        exampleVi: 'Trường học cách đây ba trăm mét.',
      },
      {
        hanzi: '千',
        pinyin: 'qiān',
        meaning: 'nghìn',
        pos: 'Số từ',
        exampleZh: '这个城市离北京一千公里。',
        examplePinyin: 'Zhège chéngshì lí Běijīng yìqiān gōnglǐ.',
        exampleVi: 'Thành phố này cách Bắc Kinh một nghìn cây số.',
      },
      {
        hanzi: '路',
        pinyin: 'lù',
        meaning: 'đường, tuyến đường',
        pos: 'Danh từ',
        exampleZh: '前面那条路很宽。',
        examplePinyin: 'Qiánmiàn nà tiáo lù hěn kuān.',
        exampleVi: 'Con đường phía trước rất rộng.',
      },
      {
        hanzi: '路口',
        pinyin: 'lùkǒu',
        meaning: 'ngã tư, giao lộ',
        pos: 'Danh từ',
        exampleZh: '到前面路口往左拐。',
        examplePinyin: 'Dào qiánmiàn lùkǒu wǎng zuǒ guǎi.',
        exampleVi: 'Đến ngã tư phía trước rẽ trái.',
      },
      {
        hanzi: '银行',
        pinyin: 'yínháng',
        meaning: 'ngân hàng',
        pos: 'Danh từ',
        exampleZh: '我要去银行换钱。',
        examplePinyin: 'Wǒ yào qù yínháng huàn qián.',
        exampleVi: 'Tôi cần đến ngân hàng đổi tiền.',
      },
      {
        hanzi: '超市',
        pinyin: 'chāoshì',
        meaning: 'siêu thị',
        pos: 'Danh từ',
        exampleZh: '公园对面有一个大超市。',
        examplePinyin: 'Gōngyuán duìmiàn yǒu yí ge dà chāoshì.',
        exampleVi: 'Đối diện công viên có một siêu thị lớn.',
      },
      {
        hanzi: '公园',
        pinyin: 'gōngyuán',
        meaning: 'công viên',
        pos: 'Danh từ',
        exampleZh: '我们晚上去公园散步吧。',
        examplePinyin: 'Wǒmen wǎnshang qù gōngyuán sànbù ba.',
        exampleVi: 'Buổi tối chúng ta ra công viên đi dạo nhé.',
      },
      {
        hanzi: '就',
        pinyin: 'jiù',
        meaning: 'liền, ngay, thì (sớm/nhanh)',
        pos: 'Phó từ',
        exampleZh: '走五分钟就到了。',
        examplePinyin: 'Zǒu wǔ fēnzhōng jiù dào le.',
        exampleVi: 'Đi năm phút là tới ngay.',
      },
      {
        hanzi: '才',
        pinyin: 'cái',
        meaning: 'mới (muộn/chậm/lâu)',
        pos: 'Phó từ',
        exampleZh: '他找了半个小时才找到银行。',
        examplePinyin: 'Tā zhǎo le bàn ge xiǎoshí cái zhǎodào yínháng.',
        exampleVi: 'Anh ấy tìm nửa tiếng đồng hồ mới thấy ngân hàng.',
      },
      {
        hanzi: '一直',
        pinyin: 'yìzhí',
        meaning: 'đi thẳng, liên tục',
        pos: 'Phó từ',
        exampleZh: '一直往前走，别拐弯。',
        examplePinyin: 'Yìzhí wǎng qián zǒu, bié guǎiwān.',
        exampleVi: 'Cứ đi thẳng về phía trước, đừng rẽ.',
      },
    ],
    grammar: [
      {
        pattern: '往 + Phương hướng + Động từ (走 / 开 / 拐)',
        title: 'Chỉ đường bằng giới từ 往',
        explanation:
          'Dùng "往" trước từ chỉ hướng (前, 后, 左, 右, 东, 南, 西, 北) rồi đến động từ di chuyển như 走 (đi bộ), 开 (lái xe), 拐 (rẽ).',
        examples: [
          {
            zh: '往前走两百米就到了。',
            pinyin: 'Wǎng qián zǒu liǎng bǎi mǐ jiù dào le.',
            vi: 'Đi thẳng về trước hai trăm mét là tới.',
          },
          {
            zh: '到路口往左拐就是超市。',
            pinyin: 'Dào lùkǒu wǎng zuǒ guǎi jiù shì chāoshì.',
            vi: 'Đến giao lộ rẽ trái chính là siêu thị.',
          },
        ],
        commonMistake:
          'Người Việt hay nói "走前" theo trật tự tiếng Việt. Trong tiếng Trung chuẩn phải đưa cụm "往前" lên TRƯỚC động từ: "往前走".',
      },
      {
        pattern: 'Thời gian / Số lượng + 就 / 才 + Động từ',
        title: 'Phân biệt 就 (sớm, nhanh) và 才 (muộn, lâu)',
        explanation:
          'Dùng "就" khi người nói cảm thấy sự việc xảy ra nhanh, sớm hoặc thuận lợi (thường đi với 了). Dùng "才" khi cảm thấy sự việc xảy ra muộn, mất nhiều thời gian hoặc khó khăn (thường không có 了 cuối câu).',
        examples: [
          {
            zh: '他走路十分钟就到学校了。',
            pinyin: 'Tā zǒulù shí fēnzhōng jiù dào xuéxiào le.',
            vi: 'Anh ấy đi bộ mười phút là tới trường rồi.',
          },
          {
            zh: '我等了二十分钟公共汽车才来。',
            pinyin: 'Wǒ děng le èrshí fēnzhōng gōnggòng qìchē cái lái.',
            vi: 'Tôi đợi hai mươi phút xe buýt mới tới.',
          },
          {
            zh: '她早上六点就起床了，我九点才起床。',
            pinyin: 'Tā zǎoshang liù diǎn jiù qǐchuáng le, wǒ jiǔ diǎn cái qǐchuáng.',
            vi: 'Cô ấy sáu giờ sáng đã dậy rồi, còn tôi chín giờ mới dậy.',
          },
        ],
        commonMistake:
          'Tránh thêm trợ từ "了" vào cuối câu dùng "才" (sai: 九点才来了; đúng: 九点才来).',
      },
      {
        pattern: 'Chủ ngữ + 多 + Tính từ (远 / 高 / 长 / 大)？',
        title: 'Hỏi mức độ và khoảng cách với 多 + Tính từ',
        explanation:
          'Dùng "多" trước tính từ tích cực (远, 高, 长, 大) để hỏi khoảng cách (多远), độ cao (多高), chiều dài (多长) hoặc tuổi tác (多大).',
        examples: [
          {
            zh: '银行离这儿多远？',
            pinyin: 'Yínháng lí zhèr duō yuǎn?',
            vi: 'Ngân hàng cách đây bao xa?',
          },
          {
            zh: '这条路有多长？',
            pinyin: 'Zhè tiáo lù yǒu duō cháng?',
            vi: 'Con đường này dài bao nhiêu?',
          },
        ],
        commonMistake:
          'Không dùng "很" hay tính từ mang nghĩa nhỏ/ngắn như "多近", "多矮" khi hỏi khoảng cách thông thường. Hãy dùng "多远" và "多高".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hỏi đường đến ngân hàng',
        speaker: 'Khách',
        zh: '请问，附近有银行吗？',
        pinyin: 'Qǐngwèn, fùjìn yǒu yínháng ma?',
        vi: 'Xin hỏi, gần đây có ngân hàng không ạ?',
      },
      {
        scene: 'Tình huống 1 · Hỏi đường đến ngân hàng',
        speaker: 'Người qua đường',
        zh: '有，就在前面那条路上。',
        pinyin: 'Yǒu, jiù zài qiánmiàn nà tiáo lù shang.',
        vi: 'Có, ở ngay trên con đường phía trước kia.',
      },
      {
        scene: 'Tình huống 1 · Hỏi đường đến ngân hàng',
        speaker: 'Khách',
        zh: '离这儿多远？走路要多久？',
        pinyin: 'Lí zhèr duō yuǎn? Zǒulù yào duōjiǔ?',
        vi: 'Cách đây bao xa ạ? Đi bộ mất bao lâu?',
      },
      {
        scene: 'Tình huống 1 · Hỏi đường đến ngân hàng',
        speaker: 'Người qua đường',
        zh: '一直往前走两百米，到路口往右拐就到了。',
        pinyin: 'Yìzhí wǎng qián zǒu liǎng bǎi mǐ, dào lùkǒu wǎng yòu guǎi jiù dào le.',
        vi: 'Cứ đi thẳng về trước hai trăm mét, tới ngã tư rẽ phải là tới ngay.',
      },
      {
        scene: 'Tình huống 1 · Hỏi đường đến ngân hàng',
        speaker: 'Khách',
        zh: '太好了，谢谢您！',
        pinyin: 'Tài hǎo le, xièxie nín!',
        vi: 'Tốt quá, cảm ơn bác ạ!',
      },
      {
        scene: 'Tình huống 2 · Từ siêu thị đi công viên',
        speaker: 'Bình',
        zh: '我刚才迷路了，找了二十分钟才找到超市！',
        pinyin: 'Wǒ gāngcái mílù le, zhǎo le èrshí fēnzhōng cái zhǎodào chāoshì!',
        vi: 'Vừa nãy tôi bị lạc, tìm hai mươi phút mới thấy siêu thị!',
      },
      {
        scene: 'Tình huống 2 · Từ siêu thị đi công viên',
        speaker: 'Đức',
        zh: '其实很近啊，超市旁边就是公园。',
        pinyin: 'Qíshí hěn jìn a, chāoshì pángbiān jiù shì gōngyuán.',
        vi: 'Thực ra gần lắm mà, ngay bên cạnh siêu thị là công viên.',
      },
      {
        scene: 'Tình huống 2 · Từ siêu thị đi công viên',
        speaker: 'Bình',
        zh: '早知道我就问你了，打车可能五分钟就到了。',
        pinyin: 'Zǎo zhīdào wǒ jiù wèn nǐ le, dǎchē kěnéng wǔ fēnzhōng jiù dào le.',
        vi: 'Biết thế tôi hỏi bạn sớm rồi, bắt taxi chắc năm phút là tới.',
      },
      {
        scene: 'Tình huống 2 · Từ siêu thị đi công viên',
        speaker: 'Đức',
        zh: '没关系，从公园到我家也就一千多米，晚上一起走吧！',
        pinyin: 'Méi guānxi, cóng gōngyuán dào wǒ jiā yě jiù yìqiān duō mǐ, wǎnshang yìqǐ zǒu ba!',
        vi: 'Không sao, từ công viên về nhà tôi cũng hơn một nghìn mét thôi, tối cùng đi bộ nhé!',
      },
    ],
    wordComparisons: [
      {
        words: ['就', '才'],
        pinyins: ['jiù', 'cái'],
        difference:
          '"就" biểu thị hành động xảy ra sớm, nhanh, ít tốn công hơn kỳ vọng (thường đi với 了). "才" biểu thị hành động xảy ra muộn, chậm, mất nhiều thời gian hơn kỳ vọng (không có 了 cuối câu).',
        examples: [
          {
            zh: '他走了五分钟就到了。',
            pinyin: 'Tā zǒu le wǔ fēnzhōng jiù dào le.',
            vi: 'Anh ấy đi năm phút là đã tới rồi.',
          },
          {
            zh: '他走了一个小时才到。',
            pinyin: 'Tā zǒu le yí ge xiǎoshí cái dào.',
            vi: 'Anh ấy đi tận một tiếng mới tới.',
          },
        ],
      },
      {
        words: ['一直', '总是'],
        pinyins: ['yìzhí', 'zǒngshì'],
        difference:
          '"一直" vừa chỉ phương hướng thẳng (一直往前走) vừa chỉ hành động diễn ra liên tục không ngắt quãng. "总是" chỉ thói quen hoặc sự việc cứ lặp đi lặp lại nhiều lần.',
        examples: [
          {
            zh: '沿着这条路一直走就到了。',
            pinyin: 'Yánzhe zhè tiáo lù yìzhí zǒu jiù dào le.',
            vi: 'Cứ đi thẳng dọc theo con đường này là tới.',
          },
          {
            zh: '他去超市总是忘了带手机。',
            pinyin: 'Tā qù chāoshì zǒngshì wàng le dài shǒujī.',
            vi: 'Anh ấy đi siêu thị lúc nào cũng quên mang điện thoại.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Thói quen chỉ hướng khi hỏi đường ở Trung Quốc',
      titleZh: '问路与说方向的习惯',
      content:
        'Ở nhiều thành phố miền Bắc Trung Quốc như Bắc Kinh, đường phố được quy hoạch thẳng theo dạng bàn cờ nên người dân thường chỉ đường theo Đông – Tây – Nam – Bắc ("往东走"). Trong khi đó ở miền Nam hoặc vùng đô thị trẻ, cách nói "往前 / 往左 / 往右" dễ hiểu hơn.',
      tips: [
        'Bắt đầu câu hỏi đường lịch sự bằng: "请问……" hoặc "不好意思，打扰一下……".',
        'Khi nghe người địa phương chỉ "往南走" (đi về hướng Nam), bạn có thể kiểm tra la bàn trên ứng dụng bản đồ điện thoại.',
        'Đừng quên đọc đúng số "二" và "两": hai trăm mét thường nói "两百米", cũng có thể nghe "二百米".',
      ],
    },
    quiz: [
      {
        question: 'Câu chỉ đường nào sau đây ĐÚNG trật tự tiếng Trung?',
        options: ['走前两百米。', '往前走两百米。', '走往左两百米。', '左拐往路口。'],
        answerIndex: 1,
        explanation: 'Giới từ và phương hướng phải đặt trước động từ: "往前走".',
      },
      {
        question: 'Điền phó từ thích hợp: 我等了半个小时，公共汽车___来。',
        options: ['就', '才', '一直', '往'],
        answerIndex: 1,
        explanation: 'Cảm nhận sự việc diễn ra chậm/muộn, dùng "才" và không có "了" cuối câu.',
      },
      {
        question: 'Câu hỏi nào dùng để hỏi khoảng cách từ đây đến siêu thị?',
        options: ['超市离这儿多近？', '超市离这儿多远？', '超市离这儿多长？', '超市离这儿多高？'],
        answerIndex: 1,
        explanation: 'Hỏi khoảng cách luôn dùng "多远".',
      },
      {
        question: '"往右拐" nghĩa là gì?',
        options: ['Đi thẳng', 'Rẽ trái', 'Rẽ phải', 'Quay lại'],
        answerIndex: 2,
        explanation: '"右" là bên phải, "拐" là rẽ.',
      },
      {
        question: 'Con số "两千五百米" là bao nhiêu mét?',
        options: ['250 mét', '2050 mét', '2500 mét', '5200 mét'],
        answerIndex: 2,
        explanation: '"两千" là 2000, "五百" là 500 → 2500 mét.',
      },
    ],
  },

  // ==================== BÀI 10 ====================
  {
    id: 'hsk2-u10',
    level: 2,
    unit: 10,
    title: 'Tiệc tùng & Cuối tuần',
    titleZh: '周末我准备和朋友一起玩儿',
    titlePinyin: 'Zhōumò wǒ zhǔnbèi hé péngyou yìqǐ wánr',
    description:
      'Lên kế hoạch đi chơi cuối tuần, mời bạn dự tiệc sinh nhật, giới thiệu bạn mới, chia sẻ trải nghiệm với 过 và phân biệt 再 – 又.',
    vocabulary: [
      {
        hanzi: '周末',
        pinyin: 'zhōumò',
        meaning: 'cuối tuần',
        pos: 'Danh từ',
        exampleZh: '这个周末你打算做什么？',
        examplePinyin: 'Zhège zhōumò nǐ dǎsuàn zuò shénme?',
        exampleVi: 'Cuối tuần này bạn dự định làm gì?',
      },
      {
        hanzi: '一起',
        pinyin: 'yìqǐ',
        meaning: 'cùng nhau',
        pos: 'Phó từ',
        exampleZh: '我们一起去公园玩儿吧！',
        examplePinyin: 'Wǒmen yìqǐ qù gōngyuán wánr ba!',
        exampleVi: 'Chúng ta cùng đi công viên chơi đi!',
      },
      {
        hanzi: '玩儿',
        pinyin: 'wánr',
        meaning: 'đi chơi, vui chơi',
        pos: 'Động từ',
        exampleZh: '周末我准备和朋友一起玩儿。',
        examplePinyin: 'Zhōumò wǒ zhǔnbèi hé péngyou yìqǐ wánr.',
        exampleVi: 'Cuối tuần tôi chuẩn bị đi chơi cùng bạn bè.',
      },
      {
        hanzi: '生日',
        pinyin: 'shēngrì',
        meaning: 'sinh nhật',
        pos: 'Danh từ',
        exampleZh: '星期六是我妹妹的生日。',
        examplePinyin: 'Xīngqīliù shì wǒ mèimei de shēngrì.',
        exampleVi: 'Thứ Bảy là sinh nhật em gái tôi.',
      },
      {
        hanzi: '快乐',
        pinyin: 'kuàilè',
        meaning: 'vui vẻ, hạnh phúc',
        pos: 'Tính từ',
        exampleZh: '祝你生日快乐！',
        examplePinyin: 'Zhù nǐ shēngrì kuàilè!',
        exampleVi: 'Chúc bạn sinh nhật vui vẻ!',
      },
      {
        hanzi: '欢迎',
        pinyin: 'huānyíng',
        meaning: 'hoan nghênh, chào đón',
        pos: 'Động từ',
        exampleZh: '欢迎你来我家玩儿！',
        examplePinyin: 'Huānyíng nǐ lái wǒ jiā wánr!',
        exampleVi: 'Chào đón bạn đến nhà tôi chơi!',
      },
      {
        hanzi: '介绍',
        pinyin: 'jièshào',
        meaning: 'giới thiệu',
        pos: 'Động từ',
        exampleZh: '我来介绍一下，这是我的同学。',
        examplePinyin: 'Wǒ lái jièshào yíxià, zhè shì wǒ de tóngxué.',
        exampleVi: 'Để tôi giới thiệu một chút, đây là bạn học của tôi.',
      },
      {
        hanzi: '礼物',
        pinyin: 'lǐwù',
        meaning: 'món quà',
        pos: 'Danh từ',
        exampleZh: '我给他买了一件生日礼物。',
        examplePinyin: 'Wǒ gěi tā mǎi le yí jiàn shēngrì lǐwù.',
        exampleVi: 'Tôi đã mua cho anh ấy một món quà sinh nhật.',
      },
      {
        hanzi: '蛋糕',
        pinyin: 'dàngāo',
        meaning: 'bánh kem, bánh gato',
        pos: 'Danh từ',
        exampleZh: '这个巧克力蛋糕真好吃！',
        examplePinyin: 'Zhège qiǎokèlì dàngāo zhēn hǎochī!',
        exampleVi: 'Chiếc bánh kem sô-cô-la này ngon thật!',
      },
      {
        hanzi: '再',
        pinyin: 'zài',
        meaning: 'lại (chưa xảy ra)',
        pos: 'Phó từ',
        exampleZh: '下次我们再来这里玩儿吧。',
        examplePinyin: 'Xià cì wǒmen zài lái zhèlǐ wánr ba.',
        exampleVi: 'Lần sau chúng ta lại đến đây chơi nhé.',
      },
      {
        hanzi: '又',
        pinyin: 'yòu',
        meaning: 'lại (đã xảy ra)',
        pos: 'Phó từ',
        exampleZh: '他今天又迟到了。',
        examplePinyin: 'Tā jīntiān yòu chídào le.',
        exampleVi: 'Hôm nay anh ấy lại đến muộn rồi.',
      },
      {
        hanzi: '过',
        pinyin: 'guò',
        meaning: 'đã từng; đón (sinh nhật/lễ)',
        pos: 'Trợ từ',
        exampleZh: '你吃过这家店的蛋糕吗？',
        examplePinyin: 'Nǐ chīguo zhè jiā diàn de dàngāo ma?',
        exampleVi: 'Bạn đã từng ăn bánh kem của quán này chưa?',
      },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + Động từ + 过 + Tân ngữ',
        title: 'Biểu đạt trải nghiệm quá khứ với 过',
        explanation:
          'Dùng trợ từ động thái "过" sau động từ để nhấn mạnh ai đó đã từng có trải nghiệm nào đó trong quá khứ (hiện tại hành động không còn tiếp diễn). Phủ định: 没 + Động từ + 过.',
        examples: [
          {
            zh: '我去过上海两次。',
            pinyin: 'Wǒ qùguo Shànghǎi liǎng cì.',
            vi: 'Tôi đã từng đi Thượng Hải hai lần.',
          },
          {
            zh: '他没吃过这么好吃的蛋糕。',
            pinyin: 'Tā méi chīguo zhème hǎochī de dàngāo.',
            vi: 'Anh ấy chưa từng ăn chiếc bánh kem nào ngon thế này.',
          },
        ],
        commonMistake:
          'Tránh nhầm giữa "去过" (đã từng đi và nay đã quay về) với "去了" (đi rồi, có thể vẫn đang ở đó). Ngoài ra, phủ định trải nghiệm luôn dùng "没", không dùng "不".',
      },
      {
        pattern: '和 / 跟 + Người + 一起 + Động từ',
        title: 'Làm việc gì cùng với ai',
        explanation:
          'Đặt "和 / 跟 + Người + 一起" TRƯỚC động từ chính để diễn tả hai hoặc nhiều người cùng thực hiện một hoạt động.',
        examples: [
          {
            zh: '周末我准备和朋友一起玩儿。',
            pinyin: 'Zhōumò wǒ zhǔnbèi hé péngyou yìqǐ wánr.',
            vi: 'Cuối tuần tôi chuẩn bị đi chơi cùng bạn bè.',
          },
          {
            zh: '我下个月要跟家人一起去旅游。',
            pinyin: 'Wǒ xià ge yuè yào gēn jiārén yìqǐ qù lǚyóu.',
            vi: 'Tháng sau tôi sẽ đi du lịch cùng gia đình.',
          },
        ],
        commonMistake:
          'Người Việt hay nói "我去玩儿和朋友" theo trật tự tiếng Việt. Trong tiếng Trung phải đưa "和朋友一起" lên trước động từ "玩儿".',
      },
      {
        pattern: '再 + Động từ (tương lai) / 又 + Động từ (+ 了) (quá khứ)',
        title: 'Phân biệt hành động lặp lại với 再 và 又',
        explanation:
          'Cả hai đều có nghĩa "lại". Dùng "再" khi hành động lặp lại CHƯA xảy ra (tương lai, lời rủ rê, yêu cầu). Dùng "又" khi hành động lặp lại ĐÃ xảy ra trong quá khứ hoặc hiện tại.',
        examples: [
          {
            zh: '这个地方太棒了，下次我们再来！',
            pinyin: 'Zhège dìfang tài bàng le, xià cì wǒmen zài lái!',
            vi: 'Chỗ này tuyệt quá, lần sau chúng ta lại đến nhé!',
          },
          {
            zh: '昨天我们吃蛋糕了，今天又吃了。',
            pinyin: 'Zuótiān wǒmen chī dàngāo le, jīntiān yòu chī le.',
            vi: 'Hôm qua chúng ta đã ăn bánh kem rồi, hôm nay lại ăn nữa.',
          },
        ],
        commonMistake:
          'Rất nhiều học viên nhầm nói "下次又来" cho tương lai hoặc "昨天再迟到了" cho quá khứ. Cứ nhớ: chưa xảy ra dùng "再", đã xảy ra dùng "又".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Mời bạn dự tiệc sinh nhật',
        speaker: 'Trang',
        zh: '这个周末你有时间吗？',
        pinyin: 'Zhège zhōumò nǐ yǒu shíjiān ma?',
        vi: 'Cuối tuần này bạn có thời gian không?',
      },
      {
        scene: 'Tình huống 1 · Mời bạn dự tiệc sinh nhật',
        speaker: 'Khang',
        zh: '有啊，我准备和朋友一起玩儿。怎么了？',
        pinyin: 'Yǒu a, wǒ zhǔnbèi hé péngyou yìqǐ wánr. Zěnme le?',
        vi: 'Có chứ, tôi định đi chơi cùng bạn bè. Có chuyện gì vậy?',
      },
      {
        scene: 'Tình huống 1 · Mời bạn dự tiệc sinh nhật',
        speaker: 'Trang',
        zh: '星期六晚上我想在家过生日，欢迎你来！',
        pinyin: 'Xīngqīliù wǎnshang wǒ xiǎng zài jiā guò shēngrì, huānyíng nǐ lái!',
        vi: 'Tối thứ Bảy tôi định tổ chức sinh nhật ở nhà, hoan nghênh bạn đến chơi!',
      },
      {
        scene: 'Tình huống 1 · Mời bạn dự tiệc sinh nhật',
        speaker: 'Khang',
        zh: '真的吗？太好了！我一定去。',
        pinyin: 'Zhēn de ma? Tài hǎo le! Wǒ yídìng qù.',
        vi: 'Thật à? Tuyệt quá! Tôi nhất định sẽ đến.',
      },
      {
        scene: 'Tình huống 1 · Mời bạn dự tiệc sinh nhật',
        speaker: 'Trang',
        zh: '别客气，记得别买太贵的礼物哦！',
        pinyin: 'Bié kèqi, jìde bié mǎi tài guì de lǐwù o!',
        vi: 'Đừng khách sáo, nhớ đừng mua quà đắt quá đấy nhé!',
      },
      {
        scene: 'Tình huống 2 · Tại bữa tiệc sinh nhật',
        speaker: 'Khang',
        zh: '祝你生日快乐！这是送给你的小礼物。',
        pinyin: 'Zhù nǐ shēngrì kuàilè! Zhè shì sòng gěi nǐ de xiǎo lǐwù.',
        vi: 'Chúc bạn sinh nhật vui vẻ! Đây là món quà nhỏ tặng bạn.',
      },
      {
        scene: 'Tình huống 2 · Tại bữa tiệc sinh nhật',
        speaker: 'Trang',
        zh: '谢谢你！来，我介绍一下，这是我的大学同学。',
        pinyin: 'Xièxie nǐ! Lái, wǒ jièshào yíxià, zhè shì wǒ de dàxué tóngxué.',
        vi: 'Cảm ơn bạn! Nào, để tôi giới thiệu một chút, đây là bạn học đại học của tôi.',
      },
      {
        scene: 'Tình huống 2 · Tại bữa tiệc sinh nhật',
        speaker: 'Khang',
        zh: '你好！这个生日蛋糕看起来真好吃，你吃过吗？',
        pinyin: 'Nǐ hǎo! Zhège shēngrì dàngāo kàn qǐlái zhēn hǎochī, nǐ chīguo ma?',
        vi: 'Chào bạn! Chiếc bánh sinh nhật này nhìn ngon thật, bạn ăn thử chưa?',
      },
      {
        scene: 'Tình huống 2 · Tại bữa tiệc sinh nhật',
        speaker: 'Trang',
        zh: '上个月我们买过一次，大家都非常喜欢，所以今天又买了！',
        pinyin: 'Shàng ge yuè wǒmen mǎiguo yí cì, dàjiā dōu fēicháng xǐhuan, suǒyǐ jīntiān yòu mǎi le!',
        vi: 'Tháng trước tụi tôi từng mua một lần rồi, ai cũng thích lắm nên hôm nay lại mua tiếp!',
      },
      {
        scene: 'Tình huống 2 · Tại bữa tiệc sinh nhật',
        speaker: 'Khang',
        zh: '真开心！下次周末我们再一起玩儿吧。',
        pinyin: 'Zhēn kāixīn! Xià cì zhōumò wǒmen zài yìqǐ wánr ba.',
        vi: 'Vui quá đi! Cuối tuần sau chúng ta lại đi chơi cùng nhau nhé.',
      },
    ],
    wordComparisons: [
      {
        words: ['再', '又'],
        pinyins: ['zài', 'yòu'],
        difference:
          '"再" dùng cho hành động lặp lại CHƯA xảy ra (trong tương lai, kế hoạch hoặc lời rủ rê). "又" dùng cho hành động lặp lại ĐÃ xảy ra trong quá khứ hoặc đang lặp lại ở hiện tại.',
        examples: [
          {
            zh: '这个蛋糕很好吃，我下次再买。',
            pinyin: 'Zhège dàngāo hěn hǎochī, wǒ xià cì zài mǎi.',
            vi: 'Chiếc bánh kem này ngon quá, lần sau tôi sẽ mua nữa.',
          },
          {
            zh: '今天他又买了一个生日蛋糕。',
            pinyin: 'Jīntiān tā yòu mǎi le yí ge shēngrì dàngāo.',
            vi: 'Hôm nay anh ấy lại mua thêm một chiếc bánh sinh nhật nữa rồi.',
          },
        ],
      },
      {
        words: ['过', '了'],
        pinyins: ['guo', 'le'],
        difference:
          '"过" nhấn mạnh KINH NGHIỆM từng trải qua ít nhất một lần (và thường đã kết thúc). "了" nhấn mạnh hành động cụ thể đã hoàn thành hoặc sự thay đổi trạng thái.',
        examples: [
          {
            zh: '我去过中国，觉得非常漂亮。',
            pinyin: 'Wǒ qùguo Zhōngguó, juéde fēicháng piàoliang.',
            vi: 'Tôi đã từng đi Trung Quốc rồi, thấy rất đẹp.',
          },
          {
            zh: '他昨天去中国出差了。',
            pinyin: 'Tā zuótiān qù Zhōngguó chūchāi le.',
            vi: 'Hôm qua anh ấy đi Trung Quốc công tác rồi.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Phong tục đón sinh nhật và tặng quà ở Trung Quốc',
      titleZh: '中国的生日习俗与送礼',
      content:
        'Bên cạnh bánh kem hiện đại, người Trung Quốc có truyền thống ăn "长寿面" (mì trường thọ) vào ngày sinh nhật với mong muốn sống lâu và khỏe mạnh. Khi tặng quà sinh nhật, người ta thích những món thiết thực và bọc giấy đỏ hoặc vàng tươi sáng.',
      tips: [
        'Nên tránh tặng đồng hồ treo tường, ô (dù) hoặc lê (do phát âm gợi nghĩa chia ly).',
        'Khi người khác tặng quà, người Trung Quốc thường cảm ơn và mở quà sau khi khách về để tỏ sự khiêm tốn.',
        'Đừng quên câu chúc ngắn gọn dễ dùng nhất: "祝你生日快乐，天天开心！" (Chúc bạn sinh nhật vui vẻ, ngày nào cũng hạnh phúc!).',
      ],
    },
    quiz: [
      {
        question: 'Điền đúng "再" hoặc "又": 下个周末我们___一起去旅游吧！',
        options: ['又', '再', '过', '已经'],
        answerIndex: 1,
        explanation: 'Hành động lặp lại trong tương lai (chưa xảy ra) dùng "再".',
      },
      {
        question: 'Điền đúng "再" hoặc "又": 昨天吃蛋糕了，今天我们___吃了。',
        options: ['再', '又', '还是', '往'],
        answerIndex: 1,
        explanation: 'Hành động lặp lại đã xảy ra dùng "又".',
      },
      {
        question: 'Câu nào sau đây diễn đạt đúng "Tôi chưa từng đi Bắc Kinh"?',
        options: ['我不去过北京。', '我没去过北京。', '我没去了北京。', '我去没过北京。'],
        answerIndex: 1,
        explanation: 'Phủ định trải nghiệm quá khứ dùng "没 + Động từ + 过".',
      },
      {
        question: 'Trật tự câu nào ĐÚNG nghĩa "Tôi đi chơi cùng bạn bè"?',
        options: [
          '我去玩儿和朋友一起。',
          '我和朋友一起去玩儿。',
          '我一起去和朋友玩儿。',
          '和朋友我去一起玩儿。',
        ],
        answerIndex: 1,
        explanation: 'Cụm "和/跟 + Người + 一起" luôn đứng trước động từ.',
      },
      {
        question: '"祝你生日快乐！" có nghĩa là gì?',
        options: [
          'Chào đón bạn đến nhà tôi!',
          'Chúc bạn thi cử tốt!',
          'Chúc bạn sinh nhật vui vẻ!',
          'Chúc bạn thượng lộ bình an!',
        ],
        answerIndex: 2,
        explanation: '"生日快乐" nghĩa là sinh nhật vui vẻ.',
      },
    ],
  },
];
