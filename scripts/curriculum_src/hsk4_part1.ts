import type { Lesson } from '../types';

/**
 * 10 curated HSK 4 lessons aligned with the HSK 3.0 standard.
 * Strictly Simplified Chinese + tone-marked Pinyin + Vietnamese meanings only.
 */
export const LESSONS_HSK4: Lesson[] = [
  // ==================== BÀI 1 ====================
  {
    id: 'hsk4-u1',
    level: 4,
    unit: 1,
    title: 'Quản lý thời gian & Hiệu suất',
    titleZh: '合理安排时间，提高效率',
    titlePinyin: 'Hélǐ ānpái shíjiān, tígāo xiàolǜ',
    description:
      'Học cách lập kế hoạch, hạn chế trì hoãn và nâng cao hiệu suất công việc với cấu trúc 随着…, 以免 và 因此.',
    vocabulary: [
      {
        hanzi: '合理',
        pinyin: 'hélǐ',
        meaning: 'hợp lý',
        pos: 'Tính từ',
        exampleZh: '这个学习计划非常合理，每天只需一个小时。',
        examplePinyin: 'Zhège xuéxí jìhuà fēicháng hélǐ, měitiān zhǐ xū yí gè xiǎoshí.',
        exampleVi: 'Kế hoạch học tập này rất hợp lý, mỗi ngày chỉ cần một tiếng.',
      },
      {
        hanzi: '安排',
        pinyin: 'ānpái',
        meaning: 'sắp xếp, bố trí',
        pos: 'Động từ / Danh từ',
        exampleZh: '她把这周的工作都安排好了。',
        examplePinyin: 'Tā bǎ zhè zhōu de gōngzuò dōu ānpái hǎo le.',
        exampleVi: 'Cô ấy đã sắp xếp ổn thỏa toàn bộ công việc tuần này.',
      },
      {
        hanzi: '效率',
        pinyin: 'xiàolǜ',
        meaning: 'hiệu suất',
        pos: 'Danh từ',
        exampleZh: '集中注意力可以明显提高做事的效率。',
        examplePinyin: 'Jízhōng zhùyìlì kěyǐ míngxiǎn tígāo zuòshì de xiàolǜ.',
        exampleVi: 'Tập trung chú ý có thể nâng cao rõ rệt hiệu suất làm việc.',
      },
      {
        hanzi: '提前',
        pinyin: 'tíqián',
        meaning: 'trước thời hạn, sớm hơn dự kiến',
        pos: 'Động từ',
        exampleZh: '明天下雨，我们最好提前二十分钟出门。',
        examplePinyin: 'Míngtiān xiàyǔ, wǒmen zuìhǎo tíqián èrshí fēnzhōng chūmén.',
        exampleVi: 'Ngày mai trời mưa, chúng ta tốt nhất nên ra khỏi nhà sớm hơn hai mươi phút.',
      },
      {
        hanzi: '按时',
        pinyin: 'ànshí',
        meaning: 'đúng giờ, đúng hạn',
        pos: 'Phó từ',
        exampleZh: '无论多忙，他都会按时完成报告。',
        examplePinyin: 'Wúlùn duō máng, tā dōu huì ànshí wánchéng bàogào.',
        exampleVi: 'Dù bận đến đâu, anh ấy vẫn hoàn thành báo cáo đúng hạn.',
      },
      {
        hanzi: '及时',
        pinyin: 'jíshí',
        meaning: 'kịp thời',
        pos: 'Tính từ / Phó từ',
        exampleZh: '发现错误后，我们必须及时修改。',
        examplePinyin: 'Fāxiàn cuòwù hòu, wǒmen bìxū jíshí xiūgǎi.',
        exampleVi: 'Sau khi phát hiện lỗi sai, chúng ta phải kịp thời sửa lại.',
      },
      {
        hanzi: '计划',
        pinyin: 'jìhuà',
        meaning: 'kế hoạch; lên kế hoạch',
        pos: 'Danh từ / Động từ',
        exampleZh: '每天睡前写下明天的计划是个好习惯。',
        examplePinyin: 'Měitiān shuìqián xiěxià míngtiān de jìhuà shì gè hǎo xíguàn.',
        exampleVi: 'Mỗi tối trước khi ngủ viết ra kế hoạch cho ngày mai là một thói quen tốt.',
      },
      {
        hanzi: '任务',
        pinyin: 'rènwu',
        meaning: 'nhiệm vụ, công việc được giao',
        pos: 'Danh từ',
        exampleZh: '我们先完成最重要的任务，再处理小事。',
        examplePinyin: 'Wǒmen xiān wánchéng zuì zhòngyào de rènwu, zài chǔlǐ xiǎoshì.',
        exampleVi: 'Chúng ta hoàn thành nhiệm vụ quan trọng nhất trước, rồi mới xử lý việc nhỏ.',
      },
      {
        hanzi: '质量',
        pinyin: 'zhìliàng',
        meaning: 'chất lượng',
        pos: 'Danh từ',
        exampleZh: '速度很重要，但工作质量更关键。',
        examplePinyin: 'Sùdù hěn zhòngyào, dàn gōngzuò zhìliàng gèng guānjiàn.',
        exampleVi: 'Tốc độ rất quan trọng, nhưng chất lượng công việc còn then chốt hơn.',
      },
      {
        hanzi: '拖延',
        pinyin: 'tuōyán',
        meaning: 'trì hoãn, kéo dài',
        pos: 'Động từ',
        exampleZh: '如果总是拖延，最后只会越来越忙。',
        examplePinyin: 'Rúguǒ zǒngshì tuōyán, zuìhòu zhǐ huì yuèláiyuè máng.',
        exampleVi: 'Nếu cứ luôn trì hoãn, cuối cùng chỉ càng lúc càng bận thôi.',
      },
      {
        hanzi: '以免',
        pinyin: 'yǐmiǎn',
        meaning: 'để tránh, kẻo',
        pos: 'Liên từ',
        exampleZh: '请记得保存文件，以免电脑突然关机。',
        examplePinyin: 'Qǐng jìde bǎocún wénjiàn, yǐmiǎn diànnǎo tūrán guānjī.',
        exampleVi: 'Xin nhớ lưu tệp lại, kẻo máy tính đột ngột tắt nguồn.',
      },
      {
        hanzi: '因此',
        pinyin: 'yīncǐ',
        meaning: 'do đó, vì vậy',
        pos: 'Liên từ',
        exampleZh: '他每天坚持锻炼，因此身体一直很好。',
        examplePinyin: 'Tā měitiān jiānchí duànliàn, yīncǐ shēntǐ yìzhí hěn hǎo.',
        exampleVi: 'Anh ấy kiên trì tập thể dục mỗi ngày, vì vậy sức khỏe luôn rất tốt.',
      },
    ],
    grammar: [
      {
        pattern: '随着 + Danh từ / Cụm động từ, 主语 + 越来越……',
        title: 'Biến đổi song hành',
        explanation:
          '"随着" đứng đầu câu hoặc vế đầu để chỉ bối cảnh đang thay đổi theo thời gian; vế sau thường nêu xu hướng hoặc kết quả kéo theo.',
        examples: [
          {
            zh: '随着任务越来越多，合理安排时间变得十分重要。',
            pinyin: 'Suízhe rènwu yuèláiyuè duō, hélǐ ānpái shíjiān biànde shífēn zhòngyào.',
            vi: 'Cùng với nhiệm vụ ngày càng nhiều, việc sắp xếp thời gian hợp lý trở nên vô cùng quan trọng.',
          },
          {
            zh: '随着工作经验的增加，他的效率提高了很多。',
            pinyin: 'Suízhe gōngzuò jīngyàn de zēngjiā, tā de xiàolǜ tígāo le hěn duō.',
            vi: 'Cùng với kinh nghiệm làm việc tăng lên, hiệu suất của anh ấy đã cải thiện rất nhiều.',
          },
          {
            zh: '随着大家配合越来越默契，项目进展得很顺利。',
            pinyin: 'Suízhe dàjiā pèihé yuèláiyuè mòqì, xiàngmù jìnzhǎn de hěn shùnlì.',
            vi: 'Cùng với sự phối hợp ngày càng ăn ý của mọi người, dự án tiến triển rất thuận lợi.',
          },
        ],
        commonMistake:
          'Không dùng "随着" với mệnh đề hoàn chỉnh có tính từ đứng một mình như "随着时间很快" — cần dùng cụm danh từ hoặc cụm có biến đổi như "随着时间的变化".',
      },
      {
        pattern: 'Hành động + ，以免 + Kết quả không mong muốn',
        title: 'Mục đích phòng tránh',
        explanation:
          '"以免" nối mệnh đề hành động ở trước với hậu quả xấu cần né tránh ở sau, mang nghĩa "để tránh / kẻo". Dùng nhiều trong văn nói trang trọng và văn viết.',
        examples: [
          {
            zh: '我们提前把资料整理好，以免开会时手忙脚乱。',
            pinyin: 'Wǒmen tíqián bǎ zīliào zhěnglǐ hǎo, yǐmiǎn kāihuì shí shǒumáng-jiǎoluàn.',
            vi: 'Chúng ta sắp xếp tài liệu trước, để tránh lúc họp lúng túng cuống cuồng.',
          },
          {
            zh: '出门前再检查一下地址，以免走错路。',
            pinyin: 'Chūmén qián zài jiǎnchá yíxià dìzhǐ, yǐmiǎn zǒucuò lù.',
            vi: 'Trước khi ra ngoài kiểm tra lại địa chỉ một chút, kẻo đi nhầm đường.',
          },
        ],
        commonMistake:
          'Không thêm "不" hoặc "不会" sau "以免" khi muốn diễn tả điều cần tránh, vì bản thân "以免" đã mang nghĩa phòng ngừa. Tránh viết "以免不迟到", phải viết "以免迟到".',
      },
      {
        pattern: 'Nguyên nhân + ，因此 + Kết quả',
        title: 'Liên từ kết quả trang trọng "因此"',
        explanation:
          '"因此" nghĩa là "vì vậy / do đó", sắc thái trang trọng hơn "所以". Trước "因此" thường có dấu phẩy hoặc dấu chấm; không đi kèm với "因为" thành cặp bắt buộc.',
        examples: [
          {
            zh: '小王每天都提前列清单，因此很少忘记重要事情。',
            pinyin: 'Xiǎo Wáng měitiān dōu tíqián liè qīngdān, yīncǐ hěn shǎo wàngjì zhòngyào shìqing.',
            vi: 'Tiểu Vương mỗi ngày đều lập danh sách trước, do đó rất ít khi quên việc quan trọng.',
          },
          {
            zh: '这个方案考虑不够全面，因此需要重新修改。',
            pinyin: 'Zhège fāng’àn kǎolǜ búgòu quánmiàn, yīncǐ xūyào chóngxīn xiūgǎi.',
            vi: 'Phương án này cân nhắc chưa đủ toàn diện, vì vậy cần sửa lại.',
          },
        ],
        commonMistake:
          'Không ghép "因为……，因此……" như "因为……，所以……"; khi đã dùng "因为" ở vế đầu thì vế sau dùng "所以" hoặc bỏ "因为" để dùng "因此".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Thảo luận tiến độ ở văn phòng',
        speaker: '林静',
        zh: '这周任务这么多，你怎么还能按时下班？',
        pinyin: 'Zhè zhōu rènwu zhème duō, nǐ zěnme hái néng ànshí xiàbān?',
        vi: 'Tuần này nhiều nhiệm vụ như vậy, sao bạn vẫn tan làm đúng giờ được thế?',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tiến độ ở văn phòng',
        speaker: '陈明',
        zh: '我每天早上会先列出最重要的三件事，合理安排时间。',
        pinyin: 'Wǒ měitiān zǎoshang huì xiān lièchū zuì zhòngyào de sān jiàn shì, hélǐ ānpái shíjiān.',
        vi: 'Mỗi sáng mình đều liệt kê ba việc quan trọng nhất trước, sắp xếp thời gian hợp lý.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tiến độ ở văn phòng',
        speaker: '林静',
        zh: '我一看到难题就容易拖延，结果晚上效率越来越低。',
        pinyin: 'Wǒ yí kàndào nántí jiù róngyì tuōyán, jiéguǒ wǎnshang xiàolǜ yuèláiyuè dī.',
        vi: 'Mình hễ thấy việc khó là dễ trì hoãn, kết quả buổi tối hiệu suất ngày càng thấp.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tiến độ ở văn phòng',
        speaker: '陈明',
        zh: '把大任务分成小步骤去完成，不仅轻松，而且质量更高。',
        pinyin: 'Bǎ dà rènwu fēnchéng xiǎo bùzhòu qù wánchéng, bùjǐn qīngsōng, érqiě zhìliàng gèng gāo.',
        vi: 'Chia nhiệm vụ lớn thành các bước nhỏ để làm, không những nhẹ nhàng mà chất lượng còn cao hơn.',
      },
      {
        scene: 'Tình huống 2 · Chuẩn bị trước buổi họp',
        speaker: '林静',
        zh: '明天的汇报材料，你准备好了吗？',
        pinyin: 'Míngtiān de huìbào cáiliào, nǐ zhǔnbèi hǎo le ma?',
        vi: 'Tài liệu báo cáo ngày mai, bạn chuẩn bị xong chưa?',
      },
      {
        scene: 'Tình huống 2 · Chuẩn bị trước buổi họp',
        speaker: '陈明',
        zh: '早就做好了，我习惯提前一天发给团队看看，以免有遗漏。',
        pinyin: 'Zǎo jiù zuò hǎo le, wǒ xíguàn tíqián yì tiān fā gěi tuánduì kànkan, yǐmiǎn yǒu yílòu.',
        vi: 'Xong lâu rồi, mình quen gửi trước một ngày cho nhóm xem qua để tránh bị sót.',
      },
      {
        scene: 'Tình huống 2 · Chuẩn bị trước buổi họp',
        speaker: '林静',
        zh: '有问题是能及时调整的，因此大家都爱跟你合作。',
        pinyin: 'Yǒu wèntí shì néng jíshí tiáozhěng de, yīncǐ dàjiā dōu ài gēn nǐ hézuò.',
        vi: 'Có vấn đề là điều chỉnh kịp thời được, vì vậy ai cũng thích hợp tác với bạn.',
      },
    ],
    readingPassage: {
      title: '把时间花在最重要的事上',
      zh: '很多人每天都很忙，可是到了晚上却发现事情没有做完。其实，忙并不等于效率高。随着工作任务不断增加，如果我们没有合理的计划，就很容易把时间浪费在小事上。想要改变这种情况，不妨提前安排好第二天的重点，遇到问题及时沟通，以免反复修改影响质量。只要改掉拖延的习惯，我们就能按时完成任务，生活也会变得更轻松。',
      pinyin:
        'Hěn duō rén měitiān dōu hěn máng, kěshì dàole wǎnshang què fāxiàn shìqing méiyǒu zuòwán. Qíshí, máng bìng bù děngyú xiàolǜ gāo. Suízhe gōngzuò rènwu búduàn zēngjiā, rúguǒ wǒmen méiyǒu hélǐ de jìhuà, jiù hěn róngyì bǎ shíjiān làngfèi zài xiǎoshì shàng. Xiǎngyào gǎibiàn zhè zhǒng qíngkuàng, bùfáng tíqián ānpái hǎo dì-èr tiān de zhòngdiǎn, yùdào wèntí jíshí gōutōng, yǐmiǎn fǎnfù xiūgǎi yǐngxiǎng zhìliàng. Zhǐyào gǎidiào tuōyán de xíguàn, wǒmen jiù néng ànshí wánchéng rènwu, shēnghuó yě huì biànde gèng qīngsōng.',
      vi: 'Nhiều người mỗi ngày đều rất bận, nhưng đến tối lại phát hiện công việc vẫn chưa làm xong. Thật ra, bận rộn không đồng nghĩa với hiệu suất cao. Cùng với nhiệm vụ công việc không ngừng tăng lên, nếu chúng ta không có kế hoạch hợp lý thì rất dễ lãng phí thời gian vào những việc nhỏ. Muốn thay đổi tình trạng này, chi bằng sắp xếp trước trọng tâm của ngày hôm sau, gặp vấn đề thì trao đổi kịp thời để tránh sửa đi sửa lại làm ảnh hưởng chất lượng. Chỉ cần bỏ được thói quen trì hoãn, chúng ta có thể hoàn thành nhiệm vụ đúng hạn và cuộc sống cũng trở nên nhẹ nhàng hơn.',
    },
    wordComparisons: [
      {
        words: ['按时', '及时'],
        pinyins: ['ànshí', 'jíshí'],
        difference:
          '"按时" nhấn mạnh làm đúng mốc thời gian đã quy định (đúng giờ, đúng hạn). "及时" nhấn mạnh làm ngay đúng lúc cần thiết, không để chậm trễ gây hậu quả (kịp thời).',
        examples: [
          {
            zh: '他每天早上八点半按时到达公司。',
            pinyin: 'Tā měitiān zǎoshang bā diǎn bàn ànshí dàodá gōngsī.',
            vi: 'Anh ấy đến công ty đúng giờ lúc 8 giờ 30 mỗi sáng.',
          },
          {
            zh: '多亏你及时提醒，我才没错过报名时间。',
            pinyin: 'Duōkuī nǐ jíshí tíxǐng, wǒ cái méi cuòguò bàomíng shíjiān.',
            vi: 'Nhờ bạn nhắc kịp thời nên mình mới không lỡ hạn đăng ký.',
          },
        ],
      },
      {
        words: ['计划', '安排'],
        pinyins: ['jìhuà', 'ānpái'],
        difference:
          '"计划" thiên về dự định, mục tiêu và kế hoạch tổng thể trước khi hành động (có thể dùng cho cả cá nhân dài hạn). "安排" nhấn mạnh việc phân bổ, sắp xếp cụ thể người, việc, thời gian, chỗ ngồi.',
        examples: [
          {
            zh: '我计划今年通过HSK四级考试。',
            pinyin: 'Wǒ jìhuà jīnnián tōngguò HSK sì jí kǎoshì.',
            vi: 'Tôi dự định năm nay sẽ thi đỗ HSK 4.',
          },
          {
            zh: '会议室和接待时间都已经安排妥当了。',
            pinyin: 'Huìyìshì hé jiēdài shíjiān dōu yǐjīng ānpái tuǒdang le.',
            vi: 'Phòng họp và thời gian tiếp đón đều đã được sắp xếp ổn thỏa.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Khái niệm "chừa dư địa" trong sắp xếp công việc',
      titleZh: '凡事预则立，不预则废',
      content:
        'Người Trung Quốc rất coi trọng câu cổ ngữ "凡事预则立，不预则废" (mọi việc có chuẩn bị trước thì thành, không chuẩn bị thì hỏng). Trong môi trường làm việc hiện đại ở các thành phố lớn, nhân viên thường lập danh sách việc cần làm từ cuối buổi chiều hôm trước và luôn chừa thêm khoảng 15–20% thời gian dự phòng cho những tình huống phát sinh như kẹt xe hoặc đổi lịch họp.',
      tips: [
        'Khi hẹn gặp đối tác hoặc họp nhóm ở Trung Quốc, nên có mặt sớm hơn 5–10 phút thay vì đến sát giờ.',
        'Nếu phát hiện có nguy cơ trễ hạn, hãy báo trước sớm (提前沟通) thay vì đợi đến đúng hạn mới nói.',
        'Phân biệt rõ "紧急" (gấp) và "重要" (quan trọng) giúp giảm áp lực và tránh làm việc vội vàng.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ điền vào chỗ trống: 请把电脑充电线带上，___开会到一半没电。',
        options: ['以免', '因此', '按时', '合理'],
        answerIndex: 0,
        explanation: '"以免" nghĩa là "để tránh / kẻo", đứng trước hậu quả không mong muốn ("hết pin giữa chừng").',
      },
      {
        question: 'Câu nào dùng đúng cặp từ "及时" và "按时"?',
        options: [
          '他生病了，幸好家人把他按时送到医院。',
          '请你明天上午九点及时来开会。',
          '系统出故障了，技术人员及时修好了。',
          '我每天晚上十一点及时睡觉。',
        ],
        answerIndex: 2,
        explanation: 'Sự cố bất ngờ cần được xử lý "kịp thời" (及时); các lịch cố định (họp 9h, ngủ 11h) dùng "按时".',
      },
      {
        question: 'Cấu trúc nào diễn tả đúng quan hệ nhân quả trang trọng?',
        options: [
          '因为计划不合理，因此效率很低。',
          '他没有提前准备，因此开会时很紧张。',
          '他提前准备了，以免效率提高了。',
          '随着没有拖延，质量提高了。',
        ],
        answerIndex: 1,
        explanation: '"因此" không đi cặp với "因为" trong cùng một câu, và dùng để nối nguyên nhân với kết quả.',
      },
      {
        question: 'Từ "拖延" có nghĩa tiếng Việt là gì?',
        options: ['Sắp xếp lại', 'Hoàn thành sớm', 'Trì hoãn, kéo dài', 'Tập trung cao độ'],
        answerIndex: 2,
        explanation: '"拖延" nghĩa là trì hoãn, lần lữa không làm ngay.',
      },
      {
        question: 'Theo bài đọc, vì sao nhiều người bận rộn cả ngày nhưng vẫn không xong việc?',
        options: [
          'Vì họ làm việc quá nhanh',
          'Vì không có kế hoạch hợp lý nên dễ tốn thời gian vào việc nhỏ',
          'Vì công ty giao quá ít nhiệm vụ',
          'Vì họ luôn hoàn thành việc sớm hơn hạn',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc nêu rõ: nếu không có kế hoạch hợp lý, chúng ta rất dễ lãng phí thời gian vào những việc nhỏ (小事).',
      },
    ],
  },

  // ==================== BÀI 2 ====================
  {
    id: 'hsk4-u2',
    level: 4,
    unit: 2,
    title: 'Phỏng vấn & Định hướng nghề nghiệp',
    titleZh: '面试时最重要的是保持自信',
    titlePinyin: 'Miànshì shí zuì zhòngyào de shì bǎochí zìxìn',
    description:
      'Từ vựng và cách trả lời khi đi xin việc, phỏng vấn; nắm vững cấu trúc 无论……都……, 对……留下……印象 và ……的是…….',
    vocabulary: [
      {
        hanzi: '面试',
        pinyin: 'miànshì',
        meaning: 'phỏng vấn',
        pos: 'Động từ / Danh từ',
        exampleZh: '明天下午我有一个重要的面试。',
        examplePinyin: 'Míngtiān xiàwǔ wǒ yǒu yí gè zhòngyào de miànshì.',
        exampleVi: 'Chiều mai tôi có một buổi phỏng vấn quan trọng.',
      },
      {
        hanzi: '自信',
        pinyin: 'zìxìn',
        meaning: 'tự tin',
        pos: 'Tính từ / Danh từ',
        exampleZh: '面对面试官时，保持自信非常重要。',
        examplePinyin: 'Miànduì miànshìguān shí, bǎochí zìxìn fēicháng zhòngyào.',
        exampleVi: 'Khi đối diện với người phỏng vấn, giữ sự tự tin là rất quan trọng.',
      },
      {
        hanzi: '简历',
        pinyin: 'jiǎnlì',
        meaning: 'hồ sơ xin việc, sơ yếu lý lịch',
        pos: 'Danh từ',
        exampleZh: '投递之前，我请朋友帮我修改了简历。',
        examplePinyin: 'Tóudì zhīqián, wǒ qǐng péngyou bāng wǒ xiūgǎi le jiǎnlì.',
        exampleVi: 'Trước khi nộp đơn, tôi nhờ bạn sửa giúp sơ yếu lý lịch.',
      },
      {
        hanzi: '经验',
        pinyin: 'jīngyàn',
        meaning: 'kinh nghiệm',
        pos: 'Danh từ',
        exampleZh: '这份工作要求至少两年的相关经验。',
        examplePinyin: 'Zhè fèn gōngzuò yāoqiú zhìshǎo liǎng nián de xiāngguān jīngyàn.',
        exampleVi: 'Công việc này yêu cầu ít nhất hai năm kinh nghiệm liên quan.',
      },
      {
        hanzi: '招聘',
        pinyin: 'zhāopìn',
        meaning: 'tuyển dụng',
        pos: 'Động từ / Danh từ',
        exampleZh: '这家公司正在招聘会说中文的翻译。',
        examplePinyin: 'Zhè jiā gōngsī zhèngzài zhāopìn huì shuō Zhōngwén de fānyì.',
        exampleVi: 'Công ty này đang tuyển phiên dịch biết nói tiếng Trung.',
      },
      {
        hanzi: '职业',
        pinyin: 'zhíyè',
        meaning: 'nghề nghiệp',
        pos: 'Danh từ',
        exampleZh: '选择职业时，不仅要看工资，还要看兴趣。',
        examplePinyin: 'Xuǎnzé zhíyè shí, bùjǐn yào kàn gōngzī, hái yào kàn xìngqù.',
        exampleVi: 'Khi chọn nghề nghiệp, không chỉ xem lương mà còn phải xem sở thích.',
      },
      {
        hanzi: '适合',
        pinyin: 'shìhé',
        meaning: 'phù hợp với',
        pos: 'Động từ',
        exampleZh: '你性格开朗，很适合做市场推广。',
        examplePinyin: 'Nǐ xìnggé kāilǎng, hěn shìhé zuò shìchǎng tuīguǎng.',
        exampleVi: 'Bạn tính tình cởi mở, rất phù hợp làm tiếp thị thị trường.',
      },
      {
        hanzi: '适应',
        pinyin: 'shìyìng',
        meaning: 'thích nghi với',
        pos: 'Động từ',
        exampleZh: '刚入职时，她花了一个月才适应新环境。',
        examplePinyin: 'Gāng rùzhí shí, tā huā le yí gè yuè cái shìyìng xīn huánjìng.',
        exampleVi: 'Mới vào làm, cô ấy mất một tháng mới thích nghi với môi trường mới.',
      },
      {
        hanzi: '能力',
        pinyin: 'nénglì',
        meaning: 'năng lực, khả năng',
        pos: 'Danh từ',
        exampleZh: '公司非常看重解决问题的能力。',
        examplePinyin: 'Gōngsī fēicháng kànzhòng jiějué wèntí de nénglì.',
        exampleVi: 'Công ty rất coi trọng năng lực giải quyết vấn đề.',
      },
      {
        hanzi: '印象',
        pinyin: 'yìnxiàng',
        meaning: 'ấn tượng',
        pos: 'Danh từ',
        exampleZh: '礼貌的举止能给面试官留下好印象。',
        examplePinyin: 'Lǐmào de jǔzhǐ néng gěi miànshìguān liúxià hǎo yìnxiàng.',
        exampleVi: 'Cử chỉ lịch sự có thể để lại ấn tượng tốt cho người phỏng vấn.',
      },
      {
        hanzi: '专业',
        pinyin: 'zhuānyè',
        meaning: 'chuyên ngành; chuyên nghiệp',
        pos: 'Danh từ / Tính từ',
        exampleZh: '虽然他换了行业，但做事依然很专业。',
        examplePinyin: 'Suīrán tā huàn le hángyè, dàn zuòshì yīrán hěn zhuānyè.',
        exampleVi: 'Tuy anh ấy đổi ngành nhưng làm việc vẫn rất chuyên nghiệp.',
      },
      {
        hanzi: '准备',
        pinyin: 'zhǔnbèi',
        meaning: 'chuẩn bị',
        pos: 'Động từ / Danh từ',
        exampleZh: '机会总是留给有准备的人。',
        examplePinyin: 'Jīhuì zǒngshì liú gěi yǒu zhǔnbèi de rén.',
        exampleVi: 'Cơ hội luôn dành cho người có sự chuẩn bị.',
      },
    ],
    grammar: [
      {
        pattern: '无论 + Từ để hỏi / A 还是 B，都 + Kết luận',
        title: 'Điều kiện không thay đổi "无论……都……"',
        explanation:
          'Dùng để nhấn mạnh kết quả luôn đúng trong mọi hoàn cảnh hoặc với bất kỳ lựa chọn nào. Sau "无论" bắt buộc có từ nghi vấn (什么、谁、怎么、多……) hoặc cấu trúc lựa chọn (A 还是 B).',
        examples: [
          {
            zh: '无论问题有多难，都要保持冷静和自信。',
            pinyin: 'Wúlùn wèntí yǒu duō nán, dōu yào bǎochí lěngjìng hé zìxìn.',
            vi: 'Dù câu hỏi có khó đến đâu cũng phải giữ bình tĩnh và tự tin.',
          },
          {
            zh: '无论去哪家公司工作，学习能力都很重要。',
            pinyin: 'Wúlùn qù nǎ jiā gōngsī gōngzuò, xuéxí nénglì dōu hěn zhòngyào.',
            vi: 'Dù đến công ty nào làm việc, năng lực học hỏi đều rất quan trọng.',
          },
        ],
        commonMistake:
          'Không được dùng mệnh đề khẳng định đơn giản ngay sau "无论", ví dụ sai: "无论你忙，都要来" — phải viết "无论你有多忙，都要来" hoặc "无论忙还是不忙，都要来".',
      },
      {
        pattern: '给 + Tân ngữ + 留下（了）……印象',
        title: 'Cụm cố định diễn tả ấn tượng',
        explanation:
          'Đây là cách nói rất tự nhiên và thường gặp trong HSK 4 để nói ai/điều gì để lại ấn tượng tốt hoặc xấu cho người khác. Trước "印象" thường có tính từ như 好、深刻、不错.',
        examples: [
          {
            zh: '她清晰的回答给面试官留下了深刻的印象。',
            pinyin: 'Tā qīngxī de huídá gěi miànshìguān liúxià le shēnkè de yìnxiàng.',
            vi: 'Câu trả lời rõ ràng của cô ấy đã để lại ấn tượng sâu sắc cho người phỏng vấn.',
          },
          {
            zh: '迟到很容易给新同事留下不好的印象。',
            pinyin: 'Chídào hěn róngyì gěi xīn tóngshì liúxià bù hǎo de yìnxiàng.',
            vi: 'Đi muộn rất dễ để lại ấn tượng không tốt với đồng nghiệp mới.',
          },
        ],
        commonMistake:
          'Tránh dịch từng chữ thành "做印象" hoặc "有印象给别人"; động từ đi với ấn tượng để lại cho người khác phải là "留下".',
      },
      {
        pattern: '（最）+ Tính từ + 的是，+ Mệnh đề',
        title: 'Cấu trúc nhấn mạnh nhận xét "……的是"',
        explanation:
          'Đặt tính từ như 重要、幸运、令人高兴、可惜 trước "的是" để mở đầu và nhấn mạnh thái độ hoặc đánh giá của người nói đối với nội dung phía sau.',
        examples: [
          {
            zh: '面试时最重要的是表现得真诚和自然。',
            pinyin: 'Miànshì shí zuì zhòngyào de shì biǎoxiàn de zhēnchéng hé zìrán.',
            vi: 'Điều quan trọng nhất khi phỏng vấn là thể hiện chân thành và tự nhiên.',
          },
          {
            zh: '最让我开心的是，我拿到了梦想中的工作。',
            pinyin: 'Zuì ràng wǒ kāixīn de shì, wǒ nádào le mèngxiǎng zhōng de gōngzuò.',
            vi: 'Điều khiến tôi vui nhất là tôi đã nhận được công việc mơ ước.',
          },
        ],
        commonMistake:
          'Không bỏ chữ "的" trong cụm "最重要的是……"; thiếu "的" sẽ sai ngữ pháp câu.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chuẩn bị trước buổi phỏng vấn',
        speaker: '阿明',
        zh: '明天就要去面试了，我有点紧张，担心经验不够。',
        pinyin: 'Míngtiān jiù yào qù miànshì le, wǒ yǒudiǎn jǐnzhāng, dānxīn jīngyàn búgòu.',
        vi: 'Ngày mai đi phỏng vấn rồi, mình hơi hồi hộp, lo kinh nghiệm chưa đủ.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị trước buổi phỏng vấn',
        speaker: '小芳',
        zh: '别担心，这家公司招聘新人时，更看重学习能力。',
        pinyin: 'Bié dānxīn, zhè jiā gōngsī zhāopìn xīnrén shí, gèng kànzhòng xuéxí nénglì.',
        vi: 'Đừng lo, công ty này khi tuyển người mới sẽ coi trọng năng lực học hỏi hơn.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị trước buổi phỏng vấn',
        speaker: '阿明',
        zh: '那我应该怎么介绍自己的专业和优点呢？',
        pinyin: 'Nà wǒ yīnggāi zěnme jièshào zìjǐ de zhuānyè hé yōudiǎn ne?',
        vi: 'Vậy mình nên giới thiệu chuyên ngành và điểm mạnh của mình thế nào?',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị trước buổi phỏng vấn',
        speaker: '小芳',
        zh: '把简历上的例子说具体，说明你为什么适合这个职业。',
        pinyin: 'Bǎ jiǎnlì shàng de lìzi shuō jùtǐ, shuōmíng nǐ wèishénme shìhé zhège zhíyè.',
        vi: 'Hãy nói cụ thể các ví dụ trong sơ yếu lý lịch, giải thích vì sao bạn phù hợp với nghề này.',
      },
      {
        scene: 'Tình huống 2 · Lời khuyên về tâm lý phỏng vấn',
        speaker: '阿明',
        zh: '要是被问到不会的问题，我该怎么办？',
        pinyin: 'Yàoshi bèi wèndào bú huì de wèntí, wǒ gāi zěnme bàn?',
        vi: 'Nếu bị hỏi trúng câu không biết trả lời thì mình phải làm sao?',
      },
      {
        scene: 'Tình huống 2 · Lời khuyên về tâm lý phỏng vấn',
        speaker: '小芳',
        zh: '无论遇到什么问题，都别慌张，可以坦诚说说你的思考方向。',
        pinyin: 'Wúlùn yùdào shénme wèntí, dōu bié huāngzhāng, kěyǐ tǎnchéng shuōshuo nǐ de sīkǎo fāngxiàng.',
        vi: 'Dù gặp câu hỏi gì cũng đừng cuống, có thể thẳng thắn nêu hướng suy nghĩ của bạn.',
      },
      {
        scene: 'Tình huống 2 · Lời khuyên về tâm lý phỏng vấn',
        speaker: '阿明',
        zh: '明白了，做好准备、保持自信，一定能留下好印象！',
        pinyin: 'Míngbai le, zuò hǎo zhǔnbèi, bǎochí zìxìn, yídìng néng liúxià hǎo yìnxiàng!',
        vi: 'Mình hiểu rồi, chuẩn bị kỹ và giữ sự tự tin chắc chắn sẽ để lại ấn tượng tốt!',
      },
    ],
    readingPassage: {
      title: '给第一次面试的人',
      zh: '很多人快毕业时，都希望找到一份适合自己的职业。其实，面试不仅是为了展示简历上的专业和经验，更是为了看看彼此是否合适。面试前，你可以先了解公司的招聘要求，提前准备几个真实的例子。面试时最重要的是保持自信，说话清楚有条理。无论最后有没有被录取，每一次面试都能帮助你更了解自己，也能让你更快地适应未来的职场环境。',
      pinyin:
        'Hěn duō rén kuài bìyè shí, dōu xīwàng zhǎodào yí fèn shìhé zìjǐ de zhíyè. Qíshí, miànshì bùjǐn shì wèile zhǎnshì jiǎnlì shàng de zhuānyè hé jīngyàn, gèng shì wèile kànkan bǐcǐ shìfǒu héshì. Miànshì qián, nǐ kěyǐ xiān liǎojiě gōngsī de zhāopìn yāoqiú, tíqián zhǔnbèi jǐ gè zhēnshí de lìzi. Miànshì shí zuì zhòngyào de shì bǎochí zìxìn, shuōhuà qīngchu yǒu tiáolǐ. Wúlùn zuìhòu yǒu méiyǒu bèi lùqǔ, měi yí cì miànshì dōu néng bāngzhù nǐ gèng liǎojiě zìjǐ, yě néng ràng nǐ gèng kuài de shìyìng wèilái de zhíchǎng huánjìng.',
      vi: 'Nhiều người khi sắp tốt nghiệp đều mong tìm được một nghề nghiệp phù hợp với bản thân. Thật ra, phỏng vấn không chỉ để thể hiện chuyên ngành và kinh nghiệm trong sơ yếu lý lịch, mà còn để xem hai bên có hợp nhau không. Trước buổi phỏng vấn, bạn có thể tìm hiểu yêu cầu tuyển dụng của công ty và chuẩn bị trước vài ví dụ thực tế. Điều quan trọng nhất khi phỏng vấn là giữ sự tự tin, nói năng rõ ràng và có logic. Dù cuối cùng có được nhận hay không, mỗi lần phỏng vấn đều giúp bạn hiểu mình hơn và thích nghi nhanh hơn với môi trường công sở tương lai.',
    },
    wordComparisons: [
      {
        words: ['适合', '适应'],
        pinyins: ['shìhé', 'shìyìng'],
        difference:
          '"适合" nói hai bên vốn phù hợp, tương thích với nhau (tính cách, nhu cầu, điều kiện). "适应" là quá trình chủ động điều chỉnh để quen dần với môi trường, khí hậu hoặc nhịp sống mới.',
        examples: [
          {
            zh: '这件衣服的颜色非常适合你。',
            pinyin: 'Zhè jiàn yīfu de yánsè fēicháng shìhé nǐ.',
            vi: 'Màu sắc của chiếc áo này rất hợp với bạn.',
          },
          {
            zh: '我已经慢慢适应了北方的干燥天气。',
            pinyin: 'Wǒ yǐjīng mànmàn shìyìng le běifāng de gānzào tiānqì.',
            vi: 'Tôi đã dần thích nghi với thời tiết hanh khô ở miền Bắc.',
          },
        ],
      },
      {
        words: ['经验', '经历'],
        pinyins: ['jīngyàn', 'jīnglì'],
        difference:
          '"经验" là kiến thức, kỹ năng rút ra sau khi làm việc hoặc thực hành lâu dài. "经历" là những sự việc, chặng đường đã từng trải qua (có thể kể lại thành câu chuyện).',
        examples: [
          {
            zh: '王老师有十多年的教学经验。',
            pinyin: 'Wáng lǎoshī yǒu shí duō nián de jiàoxué jīngyàn.',
            vi: 'Thầy Vương có hơn mười năm kinh nghiệm giảng dạy.',
          },
          {
            zh: '那次出国旅行是一段难忘的经历。',
            pinyin: 'Nà cì chūguó lǚxíng shì yí duàn nánwàng de jīnglì.',
            vi: 'Chuyến du lịch nước ngoài lần đó là một trải nghiệm khó quên.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Cách chuẩn bị sơ yếu lý lịch và phỏng vấn ở Trung Quốc',
      titleZh: '面试礼仪与细节',
      content:
        'Tại Trung Quốc, khi gửi hồ sơ xin việc (简历), ứng viên thường trình bày gọn trong một trang A4, kèm ảnh chân dung lịch sự và nêu bật thành tích bằng số liệu cụ thể. Cuối buổi phỏng vấn, nhà tuyển dụng rất hay hỏi "你还有什么问题吗？" — đây là cơ hội để bạn thể hiện sự quan tâm thực sự đến vị trí chứ không phải để nói "không có câu hỏi gì".',
      tips: [
        'Chuẩn bị 2–3 câu hỏi lịch sự về nhiệm vụ công việc hoặc quy trình đào tạo cho cuối buổi.',
        'Khi trả lời câu hỏi về điểm yếu, tránh nói quá tiêu cực; hãy kèm theo cách bạn đang cải thiện.',
        'Ăn mặc gọn gàng, lịch sự và gửi lời cảm ơn ngắn sau buổi phỏng vấn để ghi thêm điểm.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp: 她刚换到新部门，还需要一点时间___新的工作节奏。',
        options: ['适合', '适应', '印象', '专业'],
        answerIndex: 1,
        explanation: 'Diễn tả quá trình quen dần với nhịp làm việc mới phải dùng "适应" (thích nghi).',
      },
      {
        question: 'Câu nào dùng đúng cụm cố định với "印象"?',
        options: [
          '他给我做了一个好印象。',
          '她给面试官留下了很好的印象。',
          '我给这个公司有很深的印象。',
          '这个简历留了印象不错。',
        ],
        answerIndex: 1,
        explanation: 'Cụm cố định là "给 + Ai + 留下 + ……印象".',
      },
      {
        question: 'Hoàn thành câu: ___结果怎么样，我都会感谢这次面试的机会。',
        options: ['虽然', '因此', '无论', '以免'],
        answerIndex: 2,
        explanation: '"无论……都……" diễn tả kết quả không đổi dù tình huống nào xảy ra.',
      },
      {
        question: 'Điểm khác nhau chính giữa "经验" và "经历" là gì?',
        options: [
          '"经验" là sự việc đã trải qua, "经历" là kỹ năng rút ra.',
          '"经验" chỉ dùng cho công việc, "经历" chỉ dùng cho học tập.',
          '"经验" là kiến thức/kỹ năng rút ra, "经历" là những sự việc đã trải qua.',
          'Hai từ hoàn toàn giống nhau, luôn thay thế được.',
        ],
        answerIndex: 2,
        explanation: '"经验" là kinh nghiệm tích lũy; "经历" là trải nghiệm/chặng đường đã qua.',
      },
      {
        question: 'Theo bài đọc, điều gì là quan trọng nhất khi tham gia phỏng vấn?',
        options: [
          'Nói thật nhanh để tiết kiệm thời gian',
          'Giữ sự tự tin, nói rõ ràng và có mạch lạc',
          'Chỉ nói về mức lương mong muốn',
          'Không cần tìm hiểu trước về công ty',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc nhấn mạnh: "面试时最重要的是保持自信，说话清楚有条理。"',
      },
    ],
  },

  // ==================== BÀI 3 ====================
  {
    id: 'hsk4-u3',
    level: 4,
    unit: 3,
    title: 'Tình bạn & Giao tiếp nơi công sở',
    titleZh: '真正的友谊需要互相理解',
    titlePinyin: 'Zhēnzhèng de yǒuyì xūyào hùxiāng lǐjiě',
    description:
      'Xây dựng mối quan hệ bền vững với bạn bè và đồng nghiệp qua các cấu trúc 不仅……而且……, 只有……才…… và 对……来说.',
    vocabulary: [
      {
        hanzi: '友谊',
        pinyin: 'yǒuyì',
        meaning: 'tình bạn',
        pos: 'Danh từ',
        exampleZh: '这段大学时期的友谊一直延续到现在。',
        examplePinyin: 'Zhè duàn dàxué shíqī de yǒuyì yìzhí yánxù dào xiànzài.',
        exampleVi: 'Tình bạn thời đại học này vẫn kéo dài cho đến tận bây giờ.',
      },
      {
        hanzi: '互相',
        pinyin: 'hùxiāng',
        meaning: 'lẫn nhau, qua lại',
        pos: 'Phó từ',
        exampleZh: '好朋友之间应该互相支持，互相鼓励。',
        examplePinyin: 'Hǎo péngyou zhījiān yīnggāi hùxiāng zhīchí, hùxiāng gǔlì.',
        exampleVi: 'Giữa bạn bè tốt nên ủng hộ lẫn nhau, động viên lẫn nhau.',
      },
      {
        hanzi: '理解',
        pinyin: 'lǐjiě',
        meaning: 'hiểu, thông cảm',
        pos: 'Động từ / Danh từ',
        exampleZh: '谢谢你能理解我现在的困难。',
        examplePinyin: 'Xièxie nǐ néng lǐjiě wǒ xiànzài de kùnnan.',
        exampleVi: 'Cảm ơn bạn đã có thể thông cảm cho khó khăn hiện tại của mình.',
      },
      {
        hanzi: '信任',
        pinyin: 'xìnrèn',
        meaning: 'tin tưởng, tín nhiệm',
        pos: 'Động từ / Danh từ',
        exampleZh: '团队合作的基础是彼此信任。',
        examplePinyin: 'Tuánduì hézuò de jīchǔ shì bǐcǐ xìnrèn.',
        exampleVi: 'Nền tảng của hợp tác nhóm là sự tin tưởng lẫn nhau.',
      },
      {
        hanzi: '尊重',
        pinyin: 'zūnzhòng',
        meaning: 'tôn trọng',
        pos: 'Động từ / Danh từ',
        exampleZh: '我们应该尊重每个人不同的想法。',
        examplePinyin: 'Wǒmen yīnggāi zūnzhòng měi gè rén bùtóng de xiǎngfǎ.',
        exampleVi: 'Chúng ta nên tôn trọng suy nghĩ khác biệt của mỗi người.',
      },
      {
        hanzi: '同事',
        pinyin: 'tóngshì',
        meaning: 'đồng nghiệp',
        pos: 'Danh từ',
        exampleZh: '我的同事们都非常热情好相处。',
        examplePinyin: 'Wǒ de tóngshìmen dōu fēicháng rèqíng hǎo xiāngchǔ.',
        exampleVi: 'Các đồng nghiệp của tôi đều rất nhiệt tình và dễ gần.',
      },
      {
        hanzi: '帮忙',
        pinyin: 'bāngmáng',
        meaning: 'giúp đỡ (động từ ly hợp)',
        pos: 'Động từ',
        exampleZh: '搬家那天，好几个朋友来帮忙了。',
        examplePinyin: 'Bānjiā nà tiān, hǎo jǐ gè péngyou lái bāngmáng le.',
        exampleVi: 'Hôm chuyển nhà, mấy người bạn đã tới giúp đỡ.',
      },
      {
        hanzi: '支持',
        pinyin: 'zhīchí',
        meaning: 'ủng hộ, hỗ trợ',
        pos: 'Động từ / Danh từ',
        exampleZh: '家人一直支持我追求自己的梦想。',
        examplePinyin: 'Jiārén yìzhí zhīchí wǒ zhuīqiú zìjǐ de mèngxiǎng.',
        exampleVi: 'Gia đình luôn ủng hộ tôi theo đuổi ước mơ của mình.',
      },
      {
        hanzi: '诚实',
        pinyin: 'chéngshí',
        meaning: 'trung thực, thật thà',
        pos: 'Tính từ',
        exampleZh: '做一个诚实的人，才能赢得别人的尊重。',
        examplePinyin: 'Zuò yí gè chéngshí de rén, cáinéng yíngdé biérén de zūnzhòng.',
        exampleVi: 'Làm một người trung thực thì mới giành được sự tôn trọng của người khác.',
      },
      {
        hanzi: '关系',
        pinyin: 'guānxì',
        meaning: 'quan hệ, mối quan hệ',
        pos: 'Danh từ',
        exampleZh: '她和部门里的每个人关系都不错。',
        examplePinyin: 'Tā hé bùmén lǐ de měi gè rén guānxì dōu búcuò.',
        exampleVi: 'Mối quan hệ của cô ấy với mọi người trong phòng đều rất tốt.',
      },
      {
        hanzi: '距离',
        pinyin: 'jùlí',
        meaning: 'khoảng cách',
        pos: 'Danh từ',
        exampleZh: '真正的友谊不会因为距离而改变。',
        examplePinyin: 'Zhēnzhèng de yǒuyì búhuì yīnwèi jùlí ér gǎibiàn.',
        exampleVi: 'Tình bạn chân chính sẽ không vì khoảng cách mà thay đổi.',
      },
      {
        hanzi: '珍惜',
        pinyin: 'zhēnxī',
        meaning: 'trân trọng, quý trọng',
        pos: 'Động từ',
        exampleZh: '我们要珍惜愿意真心陪伴自己的朋友。',
        examplePinyin: 'Wǒmen yào zhēnxī yuànyì zhēnxīn péibàn zìjǐ de péngyou.',
        exampleVi: 'Chúng ta cần trân trọng những người bạn sẵn lòng thật lòng ở bên mình.',
      },
    ],
    grammar: [
      {
        pattern: '不仅……，而且 / 还……',
        title: 'Quan hệ tăng tiến "不仅……而且……"',
        explanation:
          'Vế sau bổ sung ý mạnh hơn, sâu hơn vế trước. Nếu hai vế cùng chủ ngữ thì "不仅" đặt sau chủ ngữ; nếu khác chủ ngữ thì "不仅" đặt trước chủ ngữ đầu tiên.',
        examples: [
          {
            zh: '他不仅是我的同事，而且是我最信任的朋友。',
            pinyin: 'Tā bùjǐn shì wǒ de tóngshì, érqiě shì wǒ zuì xìnrèn de péngyou.',
            vi: 'Anh ấy không chỉ là đồng nghiệp của tôi, mà còn là người bạn tôi tin tưởng nhất.',
          },
          {
            zh: '不仅领导支持这个想法，而且同事们也都很赞成。',
            pinyin: 'Bùjǐn lǐngdǎo zhīchí zhège xiǎngfǎ, érqiě tóngshìmen yě dōu hěn zànchéng.',
            vi: 'Không chỉ lãnh đạo ủng hộ ý tưởng này, mà các đồng nghiệp cũng rất tán thành.',
          },
        ],
        commonMistake:
          'Khi hai vế khác chủ ngữ mà đặt chủ ngữ trước "不仅" là sai: không viết "领导不仅支持，而且同事们也赞成".',
      },
      {
        pattern: '只有 + Điều kiện duy nhất，才 + Kết quả',
        title: 'Điều kiện cần "只有……才……"',
        explanation:
          'Nhấn mạnh điều kiện phía sau "只有" là bắt buộc phải có thì kết quả ở vế "才" mới đạt được.',
        examples: [
          {
            zh: '只有互相尊重，友谊才能长久。',
            pinyin: 'Zhǐyǒu hùxiāng zūnzhòng, yǒuyì cái néng chángjiǔ.',
            vi: 'Chỉ có tôn trọng lẫn nhau thì tình bạn mới có thể bền lâu.',
          },
          {
            zh: '只有诚实待人，你才能得到大家的信任。',
            pinyin: 'Zhǐyǒu chéngshí dàirén, nǐ cái néng dédào dàjiā de xìnrèn.',
            vi: 'Chỉ có đối đãi trung thực với mọi người thì bạn mới nhận được sự tin tưởng của mọi người.',
          },
        ],
        commonMistake:
          'Nhớ ghép đúng cặp: "只有……才……", không dùng "只有……就……" (cặp đúng với 就 là "只要……就……").',
      },
      {
        pattern: '对 + Người / Sự vật + 来说，……',
        title: 'Nêu góc nhìn "对……来说"',
        explanation:
          'Dùng để giới hạn phạm vi đánh giá từ góc độ của một người hoặc nhóm đối tượng nào đó, tương đương "đối với … mà nói".',
        examples: [
          {
            zh: '对我来说，信任比什么都重要。',
            pinyin: 'Duì wǒ lái shuō, xìnrèn bǐ shénme dōu zhòngyào.',
            vi: 'Đối với tôi mà nói, sự tin tưởng quan trọng hơn bất cứ điều gì.',
          },
          {
            zh: '对新入职的同事来说，一句问候也很温暖。',
            pinyin: 'Duì xīn rùzhí de tóngshì lái shuō, yí jù wènhòu yě hěn wēnnuǎn.',
            vi: 'Đối với đồng nghiệp mới vào làm, một câu chào hỏi cũng rất ấm áp.',
          },
        ],
        commonMistake:
          'Không đặt động từ có tân ngữ trực tiếp vào giữa mà thiếu chủ thể rõ ràng; cấu trúc thường là "对 + Danh từ/Đại từ + 来说".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Trò chuyện sau giờ làm',
        speaker: '周玲',
        zh: '小赵，你和新同事关系处得真好，有什么秘诀吗？',
        pinyin: 'Xiǎo Zhào, nǐ hé xīn tóngshì guānxì chǔ de zhēn hǎo, yǒu shénme mìjué ma?',
        vi: 'Tiểu Triệu, bạn và đồng nghiệp mới thân thiết thật đấy, có bí quyết gì không?',
      },
      {
        scene: 'Tình huống 1 · Trò chuyện sau giờ làm',
        speaker: '赵宇',
        zh: '哪有什么秘诀，就是平时多互相理解、多尊重别人。',
        pinyin: 'Nǎ yǒu shénme mìjué, jiùshì píngshí duō hùxiāng lǐjiě, duō zūnzhòng biérén.',
        vi: 'Đâu có bí quyết gì, chỉ là ngày thường chịu khó thông cảm và tôn trọng người khác hơn thôi.',
      },
      {
        scene: 'Tình huống 1 · Trò chuyện sau giờ làm',
        speaker: '周玲',
        zh: '我觉得在办公室里保持一点距离会不会更安全？',
        pinyin: 'Wǒ juéde zài bàngōngshì lǐ bǎochí yìdiǎn jùlí huì bú huì gèng ānquán?',
        vi: 'Mình thấy ở văn phòng giữ một chút khoảng cách có lẽ an toàn hơn không?',
      },
      {
        scene: 'Tình huống 1 · Trò chuyện sau giờ làm',
        speaker: '赵宇',
        zh: '适当的距离很重要，但诚实和真诚同样少不了。',
        pinyin: 'Shìdàng de jùlí hěn zhòngyào, dàn chéngshí hé zhēnchéng tóngyàng shǎobuliǎo.',
        vi: 'Khoảng cách thích hợp rất quan trọng, nhưng sự trung thực và chân thành cũng không thể thiếu.',
      },
      {
        scene: 'Tình huống 2 · Hỗ trợ trong nhóm',
        speaker: '周玲',
        zh: '对了，上周多亏你主动帮忙，我才能按时交方案。',
        pinyin: 'Duìle, shàngzhōu duōkuī nǐ zhǔdòng bāngmáng, wǒ cái néng ànshí jiāo fāng’àn.',
        vi: 'Đúng rồi, tuần trước nhờ bạn chủ động giúp đỡ, mình mới nộp phương án đúng hạn được.',
      },
      {
        scene: 'Tình huống 2 · Hỗ trợ trong nhóm',
        speaker: '赵宇',
        zh: '别客气！对我来说，不仅要自己做好，而且要团队一起进步。',
        pinyin: 'Bié kèqi! Duì wǒ lái shuō, bùjǐn yào zìjǐ zuò hǎo, érqiě yào tuánduì yìqǐ jìnbù.',
        vi: 'Đừng khách sáo! Với mình, không chỉ tự làm tốt mà cả nhóm cùng tiến bộ mới vui.',
      },
      {
        scene: 'Tình huống 2 · Hỗ trợ trong nhóm',
        speaker: '周玲',
        zh: '确实，只有互相支持，大家才能真正成为信任的伙伴。',
        pinyin: 'Quèshí, zhǐyǒu hùxiāng zhīchí, dàjiā cái néng zhēnzhèng chéngwéi xìnrèn de huǒbàn.',
        vi: 'Quả thật, chỉ có ủng hộ lẫn nhau thì mọi người mới thực sự trở thành cộng sự đáng tin cậy.',
      },
    ],
    readingPassage: {
      title: '职场里的好朋友',
      zh: '对很多成年人来说，我们每天和同事相处的时间甚至比和家人还长。因此，建立良好的关系十分重要。有人觉得工作里很难有真正的友谊，其实并非如此。只要你愿意诚实待人，在别人困难时伸手帮忙，大家自然会慢慢信任你。当然，再好的朋友也要懂得尊重彼此的距离。只有互相理解、互相支持，这样的关系才值得我们用心去珍惜。',
      pinyin:
        'Duì hěn duō chéngniánrén lái shuō, wǒmen měitiān hé tóngshì xiāngchǔ de shíjiān shènzhì bǐ hé jiārén hái cháng. Yīncǐ, jiànlì liánghǎo de guānxì shífēn zhòngyào. Yǒurén juéde gōngzuò lǐ hěn nán yǒu zhēnzhèng de yǒuyì, qíshí bìng fēi rúcǐ. Zhǐyào nǐ yuànyì chéngshí dàirén, zài biérén kùnnan shí shēnshǒu bāngmáng, dàjiā zìrán huì mànmàn xìnrèn nǐ. Dāngrán, zài hǎo de péngyou yě yào dǒngde zūnzhòng bǐcǐ de jùlí. Zhǐyǒu hùxiāng lǐjiě, hùxiāng zhīchí, zhèyàng de guānxì cái zhíde wǒmen yòngxīn qù zhēnxī.',
      vi: 'Đối với nhiều người trưởng thành mà nói, thời gian chúng ta tiếp xúc với đồng nghiệp mỗi ngày thậm chí còn dài hơn với gia đình. Vì vậy, xây dựng mối quan hệ tốt đẹp là vô cùng quan trọng. Có người cho rằng nơi làm việc rất khó có tình bạn chân chính, thật ra không phải như vậy. Chỉ cần bạn sẵn lòng đối đãi trung thực, giúp đỡ khi người khác gặp khó khăn, mọi người tự nhiên sẽ dần tin tưởng bạn. Tất nhiên, dù là bạn thân đến đâu cũng cần biết tôn trọng khoảng cách của nhau. Chỉ có hiểu và ủng hộ lẫn nhau thì mối quan hệ ấy mới đáng để chúng ta trân trọng bằng cả tấm lòng.',
    },
    wordComparisons: [
      {
        words: ['信任', '相信'],
        pinyins: ['xìnrèn', 'xiāngxìn'],
        difference:
          '"相信" dùng rộng hơn: tin một lời nói, tin một sự thật hoặc tin vào ai đó. "信任" sâu hơn, mang nghĩa tín nhiệm, yên tâm giao phó việc quan trọng cho người đó.',
        examples: [
          {
            zh: '我相信你说的是真话。',
            pinyin: 'Wǒ xiāngxìn nǐ shuō de shì zhēnhuà.',
            vi: 'Tôi tin những điều bạn nói là thật.',
          },
          {
            zh: '经理非常信任她，把这个大项目交给了她。',
            pinyin: 'Jīnglǐ fēicháng xìnrèn tā, bǎ zhège dà xiàngmù jiāo gěi le tā.',
            vi: 'Giám đốc rất tín nhiệm cô ấy nên đã giao dự án lớn này cho cô ấy.',
          },
        ],
      },
      {
        words: ['帮忙', '帮助'],
        pinyins: ['bāngmáng', 'bāngzhù'],
        difference:
          '"帮忙" là động từ ly hợp, không mang tân ngữ trực tiếp phía sau (nói 帮我的忙, không nói 帮忙我). "帮助" vừa là động từ (được phép có tân ngữ: 帮助我) vừa là danh từ.',
        examples: [
          {
            zh: '这件事你能帮我一个忙吗？',
            pinyin: 'Zhè jiàn shì nǐ néng bāng wǒ yí gè máng ma?',
            vi: 'Việc này bạn có thể giúp tôi một tay không?',
          },
          {
            zh: '感谢大家一直以来的帮助和支持。',
            pinyin: 'Gǎnxiè dàjiā yìzhí yǐlái de bāngzhù hé zhīchí.',
            vi: 'Cảm ơn sự giúp đỡ và ủng hộ của mọi người trong suốt thời gian qua.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Nghệ thuật giữ chừng mực trong quan hệ công sở',
      titleZh: '君子之交淡如水',
      content:
        'Thành ngữ "君子之交淡如水" (tình bạn giữa người quân tử nhẹ nhàng như nước) nhắc rằng mối quan hệ bền lâu không cần quá ồn ào hay dính chặt, mà dựa trên sự tôn trọng và ranh giới rõ ràng. Trong môi trường công sở Trung Quốc, việc cùng nhau ăn trưa, chia sẻ đồ ăn vặt và nói chuyện nhẹ nhàng ngoài giờ họp giúp gắn kết đồng nghiệp rất tự nhiên.',
      tips: [
        'Tránh bàn chuyện riêng tư hoặc nói xấu sau lưng đồng nghiệp để giữ sự tín nhiệm lâu dài.',
        'Khi nhờ đồng nghiệp giúp đỡ, nói rõ thời gian và nội dung để đối phương dễ sắp xếp.',
        'Biết giữ lời hứa nhỏ (như trả lời tin nhắn đúng hẹn) sẽ nhanh chóng xây dựng uy tín.',
      ],
    },
    quiz: [
      {
        question: 'Câu nào dùng đúng ngữ pháp với "帮忙" / "帮助"?',
        options: [
          '谢谢你一直帮忙我。',
          '请你帮忙一下我。',
          '谢谢你一直帮助我。',
          '我需要你的帮忙一下。',
        ],
        answerIndex: 2,
        explanation: '"帮忙" là động từ ly hợp, không đặt tân ngữ người trực tiếp ngay sau; phải dùng "帮助我" hoặc "帮我的忙".',
      },
      {
        question: 'Chọn liên từ đúng: ___互相尊重，友谊___能一直保持下去。',
        options: ['只要……才……', '只有……才……', '只有……就……', '虽然……才……'],
        answerIndex: 1,
        explanation: 'Cặp liên từ điều kiện cần chuẩn xác là "只有……才……".',
      },
      {
        question: 'Trong câu "不仅小李想去，而且我也想去", vì sao "不仅" đứng trước "小李"?',
        options: [
          'Vì hai vế có chủ ngữ khác nhau',
          'Vì "不仅" không bao giờ đứng sau chủ ngữ',
          'Vì "而且" đứng trước "我"',
          'Vì đây là câu phủ định',
        ],
        answerIndex: 0,
        explanation: 'Khi hai vế khác chủ ngữ, "不仅" đặt trước chủ ngữ đầu tiên.',
      },
      {
        question: 'Điền từ đúng: 老板非常___他，所以把公司最重要的客户交给他负责。',
        options: ['距离', '信任', '诚实', '帮忙'],
        answerIndex: 1,
        explanation: '"信任" nghĩa là tín nhiệm, tin tưởng giao phó trọng trách.',
      },
      {
        question: 'Theo bài đọc, điều nào đúng về mối quan hệ với đồng nghiệp?',
        options: [
          'Không bao giờ có thể trở thành bạn bè thật sự',
          'Nên dính chặt nhau mọi lúc, không cần khoảng cách',
          'Cần cả sự chân thành giúp đỡ lẫn tôn trọng khoảng cách của nhau',
          'Thời gian ở công ty luôn ít hơn ở nhà',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc khuyên kết hợp cả sự chân thành giúp đỡ lẫn tôn trọng khoảng cách lẫn nhau.',
      },
    ],
  },

  // ==================== BÀI 4 ====================
  {
    id: 'hsk4-u4',
    level: 4,
    unit: 4,
    title: 'Giao tiếp & Giải quyết mâu thuẫn',
    titleZh: '换位思考才能化解误会',
    titlePinyin: 'Huànwèi sīkǎo cáinéng huàjiě wùhuì',
    description:
      'Cách trao đổi bình tĩnh, xin lỗi và hóa giải hiểu lầm bằng các cấu trúc 既然……就……, 否则 và 连……都/也…….',
    vocabulary: [
      {
        hanzi: '沟通',
        pinyin: 'gōutōng',
        meaning: 'giao tiếp, trao đổi sâu',
        pos: 'Động từ / Danh từ',
        exampleZh: '遇到分歧时，及时沟通能减少误会。',
        examplePinyin: 'Yùdào fēnqí shí, jíshí gōutōng néng jiǎnshǎo wùhuì.',
        exampleVi: 'Khi gặp bất đồng, trao đổi kịp thời có thể giảm bớt hiểu lầm.',
      },
      {
        hanzi: '交流',
        pinyin: 'jiāoliú',
        meaning: 'giao lưu, trao đổi',
        pos: 'Động từ / Danh từ',
        exampleZh: '我们经常用中文交流学习心得。',
        examplePinyin: 'Wǒmen jīngcháng yòng Zhōngwén jiāoliú xuéxí xīndé.',
        exampleVi: 'Chúng tôi thường xuyên dùng tiếng Trung trao đổi kinh nghiệm học tập.',
      },
      {
        hanzi: '误会',
        pinyin: 'wùhuì',
        meaning: 'hiểu lầm',
        pos: 'Danh từ / Động từ',
        exampleZh: '对不起，我误会你的意思了。',
        examplePinyin: 'Duìbuqǐ, wǒ wùhuì nǐ de yìsi le.',
        exampleVi: 'Xin lỗi, tôi hiểu lầm ý của bạn rồi.',
      },
      {
        hanzi: '矛盾',
        pinyin: 'máodùn',
        meaning: 'mâu thuẫn',
        pos: 'Danh từ / Tính từ',
        exampleZh: '躲避问题不能真正解决矛盾。',
        examplePinyin: 'Duǒbì wèntí bù néng zhēnzhèng jiějué máodùn.',
        exampleVi: 'Tránh né vấn đề không thể thật sự giải quyết mâu thuẫn.',
      },
      {
        hanzi: '耐心',
        pinyin: 'nàixīn',
        meaning: 'kiên nhẫn',
        pos: 'Tính từ / Danh từ',
        exampleZh: '他总是很有耐心地听完别人的想法。',
        examplePinyin: 'Tā zǒngshì hěn yǒu nàixīn de tīngwán biérén de xiǎngfǎ.',
        exampleVi: 'Anh ấy luôn rất kiên nhẫn lắng nghe hết suy nghĩ của người khác.',
      },
      {
        hanzi: '解释',
        pinyin: 'jiěshì',
        meaning: 'giải thích',
        pos: 'Động từ / Danh từ',
        exampleZh: '请你给我一个解释的机会。',
        examplePinyin: 'Qǐng nǐ gěi wǒ yí gè jiěshì de jīhuì.',
        exampleVi: 'Xin hãy cho tôi một cơ hội để giải thích.',
      },
      {
        hanzi: '道歉',
        pinyin: 'dàoqiàn',
        meaning: 'xin lỗi chính thức',
        pos: 'Động từ',
        exampleZh: '既然做错了，就应该主动向对方道歉。',
        examplePinyin: 'Jìrán zuòcuò le, jiù yīnggāi zhǔdòng xiàng duìfāng dàoqiàn.',
        exampleVi: 'Đã làm sai rồi thì nên chủ động xin lỗi đối phương.',
      },
      {
        hanzi: '冷静',
        pinyin: 'lěngjìng',
        meaning: 'bình tĩnh',
        pos: 'Tính từ / Động từ',
        exampleZh: '吵架的时候，先冷静几分钟再说话。',
        examplePinyin: 'Chǎojià de shíhou, xiān lěngjìng jǐ fēnzhōng zài shuōhuà.',
        exampleVi: 'Lúc cãi nhau, hãy bình tĩnh lại vài phút rồi mới nói.',
      },
      {
        hanzi: '原谅',
        pinyin: 'yuánliàng',
        meaning: 'tha thứ',
        pos: 'Động từ',
        exampleZh: '看到他这么真诚，她终于原谅了他。',
        examplePinyin: 'Kàndào tā zhème zhēnchéng, tā zhōngyú yuánliàng le tā.',
        exampleVi: 'Thấy anh ấy chân thành như vậy, cô ấy cuối cùng đã tha thứ cho anh.',
      },
      {
        hanzi: '态度',
        pinyin: 'tàidu',
        meaning: 'thái độ',
        pos: 'Danh từ',
        exampleZh: '表达意见时，语气和态度同样重要。',
        examplePinyin: 'Biǎodá yìjiàn shí, yǔqì hé tàidu tóngyàng zhòngyào.',
        exampleVi: 'Khi bày tỏ ý kiến, giọng điệu và thái độ cũng quan trọng không kém.',
      },
      {
        hanzi: '意见',
        pinyin: 'yìjiàn',
        meaning: 'ý kiến, góp ý',
        pos: 'Danh từ',
        exampleZh: '大家对这个方案提出了不少好意见。',
        examplePinyin: 'Dàjiā duì zhège fāng’àn tíchū le bùshǎo hǎo yìjiàn.',
        exampleVi: 'Mọi người đã đưa ra không ít ý kiến hay cho phương án này.',
      },
      {
        hanzi: '解决',
        pinyin: 'jiějué',
        meaning: 'giải quyết',
        pos: 'Động từ',
        exampleZh: '两个人坐下来谈谈，问题很快就能解决。',
        examplePinyin: 'Liǎng gè rén zuò xiàlái tántan, wèntí hěn kuài jiù néng jiějué.',
        exampleVi: 'Hai người ngồi xuống nói chuyện, vấn đề rất nhanh sẽ được giải quyết.',
      },
    ],
    grammar: [
      {
        pattern: '既然 + Sự thật đã rõ，就 + Đề xuất / Kết luận',
        title: 'Suy luận dựa trên thực tế "既然……就……"',
        explanation:
          '"既然" nêu một sự việc đã xảy ra hoặc hai bên đều công nhận, vế sau thường dùng "就" để đưa ra lời khuyên, suy đoán hoặc quyết định hợp lý.',
        examples: [
          {
            zh: '既然误会已经解释清楚了，我们就别再生气了。',
            pinyin: 'Jìrán wùhuì yǐjīng jiěshì qīngchu le, wǒmen jiù bié zài shēngqì le.',
            vi: 'Hiểu lầm đã giải thích rõ rồi thì chúng ta đừng giận nhau nữa.',
          },
          {
            zh: '既然双方意见不同，就找个时间好好沟通一下。',
            pinyin: 'Jìrán shuāngfāng yìjiàn bùtóng, jiù zhǎo gè shíjiān hǎohāo gōutōng yíxià.',
            vi: 'Đã bất đồng ý kiến rồi thì tìm một thời gian trao đổi tử tế đi.',
          },
        ],
        commonMistake:
          'Không dùng "既然" cho sự thật còn chưa xảy ra hoặc chỉ là giả định; khi giả định phải dùng "如果" hoặc "要是".',
      },
      {
        pattern: 'Yêu cầu / Lời khuyên + ，否则 + Hậu quả xấu',
        title: 'Cảnh báo hậu quả "否则"',
        explanation:
          '"否则" nghĩa là "nếu không thì", mở đầu vế chỉ kết quả không mong muốn sẽ xảy ra nếu không làm theo vế trước.',
        examples: [
          {
            zh: '说话前要先冷静下来，否则很容易伤害对方。',
            pinyin: 'Shuōhuà qián yào xiān lěngjìng xiàlái, fǒuzé hěn róngyì shānghài duìfāng.',
            vi: 'Trước khi nói cần bình tĩnh lại, nếu không thì rất dễ làm tổn thương đối phương.',
          },
          {
            zh: '有问题必须及时说出来，否则矛盾会越来越深。',
            pinyin: 'Yǒu wèntí bìxū jíshí shuō chūlái, fǒuzé máodùn huì yuèláiyuè shēn.',
            vi: 'Có vấn đề phải nói ra kịp thời, nếu không thì mâu thuẫn sẽ ngày càng sâu sắc.',
          },
        ],
        commonMistake:
          'Sau "否则" không lặp lại điều kiện phủ định nữa (ví dụ không viết "否则如果不沟通……"), vì "否则" đã bao hàm nghĩa "nếu không làm thế".',
      },
      {
        pattern: '连 + Đối tượng cực đoan + 都 / 也 + ……',
        title: 'Nhấn mạnh mức độ "连……都/也……"',
        explanation:
          'Đưa trường hợp cực đoan nhất ra làm ví dụ để nhấn mạnh cả những trường hợp khác đều như vậy (tương đương "đến cả… cũng…").',
        examples: [
          {
            zh: '他气得连解释的机会都没给我。',
            pinyin: 'Tā qì de lián jiěshì de jīhuì dōu méi gěi wǒ.',
            vi: 'Anh ấy giận đến mức cả cơ hội giải thích cũng không cho tôi.',
          },
          {
            zh: '这件事很简单，连小孩子都能理解。',
            pinyin: 'Zhè jiàn shì hěn jiǎndān, lián xiǎo háizi dōu néng lǐjiě.',
            vi: 'Chuyện này rất đơn giản, đến cả trẻ con cũng hiểu được.',
          },
        ],
        commonMistake:
          'Không được thiếu "都" hoặc "也" ở phía sau cụm "连 + …".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hóa giải hiểu lầm giữa hai người bạn',
        speaker: '阿文',
        zh: '你是不是还在生我的气？昨天发消息你连回都没回。',
        pinyin: 'Nǐ shì bu shì hái zài shēng wǒ de qì? Zuótiān fā xiāoxi nǐ lián huí dōu méi huí.',
        vi: 'Có phải bạn vẫn đang giận mình không? Hôm qua nhắn tin bạn đến cả trả lời cũng không trả lời.',
      },
      {
        scene: 'Tình huống 1 · Hóa giải hiểu lầm giữa hai người bạn',
        speaker: '小夏',
        zh: '我不是故意不理你，只是当时情绪不好，想先冷静一下。',
        pinyin: 'Wǒ búshì gùyì bù lǐ nǐ, zhǐshì dāngshí qíngxù bù hǎo, xiǎng xiān lěngjìng yíxià.',
        vi: 'Mình không cố ý lơ bạn, chỉ là lúc đó tâm trạng không tốt nên muốn bình tĩnh lại chút.',
      },
      {
        scene: 'Tình huống 1 · Hóa giải hiểu lầm giữa hai người bạn',
        speaker: '阿文',
        zh: '对不起，那天我态度不好，没有耐心听你解释。',
        pinyin: 'Duìbuqǐ, nà tiān wǒ tàidu bù hǎo, méiyǒu nàixīn tīng nǐ jiěshì.',
        vi: 'Xin lỗi nhé, hôm đó thái độ mình không tốt, thiếu kiên nhẫn nghe bạn giải thích.',
      },
      {
        scene: 'Tình huống 1 · Hóa giải hiểu lầm giữa hai người bạn',
        speaker: '小夏',
        zh: '我也有不对的地方，当时说话太急了，让你误会了。',
        pinyin: 'Wǒ yě yǒu búduì de dìfang, dāngshí shuōhuà tài jí le, ràng nǐ wùhuì le.',
        vi: 'Mình cũng có chỗ chưa đúng, lúc đó nói vội quá khiến bạn hiểu lầm.',
      },
      {
        scene: 'Tình huống 2 · Thống nhất cách giao tiếp lần sau',
        speaker: '阿文',
        zh: '既然我们把话说开了，你原谅我了吗？',
        pinyin: 'Jìrán wǒmen bǎ huà shuōkāi le, nǐ yuánliàng wǒ le ma?',
        vi: 'Đã nói rõ hết rồi, bạn tha thứ cho mình chưa?',
      },
      {
        scene: 'Tình huống 2 · Thống nhất cách giao tiếp lần sau',
        speaker: '小夏',
        zh: '早就原谅啦！以后有不同意见一定要早点沟通，否则小事也会变成大矛盾。',
        pinyin: 'Zǎo jiù yuánliàng la! Yǐhòu yǒu bùtóng yìjiàn yídìng yào zǎodiǎn gōutōng, fǒuzé xiǎoshì yě huì biànchéng dà máodùn.',
        vi: 'Tha thứ lâu rồi! Sau này có ý kiến khác nhau nhất định phải trao đổi sớm, kẻo chuyện nhỏ cũng thành mâu thuẫn lớn.',
      },
      {
        scene: 'Tình huống 2 · Thống nhất cách giao tiếp lần sau',
        speaker: '阿文',
        zh: '说得对！走吧，我请你喝杯咖啡慢慢交流。',
        pinyin: 'Shuō de duì! Zǒu ba, wǒ qǐng nǐ hē bēi kāfēi mànmàn jiāoliú.',
        vi: 'Nói đúng lắm! Đi thôi, mình mời bạn ly cà phê từ từ trò chuyện.',
      },
    ],
    readingPassage: {
      title: '换位思考的力量',
      zh: '人与人之间相处，难免会有不同意见，甚至产生误会。当矛盾出现时，如果两个人都只顾着生气，不愿意冷静下来，最后连最好的朋友也可能越走越远。其实，解决问题的最好办法就是真诚沟通。说话时注意态度，耐心听对方的解释，试着站在对方的角度想一想。既然我们都珍惜彼此，就该学会主动道歉和原谅，否则一点小事也会让人感到后悔。',
      pinyin:
        'Rén yǔ rén zhījiān xiāngchǔ, nánmiǎn huì yǒu bùtóng yìjiàn, shènzhì chǎnshēng wùhuì. Dāng máodùn chūxiàn shí, rúguǒ liǎng gè rén dōu zhǐ gùzhe shēngqì, bú yuànyì lěngjìng xiàlái, zuìhòu lián zuì hǎo de péngyou yě kěnéng yuè zǒu yuè yuǎn. Qíshí, jiějué wèntí de zuì hǎo bànfǎ jiùshì zhēnchéng gōutōng. Shuōhuà shí zhùyì tàidu, nàixīn tīng duìfāng de jiěshì, shìzhe zhàn zài duìfāng de jiǎodù xiǎng yì xiǎng. Jìrán wǒmen dōu zhēnxī bǐcǐ, jiù gāi xuéhuì zhǔdòng dàoqiàn hé yuánliàng, fǒuzé yìdiǎn xiǎoshì yě huì ràng rén gǎndào hòuhuǐ.',
      vi: 'Giữa người với người khi tiếp xúc khó tránh khỏi bất đồng ý kiến, thậm chí nảy sinh hiểu lầm. Khi mâu thuẫn xuất hiện, nếu cả hai chỉ lo tức giận mà không chịu bình tĩnh lại thì cuối cùng đến cả bạn thân nhất cũng có thể ngày càng xa cách. Thật ra, cách giải quyết vấn đề tốt nhất chính là giao tiếp chân thành. Chú ý thái độ khi nói chuyện, kiên nhẫn nghe đối phương giải thích và thử đứng ở góc nhìn của người kia để suy nghĩ. Đã trân trọng nhau rồi thì nên học cách chủ động xin lỗi và tha thứ, nếu không thì chỉ một chuyện nhỏ cũng khiến người ta hối hận.',
    },
    wordComparisons: [
      {
        words: ['交流', '沟通'],
        pinyins: ['jiāoliú', 'gōutōng'],
        difference:
          '"交流" thiên về trao đổi qua lại kiến thức, văn hóa, kinh nghiệm, ý tưởng. "沟通" nhấn mạnh việc thấu hiểu lẫn nhau để tháo gỡ khoảng cách, hiểu lầm hoặc thống nhất mục tiêu.',
        examples: [
          {
            zh: '这次活动促进了两国年轻人的文化交流。',
            pinyin: 'Zhè cì huódòng cùjìn le liǎng guó niánqīngrén de wénhuà jiāoliú.',
            vi: 'Hoạt động lần này thúc đẩy giao lưu văn hóa giữa giới trẻ hai nước.',
          },
          {
            zh: '他和父母很少沟通，所以经常发生误会。',
            pinyin: 'Tā hé fùmǔ hěn shǎo gōutōng, suǒyǐ jīngcháng fāshēng wùhuì.',
            vi: 'Anh ấy ít khi trò chuyện tâm sự với bố mẹ nên thường xảy ra hiểu lầm.',
          },
        ],
      },
      {
        words: ['误会', '误解'],
        pinyins: ['wùhuì', 'wùjiě'],
        difference:
          '"误会" thường dùng cho quan hệ giữa người với người (hiểu nhầm ý hoặc hành động của nhau, gần gũi trong đời sống). "误解" thiên về hiểu sai một khái niệm, thông tin hoặc phát biểu (hơi trang trọng hơn).',
        examples: [
          {
            zh: '别误会，我只是想关心你一下。',
            pinyin: 'Bié wùhuì, wǒ zhǐshì xiǎng guānxīn nǐ yíxià.',
            vi: 'Đừng hiểu lầm, mình chỉ muốn quan tâm bạn một chút thôi.',
          },
          {
            zh: '他的话很容易引起观众的误解。',
            pinyin: 'Tā de huà hěn róngyì yǐnqǐ guānzhòng de wùjiě.',
            vi: 'Lời nói của anh ấy rất dễ gây ra sự hiểu sai cho khán giả.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Tâm lý "giữ thể diện" khi xử lý bất đồng',
      titleZh: '以和为贵，留有余地',
      content:
        'Trong giao tiếp ở Trung Quốc, người ta rất coi trọng "面子" (thể diện) và sự hài hòa ("以和为贵"). Vì vậy, khi có bất đồng ý kiến, người bản xứ thường tránh tranh cãi gay gắt trước đông người mà chọn cách trao đổi riêng tư, nói giảm nói tránh trước khi đi thẳng vào vấn đề.',
      tips: [
        'Khi góp ý, hãy mở đầu bằng lời ghi nhận điểm tốt trước rồi mới nêu điều cần chỉnh sửa.',
        'Tránh phê bình trực tiếp cá nhân trước mặt cả nhóm; nên trao đổi riêng (私下沟通).',
        'Khi nói câu xin lỗi trong tình huống quan trọng, dùng "实在不好意思" hoặc "向你道歉" kèm cách khắc phục.',
      ],
    },
    quiz: [
      {
        question: 'Chọn liên từ phù hợp: 你必须先冷静下来，___说出的话容易让人难过。',
        options: ['既然', '否则', '因此', '不仅'],
        answerIndex: 1,
        explanation: '"否则" nghĩa là "nếu không thì", cảnh báo hậu quả xấu.',
      },
      {
        question: 'Câu nào dùng đúng "连……都/也……"?',
        options: [
          '他连一句解释没说就走了。',
          '连我也不同意这个方案。',
          '我连他不认识。',
          '连下雨了，我们也要去。',
        ],
        answerIndex: 1,
        explanation: '"连……都/也……" cần có "都" hoặc "也" đi kèm; câu B đúng ngữ pháp và tự nhiên.',
      },
      {
        question: 'Cụm từ nào dùng chuẩn nhất khi muốn nói trao đổi văn hóa?',
        options: ['文化沟通', '文化交流', '文化道歉', '文化误会'],
        answerIndex: 1,
        explanation: '"文化交流" (giao lưu văn hóa) là kết hợp cố định tự nhiên.',
      },
      {
        question: 'Hoàn thành câu: ___大家都同意这个决定，我们就马上去做吧。',
        options: ['既然', '以免', '否则', '连'],
        answerIndex: 0,
        explanation: '"既然" dùng dựa trên sự thật đã rõ ("mọi người đều đồng ý rồi").',
      },
      {
        question: 'Theo bài đọc, nên làm gì đầu tiên khi có mâu thuẫn?',
        options: [
          'Tránh mặt nhau một tháng',
          'Nhắn tin tranh cãi cho rõ trắng đen',
          'Bình tĩnh lại và giao tiếp chân thành, lắng nghe đối phương',
          'Nhờ người khác cãi thay',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc khuyên bình tĩnh lại, chú ý thái độ và lắng nghe giải thích từ góc nhìn của đối phương.',
      },
    ],
  },

  // ==================== BÀI 5 ====================
  {
    id: 'hsk4-u5',
    level: 4,
    unit: 5,
    title: 'Mua sắm thông minh & So sánh chất lượng',
    titleZh: '与其买便宜的，不如买耐用的',
    titlePinyin: 'Yǔqí mǎi piányi de, bùrú mǎi nàiyòng de',
    description:
      'Đánh giá ưu nhược điểm sản phẩm, so sánh giá trị và lựa chọn hợp lý với 与其……不如……, 尽管……还是…… và 反而.',
    vocabulary: [
      {
        hanzi: '耐用',
        pinyin: 'nàiyòng',
        meaning: 'bền, dùng lâu hỏng',
        pos: 'Tính từ',
        exampleZh: '这双运动鞋虽然贵了点，但是特别耐用。',
        examplePinyin: 'Zhè shuāng yùndòngxié suīrán guì le diǎn, dànshì tèbié nàiyòng.',
        exampleVi: 'Đôi giày thể thao này tuy hơi đắt nhưng đặc biệt bền.',
      },
      {
        hanzi: '价格',
        pinyin: 'jiàgé',
        meaning: 'giá cả',
        pos: 'Danh từ',
        exampleZh: '这两款手机的功能差不多，但价格差很多。',
        examplePinyin: 'Zhè liǎng kuǎn shǒujī de gōngnéng chàbuduō, dàn jiàgé chà hěn duō.',
        exampleVi: 'Tính năng hai mẫu điện thoại này gần giống nhau nhưng giá cả chênh lệch nhiều.',
      },
      {
        hanzi: '划算',
        pinyin: 'huásuàn',
        meaning: 'hời, đáng tiền, kinh tế',
        pos: 'Tính từ',
        exampleZh: '趁活动买一整套比分开买更划算。',
        examplePinyin: 'Chèn huódòng mǎi yì zhěngtào bǐ fēnkāi mǎi gèng huásuàn.',
        exampleVi: 'Nhân dịp khuyến mãi mua cả bộ sẽ hời hơn mua lẻ.',
      },
      {
        hanzi: '打折',
        pinyin: 'dǎzhé',
        meaning: 'giảm giá',
        pos: 'Động từ',
        exampleZh: '这家商场周末正在打折，全场八折。',
        examplePinyin: 'Zhè jiā shāngchǎng zhōumò zhèngzài dǎzhé, quánchǎng bā zhé.',
        exampleVi: 'Trung tâm thương mại này cuối tuần đang giảm giá, toàn bộ giảm 20%.',
      },
      {
        hanzi: '广告',
        pinyin: 'guǎnggào',
        meaning: 'quảng cáo',
        pos: 'Danh từ',
        exampleZh: '买东西之前别只听广告，要多看看真实评价。',
        examplePinyin: 'Mǎi dōngxi zhīqián bié zhǐ tīng guǎnggào, yào duō kànkan zhēnshí píngjià.',
        exampleVi: 'Trước khi mua đồ đừng chỉ nghe quảng cáo, hãy xem kỹ đánh giá thực tế.',
      },
      {
        hanzi: '品牌',
        pinyin: 'pǐnpái',
        meaning: 'thương hiệu',
        pos: 'Danh từ',
        exampleZh: '这个品牌的售后服务一直让人放心。',
        examplePinyin: 'Zhège pǐnpái de shòuhòu fúwù yìzhí ràng rén fàngxīn.',
        exampleVi: 'Dịch vụ hậu mãi của thương hiệu này luôn khiến người ta yên tâm.',
      },
      {
        hanzi: '缺点',
        pinyin: 'quēdiǎn',
        meaning: 'nhược điểm, khuyết điểm',
        pos: 'Danh từ',
        exampleZh: '这个包很好看，唯一的缺点就是有点重。',
        examplePinyin: 'Zhège bāo hěn hǎokàn, wéiyī de quēdiǎn jiùshì yǒudiǎn zhòng.',
        exampleVi: 'Chiếc túi này rất đẹp, nhược điểm duy nhất là hơi nặng.',
      },
      {
        hanzi: '优点',
        pinyin: 'yōudiǎn',
        meaning: 'ưu điểm, điểm mạnh',
        pos: 'Danh từ',
        exampleZh: '它最大的优点是省电又安静。',
        examplePinyin: 'Tā zuìdà de yōudiǎn shì shěngdiàn yòu ānjìng.',
        exampleVi: 'Ưu điểm lớn nhất của nó là tiết kiệm điện lại còn êm ái.',
      },
      {
        hanzi: '比较',
        pinyin: 'bǐjiào',
        meaning: 'so sánh; tương đối',
        pos: 'Động từ / Phó từ',
        exampleZh: '货比三家，多比较一下总没有坏处。',
        examplePinyin: 'Huò bǐ sān jiā, duō bǐjiào yíxià zǒng méiyǒu huàichu.',
        exampleVi: 'So sánh nhiều nơi một chút luôn chẳng có hại gì.',
      },
      {
        hanzi: '浪费',
        pinyin: 'làngfèi',
        meaning: 'lãng phí',
        pos: 'Động từ / Tính từ',
        exampleZh: '买回来从来不用，那才是真正的浪费。',
        examplePinyin: 'Mǎi huílái cónglái bú yòng, nà cái shì zhēnzhèng de làngfèi.',
        exampleVi: 'Mua về mà chẳng bao giờ dùng, đó mới là sự lãng phí thật sự.',
      },
      {
        hanzi: '值得',
        pinyin: 'zhíde',
        meaning: 'đáng, xứng đáng',
        pos: 'Động từ',
        exampleZh: '这本字典内容很全，非常值得买。',
        examplePinyin: 'Zhè běn zìdiǎn nèiróng hěn quán, fēicháng zhíde mǎi.',
        exampleVi: 'Cuốn từ điển này nội dung rất đầy đủ, rất đáng mua.',
      },
      {
        hanzi: '退款',
        pinyin: 'tuìkuǎn',
        meaning: 'hoàn tiền',
        pos: 'Động từ / Danh từ',
        exampleZh: '如果尺寸不合适，七天内可以申请退款。',
        examplePinyin: 'Rúguǒ chǐcùn bù héshì, qī tiān nèi kěyǐ shēnqǐng tuìkuǎn.',
        exampleVi: 'Nếu kích cỡ không vừa, trong vòng bảy ngày có thể yêu cầu hoàn tiền.',
      },
    ],
    grammar: [
      {
        pattern: '与其 A，不如 B',
        title: 'Cân nhắc lựa chọn "与其……不如……"',
        explanation:
          'So sánh hai phương án A và B, sau đó nghiêng về khuyên chọn B hơn vì hợp lý hoặc hiệu quả hơn ("thay vì… chi bằng…").',
        examples: [
          {
            zh: '与其买便宜却容易坏的，不如买质量好耐用的。',
            pinyin: 'Yǔqí mǎi piányi què róngyì huài de, bùrú mǎi zhìliàng hǎo nàiyòng de.',
            vi: 'Thay vì mua đồ rẻ nhưng nhanh hỏng, chi bằng mua đồ chất lượng tốt và bền.',
          },
          {
            zh: '与其为了打折买一堆没用的东西，不如省下钱去旅行。',
            pinyin: 'Yǔqí wèile dǎzhé mǎi yì duī méiyòng de dōngxi, bùrú shěngxià qián qù lǚxíng.',
            vi: 'Thay vì vì giảm giá mà mua một đống đồ vô ích, chi bằng tiết kiệm tiền đi du lịch.',
          },
        ],
        commonMistake:
          'Phương án được khuyến khích phải luôn đặt sau "不如", phương án bị loại bỏ đặt sau "与其".',
      },
      {
        pattern: '尽管 + Thực tế，但是 / 还是 + Kết quả trái ngược',
        title: 'Chấp nhận thực tế "尽管……还是……"',
        explanation:
          'Giống "虽然……但是……" nhưng nhấn mạnh sự thật đã tồn tại và sắc thái trang trọng hơn một chút ("mặc dù… nhưng vẫn…").',
        examples: [
          {
            zh: '尽管这个品牌打折不多，还是有很多人愿意购买。',
            pinyin: 'Jǐnguǎn zhège pǐnpái dǎzhé bù duō, hái shì yǒu hěn duō rén yuànyì gòumǎi.',
            vi: 'Mặc dù thương hiệu này không giảm giá nhiều nhưng vẫn có rất nhiều người sẵn lòng mua.',
          },
          {
            zh: '尽管广告拍得很吸引人，我还是先看了一下评论。',
            pinyin: 'Jǐnguǎn guǎnggào pāi de hěn xīyǐn rén, wǒ hái shì xiān kàn le yíxià pínglùn.',
            vi: 'Mặc dù quảng cáo quay rất hấp dẫn, tôi vẫn xem trước phần bình luận.',
          },
        ],
        commonMistake:
          'Không dùng "尽管" cho giả định chưa xảy ra ("尽管明天下雨" là sai; giả định dùng "即使").',
      },
      {
        pattern: 'Hành động / Nguyên nhân，反而 + Kết quả ngược dự đoán',
        title: 'Phó từ chuyển ý bất ngờ "反而"',
        explanation:
          'Diễn tả kết quả hoàn toàn trái ngược với kỳ vọng thông thường của người nói ("ngược lại / trái lại").',
        examples: [
          {
            zh: '她本来想省钱，结果买了一堆便宜货，反而花了更多钱。',
            pinyin: 'Tā běnlái xiǎng shěngqián, jiéguǒ mǎi le yì duī piányihuò, fǎn’ér huā le gèng duō qián.',
            vi: 'Cô ấy vốn định tiết kiệm tiền, ai ngờ mua một đống đồ rẻ lại tốn nhiều tiền hơn.',
          },
          {
            zh: '这件衣服洗了一次以后，不仅没旧，反而更好看了。',
            pinyin: 'Zhè jiàn yīfu xǐ le yí cì yǐhòu, bùjǐn méi jiù, fǎn’ér gèng hǎokàn le.',
            vi: 'Chiếc áo này giặt một lần xong không những không cũ mà trái lại còn đẹp hơn.',
          },
        ],
        commonMistake:
          'Không dùng "反而" khi hai vế chỉ đơn thuần song song hoặc trái nghĩa tĩnh (như "哥哥高，弟弟矮" — không dùng 反而).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Cân nhắc mua đồ trong đợt giảm giá',
        speaker: '王琳',
        zh: '你看，这台咖啡机今天打折，价格特别划算！',
        pinyin: 'Nǐ kàn, zhè tái kāfēijī jīntiān dǎzhé, jiàgé tèbié huásuàn!',
        vi: 'Cậu xem này, máy pha cà phê này hôm nay giảm giá, giá cực kỳ hời!',
      },
      {
        scene: 'Tình huống 1 · Cân nhắc mua đồ trong đợt giảm giá',
        speaker: '李杰',
        zh: '你先别急着下单，看看它的优点和缺点再比较一下。',
        pinyin: 'Nǐ xiān bié jízhe xiàdān, kànkan tā de yōudiǎn hé quēdiǎn zài bǐjiào yíxià.',
        vi: 'Cậu đừng vội đặt mua, xem ưu điểm và nhược điểm của nó rồi so sánh thêm chút đã.',
      },
      {
        scene: 'Tình huống 1 · Cân nhắc mua đồ trong đợt giảm giá',
        speaker: '王琳',
        zh: '广告上说很好用，不过评论里有人说声音有点大。',
        pinyin: 'Guǎnggào shàng shuō hěn hǎoyòng, búguò pínglùn lǐ yǒurén shuō shēngyīn yǒudiǎn dà.',
        vi: 'Quảng cáo nói dùng thích lắm, nhưng trong bình luận có người bảo tiếng hơi ồn.',
      },
      {
        scene: 'Tình huống 1 · Cân nhắc mua đồ trong đợt giảm giá',
        speaker: '李杰',
        zh: '而且这个小品牌售后不太好，万一坏了申请退款都麻烦。',
        pinyin: 'Érqiě zhège xiǎo pǐnpái shòuhòu bú tài hǎo, wànyī huài le shēnqǐng tuìkuǎn dōu máfan.',
        vi: 'Hơn nữa thương hiệu nhỏ này hậu mãi không tốt lắm, nhỡ hỏng thì xin hoàn tiền cũng phiền.',
      },
      {
        scene: 'Tình huống 2 · Chốt lựa chọn thông minh',
        speaker: '王琳',
        zh: '也是，便宜货用半年就坏，反而更浪费钱。',
        pinyin: 'Yě shì, piányihuò yòng bàn nián jiù huài, fǎn’ér gèng làngfèi qián.',
        vi: 'Cũng đúng, đồ rẻ dùng nửa năm là hỏng, ngược lại còn tốn tiền hơn.',
      },
      {
        scene: 'Tình huống 2 · Chốt lựa chọn thông minh',
        speaker: '李杰',
        zh: '对呀，与其买便宜的，不如选口碑好、耐用一点的。',
        pinyin: 'Duì ya, yǔqí mǎi piányi de, bùrú xuǎn kǒubēi hǎo, nàiyòng yìdiǎn de.',
        vi: 'Đúng thế, thay vì mua cái rẻ, chi bằng chọn cái uy tín và bền hơn một chút.',
      },
      {
        scene: 'Tình huống 2 · Chốt lựa chọn thông minh',
        speaker: '王琳',
        zh: '尽管那款贵三百块，但天天要用，确实更值得。',
        pinyin: 'Jǐnguǎn nà kuǎn guì sānbǎi kuài, dàn tiāntiān yào yòng, quèshí gèng zhíde.',
        vi: 'Mặc dù mẫu kia đắt hơn ba trăm tệ nhưng ngày nào cũng dùng, quả thật đáng tiền hơn.',
      },
    ],
    readingPassage: {
      title: '理性消费不踩坑',
      zh: '现在的购物活动越来越多，看到打折广告，很多人忍不住买回一堆并不需要的东西。其实，价格低不一定代表划算。有些商品虽然当时很便宜，但用没多久就出问题，退款又麻烦，反而更浪费钱。聪明的消费者在下单前总会多比较几家，仔细了解产品的优点和缺点。与其盲目追求便宜，不如选择质量可靠、真正耐用的品牌。这样既省心，又更值得。',
      pinyin:
        'Xiànzài de gòuwù huódòng yuèláiyuè duō, kàndào dǎzhé guǎnggào, hěn duō rén rěnbuzhù mǎi huí yì duī bìng bù xūyào de dōngxi. Qíshí, jiàgé dī bù yídìng dàibiǎo huásuàn. Yǒuxiē shāngpǐn suīrán dāngshí hěn piányi, dàn yòng méi duōjiǔ jiù chū wèntí, tuìkuǎn yòu máfan, fǎn’ér gèng làngfèi qián. Cōngming de xiāofèizhě zài xiàdān qián zǒng huì duō bǐjiào jǐ jiā, zǐxì liǎojiě chǎnpǐn de yōudiǎn hé quēdiǎn. Yǔqí mángmù zhuīqiú piányi, bùrú xuǎnzé zhìliàng kěkào, zhēnzhèng nàiyòng de pǐnpái. Zhèyàng jì shěngxīn, yòu gèng zhíde.',
      vi: 'Hiện nay các chương trình mua sắm ngày càng nhiều, thấy quảng cáo giảm giá là nhiều người không kìm được mua về một đống đồ không thực sự cần. Thật ra, giá thấp không hẳn đã đồng nghĩa với hời. Một số sản phẩm tuy lúc mua rất rẻ nhưng dùng chẳng bao lâu đã hỏng, hoàn tiền lại phiền phức, ngược lại còn lãng phí tiền hơn. Người tiêu dùng thông minh trước khi đặt mua luôn so sánh vài nơi, tìm hiểu kỹ ưu và nhược điểm của sản phẩm. Thay vì mù quáng chạy theo đồ rẻ, chi bằng chọn thương hiệu có chất lượng đáng tin và thật sự bền bỉ. Như vậy vừa đỡ lo lắng lại vừa đáng tiền hơn.',
    },
    wordComparisons: [
      {
        words: ['值得', '划算'],
        pinyins: ['zhíde', 'huásuàn'],
        difference:
          '"值得" nhấn mạnh giá trị tinh thần hoặc thực tế tương xứng với công sức, thời gian, tiền bạc bỏ ra (值得买、值得学习). "划算" thiên hẳn về bài toán kinh tế, chi phí bỏ ra ít mà lợi ích nhiều (hời, tiết kiệm).',
        examples: [
          {
            zh: '这部纪录片很有意义，非常值得一看。',
            pinyin: 'Zhè bù jìlùpiàn hěn yǒu yìyì, fēicháng zhíde yí kàn.',
            vi: 'Bộ phim tài liệu này rất ý nghĩa, rất đáng xem.',
          },
          {
            zh: '坐地铁上班比天天打车划算多了。',
            pinyin: 'Zuò dìtiě shàngbān bǐ tiāntiān dǎchē huásuàn duō le.',
            vi: 'Đi làm bằng tàu điện ngầm tiết kiệm hơn đi taxi mỗi ngày nhiều.',
          },
        ],
      },
      {
        words: ['保证', '保护'],
        pinyins: ['bǎozhèng', 'bǎohù'],
        difference:
          '"保证" là cam kết, đảm bảo chắc chắn đạt được chất lượng hoặc kết quả. "保护" là bảo vệ, giữ gìn người, vật hoặc quyền lợi khỏi bị hư hại, tổn thương.',
        examples: [
          {
            zh: '商家保证所有商品都是正品。',
            pinyin: 'Shāngjiā bǎozhèng suǒyǒu shāngpǐn dōu shì zhèngpǐn.',
            vi: 'Người bán cam kết toàn bộ sản phẩm đều là hàng chính hãng.',
          },
          {
            zh: '消费者也要学会保护自己的合法权益。',
            pinyin: 'Xiāofèizhě yě yào xuéhuì bǎohù zìjǐ de héfǎ quányì.',
            vi: 'Người tiêu dùng cũng cần học cách bảo vệ quyền lợi hợp pháp của mình.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Cách tính giảm giá "打折" ở Trung Quốc',
      titleZh: '打八折 ≠ 减80%',
      content:
        'Rất nhiều người Việt mới học tiếng Trung bị nhầm khi thấy biển giảm giá. Ở Trung Quốc, "打八折" có nghĩa là trả 80% giá gốc (tức giảm 20%), "打七折" là trả 70% giá gốc (giảm 30%), còn "打五折" là giảm một nửa (50%). Ngoài ra, mua sắm trực tuyến ở Trung Quốc rất phổ biến chính sách "七天无理由退货" (đổi trả trong 7 ngày không cần lý do).',
      tips: [
        'Nhớ nhanh: 100% − (số đứng trước 折 × 10%) = phần trăm được giảm thực tế.',
        'Khi đọc đánh giá online, hãy xem mục "追评" (đánh giá bổ sung sau thời gian dài sử dụng) để biết độ bền.',
        'Các dịp khuyến mãi lớn ở Trung Quốc gồm 618 (tháng 6) và 双十一 (11/11).',
      ],
    },
    quiz: [
      {
        question: 'Biển hiệu ghi "全场七五折" nghĩa là giá được giảm bao nhiêu phần trăm?',
        options: ['Giảm 75%', 'Giảm 25%', 'Giảm 50%', 'Giảm 15%'],
        answerIndex: 1,
        explanation: '"七五折" nghĩa là trả 75% giá gốc, tương đương giảm 25%.',
      },
      {
        question: 'Chọn từ điền đúng: 为了省钱买劣质鞋，结果穿两周就坏了，___花了更多钱。',
        options: ['反而', '尽管', '与其', '以免'],
        answerIndex: 0,
        explanation: '"反而" diễn tả kết quả ngược lại dự đoán ban đầu (muốn tiết kiệm nhưng lại tốn hơn).',
      },
      {
        question: 'Hoàn thành câu: ___整天抱怨价格贵，___提前做好预算。',
        options: ['虽然……但是……', '与其……不如……', '只有……才……', '不仅……而且……'],
        answerIndex: 1,
        explanation: '"与其 A，不如 B" = thay vì phàn nàn, chi bằng lập ngân sách trước.',
      },
      {
        question: 'Câu nào dùng từ "值得" tự nhiên nhất?',
        options: [
          '坐公交车比打车值得两块钱。',
          '这家店的菜味道很棒，非常值得来尝尝。',
          '我要值得我的手机不要摔坏。',
          '他值得明天按时来开会。',
        ],
        answerIndex: 1,
        explanation: '"值得 + Động từ" nghĩa là đáng để làm việc gì (值得来尝尝 = đáng để đến thử).',
      },
      {
        question: 'Theo bài đọc, người tiêu dùng thông minh thường làm gì trước khi đặt hàng?',
        options: [
          'Chỉ nghe quảng cáo rồi mua ngay',
          'Thấy rẻ là mua càng nhiều càng tốt',
          'So sánh vài nơi và xem kỹ ưu, nhược điểm của sản phẩm',
          'Không bao giờ mua hàng có thương hiệu',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc nêu rõ: so sánh nhiều nơi (多比较几家) và xem kỹ ưu, nhược điểm (优点和缺点).',
      },
    ],
  },

  // ==================== BÀI 6 ====================
  {
    id: 'hsk4-u6',
    level: 4,
    unit: 6,
    title: 'Thói quen đọc sách & Tự học',
    titleZh: '坚持阅读让我们不断成长',
    titlePinyin: 'Jiānchí yuèdú ràng wǒmen búduàn chéngzhǎng',
    description:
      'Xây dựng phương pháp tự học hiệu quả, ghi chép và tích lũy kiến thức qua 即使……也……, 通过…… và 越……越…….',
    vocabulary: [
      {
        hanzi: '坚持',
        pinyin: 'jiānchí',
        meaning: 'kiên trì, bền bỉ',
        pos: 'Động từ',
        exampleZh: '只要每天坚持半小时，半年后就能看到变化。',
        examplePinyin: 'Zhǐyào měitiān jiānchí bàn xiǎoshí, bàn nián hòu jiù néng kàndào biànhuà.',
        exampleVi: 'Chỉ cần mỗi ngày kiên trì nửa tiếng, sau nửa năm sẽ thấy sự thay đổi.',
      },
      {
        hanzi: '阅读',
        pinyin: 'yuèdú',
        meaning: 'đọc sách, đọc hiểu',
        pos: 'Động từ / Danh từ',
        exampleZh: '阅读不仅能增长知识，还能开阔眼界。',
        examplePinyin: 'Yuèdú bùjǐn néng zēngzhǎng zhīshi, hái néng kāikuò yǎnjiè.',
        exampleVi: 'Đọc sách không chỉ tăng thêm kiến thức mà còn mở rộng tầm nhìn.',
      },
      {
        hanzi: '成长',
        pinyin: 'chéngzhǎng',
        meaning: 'trưởng thành, lớn lên',
        pos: 'Động từ / Danh từ',
        exampleZh: '每次克服困难，我们都在慢慢成长。',
        examplePinyin: 'Měi cì kèfú kùnnan, wǒmen dōu zài mànmàn chéngzhǎng.',
        exampleVi: 'Mỗi lần vượt qua khó khăn, chúng ta đều đang dần trưởng thành.',
      },
      {
        hanzi: '习惯',
        pinyin: 'xíguàn',
        meaning: 'thói quen; quen với',
        pos: 'Danh từ / Động từ',
        exampleZh: '好习惯需要慢慢培养，不能着急。',
        examplePinyin: 'Hǎo xíguàn xūyào mànmàn péiyǎng, bù néng zháojí.',
        exampleVi: 'Thói quen tốt cần từ từ bồi dưỡng, không thể nóng vội.',
      },
      {
        hanzi: '知识',
        pinyin: 'zhīshi',
        meaning: 'kiến thức',
        pos: 'Danh từ',
        exampleZh: '光记住知识还不够，更要学会运用。',
        examplePinyin: 'Guāng jìzhù zhīshi hái búgòu, gèng yào xuéhuì yùnyòng.',
        exampleVi: 'Chỉ ghi nhớ kiến thức thôi chưa đủ, còn phải học cách vận dụng.',
      },
      {
        hanzi: '笔记',
        pinyin: 'bǐjì',
        meaning: 'ghi chép, vở ghi',
        pos: 'Danh từ',
        exampleZh: '读书时做笔记能帮助我们加深印象。',
        examplePinyin: 'Dúshū shí zuò bǐjì néng bāngzhù wǒmen jiāshēn yìnxiàng.',
        exampleVi: 'Ghi chép khi đọc sách giúp chúng ta khắc sâu ấn tượng.',
      },
      {
        hanzi: '复习',
        pinyin: 'fùxí',
        meaning: 'ôn tập',
        pos: 'Động từ',
        exampleZh: '学过的生词如果不复习，很快就会忘掉。',
        examplePinyin: 'Xuéguò de shēngcí rúguǒ bù fùxí, hěn kuài jiù huì wàngdiào.',
        exampleVi: 'Từ mới đã học nếu không ôn tập thì rất nhanh sẽ quên mất.',
      },
      {
        hanzi: '积累',
        pinyin: 'jīlěi',
        meaning: 'tích lũy',
        pos: 'Động từ / Danh từ',
        exampleZh: '语言能力是靠一点一点积累起来的。',
        examplePinyin: 'Yǔyán nénglì shì kào yìdiǎn yìdiǎn jīlěi qǐlái de.',
        exampleVi: 'Năng lực ngôn ngữ là nhờ tích lũy từng chút một mà có.',
      },
      {
        hanzi: '总结',
        pinyin: 'zǒngjié',
        meaning: 'tổng kết, đúc kết',
        pos: 'Động từ / Danh từ',
        exampleZh: '每周末总结一下这周学到的重点。',
        examplePinyin: 'Měi zhōumò zǒngjié yíxià zhè zhōu xuédào de zhòngdiǎn.',
        exampleVi: 'Cuối mỗi tuần tổng kết lại những trọng tâm đã học trong tuần.',
      },
      {
        hanzi: '专注',
        pinyin: 'zhuānzhù',
        meaning: 'tập trung, chuyên tâm',
        pos: 'Tính từ / Động từ',
        exampleZh: '放下手机，才能真正专注地阅读。',
        examplePinyin: 'Fàngxià shǒujī, cáinéng zhēnzhèng zhuānzhù de yuèdú.',
        exampleVi: 'Đặt điện thoại xuống thì mới thực sự đọc sách chuyên tâm được.',
      },
      {
        hanzi: '进步',
        pinyin: 'jìnbù',
        meaning: 'tiến bộ',
        pos: 'Động từ / Danh từ',
        exampleZh: '你的口语比上个月进步了很多！',
        examplePinyin: 'Nǐ de kǒuyǔ bǐ shàng gè yuè jìnbù le hěn duō!',
        exampleVi: 'Khẩu ngữ của bạn tiến bộ hơn tháng trước nhiều rồi đấy!',
      },
      {
        hanzi: '方法',
        pinyin: 'fāngfǎ',
        meaning: 'phương pháp',
        pos: 'Danh từ',
        exampleZh: '找到适合自己的方法，学习会事半功倍。',
        examplePinyin: 'Zhǎodào shìhé zìjǐ de fāngfǎ, xuéxí huì shìbàn-gōngbèi.',
        exampleVi: 'Tìm được phương pháp phù hợp với mình thì việc học sẽ làm ít được nhiều.',
      },
    ],
    grammar: [
      {
        pattern: '即使 + Giả định，也 + Kết quả không đổi',
        title: 'Nhượng bộ giả định "即使……也……"',
        explanation:
          'Dùng để giả định một tình huống cực đoan hoặc chưa xảy ra, nhấn mạnh rằng dù có thế thì kết quả ở vế "也" vẫn không thay đổi ("ngay cả khi… cũng…").',
        examples: [
          {
            zh: '即使工作很忙，我每天也坚持读十页书。',
            pinyin: 'Jíshǐ gōngzuò hěn máng, wǒ měitiān yě jiānchí dú shí yè shū.',
            vi: 'Ngay cả khi công việc rất bận, mỗi ngày tôi vẫn kiên trì đọc mười trang sách.',
          },
          {
            zh: '即使一时看不懂，也不要马上放弃。',
            pinyin: 'Jíshǐ yìshí kàn bù dǒng, yě búyào mǎshàng fàngqì.',
            vi: 'Dù nhất thời đọc chưa hiểu thì cũng đừng vội bỏ cuộc ngay.',
          },
        ],
        commonMistake:
          'Đừng nhầm với "尽管": "尽管" dùng cho sự thật đã xảy ra, còn "即使" dùng cho giả định hoặc tình huống có thể xảy ra.',
      },
      {
        pattern: '通过 + Phương thức / Quá trình，主语 + ……',
        title: 'Giới từ chỉ cách thức "通过"',
        explanation:
          '"通过" đứng trước danh từ hoặc cụm động từ chỉ công cụ, cách làm hoặc quá trình giúp đạt được kết quả ở vế sau ("thông qua / bằng cách").',
        examples: [
          {
            zh: '通过每天做笔记，她记住了很多实用句子。',
            pinyin: 'Tōngguò měitiān zuò bǐjì, tā jìzhù le hěn duō shíyòng jùzi.',
            vi: 'Thông qua việc ghi chép mỗi ngày, cô ấy đã nhớ được rất nhiều câu hữu ích.',
          },
          {
            zh: '你可以通过听播客来练习听力。',
            pinyin: 'Nǐ kěyǐ tōngguò tīng bōkè lái liànxí tīnglì.',
            vi: 'Bạn có thể thông qua việc nghe podcast để luyện nghe.',
          },
        ],
        commonMistake:
          'Tránh lược mất cụm danh từ/động từ chỉ cách thức sau "通过"; không thể nói "通过，我学会了" mà phải rõ là "通过练习，我学会了".',
      },
      {
        pattern: '越 A 越 B',
        title: 'Quan hệ tăng tiến tương ứng "越……越……"',
        explanation:
          'Khi yếu tố A tăng hoặc mạnh hơn thì yếu tố B cũng thay đổi tương ứng theo ("càng… càng…").',
        examples: [
          {
            zh: '书读得越多，思考问题就越清楚。',
            pinyin: 'Shū dú de yuè duō, sīkǎo wèntí jiù yuè qīngchu.',
            vi: 'Đọc sách càng nhiều thì suy nghĩ vấn đề càng rõ ràng.',
          },
          {
            zh: '越早养成复习的习惯，考试前越轻松。',
            pinyin: 'Yuè zǎo yǎngchéng fùxí de xíguàn, kǎoshì qián yuè qīngsōng.',
            vi: 'Càng sớm tạo thói quen ôn tập thì trước kỳ thi càng nhẹ nhàng.',
          },
        ],
        commonMistake:
          'Không thêm "很" hoặc "非常" sau "越" (sai: "越很好", đúng: "越好").',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chia sẻ cách đọc sách hiệu quả',
        speaker: '张伟',
        zh: '我最近买了好几本书，可每次读几页就犯困。',
        pinyin: 'Wǒ zuìjìn mǎi le hǎo jǐ běn shū, kě měi cì dú jǐ yè jiù fànkùn.',
        vi: 'Dạo này mình mua mấy cuốn sách, nhưng cứ đọc vài trang là buồn ngủ.',
      },
      {
        scene: 'Tình huống 1 · Chia sẻ cách đọc sách hiệu quả',
        speaker: '吴敏',
        zh: '可能是方法不对。你读书的时候会做笔记吗？',
        pinyin: 'Kěnéng shì fāngfǎ búduì. Nǐ dúshū de shíhou huì zuò bǐjì ma?',
        vi: 'Có lẽ do phương pháp chưa đúng. Khi đọc sách cậu có ghi chép không?',
      },
      {
        scene: 'Tình huống 1 · Chia sẻ cách đọc sách hiệu quả',
        speaker: '张伟',
        zh: '没做过，而且旁边总放着手机，很难专注。',
        pinyin: 'Méi zuò guo, érqiě pángbiān zǒng fàngzhe shǒujī, hěn nán zhuānzhù.',
        vi: 'Chưa từng làm, hơn nữa bên cạnh lúc nào cũng để điện thoại nên khó tập trung lắm.',
      },
      {
        scene: 'Tình huống 1 · Chia sẻ cách đọc sách hiệu quả',
        speaker: '吴敏',
        zh: '试试定二十五分钟闹钟，把手机放远一点，读完后用三句话总结一下。',
        pinyin: 'Shìshi dìng èrshíwǔ fēnzhōng nàozhōng, bǎ shǒujī fàng yuǎn yìdiǎn, dúwán hòu yòng sān jù huà zǒngjié yíxià.',
        vi: 'Thử đặt báo thức 25 phút, để điện thoại xa một chút, đọc xong dùng ba câu tóm tắt lại.',
      },
      {
        scene: 'Tình huống 2 · Kiên trì tích lũy mỗi ngày',
        speaker: '张伟',
        zh: '听起来不错！那通过这种方法，真的会有进步吗？',
        pinyin: 'Tīng qǐlái búcuò! Nà tōngguò zhè zhǒng fāngfǎ, zhēn de huì yǒu jìnbù ma?',
        vi: 'Nghe hay đấy! Vậy thông qua cách này có thật sự tiến bộ không?',
      },
      {
        scene: 'Tình huống 2 · Kiên trì tích lũy mỗi ngày',
        speaker: '吴敏',
        zh: '当然，即使每天只看二十分钟，只要定期复习和积累，你也会越读越快。',
        pinyin: 'Dāngrán, jíshǐ měitiān zhǐ kàn èrshí fēnzhōng, zhǐyào dìngqī fùxí hé jīlěi, nǐ yě huì yuè dú yuè kuài.',
        vi: 'Đương nhiên, dù mỗi ngày chỉ đọc 20 phút, chỉ cần ôn lại và tích lũy định kỳ thì cậu sẽ đọc càng lúc càng nhanh.',
      },
      {
        scene: 'Tình huống 2 · Kiên trì tích lũy mỗi ngày',
        speaker: '张伟',
        zh: '好，从今晚开始，我也要坚持养成这个好习惯！',
        pinyin: 'Hǎo, cóng jīnwǎn kāishǐ, wǒ yě yào jiānchí yǎngchéng zhège hǎo xíguàn!',
        vi: 'Được, bắt đầu từ tối nay mình cũng sẽ kiên trì tạo thói quen tốt này!',
      },
    ],
    readingPassage: {
      title: '每天二十分钟的奇迹',
      zh: '很多人想养成阅读习惯，却常常因为没有大块时间而放弃。其实，自学最重要的是方法和坚持。即使每天只有二十分钟，只要放下手机专注阅读，也能慢慢积累不少知识。读书时不妨顺手记下简单的笔记，周末再复习并总结一次。通过这样的方法，你会发现自己理解得越来越快，思考也越来越深入，整个人都会在不知不觉中不断成长。',
      pinyin:
        'Hěn duō rén xiǎng yǎngchéng yuèdú xíguàn, què chángcháng yīnwèi méiyǒu dàkuài shíjiān ér fàngqì. Qíshí, zìxué zuì zhòngyào de shì fāngfǎ hé jiānchí. Jíshǐ měitiān zhǐ yǒu èrshí fēnzhōng, zhǐyào fàngxià shǒujī zhuānzhù yuèdú, yě néng mànmàn jīlěi bùshǎo zhīshi. Dúshū shí bùfáng shùnshǒu jìxià jiǎndān de bǐjì, zhōumò zài fùxí bìng zǒngjié yí cì. Tōngguò zhèyàng de fāngfǎ, nǐ huì fāxiàn zìjǐ lǐjiě de yuèláiyuè kuài, sīkǎo yě yuèláiyuè shēnrù, zhěnggè rén dōu huì zài bùzhī-bùjué zhōng búduàn chéngzhǎng.',
      vi: 'Nhiều người muốn rèn luyện thói quen đọc sách, nhưng thường bỏ cuộc vì không có khoảng thời gian dài. Thật ra, điều quan trọng nhất của việc tự học là phương pháp và sự kiên trì. Ngay cả khi mỗi ngày chỉ có 20 phút, chỉ cần đặt điện thoại xuống tập trung đọc thì cũng có thể dần dần tích lũy không ít kiến thức. Khi đọc sách chi bằng tiện tay ghi lại vài dòng ghi chép ngắn, cuối tuần ôn tập và tổng kết một lần. Nhờ phương pháp này, bạn sẽ thấy mình hiểu nhanh hơn, suy nghĩ sâu hơn, và bản thân không ngừng trưởng thành lúc nào không hay.',
    },
    wordComparisons: [
      {
        words: ['坚持', '继续'],
        pinyins: ['jiānchí', 'jìxù'],
        difference:
          '"坚持" nhấn mạnh giữ vững ý chí, hành động lâu dài dù gặp khó khăn hay mệt mỏi. "继续" chỉ đơn thuần là làm tiếp một việc chưa xong (sau khi tạm dừng hoặc chuyển sang bước sau).',
        examples: [
          {
            zh: '他坚持每天早上六点起床跑步。',
            pinyin: 'Tā jiānchí měitiān zǎoshang liù diǎn qǐchuáng pǎobù.',
            vi: 'Anh ấy kiên trì dậy lúc 6 giờ sáng mỗi ngày để chạy bộ.',
          },
          {
            zh: '休息五分钟后，我们继续上课。',
            pinyin: 'Xiūxi wǔ fēnzhōng hòu, wǒmen jìxù shàngkè.',
            vi: 'Sau khi nghỉ 5 phút, chúng ta tiếp tục học.',
          },
        ],
      },
      {
        words: ['积累', '收集'],
        pinyins: ['jīlěi', 'shōují'],
        difference:
          '"积累" nhấn mạnh tích tụ dần dần theo thời gian (kinh nghiệm, kiến thức, từ vựng, tiền bạc). "收集" là thu thập, gom lại từ nhiều nguồn (tài liệu, tem, thông tin, dữ liệu).',
        examples: [
          {
            zh: '写文章需要平时多积累好句子。',
            pinyin: 'Xiě wénzhāng xūyào píngshí duō jīlěi hǎo jùzi.',
            vi: 'Viết bài cần ngày thường tích lũy nhiều câu hay.',
          },
          {
            zh: '我们正在收集读者对这本书的反馈。',
            pinyin: 'Wǒmen zhèngzài shōují dúzhě duì zhè běn shū de fǎnkuì.',
            vi: 'Chúng tôi đang thu thập phản hồi của độc giả về cuốn sách này.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Tinh thần tự học và đọc sách của người Trung Quốc',
      titleZh: '温故而知新',
      content:
        'Câu nói nổi tiếng của Khổng Tử "温故而知新" (ôn lại điều cũ để hiểu thêm điều mới) là triết lý nền tảng trong văn hóa học tập Á Đông. Tại Trung Quốc, ngoài thư viện công cộng, nhiều quán cà phê và hiệu sách lớn (như 诚品 hoặc các hiệu sách mở 24 giờ ở Bắc Kinh, Thượng Hải) trở thành không gian tự học quen thuộc của sinh viên và người đi làm.',
      tips: [
        'Áp dụng cách học "ngắt quãng": ôn từ mới sau 1 ngày, 3 ngày, 7 ngày và 30 ngày.',
        'Khi đọc tiếng Trung, không cần tra từng chữ ngay; hãy đoán nghĩa qua ngữ cảnh rồi mới tổng kết sau.',
        'Thử viết lại nội dung vừa đọc bằng 3–5 câu ngắn của riêng bạn để biến kiến thức thụ động thành chủ động.',
      ],
    },
    quiz: [
      {
        question: 'Chọn liên từ đúng: ___只读十分钟，长期坚持___会有很大收获。',
        options: ['即使……也……', '尽管……但是……', '只有……就……', '因为……因此……'],
        answerIndex: 0,
        explanation: '"即使……也……" diễn tả nhượng bộ giả định ("dù chỉ đọc mười phút thì về lâu dài vẫn…").',
      },
      {
        question: 'Câu nào dùng đúng cặp từ "坚持" và "继续"?',
        options: [
          '喝完水以后，请坚持看下一段。',
          '她即使生病，也继续每天学五十个字。',
          '休息完了，我们继续讨论第三个问题。',
          '无论多累，他都继续了自己的梦想。',
        ],
        answerIndex: 2,
        explanation: '"继续" nghĩa là làm tiếp việc đang dở sau khi tạm nghỉ.',
      },
      {
        question: 'Câu nào sai ngữ pháp với "越……越……"?',
        options: [
          '他越说越高兴。',
          '中文越学越有意思。',
          '笔记记得越很清楚，复习越快。',
          '越早准备，心里越踏实。',
        ],
        answerIndex: 2,
        explanation: 'Không thêm phó từ mức độ "很" ngay sau "越"; phải viết "越清楚".',
      },
      {
        question: 'Từ "总结" mang nghĩa gì?',
        options: ['Ghi chép lại', 'Tổng kết, đúc kết', 'Bỏ qua', 'So sánh giá'],
        answerIndex: 1,
        explanation: '"总结" = tổng kết, rút ra ý chính hoặc kinh nghiệm.',
      },
      {
        question: 'Theo bài đọc, làm gì sau khi đọc sách vào cuối tuần?',
        options: [
          'Mua thêm sách mới thật nhiều',
          'Ôn tập và tổng kết lại ghi chép một lần',
          'Bỏ ghi chép đi để đọc nhanh hơn',
          'Ngừng đọc trong cả tháng sau',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc khuyên: "周末再复习并总结一次。"',
      },
    ],
  },

  // ==================== BÀI 7 ====================
  {
    id: 'hsk4-u7',
    level: 4,
    unit: 7,
    title: 'Du lịch khám phá & Trải nghiệm địa phương',
    titleZh: '读万卷书，行万里路',
    titlePinyin: 'Dú wànjuàn shū, xíng wànlǐ lù',
    description:
      'Lập lịch trình, khám phá văn hóa bản địa và diễn đạt cảm nhận bằng cấu trúc 既……又……, 不过 và 在……中.',
    vocabulary: [
      {
        hanzi: '风景',
        pinyin: 'fēngjǐng',
        meaning: 'phong cảnh',
        pos: 'Danh từ',
        exampleZh: '这里一年四季的风景都很迷人。',
        examplePinyin: 'Zhèlǐ yì nián sìjì de fēngjǐng dōu hěn mírén.',
        exampleVi: 'Phong cảnh bốn mùa ở đây đều rất quyến rũ.',
      },
      {
        hanzi: '当地',
        pinyin: 'dāngdì',
        meaning: 'địa phương, bản địa',
        pos: 'Danh từ / Tính từ',
        exampleZh: '去旅游时，我最喜欢品尝当地小吃。',
        examplePinyin: 'Qù lǚyóu shí, wǒ zuì xǐhuan pǐncháng dāngdì xiǎochī.',
        exampleVi: 'Khi đi du lịch, tôi thích nhất là nếm thử đồ ăn vặt địa phương.',
      },
      {
        hanzi: '文化',
        pinyin: 'wénhuà',
        meaning: 'văn hóa',
        pos: 'Danh từ',
        exampleZh: '旅行能让我们更直观地了解不同文化。',
        examplePinyin: 'Lǚxíng néng ràng wǒmen gèng zhíguān de liǎojiě bùtóng wénhuà.',
        exampleVi: 'Du lịch giúp chúng ta hiểu trực quan hơn về các nền văn hóa khác nhau.',
      },
      {
        hanzi: '风俗',
        pinyin: 'fēngsú',
        meaning: 'phong tục',
        pos: 'Danh từ',
        exampleZh: '到了一个新地方，要尊重那里的风俗。',
        examplePinyin: 'Dàole yí gè xīn dìfang, yào zūnzhòng nàlǐ de fēngsú.',
        exampleVi: 'Đến một nơi mới cần tôn trọng phong tục ở đó.',
      },
      {
        hanzi: '攻略',
        pinyin: 'gōnglüè',
        meaning: 'cẩm nang, kinh nghiệm đi lại',
        pos: 'Danh từ',
        exampleZh: '出发前我参考了不少旅游攻略。',
        examplePinyin: 'Chūfā qián wǒ cānkǎo le bùshǎo lǚyóu gōnglüè.',
        exampleVi: 'Trước khi khởi hành tôi đã tham khảo không ít cẩm nang du lịch.',
      },
      {
        hanzi: '导游',
        pinyin: 'dǎoyóu',
        meaning: 'hướng dẫn viên du lịch',
        pos: 'Danh từ',
        exampleZh: '这位导游讲的历史故事特别生动。',
        examplePinyin: 'Zhè wèi dǎoyóu jiǎng de lìshǐ gùshi tèbié shēngdòng.',
        exampleVi: 'Câu chuyện lịch sử mà hướng dẫn viên này kể đặc biệt sinh động.',
      },
      {
        hanzi: '门票',
        pinyin: 'ménpiào',
        meaning: 'vé vào cửa',
        pos: 'Danh từ',
        exampleZh: '热门景点的门票最好提前在网上预订。',
        examplePinyin: 'Rèmén jǐngdiǎn de ménpiào zuìhǎo tíqián zài wǎngshàng yùdìng.',
        exampleVi: 'Vé vào cửa các điểm tham quan nổi tiếng tốt nhất nên đặt trước trên mạng.',
      },
      {
        hanzi: '体验',
        pinyin: 'tǐyàn',
        meaning: 'trải nghiệm',
        pos: 'Động từ / Danh từ',
        exampleZh: '这次住在古城民宿是一次很特别的体验。',
        examplePinyin: 'Zhè cì zhù zài gǔchéng mínsù shì yí cì hěn tèbié de tǐyàn.',
        exampleVi: 'Lần này ở nhà trọ phố cổ là một trải nghiệm rất đặc biệt.',
      },
      {
        hanzi: '特色',
        pinyin: 'tèsè',
        meaning: 'đặc sắc, nét đặc trưng',
        pos: 'Danh từ',
        exampleZh: '这条老街保留了很多地方特色。',
        examplePinyin: 'Zhè tiáo lǎojiē bǎoliú le hěn duō dìfang tèsè.',
        exampleVi: 'Con phố cổ này giữ lại rất nhiều nét đặc sắc địa phương.',
      },
      {
        hanzi: '拍照',
        pinyin: 'pāizhào',
        meaning: 'chụp ảnh',
        pos: 'Động từ',
        exampleZh: '大家在湖边一边散步，一边拍照。',
        examplePinyin: 'Dàjiā zài húbiān yìbiān sànbù, yìbiān pāizhào.',
        exampleVi: 'Mọi người vừa đi dạo bên hồ vừa chụp ảnh.',
      },
      {
        hanzi: '护照',
        pinyin: 'hùzhào',
        meaning: 'hộ chiếu',
        pos: 'Danh từ',
        exampleZh: '出国前请确认护照还在有效期内。',
        examplePinyin: 'Chūguó qián qǐng quèrèn hùzhào hái zài yǒuxiàoqī nèi.',
        exampleVi: 'Trước khi ra nước ngoài xin kiểm tra hộ chiếu vẫn còn hạn sử dụng.',
      },
      {
        hanzi: '路线',
        pinyin: 'lùxiàn',
        meaning: 'lộ trình, tuyến đường',
        pos: 'Danh từ',
        exampleZh: '我们重新规划了明天的游览路线。',
        examplePinyin: 'Wǒmen chóngxīn guīhuà le míngtiān de yóulǎn lùxiàn.',
        exampleVi: 'Chúng tôi đã lên lại lộ trình tham quan cho ngày mai.',
      },
    ],
    grammar: [
      {
        pattern: '既 + A，又 + B',
        title: 'Kết hợp hai đặc điểm song song "既……又……"',
        explanation:
          'Dùng để nối hai tính chất, hành động hoặc cảm nhận cùng tồn tại (cả hai tích cực hoặc cả hai tiêu cực), mang nghĩa "vừa… lại vừa…".',
        examples: [
          {
            zh: '那座古城既安静，又很有地方特色。',
            pinyin: 'Nà zuò gǔchéng jì ānjìng, yòu hěn yǒu dìfang tèsè.',
            vi: 'Phố cổ đó vừa yên tĩnh lại vừa có nhiều nét đặc sắc địa phương.',
          },
          {
            zh: '自己做攻略既自由，又能省下不少钱。',
            pinyin: 'Zìjǐ zuò gōnglüè jì zìyóu, yòu néng shěngxià bùshǎo qián.',
            vi: 'Tự làm cẩm nang vừa tự do lại vừa tiết kiệm được không ít tiền.',
          },
        ],
        commonMistake:
          'Không ghép một ý tích cực với một ý tiêu cực trong "既……又……" (như "既便宜又不好用"); trường hợp đối lập phải dùng "虽然……但是……".',
      },
      {
        pattern: 'Nhận xét / Đề nghị，不过 + Lưu ý nhỏ',
        title: 'Chuyển ý nhẹ nhàng "不过"',
        explanation:
          '"不过" tương tự "但是" nhưng giọng điệu mềm hơn, nhẹ nhàng hơn, thường dùng để bổ sung một chi tiết ngoại lệ hoặc lưu ý nhỏ.',
        examples: [
          {
            zh: '那里的风景很美，不过周末游客比较多。',
            pinyin: 'Nàlǐ de fēngjǐng hěn měi, búguò zhōumò yóukè bǐjiào duō.',
            vi: 'Phong cảnh nơi đó rất đẹp, chỉ có điều cuối tuần khách du lịch hơi đông.',
          },
          {
            zh: '不用跟团也行，不过要提前订好门票。',
            pinyin: 'Búyòng gēntuán yě xíng, búguò yào tíqián dìng hǎo ménpiào.',
            vi: 'Không đi theo đoàn cũng được, nhưng cần đặt trước vé vào cửa.',
          },
        ],
        commonMistake:
          '"不过" thường không đứng ở đầu câu khi chỉ có một vế; luôn đặt ở đầu vế bổ sung/chuyển ý thứ hai.',
      },
      {
        pattern: '在 + Quá trình / Hoạt động + 中，……',
        title: 'Khung thời gian/hoàn cảnh "在……中"',
        explanation:
          'Diễn tả sự việc diễn ra hoặc điều rút ra trong suốt quá trình của một hoạt động hay trải nghiệm nào đó.',
        examples: [
          {
            zh: '在旅行中，我学会了怎么应对突发情况。',
            pinyin: 'Zài lǚxíng zhōng, wǒ xuéhuì le zěnme yìngduì tūfā qíngkuàng.',
            vi: 'Trong chuyến du lịch, tôi đã học được cách ứng phó với tình huống bất ngờ.',
          },
          {
            zh: '在体验当地生活的过程中，她交到了不少朋友。',
            pinyin: 'Zài tǐyàn dāngdì shēnghuó de guòchéng zhōng, tā jiāodào le bùshǎo péngyou.',
            vi: 'Trong quá trình trải nghiệm cuộc sống địa phương, cô ấy đã kết thêm không ít bạn.',
          },
        ],
        commonMistake:
          'Không đặt "中" sau một mệnh đề hoàn chỉnh có cả chủ vị dài dòng mà không có "的过程"; hãy viết "在……的过程中" hoặc "在 + Danh từ/Động từ ngắn + 中".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Lên kế hoạch chuyến đi cuối tuần dài',
        speaker: '阿军',
        zh: '下个月的旅行攻略做好了吗？咱们怎么安排路线？',
        pinyin: 'Xià gè yuè de lǚxíng gōnglüè zuò hǎo le ma? Zánmen zěnme ānpái lùxiàn?',
        vi: 'Cẩm nang chuyến đi tháng sau xong chưa? Tụi mình sắp xếp lộ trình thế nào?',
      },
      {
        scene: 'Tình huống 1 · Lên kế hoạch chuyến đi cuối tuần dài',
        speaker: '小梅',
        zh: '我打算避开热门商场，多去当地老街和博物馆体验一下。',
        pinyin: 'Wǒ dǎsuàn bìkāi rèmén shāngchǎng, duō qù dāngdì lǎojiē hé bówùguǎn tǐyàn yíxià.',
        vi: 'Mình định tránh mấy trung tâm mua sắm đông đúc, đi phố cổ và bảo tàng địa phương trải nghiệm nhiều hơn.',
      },
      {
        scene: 'Tình huống 1 · Lên kế hoạch chuyến đi cuối tuần dài',
        speaker: '阿军',
        zh: '太好了！那里既能拍照看风景，又能了解当地的文化和风俗。',
        pinyin: 'Tài hǎo le! Nàlǐ jì néng pāizhào kàn fēngjǐng, yòu néng liǎojiě dāngdì de wénhuà hé fēngsú.',
        vi: 'Hay quá! Ở đó vừa chụp ảnh ngắm cảnh được, lại vừa hiểu thêm văn hóa và phong tục địa phương.',
      },
      {
        scene: 'Tình huống 1 · Lên kế hoạch chuyến đi cuối tuần dài',
        speaker: '小梅',
        zh: '不过有几个景点的门票要提前三天预约，别忘了带护照。',
        pinyin: 'Búguò yǒu jǐ gè jǐngdiǎn de ménpiào yào tíqián sān tiān yùyuē, bié wàng le dài hùzhào.',
        vi: 'Chỉ có điều vé mấy điểm tham quan phải đặt trước ba ngày, đừng quên mang hộ chiếu nhé.',
      },
      {
        scene: 'Tình huống 2 · Có nên thuê hướng dẫn viên không?',
        speaker: '阿军',
        zh: '要不要请个导游呢？不然光拍照有点可惜。',
        pinyin: 'Yào bu yào qǐng gè dǎoyóu ne? Bùrán guāng pāizhào yǒudiǎn kěxī.',
        vi: 'Có nên thuê hướng dẫn viên không? Chứ không chỉ chụp ảnh thôi thì hơi tiếc.',
      },
      {
        scene: 'Tình huống 2 · Có nên thuê hướng dẫn viên không?',
        speaker: '小梅',
        zh: '博物馆可以租语音导览，或者在当地找个小团导游，更有特色。',
        pinyin: 'Bówùguǎn kěyǐ zū yǔyīn dǎolǎn, huòzhě zài dāngdì zhǎo gè xiǎotuán dǎoyóu, gèng yǒu tèsè.',
        vi: 'Bảo tàng có thể thuê máy thuyết minh, hoặc tìm hướng dẫn viên nhóm nhỏ tại chỗ, sẽ đặc sắc hơn.',
      },
      {
        scene: 'Tình huống 2 · Có nên thuê hướng dẫn viên không?',
        speaker: '阿军',
        zh: '行，在旅行中多听故事，确实比单纯打卡有意思多了。',
        pinyin: 'Xíng, zài lǚxíng zhōng duō tīng gùshi, quèshí bǐ dānchún dǎkǎ yǒuyìsi duō le.',
        vi: 'Được đó, trong chuyến đi nghe nhiều câu chuyện quả thật thú vị hơn chỉ check-in đơn thuần nhiều.',
      },
    ],
    readingPassage: {
      title: '不一样的旅行方式',
      zh: '古人常说“读万卷书，行万里路”，意思是既要学习书本知识，也要亲自去看世界。现在的年轻人出门前，往往会先看攻略、订好门票和路线，还记得检查护照。不过，真正难忘的旅行并不只是去景点拍照。放慢脚步，去逛逛当地的市场，尝尝特色小吃，听导游讲讲背后的文化与风俗。在亲身体验的过程中，你会发现世界比想象中更加精彩。',
      pinyin:
        'Gǔrén cháng shuō “dú wànjuàn shū, xíng wànlǐ lù”, yìsi shì jì yào xuéxí shūběn zhīshi, yě yào qīnzì qù kàn shìjiè. Xiànzài de niánqīngrén chūmén qián, wǎngwǎng huì xiān kàn gōnglüè, dìng hǎo ménpiào hé lùxiàn, hái jìde jiǎnchá hùzhào. Búguò, zhēnzhèng nánwàng de lǚxíng bìng bù zhǐshì qù jǐngdiǎn pāizhào. Fàngmàn jiǎobù, qù guàngguang dāngdì de shìchǎng, chángchang tèsè xiǎochī, tīng dǎoyóu jiǎngjiang bèihòu de wénhuà yǔ fēngsú. Zài qīnshēn tǐyàn de guòchéng zhōng, nǐ huì fāxiàn shìjiè bǐ xiǎngxiàng zhōng gèngjiā jīngcǎi.',
      vi: 'Người xưa thường nói “đọc vạn cuốn sách, đi vạn dặm đường”, ý nói vừa phải học kiến thức sách vở, vừa phải tự mình ra ngoài ngắm nhìn thế giới. Người trẻ ngày nay trước khi đi thường xem cẩm nang, đặt sẵn vé và lộ trình, lại nhớ kiểm tra hộ chiếu. Tuy nhiên, chuyến du lịch thật sự khó quên không chỉ là đến điểm tham quan chụp ảnh. Hãy chậm bước lại, dạo khu chợ địa phương, nếm món ăn vặt đặc sắc và nghe hướng dẫn viên kể về văn hóa, phong tục phía sau. Trong quá trình tự mình trải nghiệm, bạn sẽ nhận ra thế giới phong phú hơn tưởng tượng rất nhiều.',
    },
    wordComparisons: [
      {
        words: ['风景', '景色'],
        pinyins: ['fēngjǐng', 'jǐngsè'],
        difference:
          '"风景" dùng rộng và phổ biến cho cảnh đẹp của một vùng hoặc nơi du lịch (风景很美、风景名胜). "景色" giàu tính miêu tả, thường chỉ sắc thái, màu sắc của cảnh vật tại một thời điểm (秋天的景色、黄昏的景色).',
        examples: [
          {
            zh: '桂林的风景非常有名。',
            pinyin: 'Guìlín de fēngjǐng fēicháng yǒumíng.',
            vi: 'Phong cảnh Quế Lâm vô cùng nổi tiếng.',
          },
          {
            zh: '雨后湖面的景色美极了。',
            pinyin: 'Yǔ hòu húmiàn de jǐngsè měi jíle.',
            vi: 'Cảnh sắc mặt hồ sau cơn mưa đẹp tuyệt vời.',
          },
        ],
      },
      {
        words: ['体验', '体会'],
        pinyins: ['tǐyàn', 'tǐhuì'],
        difference:
          '"体验" là trực tiếp làm thử, sống thử để cảm nhận thực tế (hành động cụ thể). "体会" nhấn mạnh sự thấu hiểu, ngộ ra về mặt tinh thần hoặc cảm xúc (sau khi suy ngẫm).',
        examples: [
          {
            zh: '游客可以亲自体验制作陶艺。',
            pinyin: 'Yóukè kěyǐ qīnzì tǐyàn zhìzuò táoyì.',
            vi: 'Du khách có thể tự mình trải nghiệm làm đồ gốm.',
          },
          {
            zh: '只有工作以后，我才体会到父母的不容易。',
            pinyin: 'Zhǐyǒu gōngzuò yǐhòu, wǒ cái tǐhuì dào fùmǔ de bù róngyì.',
            vi: 'Chỉ sau khi đi làm, tôi mới thấm thía sự vất vả của bố mẹ.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Lưu ý đặt vé và thanh toán khi du lịch Trung Quốc',
      titleZh: '实名制预约与无现金支付',
      content:
        'Hiện nay, hầu hết bảo tàng và danh lam thắng cảnh nổi tiếng ở Trung Quốc đều áp dụng chế độ "实名制预约" (đặt vé theo tên thật). Khách nước ngoài chỉ cần mang theo hộ chiếu gốc (护照) để quét tại cổng. Khi du lịch, tải sẵn ứng dụng bản đồ và đặt vé trước vài ngày trong mùa cao điểm sẽ giúp hành trình suôn sẻ hơn rất nhiều.',
      tips: [
        'Luôn mang theo hộ chiếu gốc khi đi tàu cao tốc hoặc vào các điểm tham quan lớn.',
        'Tránh đi các địa danh quá nổi tiếng vào kỳ nghỉ Quốc khánh (1/10) hoặc Lao động (1/5) nếu không thích đông đúc.',
        'Đọc các bảng hướng dẫn song ngữ và hỏi lịch sự "请问这边怎么走？" khi cần tìm đường.',
      ],
    },
    quiz: [
      {
        question: 'Điền cặp liên từ thích hợp: 这个小镇___安静___干净，很适合度假。',
        options: ['与其……不如……', '既……又……', '只有……才……', '即使……也……'],
        answerIndex: 1,
        explanation: 'Hai tính từ tích cực song song ("yên tĩnh" và "sạch sẽ") dùng "既……又……".',
      },
      {
        question: 'Câu nào dùng từ "体验" và "体会" đúng nghĩa?',
        options: [
          '我今天体会了一次坐高铁。',
          '她深刻地体验了这句话的意思。',
          '我们去茶馆体验了当地的喝茶文化。',
          '旅游让我体验了父母赚钱有多辛苦。',
        ],
        answerIndex: 2,
        explanation: '"体验" dùng cho trải nghiệm thực tế (văn hóa uống trà); thấm thía ý nghĩa dùng "体会".',
      },
      {
        question: 'Từ "不过" trong câu "酒店很舒服，不过离地铁有点远" mang sắc thái gì?',
        options: ['Phủ định hoàn toàn', 'Bổ sung lưu ý nhỏ, chuyển ý nhẹ', 'Chỉ nguyên nhân', 'Chỉ mục đích'],
        answerIndex: 1,
        explanation: '"不过" chuyển ý nhẹ nhàng để thêm một lưu ý nhỏ.',
      },
      {
        question: 'Từ nào có nghĩa là "cẩm nang du lịch"?',
        options: ['门票', '护照', '攻略', '风俗'],
        answerIndex: 2,
        explanation: '"攻略" = cẩm nang, kinh nghiệm du lịch/chơi game.',
      },
      {
        question: 'Theo bài đọc, câu "读万卷书，行万里路" khuyên chúng ta điều gì?',
        options: [
          'Chỉ nên đọc sách ở nhà, không cần đi xa',
          'Vừa học kiến thức sách vở, vừa tự mình trải nghiệm thế giới',
          'Du lịch chỉ cần chụp thật nhiều ảnh là đủ',
          'Không cần xem cẩm nang hay đặt vé trước',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc giải thích rõ: vừa học kiến thức sách vở vừa tự mình nhìn ngắm thế giới.',
      },
    ],
  },

  // ==================== BÀI 8 ====================
  {
    id: 'hsk4-u8',
    level: 4,
    unit: 8,
    title: 'Sức khỏe tinh thần & Áp lực cuộc sống',
    titleZh: '适当减压有助于保持健康',
    titlePinyin: 'Shìdàng jiǎnyā yǒuzhù yú bǎochí jiànkāng',
    description:
      'Bàn về giấc ngủ, cảm xúc và cách giảm căng thẳng với cấu trúc 有助于, 由于…… và 甚至.',
    vocabulary: [
      {
        hanzi: '适当',
        pinyin: 'shìdàng',
        meaning: 'thích hợp, vừa phải',
        pos: 'Tính từ',
        exampleZh: '适当的运动能让人精力充沛。',
        examplePinyin: 'Shìdàng de yùndòng néng ràng rén jīnglì chōngpèi.',
        exampleVi: 'Vận động vừa phải giúp con người tràn đầy năng lượng.',
      },
      {
        hanzi: '压力',
        pinyin: 'yālì',
        meaning: 'áp lực',
        pos: 'Danh từ',
        exampleZh: '工作太拼命，心理压力就会越来越大。',
        examplePinyin: 'Gōngzuò tài pīnmìng, xīnlǐ yālì jiù huì yuèláiyuè dà.',
        exampleVi: 'Làm việc quá sức thì áp lực tâm lý sẽ ngày càng lớn.',
      },
      {
        hanzi: '情绪',
        pinyin: 'qíngxù',
        meaning: 'cảm xúc, tâm trạng',
        pos: 'Danh từ',
        exampleZh: '学会管理情绪是成年人的必修课。',
        examplePinyin: 'Xuéhuì guǎnlǐ qíngxù shì chéngniánrén de bìxiūkè.',
        exampleVi: 'Học cách quản lý cảm xúc là bài học bắt buộc của người trưởng thành.',
      },
      {
        hanzi: '放松',
        pinyin: 'fàngsōng',
        meaning: 'thư giãn, thả lỏng',
        pos: 'Động từ',
        exampleZh: '周末去公园散散步，能很好地放松心情。',
        examplePinyin: 'Zhōumò qù gōngyuán sànsan bù, néng hěn hǎo de fàngsōng xīnqíng.',
        exampleVi: 'Cuối tuần ra công viên đi dạo có thể thư giãn tâm trạng rất tốt.',
      },
      {
        hanzi: '锻炼',
        pinyin: 'duànliàn',
        meaning: 'rèn luyện, tập thể dục',
        pos: 'Động từ',
        exampleZh: '她每周至少去健身房锻炼三次。',
        examplePinyin: 'Tā měi zhōu zhìshǎo qù jiànshēnfáng duànliàn sān cì.',
        exampleVi: 'Mỗi tuần cô ấy đi phòng tập rèn luyện ít nhất ba lần.',
      },
      {
        hanzi: '熬夜',
        pinyin: 'áoyè',
        meaning: 'thức khuya',
        pos: 'Động từ',
        exampleZh: '经常熬夜对皮肤和记忆力都不好。',
        examplePinyin: 'Jīngcháng áoyè duì pífū hé jìyìlì dōu bù hǎo.',
        exampleVi: 'Thức khuya thường xuyên đều không tốt cho da và trí nhớ.',
      },
      {
        hanzi: '营养',
        pinyin: 'yíngyǎng',
        meaning: 'dinh dưỡng',
        pos: 'Danh từ',
        exampleZh: '早餐一定要吃得有营养。',
        examplePinyin: 'Zǎocān yídìng yào chī de yǒu yíngyǎng.',
        exampleVi: 'Bữa sáng nhất định phải ăn đầy đủ dinh dưỡng.',
      },
      {
        hanzi: '睡眠',
        pinyin: 'shuìmián',
        meaning: 'giấc ngủ',
        pos: 'Danh từ',
        exampleZh: '保证充足的睡眠有助于恢复精力。',
        examplePinyin: 'Bǎozhèng chōngzú de shuìmián yǒuzhù yú huīfù jīnglì.',
        exampleVi: 'Đảm bảo giấc ngủ đầy đủ giúp ích cho việc phục hồi năng lượng.',
      },
      {
        hanzi: '积极',
        pinyin: 'jījí',
        meaning: 'tích cực',
        pos: 'Tính từ',
        exampleZh: '保持积极的心态，困难就少了一半。',
        examplePinyin: 'Bǎochí jījí de xīntài, kùnnan jiù shǎo le yíbàn.',
        exampleVi: 'Giữ tâm thế tích cực thì khó khăn đã giảm đi một nửa.',
      },
      {
        hanzi: '烦恼',
        pinyin: 'fánnǎo',
        meaning: 'muộn phiền, lo âu',
        pos: 'Danh từ / Tính từ',
        exampleZh: '跟好朋友聊聊天，烦恼仿佛少了很多。',
        examplePinyin: 'Gēn hǎo péngyou liáoliao tiān, fánnǎo fǎngfú shǎo le hěn duō.',
        exampleVi: 'Trò chuyện với bạn thân, muộn phiền dường như vơi đi rất nhiều.',
      },
      {
        hanzi: '恢复',
        pinyin: 'huīfù',
        meaning: 'hồi phục, khôi phục',
        pos: 'Động từ',
        exampleZh: '好好睡一觉，明天精神就能恢复。',
        examplePinyin: 'Hǎohāo shuì yí jiào, míngtiān jīngshén jiù néng huīfù.',
        exampleVi: 'Ngủ một giấc thật ngon, ngày mai tinh thần sẽ hồi phục.',
      },
      {
        hanzi: '规律',
        pinyin: 'guīlǜ',
        meaning: 'đều đặn, có quy luật',
        pos: 'Tính từ / Danh từ',
        exampleZh: '规律的作息对身心健康很关键。',
        examplePinyin: 'Guīlǜ de zuòxī duì shēnxīn jiànkāng hěn guānjiàn.',
        exampleVi: 'Giờ giấc sinh hoạt điều độ rất then chốt cho sức khỏe thể chất lẫn tinh thần.',
      },
    ],
    grammar: [
      {
        pattern: 'A + 有助于 + B (Động từ / Danh từ)',
        title: 'Cấu trúc nêu lợi ích "有助于"',
        explanation:
          'Mang nghĩa "có ích cho / góp phần giúp ích cho", dùng nhiều trong văn viết, lời khuyên sức khỏe và thuyết trình.',
        examples: [
          {
            zh: '适当听轻音乐有助于缓解压力。',
            pinyin: 'Shìdàng tīng qīng yīnyuè yǒuzhù yú huǎnjiě yālì.',
            vi: 'Nghe nhạc nhẹ vừa phải giúp ích cho việc giảm bớt áp lực.',
          },
          {
            zh: '规律的饮食有助于保持身体健康。',
            pinyin: 'Guīlǜ de yǐnshí yǒuzhù yú bǎochí shēntǐ jiànkāng.',
            vi: 'Ăn uống điều độ góp phần giữ gìn sức khỏe cơ thể.',
          },
        ],
        commonMistake:
          'Không thêm "很" trước "有助于" (ít tự nhiên); nếu muốn nhấn mạnh mức độ thì nói "非常有助于" hoặc "大有帮助".',
      },
      {
        pattern: '由于 + Nguyên nhân，主语 + Kết quả',
        title: 'Giới từ nguyên nhân trang trọng "由于"',
        explanation:
          'Tương đương "因为" nhưng trang trọng hơn, thường đứng ở đầu câu trước nguyên nhân và ít dùng để trả lời trực tiếp câu hỏi "为什么？".',
        examples: [
          {
            zh: '由于长期熬夜，他的睡眠质量下降了很多。',
            pinyin: 'Yóuyú chángqī áoyè, tā de shuìmián zhìliàng xiàjiàng le hěn duō.',
            vi: 'Do thức khuya kéo dài, chất lượng giấc ngủ của anh ấy giảm đi rất nhiều.',
          },
          {
            zh: '由于工作压力大，她最近常常感到疲劳。',
            pinyin: 'Yóuyú gōngzuò yālì dà, tā zuìjìn chángcháng gǎndào píláo.',
            vi: 'Do áp lực công việc lớn, dạo này cô ấy thường xuyên cảm thấy mệt mỏi.',
          },
        ],
        commonMistake:
          'Không ghép "由于……，所以……" trong văn chuẩn; vế sau thường dùng "因此" hoặc lược liên từ kết quả.',
      },
      {
        pattern: '……，甚至 + Trường hợp mức độ cao nhất',
        title: 'Nhấn mạnh tăng tiến "甚至"',
        explanation:
          'Đưa ra một trường hợp nổi bật hoặc cực đoan nhất để nhấn mạnh mức độ nghiêm trọng hoặc bất ngờ ("thậm chí").',
        examples: [
          {
            zh: '他这几天太累了，甚至连晚饭都没吃就睡着了。',
            pinyin: 'Tā zhè jǐ tiān tài lèi le, shènzhì lián wǎnfàn dōu méi chī jiù shuìzháo le.',
            vi: 'Mấy hôm nay anh ấy mệt quá, thậm chí cả cơm tối cũng chưa ăn đã ngủ thiếp đi.',
          },
          {
            zh: '压力太大不仅影响情绪，甚至会影响身体健康。',
            pinyin: 'Yālì tài dà bùjǐn yǐngxiǎng qíngxù, shènzhì huì yǐngxiǎng shēntǐ jiànkāng.',
            vi: 'Áp lực quá lớn không chỉ ảnh hưởng cảm xúc, thậm chí còn ảnh hưởng sức khỏe cơ thể.',
          },
        ],
        commonMistake:
          'Khi đặt "甚至" trước danh từ làm chủ ngữ hoặc tân ngữ để nhấn mạnh, thường đi kèm với "都" hoặc "也".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Bạn bè hỏi thăm về sức khỏe',
        speaker: '孙涛',
        zh: '你看起来气色不太好，最近是不是又熬夜了？',
        pinyin: 'Nǐ kàn qǐlái qìsè bú tài hǎo, zuìjìn shì bu shì yòu áoyè le?',
        vi: 'Trông sắc mặt cậu không tốt lắm, dạo này có phải lại thức khuya rồi không?',
      },
      {
        scene: 'Tình huống 1 · Bạn bè hỏi thăm về sức khỏe',
        speaker: '杨雪',
        zh: '是啊，由于项目快结束了，压力特别大，甚至半夜都会醒。',
        pinyin: 'Shì a, yóuyú xiàngmù kuài jiéshù le, yālì tèbié dà, shènzhì bànyè dōu huì xǐng.',
        vi: 'Ừ, do dự án sắp kết thúc nên áp lực lớn lắm, thậm chí nửa đêm cũng tỉnh giấc.',
      },
      {
        scene: 'Tình huống 1 · Bạn bè hỏi thăm về sức khỏe',
        speaker: '孙涛',
        zh: '长期这样睡眠不足，情绪和注意力都会受影响。',
        pinyin: 'Chángqī zhèyàng shuìmián bùzú, qíngxù hé zhùyìlì dōu huì shòu yǐngxiǎng.',
        vi: 'Thiếu ngủ kéo dài thế này thì cảm xúc và sự tập trung đều bị ảnh hưởng đấy.',
      },
      {
        scene: 'Tình huống 1 · Bạn bè hỏi thăm về sức khỏe',
        speaker: '杨雪',
        zh: '我也想放松一下，但一停下来就觉得烦恼更多。',
        pinyin: 'Wǒ yě xiǎng fàngsōng yíxià, dàn yì tíng xiàlái jiù juéde fánnǎo gèng duō.',
        vi: 'Mình cũng muốn thư giãn lắm, nhưng hễ dừng lại là lại thấy lo âu nhiều hơn.',
      },
      {
        scene: 'Tình huống 2 · Lời khuyên lối sống điều độ',
        speaker: '孙涛',
        zh: '试试下班后去慢跑二十分钟，适当锻炼非常有助于减压。',
        pinyin: 'Shìshi xiàbān hòu qù mànpǎo èrshí fēnzhōng, shìdàng duànliàn fēicháng yǒuzhù yú jiǎnyā.',
        vi: 'Thử tan làm đi chạy bộ chậm 20 phút xem, tập luyện vừa phải rất giúp giảm áp lực.',
      },
      {
        scene: 'Tình huống 2 · Lời khuyên lối sống điều độ',
        speaker: '杨雪',
        zh: '好呀，我也要注意营养和规律作息，让身体慢慢恢复。',
        pinyin: 'Hǎo ya, wǒ yě yào zhùyì yíngyǎng hé guīlǜ zuòxī, ràng shēntǐ mànmàn huīfù.',
        vi: 'Được đấy, mình cũng sẽ chú ý dinh dưỡng và sinh hoạt điều độ để cơ thể dần hồi phục.',
      },
      {
        scene: 'Tình huống 2 · Lời khuyên lối sống điều độ',
        speaker: '孙涛',
        zh: '保持积极心态最重要，这周末一起去爬山吧！',
        pinyin: 'Bǎochí jījí xīntài zuì zhòngyào, zhè zhōumò yìqǐ qù páshān ba!',
        vi: 'Giữ tâm thế tích cực là quan trọng nhất, cuối tuần này đi leo núi cùng nhé!',
      },
    ],
    readingPassage: {
      title: '给心灵放个假',
      zh: '现代生活节奏很快，很多人由于工作和学习压力太大，经常熬夜，甚至连好好吃一顿有营养的饭都顾不上。时间一长，不仅睡眠变差，情绪也会变得容易烦躁。其实，保持身心健康并不难。每天适当锻炼身体，周末安排一点时间放松自己，和朋友聊聊生活中的烦恼，这些小习惯都非常有助于我们恢复精力。学会照顾好自己，才能更积极地面对每一天。',
      pinyin:
        'Xiàndài shēnghuó jiézòu hěn kuài, hěn duō rén yóuyú gōngzuò hé xuéxí yālì tài dà, jīngcháng áoyè, shènzhì lián hǎohāo chī yí dùn yǒu yíngyǎng de fàn dōu gùbushàng. Shíjiān yì cháng, bùjǐn shuìmián biànchà, qíngxù yě huì biànde róngyì fánzào. Qíshí, bǎochí shēnxīn jiànkāng bìng bù nán. Měitiān shìdàng duànliàn shēntǐ, zhōumò ānpái yìdiǎn shíjiān fàngsōng zìjǐ, hé péngyou liáoliao shēnghuó zhōng de fánnǎo, zhèxiē xiǎo xíguàn dōu fēicháng yǒuzhù yú wǒmen huīfù jīnglì. Xuéhuì zhàogu hǎo zìjǐ, cái néng gèng jījí de miànduì měi yì tiān.',
      vi: 'Nhịp sống hiện đại rất nhanh, nhiều người do áp lực công việc và học tập quá lớn nên thường thức khuya, thậm chí cả một bữa ăn đủ dinh dưỡng cũng không kịp lo. Lâu dần, không chỉ giấc ngủ kém đi mà cảm xúc cũng trở nên dễ bực bội. Thật ra, giữ gìn sức khỏe thể chất lẫn tinh thần không hề khó. Mỗi ngày vận động vừa phải, cuối tuần dành chút thời gian thư giãn, trò chuyện cùng bạn bè về những muộn phiền trong cuộc sống — những thói quen nhỏ ấy đều rất có ích cho việc phục hồi năng lượng. Biết chăm sóc tốt cho bản thân thì mới đối diện mỗi ngày một cách tích cực hơn.',
    },
    wordComparisons: [
      {
        words: ['放松', '轻松'],
        pinyins: ['fàngsōng', 'qīngsōng'],
        difference:
          '"放松" là động từ, nhấn mạnh hành động thả lỏng cơ thể hoặc tinh thần sau khi căng thẳng. "轻松" là tính từ, mô tả cảm giác nhẹ nhàng, không áp lực hoặc công việc không vất vả.',
        examples: [
          {
            zh: '深呼吸几次，让肩膀慢慢放松下来。',
            pinyin: 'Shēnhūxī jǐ cì, ràng jiānbǎng mànmàn fàngsōng xiàlái.',
            vi: 'Hít thở sâu vài lần, để hai vai dần thả lỏng ra.',
          },
          {
            zh: '交完报告后，我感觉心里轻松多了。',
            pinyin: 'Jiāowán bàogào hòu, wǒ gǎnjué xīnli qīngsōng duō le.',
            vi: 'Sau khi nộp báo cáo xong, tôi cảm thấy trong lòng nhẹ nhõm hơn nhiều.',
          },
        ],
      },
      {
        words: ['规律', '规则'],
        pinyins: ['guīlǜ', 'guīzé'],
        difference:
          '"规律" là quy luật tự nhiên hoặc thói quen sinh hoạt đều đặn. "规则" là quy tắc, luật lệ do con người đặt ra (luật chơi, nội quy, luật giao thông).',
        examples: [
          {
            zh: '早睡早起是一种很有规律的生活方式。',
            pinyin: 'Zǎoshuì zǎoqǐ shì yì zhǒng hěn yǒu guīlǜ de shēnghuó fāngshì.',
            vi: 'Ngủ sớm dậy sớm là một lối sống rất điều độ.',
          },
          {
            zh: '玩游戏之前，大家要先了解比赛规则。',
            pinyin: 'Wán yóuxì zhīqián, dàjiā yào xiān liǎojiě bǐsài guīzé.',
            vi: 'Trước khi chơi trò chơi, mọi người cần hiểu luật thi đấu trước.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Văn hóa "dưỡng sinh" trong đời sống người Trung Quốc',
      titleZh: '养生与睡午觉',
      content:
        'Người Trung Quốc rất chú trọng "养生" (dưỡng sinh — chăm sóc sức khỏe qua ăn uống, ngủ nghỉ và tinh thần điều độ). Ở nhiều trường học và công ty tại Trung Quốc, thói quen nghỉ trưa 20–30 phút (午休) rất phổ biến vì giúp tinh thần buổi chiều tỉnh táo hơn.',
      tips: [
        'Tránh lướt điện thoại ít nhất 30 phút trước khi ngủ để dễ vào giấc hơn.',
        'Uống nước ấm, ăn bữa sáng đầy đủ và vận động nhẹ sau giờ ăn trưa là những thói quen rất phổ biến.',
        'Nếu áp lực kéo dài, việc chia sẻ với người thân hoặc chuyên gia tâm lý là điều hoàn toàn bình thường và tích cực.',
      ],
    },
    quiz: [
      {
        question: 'Điền từ đúng: 睡前喝一杯热牛奶___改善睡眠质量。',
        options: ['有助于', '由于', '甚至', '否则'],
        answerIndex: 0,
        explanation: '"有助于" nghĩa là "có ích cho / góp phần giúp ích cho".',
      },
      {
        question: 'Câu nào dùng đúng cặp từ "放松" và "轻松"?',
        options: [
          '考试结束了，我感觉很放松。',
          '听音乐能让我轻松一下紧张的身体。',
          '这份工作比较轻松，加班不多。',
          '你需要规则一下心情。',
        ],
        answerIndex: 2,
        explanation: '"轻松" là tính từ chỉ công việc nhẹ nhàng, không áp lực.',
      },
      {
        question: 'Hoàn thành câu: 他忙得一整天没吃饭，___忘了喝水。',
        options: ['由于', '甚至', '规律', '营养'],
        answerIndex: 1,
        explanation: '"甚至" nhấn mạnh mức độ cao nhất ("thậm chí cả uống nước cũng quên").',
      },
      {
        question: 'Cụm từ nào đúng khi nói "luật lệ trò chơi"?',
        options: ['游戏规律', '游戏规则', '游戏熬夜', '游戏情绪'],
        answerIndex: 1,
        explanation: 'Luật lệ do con người quy định là "规则"; nhịp sinh hoạt đều đặn là "规律".',
      },
      {
        question: 'Theo bài đọc, việc gì KHÔNG giúp phục hồi năng lượng?',
        options: [
          'Tập thể dục vừa phải mỗi ngày',
          'Dành thời gian cuối tuần thư giãn',
          'Thức khuya liên tục và bỏ bữa',
          'Chia sẻ muộn phiền với bạn bè',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc chỉ ra thức khuya và bỏ bữa làm giấc ngủ kém và dễ bực bội.',
      },
    ],
  },

  // ==================== BÀI 9 ====================
  {
    id: 'hsk4-u9',
    level: 4,
    unit: 9,
    title: 'Giáo dục gia đình & Nuôi dạy con',
    titleZh: '鼓励比批评更能激发动力',
    titlePinyin: 'Gǔlì bǐ pīpíng gèng néng jīfā dònglì',
    description:
      'Trao đổi về cách đồng hành cùng con cái, rèn tính tự lập qua A 比 B 更…, 让/使/令 và 不管……都…….',
    vocabulary: [
      {
        hanzi: '鼓励',
        pinyin: 'gǔlì',
        meaning: 'khích lệ, động viên',
        pos: 'Động từ / Danh từ',
        exampleZh: '父母的鼓励能给孩子带来很大勇气。',
        examplePinyin: 'Fùmǔ de gǔlì néng gěi háizi dàilái hěn dà yǒngqì.',
        exampleVi: 'Sự khích lệ của cha mẹ mang lại cho con cái rất nhiều dũng khí.',
      },
      {
        hanzi: '表扬',
        pinyin: 'biǎoyáng',
        meaning: 'khen ngợi, biểu dương',
        pos: 'Động từ / Danh từ',
        exampleZh: '老师在全班面前表扬了她的认真。',
        examplePinyin: 'Lǎoshī zài quánbān miànqián biǎoyáng le tā de rènzhēn.',
        exampleVi: 'Cô giáo đã khen ngợi sự chăm chỉ của em ấy trước cả lớp.',
      },
      {
        hanzi: '批评',
        pinyin: 'pīpíng',
        meaning: 'phê bình, chỉ trích',
        pos: 'Động từ / Danh từ',
        exampleZh: '总是批评孩子，会让他变得不敢尝试。',
        examplePinyin: 'Zǒngshì pīpíng háizi, huì ràng tā biànde bù gǎn chángshì.',
        exampleVi: 'Cứ luôn phê bình con sẽ khiến con trở nên không dám thử sức.',
      },
      {
        hanzi: '动力',
        pinyin: 'dònglì',
        meaning: 'động lực',
        pos: 'Danh từ',
        exampleZh: '兴趣是孩子学习最好的动力。',
        examplePinyin: 'Xìngqù shì háizi xuéxí zuì hǎo de dònglì.',
        exampleVi: 'Hứng thú là động lực học tập tốt nhất của trẻ.',
      },
      {
        hanzi: '严格',
        pinyin: 'yángé',
        meaning: 'nghiêm khắc, chặt chẽ',
        pos: 'Tính từ',
        exampleZh: '妈妈对我要求很严格，但也非常关心我。',
        examplePinyin: 'Māma duì wǒ yāoqiú hěn yángé, dàn yě fēicháng guānxīn wǒ.',
        exampleVi: 'Mẹ yêu cầu tôi rất nghiêm khắc nhưng cũng rất quan tâm đến tôi.',
      },
      {
        hanzi: '独立',
        pinyin: 'dúlì',
        meaning: 'độc lập, tự lập',
        pos: 'Tính từ / Động từ',
        exampleZh: '应该从小培养孩子独立解决问题的能力。',
        examplePinyin: 'Yīnggāi cóngxiǎo péiyǎng háizi dúlì jiějué wèntí de nénglì.',
        exampleVi: 'Nên bồi dưỡng cho trẻ năng lực tự giải quyết vấn đề từ nhỏ.',
      },
      {
        hanzi: '责任',
        pinyin: 'zérèn',
        meaning: 'trách nhiệm',
        pos: 'Danh từ',
        exampleZh: '让孩子做些家务，有助于培养责任感。',
        examplePinyin: 'Ràng háizi zuò xiē jiāwù, yǒuzhù yú péiyǎng zérèngǎn.',
        exampleVi: 'Để con làm một chút việc nhà giúp ích cho việc rèn tinh thần trách nhiệm.',
      },
      {
        hanzi: '榜样',
        pinyin: 'bǎngyàng',
        meaning: 'tấm gương',
        pos: 'Danh từ',
        exampleZh: '爸爸妈妈是孩子最直接的榜样。',
        examplePinyin: 'Bàba māma shì háizi zuì zhíjiē de bǎngyàng.',
        exampleVi: 'Bố mẹ là tấm gương trực tiếp nhất của con cái.',
      },
      {
        hanzi: '陪伴',
        pinyin: 'péibàn',
        meaning: 'ở bên, đồng hành',
        pos: 'Động từ',
        exampleZh: '比起昂贵的礼物，孩子更需要父母的陪伴。',
        examplePinyin: 'Bǐqǐ ángguì de lǐwù, háizi gèng xūyào fùmǔ de péibàn.',
        exampleVi: 'So với quà tặng đắt tiền, con cái cần sự đồng hành của bố mẹ hơn.',
      },
      {
        hanzi: '性格',
        pinyin: 'xìnggé',
        meaning: 'tính cách',
        pos: 'Danh từ',
        exampleZh: '家庭环境对孩子的性格影响很大。',
        examplePinyin: 'Jiātíng huánjìng duì háizi de xìnggé yǐngxiǎng hěn dà.',
        exampleVi: 'Môi trường gia đình ảnh hưởng rất lớn đến tính cách của trẻ.',
      },
      {
        hanzi: '教育',
        pinyin: 'jiàoyù',
        meaning: 'giáo dục',
        pos: 'Danh từ / Động từ',
        exampleZh: '好的教育是引导，而不是强迫。',
        examplePinyin: 'Hǎo de jiàoyù shì yǐndǎo, ér búshì qiǎngpò.',
        exampleVi: 'Giáo dục tốt là dẫn dắt, chứ không phải ép buộc.',
      },
      {
        hanzi: '犯错',
        pinyin: 'fàncuò',
        meaning: 'mắc lỗi',
        pos: 'Động từ',
        exampleZh: '每个人成长过程中都难免会犯错。',
        examplePinyin: 'Měi gè rén chéngzhǎng guòchéng zhōng dōu nánmiǎn huì fàncuò.',
        exampleVi: 'Mỗi người trong quá trình trưởng thành đều khó tránh khỏi mắc lỗi.',
      },
    ],
    grammar: [
      {
        pattern: 'A + 比 + B + 更 + Tính từ / Động từ tâm lý',
        title: 'So sánh nhấn mạnh mức độ "A 比 B 更……"',
        explanation:
          'Dùng khi cả A và B đều có một đặc điểm nhưng A nổi bật hơn. "更" đặt trước tính từ hoặc động từ chỉ tâm lý/khả năng (喜欢、需要、重要、能……).',
        examples: [
          {
            zh: '温暖的鼓励比严厉的批评更能激发孩子的动力。',
            pinyin: 'Wēnnuǎn de gǔlì bǐ yánlì de pīpíng gèng néng jīfā háizi de dònglì.',
            vi: 'Sự khích lệ ấm áp khơi dậy động lực của trẻ tốt hơn lời phê bình nghiêm khắc.',
          },
          {
            zh: '高质量的陪伴比买很多玩具更重要。',
            pinyin: 'Gāo zhìliàng de péibàn bǐ mǎi hěn duō wánjù gèng zhòngyào.',
            vi: 'Sự đồng hành chất lượng quan trọng hơn việc mua thật nhiều đồ chơi.',
          },
        ],
        commonMistake:
          'Trong câu so sánh "比", không dùng "很、非常" trước tính từ (sai: "比他很高", đúng: "比他更高").',
      },
      {
        pattern: 'Nguyên nhân + 让 / 使 / 令 + Tân ngữ + Cảm xúc / Trạng thái',
        title: 'Câu sai khiến cảm xúc "让 / 使 / 令"',
        explanation:
          'Ba động từ đều diễn tả điều gì khiến ai rơi vào trạng thái/cảm xúc nào. "让" khẩu ngữ tự nhiên nhất; "使" và "令" trang trọng hơn, hay dùng trong văn viết.',
        examples: [
          {
            zh: '父母的耐心让孩子变得越来越自信。',
            pinyin: 'Fùmǔ de nàixīn ràng háizi biànde yuèláiyuè zìxìn.',
            vi: 'Sự kiên nhẫn của cha mẹ khiến con trở nên ngày càng tự tin.',
          },
          {
            zh: '这次进步使她非常开心，也给了她新的动力。',
            pinyin: 'Zhè cì jìnbù shǐ tā fēicháng kāixīn, yě gěi le tā xīn de dònglì.',
            vi: 'Sự tiến bộ lần này khiến em ấy rất vui và cũng tiếp thêm động lực mới.',
          },
        ],
        commonMistake:
          'Với "让 / 使 / 令", không ghép thêm "被" vào cùng một vế (sai: "这件事使我被感动", đúng: "这件事使我很感动").',
      },
      {
        pattern: '不管 + Từ nghi vấn / A 还是 B，都 + Kết quả',
        title: 'Điều kiện mở rộng "不管……都……"',
        explanation:
          'Nghĩa tương đương "无论……都……" nhưng sắc thái đời thường và gần gũi trong văn nói hơn ("cho dù… cũng đều…").',
        examples: [
          {
            zh: '不管孩子考了多少分，父母都应该先肯定他的努力。',
            pinyin: 'Bùguǎn háizi kǎo le duōshǎo fēn, fùmǔ dōu yīnggāi xiān kěndìng tā de nǔlì.',
            vi: 'Cho dù con thi được bao nhiêu điểm, cha mẹ cũng nên ghi nhận sự cố gắng trước.',
          },
          {
            zh: '不管多忙，晚上都尽量陪孩子聊十分钟。',
            pinyin: 'Bùguǎn duō máng, wǎnshang dōu jǐnliàng péi háizi liáo shí fēnzhōng.',
            vi: 'Dù bận đến đâu, buổi tối cũng cố gắng dành mười phút trò chuyện cùng con.',
          },
        ],
        commonMistake:
          'Sau "不管" phải có yếu tố lựa chọn hoặc nghi vấn, không đặt mệnh đề xác định trơn.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hai vợ chồng trao đổi cách dạy con',
        speaker: '刘妈妈',
        zh: '儿子这次数学又没考好，我刚才忍不住批评了他几句。',
        pinyin: 'Érzi zhè cì shùxué yòu méi kǎo hǎo, wǒ gāngcái rěnbuzhù pīpíng le tā jǐ jù.',
        vi: 'Lần này môn toán con trai lại thi chưa tốt, nãy em không kìm được nên phê bình con mấy câu.',
      },
      {
        scene: 'Tình huống 1 · Hai vợ chồng trao đổi cách dạy con',
        speaker: '刘爸爸',
        zh: '他心里肯定也很难过。其实鼓励比批评更能激发孩子的动力。',
        pinyin: 'Tā xīnli kěndìng yě hěn nánguò. Qíshí gǔlì bǐ pīpíng gèng néng jīfā háizi de dònglì.',
        vi: 'Trong lòng con chắc cũng buồn lắm. Thật ra khích lệ khơi dậy động lực của con tốt hơn phê bình.',
      },
      {
        scene: 'Tình huống 1 · Hai vợ chồng trao đổi cách dạy con',
        speaker: '刘妈妈',
        zh: '我也知道，只是担心不对他严格一点，他会养成懒散的性格。',
        pinyin: 'Wǒ yě zhīdào, zhǐshì dānxīn bú duì tā yángé yìdiǎn, tā huì yǎngchéng lǎnsǎn de xìnggé.',
        vi: 'Em cũng biết, chỉ sợ không nghiêm khắc với con chút thì con lại sinh tính lười biếng.',
      },
      {
        scene: 'Tình huống 1 · Hai vợ chồng trao đổi cách dạy con',
        speaker: '刘爸爸',
        zh: '严格是应该的，但要允许孩子犯错，再引导他自己学会承担责任。',
        pinyin: 'Yángé shì yīnggāi de, dàn yào yǔnxǔ háizi fàncuò, zài yǐndǎo tā zìjǐ xuéhuì chéngdān zérèn.',
        vi: 'Nghiêm khắc là đúng, nhưng cần cho phép con mắc lỗi rồi hướng dẫn con tự học cách chịu trách nhiệm.',
      },
      {
        scene: 'Tình huống 2 · Làm gương cho con mỗi ngày',
        speaker: '刘妈妈',
        zh: '说得对，我们平时也要少看手机，多给他做个好榜样。',
        pinyin: 'Shuō de duì, wǒmen píngshí yě yào shǎo kàn shǒujī, duō gěi tā zuò gè hǎo bǎngyàng.',
        vi: 'Anh nói đúng, ngày thường tụi mình cũng nên bớt xem điện thoại để làm tấm gương tốt cho con.',
      },
      {
        scene: 'Tình huống 2 · Làm gương cho con mỗi ngày',
        speaker: '刘爸爸',
        zh: '嗯，不管工作多忙，每天晚上的陪伴都能让他感到安心。',
        pinyin: 'Ng, bùguǎn gōngzuò duō máng, měitiān wǎnshang de péibàn dōu néng ràng tā gǎndào ānxīn.',
        vi: 'Ừ, dù công việc bận thế nào thì sự đồng hành mỗi tối cũng khiến con cảm thấy yên tâm.',
      },
      {
        scene: 'Tình huống 2 · Làm gương cho con mỗi ngày',
        speaker: '刘妈妈',
        zh: '等下我去表扬他今天主动收拾书桌，陪他一起看错题吧。',
        pinyin: 'Děngxià wǒ qù biǎoyáng tā jīntiān zhǔdòng shōushi shūzhuō, péi tā yìqǐ kàn cuòtí ba.',
        vi: 'Lát nữa em qua khen con hôm nay chủ động dọn bàn học, rồi ngồi xem lại câu sai cùng con vậy.',
      },
    ],
    readingPassage: {
      title: '陪伴是最好的教育',
      zh: '谈到家庭教育，很多家长都希望孩子既聪明又独立，可是方式有时过于严格。其实，鼓励往往比批评更能激发孩子的动力。当孩子犯错时，先别急着责备，耐心地引导他们明白自己的责任。另外，父母的行为是最好的榜样。不管平时工作多忙，多抽时间陪伴孩子，关注他的性格变化，才能让他健康长大。',
      pinyin:
        'Tándào jiātíng jiàoyù, hěn duō jiāzhǎng dōu xīwàng háizi jì cōngming yòu dúlì, kěshì fāngshì yǒushí guòyú yángé. Qíshí, gǔlì wǎngwǎng bǐ pīpíng gèng néng jīfā háizi de dònglì. Dāng háizi fàncuò shí, xiān bié jízhe zébèi, nàixīn de yǐndǎo tāmen míngbai zìjǐ de zérèn. Lìngwài, fùmǔ de xíngwéi shì zuì hǎo de bǎngyàng. Bùguǎn píngshí gōngzuò duō máng, duō chōu shíjiān péibàn háizi, guānzhù tā de xìnggé biànhuà, cái néng ràng tā jiànkāng zhǎngdà.',
      vi: 'Nhắc đến giáo dục gia đình, nhiều phụ huynh đều mong con vừa thông minh vừa tự lập, nhưng đôi khi cách làm lại quá nghiêm khắc. Thật ra, sự khích lệ thường khơi dậy động lực của trẻ tốt hơn lời phê bình. Khi con mắc lỗi, đừng vội trách mắng mà hãy kiên nhẫn dẫn dắt để con hiểu trách nhiệm của mình. Ngoài ra, hành vi của cha mẹ là tấm gương tốt nhất. Dù công việc bận đến đâu, hãy tranh thủ dành thời gian đồng hành, quan tâm đến sự thay đổi tính cách của con để con lớn lên khỏe mạnh.',
    },
    wordComparisons: [
      {
        words: ['鼓励', '表扬'],
        pinyins: ['gǔlì', 'biǎoyáng'],
        difference:
          '"鼓励" là động viên hướng về phía trước (khi chưa làm, đang làm hoặc vừa thất bại). "表扬" là khen ngợi, ghi nhận một thành tích hoặc hành vi tốt đã làm xong.',
        examples: [
          {
            zh: '比赛失败后，教练鼓励大家不要气馁。',
            pinyin: 'Bǐsài shībài hòu, jiàoliàn gǔlì dàjiā búyào qìněi.',
            vi: 'Sau khi thua trận, huấn luyện viên động viên mọi người đừng nản lòng.',
          },
          {
            zh: '因为主动捡起垃圾，他受到了校长的表扬。',
            pinyin: 'Yīnwèi zhǔdòng jiǎnqǐ lājī, tā shòudào le xiàozhǎng de biǎoyáng.',
            vi: 'Vì chủ động nhặt rác, em ấy được hiệu trưởng khen ngợi.',
          },
        ],
      },
      {
        words: ['严格', '严厉'],
        pinyins: ['yángé', 'yánlì'],
        difference:
          '"严格" thiên về tính trung tính hoặc tích cực: yêu cầu chuẩn mực, kỷ luật chặt chẽ (yêu cầu chính xác, nghiêm túc). "严厉" nặng hơn, sắc thái gay gắt, thường đi với 批评, 责备, 惩罚.',
        examples: [
          {
            zh: '他对自己的工作要求非常严格。',
            pinyin: 'Tā duì zìjǐ de gōngzuò yāoqiú fēicháng yángé.',
            vi: 'Anh ấy yêu cầu rất nghiêm khắc đối với công việc của mình.',
          },
          {
            zh: '爸爸严厉地批评了他不诚实的行为。',
            pinyin: 'Bàba yánlì de pīpíng le tā bù chéngshí de xíngwéi.',
            vi: 'Bố phê bình nghiêm khắc hành vi thiếu trung thực của cậu ấy.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Sự thay đổi trong cách nuôi dạy con ở Trung Quốc hiện đại',
      titleZh: '言传身教',
      content:
        'Thành ngữ "言传身教" (truyền đạt bằng lời nói và dạy bằng chính hành động) là nguyên lý giáo dục gia đình truyền thống của Trung Quốc. Nếu trước đây nhiều phụ huynh nổi tiếng với phong cách khắt khe, thì ngày nay thế hệ cha mẹ trẻ chú trọng hơn đến việc lắng nghe cảm xúc của con, kết hợp kỷ luật với sự khích lệ và coi trọng sức khỏe tinh thần của trẻ.',
      tips: [
        'Khi khen ngợi con (表扬), hãy khen sự nỗ lực cụ thể thay vì chỉ nói chung chung "con giỏi quá".',
        'Khi trẻ mắc lỗi, giữ nguyên tắc: nói về hành vi sai, không hạ thấp giá trị của con người trẻ.',
        'Cho con tự làm việc vừa sức (dọn phòng, gấp quần áo) là cách rèn tính độc lập rất hiệu quả.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp: 朋友有点害怕上台演讲，大家都在___她。',
        options: ['表扬', '鼓励', '批评', '严厉'],
        answerIndex: 1,
        explanation: 'Động viên người đang lo lắng hướng tới việc sắp làm dùng "鼓励".',
      },
      {
        question: 'Câu nào dùng đúng cấu trúc so sánh "比……更……"?',
        options: [
          '今天比昨天很冷。',
          '鼓励比批评更有效。',
          '他跑得比我非常快。',
          '哥哥比弟弟更一点高。',
        ],
        answerIndex: 1,
        explanation: 'Trong câu "比" không dùng "很 / 非常"; dùng "更 + Tính từ".',
      },
      {
        question: 'Hoàn thành câu: ___成绩好不好，我们都要看到他的努力。',
        options: ['因此', '不管', '以免', '否则'],
        answerIndex: 1,
        explanation: '"不管……都……" đi với cấu trúc lựa chọn "好不好".',
      },
      {
        question: 'Từ "严厉" kết hợp tự nhiên nhất với từ nào sau đây?',
        options: ['批评', '榜样', '营养', '攻略'],
        answerIndex: 0,
        explanation: '"严厉批评" = phê bình gay gắt, nghiêm khắc.',
      },
      {
        question: 'Theo bài đọc, nên làm gì khi con mắc lỗi?',
        options: [
          'Trách mắng ngay lập tức trước mặt mọi người',
          'Không quan tâm để con tự làm gì thì làm',
          'Kiên nhẫn hướng dẫn con hiểu rõ trách nhiệm của mình',
          'Ngừng trò chuyện với con nhiều ngày',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc khuyên: "先别急着责备，耐心地引导他们明白自己的责任。"',
      },
    ],
  },

  // ==================== BÀI 10 ====================
  {
    id: 'hsk4-u10',
    level: 4,
    unit: 10,
    title: 'Khoa học đời sống & Tiện ích hiện đại',
    titleZh: '科技让日常生活越来越便利',
    titlePinyin: 'Kējì ràng rìcháng shēnghuó yuèláiyuè biànlì',
    description:
      'Đánh giá hai mặt của công nghệ, bảo mật thông tin và tiết kiệm năng lượng với 一方面……另一方面……, 从……角度来看 và 除了……以外.',
    vocabulary: [
      {
        hanzi: '科技',
        pinyin: 'kējì',
        meaning: 'khoa học công nghệ',
        pos: 'Danh từ',
        exampleZh: '现代科技改变了很多人的生活方式。',
        examplePinyin: 'Xiàndài kējì gǎibiàn le hěn duō rén de shēnghuó fāngshì.',
        exampleVi: 'Khoa học công nghệ hiện đại đã thay đổi lối sống của nhiều người.',
      },
      {
        hanzi: '便利',
        pinyin: 'biànlì',
        meaning: 'tiện lợi, thuận tiện',
        pos: 'Tính từ / Danh từ',
        exampleZh: '移动支付让出门购物变得非常便利。',
        examplePinyin: 'Yídòng zhīfù ràng chūmén gòuwù biànde fēicháng biànlì.',
        exampleVi: 'Thanh toán di động khiến việc ra ngoài mua sắm trở nên rất tiện lợi.',
      },
      {
        hanzi: '发展',
        pinyin: 'fāzhǎn',
        meaning: 'phát triển',
        pos: 'Động từ / Danh từ',
        exampleZh: '人工智能技术发展得非常迅速。',
        examplePinyin: 'Réngōng zhìnéng jìshù fāzhǎn de fēicháng xùnsù.',
        exampleVi: 'Công nghệ trí tuệ nhân tạo phát triển vô cùng nhanh chóng.',
      },
      {
        hanzi: '应用',
        pinyin: 'yìngyòng',
        meaning: 'ứng dụng, áp dụng',
        pos: 'Động từ / Danh từ',
        exampleZh: '这款手机应用可以帮我查生词。',
        examplePinyin: 'Zhè kuǎn shǒujī yìngyòng kěyǐ bāng wǒ chá shēngcí.',
        exampleVi: 'Ứng dụng điện thoại này có thể giúp tôi tra từ mới.',
      },
      {
        hanzi: '环保',
        pinyin: 'huánbǎo',
        meaning: 'bảo vệ môi trường, thân thiện môi trường',
        pos: 'Tính từ / Danh từ',
        exampleZh: '越来越多人开始选择更加环保的产品。',
        examplePinyin: 'Yuèláiyuè duō rén kāishǐ xuǎnzé gèngjiā huánbǎo de chǎnpǐn.',
        exampleVi: 'Ngày càng nhiều người bắt đầu chọn các sản phẩm thân thiện với môi trường hơn.',
      },
      {
        hanzi: '节约',
        pinyin: 'jiéyuē',
        meaning: 'tiết kiệm (tài nguyên, năng lượng)',
        pos: 'Động từ',
        exampleZh: '随手关灯能帮我们节约不少电。',
        examplePinyin: 'Suíshǒu guāndēng néng bāng wǒmen jiéyuē bùshǎo diàn.',
        exampleVi: 'Tiện tay tắt đèn có thể giúp chúng ta tiết kiệm không ít điện.',
      },
      {
        hanzi: '数据',
        pinyin: 'shùjù',
        meaning: 'dữ liệu',
        pos: 'Danh từ',
        exampleZh: '重要数据最好定期做好备份。',
        examplePinyin: 'Zhòngyào shùjù zuìhǎo dìngqī zuò hǎo bèifèn.',
        exampleVi: 'Dữ liệu quan trọng tốt nhất nên sao lưu định kỳ.',
      },
      {
        hanzi: '密码',
        pinyin: 'mìmǎ',
        meaning: 'mật khẩu',
        pos: 'Danh từ',
        exampleZh: '不要把生日设成银行卡密码。',
        examplePinyin: 'Búyào bǎ shēngrì shèchéng yínhángkǎ mìmǎ.',
        exampleVi: 'Đừng đặt ngày sinh làm mật khẩu thẻ ngân hàng.',
      },
      {
        hanzi: '危险',
        pinyin: 'wēixiǎn',
        meaning: 'nguy hiểm',
        pos: 'Tính từ / Danh từ',
        exampleZh: '随便点开陌生链接是很危险的行为。',
        examplePinyin: 'Suíbiàn diǎnkāi mòshēng liànjiē shì hěn wēixiǎn de xíngwéi.',
        exampleVi: 'Tùy tiện bấm vào đường dẫn lạ là hành vi rất nguy hiểm.',
      },
      {
        hanzi: '隐私',
        pinyin: 'yǐnsī',
        meaning: 'quyền riêng tư',
        pos: 'Danh từ',
        exampleZh: '上网时要特别注意保护个人隐私。',
        examplePinyin: 'Shàngwǎng shí yào tèbié zhùyì bǎohù gèrén yǐnsī.',
        exampleVi: 'Khi lên mạng phải đặc biệt chú ý bảo vệ quyền riêng tư cá nhân.',
      },
      {
        hanzi: '功能',
        pinyin: 'gōngnéng',
        meaning: 'chức năng, tính năng',
        pos: 'Danh từ',
        exampleZh: '新版本增加了自动翻译功能。',
        examplePinyin: 'Xīn bǎnběn zēngjiā le zìdòng fānyì gōngnéng.',
        exampleVi: 'Phiên bản mới đã thêm tính năng dịch tự động.',
      },
      {
        hanzi: '时代',
        pinyin: 'shídài',
        meaning: 'thời đại',
        pos: 'Danh từ',
        exampleZh: '在这个信息时代，学会辨别真假很重要。',
        examplePinyin: 'Zài zhège xìnxī shídài, xuéhuì biànbié zhēnjiǎ hěn zhòngyào.',
        exampleVi: 'Trong thời đại thông tin này, học cách phân biệt thật giả là rất quan trọng.',
      },
    ],
    grammar: [
      {
        pattern: '一方面……，另一方面……',
        title: 'Phân tích hai mặt "一方面……，另一方面……"',
        explanation:
          'Rất hữu ích trong bài nói và viết HSK 4 để trình bày hai khía cạnh (có thể bổ sung hoặc đối lập nhau) của cùng một vấn đề.',
        examples: [
          {
            zh: '科技发展一方面带来了便利，另一方面也带来了隐私问题。',
            pinyin: 'Kējì fāzhǎn yì fāngmiàn dàilái le biànlì, lìng yì fāngmiàn yě dàilái le yǐnsī wèntí.',
            vi: 'Sự phát triển công nghệ một mặt mang lại tiện lợi, mặt khác cũng gây ra vấn đề riêng tư.',
          },
          {
            zh: '手机一方面能帮我们查资料，另一方面也容易让人分心。',
            pinyin: 'Shǒujī yì fāngmiàn néng bāng wǒmen chá zīliào, lìng yì fāngmiàn yě róngyì ràng rén fēnxīn.',
            vi: 'Điện thoại một mặt giúp chúng ta tra tài liệu, mặt khác cũng dễ khiến người ta mất tập trung.',
          },
        ],
        commonMistake:
          'Nhớ dùng đủ cặp "一方面……，另一方面……", tránh bỏ chữ "另" hoặc dùng lặp hai lần "一方面" khi nói hai mặt khác nhau.',
      },
      {
        pattern: '从 + Đối tượng / 角度 + 来看，……',
        title: 'Nêu góc độ phân tích "从……角度来看"',
        explanation:
          'Mở đầu câu nhận định khách quan theo một tiêu chí cụ thể như 环保 (môi trường), 安全 (an toàn), 长远 (lâu dài).',
        examples: [
          {
            zh: '从环保角度来看，少用塑料袋很有必要。',
            pinyin: 'Cóng huánbǎo jiǎodù lái kàn, shǎo yòng sùliàodài hěn yǒu bìyào.',
            vi: 'Nhìn từ góc độ bảo vệ môi trường, hạn chế dùng túi ni lông rất cần thiết.',
          },
          {
            zh: '从安全角度来看，定期修改密码是个好习惯。',
            pinyin: 'Cóng ānquán jiǎodù lái kàn, dìngqī xiūgǎi mìmǎ shì gè hǎo xíguàn.',
            vi: 'Nhìn từ góc độ an toàn, định kỳ đổi mật khẩu là một thói quen tốt.',
          },
        ],
        commonMistake:
          'Không đặt cả một câu dài giữa "从" và "来看" — chỉ đặt danh từ chỉ tiêu chí/góc độ (环保、长远、个人……).',
      },
      {
        pattern: '除了 + A + （以外），还 / 也 + B',
        title: 'Bổ sung thông tin "除了……以外，还……"',
        explanation:
          'Có nghĩa "ngoài A ra thì còn có B" (cộng thêm cả A và B). Khi vế sau dùng "都……" thì mang nghĩa loại trừ A.',
        examples: [
          {
            zh: '这款应用除了能翻译文字以外，还支持语音功能。',
            pinyin: 'Zhè kuǎn yìngyòng chúle néng fānyì wénzì yǐwài, hái zhīchí yǔyīn gōngnéng.',
            vi: 'Ứng dụng này ngoài khả năng dịch văn bản ra còn hỗ trợ chức năng giọng nói.',
          },
          {
            zh: '除了节约用水以外，我们也要注意节约用电。',
            pinyin: 'Chúle jiéyuē yòngshuǐ yǐwài, wǒmen yě yào zhùyì jiéyuē yòngdiàn.',
            vi: 'Ngoài tiết kiệm nước ra, chúng ta cũng cần chú ý tiết kiệm điện.',
          },
        ],
        commonMistake:
          'Phân biệt rõ: đi với "还/也" là bao gồm thêm; đi với "都" là ngoại trừ A ra.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Thảo luận tiện ích mới trong nhà',
        speaker: '陈浩',
        zh: '你家新换的智能家电用起来怎么样？',
        pinyin: 'Nǐ jiā xīn huàn de zhìnéng jiādiàn yòng qǐlái zěnmeyàng?',
        vi: 'Thiết bị gia dụng thông minh mới đổi ở nhà cậu dùng thế nào?',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tiện ích mới trong nhà',
        speaker: '黄颖',
        zh: '特别便利！除了功能丰富以外，还能用手机应用远程控制。',
        pinyin: 'Tèbié biànlì! Chúle gōngnéng fēngfù yǐwài, hái néng yòng shǒujī yìngyòng yuǎnchéng kòngzhì.',
        vi: 'Tiện lợi lắm! Ngoài tính năng phong phú ra còn điều khiển từ xa bằng ứng dụng điện thoại được.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tiện ích mới trong nhà',
        speaker: '陈浩',
        zh: '听起来真不错，从环保角度来看，应该也比较节约用电吧？',
        pinyin: 'Tīng qǐlái zhēn búcuò, cóng huánbǎo jiǎodù lái kàn, yīnggāi yě bǐjiào jiéyuē yòngdiàn ba?',
        vi: 'Nghe hay thật đấy, nhìn từ góc độ bảo vệ môi trường thì chắc cũng khá tiết kiệm điện nhỉ?',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tiện ích mới trong nhà',
        speaker: '黄颖',
        zh: '是的，没人时它会自动关闭，比旧机器省电多了。',
        pinyin: 'Shì de, méi rén shí tā huì zìdòng guānbì, bǐ jiù jīqì shěngdiàn duō le.',
        vi: 'Đúng vậy, lúc không có người nó sẽ tự tắt, tiết kiệm điện hơn máy cũ nhiều.',
      },
      {
        scene: 'Tình huống 2 · Lo ngại về bảo mật và riêng tư',
        speaker: '陈浩',
        zh: '不过我有点担心，所有数据都连上网，会不会有隐私危险？',
        pinyin: 'Búguò wǒ yǒudiǎn dānxīn, suǒyǒu shùjù dōu liánshàng wǎng, huì bú huì yǒu yǐnsī wēixiǎn?',
        vi: 'Chỉ có điều mình hơi lo, toàn bộ dữ liệu đều kết nối mạng thì liệu có nguy cơ về quyền riêng tư không?',
      },
      {
        scene: 'Tình huống 2 · Lo ngại về bảo mật và riêng tư',
        speaker: '黄颖',
        zh: '确实，科技一方面带来便利，另一方面也需要我们注意安全。',
        pinyin: 'Quèshí, kējì yì fāngmiàn dàilái biànlì, lìng yì fāngmiàn yě xūyào wǒmen zhùyì ānquán.',
        vi: 'Đúng thế, công nghệ một mặt mang lại tiện lợi, mặt khác cũng đòi hỏi chúng ta chú ý an toàn.',
      },
      {
        scene: 'Tình huống 2 · Lo ngại về bảo mật và riêng tư',
        speaker: '陈浩',
        zh: '那我回去先把所有账号的密码都改复杂一点，适应这个新时代。',
        pinyin: 'Nà wǒ huíqù xiān bǎ suǒyǒu zhànghào de mìmǎ dōu gǎi fùzá yìdiǎn, shìyìng zhège xīn shídài.',
        vi: 'Vậy lát về mình đổi mật khẩu tất cả tài khoản phức tạp hơn một chút để thích nghi với thời đại mới này.',
      },
    ],
    readingPassage: {
      title: '智慧生活与信息安全',
      zh: '随着科技发展，我们的日常生活越来越便利。如今出门，一部手机就能解决付款、坐车和查资料等需求。很多家电不仅功能丰富，而且更环保，能帮家庭节约能源。不过，科技一方面带来便利，另一方面也有危险。除了定期修改密码以外，我们还要谨慎分享个人数据。从长远角度来看，在这个时代，保护隐私同样重要。',
      pinyin:
        'Suízhe kējì fāzhǎn, wǒmen de rìcháng shēnghuó yuèláiyuè biànlì. Rújīn chūmén, yí bù shǒujī jiù néng jiějué fùkuǎn, zuòchē hé chá zīliào děng xūqiú. Hěn duō jiādiàn bùjǐn gōngnéng fēngfù, érqiě gèng huánbǎo, néng bāng jiātíng jiéyuē néngyuán. Búguò, kējì yì fāngmiàn dàilái biànlì, lìng yì fāngmiàn yě yǒu wēixiǎn. Chúle dìngqī xiūgǎi mìmǎ yǐwài, wǒmen hái yào jǐnshèn fēnxiǎng gèrén shùjù. Cóng chángyuǎn jiǎodù lái kàn, zài zhège shídài, bǎohù yǐnsī tóngyàng zhòngyào.',
      vi: 'Cùng với sự phát triển của khoa học công nghệ, đời sống hằng ngày của chúng ta ngày càng tiện lợi. Ngày nay ra ngoài, một chiếc điện thoại có thể giải quyết mọi nhu cầu như thanh toán, đi xe và tra cứu tài liệu. Nhiều thiết bị gia dụng không chỉ tính năng phong phú mà còn thân thiện môi trường hơn, giúp gia đình tiết kiệm năng lượng. Tuy nhiên, công nghệ một mặt mang lại tiện lợi, mặt khác cũng có nguy hiểm. Ngoài việc định kỳ đổi mật khẩu ra, chúng ta còn phải thận trọng khi chia sẻ dữ liệu cá nhân. Nhìn từ góc độ lâu dài, trong thời đại này, bảo vệ quyền riêng tư cũng quan trọng không kém.',
    },
    wordComparisons: [
      {
        words: ['便利', '方便'],
        pinyins: ['biànlì', 'fāngbiàn'],
        difference:
          '"方便" cực kỳ thông dụng trong văn nói hằng ngày, có thể dùng cho người (你方不方便？), địa điểm, việc làm. "便利" trang trọng hơn, thường dùng cho điều kiện giao thông, dịch vụ, công nghệ, xã hội (交通便利、生活便利).',
        examples: [
          {
            zh: '你现在方便接电话吗？',
            pinyin: 'Nǐ xiànzài fāngbiàn jiē diànhuà ma?',
            vi: 'Bây giờ bạn có tiện nghe điện thoại không?',
          },
          {
            zh: '高铁的开通使两个城市之间的往来更加便利。',
            pinyin: 'Gāotiě de kāitōng shǐ liǎng gè chéngshì zhījiān de wǎnglái gèngjiā biànlì.',
            vi: 'Tuyến tàu cao tốc đi vào hoạt động khiến việc đi lại giữa hai thành phố thuận tiện hơn.',
          },
        ],
      },
      {
        words: ['节约', '节省'],
        pinyins: ['jiéyuē', 'jiéshěng'],
        difference:
          '"节约" hay dùng cho tài nguyên chung, thiên nhiên hoặc chi tiêu lớn (水、电、粮食、能源). "节省" dùng rộng cho cả thời gian, sức lực, tiền bạc cá nhân (节省时间、节省力气).',
        examples: [
          {
            zh: '请大家节约用水，用完及时关水龙头。',
            pinyin: 'Qǐng dàjiā jiéyuē yòngshuǐ, yòngwán jíshí guān shuǐlóngtóu.',
            vi: 'Xin mọi người tiết kiệm nước, dùng xong nhớ khóa vòi kịp thời.',
          },
          {
            zh: '线上开会可以节省很多交通时间。',
            pinyin: 'Xiànshàng kāihuì kěyǐ jiéshěng hěn duō jiāotōng shíjiān.',
            vi: 'Họp trực tuyến có thể tiết kiệm rất nhiều thời gian đi lại.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Đời sống "một chiếc điện thoại đi khắp nơi" ở Trung Quốc',
      titleZh: '扫码生活与环保意识',
      content:
        'Ở các đô thị Trung Quốc, mã QR xuất hiện khắp nơi — từ mua rau ở chợ, gọi món ở quán ăn, quét thuê xe đạp công cộng cho đến đặt lịch khám bệnh. Song song đó, ý thức bảo vệ môi trường cũng tăng mạnh với việc phân loại rác (垃圾分类) và khuyến khích mang túi vải hoặc bình nước cá nhân.',
      tips: [
        'Không dùng chung một mật khẩu cho tất cả các ứng dụng ngân hàng, mạng xã hội và email.',
        'Đọc nhanh quyền truy cập trước khi cài đặt ứng dụng mới để tránh rò rỉ dữ liệu cá nhân.',
        'Hạn chế dùng đồ nhựa dùng một lần và nhớ tắt các thiết bị điện khi không sử dụng.',
      ],
    },
    quiz: [
      {
        question: 'Chọn cụm từ tự nhiên nhất: 你现在___帮我拿一下快递吗？',
        options: ['便利', '方便', '环保', '危险'],
        answerIndex: 1,
        explanation: 'Hỏi người khác có tiện làm gì không trong giao tiếp hằng ngày dùng "方便".',
      },
      {
        question: 'Hoàn thành câu: 手机___带来很多便利，___也容易让人分心。',
        options: ['一方面……另一方面……', '虽然……否则……', '只有……才……', '以免……因此……'],
        answerIndex: 0,
        explanation: 'Phân tích hai mặt tích cực và tiêu cực dùng "一方面……，另一方面……".',
      },
      {
        question: 'Cụm từ nào đúng khi nói "nhìn từ góc độ bảo vệ môi trường"?',
        options: [
          '从环保角度来看',
          '从环保角度看出来',
          '为了环保角度来看',
          '随着环保角度来看',
        ],
        answerIndex: 0,
        explanation: 'Cấu trúc cố định là "从 + Tiêu chí/角度 + 来看".',
      },
      {
        question: 'Trong câu "除了小王以外，大家都到了", nghĩa tiếng Việt là gì?',
        options: [
          'Ngoài Tiểu Vương ra còn có mọi người đều đến.',
          'Trừ Tiểu Vương ra thì mọi người đều đến rồi.',
          'Chỉ có mình Tiểu Vương đến thôi.',
          'Cả Tiểu Vương và mọi người đều chưa đến.',
        ],
        answerIndex: 1,
        explanation: '"除了……以外" đi cùng "都" mang nghĩa loại trừ (trừ A ra thì tất cả đều…).',
      },
      {
        question: 'Theo bài đọc, ngoài đổi mật khẩu định kỳ, chúng ta cần làm gì để bảo mật?',
        options: [
          'Chia sẻ toàn bộ dữ liệu cá nhân lên mạng',
          'Thận trọng khi chia sẻ dữ liệu cá nhân và bảo vệ quyền riêng tư',
          'Ngừng sử dụng toàn bộ thiết bị điện tử',
          'Ghi mật khẩu lên ảnh đại diện',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc nhắc nhở: thận trọng khi chia sẻ dữ liệu cá nhân và học cách bảo vệ quyền riêng tư.',
      },
    ],
  },
];
