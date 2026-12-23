import type { Lesson, LessonChapterMeta } from '../../src/types';

export const HSK5_CHAPTERS: LessonChapterMeta[] = [
  {
    chapter: 1,
    title: 'Tâm lý, Sinh thái & Kinh tế số',
    subtitle: 'Quản lý cảm xúc, lối sống xanh, tiêu dùng lý trí, AI và ẩm thực vùng miền',
  },
  {
    chapter: 2,
    title: 'Đổi mới, Đô thị & Kỷ luật',
    subtitle: 'Khởi nghiệp, học tập suốt đời, bảo tồn phố cổ, tư duy phản biện và tự chủ',
  },
  {
    chapter: 3,
    title: 'Văn học, Nghệ thuật & Nhân sinh',
    subtitle: 'Trà đạo, điện ảnh đương đại, tâm lý đám đông, giấc ngủ và tinh thần người thợ',
  },
  {
    chapter: 4,
    title: 'Khoa học, Kinh doanh & Toàn cầu',
    subtitle: 'Đàm phán thương mại, năng lượng sạch, giáo dục AI, nông thôn mới và bản lĩnh cá nhân',
  },
];

/**
 * HSK 5 Part 2: 10 brand-new curated lessons (hsk5-u11 .. hsk5-u20)
 * Strictly Simplified Chinese + tone-marked Pinyin + Vietnamese only.
 */
export const HSK5_PART2_LESSONS: Lesson[] = [
  // ==================== BÀI 11 ====================
  {
    id: 'hsk5-u11',
    level: 5,
    unit: 11,
    chapter: 3,
    chapterTitle: 'Văn học, Nghệ thuật & Nhân sinh',
    title: 'Triết lý trà đạo & Chậm lại',
    titleZh: '在快节奏的生活中品味一杯茶',
    titlePinyin: 'Zài kuài jiézòu de shēnghuó zhōng pǐnwèi yì bēi chá',
    description:
      'Khám phá nghệ thuật thưởng trà như một cách làm chậm nhịp sống đô thị, lắng nghe cảm xúc bên trong và tìm lại sự bình yên.',
    vocabulary: [
      {
        hanzi: '节奏',
        pinyin: 'jiézòu',
        meaning: 'nhịp điệu, tiết tấu',
        pos: 'Danh từ',
        collocations: [
          { zh: '生活节奏', pinyin: 'shēnghuó jiézòu', vi: 'nhịp sống' },
          { zh: '放慢节奏', pinyin: 'fàngmàn jiézòu', vi: 'làm chậm nhịp độ' },
        ],
        exampleZh: '大城市的生活节奏很快，不少人周末只想在家安静地喝杯茶。',
        examplePinyin: 'Dà chéngshì de shēnghuó jiézòu hěn kuài, bùshǎo rén zhōumò zhǐ xiǎng zài jiā ānjìng de hē bēi chá.',
        exampleVi: 'Nhịp sống ở thành phố lớn rất nhanh, nhiều người cuối tuần chỉ muốn ở nhà yên tĩnh uống một tách trà.',
      },
      {
        hanzi: '品味',
        pinyin: 'pǐnwèi',
        meaning: 'thưởng thức, cảm nhận tinh tế',
        pos: 'Động từ',
        collocations: [
          { zh: '细细品味', pinyin: 'xìxì pǐnwèi', vi: 'chậm rãi thưởng thức' },
          { zh: '生活品味', pinyin: 'shēnghuó pǐnwèi', vi: 'gu sống, khiếu thẩm mỹ sống' },
        ],
        exampleZh: '好茶不能一口喝完，需要静下心来细细品味其中的变化。',
        examplePinyin: 'Hǎo chá bùnéng yì kǒu hēwán, xūyào jìngxià xīn lái xìxì pǐnwèi qízhōng de biànhuà.',
        exampleVi: 'Trà ngon không thể uống cạn một hơi, cần lắng lòng chậm rãi cảm nhận sự chuyển biến bên trong.',
      },
      {
        hanzi: '浮躁',
        pinyin: 'fúzào',
        meaning: 'nóng vội, bồn chồn, hời hợt',
        pos: 'Tính từ',
        collocations: [
          { zh: '心态浮躁', pinyin: 'xīntài fúzào', vi: 'tâm trạng nóng vội' },
          { zh: '戒掉浮躁', pinyin: 'jièdiào fúzào', vi: 'bỏ tính hời hợt vội vàng' },
        ],
        exampleZh: '信息越碎片化，人就越容易变得浮躁，很难专注做好一件事。',
        examplePinyin: 'Xìnxī yuè suìpiànhuà, rén jiù yuè róngyì biàndé fúzào, hěn nán zhuānzhù zuòhǎo yí jiàn shì.',
        exampleVi: 'Thông tin càng rời rạc, con người càng dễ trở nên nóng vội và khó tập trung làm tốt một việc.',
      },
      {
        hanzi: '沉淀',
        pinyin: 'chéndiàn',
        meaning: 'lắng đọng, tích lũy chiều sâu',
        pos: 'Động từ',
        collocations: [
          { zh: '时间沉淀', pinyin: 'shíjiān chéndiàn', vi: 'lắng đọng theo thời gian' },
          { zh: '自我沉淀', pinyin: 'zìwǒ chéndiàn', vi: 'tự lắng lại và trau dồi' },
        ],
        exampleZh: '经过几年的沉淀，他的写作风格比以前成熟多了。',
        examplePinyin: 'Jīngguò jǐ nián de chéndiàn, tā de xiězuò fēnggé bǐ yǐqián chéngshú duō le.',
        exampleVi: 'Sau vài năm lắng đọng, phong cách viết của anh ấy chín chắn hơn trước rất nhiều.',
      },
      {
        hanzi: '香气',
        pinyin: 'xiāngqì',
        meaning: 'hương thơm',
        pos: 'Danh từ',
        collocations: [
          { zh: '淡淡香气', pinyin: 'dàndàn xiāngqì', vi: 'hương thơm thoang thoảng' },
          { zh: '散发香气', pinyin: 'sànfā xiāngqì', vi: 'tỏa ra hương thơm' },
        ],
        exampleZh: '热水刚倒入茶壶，一股清新的香气立刻飘满了整个房间。',
        examplePinyin: 'Rèshuǐ gāng dàorù cháhú, yì gǔ qīngxīn de xiāngqì lìkè piāomǎn le zhěnggè fángjiān.',
        exampleVi: 'Nước nóng vừa rót vào ấm, một làn hương thơm tươi mát lập tức lan khắp căn phòng.',
      },
      {
        hanzi: '冲泡',
        pinyin: 'chōngpào',
        meaning: 'pha bằng nước nóng (trà, cà phê)',
        pos: 'Động từ',
        collocations: [
          { zh: '冲泡方法', pinyin: 'chōngpào fāngfǎ', vi: 'cách pha' },
          { zh: '反复冲泡', pinyin: 'fǎnfù chōngpào', vi: 'pha lại nhiều lần' },
        ],
        exampleZh: '不同种类的茶叶，冲泡时对水温和时间的要求也各不相同。',
        examplePinyin: 'Bùtóng zhǒnglèi de cháyè, chōngpào shí duì shuǐwēn hé shíjiān de yāoqiú yě gè bù xiāngtóng.',
        exampleVi: 'Các loại lá trà khác nhau khi pha đều có yêu cầu riêng về nhiệt độ nước và thời gian.',
      },
      {
        hanzi: '细腻',
        pinyin: 'xìnì',
        meaning: 'tinh tế, mịn màng, sâu lắng',
        pos: 'Tính từ',
        collocations: [
          { zh: '口感细腻', pinyin: 'kǒugǎn xìnì', vi: 'vị mượt mà tinh tế' },
          { zh: '情感细腻', pinyin: 'qínggǎn xìnì', vi: 'cảm xúc tinh tế' },
        ],
        exampleZh: '这款乌龙茶入口顺滑，层次非常细腻，很适合下午慢慢喝。',
        examplePinyin: 'Zhè kuǎn wūlóngchá rùkǒu shùnhuá, céngcì fēicháng xìnì, hěn shìhé xiàwǔ mànmàn hē.',
        exampleVi: 'Loại trà ô long này uống rất êm, nhiều tầng vị tinh tế, rất hợp nhâm nhi buổi chiều.',
      },
      {
        hanzi: '宁静',
        pinyin: 'níngjìng',
        meaning: 'yên tĩnh, thanh bình',
        pos: 'Tính từ',
        collocations: [
          { zh: '内心宁静', pinyin: 'nèixīn níngjìng', vi: 'lòng thanh bình' },
          { zh: '宁静的夜晚', pinyin: 'níngjìng de yèwǎn', vi: 'đêm yên tĩnh' },
        ],
        exampleZh: '茶室里的灯光柔和，让人瞬间远离喧嚣，感受到难得的宁静。',
        examplePinyin: 'Cháshì lǐ de dēngguāng róuhé, ràng rén shùnjiān yuǎnlí xuānxiāo, gǎnshòudào nándé de níngjìng.',
        exampleVi: 'Ánh đèn trong phòng trà dịu nhẹ khiến người ta tạm rời xa ồn ào và cảm nhận sự thanh bình hiếm có.',
      },
      {
        hanzi: '喧嚣',
        pinyin: 'xuānxiāo',
        meaning: 'ồn ào, náo nhiệt',
        pos: 'Tính từ',
        collocations: [
          { zh: '远离喧嚣', pinyin: 'yuǎnlí xuānxiāo', vi: 'rời xa chốn ồn ào' },
          { zh: '都市喧嚣', pinyin: 'dūshì xuānxiāo', vi: 'sự ồn ào nơi đô thị' },
        ],
        exampleZh: '推开木门，窗外的车水马龙与喧嚣似乎都被隔绝在了另一个世界。',
        examplePinyin: 'Tuīkāi mùmén, chuāngwài de chēshuǐ-mǎlóng yǔ xuānxiāo sìhū dōu bèi géjué zài le lìng yígè shìjiè.',
        exampleVi: 'Đẩy cánh cửa gỗ ra, dòng xe tấp nập và tiếng ồn ào ngoài cửa sổ dường như bị ngăn cách sang thế giới khác.',
      },
      {
        hanzi: '回味',
        pinyin: 'huíwèi',
        meaning: 'dư vị, ngẫm lại thấy thú vị',
        pos: 'Động từ',
        collocations: [
          { zh: '令人回味', pinyin: 'lìngrén huíwèi', vi: 'khiến người ta nhớ mãi' },
          { zh: '慢慢回味', pinyin: 'mànmàn huíwèi', vi: 'từ từ ngẫm lại' },
        ],
        exampleZh: '咽下茶汤后，喉咙里留下一股淡淡的甘甜，令人回味无穷。',
        examplePinyin: 'Yànxià chátāng hòu, hóulóng lǐ liúxià yì gǔ dàndàn de gāntián, lìngrén huíwèi wúqióng.',
        exampleVi: 'Sau khi nuốt ngụm trà, trong cổ họng đọng lại vị ngọt thanh dịu khiến người uống nhớ mãi.',
      },
      {
        hanzi: '匆忙',
        pinyin: 'cōngmáng',
        meaning: 'vội vã, hối hả',
        pos: 'Tính từ',
        collocations: [
          { zh: '脚步匆忙', pinyin: 'jiǎobù cōngmáng', vi: 'bước chân vội vã' },
          { zh: '匆忙离开', pinyin: 'cōngmáng líkāi', vi: 'rời đi vội vàng' },
        ],
        exampleZh: '每天早高峰地铁里，大家都脚步匆忙，很少有人抬头看看天空。',
        examplePinyin: 'Měitiān zǎo gāofēng dìtiě lǐ, dàjiā dōu jiǎobù cōngmáng, hěn shǎo yǒu rén táitóu kànkan tiānkōng.',
        exampleVi: 'Mỗi sáng giờ cao điểm trong tàu điện ngầm, ai cũng vội vã bước đi, ít khi ngẩng đầu nhìn bầu trời.',
      },
      {
        hanzi: '悠闲',
        pinyin: 'yōuxián',
        meaning: 'thư thái, nhàn nhã',
        pos: 'Tính từ',
        collocations: [
          { zh: '悠闲的午后', pinyin: 'yōuxián de wǔhòu', vi: 'buổi chiều thư thái' },
          { zh: '过得悠闲', pinyin: 'guòde yōuxián', vi: 'sống nhàn nhã' },
        ],
        exampleZh: '退休后，爷爷每天早上在院子里浇花喝茶，日子过得十分悠闲。',
        examplePinyin: 'Tuìxiū hòu, yéye měitiān zǎoshang zài yuànzi lǐ jiāohuā hēchá, rìzi guòde shífēn yōuxián.',
        exampleVi: 'Sau khi nghỉ hưu, ông nội sáng nào cũng tưới hoa uống trà ngoài sân, cuộc sống vô cùng thư thái.',
      },
    ],
    grammar: [
      {
        pattern: '……也好，……也罢',
        title: 'Nêu hai hay nhiều khả năng đều không ảnh hưởng kết luận',
        explanation:
          'Cấu trúc này mang nghĩa “dù là... hay là...” để nhấn mạnh rằng trong hoàn cảnh nào thì kết quả hoặc thái độ phía sau vẫn giữ nguyên.',
        examples: [
          {
            zh: '绿茶也好，红茶也罢，只要能让你静下心来就是好茶。',
            pinyin: 'Lǜchá yě hǎo, hóngchá yě bà, zhǐyào néng ràng nǐ jìngxià xīn lái jiùshì hǎo chá.',
            vi: 'Trà xanh hay trà đen cũng được, chỉ cần giúp bạn lắng lòng lại thì đều là trà ngon.',
          },
          {
            zh: '工作忙也好，生活累也罢，总要给自己留半小时发呆的时间。',
            pinyin: 'Gōngzuò máng yě hǎo, shēnghuó lèi yě bà, zǒng yào gěi zìjǐ liú bàn xiǎoshí fādāi de shíjiān.',
            vi: 'Công việc bận hay cuộc sống mệt cũng thế, vẫn nên chừa cho mình nửa tiếng thả lỏng.',
          },
        ],
        commonMistake:
          'Không lặp “也罢” ở cả hai vế; trật tự tự nhiên nhất là vế trước “……也好”, vế sau “……也罢”.',
      },
      {
        pattern: '何尝不是……',
        title: 'Câu hỏi tu từ mang nghĩa khẳng định nhẹ nhàng',
        explanation:
          '“何尝不是” nghĩa là “đâu có phải không phải là...”, tức là ngầm khẳng định mạnh mẽ một góc nhìn sâu sắc hơn.',
        examples: [
          {
            zh: '在繁忙的日子里停下来喝杯茶，何尝不是一种自我照顾？',
            pinyin: 'Zài fánmáng de rìzi lǐ tíng xiàlái hē bēi chá, hécháng búshì yì zhǒng zìwǒ zhàogù?',
            vi: 'Dừng lại uống một tách trà giữa những ngày bận rộn, há chẳng phải là một cách tự chăm sóc bản thân sao?',
          },
          {
            zh: '耐心等待茶叶慢慢舒展，何尝不是在练习放下浮躁？',
            pinyin: 'Nàixīn děngdài cháyè mànmàn shūzhǎn, hécháng búshì zài liànxí fàngxià fúzào?',
            vi: 'Kiên nhẫn chờ lá trà từ từ nở ra, đâu có phải không phải là đang tập buông bỏ sự nóng vội?',
          },
        ],
        commonMistake:
          'Đây là dạng câu khẳng định gián tiếp nên tránh đặt thêm phủ định rối rắm kiểu “何尝不是不……” gây ngược nghĩa.',
      },
      {
        pattern: '在……之余',
        title: 'Nói về việc làm thêm ngoài khoảng thời gian chính',
        explanation:
          '“之余” đứng sau danh từ hoặc cụm động từ biểu thị “ngoài lúc... ra, tranh thủ sau khi...”, thường dùng trong văn viết trang nhã.',
        examples: [
          {
            zh: '他在紧张的工作之余，喜欢研究各种传统茶具。',
            pinyin: 'Tā zài jǐnzhāng de gōngzuò zhī yú, xǐhuan yánjiū gèzhǒng chuántǒng chájù.',
            vi: 'Ngoài những giờ làm việc căng thẳng, anh ấy thích tìm hiểu các loại ấm chén trà truyền thống.',
          },
          {
            zh: '我们在追求效率之余，也别忘了感受身边的美好细节。',
            pinyin: 'Wǒmen zài zhuīqiú xiàolǜ zhī yú, yě bié wàng le gǎnshòu shēnbiān de měihǎo xìjié.',
            vi: 'Ngoài việc theo đuổi hiệu suất, chúng ta cũng đừng quên cảm nhận những chi tiết đẹp đẽ quanh mình.',
          },
        ],
        commonMistake:
          'Không đặt “之余” trước danh từ; phải đặt ngay sau cụm danh từ/động từ: “学习之余”, không nói “之余学习”.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Ghé quán trà nhỏ sau giờ tan làm',
        speaker: '周雅',
        zh: '真难得看你这么早就下班，平时你走路总是脚步匆忙的。',
        pinyin: 'Zhēn nándé kàn nǐ zhème zǎo jiù xiàbān, píngshí nǐ zǒulù zǒngshì jiǎobù cōngmáng de.',
        vi: 'Hiếm lắm mới thấy cậu tan làm sớm thế này, bình thường bước chân cậu lúc nào cũng vội vã.',
      },
      {
        scene: 'Tình huống 1 · Ghé quán trà nhỏ sau giờ tan làm',
        speaker: '许航',
        zh: '最近生活节奏太快，整个人都变得有点浮躁，我就想来这里远离喧嚣，安静坐一会儿。',
        pinyin: 'Zuìjìn shēnghuó jiézòu tài kuài, zhěnggè rén dōu biàndé yǒudiǎn fúzào, wǒ jiù xiǎng lái zhèlǐ yuǎnlí xuānxiāo, ānjìng zuò yíhuìr.',
        vi: 'Gần đây nhịp sống nhanh quá, cả người trở nên hơi bồn chồn nên mình muốn đến đây tránh xa ồn ào và ngồi yên một lát.',
      },
      {
        scene: 'Tình huống 1 · Ghé quán trà nhỏ sau giờ tan làm',
        speaker: '周雅',
        zh: '那你选对地方了。刚冲泡好的白茶香气很淡，口感却非常细腻，先别急着看手机。',
        pinyin: 'Nà nǐ xuǎnduì dìfang le. Gāng chōngpào hǎo de báichá xiāngqì hěn dàn, kǒugǎn què fēicháng xìnì, xiān bié jízhe kàn shǒujī.',
        vi: 'Thế thì cậu chọn đúng chỗ rồi. Trà trắng vừa pha xong hương rất dịu nhưng vị lại vô cùng tinh tế, khoan vội xem điện thoại nhé.',
      },
      {
        scene: 'Tình huống 1 · Ghé quán trà nhỏ sau giờ tan làm',
        speaker: '许航',
        zh: '哇，喝完喉咙里确实有一股淡淡的回味，整个人瞬间放松下来了。',
        pinyin: 'Wa, hēwán hóulóng lǐ quèshí yǒu yì gǔ dàndàn de huíwèi, zhěnggè rén shùnjiān fàngsōng xiàlái le.',
        vi: 'Ồ, uống xong trong cổ họng đúng là đọng lại dư vị thoang thoảng, cả người thả lỏng hẳn ra.',
      },
      {
        scene: 'Tình huống 2 · Bàn về cách cân bằng cuộc sống',
        speaker: '周雅',
        zh: '其实绿茶也好，乌龙茶也罢，喝茶最重要的不是价格，而是在忙碌之余给自己一段宁静的时光。',
        pinyin: 'Qíshí lǜchá yě hǎo, wūlóngchá yě bà, hēchá zuì zhòngyào de búshì jiàgé, érshì zài mánglù zhī yú gěi zìjǐ yí duàn níngjìng de shíguāng.',
        vi: 'Thật ra trà xanh hay ô long cũng thế, điều quan trọng nhất của việc uống trà không phải giá tiền mà là tự tặng mình khoảng lặng yên bình ngoài lúc bận rộn.',
      },
      {
        scene: 'Tình huống 2 · Bàn về cách cân bằng cuộc sống',
        speaker: '许航',
        zh: '说得真好。学会这样细细品味生活，何尝不是一种真正的悠闲？',
        pinyin: 'Shuōde zhēn hǎo. Xuéhuì zhèyàng xìxì pǐnwèi shēnghuó, hécháng búshì yì zhǒng zhēnzhèng de yōuxián?',
        vi: 'Nói hay quá. Học cách chậm rãi thưởng thức cuộc sống thế này, há chẳng phải là sự thư thái đích thực sao?',
      },
      {
        scene: 'Tình huống 2 · Bàn về cách cân bằng cuộc sống',
        speaker: '周雅',
        zh: '以后每周五我们都来坐坐，让大脑和情绪也沉淀一下。',
        pinyin: 'Yǐhòu měi zhōuwǔ wǒmen dōu lái zuòzuo, ràng dànǎo hé qíngxù yě chéndiàn yíxià.',
        vi: 'Sau này thứ Sáu nào bọn mình cũng ghé ngồi nhé, để đầu óc và cảm xúc cũng được lắng lại.',
      },
    ],
    readingPassage: {
      title: '给忙碌留一盏茶的时间',
      zh: '如今的城市总是让人不自觉地加快脚步，地铁里匆忙的人群和不断弹出的消息，悄悄放大了内心的浮躁。在追求效率之余，越来越多人开始重新爱上饮茶。烧水、温杯、冲泡，看似简单的步骤其实藏着慢下来的哲学。当热水唤醒茶叶，清新的香气弥漫开来，我们不必急于评价好坏，只需静静品味那细腻而绵长的回味。名茶也好，家常茶也罢，真正珍贵的是这段远离喧嚣、让情绪慢慢沉淀的宁静时刻。哪怕只是每天留出二十分钟，放下电子屏幕，感受茶汤从滚烫变得温热，也能帮助我们重新找回生活的秩序。学会在日常中保持一份悠闲，何尝不是现代人最难得的智慧？',
      pinyin:
        'Rújīn de chéngshì zǒngshì ràng rén bù zìjué de jiākuài jiǎobù, dìtiě lǐ cōngmáng de rénqún hé búduàn tánchū de xiāoxi, qiāoqiāo fàngdà le nèixīn de fúzào. Zài zhuīqiú xiàolǜ zhī yú, yuèláiyuè duō rén kāishǐ chóngxīn àishàng yǐnchá. Shāoshuǐ, wēnbēi, chōngpào, kànsì jiǎndān de bùzhòu qíshí cángzhe màn xiàlái de zhéxué. Dāng rèshuǐ huànxǐng cháyè, qīngxīn de xiāngqì mímàn kāilái, wǒmen búbì jíyú píngjià hǎohuài, zhǐxū jìngjìng pǐnwèi nà xìnì ér miáncháng de huíwèi. Míngchá yě hǎo, jiācháng chá yě bà, zhēnzhèng zhēnguì de shì zhè duàn yuǎnlí xuānxiāo, ràng qíngxù mànmàn chéndiàn de níngjìng shíkè. Nǎpà zhǐshì měitiān liúchū èrshí fēnzhōng, fàngxià diànzǐ píngmù, gǎnshòu chátāng cóng gǔntàng biàndé wēnrè, yě néng bāngzhù wǒmen chóngxīn zhǎohuí shēnghuó de zhìxù. Xuéhuì zài rìcháng zhōng bǎochí yífèn yōuxián, hécháng búshì xiàndàirén zuì nándé de zhìhuì?',
      vi: 'Thành phố ngày nay luôn khiến con người vô thức bước nhanh hơn; dòng người vội vã dưới ga tàu điện cùng những tin nhắn bật lên liên tục âm thầm khuếch đại sự nóng vội trong lòng. Ngoài việc theo đuổi hiệu suất, ngày càng nhiều người tìm lại niềm vui uống trà. Đun nước, tráng chén, pha trà — những bước tưởng đơn giản ấy lại ẩn chứa triết lý sống chậm. Khi nước nóng đánh thức lá trà và hương thơm thanh mát lan tỏa, ta không cần vội đánh giá ngon dở mà chỉ cần tĩnh lặng thưởng thức dư vị tinh tế kéo dài. Trà quý hay trà thường cũng thế, điều đáng quý nhất là khoảng khắc yên bình rời xa ồn ào ấy, để cảm xúc được lắng đọng dần. Cho dù mỗi ngày chỉ chừa ra hai mươi phút, đặt màn hình điện tử xuống và cảm nhận nước trà từ nóng rực dần dịu lại, cũng có thể giúp ta tìm lại trật tự trong cuộc sống. Học cách giữ chút thư thái trong đời thường, há chẳng phải là sự thông thái hiếm có của người hiện đại sao?',
      questions: [
        {
          question: 'Theo bài đọc, vì sao ngày càng nhiều người ở thành phố thích uống trà trở lại?',
          options: [
            'Vì giá trà ngày càng rẻ hơn cà phê.',
            'Vì quy trình pha trà giúp họ chậm lại và tạm rời xa sự nóng vội, ồn ào.',
            'Vì uống trà giúp nhắn tin và làm việc nhanh hơn trên tàu điện.',
            'Vì chỉ có trà đắt tiền mới tốt cho sức khỏe.',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc nhấn mạnh: “看似简单的步骤其实藏着慢下来的哲学” và “远离喧嚣、让情绪慢慢沉淀”.',
        },
        {
          question: 'Tác giả cho rằng điều gì thực sự đáng quý khi thưởng trà?',
          options: [
            'Phải dùng đúng loại trà danh tiếng nhất.',
            'Phải học thuộc lịch sử của từng vùng trồng trà.',
            'Khoảng thời gian yên tĩnh giúp cảm xúc lắng đọng.',
            'Uống thật nhanh để tiết kiệm thời gian.',
          ],
          answerIndex: 2,
          explanation: 'Tác giả viết: “名茶也好，家常茶也罢，真正珍贵的是这段远离喧嚣、让情绪慢慢沉淀的宁静时刻”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['品味', '品尝'],
        pinyins: ['pǐnwèi', 'pǐncháng'],
        difference:
          '“品尝” chủ yếu dùng cho ăn uống, nếm thử mùi vị món ăn hay thức uống; “品味” rộng hơn, vừa dùng để thưởng thức kỹ đồ uống/món ăn vừa dùng cho văn học, nghệ thuật, cuộc sống.',
        examples: [
          {
            zh: '请先品尝一下这道新研发的桂花茶点。',
            pinyin: 'Qǐng xiān pǐncháng yíxià zhè dào xīn yánfā de guìhuā chádiǎn.',
            vi: 'Mời bạn nếm thử món bánh trà hoa mộc mới nghiên cứu này.',
          },
          {
            zh: '这部散文集值得人们在安静的晚上慢慢品味。',
            pinyin: 'Zhè bù sǎnwénjí zhídé rénmen zài ānjìng de wǎnshang mànmàn pǐnwèi.',
            vi: 'Tập tản văn này đáng để mọi người chậm rãi cảm nhận vào buổi tối yên tĩnh.',
          },
        ],
      },
      {
        words: ['宁静', '安静'],
        pinyins: ['níngjìng', 'ānjìng'],
        difference:
          '“安静” thiên về không có tiếng ồn bên ngoài (khẩu ngữ phổ biến); “宁静” mang sắc thái văn viết, nhấn mạnh cả không gian lẫn nội tâm đều êm đềm, thanh bình.',
        examples: [
          {
            zh: '图书馆里请保持安静，不要大声打电话。',
            pinyin: 'Túshūguǎn lǐ qǐng bǎochí ānjìng, búyào dàshēng dǎ diànhuà.',
            vi: 'Trong thư viện vui lòng giữ yên lặng, đừng gọi điện nói to.',
          },
          {
            zh: '清晨的湖面非常宁静，像一面蓝色的镜子。',
            pinyin: 'Qīngchén de húmiàn fēicháng níngjìng, xiàng yí miàn lánsè de jìngzi.',
            vi: 'Mặt hồ buổi sớm vô cùng thanh bình, như một tấm gương xanh.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Từ trà truyền thống đến văn hóa “nấu trà bên lò” của giới trẻ',
      titleZh: '围炉煮茶与当代慢生活',
      content:
        'Bên cạnh trà đạo truyền thống ở Phúc Kiến, Giang Tô hay Vân Nam, vài năm gần đây giới trẻ Trung Quốc rất chuộng xu hướng “围炉煮茶” (quây quần bên bếp than nướng khoai, hồng khô và pha trà nóng). Hoạt động này biến việc uống trà thành dịp trò chuyện thư thái thay vì chỉ là nghi thức cầu kỳ.',
      tips: [
        'Khi người khác rót trà mời bạn, có thể gõ nhẹ hai ngón tay (trỏ và giữa) lên mặt bàn để cảm ơn lịch sự.',
        'Rót trà thường chỉ đầy khoảng bảy phần chén (“茶满欺人，酒满敬人”) để khách cầm không bị nóng tay.',
        'Nếu muốn khen nước trà ngon, bạn có thể nói “香气很正” (hương rất chuẩn) hoặc “回甘不错” (hậu ngọt dễ chịu).',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp điền vào chỗ trống: 窗外十分___，但一坐进书房里，我就能立刻静下心来看书。',
        options: ['悠闲', '细腻', '喧嚣', '匆忙'],
        answerIndex: 2,
        explanation: '“喧嚣” nghĩa là ồn ào, náo nhiệt, đối lập rõ rệt với trạng thái yên tĩnh trong phòng đọc.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc “……也好，……也罢”?',
        options: [
          '喝茶也罢，喝水也好，都他不爱喝。',
          '贵也好，便宜也罢，适合自己才是最重要的。',
          '贵也好，便宜也好，也罢适合自己。',
          '他也好去，她也不去也罢。',
        ],
        answerIndex: 1,
        explanation: '“贵也好，便宜也罢” nêu hai khả năng đều không làm thay đổi kết luận phía sau.',
      },
      {
        question: 'Khi muốn miêu tả hương vị trà có chiều sâu, êm mượt và nhiều tầng cảm nhận, ta dùng từ nào?',
        options: ['细腻', '浮躁', '匆忙', '喧嚣'],
        answerIndex: 0,
        explanation: '“细腻” nghĩa là tinh tế, mượt mà, rất hay dùng với “口感” (vị) hoặc “情感” (cảm xúc).',
      },
      {
        question: 'Cụm từ “何尝不是……” trong câu “这何尝不是一种幸福？” có nghĩa là gì?',
        options: [
          'Chắc chắn không phải là hạnh phúc.',
          'Đôi khi là hạnh phúc, đôi khi không.',
          'Há chẳng phải là một kiểu hạnh phúc sao?',
          'Chưa từng nghĩ đến chuyện hạnh phúc.',
        ],
        answerIndex: 2,
        explanation: 'Đây là câu hỏi tu từ mang sắc thái khẳng định nhẹ nhàng.',
      },
      {
        question: 'Điểm khác nhau giữa “宁静” và “安静” là gì?',
        options: [
          '“安静” chỉ dùng cho đồ vật, “宁静” chỉ dùng cho con người.',
          '“宁静” mang sắc thái êm đềm, sâu lắng cả cảnh vật lẫn tâm hồn; “安静” thiên về không có tiếng ồn.',
          'Hai từ trái nghĩa nhau hoàn toàn.',
          '“宁静” luôn mang nghĩa tiêu cực.',
        ],
        answerIndex: 1,
        explanation: '“安静” thường dùng nhắc giữ trật tự; “宁静” thiên về văn viết, gợi cảm giác bình yên sâu sắc.',
      },
    ],
  },

  // ==================== BÀI 12 ====================
  {
    id: 'hsk5-u12',
    level: 5,
    unit: 12,
    chapter: 3,
    chapterTitle: 'Văn học, Nghệ thuật & Nhân sinh',
    title: 'Điện ảnh đương đại & Xã hội',
    titleZh: '好电影是一面反映时代的镜子',
    titlePinyin: 'Hǎo diànyǐng shì yí miàn fǎnyìng shídài de jìngzi',
    description:
      'Phân tích cách điện ảnh hiện đại khắc họa đời sống xã hội, gợi mở sự đồng cảm và phản ánh những băn khoăn của con người thời đại.',
    vocabulary: [
      {
        hanzi: '反映',
        pinyin: 'fǎnyìng',
        meaning: 'phản ánh',
        pos: 'Động từ',
        collocations: [
          { zh: '反映现实', pinyin: 'fǎnyìng xiànshí', vi: 'phản ánh hiện thực' },
          { zh: '反映问题', pinyin: 'fǎnyìng wèntí', vi: 'phản ánh vấn đề' },
        ],
        exampleZh: '优秀的现实题材电影往往能够真实地反映普通人的生活困境。',
        examplePinyin: 'Yōuxiù de xiànshí tícái diànyǐng wǎngwǎng nénggòu zhēnshí de fǎnyìng pǔtōng rén de shēnghuó kùnjìng.',
        exampleVi: 'Những bộ phim đề tài hiện thực xuất sắc thường phản ánh chân thực khó khăn trong đời sống người bình thường.',
      },
      {
        hanzi: '叙事',
        pinyin: 'xùshì',
        meaning: 'cách kể chuyện, lối dẫn truyện',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '叙事节奏', pinyin: 'xùshì jiézòu', vi: 'nhịp kể chuyện' },
          { zh: '叙事手法', pinyin: 'xùshì shǒufǎ', vi: 'thủ pháp kể chuyện' },
        ],
        exampleZh: '导演采用了倒叙的叙事手法，让整个故事显得更有悬念。',
        examplePinyin: 'Dǎoyǎn cǎiyòng le dàoxù de xùshì shǒufǎ, ràng zhěnggè gùshi xiǎnde gèng yǒu xuánniàn.',
        exampleVi: 'Đạo diễn sử dụng lối kể chuyện đảo ngược thời gian, khiến cả câu chuyện thêm phần kịch tính.',
      },
      {
        hanzi: '共鸣',
        pinyin: 'gòngmíng',
        meaning: 'sự đồng cảm, cộng hưởng cảm xúc',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '引起共鸣', pinyin: 'yǐnqǐ gòngmíng', vi: 'khơi gợi sự đồng cảm' },
          { zh: '产生共鸣', pinyin: 'chǎnshēng gòngmíng', vi: 'tạo ra sự cộng hưởng' },
        ],
        exampleZh: '影片里关于家庭关系的对话太真实了，引起了不少观众的共鸣。',
        examplePinyin: 'Yǐngpiàn lǐ guānyú jiātíng guānxì de duìhuà tài zhēnshí le, yǐnqǐ le bùshǎo guānzhòng de gòngmíng.',
        exampleVi: 'Những lời thoại về quan hệ gia đình trong phim quá chân thực, khơi gợi sự đồng cảm của nhiều khán giả.',
      },
      {
        hanzi: '塑造',
        pinyin: 'sùzào',
        meaning: 'khắc họa, xây dựng (nhân vật, hình tượng)',
        pos: 'Động từ',
        collocations: [
          { zh: '塑造角色', pinyin: 'sùzào juésè', vi: 'xây dựng nhân vật' },
          { zh: '成功塑造', pinyin: 'chénggōng sùzào', vi: 'khắc họa thành công' },
        ],
        exampleZh: '编剧只用了几个生活细节，就成功塑造了一位坚强的母亲形象。',
        examplePinyin: 'Biānjù zhǐ yòng le jǐ gè shēnghuó xìjié, jiù chénggōng sùzào le yí wèi jiānqiáng de mǔqīn xíngxiàng.',
        exampleVi: 'Biên kịch chỉ dùng vài chi tiết đời thường đã khắc họa thành công hình ảnh một người mẹ kiên cường.',
      },
      {
        hanzi: '情节',
        pinyin: 'qíngjié',
        meaning: 'tình tiết, diễn biến truyện',
        pos: 'Danh từ',
        collocations: [
          { zh: '故事情节', pinyin: 'gùshi qíngjié', vi: 'tình tiết câu chuyện' },
          { zh: '情节紧凑', pinyin: 'qíngjié jǐncòu', vi: 'tình tiết chặt chẽ' },
        ],
        exampleZh: '这部影片的情节虽然不复杂，但每一幕都藏着值得思考的细节。',
        examplePinyin: 'Zhè bù yǐngpiàn de qíngjié suīrán bù fùzá, dàn měi yí mù dōu cángzhe zhídé sīkǎo de xìjié.',
        exampleVi: 'Tình tiết bộ phim này tuy không phức tạp nhưng mỗi cảnh đều ẩn chứa chi tiết đáng suy ngẫm.',
      },
      {
        hanzi: '镜头',
        pinyin: 'jìngtóu',
        meaning: 'cảnh quay, góc máy, ống kính',
        pos: 'Danh từ',
        collocations: [
          { zh: '特写镜头', pinyin: 'tèxiě jìngtóu', vi: 'cảnh quay cận' },
          { zh: '切换镜头', pinyin: 'qiēhuàn jìngtóu', vi: 'chuyển góc quay' },
        ],
        exampleZh: '结尾那个长达两分钟的镜头没有一句台词，却让影院里一片安静。',
        examplePinyin: 'Jiéwěi nàge chángdá liǎng fēnzhōng de jìngtóu méiyǒu yí jù táicí, què ràng yǐngyuàn lǐ yípiàn ānjìng.',
        exampleVi: 'Cảnh quay dài hai phút ở đoạn kết không có một câu thoại nào nhưng lại khiến cả rạp im lặng.',
      },
      {
        hanzi: '演绎',
        pinyin: 'yǎnyì',
        meaning: 'diễn xuất, thể hiện (vai diễn, tác phẩm)',
        pos: 'Động từ',
        collocations: [
          { zh: '精彩演绎', pinyin: 'jīngcǎi yǎnyì', vi: 'thể hiện xuất sắc' },
          { zh: '演绎故事', pinyin: 'yǎnyì gùshi', vi: 'tái hiện câu chuyện' },
        ],
        exampleZh: '演员用克制而自然的表情，把角色的无奈演绎得十分到位。',
        examplePinyin: 'Yǎnyuán yòng kèzhì ér zìrán de biǎoqíng, bǎ juésè de wúnài yǎnyì de shífēn dàowèi.',
        exampleVi: 'Diễn viên dùng biểu cảm tiết chế và tự nhiên, thể hiện sự bất lực của nhân vật rất trọn vẹn.',
      },
      {
        hanzi: '深刻',
        pinyin: 'shēnkè',
        meaning: 'sâu sắc',
        pos: 'Tính từ',
        collocations: [
          { zh: '印象深刻', pinyin: 'yìnxiàng shēnkè', vi: 'ấn tượng sâu sắc' },
          { zh: '深刻主题', pinyin: 'shēnkè zhǔtí', vi: 'chủ đề sâu sắc' },
        ],
        exampleZh: '好的喜剧不仅让人笑，还能在笑声之后留下深刻的思考。',
        examplePinyin: 'Hǎo de xǐjù bùjǐn ràng rén xiào, hái néng zài xiàoshēng zhīhòu liúxià shēnkè de sīkǎo.',
        exampleVi: 'Phim hài hay không chỉ khiến người xem cười mà còn để lại suy ngẫm sâu sắc sau tiếng cười.',
      },
      {
        hanzi: '题材',
        pinyin: 'tícái',
        meaning: 'đề tài',
        pos: 'Danh từ',
        collocations: [
          { zh: '现实题材', pinyin: 'xiànshí tícái', vi: 'đề tài hiện thực' },
          { zh: '热门题材', pinyin: 'rèmén tícái', vi: 'đề tài ăn khách' },
        ],
        exampleZh: '近几年，关注职场压力和代际沟通的电影题材越来越受欢迎。',
        examplePinyin: 'Jìn jǐ nián, guānzhù zhíchǎng yālì hé dàijì gōutōng de diànyǐng tícái yuèláiyuè shòu huānyíng.',
        exampleVi: 'Vài năm gần đây, các đề tài điện ảnh xoay quanh áp lực công sở và giao tiếp giữa các thế hệ ngày càng được ưa chuộng.',
      },
      {
        hanzi: '荒诞',
        pinyin: 'huāngdàn',
        meaning: 'phi lý, kỳ quặc, hoang đường',
        pos: 'Tính từ',
        collocations: [
          { zh: '荒诞不经', pinyin: 'huāngdàn-bùjīng', vi: 'phi lý quá mức' },
          { zh: '荒诞手法', pinyin: 'huāngdàn shǒufǎ', vi: 'thủ pháp phi lý' },
        ],
        exampleZh: '这部电影用略带荒诞的剧情，揭露了盲目攀比带来的荒唐结果。',
        examplePinyin: 'Zhè bù diànyǐng yòng lüèdài huāngdàn de jùqíng, jiēlù le mángmù pānbǐ dàilái de huāngtáng jiéguǒ.',
        exampleVi: 'Bộ phim dùng cốt truyện hơi phi lý để phơi bày hệ quả nực cười của việc so sánh hơn thua mù quáng.',
      },
      {
        hanzi: '讽刺',
        pinyin: 'fěngcì',
        meaning: 'châm biếm, mỉa mai',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '幽默讽刺', pinyin: 'yōumò fěngcì', vi: 'châm biếm hóm hỉnh' },
          { zh: '充满讽刺', pinyin: 'chōngmǎn fěngcì', vi: 'đầy tính mỉa mai' },
        ],
        exampleZh: '编剧巧妙地运用讽刺语气，批评了形式主义的工作文化。',
        examplePinyin: 'Biānjù qiǎomiào de yùnyòng fěngcì yǔqì, pīpíng le xíngshì zhǔyì de gōngzuò wénhuà.',
        exampleVi: 'Biên kịch khéo léo dùng giọng điệu châm biếm để phê phán văn hóa làm việc hình thức.',
      },
      {
        hanzi: '触动',
        pinyin: 'chùdòng',
        meaning: 'chạm đến, làm lay động cảm xúc',
        pos: 'Động từ',
        collocations: [
          { zh: '深受触动', pinyin: 'shēnshòu chùdòng', vi: 'bị lay động sâu sắc' },
          { zh: '触动人心', pinyin: 'chùdòng rénxīn', vi: 'chạm đến lòng người' },
        ],
        exampleZh: '真正能触动人心的作品，往往来自对生活的真诚观察。',
        examplePinyin: 'Zhēnzhèng néng chùdòng rénxīn de zuòpǐn, wǎngwǎng láizì duì shēnghuó de zhēnchéng guānchá.',
        exampleVi: 'Những tác phẩm thật sự chạm đến lòng người thường bắt nguồn từ sự quan sát chân thành về cuộc sống.',
      },
    ],
    grammar: [
      {
        pattern: '之所以……，是因为……',
        title: 'Nêu kết quả trước, giải thích nguyên nhân sau một cách nhấn mạnh',
        explanation:
          '“之所以” đứng ở vế đầu để dẫn ra kết quả đã biết, “是因为” đứng ở vế sau để giải thích lý do cốt lõi.',
        examples: [
          {
            zh: '这部电影之所以打动了很多人，是因为它拍出了普通人的坚持。',
            pinyin: 'Zhè bù diànyǐng zhī suǒyǐ dǎdòng le hěn duō rén, shì yīnwèi tā pāichū le pǔtōng rén de jiānchí.',
            vi: 'Bộ phim này sở dĩ làm rung động nhiều người là vì nó quay được sự bền bỉ của người bình thường.',
          },
          {
            zh: '观众之所以愿意反复观看，是因为每次都有新的理解。',
            pinyin: 'Guānzhòng zhī suǒyǐ yuànyì fǎnfù guānkàn, shì yīnwèi měi cì dōu yǒu xīn de lǐjiě.',
            vi: 'Khán giả sở dĩ sẵn lòng xem đi xem lại là vì mỗi lần đều có cách hiểu mới.',
          },
        ],
        commonMistake:
          'Không đặt chủ ngữ sai chỗ khi có “之所以”; nếu chủ ngữ giống nhau, đặt trước “之所以”: “他之所以沉默，是因为……”.',
      },
      {
        pattern: '无非是……',
        title: 'Tóm lược bản chất sự việc (chỉ là, chẳng qua là)',
        explanation:
          'Dùng để rút gọn một hiện tượng phức tạp về bản chất đơn giản, không có gì ngoài điều được nêu phía sau.',
        examples: [
          {
            zh: '艺术创作的核心，无非是真诚地记录人与时代的关系。',
            pinyin: 'Yìshù chuàngzuò de héxīn, wúfēi shì zhēnchéng de jìlù rén yǔ shídài de guānxì.',
            vi: 'Cốt lõi của sáng tạo nghệ thuật chẳng qua là ghi lại chân thành mối quan hệ giữa con người và thời đại.',
          },
          {
            zh: '他反复修改剧本，无非是想让情节显得更合理。',
            pinyin: 'Tā fǎnfù xiūgǎi jùběn, wúfēi shì xiǎng ràng qíngjié xiǎnde gèng hélǐ.',
            vi: 'Anh ấy sửa đi sửa lại kịch bản chẳng qua chỉ muốn tình tiết trông hợp lý hơn.',
          },
        ],
        commonMistake:
          '“无非” thường đi kèm “是” hoặc “为了”, tránh dùng nó như tính từ độc lập.',
      },
      {
        pattern: '借……来……',
        title: 'Mượn hình thức/phương tiện A để biểu đạt mục đích B',
        explanation:
          'Thường dùng trong bình luận văn học, điện ảnh khi nói tác giả sử dụng một câu chuyện hay ẩn dụ để truyền tải thông điệp.',
        examples: [
          {
            zh: '导演借一个小家庭的变迁，来展现整座城市的成长。',
            pinyin: 'Dǎoyǎn jiè yígè xiǎo jiātíng de biànqiān, lái zhǎnxiàn zhěng zuò chéngshì de chéngzhǎng.',
            vi: 'Đạo diễn mượn sự đổi thay của một gia đình nhỏ để thể hiện bước trưởng thành của cả thành phố.',
          },
          {
            zh: '影片借荒诞的梦境来讽刺现实中的焦虑。',
            pinyin: 'Yǐngpiàn jiè huāngdàn de mèngjìng lái fěngcì xiànshí zhōng de jiāolǜ.',
            vi: 'Bộ phim mượn giấc mơ phi lý để châm biếm nỗi lo âu trong đời thực.',
          },
        ],
        commonMistake:
          'Không nhầm “借” ở đây với nghĩa mượn tiền; có thể lược “来” trong câu ngắn nhưng giữ “来” giúp mạch câu rõ mục đích hơn.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Vừa bước ra khỏi rạp chiếu phim',
        speaker: '林涛',
        zh: '刚才那部片子真不错，虽然题材很普通，但镜头语言特别克制，看得我很受触动。',
        pinyin: 'Gāngcái nà bù piānzi zhēn búcuò, suīrán tícái hěn pǔtōng, dàn jìngtóu yǔyán tèbié kèzhì, kànde wǒ hěn shòu chùdòng.',
        vi: 'Bộ phim vừa rồi hay thật đấy, dù đề tài rất bình thường nhưng ngôn ngữ góc quay cực kỳ tiết chế, xem xong mình thấy rất xúc động.',
      },
      {
        scene: 'Tình huống 1 · Vừa bước ra khỏi rạp chiếu phim',
        speaker: '苏晴',
        zh: '对！它之所以能引起这么强烈的共鸣，是因为主角的困惑我们几乎都经历过。',
        pinyin: 'Duì! Tā zhī suǒyǐ néng yǐnqǐ zhème qiángliè de gòngmíng, shì yīnwèi zhǔjué de kùnhuò wǒmen jīhū dōu jīnglì guo.',
        vi: 'Đúng vậy! Phim sở dĩ tạo được sự đồng cảm mạnh như thế là vì những băn khoăn của nhân vật chính hầu như chúng ta đều từng trải qua.',
      },
      {
        scene: 'Tình huống 1 · Vừa bước ra khỏi rạp chiếu phim',
        speaker: '林涛',
        zh: '而且编剧塑造人物的本事真强，只靠几句吃饭时的闲聊就交代清楚了父子矛盾。',
        pinyin: 'Érqiě biānjù sùzào rénwù de běnshì zhēn qiáng, zhǐ kào jǐ jù chīfàn shí de xiánliáo jiù jiāodài qīngchu le fùzǐ máodùn.',
        vi: 'Hơn nữa biên kịch xây dựng nhân vật giỏi thật, chỉ qua vài câu nói chuyện phiếm lúc ăn cơm đã làm rõ mâu thuẫn hai bố con.',
      },
      {
        scene: 'Tình huống 2 · Thảo luận về cách phim dùng yếu tố hài',
        speaker: '苏晴',
        zh: '我最喜欢中间那段荒诞的梦境，表面上很搞笑，其实是在借梦境来讽刺职场里的形式主义。',
        pinyin: 'Wǒ zuì xǐhuan zhōngjiān nà duàn huāngdàn de mèngjìng, biǎomiàn shàng hěn gǎoxiào, qíshí shì zài jiè mèngjìng lái fěngcì zhíchǎng lǐ de xíngshì zhǔyì.',
        vi: 'Mình thích nhất đoạn giấc mơ phi lý ở giữa, bề ngoài rất buồn cười nhưng thật ra là mượn giấc mơ để châm biếm chủ nghĩa hình thức nơi công sở.',
      },
      {
        scene: 'Tình huống 2 · Thảo luận về cách phim dùng yếu tố hài',
        speaker: '林涛',
        zh: '演员也演绎得很自然，没有刻意煽情，所以叙事节奏一直很舒服。',
        pinyin: 'Yǎnyuán yě yǎnyì de hěn zìrán, méiyǒu kèyì shānqíng, suǒyǐ xùshì jiézòu yìzhí hěn shūfu.',
        vi: 'Diễn viên thể hiện cũng rất tự nhiên, không cố tình lấy nước mắt nên nhịp kể chuyện lúc nào cũng dễ chịu.',
      },
      {
        scene: 'Tình huống 2 · Thảo luận về cách phim dùng yếu tố hài',
        speaker: '苏晴',
        zh: '是啊，好电影无非是把时代的一面镜子放在我们面前，让我们笑过之后还能留下一点深刻的思考。',
        pinyin: 'Shì a, hǎo diànyǐng wúfēi shì bǎ shídài de yí miàn jìngzi fàngzài wǒmen miànqián, ràng wǒmen xiàoguo zhīhòu hái néng liúxià yìdiǎn shēnkè de sīkǎo.',
        vi: 'Đúng rồi, phim hay chẳng qua là đặt tấm gương thời đại trước mắt ta, để sau khi cười xong vẫn còn đọng lại chút suy ngẫm sâu sắc.',
      },
    ],
    readingPassage: {
      title: '银幕里的时代倒影',
      zh: '不少人走进影院，最初只是为了短暂逃离现实，但真正留存在记忆里的，往往是那些敢于直面生活的作品。好电影之所以拥有长久的生命力，是因为它像一面镜子，精准地反映着时代的焦虑与希望。无论是克制细腻的日常叙事，还是带有一点荒诞与讽刺色彩的剧情，优秀创作者无非是借一个个鲜活的镜头，来塑造让人信服的人物。当银幕上的情节与我们的真实经历相遇，演员真诚的演绎便能轻易触动内心，激起跨越年龄与职业的共鸣。走出影院之后，它甚至会让我们重新审视自己的选择与处境，在别人的故事里看见更完整的自我。这或许正是电影艺术最迷人的力量。',
      pinyin:
        'Bùshǎo rén zǒujìn yǐngyuàn, zuìchū zhǐshì wèile duǎnzàn táolí xiànshí, dàn zhēnzhèng liúcún zài jìyì lǐ de, wǎngwǎng shì nàxiē gǎnyú zhímiàn shēnghuó de zuòpǐn. Hǎo diànyǐng zhī suǒyǐ yōngyǒu chángjiǔ de shēngmìnglì, shì yīnwèi tā xiàng yí miàn jìngzi, jīngzhǔn de fǎnyìng zhe shídài de jiāolǜ yǔ xīwàng. Wúlùn shì kèzhì xìnì de rìcháng xùshì, háishi dàiyǒu yìdiǎn huāngdàn yǔ fěngcì sècǎi de jùqíng, yōuxiù chuàngzuòzhě wúfēi shì jiè yígè gè xiānhuó de jìngtóu, lái sùzào ràng rén xìnfú de rénwù. Dāng yínmù shàng de qíngjié yǔ wǒmen de zhēnshí jīnglì xiāngyù, yǎnyuán zhēnchéng de yǎnyì biàn néng qīngyì chùdòng nèixīn, jīqǐ kuàyuè niánlíng yǔ zhíyè de gòngmíng. Zǒuchū yǐngyuàn zhīhòu, tā shènzhì huì ràng wǒmen chóngxīn shěnshì zìjǐ de xuǎnzé yǔ chǔjìng, zài biérén de gùshi lǐ kànjiàn gèng wánzhěng de zìwǒ. Zhè huòxǔ zhèngshì diànyǐng yìshù zuì mírén de lìliàng.',
      vi: 'Không ít người bước vào rạp chiếu ban đầu chỉ để tạm rời khỏi thực tại, nhưng thứ thật sự đọng lại trong ký ức thường là những tác phẩm dám đối diện thẳng thắn với cuộc sống. Phim hay sở dĩ có sức sống lâu bền là vì nó giống như một tấm gương, phản ánh chính xác cả nỗi lo âu lẫn niềm hy vọng của thời đại. Dù là lối kể chuyện đời thường tiết chế, tinh tế hay cốt truyện mang chút sắc thái phi lý và châm biếm, những nhà sáng tạo xuất sắc chẳng qua cũng chỉ mượn từng góc quay sống động để khắc họa những nhân vật đầy sức thuyết phục. Khi tình tiết trên màn ảnh gặp gỡ trải nghiệm thực tế của chúng ta, diễn xuất chân thành của diễn viên dễ dàng chạm đến nội tâm, khơi dậy sự đồng cảm vượt qua tuổi tác và nghề nghiệp. Bước ra khỏi rạp, bộ phim thậm chí khiến ta nhìn nhận lại lựa chọn và hoàn cảnh của mình, thấy một bản thân trọn vẹn hơn qua câu chuyện người khác. Có lẽ đó chính là sức hút mê hoặc nhất của nghệ thuật điện ảnh.',
      questions: [
        {
          question: 'Theo đoạn văn, những bộ phim nào thường đọng lại lâu trong ký ức khán giả?',
          options: [
            'Những bộ phim có kỹ xảo đắt tiền nhất.',
            'Những bộ phim dám đối diện thẳng với đời sống thực tế.',
            'Những bộ phim chỉ toàn tình tiết vui nhộn, không có mâu thuẫn.',
            'Những bộ phim hoàn toàn tách rời khỏi bối cảnh thời đại.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn nêu rõ: “真正留存在记忆里的，往往是那些敢于直面生活的作品”.',
        },
        {
          question: 'Vai trò của diễn xuất chân thành theo tác giả là gì?',
          options: [
            'Giúp cắt giảm thời lượng quay của đạo diễn.',
            'Thay thế hoàn toàn vai trò của kịch bản.',
            'Chạm tới nội tâm và khơi dậy sự đồng cảm vượt qua tuổi tác, nghề nghiệp.',
            'Làm câu chuyện trở nên khó hiểu và bí ẩn hơn.',
          ],
          answerIndex: 2,
          explanation: 'Cuối bài viết nhấn mạnh: “演员真诚的演绎便能轻易触动内心，激起跨越年龄与职业的共鸣”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['反映', '反应'],
        pinyins: ['fǎnyìng', 'fǎnyìng'],
        difference:
          'Dù phát âm giống hệt nhau, “反映” là phản chiếu hình ảnh hoặc phản ánh thực trạng/báo cáo ý kiến; “反应” là sự phản hồi sinh lý, hóa học hoặc tâm lý trước một tác động.',
        examples: [
          {
            zh: '这部纪录片真实地反映了偏远山区的教育变化。',
            pinyin: 'Zhè bù jìlùpiàn zhēnshí de fǎnyìng le piānyuǎn shānqū de jiàoyù biànhuà.',
            vi: 'Bộ phim tài liệu này phản ánh chân thực sự thay đổi giáo dục ở vùng núi hẻo lánh.',
          },
          {
            zh: '听到这个好消息，大家的第一反应都是高兴地欢呼。',
            pinyin: 'Tīngdào zhège hǎo xiāoxi, dàjiā de dì-yī fǎnyìng dōu shì gāoxìng de huānhū.',
            vi: 'Nghe tin vui này, phản ứng đầu tiên của mọi người đều là reo lên mừng rỡ.',
          },
        ],
      },
      {
        words: ['深刻', '深入'],
        pinyins: ['shēnkè', 'shēnrù'],
        difference:
          '“深刻” là tính từ miêu tả mức độ sâu sắc của cảm nhận, tư tưởng, ấn tượng; “深入” vừa là tính từ vừa là động từ chỉ việc đi sâu vào bên trong vấn đề hoặc thực tế.',
        examples: [
          {
            zh: '导演的这段采访给我留下了非常深刻的印象。',
            pinyin: 'Dǎoyǎn de zhè duàn cǎifǎng gěi wǒ liúxià le fēicháng shēnkè de yìnxiàng.',
            vi: 'Buổi phỏng vấn này của đạo diễn để lại cho tôi ấn tượng vô cùng sâu sắc.',
          },
          {
            zh: '为了写好剧本，他深入社区采访了三十多位老人。',
            pinyin: 'Wèile xiěhǎo jùběn, tā shēnrù shèqū cǎifǎng le sānshí duō wèi lǎorén.',
            vi: 'Để viết tốt kịch bản, anh ấy đi sâu vào khu dân cư phỏng vấn hơn ba mươi cụ già.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Thảo luận phim ảnh trên cộng đồng mọt phim Trung Quốc',
      titleZh: '豆瓣影评与当代观影习惯',
      content:
        'Người xem trẻ ở Trung Quốc thường tra điểm và đọc bình luận trên Douban (豆瓣) trước hoặc sau khi xem phim. Các bài đánh giá không chỉ khen chê kỹ thuật quay mà còn phân tích rất kỹ xem tác phẩm có “接地气” (gần gũi đời sống) và “不悬浮” (không xa rời thực tế) hay không.',
      tips: [
        'Cụm “接地气” là lời khen cao khi nói phim phản ánh đúng đời sống và lời ăn tiếng nói thường ngày.',
        'Nếu một phim bị chê “剧情悬浮”, nghĩa là bối cảnh quá giả tạo, nhân vật không giống người thật.',
        'Khi muốn tránh tiết lộ nội dung phim, người ta luôn ghi chú “无剧透” (không tiết lộ tình tiết) hoặc “剧透预警” (cảnh báo lộ nội dung).',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ đúng điền vào chỗ trống: 这篇报道客观地___了年轻人在大城市租房的真实压力。',
        options: ['反应', '反映', '演绎', '触动'],
        answerIndex: 1,
        explanation: '“反映现实/压力” nghĩa là phản ánh thực trạng, vấn đề; “反应” là phản ứng trước kích thích.',
      },
      {
        question: 'Cụm từ nào đúng và tự nhiên nhất để nói “khơi gợi sự đồng cảm của khán giả”?',
        options: ['塑造共鸣', '引起共鸣', '讽刺共鸣', '反映共鸣'],
        answerIndex: 1,
        explanation: '“引起共鸣” hoặc “产生共鸣” là kết hợp từ cố định chuẩn xác nhất.',
      },
      {
        question: 'Câu nào dùng đúng cấu trúc “之所以……，是因为……”?',
        options: [
          '之所以他没看懂，因为情节太快。',
          '他之所以喜欢这部电影，是因为叙事很真实。',
          '他因为喜欢这部电影，之所以看了两遍。',
          '这部电影之所以很好，原因是是因为演员好。',
        ],
        answerIndex: 1,
        explanation: 'Cấu trúc chuẩn: Chủ ngữ + 之所以 + kết quả, 是因为 + nguyên nhân.',
      },
      {
        question: '“荒诞” trong ngữ cảnh nghệ thuật điện ảnh có nghĩa là gì?',
        options: [
          'Chậm chạp, nhàm chán.',
          'Phi lý, kỳ quặc (thường dùng để tạo hiệu ứng châm biếm).',
          'Ấm áp, gần gũi gia đình.',
          'Hoành tráng, tốn kém.',
        ],
        answerIndex: 1,
        explanation: '“荒诞” diễn tả điều phi lý, khác thường để nhấn mạnh tính mỉa mai hoặc sâu sắc.',
      },
      {
        question: 'Theo bài đọc, điều gì kết nối tình tiết trên màn ảnh với trải nghiệm của khán giả?',
        options: [
          'Giá vé chiếu phim ưu đãi.',
          'Diễn xuất chân thành của diễn viên.',
          'Thời lượng phim càng dài càng tốt.',
          'Hiệu ứng âm thanh cực lớn.',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc chỉ rõ: “演员真诚的演绎便能轻易触动内心，激起跨越年龄与职业的共鸣”.',
      },
    ],
  },

  // ==================== BÀI 13 ====================
  {
    id: 'hsk5-u13',
    level: 5,
    unit: 13,
    chapter: 3,
    chapterTitle: 'Văn học, Nghệ thuật & Nhân sinh',
    title: 'Tâm lý đám đông & Hiệu ứng mạng',
    titleZh: '警惕社交媒体上的情绪传染',
    titlePinyin: 'Jǐngtì shèjiāo méitǐ shàng de qíngxù chuánrǎn',
    description:
      'Nhận diện cơ chế lan truyền cảm xúc trên mạng xã hội, phòng tránh thao túng dư luận và giữ cái đầu lạnh khi tiếp nhận tin tức nóng.',
    vocabulary: [
      {
        hanzi: '警惕',
        pinyin: 'jǐngtì',
        meaning: 'cảnh giác, đề phòng',
        pos: 'Động từ',
        collocations: [
          { zh: '保持警惕', pinyin: 'bǎochí jǐngtì', vi: 'giữ cảnh giác' },
          { zh: '提高警惕', pinyin: 'tígāo jǐngtì', vi: 'nâng cao cảnh giác' },
        ],
        exampleZh: '面对网络上突然刷屏的争议视频，我们应该保持警惕。',
        examplePinyin: 'Miànduì wǎngluò shàng tūrán shuāpíng de zhēngyì shìpín, wǒmen yīnggāi bǎochí jǐngtì.',
        exampleVi: 'Trước những video gây tranh cãi bất ngờ phủ sóng trên mạng, chúng ta nên giữ cảnh giác.',
      },
      {
        hanzi: '传染',
        pinyin: 'chuánrǎn',
        meaning: 'lây lan, lây nhiễm',
        pos: 'Động từ',
        collocations: [
          { zh: '情绪传染', pinyin: 'qíngxù chuánrǎn', vi: 'lây lan cảm xúc' },
          { zh: '互相传染', pinyin: 'hùxiāng chuánrǎn', vi: 'lây nhau' },
        ],
        exampleZh: '愤怒和焦虑比快乐更容易在群体之间快速传染。',
        examplePinyin: 'Fènnù hé jiāolǜ bǐ kuàilè gèng róngyì zài qúntǐ zhījiān kuàisù chuánrǎn.',
        exampleVi: 'Sự tức giận và lo âu dễ lây lan nhanh trong đám đông hơn là niềm vui.',
      },
      {
        hanzi: '发酵',
        pinyin: 'fājiào',
        meaning: 'lên men; lan rộng và nóng lên (dư luận)',
        pos: 'Động từ',
        collocations: [
          { zh: '持续发酵', pinyin: 'chíxù fājiào', vi: 'tiếp tục nóng lên' },
          { zh: '事件发酵', pinyin: 'shìjiàn fājiào', vi: 'vụ việc bùng lên dư luận' },
        ],
        exampleZh: '一段断章取义的剪辑在网上传开后，短短半天就持续发酵。',
        examplePinyin: 'Yí duàn duànzhāng-qǔyì de jiǎnjí zài wǎngshàng chuánkāi hòu, duǎnduǎn bàntiān jiù chíxù fājiào.',
        exampleVi: 'Một đoạn cắt ghép sai ngữ cảnh sau khi lan trên mạng chỉ nửa ngày đã bùng lên dữ dội.',
      },
      {
        hanzi: '舆论',
        pinyin: 'yúlùn',
        meaning: 'dư luận',
        pos: 'Danh từ',
        collocations: [
          { zh: '舆论压力', pinyin: 'yúlùn yālì', vi: 'áp lực dư luận' },
          { zh: '引导舆论', pinyin: 'yǐndǎo yúlùn', vi: 'định hướng dư luận' },
        ],
        exampleZh: '在真相调查清楚之前，盲目的舆论压力往往会伤害无辜的人。',
        examplePinyin: 'Zài zhēnxiàng diàochá qīngchu zhīqián, mángmù de yúlùn yālì wǎngwǎng huì shānghài wúgū de rén.',
        exampleVi: 'Trước khi sự thật được làm rõ, áp lực dư luận mù quáng thường làm tổn thương người vô tội.',
      },
      {
        hanzi: '附和',
        pinyin: 'fùhè',
        meaning: 'hùa theo, tán đồng thiếu suy nghĩ',
        pos: 'Động từ',
        collocations: [
          { zh: '盲目附和', pinyin: 'mángmù fùhè', vi: 'mù quáng hùa theo' },
          { zh: '随声附和', pinyin: 'suíshēng-fùhè', vi: 'nói hùa theo người khác' },
        ],
        exampleZh: '评论区里气氛越激烈，越有人不加思考地跟着附和。',
        examplePinyin: 'Pínglùnqū lǐ qìfēn yuè jīliè, yuè yǒu rén bù jiā sīkǎo de gēnzhe fùhè.',
        exampleVi: 'Không khí phần bình luận càng gay gắt thì càng có người không suy nghĩ đã hùa theo.',
      },
      {
        hanzi: '操纵',
        pinyin: 'cāozòng',
        meaning: 'thao túng, điều khiển',
        pos: 'Động từ',
        collocations: [
          { zh: '操纵情绪', pinyin: 'cāozòng qíngxù', vi: 'thao túng cảm xúc' },
          { zh: '暗中操纵', pinyin: 'ànzhōng cāozòng', vi: 'ngấm ngầm thao túng' },
        ],
        exampleZh: '有些账号故意制造冲突，就是为了操纵网友情绪、博取流量。',
        examplePinyin: 'Yǒuxiē zhànghào gùyì zhìzào chōngtū, jiùshì wèile cāozòng wǎngyǒu qíngxù, bóqǔ liúliàng.',
        exampleVi: 'Một số tài khoản cố tình tạo xung đột chỉ để thao túng cảm xúc cư dân mạng và câu lượt xem.',
      },
      {
        hanzi: '放大',
        pinyin: 'fàngdà',
        meaning: 'phóng đại, khuếch đại',
        pos: 'Động từ',
        collocations: [
          { zh: '放大矛盾', pinyin: 'fàngdà máodùn', vi: 'khuếch đại mâu thuẫn' },
          { zh: '无限放大', pinyin: 'wúxiàn fàngdà', vi: 'phóng đại quá mức' },
        ],
        exampleZh: '推荐算法常常把原本很小的争执无限放大成全民吵架。',
        examplePinyin: 'Tuījiàn suànfǎ chángcháng bǎ yuánběn hěn xiǎo de zhēngzhí wúxiàn fàngdà chéng quánmín chǎojià.',
        exampleVi: 'Thuật toán đề xuất thường phóng đại những tranh cãi rất nhỏ thành cuộc cãi vã toàn mạng.',
      },
      {
        hanzi: '极化',
        pinyin: 'jíhuà',
        meaning: 'phân cực, đẩy về hai thái cực',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '观点极化', pinyin: 'guāndiǎn jíhuà', vi: 'quan điểm bị phân cực' },
          { zh: '两极化', pinyin: 'liǎngjíhuà', vi: 'phân hóa hai cực' },
        ],
        exampleZh: '长期只看相似的观点，容易让人陷入立场极化的状态。',
        examplePinyin: 'Chángqī zhǐ kàn xiāngsì de guāndiǎn, róngyì ràng rén xiànrù lìchǎng jíhuà de zhuàngtài.',
        exampleVi: 'Lâu dài chỉ xem các quan điểm tương đồng dễ khiến con người rơi vào trạng thái phân cực lập trường.',
      },
      {
        hanzi: '冷静',
        pinyin: 'lěngjìng',
        meaning: 'bình tĩnh, tỉnh táo',
        pos: 'Tính từ',
        collocations: [
          { zh: '保持冷静', pinyin: 'bǎochí lěngjìng', vi: 'giữ bình tĩnh' },
          { zh: '冷静分析', pinyin: 'lěngjìng fēnxī', vi: 'phân tích tỉnh táo' },
        ],
        exampleZh: '越是遇到让人气愤的热点，越要冷静下来等待完整信息。',
        examplePinyin: 'Yuè shì yùdào ràng rén qìfèn de rèdiǎn, yuè yào lěngjìng xiàlái děngdài wánzhěng xìnxī.',
        exampleVi: 'Càng gặp tin nóng khiến người ta tức giận thì càng phải bình tĩnh chờ thông tin đầy đủ.',
      },
      {
        hanzi: '围观',
        pinyin: 'wéiguān',
        meaning: 'vây xem, đứng ngoài hóng chuyện',
        pos: 'Động từ',
        collocations: [
          { zh: '群体围观', pinyin: 'qúntǐ wéiguān', vi: 'đám đông vây xem' },
          { zh: '冷静围观', pinyin: 'lěngjìng wéiguān', vi: 'quan sát bình tĩnh' },
        ],
        exampleZh: '很多人只是出于好奇点进来围观，却无意中助推了谣言传播。',
        examplePinyin: 'Hěn duō rén zhǐshì chūyú hàoqí diǎn jìnlái wéiguān, què wúyì zhōng zhùtuī le yáoyán chuánbō.',
        exampleVi: 'Nhiều người chỉ tò mò bấm vào xem náo nhiệt nhưng vô tình tiếp tay cho tin đồn lan rộng.',
      },
      {
        hanzi: '渲染',
        pinyin: 'xuànrǎn',
        meaning: 'thổi phồng, tô đậm sắc thái cảm xúc',
        pos: 'Động từ',
        collocations: [
          { zh: '刻意渲染', pinyin: 'kèyì xuànrǎn', vi: 'cố tình tô đậm/thổi phồng' },
          { zh: '渲染焦虑', pinyin: 'xuànrǎn jiāolǜ', vi: 'thổi phồng nỗi lo âu' },
        ],
        exampleZh: '部分标题刻意渲染对立情绪，只为吸引读者立刻点击。',
        examplePinyin: 'Bùfèn biāotí kèyì xuànrǎn duìlì qíngxù, zhǐ wèi xīyǐn dúzhě lìkè diǎnjī.',
        exampleVi: 'Một số tiêu đề cố tình thổi phồng tâm lý đối lập chỉ để kéo người đọc bấm vào ngay.',
      },
      {
        hanzi: '辨别',
        pinyin: 'biànbié',
        meaning: 'phân biệt rõ ràng',
        pos: 'Động từ',
        collocations: [
          { zh: '辨别真伪', pinyin: 'biànbié zhēnwěi', vi: 'phân biệt thật giả' },
          { zh: '辨别方向', pinyin: 'biànbié fāngxiàng', vi: 'xác định phương hướng' },
        ],
        exampleZh: '在信息过载的时代，学会辨别真伪是每个网民的基本能力。',
        examplePinyin: 'Zài xìnxī guòzài de shídài, xuéhuì biànbié zhēnwěi shì měi gè wǎngmín de jīběn nénglì.',
        exampleVi: 'Trong thời đại quá tải thông tin, học cách phân biệt thật giả là năng lực cơ bản của mỗi người dùng mạng.',
      },
    ],
    grammar: [
      {
        pattern: '一旦……，便……',
        title: 'Nhấn mạnh hệ quả xảy ra ngay khi điều kiện xuất hiện',
        explanation:
          '“一旦” giả định một tình huống xảy ra (thường là đột ngột hoặc không mong muốn), “便” nhấn mạnh kết quả kéo theo rất nhanh.',
        examples: [
          {
            zh: '谣言一旦开始发酵，便很难在短时间内彻底澄清。',
            pinyin: 'Yáoyán yídàn kāishǐ fājiào, biàn hěn nán zài duǎn shíjiān nèi chèdǐ chéngqīng.',
            vi: 'Tin đồn hễ bắt đầu bùng lên là rất khó làm sáng tỏ hoàn toàn trong thời gian ngắn.',
          },
          {
            zh: '人一旦被情绪操纵，便很容易失去理性判断。',
            pinyin: 'Rén yídàn bèi qíngxù cāozòng, biàn hěn róngyì shīqù lǐxìng pànduàn.',
            vi: 'Con người hễ bị cảm xúc thao túng là rất dễ mất đi phán đoán lý trí.',
          },
        ],
        commonMistake:
          '“便” mang sắc thái văn viết tương đương “就”; tránh dùng cả hai từ cùng lúc kiểu “便就”.',
      },
      {
        pattern: '殊不知……',
        title: 'Nêu một sự thật ngược lại điều nhiều người không hề hay biết',
        explanation:
          '“殊不知” đặt đầu vế sau để cảnh tỉnh hoặc bóc trần một hiểu lầm phổ biến (“nhưng nào đâu biết rằng...”).',
        examples: [
          {
            zh: '很多人以为转发只是表达态度，殊不知自己也在无意中放大了冲突。',
            pinyin: 'Hěn duō rén yǐwéi zhuǎnfā zhǐshì biǎodá tàidù, shū bùzhī zìjǐ yě zài wúyì zhōng fàngdà le chōngtū.',
            vi: 'Nhiều người tưởng chia sẻ lại chỉ là bày tỏ thái độ, nào đâu biết bản thân cũng vô tình khuếch đại xung đột.',
          },
          {
            zh: '他跟着评论区一起骂人，殊不知整件事后来发生了反转。',
            pinyin: 'Tā gēnzhe pínglùnqū yìqǐ màrén, shū bùzhī zhěng jiàn shì hòulái fāshēng le fǎnzhuǎn.',
            vi: 'Anh ta hùa theo phần bình luận mắng chửi, nào ngờ toàn bộ sự việc sau đó lại đảo chiều.',
          },
        ],
        commonMistake:
          '“殊不知” chỉ đứng ở vế sau sau một nhận định chủ quan hoặc hành động thiếu hiểu biết ở vế trước.',
      },
      {
        pattern: '越是……，越……',
        title: 'Nhấn mạnh mối quan hệ tỉ lệ thuận mạnh mẽ',
        explanation:
          'So với “越……越……”, thêm “是” ở vế đầu giúp giọng văn trang trọng và nhấn mạnh hơn vào mức độ hoàn cảnh.',
        examples: [
          {
            zh: '越是情绪激烈的争论，越需要冷静核实事实。',
            pinyin: 'Yuè shì qíngxù jīliè de zhēnglùn, yuè xūyào lěngjìng héshí shìshí.',
            vi: 'Cuộc tranh luận càng gay gắt cảm xúc thì càng cần bình tĩnh kiểm chứng sự thật.',
          },
          {
            zh: '越是看起来非黑即白的结论，越值得我们多问一句为什么。',
            pinyin: 'Yuè shì kàn qǐlái fēihēi-jíbái de jiélùn, yuè zhídé wǒmen duō wèn yí jù wèishénme.',
            vi: 'Kết luận nào càng có vẻ trắng đen rạch ròi thì càng đáng để chúng ta hỏi thêm một câu tại sao.',
          },
        ],
        commonMistake:
          'Không lặp “是” ở vế sau một cách gượng ép nếu vế sau là động từ thường (đúng: “越要冷静”, tránh: “越是要冷静” trừ khi muốn nhấn mạnh cực độ).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Thảo luận về một vụ việc đang nóng trên mạng',
        speaker: '陈萌',
        zh: '你看今天的热搜了吗？评论区里大家吵得特别凶，我也差点跟着转发了。',
        pinyin: 'Nǐ kàn jīntiān de rèsōu le ma? Pínglùnqū lǐ dàjiā chǎode tèbié xiōng, wǒ yě chàdiǎn gēnzhe zhuǎnfā le.',
        vi: 'Cậu xem tin nóng hôm nay chưa? Phần bình luận mọi người cãi nhau gay gắt lắm, mình cũng suýt bấm chia sẻ theo rồi.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận về một vụ việc đang nóng trên mạng',
        speaker: '何川',
        zh: '先等等吧，现在只有一段十几秒的剪辑，谁知道前面发生了什么？小心被情绪传染了。',
        pinyin: 'Xiān děngděng ba, xiànzài zhǐyǒu yí duàn shíjǐ miǎo de jiǎnjí, shéi zhīdào qiánmiàn fāshēng le shénme? Xiǎoxīn bèi qíngxù chuánrǎn le.',
        vi: 'Khoan đã cậu ơi, giờ mới có một đoạn cắt mười mấy giây, ai biết trước đó xảy ra chuyện gì? Cẩn thận bị lây cảm xúc đấy.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận về một vụ việc đang nóng trên mạng',
        speaker: '陈萌',
        zh: '可是好多博主都在说同一件事，还用特别强烈的语气渲染对立。',
        pinyin: 'Kěshì hǎoduō bózhǔ dōu zài shuō tóng yí jiàn shì, hái yòng tèbié qiángliè de yǔqì xuànrǎn duìlì.',
        vi: 'Nhưng rất nhiều blogger đều nói cùng một chuyện, lại dùng giọng điệu cực gắt để thổi phồng sự đối lập.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận về một vụ việc đang nóng trên mạng',
        speaker: '何川',
        zh: '越是这样，越要保持警惕。很多人以为自己是在正义发言，殊不知是在替别人操纵舆论、收割流量。',
        pinyin: 'Yuè shì zhèyàng, yuè yào bǎochí jǐngtì. Hěn duō rén yǐwéi zìjǐ shì zài zhèngyì fāyán, shū bùzhī shì zài tì biérén cāozòng yúlùn, shōugē liúliàng.',
        vi: 'Càng như vậy thì càng phải cảnh giác. Nhiều người tưởng mình đang lên tiếng vì chính nghĩa, nào đâu biết đang tiếp tay cho kẻ khác thao túng dư luận và kiếm lượt xem.',
      },
      {
        scene: 'Tình huống 2 · Một ngày sau khi có thông tin đầy đủ',
        speaker: '陈萌',
        zh: '你昨天说得真对！完整视频放出来后，整件事完全不是最初那样。',
        pinyin: 'Nǐ zuótiān shuōde zhēn duì! Wánzhěng shìpín fàng chūlái hòu, zhěng jiàn shì wánquán búshì zuìchū nàyàng.',
        vi: 'Hôm qua cậu nói chuẩn thật! Sau khi video đầy đủ được tung ra, mọi chuyện hoàn toàn khác hẳn lúc đầu.',
      },
      {
        scene: 'Tình huống 2 · Một ngày sau khi có thông tin đầy đủ',
        speaker: '何川',
        zh: '是啊，热点一旦发酵，观点极化就特别快。幸好我们没盲目附和或者随便围观评论。',
        pinyin: 'Shì a, rèdiǎn yídàn fājiào, guāndiǎn jíhuà jiù tèbié kuài. Xìnghǎo wǒmen méi mángmù fùhè huòzhě suíbiàn wéiguān pínglùn.',
        vi: 'Đúng vậy, tin nóng hễ bùng lên là quan điểm phân cực rất nhanh. May mà tụi mình không hùa theo mù quáng hay bình luận bừa.',
      },
      {
        scene: 'Tình huống 2 · Một ngày sau khi có thông tin đầy đủ',
        speaker: '陈萌',
        zh: '以后看到夸张的标题，我一定先冷静两分钟，学会辨别真伪。',
        pinyin: 'Yǐhòu kàndào kuāzhāng de biāotí, wǒ yídìng xiān lěngjìng liǎng fēnzhōng, xuéhuì biànbié zhēnwěi.',
        vi: 'Sau này gặp tiêu đề giật gân, mình nhất định bình tĩnh hai phút trước và học cách phân biệt thật giả.',
      },
    ],
    readingPassage: {
      title: '别让情绪替你按下转发键',
      zh: '在社交媒体时代，一段短短的视频往往能在几小时内迅速发酵，形成巨大的舆论浪潮。令人担忧的是，群体中的愤怒与焦虑极易相互传染。一些别有用心的账号正是看准了这一点，刻意渲染矛盾，把复杂的问题简化成激烈的站队，借此操纵流量。许多普通用户出于朴素的善意点赞、围观或附和，殊不知自己的参与无意中放大了冲突，加剧了观点极化。越是面对让人血压飙升的热点，我们越应该保持警惕与冷静。不妨多等一会儿，看看不同信源的说法，再判断事情的来龙去脉。消息一旦发出便难收回，先学会辨别事实，再表达看法，才是成熟的网络态度。',
      pinyin:
        'Zài shèjiāo méitǐ shídài, yí duàn duǎnduǎn de shìpín wǎngwǎng néng zài jǐ xiǎoshí nèi xùnsù fājiào, xíngchéng jùdà de yúlùn làngcháo. Lìngrén dānyōu de shì, qúntǐ zhōng de fènnù yǔ jiāolǜ jí yì xiānghù chuánrǎn. Yìxiē biéyǒu-yòngxīn de zhànghào zhèngshì kànzhǔn le zhè yìdiǎn, kèyì xuànrǎn máodùn, bǎ fùzá de wèntí jiǎnhuà chéng jīliè de zhànduì, jiècǐ cāozòng liúliàng. Xǔduō pǔtōng yònghù chūyú pǔsù de shànyì diǎnzàn, wéiguān huò fùhè, shū bùzhī zìjǐ de cānyù wúyì zhōng fàngdà le chōngtū, jiājù le guāndiǎn jíhuà. Yuè shì miànduì ràng rén xuèyā biāoshēng de rèdiǎn, wǒmen yuè yīnggāi bǎochí jǐngtì yǔ lěngjìng. Bùfáng duō děng yíhuìr, kànkan bùtóng xìnyuán de shuōfǎ, zài pànduàn shìqing de láilóng-qùmài. Xiāoxi yídàn fāchū biàn nán shōuhuí, xiān xuéhuì biànbié shìshí, zài biǎodá kànfǎ, cái shì chéngshú de wǎngluò tàidù.',
      vi: 'Trong kỷ nguyên mạng xã hội, một đoạn video ngắn ngủi thường có thể nóng lên chỉ trong vài giờ, tạo thành làn sóng dư luận khổng lồ. Điều đáng lo là cơn giận dữ và nỗi lo âu trong đám đông cực kỳ dễ lây lan lẫn nhau. Một số tài khoản có dụng ý xấu đã nắm đúng điểm này, cố tình thổi phồng mâu thuẫn, đơn giản hóa vấn đề phức tạp thành việc chọn phe gay gắt để thao túng lượt xem. Nhiều người dùng bình thường xuất phát từ thiện ý giản dị mà bấm thích, vây xem hoặc hùa theo, nào đâu biết sự tham gia của mình đã vô tình khuếch đại xung đột và làm trầm trọng thêm sự phân cực quan điểm. Càng trước những tin nóng khiến người ta tăng xông, chúng ta càng nên giữ cảnh giác và bình tĩnh. Chi bằng đợi thêm một lát, xem góc nhìn từ nhiều nguồn tin khác nhau rồi mới đánh giá ngọn ngành sự việc. Thông tin một khi phát ra là khó thu hồi; học cách phân biệt sự thật trước rồi mới bày tỏ ý kiến mới là thái độ trưởng thành trên mạng.',
      questions: [
        {
          question: 'Một số tài khoản có dụng ý xấu lợi dụng tâm lý nào của đám đông để kiếm lượt xem?',
          options: [
            'Lòng biết ơn và sự thư thái khi đọc tin dài.',
            'Việc cảm xúc tức giận và lo âu rất dễ lây lan trong tập thể.',
            'Thói quen kiểm chứng nguồn tin từ nhiều phía.',
            'Nhu cầu học ngoại ngữ qua video ngắn.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn viết: “群体中的愤怒与焦虑极易相互传染。一些别有用心的账号正是看准了这一点……”.',
        },
        {
          question: 'Theo tác giả, thái độ trưởng thành khi đối mặt với tin nóng trên mạng là gì?',
          options: [
            'Lập tức chia sẻ và chọn phe ngay để không bị lạc hậu.',
            'Phân biệt sự thật trước rồi mới bày tỏ quan điểm.',
            'Hoàn toàn không đọc bất kỳ tin tức xã hội nào nữa.',
            'Chỉ nghe theo các tiêu đề giật gân có nhiều bình luận.',
          ],
          answerIndex: 1,
          explanation: 'Câu kết nêu rõ: “先学会辨别事实，再表达看法，才是成熟的网络态度”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['辨别', '区别'],
        pinyins: ['biànbié', 'qūbié'],
        difference:
          '“辨别” nhấn mạnh động tác phân tích, nhận định để phân biệt đúng/sai, thật/giả; “区别” vừa là danh từ (sự khác biệt) vừa là động từ (phân biệt hai đối tượng rõ ràng).',
        examples: [
          {
            zh: '我们要提高辨别虚假广告的能力。',
            pinyin: 'Wǒmen yào tígāo biànbié xūjiǎ guǎnggào de nénglì.',
            vi: 'Chúng ta cần nâng cao khả năng nhận diện quảng cáo giả mạo.',
          },
          {
            zh: '这两种方案在成本上有很大区别。',
            pinyin: 'Zhè liǎng zhǒng fāng’àn zài chéngběn shàng yǒu hěn dà qūbié.',
            vi: 'Hai phương án này có sự khác biệt rất lớn về chi phí.',
          },
        ],
      },
      {
        words: ['冷静', '安静'],
        pinyins: ['lěngjìng', 'ānjìng'],
        difference:
          '“安静” mô tả môi trường ít tiếng ồn; “冷静” mô tả tâm trí bình tĩnh, không bị cảm xúc chi phối, sáng suốt khi xử lý tình huống.',
        examples: [
          {
            zh: '遇事不要慌，先深呼吸让自己冷静下来。',
            pinyin: 'Yùshì búyào huāng, xiān shēnhūxī ràng zìjǐ lěngjìng xiàlái.',
            vi: 'Gặp chuyện đừng hoảng, hãy hít thở sâu để bình tĩnh lại.',
          },
          {
            zh: '考试开始了，教室里立刻安静了下来。',
            pinyin: 'Kǎoshì kāishǐ le, jiàoshì lǐ lìkè ānjìng le xiàlái.',
            vi: 'Giờ thi bắt đầu, trong lớp lập tức yên ắng hẳn.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Khái niệm “让子弹飞一会儿” trong văn hóa mạng Trung Quốc',
      titleZh: '“让子弹飞一会儿”与理性吃瓜',
      content:
        'Trong ngôn ngữ mạng Trung Quốc, cụm “吃瓜” (ăn dưa) có nghĩa là đứng xem tin nóng xã hội. Sau hàng loạt vụ “反转” (đảo chiều sự thật), cư dân mạng ngày càng hay nhắc nhau “让子弹飞一会儿” (để viên đạn bay thêm chút nữa) — tức là đừng vội phán xét khi chưa có đủ thông tin.',
      tips: [
        'Cụm “让子弹飞一会儿” có thể dùng khi khuyên bạn bè kiên nhẫn chờ thông báo chính thức.',
        'Nếu một tin tức ban đầu tưởng rõ ràng nhưng sau đó lộ ra hoàn toàn khác, người ta gọi là “神反转” (pha lật kèo bất ngờ).',
        'Khi đọc bình luận mạng, cụm “理智讨论” (thảo luận lý trí) thường được nhắc để hạ nhiệt tranh cãi.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp nhất: 商家故意在标题里___紧张气氛，好让消费者冲动下单。',
        options: ['辨别', '渲染', '冷静', '沉淀'],
        answerIndex: 1,
        explanation: '“渲染气氛/情绪” nghĩa là thổi phồng, tô đậm bầu không khí hoặc cảm xúc.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc “殊不知……”?',
        options: [
          '殊不知今天下雨，所以我们带了伞。',
          '他以为删掉评论就没事了，殊不知早就有人截图保存。',
          '我很喜欢读书，殊不知每天晚上都会看半小时。',
          '殊不知你明天有没有时间一起吃饭？',
        ],
        answerIndex: 1,
        explanation: '“殊不知” dùng để bóc trần một sự thật ngược lại điều nhân vật chủ quan lầm tưởng ở vế trước.',
      },
      {
        question: 'Từ “发酵” khi dùng trong tin tức xã hội có nghĩa là gì?',
        options: [
          'Làm bột bánh nở lên.',
          'Tin tức hoặc tranh cãi tiếp tục lan rộng và nóng lên trên dư luận.',
          'Xóa bỏ hoàn toàn một tài khoản mạng.',
          'Khôi phục dữ liệu cũ.',
        ],
        answerIndex: 1,
        explanation: '“事件发酵” / “舆论发酵” miêu tả vụ việc nóng dần và lan tỏa rộng trên mạng.',
      },
      {
        question: 'Sự khác biệt giữa “辨别” và “区别” là gì?',
        options: [
          '“辨别” nhấn mạnh nhận định, phân biệt thật giả/đúng sai; “区别” nhấn mạnh sự khác nhau giữa các đối tượng.',
          '“辨别” chỉ dùng cho màu sắc.',
          '“区别” không thể làm danh từ.',
          'Hai từ không bao giờ dùng gần nhau trong tiếng Trung.',
        ],
        answerIndex: 0,
        explanation: 'Ta nói “辨别真伪” (phân biệt thật giả) và “两者有区别” (hai bên có khác biệt).',
      },
      {
        question: 'Theo bài đọc, vì sao một số người dùng bình thường vô tình làm xung đột gay gắt hơn?',
        options: [
          'Vì họ trực tiếp viết mã nguồn thuật toán.',
          'Vì họ bấm thích, vây xem hoặc hùa theo trong lúc thiếu kiểm chứng.',
          'Vì họ luôn giữ bình tĩnh trước mọi tin nóng.',
          'Vì họ không dùng mạng xã hội.',
        ],
        answerIndex: 1,
        explanation: 'Đoạn văn nêu rõ: “点赞、围观或附和，殊不知自己的参与无意中放大了冲突”.',
      },
    ],
  },

  // ==================== BÀI 14 ====================
  {
    id: 'hsk5-u14',
    level: 5,
    unit: 14,
    chapter: 3,
    chapterTitle: 'Văn học, Nghệ thuật & Nhân sinh',
    title: 'Y học dự phòng & Giấc ngủ',
    titleZh: '高质量的睡眠是最好的良药',
    titlePinyin: 'Gāo zhìliàng de shuìmián shì zuì hǎo de liángyào',
    description:
      'Hiểu rõ vai trò của giấc ngủ đối với hệ miễn dịch, đồng hồ sinh học và cách xây dựng thói quen chăm sóc sức khỏe chủ động.',
    vocabulary: [
      {
        hanzi: '睡眠',
        pinyin: 'shuìmián',
        meaning: 'giấc ngủ',
        pos: 'Danh từ',
        collocations: [
          { zh: '深度睡眠', pinyin: 'shēndù shuìmián', vi: 'giấc ngủ sâu' },
          { zh: '睡眠质量', pinyin: 'shuìmián zhìliàng', vi: 'chất lượng giấc ngủ' },
        ],
        exampleZh: '保持七到八小时的高质量睡眠，对大脑记忆非常重要。',
        examplePinyin: 'Bǎochí qī dào bā xiǎoshí de gāo zhìliàng shuìmián, duì dànǎo jìyì fēicháng zhòngyào.',
        exampleVi: 'Duy trì bảy đến tám tiếng ngủ chất lượng cao rất quan trọng cho trí nhớ của não bộ.',
      },
      {
        hanzi: '预防',
        pinyin: 'yùfáng',
        meaning: 'phòng ngừa, dự phòng',
        pos: 'Động từ',
        collocations: [
          { zh: '预防疾病', pinyin: 'yùfáng jíbìng', vi: 'phòng ngừa bệnh tật' },
          { zh: '提前预防', pinyin: 'tíqián yùfáng', vi: 'phòng trước từ sớm' },
        ],
        exampleZh: '现代医学越来越强调预防，而不是等生病了才去医院。',
        examplePinyin: 'Xiàndài yīxué yuèláiyuè qiángdiào yùfáng, ér búshì děng shēngbìng le cái qù yīyuàn.',
        exampleVi: 'Y học hiện đại ngày càng nhấn mạnh phòng ngừa thay vì đợi ốm rồi mới tới bệnh viện.',
      },
      {
        hanzi: '免疫',
        pinyin: 'miǎnyì',
        meaning: 'miễn dịch',
        pos: 'Động từ / Tính từ',
        collocations: [
          { zh: '免疫系统', pinyin: 'miǎnyì xìtǒng', vi: 'hệ miễn dịch' },
          { zh: '增强免疫力', pinyin: 'zēngqiáng miǎnyìlì', vi: 'tăng sức đề kháng' },
        ],
        exampleZh: '长期睡不够会削弱人体免疫系统，让人动不动就感冒。',
        examplePinyin: 'Chángqī shuì búgòu huì xuēruò réntǐ miǎnyì xìtǒng, ràng rén dòngbúdòng jiù gǎnmào.',
        exampleVi: 'Thiếu ngủ kéo dài sẽ làm suy yếu hệ miễn dịch, khiến con người hở tí là cảm cúm.',
      },
      {
        hanzi: '熬夜',
        pinyin: 'áoyè',
        meaning: 'thức khuya',
        pos: 'Động từ',
        collocations: [
          { zh: '经常熬夜', pinyin: 'jīngcháng áoyè', vi: 'thường xuyên thức khuya' },
          { zh: '熬夜刷手机', pinyin: 'áoyè shuā shǒujī', vi: 'thức khuya lướt điện thoại' },
        ],
        exampleZh: '哪怕白天工作再忙，也尽量别养成熬夜刷手机的习惯。',
        examplePinyin: 'Nǎpà báitiān gōngzuò zài máng, yě jǐnliàng bié yǎngchéng áoyè shuā shǒujī de xíguàn.',
        exampleVi: 'Dù ban ngày bận đến đâu cũng cố gắng đừng tạo thói quen thức khuya lướt điện thoại.',
      },
      {
        hanzi: '修复',
        pinyin: 'xiūfù',
        meaning: 'phục hồi, tái tạo, sửa chữa',
        pos: 'Động từ',
        collocations: [
          { zh: '自我修复', pinyin: 'zìwǒ xiūfù', vi: 'tự phục hồi' },
          { zh: '修复身体', pinyin: 'xiūfù shēntǐ', vi: 'phục hồi cơ thể' },
        ],
        exampleZh: '夜间熟睡时，大脑和身体细胞会进行高效的自我修复。',
        examplePinyin: 'Yèjiān shúshuì shí, dànǎo hé shēntǐ xìbāo huì jìnxíng gāoxiào de zìwǒ xiūfù.',
        exampleVi: 'Khi ngủ say ban đêm, não bộ và tế bào cơ thể sẽ tự phục hồi một cách hiệu quả.',
      },
      {
        hanzi: '生物钟',
        pinyin: 'shēngwùzhōng',
        meaning: 'đồng hồ sinh học',
        pos: 'Danh từ',
        collocations: [
          { zh: '打乱生物钟', pinyin: 'dǎluàn shēngwùzhōng', vi: 'làm đảo lộn đồng hồ sinh học' },
          { zh: '调节生物钟', pinyin: 'tiáojié shēngwùzhōng', vi: 'điều chỉnh đồng hồ sinh học' },
        ],
        exampleZh: '周末睡到中午虽然很爽，却很容易打乱平时的生物钟。',
        examplePinyin: 'Zhōumò shuì dào zhōngwǔ suīrán hěn shuǎng, què hěn róngyì dǎluàn píngshí de shēngwùzhōng.',
        exampleVi: 'Cuối tuần ngủ tới trưa tuy rất đã nhưng lại dễ làm đảo lộn đồng hồ sinh học thường ngày.',
      },
      {
        hanzi: '失眠',
        pinyin: 'shīmián',
        meaning: 'mất ngủ',
        pos: 'Động từ',
        collocations: [
          { zh: '严重失眠', pinyin: 'yánzhòng shīmián', vi: 'mất ngủ nghiêm trọng' },
          { zh: '缓解失眠', pinyin: 'huǎnjiě shīmián', vi: 'cải thiện mất ngủ' },
        ],
        exampleZh: '睡前喝浓茶或者反复想工作烦心事，都可能引起失眠。',
        examplePinyin: 'Shuìqián hē nóngchá huòzhě fǎnfù xiǎng gōngzuò fánxīnshì, dōu kěnéng yǐnqǐ shīmián.',
        exampleVi: 'Uống trà đặc trước khi ngủ hoặc cứ nghĩ mãi chuyện phiền lòng công việc đều dễ gây mất ngủ.',
      },
      {
        hanzi: '疲劳',
        pinyin: 'píláo',
        meaning: 'mệt mỏi, kiệt sức',
        pos: 'Tính từ / Danh từ',
        collocations: [
          { zh: '缓解疲劳', pinyin: 'huǎnjiě píláo', vi: 'giảm mệt mỏi' },
          { zh: '过度疲劳', pinyin: 'guòdù píláo', vi: 'mệt mỏi quá mức' },
        ],
        exampleZh: '如果连续几天感到过度疲劳，就说明身体在发出预警了。',
        examplePinyin: 'Rúguǒ liánxù jǐ tiān gǎndào guòdù píláo, jiù shuōmíng shēntǐ zài fāchū yùjǐng le.',
        exampleVi: 'Nếu liên tiếp mấy ngày thấy mệt mỏi quá mức thì chứng tỏ cơ thể đang phát tín hiệu cảnh báo.',
      },
      {
        hanzi: '紊乱',
        pinyin: 'wěnluàn',
        meaning: 'rối loạn, mất trật tự',
        pos: 'Tính từ / Động từ',
        collocations: [
          { zh: '作息紊乱', pinyin: 'zuòxī wěnluàn', vi: 'giờ giấc sinh hoạt rối loạn' },
          { zh: '内分泌紊乱', pinyin: 'nèifēnmì wěnluàn', vi: 'rối loạn nội tiết' },
        ],
        exampleZh: '长时间黑白颠倒会让激素水平紊乱，皮肤状态也会变差。',
        examplePinyin: 'Cháng shíjiān hēibái-diāndǎo huì ràng jīsù shuǐpíng wěnluàn, pífū zhuàngtài yě huì biàn chà.',
        exampleVi: 'Đảo lộn ngày đêm lâu dài sẽ làm rối loạn nội tiết và khiến tình trạng da xấu đi.',
      },
      {
        hanzi: '精力',
        pinyin: 'jīnglì',
        meaning: 'tinh lực, sức lực và sự minh mẫn',
        pos: 'Danh từ',
        collocations: [
          { zh: '精力充沛', pinyin: 'jīnglì chōngpèi', vi: 'tràn đầy năng lượng' },
          { zh: '分散精力', pinyin: 'fēnsàn jīnglì', vi: 'phân tán sức lực' },
        ],
        exampleZh: '只要晚上睡得好，第二天上午我总能保持精力充沛。',
        examplePinyin: 'Zhǐyào wǎnshang shuìde hǎo, dì-èr tiān shàngwǔ wǒ zǒng néng bǎochí jīnglì chōngpèi.',
        exampleVi: 'Chỉ cần tối ngủ ngon là sáng hôm sau tôi luôn tràn đầy năng lượng.',
      },
      {
        hanzi: '恢复',
        pinyin: 'huīfù',
        meaning: 'khôi phục, hồi phục lại trạng thái cũ',
        pos: 'Động từ',
        collocations: [
          { zh: '恢复体力', pinyin: 'huīfù tǐlì', vi: 'hồi phục thể lực' },
          { zh: '逐渐恢复', pinyin: 'zhújiàn huīfù', vi: 'dần hồi phục' },
        ],
        exampleZh: '午休二十分钟，能让人在下午迅速恢复专注力。',
        examplePinyin: 'Wǔxiū èrshí fēnzhōng, néng ràng rén zài xiàwǔ xùnsù huīfù zhuānzhùlì.',
        exampleVi: 'Ngủ trưa hai mươi phút giúp con người nhanh chóng khôi phục sự tập trung vào buổi chiều.',
      },
      {
        hanzi: '保健',
        pinyin: 'bǎojiàn',
        meaning: 'chăm sóc và giữ gìn sức khỏe',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '日常保健', pinyin: 'rìcháng bǎojiàn', vi: 'chăm sóc sức khỏe hằng ngày' },
          { zh: '医疗保健', pinyin: 'yīliáo bǎojiàn', vi: 'y tế và chăm sóc sức khỏe' },
        ],
        exampleZh: '相比昂贵的保健品，早睡早起才是最靠谱的养生方式。',
        examplePinyin: 'Xiāngbǐ ángguì de bǎojiànpǐn, zǎoshuì zǎoqǐ cái shì zuì kàopǔ de yǎngshēng fāngshì.',
        exampleVi: 'So với thực phẩm bổ sung đắt tiền, ngủ sớm dậy sớm mới là cách dưỡng sinh đáng tin cậy nhất.',
      },
    ],
    grammar: [
      {
        pattern: '哪怕……，也……',
        title: 'Giả định tình huống cực đoan để nhấn mạnh thái độ không đổi',
        explanation:
          '“哪怕” mạnh hơn “即使”, thường giả định một khó khăn hoặc điều kiện bất lợi cao hơn mà kết luận phía sau vẫn giữ nguyên.',
        examples: [
          {
            zh: '哪怕再想看最后一集，也要按时关灯睡觉。',
            pinyin: 'Nǎpà zài xiǎng kàn zuìhòu yì jí, yě yào ànshí guāndēng shuìjiào.',
            vi: 'Dù có muốn xem tập cuối đến mấy cũng phải tắt đèn đi ngủ đúng giờ.',
          },
          {
            zh: '哪怕每天只提前半小时入睡，坚持一个月也能感觉到变化。',
            pinyin: 'Nǎpà měitiān zhǐ tíqián bàn xiǎoshí rùshuì, jiānchí yígè yuè yě néng gǎnjuédào biànhuà.',
            vi: 'Cho dù mỗi ngày chỉ đi ngủ sớm hơn nửa tiếng, kiên trì một tháng cũng thấy thay đổi.',
          },
        ],
        commonMistake:
          'Dùng “哪怕” cho tình huống giả định hoặc nhượng bộ, không dùng để nêu sự thật đã chắc chắn xảy ra trong quá khứ (khi đó dùng “虽然”).',
      },
      {
        pattern: '免得……',
        title: 'Diễn tả mục đích phòng tránh điều không mong muốn',
        explanation:
          '“免得” nghĩa là “kẻo, tránh để cho...”, đứng trước kết quả xấu mà người nói muốn tránh xảy ra.',
        examples: [
          {
            zh: '下午四点以后别喝咖啡了，免得晚上失眠。',
            pinyin: 'Xiàwǔ sì diǎn yǐhòu bié hē kāfēi le, miǎnde wǎnshang shīmián.',
            vi: 'Sau bốn giờ chiều đừng uống cà phê nữa, kẻo tối mất ngủ.',
          },
          {
            zh: '睡前一小时把手机放到客厅，免得忍不住一直刷下去。',
            pinyin: 'Shuìqián yì xiǎoshí bǎ shǒujī fàngdào kètīng, miǎnde rěnbuzhù yìzhí shuā xiàqù.',
            vi: 'Một tiếng trước khi ngủ để điện thoại ra phòng khách, tránh kìm không được mà cứ lướt mãi.',
          },
        ],
        commonMistake:
          'Sau “免得” là kết quả xấu cần tránh, không đặt hành động tích cực hay mong muốn sau nó.',
      },
      {
        pattern: '……归……，……归……',
        title: 'Tách bạch rõ hai mặt khác nhau của vấn đề',
        explanation:
          'Dùng để phân định rạch ròi: mặt này là mặt này, mặt kia là mặt kia, không đánh đồng hay trộn lẫn.',
        examples: [
          {
            zh: '工作归工作，休息归休息，睡前别把邮件带到床上。',
            pinyin: 'Gōngzuò guī gōngzuò, xiūxi guī xiūxi, shuìqián bié bǎ yóujiàn dàidào chuángshàng.',
            vi: 'Công việc ra công việc, nghỉ ngơi ra nghỉ ngơi, trước khi ngủ đừng mang email lên giường.',
          },
          {
            zh: '吃保健品归吃保健品，它永远替代不了规律睡眠。',
            pinyin: 'Chī bǎojiànpǐn guī chī bǎojiànpǐn, tā yǒngyuǎn tìdài bùliǎo guīlǜ shuìmián.',
            vi: 'Uống thực phẩm chức năng là chuyện riêng, nó không bao giờ thay thế được giấc ngủ đều đặn.',
          },
        ],
        commonMistake:
          'Hai vế phải dùng cặp từ lặp cấu trúc rõ ràng (“A归A，B归B”), thường nhấn mạnh tính tách biệt trong cách ứng xử.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Đồng nghiệp trò chuyện trong giờ nghỉ trưa',
        speaker: '王珊',
        zh: '你今天看起来很疲劳，黑眼圈这么重，昨晚又熬夜了？',
        pinyin: 'Nǐ jīntiān kàn qǐlái hěn píláo, hēiyǎnquān zhème zhòng, zuówǎn yòu áoyè le?',
        vi: 'Hôm nay nhìn cậu mệt mỏi quá, quầng thâm mắt đậm thế, tối qua lại thức khuya à?',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp trò chuyện trong giờ nghỉ trưa',
        speaker: '李越',
        zh: '别提了，这两周一直在赶项目，结果越想早睡越失眠，白天精力特别差。',
        pinyin: 'Bié tí le, zhè liǎng zhōu yìzhí zài gǎn xiàngmù, jiéguǒ yuè xiǎng zǎoshuì yuè shīmián, báitiān jīnglì tèbié chà.',
        vi: 'Đừng nhắc nữa, hai tuần nay cứ chạy dự án mãi, kết quả càng muốn ngủ sớm lại càng mất ngủ, ban ngày sức lực kém hẳn.',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp trò chuyện trong giờ nghỉ trưa',
        speaker: '王珊',
        zh: '你的生物钟肯定被打乱了。医生说过，长期这样容易导致内分泌紊乱，还会影响免疫系统。',
        pinyin: 'Nǐ de shēngwùzhōng kěndìng bèi dǎluàn le. Yīshēng shuōguo, chángqī zhèyàng róngyì dǎozhì nèifēnmì wěnluàn, hái huì yǐngxiǎng miǎnyì xìtǒng.',
        vi: 'Đồng hồ sinh học của cậu chắc bị đảo lộn rồi. Bác sĩ nói kéo dài như vậy dễ rối loạn nội tiết, lại còn ảnh hưởng hệ miễn dịch.',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp trò chuyện trong giờ nghỉ trưa',
        speaker: '李越',
        zh: '我也买了点保健品吃，但好像没太明显效果。',
        pinyin: 'Wǒ yě mǎi le diǎn bǎojiànpǐn chī, dàn hǎoxiàng méi tài míngxiǎn xiàoguǒ.',
        vi: 'Mình cũng mua chút thực phẩm bổ sung uống nhưng hình như không thấy hiệu quả rõ lắm.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ cách cải thiện giấc ngủ',
        speaker: '王珊',
        zh: '保健归保健，身体真正的自我修复还是得靠深度睡眠，哪怕只是多睡一小时也不一样。',
        pinyin: 'Bǎojiàn guī bǎojiàn, shēntǐ zhēnzhèng de zìwǒ xiūfù háishi děi kào shēndù shuìmián, nǎpà zhǐshì duō shuì yì xiǎoshí yě bù yíyàng.',
        vi: 'Chăm sóc bổ sung là chuyện riêng, sự tự phục hồi thật sự của cơ thể vẫn phải dựa vào giấc ngủ sâu, dù chỉ ngủ thêm một tiếng cũng khác hẳn.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ cách cải thiện giấc ngủ',
        speaker: '李越',
        zh: '看来我得从今晚开始调整，睡前不看工作消息，免得大脑一直兴奋。',
        pinyin: 'Kànlái wǒ děi cóng jīnwǎn kāishǐ tiáozhěng, shuìqián bú kàn gōngzuò xiāoxi, miǎnde dànǎo yìzhí xīngfèn.',
        vi: 'Xem ra mình phải điều chỉnh từ tối nay thôi, trước khi ngủ không xem tin công việc nữa kẻo não cứ căng thẳng hưng phấn.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ cách cải thiện giấc ngủ',
        speaker: '王珊',
        zh: '对，把预防做在前面，睡眠稳住了，体力和好心情自然就慢慢恢复了。',
        pinyin: 'Duì, bǎ yùfáng zuò zài qiánmiàn, shuìmián wěnzhù le, tǐlì hé hǎo xīnqíng zìrán jiù mànmàn huīfù le.',
        vi: 'Đúng rồi, phòng ngừa từ sớm đi, giấc ngủ ổn định rồi thì thể lực và tâm trạng tốt cũng tự khắc hồi phục dần.',
      },
    ],
    readingPassage: {
      title: '睡眠是最被低估的健康投资',
      zh: '很多人谈起健康保健，首先想到的是体检、运动或昂贵的营养品，却常常忽略了最基础的预防手段——高质量睡眠。事实上，夜晚入睡并不是身体“关机”，而是细胞修复和大脑整理记忆的黄金时段。哪怕每天只熬夜一两个小时，久而久之也会打乱生物钟，引起代谢紊乱，让人容易失眠、疲劳，甚至削弱免疫能力。工作归工作，休息归休息，真正聪明的人懂得在晚上放下屏幕，调暗房间灯光，免得焦虑和蓝光偷走宝贵的深度睡眠。只有每天睡得安稳踏实，第二天的精力与情绪才能顺利恢复，身体也才会拥有长久而稳定的活力，从容应对生活中的各种挑战。',
      pinyin:
        'Hěn duō rén tánqǐ jiànkāng bǎojiàn, shǒuxiān xiǎngdào de shì tǐjiǎn, yùndòng huò ángguì de yíngyǎngpǐn, què chángcháng hūlüè le zuì jīchǔ de yùfáng shǒuduàn — gāo zhìliàng shuìmián. Shìshí shàng, yèwǎn rùshuì bìng búshì shēntǐ “guānjī”, érshì xìbāo xiūfù hé dànǎo zhěnglǐ jìyì de huángjīn shíduàn. Nǎpà měitiān zhǐ áoyè yì liǎng gè xiǎoshí, jiǔ’érjiǔzhī yě huì dǎluàn shēngwùzhōng, yǐnqǐ dàixiè wěnluàn, ràng rén róngyì shīmián, píláo, shènzhì xuēruò miǎnyì nénglì. Gōngzuò guī gōngzuò, xiūxi guī xiūxi, zhēnzhèng cōngmíng de rén dǒngde zài wǎnshang fàngxià píngmù, tiáo’àn fángjiān dēngguāng, miǎnde jiāolǜ hé lánguāng tōuzǒu bǎoguì de shēndù shuìmián. Zhǐyǒu měitiān shuìde ānwěn tàshi, dì-èr tiān de jīnglì yǔ qíngxù cái néng shùnlì huīfù, shēntǐ yě cái huì yōngyǒu chángjiǔ ér wěndìng de huólì, cóngróng yìngduì shēnghuó zhōng de gèzhǒng tiǎozhàn.',
      vi: 'Nhiều người khi nhắc tới chăm sóc sức khỏe thường nghĩ ngay đến khám tổng quát, tập thể dục hay thực phẩm bổ sung đắt tiền mà hay bỏ quên biện pháp phòng ngừa nền tảng nhất: giấc ngủ chất lượng cao. Thực tế, chìm vào giấc ngủ ban đêm không phải là cơ thể “tắt máy”, mà là khung giờ vàng để tế bào tái tạo và não bộ sắp xếp trí nhớ. Cho dù mỗi ngày chỉ thức khuya một hai tiếng, lâu dần cũng làm rối loạn đồng hồ sinh học, gây xáo trộn chuyển hóa, dễ mất ngủ, mệt mỏi và thậm chí làm suy yếu khả năng miễn dịch. Công việc ra công việc, nghỉ ngơi ra nghỉ ngơi; người thật sự thông minh biết đặt màn hình xuống vào buổi tối và giảm ánh sáng phòng, kẻo nỗi lo âu và ánh sáng xanh đánh cắp giấc ngủ sâu quý giá. Chỉ khi mỗi ngày đều ngủ yên và sâu giấc, tinh lực cùng cảm xúc ngày hôm sau mới hồi phục trọn vẹn, cơ thể cũng giữ được sức sống ổn định lâu dài để ung dung đối mặt với mọi thử thách.',
      questions: [
        {
          question: 'Theo đoạn văn, khi chúng ta ngủ vào ban đêm, cơ thể đang làm gì?',
          options: [
            'Hoàn toàn ngừng mọi hoạt động như chiếc máy đã tắt nguồn.',
            'Tiến hành tái tạo tế bào và sắp xếp lại trí nhớ trong não.',
            'Tự động giảm bớt khả năng miễn dịch để tiết kiệm sức.',
            'Làm rối loạn đồng hồ sinh học của ngày hôm sau.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn chỉ rõ: “夜晚入睡并不是身体‘关机’，而是细胞修复和大脑整理记忆的黄金时段”.',
        },
        {
          question: 'Thói quen nào được tác giả khuyên thực hiện vào buổi tối?',
          options: [
            'Kiểm tra email công việc đến khuya.',
            'Uống thật nhiều thực phẩm bổ sung thay cho việc ngủ.',
            'Đặt màn hình xuống để tránh lo âu ảnh hưởng giấc ngủ sâu.',
            'Chỉ ngủ bù vào cuối tuần.',
          ],
          answerIndex: 2,
          explanation: 'Đoạn văn khuyên: “懂得在晚上放下屏幕，免得焦虑偷走宝贵的深度睡眠”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['修复', '恢复'],
        pinyins: ['xiūfù', 'huīfù'],
        difference:
          '“修复” nhấn mạnh sửa chữa, hàn gắn phần bị hư tổn (tế bào, di tích, dữ liệu, mối quan hệ); “恢复” nhấn mạnh quay trở lại trạng thái bình thường ban đầu (thể lực, sức khỏe, trật tự).',
        examples: [
          {
            zh: '深度睡眠有助于大脑细胞的自我修复。',
            pinyin: 'Shēndù shuìmián yǒuzhù yú dànǎo xìbāo de zìwǒ xiūfù.',
            vi: 'Giấc ngủ sâu giúp các tế bào não tự phục hồi hư tổn.',
          },
          {
            zh: '休息了一个周末，他的精力基本恢复了。',
            pinyin: 'Xiūxi le yígè zhōumò, tā de jīnglì jīběn huīfù le.',
            vi: 'Nghỉ ngơi hết cuối tuần, tinh lực của anh ấy cơ bản đã hồi phục.',
          },
        ],
      },
      {
        words: ['预防', '避免'],
        pinyins: ['yùfáng', 'bìmiǎn'],
        difference:
          '“预防” là chủ động có biện pháp từ trước để bệnh tật/sự cố không xảy ra; “避免” là né tránh, làm cách nào đó để khỏi gặp kết quả xấu.',
        examples: [
          {
            zh: '规律作息和均衡饮食能有效预防很多慢性病。',
            pinyin: 'Guīlǜ zuòxī hé jūnhéng yǐnshí néng yǒuxiào yùfáng hěn duō mànxìng bìng.',
            vi: 'Sinh hoạt đều đặn và ăn uống cân bằng giúp phòng ngừa hiệu quả nhiều bệnh mãn tính.',
          },
          {
            zh: '出门前查好路线，可以避免高峰期堵车。',
            pinyin: 'Chūmén qián cháhǎo lùxiàn, kěyǐ bìmiǎn gāofēngqī dǔchē.',
            vi: 'Xem kỹ đường trước khi ra ngoài có thể tránh kẹt xe giờ cao điểm.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Khái niệm “报复性熬夜” (thức khuya trả đũa) của giới trẻ',
      titleZh: '“报复性熬夜”与现代睡眠观念',
      content:
        'Những năm gần đây, cụm từ “报复性熬夜” rất phổ biến: ban ngày bận rộn và chịu áp lực nên đến tối dù rất buồn ngủ vẫn cố thức lướt điện thoại để “đòi lại thời gian cho riêng mình”. Nhận thức y học dự phòng hiện đại giúp nhiều người dần thay đổi sang ngủ đúng giờ và chú trọng giấc ngủ trưa ngắn.',
      tips: [
        'Người đi làm và học sinh ở Trung Quốc rất coi trọng “午睡” (ngủ trưa ngắn 15–30 phút) để nạp lại năng lượng.',
        'Trong giao tiếp quan tâm sức khỏe, người ta hay dặn nhau “早点休息，别熬夜” (nghỉ sớm nhé, đừng thức khuya).',
        'Khi nói muốn lấy lại nhịp sinh hoạt chuẩn, có thể dùng cụm “把作息调回来”.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ đúng điền vào chỗ trống: 长期昼夜颠倒会打乱___，让人白天头晕、晚上睡不着。',
        options: ['保健', '生物钟', '精力', '免疫'],
        answerIndex: 1,
        explanation: '“打乱生物钟” nghĩa là làm đảo lộn đồng hồ sinh học.',
      },
      {
        question: 'Câu nào sử dụng đúng từ “免得”?',
        options: [
          '他每天早起跑步，免得身体变得越来越健康。',
          '睡前把窗帘拉好，免得早上的阳光把你照醒。',
          '我多吃了一碗饭，免得特别喜欢这个菜。',
          '免得下周要考试，所以我提前复习。',
        ],
        answerIndex: 1,
        explanation: '“免得” đứng trước điều không mong muốn cần tránh (bị ánh nắng chiếu tỉnh giấc).',
      },
      {
        question: 'Chọn cặp từ phân biệt đúng: 身体___体力 / 皮肤细胞自我___。',
        options: ['修复 / 恢复', '恢复 / 修复', '预防 / 恢复', '避免 / 修复'],
        answerIndex: 1,
        explanation: '“恢复体力” (hồi phục lại thể lực) và “细胞自我修复” (tế bào tự sửa chữa, tái tạo).',
      },
      {
        question: '“哪怕……，也……” trong câu nào diễn đạt tự nhiên nhất?',
        options: [
          '哪怕只有十分钟，也要闭眼休息一下。',
          '哪怕昨天下雨了，所以我没去。',
          '哪怕你饿了，也饭吃饱了。',
          '哪怕他很高，也个子不错。',
        ],
        answerIndex: 0,
        explanation: '“哪怕只有十分钟，也要……” giả định mức độ rất nhỏ nhưng hành động vẫn được thực hiện.',
      },
      {
        question: 'Theo bài đọc, hậu quả lâu dài của việc thức khuya mỗi ngày một hai tiếng là gì?',
        options: [
          'Giúp trí nhớ ngày càng sắc bén hơn.',
          'Làm rối loạn đồng hồ sinh học, gây mệt mỏi, mất ngủ và yếu hệ miễn dịch.',
          'Khiến không cần tập thể dục vẫn luôn khỏe mạnh.',
          'Tăng tốc độ phục hồi của tế bào não.',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc chỉ rõ: “打乱生物钟，引起代谢紊乱，让人容易失眠、疲劳，甚至削弱免疫能力”.',
      },
    ],
  },

  // ==================== BÀI 15 ====================
  {
    id: 'hsk5-u15',
    level: 5,
    unit: 15,
    chapter: 3,
    chapterTitle: 'Văn học, Nghệ thuật & Nhân sinh',
    title: 'Nghề thủ công & Giá trị lao động',
    titleZh: '匠心精神让平凡工作闪闪发光',
    titlePinyin: 'Jiàngxīn jīngshén ràng píngfán gōngzuò shǎnshǎn fāguāng',
    description:
      'Trân trọng tinh thần tận tụy của người thợ thủ công, tìm thấy niềm tự hào và phẩm giá trong từng công đoạn lao động bình thường.',
    vocabulary: [
      {
        hanzi: '匠心',
        pinyin: 'jiàngxīn',
        meaning: 'tâm huyết và sự khéo léo của người thợ',
        pos: 'Danh từ',
        collocations: [
          { zh: '独具匠心', pinyin: 'dújù jiàngxīn', vi: 'sáng tạo độc đáo, khéo léo' },
          { zh: '匠心精神', pinyin: 'jiàngxīn jīngshén', vi: 'tinh thần người thợ tận tâm' },
        ],
        exampleZh: '这把看似朴素的木椅，每一处转角都体现了老木匠的匠心。',
        examplePinyin: 'Zhè bǎ kànsì pǔsù de mùyǐ, měi yí chù zhuǎnjiǎo dōu tǐxiàn le lǎo mùjiàng de jiàngxīn.',
        exampleVi: 'Chiếc ghế gỗ trông mộc mạc này, từng góc cạnh đều thể hiện tâm huyết khéo léo của người thợ mộc già.',
      },
      {
        hanzi: '执着',
        pinyin: 'zhízhuó',
        meaning: 'kiên định, say mê bền bỉ',
        pos: 'Tính từ',
        collocations: [
          { zh: '执着追求', pinyin: 'zhízhuó zhuīqiú', vi: 'kiên trì theo đuổi' },
          { zh: '对……执着', pinyin: 'duì... zhízhuó', vi: 'tận tâm, say mê với...' },
        ],
        exampleZh: '三十多年来，他始终对传统陶瓷釉色保持着近乎执着的热爱。',
        examplePinyin: 'Sānshí duō nián lái, tā shǐzhōng duì chuántǒng táocí yòusè bǎochí zhe jìnhū zhízhuó de rè’ài.',
        exampleVi: 'Hơn ba mươi năm qua, ông ấy luôn giữ tình yêu bền bỉ đến mức say mê với men gốm truyền thống.',
      },
      {
        hanzi: '打磨',
        pinyin: 'dǎmó',
        meaning: 'mài giũa, trau chuốt cẩn thận',
        pos: 'Động từ',
        collocations: [
          { zh: '反复打磨', pinyin: 'fǎnfù dǎmó', vi: 'mài giũa nhiều lần' },
          { zh: '打磨细节', pinyin: 'dǎmó xìjié', vi: 'trau chuốt từng chi tiết' },
        ],
        exampleZh: '好产品不是赶出来的，而是经过无数次试验和细节打磨而成的。',
        examplePinyin: 'Hǎo chǎnpǐn búshì gǎn chūlái de, érshì jīngguò wúshù cì shìyàn hé xìjié dǎmó ér chéng de.',
        exampleVi: 'Sản phẩm tốt không phải làm vội cho kịp mà được tạo nên từ vô số lần thử nghiệm và trau chuốt chi tiết.',
      },
      {
        hanzi: '精益求精',
        pinyin: 'jīngyì-qiújīng',
        meaning: 'tốt rồi vẫn muốn làm tốt hơn nữa',
        pos: 'Thành ngữ',
        collocations: [
          { zh: '态度精益求精', pinyin: 'tàidù jīngyì-qiújīng', vi: 'thái độ luôn cầu tiến, tỉ mỉ' },
          { zh: '追求精益求精', pinyin: 'zhuīqiú jīngyì-qiújīng', vi: 'hướng tới sự hoàn thiện tối đa' },
        ],
        exampleZh: '哪怕顾客看不见衣服内侧的针脚，她也坚持做到精益求精。',
        examplePinyin: 'Nǎpà gùkè kàn bújiàn yīfu nèicè de zhēnjiǎo, tā yě jiānchí zuòdào jīngyì-qiújīng.',
        exampleVi: 'Dù khách hàng không nhìn thấy đường kim bên trong áo, cô ấy vẫn kiên trì làm thật hoàn hảo.',
      },
      {
        hanzi: '技艺',
        pinyin: 'jìyì',
        meaning: 'tay nghề, kỹ nghệ',
        pos: 'Danh từ',
        collocations: [
          { zh: '传统技艺', pinyin: 'chuántǒng jìyì', vi: 'kỹ nghệ truyền thống' },
          { zh: '精湛技艺', pinyin: 'jīngzhàn jìyì', vi: 'tay nghề điêu luyện' },
        ],
        exampleZh: '越来越多年轻人愿意返乡拜师，学习濒临失传的手工技艺。',
        examplePinyin: 'Yuèláiyuè duō niánqīng rén yuànyì fǎnxiāng bàishī, xuéxí bīnlín shīchuán de shǒugōng jìyì.',
        exampleVi: 'Ngày càng nhiều bạn trẻ sẵn lòng về quê bái sư học những nghề thủ công đứng trước nguy cơ mai một.',
      },
      {
        hanzi: '工序',
        pinyin: 'gōngxù',
        meaning: 'công đoạn sản xuất',
        pos: 'Danh từ',
        collocations: [
          { zh: '复杂工序', pinyin: 'fùzá gōngxù', vi: 'công đoạn phức tạp' },
          { zh: '每道工序', pinyin: 'měi dào gōngxù', vi: 'mỗi công đoạn' },
        ],
        exampleZh: '制作一把高质量的油纸伞，需要经过七十多道手工工序。',
        examplePinyin: 'Zhìzuò yì bǎ gāo zhìliàng de yóuzhǐsǎn, xūyào jīngguò qīshí duō dào shǒugōng gōngxù.',
        exampleVi: 'Làm ra một chiếc ô giấy dầu chất lượng cao cần trải qua hơn bảy mươi công đoạn thủ công.',
      },
      {
        hanzi: '苛刻',
        pinyin: 'kēkè',
        meaning: 'khắt khe, cực kỳ nghiêm ngặt',
        pos: 'Tính từ',
        collocations: [
          { zh: '标准苛刻', pinyin: 'biāozhǔn kēkè', vi: 'tiêu chuẩn khắt khe' },
          { zh: '要求苛刻', pinyin: 'yāoqiú kēkè', vi: 'yêu cầu nghiêm ngặt' },
        ],
        exampleZh: '师傅对木材湿度的要求几乎苛刻，差一点都会全部重选。',
        examplePinyin: 'Shīfu duì mùcái shīdù de yāoqiú jīhū kēkè, chà yìdiǎn dōu huì quánbù chóngxuǎn.',
        exampleVi: 'Sư phụ yêu cầu độ ẩm của gỗ gần như khắt khe, lệch một chút là chọn lại hết.',
      },
      {
        hanzi: '粗糙',
        pinyin: 'cūcāo',
        meaning: 'thô ráp, cẩu thả, thiếu tinh tế',
        pos: 'Tính từ',
        collocations: [
          { zh: '做工粗糙', pinyin: 'zuògōng cūcāo', vi: 'gia công cẩu thả, thô' },
          { zh: '表面粗糙', pinyin: 'biǎomiàn cūcāo', vi: 'bề mặt thô ráp' },
        ],
        exampleZh: '虽然机器能迅速批量生产，但有些模仿品做工依然显得粗糙。',
        examplePinyin: 'Suīrán jīqì néng xùnsù pīliàng shēngchǎn, dàn yǒuxiē mófǎngpǐn zuògōng yīrán xiǎnde cūcāo.',
        exampleVi: 'Tuy máy móc có thể sản xuất hàng loạt rất nhanh nhưng một số món đồ nhái vẫn gia công thô ráp.',
      },
      {
        hanzi: '尊严',
        pinyin: 'zūnyán',
        meaning: 'phẩm giá, lòng tự trọng',
        pos: 'Danh từ',
        collocations: [
          { zh: '职业尊严', pinyin: 'zhíyè zūnyán', vi: 'lòng tự trọng nghề nghiệp' },
          { zh: '维护尊严', pinyin: 'wéihù zūnyán', vi: 'giữ gìn phẩm giá' },
        ],
        exampleZh: '任何一份靠双手踏实付出的工作，都值得尊重，也都有自己的尊严。',
        examplePinyin: 'Rènhé yí fèn kào shuāngshǒu tàshi fùchū de gōngzuò, dōu zhídé zūnzhòng, yě dōu yǒu zìjǐ de zūnyán.',
        exampleVi: 'Bất kỳ công việc nào làm bằng đôi tay chân chính đều đáng tôn trọng và có phẩm giá riêng.',
      },
      {
        hanzi: '脚踏实地',
        pinyin: 'jiǎotà-shídì',
        meaning: 'chân thật, làm việc chắc chắn từng bước',
        pos: 'Thành ngữ',
        collocations: [
          { zh: '脚踏实地做事', pinyin: 'jiǎotà-shídì zuòshì', vi: 'làm việc thực tế, chắc chắn' },
          { zh: '踏实肯干', pinyin: 'tàshi kěngàn', vi: 'chịu khó, chắc chắn' },
        ],
        exampleZh: '想在任何一个行业真正站稳脚跟，都离不开脚踏实地的长期努力。',
        examplePinyin: 'Xiǎng zài rènhé yígè hángyè zhēnzhèng zhànwěn jiǎogēn, dōu líbukāi jiǎotà-shídì de chángqī nǔlì.',
        exampleVi: 'Muốn thật sự đứng vững trong bất kỳ ngành nghề nào cũng không thể thiếu nỗ lực thực tế dài lâu.',
      },
      {
        hanzi: '敬业',
        pinyin: 'jìngyè',
        meaning: 'tận tụy, có trách nhiệm với nghề',
        pos: 'Tính từ',
        collocations: [
          { zh: '敬业精神', pinyin: 'jìngyè jīngshén', vi: 'tinh thần tận tụy với nghề' },
          { zh: '认真敬业', pinyin: 'rènzhēn jìngyè', vi: 'nghiêm túc và tận tâm' },
        ],
        exampleZh: '这位维修师傅虽然工作平凡，却因为敬业靠谱赢得了全小区居民的信赖。',
        examplePinyin: 'Zhè wèi wéixiū shīfu suīrán gōngzuò píngfán, què yīnwèi jìngyè kàopǔ yíngdé le quán xiǎoqū jūmín de xìnlài.',
        exampleVi: 'Bác thợ sửa chữa này tuy công việc bình thường nhưng vì tận tụy và đáng tin nên được cả khu phố tin tưởng.',
      },
      {
        hanzi: '闪耀',
        pinyin: 'shǎnyào',
        meaning: 'tỏa sáng, lấp lánh',
        pos: 'Động từ',
        collocations: [
          { zh: '闪耀光芒', pinyin: 'shǎnyào guāngmáng', vi: 'tỏa ra ánh hào quang' },
          { zh: '闪耀着……', pinyin: 'shǎnyào zhe...', vi: 'tỏa sáng nét...' },
        ],
        exampleZh: '每一件经得起时间检验的作品，都闪耀着普通劳动者的智慧。',
        examplePinyin: 'Měi yí jiàn jīngdeqǐ shíjiān jiǎnyàn de zuòpǐn, dōu shǎnyào zhe pǔtōng láodòngzhě de zhìhuì.',
        exampleVi: 'Mỗi tác phẩm đứng vững trước thử thách thời gian đều tỏa sáng trí tuệ của người lao động bình thường.',
      },
    ],
    grammar: [
      {
        pattern: '并非……，而是……',
        title: 'Bác bỏ nhận định sai và khẳng định bản chất đúng',
        explanation:
          '“并非” mang sắc thái trang trọng hơn “并不是”, dùng để chỉnh lại cách hiểu chưa chính xác và đưa ra vế đúng sau “而是”.',
        examples: [
          {
            zh: '匠心精神并非守旧，而是把每一件普通的事做到更好。',
            pinyin: 'Jiàngxīn jīngshén bìngfēi shǒujiù, érshì bǎ měi yí jiàn pǔtōng de shì zuòdào gèng hǎo.',
            vi: 'Tinh thần người thợ không phải là bảo thủ, mà là làm mọi việc bình thường trở nên tốt hơn nữa.',
          },
          {
            zh: '这份荣誉并非偶然，而是他二十年脚踏实地打磨的结果。',
            pinyin: 'Zhè fèn róngyù bìngfēi ǒurán, érshì tā èrshí nián jiǎotà-shídì dǎmó de jiéguǒ.',
            vi: 'Danh dự này không phải ngẫu nhiên mà là kết quả hai mươi năm bền bỉ trau chuốt của anh ấy.',
          },
        ],
        commonMistake:
          'Không đặt thêm “不” sau “并非”; bản thân “并非” đã mang nghĩa phủ định (“không phải là”).',
      },
      {
        pattern: '无不……',
        title: 'Phủ định kép nhấn mạnh tất cả đều như vậy',
        explanation:
          '“无不” nghĩa là “không ai/không thứ gì không...”, thường dùng trong văn viết để khen ngợi hoặc khẳng định sự đồng thuận rộng rãi.',
        examples: [
          {
            zh: '看到修复后的古画，在场观众无不为匠人的技艺惊叹。',
            pinyin: 'Kàndào xiūfù hòu de gǔhuà, zàichǎng guānzhòng wúbù wèi jiàngrén de jìyì jīngtàn.',
            vi: 'Nhìn bức tranh cổ sau khi phục chế, khán giả có mặt không ai là không trầm trồ trước tay nghề của người thợ.',
          },
          {
            zh: '每道工序无不体现着她对质量的苛刻要求。',
            pinyin: 'Měi dào gōngxù wúbù tǐxiàn zhe tā duì zhìliàng de kēkè yāoqiú.',
            vi: 'Từng công đoạn đều thể hiện rõ yêu cầu khắt khe của cô ấy đối với chất lượng.',
          },
        ],
        commonMistake:
          '“无不” mang sắc thái khẳng định toàn bộ, chỉ dùng trong văn trang trọng hoặc bình luận, ít dùng khi tán gẫu ngắn.',
      },
      {
        pattern: '谈不上……，只是……',
        title: 'Cách nói khiêm tốn khi được khen ngợi',
        explanation:
          'Dùng để tự khiêm: “chẳng dám gọi là..., chỉ là...” giúp lời nói tự nhiên, nhã nhặn đậm chất giao tiếp Á Đông.',
        examples: [
          {
            zh: '我谈不上什么大师，只是喜欢把每件小事认真做好。',
            pinyin: 'Wǒ tán búshàng shénme dàshī, zhǐshì xǐhuan bǎ měi jiàn xiǎoshì rènzhēn zuòhǎo.',
            vi: 'Tôi chẳng dám nhận là bậc thầy gì đâu, chỉ thích làm tử tế từng việc nhỏ thôi.',
          },
          {
            zh: '这手艺谈不上高深，只是重复了几十年，手熟罢了。',
            pinyin: 'Zhè shǒuyì tán búshàng gāoshēn, zhǐshì chóngfù le jǐshí nián, shǒu shú bàle.',
            vi: 'Tay nghề này chẳng nói được là cao siêu, chỉ là lặp lại mấy chục năm nên quen tay thôi.',
          },
        ],
        commonMistake:
          'Tránh nhầm giữa “谈不上” (chưa đạt tới mức) với “谈不起” (không đủ khả năng bàn tới).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Tham quan xưởng làm gốm thủ công',
        speaker: '吴迪',
        zh: '哇，这个茶壶手感太好了，完全不像工厂批量生产的那样粗糙。',
        pinyin: 'Wa, zhège cháhú shǒugǎn tài hǎo le, wánquán búxiàng gōngchǎng pīliàng shēngchǎn de nàyàng cūcāo.',
        vi: 'Ồ, chiếc ấm trà này cầm thích tay quá, hoàn toàn không thô ráp như hàng sản xuất đại trà ở nhà máy.',
      },
      {
        scene: 'Tình huống 1 · Tham quan xưởng làm gốm thủ công',
        speaker: '赵师傅',
        zh: '谈不上有多完美，只是从选土到烧制要经过十几道工序，每一步我都得亲自打磨。',
        pinyin: 'Tán búshàng yǒu duō wánměi, zhǐshì cóng xuǎntǔ dào shāozhì yào jīngguò shíjǐ dào gōngxù, měi yí bù wǒ dōu děi qīnzì dǎmó.',
        vi: 'Chẳng dám nói là hoàn hảo đâu, chỉ là từ chọn đất đến nung phải qua mười mấy công đoạn, bước nào tôi cũng tự tay trau chuốt.',
      },
      {
        scene: 'Tình huống 1 · Tham quan xưởng làm gốm thủ công',
        speaker: '吴迪',
        zh: '听说您对釉色的要求非常苛刻，稍有偏差就直接重做？',
        pinyin: 'Tīngshuō nín duì yòusè de yāoqiú fēicháng kēkè, shāo yǒu piānchā jiù zhíjiē chóngzuò?',
        vi: 'Nghe nói bác yêu cầu màu men cực kỳ khắt khe, lệch chút là làm lại ngay à?',
      },
      {
        scene: 'Tình huống 1 · Tham quan xưởng làm gốm thủ công',
        speaker: '赵师傅',
        zh: '做手艺的人嘛，精益求精不是为了卖高价，而是为了对得起这份职业尊严。',
        pinyin: 'Zuò shǒuyì de rén ma, jīngyì-qiújīng búshì wèile mài gāojià, érshì wèile duìdeqǐ zhè fèn zhíyè zūnyán.',
        vi: 'Người làm nghề thủ công mà, luôn làm kỹ hơn không phải để bán giá cao, mà để xứng với lòng tự trọng nghề nghiệp.',
      },
      {
        scene: 'Tình huống 2 · Suy ngẫm sau buổi tham quan',
        speaker: '吴迪',
        zh: '参观完才明白，参观者无不被师傅的执着和技艺打动。',
        pinyin: 'Cānguān wán cái míngbai, cānguānzhě wúbù bèi shīfu de zhízhuó hé jìyì dǎdòng.',
        vi: 'Tham quan xong mới hiểu, khách đến xem ai cũng xúc động trước sự bền bỉ và tay nghề của bác thợ.',
      },
      {
        scene: 'Tình huống 2 · Suy ngẫm sau buổi tham quan',
        speaker: '方琳',
        zh: '是啊，匠心精神并非只能留在古董店里。不管做什么工作，只要敬业又脚踏实地，平凡岗位也会闪耀。',
        pinyin: 'Shì a, jiàngxīn jīngshén bìngfēi zhǐnéng liú zài gǔdǒngdiàn lǐ. Bùguǎn zuò shénme gōngzuò, zhǐyào jìngyè yòu jiǎotà-shídì, píngfán gǎngwèi yě huì shǎnyào.',
        vi: 'Đúng thế, tinh thần người thợ đâu chỉ nằm trong tiệm đồ cổ. Dù làm công việc gì, chỉ cần tận tụy và thực tế chắc chắn thì vị trí bình thường cũng sẽ tỏa sáng.',
      },
    ],
    readingPassage: {
      title: '把平凡做到不凡',
      zh: '提到“匠心”，许多人往往会联想到博物馆里的古董或偏远村落的老手艺。其实，匠心并非只属于传统行业，而是一种对待工作的执着态度。无论是一位修表师在放大镜下反复打磨零件，还是一名普通厨师对火候近乎苛刻的把控，他们都懂得在每一道工序里追求精益求精。正是这种不敷衍、不粗糙的敬业精神，让原本平凡的劳动拥有了令人敬佩的尊严。面对浮躁的快节奏社会，愿意慢下来、脚踏实地守住专业底线的人显得尤为珍贵。时间自然会让每一份精湛的技艺闪耀出动人的光芒，而看到这些用心作品的人，无不为其背后的耐心与坚持赞叹不已。',
      pinyin:
        'Tídào “jiàngxīn”, xǔduō rén wǎngwǎng huì liánxiǎng dào bówùguǎn lǐ de gǔdǒng huò piānyuǎn cūnluò de lǎo shǒuyì. Qíshí, jiàngxīn bìngfēi zhǐ shǔyú chuántǒng hángyè, érshì yì zhǒng duìdài gōngzuò de zhízhuó tàidù. Wúlùn shì yí wèi xiūbiǎoshī zài fàngdàjìng xià fǎnfù dǎmó língjiàn, háishi yì míng pǔtōng chúshī duì huǒhòu jìnhū kēkè de bǎkòng, tāmen dōu dǒngde zài měi yí dào gōngxù lǐ zhuīqiú jīngyì-qiújīng. Zhèngshì zhè zhǒng bù fūyǎn, bù cūcāo de jìngyè jīngshén, ràng yuánběn píngfán de láodòng yōngyǒu le lìngrén jìngpèi de zūnyán. Miànduì fúzào de kuài jiézòu shèhuì, yuànyì màn xiàlái, jiǎotà-shídì shǒuzhù zhuānyè dǐxiàn de rén xiǎnde yóuwéi zhēnguì. Shíjiān zìrán huì ràng měi yí fèn jīngzhàn de jìyì shǎnyào chū dòngrén de guāngmáng, ér kàndào zhèxiē yòngxīn zuòpǐn de rén, wúbù wèi qí bèihòu de nàixīn yǔ jiānchí zàntàn bùyǐ.',
      vi: 'Nhắc tới “tinh thần người thợ”, nhiều người thường liên tưởng đến đồ cổ trong bảo tàng hay nghề thủ công xưa ở làng xa. Thật ra, tinh thần ấy không chỉ thuộc về ngành truyền thống mà là thái độ bền bỉ đối với công việc. Dù là người thợ sửa đồng hồ mài giũa từng linh kiện dưới kính lúp hay người đầu bếp bình thường kiểm soát lửa nấu khắt khe, họ đều biết hướng tới sự hoàn thiện trong từng công đoạn. Chính sự tận tụy không qua loa, không cẩu thả đó giúp công việc bình thường mang phẩm giá đáng nể. Giữa xã hội nhanh vội và nóng nảy, những người sẵn lòng chậm lại và vững bước giữ chuẩn mực nghề nghiệp lại càng trở nên đáng quý. Thời gian sẽ tự khắc khiến mọi tay nghề điêu luyện tỏa sáng rực rỡ, và bất cứ ai ngắm nhìn những tác phẩm tâm huyết ấy đều không khỏi trầm trồ mãi trước sự kiên nhẫn và bền bỉ phía sau.',
      questions: [
        {
          question: 'Theo bài đọc, bản chất của “匠心” là gì?',
          options: [
            'Chỉ là kỹ thuật làm đồ cổ trong bảo tàng.',
            'Một thái độ kiên định, cầu toàn và không qua loa trong công việc.',
            'Cách sản xuất thật nhanh để tối đa hóa lợi nhuận.',
            'Việc từ chối sử dụng mọi công cụ hiện đại.',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc khẳng định: “匠心并非只属于传统行业，而是一种对待工作的执着态度”.',
        },
        {
          question: 'Điều gì khiến công việc bình thường trở nên có “phẩm giá đáng nể”?',
          options: [
            'Mức lương cao nhất công ty.',
            'Sự nổi tiếng trên mạng xã hội.',
            'Tinh thần tận tụy, không qua loa và không cẩu thả.',
            'Làm việc ở những thành phố lớn nhất.',
          ],
          answerIndex: 2,
          explanation: 'Đoạn văn viết: “正是这种不敷衍、不粗糙的敬业精神，让原本平凡的劳动拥有了令人敬佩的尊严”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['执着', '顽固'],
        pinyins: ['zhízhuó', 'wángù'],
        difference:
          '“执着” thường mang nghĩa tích cực hoặc trung tính (kiên định theo đuổi lý tưởng, nghệ thuật); “顽固” mang nghĩa tiêu cực (bảo thủ, ngoan cố, không chịu lắng nghe).',
        examples: [
          {
            zh: '她对修复古籍有着非常执着的信念。',
            pinyin: 'Tā duì xiūfù gǔjí yǒuzhe fēicháng zhízhuó de xìnniàn.',
            vi: 'Cô ấy có niềm tin vô cùng bền bỉ đối với việc phục chế sách cổ.',
          },
          {
            zh: '他态度太顽固了，根本听不进别人的建议。',
            pinyin: 'Tā tàidù tài wángù le, gēnběn tīng bú jìn biérén de jiànyì.',
            vi: 'Thái độ của anh ta quá ngoan cố, hoàn toàn không nghe lọt góp ý của người khác.',
          },
        ],
      },
      {
        words: ['苛刻', '严格'],
        pinyins: ['kēkè', 'yángé'],
        difference:
          '“严格” là nghiêm khắc đúng chuẩn mực (trung tính/tích cực); “苛刻” là khắt khe đến mức cực đoan, khó tính quá mức (có thể dùng nhấn mạnh tiêu chuẩn chất lượng rất cao).',
        examples: [
          {
            zh: '老师对作业格式的要求十分严格。',
            pinyin: 'Lǎoshī duì zuòyè géshì de yāoqiú shífēn yángé.',
            vi: 'Thầy giáo yêu cầu rất nghiêm ngặt về định dạng bài tập.',
          },
          {
            zh: '这份合同的条件太苛刻，几乎没有合作空间。',
            pinyin: 'Zhè fèn hétong de tiáojiàn tài kēkè, jīhū méiyǒu hézuò kōngjiān.',
            vi: 'Điều kiện của bản hợp đồng này quá khắt khe, gần như không còn không gian hợp tác.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Di sản phi vật thể (非遗) và thế hệ nghệ nhân trẻ',
      titleZh: '非遗传承与年轻匠人',
      content:
        'Ở Trung Quốc, các nghề thủ công truyền thống như thêu Tô Châu, sơn mài, gốm Cảnh Đức Trấn hay làm giấy Tuyên đều thuộc nhóm “非物质文化遗产” (gọi tắt là “非遗” — di sản văn hóa phi vật thể). Nhờ mạng xã hội và video ngắn, nhiều nghệ nhân trẻ đã đưa nghề cổ đến gần giới trẻ bằng sản phẩm ứng dụng hiện đại.',
      tips: [
        'Cụm “大国工匠” thường dùng để tôn vinh những thợ lành nghề có trình độ xuất sắc trong cả thủ công lẫn công nghiệp.',
        'Khi khen một món đồ được làm khéo léo, bạn có thể nói “做工很精致” (gia công rất tinh xảo) hoặc “很有质感” (chất lượng cầm rất thích).',
        'Trong phỏng vấn việc làm, “脚踏实地” là phẩm chất thường được nhà tuyển dụng đánh giá cao.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ đối nghĩa với “精致” trong mô tả chất lượng sản phẩm:',
        options: ['执着', '粗糙', '敬业', '闪耀'],
        answerIndex: 1,
        explanation: '“粗糙” (thô ráp, cẩu thả) trái nghĩa với “精致” (tinh xảo, tỉ mỉ).',
      },
      {
        question: 'Thành ngữ nào mô tả thái độ “đã tốt rồi vẫn muốn làm hoàn thiện hơn nữa”?',
        options: ['脚踏实地', '精益求精', '独具匠心', '随声附和'],
        answerIndex: 1,
        explanation: '“精益求精” nghĩa là càng giỏi càng trau chuốt để đạt mức tốt hơn.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc khiêm tốn “谈不上……，只是……”?',
        options: [
          '我谈不上什么专家，只是多研究了几年而已。',
          '我谈不上昨天去北京，只是坐高铁。',
          '他谈不上很高兴，只是生气了。',
          '谈不上这个菜好吃，非常贵。',
        ],
        answerIndex: 0,
        explanation: '“谈不上……” dùng để khiêm tốn phủ nhận một danh xưng hay đánh giá cao.',
      },
      {
        question: 'Điểm khác nhau chính giữa “执着” và “顽固” là gì?',
        options: [
          '“执着” thường thiên về bền bỉ tích cực; “顽固” thiên về ngoan cố, không chịu lắng nghe.',
          '“顽固” luôn dùng khen nghệ nhân giỏi.',
          'Hai từ dùng thay thế hoàn toàn trong mọi hoàn cảnh.',
          '“执着” là danh từ, “顽固” là động từ.',
        ],
        answerIndex: 0,
        explanation: 'Ta khen “执着追求梦想” nhưng chê “态度太顽固”.',
      },
      {
        question: 'Theo bài đọc, tinh thần “匠心” tồn tại ở đâu?',
        options: [
          'Chỉ trong bảo tàng đồ cổ.',
          'Chỉ ở các làng nghề thủ công hẻo lánh.',
          'Ở bất kỳ ngành nghề nào có thái độ bền bỉ, tỉ mỉ và tận tụy.',
          'Chỉ ở những công việc không dùng máy móc.',
        ],
        answerIndex: 2,
        explanation: 'Đoạn văn khẳng định: “匠心并非只属于传统行业，而是一种对待工作的执着态度”.',
      },
    ],
  },

  // ==================== BÀI 16 ====================
  {
    id: 'hsk5-u16',
    level: 5,
    unit: 16,
    chapter: 4,
    chapterTitle: 'Khoa học, Kinh doanh & Toàn cầu',
    title: 'Đàm phán thương mại & Chữ tín',
    titleZh: '诚信是长期商业合作的基石',
    titlePinyin: 'Chéngxìn shì chángqī shāngyè hézuò de jīshí',
    description:
      'Làm chủ vốn từ thương lượng hợp đồng, xử lý bất đồng lợi ích và xây dựng uy tín bền vững trong hợp tác kinh doanh.',
    vocabulary: [
      {
        hanzi: '诚信',
        pinyin: 'chéngxìn',
        meaning: 'sự thành thật và giữ chữ tín',
        pos: 'Danh từ / Tính từ',
        collocations: [
          { zh: '讲究诚信', pinyin: 'jiǎngjiu chéngxìn', vi: 'coi trọng chữ tín' },
          { zh: '诚信经营', pinyin: 'chéngxìn jīngyíng', vi: 'kinh doanh trung thực' },
        ],
        exampleZh: '短期利润固然诱人，但企业想走得远，必须坚持诚信经营。',
        examplePinyin: 'Duǎnqī lìrùn gùrán yòurén, dàn qǐyè xiǎng zǒude yuǎn, bìxū jiānchí chéngxìn jīngyíng.',
        exampleVi: 'Lợi nhuận ngắn hạn tuy hấp dẫn nhưng doanh nghiệp muốn đi xa thì phải giữ vững việc kinh doanh trung thực.',
      },
      {
        hanzi: '谈判',
        pinyin: 'tánpàn',
        meaning: 'đàm phán, thương lượng',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '商业谈判', pinyin: 'shāngyè tánpàn', vi: 'đàm phán thương mại' },
          { zh: '谈判破裂', pinyin: 'tánpàn pòliè', vi: 'đàm phán đổ vỡ' },
        ],
        exampleZh: '为了下周的合同谈判，市场团队提前准备了三套备用方案。',
        examplePinyin: 'Wèile xià zhōu de hétong tánpàn, shìchǎng tuánduì tíqián zhǔnbèi le sān tào bèiyòng fāng’àn.',
        exampleVi: 'Để chuẩn bị cho cuộc đàm phán hợp đồng tuần tới, đội thị trường đã soạn sẵn ba phương án dự phòng.',
      },
      {
        hanzi: '筹码',
        pinyin: 'chóumǎ',
        meaning: 'lợi thế mặc cả, quân bài đàm phán',
        pos: 'Danh từ',
        collocations: [
          { zh: '谈判筹码', pinyin: 'tánpàn chóumǎ', vi: 'lợi thế đàm phán' },
          { zh: '增加筹码', pinyin: 'zēngjiā chóumǎ', vi: 'gia tăng lợi thế mặc cả' },
        ],
        exampleZh: '掌握核心技术，才是我们在国际谈判中最有力的筹码。',
        examplePinyin: 'Zhǎngwò héxīn jìshù, cái shì wǒmen zài guójì tánpàn zhōng zuì yǒulì de chóumǎ.',
        exampleVi: 'Nắm vững công nghệ cốt lõi mới là lợi thế mạnh nhất của chúng ta trên bàn đàm phán quốc tế.',
      },
      {
        hanzi: '妥协',
        pinyin: 'tuǒxié',
        meaning: 'thỏa hiệp, nhượng bộ',
        pos: 'Động từ',
        collocations: [
          { zh: '做出妥协', pinyin: 'zuòchū tuǒxié', vi: 'đưa ra sự nhượng bộ' },
          { zh: '互相妥协', pinyin: 'hùxiāng tuǒxié', vi: 'nhượng bộ lẫn nhau' },
        ],
        exampleZh: '就双方核心原则而言，我们可以讨论细节，但绝不轻易妥协。',
        examplePinyin: 'Jiù shuāngfāng héxīn yuánzé ér yán, wǒmen kěyǐ tǎolùn xìjié, dàn jué bù qīngyì tuǒxié.',
        exampleVi: 'Xét trên nguyên tắc cốt lõi của hai bên, ta có thể bàn chi tiết nhưng tuyệt đối không dễ dàng nhượng bộ.',
      },
      {
        hanzi: '共赢',
        pinyin: 'gòngyíng',
        meaning: 'đôi bên cùng có lợi',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '互利共赢', pinyin: 'hùlì gòngyíng', vi: 'cùng có lợi' },
          { zh: '实现共赢', pinyin: 'shíxiàn gòngyíng', vi: 'đạt được hợp tác cùng thắng' },
        ],
        exampleZh: '只顾着压低对方价格的合作很难长久，互利共赢才是最佳选择。',
        examplePinyin: 'Zhǐ gùzhe yādī duìfāng jiàgé de hézuò hěn nán chángjiǔ, hùlì gòngyíng cái shì zuìjiā xuǎnzé.',
        exampleVi: 'Sự hợp tác chỉ chăm chăm ép giá đối phương khó bền lâu; đôi bên cùng có lợi mới là lựa chọn tốt nhất.',
      },
      {
        hanzi: '条款',
        pinyin: 'tiáokuǎn',
        meaning: 'điều khoản (hợp đồng, quy định)',
        pos: 'Danh từ',
        collocations: [
          { zh: '合同条款', pinyin: 'hétong tiáokuǎn', vi: 'điều khoản hợp đồng' },
          { zh: '修改条款', pinyin: 'xiūgǎi tiáokuǎn', vi: 'sửa đổi điều khoản' },
        ],
        exampleZh: '签字之前，务必逐字核对付款周期和售后责任等关键条款。',
        examplePinyin: 'Qiānzì zhīqián, wùbì zhúzì héduì fùkuǎn zhōuqī hé shòuhòu zérèn děng guānjiàn tiáokuǎn.',
        exampleVi: 'Trước khi ký, nhất định phải kiểm tra từng chữ các điều khoản then chốt như chu kỳ thanh toán và trách nhiệm hậu mãi.',
      },
      {
        hanzi: '履约',
        pinyin: 'lǚyuē',
        meaning: 'thực hiện đúng hợp đồng',
        pos: 'Động từ',
        collocations: [
          { zh: '按时履约', pinyin: 'ànshí lǚyuē', vi: 'thực hiện hợp đồng đúng hạn' },
          { zh: '履约能力', pinyin: 'lǚyuē nénglì', vi: 'năng lực thực thi hợp đồng' },
        ],
        exampleZh: '即使原材料涨价，这家供应商依然选择按原价履约，赢得了高度信任。',
        examplePinyin: 'Jíshǐ yuáncáiliào zhǎngjià, zhè jiā gōngyìngshāng yīrán xuǎnzé àn yuánjià lǚyuē, yíngdé le gāodù xìnrèn.',
        exampleVi: 'Dù nguyên liệu tăng giá, nhà cung cấp này vẫn chọn giao đúng giá cũ, giành được niềm tin lớn.',
      },
      {
        hanzi: '违约',
        pinyin: 'wéiyuē',
        meaning: 'vi phạm hợp đồng',
        pos: 'Động từ',
        collocations: [
          { zh: '违约责任', pinyin: 'wéiyuē zérèn', vi: 'trách nhiệm khi vi phạm hợp đồng' },
          { zh: '单方违约', pinyin: 'dānfāng wéiyuē', vi: 'đơn phương phá hợp đồng' },
        ],
        exampleZh: '合同里明确写着，若未能按期交付，违约方须承担相应赔偿。',
        examplePinyin: 'Hétong lǐ míngquè xiězhe, ruò wèinéng ànqī jiāofù, wéiyuēfāng xū chéngdān xiāngyìng péicháng.',
        exampleVi: 'Trong hợp đồng ghi rõ nếu không giao đúng hạn, bên vi phạm phải chịu bồi thường tương ứng.',
      },
      {
        hanzi: '信誉',
        pinyin: 'xìnyù',
        meaning: 'uy tín',
        pos: 'Danh từ',
        collocations: [
          { zh: '商业信誉', pinyin: 'shāngyè xìnyù', vi: 'uy tín thương mại' },
          { zh: '损害信誉', pinyin: 'sǔnhài xìnyù', vi: 'làm tổn hại uy tín' },
        ],
        exampleZh: '信誉需要多年积累，可一旦失信，几天之内就可能彻底崩塌。',
        examplePinyin: 'Xìnyù xūyào duō nián jīlěi, kě yídàn shīxìn, jǐ tiān zhīnèi jiù kěnéng chèdǐ bēngtā.',
        exampleVi: 'Uy tín cần nhiều năm gây dựng, nhưng hễ thất tín thì chỉ vài ngày là có thể sụp đổ hoàn toàn.',
      },
      {
        hanzi: '分歧',
        pinyin: 'fēnqí',
        meaning: 'bất đồng quan điểm',
        pos: 'Danh từ',
        collocations: [
          { zh: '存在分歧', pinyin: 'cúnzài fēnqí', vi: 'tồn tại bất đồng' },
          { zh: '化解分歧', pinyin: 'huàjiě fēnqí', vi: 'hóa giải bất đồng' },
        ],
        exampleZh: '谈判过程中出现分歧很正常，关键在于双方是否愿意坦诚沟通。',
        examplePinyin: 'Tánpàn guòchéng zhōng chūxiàn fēnqí hěn zhèngcháng, guānjiàn zàiyú shuāngfāng shìfǒu yuànyì tǎnchéng gōutōng.',
        exampleVi: 'Trong lúc đàm phán nảy sinh bất đồng là bình thường, mấu chốt là hai bên có sẵn lòng trao đổi thẳng thắn hay không.',
      },
      {
        hanzi: '承诺',
        pinyin: 'chéngnuò',
        meaning: 'cam kết, lời hứa',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '兑现承诺', pinyin: 'duìxiàn chéngnuò', vi: 'thực hiện lời cam kết' },
          { zh: '郑重承诺', pinyin: 'zhèngzhòng chéngnuò', vi: 'cam kết trang trọng' },
        ],
        exampleZh: '在客户面前不要轻易许诺，但一旦作出承诺就必须按时兑现。',
        examplePinyin: 'Zài kèhù miànqián búyào qīngyì xǔnuò, dàn yídàn zuòchū chéngnuò jiù bìxū ànshí duìxiàn.',
        exampleVi: 'Trước mặt khách hàng đừng dễ dàng hứa suông, nhưng đã cam kết thì phải thực hiện đúng hạn.',
      },
      {
        hanzi: '基石',
        pinyin: 'jīshí',
        meaning: 'nền tảng vững chắc, viên đá nền',
        pos: 'Danh từ',
        collocations: [
          { zh: '合作基石', pinyin: 'hézuò jīshí', vi: 'nền tảng hợp tác' },
          { zh: '重要基石', pinyin: 'zhòngyào jīshí', vi: 'nền móng quan trọng' },
        ],
        exampleZh: '透明的规则与相互信任，是任何跨国伙伴关系的基石。',
        examplePinyin: 'Tòumíng de guīzé yǔ xiānghù xìnrèn, shì rènhé kuàguó huǒbàn guānxì de jīshí.',
        exampleVi: 'Quy tắc minh bạch và sự tin tưởng lẫn nhau là nền tảng của mọi mối quan hệ đối tác xuyên quốc gia.',
      },
    ],
    grammar: [
      {
        pattern: '固然……，但……',
        title: 'Thừa nhận một mặt có thật rồi chuyển sang nhấn mạnh mặt quan trọng hơn',
        explanation:
          '“固然” dùng để công nhận sự thật ở vế đầu (thường là ưu điểm hoặc tình huống dễ thấy), còn vế sau nêu mặt đáng lưu ý hơn.',
        examples: [
          {
            zh: '价格固然重要，但稳定的品质和信誉才是长期合作的关键。',
            pinyin: 'Jiàgé gùrán zhòngyào, dàn wěndìng de pǐnzhì hé xìnyù cái shì chángqī hézuò de guānjiàn.',
            vi: 'Giá cả đúng là quan trọng, nhưng chất lượng ổn định và uy tín mới là mấu chốt hợp tác lâu dài.',
          },
          {
            zh: '强硬谈判固然能争取短期优势，却可能影响今后的信任。',
            pinyin: 'Qiángyìng tánpàn gùrán néng zhēngqǔ duǎnqī yōushì, què kěnéng yǐngxiǎng jīnhòu de xìnrèn.',
            vi: 'Đàm phán cứng rắn tuy giành được lợi thế ngắn hạn nhưng có thể ảnh hưởng niềm tin sau này.',
          },
        ],
        commonMistake:
          'Vế sau không nhất thiết phải dùng “但”, có thể thay bằng “不过”, “可是” hoặc “却” tùy sắc thái chuyển ý.',
      },
      {
        pattern: '就……而言',
        title: 'Giới hạn phạm vi đánh giá hoặc góc nhìn',
        explanation:
          'Cấu trúc trang trọng trong báo cáo và thương mại, nghĩa là “xét riêng về mặt... mà nói”.',
        examples: [
          {
            zh: '就目前的市场行情而言，这份报价已经相当合理了。',
            pinyin: 'Jiù mùqián de shìchǎng hángqíng ér yán, zhè fèn bàojià yǐjīng xiāngdāng hélǐ le.',
            vi: 'Xét theo mặt bằng thị trường hiện nay, báo giá này đã khá hợp lý rồi.',
          },
          {
            zh: '就长远发展而言，违约带来的信誉损失远远超过眼前的赔款。',
            pinyin: 'Jiù chángyuǎn fāzhǎn ér yán, wéiyuē dàilái de xìnyù sǔnshī yuǎnyuǎn chāoguò yǎnqián de péikuǎn.',
            vi: 'Xét về phát triển lâu dài, thiệt hại uy tín do phá hợp đồng lớn hơn nhiều so với tiền bồi thường trước mắt.',
          },
        ],
        commonMistake:
          'Không bỏ sót “而言” ở cuối cụm; có thể dùng “对……来说” khi nói chuyện đời thường hơn.',
      },
      {
        pattern: '免不了……',
        title: 'Nêu việc khó tránh khỏi trong thực tế',
        explanation:
          '“免不了” đứng trước động từ hoặc danh từ để diễn đạt một trở ngại, sai sót hoặc tình huống tất yếu sẽ xảy ra.',
        examples: [
          {
            zh: '大型项目合作中，双方免不了会在预算细节上产生分歧。',
            pinyin: 'Dàxíng xiàngmù hézuò zhōng, shuāngfāng miǎnbuliǎo huì zài yùsuàn xìjié shàng chǎnshēng fēnqí.',
            vi: 'Trong hợp tác dự án lớn, hai bên khó tránh khỏi phát sinh bất đồng về chi tiết ngân sách.',
          },
          {
            zh: '第一次跨国谈判，紧张情绪总是免不了的。',
            pinyin: 'Dì-yī cì kuàguó tánpàn, jǐnzhāng qíngxù zǒngshì miǎnbuliǎo de.',
            vi: 'Lần đầu đàm phán xuyên quốc gia, cảm giác căng thẳng luôn khó tránh khỏi.',
          },
        ],
        commonMistake:
          '“免不了” thường nói về điều bất tiện hoặc thách thức tự nhiên; không dùng cho điều may mắn rõ rệt.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Trao đổi nội bộ trước buổi đàm phán',
        speaker: '高翔',
        zh: '对手这次报价很低，我们手里还有什么筹码能留住这个大客户？',
        pinyin: 'Duìshǒu zhè cì bàojià hěn dī, wǒmen shǒulǐ hái yǒu shénme chóumǎ néng liúzhù zhège dà kèhù?',
        vi: 'Đối thủ lần này báo giá thấp quá, trong tay mình còn lợi thế nào để giữ khách hàng lớn này không?',
      },
      {
        scene: 'Tình huống 1 · Trao đổi nội bộ trước buổi đàm phán',
        speaker: '沈露',
        zh: '低价固然吸引人，但就长期供应稳定性而言，我们五年来零违约的信誉更有说服力。',
        pinyin: 'Dījià gùrán xīyǐn rén, dàn jiù chángqī gōngyìng wěndìng xìng ér yán, wǒmen wǔ nián lái líng wéiyuē de xìnyù gèng yǒu shuōfúlì.',
        vi: 'Giá thấp đúng là hấp dẫn, nhưng xét về sự ổn định nguồn cung dài hạn thì uy tín năm năm không vi phạm hợp đồng của mình thuyết phục hơn nhiều.',
      },
      {
        scene: 'Tình huống 1 · Trao đổi nội bộ trước buổi đàm phán',
        speaker: '高翔',
        zh: '有道理。不过一会儿讨论付款条款时，免不了会出现一些分歧。',
        pinyin: 'Yǒu dàolǐ. Búguò yíhuìr tǎolùn fùkuǎn tiáokuǎn shí, miǎnbuliǎo huì chūxiàn yìxiē fēnqí.',
        vi: 'Có lý đấy. Nhưng lát nữa bàn tới điều khoản thanh toán thì khó tránh khỏi phát sinh vài bất đồng.',
      },
      {
        scene: 'Tình huống 2 · Trên bàn đàm phán với đối tác',
        speaker: '客户代表',
        zh: '如果贵公司能接受分阶段付款，我们愿意延长两年合作周期。',
        pinyin: 'Rúguǒ guì gōngsī néng jiēshòu fēn jiēduàn fùkuǎn, wǒmen yuànyì yáncháng liǎng nián hézuò zhōuqī.',
        vi: 'Nếu quý công ty chấp nhận thanh toán theo giai đoạn, chúng tôi sẵn sàng gia hạn hợp tác thêm hai năm.',
      },
      {
        scene: 'Tình huống 2 · Trên bàn đàm phán với đối tác',
        speaker: '沈露',
        zh: '我们可以适度妥协，先达成互利共赢的框架，但交货和验收标准需要写清楚。',
        pinyin: 'Wǒmen kěyǐ shìdù tuǒxié, xiān dáchéng hùlì gòngyíng de kuàngjià, dàn jiāohuò hé yànshōu biāozhǔn xūyào xiě qīngchu.',
        vi: 'Chúng tôi có thể nhượng bộ hợp lý để trước mắt đạt khung hợp tác cùng có lợi, nhưng tiêu chuẩn giao hàng và nghiệm thu cần ghi rõ.',
      },
      {
        scene: 'Tình huống 2 · Trên bàn đàm phán với đối tác',
        speaker: '客户代表',
        zh: '没问题，透明条款和准时履约正是我们对合作伙伴最看重的承诺。',
        pinyin: 'Méi wèntí, tòumíng tiáokuǎn hé zhǔnshí lǚyuē zhèngshì wǒmen duì hézuò huǒbàn zuì kànzhòng de chéngnuò.',
        vi: 'Không vấn đề gì, điều khoản minh bạch và thực hiện đúng hạn chính là cam kết chúng tôi coi trọng nhất ở đối tác.',
      },
      {
        scene: 'Tình huống 2 · Trên bàn đàm phán với đối tác',
        speaker: '高翔',
        zh: '诚信是长期商业合作的基石，期待我们接下来的顺利合作！',
        pinyin: 'Chéngxìn shì chángqī shāngyè hézuò de jīshí, qīdài wǒmen jiēxiàlái de shùnlì hézuò!',
        vi: 'Chữ tín là nền tảng của hợp tác kinh doanh lâu dài, mong rằng sắp tới đôi bên hợp tác suôn sẻ!',
      },
    ],
    readingPassage: {
      title: '谈判桌外的真正筹码',
      zh: '在商业谈判中，人们往往盯着价格、折扣和眼前利润，认为掌握更多筹码就能赢得最大份额。然而，合作过程中免不了出现利益分歧，适度妥协固然能够暂时推进条款敲定，但真正决定关系能走多远的，还是双方的诚信。就企业长期发展而言，按时履约、兑现承诺所累积的信誉，比一次精明的压价更有价值。一旦为了短期收益选择违约，失去的不仅是某个订单，更是整个市场的信任。唯有坚持互利共赢，在沟通中保持透明与尊重，把诚信当成不可动摇的基石，企业之间的合作才有可能经受住各种市场周期的考验，在复杂多变的竞争中站稳脚跟。',
      pinyin:
        'Zài shāngyè tánpàn zhōng, rénmen wǎngwǎng dīngzhe jiàgé, zhékòu hé yǎnqián lìrùn, rènwéi zhǎngwò gèng duō chóumǎ jiù néng yíngdé zuìdà fèn’é. Rán’ér, hézuò guòchéng zhōng miǎnbuliǎo chūxiàn lìyì fēnqí, shìdù tuǒxié gùrán nénggòu zànshí tuījìn tiáokuǎn qiāodìng, dàn zhēnzhèng juédìng guānxì néng zǒu duō yuǎn de, háishi shuāngfāng de chéngxìn. Jiù qǐyè chángqī fāzhǎn ér yán, ànshí lǚyuē, duìxiàn chéngnuò suǒ lěijī de xìnyù, bǐ yí cì jīngmíng de yājià gèng yǒu jiàzhí. Yídàn wèile duǎnqī shōuyì xuǎnzé wéiyuē, shīqù de bùjǐn shì mǒugè dìngdān, gèng shì zhěnggè shìchǎng de xìnrèn. Wéiyǒu jiānchí hùlì gòngyíng, zài gōutōng zhōng bǎochí tòumíng yǔ zūnzhòng, bǎ chéngxìn dàngchéng bùkě dòngyáo de jīshí, qǐyè zhījiān de hézuò cái yǒu kěnéng jīngshòuzhù gèzhǒng shìchǎng zhōuqī de kǎoyàn, zài fùzá duōbiàn de jìngzhēng zhōng zhànwěn jiǎogēn.',
      vi: 'Trong đàm phán thương mại, người ta thường chỉ nhìn vào giá cả, chiết khấu và lợi nhuận trước mắt, cho rằng nắm nhiều lợi thế mặc cả sẽ giành phần lớn nhất. Tuy nhiên, trong quá trình hợp tác khó tránh khỏi phát sinh bất đồng lợi ích; nhượng bộ hợp lý tuy có thể tạm giúp chốt điều khoản, nhưng thứ quyết định mối quan hệ đi xa tới đâu vẫn là chữ tín của cả hai bên. Xét về phát triển dài hạn của doanh nghiệp, uy tín tích lũy từ việc thực hiện hợp đồng đúng hạn và giữ lời cam kết còn giá trị hơn nhiều so với một lần ép giá khôn ngoan. Hễ vì lợi trước mắt mà chọn vi phạm hợp đồng, thứ mất đi không chỉ là một đơn hàng mà là niềm tin của cả thị trường. Chỉ khi kiên trì đôi bên cùng có lợi, giữ sự minh bạch và tôn trọng trong giao tiếp, xem chữ tín là nền tảng không thể lung lay, sự hợp tác giữa các doanh nghiệp mới đứng vững trước mọi chu kỳ thị trường và cuộc cạnh tranh nhiều biến động.',
      questions: [
        {
          question: 'Theo bài đọc, điều gì quyết định mối quan hệ hợp tác đi được xa?',
          options: [
            'Ép giá đối phương xuống thấp nhất có thể.',
            'Sự thành thật và giữ chữ tín của cả hai bên.',
            'Liên tục thay đổi nhà cung cấp mỗi quý.',
            'Chỉ ký những hợp đồng ngắn hạn không có ràng buộc.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn nêu rõ: “真正决定关系能走多远的，还是双方的诚信”.',
        },
        {
          question: 'Hậu quả lớn nhất nếu doanh nghiệp vì lợi ích ngắn hạn mà vi phạm hợp đồng là gì?',
          options: [
            'Tạm thời phải đổi mẫu hợp đồng mới.',
            'Không chỉ mất một đơn hàng mà còn đánh mất niềm tin của cả thị trường.',
            'Giảm bớt số buổi họp nội bộ.',
            'Tự động tăng uy tín với đối thủ.',
          ],
          answerIndex: 1,
          explanation: 'Tác giả nhấn mạnh: “失去的不仅是某个订单，更是整个市场的信任”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['履约', '违约'],
        pinyins: ['lǚyuē', 'wéiyuē'],
        difference:
          'Đây là cặp từ trái nghĩa trong hợp đồng: “履约” là thực hiện đúng nghĩa vụ đã ký kết; “违约” là không thực hiện hoặc làm trái điều khoản đã cam kết.',
        examples: [
          {
            zh: '对方按时付款，顺利完成了第一阶段的履约义务。',
            pinyin: 'Duìfāng ànshí fùkuǎn, shùnlì wánchéng le dì-yī jiēduàn de lǚyuē yìwù.',
            vi: 'Đối tác đã thanh toán đúng hạn, hoàn thành suôn sẻ nghĩa vụ thực hiện hợp đồng giai đoạn một.',
          },
          {
            zh: '如果无故取消订单，客户将面临违约金处罚。',
            pinyin: 'Rúguǒ wúgù qǔxiāo dìngdān, kèhù jiāng miànlín wéiyuējīn chǔfá.',
            vi: 'Nếu hủy đơn không lý do chính đáng, khách hàng sẽ phải chịu phạt vi phạm hợp đồng.',
          },
        ],
      },
      {
        words: ['承诺', '保证'],
        pinyins: ['chéngnuò', 'bǎozhèng'],
        difference:
          '“承诺” mang sắc thái trang trọng, thường là cam kết chính thức về trách nhiệm, dịch vụ hoặc điều kiện hợp tác; “保证” nhấn mạnh sự bảo đảm chắc chắn về kết quả hoặc chất lượng.',
        examples: [
          {
            zh: '公司郑重承诺，所有产品均可享受两年免费维修。',
            pinyin: 'Gōngsī zhèngzhòng chéngnuò, suǒyǒu chǎnpǐn jūn kě xiǎngshòu liǎng nián miǎnfèi wéixiū.',
            vi: 'Công ty cam kết trang trọng mọi sản phẩm đều được bảo hành sửa chữa miễn phí hai năm.',
          },
          {
            zh: '我保证明天上午十点前把报告发到你邮箱。',
            pinyin: 'Wǒ bǎozhèng míngtiān shàngwǔ shí diǎn qián bǎ bàogào fā dào nǐ yóuxiāng.',
            vi: 'Tôi bảo đảm sẽ gửi báo cáo vào hộp thư của bạn trước mười giờ sáng mai.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Nguyên tắc giữ thể diện (面子) trong đàm phán với đối tác Trung Quốc',
      titleZh: '商务谈判中的“留余地”与长期关系',
      content:
        'Trong môi trường kinh doanh Á Đông, đàm phán không chỉ là trao đổi giấy tờ mà còn xây dựng quan hệ lâu dài (“关系”). Khi muốn từ chối hoặc đề xuất sửa điều khoản, người Trung Quốc thường chọn cách nói uyển chuyển, “留余地” (chừa đường lui) thay vì bác bỏ gay gắt ngay trên bàn họp.',
      tips: [
        'Thay vì nói thẳng “不行，太贵了”, hãy thử “这个价格离我们的预算还有一些差距，咱们再商量一下空间”.',
        'Thường bắt đầu bằng vài phút hỏi thăm nhẹ nhàng trước khi đi thẳng vào điều khoản hợp đồng.',
        'Trong văn bản chính thức, mọi lời hứa miệng đều cần được xác nhận lại bằng email hoặc phụ lục hợp đồng.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp nhất: 签合同时一定要认真阅读___，避免日后产生误解。',
        options: ['筹码', '条款', '分歧', '基石'],
        answerIndex: 1,
        explanation: '“阅读条款” nghĩa là đọc kỹ các điều khoản trong hợp đồng.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc “就……而言”?',
        options: [
          '就我而言，这个方案的风险还是有点高。',
          '就而言我，这个方案不错。',
          '这个方案就我很好。',
          '就因为而言下雨，比赛推迟了。',
        ],
        answerIndex: 0,
        explanation: '“就……而言” bao lấy đối tượng/góc nhìn ở giữa: “就我而言”.',
      },
      {
        question: 'Khi doanh nghiệp làm trái cam kết trong hợp đồng đã ký, hành vi đó gọi là gì?',
        options: ['履约', '共赢', '违约', '妥协'],
        answerIndex: 2,
        explanation: '“违约” nghĩa là vi phạm hợp đồng; trái nghĩa là “履约”.',
      },
      {
        question: 'Từ “筹码” trong bối cảnh thương lượng có nghĩa là gì?',
        options: [
          'Tiền thưởng cuối năm.',
          'Lợi thế, yếu tố có thể dùng để mặc cả trong đàm phán.',
          'Biên bản họp tổng kết.',
          'Giấy phép kinh doanh.',
        ],
        answerIndex: 1,
        explanation: '“谈判筹码” là lợi thế mặc cả trên bàn đàm phán.',
      },
      {
        question: 'Theo bài đọc, điều gì quý giá hơn một lần ép giá khôn ngoan?',
        options: [
          'Uy tín tích lũy nhờ thực hiện hợp đồng đúng hạn và giữ cam kết.',
          'Chiến thắng đối tác trong cuộc cãi vã.',
          'Giữ bí mật mọi điều khoản trong hợp đồng.',
          'Kéo dài thời gian đàm phán càng lâu càng tốt.',
        ],
        answerIndex: 0,
        explanation: 'Đoạn văn viết: “按时履约、兑现承诺所累积的信誉，比一次精明的压价更有价值”.',
      },
    ],
  },

  // ==================== BÀI 17 ====================
  {
    id: 'hsk5-u17',
    level: 5,
    unit: 17,
    chapter: 4,
    chapterTitle: 'Khoa học, Kinh doanh & Toàn cầu',
    title: 'Năng lượng tái tạo & Tương lai',
    titleZh: '清洁能源推动经济绿色转型',
    titlePinyin: 'Qīngjié néngyuán tuīdòng jīngjì lǜsè zhuǎnxíng',
    description:
      'Trao đổi về chuyển đổi xanh, năng lượng mặt trời, công nghệ lưu trữ điện và những thách thức khi giảm phụ thuộc vào nhiên liệu hóa thạch.',
    vocabulary: [
      {
        hanzi: '能源',
        pinyin: 'néngyuán',
        meaning: 'năng lượng',
        pos: 'Danh từ',
        collocations: [
          { zh: '清洁能源', pinyin: 'qīngjié néngyuán', vi: 'năng lượng sạch' },
          { zh: '新能源', pinyin: 'xīn néngyuán', vi: 'năng lượng mới' },
        ],
        exampleZh: '发展清洁能源不仅能减少污染，还能提高国家能源安全。',
        examplePinyin: 'Fāzhǎn qīngjié néngyuán bùjǐn néng jiǎnshǎo wūrǎn, hái néng tígāo guójiā néngyuán ānquán.',
        exampleVi: 'Phát triển năng lượng sạch không chỉ giảm ô nhiễm mà còn nâng cao an ninh năng lượng quốc gia.',
      },
      {
        hanzi: '转型',
        pinyin: 'zhuǎnxíng',
        meaning: 'chuyển đổi mô hình, chuyển dịch cơ cấu',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '绿色转型', pinyin: 'lǜsè zhuǎnxíng', vi: 'chuyển đổi xanh' },
          { zh: '产业转型', pinyin: 'chǎnyè zhuǎnxíng', vi: 'chuyển đổi ngành nghề' },
        ],
        exampleZh: '传统制造业正在加快向低碳、智能方向转型。',
        examplePinyin: 'Chuántǒng zhìzàoyè zhèngzài jiākuài xiàng dītàn, zhìnéng fāngxiàng zhuǎnxíng.',
        exampleVi: 'Ngành sản xuất truyền thống đang đẩy nhanh quá trình chuyển đổi sang ít carbon và thông minh hơn.',
      },
      {
        hanzi: '化石',
        pinyin: 'huàshí',
        meaning: 'hóa thạch',
        pos: 'Danh từ',
        collocations: [
          { zh: '化石燃料', pinyin: 'huàshí ránliào', vi: 'nhiên liệu hóa thạch' },
          { zh: '减少化石能源', pinyin: 'jiǎnshǎo huàshí néngyuán', vi: 'giảm dùng năng lượng hóa thạch' },
        ],
        exampleZh: '燃烧煤炭和石油等化石燃料，是温室气体的主要来源之一。',
        examplePinyin: 'Ránshāo méitàn hé shíyóu děng huàshí ránliào, shì wēnshì qìtǐ de zhǔyào láiyuán zhī yī.',
        exampleVi: 'Đốt nhiên liệu hóa thạch như than đá và dầu mỏ là một trong những nguồn phát sinh khí nhà kính chính.',
      },
      {
        hanzi: '太阳能',
        pinyin: 'tàiyángnéng',
        meaning: 'năng lượng mặt trời',
        pos: 'Danh từ',
        collocations: [
          { zh: '太阳能发电', pinyin: 'tàiyángnéng fādiàn', vi: 'phát điện bằng năng lượng mặt trời' },
          { zh: '太阳能板', pinyin: 'tàiyángnéng bǎn', vi: 'tấm pin mặt trời' },
        ],
        exampleZh: '现在许多工厂都在屋顶安装了太阳能板，自己发电降低电费。',
        examplePinyin: 'Xiànzài xǔduō gōngchǎng dōu zài wūdǐng ānzhuāng le tàiyángnéng bǎn, zìjǐ fādiàn jiàngdī diànfèi.',
        exampleVi: 'Hiện nay nhiều nhà máy đều lắp tấm pin mặt trời trên mái để tự phát điện và giảm tiền điện.',
      },
      {
        hanzi: '储能',
        pinyin: 'chǔnéng',
        meaning: 'lưu trữ năng lượng',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '储能技术', pinyin: 'chǔnéng jìshù', vi: 'công nghệ lưu trữ năng lượng' },
          { zh: '储能设备', pinyin: 'chǔnéng shèbèi', vi: 'thiết bị tích trữ điện' },
        ],
        exampleZh: '只有储能技术成熟起来，白天发出的多余电力才能在夜晚继续使用。',
        examplePinyin: 'Zhǐyǒu chǔnéng jìshù chéngshú qǐlái, báitiān fāchū de duōyú diànlì cái néng zài yèwǎn jìxù shǐyòng.',
        exampleVi: 'Chỉ khi công nghệ lưu trữ năng lượng chín muồi thì điện dư phát ra ban ngày mới dùng tiếp được vào ban đêm.',
      },
      {
        hanzi: '电网',
        pinyin: 'diànwǎng',
        meaning: 'mạng lưới điện',
        pos: 'Danh từ',
        collocations: [
          { zh: '智能电网', pinyin: 'zhìnéng diànwǎng', vi: 'lưới điện thông minh' },
          { zh: '接入电网', pinyin: 'jiērù diànwǎng', vi: 'hòa vào lưới điện' },
        ],
        exampleZh: '风电和光伏发电量波动较大，需要更稳定的智能电网来调度。',
        examplePinyin: 'Fēngdiàn hé guāngfú fādiànliàng bōdòng jiàodà, xūyào gèng wěndìng de zhìnéng diànwǎng lái diàodù.',
        exampleVi: 'Sản lượng điện gió và điện mặt trời biến động khá lớn, cần lưới điện thông minh ổn định hơn để điều phối.',
      },
      {
        hanzi: '枯竭',
        pinyin: 'kūjié',
        meaning: 'cạn kiệt',
        pos: 'Động từ',
        collocations: [
          { zh: '资源枯竭', pinyin: 'zīyuán kūjié', vi: 'tài nguyên cạn kiệt' },
          { zh: '面临枯竭', pinyin: 'miànlín kūjié', vi: 'đứng trước nguy cơ cạn kiệt' },
        ],
        exampleZh: '地下矿产总有枯竭的一天，提前寻找替代方案势在必行。',
        examplePinyin: 'Dìxià kuàngchǎn zǒng yǒu kūjié de yì tiān, tíqián xúnzhǎo tìdài fāng’àn shìzài-bìxíng.',
        exampleVi: 'Khoáng sản dưới lòng đất rồi cũng có ngày cạn kiệt, tìm sẵn phương án thay thế là điều bắt buộc.',
      },
      {
        hanzi: '补贴',
        pinyin: 'bǔtiē',
        meaning: 'trợ cấp, hỗ trợ tài chính',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '政府补贴', pinyin: 'zhèngfǔ bǔtiē', vi: 'trợ cấp của chính phủ' },
          { zh: '财政补贴', pinyin: 'cáizhèng bǔtiē', vi: 'hỗ trợ ngân sách' },
        ],
        exampleZh: '在发展初期，适当的政府补贴有助于鼓励居民尝试使用新能源设备。',
        examplePinyin: 'Zài fāzhǎn chūqī, shìdàng de zhèngfǔ bǔtiē yǒuzhù yú gǔlì jūmín chángshì shǐyòng xīn néngyuán shèbèi.',
        exampleVi: 'Trong giai đoạn đầu phát triển, khoản trợ cấp hợp lý giúp khuyến khích người dân dùng thử thiết bị năng lượng mới.',
      },
      {
        hanzi: '减排',
        pinyin: 'jiǎnpái',
        meaning: 'cắt giảm khí thải',
        pos: 'Động từ',
        collocations: [
          { zh: '节能减排', pinyin: 'jiénéng jiǎnpái', vi: 'tiết kiệm năng lượng, giảm phát thải' },
          { zh: '减排目标', pinyin: 'jiǎnpái mùbiāo', vi: 'mục tiêu giảm khí thải' },
        ],
        exampleZh: '越来越多的跨国公司公布了清晰的年度节能减排目标。',
        examplePinyin: 'Yuèláiyuè duō de kuàguó gōngsī gōngbù le qīngxī de niándù jiénéng jiǎnpái mùbiāo.',
        exampleVi: 'Ngày càng nhiều công ty đa quốc gia công bố mục tiêu tiết kiệm năng lượng và giảm khí thải hằng năm rõ ràng.',
      },
      {
        hanzi: '成本',
        pinyin: 'chéngběn',
        meaning: 'chi phí (sản xuất, vận hành)',
        pos: 'Danh từ',
        collocations: [
          { zh: '降低成本', pinyin: 'jiàngdī chéngběn', vi: 'giảm chi phí' },
          { zh: '生产成本', pinyin: 'shēngchǎn chéngběn', vi: 'chi phí sản xuất' },
        ],
        exampleZh: '随着技术进步，太阳能发电成本在过去十年里下降了大半。',
        examplePinyin: 'Suízhe jìshù jìnbù, tàiyángnéng fādiàn chéngběn zài guòqù shí nián lǐ xiàjiàng le dàbàn.',
        exampleVi: 'Cùng với tiến bộ công nghệ, chi phí phát điện mặt trời trong mười năm qua đã giảm quá nửa.',
      },
      {
        hanzi: '阻碍',
        pinyin: 'zǔ’ài',
        meaning: 'trở ngại, lực cản',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '阻碍发展', pinyin: 'zǔ’ài fāzhǎn', vi: 'cản trở sự phát triển' },
          { zh: '最大阻碍', pinyin: 'zuìdà zǔ’ài', vi: 'rào cản lớn nhất' },
        ],
        exampleZh: '缺乏统一的充电标准，曾一度阻碍了电动车的普及速度。',
        examplePinyin: 'Quēfá tǒngyī de chōngdiàn biāozhǔn, céng yídù zǔ’ài le diàndòngchē de pǔjí sùdù.',
        exampleVi: 'Việc thiếu tiêu chuẩn sạc thống nhất từng cản trở tốc độ phổ cập xe điện.',
      },
      {
        hanzi: '可持续',
        pinyin: 'kěchíxù',
        meaning: 'bền vững, duy trì được lâu dài',
        pos: 'Tính từ',
        collocations: [
          { zh: '可持续发展', pinyin: 'kěchíxù fāzhǎn', vi: 'phát triển bền vững' },
          { zh: '可持续模式', pinyin: 'kěchíxù móshì', vi: 'mô hình bền vững' },
        ],
        exampleZh: '经济增长不能以牺牲环境为代价，唯有走可持续道路才能长久。',
        examplePinyin: 'Jīngjì zēngzhǎng bùnéng yǐ xīshēng huánjìng wéi dàijià, wéiyǒu zǒu kěchíxù dàolù cái néng chángjiǔ.',
        exampleVi: 'Tăng trưởng kinh tế không thể đánh đổi bằng môi trường, chỉ đi theo hướng bền vững mới lâu dài.',
      },
    ],
    grammar: [
      {
        pattern: '随着……的推进',
        title: 'Nêu bối cảnh quá trình lớn đang diễn ra kéo theo biến đổi',
        explanation:
          'Biến thể trang trọng của “随着……”, thường dùng trong văn báo chí, kinh tế và khoa học khi nói về chính sách hoặc xu hướng lớn.',
        examples: [
          {
            zh: '随着绿色转型的推进，新能源行业创造了大量就业机会。',
            pinyin: 'Suízhe lǜsè zhuǎnxíng de tuījìn, xīn néngyuán hángyè chuàngzào le dàliàng jiùyè jīhuì.',
            vi: 'Cùng với tiến trình chuyển đổi xanh, ngành năng lượng mới tạo ra rất nhiều việc làm.',
          },
          {
            zh: '随着智能电网建设的推进，偏远地区的风电也能顺利送到城市。',
            pinyin: 'Suízhe zhìnéng diànwǎng jiànshè de tuījìn, piānyuǎn dìqū de fēngdiàn yě néng shùnlì sòngdào chéngshì.',
            vi: 'Theo đà xây dựng lưới điện thông minh, điện gió ở vùng xa cũng có thể đưa thuận lợi về thành phố.',
          },
        ],
        commonMistake:
          'Không đặt động từ có tân ngữ lộn xộn trước “的推进”; giữ danh từ hóa gọn gàng như “改革的推进”, “项目的推进”.',
      },
      {
        pattern: '一方面……，另一方面……',
        title: 'Phân tích cân bằng hai mặt song song của vấn đề',
        explanation:
          'Dùng để liệt kê hai ưu điểm, hai thách thức hoặc hai khía cạnh cần cân nhắc cùng lúc một cách mạch lạc.',
        examples: [
          {
            zh: '新能源一方面降低了碳排放，另一方面也面临储能成本高的挑战。',
            pinyin: 'Xīn néngyuán yì fāngmiàn jiàngdī le tàn páifàng, lìng yì fāngmiàn yě miànlín chǔnéng chéngběn gāo de tiǎozhàn.',
            vi: 'Năng lượng mới một mặt giảm phát thải carbon, mặt khác cũng gặp thách thức về chi phí lưu trữ cao.',
          },
          {
            zh: '政府一方面提供适当补贴，另一方面鼓励企业自主研发降本。',
            pinyin: 'Zhèngfǔ yì fāngmiàn tígōng shìdàng bǔtiē, lìng yì fāngmiàn gǔlì qǐyè zìzhǔ yánfā jiàngběn.',
            vi: 'Chính phủ một mặt hỗ trợ trợ cấp hợp lý, mặt khác khuyến khích doanh nghiệp tự nghiên cứu giảm chi phí.',
          },
        ],
        commonMistake:
          'Hai vế nên cùng hướng (hai mặt tác động hoặc hai giải pháp) và thống nhất chủ ngữ để câu gọn và rõ ý.',
      },
      {
        pattern: '势必……',
        title: 'Dự đoán kết quả tất yếu sẽ xảy ra',
        explanation:
          '“势必” mang nghĩa “ắt sẽ, chắc chắn sẽ theo xu thế”, thường đứng trước động từ trong nhận định kinh tế hoặc xã hội.',
        examples: [
          {
            zh: '如果继续过度依赖化石能源，环境问题势必会更加严峻。',
            pinyin: 'Rúguǒ jìxù guòdù yīlài huàshí néngyuán, huánjìng wèntí shìbì huì gèngjiā yánjùn.',
            vi: 'Nếu tiếp tục phụ thuộc quá mức vào nhiên liệu hóa thạch, vấn đề môi trường ắt sẽ nghiêm trọng hơn.',
          },
          {
            zh: '技术成本下降后，太阳能屋顶势必会进入更多普通家庭。',
            pinyin: 'Jìshù chéngběn xiàjiàng hòu, tàiyángnéng wūdǐng shìbì huì jìnrù gèng duō pǔtōng jiātíng.',
            vi: 'Sau khi chi phí công nghệ hạ xuống, mái nhà năng lượng mặt trời chắc chắn sẽ vào nhiều hộ gia đình hơn.',
          },
        ],
        commonMistake:
          'Không dùng “势必” cho việc cá nhân tùy hứng (sai: “我势必今晚看电影”); hãy dùng cho xu thế khách quan.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hội thảo về năng lượng xanh tại công ty',
        speaker: '邓明',
        zh: '今年公司打算给新仓库装上太阳能板，你觉得划算吗？',
        pinyin: 'Jīnnián gōngsī dǎsuan gěi xīn cāngkù zhuāngshàng tàiyángnéng bǎn, nǐ juéde huásuàn ma?',
        vi: 'Năm nay công ty định lắp tấm pin mặt trời cho nhà kho mới, anh thấy có lợi không?',
      },
      {
        scene: 'Tình huống 1 · Hội thảo về năng lượng xanh tại công ty',
        speaker: '白雪',
        zh: '非常合适。一方面可以响应减排目标，另一方面如果能申请到补贴，整体投入成本还能降低不少。',
        pinyin: 'Fēicháng héshì. Yì fāngmiàn kěyǐ xiǎngyìng jiǎnpái mùbiāo, lìng yì fāngmiàn rúguǒ néng shēnqǐng dào bǔtiē, zhěngtǐ tóurù chéngběn hái néng jiàngdī bùshǎo.',
        vi: 'Rất phù hợp. Một mặt đáp ứng mục tiêu giảm khí thải, mặt khác nếu xin được hỗ trợ thì chi phí đầu tư ban đầu còn giảm đáng kể.',
      },
      {
        scene: 'Tình huống 1 · Hội thảo về năng lượng xanh tại công ty',
        speaker: '邓明',
        zh: '但我担心阴雨天发电不稳定，会不会阻碍仓库设备正常运转？',
        pinyin: 'Dàn wǒ dānxīn yīnyǔtiān fādiàn bù wěndìng, huì bú huì zǔ’ài cāngkù shèbèi zhèngcháng yùnzhuǎn?',
        vi: 'Nhưng tôi lo ngày mưa âm u phát điện không ổn định, liệu có cản trở thiết bị kho vận hành không?',
      },
      {
        scene: 'Tình huống 2 · Giải pháp lưu trữ và kết nối lưới điện',
        speaker: '白雪',
        zh: '所以必须配套储能设备，同时接入本地电网。白天多余的电存起来，天气不好时自动切换。',
        pinyin: 'Suǒyǐ bìxū pèitào chǔnéng shèbèi, tóngshí jiērù běndì diànwǎng. Báitiān duōyú de diàn cún qǐlái, tiānqì bù hǎo shí zìdòng qiēhuàn.',
        vi: 'Vì thế phải lắp kèm thiết bị lưu trữ điện và đấu nối với lưới điện địa phương. Điện dư ban ngày tích lại, lúc thời tiết xấu tự chuyển nguồn.',
      },
      {
        scene: 'Tình huống 2 · Giải pháp lưu trữ và kết nối lưới điện',
        speaker: '邓明',
        zh: '听说化石资源未来面临枯竭，提前布局清洁能源确实是可持续的办法。',
        pinyin: 'Tīngshuō huàshí zīyuán wèilái miànlín kūjié, tíqián bùjú qīngjié néngyuán quèshí shì kěchíxù de bànfǎ.',
        vi: 'Nghe nói tài nguyên hóa thạch tương lai đứng trước nguy cơ cạn kiệt, đầu tư sớm vào năng lượng sạch đúng là hướng đi bền vững.',
      },
      {
        scene: 'Tình huống 2 · Giải pháp lưu trữ và kết nối lưới điện',
        speaker: '白雪',
        zh: '对，随着绿色转型的推进，早一步适应的企业势必能抢占先机。',
        pinyin: 'Duì, suízhe lǜsè zhuǎnxíng de tuījìn, zǎo yíbù shìyìng de qǐyè shìbì néng qiǎngzhàn xiānjī.',
        vi: 'Đúng vậy, cùng với tiến trình chuyển đổi xanh, doanh nghiệp thích ứng sớm một bước ắt sẽ nắm lợi thế tiên phong.',
      },
    ],
    readingPassage: {
      title: '能源转型的机遇与考验',
      zh: '长期以来，人类工业发展高度依赖煤炭、石油等化石能源，但这些资源不仅面临枯竭风险，还带来了严重的碳排放压力。随着绿色转型的推进，太阳能、风能等清洁能源正成为全球关注的焦点。它们一方面为经济社会提供了可持续的动力，另一方面也在实际应用中遇到不少阻碍。例如，发电量受天气影响明显，如何降低储能成本、升级智能电网，成为摆在科学家面前的核心课题。虽然早期往往需要政策补贴来打开市场，但随着技术不断突破和产业链日趋成熟，清洁能源势必会逐步取代传统高污染能源，在未来实现环境保护与低碳减排的双赢。',
      pinyin:
        'Chángqī yǐlái, rénlèi gōngyè fāzhǎn gāodù yīlài méitàn, shíyóu děng huàshí néngyuán, dàn zhèxiē zīyuán bùjǐn miànlín kūjié fēngxiǎn, hái dàilái le yánzhòng de tàn páifàng yālì. Suízhe lǜsè zhuǎnxíng de tuījìn, tàiyángnéng, fēngnéng děng qīngjié néngyuán zhèng chéngwéi quánqiú guānzhù de jiāodiǎn. Tāmen yì fāngmiàn wèi jīngjì shèhuì tígōng le kěchíxù de dònglì, lìng yì fāngmiàn yě zài shíjì yìngyòng zhōng yùdào bùshǎo zǔ’ài. Lìrú, fādiànliàng shòu tiānqì yǐngxiǎng míngxiǎn, rúhé jiàngdī chǔnéng chéngběn, shēngjí zhìnéng diànwǎng, chéngwéi bǎi zài kēxuéjiā miànqián de héxīn kètí. Suīrán zǎoqī wǎngwǎng xūyào zhèngcè bǔtiē lái dǎkāi shìchǎng, dàn suízhe jìshù búduàn tūpò hé chǎnyèliàn rìqū chéngshú, qīngjié néngyuán shìbì huì zhúbù qǔdài chuántǒng gāo wūrǎn néngyuán, zài wèilái shíxiàn huánjìng bǎohù yǔ dītàn jiǎnpái de shuāngyíng.',
      vi: 'Từ lâu, phát triển công nghiệp của nhân loại phụ thuộc lớn vào nhiên liệu hóa thạch như than đá và dầu mỏ, nhưng các nguồn tài nguyên này không chỉ đứng trước nguy cơ cạn kiệt mà còn tạo áp lực phát thải carbon nặng nề. Cùng với tiến trình chuyển đổi xanh, năng lượng sạch như điện mặt trời, điện gió đang trở thành tâm điểm toàn cầu. Chúng một mặt cung cấp động lực bền vững cho kinh tế xã hội, mặt khác cũng gặp không ít trở ngại khi ứng dụng thực tế. Ví dụ, sản lượng điện chịu ảnh hưởng rõ của thời tiết; làm sao giảm chi phí lưu trữ năng lượng và nâng cấp lưới điện thông minh trở thành bài toán cốt lõi trước mắt các nhà khoa học. Tuy giai đoạn đầu thường cần trợ cấp chính sách để mở thị trường, nhưng khi công nghệ tiếp tục đột phá và chuỗi ngành nghề ngày càng hoàn thiện, năng lượng sạch ắt sẽ từng bước thay thế năng lượng gây ô nhiễm cao truyền thống, đạt lợi ích kép giữa bảo vệ môi trường và giảm phát thải ít carbon trong tương lai.',
      questions: [
        {
          question: 'Đâu là một trở ngại thực tế khi ứng dụng năng lượng mặt trời và gió được nhắc trong bài?',
          options: [
            'Không hề nhận được sự quan tâm của toàn cầu.',
            'Sản lượng điện chịu ảnh hưởng rõ của thời tiết và cần hạ chi phí lưu trữ.',
            'Gây ra lượng khí nhà kính cao hơn than đá.',
            'Không thể đấu nối với bất kỳ loại lưới điện nào.',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc chỉ rõ: “发电量受天气影响明显，如何降低储能成本、升级智能电网……”.',
        },
        {
          question: 'Theo tác giả, vai trò của chính sách trợ cấp ở giai đoạn đầu là gì?',
          options: [
            'Thay thế hoàn toàn việc nghiên cứu khoa học.',
            'Giúp mở thị trường trong giai đoạn đầu trước khi công nghệ tự hạ giá thành.',
            'Ngăn cản các doanh nghiệp lắp tấm pin mặt trời.',
            'Kéo dài thời gian sử dụng nhiên liệu hóa thạch.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn nêu: “虽然早期往往需要政策补贴来打开市场……”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['枯竭', '缺乏'],
        pinyins: ['kūjié', 'quēfá'],
        difference:
          '“枯竭” nhấn mạnh nguồn tài nguyên, nước hoặc cảm hứng bị dùng đến cạn sạch; “缺乏” là thiếu hụt nói chung (kinh nghiệm, tự tin, nhân lực, vốn).',
        examples: [
          {
            zh: '如果不节约用水，这一地区的地下水可能很快枯竭。',
            pinyin: 'Rúguǒ bù jiéyuē yòngshuǐ, zhè yì dìqū de dìxiàshuǐ kěnéng hěn kuài kūjié.',
            vi: 'Nếu không tiết kiệm nước, nước ngầm ở khu vực này có thể nhanh chóng cạn kiệt.',
          },
          {
            zh: '这家初创团队目前最缺乏的是有经验的工程师。',
            pinyin: 'Zhè jiā chūchuàng tuánduì mùqián zuì quēfá de shì yǒu jīngyàn de gōngchéngshī.',
            vi: 'Thứ đội khởi nghiệp này đang thiếu nhất là kỹ sư có kinh nghiệm.',
          },
        ],
      },
      {
        words: ['阻碍', '阻止'],
        pinyins: ['zǔ’ài', 'zǔzhǐ'],
        difference:
          '“阻碍” là làm chậm lại, cản trở tiến trình hoặc phát triển (dùng cả động từ lẫn danh từ); “阻止” là hành động chủ động ngăn chặn ai đó hoặc sự việc không xảy ra.',
        examples: [
          {
            zh: '落后的基础设施严重阻碍了当地经济的增长。',
            pinyin: 'Luòhòu de jīchǔ shèshī yánzhòng zǔ’ài le dāngdì jīngjì de zēngzhǎng.',
            vi: 'Cơ sở hạ tầng lạc hậu cản trở nghiêm trọng đà tăng trưởng kinh tế địa phương.',
          },
          {
            zh: '保安及时上前阻止了这场争吵。',
            pinyin: 'Bǎo’ān jíshí shàngqián zǔzhǐ le zhè chǎng zhēngchǎo.',
            vi: 'Bảo vệ kịp thời bước lên ngăn chặn cuộc cãi vã này.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Khái niệm “绿牌” và xu hướng xe năng lượng mới',
      titleZh: '“新能源绿牌”与城市绿色出行',
      content:
        'Ở các đô thị lớn Trung Quốc, biển số xe ô tô điện và hybrid cắm sạc có màu xanh lá chuyển sắc (“绿牌”), phân biệt rõ với biển số xanh dương của xe xăng truyền thống. Nhiều thành phố từng ưu đãi quyền cấp biển số và miễn hạn chế ngày đi lại để thúc đẩy chuyển đổi xanh.',
      tips: [
        'Cụm “双碳目标” (mục tiêu kép về carbon) thường xuất hiện trong tin tức kinh tế và báo cáo phát triển bền vững.',
        'Khi đi du lịch hoặc công tác, bạn sẽ bắt gặp rất nhiều trạm sạc nhanh (“充电桩”) ở bãi đỗ xe trung tâm thương mại.',
        'Từ “光伏” (quang điện mặt trời) là thuật ngữ phổ biến bên cạnh “太阳能” trong các bản tin công nghệ.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp điền vào chỗ trống: 白天多余的光伏电力可以通过___设备保存下来供晚上使用。',
        options: ['补贴', '枯竭', '储能', '化石'],
        answerIndex: 2,
        explanation: '“储能设备” nghĩa là thiết bị lưu trữ năng lượng điện.',
      },
      {
        question: 'Câu nào sử dụng đúng từ “势必”?',
        options: [
          '随着电动车成本下降，街头充电桩势必会越来越多。',
          '我势必很喜欢喝冰美式咖啡。',
          '昨天势必下了一场大雨。',
          '你势必给我发个短信吗？',
        ],
        answerIndex: 0,
        explanation: '“势必” dự đoán kết quả tất yếu theo xu thế khách quan.',
      },
      {
        question: 'Từ nào trái nghĩa với việc “tăng lượng khí thải”?',
        options: ['转型', '减排', '补贴', '枯竭'],
        answerIndex: 1,
        explanation: '“减排” nghĩa là cắt giảm phát thải.',
      },
      {
        question: 'Sự khác biệt giữa “阻碍” và “阻止” là gì?',
        options: [
          '“阻碍” là cản trở, làm chậm quá trình; “阻止” là chủ động ngăn chặn hành động hoặc sự việc không xảy ra.',
          '“阻碍” chỉ dùng cho giao thông, “阻止” chỉ dùng cho thời tiết.',
          '“阻止” có thể làm danh từ còn “阻碍” thì không.',
          'Hai từ có nghĩa trái ngược nhau hoàn toàn.',
        ],
        answerIndex: 0,
        explanation: 'Ta nói “阻碍发展” (cản trở phát triển) và “阻止冲突” (ngăn chặn xung đột).',
      },
      {
        question: 'Theo bài đọc, điều gì sẽ giúp năng lượng sạch dần thay thế năng lượng hóa thạch?',
        options: [
          'Tăng mạnh sản lượng khai thác than đá.',
          'Công nghệ tiếp tục đột phá (giảm chi phí lưu trữ, nâng cấp lưới điện).',
          'Bỏ qua hoàn toàn các quy định về môi trường.',
          'Ngừng sử dụng điện vào buổi tối.',
        ],
        answerIndex: 1,
        explanation: 'Đoạn văn nêu: “随着技术不断突破，清洁能源势必会逐步取代传统高污染能源”.',
      },
    ],
  },

  // ==================== BÀI 18 ====================
  {
    id: 'hsk5-u18',
    level: 5,
    unit: 18,
    chapter: 4,
    chapterTitle: 'Khoa học, Kinh doanh & Toàn cầu',
    title: 'Giáo dục sáng tạo trong kỷ nguyên AI',
    titleZh: '培养独立思考比死记硬背更重要',
    titlePinyin: 'Péiyǎng dúlì sīkǎo bǐ sǐjì-yìngbèi gèng zhòngyào',
    description:
      'Thảo luận về đổi mới phương pháp giáo dục, khơi gợi trí tò mò, rèn tư duy phản biện và năng lực liên ngành trước sự phát triển nhanh của AI.',
    vocabulary: [
      {
        hanzi: '死记硬背',
        pinyin: 'sǐjì-yìngbèi',
        meaning: 'học vẹt, học thuộc lòng máy móc',
        pos: 'Thành ngữ',
        collocations: [
          { zh: '机械地死记硬背', pinyin: 'jīxiè de sǐjì-yìngbèi', vi: 'học vẹt một cách máy móc' },
          { zh: '靠死记硬背', pinyin: 'kào sǐjì-yìngbèi', vi: 'chỉ dựa vào học thuộc lòng' },
        ],
        exampleZh: '在搜索引擎几秒就能给出答案的时代，死记硬背的价值正在迅速下降。',
        examplePinyin: 'Zài sōusuǒ yǐnqíng jǐ miǎo jiù néng gěichū dá’àn de shídài, sǐjì-yìngbèi de jiàzhí zhèngzài xùnsù xiàjiàng.',
        exampleVi: 'Trong thời đại công cụ tìm kiếm vài giây đã trả đáp án, giá trị của việc học vẹt đang giảm nhanh chóng.',
      },
      {
        hanzi: '启发',
        pinyin: 'qǐfā',
        meaning: 'gợi mở, khơi dậy suy nghĩ',
        pos: 'Động từ',
        collocations: [
          { zh: '启发思考', pinyin: 'qǐfā sīkǎo', vi: 'gợi mở tư duy' },
          { zh: '受到启发', pinyin: 'shòudào qǐfā', vi: 'được gợi cảm hứng' },
        ],
        exampleZh: '好老师更善于通过提问来启发学生，而不是直接告诉标准答案。',
        examplePinyin: 'Hǎo lǎoshī gèng shànyú tōngguò tíwèn lái qǐfā xuésheng, ér búshì zhíjiē gàosu biāozhǔn dá’àn.',
        exampleVi: 'Giáo viên giỏi biết dùng câu hỏi để gợi mở học sinh thay vì đưa thẳng đáp án mẫu.',
      },
      {
        hanzi: '质疑',
        pinyin: 'zhìyí',
        meaning: 'đặt câu hỏi nghi vấn, phản biện',
        pos: 'Động từ',
        collocations: [
          { zh: '敢于质疑', pinyin: 'gǎnyú zhìyí', vi: 'dám đặt câu hỏi phản biện' },
          { zh: '提出质疑', pinyin: 'tíchū zhìyí', vi: 'nêu ra nghi vấn' },
        ],
        exampleZh: '面对AI生成的结论，学生必须学会质疑并核查依据是否可靠。',
        examplePinyin: 'Miànduì AI shēngchéng de jiélùn, xuésheng bìxū xuéhuì zhìyí bìng héchá yījù shìfǒu kěkào.',
        exampleVi: 'Trước kết luận do AI tạo ra, học sinh phải học cách nghi vấn và kiểm tra xem căn cứ có đáng tin không.',
      },
      {
        hanzi: '逻辑',
        pinyin: 'luóji',
        meaning: 'tính logic, mạch lạc',
        pos: 'Danh từ / Tính từ',
        collocations: [
          { zh: '逻辑清晰', pinyin: 'luóji qīngxī', vi: 'logic rõ ràng' },
          { zh: '逻辑思维', pinyin: 'luóji sīwéi', vi: 'tư duy logic' },
        ],
        exampleZh: '无论写论文还是做演讲，清晰的逻辑结构都能让观点更有说服力。',
        examplePinyin: 'Wúlùn xiě lùnwén háishi zuò yǎnjiǎng, qīngxī de luóji jiégòu dōu néng ràng guāndiǎn gèng yǒu shuōfúlì.',
        exampleVi: 'Dù viết luận văn hay thuyết trình, cấu trúc logic rõ ràng đều giúp quan điểm thuyết phục hơn.',
      },
      {
        hanzi: '探索',
        pinyin: 'tànsuǒ',
        meaning: 'tìm tòi, khám phá',
        pos: 'Động từ',
        collocations: [
          { zh: '自主探索', pinyin: 'zìzhǔ tànsuǒ', vi: 'chủ động khám phá' },
          { zh: '探索未知', pinyin: 'tànsuǒ wèizhī', vi: 'khám phá điều chưa biết' },
        ],
        exampleZh: '与其把知识一股脑塞给孩子，倒不如留出空间让他们自主探索。',
        examplePinyin: 'Yǔqí bǎ zhīshi yìgǔnǎo sāi gěi háizi, dàobùrú liúchū kōngjiān ràng tāmen zìzhǔ tànsuǒ.',
        exampleVi: 'Thay vì nhét toàn bộ kiến thức vào đầu trẻ, chi bằng chừa không gian để chúng tự khám phá.',
      },
      {
        hanzi: '灌输',
        pinyin: 'guànshū',
        meaning: 'nhồi nhét, áp đặt kiến thức',
        pos: 'Động từ',
        collocations: [
          { zh: '单向灌输', pinyin: 'dānxiàng guànshū', vi: 'truyền đạt nhồi nhét một chiều' },
          { zh: '灌输知识', pinyin: 'guànshū zhīshi', vi: 'nhồi nhét kiến thức' },
        ],
        exampleZh: '只靠课堂单向灌输，很难培养出真正热爱学习的人。',
        examplePinyin: 'Zhǐ kào kètáng dānxiàng guànshū, hěn nán péiyǎng chū zhēnzhèng rè’ài xuéxí de rén.',
        exampleVi: 'Chỉ dựa vào kiểu nhồi nhét một chiều trên lớp thì khó đào tạo được người thật sự yêu việc học.',
      },
      {
        hanzi: '跨学科',
        pinyin: 'kuàxuékē',
        meaning: 'liên ngành, kết hợp nhiều lĩnh vực',
        pos: 'Tính từ',
        collocations: [
          { zh: '跨学科合作', pinyin: 'kuàxuékē hézuò', vi: 'hợp tác liên ngành' },
          { zh: '跨学科思维', pinyin: 'kuàxuékē sīwéi', vi: 'tư duy liên ngành' },
        ],
        exampleZh: '现实中的复杂问题往往需要跨学科知识才能找到创新解法。',
        examplePinyin: 'Xiànshí zhōng de fùzá wèntí wǎngwǎng xūyào kuàxuékē zhīshi cái néng zhǎodào chuàngxīn jiěfǎ.',
        exampleVi: 'Các vấn đề phức tạp ngoài đời thực thường cần kiến thức liên ngành mới tìm ra cách giải sáng tạo.',
      },
      {
        hanzi: '素质',
        pinyin: 'sùzhì',
        meaning: 'tố chất, năng lực nền tảng',
        pos: 'Danh từ',
        collocations: [
          { zh: '综合素质', pinyin: 'zōnghé sùzhì', vi: 'tố chất tổng hợp' },
          { zh: '心理素质', pinyin: 'xīnlǐ sùzhì', vi: 'tố chất tâm lý' },
        ],
        exampleZh: '未来社会看重的不仅是考试分数，更是解决问题的综合素质。',
        examplePinyin: 'Wèilái shèhuì kànzhòng de bùjǐn shì kǎoshì fēnshù, gèng shì jiějué wèntí de zōnghé sùzhì.',
        exampleVi: 'Xã hội tương lai coi trọng không chỉ điểm thi mà còn cả tố chất tổng hợp để giải quyết vấn đề.',
      },
      {
        hanzi: '思辨',
        pinyin: 'sībiàn',
        meaning: 'tư duy phản biện, suy luận sắc bén',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '思辨能力', pinyin: 'sībiàn nénglì', vi: 'năng lực tư duy phản biện' },
          { zh: '理性思辨', pinyin: 'lǐxìng sībiàn', vi: 'suy luận phản biện lý trí' },
        ],
        exampleZh: '定期组织辩论和案例讨论，有助于锻炼青少年的思辨能力。',
        examplePinyin: 'Dìngqī zǔzhī biànlùn hé ànlì tǎolùn, yǒuzhù yú duànliàn qīngshàonián de sībiàn nénglì.',
        exampleVi: 'Thường xuyên tổ chức tranh biện và thảo luận tình huống giúp rèn luyện tư duy phản biện cho người trẻ.',
      },
      {
        hanzi: '好奇心',
        pinyin: 'hàoqíxīn',
        meaning: 'sự tò mò, tinh thần ham tìm hiểu',
        pos: 'Danh từ',
        collocations: [
          { zh: '保持好奇心', pinyin: 'bǎochí hàoqíxīn', vi: 'giữ vững sự tò mò' },
          { zh: '激发好奇心', pinyin: 'jīfā hàoqíxīn', vi: 'khơi dậy trí tò mò' },
        ],
        exampleZh: '保护孩子的好奇心，比逼他们多做十套练习题更有意义。',
        examplePinyin: 'Bǎohù háizi de hàoqíxīn, bǐ bī tāmen duō zuò shí tào liànxítí gèng yǒu yìyì.',
        exampleVi: 'Gìn giữ sự tò mò của trẻ còn ý nghĩa hơn việc ép chúng làm thêm mười bộ đề luyện tập.',
      },
      {
        hanzi: '素养',
        pinyin: 'sùyǎng',
        meaning: 'nền tảng hiểu biết, kỹ năng và phẩm chất',
        pos: 'Danh từ',
        collocations: [
          { zh: '数字素养', pinyin: 'shùzì sùyǎng', vi: 'năng lực số' },
          { zh: '人文素养', pinyin: 'rénwén sùyǎng', vi: 'phẩm chất văn hóa - nhân văn' },
        ],
        exampleZh: '在智能工具普及的今天，提升信息与数字素养已经成为必修课。',
        examplePinyin: 'Zài zhìnéng gōngjù pǔjí de jīntiān, tíshēng xìnxī yǔ shùzì sùyǎng yǐjīng chéngwéi bìxiūkè.',
        exampleVi: 'Khi công cụ thông minh phổ biến như hôm nay, nâng cao năng lực thông tin và số đã trở thành môn học bắt buộc.',
      },
      {
        hanzi: '潜能',
        pinyin: 'qiánnéng',
        meaning: 'tiềm năng ẩn chứa',
        pos: 'Danh từ',
        collocations: [
          { zh: '挖掘潜能', pinyin: 'wājué qiánnéng', vi: 'khai phá tiềm năng' },
          { zh: '发挥潜能', pinyin: 'fāhuī qiánnéng', vi: 'phát huy tiềm năng' },
        ],
        exampleZh: '多样化的实践项目，能让每个学生在擅长领域充分发挥潜能。',
        examplePinyin: 'Duōyànghuà de shíjiàn xiàngmù, néng ràng měi gè xuésheng zài shàncháng lǐngyù chōngfèn fāhuī qiánnéng.',
        exampleVi: 'Những dự án thực hành đa dạng giúp mỗi học sinh phát huy hết tiềm năng ở lĩnh vực thế mạnh.',
      },
    ],
    grammar: [
      {
        pattern: '……的前提是……',
        title: 'Nêu điều kiện nền tảng bắt buộc phải có trước',
        explanation:
          'Dùng để nhấn mạnh một việc chỉ có ý nghĩa hoặc thực hiện thành công khi thỏa mãn điều kiện tiền đề phía sau.',
        examples: [
          {
            zh: '善用AI工具的前提是自己拥有清晰的逻辑和判断力。',
            pinyin: 'Shànyòng AI gōngjù de qiántí shì zìjǐ yōngyǒu qīngxī de luóji hé pànduànlì.',
            vi: 'Tiền đề để dùng tốt công cụ AI là bản thân có logic và năng lực phán đoán rõ ràng.',
          },
          {
            zh: '有效讨论的前提是大家都能坦诚表达并尊重不同意见。',
            pinyin: 'Yǒuxiào tǎolùn de qiántí shì dàjiā dōu néng tǎnchéng biǎodá bìng zūnzhòng bùtóng yìjiàn.',
            vi: 'Điều kiện tiên quyết để thảo luận hiệu quả là mọi người đều thẳng thắn nêu ý kiến và tôn trọng quan điểm khác.',
          },
        ],
        commonMistake:
          'Không đảo ngược quan hệ nhân quả giữa vế trước và vế sau (điều kiện luôn đặt sau “的前提是”).',
      },
      {
        pattern: '重在……',
        title: 'Nhấn mạnh trọng tâm nằm ở đâu',
        explanation:
          '“重在” mang nghĩa “coi trọng ở điểm..., trọng tâm nằm ở...”, rất hay dùng trong bình luận giáo dục, quản lý.',
        examples: [
          {
            zh: '真正的教育重在启发思维，而不只是检查背诵结果。',
            pinyin: 'Zhēnzhèng de jiàoyù zhòng zài qǐfā sīwéi, ér bù zhǐshì jiǎnchá bèisòng jiéguǒ.',
            vi: 'Giáo dục đích thực trọng ở gợi mở tư duy chứ không chỉ kiểm tra kết quả học thuộc.',
          },
          {
            zh: '小组作业重在锻炼跨学科协作与沟通能力。',
            pinyin: 'Xiǎozǔ zuòyè zhòng zài duànliàn kuàxuékē xiézuò yǔ gōutōng nénglì.',
            vi: 'Bài tập nhóm cốt ở rèn luyện năng lực phối hợp liên ngành và giao tiếp.',
          },
        ],
        commonMistake:
          '“重在” theo sau là cụm động từ hoặc danh từ ngắn, tránh đi kèm tính từ đơn lẻ không rõ ý.',
      },
      {
        pattern: '比起 A，B 更……',
        title: 'So sánh nhấn mạnh sự ưu tiên rõ rệt hơn',
        explanation:
          '“比起” đặt đầu câu để nêu đối tượng so sánh A, sau đó khẳng định B vượt trội hơn ở phương diện nào.',
        examples: [
          {
            zh: '比起单纯提高分数，保护好奇心更有利于孩子的长远成长。',
            pinyin: 'Bǐqǐ dānchún tígāo fēnshù, bǎohù hàoqíxīn gèng yǒulì yú háizi de chángyuǎn chéngzhǎng.',
            vi: 'So với việc đơn thuần nâng điểm, bảo vệ sự tò mò có lợi cho sự trưởng thành lâu dài của trẻ hơn.',
          },
          {
            zh: '比起被动听课，动手实践更能激发学生的潜能。',
            pinyin: 'Bǐqǐ bèidòng tīngkè, dòngshǒu shíjiàn gèng néng jīfā xuésheng de qiánnéng.',
            vi: 'So với nghe giảng thụ động, thực hành bằng tay càng dễ khơi dậy tiềm năng của học sinh.',
          },
        ],
        commonMistake:
          'Tránh lược mất “更” hoặc từ biểu thị mức độ ở vế B khiến câu mất sắc thái so sánh.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Phụ huynh trò chuyện sau buổi họp lớp',
        speaker: '杨涛',
        zh: '听说新学期学校取消了不少死记硬背的作业，改成了项目式调研，你觉得靠谱吗？',
        pinyin: 'Tīngshuō xīn xuéqī xuéxiào qǔxiāo le bùshǎo sǐjì-yìngbèi de zuòyè, gǎichéng le xiàngmùshì diàoyán, nǐ juéde kàopǔ ma?',
        vi: 'Nghe nói học kỳ mới trường bỏ khá nhiều bài học vẹt, đổi sang dự án tìm hiểu thực tế, anh thấy ổn không?',
      },
      {
        scene: 'Tình huống 1 · Phụ huynh trò chuyện sau buổi họp lớp',
        speaker: '陆颖',
        zh: '我觉得方向很对。比起单纯灌输知识，这种做法重在启发孩子提出问题和自主探索。',
        pinyin: 'Wǒ juéde fāngxiàng hěn duì. Bǐqǐ dānchún guànshū zhīshi, zhè zhǒng zuòfǎ zhòng zài qǐfā háizi tíchū wèntí hé zìzhǔ tànsuǒ.',
        vi: 'Mình thấy hướng đi rất đúng. So với việc nhồi nhét kiến thức đơn thuần, cách này chú trọng khơi dậy cho trẻ thói quen đặt câu hỏi và tự khám phá.',
      },
      {
        scene: 'Tình huống 1 · Phụ huynh trò chuyện sau buổi họp lớp',
        speaker: '杨涛',
        zh: '可是现在孩子写报告时经常直接问AI，会不会反而变懒？',
        pinyin: 'Kěshì xiànzài háizi xiě bàogào shí jīngcháng zhíjiē wèn AI, huì bú huì fǎn’ér biàn lǎn?',
        vi: 'Nhưng giờ bọn trẻ viết báo cáo hay hỏi thẳng AI, liệu có thành lười suy nghĩ không?',
      },
      {
        scene: 'Tình huống 2 · Vai trò của tư duy phản biện trong kỷ nguyên AI',
        speaker: '陆颖',
        zh: '那就要看老师怎么引导了。使用AI的前提是孩子具备逻辑思辨能力，懂得质疑它给的答案。',
        pinyin: 'Nà jiù yào kàn lǎoshī zěnme yǐndǎo le. Shǐyòng AI de qiántí shì háizi jùbèi luóji sībiàn nénglì, dǒngde zhìyí tā gěi de dá’àn.',
        vi: 'Còn tùy giáo viên hướng dẫn thế nào nữa. Tiền đề để dùng AI là trẻ có năng lực logic phản biện và biết đặt câu hỏi trước đáp án nó đưa ra.',
      },
      {
        scene: 'Tình huống 2 · Vai trò của tư duy phản biện trong kỷ nguyên AI',
        speaker: '杨涛',
        zh: '有道理。再加上跨学科任务，确实能锻炼综合素质和数字素养。',
        pinyin: 'Yǒu dàolǐ. Zài jiāshàng kuàxuékē rènwu, quèshí néng duànliàn zōnghé sùzhì hé shùzì sùyǎng.',
        vi: 'Có lý thật. Kết hợp thêm nhiệm vụ liên ngành đúng là giúp rèn tố chất tổng hợp và năng lực số.',
      },
      {
        scene: 'Tình huống 2 · Vai trò của tư duy phản biện trong kỷ nguyên AI',
        speaker: '陆颖',
        zh: '只要保护好他们的好奇心，未来一定能把每个孩子的潜能都激发出来。',
        pinyin: 'Zhǐyào bǎohù hǎo tāmen de hàoqíxīn, wèilái yídìng néng bǎ měi gè háizi de qiánnéng dōu jīfā chūlái.',
        vi: 'Chỉ cần giữ gìn tốt sự tò mò của các con, tương lai nhất định sẽ khơi dậy được tiềm năng của từng đứa trẻ.',
      },
    ],
    readingPassage: {
      title: 'AI时代，我们到底该学什么',
      zh: '当人工智能能够在几秒内总结长篇文献、生成代码甚至写作时，传统靠单向灌输和死记硬背的课堂正面临深刻反思。比起记住大量随时可以查到的标准答案，未来教育重在培养学生提问、质疑和探索未知的能力。善用智能工具的前提是具备扎实的逻辑基础与理性思辨素养，否则人很容易沦为被算法牵着走的旁观者。因此，越来越多学校开始尝试跨学科项目，鼓励学生在解决真实问题中保护好奇心、挖掘自身潜能。只有把创新思维、协作精神与综合素质练扎实，我们才能在迅速变化的科技浪潮中始终保持清醒和主动，而不被机器轻易替代。',
      pinyin:
        'Dāng réngōng zhìnéng nénggòu zài jǐ miǎo nèi zǒngjié chángpiān wénxiàn, shēngchéng dàimǎ shènzhì xiězuò shí, chuántǒng kào dānxiàng guànshū hé sǐjì-yìngbèi de kètáng zhèng miànlín shēnkè fǎnsī. Bǐqǐ jìzhù dàliàng suíshí kěyǐ chádào de biāozhǔn dá’àn, wèilái jiàoyù zhòng zài péiyǎng xuésheng tíwèn, zhìyí hé tànsuǒ wèizhī de nénglì. Shànyòng zhìnéng gōngjù de qiántí shì jùbèi zhāshí de luóji jīchǔ yǔ lǐxìng sībiàn sùyǎng, fǒuzé rén hěn róngyì lúnwéi bèi suànfǎ qiānzhe zǒu de pángguānzhě. Yīncǐ, yuèláiyuè duō xuéxiào kāishǐ chángshì kuàxuékē xiàngmù, gǔlì xuésheng zài jiějué zhēnshí wèntí zhōng bǎohù hàoqíxīn, wājué zìshēn qiánnéng. Zhǐyǒu bǎ chuàngxīn sīwéi, xiézuò jīngshén yǔ zōnghé sùzhì liàn zhāshí, wǒmen cái néng zài xùnsù biànhuà de kējì làngcháo zhōng shǐzhōng bǎochí qīngxǐng hé zhǔdòng, ér búbèi jīqì qīngyì tìdài.',
      vi: 'Khi trí tuệ nhân tạo có thể tóm tắt tài liệu dài, viết mã và thậm chí soạn bài chỉ trong vài giây, mô hình lớp học truyền thống dựa vào nhồi nhét một chiều và học vẹt đang đứng trước cuộc nhìn nhận lại sâu sắc. So với việc nhớ thuộc hàng đống đáp án chuẩn có thể tra cứu bất cứ lúc nào, giáo dục tương lai chú trọng rèn cho học sinh năng lực đặt câu hỏi, phản biện và khám phá điều chưa biết. Tiền đề để sử dụng tốt công cụ thông minh là sở hữu nền tảng logic vững chắc cùng phẩm chất tư duy phản biện lý trí, nếu không con người dễ trở thành kẻ đứng nhìn bị thuật toán dẫn dắt. Vì thế, ngày càng nhiều trường thử nghiệm dự án liên ngành, khuyến khích học sinh gìn giữ sự tò mò và khai phá tiềm năng khi giải quyết vấn đề thực tế. Chỉ khi rèn chắc tư duy sáng tạo, tinh thần hợp tác và tố chất tổng hợp, ta mới luôn tỉnh táo, chủ động giữa làn sóng công nghệ đổi thay nhanh chóng mà không dễ bị máy móc thay thế.',
      questions: [
        {
          question: 'Theo tác giả, giáo dục trong tương lai cần ưu tiên rèn năng lực nào thay vì học vẹt?',
          options: [
            'Ghi nhớ càng nhiều đáp án chuẩn càng tốt.',
            'Đặt câu hỏi, phản biện và khám phá điều chưa biết.',
            'Tắt hoàn toàn máy tính và công cụ tìm kiếm trong trường.',
            'Chỉ học một môn duy nhất để đạt điểm cao.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn viết: “未来教育重在培养学生提问、质疑和探索未知的能力”.',
        },
        {
          question: 'Điều gì xảy ra nếu người dùng công cụ thông minh thiếu nền tảng logic và phản biện?',
          options: [
            'Sẽ tự động sáng tạo ra nhiều công nghệ mới hơn.',
            'Rất dễ trở thành người ngoài cuộc bị thuật toán dẫn dắt.',
            'Sẽ học nhanh hơn gấp đôi bạn bè.',
            'Không còn cần dự án liên ngành nữa.',
          ],
          answerIndex: 1,
          explanation: 'Tác giả cảnh báo: “否则人很容易沦为被算法牵着走的旁观者”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['素质', '素养'],
        pinyins: ['sùzhì', 'sùyǎng'],
        difference:
          '“素质” nhấn mạnh phẩm chất, năng lực nền tảng (vốn có hoặc rèn luyện chung) như tố chất tâm lý, sức khỏe, năng lực tổng hợp; “素养” nhấn mạnh nền tảng tri thức, kỹ năng và tu dưỡng được bồi đắp lâu dài trong một lĩnh vực cụ thể (số, văn hóa, khoa học).',
        examples: [
          {
            zh: '遇到突发情况时，他的心理素质非常稳定。',
            pinyin: 'Yùdào tūfā qíngkuàng shí, tā de xīnlǐ sùzhì fēicháng wěndìng.',
            vi: 'Khi gặp tình huống bất ngờ, tố chất tâm lý của anh ấy rất vững vàng.',
          },
          {
            zh: '多读经典文学作品，有助于提升人文素养。',
            pinyin: 'Duō dú jīngdiǎn wénxué zuòpǐn, yǒuzhù yú tíshēng rénwén sùyǎng.',
            vi: 'Đọc nhiều tác phẩm văn học kinh điển giúp nâng cao nền tảng văn hóa nhân văn.',
          },
        ],
      },
      {
        words: ['启发', '灌输'],
        pinyins: ['qǐfā', 'guànshū'],
        difference:
          'Đây là hai phương pháp giáo dục đối lập: “启发” là gợi mở nhẹ nhàng để người học tự nghĩ ra; “灌输” là nhồi nhét, áp đặt thông tin một chiều vào đầu người nghe.',
        examples: [
          {
            zh: '老师的几个例子启发了大家新的设计思路。',
            pinyin: 'Lǎoshī de jǐ gè lìzi qǐfā le dàjiā xīn de shèjì sīlù.',
            vi: 'Vài ví dụ của cô giáo đã khơi gợi ý tưởng thiết kế mới cho cả lớp.',
          },
          {
            zh: '不要强行把自己的观点灌输给孩子。',
            pinyin: 'Búyào qiángxíng bǎ zìjǐ de guāndiǎn guànshū gěi háizi.',
            vi: 'Đừng ép buộc nhồi nhét quan điểm của mình vào đầu trẻ.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Từ học thuộc lòng thi cử đến giáo dục “素质教育”',
      titleZh: '从应试训练到综合素质培养',
      content:
        'Giáo dục Trung Quốc truyền thống nổi tiếng với “应试教育” (giáo dục hướng tới thi cử) và cường độ luyện đề cao. Tuy nhiên, trong những năm gần đây, các trường đại học và trung học hàng đầu đẩy mạnh cải cách hướng tới “素质教育” (phát triển năng lực toàn diện), kết hợp thực hành khoa học, nghệ thuật và phản biện xã hội.',
      tips: [
        'Cụm “填鸭式教学” (lối dạy nhồi vịt) dùng để phê phán kiểu dạy chỉ nhồi kiến thức một chiều.',
        'Trong môi trường học thuật, câu “提出一个好问题比解决一个问题更重要” rất hay được nhắc tới.',
        'Các cuộc thi tranh biện sinh viên (“辩论赛”) là sân chơi rèn tư duy logic và phản biện rất phổ biến.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ mô tả đúng lối dạy học truyền thống chỉ truyền đạt một chiều không khơi gợi suy nghĩ:',
        options: ['启发', '灌输', '探索', '质疑'],
        answerIndex: 1,
        explanation: '“灌输” nghĩa là nhồi nhét, truyền đạt áp đặt một chiều.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc “……的前提是……”?',
        options: [
          '学好外语的前提是保持每天坚持练习。',
          '的前提是学好外语，每天练习。',
          '保持每天练习的前提是学好外语。',
          '他很高兴的前提是昨天赢了。',
        ],
        answerIndex: 0,
        explanation: 'Điều kiện nền tảng (kiên trì luyện mỗi ngày) luôn đứng sau “的前提是”.',
      },
      {
        question: 'Cụm từ “跨学科” có nghĩa là gì?',
        options: [
          'Chỉ tập trung học một môn chuyên sâu.',
          'Kết hợp kiến thức và phương pháp từ nhiều lĩnh vực/môn học khác nhau.',
          'Bỏ học giữa chừng.',
          'Thi vượt cấp sớm hơn quy định.',
        ],
        answerIndex: 1,
        explanation: '“跨” là vượt qua/kết nối giữa nhiều môn học (“学科”).',
      },
      {
        question: 'Điểm khác nhau giữa “素质” và “素养” là gì?',
        options: [
          '“素质” thiên về tố chất nền tảng chung (như tâm lý, thể chất); “素养” thiên về kiến thức, kỹ năng bồi đắp lâu dài trong một lĩnh vực.',
          '“素养” chỉ dùng cho vận động viên.',
          'Hai từ không dùng được trong giáo dục.',
          '“素质” chỉ mang nghĩa tiêu cực.',
        ],
        answerIndex: 0,
        explanation: 'Ta nói “心理素质” và “数字素养/人文素养”.',
      },
      {
        question: 'Theo bài đọc, vì sao giá trị của việc học vẹt đang suy giảm nhanh?',
        options: [
          'Vì trường học không còn thư viện.',
          'Vì AI có thể tra cứu, tóm tắt và tạo đáp án chuẩn chỉ trong vài giây.',
          'Vì học sinh không cần biết đọc viết nữa.',
          'Vì không ai còn sử dụng máy tính.',
        ],
        answerIndex: 1,
        explanation: 'Mở đầu bài đọc nhấn mạnh AI xử lý tóm tắt và tạo đáp án trong vài giây.',
      },
    ],
  },

  // ==================== BÀI 19 ====================
  {
    id: 'hsk5-u19',
    level: 5,
    unit: 19,
    chapter: 4,
    chapterTitle: 'Khoa học, Kinh doanh & Toàn cầu',
    title: 'Dịch chuyển dân cư & Nông thôn mới',
    titleZh: '年轻人返乡为乡村注入新活力',
    titlePinyin: 'Niánqīng rén fǎnxiāng wèi xiāngcūn zhùrù xīn huólì',
    description:
      'Khám phá làn sóng người trẻ rời phố về quê khởi nghiệp bằng thương mại điện tử, du lịch cộng đồng và phát triển nông thôn bền vững.',
    vocabulary: [
      {
        hanzi: '返乡',
        pinyin: 'fǎnxiāng',
        meaning: 'trở về quê hương',
        pos: 'Động từ',
        collocations: [
          { zh: '返乡创业', pinyin: 'fǎnxiāng chuàngyè', vi: 'về quê khởi nghiệp' },
          { zh: '返乡青年', pinyin: 'fǎnxiāng qīngnián', vi: 'người trẻ trở về quê' },
        ],
        exampleZh: '越来越多在一线城市积累了经验的年轻人选择返乡创业。',
        examplePinyin: 'Yuèláiyuè duō zài yīxiàn chéngshì jīlěi le jīngyàn de niánqīng rén xuǎnzé fǎnxiāng chuàngyè.',
        exampleVi: 'Ngày càng nhiều bạn trẻ tích lũy kinh nghiệm ở thành phố lớn chọn trở về quê khởi nghiệp.',
      },
      {
        hanzi: '迁徙',
        pinyin: 'qiānxǐ',
        meaning: 'dịch chuyển, di cư (dân cư, động vật)',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '人口迁徙', pinyin: 'rénkǒu qiānxǐ', vi: 'dịch chuyển dân cư' },
          { zh: '双向迁徙', pinyin: 'shuāngxiàng qiānxǐ', vi: 'di chuyển hai chiều' },
        ],
        exampleZh: '从单向进城到城乡双向迁徙，反映了年轻人价值观的新变化。',
        examplePinyin: 'Cóng dānxiàng jìnchéng dào chéngxiāng shuāngxiàng qiānxǐ, fǎnyìng le niánqīng rén jiàzhíguān de xīn biànhuà.',
        exampleVi: 'Từ đổ lên phố một chiều sang dịch chuyển hai chiều phố-quê phản ánh đổi thay mới trong hệ giá trị người trẻ.',
      },
      {
        hanzi: '振兴',
        pinyin: 'zhènxīng',
        meaning: 'chấn hưng, vực dậy phát triển mạnh',
        pos: 'Động từ',
        collocations: [
          { zh: '乡村振兴', pinyin: 'xiāngcūn zhènxīng', vi: 'phát triển toàn diện nông thôn' },
          { zh: '振兴经济', pinyin: 'zhènxīng jīngjì', vi: 'vực dậy kinh tế' },
        ],
        exampleZh: '人才回归与产业升级，是推动乡村振兴的重要力量。',
        examplePinyin: 'Réncái huíguī yǔ chǎnyè shēngjí, shì tuīdòng xiāngcūn zhènxīng de zhòngyào lìliàng.',
        exampleVi: 'Nhân tài quay về cùng nâng cấp ngành nghề là lực lượng quan trọng thúc đẩy nông thôn phát triển.',
      },
      {
        hanzi: '注入',
        pinyin: 'zhùrù',
        meaning: 'thổi vào, bổ sung thêm (sức sống, nguồn vốn)',
        pos: 'Động từ',
        collocations: [
          { zh: '注入活力', pinyin: 'zhùrù huólì', vi: 'thổi thêm sức sống' },
          { zh: '注入动力', pinyin: 'zhùrù dònglì', vi: 'tiếp thêm động lực' },
        ],
        exampleZh: '新理念和互联网思维，为古老的村落注入了全新的商业活力。',
        examplePinyin: 'Xīn lǐniàn hé hùliánwǎng sīwéi, wèi gǔlǎo de cūnluò zhùrù le quánxīn de shāngyè huólì.',
        exampleVi: 'Tư duy mới và cách làm internet đã thổi sức sống thương mại hoàn toàn mới vào ngôi làng cổ.',
      },
      {
        hanzi: '特色',
        pinyin: 'tèsè',
        meaning: 'nét đặc trưng, bản sắc riêng',
        pos: 'Danh từ',
        collocations: [
          { zh: '当地特色', pinyin: 'dāngdì tèsè', vi: 'nét đặc sắc địa phương' },
          { zh: '独具特色', pinyin: 'dújù tèsè', vi: 'mang nét riêng độc đáo' },
        ],
        exampleZh: '发展乡村旅游不能千篇一律，必须挖掘出真正的当地特色。',
        examplePinyin: 'Fāzhǎn xiāngcūn lǚyóu bùnéng qiānpiān-yílǜ, bìxū wājué chū zhēnzhèng de dāngdì tèsè.',
        exampleVi: 'Phát triển du lịch nông thôn không thể rập khuôn giống nhau mà phải khai phá nét đặc trưng riêng của địa phương.',
      },
      {
        hanzi: '民宿',
        pinyin: 'mínsù',
        meaning: 'nhà nghỉ cộng đồng, homestay',
        pos: 'Danh từ',
        collocations: [
          { zh: '精品民宿', pinyin: 'jīngpǐn mínsù', vi: 'nhà nghỉ bản địa thiết kế đẹp' },
          { zh: '经营民宿', pinyin: 'jīngyíng mínsù', vi: 'kinh doanh homestay' },
        ],
        exampleZh: '他把爷爷留下的老石头屋改造成民宿，旺季时房间一早就被订满。',
        examplePinyin: 'Tā bǎ yéye liúxià de lǎo shítouwū gǎizào chéng mínsù, wàngjì shí fángjiān yìzǎo jiù bèi dìngmǎn.',
        exampleVi: 'Anh ấy cải tạo căn nhà đá cũ của ông nội thành homestay, vào mùa cao điểm phòng luôn kín sớm.',
      },
      {
        hanzi: '电商',
        pinyin: 'diànshāng',
        meaning: 'thương mại điện tử',
        pos: 'Danh từ',
        collocations: [
          { zh: '农村电商', pinyin: 'nóngcūn diànshāng', vi: 'thương mại điện tử nông thôn' },
          { zh: '电商平台', pinyin: 'diànshāng píngtái', vi: 'nền tảng thương mại điện tử' },
        ],
        exampleZh: '借助电商平台，山里的优质蜂蜜直接卖到了全国消费者手中。',
        examplePinyin: 'Jièzhù diànshāng píngtái, shānlǐ de yōuzhì fēngmì zhíjiē mài dào le quánguó xiāofèizhě shǒuzhōng.',
        exampleVi: 'Nhờ nền tảng thương mại điện tử, mật ong ngon trên núi bán thẳng tới tay người tiêu dùng cả nước.',
      },
      {
        hanzi: '基础设施',
        pinyin: 'jīchǔ shèshī',
        meaning: 'cơ sở hạ tầng',
        pos: 'Danh từ',
        collocations: [
          { zh: '完善基础设施', pinyin: 'wánshàn jīchǔ shèshī', vi: 'hoàn thiện cơ sở hạ tầng' },
          { zh: '交通基础设施', pinyin: 'jiāotōng jīchǔ shèshī', vi: 'hạ tầng giao thông' },
        ],
        exampleZh: '宽带网络和物流站点等基础设施完善后，农村创业变得方便多了。',
        examplePinyin: 'Kuāndài wǎngluò hé wùliú zhàndiǎn děng jīchǔ shèshī wánshàn hòu, nóngcūn chuàngyè biàndé fāngbiàn duō le.',
        exampleVi: 'Sau khi hạ tầng như mạng băng rộng và điểm giao nhận hàng hoàn thiện, khởi nghiệp ở nông thôn tiện hơn hẳn.',
      },
      {
        hanzi: '机遇',
        pinyin: 'jīyù',
        meaning: 'cơ hội lớn, thời cơ',
        pos: 'Danh từ',
        collocations: [
          { zh: '抓住机遇', pinyin: 'zhuāzhù jīyù', vi: 'nắm bắt cơ hội' },
          { zh: '发展机遇', pinyin: 'fāzhǎn jīyù', vi: 'cơ hội phát triển' },
        ],
        exampleZh: '乡村并非缺乏机遇，只是需要懂市场、会运营的人去发现。',
        examplePinyin: 'Xiāngcūn bìngfēi quēfá jīyù, zhǐshì xūyào dǒng shìchǎng, huì yùnyíng de rén qù fāxiàn.',
        exampleVi: 'Nông thôn không hề thiếu thời cơ, chỉ cần người hiểu thị trường và biết vận hành đến khám phá.',
      },
      {
        hanzi: '流失',
        pinyin: 'liúshī',
        meaning: 'thất thoát, hao hụt dần (nhân lực, tài nguyên)',
        pos: 'Động từ',
        collocations: [
          { zh: '人才流失', pinyin: 'réncái liúshī', vi: 'chảy máu nhân tài' },
          { zh: '水土流失', pinyin: 'shuǐtǔ liúshī', vi: 'xói mòn đất và nước' },
        ],
        exampleZh: '过去许多偏远村庄面临严重的年轻人流失问题，平时非常冷清。',
        examplePinyin: 'Guòqù xǔduō piānyuǎn cūnzhuāng miànlín yánzhòng de niánqīng rén liúshī wèntí, píngshí fēicháng lěngqīng.',
        exampleVi: 'Trước kia nhiều làng xa đối mặt tình trạng mất dần người trẻ rất nghiêm trọng, ngày thường vô cùng vắng vẻ.',
      },
      {
        hanzi: '扎根',
        pinyin: 'zhāgēn',
        meaning: 'bén rễ, gắn bó lâu dài',
        pos: 'Động từ',
        collocations: [
          { zh: '扎根乡村', pinyin: 'zhāgēn xiāngcūn', vi: 'gắn bó lâu dài với làng quê' },
          { zh: '深深扎根', pinyin: 'shēnshēn zhāgēn', vi: 'bén rễ sâu' },
        ],
        exampleZh: '想真正做成品牌，光靠一时热度不行，必须沉下心来在当地扎根。',
        examplePinyin: 'Xiǎng zhēnzhèng zuòchéng pǐnpái, guāng kào yìshí rèdù bùxíng, bìxū chénxià xīn lái zài dāngdì zhāgēn.',
        exampleVi: 'Muốn thật sự xây dựng thương hiệu thì chỉ dựa vào cơn sốt nhất thời là không đủ, phải lắng lòng gắn bó lâu dài tại địa phương.',
      },
      {
        hanzi: '焕发',
        pinyin: 'huànfā',
        meaning: 'bừng lên, tỏa ra sức sống mới',
        pos: 'Động từ',
        collocations: [
          { zh: '焕发生机', pinyin: 'huànfā shēngjī', vi: 'bừng lên sức sống' },
          { zh: '焕发新貌', pinyin: 'huànfā xīnmào', vi: 'khoác lên diện mạo mới' },
        ],
        exampleZh: '经过三年打造，这座原本沉寂的小镇重新焕发出生机与魅力。',
        examplePinyin: 'Jīngguò sān nián dǎzào, zhè zuò yuánběn chénjì de xiǎozhèn chóngxīn huànfā chū shēngjī yǔ mèilì.',
        exampleVi: 'Sau ba năm gây dựng, thị trấn từng lặng lẽ này đã bừng lên sức sống và nét quyến rũ mới.',
      },
    ],
    grammar: [
      {
        pattern: '正因如此，……',
        title: 'Kết nối chặt chẽ nguyên nhân trước đó với kết quả hiển nhiên',
        explanation:
          'Dùng mở đầu câu tiếp theo để nhấn mạnh “chính vì lý do vừa nêu nên...”, rất hữu ích khi viết bài nghị luận xã hội mạch lạc.',
        examples: [
          {
            zh: '乡村的基础设施越来越完善。正因如此，更多年轻人愿意回来发展。',
            pinyin: 'Xiāngcūn de jīchǔ shèshī yuèláiyuè wánshàn. Zhèng yīn rúcǐ, gèng duō niánqīng rén yuànyì huílái fāzhǎn.',
            vi: 'Cơ sở hạ tầng nông thôn ngày càng hoàn thiện. Chính vì thế, ngày càng nhiều bạn trẻ muốn quay về phát triển.',
          },
          {
            zh: '老手艺缺乏销路。正因如此，农村电商才显得尤为关键。',
            pinyin: 'Lǎo shǒuyì quēfá xiāolù. Zhèng yīn rúcǐ, nóngcūn diànshāng cái xiǎnde yóuwéi guānjiàn.',
            vi: 'Nghề thủ công xưa thiếu đầu ra. Chính vì vậy, thương mại điện tử nông thôn mới trở nên đặc biệt quan trọng.',
          },
        ],
        commonMistake:
          '“正因如此” đã bao gồm “因” (vì) nên không nối thêm “因为” lặp nghĩa ngay phía trước.',
      },
      {
        pattern: '不失为……',
        title: 'Nhận xét thận trọng nhưng tích cực (cũng là một lựa chọn không tồi)',
        explanation:
          '“不失为” dùng khi đưa ra một phương án, giải pháp hay hướng đi đáng cân nhắc dù chưa chắc là duy nhất.',
        examples: [
          {
            zh: '把老房子改造成特色民宿，不失为盘活闲置资源的好办法。',
            pinyin: 'Bǎ lǎo fángzi gǎizào chéng tèsè mínsù, bùshī wéi pánhuó xiánzhì zīyuán de hǎo bànfǎ.',
            vi: 'Cải tạo nhà cũ thành homestay đặc trưng cũng là một cách hay để tận dụng tài nguyên bỏ không.',
          },
          {
            zh: '在大城市打拼几年后再返乡创业，不失为一种理性选择。',
            pinyin: 'Zài dà chéngshì dǎpīn jǐ nián hòu zài fǎnxiāng chuàngyè, bùshī wéi yì zhǒng lǐxìng xuǎnzé.',
            vi: 'Bươn chải vài năm ở thành phố lớn rồi về quê khởi nghiệp cũng là một lựa chọn lý trí.',
          },
        ],
        commonMistake:
          'Theo sau “不失为” thường là cụm danh từ đánh giá như “一种好方法”, “一个不错的选择”.',
      },
      {
        pattern: '从……到……，反映出……',
        title: 'Khái quát sự chuyển dịch xu hướng theo thời gian',
        explanation:
          'Dùng để so sánh điểm xuất phát và trạng thái mới, rồi rút ra nhận định sâu sắc ở vế sau.',
        examples: [
          {
            zh: '从外出打工到返乡电商，反映出农村发展模式的升级。',
            pinyin: 'Cóng wàichū dǎgōng dào fǎnxiāng diànshāng, fǎnyìng chū nóngcūn fāzhǎn móshì de shēngjí.',
            vi: 'Từ đi xa làm thuê đến về quê làm thương mại điện tử, phản ánh bước nâng cấp mô hình phát triển nông thôn.',
          },
          {
            zh: '从追求高薪到看重生活质量，反映出当代青年的多元追求。',
            pinyin: 'Cóng zhuīqiú gāoxīn dào kànzhòng shēnghuó zhìliàng, fǎnyìng chū dāngdài qīngnián de duōyuán zhuīqiú.',
            vi: 'Từ theo đuổi lương cao đến coi trọng chất lượng sống, phản ánh mong cầu đa dạng của giới trẻ ngày nay.',
          },
        ],
        commonMistake:
          'Hai vế sau “从” và “到” cần cân xứng về loại từ/cụm từ (đều là cụm động từ hoặc đều là danh từ).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Gặp lại bạn cũ về quê mở homestay',
        speaker: '韩冰',
        zh: '好久不见！没想到你真的辞掉上海的工作，返乡做起民宿了。',
        pinyin: 'Hǎojiǔ bújiàn! Méi xiǎngdào nǐ zhēnde cídiào Shànghǎi de gōngzuò, fǎnxiāng zuòqǐ mínsù le.',
        vi: 'Lâu lắm không gặp! Không ngờ cậu thật sự nghỉ việc ở Thượng Hải về quê làm homestay rồi.',
      },
      {
        scene: 'Tình huống 1 · Gặp lại bạn cũ về quê mở homestay',
        speaker: '宋飞',
        zh: '是啊，村里这两年修好了路，网络和快递等基础设施也很方便。正因如此，我才敢回来扎根。',
        pinyin: 'Shì a, cūnlǐ zhè liǎng nián xiūhǎo le lù, wǎngluò hé kuàidì děng jīchǔ shèshī yě hěn fāngbiàn. Zhèng yīn rúcǐ, wǒ cái gǎn huílái zhāgēn.',
        vi: 'Ừ, hai năm nay làng làm đường xong rồi, mạng và giao hàng nhanh cũng rất tiện. Chính vì vậy mình mới dám về gắn bó lâu dài.',
      },
      {
        scene: 'Tình huống 1 · Gặp lại bạn cũ về quê mở homestay',
        speaker: '韩冰',
        zh: '村子确实变化太大了，以前年轻人流失严重，现在到处都很热闹。',
        pinyin: 'Cūnzi quèshí biànhuà tài dà le, yǐqián niánqīng rén liúshī yánzhòng, xiànzài dàochù dōu hěn rènào.',
        vi: 'Làng đổi thay nhiều thật, trước đây người trẻ bỏ đi hết, giờ đi đâu cũng nhộn nhịp.',
      },
      {
        scene: 'Tình huống 2 · Kết hợp du lịch bản địa với thương mại điện tử',
        speaker: '宋飞',
        zh: '我们不光做住宿，还利用电商卖村里的特色茶叶和手工糕点，给老乡们多了不少收入。',
        pinyin: 'Wǒmen bùguāng zuò zhùsù, hái lìyòng diànshāng mài cūnlǐ de tèsè cháyè hé shǒugōng gāodiǎn, gěi lǎoxiāngmen duō le bùshǎo shōurù.',
        vi: 'Bọn mình không chỉ làm lưu trú mà còn tận dụng thương mại điện tử bán trà đặc sản và bánh thủ công của làng, giúp bà con có thêm thu nhập.',
      },
      {
        scene: 'Tình huống 2 · Kết hợp du lịch bản địa với thương mại điện tử',
        speaker: '韩冰',
        zh: '从单一务农到文旅融合，确实为乡村振兴注入了新活力。',
        pinyin: 'Cóng dānyī wùnóng dào wénlǚ rónghé, quèshí wèi xiāngcūn zhènxīng zhùrù le xīn huólì.',
        vi: 'Từ làm nông thuần túy sang kết hợp văn hóa du lịch, đúng là đã thổi sức sống mới vào nông thôn.',
      },
      {
        scene: 'Tình huống 2 · Kết hợp du lịch bản địa với thương mại điện tử',
        speaker: '宋飞',
        zh: '只要抓住机遇、用心经营，回到小地方发展不失为一条让家乡重新焕发生机的好路。',
        pinyin: 'Zhǐyào zhuāzhù jīyù, yòngxīn jīngyíng, huídào xiǎo dìfang fāzhǎn bùshī wéi yì tiáo ràng jiāxiāng chóngxīn huànfā shēngjī de hǎo lù.',
        vi: 'Chỉ cần nắm bắt cơ hội và làm bằng tâm huyết, về vùng quê phát triển cũng là con đường rất tốt giúp quê hương bừng sức sống trở lại.',
      },
    ],
    readingPassage: {
      title: '双向迁徙中的乡村新貌',
      zh: '过去几十年里，大批年轻人离开家乡涌向大城市，造成许多农村人口流失、产业冷清。如今，从单向进城到城乡双向迁徙，这一变化反映出中国社会发展的新阶段。随着农村交通、网络和物流等基础设施不断完善，返乡创业迎来了前所未有的机遇。正因如此，越来越多的青年带着城市里学到的设计与运营经验回到故乡，把老宅改成特色民宿，通过电商平台把山货卖向全国。他们扎根田野与古镇，不仅为乡村振兴注入了宝贵的新活力，也让曾经沉寂的土地重新焕发出生机。更重要的是，这种双向流动让城市与乡村彼此补位，回到家乡发展正不失为年轻人实现价值的另一种选择。',
      pinyin:
        'Guòqù jǐshí nián lǐ, dàpī niánqīng rén líkāi jiāxiāng yǒngxiàng dà chéngshì, zàochéng xǔduō nóngcūn rénkǒu liúshī, chǎnyè lěngqīng. Rújīn, cóng dānxiàng jìnchéng dào chéngxiāng shuāngxiàng qiānxǐ, zhè yí biànhuà fǎnyìng chū Zhōngguó shèhuì fāzhǎn de xīn jiēduàn. Suízhe nóngcūn jiāotōng, wǎngluò hé wùliú děng jīchǔ shèshī búduàn wánshàn, fǎnxiāng chuàngyè yínglái le qiánsuǒ-wèiyǒu de jīyù. Zhèng yīn rúcǐ, yuèláiyuè duō de qīngnián dàizhe chéngshì lǐ xuédào de shèjì yǔ yùnyíng jīngyàn huídào gùxiāng, bǎ lǎozhái gǎichéng tèsè mínsù, tōngguò diànshāng píngtái bǎ shānhuò mài xiàng quánguó. Tāmen zhāgēn tiányě yǔ gǔzhèn, bùjǐn wèi xiāngcūn zhènxīng zhùrù le bǎoguì de xīn huólì, yě ràng céngjīng chénjì de tǔdì chóngxīn huànfā chū shēngjī. Gèng zhòngyào de shì, zhè zhǒng shuāngxiàng liúdòng ràng chéngshì yǔ xiāngcūn bǐcǐ bǔwèi, huídào jiāxiāng fāzhǎn zhèng bùshī wéi niánqīng rén shíxiàn jiàzhí de lìng yì zhǒng xuǎnzé.',
      vi: 'Trong vài thập kỷ qua, đông đảo người trẻ rời quê đổ về thành phố lớn, khiến nhiều vùng nông thôn thất thoát dân số và ngành nghề vắng vẻ. Ngày nay, từ đổ lên phố một chiều sang dịch chuyển hai chiều phố-quê, sự đổi thay ấy phản ánh giai đoạn phát triển mới của xã hội Trung Quốc. Khi cơ sở hạ tầng nông thôn như giao thông, mạng và giao nhận hàng ngày càng hoàn thiện, việc về quê khởi nghiệp đón nhận những thời cơ chưa từng có. Chính vì vậy, ngày càng nhiều thanh niên mang theo kinh nghiệm thiết kế và vận hành học ở thành thị trở về cố hương, cải tạo nhà cổ thành homestay đặc trưng và đưa đặc sản núi rừng bán đi cả nước qua thương mại điện tử. Họ gắn bó với đồng ruộng và trấn cổ, không chỉ thổi sức sống quý giá vào nông thôn mà còn giúp vùng đất từng lặng lẽ bừng sinh khí trở lại. Quan trọng hơn nữa, dòng dịch chuyển hai chiều này giúp thành thị và nông thôn bù đắp cho nhau; trở về quê phát triển đang là một lựa chọn đáng cân nhắc để người trẻ khẳng định giá trị bản thân.',
      questions: [
        {
          question: 'Điều kiện quan trọng nào tạo cơ hội cho làn sóng người trẻ về quê khởi nghiệp?',
          options: [
            'Các thành phố lớn đóng cửa hoàn toàn nhà hàng và khách sạn.',
            'Hạ tầng nông thôn như giao thông, internet và giao nhận hàng ngày càng hoàn thiện.',
            'Người trẻ không còn dùng điện thoại thông minh nữa.',
            'Mọi homestay đều miễn phí hoàn toàn.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn viết: “随着农村交通、网络和物流等基础设施不断完善，返乡创业迎来了前所未有的机遇”.',
        },
        {
          question: 'Những người trẻ trở về quê đóng góp gì cho địa phương?',
          options: [
            'Mang kinh nghiệm thiết kế, vận hành về làm homestay và thương mại điện tử giúp quê hương bừng sức sống.',
            'Chỉ ở chơi vài ngày rồi quay lại thành phố ngay.',
            'Thay thế toàn bộ nhà cũ bằng khu công nghiệp nặng.',
            'Tách biệt nông thôn khỏi thị trường cả nước.',
          ],
          answerIndex: 0,
          explanation: 'Bài đọc chỉ rõ: họ biến nhà cũ thành homestay đặc sắc, dùng thương mại điện tử bán đặc sản và thổi sức sống mới cho nông thôn.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['机遇', '机会'],
        pinyins: ['jīyù', 'jīhuì'],
        difference:
          '“机会” là từ phổ thông dùng cho mọi dịp thuận lợi hằng ngày (cơ hội gặp mặt, thi lại); “机遇” mang sắc thái trang trọng và tầm vóc lớn hơn (thời cơ phát triển lịch sử, thị trường, sự nghiệp).',
        examples: [
          {
            zh: '这次技术升级为中小企业带来了难得的发展机遇。',
            pinyin: 'Zhè cì jìshù shēngjí wèi zhōngxiǎo qǐyè dàilái le nándé de fāzhǎn jīyù.',
            vi: 'Đợt nâng cấp công nghệ lần này mang đến thời cơ phát triển hiếm có cho doanh nghiệp vừa và nhỏ.',
          },
          {
            zh: '下周有空的话，我们找个机会一起喝杯茶。',
            pinyin: 'Xià zhōu yǒukòng de huà, wǒmen zhǎo gè jīhuì yìqǐ hē bēi chá.',
            vi: 'Tuần sau rảnh thì bọn mình tìm dịp cùng uống tách trà nhé.',
          },
        ],
      },
      {
        words: ['焕发', '散发'],
        pinyins: ['huànfā', 'sànfā'],
        difference:
          '“焕发” là bừng lên, tỏa ra năng lượng tinh thần tích cực (sức sống, tuổi xuân, diện mạo mới); “散发” là tỏa ra mùi hương, hơi nóng hoặc ánh sáng.',
        examples: [
          {
            zh: '春雨过后，整片茶园重新焕发出勃勃生机。',
            pinyin: 'Chūnyǔ guòhòu, zhěng piàn cháyuán chóngxīn huànfā chū bóbó shēngjī.',
            vi: 'Sau cơn mưa xuân, cả đồi trà bừng lên sức sống tràn trề.',
          },
          {
            zh: '刚出炉的面包散发着诱人的麦香。',
            pinyin: 'Gāng chūlú de miànbāo sànfā zhe yòurén de màixiāng.',
            vi: 'Ổ bánh mì mới ra lò tỏa ra hương lúa mì hấp dẫn.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Từ “逃离北上广” đến “新农人”',
      titleZh: '“新农人”与乡村直播带货',
      content:
        'Khái niệm “新农人” (người làm nông thế hệ mới) chỉ những thanh niên có học thức, rành công nghệ quay về quê làm nông nghiệp sạch, phát triển du lịch bản địa hoặc bán nông sản qua livestream. Họ thay đổi hình ảnh cũ về nghề nông bằng thương hiệu, thiết kế đẹp và chuỗi cung ứng hiện đại.',
      tips: [
        '“北上广” là cách gọi tắt các siêu đô thị Bắc Kinh, Thượng Hải, Quảng Châu.',
        'Trong du lịch Trung Quốc, “农家乐” là quán ăn/nhà vườn kiểu mộc mạc, còn “精品民宿” hướng đến trải nghiệm thiết kế và nghỉ dưỡng tinh tế hơn.',
        'Cụm “助农” (hỗ trợ nông dân tiêu thụ sản phẩm) rất thường xuất hiện trong các chương trình thương mại điện tử cộng đồng.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp nhất: 这座老街修缮后，重新___出了往日的热闹与生机。',
        options: ['散发', '流失', '焕发', '迁徙'],
        answerIndex: 2,
        explanation: '“焕发生机” nghĩa là bừng lên sức sống mới.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc “不失为……”?',
        options: [
          '利用周末学一门新技能，不失为一种充实的安排。',
          '今天不失为下大雨了。',
          '他不失为很累，早点睡吧。',
          '这件衣服不失为特别便宜。',
        ],
        answerIndex: 0,
        explanation: '“不失为 + cụm danh từ” dùng để nhận xét tích cực một lựa chọn/giải pháp.',
      },
      {
        question: 'Cụm từ “返乡创业” có nghĩa là gì?',
        options: [
          'Lên thành phố lớn đi làm thuê.',
          'Trở về quê hương khởi nghiệp làm ăn.',
          'Đi du lịch nước ngoài dài ngày.',
          'Bán nhà ở quê để chuyển hẳn đi nơi khác.',
        ],
        answerIndex: 1,
        explanation: '“返乡” (về quê) + “创业” (khởi nghiệp).',
      },
      {
        question: 'Sự khác nhau giữa “机遇” và “机会” là gì?',
        options: [
          '“机遇” chỉ thời cơ lớn, mang tầm chiến lược/xu thế; “机会” dùng rộng cho mọi dịp thuận lợi thường ngày.',
          '“机会” chỉ dùng trong tin tức kinh tế.',
          '“机遇” mang nghĩa tiêu cực.',
          'Hai từ trái nghĩa nhau hoàn toàn.',
        ],
        answerIndex: 0,
        explanation: 'Ta nói “发展机遇” (thời cơ phát triển) và “找个机会聊天” (tìm dịp trò chuyện).',
      },
      {
        question: 'Theo bài đọc, xu hướng dịch chuyển dân cư đang chuyển biến ra sao?',
        options: [
          'Chỉ còn người lớn tuổi ở thành phố.',
          'Từ đổ lên phố một chiều sang dịch chuyển hai chiều giữa thành thị và nông thôn.',
          'Hoàn toàn ngừng mọi hoạt động giao thương giữa phố và quê.',
          'Tất cả các ngôi làng đều đóng cửa.',
        ],
        answerIndex: 1,
        explanation: 'Đoạn văn nêu rõ: “从单向进城到城乡双向迁徙”.',
      },
    ],
  },

  // ==================== BÀI 20 ====================
  {
    id: 'hsk5-u20',
    level: 5,
    unit: 20,
    chapter: 4,
    chapterTitle: 'Khoa học, Kinh doanh & Toàn cầu',
    title: 'Bản lĩnh cá nhân trước biến động',
    titleZh: '在不确定性中保持内心定力',
    titlePinyin: 'Zài bù quèdìngxìng zhōng bǎochí nèixīn dìnglì',
    description:
      'Rèn luyện bản lĩnh vững vàng, sức bật tinh thần và khả năng lựa chọn tỉnh táo giữa một thế giới biến động nhanh và nhiều bất định.',
    vocabulary: [
      {
        hanzi: '定力',
        pinyin: 'dìnglì',
        meaning: 'sự vững vàng, bản lĩnh nội tâm',
        pos: 'Danh từ',
        collocations: [
          { zh: '内心定力', pinyin: 'nèixīn dìnglì', vi: 'bản lĩnh vững vàng bên trong' },
          { zh: '保持定力', pinyin: 'bǎochí dìnglì', vi: 'giữ vững tâm thế' },
        ],
        exampleZh: '外界变化越快，越考验一个人的内心定力和长期判断。',
        examplePinyin: 'Wàijiè biànhuà yuè kuài, yuè kǎoyàn yígè rén de nèixīn dìnglì hé chángqī pànduàn.',
        exampleVi: 'Bên ngoài thay đổi càng nhanh thì càng thử thách bản lĩnh nội tâm và tầm nhìn dài hạn của mỗi người.',
      },
      {
        hanzi: '波动',
        pinyin: 'bōdòng',
        meaning: 'biến động, dao động lên xuống',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '情绪波动', pinyin: 'qíngxù bōdòng', vi: 'dao động cảm xúc' },
          { zh: '市场波动', pinyin: 'shìchǎng bōdòng', vi: 'biến động thị trường' },
        ],
        exampleZh: '面对经济周期和行业波动，提前做好规划能让人心里更踏实。',
        examplePinyin: 'Miànduì jīngjì zhōuqī hé hángyè bōdòng, tíqián zuòhǎo guīhuà néng ràng rén xīnli gèng tàshi.',
        exampleVi: 'Trước chu kỳ kinh tế và biến động ngành nghề, chuẩn bị kế hoạch từ sớm giúp lòng vững tâm hơn.',
      },
      {
        hanzi: '动摇',
        pinyin: 'dòngyáo',
        meaning: 'lung lay, dao động niềm tin',
        pos: 'Động từ',
        collocations: [
          { zh: '信念动摇', pinyin: 'xìnniàn dòngyáo', vi: 'niềm tin lung lay' },
          { zh: '毫不动摇', pinyin: 'háobù dòngyáo', vi: 'không hề dao động' },
        ],
        exampleZh: '任凭周围声音再嘈杂，他对专业成长的方向始终毫不动摇。',
        examplePinyin: 'Rènpíng zhōuwéi shēngyīn zài cáozá, tā duì zhuānyè chéngzhǎng de fāngxiàng shǐzhōng háobù dòngyáo.',
        exampleVi: 'Mặc cho tiếng ồn xung quanh có lớn đến đâu, hướng phát triển nghề nghiệp của anh ấy vẫn không hề lung lay.',
      },
      {
        hanzi: '韧性',
        pinyin: 'rènxìng',
        meaning: 'sự dẻo dai, sức bật sau biến cố',
        pos: 'Danh từ',
        collocations: [
          { zh: '心理韧性', pinyin: 'xīnlǐ rènxìng', vi: 'sức bền tinh thần' },
          { zh: '充满韧性', pinyin: 'chōngmǎn rènxìng', vi: 'tràn đầy sức bật dẻo dai' },
        ],
        exampleZh: '真正有韧性的人，不是从不跌倒，而是跌倒后能迅速找回节奏。',
        examplePinyin: 'Zhēnzhèng yǒu rènxìng de rén, búshì cóng bù diēdǎo, érshì diēdǎo hòu néng xùnsù zhǎohuí jiézòu.',
        exampleVi: 'Người thật sự dẻo dai không phải chưa từng vấp ngã, mà là ngã rồi nhanh chóng lấy lại nhịp điệu.',
      },
      {
        hanzi: '从容',
        pinyin: 'cóngróng',
        meaning: 'ung dung, bình thản',
        pos: 'Tính từ',
        collocations: [
          { zh: '从容应对', pinyin: 'cóngróng yìngduì', vi: 'ứng phó ung dung' },
          { zh: '态度从容', pinyin: 'tàidù cóngróng', vi: 'thái độ điềm tĩnh' },
        ],
        exampleZh: '有了扎实的储备，面对突发任务时她依然显得十分从容。',
        examplePinyin: 'Yǒu le zhāshí de chǔbèi, miànduì tūfā rènwu shí tā yīrán xiǎnde shífēn cóngróng.',
        exampleVi: 'Nhờ nền tảng chuẩn bị vững chắc, đối mặt nhiệm vụ bất ngờ cô ấy vẫn vô cùng bình thản.',
      },
      {
        hanzi: '取舍',
        pinyin: 'qǔshě',
        meaning: 'sự lựa chọn và buông bỏ',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '学会取舍', pinyin: 'xuéhuì qǔshě', vi: 'học cách chọn và buông' },
          { zh: '做出取舍', pinyin: 'zuòchū qǔshě', vi: 'đưa ra lựa chọn ưu tiên' },
        ],
        exampleZh: '人的时间和精力有限，懂得在关键时刻取舍，是一种重要能力。',
        examplePinyin: 'Rén de shíjiān hé jīnglì yǒuxiàn, dǒngde zài guānjiàn shíkè qǔshě, shì yì zhǒng zhòngyào nénglì.',
        exampleVi: 'Thời gian và sức lực mỗi người có hạn, biết chọn và buông đúng lúc là năng lực rất quan trọng.',
      },
      {
        hanzi: '坚守',
        pinyin: 'jiānshǒu',
        meaning: 'giữ vững, kiên trì bảo vệ (nguyên tắc, vị trí)',
        pos: 'Động từ',
        collocations: [
          { zh: '坚守原则', pinyin: 'jiānshǒu yuánzé', vi: 'giữ vững nguyên tắc' },
          { zh: '坚守初心', pinyin: 'jiānshǒu chūxīn', vi: 'giữ trọn tâm nguyện ban đầu' },
        ],
        exampleZh: '归根结底，能够在变化中站稳脚跟的人，往往坚守着自己的底线。',
        examplePinyin: 'Guīgēn-jiédǐ, nénggòu zài biànhuà zhōng zhànwěn jiǎogēn de rén, wǎngwǎng jiānshǒu zhe zìjǐ de dǐxiàn.',
        exampleVi: 'Suy cho cùng, những người đứng vững giữa đổi thay thường là người giữ vững giới hạn nguyên tắc của mình.',
      },
      {
        hanzi: '坦然',
        pinyin: 'tǎnrán',
        meaning: 'thản nhiên, thanh thản chấp nhận',
        pos: 'Tính từ',
        collocations: [
          { zh: '坦然接受', pinyin: 'tǎnrán jiēshòu', vi: 'thản nhiên chấp nhận' },
          { zh: '坦然面对', pinyin: 'tǎnrán miànduì', vi: 'bình thản đối diện' },
        ],
        exampleZh: '尽力之后，无论结果如何，我们都可以坦然接受。',
        examplePinyin: 'Jìnlì zhīhòu, wúlùn jiéguǒ rúhé, wǒmen dōu kěyǐ tǎnrán jiēshòu.',
        exampleVi: 'Sau khi đã nỗ lực hết mình, dù kết quả ra sao chúng ta cũng có thể thản nhiên đón nhận.',
      },
      {
        hanzi: '视野',
        pinyin: 'shìyě',
        meaning: 'tầm nhìn, góc nhìn mở rộng',
        pos: 'Danh từ',
        collocations: [
          { zh: '开阔视野', pinyin: 'kāikuò shìyě', vi: 'mở rộng tầm nhìn' },
          { zh: '全球视野', pinyin: 'quánqiú shìyě', vi: 'tầm nhìn toàn cầu' },
        ],
        exampleZh: '多接触不同领域的书籍和朋友，能让人跳出小圈子、开阔视野。',
        examplePinyin: 'Duō jiēchù bùtóng lǐngyù de shūjí hé péngyou, néng ràng rén tiàochū xiǎo quānzi, kāikuò shìyě.',
        exampleVi: 'Tiếp xúc nhiều sách và bạn bè thuộc lĩnh vực khác nhau giúp thoát khỏi vòng nhỏ và mở rộng tầm nhìn.',
      },
      {
        hanzi: '格局',
        pinyin: 'géjú',
        meaning: 'tầm vóc, cách nhìn bao quát',
        pos: 'Danh từ',
        collocations: [
          { zh: '打开格局', pinyin: 'dǎkāi géjú', vi: 'mở rộng tầm vóc' },
          { zh: '大格局', pinyin: 'dà géjú', vi: 'tầm nhìn rộng lớn' },
        ],
        exampleZh: '真正有格局的人，不会因为一点眼前得失就斤斤计较。',
        examplePinyin: 'Zhēnzhèng yǒu géjú de rén, búhuì yīnwèi yìdiǎn yǎnqián déshī jiù jīnjīn-jìjiào.',
        exampleVi: 'Người thật sự có tầm vóc sẽ không vì chút được mất trước mắt mà so đo tính toán.',
      },
      {
        hanzi: '清醒',
        pinyin: 'qīngxǐng',
        meaning: 'tỉnh táo, sáng suốt',
        pos: 'Tính từ',
        collocations: [
          { zh: '保持清醒', pinyin: 'bǎochí qīngxǐng', vi: 'giữ sự tỉnh táo' },
          { zh: '头脑清醒', pinyin: 'tóunǎo qīngxǐng', vi: 'đầu óc sáng suốt' },
        ],
        exampleZh: '掌声最热烈的时候，往往最需要保持清醒的自我认知。',
        examplePinyin: 'Zhǎngshēng zuì rèliè de shíhou, wǎngwǎng zuì xūyào bǎochí qīngxǐng de zìwǒ rènzhī.',
        exampleVi: 'Lúc tiếng vỗ tay vang dội nhất thường là lúc cần giữ nhận thức bản thân tỉnh táo nhất.',
      },
      {
        hanzi: '掌控',
        pinyin: 'zhǎngkòng',
        meaning: 'làm chủ, kiểm soát vững vàng',
        pos: 'Động từ',
        collocations: [
          { zh: '掌控节奏', pinyin: 'zhǎngkòng jiézòu', vi: 'làm chủ nhịp điệu' },
          { zh: '掌控生活', pinyin: 'zhǎngkòng shēnghuó', vi: 'làm chủ cuộc sống' },
        ],
        exampleZh: '我们无法掌控天气和外部环境，却可以掌控自己的回应方式。',
        examplePinyin: 'Wǒmen wúfǎ zhǎngkòng tiānqì hé wàibù huánjìng, què kěyǐ zhǎngkòng zìjǐ de huíyìng fāngshì.',
        exampleVi: 'Ta không thể kiểm soát thời tiết và hoàn cảnh bên ngoài, nhưng có thể làm chủ cách phản ứng của chính mình.',
      },
    ],
    grammar: [
      {
        pattern: '任凭……，也……',
        title: 'Khẳng định sự kiên định bất chấp mọi tác động bên ngoài',
        explanation:
          '“任凭” mang sắc thái văn viết mạnh hơn “无论/不管”, nghĩa là “mặc kệ, dù cho...”, thể hiện ý chí vững vàng.',
        examples: [
          {
            zh: '任凭外部环境如何波动，也动摇不了他坚守初心的决心。',
            pinyin: 'Rènpíng wàibù huánjìng rúhé bōdòng, yě dòngyáo bùliǎo tā jiānshǒu chūxīn de juéxīn.',
            vi: 'Mặc cho hoàn cảnh bên ngoài biến động ra sao cũng không lung lay nổi quyết tâm giữ trọn tâm nguyện ban đầu của anh ấy.',
          },
          {
            zh: '任凭别人怎么质疑，她依然按照自己的节奏从容前进。',
            pinyin: 'Rènpíng biérén zěnme zhìyí, tā yīrán ànzhào zìjǐ de jiézòu cóngróng qiánjìn.',
            vi: 'Mặc cho người khác nghi ngờ thế nào, cô ấy vẫn ung dung tiến lên theo nhịp riêng.',
          },
        ],
        commonMistake:
          'Vế đầu thường đi cùng từ nghi vấn hoặc tính từ chỉ mức độ cực đoan (“如何”, “怎么”, “再……”).',
      },
      {
        pattern: '归根结底，……',
        title: 'Rút ra kết luận gốc rễ của cả cuộc bàn luận',
        explanation:
          'Cụm liên kết câu mang nghĩa “suy cho cùng, xét đến tận cùng gốc rễ”, rất hợp để chốt ý ở đoạn kết bài luận HSK 5.',
        examples: [
          {
            zh: '归根结底，内心的安全感来自不断增长的实力与韧性。',
            pinyin: 'Guīgēn-jiédǐ, nèixīn de ānquángǎn láizì búduàn zēngzhǎng de shílì yǔ rènxìng.',
            vi: 'Suy cho cùng, cảm giác an toàn bên trong đến từ thực lực và sức bật không ngừng lớn lên.',
          },
          {
            zh: '职业焦虑归根结底还是对未来缺少清晰规划。',
            pinyin: 'Zhíyè jiāolǜ guīgēn-jiédǐ háishi duì wèilái quēshǎo qīngxī guīhuà.',
            vi: 'Nỗi lo nghề nghiệp xét đến tận cùng vẫn là do thiếu kế hoạch rõ ràng cho tương lai.',
          },
        ],
        commonMistake:
          'Chỉ dùng một lần để tổng kết cuối ý, không đặt đầu mỗi câu liên tiếp gây nặng nề.',
      },
      {
        pattern: '真正……的，在于……',
        title: 'Phân biệt hiện tượng bề mặt với bản chất cốt lõi',
        explanation:
          'Dùng để nhấn mạnh yếu tố then chốt quyết định vấn đề: “điều thật sự... nằm ở...”.',
        examples: [
          {
            zh: '真正拉开人与人差距的，在于长期面对变化时的清醒与取舍。',
            pinyin: 'Zhēnzhèng lākāi rén yǔ rén chājù de, zàiyú chángqī miànduì biànhuà shí de qīngxǐng yǔ qǔshě.',
            vi: 'Điều thật sự tạo khác biệt giữa người với người nằm ở sự tỉnh táo và khả năng chọn bỏ trước biến động lâu dài.',
          },
          {
            zh: '真正成熟的标志，在于能够坦然接受自己无法掌控的部分。',
            pinyin: 'Zhēnzhèng chéngshú de biāozhì, zàiyú nénggòu tǎnrán jiēshòu zìjǐ wúfǎ zhǎngkòng de bùfèn.',
            vi: 'Dấu hiệu trưởng thành thật sự nằm ở khả năng thản nhiên chấp nhận phần bản thân không kiểm soát được.',
          },
        ],
        commonMistake:
          'Sau “在于” phải là cụm danh từ hoặc cụm động từ/mệnh đề nêu nguyên nhân cốt lõi, không dùng câu hỏi ngắn.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Tâm sự về những biến động trong sự nghiệp',
        speaker: '林哲',
        zh: '今年行业波动太大了，身边不少人都在换赛道，说实话我心里也有点动摇。',
        pinyin: 'Jīnnián hángyè bōdòng tài dà le, shēnbiān bùshǎo rén dōu zài huàn sàidào, shuō shíhuà wǒ xīnli yě yǒudiǎn dòngyáo.',
        vi: 'Năm nay ngành biến động lớn quá, quanh mình nhiều người chuyển hướng rồi, nói thật trong lòng mình cũng hơi dao động.',
      },
      {
        scene: 'Tình huống 1 · Tâm sự về những biến động trong sự nghiệp',
        speaker: '顾薇',
        zh: '完全可以理解。越是这种时候，越需要保持清醒，先想清楚自己真正想坚守什么。',
        pinyin: 'Wánquán kěyǐ lǐjiě. Yuè shì zhè zhǒng shíhou, yuè xūyào bǎochí qīngxǐng, xiān xiǎng qīngchu zìjǐ zhēnzhèng xiǎng jiānshǒu shénme.',
        vi: 'Hoàn toàn hiểu được mà. Càng lúc thế này càng cần giữ tỉnh táo, nghĩ rõ xem mình thật sự muốn giữ vững điều gì.',
      },
      {
        scene: 'Tình huống 1 · Tâm sự về những biến động trong sự nghiệp',
        speaker: '林哲',
        zh: '可我怕错过好机会，又怕贸然改变导致前面的积累白费。',
        pinyin: 'Kě wǒ pà cuòguò hǎo jīhuì, yòu pà màorán gǎibiàn dǎozhì qiánmiàn de jīlěi báifèi.',
        vi: 'Nhưng mình sợ lỡ mất cơ hội tốt, lại sợ đổi vội thì công sức tích lũy trước đó đổ sông đổ bể.',
      },
      {
        scene: 'Tình huống 2 · Giữ vững bản lĩnh và học cách chọn bỏ',
        speaker: '顾薇',
        zh: '人生本来就是一个不断取舍的过程。真正决定我们能走多远的，在于内心的定力和心理韧性。',
        pinyin: 'Rénshēng běnlái jiùshì yígè búduàn qǔshě de guòchéng. Zhēnzhèng juédìng wǒmen néng zǒu duō yuǎn de, zàiyú nèixīn de dìnglì hé xīnlǐ rènxìng.',
        vi: 'Cuộc đời vốn là quá trình liên tục lựa chọn và buông bỏ. Điều thật sự quyết định ta đi xa tới đâu nằm ở bản lĩnh nội tâm và sức bền tinh thần.',
      },
      {
        scene: 'Tình huống 2 · Giữ vững bản lĩnh và học cách chọn bỏ',
        speaker: '林哲',
        zh: '听你这么一说，我觉得自己的视野和格局一下打开了不少。',
        pinyin: 'Tīng nǐ zhème yì shuō, wǒ juéde zìjǐ de shìyě hé géjú yíxià dǎkāi le bùshǎo.',
        vi: 'Nghe cậu nói xong, mình thấy tầm nhìn và góc nhìn rộng mở hơn hẳn.',
      },
      {
        scene: 'Tình huống 2 · Giữ vững bản lĩnh và học cách chọn bỏ',
        speaker: '顾薇',
        zh: '归根结底，我们无法掌控外部风浪，但任凭外界怎么变，也要学会从容、坦然地掌控自己的节奏。',
        pinyin: 'Guīgēn-jiédǐ, wǒmen wúfǎ zhǎngkòng wàibù fēnglàng, dàn rènpíng wàijiè zěnme biàn, yě yào xuéhuì cóngróng, tǎnrán de zhǎngkòng zìjǐ de jiézòu.',
        vi: 'Suy cho cùng, ta không thể kiểm soát sóng gió bên ngoài, nhưng dù bên ngoài đổi thay ra sao cũng hãy học cách ung dung, thản nhiên làm chủ nhịp điệu của chính mình.',
      },
    ],
    readingPassage: {
      title: '风浪中的定力',
      zh: '我们正处在一个充满变化的时代，技术迭代、行业波动和突发消息不断冲击着既有的生活秩序。面对不确定性，许多人难免感到焦虑，甚至因为外界的风吹草动而轻易动摇。然而，真正能让人穿过迷雾的，在于内心稳定的定力与持久的韧性。任凭外部世界如何喧哗，清醒的人懂得在关键时刻做出取舍，坚守真正重要的价值与方向。同时，不断拓展视野、放大格局，能帮助我们跳出一时得失，更坦然地看待起伏。哪怕短期内看不到立刻的回报，他们依然愿意扎实地积累实力。归根结底，人生无法事事预测，但我们可以选择以从容的姿态，掌控属于自己的成长节奏。',
      pinyin:
        'Wǒmen zhèng chǔzài yígè chōngmǎn biànhuà de shídài, jìshù diédài, hángyè bōdòng hé tūfā xiāoxi búduàn chōngjī zhe jìyǒu de shēnghuó zhìxù. Miànduì bù quèdìngxìng, xǔduō rén nánmiǎn gǎndào jiāolǜ, shènzhì yīnwèi wàijiè de fēngchuī-cǎodòng ér qīngyì dòngyáo. Rán’ér, zhēnzhèng néng ràng rén chuānguò míwù de, zàiyú nèixīn wěndìng de dìnglì yǔ chíjiǔ de rènxìng. Rènpíng wàibù shìjiè rúhé xuānhuá, qīngxǐng de rén dǒngde zài guānjiàn shíkè zuòchū qǔshě, jiānshǒu zhēnzhèng zhòngyào de jiàzhí yǔ fāngxiàng. Tóngshí, búduàn tuòzhǎn shìyě, fàngdà géjú, néng bāngzhù wǒmen tiàochū yìshí déshī, gèng tǎnrán de kàndài qǐfú. Nǎpà duǎnqī nèi kàn búdào lìkè de huíbào, tāmen yīrán yuànyì zhāshí de jīlěi shílì. Guīgēn-jiédǐ, rénshēng wúfǎ shìshì yùcè, dàn wǒmen kěyǐ xuǎnzé yǐ cóngróng de zītài, zhǎngkòng shǔyú zìjǐ de chéngzhǎng jiézòu.',
      vi: 'Chúng ta đang sống trong thời đại đầy biến động: công nghệ thay đổi liên tục, ngành nghề lên xuống và tin tức bất ngờ không ngừng tác động lên trật tự quen thuộc. Trước sự bất định, nhiều người khó tránh khỏi lo âu, thậm chí vì chút động tĩnh bên ngoài mà dễ dàng lung lay. Tuy nhiên, thứ thật sự giúp con người bước qua sương mù nằm ở bản lĩnh vững vàng bên trong và sức bền dẻo dai. Mặc cho thế giới bên ngoài ồn ào thế nào, người tỉnh táo biết đưa ra lựa chọn và buông bỏ đúng lúc, giữ vững giá trị và phương hướng thực sự quan trọng. Đồng thời, không ngừng mở rộng tầm nhìn và nâng tầm bao quát giúp ta vượt khỏi được mất nhất thời, thản nhiên hơn trước thăng trầm. Dù ngắn hạn chưa thấy kết quả ngay, họ vẫn sẵn lòng tích lũy thực lực một cách chắc chắn. Suy cho cùng, đời người không thể dự đoán hết mọi chuyện, nhưng ta có thể chọn thái độ ung dung để làm chủ nhịp trưởng thành của chính mình.',
      questions: [
        {
          question: 'Theo tác giả, điều gì giúp con người vượt qua sự bất định và sương mù biến động?',
          options: [
            'Dự đoán chính xác tuyệt đối mọi chuyện trong tương lai.',
            'Bản lĩnh vững vàng bên trong và sức bền tinh thần dẻo dai.',
            'Thay đổi hướng đi mỗi khi nghe một tin đồn mới.',
            'Hoàn toàn tránh xa mọi thông tin xã hội.',
          ],
          answerIndex: 1,
          explanation: 'Đoạn văn viết: “真正能让人穿过迷雾的，在于内心稳定的定力与持久的韧性”.',
        },
        {
          question: 'Tác dụng của việc mở rộng tầm nhìn và tầm vóc (“拓展视野、放大格局”) là gì?',
          options: [
            'Giúp thoát khỏi sự bận tâm được mất nhất thời và thản nhiên trước thăng trầm.',
            'Giúp kiểm soát thời tiết và thị trường toàn cầu.',
            'Loại bỏ hoàn toàn mọi biến động trong ngành nghề.',
            'Không cần học thêm kỹ năng mới nữa.',
          ],
          answerIndex: 0,
          explanation: 'Bài đọc chỉ rõ: “能帮助我们跳出一时得失，更坦然地看待起伏”.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['从容', '淡定'],
        pinyins: ['cóngróng', 'dàndìng'],
        difference:
          '“从容” mang sắc thái văn viết thanh lịch, nhấn mạnh thái độ thong dong, bình tĩnh và tự tin khi hành động hoặc xử lý tình huống; “淡定” phổ biến hơn trong khẩu ngữ mạng và đời thường, nhấn mạnh giữ bình tĩnh không hoảng hốt.',
        examples: [
          {
            zh: '面对评委的连环提问，她依然从容地一一作答。',
            pinyin: 'Miànduì píngwěi de liánhuán tíwèn, tā yīrán cóngróng de yīyī zuòdá.',
            vi: 'Trước loạt câu hỏi liên tiếp của giám khảo, cô ấy vẫn ung dung trả lời từng câu một.',
          },
          {
            zh: '遇到突发小插曲，大家都很淡定，没乱了阵脚。',
            pinyin: 'Yùdào tūfā xiǎo chāqǔ, dàjiā dōu hěn dàndìng, méi luàn le zhènjiǎo.',
            vi: 'Gặp sự cố nhỏ bất ngờ, mọi người đều rất bình tĩnh, không ai hoảng loạn.',
          },
        ],
      },
      {
        words: ['掌控', '控制'],
        pinyins: ['zhǎngkòng', 'kòngzhì'],
        difference:
          '“控制” là khống chế, kìm giữ mức độ (cảm xúc, tốc độ, chi phí); “掌控” nhấn mạnh làm chủ chủ động, bao quát toàn cục như làm chủ cuộc sống, nhịp điệu, tình thế.',
        examples: [
          {
            zh: '学会控制饮食，对保持健康很有帮助。',
            pinyin: 'Xuéhuì kòngzhì yǐnshí, duì bǎochí jiànkāng hěn yǒu bāngzhù.',
            vi: 'Học cách kiểm soát ăn uống rất có ích cho việc giữ sức khỏe.',
          },
          {
            zh: '只有心态稳定，才能真正掌控自己的生活节奏。',
            pinyin: 'Zhǐyǒu xīntài wěndìng, cái néng zhēnzhèng zhǎngkòng zìjǐ de shēnghuó jiézòu.',
            vi: 'Chỉ khi tâm thế ổn định mới có thể thật sự làm chủ nhịp sống của mình.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Triết lý “以不变应万变” trong tư duy ứng xử Á Đông',
      titleZh: '“定力”与“松弛感”的现代平衡',
      content:
        'Thành ngữ cổ “以不变应万变” (giữ vững cốt lõi bất biến để ứng phó muôn vàn đổi thay) rất gần với khái niệm bản lĩnh nội tâm (“定力”) hiện đại. Tuy nhiên, giới trẻ ngày nay không hiểu nó theo hướng cứng nhắc mà kết hợp với “松弛感” — vừa kiên định nguyên tắc, vừa linh hoạt đón nhận biến động một cách nhẹ nhàng.',
      tips: [
        '“逆商” (AQ — chỉ số vượt khó) và “韧性” (sức bật) là hai từ khóa rất hay xuất hiện trong các buổi chia sẻ nghề nghiệp.',
        'Khi cổ vũ bạn bè đang đứng trước ngã rẽ, có thể nói “顺其自然，稳住自己的节奏” (thuận tự nhiên và giữ vững nhịp của cậu).',
        'Trong bài viết HSK 5, kết thúc bằng “归根结底……” giúp đoạn kết gãy gọn và mang chiều sâu.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp nhất: 真正有___的人，即使经历失败也能很快重新站起来。',
        options: ['波动', '韧性', '取舍', '视野'],
        answerIndex: 1,
        explanation: '“韧性” nghĩa là sự dẻo dai, sức bật sau biến cố hoặc thất bại.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc “任凭……，也……”?',
        options: [
          '任凭外面风大雨大，也挡不住大家按时出发的决心。',
          '任凭他昨天没来，也我没见到。',
          '任凭你很聪明，也明天放假。',
          '外面任凭下雨，也开心。',
        ],
        answerIndex: 0,
        explanation: '“任凭……” nêu điều kiện bất lợi mạnh, vế sau “也……” khẳng định kết quả không đổi.',
      },
      {
        question: 'Từ “取舍” mang nghĩa gì?',
        options: [
          'Giữ lại tất cả mọi thứ không bỏ gì.',
          'Lựa chọn giữ điều quan trọng và buông bỏ điều không phù hợp.',
          'Trốn tránh không dám đưa ra quyết định.',
          'So sánh giá cả khi đi siêu thị.',
        ],
        answerIndex: 1,
        explanation: '“取” là chọn lấy, “舍” là buông bỏ.',
      },
      {
        question: 'Sự khác nhau giữa “掌控” và “控制” là gì?',
        options: [
          '“掌控” nhấn mạnh làm chủ chủ động toàn cục/nhịp điệu; “控制” thường là kìm giữ, giới hạn mức độ cụ thể.',
          '“控制” chỉ dùng cho cảm xúc vui vẻ.',
          '“掌控” không thể đi cùng “节奏”.',
          'Hai từ có nghĩa trái ngược nhau.',
        ],
        answerIndex: 0,
        explanation: 'Ta nói “掌控人生节奏” (làm chủ nhịp sống) và “控制费用” (kiểm soát chi phí).',
      },
      {
        question: 'Theo bài đọc, chúng ta có thể chủ động làm gì khi không thể dự đoán mọi chuyện?',
        options: [
          'Hoảng loạn và từ bỏ toàn bộ mục tiêu.',
          'Chọn thái độ ung dung để làm chủ nhịp trưởng thành của chính mình.',
          'Phó mặc hoàn toàn cho tin đồn bên ngoài.',
          'Ngừng mở rộng tầm nhìn và học hỏi.',
        ],
        answerIndex: 1,
        explanation: 'Câu kết viết: “但我们可以选择以从容的姿态，掌控属于自己的成长节奏”.',
      },
    ],
  },
];
