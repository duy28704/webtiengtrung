import type { Lesson, LessonChapterMeta } from '../../src/types';

/**
 * Metadata for all 4 chapters (20 units) of HSK 4.
 */
export const HSK4_CHAPTERS: LessonChapterMeta[] = [
  {
    chapter: 1,
    title: 'Sự nghiệp & Giao tiếp hiệu quả',
    subtitle: 'Quản lý thời gian, phỏng vấn, quan hệ đồng nghiệp và kỹ năng trao đổi trong công việc',
  },
  {
    chapter: 2,
    title: 'Tri thức, Tâm lý & Gia đình',
    subtitle: 'Phương pháp học tập, trải nghiệm văn hóa, chăm sóc cảm xúc và giáo dục gia đình',
  },
  {
    chapter: 3,
    title: 'Xã hội hiện đại & Văn hóa',
    subtitle: 'Tâm lý tiêu dùng, nghệ thuật từ chối, giao thông đô thị, bảo vệ thiên nhiên và lễ nghi',
  },
  {
    chapter: 4,
    title: 'Tư duy, Sáng tạo & Trách nhiệm',
    subtitle: 'Làm việc nhóm, vượt qua thất bại, du học, kiểm chứng thông tin và cân bằng cuộc sống',
  },
];

/**
 * 10 brand-new HSK 4 lessons (u11–u20) aligned with the HSK 3.0 standard.
 * Strictly Simplified Chinese + tone-marked Pinyin + Vietnamese meanings only.
 */
export const HSK4_PART2_LESSONS: Lesson[] = [
  // ==================== BÀI 11 ====================
  {
    id: 'hsk4-u11',
    level: 4,
    unit: 11,
    chapter: 3,
    chapterTitle: 'Xã hội hiện đại & Văn hóa',
    title: 'Quảng cáo & Tâm lý người tiêu dùng',
    titleZh: '别被夸张的广告影响了判断',
    titlePinyin: 'Bié bèi kuāzhāng de guǎnggào yǐngxiǎng le pànduàn',
    description:
      'Nhận diện cách quảng cáo tác động đến quyết định mua sắm, giữ tâm lý tỉnh táo với các cấu trúc 被……影响, 与其……不如…… và 即使……也…….',
    vocabulary: [
      {
        hanzi: '夸张',
        pinyin: 'kuāzhāng',
        meaning: 'phóng đại, nói quá',
        pos: 'Tính từ / Động từ',
        collocations: [
          { zh: '夸张的广告', pinyin: 'kuāzhāng de guǎnggào', vi: 'quảng cáo phóng đại' },
          { zh: '说话夸张', pinyin: 'shuōhuà kuāzhāng', vi: 'nói năng phóng đại' },
        ],
        exampleZh: '这则广告的宣传语太夸张了，实际效果没那么好。',
        examplePinyin: 'Zhè zé guǎnggào de xuānchuányǔ tài kuāzhāng le, shíjì xiàoguǒ méi nàme hǎo.',
        exampleVi: 'Câu khẩu hiệu của mẩu quảng cáo này quá phóng đại, hiệu quả thực tế không tốt như vậy.',
      },
      {
        hanzi: '判断',
        pinyin: 'pànduàn',
        meaning: 'phán đoán, đánh giá',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '影响判断', pinyin: 'yǐngxiǎng pànduàn', vi: 'ảnh hưởng đến phán đoán' },
          { zh: '做出判断', pinyin: 'zuòchū pànduàn', vi: 'đưa ra phán đoán' },
        ],
        exampleZh: '买东西之前，我们要根据自己的需要做出判断。',
        examplePinyin: 'Mǎi dōngxi zhīqián, wǒmen yào gēnjù zìjǐ de xūyào zuòchū pànduàn.',
        exampleVi: 'Trước khi mua đồ, chúng ta cần dựa vào nhu cầu của bản thân để đưa ra đánh giá.',
      },
      {
        hanzi: '消费者',
        pinyin: 'xiāofèizhě',
        meaning: 'người tiêu dùng',
        pos: 'Danh từ',
        collocations: [
          { zh: '保护消费者', pinyin: 'bǎohù xiāofèizhě', vi: 'bảo vệ người tiêu dùng' },
          { zh: '消费者心理', pinyin: 'xiāofèizhě xīnlǐ', vi: 'tâm lý người tiêu dùng' },
        ],
        exampleZh: '现在越来越多的消费者喜欢先看真实评价再下单。',
        examplePinyin: 'Xiànzài yuèláiyuè duō de xiāofèizhě xǐhuan xiān kàn zhēnshí píngjià zài xiàdān.',
        exampleVi: 'Hiện nay ngày càng nhiều người tiêu dùng thích xem đánh giá thực tế trước rồi mới đặt hàng.',
      },
      {
        hanzi: '吸引',
        pinyin: 'xīyǐn',
        meaning: 'thu hút, hấp dẫn',
        pos: 'Động từ',
        collocations: [
          { zh: '吸引顾客', pinyin: 'xīyǐn gùkè', vi: 'thu hút khách hàng' },
          { zh: '吸引注意力', pinyin: 'xīyǐn zhùyìlì', vi: 'thu hút sự chú ý' },
        ],
        exampleZh: '精美的包装很容易吸引年轻人去购买。',
        examplePinyin: 'Jīngměi de bāozhuāng hěn róngyì xīyǐn niánqīngrén qù gòumǎi.',
        exampleVi: 'Bao bì tinh tế rất dễ thu hút người trẻ đi mua.',
      },
      {
        hanzi: '冲动',
        pinyin: 'chōngdòng',
        meaning: 'bốc đồng, nóng vội',
        pos: 'Tính từ / Danh từ',
        collocations: [
          { zh: '冲动消费', pinyin: 'chōngdòng xiāofèi', vi: 'mua sắm bốc đồng' },
          { zh: '一时冲动', pinyin: 'yìshí chōngdòng', vi: 'bốc đồng nhất thời' },
        ],
        exampleZh: '看到限时优惠时，千万别因为一时冲动买下不需要的东西。',
        examplePinyin: 'Kàndào xiànshí yōuhuì shí, qiānwàn bié yīnwèi yìshí chōngdòng mǎixià bù xūyào de dōngxi.',
        exampleVi: 'Khi thấy ưu đãi có thời hạn, nhất định đừng vì bốc đồng nhất thời mà mua thứ không cần thiết.',
      },
      {
        hanzi: '理性',
        pinyin: 'lǐxìng',
        meaning: 'lý trí, tỉnh táo',
        pos: 'Tính từ / Danh từ',
        collocations: [
          { zh: '理性消费', pinyin: 'lǐxìng xiāofèi', vi: 'tiêu dùng lý trí' },
          { zh: '保持理性', pinyin: 'bǎochí lǐxìng', vi: 'giữ sự tỉnh táo' },
        ],
        exampleZh: '面对各种促销活动，保持理性才不容易花冤枉钱。',
        examplePinyin: 'Miànduì gèzhǒng cùxiāo huódòng, bǎochí lǐxìng cái bù róngyì huā yuānwangqián.',
        exampleVi: 'Trước đủ loại chương trình khuyến mãi, giữ sự tỉnh táo mới không dễ tiêu tiền oan.',
      },
      {
        hanzi: '促销',
        pinyin: 'cùxiāo',
        meaning: 'khuyến mãi, xúc tiến bán hàng',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '促销活动', pinyin: 'cùxiāo huódòng', vi: 'hoạt động khuyến mãi' },
          { zh: '节日促销', pinyin: 'jiérì cùxiāo', vi: 'khuyến mãi dịp lễ' },
        ],
        exampleZh: '这家超市每个周末都会推出不同的促销活动。',
        examplePinyin: 'Zhè jiā chāoshì měi gè zhōumò dōu huì tuīchū bùtóng de cùxiāo huódòng.',
        exampleVi: 'Siêu thị này mỗi cuối tuần đều tung ra các chương trình khuyến mãi khác nhau.',
      },
      {
        hanzi: '真实',
        pinyin: 'zhēnshí',
        meaning: 'chân thực, có thật',
        pos: 'Tính từ',
        collocations: [
          { zh: '真实情况', pinyin: 'zhēnshí qíngkuàng', vi: 'tình hình thực tế' },
          { zh: '真实评价', pinyin: 'zhēnshí píngjià', vi: 'đánh giá thật' },
        ],
        exampleZh: '很多商品的照片很好看，但真实的样子差距很大。',
        examplePinyin: 'Hěn duō shāngpǐn de zhàopiàn hěn hǎokàn, dàn zhēnshí de yàngzi chājù hěn dà.',
        exampleVi: 'Ảnh của nhiều món hàng rất đẹp, nhưng ngoài đời thật khác biệt rất lớn.',
      },
      {
        hanzi: '效果',
        pinyin: 'xiàoguǒ',
        meaning: 'hiệu quả, tác dụng',
        pos: 'Danh từ',
        collocations: [
          { zh: '实际效果', pinyin: 'shíjì xiàoguǒ', vi: 'hiệu quả thực tế' },
          { zh: '宣传效果', pinyin: 'xuānchuán xiàoguǒ', vi: 'hiệu quả tuyên truyền' },
        ],
        exampleZh: '这款洗发水用了一个月，效果确实不错。',
        examplePinyin: 'Zhè kuǎn xǐfàshuǐ yòng le yí gè yuè, xiàoguǒ quèshí búcuò.',
        exampleVi: 'Loại dầu gội này dùng một tháng rồi, hiệu quả quả thực khá tốt.',
      },
      {
        hanzi: '需求',
        pinyin: 'xūqiú',
        meaning: 'nhu cầu',
        pos: 'Danh từ',
        collocations: [
          { zh: '实际需求', pinyin: 'shíjì xūqiú', vi: 'nhu cầu thực tế' },
          { zh: '满足需求', pinyin: 'mǎnzú xūqiú', vi: 'đáp ứng nhu cầu' },
        ],
        exampleZh: '购物前先列好清单，就能清楚自己的真正需求。',
        examplePinyin: 'Gòuwù qián xiān lièhǎo qīngdān, jiù néng qīngchu zìjǐ de zhēnzhèng xūqiú.',
        exampleVi: 'Trước khi mua sắm hãy lập danh sách trước thì sẽ rõ nhu cầu thật sự của mình.',
      },
      {
        hanzi: '评价',
        pinyin: 'píngjià',
        meaning: 'đánh giá, nhận xét',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '用户评价', pinyin: 'yònghù píngjià', vi: 'đánh giá của người dùng' },
          { zh: '高度评价', pinyin: 'gāodù píngjià', vi: 'đánh giá cao' },
        ],
        exampleZh: '网购时除了看好评，还要认真看看差评里的内容。',
        examplePinyin: 'Wǎnggòu shí chúle kàn hǎopíng, hái yào rènzhēn kànkan chàpíng lǐ de nèiróng.',
        exampleVi: 'Khi mua hàng qua mạng, ngoài xem đánh giá tốt còn phải đọc kỹ nội dung trong đánh giá kém.',
      },
      {
        hanzi: '盲目',
        pinyin: 'mángmù',
        meaning: 'mù quáng, thiếu suy xét',
        pos: 'Tính từ / Phó từ',
        collocations: [
          { zh: '盲目跟风', pinyin: 'mángmù gēnfēng', vi: 'chạy theo phong trào một cách mù quáng' },
          { zh: '盲目购买', pinyin: 'mángmù gòumǎi', vi: 'mua sắm mù quáng' },
        ],
        exampleZh: '别人买什么我们就跟着买，这种盲目的消费方式不可取。',
        examplePinyin: 'Biérén mǎi shénme wǒmen jiù gēnzhe mǎi, zhè zhǒng mángmù de xiāofèi fāngshì bù kěqǔ.',
        exampleVi: 'Người khác mua gì mình mua theo nấy, kiểu tiêu dùng mù quáng này không nên làm.',
      },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ + 被 + Tác nhân + Động từ (+ 补语)',
        title: 'Câu bị động với "被"',
        explanation:
          'Dùng để nhấn mạnh chủ ngữ chịu tác động (thường mang sắc thái không mong muốn, ví dụ bị ảnh hưởng, bị lừa). Động từ phía sau thường phải có thành phần bổ sung như 了, bổ ngữ kết quả hoặc tân ngữ.',
        examples: [
          {
            zh: '他很容易被夸张的广告影响了判断。',
            pinyin: 'Tā hěn róngyì bèi kuāzhāng de guǎnggào yǐngxiǎng le pànduàn.',
            vi: 'Anh ấy rất dễ bị quảng cáo phóng đại làm ảnh hưởng đến phán đoán.',
          },
          {
            zh: '不少人被“限量发售”四个字吸引去排队。',
            pinyin: 'Bù shǎo rén bèi “xiànliàng fāshòu” sì gè zì xīyǐn qù páiduì.',
            vi: 'Không ít người bị bốn chữ "mở bán giới hạn" thu hút đi xếp hàng.',
          },
          {
            zh: '这笔预算被她合理地控制了下来。',
            pinyin: 'Zhè bǐ yùsuàn bèi tā hélǐ de kòngzhì le xiàlái.',
            vi: 'Khoản ngân sách này đã được cô ấy kiểm soát một cách hợp lý.',
          },
        ],
        commonMistake:
          'Không đặt động từ trơ một mình sau "被" như "我的判断被广告影响", cần thêm bổ ngữ hoặc "了" để câu tự nhiên.',
      },
      {
        pattern: '与其 + A，不如 + B',
        title: 'So sánh lựa chọn "Thà... còn hơn..."',
        explanation:
          'Dùng khi người nói cân nhắc hai phương án và cho rằng phương án B tốt hơn, hợp lý hơn phương án A.',
        examples: [
          {
            zh: '与其盲目跟风买贵的，不如挑选适合自己的。',
            pinyin: 'Yǔqí mángmù gēnfēng mǎi guì de, bùrú tiāoxuǎn shìhé zìjǐ de.',
            vi: 'Thay vì mù quáng chạy theo phong trào mua đồ đắt, chi bằng chọn thứ hợp với mình.',
          },
          {
            zh: '与其事后后悔，不如付款前再冷静想一想。',
            pinyin: 'Yǔqí shìhòu hòuhuǐ, bùrú fùkuǎn qián zài lěngjìng xiǎng yì xiǎng.',
            vi: 'Thay vì sau đó hối hận, chi bằng trước khi thanh toán bình tĩnh suy nghĩ lại một chút.',
          },
        ],
        commonMistake:
          'Không đảo vị trí lựa chọn: phương án ít được chọn đứng sau "与其", phương án được khuyên dùng luôn đứng sau "不如".',
      },
      {
        pattern: '即使 + Điều kiện giả định，也 + Kết quả không đổi',
        title: 'Nhượng bộ giả định "Dù... cũng..."',
        explanation:
          'Dùng để nhấn mạnh rằng ngay cả khi tình huống giả định ở vế đầu xảy ra, kết luận ở vế sau vẫn không thay đổi.',
        examples: [
          {
            zh: '即使商品正在搞促销，如果不需要也别急着买。',
            pinyin: 'Jíshǐ shāngpǐn zhèngzài gǎo cùxiāo, rúguǒ bù xūyào yě bié jízhe mǎi.',
            vi: 'Dù sản phẩm đang khuyến mãi, nếu không cần thì cũng đừng vội mua.',
          },
          {
            zh: '即使广告说得再好听，消费者也要先了解真实效果。',
            pinyin: 'Jíshǐ guǎnggào shuō de zài hǎotīng, xiāofèizhě yě yào xiān liǎojiě zhēnshí xiàoguǒ.',
            vi: 'Dù quảng cáo nói hay đến đâu, người tiêu dùng cũng cần tìm hiểu hiệu quả thực tế trước.',
          },
        ],
        commonMistake:
          'Không ghép "即使……但是……"; vế sau của "即使" phải đi với "也" (hoặc "还是").',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Xem quảng cáo livestream',
        speaker: '周玲',
        zh: '你看这个主播推荐的美容仪，广告说三天就能看到效果，我想马上买。',
        pinyin: 'Nǐ kàn zhège zhǔbō tuījiàn de měiróngyí, guǎnggào shuō sān tiān jiù néng kàndào xiàoguǒ, wǒ xiǎng mǎshàng mǎi.',
        vi: 'Bạn xem máy chăm sóc da mà người phát sóng này giới thiệu đi, quảng cáo nói ba ngày là thấy hiệu quả, mình muốn mua ngay.',
      },
      {
        scene: 'Tình huống 1 · Xem quảng cáo livestream',
        speaker: '赵宇',
        zh: '先别急着下单，这种宣传语听起来太夸张了，别被它影响了判断。',
        pinyin: 'Xiān bié jízhe xiàdān, zhè zhǒng xuānchuányǔ tīng qǐlái tài kuāzhāng le, bié bèi tā yǐngxiǎng le pànduàn.',
        vi: 'Khoan vội đặt hàng, kiểu khẩu hiệu này nghe quá phóng đại rồi, đừng bị nó làm ảnh hưởng phán đoán.',
      },
      {
        scene: 'Tình huống 1 · Xem quảng cáo livestream',
        speaker: '周玲',
        zh: '可是今天刚好在搞促销，错过就贵两百块呢。',
        pinyin: 'Kěshì jīntiān gānghǎo zài gǎo cùxiāo, cuòguò jiù guì liǎngbǎi kuài ne.',
        vi: 'Nhưng hôm nay đúng lúc đang khuyến mãi, bỏ lỡ là đắt thêm hai trăm tệ đấy.',
      },
      {
        scene: 'Tình huống 1 · Xem quảng cáo livestream',
        speaker: '赵宇',
        zh: '即使便宜，如果买回来没用也是浪费。我们先看看消费者的真实评价吧。',
        pinyin: 'Jíshǐ piányi, rúguǒ mǎi huílái méiyòng yě shì làngfèi. Wǒmen xiān kànkan xiāofèizhě de zhēnshí píngjià ba.',
        vi: 'Dù rẻ, nếu mua về không dùng được thì cũng lãng phí. Chúng mình xem đánh giá thật của người tiêu dùng trước đi.',
      },
      {
        scene: 'Tình huống 2 · Rút kinh nghiệm sau khi mua sắm',
        speaker: '周玲',
        zh: '刚才翻了评价，好多人都说用完没效果，幸好没冲动购买。',
        pinyin: 'Gāngcái fān le píngjià, hǎo duō rén dōu shuō yòngwán méi xiàoguǒ, xìnghǎo méi chōngdòng gòumǎi.',
        vi: 'Vừa lướt đánh giá xong, rất nhiều người bảo dùng không có hiệu quả, may mà không mua bốc đồng.',
      },
      {
        scene: 'Tình huống 2 · Rút kinh nghiệm sau khi mua sắm',
        speaker: '赵宇',
        zh: '是啊，与其盲目跟风，不如根据自己的实际需求理性消费。',
        pinyin: 'Shì a, yǔqí mángmù gēnfēng, bùrú gēnjù zìjǐ de shíjì xūqiú lǐxìng xiāofèi.',
        vi: 'Đúng vậy, thay vì mù quáng chạy theo phong trào, chi bằng tiêu dùng lý trí theo nhu cầu thực tế của mình.',
      },
      {
        scene: 'Tình huống 2 · Rút kinh nghiệm sau khi mua sắm',
        speaker: '周玲',
        zh: '以后我买东西前，先放进购物车等两天再决定。',
        pinyin: 'Yǐhòu wǒ mǎi dōngxi qián, xiān fàngjìn gòuwùchē děng liǎng tiān zài juédìng.',
        vi: 'Sau này trước khi mua đồ, mình sẽ cho vào giỏ hàng chờ hai ngày rồi mới quyết định.',
      },
    ],
    readingPassage: {
      title: '做一名理性的消费者',
      zh: '如今打开手机，各种广告和促销活动几乎无处不在。商家常常使用夸张的语言和漂亮的画面来吸引顾客，让人觉得不买就亏了。其实，很多消费者并不是因为有需求才花钱，而是在情绪带动下盲目跟风，结果买回不少闲置的东西。要想避免冲动消费，付款前不妨先问自己两个问题：我真的需要它吗？它的真实效果如何？即使折扣很低，多花一分钟冷静判断，看看其他用户的客观评价，就能少花很多冤枉钱。',
      pinyin:
        'Rújīn dǎkāi shǒujī, gèzhǒng guǎnggào hé cùxiāo huódòng jīhū wúchù-búzài. Shāngjiā chángcháng shǐyòng kuāzhāng de yǔyán hé piàoliang de huàmiàn lái xīyǐn gùkè, ràng rén juéde bù mǎi jiù kuī le. Qíshí, hěn duō xiāofèizhě bìng búshì yīnwèi yǒu xūqiú cái huāqián, érshì zài qíngxù dàidòng xià mángmù gēnfēng, jiéguǒ mǎihuí bù shǎo xiánzhì de dōngxi. Yào xiǎng bìmiǎn chōngdòng xiāofèi, fùkuǎn qián bùfáng xiān wèn zìjǐ liǎng gè wèntí: wǒ zhēn de xūyào tā ma? Tā de zhēnshí xiàoguǒ rúhé? Jíshǐ zhékòu hěn dī, duō huā yì fēnzhōng lěngjìng pànduàn, kànkan qítā yònghù de kèguān píngjià, jiù néng shǎo huā hěn duō yuānwangqián.',
      vi: 'Ngày nay mở điện thoại lên, đủ loại quảng cáo và chương trình khuyến mãi gần như có mặt khắp nơi. Người bán thường dùng lời lẽ phóng đại và hình ảnh đẹp mắt để thu hút khách hàng, khiến người ta cảm thấy không mua là lỗ. Thực ra, nhiều người tiêu dùng không phải vì có nhu cầu mà bỏ tiền, mà chạy theo phong trào một cách mù quáng do cảm xúc dẫn dắt, kết quả mua về không ít đồ bỏ xó. Muốn tránh mua sắm bốc đồng, trước khi thanh toán chi bằng tự hỏi hai câu: Mình có thật sự cần nó không? Hiệu quả thực tế của nó ra sao? Dù giảm giá sâu đến mấy, dành thêm một phút bình tĩnh đánh giá và xem nhận xét khách quan của người dùng khác sẽ giúp bớt tiêu rất nhiều tiền oan.',
      questions: [
        {
          question: 'Theo bài đọc, vì sao nhiều người mua về những món đồ không dùng đến?',
          options: [
            'Vì giá bán quá cao',
            'Vì bị cảm xúc dẫn dắt và chạy theo phong trào mù quáng',
            'Vì cửa hàng không cho xem đánh giá',
            'Vì điện thoại không hiển thị giá tiền',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc nói rõ nhiều người tiêu dùng mua không phải vì có nhu cầu mà do bị cảm xúc chi phối và mù quáng chạy theo phong trào (盲目跟风).',
        },
        {
          question: 'Trước khi thanh toán, tác giả khuyên người tiêu dùng làm gì?',
          options: [
            'Mua ngay kẻo hết khuyến mãi',
            'Chọn món hàng có quảng cáo đẹp nhất',
            'Bình tĩnh tự hỏi nhu cầu thật và kiểm tra đánh giá của người dùng khác',
            'Hỏi bạn bè xem họ có muốn mua cùng không',
          ],
          answerIndex: 2,
          explanation: 'Tác giả khuyên nên tự hỏi bản thân có thật sự cần không, hiệu quả thực tế thế nào và xem đánh giá khách quan trước khi trả tiền.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['真实', '确实'],
        pinyins: ['zhēnshí', 'quèshí'],
        difference:
          '"真实" là tính từ mô tả sự việc, thông tin, cảm xúc có thật và không giả dối (làm định ngữ hoặc vị ngữ). "确实" là phó từ nhấn mạnh sự việc là đúng như vậy thật, thường đứng trước động từ hoặc tính từ.',
        examples: [
          {
            zh: '写新闻报道必须反映真实的情况。',
            pinyin: 'Xiě xīnwén bàodào bìxū fǎnyìng zhēnshí de qíngkuàng.',
            vi: 'Viết bản tin phải phản ánh đúng tình hình thực tế.',
          },
          {
            zh: '这家店的服务态度确实让人满意。',
            pinyin: 'Zhè jiā diàn de fúwù tàidù quèshí ràng rén mǎnyì.',
            vi: 'Thái độ phục vụ của quán này quả thực khiến người ta hài lòng.',
          },
        ],
      },
      {
        words: ['冲动', '盲目'],
        pinyins: ['chōngdòng', 'mángmù'],
        difference:
          '"冲动" nhấn mạnh hành động thiếu kiềm chế do cảm xúc nhất thời bùng lên (bốc đồng). "盲目" nhấn mạnh làm việc thiếu mục tiêu rõ ràng, không suy xét kỹ hoặc bắt chước theo người khác (mù quáng).',
        examples: [
          {
            zh: '生气时千万不要做冲动的决定。',
            pinyin: 'Shēngqì shí qiānwàn búyào zuò chōngdòng de juédìng.',
            vi: 'Khi tức giận nhất định đừng đưa ra quyết định bốc đồng.',
          },
          {
            zh: '选专业时不能盲目听信别人的话。',
            pinyin: 'Xuǎn zhuānyè shí bùnéng mángmù tīngxìn biérén de huà.',
            vi: 'Khi chọn ngành học không thể mù quáng nghe theo lời người khác.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Các dịp săn khuyến mãi lớn ở Trung Quốc',
      titleZh: '双十一与理性消费观念',
      content:
        'Các lễ hội mua sắm trực tuyến như 双十一 (11/11) và 618 đã trở thành một phần quen thuộc của đời sống tiêu dùng tại Trung Quốc. Những năm gần đây, ngày càng nhiều người trẻ chuyển từ tâm lý mua sắm ồ ạt sang "理性消费" (tiêu dùng lý trí) và xu hướng tìm hàng "性价比高" (giá hợp lý so với chất lượng).',
      tips: [
        'Luôn chú ý các quy định về "七天无理由退货" (đổi trả không cần lý do trong 7 ngày) khi mua hàng trực tuyến.',
        'Đọc kỹ thông số sản phẩm và giá gốc trước ngày khuyến mãi để tránh bị hiểu nhầm bởi mức giảm ảo.',
        'Phân biệt giữa đánh giá có hình ảnh thực tế từ người mua lâu dài và các bình luận khen ngợi quá chung chung.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp: 面对直播间的限时优惠，我们要保持___，别乱花钱。',
        options: ['夸张', '理性', '盲目', '冲动'],
        answerIndex: 1,
        explanation: '"保持理性" nghĩa là giữ sự tỉnh táo, lý trí trước các chương trình khuyến mãi.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc "与其……不如……"?',
        options: [
          '与其早点睡觉，不如熬夜看手机。',
          '与其盲目跟风买不需要的东西，不如把钱存起来。',
          '与其这个东西很贵，但是质量很好。',
          '与其我喜欢蓝色，不如你也买蓝色。',
        ],
        answerIndex: 1,
        explanation: 'Phương án kém hợp lý (mua theo phong trào) đặt sau "与其", phương án được khuyên (tiết kiệm tiền) đặt sau "不如".',
      },
      {
        question: 'Từ "需求" mang nghĩa nào dưới đây?',
        options: ['Khuyến mãi', 'Phóng đại', 'Nhu cầu', 'Hiệu quả'],
        answerIndex: 2,
        explanation: '"需求" nghĩa là nhu cầu (ví dụ: 实际需求 — nhu cầu thực tế).',
      },
      {
        question: 'Chọn câu viết đúng ngữ pháp với "即使……也……":',
        options: [
          '即使广告很吸引人，但是我不想买。',
          '即使促销价格很低，如果不需要也别买。',
          '即使他冲动消费，所以后悔了。',
          '即使我看了评价，而且下单了。',
        ],
        answerIndex: 1,
        explanation: '"即使" luôn phối hợp với "也" ở vế sau, không dùng "但是" hay "所以".',
      },
      {
        question: 'Cụm từ "冲动消费" mô tả hành vi nào?',
        options: [
          'So sánh giá ở nhiều cửa hàng trước khi mua',
          'Mua đồ ngay lập tức theo cảm xúc nhất thời mà chưa cân nhắc kỹ',
          'Chờ đợi đến khi sản phẩm thật sự cần thiết mới mua',
          'Viết đánh giá chi tiết sau khi sử dụng sản phẩm',
        ],
        answerIndex: 1,
        explanation: '"冲动消费" chỉ việc mua sắm bốc đồng do cảm xúc nhất thời thúc đẩy.',
      },
    ],
  },

  // ==================== BÀI 12 ====================
  {
    id: 'hsk4-u12',
    level: 4,
    unit: 12,
    chapter: 3,
    chapterTitle: 'Xã hội hiện đại & Văn hóa',
    title: 'Nghệ thuật từ chối khéo léo',
    titleZh: '学会礼貌地拒绝也很重要',
    titlePinyin: 'Xuéhuì lǐmào de jùjué yě hěn zhòngyào',
    description:
      'Biết cách nói "không" lịch sự mà không làm tổn thương tình cảm với các cấu trúc 宁可……也不……, 免得 và 不仅……反而…….',
    vocabulary: [
      {
        hanzi: '礼貌',
        pinyin: 'lǐmào',
        meaning: 'lịch sự, lễ phép',
        pos: 'Tính từ / Danh từ',
        collocations: [
          { zh: '很有礼貌', pinyin: 'hěn yǒu lǐmào', vi: 'rất lịch sự' },
          { zh: '礼貌地拒绝', pinyin: 'lǐmào de jùjué', vi: 'từ chối một cách lịch sự' },
        ],
        exampleZh: '不管同不同意别人的建议，我们都应该礼貌地回应。',
        examplePinyin: 'Bùguǎn tóng bù tóngyì biérén de jiànyì, wǒmen dōu yīnggāi lǐmào de huíyìng.',
        exampleVi: 'Dù đồng ý hay không với gợi ý của người khác, chúng ta đều nên phản hồi lịch sự.',
      },
      {
        hanzi: '拒绝',
        pinyin: 'jùjué',
        meaning: 'từ chối',
        pos: 'Động từ',
        collocations: [
          { zh: '拒绝邀请', pinyin: 'jùjué yāoqǐng', vi: 'từ chối lời mời' },
          { zh: '难以拒绝', pinyin: 'nányǐ jùjué', vi: 'khó lòng từ chối' },
        ],
        exampleZh: '当精力不够时，学会拒绝别人的额外请求很重要。',
        examplePinyin: 'Dāng jīnglì búgòu shí, xuéhuì jùjué biérén de éwài qǐngqiú hěn zhòngyào.',
        exampleVi: 'Khi sức lực không đủ, học cách từ chối những yêu cầu thêm từ người khác rất quan trọng.',
      },
      {
        hanzi: '委婉',
        pinyin: 'wěiwǎn',
        meaning: 'khéo léo, tế nhị',
        pos: 'Tính từ',
        collocations: [
          { zh: '语气委婉', pinyin: 'yǔqì wěiwǎn', vi: 'giọng điệu khéo léo' },
          { zh: '委婉拒绝', pinyin: 'wěiwǎn jùjué', vi: 'từ chối khéo léo' },
        ],
        exampleZh: '用委婉的方式表达不同意见，对方更容易接受。',
        examplePinyin: 'Yòng wěiwǎn de fāngshì biǎodá bùtóng yìjiàn, duìfāng gèng róngyì jiēshòu.',
        exampleVi: 'Bày tỏ ý kiến khác bằng cách tế nhị thì đối phương dễ chấp nhận hơn.',
      },
      {
        hanzi: '尴尬',
        pinyin: 'gāngà',
        meaning: 'ngượng ngùng, khó xử',
        pos: 'Tính từ',
        collocations: [
          { zh: '气氛尴尬', pinyin: 'qìfēn gāngà', vi: 'bầu không khí ngượng ngùng' },
          { zh: '避免尴尬', pinyin: 'bìmiǎn gāngà', vi: 'tránh sự khó xử' },
        ],
        exampleZh: '为了避免场面尴尬，他笑着换了一个话题。',
        examplePinyin: 'Wèile bìmiǎn chǎngmiàn gāngà, tā xiàozhe huàn le yí gè huàtí.',
        exampleVi: 'Để tránh tình huống khó xử, anh ấy mỉm cười chuyển sang chủ đề khác.',
      },
      {
        hanzi: '答应',
        pinyin: 'dāying',
        meaning: 'đồng ý, nhận lời',
        pos: 'Động từ',
        collocations: [
          { zh: '答应帮忙', pinyin: 'dāying bāngmáng', vi: 'nhận lời giúp đỡ' },
          { zh: '爽快答应', pinyin: 'shuǎngkuài dāying', vi: 'đồng ý ngay' },
        ],
        exampleZh: '如果自己做不到，就别随便答应别人。',
        examplePinyin: 'Rúguǒ zìjǐ zuò búdào, jiù bié suíbiàn dāying biérén.',
        exampleVi: 'Nếu bản thân không làm được thì đừng tùy tiện nhận lời người khác.',
      },
      {
        hanzi: '犹豫',
        pinyin: 'yóuyù',
        meaning: 'do dự, chần chừ',
        pos: 'Động từ / Tính từ',
        collocations: [
          { zh: '犹豫不决', pinyin: 'yóuyù bù jué', vi: 'do dự chưa quyết định được' },
          { zh: '毫不犹豫', pinyin: 'háo bù yóuyù', vi: 'không chút do dự' },
        ],
        exampleZh: '收到借钱的消息后，他犹豫了好半天不知道怎么回。',
        examplePinyin: 'Shōudào jièqián de xiāoxi hòu, tā yóuyù le hǎo bàntiān bù zhīdào zěnme huí.',
        exampleVi: 'Sau khi nhận được tin nhắn hỏi vay tiền, anh ấy chần chừ hồi lâu không biết trả lời sao.',
      },
      {
        hanzi: '勉强',
        pinyin: 'miǎnqiǎng',
        meaning: 'miễn cưỡng, gượng ép',
        pos: 'Động từ / Tính từ',
        collocations: [
          { zh: '勉强自己', pinyin: 'miǎnqiǎng zìjǐ', vi: 'ép buộc bản thân' },
          { zh: '勉强答应', pinyin: 'miǎnqiǎng dāying', vi: 'nhận lời một cách miễn cưỡng' },
        ],
        exampleZh: '实在不方便的话，就别勉强自己去参加聚会了。',
        examplePinyin: 'Shízài bù fāngbiàn de huà, jiù bié miǎnqiǎng zìjǐ qù cānjiā jùhuì le.',
        exampleVi: 'Nếu thực sự không tiện thì đừng ép bản thân đi dự buổi tụ họp nữa.',
      },
      {
        hanzi: '坦诚',
        pinyin: 'tǎnchéng',
        meaning: 'thẳng thắn, chân thành',
        pos: 'Tính từ',
        collocations: [
          { zh: '坦诚沟通', pinyin: 'tǎnchéng gōutōng', vi: 'trao đổi thẳng thắn' },
          { zh: '态度坦诚', pinyin: 'tàidù tǎnchéng', vi: 'thái độ chân thành' },
        ],
        exampleZh: '坦诚地说出自己的困难，往往比找理由更让人信任。',
        examplePinyin: 'Tǎnchéng de shuōchū zìjǐ de kùnnan, wǎngwǎng bǐ zhǎo lǐyóu gèng ràng rén xìnrèn.',
        exampleVi: 'Thẳng thắn nói ra khó khăn của mình thường khiến người khác tin tưởng hơn là tìm lý do.',
      },
      {
        hanzi: '伤害',
        pinyin: 'shānghài',
        meaning: 'làm tổn thương',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '伤害感情', pinyin: 'shānghài gǎnqíng', vi: 'làm tổn thương tình cảm' },
          { zh: '受到伤害', pinyin: 'shòudào shānghài', vi: 'bị tổn thương' },
        ],
        exampleZh: '话别说得太直白，免得伤害到对方的自尊心。',
        examplePinyin: 'Huà bié shuō de tài zhíbái, miǎnde shānghài dào duìfāng de zìzūnxīn.',
        exampleVi: 'Lời nói đừng quá thẳng thừng, kẻo làm tổn thương lòng tự trọng của đối phương.',
      },
      {
        hanzi: '顾及',
        pinyin: 'gùjí',
        meaning: 'để ý đến, nghĩ đến',
        pos: 'Động từ',
        collocations: [
          { zh: '顾及面子', pinyin: 'gùjí miànzi', vi: 'giữ thể diện cho người khác' },
          { zh: '顾及感受', pinyin: 'gùjí gǎnshòu', vi: 'nghĩ đến cảm xúc của người khác' },
        ],
        exampleZh: '拒绝别人时，最好先顾及一下对方的感受。',
        examplePinyin: 'Jùjué biérén shí, zuìhǎo xiān gùjí yíxià duìfāng de gǎnshòu.',
        exampleVi: 'Khi từ chối người khác, tốt nhất nên nghĩ đến cảm xúc của đối phương trước một chút.',
      },
      {
        hanzi: '借口',
        pinyin: 'jièkǒu',
        meaning: 'lý do, cái cớ',
        pos: 'Danh từ',
        collocations: [
          { zh: '找借口', pinyin: 'zhǎo jièkǒu', vi: 'tìm cái cớ' },
          { zh: '编借口', pinyin: 'biān jièkǒu', vi: 'bịa lý do' },
        ],
        exampleZh: '他总喜欢编借口推掉大家的邀请。',
        examplePinyin: 'Tā zǒng xǐhuan biān jièkǒu tuīdiào dàjiā de yāoqǐng.',
        exampleVi: 'Anh ấy luôn thích bịa cái cớ để từ chối lời mời của mọi người.',
      },
      {
        hanzi: '体谅',
        pinyin: 'tǐliàng',
        meaning: 'thông cảm, thấu hiểu',
        pos: 'Động từ',
        collocations: [
          { zh: '互相体谅', pinyin: 'hùxiāng tǐliàng', vi: 'thông cảm cho nhau' },
          { zh: '表示体谅', pinyin: 'biǎoshì tǐliàng', vi: 'bày tỏ sự thông cảm' },
        ],
        exampleZh: '只要把真实情况说清楚，真正的朋友都会体谅你。',
        examplePinyin: 'Zhǐyào bǎ zhēnshí qíngkuàng shuō qīngchu, zhēnzhèng de péngyou dōu huì tǐliàng nǐ.',
        exampleVi: 'Chỉ cần nói rõ tình hình thực tế, những người bạn thật sự đều sẽ thông cảm cho bạn.',
      },
    ],
    grammar: [
      {
        pattern: '宁可 + A，也不 + B',
        title: 'Quyết tâm lựa chọn "Thà... chứ không..."',
        explanation:
          'Diễn tả thái độ dứt khoát của chủ ngữ: chấp nhận chịu một chút bất tiện (A) chứ quyết không làm điều trái nguyên tắc hoặc gây hại hơn (B).',
        examples: [
          {
            zh: '我宁可坦诚地拒绝，也不想编借口骗朋友。',
            pinyin: 'Wǒ nìngkě tǎnchéng de jùjué, yě bù xiǎng biān jièkǒu piàn péngyou.',
            vi: 'Tôi thà thẳng thắn từ chối chứ không muốn bịa lý do lừa bạn bè.',
          },
          {
            zh: '她宁可早点说明自己很忙，也不愿勉强答应后耽误事情。',
            pinyin: 'Tā nìngkě zǎodiǎn shuōmíng zìjǐ hěn máng, yě búyuàn miǎnqiǎng dāying hòu dānwu shìqing.',
            vi: 'Cô ấy thà nói sớm rằng mình rất bận chứ không muốn miễn cưỡng nhận lời rồi làm lỡ việc.',
          },
        ],
        commonMistake:
          'Phân biệt "宁可……也不……" với "与其……不如……": "宁可" nhấn mạnh lập trường kiên quyết của người nói khi cả hai đều không hoàn hảo, còn "与其" là so sánh hợp lý khách quan.',
      },
      {
        pattern: 'Lời khuyên / Hành động + ，免得 + Kết quả xấu',
        title: 'Phòng tránh "kẻo / đỡ phải"',
        explanation:
          '"免得" có nghĩa gần giống "以免" nhưng tự nhiên và khẩu ngữ hơn, thường nối hành động phòng ngừa với điều phiền toái muốn tránh.',
        examples: [
          {
            zh: '你提前回复他吧，免得他一直等你。',
            pinyin: 'Nǐ tíqián huífù tā ba, miǎnde tā yìzhí děng nǐ.',
            vi: 'Bạn trả lời anh ấy sớm đi, kẻo anh ấy cứ chờ bạn mãi.',
          },
          {
            zh: '说话时语气委婉一点，免得引起尴尬。',
            pinyin: 'Shuōhuà shí yǔqì wěiwǎn yìdiǎn, miǎnde yǐnqǐ gāngà.',
            vi: 'Lúc nói chuyện giọng điệu khéo léo một chút, kẻo gây ra ngượng ngùng.',
          },
        ],
        commonMistake:
          'Không thêm "不" sau "免得" để lặp lại nghĩa phủ định. Ví dụ tránh "免得不尴尬", phải nói "免得尴尬".',
      },
      {
        pattern: '不仅没 + A，反而 + B',
        title: 'Diễn biến trái ngược "Không những không... mà ngược lại..."',
        explanation:
          'Dùng để diễn tả kết quả thực tế trái ngược hoàn toàn với mong đợi ban đầu; "反而" mang nghĩa "trái lại, ngược lại".',
        examples: [
          {
            zh: '勉强答应别人不仅没帮上忙，反而容易把事情弄糟。',
            pinyin: 'Miǎnqiǎng dāying biérén bùjǐn méi bāngshàng máng, fǎn’ér róngyì bǎ shìqing nòngzāo.',
            vi: 'Miễn cưỡng nhận lời người khác không những chẳng giúp được gì mà ngược lại dễ làm hỏng việc.',
          },
          {
            zh: '找借口拖延不仅没解决问题，反而伤害了彼此的信任。',
            pinyin: 'Zhǎo jièkǒu tuōyán bùjǐn méi jiějué wèntí, fǎn’ér shānghài le bǐcǐ de xìnrèn.',
            vi: 'Tìm lý do trì hoãn không những chẳng giải quyết được vấn đề mà ngược lại còn làm tổn thương sự tin tưởng lẫn nhau.',
          },
        ],
        commonMistake:
          '"反而" là phó từ, chỉ đứng trước động từ/tính từ (sau chủ ngữ nếu có), không đứng trước chủ ngữ như "但是".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Đồng nghiệp nhờ làm giúp việc',
        speaker: '李文',
        zh: '小孙，我这周五晚上想请假，你能帮我把那份表格整理一下吗？',
        pinyin: 'Xiǎo Sūn, wǒ zhè zhōuwǔ wǎnshang xiǎng qǐngjià, nǐ néng bāng wǒ bǎ nà fèn biǎogé zhěnglǐ yíxià ma?',
        vi: 'Tiểu Tôn ơi, tối thứ Sáu tuần này mình muốn xin nghỉ, bạn giúp mình tổng hợp bảng số liệu kia được không?',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp nhờ làm giúp việc',
        speaker: '孙悦',
        zh: '真不好意思啊，我也特别想帮你，不过我这周手里有两份紧急方案要交，实在是顾不过来。',
        pinyin: 'Zhēn bù hǎoyìsi a, wǒ yě tèbié xiǎng bāng nǐ, búguò wǒ zhè zhōu shǒulǐ yǒu liǎng fèn jǐnjí fāng’àn yào jiāo, shízài shì gù bú guòlái.',
        vi: 'Thật ngại quá, mình cũng rất muốn giúp bạn, nhưng tuần này mình đang phải nộp hai phương án gấp, thực sự không xoay xở kịp.',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp nhờ làm giúp việc',
        speaker: '李文',
        zh: '没事没事，我完全理解！那我去问问其他同事。',
        pinyin: 'Méishì méishì, wǒ wánquán lǐjiě! Nà wǒ qù wènwen qítā tóngshì.',
        vi: 'Không sao đâu, mình hoàn toàn hiểu! Vậy để mình đi hỏi đồng nghiệp khác.',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp nhờ làm giúp việc',
        speaker: '孙悦',
        zh: '要是下周一上午我忙完了还没弄完，到时候我一定帮你检查。',
        pinyin: 'Yàoshi xià zhōuyī shàngwǔ wǒ mángwán le hái méi nòngwán, dào shíhou wǒ yídìng bāng nǐ jiǎnchá.',
        vi: 'Nếu sáng thứ Hai tuần sau mình xong việc rồi mà vẫn chưa hoàn thành, lúc đó mình nhất định sẽ giúp bạn kiểm tra.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ bí quyết từ chối',
        speaker: '高磊',
        zh: '你刚才拒绝得真自然，我一遇到这种情况就犹豫半天，最后还是勉强答应了。',
        pinyin: 'Nǐ gāngcái jùjué de zhēn zìrán, wǒ yí yùdào zhè zhǒng qíngkuàng jiù yóuyù bàntiān, zuìhòu háishi miǎnqiǎng dāying le.',
        vi: 'Vừa rồi bạn từ chối tự nhiên thật, mình hễ gặp chuyện này là do dự hồi lâu, cuối cùng vẫn miễn cưỡng nhận lời.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ bí quyết từ chối',
        speaker: '孙悦',
        zh: '我宁可坦诚说明困难，也不随便找借口，免得耽误对方的安排。',
        pinyin: 'Wǒ nìngkě tǎnchéng shuōmíng kùnnan, yě bù suíbiàn zhǎo jièkǒu, miǎnde dānwu duìfāng de ānpái.',
        vi: 'Mình thà thẳng thắn nói rõ khó khăn chứ không tùy tiện tìm cớ, kẻo làm lỡ kế hoạch của đối phương.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ bí quyết từ chối',
        speaker: '高磊',
        zh: '既顾及了对方感受，又没给自己添麻烦，以后我也得学着这样委婉表达。',
        pinyin: 'Jì gùjí le duìfāng gǎnshòu, yòu méi gěi zìjǐ tiān máfan, yǐhòu wǒ yě děi xuézhe zhèyàng wěiwǎn biǎodá.',
        vi: 'Vừa nghĩ đến cảm xúc đối phương, vừa không tự chuốc phiền phức cho mình, sau này mình cũng phải học cách bày tỏ khéo léo như thế.',
      },
    ],
    readingPassage: {
      title: '给“不”字穿上礼貌的外衣',
      zh: '生活中，很多人不敢拒绝别人，总担心直接说“不”会伤害感情，让人觉得尴尬。于是，他们在心里很犹豫，嘴上却勉强答应了下来。其实，这样做不仅让自己非常累，万一没做好，反而更容易让人失望。学会委婉而坦诚地拒绝，是一门值得练习的艺术。我们可以先表达理解或感谢，再清楚说明自己的实际困难，最后提供力所能及的小建议。这样既顾及了对方的感受，也不用编借口，真正成熟的关系都会互相体谅。',
      pinyin:
        'Shēnghuó zhōng, hěn duō rén bù gǎn jùjué biérén, zǒng dānxīn zhíjiē shuō “bù” huì shānghài gǎnqíng, ràng rén juéde gāngà. Yúshì, tāmen zài xīnlǐ hěn yóuyù, zuǐshang què miǎnqiǎng dāying le xiàlái. Qíshí, zhèyàng zuò bùjǐn ràng zìjǐ fēicháng lèi, wànyī méi zuòhǎo, fǎn’ér gèng róngyì ràng rén shīwàng. Xuéhuì wěiwǎn ér tǎnchéng de jùjué, shì yì mén zhíde liànxí de yìshù. Wǒmen kěyǐ xiān biǎodá lǐjiě huò gǎnxiè, zài qīngchu shuōmíng zìjǐ de shíjì kùnnan, zuìhòu tígōng lìsuǒnéngjí de xiǎo jiànyì. Zhèyàng jì gùjí le duìfāng de gǎnshòu, yě búyòng biān jièkǒu, zhēnzhèng chéngshú de guānxi dōu huì hùxiāng tǐliàng.',
      vi: 'Trong cuộc sống, nhiều người không dám từ chối người khác, luôn lo nói thẳng chữ "không" sẽ làm tổn thương tình cảm và khiến đối phương ngượng ngùng. Thế là trong lòng rất do dự nhưng ngoài miệng lại miễn cưỡng nhận lời. Thật ra, làm như vậy không những khiến bản thân rất mệt mà nhỡ không làm tốt thì ngược lại càng dễ làm người ta thất vọng. Học cách từ chối khéo léo và thẳng thắn là một nghệ thuật đáng luyện tập. Chúng ta có thể bày tỏ sự thấu hiểu hoặc lời cảm ơn trước, rồi nói rõ khó khăn thực tế của mình, cuối cùng đưa ra gợi ý nhỏ trong khả năng. Như vậy vừa nghĩ đến cảm xúc của đối phương, vừa không cần bịa lý do; những mối quan hệ thực sự trưởng thành đều biết thông cảm cho nhau.',
      questions: [
        {
          question: 'Vì sao miễn cưỡng nhận lời khi không muốn lại không tốt?',
          options: [
            'Vì làm đối phương tưởng rằng mình rất rảnh rỗi',
            'Vì vừa khiến bản thân mệt mỏi, nhỡ làm không tốt còn dễ gây thất vọng hơn',
            'Vì người nhờ sẽ không bao giờ cảm ơn mình nữa',
            'Vì điều đó làm mất thời gian tìm lý do',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc chỉ rõ làm vậy vừa khiến mình mệt, vừa nếu lỡ làm không tốt thì ngược lại càng làm người khác thất vọng.',
        },
        {
          question: 'Trình tự từ chối khéo léo mà bài đọc gợi ý là gì?',
          options: [
            'Tìm một lý do thật hay → xin lỗi liên tục → tắt điện thoại',
            'Từ chối thẳng → im lặng → tránh mặt đối phương',
            'Bày tỏ sự cảm ơn/thấu hiểu → nêu khó khăn thật → đưa ra gợi ý nhỏ trong khả năng',
            'Nhận lời trước → chờ đến sát hạn rồi mới báo bận',
          ],
          answerIndex: 2,
          explanation: 'Bài đọc nêu ba bước rõ ràng: 先表达理解或感谢 → 再清楚说明自己的实际困难 → 最后提供力所能及的小建议.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['拒绝', '推辞'],
        pinyins: ['jùjué', 'tuīcí'],
        difference:
          '"拒绝" là từ phổ thông, dùng rộng rãi cả trong tình huống thân mật lẫn trang trọng, thái độ rõ ràng (từ chối). "推辞" thiên về văn viết hoặc lịch sự trang trọng, thường dùng khi từ chối lời mời, quà tặng hay chức vụ.',
        examples: [
          {
            zh: '他礼貌地拒绝了陌生人的推销。',
            pinyin: 'Tā lǐmào de jùjué le mòshēngrén de tuīxiāo.',
            vi: 'Anh ấy lịch sự từ chối lời chào hàng của người lạ.',
          },
          {
            zh: '大家盛情邀请，他实在不好意思推辞。',
            pinyin: 'Dàjiā shèngqíng yāoqǐng, tā shízài bù hǎoyìsi tuīcí.',
            vi: 'Mọi người nhiệt tình mời như vậy, anh ấy thật ngại từ chối.',
          },
        ],
      },
      {
        words: ['委婉', '礼貌'],
        pinyins: ['wěiwǎn', 'lǐmào'],
        difference:
          '"礼貌" nói về phép tắc, cách cư xử và ngôn từ lịch sự chung. "委婉" nhấn mạnh cách diễn đạt nhẹ nhàng, gián tiếp để tránh nói thẳng gây khó xử hay tổn thương.',
        examples: [
          {
            zh: '进别人办公室前敲门，是最基本的礼貌。',
            pinyin: 'Jìn biérén bàngōngshì qián qiāomén, shì zuì jīběn de lǐmào.',
            vi: 'Gõ cửa trước khi vào phòng làm việc của người khác là phép lịch sự tối thiểu.',
          },
          {
            zh: '她委婉地提醒同事注意汇报的时间限制。',
            pinyin: 'Tā wěiwǎn de tíxǐng tóngshì zhùyì huìbào de shíjiān xiànzhì.',
            vi: 'Cô ấy khéo léo nhắc đồng nghiệp chú ý giới hạn thời gian báo cáo.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Cách nói "không" khéo léo trong giao tiếp Trung Quốc',
      titleZh: '给对方留面子',
      content:
        'Trong văn hóa giao tiếp của người Trung Quốc, việc giữ thể diện (留面子) cho đối phương rất được coi trọng. Khi cần từ chối, người ta ít khi nói cụt lủn "不行" hay "我不想去", mà thường mở đầu bằng câu đệm như "真不好意思", "我考虑一下" hoặc "下次一定" để giữ hòa khí.',
      tips: [
        'Câu "我最近确实太忙了，下次有空一定约" giúp từ chối nhẹ nhàng mà vẫn giữ thiện cảm.',
        'Trong công việc, nên nói rõ thời gian hoặc phương án thay thế thay vì để câu "考虑一下" treo mãi không rõ.',
        'Tránh bịa ra lý do quá phức tạp vì rất dễ lộ và làm mất uy tín về sau.',
      ],
    },
    quiz: [
      {
        question: 'Điền từ đúng: 我___坦诚地说出困难，也不愿意编借口骗人。',
        options: ['与其', '宁可', '免得', '即使'],
        answerIndex: 1,
        explanation: 'Cấu trúc "宁可……也不……" diễn tả quyết tâm thà làm A chứ không làm B.',
      },
      {
        question: 'Từ "委婉" dùng để mô tả điều gì?',
        options: [
          'Cách diễn đạt khéo léo, nhẹ nhàng để tránh làm tổn thương người nghe',
          'Thái độ nóng nảy, nói thẳng không suy nghĩ',
          'Sự chần chừ không dám đưa ra lựa chọn',
          'Cảm giác xấu hổ khi bị nhắc nhở trước đám đông',
        ],
        answerIndex: 0,
        explanation: '"委婉" nghĩa là khéo léo, tế nhị trong lời nói hoặc thái độ.',
      },
      {
        question: 'Câu nào dùng đúng cấu trúc "免得"?',
        options: [
          '早点告诉他，免得他不误会。',
          '早点告诉他，免得产生不必要的尴尬。',
          '我免得答应他，所以提前拒绝了。',
          '他找了借口，免得我很生气。',
        ],
        answerIndex: 1,
        explanation: '"免得" đứng trước hậu quả xấu cần tránh, không lặp thêm "不" sau nó.',
      },
      {
        question: 'Chọn câu diễn đạt đúng với "反而":',
        options: [
          '他解释了半天，不仅没说清楚，反而让人更误会了。',
          '反而他很忙，所以没有参加。',
          '因为我拒绝了他，反而他很开心。',
          '你提前通知，反而会耽误时间。',
        ],
        answerIndex: 0,
        explanation: '"不仅没……，反而……" diễn tả kết quả trái ngược với mong đợi ban đầu.',
      },
      {
        question: 'Nghĩa của từ "体谅" là gì?',
        options: ['Đồng ý ngay lập tức', 'Thông cảm, thấu hiểu', 'Bịa lý do', 'Gây khó xử'],
        answerIndex: 1,
        explanation: '"体谅" nghĩa là thông cảm, đặt mình vào vị trí của người khác để thấu hiểu.',
      },
    ],
  },

  // ==================== BÀI 13 ====================
  {
    id: 'hsk4-u13',
    level: 4,
    unit: 13,
    chapter: 3,
    chapterTitle: 'Xã hội hiện đại & Văn hóa',
    title: 'Giao thông đô thị & Quy hoạch',
    titleZh: '地铁缓解了城市的交通压力',
    titlePinyin: 'Dìtiě huǎnjiě le chéngshì de jiāotōng yālì',
    description:
      'Trao đổi về hạ tầng, ùn tắc và quy hoạch giao thông xanh với các cấu trúc 不仅……而且……, 通过……来…… và 越来越…….',
    vocabulary: [
      {
        hanzi: '地铁',
        pinyin: 'dìtiě',
        meaning: 'tàu điện ngầm',
        pos: 'Danh từ',
        collocations: [
          { zh: '坐地铁', pinyin: 'zuò dìtiě', vi: 'đi tàu điện ngầm' },
          { zh: '地铁线路', pinyin: 'dìtiě xiànlù', vi: 'tuyến tàu điện ngầm' },
        ],
        exampleZh: '高峰期坐地铁比开车快多了，而且非常准时。',
        examplePinyin: 'Gāofēngqī zuò dìtiě bǐ kāichē kuài duō le, érqiě fēicháng zhǔnshí.',
        exampleVi: 'Giờ cao điểm đi tàu điện ngầm nhanh hơn lái xe nhiều, lại còn rất đúng giờ.',
      },
      {
        hanzi: '缓解',
        pinyin: 'huǎnjiě',
        meaning: 'làm dịu bớt, giảm bớt',
        pos: 'Động từ',
        collocations: [
          { zh: '缓解压力', pinyin: 'huǎnjiě yālì', vi: 'giảm bớt áp lực' },
          { zh: '缓解拥堵', pinyin: 'huǎnjiě yōngdǔ', vi: 'giảm ùn tắc' },
        ],
        exampleZh: '新修的高架桥大大缓解了市中心的交通压力。',
        examplePinyin: 'Xīn xiū de gāojiàqiáo dàdà huǎnjiě le shìzhōngxīn de jiāotōng yālì.',
        exampleVi: 'Cầu vượt mới xây đã giảm đáng kể áp lực giao thông ở trung tâm thành phố.',
      },
      {
        hanzi: '拥堵',
        pinyin: 'yōngdǔ',
        meaning: 'ùn tắc, kẹt xe',
        pos: 'Tính từ / Động từ',
        collocations: [
          { zh: '交通拥堵', pinyin: 'jiāotōng yōngdǔ', vi: 'giao thông ùn tắc' },
          { zh: '严重拥堵', pinyin: 'yánzhòng yōngdǔ', vi: 'kẹt xe nghiêm trọng' },
        ],
        exampleZh: '一到下班时间，这条主干道就经常出现拥堵。',
        examplePinyin: 'Yí dào xiàbān shíjiān, zhè tiáo zhǔgàndào jiù jīngcháng chūxiàn yōngdǔ.',
        exampleVi: 'Hễ đến giờ tan làm là tuyến đường chính này thường xuyên bị ùn tắc.',
      },
      {
        hanzi: '规划',
        pinyin: 'guīhuà',
        meaning: 'quy hoạch',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '城市规划', pinyin: 'chéngshì guīhuà', vi: 'quy hoạch đô thị' },
          { zh: '科学规划', pinyin: 'kēxué guīhuà', vi: 'quy hoạch khoa học' },
        ],
        exampleZh: '合理的城市规划能够让居民的出行更加方便。',
        examplePinyin: 'Hélǐ de chéngshì guīhuà nénggòu ràng jūmín de chūxíng gèngjiā fāngbiàn.',
        exampleVi: 'Quy hoạch đô thị hợp lý có thể giúp việc đi lại của người dân thuận tiện hơn.',
      },
      {
        hanzi: '公共',
        pinyin: 'gōnggòng',
        meaning: 'công cộng',
        pos: 'Tính từ',
        collocations: [
          { zh: '公共交通', pinyin: 'gōnggòng jiāotōng', vi: 'giao thông công cộng' },
          { zh: '公共场所', pinyin: 'gōnggòng chǎngsuǒ', vi: 'nơi công cộng' },
        ],
        exampleZh: '选择公共交通出行，既省钱又对环境友好。',
        examplePinyin: 'Xuǎnzé gōnggòng jiāotōng chūxíng, jì shěngqián yòu duì huánjìng yǒuhǎo.',
        exampleVi: 'Chọn đi lại bằng phương tiện công cộng vừa tiết kiệm vừa thân thiện với môi trường.',
      },
      {
        hanzi: '换乘',
        pinyin: 'huànchéng',
        meaning: 'chuyển tuyến, đổi xe',
        pos: 'Động từ',
        collocations: [
          { zh: '换乘站', pinyin: 'huànchéng zhàn', vi: 'ga chuyển tuyến' },
          { zh: '免费换乘', pinyin: 'miǎnfèi huànchéng', vi: 'chuyển tuyến miễn phí' },
        ],
        exampleZh: '你坐三号线到人民广场下车，然后换乘二号线。',
        examplePinyin: 'Nǐ zuò sān hào xiàn dào Rénmín Guǎngchǎng xiàchē, ránhòu huànchéng èr hào xiàn.',
        exampleVi: 'Bạn đi tuyến số 3 đến Quảng trường Nhân dân xuống xe, rồi chuyển sang tuyến số 2.',
      },
      {
        hanzi: '站点',
        pinyin: 'zhàndiǎn',
        meaning: 'nhà ga, trạm dừng',
        pos: 'Danh từ',
        collocations: [
          { zh: '公交站点', pinyin: 'gōngjiāo zhàndiǎn', vi: 'trạm xe buýt' },
          { zh: '增加站点', pinyin: 'zēngjiā zhàndiǎn', vi: 'bổ sung trạm dừng' },
        ],
        exampleZh: '新建小区门口增加了一个站点，大家上班方便多了。',
        examplePinyin: 'Xīnjiàn xiǎoqū ménkǒu zēngjiā le yí gè zhàndiǎn, dàjiā shàngbān fāngbiàn duō le.',
        exampleVi: 'Cổng khu chung cư mới xây được thêm một trạm dừng, mọi người đi làm thuận tiện hơn nhiều.',
      },
      {
        hanzi: '通勤',
        pinyin: 'tōngqín',
        meaning: 'đi lại hằng ngày giữa nhà và nơi làm việc',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '通勤时间', pinyin: 'tōngqín shíjiān', vi: 'thời gian đi làm mỗi ngày' },
          { zh: '每日通勤', pinyin: 'měirì tōngqín', vi: 'việc đi lại làm việc hằng ngày' },
        ],
        exampleZh: '搬到地铁站附近后，他的通勤时间缩短了一半。',
        examplePinyin: 'Bāndào dìtiězhàn fùjìn hòu, tā de tōngqín shíjiān suōduǎn le yíbàn.',
        exampleVi: 'Sau khi chuyển đến gần ga tàu điện ngầm, thời gian đi làm mỗi ngày của anh ấy giảm một nửa.',
      },
      {
        hanzi: '排放',
        pinyin: 'páifàng',
        meaning: 'xả thải, phát thải',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '减少排放', pinyin: 'jiǎnshǎo páifàng', vi: 'giảm lượng khí thải' },
          { zh: '尾气排放', pinyin: 'wěiqì páifàng', vi: 'khí thải phương tiện' },
        ],
        exampleZh: '推广电动车可以有效降低汽车尾气的排放。',
        examplePinyin: 'Tuīguǎng diàndòngchē kěyǐ yǒuxiào jiàngdī qìchē wěiqì de páifàng.',
        exampleVi: 'Khuyến khích sử dụng xe điện có thể giảm hiệu quả lượng khí thải từ ô tô.',
      },
      {
        hanzi: '优先',
        pinyin: 'yōuxiān',
        meaning: 'ưu tiên',
        pos: 'Phó từ / Tính từ',
        collocations: [
          { zh: '优先发展', pinyin: 'yōuxiān fāzhǎn', vi: 'ưu tiên phát triển' },
          { zh: '优先考虑', pinyin: 'yōuxiān kǎolǜ', vi: 'ưu tiên cân nhắc' },
        ],
        exampleZh: '很多大城市都在优先发展地铁和公交网络。',
        examplePinyin: 'Hěn duō dà chéngshì dōu zài yōuxiān fāzhǎn dìtiě hé gōngjiāo wǎngluò.',
        exampleVi: 'Nhiều thành phố lớn đều đang ưu tiên phát triển mạng lưới tàu điện ngầm và xe buýt.',
      },
      {
        hanzi: '停车',
        pinyin: 'tíngchē',
        meaning: 'đỗ xe, gửi xe',
        pos: 'Động từ',
        collocations: [
          { zh: '停车位', pinyin: 'tíngchēwèi', vi: 'chỗ đỗ xe' },
          { zh: '禁止停车', pinyin: 'jìnzhǐ tíngchē', vi: 'cấm đỗ xe' },
        ],
        exampleZh: '周末去商业街，最头疼的问题就是找不到停车位。',
        examplePinyin: 'Zhōumò qù shāngyèjiē, zuì tóuténg de wèntí jiùshì zhǎo búdào tíngchēwèi.',
        exampleVi: 'Cuối tuần đi phố mua sắm, vấn đề đau đầu nhất là không tìm thấy chỗ đỗ xe.',
      },
      {
        hanzi: '措施',
        pinyin: 'cuòshī',
        meaning: 'biện pháp',
        pos: 'Danh từ',
        collocations: [
          { zh: '采取措施', pinyin: 'cǎiqǔ cuòshī', vi: 'áp dụng biện pháp' },
          { zh: '有效措施', pinyin: 'yǒuxiào cuòshī', vi: 'biện pháp hiệu quả' },
        ],
        exampleZh: '为了改善道路安全，相关部门采取了一系列措施。',
        examplePinyin: 'Wèile gǎishàn dàolù ānquán, xiāngguān bùmén cǎiqǔ le yí xìliè cuòshī.',
        exampleVi: 'Để cải thiện an toàn đường bộ, cơ quan liên quan đã áp dụng một loạt biện pháp.',
      },
    ],
    grammar: [
      {
        pattern: '通过 + Phương thức / Biện pháp + (来) + Mục đích',
        title: 'Phương thức đạt mục tiêu với "通过"',
        explanation:
          '"通过" dẫn ra cách thức, biện pháp hoặc quá trình dùng để đạt được kết quả ở vế sau (có thể đi kèm "来" trước động từ mục đích).',
        examples: [
          {
            zh: '城市可以通过合理规划来缓解交通拥堵。',
            pinyin: 'Chéngshì kěyǐ tōngguò hélǐ guīhuà lái huǎnjiě jiāotōng yōngdǔ.',
            vi: 'Thành phố có thể thông qua quy hoạch hợp lý để giảm ùn tắc giao thông.',
          },
          {
            zh: '不少上班族通过坐地铁缩短了每天的通勤时间。',
            pinyin: 'Bù shǎo shàngbānzú tōngguò zuò dìtiě suōduǎn le měitiān de tōngqín shíjiān.',
            vi: 'Không ít người đi làm rút ngắn thời gian di chuyển mỗi ngày nhờ đi tàu điện ngầm.',
          },
        ],
        commonMistake:
          'Sau "通过" không dùng danh từ chỉ địa điểm không gian vật lý (ví dụ đi qua cửa thì dùng "经过"); "通过" nhấn mạnh phương thức hoặc trung gian.',
      },
      {
        pattern: '不仅 + A，而且 + B',
        title: 'Tăng tiến thông tin "Không những... mà còn..."',
        explanation:
          'Hai vế có cùng chủ ngữ thì chủ ngữ đứng trước "不仅"; hai vế khác chủ ngữ thì đặt "不仅" ở đầu câu trước chủ ngữ thứ nhất.',
        examples: [
          {
            zh: '地铁不仅速度很快，而且几乎不受天气影响。',
            pinyin: 'Dìtiě bùjǐn sùdù hěn kuài, érqiě jīhū bú shòu tiānqì yǐngxiǎng.',
            vi: 'Tàu điện ngầm không những tốc độ nhanh mà còn gần như không chịu ảnh hưởng của thời tiết.',
          },
          {
            zh: '增加换乘站点不仅方便了市民，而且减少了私家车排放。',
            pinyin: 'Zēngjiā huànchéng zhàndiǎn bùjǐn fāngbiàn le shìmín, érqiě jiǎnshǎo le sījiāchē páifàng.',
            vi: 'Tăng thêm ga chuyển tuyến không những tạo thuận tiện cho người dân mà còn giảm khí thải xe cá nhân.',
          },
        ],
        commonMistake:
          'Chú ý thứ tự logic: nội dung ở sau "而且" nên có mức độ mạnh hơn hoặc rộng hơn vế trước.',
      },
      {
        pattern: '越来越 + Tính từ / Động từ tâm lý',
        title: 'Xu hướng thay đổi liên tục',
        explanation:
          'Biểu thị một trạng thái hoặc mức độ không ngừng tăng lên theo thời gian.',
        examples: [
          {
            zh: '随着地铁网络覆盖更广，坐地铁的人越来越多了。',
            pinyin: 'Suízhe dìtiě wǎngluò fùgài gèng guǎng, zuò dìtiě de rén yuèláiyuè duō le.',
            vi: 'Cùng với mạng lưới tàu điện ngầm phủ rộng hơn, người đi tàu điện ngầm ngày càng đông.',
          },
          {
            zh: '市中心的停车位变得越来越紧张。',
            pinyin: 'Shìzhōngxīn de tíngchēwèi biànde yuèláiyuè jǐnzhāng.',
            vi: 'Chỗ đỗ xe ở trung tâm thành phố trở nên ngày càng khan hiếm.',
          },
        ],
        commonMistake:
          'Không đặt phó từ mức độ như "很", "非常" vào trước tính từ sau "越来越" (sai: 越来越很方便; đúng: 越来越方便).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Trên đường đi làm buổi sáng',
        speaker: '王涛',
        zh: '你今天怎么来得这么早？刚才那条路不是经常拥堵吗？',
        pinyin: 'Nǐ jīntiān zěnme lái de zhème zǎo? Gāngcái nà tiáo lù búshì jīngcháng yōngdǔ ma?',
        vi: 'Hôm nay sao bạn đến sớm thế? Đường kia chẳng phải hay kẹt xe lắm sao?',
      },
      {
        scene: 'Tình huống 1 · Trên đường đi làm buổi sáng',
        speaker: '许诺',
        zh: '我没开车，改成坐新开通的地铁线了，只换乘一次就到公司。',
        pinyin: 'Wǒ méi kāichē, gǎichéng zuò xīn kāitōng de dìtiěxiàn le, zhǐ huànchéng yícì jiù dào gōngsī.',
        vi: 'Mình không lái xe nữa, chuyển sang đi tuyến tàu điện ngầm mới mở rồi, chỉ đổi tuyến một lần là tới công ty.',
      },
      {
        scene: 'Tình huống 1 · Trên đường đi làm buổi sáng',
        speaker: '王涛',
        zh: '真方便！而且不用在市中心到处找停车位了。',
        pinyin: 'Zhēn fāngbiàn! Érqiě búyòng zài shìzhōngxīn dàochù zhǎo tíngchēwèi le.',
        vi: 'Tiện thật đấy! Lại không phải chạy khắp trung tâm tìm chỗ đỗ xe nữa.',
      },
      {
        scene: 'Tình huống 1 · Trên đường đi làm buổi sáng',
        speaker: '许诺',
        zh: '对啊，通勤时间从一小时缩短到了半小时，心情也轻松多了。',
        pinyin: 'Duì a, tōngqín shíjiān cóng yì xiǎoshí suōduǎn dào le bàn xiǎoshí, xīnqíng yě qīngsōng duō le.',
        vi: 'Đúng vậy, thời gian đi làm rút từ một tiếng xuống nửa tiếng, tâm trạng cũng nhẹ nhõm hơn hẳn.',
      },
      {
        scene: 'Tình huống 2 · Bàn về quy hoạch đô thị',
        speaker: '王涛',
        zh: '听说今年城市规划还会继续增加几个公交站点。',
        pinyin: 'Tīngshuō jīnnián chéngshì guīhuà hái huì jìxù zēngjiā jǐ gè gōngjiāo zhàndiǎn.',
        vi: 'Nghe nói quy hoạch đô thị năm nay sẽ tiếp tục bổ sung thêm mấy trạm xe buýt.',
      },
      {
        scene: 'Tình huống 2 · Bàn về quy hoạch đô thị',
        speaker: '许诺',
        zh: '是啊，优先发展公共交通是非常有效的措施，不仅能缓解拥堵，还能减少尾气排放。',
        pinyin: 'Shì a, yōuxiān fāzhǎn gōnggòng jiāotōng shì fēicháng yǒuxiào de cuòshī, bùjǐn néng huǎnjiě yōngdǔ, hái néng jiǎnshǎo wěiqì páifàng.',
        vi: 'Đúng thế, ưu tiên phát triển giao thông công cộng là biện pháp rất hiệu quả, không những giảm ùn tắc mà còn giảm khí thải xe.',
      },
      {
        scene: 'Tình huống 2 · Bàn về quy hoạch đô thị',
        speaker: '王涛',
        zh: '希望以后出门越来越顺畅，空气也能变得更好。',
        pinyin: 'Xīwàng yǐhòu chūmén yuèláiyuè shùnchàng, kōngqì yě néng biànde gèng hǎo.',
        vi: 'Mong rằng sau này ra đường ngày càng thông thoáng, không khí cũng trở nên trong lành hơn.',
      },
    ],
    readingPassage: {
      title: '更顺畅的城市出行',
      zh: '随着大城市人口不断增加，上下班高峰期的交通拥堵成了许多居民的烦恼。开车不仅容易堵在路上，到了目的地还常常找不到停车位。为了解决这一难题，很多城市正在通过科学规划，优先发展地铁和公交等公共交通网络。新增的站点和更方便的换乘设计，大大缩短了市民的通勤时间。同时，越来越多人开始选择绿色出行，这既缓解了道路压力，又减少了汽车尾气排放，让城市生活变得更舒适。',
      pinyin:
        'Suízhe dà chéngshì rénkǒu búduàn zēngjiā, shàngxiàbān gāofēngqī de jiāotōng yōngdǔ chéng le xǔduō jūmín de fánnǎo. Kāichē bùjǐn róngyì dǔ zài lùshang, dàole mùdìdì hái chángcháng zhǎo búdào tíngchēwèi. Wèile jiějué zhè yì nántí, hěn duō chéngshì zhèngzài tōngguò kēxué guīhuà, yōuxiān fāzhǎn dìtiě hé gōngjiāo děng gōnggòng jiāotōng wǎngluò. Xīnzēng de zhàndiǎn hé gèng fāngbiàn de huànchéng shèjì, dàdà suōduǎn le shìmín de tōngqín shíjiān. Tóngshí, yuèláiyuè duō rén kāishǐ xuǎnzé lǜsè chūxíng, zhè jì huǎnjiě le dàolù yālì, yòu jiǎnshǎo le qìchē wěiqì páifàng, ràng chéngshì shēnghuó biànde gèng shūshì.',
      vi: 'Cùng với dân số ở các thành phố lớn không ngừng tăng lên, tình trạng kẹt xe vào giờ cao điểm đi làm và tan làm trở thành nỗi phiền muộn của nhiều cư dân. Lái xe không chỉ dễ bị kẹt trên đường mà đến nơi còn thường xuyên không tìm được chỗ đỗ xe. Để giải quyết bài toán khó này, nhiều thành phố đang thông qua quy hoạch khoa học, ưu tiên phát triển mạng lưới giao thông công cộng như tàu điện ngầm và xe buýt. Các trạm dừng mới và thiết kế chuyển tuyến thuận tiện hơn đã rút ngắn đáng kể thời gian đi lại hằng ngày của người dân. Đồng thời, ngày càng nhiều người lựa chọn di chuyển xanh; điều này vừa giảm áp lực đường bộ vừa hạn chế khí thải ô tô, giúp cuộc sống đô thị trở nên thoải mái hơn.',
      questions: [
        {
          question: 'Theo bài đọc, lái xe đi làm ở thành phố lớn gặp phải những bất tiện nào?',
          options: [
            'Chi phí bảo dưỡng tàu điện ngầm quá cao',
            'Dễ bị kẹt xe trên đường và khó tìm chỗ đỗ xe khi đến nơi',
            'Không có ứng dụng xem bản đồ đường đi',
            'Tàu điện ngầm không cho phép đổi tuyến',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc nêu rõ: 开车不仅容易堵在路上，到了目的地还常常找不到停车位.',
        },
        {
          question: 'Lựa chọn "di chuyển xanh" (绿色出行) mang lại lợi ích gì được nhắc đến trong bài?',
          options: [
            'Xóa bỏ hoàn toàn mọi đèn tín hiệu giao thông',
            'Cho phép xây thêm nhiều bãi đỗ xe miễn phí',
            'Giảm áp lực đường bộ và giảm lượng khí thải ô tô',
            'Làm tăng số lượng xe cá nhân trong giờ cao điểm',
          ],
          answerIndex: 2,
          explanation: 'Bài đọc kết luận: 既缓解了道路压力，又减少了汽车尾气排放.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['规划', '计划'],
        pinyins: ['guīhuà', 'jìhuà'],
        difference:
          '"规划" thường dùng cho tầm nhìn dài hạn, quy mô lớn và mang tính tổng thể không gian/hệ thống (quy hoạch đô thị, định hướng nghề nghiệp 5 năm). "计划" dùng linh hoạt cho cả việc nhỏ hằng ngày lẫn dự định cá nhân ngắn hạn.',
        examples: [
          {
            zh: '市政部门正在讨论未来的交通规划。',
            pinyin: 'Shìzhèng bùmén zhèngzài tǎolùn wèilái de jiāotōng guīhuà.',
            vi: 'Cơ quan đô thị đang thảo luận về quy hoạch giao thông trong tương lai.',
          },
          {
            zh: '我计划明天早上六点起床去跑步。',
            pinyin: 'Wǒ jìhuà míngtiān zǎoshang liù diǎn qǐchuáng qù pǎobù.',
            vi: 'Tôi dự định sáng mai sáu giờ dậy đi chạy bộ.',
          },
        ],
      },
      {
        words: ['缓解', '解决'],
        pinyins: ['huǎnjiě', 'jiějué'],
        difference:
          '"缓解" nhấn mạnh làm dịu bớt, giảm mức độ căng thẳng hoặc áp lực (chưa nhất thiết hết hẳn). "解决" nhấn mạnh xử lý dứt điểm, tìm ra lời giải hoàn toàn cho vấn đề.',
        examples: [
          {
            zh: '增设公交专用道能缓解高峰期的拥堵。',
            pinyin: 'Zēngshè gōngjiāo zhuānyòngdào néng huǎnjiě gāofēngqī de yōngdǔ.',
            vi: 'Mở thêm làn ưu tiên xe buýt có thể giảm bớt ùn tắc giờ cao điểm.',
          },
          {
            zh: '经过讨论，他们终于解决了这个技术难题。',
            pinyin: 'Jīngguò tǎolùn, tāmen zhōngyú jiějué le zhège jìshù nántí.',
            vi: 'Sau khi thảo luận, họ cuối cùng đã giải quyết được bài toán kỹ thuật này.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Mạng lưới tàu điện ngầm và xe đạp công cộng ở Trung Quốc',
      titleZh: '地铁加共享单车',
      content:
        'Ở nhiều thành phố lớn của Trung Quốc như Bắc Kinh, Thượng Hải, Thâm Quyến hay Thành Đô, mô hình "地铁 + 共享单车" (tàu điện ngầm kết hợp xe đạp công cộng) đã giải quyết hiệu quả bài toán "最后一公里" (km cuối cùng) từ nhà ra ga tàu và từ ga đến văn phòng.',
      tips: [
        'Hầu hết các ga tàu điện ngầm lớn đều có thang máy và biển chỉ dẫn song ngữ rõ ràng, hỗ trợ thanh toán qua mã QR trên điện thoại.',
        'Trong giờ cao điểm (khoảng 7:30–9:00 và 17:30–19:00), các ga chuyển tuyến thường khá đông nên hãy đi sớm hơn một chút.',
        'Khi sử dụng xe đạp công cộng, cần đỗ đúng khu vực vạch trắng quy định để tránh làm cản trở người đi bộ.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp điền vào chỗ trống: 坐地铁去机场可以有效___高峰期的拥堵压力。',
        options: ['排放', '缓解', '换乘', '停车'],
        answerIndex: 1,
        explanation: '"缓解压力" là cụm cố định nghĩa là giảm bớt áp lực.',
      },
      {
        question: 'Hành động "换乘" có nghĩa là gì?',
        options: [
          'Mua vé tháng cho xe buýt',
          'Đỗ xe ở bãi gửi xe ngầm',
          'Chuyển từ tuyến xe hoặc tàu này sang tuyến khác',
          'Đi bộ qua cầu vượt dành cho người đi bộ',
        ],
        answerIndex: 2,
        explanation: '"换乘" nghĩa là chuyển tuyến, đổi phương tiện để tiếp tục hành trình.',
      },
      {
        question: 'Câu nào dùng ĐÚNG cấu trúc "越来越……"?',
        options: [
          '这条线路越来越很方便了。',
          '城市的公共汽车变得越来越干净了。',
          '越来越地铁站增加了。',
          '停车位越来越非常少。',
        ],
        answerIndex: 1,
        explanation: 'Không thêm "很" hoặc "非常" sau "越来越"; tính từ đặt ngay sau "越来越".',
      },
      {
        question: 'Từ "措施" mang nghĩa nào dưới đây?',
        options: ['Biện pháp', 'Khí thải', 'Nhà ga', 'Quy hoạch'],
        answerIndex: 0,
        explanation: '"措施" nghĩa là biện pháp (thường đi với động từ 采取).',
      },
      {
        question: 'Theo bài đọc, thiết kế chuyển tuyến thuận tiện giúp ích gì cho người dân?',
        options: [
          'Làm tăng số chỗ đỗ xe hơi',
          'Rút ngắn đáng kể thời gian đi lại hằng ngày',
          'Giảm chiều dài của toàn bộ mạng lưới đường bộ',
          'Khiến mọi người chỉ đi làm vào cuối tuần',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc nêu rõ: 新增的站点和更方便的换乘设计，大大缩短了市民的通勤时间.',
      },
    ],
  },

  // ==================== BÀI 14 ====================
  {
    id: 'hsk4-u14',
    level: 4,
    unit: 14,
    chapter: 3,
    chapterTitle: 'Xã hội hiện đại & Văn hóa',
    title: 'Bảo vệ động vật hoang dã',
    titleZh: '保护野生动物就是保护我们自己',
    titlePinyin: 'Bǎohù yěshēng dòngwù jiùshì bǎohù wǒmen zìjǐ',
    description:
      'Tìm hiểu vai trò của thiên nhiên và hệ sinh thái; luyện các cấu trúc 一旦……就……, ……与……息息相关 và 只有……才…….',
    vocabulary: [
      {
        hanzi: '野生',
        pinyin: 'yěshēng',
        meaning: 'hoang dã',
        pos: 'Tính từ',
        collocations: [
          { zh: '野生动物', pinyin: 'yěshēng dòngwù', vi: 'động vật hoang dã' },
          { zh: '野生植物', pinyin: 'yěshēng zhíwù', vi: 'thực vật hoang dã' },
        ],
        exampleZh: '我们应该让野生动物在自然环境中自由生活。',
        examplePinyin: 'Wǒmen yīnggāi ràng yěshēng dòngwù zài zìrán huánjìng zhōng zìyóu shēnghuó.',
        exampleVi: 'Chúng ta nên để động vật hoang dã sống tự do trong môi trường tự nhiên.',
      },
      {
        hanzi: '动物',
        pinyin: 'dòngwù',
        meaning: 'động vật',
        pos: 'Danh từ',
        collocations: [
          { zh: '珍稀动物', pinyin: 'zhēnxī dòngwù', vi: 'động vật quý hiếm' },
          { zh: '保护动物', pinyin: 'bǎohù dòngwù', vi: 'bảo vệ động vật' },
        ],
        exampleZh: '每种动物在自然界里都有自己独特的作用。',
        examplePinyin: 'Měi zhǒng dòngwù zài zìránjiè lǐ dōu yǒu zìjǐ dútè de zuòyòng.',
        exampleVi: 'Mỗi loài động vật trong tự nhiên đều có vai trò riêng của mình.',
      },
      {
        hanzi: '保护',
        pinyin: 'bǎohù',
        meaning: 'bảo vệ',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '保护环境', pinyin: 'bǎohù huánjìng', vi: 'bảo vệ môi trường' },
          { zh: '自然保护区', pinyin: 'zìrán bǎohùqū', vi: 'khu bảo tồn thiên nhiên' },
        ],
        exampleZh: '当地政府建立了一个很大的自然保护区。',
        examplePinyin: 'Dāngdì zhèngfǔ jiànlì le yí gè hěn dà de zìrán bǎohùqū.',
        exampleVi: 'Chính quyền địa phương đã xây dựng một khu bảo tồn thiên nhiên rất lớn.',
      },
      {
        hanzi: '栖息',
        pinyin: 'qīxī',
        meaning: 'cư trú, sinh sống (loài vật)',
        pos: 'Động từ',
        collocations: [
          { zh: '栖息地', pinyin: 'qīxīdì', vi: 'môi trường sống, nơi cư trú' },
          { zh: '栖息繁殖', pinyin: 'qīxī fánzhí', vi: 'cư trú và sinh sản' },
        ],
        exampleZh: '这片湿地是许多鸟类过冬的栖息地。',
        examplePinyin: 'Zhè piàn shīdì shì xǔduō niǎolèi guòdōng de qīxīdì.',
        exampleVi: 'Vùng đất ngập nước này là nơi trú ngụ qua mùa đông của rất nhiều loài chim.',
      },
      {
        hanzi: '灭绝',
        pinyin: 'mièjué',
        meaning: 'tuyệt chủng',
        pos: 'Động từ',
        collocations: [
          { zh: '濒临灭绝', pinyin: 'bīnlín mièjué', vi: 'đứng trước nguy cơ tuyệt chủng' },
          { zh: '彻底灭绝', pinyin: 'chèdǐ mièjué', vi: 'tuyệt chủng hoàn toàn' },
        ],
        exampleZh: '如果不加保护，一些珍稀物种可能在不久的将来灭绝。',
        examplePinyin: 'Rúguǒ bù jiā bǎohù, yìxiē zhēnxī wùzhǒng kěnéng zài bùjiǔ de jiānglái mièjué.',
        exampleVi: 'Nếu không được bảo vệ, một số loài quý hiếm có thể tuyệt chủng trong tương lai gần.',
      },
      {
        hanzi: '森林',
        pinyin: 'sēnlín',
        meaning: 'rừng rậm',
        pos: 'Danh từ',
        collocations: [
          { zh: '原始森林', pinyin: 'yuánshǐ sēnlín', vi: 'rừng nguyên sinh' },
          { zh: '保护森林', pinyin: 'bǎohù sēnlín', vi: 'bảo vệ rừng' },
        ],
        exampleZh: '大面积的森林为野生动物提供了食物和安全的家。',
        examplePinyin: 'Dà miànjī de sēnlín wèi yěshēng dòngwù tígōng le shíwù hé ānquán de jiā.',
        exampleVi: 'Diện tích rừng rộng lớn cung cấp thức ăn và mái nhà an toàn cho động vật hoang dã.',
      },
      {
        hanzi: '破坏',
        pinyin: 'pòhuài',
        meaning: 'phá hoại, hủy hoại',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '破坏环境', pinyin: 'pòhuài huánjìng', vi: 'phá hoại môi trường' },
          { zh: '破坏平衡', pinyin: 'pòhuài pínghéng', vi: 'phá vỡ sự cân bằng' },
        ],
        exampleZh: '乱砍树木会严重破坏当地的生态环境。',
        examplePinyin: 'Luàn kǎn shùmù huì yánzhòng pòhuài dāngdì de shēngtài huánjìng.',
        exampleVi: 'Chặt cây bừa bãi sẽ phá hoại nghiêm trọng môi trường sinh thái địa phương.',
      },
      {
        hanzi: '平衡',
        pinyin: 'pínghéng',
        meaning: 'cân bằng',
        pos: 'Danh từ / Tính từ / Động từ',
        collocations: [
          { zh: '生态平衡', pinyin: 'shēngtài pínghéng', vi: 'cân bằng sinh thái' },
          { zh: '保持平衡', pinyin: 'bǎochí pínghéng', vi: 'giữ sự cân bằng' },
        ],
        exampleZh: '保持生态平衡对人类和动物都非常重要。',
        examplePinyin: 'Bǎochí shēngtài pínghéng duì rénlèi hé dòngwù dōu fēicháng zhòngyào.',
        exampleVi: 'Duy trì cân bằng sinh thái rất quan trọng đối với cả con người lẫn động vật.',
      },
      {
        hanzi: '自然',
        pinyin: 'zìrán',
        meaning: 'tự nhiên, thiên nhiên',
        pos: 'Danh từ / Tính từ',
        collocations: [
          { zh: '大自然', pinyin: 'dàzìrán', vi: 'thiên nhiên rộng lớn' },
          { zh: '自然环境', pinyin: 'zìrán huánjìng', vi: 'môi trường tự nhiên' },
        ],
        exampleZh: '人类应该学会尊重自然，而不是去征服自然。',
        examplePinyin: 'Rénlèi yīnggāi xuéhuì zūnzhòng zìrán, ér búshì qù zhēngfú zìrán.',
        exampleVi: 'Con người nên học cách tôn trọng thiên nhiên, chứ không phải đi chinh phục thiên nhiên.',
      },
      {
        hanzi: '繁殖',
        pinyin: 'fánzhí',
        meaning: 'sinh sản, nhân giống',
        pos: 'Động từ',
        collocations: [
          { zh: '人工繁殖', pinyin: 'réngōng fánzhí', vi: 'nhân giống nhân tạo' },
          { zh: '自然繁殖', pinyin: 'zìrán fánzhí', vi: 'sinh sản tự nhiên' },
        ],
        exampleZh: '春天是许多野生动物繁殖的季节。',
        examplePinyin: 'Chūntiān shì xǔduō yěshēng dòngwù fánzhí de jìjié.',
        exampleVi: 'Mùa xuân là mùa sinh sản của rất nhiều loài động vật hoang dã.',
      },
      {
        hanzi: '禁止',
        pinyin: 'jìnzhǐ',
        meaning: 'cấm, nghiêm cấm',
        pos: 'Động từ',
        collocations: [
          { zh: '严厉禁止', pinyin: 'yánlì jìnzhǐ', vi: 'nghiêm cấm' },
          { zh: '禁止买卖', pinyin: 'jìnzhǐ mǎimài', vi: 'cấm mua bán' },
        ],
        exampleZh: '法律明确禁止非法捕猎和买卖野生动物。',
        examplePinyin: 'Fǎlǜ míngquè jìnzhǐ fēifǎ bǔliè hé mǎimài yěshēng dòngwù.',
        exampleVi: 'Pháp luật cấm rõ ràng việc săn bắt và mua bán trái phép động vật hoang dã.',
      },
      {
        hanzi: '数量',
        pinyin: 'shùliàng',
        meaning: 'số lượng',
        pos: 'Danh từ',
        collocations: [
          { zh: '数量减少', pinyin: 'shùliàng jiǎnshǎo', vi: 'số lượng sụt giảm' },
          { zh: '数量增加', pinyin: 'shùliàng zēngjiā', vi: 'số lượng tăng lên' },
        ],
        exampleZh: '经过多年努力，大熊猫的野外数量已经明显增加。',
        examplePinyin: 'Jīngguò duōnián nǔlì, dàxióngmāo de yěwài shùliàng yǐjīng míngxiǎn zēngjiā.',
        exampleVi: 'Sau nhiều năm nỗ lực, số lượng gấu trúc ngoài tự nhiên đã tăng lên rõ rệt.',
      },
    ],
    grammar: [
      {
        pattern: '一旦 + Tình huống xảy ra，就 + Hậu quả chắc chắn',
        title: 'Hậu quả tức thì "Một khi... thì..."',
        explanation:
          'Nhấn mạnh chỉ cần điều kiện ở vế đầu xuất hiện thì kết quả (thường là nghiêm trọng hoặc khó đảo ngược) ở vế sau sẽ lập tức xảy ra.',
        examples: [
          {
            zh: '一个物种一旦灭绝，就再也无法恢复了。',
            pinyin: 'Yí gè wùzhǒng yídàn mièjué, jiù zài yě wúfǎ huīfù le.',
            vi: 'Một loài sinh vật một khi đã tuyệt chủng thì không bao giờ có thể khôi phục được nữa.',
          },
          {
            zh: '森林一旦遭到破坏，许多动物就会失去栖息地。',
            pinyin: 'Sēnlín yídàn zāodào pòhuài, xǔduō dòngwù jiù huì shīqù qīxīdì.',
            vi: 'Rừng một khi bị phá hoại thì rất nhiều động vật sẽ mất nơi sinh sống.',
          },
        ],
        commonMistake:
          'Không dùng "一旦" để diễn tả một việc đã xảy ra một lần cụ thể trong quá khứ (như "昨天我一旦到家"); "一旦" chỉ dùng cho giả định hoặc quy luật chung.',
      },
      {
        pattern: 'A + 与 / 和 + B + 息息相关',
        title: 'Mối liên hệ mật thiết',
        explanation:
          'Thành ngữ "息息相关" nghĩa là gắn bó chặt chẽ, ảnh hưởng qua lại lẫn nhau như hơi thở. Dùng rất hay trong bài viết nghị luận về môi trường, xã hội.',
        examples: [
          {
            zh: '野生动物的生存与人类的未来息息相关。',
            pinyin: 'Yěshēng dòngwù de shēngcún yǔ rénlèi de wèilái xīxī-xiāngguān.',
            vi: 'Sự sinh tồn của động vật hoang dã gắn bó mật thiết với tương lai của con người.',
          },
          {
            zh: '空气质量与每个人的身体健康息息相关。',
            pinyin: 'Kōngqì zhìliàng yǔ měi gè rén de shēntǐ jiànkāng xīxī-xiāngguān.',
            vi: 'Chất lượng không khí có liên hệ chặt chẽ với sức khỏe của mỗi người.',
          },
        ],
        commonMistake:
          'Không viết "A 息息相关 B"; bắt buộc có giới từ "与" hoặc "和" nối hai đối tượng trước cụm "息息相关".',
      },
      {
        pattern: '只有 + Điều kiện duy nhất，才 + Kết quả',
        title: 'Điều kiện cần "Chỉ có... mới..."',
        explanation:
          'Nhấn mạnh điều kiện nêu sau "只有" là điều kiện không thể thiếu để đạt được kết quả sau "才".',
        examples: [
          {
            zh: '只有大家都拒绝购买野生动物制品，才能从根本上减少伤害。',
            pinyin: 'Zhǐyǒu dàjiā dōu jùjué gòumǎi yěshēng dòngwù zhìpǐn, cái néng cóng gēnběn shàng jiǎnshǎo shānghài.',
            vi: 'Chỉ có khi mọi người đều từ chối mua sản phẩm từ động vật hoang dã thì mới giảm được tổn hại tận gốc.',
          },
          {
            zh: '只有保护好森林和河流，动物的数量才能慢慢恢复。',
            pinyin: 'Zhǐyǒu bǎohù hǎo sēnlín hé héliú, dòngwù de shùliàng cái néng mànmàn huīfù.',
            vi: 'Chỉ khi bảo vệ tốt rừng và sông suối thì số lượng động vật mới có thể dần phục hồi.',
          },
        ],
        commonMistake:
          'Phân biệt "只有……才……" (điều kiện cần duy nhất) với "只要……就……" (chỉ cần là đủ). Không ghép lẫn "只有……就……".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Xem phim tài liệu về thiên nhiên',
        speaker: '刘萌',
        zh: '你看这部纪录片，好多野生动物的栖息地都因为砍伐森林而变小了。',
        pinyin: 'Nǐ kàn zhè bù jìlùpiàn, hǎo duō yěshēng dòngwù de qīxīdì dōu yīnwèi kǎnfá sēnlín ér biànxiǎo le.',
        vi: 'Bạn xem bộ phim tài liệu này đi, nơi cư trú của rất nhiều loài động vật hoang dã đều bị thu hẹp vì nạn chặt rừng.',
      },
      {
        scene: 'Tình huống 1 · Xem phim tài liệu về thiên nhiên',
        speaker: '郑凯',
        zh: '是啊，真让人难过。生态环境一旦遭到破坏，它们的数量就会迅速减少。',
        pinyin: 'Shì a, zhēn ràng rén nánguò. Shēngtài huánjìng yídàn zāodào pòhuài, tāmen de shùliàng jiù huì xùnsù jiǎnshǎo.',
        vi: 'Đúng thế, buồn thật đấy. Môi trường sinh thái một khi bị phá hoại thì số lượng của chúng sẽ giảm rất nhanh.',
      },
      {
        scene: 'Tình huống 1 · Xem phim tài liệu về thiên nhiên',
        speaker: '刘萌',
        zh: '听说现在不少国家都建立了自然保护区，还严厉禁止非法捕猎。',
        pinyin: 'Tīngshuō xiànzài bù shǎo guójiā dōu jiànlì le zìrán bǎohùqū, hái yánlì jìnzhǐ fēifǎ bǔliè.',
        vi: 'Nghe nói bây giờ nhiều nước đều xây dựng khu bảo tồn thiên nhiên và nghiêm cấm săn bắt trái phép.',
      },
      {
        scene: 'Tình huống 1 · Xem phim tài liệu về thiên nhiên',
        speaker: '郑凯',
        zh: '这样很好，再加上科学的繁殖研究，一些快要灭绝的动物终于有了希望。',
        pinyin: 'Zhèyàng hěn hǎo, zài jiāshàng kēxué de fánzhí yánjiū, yìxiē kuàiyào mièjué de dòngwù zhōngyú yǒu le xīwàng.',
        vi: 'Thế thì tốt quá, cộng thêm nghiên cứu nhân giống khoa học, một số loài sắp tuyệt chủng cuối cùng cũng có hy vọng.',
      },
      {
        scene: 'Tình huống 2 · Chúng ta có thể làm gì?',
        speaker: '刘萌',
        zh: '作为普通人，我们平时能为保护动物做些什么呢？',
        pinyin: 'Zuòwéi pǔtōngrén, wǒmen píngshí néng wèi bǎohù dòngwù zuò xiē shénme ne?',
        vi: 'Là người bình thường, hằng ngày chúng ta có thể làm gì để bảo vệ động vật nhỉ?',
      },
      {
        scene: 'Tình huống 2 · Chúng ta có thể làm gì?',
        speaker: '郑凯',
        zh: '首先不买野生动物制品，去郊外旅游时不乱扔垃圾，也不打扰它们休息。',
        pinyin: 'Shǒuxiān bù mǎi yěshēng dòngwù zhìpǐn, qù jiāowài lǚyóu shí bù luàn rēng lājī, yě bù dǎrǎo tāmen xiūxi.',
        vi: 'Trước hết không mua sản phẩm từ động vật hoang dã, khi đi du lịch ngoại ô không xả rác bừa bãi và cũng không quấy rầy chúng nghỉ ngơi.',
      },
      {
        scene: 'Tình huống 2 · Chúng ta có thể làm gì?',
        speaker: '刘萌',
        zh: '没错，保护生态平衡与我们每个人的生活都息息相关。',
        pinyin: 'Méicuò, bǎochí shēngtài pínghéng yǔ wǒmen měi gè rén de shēnghuó dōu xīxī-xiāngguān.',
        vi: 'Đúng vậy, bảo vệ cân bằng sinh thái gắn bó mật thiết với cuộc sống của mỗi người chúng ta.',
      },
    ],
    readingPassage: {
      title: '守护共同的家园',
      zh: '地球不只是人类的家园，也是无数野生动物生活的地方。然而在过去几十年里，由于森林面积减少和环境被破坏，许多动物失去了栖息地，数量不断下降，甚至面临灭绝的危险。其实，自然界是一个整体，每种生命都与其他生物息息相关。某种动物一旦消失，整个生态平衡就会受到影响，最终受损的还是人类自己。只有通过禁止非法买卖、建立保护区并帮助动物恢复繁殖，我们才能让大自然重新充满生机。',
      pinyin:
        'Dìqiú bù zhǐ shì rénlèi de jiāyuán, yě shì wúshù yěshēng dòngwù shēnghuó de dìfang. Rán’ér zài guòqù jǐ shí nián lǐ, yóuyú sēnlín miànjī jiǎnshǎo hé huánjìng bèi pòhuài, xǔduō dòngwù shīqù le qīxīdì, shùliàng búduàn xiàjiàng, shènzhì miànlín mièjué de wēixiǎn. Qíshí, zìránjiè shì yí gè zhěngtǐ, měi zhǒng shēngmìng dōu yǔ qítā shēngwù xīxī-xiāngguān. Mǒu zhǒng dòngwù yídàn xiāoshī, zhěnggè shēngtài pínghéng jiù huì shòudào yǐngxiǎng, zuìzhōng shòusǔn de háishi rénlèi zìjǐ. Zhǐyǒu tōngguò jìnzhǐ fēifǎ mǎimài, jiànlì bǎohùqū bìng bāngzhù dòngwù huīfù fánzhí, wǒmen cái néng ràng dàzìrán chóngxīn chōngmǎn shēngjī.',
      vi: 'Trái đất không chỉ là ngôi nhà của loài người mà còn là nơi sinh sống của vô số loài động vật hoang dã. Tuy nhiên trong mấy chục năm qua, do diện tích rừng thu hẹp và môi trường bị phá hoại, nhiều loài động vật đã mất nơi cư trú, số lượng liên tục sụt giảm, thậm chí đối mặt nguy cơ tuyệt chủng. Thật ra, thế giới tự nhiên là một thể thống nhất, mỗi sự sống đều gắn bó mật thiết với các loài sinh vật khác. Một loài động vật nào đó một khi biến mất, toàn bộ cân bằng sinh thái sẽ chịu ảnh hưởng, và cuối cùng bên chịu thiệt vẫn chính là con người. Chỉ bằng cách cấm mua bán trái phép, lập khu bảo tồn và giúp động vật phục hồi sinh sản, chúng ta mới có thể khiến thiên nhiên tràn đầy sức sống trở lại.',
      questions: [
        {
          question: 'Theo bài đọc, nguyên nhân nào khiến nhiều loài động vật đối mặt nguy cơ tuyệt chủng?',
          options: [
            'Do động vật không thích sống trong rừng rậm',
            'Do diện tích rừng giảm và môi trường bị phá hoại làm mất nơi cư trú',
            'Do có quá nhiều khu bảo tồn thiên nhiên',
            'Do khí hậu ở mọi nơi đều giống nhau',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc nêu rõ: 由于森林面积减少和环境被破坏，许多动物失去了栖息地，数量不断下降，甚至面临灭绝的危险.',
        },
        {
          question: 'Vì sao bài đọc nói bảo vệ động vật hoang dã cũng là bảo vệ con người?',
          options: [
            'Vì một loài biến mất sẽ làm ảnh hưởng cân bằng sinh thái và cuối cùng con người chịu thiệt',
            'Vì động vật hoang dã có thể làm việc thay con người',
            'Vì rừng không cần cây xanh để phát triển',
            'Vì chỉ có con người mới biết xây nhà',
          ],
          answerIndex: 0,
          explanation: 'Tất cả sự sống trong tự nhiên đều gắn bó mật thiết; nếu cân bằng sinh thái bị phá vỡ, cuối cùng loài người cũng bị ảnh hưởng.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['保护', '保存'],
        pinyins: ['bǎohù', 'bǎocún'],
        difference:
          '"保护" nhấn mạnh che chở, giữ an toàn để tránh bị tổn hại (bảo vệ động vật, bảo vệ môi trường, bảo vệ sức khỏe). "保存" nhấn mạnh lưu giữ, cất giữ nguyên vẹn không để mất hoặc hỏng (lưu tệp tin, bảo quản thực phẩm).',
        examples: [
          {
            zh: '我们每个人都有义务保护野生动物。',
            pinyin: 'Wǒmen měi gè rén dōu yǒu yìwù bǎohù yěshēng dòngwù.',
            vi: 'Mỗi người chúng ta đều có nghĩa vụ bảo vệ động vật hoang dã.',
          },
          {
            zh: '这些照片记录了珍贵瞬间，要好好保存。',
            pinyin: 'Zhèxiē zhàopiàn jìlù le zhēnguì shùnjiān, yào hǎohǎo bǎocún.',
            vi: 'Những bức ảnh này ghi lại khoảnh khắc quý giá, cần giữ gìn cẩn thận.',
          },
        ],
      },
      {
        words: ['禁止', '阻止'],
        pinyins: ['jìnzhǐ', 'zǔzhǐ'],
        difference:
          '"禁止" nhấn mạnh dùng quy định, luật lệ không cho phép thực hiện (cấm). "阻止" nhấn mạnh hành động can ngăn trực tiếp khi ai đó đang hoặc sắp làm một việc (ngăn cản).',
        examples: [
          {
            zh: '自然保护区内严格禁止生火和乱扔垃圾。',
            pinyin: 'Zìrán bǎohùqū nèi yángé jìnzhǐ shēnghuǒ hé luàn rēng lājī.',
            vi: 'Trong khu bảo tồn thiên nhiên nghiêm cấm nhóm lửa và xả rác bừa bãi.',
          },
          {
            zh: '管理员及时上前阻止了游客给猴子喂食。',
            pinyin: 'Guǎnlǐyuán jíshí shàngqián zǔzhǐ le yóukè gěi hóuzi wèishí.',
            vi: 'Nhân viên quản lý kịp thời tiến lên ngăn du khách cho khỉ ăn.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Thành công bảo tồn gấu trúc lớn tại Trung Quốc',
      titleZh: '大熊猫保护的启示',
      content:
        'Gấu trúc lớn (大熊猫) từng đứng trước nguy cơ tuyệt chủng rất cao vì mất môi trường sống là rừng trúc. Nhờ hàng chục năm xây dựng hệ thống khu bảo tồn liên thông, trồng lại rừng trúc và áp dụng nghiên cứu nhân giống hiện đại, tình trạng của gấu trúc lớn đã được hạ mức cảnh báo từ "nguy cấp" xuống "dễ bị tổn thương" vào năm 2016.',
      tips: [
        'Ngày 3/3 hằng năm là Ngày Động vật hoang dã Thế giới (世界野生动植物日) nhằm nâng cao ý thức cộng đồng.',
        'Khi đi tham quan vườn thú hoặc khu sinh thái, không gõ kính, không chiếu đèn flash và không tự ý cho thú ăn.',
        'Chuyển từ câu "没有买卖就没有杀害" (không có mua bán thì không có giết hại) thành thói quen tiêu dùng hằng ngày.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp: 这片湿地是候鸟重要的___。',
        options: ['森林', '栖息地', '平衡', '数量'],
        answerIndex: 1,
        explanation: '"栖息地" nghĩa là nơi sinh sống, cư trú của động vật.',
      },
      {
        question: 'Câu nào sử dụng đúng cặp liên từ "只有……才……"?',
        options: [
          '只有保护好环境，才能保持生态平衡。',
          '只有保护好环境，就能保持生态平衡。',
          '只有森林破坏了，所以动物少了。',
          '只有人类，也动物住在地球上。',
        ],
        answerIndex: 0,
        explanation: '"只有" luôn đi cùng "才" ở vế sau để nêu điều kiện cần duy nhất.',
      },
      {
        question: 'Từ "灭绝" có nghĩa tiếng Việt là gì?',
        options: ['Sinh sản mạnh', 'Tuyệt chủng', 'Di cư xa', 'Phục hồi nhanh'],
        answerIndex: 1,
        explanation: '"灭绝" nghĩa là tuyệt chủng, biến mất hoàn toàn.',
      },
      {
        question: 'Điền cụm từ phù hợp: 保护大自然与我们的未来___。',
        options: ['濒临灭绝', '严厉禁止', '息息相关', '自然繁殖'],
        answerIndex: 2,
        explanation: '"息息相关" nghĩa là gắn bó mật thiết, liên quan chặt chẽ với nhau.',
      },
      {
        question: 'Theo bài học, từ nào mang nghĩa "phá hoại, hủy hoại"?',
        options: ['保护', '破坏', '繁殖', '平衡'],
        answerIndex: 1,
        explanation: '"破坏" nghĩa là phá hoại, làm hỏng (ví dụ: 破坏环境).',
      },
    ],
  },

  // ==================== BÀI 15 ====================
  {
    id: 'hsk4-u15',
    level: 4,
    unit: 15,
    chapter: 3,
    chapterTitle: 'Xã hội hiện đại & Văn hóa',
    title: 'Phong tục cưới hỏi & Lễ nghi',
    titleZh: '各地的婚礼风俗各有特色',
    titlePinyin: 'Gèdì de hūnlǐ fēngsú gè yǒu tèsè',
    description:
      'Khám phá nghi lễ cưới hỏi truyền thống và hiện đại ở các vùng miền với cấu trúc 各有……, 除了……以外 và 象征着…….',
    vocabulary: [
      {
        hanzi: '婚礼',
        pinyin: 'hūnlǐ',
        meaning: 'lễ cưới, đám cưới',
        pos: 'Danh từ',
        collocations: [
          { zh: '举行婚礼', pinyin: 'jǔxíng hūnlǐ', vi: 'tổ chức lễ cưới' },
          { zh: '参加婚礼', pinyin: 'cānjiā hūnlǐ', vi: 'tham dự đám cưới' },
        ],
        exampleZh: '他们打算下个月在海边举行一场简单的婚礼。',
        examplePinyin: 'Tāmen dǎsuàn xià gè yuè zài hǎibiān jǔxíng yì chǎng jiǎndān de hūnlǐ.',
        exampleVi: 'Họ dự định tháng sau sẽ tổ chức một lễ cưới giản dị bên bờ biển.',
      },
      {
        hanzi: '仪式',
        pinyin: 'yíshì',
        meaning: 'nghi lễ, nghi thức',
        pos: 'Danh từ',
        collocations: [
          { zh: '传统仪式', pinyin: 'chuántǒng yíshì', vi: 'nghi lễ truyền thống' },
          { zh: '仪式感', pinyin: 'yíshìgǎn', vi: 'cảm giác trang trọng' },
        ],
        exampleZh: '虽然现在的婚礼更轻松，但重要的仪式依然保留了下来。',
        examplePinyin: 'Suīrán xiànzài de hūnlǐ gèng qīngsōng, dàn zhòngyào de yíshì yīrán bǎoliú le xiàlái.',
        exampleVi: 'Tuy lễ cưới hiện nay nhẹ nhàng hơn, nhưng những nghi thức quan trọng vẫn được giữ lại.',
      },
      {
        hanzi: '传统',
        pinyin: 'chuántǒng',
        meaning: 'truyền thống',
        pos: 'Danh từ / Tính từ',
        collocations: [
          { zh: '传统风俗', pinyin: 'chuántǒng fēngsú', vi: 'phong tục truyền thống' },
          { zh: '传统服装', pinyin: 'chuántǒng fúzhuāng', vi: 'trang phục truyền thống' },
        ],
        exampleZh: '新娘特意选了一件红色刺绣的传统礼服。',
        examplePinyin: 'Xīnniáng tèyì xuǎn le yí jiàn hóngsè cìxiù de chuántǒng lǐfú.',
        exampleVi: 'Cô dâu đặc biệt chọn một bộ lễ phục truyền thống thêu màu đỏ.',
      },
      {
        hanzi: '祝福',
        pinyin: 'zhùfú',
        meaning: 'chúc phúc, lời chúc tốt đẹp',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '送上祝福', pinyin: 'sòngshàng zhùfú', vi: 'gửi lời chúc phúc' },
          { zh: '诚挚祝福', pinyin: 'chéngzhì zhùfú', vi: 'lời chúc chân thành' },
        ],
        exampleZh: '大家纷纷举杯，为新婚夫妇送上美好的祝福。',
        examplePinyin: 'Dàjiā fēnfēn jǔbēi, wèi xīnhūn fūfù sòngshàng měihǎo de zhùfú.',
        exampleVi: 'Mọi người cùng nâng ly, gửi những lời chúc tốt đẹp đến đôi vợ chồng mới cưới.',
      },
      {
        hanzi: '喜庆',
        pinyin: 'xǐqìng',
        meaning: 'vui vẻ, mang không khí mừng vui',
        pos: 'Tính từ',
        collocations: [
          { zh: '喜庆气氛', pinyin: 'xǐqìng qìfēn', vi: 'không khí mừng vui' },
          { zh: '颜色喜庆', pinyin: 'yánsè xǐqìng', vi: 'màu sắc tươi vui may mắn' },
        ],
        exampleZh: '房间里贴满了红纸剪的“双喜”，看起来非常喜庆。',
        examplePinyin: 'Fángjiān lǐ tiēmǎn le hóngzhǐ jiǎn de “shuāngxǐ”, kàn qǐlái fēicháng xǐqìng.',
        exampleVi: 'Trong phòng dán đầy chữ song hỷ cắt từ giấy đỏ, trông rất vui tươi.',
      },
      {
        hanzi: '邀请',
        pinyin: 'yāoqǐng',
        meaning: 'mời, lời mời',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '邀请函', pinyin: 'yāoqǐnghán', vi: 'thiệp mời' },
          { zh: '受邀参加', pinyin: 'shòuyāo cānjiā', vi: 'được mời tham dự' },
        ],
        exampleZh: '昨天我收到了大学同学的婚礼邀请函。',
        examplePinyin: 'Zuótiān wǒ shōudào le dàxué tóngxué de hūnlǐ yāoqǐnghán.',
        exampleVi: 'Hôm qua tôi nhận được thiệp mời đám cưới của bạn đại học.',
      },
      {
        hanzi: '亲戚',
        pinyin: 'qīnqi',
        meaning: 'họ hàng, bà con',
        pos: 'Danh từ',
        collocations: [
          { zh: '亲戚朋友', pinyin: 'qīnqi péngyou', vi: 'họ hàng bạn bè' },
          { zh: '远方亲戚', pinyin: 'yuǎnfāng qīnqi', vi: 'họ hàng ở xa' },
        ],
        exampleZh: '婚礼那天，许多多年不见的亲戚都聚到了一起。',
        examplePinyin: 'Hūnlǐ nà tiān, xǔduō duōnián bújiàn de qīnqi dōu jùdào le yìqǐ.',
        exampleVi: 'Hôm đám cưới, rất nhiều họ hàng lâu năm không gặp đều tề tựu bên nhau.',
      },
      {
        hanzi: '礼金',
        pinyin: 'lǐjīn',
        meaning: 'tiền mừng',
        pos: 'Danh từ',
        collocations: [
          { zh: '包礼金', pinyin: 'bāo lǐjīn', vi: 'bỏ phong bì tiền mừng' },
          { zh: '随礼金', pinyin: 'suí lǐjīn', vi: 'mừng tiền cưới' },
        ],
        exampleZh: '参加朋友婚礼时，人们习惯把礼金装进红色的信封里。',
        examplePinyin: 'Cānjiā péngyou hūnlǐ shí, rénmen xíguàn bǎ lǐjīn zhuāngjìn hóngsè de xìnfēng lǐ.',
        exampleVi: 'Khi đi dự đám cưới bạn bè, mọi người quen bỏ tiền mừng vào phong bì màu đỏ.',
      },
      {
        hanzi: '热闹',
        pinyin: 'rènao',
        meaning: 'nhộn nhịp, náo nhiệt',
        pos: 'Tính từ / Động từ',
        collocations: [
          { zh: '非常热闹', pinyin: 'fēicháng rènao', vi: 'rất nhộn nhịp' },
          { zh: '凑热闹', pinyin: 'còu rènao', vi: 'góp vui, hùa theo không khí đông vui' },
        ],
        exampleZh: '迎亲队伍一到门口，院子里立刻变得热闹起来。',
        examplePinyin: 'Yíngqīn duìwu yí dào ménkǒu, yuànzi lǐ lìkè biànde rènao qǐlái.',
        exampleVi: 'Đoàn đón dâu vừa đến cửa, trong sân lập tức trở nên náo nhiệt hẳn lên.',
      },
      {
        hanzi: '吉祥',
        pinyin: 'jíxiáng',
        meaning: 'may mắn, tốt lành',
        pos: 'Tính từ',
        collocations: [
          { zh: '吉祥话', pinyin: 'jíxiánghuà', vi: 'lời chúc tốt lành' },
          { zh: '寓意吉祥', pinyin: 'yùyì jíxiáng', vi: 'mang ý nghĩa may mắn' },
        ],
        exampleZh: '红色在很多地区都代表着喜庆和吉祥。',
        examplePinyin: 'Hóngsè zài hěn duō dìqū dōu dàibiǎo zhe xǐqìng hé jíxiáng.',
        exampleVi: 'Màu đỏ ở nhiều vùng đều tượng trưng cho niềm vui và điều may mắn.',
      },
      {
        hanzi: '敬茶',
        pinyin: 'jìngchá',
        meaning: 'dâng trà (nghi lễ cưới)',
        pos: 'Động từ',
        collocations: [
          { zh: '向父母敬茶', pinyin: 'xiàng fùmǔ jìngchá', vi: 'dâng trà cho cha mẹ' },
          { zh: '敬茶仪式', pinyin: 'jìngchá yíshì', vi: 'nghi lễ dâng trà' },
        ],
        exampleZh: '新人向双方父母敬茶，表达感恩和尊重。',
        examplePinyin: 'Xīnrén xiàng shuāngfāng fùmǔ jìngchá, biǎodá gǎn’ēn hé zūnzhòng.',
        exampleVi: 'Cô dâu chú rể dâng trà cho cha mẹ hai bên để bày tỏ lòng biết ơn và kính trọng.',
      },
      {
        hanzi: '讲究',
        pinyin: 'jiǎngjiu',
        meaning: 'chú trọng, kỹ lưỡng',
        pos: 'Động từ / Tính từ',
        collocations: [
          { zh: '很有讲究', pinyin: 'hěn yǒu jiǎngjiu', vi: 'rất có quy tắc, rất cầu kỳ' },
          { zh: '讲究礼仪', pinyin: 'jiǎngjiu lǐyí', vi: 'chú trọng lễ nghi' },
        ],
        exampleZh: '关于婚礼的日期和座位安排，老一辈通常比较讲究。',
        examplePinyin: 'Guānyú hūnlǐ de rìqī hé zuòwèi ānpái, lǎoyíbèi tōngcháng bǐjiào jiǎngjiu.',
        exampleVi: 'Về ngày cưới và cách sắp xếp chỗ ngồi, thế hệ lớn tuổi thường khá kỹ lưỡng.',
      },
    ],
    grammar: [
      {
        pattern: 'Chủ ngữ số nhiều + 各有 + Danh từ (特色 / 优点 / 讲究)',
        title: 'Mỗi nơi / mỗi bên đều có nét riêng',
        explanation:
          '"各有" nghĩa là "mỗi bên đều có...", dùng để chỉ sự đa dạng giữa các địa phương, con người hoặc phương án mà không đánh giá bên nào hơn kém.',
        examples: [
          {
            zh: '各地的婚礼风俗各有特色，都非常热闹。',
            pinyin: 'Gèdì de hūnlǐ fēngsú gè yǒu tèsè, dōu fēicháng rènao.',
            vi: 'Phong tục cưới hỏi ở các nơi đều có nét đặc sắc riêng, tất cả đều rất náo nhiệt.',
          },
          {
            zh: '中式婚礼和西式婚礼各有优点，年轻人可以根据喜好选择。',
            pinyin: 'Zhōngshì hūnlǐ hé xīshì hūnlǐ gè yǒu yōudiǎn, niánqīngrén kěyǐ gēnjù xǐhào xuǎnzé.',
            vi: 'Đám cưới kiểu Trung và kiểu Tây mỗi kiểu đều có ưu điểm riêng, người trẻ có thể chọn theo sở thích.',
          },
        ],
        commonMistake:
          'Không dùng "各有" với chủ ngữ số ít (một sự vật); chủ ngữ phải có từ hai đối tượng hoặc mang nghĩa tập hợp ("各地", "大家", "两者").',
      },
      {
        pattern: '除了 + A + (以外)，还 / 也 + B',
        title: 'Bổ sung thông tin "Ngoài... ra còn..."',
        explanation:
          'Dùng để cộng thêm yếu tố B bên cạnh yếu tố A. Khi muốn loại trừ A thì vế sau dùng "都 + phủ định" hoặc chỉ nêu phần còn lại.',
        examples: [
          {
            zh: '婚礼上除了向父母敬茶以外，还有许多有趣的互动环节。',
            pinyin: 'Hūnlǐ shàng chúle xiàng fùmǔ jìngchá yǐwài, hái yǒu xǔduō yǒuqù de hùdòng huánjié.',
            vi: 'Trong đám cưới ngoài nghi lễ dâng trà cho cha mẹ ra, còn có nhiều phần giao lưu thú vị.',
          },
          {
            zh: '除了礼金以外，很多人还会准备一份贴心的祝福卡片。',
            pinyin: 'Chúle lǐjīn yǐwài, hěn duō rén hái huì zhǔnbèi yí fèn tiēxīn de zhùfú kǎpiàn.',
            vi: 'Ngoài tiền mừng ra, nhiều người còn chuẩn bị một tấm thiệp chúc phúc chu đáo.',
          },
        ],
        commonMistake:
          'Nếu muốn diễn tả ý bao gồm (bổ sung), phải dùng "还" hoặc "也" ở vế sau; không bỏ sót từ nối này khiến câu dễ gây hiểu nhầm thành loại trừ.',
      },
      {
        pattern: 'A + 象征着 + B',
        title: 'Biểu thị ý nghĩa tượng trưng',
        explanation:
          '"象征着" dùng để giải thích ý nghĩa văn hóa, tinh thần ẩn sau một màu sắc, con số, vật phẩm hoặc nghi thức nào đó.',
        examples: [
          {
            zh: '红色在传统婚礼中象征着幸福和吉祥。',
            pinyin: 'Hóngsè zài chuántǒng hūnlǐ zhōng xiàngzhēng zhe xìngfú hé jíxiáng.',
            vi: 'Màu đỏ trong lễ cưới truyền thống tượng trưng cho hạnh phúc và may mắn.',
          },
          {
            zh: '双数金额的礼金象征着成双成对的美好愿望。',
            pinyin: 'Shuāngshù jīn’é de lǐjīn xiàngzhēng zhe chéngshuāng-chéngduì de měihǎo yuànwàng.',
            vi: 'Số tiền mừng là số chẵn tượng trưng cho lời chúc tốt đẹp có đôi có cặp.',
          },
        ],
        commonMistake:
          '"象征" đi trực tiếp với tân ngữ trừu tượng (may mắn, tình yêu, hòa bình); không dùng cho nghĩa đại diện chức vụ (khi đó dùng "代表").',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chuẩn bị đi dự đám cưới',
        speaker: '陈露',
        zh: '明天就是林浩的婚礼了，我收到了他的电子邀请函。',
        pinyin: 'Míngtiān jiùshì Lín Hào de hūnlǐ le, wǒ shōudào le tā de diànzǐ yāoqǐnghán.',
        vi: 'Ngày mai là đám cưới của Lâm Hạo rồi, mình nhận được thiệp mời điện tử của cậu ấy rồi.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị đi dự đám cưới',
        speaker: '吴杰',
        zh: '听说他这次办的是传统中式婚礼，应该会特别热闹和喜庆。',
        pinyin: 'Tīngshuō tā zhè cì bàn de shì chuántǒng Zhōngshì hūnlǐ, yīnggāi huì tèbié rènao hé xǐqìng.',
        vi: 'Nghe nói lần này cậu ấy tổ chức đám cưới truyền thống kiểu Trung, chắc sẽ rất náo nhiệt và vui tươi.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị đi dự đám cưới',
        speaker: '陈露',
        zh: '对了，我还是第一次参加这种婚礼，礼金和穿着有什么讲究吗？',
        pinyin: 'Duì le, wǒ háishi dì-yī cì cānjiā zhè zhǒng hūnlǐ, lǐjīn hé chuānzhuó yǒu shénme jiǎngjiu ma?',
        vi: 'À đúng rồi, mình mới đi dự kiểu đám cưới này lần đầu, tiền mừng và trang phục có điều gì cần chú ý không?',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị đi dự đám cưới',
        speaker: '吴杰',
        zh: '衣服穿得整洁大方就行，礼金最好选个双数，象征着吉祥如意。',
        pinyin: 'Yīfu chuān de zhěngjié dàfāng jiù xíng, lǐjīn zuìhǎo xuǎn gè shuāngshù, xiàngzhēng zhe jíxiáng rúyì.',
        vi: 'Quần áo mặc gọn gàng lịch sự là được, tiền mừng tốt nhất chọn số chẵn, tượng trưng cho mọi điều may mắn như ý.',
      },
      {
        scene: 'Tình huống 2 · Kể về các nghi lễ thú vị',
        speaker: '陈露',
        zh: '除了吃饭聊天以外，婚礼上还有哪些重要仪式？',
        pinyin: 'Chúle chīfàn liáotiān yǐwài, hūnlǐ shàng hái yǒu nǎxiē zhòngyào yíshì?',
        vi: 'Ngoài ăn uống trò chuyện ra, trong đám cưới còn có những nghi lễ quan trọng nào?',
      },
      {
        scene: 'Tình huống 2 · Kể về các nghi lễ thú vị',
        speaker: '吴杰',
        zh: '最感人的是向双方父母敬茶，亲戚朋友们也会在旁边送上祝福。',
        pinyin: 'Zuì gǎnrén de shì xiàng shuāngfāng fùmǔ jìngchá, qīnqi péngyoumen yě huì zài pángbiān sòngshàng zhùfú.',
        vi: 'Cảm động nhất là nghi lễ dâng trà cho cha mẹ hai bên, họ hàng bạn bè cũng đứng bên cạnh gửi lời chúc phúc.',
      },
      {
        scene: 'Tình huống 2 · Kể về các nghi lễ thú vị',
        speaker: '陈露',
        zh: '各地风俗各有特色，听你一说我明天更期待去体验一下了。',
        pinyin: 'Gèdì fēngsú gè yǒu tèsè, tīng nǐ yì shuō wǒ míngtiān gèng qīdài qù tǐyàn yíxià le.',
        vi: 'Phong tục mỗi nơi đều có nét riêng, nghe bạn kể xong ngày mai mình càng mong chờ được trải nghiệm.',
      },
    ],
    readingPassage: {
      title: '传统与现代交融的婚礼',
      zh: '中国幅员辽阔，各地的婚礼风俗各有特色。不过无论是南方还是北方，传统婚礼都非常注重喜庆和热闹的氛围。红色装饰、剪纸和吉祥话随处可见，象征着对新婚生活的美好祝愿。婚礼当天，除了邀请亲戚朋友聚餐、随礼金送上祝福以外，向父母敬茶也是十分讲究的重要仪式，表达了晚辈的感谢与尊重。如今不少年轻人会把传统和现代结合起来，既保留了温暖的家庭礼仪，又让整个过程更加轻松自然。',
      pinyin:
        'Zhōngguó fúyuán liáokuò, gèdì de hūnlǐ fēngsú gè yǒu tèsè. Búguò wúlùn shì nánfāng háishi běifāng, chuántǒng hūnlǐ dōu fēicháng zhùzhòng xǐqìng hé rènao de fēnwéi. Hóngsè zhuāngshì, jiǎnzhǐ hé jíxiánghuà suíchù-kějiàn, xiàngzhēng zhe duì xīnhūn shēnghuó de měihǎo zhùyuàn. Hūnlǐ dàngtiān, chúle yāoqǐng qīnqi péngyou jùcān, suí lǐjīn sòngshàng zhùfú yǐwài, xiàng fùmǔ jìngchá yě shì shífēn jiǎngjiu de zhòngyào yíshì, biǎodá le wǎnbèi de gǎnxiè yǔ zūnzhòng. Rújīn bù shǎo niánqīngrén huì bǎ chuántǒng hé xiàndài jiéhé qǐlái, jì bǎoliú le wēnnuǎn de jiātíng lǐyí, yòu ràng zhěnggè guòchéng gèngjiā qīngsōng zìrán.',
      vi: 'Trung Quốc đất rộng người đông, phong tục cưới hỏi ở mỗi nơi đều có nét đặc sắc riêng. Tuy vậy dù là miền Nam hay miền Bắc, lễ cưới truyền thống đều rất coi trọng bầu không khí vui tươi và náo nhiệt. Đồ trang trí màu đỏ, giấy cắt và những lời chúc tốt lành có thể thấy ở khắp nơi, tượng trưng cho lời chúc đẹp đẽ dành cho cuộc sống hôn nhân mới. Vào ngày cưới, ngoài mời họ hàng bạn bè dự tiệc và mừng tiền gửi lời chúc phúc ra, việc dâng trà cho cha mẹ cũng là một nghi lễ quan trọng rất được chú trọng, thể hiện lòng biết ơn và kính trọng của con cháu. Hiện nay nhiều bạn trẻ kết hợp yếu tố truyền thống với hiện đại, vừa giữ được lễ nghi gia đình ấm áp, vừa khiến buổi lễ nhẹ nhàng và tự nhiên hơn.',
      questions: [
        {
          question: 'Theo bài đọc, nghi lễ dâng trà cho cha mẹ mang ý nghĩa gì?',
          options: [
            'Kiểm tra xem trà có ngon hay không',
            'Thể hiện lòng biết ơn và kính trọng của thế hệ con cháu',
            'Thay thế cho việc mời họ hàng đi dự tiệc',
            'Tượng trưng cho việc không cần giữ truyền thống nữa',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc nói rõ: 向父母敬茶……表达了晚辈的感谢与尊重.',
        },
        {
          question: 'Xu hướng tổ chức đám cưới của nhiều người trẻ hiện nay là gì?',
          options: [
            'Bỏ hoàn toàn mọi nghi lễ gia đình',
            'Chỉ tổ chức cho hai người mà không mời ai',
            'Kết hợp nét truyền thống ấm áp với sự nhẹ nhàng, tự nhiên của hiện đại',
            'Sao chép giống hệt một kiểu duy nhất ở mọi tỉnh thành',
          ],
          answerIndex: 2,
          explanation: 'Bài đọc nêu rõ người trẻ 把传统和现代结合起来，既保留了温暖的家庭礼仪，又让整个过程更加轻松自然.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['婚礼', '婚姻'],
        pinyins: ['hūnlǐ', 'hūnyīn'],
        difference:
          '"婚礼" chỉ cụ thể buổi lễ tổ chức kết hôn (diễn ra trong ngày cưới). "婚姻" chỉ quan hệ hoặc cuộc sống vợ chồng kéo dài sau khi kết hôn.',
        examples: [
          {
            zh: '他们的婚礼在一家充满阳光的花园里举行。',
            pinyin: 'Tāmen de hūnlǐ zài yì jiā chōngmǎn yángguāng de huāyuán lǐ jǔxíng.',
            vi: 'Đám cưới của họ được tổ chức tại một khu vườn ngập tràn ánh nắng.',
          },
          {
            zh: '幸福的婚姻需要两个人互相理解和支持。',
            pinyin: 'Xìngfú de hūnyīn xūyào liǎng gè rén hùxiāng lǐjiě hé zhīchí.',
            vi: 'Cuộc sống hôn nhân hạnh phúc cần hai người thấu hiểu và ủng hộ lẫn nhau.',
          },
        ],
      },
      {
        words: ['讲究', '注意'],
        pinyins: ['jiǎngjiu', 'zhùyì'],
        difference:
          '"讲究" nhấn mạnh sự kỹ lưỡng, cầu kỳ, có gu hoặc theo quy tắc thẩm mỹ/lễ nghi nhất định. "注意" nghĩa rộng hơn, chỉ việc để tâm, cẩn thận quan sát hoặc tuân thủ.',
        examples: [
          {
            zh: '她对泡茶的水温非常讲究。',
            pinyin: 'Tā duì pàochá de shuǐwēn fēicháng jiǎngjiu.',
            vi: 'Cô ấy rất kỹ lưỡng về nhiệt độ nước khi pha trà.',
          },
          {
            zh: '参加活动时请注意保管好随身物品。',
            pinyin: 'Cānjiā huódòng shí qǐng zhùyì bǎoguǎn hǎo suíshēn wùpǐn.',
            vi: 'Khi tham gia hoạt động xin chú ý giữ kỹ đồ dùng cá nhân.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Con số may mắn trong tiền mừng cưới',
      titleZh: '礼金中的数字文化',
      content:
        'Khi đi dự đám cưới ở Trung Quốc, tiền mừng (礼金 / 份子钱) thường được chọn là các con số chẵn mang ý nghĩa đẹp như 200, 600, 666, 800 hoặc 1000 tệ, tránh số 4 vì phát âm gần giống từ không may mắn. Nếu là người thân ở xa không thể đến dự, nhiều người sẽ nhờ bạn gửi phong bì kèm lời chúc.',
      tips: [
        'Phong bì tiền mừng nên là màu đỏ, ghi rõ tên người mừng ở góc dưới để cô dâu chú rể dễ ghi nhớ.',
        'Trong đám cưới truyền thống có nghi lễ "改口" — sau khi dâng trà, cô dâu và chú rể bắt đầu gọi cha mẹ chồng/vợ là "爸爸、妈妈".',
        'Khi đi dự tiệc cưới nên đến đúng giờ, nói lời chúc ngắn gọn và tránh mặc đồ toàn trắng hoặc toàn đen để phù hợp không khí vui tươi.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp điền vào chỗ trống: 收到朋友的婚礼___后，我立刻订了机票。',
        options: ['仪式', '邀请函', '祝福', '风俗'],
        answerIndex: 1,
        explanation: '"婚礼邀请函" nghĩa là thiệp mời đám cưới.',
      },
      {
        question: 'Từ "喜庆" thường dùng để miêu tả điều gì?',
        options: [
          'Không khí vui tươi, rộn ràng trong ngày lễ hoặc đám cưới',
          'Cảm giác hồi hộp trước kỳ thi',
          'Sự yên tĩnh tuyệt đối trong thư viện',
          'Tình trạng giao thông đông đúc giờ tan làm',
        ],
        answerIndex: 0,
        explanation: '"喜庆" miêu tả màu sắc hoặc bầu không khí mừng vui, tốt lành.',
      },
      {
        question: 'Câu nào dùng đúng cấu trúc "除了……以外，还……"?',
        options: [
          '除了亲戚以外，他还邀请了很多大学同学。',
          '除了亲戚以外，只邀请了他哥哥。',
          '除了敬茶，但是也有吃蛋糕。',
          '除了红色，不象征着吉祥。',
        ],
        answerIndex: 0,
        explanation: 'Câu A bổ sung thêm nhóm đối tượng thứ hai đúng với nghĩa "ngoài... ra còn...".',
      },
      {
        question: 'Ở nhiều vùng của Trung Quốc, tiền mừng cưới thường chọn số chẵn để biểu thị ý nghĩa gì?',
        options: [
          'Để dễ chia cho khách mời',
          'Tượng trưng cho lời chúc có đôi có cặp, may mắn tốt lành',
          'Vì ngân hàng không phát hành tờ tiền lẻ',
          'Để tránh phải viết thiệp chúc phúc',
        ],
        answerIndex: 1,
        explanation: 'Số chẵn mang ý nghĩa "成双成对" (có đôi có cặp) và điều tốt lành.',
      },
      {
        question: 'Từ "讲究" trong câu "办婚礼很有讲究" có nghĩa là gì?',
        options: [
          'Rất tốn kém',
          'Rất nhanh gọn',
          'Có nhiều quy tắc, rất kỹ lưỡng',
          'Không cần chú ý gì cả',
        ],
        answerIndex: 2,
        explanation: '"有讲究" nghĩa là có nhiều điểm cần chú trọng, đòi hỏi sự kỹ lưỡng.',
      },
    ],
  },

  // ==================== BÀI 16 ====================
  {
    id: 'hsk4-u16',
    level: 4,
    unit: 16,
    chapter: 4,
    chapterTitle: 'Tư duy, Sáng tạo & Trách nhiệm',
    title: 'Làm việc nhóm & Phân công',
    titleZh: '明确分工能让团队合作更顺利',
    titlePinyin: 'Míngquè fēngōng néng ràng tuánduì hézuò gèng shùnlì',
    description:
      'Học cách phân công, phối hợp và báo cáo tiến độ trong đội nhóm với cấu trúc 让……更……, 只要……就…… và 各司其职 / 围绕…….',
    vocabulary: [
      {
        hanzi: '明确',
        pinyin: 'míngquè',
        meaning: 'rõ ràng, xác định rõ',
        pos: 'Tính từ / Động từ',
        collocations: [
          { zh: '明确分工', pinyin: 'míngquè fēngōng', vi: 'phân công rõ ràng' },
          { zh: '目标明确', pinyin: 'mùbiāo míngquè', vi: 'mục tiêu rõ ràng' },
        ],
        exampleZh: '项目开始前，我们必须先明确每个人的职责。',
        examplePinyin: 'Xiàngmù kāishǐ qián, wǒmen bìxū xiān míngquè měi gè rén de zhízé.',
        exampleVi: 'Trước khi dự án bắt đầu, chúng ta phải xác định rõ trách nhiệm của từng người trước.',
      },
      {
        hanzi: '分工',
        pinyin: 'fēngōng',
        meaning: 'phân công công việc',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '合理分工', pinyin: 'hélǐ fēngōng', vi: 'phân công hợp lý' },
          { zh: '分工合作', pinyin: 'fēngōng hézuò', vi: 'phân công hợp tác' },
        ],
        exampleZh: '大家分工明确，只用两天就完成了全部任务。',
        examplePinyin: 'Dàjiā fēngōng míngquè, zhǐ yòng liǎng tiān jiù wánchéng le quánbù rènwu.',
        exampleVi: 'Mọi người phân công rõ ràng, chỉ mất hai ngày là hoàn thành toàn bộ nhiệm vụ.',
      },
      {
        hanzi: '团队',
        pinyin: 'tuánduì',
        meaning: 'đội nhóm, tập thể',
        pos: 'Danh từ',
        collocations: [
          { zh: '团队精神', pinyin: 'tuánduì jīngshén', vi: 'tinh thần đồng đội' },
          { zh: '加入团队', pinyin: 'jiārù tuánduì', vi: 'gia nhập đội nhóm' },
        ],
        exampleZh: '一个优秀的团队懂得发挥每个成员的优势。',
        examplePinyin: 'Yí gè yōuxiù de tuánduì dǒngde fāhuī měi gè chéngyuán de yōushì.',
        exampleVi: 'Một đội nhóm xuất sắc biết cách phát huy thế mạnh của từng thành viên.',
      },
      {
        hanzi: '合作',
        pinyin: 'hézuò',
        meaning: 'hợp tác',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '团队合作', pinyin: 'tuánduì hézuò', vi: 'hợp tác nhóm' },
          { zh: '愉快合作', pinyin: 'yúkuài hézuò', vi: 'hợp tác vui vẻ' },
        ],
        exampleZh: '跨部门合作时，保持信息畅通尤为重要。',
        examplePinyin: 'Kuà bùmén hézuò shí, bǎochí xìnxī chàngtōng yóuwéi zhòngyào.',
        exampleVi: 'Khi hợp tác liên phòng ban, giữ thông tin thông suốt đặc biệt quan trọng.',
      },
      {
        hanzi: '协调',
        pinyin: 'xiétiáo',
        meaning: 'điều phối, phối hợp hài hòa',
        pos: 'Động từ / Tính từ',
        collocations: [
          { zh: '协调时间', pinyin: 'xiétiáo shíjiān', vi: 'điều phối thời gian' },
          { zh: '协调工作', pinyin: 'xiétiáo gōngzuò', vi: 'điều phối công việc' },
        ],
        exampleZh: '组长负责协调各小组的进度，确保按时交付。',
        examplePinyin: 'Zǔzhǎng fùzé xiétiáo gè xiǎozǔ de jìndù, quèbǎo ànshí jiāofù.',
        exampleVi: 'Trưởng nhóm phụ trách điều phối tiến độ các tiểu nhóm để đảm bảo bàn giao đúng hạn.',
      },
      {
        hanzi: '目标',
        pinyin: 'mùbiāo',
        meaning: 'mục tiêu',
        pos: 'Danh từ',
        collocations: [
          { zh: '共同目标', pinyin: 'gòngtóng mùbiāo', vi: 'mục tiêu chung' },
          { zh: '实现目标', pinyin: 'shíxiàn mùbiāo', vi: 'thực hiện mục tiêu' },
        ],
        exampleZh: '只有朝着同一个目标努力，团队才能走得更远。',
        examplePinyin: 'Zhǐyǒu cháozhe tóng yí gè mùbiāo nǔlì, tuánduì cái néng zǒu de gèng yuǎn.',
        exampleVi: 'Chỉ khi cùng hướng về một mục tiêu mà nỗ lực thì đội nhóm mới có thể đi xa hơn.',
      },
      {
        hanzi: '贡献',
        pinyin: 'gòngxiàn',
        meaning: 'đóng góp',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '做出贡献', pinyin: 'zuòchū gòngxiàn', vi: 'đóng góp công sức' },
          { zh: '重要贡献', pinyin: 'zhòngyào gòngxiàn', vi: 'đóng góp quan trọng' },
        ],
        exampleZh: '这次活动成功举办，每个人都做出了自己的贡献。',
        examplePinyin: 'Zhè cì huódòng chénggōng jǔbàn, měi gè rén dōu zuòchū le zìjǐ de gòngxiàn.',
        exampleVi: 'Sự kiện lần này tổ chức thành công, mỗi người đều đã đóng góp phần sức của mình.',
      },
      {
        hanzi: '发挥',
        pinyin: 'fāhuī',
        meaning: 'phát huy',
        pos: 'Động từ',
        collocations: [
          { zh: '发挥特长', pinyin: 'fāhuī tècháng', vi: 'phát huy sở trường' },
          { zh: '充分发挥', pinyin: 'chōngfèn fāhuī', vi: 'phát huy tối đa' },
        ],
        exampleZh: '合理安排岗位能让员工充分发挥自己的特长。',
        examplePinyin: 'Hélǐ ānpái gǎngwèi néng ràng yuángōng chōngfèn fāhuī zìjǐ de tècháng.',
        exampleVi: 'Sắp xếp vị trí hợp lý giúp nhân viên phát huy tối đa sở trường của bản thân.',
      },
      {
        hanzi: '商量',
        pinyin: 'shāngliang',
        meaning: 'bàn bạc, thảo luận',
        pos: 'Động từ',
        collocations: [
          { zh: '一起商量', pinyin: 'yìqǐ shāngliang', vi: 'cùng bàn bạc' },
          { zh: '商量方案', pinyin: 'shāngliang fāng’àn', vi: 'bàn bạc phương án' },
        ],
        exampleZh: '遇到意见不同的时候，我们可以坐下来好好商量。',
        examplePinyin: 'Yùdào yìjiàn bùtóng de shíhou, wǒmen kěyǐ zuò xiàlái hǎohǎo shāngliang.',
        exampleVi: 'Khi gặp ý kiến khác nhau, chúng ta có thể ngồi xuống bàn bạc tử tế.',
      },
      {
        hanzi: '汇报',
        pinyin: 'huìbào',
        meaning: 'báo cáo',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '汇报进度', pinyin: 'huìbào jìndù', vi: 'báo cáo tiến độ' },
          { zh: '定期汇报', pinyin: 'dìngqī huìbào', vi: 'báo cáo định kỳ' },
        ],
        exampleZh: '每周五下午，大家都要向负责人汇报工作进度。',
        examplePinyin: 'Měi zhōuwǔ xiàwǔ, dàjiā dōu yào xiàng fùzérén huìbào gōngzuò jìndù.',
        exampleVi: 'Chiều thứ Sáu hàng tuần, mọi người đều phải báo cáo tiến độ công việc cho người phụ trách.',
      },
      {
        hanzi: '配合',
        pinyin: 'pèihé',
        meaning: 'phối hợp, cộng tác',
        pos: 'Động từ',
        collocations: [
          { zh: '互相配合', pinyin: 'hùxiāng pèihé', vi: 'phối hợp lẫn nhau' },
          { zh: '密切配合', pinyin: 'mìqiè pèihé', vi: 'phối hợp chặt chẽ' },
        ],
        exampleZh: '设计师和工程师密切配合，终于按时上线了产品。',
        examplePinyin: 'Shèjìshī hé gōngchéngshī mìqiè pèihé, zhōngyú ànshí shàngxiàn le chǎnpǐn.',
        exampleVi: 'Nhà thiết kế và kỹ sư phối hợp chặt chẽ, cuối cùng đã ra mắt sản phẩm đúng hạn.',
      },
      {
        hanzi: '统一',
        pinyin: 'tǒngyī',
        meaning: 'thống nhất',
        pos: 'Động từ / Tính từ',
        collocations: [
          { zh: '统一标准', pinyin: 'tǒngyī biāozhǔn', vi: 'thống nhất tiêu chuẩn' },
          { zh: '意见统一', pinyin: 'yìjiàn tǒngyī', vi: 'ý kiến thống nhất' },
        ],
        exampleZh: '为了提高效率，我们先统一了文件的命名格式。',
        examplePinyin: 'Wèile tígāo xiàolǜ, wǒmen xiān tǒngyī le wénjiàn de mìngmíng géshì.',
        exampleVi: 'Để nâng cao hiệu suất, chúng ta thống nhất định dạng đặt tên tệp trước.',
      },
    ],
    grammar: [
      {
        pattern: '围绕 + Chủ đề / Mục tiêu + Động từ',
        title: 'Xoay quanh trọng tâm với "围绕"',
        explanation:
          '"围绕" nghĩa là "xoay quanh", dùng để chỉ nội dung thảo luận, kế hoạch hoặc hành động luôn tập trung vào một chủ đề hay mục tiêu trung tâm.',
        examples: [
          {
            zh: '今天的会议主要围绕下季度的分工方案展开讨论。',
            pinyin: 'Jīntiān de huìyì zhǔyào wéirào xià jìdù de fēngōng fāng’àn zhǎnkāi tǎolùn.',
            vi: 'Cuộc họp hôm nay chủ yếu xoay quanh phương án phân công quý tới.',
          },
          {
            zh: '大家要围绕共同目标去协调资源。',
            pinyin: 'Dàjiā yào wéirào gòngtóng mùbiāo qù xiétiáo zīyuán.',
            vi: 'Mọi người cần xoay quanh mục tiêu chung để điều phối nguồn lực.',
          },
        ],
        commonMistake:
          'Trong nghĩa bóng (bàn luận xoay quanh vấn đề), sau "围绕" thường là danh từ trừu tượng như 目标, 问题, 主题, đi kèm động từ như 讨论, 开展, 进行.',
      },
      {
        pattern: '只要 + Điều kiện đủ，就 + Kết quả',
        title: 'Điều kiện đủ "Chỉ cần... là..."',
        explanation:
          'Nhấn mạnh chỉ cần thỏa mãn điều kiện nêu sau "只要" thì kết quả phía sau sẽ dễ dàng đạt được.',
        examples: [
          {
            zh: '只要大家分工明确、互相配合，任务就一定能按时完成。',
            pinyin: 'Zhǐyào dàjiā fēngōng míngquè, hùxiāng pèihé, rènwu jiù yídìng néng ànshí wánchéng.',
            vi: 'Chỉ cần mọi người phân công rõ ràng, phối hợp với nhau thì nhiệm vụ nhất định sẽ hoàn thành đúng hạn.',
          },
          {
            zh: '只要把目标说清楚，团队合作就会顺畅很多。',
            pinyin: 'Zhǐyào bǎ mùbiāo shuō qīngchu, tuánduì hézuò jiù huì shùnchàng hěn duō.',
            vi: 'Chỉ cần nói rõ mục tiêu thì sự hợp tác nhóm sẽ suôn sẻ hơn nhiều.',
          },
        ],
        commonMistake:
          'Không ghép "只要……才……"; "只要" đi với "就", còn "只有" đi với "才".',
      },
      {
        pattern: '先……，然后……，最后……',
        title: 'Trình tự thực hiện công việc',
        explanation:
          'Chuỗi từ nối kinh điển giúp trình bày quy trình, kế hoạch hoặc báo cáo tiến độ rõ ràng, mạch lạc từng bước.',
        examples: [
          {
            zh: '我们先商量统一标准，然后分组执行，最后集中汇报结果。',
            pinyin: 'Wǒmen xiān shāngliang tǒngyī biāozhǔn, ránhòu fēnzǔ zhíxíng, zuìhòu jízhōng huìbào jiéguǒ.',
            vi: 'Chúng ta bàn bạc thống nhất tiêu chuẩn trước, sau đó chia nhóm thực hiện, cuối cùng tập trung báo cáo kết quả.',
          },
          {
            zh: '开会时先听取各组困难，然后协调解决办法。',
            pinyin: 'Kāihuì shí xiān tīngqǔ gè zǔ kùnnan, ránhòu xiétiáo jiějué bànfǎ.',
            vi: 'Khi họp hãy lắng nghe khó khăn của từng nhóm trước, sau đó điều phối cách giải quyết.',
          },
        ],
        commonMistake:
          'Tránh lặp lại "然后……然后……" quá nhiều lần trong cùng một đoạn báo cáo; nên xen kẽ "接着", "之后" hoặc "最后".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Phân công nhiệm vụ dự án mới',
        speaker: '黄敏',
        zh: '这次活动只剩两周时间了，我们先围绕共同目标明确一下分工吧。',
        pinyin: 'Zhè cì huódòng zhǐ shèng liǎng zhōu shíjiān le, wǒmen xiān wéirào gòngtóng mùbiāo míngquè yíxià fēngōng ba.',
        vi: 'Sự kiện lần này chỉ còn hai tuần thôi, chúng ta xoay quanh mục tiêu chung phân công rõ ràng trước nhé.',
      },
      {
        scene: 'Tình huống 1 · Phân công nhiệm vụ dự án mới',
        speaker: '宋扬',
        zh: '好呀，你擅长写文案，负责宣传；我来联系场地和协调时间。',
        pinyin: 'Hǎo ya, nǐ shàncháng xiě wén’àn, fùzé xuānchuán; wǒ lái liánxì chǎngdì hé xiétiáo shíjiān.',
        vi: 'Được đấy, bạn giỏi viết nội dung thì phụ trách tuyên truyền; mình sẽ liên hệ địa điểm và điều phối thời gian.',
      },
      {
        scene: 'Tình huống 1 · Phân công nhiệm vụ dự án mới',
        speaker: '黄敏',
        zh: '那设计海报的部分呢？让小周负责是不是最能发挥她的特长？',
        pinyin: 'Nà shèjì hǎibào de bùfen ne? Ràng Xiǎo Zhōu fùzé shì búshì zuì néng fāhuī tā de tècháng?',
        vi: 'Vậy phần thiết kế áp phích thì sao? Để Tiểu Châu phụ trách có phải sẽ phát huy tốt nhất sở trường của bạn ấy không?',
      },
      {
        scene: 'Tình huống 1 · Phân công nhiệm vụ dự án mới',
        speaker: '宋扬',
        zh: '完全同意！一会儿我们三个人一起商量，先统一视觉风格。',
        pinyin: 'Wánquán tóngyì! Yìhuǐr wǒmen sān gè rén yìqǐ shāngliang, xiān tǒngyī shìjué fēnggé.',
        vi: 'Hoàn toàn đồng ý! Lát nữa ba chúng ta cùng bàn bạc, thống nhất phong cách hình ảnh trước.',
      },
      {
        scene: 'Tình huống 2 · Giữ tiến độ đồng bộ',
        speaker: '黄敏',
        zh: '为了避免后面手忙脚乱，我们每三天简单汇报一次进度怎么样？',
        pinyin: 'Wèile bìmiǎn hòumiàn shǒumáng-jiǎoluàn, wǒmen měi sān tiān jiǎndān huìbào yícì jìndù zěnmeyàng?',
        vi: 'Để tránh về sau cuống cuồng, cứ ba ngày chúng ta báo cáo nhanh tiến độ một lần thì thế nào?',
      },
      {
        scene: 'Tình huống 2 · Giữ tiến độ đồng bộ',
        speaker: '宋扬',
        zh: '这个办法好，只要大家互相配合，肯定能圆满完成任务。',
        pinyin: 'Zhège bànfǎ hǎo, zhǐyào dàjiā hùxiāng pèihé, kěndìng néng yuánmǎn wánchéng rènwu.',
        vi: 'Cách này hay đấy, chỉ cần mọi người phối hợp với nhau, chắc chắn sẽ hoàn thành nhiệm vụ trọn vẹn.',
      },
      {
        scene: 'Tình huống 2 · Giữ tiến độ đồng bộ',
        speaker: '黄敏',
        zh: '没错，团队里的每一份贡献都特别重要。',
        pinyin: 'Méicuò, tuánduì lǐ de měi yí fèn gòngxiàn dōu tèbié zhòngyào.',
        vi: 'Đúng vậy, mỗi sự đóng góp trong đội nhóm đều đặc biệt quan trọng.',
      },
    ],
    readingPassage: {
      title: '1+1 大于 2 的力量',
      zh: '在现代工作环境中，单靠一个人的力量很难完成复杂任务，因此团队合作显得尤为重要。不过，把几个人放在一起并不等于拥有了高效团队。首先，大家必须围绕共同的目标明确分工，让每位成员发挥自己的特长。其次，执行过程中要及时商量、互相配合，并定期汇报进度，方便负责人协调出现的问题。最后，所有人都应遵守统一的标准。只要成员之间彼此信任、愿意贡献力量，整个团队就能顺利前行。',
      pinyin:
        'Zài xiàndài gōngzuò huánjìng zhōng, dān kào yí gè rén de lìliang hěn nán wánchéng fùzá rènwu, yīncǐ tuánduì hézuò xiǎnde yóuwéi zhòngyào. Búguò, bǎ jǐ gè rén fàng zài yìqǐ bìng bù děngyú yōngyǒu le gāoxiào tuánduì. Shǒuxiān, dàjiā bìxū wéirào gòngtóng de mùbiāo míngquè fēngōng, ràng měi wèi chéngyuán fāhuī zìjǐ de tècháng. Qícì, zhíxíng guòchéng zhōng yào jíshí shāngliang, hùxiāng pèihé, bìng dìngqī huìbào jìndù, fāngbiàn fùzérén xiétiáo chūxiàn de wèntí. Zuìhòu, suǒyǒu rén dōu yīng zūnshǒu tǒngyī de biāozhǔn. Zhǐyào chéngyuán zhījiān bǐcǐ xìnrèn, yuànyì gòngxiàn lìliang, zhěnggè tuánduì jiù néng shùnlì qiánxíng.',
      vi: 'Trong môi trường làm việc hiện đại, chỉ dựa vào sức của một người rất khó hoàn thành nhiệm vụ phức tạp, vì vậy hợp tác nhóm trở nên đặc biệt quan trọng. Tuy nhiên, xếp vài người lại với nhau không đồng nghĩa với việc đã có một đội nhóm hiệu quả. Trước tiên, mọi người phải xoay quanh mục tiêu chung để phân công rõ ràng, giúp từng thành viên phát huy sở trường của mình. Tiếp theo, trong quá trình thực hiện cần kịp thời bàn bạc, phối hợp với nhau và báo cáo tiến độ định kỳ để người phụ trách thuận tiện điều phối các vấn đề phát sinh. Cuối cùng, tất cả mọi người đều nên tuân thủ tiêu chuẩn thống nhất. Chỉ cần các thành viên tin tưởng nhau và sẵn sàng đóng góp công sức, cả đội nhóm sẽ tiến bước thuận lợi.',
      questions: [
        {
          question: 'Theo bài đọc, vì sao báo cáo tiến độ định kỳ lại cần thiết?',
          options: [
            'Để kéo dài thời gian làm dự án',
            'Để người phụ trách thuận tiện điều phối các vấn đề phát sinh',
            'Để tránh phải làm việc cùng người khác',
            'Để không cần đặt mục tiêu chung nữa',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc nêu rõ: 定期汇报进度，方便负责人协调出现的问题.',
        },
        {
          question: 'Điều kiện nào giúp đội nhóm không chỉ là "vài người ngồi cùng nhau" mà trở nên hiệu quả?',
          options: [
            'Mỗi người tự làm theo tiêu chuẩn riêng',
            'Không trao đổi để đỡ tốn thời gian họp',
            'Phân công rõ theo mục tiêu chung, phối hợp kịp thời và tuân thủ tiêu chuẩn thống nhất',
            'Giao toàn bộ công việc cho trưởng nhóm',
          ],
          answerIndex: 2,
          explanation: 'Bài đọc nhấn mạnh ba yếu tố: 明确分工, 及时商量互相配合 và 遵守统一的标准.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['合作', '配合'],
        pinyins: ['hézuò', 'pèihé'],
        difference:
          '"合作" nhấn mạnh hai hoặc nhiều bên ngang hàng cùng chung sức làm một việc chung (hợp tác). "配合" nhấn mạnh một bên chủ động làm ăn ý, hỗ trợ và khớp nhịp với bên kia hoặc với kế hoạch chung (phối hợp).',
        examples: [
          {
            zh: '我们公司和海外团队保持了长期合作。',
            pinyin: 'Wǒmen gōngsī hé hǎiwài tuánduì bǎochí le chángqī hézuò.',
            vi: 'Công ty chúng tôi duy trì hợp tác lâu dài với đội ngũ ở nước ngoài.',
          },
          {
            zh: '谢谢大家配合完成了这次问卷调查。',
            pinyin: 'Xièxie dàjiā pèihé wánchéng le zhè cì wènjuàn diàochá.',
            vi: 'Cảm ơn mọi người đã phối hợp hoàn thành bảng khảo sát lần này.',
          },
        ],
      },
      {
        words: ['商量', '讨论'],
        pinyins: ['shāngliang', 'tǎolùn'],
        difference:
          '"商量" thiên về trao đổi gần gũi để đưa ra quyết định hoặc thống nhất cách làm (bàn bạc). "讨论" có thể trang trọng hơn, dùng cả khi phân tích một vấn đề học thuật/xã hội chưa nhất thiết phải chốt ngay hành động.',
        examples: [
          {
            zh: '周末去哪儿玩，咱们晚上回家商量一下。',
            pinyin: 'Zhōumò qù nǎr wán, zánmen wǎnshang huíjiā shāngliang yíxià.',
            vi: 'Cuối tuần đi đâu chơi, tối về nhà chúng mình bàn nhé.',
          },
          {
            zh: '课堂上同学们热烈讨论了这个社会现象。',
            pinyin: 'Kètáng shàng tóngxuémen rèliè tǎolùn le zhège shèhuì xiànxiàng.',
            vi: 'Trên lớp các bạn học sôi nổi thảo luận về hiện tượng xã hội này.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Tinh thần tập thể và họp nhanh hằng ngày',
      titleZh: '众人拾柴火焰高',
      content:
        'Câu tục ngữ Trung Quốc "众人拾柴火焰高" (nhiều người góp củi ngọn lửa cháy cao) thể hiện rõ đề cao sức mạnh tập thể. Trong các công ty hiện đại tại Trung Quốc, nhiều nhóm áp dụng hình thức họp nhanh 10–15 phút mỗi sáng (早会 / 站会) để đồng bộ tiến độ và hỗ trợ nhau tháo gỡ vướng mắc kịp thời.',
      tips: [
        'Khi góp ý trong nhóm, nên nói "我们这个方案可以……" (phương án của chúng ta có thể...) để nhấn mạnh tinh thần đồng đội.',
        'Nếu công việc mình phụ trách có nguy cơ trễ, báo sớm trong nhóm giúp các bạn khác chủ động điều phối phần việc liên quan.',
        'Ghi nhận công sức cụ thể của từng thành viên giúp mọi người có động lực gắn bó lâu dài.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ đúng điền vào chỗ trống: 只有___每个人的职责，合作才能更顺利。',
        options: ['统一', '明确', '汇报', '贡献'],
        answerIndex: 1,
        explanation: '"明确职责" nghĩa là xác định rõ trách nhiệm của từng người.',
      },
      {
        question: 'Cụm từ "发挥特长" có nghĩa là gì?',
        options: ['Phát huy sở trường', 'Phân chia mục tiêu', 'Báo cáo định kỳ', 'Điều phối lịch trình'],
        answerIndex: 0,
        explanation: '"发挥特长" nghĩa là phát huy điểm mạnh, sở trường riêng.',
      },
      {
        question: 'Chọn câu viết đúng ngữ pháp với "只要……就……":',
        options: [
          '只要大家互相配合，就能按时完成。',
          '只要大家互相配合，才能按时完成。',
          '只要下雨了，而且我没带伞。',
          '只要分工不明确，反而效率很高。',
        ],
        answerIndex: 0,
        explanation: '"只要" luôn phối hợp với "就" ở vế sau để nêu điều kiện đủ.',
      },
      {
        question: 'Từ "协调" phù hợp nhất trong ngữ cảnh nào?',
        options: [
          'Điều phối thời gian họp giữa ba phòng ban khác nhau',
          'Gửi thiệp mời đám cưới cho họ hàng',
          'Từ chối mua sản phẩm không cần thiết',
          'Xem đánh giá của người tiêu dùng trên mạng',
        ],
        answerIndex: 0,
        explanation: '"协调" nghĩa là điều phối, sắp xếp hài hòa giữa nhiều bên.',
      },
      {
        question: 'Thành ngữ "众人拾柴火焰高" nhấn mạnh điều gì?',
        options: [
          'Làm một mình luôn nhanh hơn làm chung',
          'Sức mạnh to lớn khi mọi người cùng chung tay góp sức',
          'Nên giữ bí mật tiến độ công việc',
          'Chỉ nên nghe ý kiến của người lớn tuổi nhất',
        ],
        answerIndex: 1,
        explanation: 'Câu tục ngữ ví nhiều người cùng góp củi thì lửa cháy lớn, nhấn mạnh sức mạnh đoàn kết.',
      },
    ],
  },

  // ==================== BÀI 17 ====================
  {
    id: 'hsk4-u17',
    level: 4,
    unit: 17,
    chapter: 4,
    chapterTitle: 'Tư duy, Sáng tạo & Trách nhiệm',
    title: 'Thất bại là mẹ thành công',
    titleZh: '从失败中总结经验才能进步',
    titlePinyin: 'Cóng shībài zhōng zǒngjié jīngyàn cái néng jìnbù',
    description:
      'Xây dựng tư duy kiên cường khi gặp vấp ngã với cấu trúc 从……中……, 而不是…… và 无论……都…….',
    vocabulary: [
      {
        hanzi: '失败',
        pinyin: 'shībài',
        meaning: 'thất bại',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '不怕失败', pinyin: 'bú pà shībài', vi: 'không sợ thất bại' },
          { zh: '一次失败', pinyin: 'yícì shībài', vi: 'một lần thất bại' },
        ],
        exampleZh: '谁都经历过失败，关键是摔倒后能否重新站起来。',
        examplePinyin: 'Shéi dōu jīnglì guo shībài, guānjiàn shì shuāidǎo hòu néngfǒu chóngxīn zhàn qǐlái.',
        exampleVi: 'Ai cũng từng trải qua thất bại, điều then chốt là sau khi vấp ngã có thể đứng dậy được hay không.',
      },
      {
        hanzi: '挫折',
        pinyin: 'cuòzhé',
        meaning: 'trắc trở, khó khăn vấp ngã',
        pos: 'Danh từ',
        collocations: [
          { zh: '遇到挫折', pinyin: 'yùdào cuòzhé', vi: 'gặp trắc trở' },
          { zh: '承受挫折', pinyin: 'chéngshòu cuòzhé', vi: 'chịu đựng, vượt qua trắc trở' },
        ],
        exampleZh: '年轻时适当经历一些挫折，能让人变得更加成熟。',
        examplePinyin: 'Niánqīng shí shìdàng jīnglì yìxiē cuòzhé, néng ràng rén biànde gèngjiā chéngshú.',
        exampleVi: 'Lúc trẻ trải qua một số trắc trở phù hợp có thể giúp người ta trở nên chín chắn hơn.',
      },
      {
        hanzi: '勇敢',
        pinyin: 'yǒnggǎn',
        meaning: 'dũng cảm',
        pos: 'Tính từ',
        collocations: [
          { zh: '勇敢面对', pinyin: 'yǒnggǎn miànduì', vi: 'dũng cảm đối mặt' },
          { zh: '非常勇敢', pinyin: 'fēicháng yǒnggǎn', vi: 'rất dũng cảm' },
        ],
        exampleZh: '承认自己的错误其实是一种很勇敢的行为。',
        examplePinyin: 'Chéngrèn zìjǐ de cuòwù qíshí shì yì zhǒng hěn yǒnggǎn de xíngwéi.',
        exampleVi: 'Thừa nhận lỗi sai của bản thân thật ra là một hành động rất dũng cảm.',
      },
      {
        hanzi: '反思',
        pinyin: 'fǎnsī',
        meaning: 'suy ngẫm lại, tự nhìn nhận lại',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '认真反思', pinyin: 'rènzhēn fǎnsī', vi: 'nghiêm túc nhìn nhận lại' },
          { zh: '自我反思', pinyin: 'zìwǒ fǎnsī', vi: 'tự suy ngẫm' },
        ],
        exampleZh: '每次考试没考好，他都会认真反思自己的复习方法。',
        examplePinyin: 'Měi cì kǎoshì méi kǎohǎo, tā dōu huì rènzhēn fǎnsī zìjǐ de fùxí fāngfǎ.',
        exampleVi: 'Mỗi lần thi không tốt, cậu ấy đều nghiêm túc xem lại phương pháp ôn tập của mình.',
      },
      {
        hanzi: '教训',
        pinyin: 'jiàoxun',
        meaning: 'bài học (từ sai lầm)',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '吸取教训', pinyin: 'xīqǔ jiàoxun', vi: 'rút ra bài học' },
          { zh: '深刻教训', pinyin: 'shēnkè jiàoxun', vi: 'bài học sâu sắc' },
        ],
        exampleZh: '我们要从这次失误中吸取教训，下次不再犯同样的错。',
        examplePinyin: 'Wǒmen yào cóng zhè cì shīwù zhōng xīqǔ jiàoxun, xià cì bú zài fàn tóngyàng de cuò.',
        exampleVi: 'Chúng ta phải rút ra bài học từ sai sót lần này, lần sau không phạm lỗi giống vậy nữa.',
      },
      {
        hanzi: '勇气',
        pinyin: 'yǒngqì',
        meaning: 'lòng can đảm, dũng khí',
        pos: 'Danh từ',
        collocations: [
          { zh: '鼓起勇气', pinyin: 'gǔqǐ yǒngqì', vi: 'lấy hết can đảm' },
          { zh: '需要勇气', pinyin: 'xūyào yǒngqì', vi: 'cần dũng khí' },
        ],
        exampleZh: '失败后重新出发，往往需要比平时更大的勇气。',
        examplePinyin: 'Shībài hòu chóngxīn chūfā, wǎngwǎng xūyào bǐ píngshí gèng dà de yǒngqì.',
        exampleVi: 'Bắt đầu lại sau thất bại thường cần nhiều dũng khí hơn bình thường.',
      },
      {
        hanzi: '克服',
        pinyin: 'kèfú',
        meaning: 'khắc phục, vượt qua',
        pos: 'Động từ',
        collocations: [
          { zh: '克服困难', pinyin: 'kèfú kùnnan', vi: 'vượt qua khó khăn' },
          { zh: '克服缺点', pinyin: 'kèfú quēdiǎn', vi: 'khắc phục nhược điểm' },
        ],
        exampleZh: '他通过反复练习，终于克服了上台紧张的毛病。',
        examplePinyin: 'Tā tōngguò fǎnfù liànxí, zhōngyú kèfú le shàngtái jǐnzhāng de máobìng.',
        exampleVi: 'Anh ấy nhờ luyện tập nhiều lần, cuối cùng đã khắc phục được chứng run khi lên sân khấu.',
      },
      {
        hanzi: '调整',
        pinyin: 'tiáozhěng',
        meaning: 'điều chỉnh',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '调整心态', pinyin: 'tiáozhěng xīntài', vi: 'điều chỉnh tâm lý' },
          { zh: '调整计划', pinyin: 'tiáozhěng jìhuà', vi: 'điều chỉnh kế hoạch' },
        ],
        exampleZh: '如果原来的路线走不通，不妨及时调整方向。',
        examplePinyin: 'Rúguǒ yuánlái de lùxiàn zǒu bùtōng, bùfáng jíshí tiáozhěng fāngxiàng.',
        exampleVi: 'Nếu lộ trình ban đầu không ổn, chi bằng kịp thời điều chỉnh hướng đi.',
      },
      {
        hanzi: '尝试',
        pinyin: 'chángshì',
        meaning: 'thử nghiệm, thử sức',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '勇敢尝试', pinyin: 'yǒnggǎn chángshì', vi: 'mạnh dạn thử sức' },
          { zh: '新的尝试', pinyin: 'xīn de chángshì', vi: 'sự thử nghiệm mới' },
        ],
        exampleZh: '如果不去尝试，你就永远不知道自己的潜力有多大。',
        examplePinyin: 'Rúguǒ bú qù chángshì, nǐ jiù yǒngyuǎn bù zhīdào zìjǐ de qiánlì yǒu duō dà.',
        exampleVi: 'Nếu không thử sức, bạn sẽ mãi không biết tiềm năng của mình lớn đến mức nào.',
      },
      {
        hanzi: '放弃',
        pinyin: 'fàngqì',
        meaning: 'từ bỏ, bỏ cuộc',
        pos: 'Động từ',
        collocations: [
          { zh: '轻言放弃', pinyin: 'qīngyán fàngqì', vi: 'dễ dàng nói lời bỏ cuộc' },
          { zh: '放弃机会', pinyin: 'fàngqì jīhuì', vi: 'bỏ lỡ cơ hội' },
        ],
        exampleZh: '即使过程非常辛苦，她也从来没有想过放弃。',
        examplePinyin: 'Jíshǐ guòchéng fēicháng xīnkǔ, tā yě cónglái méiyǒu xiǎngguò fàngqì.',
        exampleVi: 'Dù quá trình vô cùng vất vả, cô ấy chưa bao giờ nghĩ đến việc bỏ cuộc.',
      },
      {
        hanzi: '面对',
        pinyin: 'miànduì',
        meaning: 'đối mặt',
        pos: 'Động từ',
        collocations: [
          { zh: '面对现实', pinyin: 'miànduì xiànshí', vi: 'đối mặt thực tế' },
          { zh: '坦然面对', pinyin: 'tǎnrán miànduì', vi: 'bình thản đối mặt' },
        ],
        exampleZh: '逃避不能解决问题，只有冷静面对才能找到办法。',
        examplePinyin: 'Táobì bùnéng jiějué wèntí, zhǐyǒu lěngjìng miànduì cái néng zhǎodào bànfǎ.',
        exampleVi: 'Trốn tránh không giải quyết được vấn đề, chỉ có bình tĩnh đối mặt mới tìm ra cách.',
      },
      {
        hanzi: '收获',
        pinyin: 'shōuhuò',
        meaning: 'thu hoạch, gặt hái',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '很大的收获', pinyin: 'hěn dà de shōuhuò', vi: 'thành quả, thu hoạch lớn' },
          { zh: '意外收获', pinyin: 'yìwài shōuhuò', vi: 'thu hoạch bất ngờ' },
        ],
        exampleZh: '虽然这次比赛没拿到奖，但我在准备过程中收获了很多。',
        examplePinyin: 'Suīrán zhè cì bǐsài méi nádào jiǎng, dàn wǒ zài zhǔnbèi guòchéng zhōng shōuhuò le hěn duō.',
        exampleVi: 'Tuy cuộc thi lần này không đạt giải, nhưng trong quá trình chuẩn bị mình đã học hỏi được rất nhiều.',
      },
    ],
    grammar: [
      {
        pattern: '从 + Danh từ / Sự việc + 中 + Động từ',
        title: 'Rút ra / nhận được từ bên trong quá trình',
        explanation:
          'Cụm giới từ "从……中……" biểu thị nguồn gốc hoặc phạm vi trừu tượng mà từ đó ta rút ra kinh nghiệm, bài học, niềm vui.',
        examples: [
          {
            zh: '我们要学会从失败中吸取教训，不断调整方法。',
            pinyin: 'Wǒmen yào xuéhuì cóng shībài zhōng xīqǔ jiàoxun, búduàn tiáozhěng fāngfǎ.',
            vi: 'Chúng ta cần học cách rút ra bài học từ thất bại và không ngừng điều chỉnh phương pháp.',
          },
          {
            zh: '他从每次尝试中都获得了很多宝贵的收获。',
            pinyin: 'Tā cóng měi cì chángshì zhōng dōu huòdé le hěn duō bǎoguì de shōuhuò.',
            vi: 'Anh ấy đều gặt hái được nhiều thành quả quý giá từ mỗi lần thử sức.',
          },
        ],
        commonMistake:
          'Khi nói rút ra kinh nghiệm từ một sự việc trừu tượng ("失败", "经验", "生活"), dùng "从……中" tự nhiên và chuẩn hơn "从……里".',
      },
      {
        pattern: 'Chủ ngữ + Động từ A，而不是 + B',
        title: 'Khẳng định lựa chọn đúng và bác bỏ hiểu lầm',
        explanation:
          '"而不是" nghĩa là "chứ không phải là", dùng để đối chiếu hai quan niệm hoặc hành động, nhấn mạnh điều đứng trước.',
        examples: [
          {
            zh: '遇到挫折时应该认真反思，而不是一味抱怨。',
            pinyin: 'Yùdào cuòzhé shí yīnggāi rènzhēn fǎnsī, ér búshì yíwèi bàoyuàn.',
            vi: 'Khi gặp trắc trở nên nghiêm túc nhìn nhận lại, chứ không phải cứ mãi than phiền.',
          },
          {
            zh: '真正的失败是放弃尝试，而不是跌倒一次。',
            pinyin: 'Zhēnzhèng de shībài shì fàngqì chángshì, ér búshì diēdǎo yícì.',
            vi: 'Thất bại thực sự là từ bỏ thử sức, chứ không phải vấp ngã một lần.',
          },
        ],
        commonMistake:
          'Hai vế trước và sau "而不是" phải có cùng cấu trúc ngữ pháp (cùng là động từ/cụm động từ hoặc cùng là danh từ).',
      },
      {
        pattern: '无论 + Đại từ nghi vấn / A 还是 B，都 + Kết quả',
        title: 'Không thay đổi trong mọi hoàn cảnh',
        explanation:
          'Khẳng định kết quả hoặc thái độ ở vế sau luôn giữ nguyên bất chấp tình huống đa dạng được nêu sau "无论".',
        examples: [
          {
            zh: '无论结果是成功还是失败，勇敢尝试过就值得骄傲。',
            pinyin: 'Wúlùn jiéguǒ shì chénggōng háishi shībài, yǒnggǎn chángshì guo jiù zhíde jiāo’ào.',
            vi: 'Dù kết quả là thành công hay thất bại, đã dũng cảm thử sức thì đều đáng tự hào.',
          },
          {
            zh: '无论遇到多大的困难，我们都不要轻易放弃。',
            pinyin: 'Wúlùn yùdào duō dà de kùnnan, wǒmen dōu búyào qīngyì fàngqì.',
            vi: 'Dù gặp khó khăn lớn đến đâu, chúng ta cũng đừng dễ dàng bỏ cuộc.',
          },
        ],
        commonMistake:
          'Không dùng "或者" trong vế của "无论"; nếu có hai lựa chọn thì phải dùng "还是" (ví dụ: 无论成功还是失败).',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Động viên bạn sau khi thi trượt',
        speaker: '范思',
        zh: '我这次面试又没通过，准备了这么久，真的有点想放弃了。',
        pinyin: 'Wǒ zhè cì miànshì yòu méi tōngguò, zhǔnbèi le zhème jiǔ, zhēn de yǒudiǎn xiǎng fàngqì le.',
        vi: 'Lần phỏng vấn này mình lại không đỗ rồi, chuẩn bị lâu như vậy, thật sự hơi muốn bỏ cuộc.',
      },
      {
        scene: 'Tình huống 1 · Động viên bạn sau khi thi trượt',
        speaker: '徐航',
        zh: '别灰心啊，求职路上遇到挫折很正常，先给自己两天时间调整心态。',
        pinyin: 'Bié huīxīn a, qiúzhí lùshang yùdào cuòzhé hěn zhèngcháng, xiān gěi zìjǐ liǎng tiān shíjiān tiáozhěng xīntài.',
        vi: 'Đừng nản lòng, trên đường tìm việc gặp trắc trở là chuyện bình thường, cứ cho mình hai ngày điều chỉnh tâm lý trước đã.',
      },
      {
        scene: 'Tình huống 1 · Động viên bạn sau khi thi trượt',
        speaker: '范思',
        zh: '我也反思了一下，可能是回答专业问题时太紧张，表达不够清楚。',
        pinyin: 'Wǒ yě fǎnsī le yíxià, kěnéng shì huídá zhuānyè wèntí shí tài jǐnzhāng, biǎodá búgòu qīngchu.',
        vi: 'Mình cũng tự nhìn nhận lại rồi, có lẽ lúc trả lời câu hỏi chuyên môn mình run quá nên diễn đạt chưa đủ rõ.',
      },
      {
        scene: 'Tình huống 1 · Động viên bạn sau khi thi trượt',
        speaker: '徐航',
        zh: '你看，能从失败中找到问题本身就是很大的收获。',
        pinyin: 'Nǐ kàn, néng cóng shībài zhōng zhǎodào wèntí běnshēn jiùshì hěn dà de shōuhuò.',
        vi: 'Bạn xem, tìm được vấn đề từ thất bại vốn đã là một thu hoạch lớn rồi.',
      },
      {
        scene: 'Tình huống 2 · Sẵn sàng thử lại lần nữa',
        speaker: '范思',
        zh: '你说得对，我应该吸取教训，而不是一直停在原地难过。',
        pinyin: 'Nǐ shuō de duì, wǒ yīnggāi xīqǔ jiàoxun, ér búshì yìzhí tíng zài yuándì nánguò.',
        vi: 'Bạn nói đúng, mình nên rút ra bài học chứ không nên cứ đứng yên một chỗ buồn bã.',
      },
      {
        scene: 'Tình huống 2 · Sẵn sàng thử lại lần nữa',
        speaker: '徐航',
        zh: '明天我陪你做模拟练习，帮你在下次前克服紧张。',
        pinyin: 'Míngtiān wǒ péi nǐ zuò mónǐ liànxí, bāng nǐ zài xià cì qián kèfú jǐnzhāng.',
        vi: 'Ngày mai mình tập phỏng vấn giả định cùng bạn, giúp bạn khắc phục sự hồi hộp trước lần tới.',
      },
      {
        scene: 'Tình huống 2 · Sẵn sàng thử lại lần nữa',
        speaker: '范思',
        zh: '太感谢了！只要鼓起勇气继续尝试，总会有好的结果。',
        pinyin: 'Tài gǎnxiè le! Zhǐyào gǔqǐ yǒngqì jìxù chángshì, zǒng huì yǒu hǎo de jiéguǒ.',
        vi: 'Cảm ơn nhiều lắm! Chỉ cần lấy hết can đảm tiếp tục thử sức, nhất định sẽ có kết quả tốt.',
      },
    ],
    readingPassage: {
      title: '把挫折当成成长的台阶',
      zh: '每个人在成长的道路上都会遇到挫折，甚至经历不止一次失败。面对不顺利的结果，有人会害怕再次尝试，选择直接放弃；而另一些人则能鼓起勇气，静下心来认真反思原因。其实，失败并不可怕，它就像一面镜子，提醒我们哪里还需要调整和改进。只要我们愿意从每一次失误中吸取教训，一步步克服自身的缺点，无论眼前的困难有多大，最终都能收获比成功本身更宝贵的经验、信心与成长。',
      pinyin:
        'Měi gè rén zài chéngzhǎng de dàolù shàng dōu huì yùdào cuòzhé, shènzhì jīnglì bùzhǐ yícì shībài. Miànduì bú shùnlì de jiéguǒ, yǒurén huì hàipà zàicì chángshì, xuǎnzé zhíjiē fàngqì; ér lìng yìxiē rén zé néng gǔqǐ yǒngqì, jìngxià xīn lái rènzhēn fǎnsī yuányīn. Qíshí, shībài bìng bù kěpà, tā jiù xiàng yí miàn jìngzi, tíxǐng wǒmen nǎlǐ hái xūyào tiáozhěng hé gǎijìn. Zhǐyào wǒmen yuànyì cóng měi yícì shīwù zhōng xīqǔ jiàoxun, yíbùbù kèfú zìshēn de quēdiǎn, wúlùn yǎnqián de kùnnan yǒu duō dà, zuìzhōng dōu néng shōuhuò bǐ chénggōng běnshēn gèng bǎoguì de jīngyàn, xìnxīn yǔ chéngzhǎng.',
      vi: 'Mỗi người trên con đường trưởng thành đều sẽ gặp trắc trở, thậm chí trải qua không chỉ một lần thất bại. Đối diện với kết quả không thuận lợi, có người sợ thử lại nên chọn bỏ cuộc ngay; trong khi những người khác lại có thể lấy hết can đảm, lắng lòng nghiêm túc suy ngẫm nguyên nhân. Thực ra, thất bại chẳng hề đáng sợ, nó giống như một tấm gương nhắc nhở chúng ta chỗ nào còn cần điều chỉnh và cải thiện. Chỉ cần chúng ta sẵn lòng rút ra bài học từ mỗi lần sai sót, từng bước khắc phục nhược điểm của bản thân, thì dù khó khăn trước mắt lớn đến đâu, cuối cùng đều sẽ gặt hái được kinh nghiệm, sự tự tin và sự trưởng thành quý giá hơn cả thành công.',
      questions: [
        {
          question: 'Theo bài đọc, điểm khác biệt giữa hai kiểu người khi gặp kết quả không thuận lợi là gì?',
          options: [
            'Một bên đi ngủ ngay, một bên đi du lịch',
            'Một bên sợ thử lại và bỏ cuộc, bên kia dũng cảm bình tĩnh suy ngẫm nguyên nhân',
            'Một bên luôn thành công, bên kia không bao giờ nỗ lực',
            'Cả hai đều không quan tâm đến kết quả',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc đối chiếu hai thái độ: 有的人选择直接放弃; 另一些人鼓起勇气，静下心来认真反思原因.',
        },
        {
          question: 'Ý nghĩa tích cực mà thất bại mang lại theo bài đọc là gì?',
          options: [
            'Nhắc nhở chúng ta chỗ nào còn cần điều chỉnh và cải thiện',
            'Chứng minh rằng ta không nên thử việc mới nữa',
            'Khiến ta không cần học thêm kinh nghiệm',
            'Giúp tránh mọi khó khăn trong tương lai mãi mãi',
          ],
          answerIndex: 0,
          explanation: 'Bài đọc viết rõ: 它提醒我们哪里还需要调整和改进.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['经验', '教训'],
        pinyins: ['jīngyàn', 'jiàoxun'],
        difference:
          '"经验" là hiểu biết, kỹ năng tích lũy được từ thực tế (thường mang nghĩa tích cực hoặc trung tính). "教训" là bài học rút ra từ sai lầm, thất bại để tránh lặp lại lần sau.',
        examples: [
          {
            zh: '他有五年的项目管理经验。',
            pinyin: 'Tā yǒu wǔ nián de xiàngmù guǎnlǐ jīngyàn.',
            vi: 'Anh ấy có năm năm kinh nghiệm quản lý dự án.',
          },
          {
            zh: '这次粗心大意给了我们一个深刻的教训。',
            pinyin: 'Zhè cì cūxīn dàyì gěi le wǒmen yí gè shēnkè de jiàoxun.',
            vi: 'Sự cẩu thả lần này đã cho chúng ta một bài học sâu sắc.',
          },
        ],
      },
      {
        words: ['勇敢', '勇气'],
        pinyins: ['yǒnggǎn', 'yǒngqì'],
        difference:
          '"勇敢" là tính từ mô tả tính cách hoặc hành động không sợ hãi (dũng cảm). "勇气" là danh từ chỉ tinh thần, nguồn sức mạnh dám làm điều khó (dũng khí, lòng can đảm).',
        examples: [
          {
            zh: '他是一个非常勇敢的人，从不退缩。',
            pinyin: 'Tā shì yí gè fēicháng yǒnggǎn de rén, cóng bù tuìsuō.',
            vi: 'Anh ấy là người rất dũng cảm, chưa bao giờ lùi bước.',
          },
          {
            zh: '她终于鼓起勇气向老师说出了想法。',
            pinyin: 'Tā zhōngyú gǔqǐ yǒngqì xiàng lǎoshī shuōchū le xiǎngfǎ.',
            vi: 'Cô ấy cuối cùng đã lấy hết can đảm nói ra suy nghĩ với cô giáo.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Câu nói nổi tiếng "失败是成功之母"',
      titleZh: '失败是成功之母',
      content:
        'Người Trung Quốc thường dùng câu "失败是成功之母" (thất bại là mẹ của thành công) để khích lệ nhau khi gặp trắc trở. Tuy nhiên, giới trẻ ngày nay cũng thích thêm một góc nhìn thực tế hơn: thất bại chỉ thật sự tạo nên thành công khi đi kèm với "复盘" (xem lại toàn bộ quá trình để tìm nguyên nhân gốc rễ).',
      tips: [
        'Khái niệm "复盘" (bắt nguồn từ cờ vây — đi lại ván cờ đã đánh) rất phổ biến trong học tập và công việc tại Trung Quốc.',
        'Khi an ủi bạn vừa gặp thất bại, nói "先休息一下，我陪你一起复盘" thường dễ chịu hơn những lời khuyên sáo rỗng.',
        'Viết nhật ký ghi lại 1 điều làm tốt và 1 điều cần sửa mỗi tuần giúp tiến bộ bền vững hơn.',
      ],
    },
    quiz: [
      {
        question: 'Chọn cụm từ cố định đúng: 我们必须从这次错误中___教训。',
        options: ['克服', '吸取', '放弃', '尝试'],
        answerIndex: 1,
        explanation: '"吸取教训" nghĩa là rút ra bài học từ sai lầm.',
      },
      {
        question: 'Câu nào sử dụng đúng từ "而不是"?',
        options: [
          '遇到困难应该勇敢面对，而不是立刻放弃。',
          '因为我失败了，而不是我很努力。',
          '他调整了心态，而不是成功了。',
          '无论结果好坏，而不是继续尝试。',
        ],
        answerIndex: 0,
        explanation: '"而不是" dùng để khẳng định thái độ nên làm (dũng cảm đối mặt) và phủ định thái độ sai (bỏ cuộc ngay).',
      },
      {
        question: 'Cặp từ "勇敢 / 勇气" khác nhau ở điểm nào?',
        options: [
          '"勇敢" là tính từ, "勇气" là danh từ',
          'Cả hai đều là động từ chỉ việc từ bỏ',
          '"勇敢" mang nghĩa tiêu cực, "勇气" mang nghĩa tích cực',
          'Chỉ dùng được trong văn viết cổ',
        ],
        answerIndex: 0,
        explanation: 'Ví dụ: 勇敢面对 (tính từ làm trạng ngữ) vs. 鼓起勇气 (danh từ làm tân ngữ).',
      },
      {
        question: 'Chọn câu đúng ngữ pháp với "无论……都……":',
        options: [
          '无论成功或者失败，我都不会后悔。',
          '无论遇到多大的挫折，他都不会放弃。',
          '无论下雨了，所以比赛取消。',
          '无论天气很好，我才去跑步。',
        ],
        answerIndex: 1,
        explanation: '"无论" đi cùng "都", không đi cùng "或者/所以/才".',
      },
      {
        question: 'Từ "调整" trong cụm "调整心态" có nghĩa là gì?',
        options: ['Bỏ qua cảm xúc', 'Điều chỉnh tâm lý', 'Lặp lại lỗi cũ', 'Tự trách bản thân'],
        answerIndex: 1,
        explanation: '"调整心态" nghĩa là điều chỉnh lại tâm thế, tinh thần cho tích cực và bình tĩnh hơn.',
      },
    ],
  },

  // ==================== BÀI 18 ====================
  {
    id: 'hsk4-u18',
    level: 4,
    unit: 18,
    chapter: 4,
    chapterTitle: 'Tư duy, Sáng tạo & Trách nhiệm',
    title: 'Du học & Thích nghi văn hóa',
    titleZh: '留学生活让我学会了独立面对困难',
    titlePinyin: 'Liúxué shēnghuó ràng wǒ xuéhuì le dúlì miànduì kùnnan',
    description:
      'Trao đổi về trải nghiệm du học, thuê nhà, hòa nhập môi trường mới với cấu trúc 对……来说, 刚开始……后来…… và 一边……一边…….',
    vocabulary: [
      {
        hanzi: '留学',
        pinyin: 'liúxué',
        meaning: 'du học',
        pos: 'Động từ',
        collocations: [
          { zh: '出国留学', pinyin: 'chūguó liúxué', vi: 'ra nước ngoài du học' },
          { zh: '留学经历', pinyin: 'liúxué jīnglì', vi: 'trải nghiệm du học' },
        ],
        exampleZh: '两年的留学经历让他的语言能力提升得非常快。',
        examplePinyin: 'Liǎng nián de liúxué jīnglì ràng tā de yǔyán nénglì tíshēng de fēicháng kuài.',
        exampleVi: 'Hai năm trải nghiệm du học giúp năng lực ngôn ngữ của anh ấy tiến bộ rất nhanh.',
      },
      {
        hanzi: '陌生',
        pinyin: 'mòshēng',
        meaning: 'xa lạ, chưa quen',
        pos: 'Tính từ',
        collocations: [
          { zh: '陌生环境', pinyin: 'mòshēng huánjìng', vi: 'môi trường xa lạ' },
          { zh: '感到陌生', pinyin: 'gǎndào mòshēng', vi: 'cảm thấy xa lạ' },
        ],
        exampleZh: '刚来到一个陌生的城市时，连找地铁出口都要看半天地图。',
        examplePinyin: 'Gāng láidào yí gè mòshēng de chéngshì shí, lián zhǎo dìtiě chūkǒu dōu yào kàn bàntiān dìtú.',
        exampleVi: 'Mới đến một thành phố xa lạ, ngay cả tìm lối ra ga tàu điện ngầm cũng phải nhìn bản đồ hồi lâu.',
      },
      {
        hanzi: '孤独',
        pinyin: 'gūdú',
        meaning: 'cô đơn',
        pos: 'Tính từ',
        collocations: [
          { zh: '感到孤独', pinyin: 'gǎndào gūdú', vi: 'cảm thấy cô đơn' },
          { zh: '孤独感', pinyin: 'gūdúgǎn', vi: 'cảm giác cô đơn' },
        ],
        exampleZh: '节假日一个人在国外过节，难免会觉得有点孤独。',
        examplePinyin: 'Jiéjiàrì yí gè rén zài guówài guòjié, nánmiǎn huì juéde yǒudiǎn gūdú.',
        exampleVi: 'Ngày lễ đón lễ một mình ở nước ngoài, khó tránh khỏi cảm thấy hơi cô đơn.',
      },
      {
        hanzi: '租房',
        pinyin: 'zūfáng',
        meaning: 'thuê nhà',
        pos: 'Động từ',
        collocations: [
          { zh: '租房合同', pinyin: 'zūfáng hétong', vi: 'hợp đồng thuê nhà' },
          { zh: '合租房子', pinyin: 'hézū fángzi', vi: 'thuê nhà ở ghép' },
        ],
        exampleZh: '在学校附近租房前，一定要仔细看完合同里的每一条规定。',
        examplePinyin: 'Zài xuéxiào fùjìn zūfáng qián, yídìng yào zǐxì kànwán hétong lǐ de měi yì tiáo guīdìng.',
        exampleVi: 'Trước khi thuê nhà gần trường, nhất định phải đọc kỹ từng điều khoản trong hợp đồng.',
      },
      {
        hanzi: '申请',
        pinyin: 'shēnqǐng',
        meaning: 'nộp đơn, đăng ký',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '申请学校', pinyin: 'shēnqǐng xuéxiào', vi: 'nộp đơn xin học' },
          { zh: '提出申请', pinyin: 'tíchū shēnqǐng', vi: 'đưa ra đơn xin' },
        ],
        exampleZh: '想申请海外大学的话，最好提前一年开始准备材料。',
        examplePinyin: 'Xiǎng shēnqǐng hǎiwài dàxué de huà, zuìhǎo tíqián yì nián kāishǐ zhǔnbèi cáiliào.',
        exampleVi: 'Nếu muốn nộp đơn vào đại học nước ngoài, tốt nhất bắt đầu chuẩn bị hồ sơ trước một năm.',
      },
      {
        hanzi: '奖学金',
        pinyin: 'jiǎngxuéjīn',
        meaning: 'học bổng',
        pos: 'Danh từ',
        collocations: [
          { zh: '申请奖学金', pinyin: 'shēnqǐng jiǎngxuéjīn', vi: 'nộp đơn xin học bổng' },
          { zh: '获得奖学金', pinyin: 'huòdé jiǎngxuéjīn', vi: 'giành được học bổng' },
        ],
        exampleZh: '凭着优异的成绩，她成功获得了全额奖学金。',
        examplePinyin: 'Píngzhe yōuyì de chéngjì, tā chénggōng huòdé le quán’é jiǎngxuéjīn.',
        exampleVi: 'Nhờ thành tích xuất sắc, cô ấy đã giành được học bổng toàn phần.',
      },
      {
        hanzi: '融入',
        pinyin: 'róngrù',
        meaning: 'hòa nhập',
        pos: 'Động từ',
        collocations: [
          { zh: '融入当地', pinyin: 'róngrù dāngdì', vi: 'hòa nhập với địa phương' },
          { zh: '融入集体', pinyin: 'róngrù jítǐ', vi: 'hòa nhập vào tập thể' },
        ],
        exampleZh: '参加校园社团是快速融入当地生活的好办法。',
        examplePinyin: 'Cānjiā xiàoyuán shètuán shì kuàisù róngrù dāngdì shēnghuó de hǎo bànfǎ.',
        exampleVi: 'Tham gia câu lạc bộ trong trường là cách hay để nhanh chóng hòa nhập cuộc sống địa phương.',
      },
      {
        hanzi: '差异',
        pinyin: 'chāyì',
        meaning: 'sự khác biệt',
        pos: 'Danh từ',
        collocations: [
          { zh: '文化差异', pinyin: 'wénhuà chāyì', vi: 'sự khác biệt văn hóa' },
          { zh: '存在差异', pinyin: 'cúnzài chāyì', vi: 'tồn tại sự khác biệt' },
        ],
        exampleZh: '学会理解并接受文化差异，出国生活就会开心很多。',
        examplePinyin: 'Xuéhuì lǐjiě bìng jiēshòu wénhuà chāyì, chūguó shēnghuó jiù huì kāixīn hěn duō.',
        exampleVi: 'Học cách hiểu và đón nhận sự khác biệt văn hóa, cuộc sống ở nước ngoài sẽ vui vẻ hơn nhiều.',
      },
      {
        hanzi: '签证',
        pinyin: 'qiānzhèng',
        meaning: 'thị thực (visa)',
        pos: 'Danh từ',
        collocations: [
          { zh: '办理签证', pinyin: 'bànlǐ qiānzhèng', vi: 'làm thủ tục thị thực' },
          { zh: '学生签证', pinyin: 'xuéshēng qiānzhèng', vi: 'thị thực du học sinh' },
        ],
        exampleZh: '拿到录取通知书以后，下一步就是尽快办理学生签证。',
        examplePinyin: 'Nádào lùqǔ tōngzhīshū yǐhòu, xià yí bù jiùshì jǐnkuài bànlǐ xuéshēng qiānzhèng.',
        exampleVi: 'Sau khi nhận giấy báo trúng tuyển, bước tiếp theo là làm nhanh thị thực du học sinh.',
      },
      {
        hanzi: '开阔',
        pinyin: 'kāikuò',
        meaning: 'mở rộng, khoáng đạt (tầm mắt)',
        pos: 'Động từ / Tính từ',
        collocations: [
          { zh: '开阔眼界', pinyin: 'kāikuò yǎnjiè', vi: 'mở rộng tầm mắt' },
          { zh: '视野开阔', pinyin: 'shìyě kāikuò', vi: 'tầm nhìn rộng mở' },
        ],
        exampleZh: '和来自世界各地的同学交流，让我的眼界开阔了不少。',
        examplePinyin: 'Hé láizì shìjiè gèdì de tóngxué jiāoliú, ràng wǒ de yǎnjiè kāikuò le bù shǎo.',
        exampleVi: 'Giao lưu với bạn bè đến từ khắp nơi trên thế giới giúp tầm mắt của mình mở rộng không ít.',
      },
      {
        hanzi: '视野',
        pinyin: 'shìyě',
        meaning: 'tầm nhìn, tầm mắt',
        pos: 'Danh từ',
        collocations: [
          { zh: '拓宽视野', pinyin: 'tuòkuān shìyě', vi: 'mở rộng tầm nhìn' },
          { zh: '国际视野', pinyin: 'guójì shìyě', vi: 'tầm nhìn quốc tế' },
        ],
        exampleZh: '多读书、多旅行都能有效拓宽一个人的视野。',
        examplePinyin: 'Duō dúshū, duō lǚxíng dōu néng yǒuxiào tuòkuān yí gè rén de shìyě.',
        exampleVi: 'Đọc nhiều sách, đi du lịch nhiều đều có thể mở rộng hiệu quả tầm nhìn của một người.',
      },
      {
        hanzi: '照顾',
        pinyin: 'zhàogù',
        meaning: 'chăm sóc, tự lo liệu',
        pos: 'Động từ',
        collocations: [
          { zh: '照顾自己', pinyin: 'zhàogù zìjǐ', vi: 'tự chăm sóc bản thân' },
          { zh: '互相照顾', pinyin: 'hùxiāng zhàogù', vi: 'chăm sóc lẫn nhau' },
        ],
        exampleZh: '独自在外生活的第一课，就是学会好好照顾自己。',
        examplePinyin: 'Dúzì zàiwài shēnghuó de dì-yī kè, jiùshì xuéhuì hǎohǎo zhàogù zìjǐ.',
        exampleVi: 'Bài học đầu tiên khi sống một mình xa nhà là học cách tự chăm sóc bản thân thật tốt.',
      },
    ],
    grammar: [
      {
        pattern: '对 + Đối tượng + 来说，……',
        title: 'Nêu góc nhìn "Đối với... mà nói"',
        explanation:
          'Dùng để nhấn mạnh nhận định ở vế sau là đúng từ góc độ của người hoặc nhóm người được nêu trước "来说".',
        examples: [
          {
            zh: '对我来说，留学最大的挑战不是学习，而是适应孤独。',
            pinyin: 'Duì wǒ lái shuō, liúxué zuì dà de tiǎozhàn búshì xuéxí, érshì shìyìng gūdú.',
            vi: 'Đối với tôi mà nói, thử thách lớn nhất khi du học không phải việc học mà là thích nghi với sự cô đơn.',
          },
          {
            zh: '对刚出国的学生来说，找到合适的房子非常重要。',
            pinyin: 'Duì gāng chūguó de xuéshēng lái shuō, zhǎodào héshì de fángzi fēicháng zhòngyào.',
            vi: 'Đối với sinh viên mới ra nước ngoài, tìm được chỗ ở phù hợp rất quan trọng.',
          },
        ],
        commonMistake:
          'Không nói "对我而言来说" (trùng lặp) và không quên "来" trong "来说" nếu muốn dùng đúng mẫu khẩu ngữ chuẩn "对……来说".',
      },
      {
        pattern: '刚开始……，后来 / 慢慢地……',
        title: 'So sánh sự thay đổi theo thời gian',
        explanation:
          'Diễn tả rất tự nhiên quá trình thích nghi: lúc ban đầu gặp khó khăn hay bỡ ngỡ, về sau quen dần và tiến bộ.',
        examples: [
          {
            zh: '刚开始我对这里的一切都很陌生，后来结交了新朋友就开心多了。',
            pinyin: 'Gāng kāishǐ wǒ duì zhèlǐ de yíqiè dōu hěn mòshēng, hòulái jiéjiāo le xīn péngyou jiù kāixīn duō le.',
            vi: 'Ban đầu mình thấy mọi thứ ở đây đều xa lạ, về sau kết bạn mới rồi thì vui hơn nhiều.',
          },
          {
            zh: '刚开始不太习惯当地饮食，慢慢地竟也爱上了。',
            pinyin: 'Gāng kāishǐ bú tài xíguàn dāngdì yǐnshí, mànmàn de jìng yě àishàng le.',
            vi: 'Ban đầu chưa quen đồ ăn địa phương lắm, dần dần lại thấy mê lúc nào không hay.',
          },
        ],
        commonMistake:
          'Khi nói về trải nghiệm quá khứ đã chuyển biến, vế sau dùng "后来" (không dùng "以后" khi chỉ mốc ngay trong câu chuyện đã qua).',
      },
      {
        pattern: '一边 + Hành động 1，一边 + Hành động 2',
        title: 'Hai hành động diễn ra đồng thời',
        explanation:
          'Hai hành động xảy ra song song bởi cùng một chủ ngữ; động từ thường là hành động có thể duy trì liên tục.',
        examples: [
          {
            zh: '她一边认真上课，一边利用课余时间熟悉当地文化。',
            pinyin: 'Tā yìbiān rènzhēn shàngkè, yìbiān lìyòng kèyú shíjiān shúxī dāngdì wénhuà.',
            vi: 'Cô ấy vừa chăm chỉ lên lớp, vừa tận dụng thời gian rảnh làm quen với văn hóa địa phương.',
          },
          {
            zh: '我喜欢一边做饭，一边给家里人打语音电话。',
            pinyin: 'Wǒ xǐhuan yìbiān zuòfàn, yìbiān gěi jiālǐrén dǎ yǔyīn diànhuà.',
            vi: 'Mình thích vừa nấu ăn vừa gọi điện trò chuyện với người nhà.',
          },
        ],
        commonMistake:
          'Không dùng "一边……一边……" với hai động từ không thể diễn ra cùng lúc hoặc hai chủ ngữ khác nhau.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hỏi thăm bạn vừa đi du học',
        speaker: '邓洁',
        zh: '你到那边已经半年了吧？现在适应得怎么样？',
        pinyin: 'Nǐ dào nàbiān yǐjīng bàn nián le ba? Xiànzài shìyìng de zěnmeyàng?',
        vi: 'Bạn sang bên đó đã được nửa năm rồi nhỉ? Bây giờ thích nghi thế nào rồi?',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm bạn vừa đi du học',
        speaker: '马超',
        zh: '刚开始确实挺不习惯的，环境陌生，租房和办签证的事也让我忙了很久。',
        pinyin: 'Gāng kāishǐ quèshí tǐng bù xíguàn de, huánjìng mòshēng, zūfáng hé bàn qiānzhèng de shì yě ràng wǒ máng le hěn jiǔ.',
        vi: 'Ban đầu quả thực khá chưa quen, môi trường xa lạ, chuyện thuê nhà và làm thị thực cũng khiến mình bận rộn hồi lâu.',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm bạn vừa đi du học',
        speaker: '邓洁',
        zh: '那后来呢？平时会不会觉得孤独？',
        pinyin: 'Nà hòulái ne? Píngshí huì búhuì juéde gūdú?',
        vi: 'Thế về sau thì sao? Ngày thường có thấy cô đơn không?',
      },
      {
        scene: 'Tình huống 1 · Hỏi thăm bạn vừa đi du học',
        speaker: '马超',
        zh: '我主动参加了学校的跑步社团，慢慢融入当地生活，认识了好多朋友。',
        pinyin: 'Wǒ zhǔdòng cānjiā le xuéxiào de pǎobù shètuán, mànmàn róngrù dāngdì shēnghuó, rènshi le hǎo duō péngyou.',
        vi: 'Mình chủ động tham gia câu lạc bộ chạy bộ ở trường, dần hòa nhập cuộc sống địa phương và quen được rất nhiều bạn.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ kế hoạch xin học bổng',
        speaker: '邓洁',
        zh: '我明年也想申请这所大学，听说奖学金竞争挺激烈的。',
        pinyin: 'Wǒ míngnián yě xiǎng shēnqǐng zhè suǒ dàxué, tīngshuō jiǎngxuéjīn jìngzhēng tǐng jīliè de.',
        vi: 'Năm sau mình cũng muốn nộp đơn vào trường này, nghe nói cạnh tranh học bổng khá gay gắt.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ kế hoạch xin học bổng',
        speaker: '马超',
        zh: '是的，你可以一边提高语言成绩，一边提前准备好个人材料。',
        pinyin: 'Shì de, nǐ kěyǐ yìbiān tígāo yǔyán chéngjì, yìbiān tíqián zhǔnbèi hǎo gèrén cáiliào.',
        vi: 'Đúng vậy, bạn có thể vừa nâng cao điểm ngoại ngữ, vừa chuẩn bị sớm hồ sơ cá nhân.',
      },
      {
        scene: 'Tình huống 2 · Chia sẻ kế hoạch xin học bổng',
        speaker: '邓洁',
        zh: '好啊，我也想去体验不同的文化差异，开阔一下自己的视野。',
        pinyin: 'Hǎo a, wǒ yě xiǎng qù tǐyàn bùtóng de wénhuà chāyì, kāikuò yíxià zìjǐ de shìyě.',
        vi: 'Được đấy, mình cũng muốn đi trải nghiệm sự khác biệt văn hóa để mở rộng tầm nhìn.',
      },
    ],
    readingPassage: {
      title: '在陌生的地方学会成长',
      zh: '决定出国留学之前，很多人最期待的是新奇的风景和开阔的视野。可是真正独自出发后，从办理签证、申请奖学金到租房做饭，每一件小事都要自己操心。刚开始面对陌生的语言和文化差异，不少人难免会感到孤独。但只要主动走出舒适圈，一边努力学习，一边尊重并融入当地社区，就会发现困难并没有想象中可怕。对每一位留学生来说，学会独立面对生活并照顾好自己，才是最珍贵的收获。',
      pinyin:
        'Juédìng chūguó liúxué zhīqián, hěn duō rén zuì qīdài de shì xīnqí de fēngjǐng hé kāikuò de shìyě. Kěshì zhēnzhèng dúzì chūfā hòu, cóng bànlǐ qiānzhèng, shēnqǐng jiǎngxuéjīn dào zūfáng zuòfàn, měi yí jiàn xiǎoshì dōu yào zìjǐ cāoxīn. Gāng kāishǐ miànduì mòshēng de yǔyán hé wénhuà chāyì, bù shǎo rén nánmiǎn huì gǎndào gūdú. Dàn zhǐyào zhǔdòng zǒuchū shūshìquān, yìbiān nǔlì xuéxí, yìbiān zūnzhòng bìng róngrù dāngdì shèqū, jiù huì fāxiàn kùnnan bìng méiyǒu xiǎngxiàng zhōng kěpà. Duì měi yí wèi liúxuéshēng lái shuō, xuéhuì dúlì miànduì shēnghuó bìng zhàogù hǎo zìjǐ, cái shì zuì zhēnguì de shōuhuò.',
      vi: 'Trước khi quyết định đi du học, điều nhiều người mong chờ nhất là cảnh đẹp mới lạ và tầm nhìn rộng mở. Nhưng khi thực sự lên đường một mình rồi, từ làm thị thực, nộp học bổng cho đến thuê nhà nấu ăn, việc nhỏ nào cũng phải tự lo liệu. Ban đầu đối mặt với ngôn ngữ xa lạ và sự khác biệt văn hóa, nhiều người khó tránh khỏi cảm thấy cô đơn. Tuy nhiên chỉ cần chủ động bước ra khỏi vùng an toàn, vừa chăm chỉ học tập vừa tôn trọng và hòa nhập cộng đồng địa phương, bạn sẽ nhận ra khó khăn không đáng sợ như tưởng tượng. Đối với mỗi du học sinh, học cách tự lập đối mặt cuộc sống và chăm sóc tốt bản thân mới là thu hoạch quý giá nhất.',
      questions: [
        {
          question: 'Theo bài đọc, làm thế nào để du học sinh vượt qua cảm giác cô đơn ban đầu?',
          options: [
            'Ở lì trong phòng và chỉ nói chuyện qua màn hình',
            'Chủ động bước ra khỏi vùng an toàn, tôn trọng và hòa nhập cộng đồng địa phương',
            'Chỉ thuê nhà thật xa trường học',
            'Bỏ qua hoàn toàn sự khác biệt văn hóa',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc khuyên: 主动走出舒适圈，一边努力学习，一边尊重并融入当地社区.',
        },
        {
          question: 'Thu hoạch quý giá nhất đối với du học sinh được nêu trong bài là gì?',
          options: [
            'Biết mua đồ giảm giá giỏi hơn',
            'Học cách tự lập đối mặt cuộc sống và chăm sóc tốt bản thân',
            'Không bao giờ phải tự nấu ăn nữa',
            'Gặp toàn những người giống hệt quê nhà',
          ],
          answerIndex: 1,
          explanation: 'Câu cuối bài đọc khẳng định: 学会独立面对生活并照顾好自己，才是最珍贵的收获.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['融入', '适应'],
        pinyins: ['róngrù', 'shìyìng'],
        difference:
          '"适应" nhấn mạnh quen dần với điều kiện bên ngoài (khí hậu, múi giờ, đồ ăn, nhịp sống). "融入" nhấn mạnh mức độ sâu hơn: thực sự trở thành một phần của cộng đồng, văn hóa hay tập thể.',
        examples: [
          {
            zh: '他花了一个星期才适应当地的气候。',
            pinyin: 'Tā huā le yí gè xīngqī cái shìyìng dāngdì de qìhòu.',
            vi: 'Anh ấy mất một tuần mới thích nghi được với khí hậu địa phương.',
          },
          {
            zh: '多跟本地同学合作，能帮助你更快融入校园生活。',
            pinyin: 'Duō gēn běndì tóngxué hézuò, néng bāngzhù nǐ gèng kuài róngrù xiàoyuán shēnghuó.',
            vi: 'Hợp tác nhiều hơn với bạn học địa phương giúp bạn hòa nhập đời sống sinh viên nhanh hơn.',
          },
        ],
      },
      {
        words: ['开阔', '拓宽'],
        pinyins: ['kāikuò', 'tuòkuān'],
        difference:
          '"开阔" vừa làm tính từ (không gian rộng thoáng) vừa làm động từ đi với 眼界, 思路 (mở mang). "拓宽" là động từ nhấn mạnh mở rộng biên độ, phạm vi của con đường, tầm nhìn hay kênh thông tin.',
        examples: [
          {
            zh: '站在山顶往下看，视野非常开阔。',
            pinyin: 'Zhàn zài shāndǐng wǎng xià kàn, shìyě fēicháng kāikuò.',
            vi: 'Đứng trên đỉnh núi nhìn xuống, tầm mắt rất rộng mở.',
          },
          {
            zh: '留学能拓宽年轻人的国际视野。',
            pinyin: 'Liúxué néng tuòkuān niánqīngrén de guójì shìyě.',
            vi: 'Du học có thể mở rộng tầm nhìn quốc tế của người trẻ.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Lưu ý thực tế khi làm quen môi trường đại học mới',
      titleZh: '入乡随俗',
      content:
        'Thành ngữ "入乡随俗" (nhập gia tùy tục) là lời khuyên rất hữu ích cho bất kỳ ai sống hoặc học tập ở nước ngoài. Giữ thái độ cởi mở, tò mò và tôn trọng sự khác biệt sẽ giúp bạn tránh được nhiều hiểu lầm không đáng có khi trải nghiệm "文化差异" (sự khác biệt văn hóa).',
      tips: [
        'Luôn lưu bản chụp hộ chiếu, thị thực (签证) và hợp đồng thuê nhà (租房合同) ở nơi an toàn.',
        'Đừng ngại hỏi rõ khi chưa hiểu quy tắc ứng xử địa phương — đa số mọi người rất vui lòng hướng dẫn.',
        'Duy trì nhịp sinh hoạt lành mạnh và gọi điện định kỳ cho gia đình để vơi bớt cảm giác cô đơn.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ điền vào chỗ trống: 拿到学校录取通知后，他开始准备办理___。',
        options: ['差异', '视野', '签证', '孤独'],
        answerIndex: 2,
        explanation: '"办理签证" nghĩa là làm thủ tục xin thị thực (visa).',
      },
      {
        question: 'Cụm từ "拓宽视野" mang nghĩa nào?',
        options: ['Thuê nhà ở gần trường', 'Mở rộng tầm nhìn', 'Chăm sóc sức khỏe', 'Xin học bổng toàn phần'],
        answerIndex: 1,
        explanation: '"拓宽视野" nghĩa là mở rộng tầm nhìn, tầm hiểu biết.',
      },
      {
        question: 'Câu nào sử dụng đúng cấu trúc "对……来说"?',
        options: [
          '对留学生来说，学会照顾自己很重要。',
          '对留学生而言来说，学习很难。',
          '对留学，我也想去开阔眼界。',
          '对我来说租房，很贵。',
        ],
        answerIndex: 0,
        explanation: 'Mẫu chuẩn là "对 + đối tượng + 来说，+ nhận định".',
      },
      {
        question: 'Từ "融入" thường dùng trong cụm nào?',
        options: ['融入气候', '融入当地生活', '融入签证', '融入差价'],
        answerIndex: 1,
        explanation: '"融入当地生活" nghĩa là hòa nhập vào cuộc sống địa phương.',
      },
      {
        question: 'Thành ngữ "入乡随俗" khuyên người sống ở nơi mới nên làm gì?',
        options: [
          'Giữ nguyên mọi thói quen cũ và không giao tiếp với ai',
          'Tìm hiểu, tôn trọng và thích nghi với phong tục địa phương',
          'Luôn chuyển nhà mỗi tháng một lần',
          'Chỉ kết bạn với người cùng quê',
        ],
        answerIndex: 1,
        explanation: '"入乡随俗" nhắc nhở đến nơi nào thì tôn trọng và thích nghi với phong tục nơi đó.',
      },
    ],
  },

  // ==================== BÀI 19 ====================
  {
    id: 'hsk4-u19',
    level: 4,
    unit: 19,
    chapter: 4,
    chapterTitle: 'Tư duy, Sáng tạo & Trách nhiệm',
    title: 'Tin tức trực tuyến & Kiểm chứng',
    titleZh: '看到网络消息要先确认真实性',
    titlePinyin: 'Kàndào wǎngluò xiāoxi yào xiān quèrèn zhēnshíxìng',
    description:
      'Rèn tư duy phản biện trước tin tức mạng xã hội và tin đồn với các cấu trúc 未经……, 千万别…… và ……之前先…….',
    vocabulary: [
      {
        hanzi: '网络',
        pinyin: 'wǎngluò',
        meaning: 'mạng internet, mạng lưới',
        pos: 'Danh từ',
        collocations: [
          { zh: '网络消息', pinyin: 'wǎngluò xiāoxi', vi: 'tin tức trên mạng' },
          { zh: '网络安全', pinyin: 'wǎngluò ānquán', vi: 'an toàn mạng' },
        ],
        exampleZh: '网络给我们带来了便利，但也让真假信息混在一起。',
        examplePinyin: 'Wǎngluò gěi wǒmen dàilái le biànlì, dàn yě ràng zhēnjiǎ xìnxī hùn zài yìqǐ.',
        exampleVi: 'Internet mang lại cho chúng ta nhiều tiện ích, nhưng cũng khiến thông tin thật giả lẫn lộn.',
      },
      {
        hanzi: '消息',
        pinyin: 'xiāoxi',
        meaning: 'tin tức, thông tin',
        pos: 'Danh từ',
        collocations: [
          { zh: '收到消息', pinyin: 'shōudào xiāoxi', vi: 'nhận được tin' },
          { zh: '最新消息', pinyin: 'zuìxīn xiāoxi', vi: 'tin tức mới nhất' },
        ],
        exampleZh: '看到令人吃惊的消息时，先别急着发表评论。',
        examplePinyin: 'Kàndào lìng rén chījīng de xiāoxi shí, xiān bié jízhe fābiǎo pínglùn.',
        exampleVi: 'Khi thấy tin tức gây sốc, khoan vội bình luận ngay.',
      },
      {
        hanzi: '确认',
        pinyin: 'quèrèn',
        meaning: 'xác nhận',
        pos: 'Động từ',
        collocations: [
          { zh: '确认真假', pinyin: 'quèrèn zhēnjiǎ', vi: 'xác nhận thật giả' },
          { zh: '再次确认', pinyin: 'zàicì quèrèn', vi: 'xác nhận lại lần nữa' },
        ],
        exampleZh: '转发文章之前，最好先确认内容是不是真的。',
        examplePinyin: 'Zhuǎnfā wénzhāng zhīqián, zuìhǎo xiān quèrèn nèiróng shì búshì zhēn de.',
        exampleVi: 'Trước khi chia sẻ bài viết, tốt nhất nên xác nhận nội dung có thật hay không trước.',
      },
      {
        hanzi: '转发',
        pinyin: 'zhuǎnfā',
        meaning: 'chuyển tiếp, chia sẻ lại',
        pos: 'Động từ',
        collocations: [
          { zh: '随意转发', pinyin: 'suíyì zhuǎnfā', vi: 'chia sẻ tùy tiện' },
          { zh: '转发消息', pinyin: 'zhuǎnfā xiāoxi', vi: 'chuyển tiếp tin nhắn/tin tức' },
        ],
        exampleZh: '未经核实的截图，千万不要随意转发到群里。',
        examplePinyin: 'Wèijīng héshí de jiétú, qiānwàn búyào suíyì zhuǎnfā dào qún lǐ.',
        exampleVi: 'Ảnh chụp màn hình chưa qua kiểm chứng, tuyệt đối đừng tùy tiện chia sẻ vào nhóm.',
      },
      {
        hanzi: '谣言',
        pinyin: 'yáoyán',
        meaning: 'tin đồn thất thiệt',
        pos: 'Danh từ',
        collocations: [
          { zh: '传播谣言', pinyin: 'chuánbō yáoyán', vi: 'lan truyền tin đồn' },
          { zh: '识别谣言', pinyin: 'shíbié yáoyán', vi: 'nhận diện tin đồn' },
        ],
        exampleZh: '一条谣言如果被大量转发，往往会造成不必要的恐慌。',
        examplePinyin: 'Yì tiáo yáoyán rúguǒ bèi dàliàng zhuǎnfā, wǎngwǎng huì zàochéng bù bìyào de kǒnghuāng.',
        exampleVi: 'Một tin đồn thất thiệt nếu bị chia sẻ ồ ạt thường sẽ gây ra sự hoang mang không đáng có.',
      },
      {
        hanzi: '来源',
        pinyin: 'láiyuán',
        meaning: 'nguồn gốc, nguồn tin',
        pos: 'Danh từ',
        collocations: [
          { zh: '信息来源', pinyin: 'xìnxī láiyuán', vi: 'nguồn thông tin' },
          { zh: '来源可靠', pinyin: 'láiyuán kěkào', vi: 'nguồn tin đáng tin cậy' },
        ],
        exampleZh: '判断一条新闻靠不靠谱，首先要看它的来源。',
        examplePinyin: 'Pànduàn yì tiáo xīnwén kào bù kàopǔ, shǒuxiān yào kàn tā de láiyuán.',
        exampleVi: 'Đánh giá một bản tin có đáng tin hay không, trước hết phải xem nguồn tin của nó.',
      },
      {
        hanzi: '核实',
        pinyin: 'héshí',
        meaning: 'kiểm chứng, xác minh',
        pos: 'Động từ',
        collocations: [
          { zh: '核实情况', pinyin: 'héshí qíngkuàng', vi: 'xác minh tình hình' },
          { zh: '仔细核实', pinyin: 'zǐxì héshí', vi: 'kiểm chứng kỹ càng' },
        ],
        exampleZh: '记者在发稿前必须对所有数据进行仔细核实。',
        examplePinyin: 'Jìzhě zài fāgǎo qián bìxū duì suǒyǒu shùjù jìnxíng zǐxì héshí.',
        exampleVi: 'Phóng viên trước khi đăng bài phải kiểm chứng kỹ mọi số liệu.',
      },
      {
        hanzi: '误导',
        pinyin: 'wùdǎo',
        meaning: 'dẫn dắt sai lệch, gây hiểu lầm',
        pos: 'Động từ',
        collocations: [
          { zh: '误导观众', pinyin: 'wùdǎo guānzhòng', vi: 'dẫn dắt sai lệch người xem' },
          { zh: '受到误导', pinyin: 'shòudào wùdǎo', vi: 'bị dẫn dắt sai' },
        ],
        exampleZh: '只截取视频中的一小段，很容易误导看到的人。',
        examplePinyin: 'Zhǐ jiéqǔ shìpín zhōng de yì xiǎo duàn, hěn róngyì wùdǎo kàndào de rén.',
        exampleVi: 'Chỉ cắt ra một đoạn ngắn trong video rất dễ gây hiểu lầm cho người xem.',
      },
      {
        hanzi: '传播',
        pinyin: 'chuánbō',
        meaning: 'lan truyền, truyền bá',
        pos: 'Động từ',
        collocations: [
          { zh: '传播速度', pinyin: 'chuánbō sùdù', vi: 'tốc độ lan truyền' },
          { zh: '广泛传播', pinyin: 'guǎngfàn chuánbō', vi: 'lan truyền rộng rãi' },
        ],
        exampleZh: '在社交媒体时代，消息的传播速度快得惊人。',
        examplePinyin: 'Zài shèjiāo méitǐ shídài, xiāoxi de chuánbō sùdù kuài de jīngrén.',
        exampleVi: 'Trong thời đại mạng xã hội, tốc độ lan truyền của tin tức nhanh đến kinh ngạc.',
      },
      {
        hanzi: '官方',
        pinyin: 'guānfāng',
        meaning: 'chính thức, cơ quan chính thống',
        pos: 'Danh từ / Tính từ',
        collocations: [
          { zh: '官方渠道', pinyin: 'guānfāng qúdào', vi: 'kênh chính thức' },
          { zh: '官方公告', pinyin: 'guānfāng gōnggào', vi: 'thông báo chính thức' },
        ],
        exampleZh: '关于停水或调休的安排，还是以官方公告为准。',
        examplePinyin: 'Guānyú tíngshuǐ huò tiáoxiū de ānpái, háishi yǐ guānfāng gōnggào wéi zhǔn.',
        exampleVi: 'Về lịch cúp nước hay điều chỉnh ngày nghỉ, vẫn nên lấy thông báo chính thức làm chuẩn.',
      },
      {
        hanzi: '怀疑',
        pinyin: 'huáiyí',
        meaning: 'nghi ngờ, đặt câu hỏi',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '产生怀疑', pinyin: 'chǎnshēng huáiyí', vi: 'nảy sinh nghi ngờ' },
          { zh: '怀疑真伪', pinyin: 'huáiyí zhēnwěi', vi: 'nghi ngờ thật giả' },
        ],
        exampleZh: '遇到过于夸张的标题时，保持一点怀疑态度是好事。',
        examplePinyin: 'Yùdào guòyú kuāzhāng de biāotí shí, bǎochí yìdiǎn huáiyí tàidù shì hǎoshì.',
        exampleVi: 'Khi gặp tiêu đề quá phóng đại, giữ một chút thái độ hoài nghi là điều tốt.',
      },
      {
        hanzi: '谨慎',
        pinyin: 'jǐnshèn',
        meaning: 'thận trọng, cẩn trọng',
        pos: 'Tính từ',
        collocations: [
          { zh: '态度谨慎', pinyin: 'tàidù jǐnshèn', vi: 'thái độ thận trọng' },
          { zh: '谨慎对待', pinyin: 'jǐnshèn duìdài', vi: 'đối xử thận trọng' },
        ],
        exampleZh: '面对涉及健康和财产的信息，我们更应该谨慎对待。',
        examplePinyin: 'Miànduì shèjí jiànkāng hé cáichǎn de xìnxī, wǒmen gèng yīnggāi jǐnshèn duìdài.',
        exampleVi: 'Trước thông tin liên quan đến sức khỏe và tài sản, chúng ta càng nên thận trọng.',
      },
    ],
    grammar: [
      {
        pattern: '未经 + Động từ (核实 / 确认 / 同意) + 的 + Danh từ',
        title: 'Biểu thị "chưa qua xử lý / chưa được phép"',
        explanation:
          '"未经" là cách nói trang trọng của "没有经过", rất thường gặp trong tin tức, thông báo và quy định an toàn thông tin.',
        examples: [
          {
            zh: '未经核实的网络消息不要随便转发。',
            pinyin: 'Wèijīng héshí de wǎngluò xiāoxi búyào suíbiàn zhuǎnfā.',
            vi: 'Tin tức mạng chưa qua kiểm chứng thì đừng tùy tiện chia sẻ.',
          },
          {
            zh: '未经本人同意，请勿传播他人的照片。',
            pinyin: 'Wèijīng běnrén tóngyì, qǐng wù chuánbō tārén de zhàopiàn.',
            vi: 'Chưa có sự đồng ý của chính chủ, xin đừng lan truyền ảnh của người khác.',
          },
        ],
        commonMistake:
          'Sau "未经" thường là động từ hai âm tiết mang tính xác nhận, phê duyệt ("核实", "允许", "确认"), không dùng với tính từ đơn giản.',
      },
      {
        pattern: '千万 + 别 / 不要 + Hành động',
        title: 'Lời nhắc nhở mạnh mẽ "Nhất định đừng..."',
        explanation:
          '"千万" tăng mạnh mức độ nhấn mạnh trong câu khuyên bảo hoặc cảnh báo, mang sắc thái tha thiết và rõ ràng.',
        examples: [
          {
            zh: '看到来源不明的链接，千万别点开。',
            pinyin: 'Kàndào láiyuán bùmíng de liànjiē, qiānwàn bié diǎnkāi.',
            vi: 'Thấy đường dẫn không rõ nguồn gốc, nhất định đừng bấm vào.',
          },
          {
            zh: '在官方公告发布之前，千万不要盲目相信谣言。',
            pinyin: 'Zài guānfāng gōnggào fābù zhīqián, qiānwàn búyào mángmù xiāngxìn yáoyán.',
            vi: 'Trước khi thông báo chính thức được công bố, nhất định đừng mù quáng tin vào tin đồn.',
          },
        ],
        commonMistake:
          '"千万" chủ yếu dùng trong câu cầu khiến hoặc khuyên nhủ (đi với "要", "别", "不要"); không dùng để kể sự việc quá khứ như "我千万没去".',
      },
      {
        pattern: '以 + Nguồn / Tiêu chuẩn + 为准',
        title: 'Lấy cái gì làm chuẩn xác',
        explanation:
          'Cấu trúc cố định cực hữu ích trong thông báo và kiểm chứng thông tin, nhấn mạnh căn cứ chính thức duy nhất.',
        examples: [
          {
            zh: '具体考试时间请以学校官方网站的通知为准。',
            pinyin: 'Jùtǐ kǎoshì shíjiān qǐng yǐ xuéxiào guānfāng wǎngzhàn de tōngzhī wéi zhǔn.',
            vi: 'Thời gian thi cụ thể xin lấy thông báo trên trang web chính thức của trường làm chuẩn.',
          },
          {
            zh: '遇到互相矛盾的说法时，我们要以核实后的事实为准。',
            pinyin: 'Yùdào hùxiāng máodùn de shuōfǎ shí, wǒmen yào yǐ héshí hòu de shìshí wéi zhǔn.',
            vi: 'Khi gặp những lời nói mâu thuẫn nhau, chúng ta phải lấy sự thật đã được xác minh làm chuẩn.',
          },
        ],
        commonMistake:
          'Đừng bỏ chữ "以" hoặc thay "为准" bằng "作为对"; giữ nguyên cặp "以……为准".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Nhận được tin đồn trong nhóm gia đình',
        speaker: '杨雪',
        zh: '我刚在家庭群里看到一条消息，说某种水果不能和牛奶一起吃，我要转发给朋友吗？',
        pinyin: 'Wǒ gāng zài jiātíngqún lǐ kàndào yì tiáo xiāoxi, shuō mǒu zhǒng shuǐguǒ bùnéng hé niúnǎi yìqǐ chī, wǒ yào zhuǎnfā gěi péngyou ma?',
        vi: 'Mình vừa thấy trong nhóm gia đình một tin bảo loại quả kia không ăn chung với sữa được, mình có nên chia sẻ cho bạn không?',
      },
      {
        scene: 'Tình huống 1 · Nhận được tin đồn trong nhóm gia đình',
        speaker: '梁宇',
        zh: '先别急！你看看这条消息有可靠的来源吗？',
        pinyin: 'Xiān bié jí! Nǐ kànkan zhè tiáo xiāoxi yǒu kěkào de láiyuán ma?',
        vi: 'Khoan vội! Bạn xem tin này có nguồn đáng tin cậy không?',
      },
      {
        scene: 'Tình huống 1 · Nhận được tin đồn trong nhóm gia đình',
        speaker: '杨雪',
        zh: '没有写出处，只是一张截图，标题倒是非常吓人。',
        pinyin: 'Méiyǒu xiě chūchù, zhǐshì yì zhāng jiétú, biāotí dào shì fēicháng xiàrén.',
        vi: 'Không ghi nguồn gì cả, chỉ là một ảnh chụp màn hình, tiêu đề thì rất đáng sợ.',
      },
      {
        scene: 'Tình huống 1 · Nhận được tin đồn trong nhóm gia đình',
        speaker: '梁宇',
        zh: '那就是典型的标题党，未经核实的内容千万别转发，以免误导别人。',
        pinyin: 'Nà jiùshì diǎnxíng de biāotídǎng, wèijīng héshí de nèiróng qiānwàn bié zhuǎnfā, yǐmiǎn wùdǎo biérén.',
        vi: 'Thế là kiểu giật tít điển hình rồi, nội dung chưa qua kiểm chứng nhất định đừng chia sẻ, kẻo gây hiểu lầm cho người khác.',
      },
      {
        scene: 'Tình huống 2 · Kiểm chứng bằng kênh chính thức',
        speaker: '杨雪',
        zh: '刚才我查了官方科普网站，果然是流传好几年的谣言。',
        pinyin: 'Gāngcái wǒ chá le guānfāng kēpǔ wǎngzhàn, guǒrán shì liúchuán hǎo jǐ nián de yáoyán.',
        vi: 'Vừa nãy mình tra trang phổ biến kiến thức chính thức rồi, quả nhiên là tin đồn lan truyền mấy năm nay.',
      },
      {
        scene: 'Tình huống 2 · Kiểm chứng bằng kênh chính thức',
        speaker: '梁宇',
        zh: '网络传播太快了，看到可疑信息要先怀疑一下，再多渠道确认。',
        pinyin: 'Wǎngluò chuánbō tài kuài le, kàndào kěyí xìnxī yào xiān huáiyí yíxià, zài duō qúdào quèrèn.',
        vi: 'Tốc độ lan truyền trên mạng nhanh quá, thấy thông tin đáng ngờ cần đặt câu hỏi trước rồi kiểm tra nhiều kênh.',
      },
      {
        scene: 'Tình huống 2 · Kiểm chứng bằng kênh chính thức',
        speaker: '杨雪',
        zh: '对，我这就把辟谣链接发到群里，提醒大家谨慎对待。',
        pinyin: 'Duì, wǒ zhè jiù bǎ pìyáo liànjiē fā dào qún lǐ, tíxǐng dàjiā jǐnshèn duìdài.',
        vi: 'Đúng rồi, để mình gửi đường dẫn đính chính vào nhóm nhắc mọi người thận trọng hơn.',
      },
    ],
    readingPassage: {
      title: '按下“转发”前请多想一秒',
      zh: '在互联网时代，我们每天都会在手机上看到海量消息。由于网络传播速度极快，一些没有可靠来源的谣言往往比真相传得更快，甚至误导不少读者。面对令人震惊的标题或截图，保持谨慎和适度的怀疑态度非常重要。在按下“转发”之前，不妨先花点时间核实信息出处，看看官方渠道是否发布了相关公告。只有每个人都先确认真实性，才能减少虚假信息的传播，让网络环境更加健康。',
      pinyin:
        'Zài hùliánwǎng shídài, wǒmen měitiān dōu huì zài shǒujī shàng kàndào hǎiliàng xiāoxi. Yóuyú wǎngluò chuánbō sùdù jí kuài, yìxiē méiyǒu kěkào láiyuán de yáoyán wǎngwǎng bǐ zhēnxiàng chuán de gèng kuài, shènzhì wùdǎo bù shǎo dúzhě. Miànduì lìng rén zhènjīng de biāotí huò jiétú, bǎochí jǐnshèn hé shìdù de huáiyí tàidù fēicháng zhòngyào. Zài ànxià “zhuǎnfā” zhīqián, bùfáng xiān huā diǎn shíjiān héshí xìnxī chūchù, kànkan guānfāng qúdào shìfǒu fābù le xiāngguān gōnggào. Zhǐyǒu měi gè rén dōu xiān quèrèn zhēnshíxìng, cái néng jiǎnshǎo xūjiǎ xìnxī de chuánbō, ràng wǎngluò huánjìng gèngjiā jiànkāng.',
      vi: 'Trong thời đại internet, mỗi ngày chúng ta đều bắt gặp lượng tin tức khổng lồ trên điện thoại. Do tốc độ lan truyền trên mạng cực nhanh, một số tin đồn không có nguồn đáng tin cậy thường lan nhanh hơn cả sự thật, thậm chí dẫn dắt sai lệch nhiều người đọc. Trước những tiêu đề hay ảnh chụp màn hình gây sốc, giữ thái độ thận trọng và hoài nghi ở mức hợp lý là rất quan trọng. Trước khi nhấn nút "chia sẻ", chi bằng dành chút thời gian xác minh nguồn tin, xem kênh chính thức có đăng thông báo liên quan hay không. Chỉ khi mỗi người đều xác nhận tính xác thực trước thì mới giảm được sự lan truyền của thông tin sai lệch và giúp môi trường mạng lành mạnh hơn.',
      questions: [
        {
          question: 'Trước khi chia sẻ một tin tức gây sốc, bài đọc khuyên chúng ta làm gì?',
          options: [
            'Gửi ngay cho tất cả nhóm chat để mọi người bàn luận',
            'Xác minh nguồn tin và kiểm tra thông báo từ kênh chính thức',
            'Chỉ đọc tiêu đề rồi viết bình luận dài',
            'Tin ngay nếu có nhiều người đã bấm thích',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc khuyên: 先花点时间核实信息出处，看看官方渠道是否发布了相关公告.',
        },
        {
          question: 'Vì sao tin đồn dễ gây ảnh hưởng lớn trong thời đại mạng xã hội?',
          options: [
            'Vì tốc độ lan truyền trên mạng cực nhanh và dễ dẫn dắt sai lệch người đọc',
            'Vì người dùng không biết cách xóa ứng dụng',
            'Vì các kênh chính thức không bao giờ đăng tin',
            'Vì mọi ảnh chụp màn hình đều giống nhau',
          ],
          answerIndex: 0,
          explanation: 'Bài đọc nêu rõ: 网络传播速度极快，一些没有可靠来源的谣言往往比真相传得更快，甚至误导不少读者.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['确认', '核实'],
        pinyins: ['quèrèn', 'héshí'],
        difference:
          '"确认" nghĩa rộng, dùng để khẳng định rõ một thông tin, lịch hẹn, đơn hàng là đúng hay đã nhận (xác nhận). "核实" nhấn mạnh quá trình kiểm tra, đối chiếu bằng chứng để xem sự việc có đúng sự thật không (kiểm chứng, xác minh).',
        examples: [
          {
            zh: '请确认一下明天的会议室地址。',
            pinyin: 'Qǐng quèrèn yíxià míngtiān de huìyìshì dìzhǐ.',
            vi: 'Xin hãy xác nhận lại địa chỉ phòng họp ngày mai.',
          },
          {
            zh: '工作人员正在核实这份名单的真实性。',
            pinyin: 'Gōngzuò rényuán zhèngzài héshí zhè fèn míngdān de zhēnshíxìng.',
            vi: 'Nhân viên đang xác minh tính xác thực của danh sách này.',
          },
        ],
      },
      {
        words: ['消息', '新闻'],
        pinyins: ['xiāoxi', 'xīnwén'],
        difference:
          '"消息" dùng rất linh hoạt cho cả tin tức cá nhân, tin nhắn ngắn từ bạn bè lẫn thông tin vừa nghe được. "新闻" chỉ bản tin xã hội, thời sự được báo chí hoặc phương tiện truyền thông đưa tin.',
        examples: [
          {
            zh: '他一到机场就给我发了条报平安的消息。',
            pinyin: 'Tā yí dào jīchǎng jiù gěi wǒ fā le tiáo bào píng’ān de xiāoxi.',
            vi: 'Anh ấy vừa tới sân bay liền gửi cho tôi tin báo bình an.',
          },
          {
            zh: '每天早上我习惯边吃早饭边看新闻。',
            pinyin: 'Měitiān zǎoshang wǒ xíguàn biān chī zǎofàn biān kàn xīnwén.',
            vi: 'Mỗi sáng tôi có thói quen vừa ăn sáng vừa xem tin tức thời sự.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Lời khuyên "让子弹飞一会儿" trước tin nóng trên mạng',
      titleZh: '让子弹飞一会儿',
      content:
        'Trên mạng xã hội Trung Quốc, câu nói vui "让子弹飞一会儿" (hãy để viên đạn bay thêm một chút — ý là khoan vội kết luận ngay) thường được dùng để nhắc mọi người bình tĩnh chờ thông tin đầy đủ, khách quan trước các sự kiện nóng, tránh vội vàng phán xét hay chia sẻ sai.',
      tips: [
        'Luôn kiểm tra ngày đăng bài: rất nhiều tin cũ từ vài năm trước bị chụp lại và đăng như tin mới.',
        'Nếu một tin sức khỏe hoặc cảnh báo chỉ có duy nhất dòng "赶紧转给家人" (gửi gấp cho người nhà), hãy kiểm chứng trước khi tin.',
        'Chỉ bấm "转发" khi đã chắc chắn nội dung đúng sự thật và thực sự hữu ích cho người đọc.',
      ],
    },
    quiz: [
      {
        question: 'Điền từ thích hợp: 这条消息还没有经过___，请大家不要急着转发。',
        options: ['误导', '核实', '传播', '怀疑'],
        answerIndex: 1,
        explanation: '"经过核实" nghĩa là đã qua kiểm chứng, xác minh.',
      },
      {
        question: 'Từ "谣言" có nghĩa là gì?',
        options: ['Thông báo chính thức', 'Nguồn tin đáng tin cậy', 'Tin đồn thất thiệt', 'Bài viết học thuật'],
        answerIndex: 2,
        explanation: '"谣言" nghĩa là tin đồn vô căn cứ, không đúng sự thật.',
      },
      {
        question: 'Câu nào dùng đúng cấu trúc "以……为准"?',
        options: [
          '放假安排请以官方公告为准。',
          '放假安排请未经官方公告为准。',
          '放假安排请千万官方公告为准。',
          '放假安排请转发官方公告为准。',
        ],
        answerIndex: 0,
        explanation: '"以……为准" nghĩa là lấy nguồn/quy định nào làm căn cứ chính xác nhất.',
      },
      {
        question: 'Cụm từ "未经同意" dùng khi nào?',
        options: [
          'Khi mọi người đều đã ký tên đồng ý',
          'Khi chưa có sự cho phép hoặc chấp thuận',
          'Khi muốn gửi lời chúc phúc',
          'Khi muốn xác nhận đã nhận tin nhắn',
        ],
        answerIndex: 1,
        explanation: '"未经" nghĩa là chưa trải qua, chưa được (phép/xác minh).',
      },
      {
        question: 'Khi thấy một ảnh chụp màn hình gây sốc không ghi nguồn, thái độ nào là đúng?',
        options: [
          'Chia sẻ ngay để mọi người cùng xem',
          'Giữ thái độ thận trọng, kiểm chứng qua kênh chính thức trước',
          'Tin tưởng hoàn toàn vì tiêu đề viết rất rõ',
          'Bịa thêm chi tiết rồi đăng lại',
        ],
        answerIndex: 1,
        explanation: 'Thái độ đúng đắn là bình tĩnh, thận trọng và kiểm chứng qua nguồn chính thống trước khi chia sẻ.',
      },
    ],
  },

  // ==================== BÀI 20 ====================
  {
    id: 'hsk4-u20',
    level: 4,
    unit: 20,
    chapter: 4,
    chapterTitle: 'Tư duy, Sáng tạo & Trách nhiệm',
    title: 'Cân bằng công việc và gia đình',
    titleZh: '在忙碌的工作中别忘了陪伴家人',
    titlePinyin: 'Zài mánglù de gōngzuò zhōng bié wàngle péibàn jiārén',
    description:
      'Học cách phân bổ thời gian hài hòa giữa sự nghiệp và người thân với cấu trúc 既……又……, 别忘了…… và 只有……才能…….',
    vocabulary: [
      {
        hanzi: '忙碌',
        pinyin: 'mánglù',
        meaning: 'bận rộn',
        pos: 'Tính từ',
        collocations: [
          { zh: '生活忙碌', pinyin: 'shēnghuó mánglù', vi: 'cuộc sống bận rộn' },
          { zh: '忙碌的一天', pinyin: 'mánglù de yì tiān', vi: 'một ngày bận rộn' },
        ],
        exampleZh: '即使工作再忙碌，他每周也会抽空陪父母吃顿饭。',
        examplePinyin: 'Jíshǐ gōngzuò zài mánglù, tā měizhōu yě huì chōukòng péi fùmǔ chī dùn fàn.',
        exampleVi: 'Dù công việc có bận rộn đến đâu, mỗi tuần anh ấy cũng tranh thủ ăn một bữa cơm cùng bố mẹ.',
      },
      {
        hanzi: '家人',
        pinyin: 'jiārén',
        meaning: 'người nhà, gia đình',
        pos: 'Danh từ',
        collocations: [
          { zh: '陪伴家人', pinyin: 'péibàn jiārén', vi: 'ở bên gia đình' },
          { zh: '关心家人', pinyin: 'guānxīn jiārén', vi: 'quan tâm người nhà' },
        ],
        exampleZh: '对很多人来说，家人健康平安就是最大的心愿。',
        examplePinyin: 'Duì hěn duō rén lái shuō, jiārén jiànkāng píng’ān jiùshì zuì dà de xīnyuàn.',
        exampleVi: 'Đối với nhiều người, gia đình khỏe mạnh bình an chính là mong ước lớn nhất.',
      },
      {
        hanzi: '兼顾',
        pinyin: 'jiāngù',
        meaning: 'lo liệu cả hai phía, cân bằng',
        pos: 'Động từ',
        collocations: [
          { zh: '兼顾家庭', pinyin: 'jiāngù jiātíng', vi: 'chăm lo cả gia đình' },
          { zh: '难以兼顾', pinyin: 'nányǐ jiāngù', vi: 'khó cân bằng cả hai' },
        ],
        exampleZh: '想同时兼顾事业和家庭，需要提前做好时间规划。',
        examplePinyin: 'Xiǎng tóngshí jiāngù shìyè hé jiātíng, xūyào tíqián zuòhǎo shíjiān guīhuà.',
        exampleVi: 'Muốn cân bằng đồng thời cả sự nghiệp và gia đình cần lập kế hoạch thời gian từ trước.',
      },
      {
        hanzi: '加班',
        pinyin: 'jiābān',
        meaning: 'làm thêm giờ, tăng ca',
        pos: 'Động từ',
        collocations: [
          { zh: '经常加班', pinyin: 'jīngcháng jiābān', vi: 'thường xuyên tăng ca' },
          { zh: '周末加班', pinyin: 'zhōumò jiābān', vi: 'làm thêm cuối tuần' },
        ],
        exampleZh: '最近项目紧，他已经连续加班一个星期了。',
        examplePinyin: 'Zuìjìn xiàngmù jǐn, tā yǐjīng liánxù jiābān yí gè xīngqī le.',
        exampleVi: 'Gần đây dự án gấp, anh ấy đã tăng ca liên tục suốt một tuần rồi.',
      },
      {
        hanzi: '聚会',
        pinyin: 'jùhuì',
        meaning: 'tụ họp, gặp gỡ',
        pos: 'Danh từ / Động từ',
        collocations: [
          { zh: '家庭聚会', pinyin: 'jiātíng jùhuì', vi: 'buổi tụ họp gia đình' },
          { zh: '参加聚会', pinyin: 'cānjiā jùhuì', vi: 'tham gia buổi tụ họp' },
        ],
        exampleZh: '这个周日我们全家准备一起吃顿家庭聚会。',
        examplePinyin: 'Zhège zhōurì wǒmen quánjiā zhǔnbèi yìqǐ chī dùn jiātíng jùhuì.',
        exampleVi: 'Chủ nhật này cả nhà chúng tôi dự định cùng nhau ăn một bữa họp mặt gia đình.',
      },
      {
        hanzi: '忽视',
        pinyin: 'hūshì',
        meaning: 'lơ là, xem nhẹ',
        pos: 'Động từ',
        collocations: [
          { zh: '忽视家人', pinyin: 'hūshì jiārén', vi: 'lơ là người thân' },
          { zh: '容易忽视', pinyin: 'róngyì hūshì', vi: 'dễ bị xem nhẹ' },
        ],
        exampleZh: '千万别因为工作太忙，就忽视了身边爱你的人。',
        examplePinyin: 'Qiānwàn bié yīnwèi gōngzuò tài máng, jiù hūshì le shēnbiān ài nǐ de rén.',
        exampleVi: 'Nhất định đừng vì công việc quá bận mà lơ là những người yêu thương bên cạnh bạn.',
      },
      {
        hanzi: '幸福',
        pinyin: 'xìngfú',
        meaning: 'hạnh phúc',
        pos: 'Tính từ / Danh từ',
        collocations: [
          { zh: '幸福生活', pinyin: 'xìngfú shēnghuó', vi: 'cuộc sống hạnh phúc' },
          { zh: '感到幸福', pinyin: 'gǎndào xìngfú', vi: 'cảm thấy hạnh phúc' },
        ],
        exampleZh: '一家人坐在一起聊聊天，其实就非常幸福。',
        examplePinyin: 'Yì jiā rén zuò zài yìqǐ liáoliáo tiān, qíshí jiù fēicháng xìngfú.',
        exampleVi: 'Cả nhà ngồi bên nhau trò chuyện đôi câu, thật ra đã rất hạnh phúc rồi.',
      },
      {
        hanzi: '温暖',
        pinyin: 'wēnnuǎn',
        meaning: 'ấm áp',
        pos: 'Tính từ / Động từ',
        collocations: [
          { zh: '感到温暖', pinyin: 'gǎndào wēnnuǎn', vi: 'cảm thấy ấm áp' },
          { zh: '温暖的家', pinyin: 'wēnnuǎn de jiā', vi: 'mái ấm gia đình' },
        ],
        exampleZh: '下班回家吃到热乎乎的晚饭，心里觉得特别温暖。',
        examplePinyin: 'Xiàbān huíjiā chīdào rèhūhū de wǎnfàn, xīnlǐ juéde tèbié wēnnuǎn.',
        exampleVi: 'Tan làm về nhà được ăn bữa tối nóng hổi, trong lòng thấy ấm áp vô cùng.',
      },
      {
        hanzi: '关怀',
        pinyin: 'guānhuái',
        meaning: 'quan tâm, chăm lo',
        pos: 'Động từ / Danh từ',
        collocations: [
          { zh: '体贴关怀', pinyin: 'tǐtiē guānhuái', vi: 'quan tâm chu đáo' },
          { zh: '日常关怀', pinyin: 'rìcháng guānhuái', vi: 'sự quan tâm hằng ngày' },
        ],
        exampleZh: '一句简单的问候，也能让老人感受到真诚的关怀。',
        examplePinyin: 'Yí jù jiǎndān de wènhòu, yě néng ràng lǎorén gǎnshòu dào zhēnchéng de guānhuái.',
        exampleVi: 'Một câu hỏi thăm giản dị cũng giúp người lớn tuổi cảm nhận được sự quan tâm chân thành.',
      },
      {
        hanzi: '周末',
        pinyin: 'zhōumò',
        meaning: 'cuối tuần',
        pos: 'Danh từ',
        collocations: [
          { zh: '度过周末', pinyin: 'dùguò zhōumò', vi: 'trải qua cuối tuần' },
          { zh: '周末时光', pinyin: 'zhōumò shíguāng', vi: 'khoảng thời gian cuối tuần' },
        ],
        exampleZh: '我尽量把周末的时间留出来，不打开工作电脑。',
        examplePinyin: 'Wǒ jǐnliàng bǎ zhōumò de shíjiān liú chūlái, bù dǎkāi gōngzuò diànnǎo.',
        exampleVi: 'Mình cố gắng dành riêng thời gian cuối tuần và không mở máy tính công việc.',
      },
      {
        hanzi: '分配',
        pinyin: 'fēnpèi',
        meaning: 'phân bổ, chia đều',
        pos: 'Động từ',
        collocations: [
          { zh: '分配时间', pinyin: 'fēnpèi shíjiān', vi: 'phân bổ thời gian' },
          { zh: '合理分配', pinyin: 'hélǐ fēnpèi', vi: 'phân bổ hợp lý' },
        ],
        exampleZh: '学会合理分配时间，工作和生活才不会互相打扰。',
        examplePinyin: 'Xuéhuì hélǐ fēnpèi shíjiān, gōngzuò hé shēnghuó cái búhuì hùxiāng dǎrǎo.',
        exampleVi: 'Học cách phân bổ thời gian hợp lý thì công việc và cuộc sống mới không ảnh hưởng lẫn nhau.',
      },
      {
        hanzi: '安心',
        pinyin: 'ānxīn',
        meaning: 'yên tâm, an lòng',
        pos: 'Tính từ / Động từ',
        collocations: [
          { zh: '安心工作', pinyin: 'ānxīn gōngzuò', vi: 'yên tâm làm việc' },
          { zh: '心里安心', pinyin: 'xīnlǐ ānxīn', vi: 'trong lòng yên tâm' },
        ],
        exampleZh: '家里有彼此的支持，在外拼搏的人才能更加安心。',
        examplePinyin: 'Jiālǐ yǒu bǐcǐ de zhīchí, zàiwài pīnbó de rén cái néng gèngjiā ānxīn.',
        exampleVi: 'Trong nhà có sự ủng hộ lẫn nhau, người phấn đấu bên ngoài mới có thể thêm yên tâm.',
      },
    ],
    grammar: [
      {
        pattern: '既 + Tính từ / Cụm động từ A，又 + Tính từ / Cụm động từ B',
        title: 'Kết hợp song song hai mặt tích cực (hoặc cùng chiều)',
        explanation:
          'Dùng để liên kết hai tính chất, trạng thái hoặc hành động cùng tồn tại song song và bổ trợ cho nhau.',
        examples: [
          {
            zh: '合理分配时间能让我们既做好工作，又照顾好家人。',
            pinyin: 'Hélǐ fēnpèi shíjiān néng ràng wǒmen jì zuòhǎo gōngzuò, yòu zhàogù hǎo jiārén.',
            vi: 'Phân bổ thời gian hợp lý giúp chúng ta vừa làm tốt công việc, vừa chăm lo tốt gia đình.',
          },
          {
            zh: '这个周末既轻松，又充满了温暖的回忆。',
            pinyin: 'Zhège zhōumò jì qīngsōng, yòu chōngmǎn le wēnnuǎn de huíyì.',
            vi: 'Cuối tuần này vừa nhẹ nhàng, vừa tràn ngập kỷ niệm ấm áp.',
          },
        ],
        commonMistake:
          'Không kết hợp một vế tích cực với một vế tiêu cực khi dùng "既……又……"; khi đối lập nên dùng "虽然……但是……".',
      },
      {
        pattern: '在 + Bối cảnh / Khoảng thời gian + 中，别忘了 + Hành động',
        title: 'Lời nhắc nhở giàu cảm xúc',
        explanation:
          'Rất tự nhiên khi dùng để nhắc nhở ai đó đừng bỏ quên giá trị quan trọng giữa nhịp sống vội vã.',
        examples: [
          {
            zh: '在忙碌的工作中，别忘了经常关心家人。',
            pinyin: 'Zài mánglù de gōngzuò zhōng, bié wàngle jīngcháng guānxīn jiārén.',
            vi: 'Trong công việc bận rộn, đừng quên thường xuyên quan tâm đến gia đình.',
          },
          {
            zh: '在追求事业的道路中，别忘了好好休息。',
            pinyin: 'Zài zhuīqiú shìyè de dàolù zhōng, bié wàngle hǎohǎo xiūxi.',
            vi: 'Trên hành trình theo đuổi sự nghiệp, đừng quên nghỉ ngơi tử tế.',
          },
        ],
        commonMistake:
          'Chú ý "忘了" có thể đi trực tiếp với động từ ("别忘了吃饭"), không thêm "的" giữa "忘了" và động từ.',
      },
      {
        pattern: '与其……，不如…… / 不管……，都要……',
        title: 'Nhấn mạnh ưu tiên trong cuộc sống',
        explanation:
          'Kết hợp "不管……都……" giúp nhấn mạnh cam kết lâu dài không thay đổi dù lịch trình bận rộn đến đâu.',
        examples: [
          {
            zh: '不管平时加班多晚，周末我都会陪家人一起吃饭。',
            pinyin: 'Bùguǎn píngshí jiābān duō wǎn, zhōumò wǒ dōu huì péi jiārén yìqǐ chīfàn.',
            vi: 'Bất kể ngày thường tăng ca muộn đến đâu, cuối tuần mình đều ăn cơm cùng gia đình.',
          },
          {
            zh: '不管工作有多重要，身体健康和家庭幸福都值得珍惜。',
            pinyin: 'Bùguǎn gōngzuò yǒu duō zhòngyào, shēntǐ jiànkāng hé jiātíng xìngfú dōu zhíde zhēnxī.',
            vi: 'Dù công việc quan trọng đến mấy, sức khỏe và hạnh phúc gia đình đều đáng trân trọng.',
          },
        ],
        commonMistake:
          '"不管" giống "无论" về cách dùng, vế đầu thường chứa từ nghi vấn ("多晚", "怎么", "什么") hoặc lựa chọn ("A 还是 B"), vế sau luôn có "都".',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Đồng nghiệp hỏi thăm chuyện gia đình',
        speaker: '冯静',
        zh: '你这阵子几乎天天加班，周末也打算去公司吗？',
        pinyin: 'Nǐ zhè zhènzi jīhū tiāntiān jiābān, zhōumò yě dǎsuàn qù gōngsī ma?',
        vi: 'Dạo này bạn gần như tăng ca mỗi ngày, cuối tuần cũng định đến công ty à?',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp hỏi thăm chuyện gia đình',
        speaker: '郭峰',
        zh: '不去啦，我已经答应妻子周末带孩子去公园，不能再忽视家人了。',
        pinyin: 'Bú qù la, wǒ yǐjīng dāying qīzi zhōumò dài háizi qù gōngyuán, bùnéng zài hūshì jiārén le.',
        vi: 'Không đi đâu, mình đã hứa với vợ cuối tuần đưa con đi công viên rồi, không thể lơ là gia đình nữa.',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp hỏi thăm chuyện gia đình',
        speaker: '冯静',
        zh: '说得对！工作的目的是让生活更幸福，可别忙丢了最重要的陪伴。',
        pinyin: 'Shuō de duì! Gōngzuò de mùdì shì ràng shēnghuó gèng xìngfú, kě bié máng diū le zuì zhòngyào de péibàn.',
        vi: 'Nói đúng lắm! Mục đích của công việc là giúp cuộc sống hạnh phúc hơn, đừng vì bận mà đánh mất sự đồng hành quan trọng nhất.',
      },
      {
        scene: 'Tình huống 1 · Đồng nghiệp hỏi thăm chuyện gia đình',
        speaker: '郭峰',
        zh: '是啊，前几天母亲提醒我少熬夜，听了心里觉得特别温暖。',
        pinyin: 'Shì a, qián jǐ tiān mǔqīn tíxǐng wǒ shǎo áoyè, tīng le xīnlǐ juéde tèbié wēnnuǎn.',
        vi: 'Đúng thế, mấy hôm trước mẹ nhắc mình bớt thức khuya, nghe xong trong lòng thấy ấm áp lắm.',
      },
      {
        scene: 'Tình huống 2 · Cách cân bằng thời gian',
        speaker: '冯静',
        zh: '你是怎么做到兼顾工作和家庭的？',
        pinyin: 'Nǐ shì zěnme zuòdào jiāngù gōngzuò hé jiātíng de?',
        vi: 'Bạn làm thế nào để cân bằng được cả công việc và gia đình vậy?',
      },
      {
        scene: 'Tình huống 2 · Cách cân bằng thời gian',
        speaker: '郭峰',
        zh: '我尽量合理分配白天的时间，提高效率，下班后就少看工作群。',
        pinyin: 'Wǒ jǐnliàng hélǐ fēnpèi báitiān de shíjiān, tígāo xiàolǜ, xiàbān hòu jiù shǎo kàn gōngzuòqún.',
        vi: 'Mình cố gắng phân bổ hợp lý thời gian ban ngày để tăng hiệu suất, tan làm rồi thì ít xem nhóm công việc.',
      },
      {
        scene: 'Tình huống 2 · Cách cân bằng thời gian',
        speaker: '冯静',
        zh: '这样既能让家人感受到关怀，自己第二天上班也更安心。',
        pinyin: 'Zhèyàng jì néng ràng jiārén gǎnshòu dào guānhuái, zìjǐ dì-èr tiān shàngbān yě gèng ānxīn.',
        vi: 'Như thế vừa giúp gia đình cảm nhận được sự quan tâm, hôm sau mình đi làm cũng yên tâm hơn.',
      },
    ],
    readingPassage: {
      title: '给忙碌的生活留一点温柔',
      zh: '现代人的生活节奏越来越快，很多人为了事业经常加班，却在不知不觉中忽视了身边的家人。其实，努力工作和享受亲情并不矛盾，关键在于如何合理分配时间。只要我们在工作时间保持专注、提高效率，就能把晚上和周末留出来，参加温暖的家庭聚会，或者只是安静地陪父母聊聊天。不管外面的世界多忙碌，来自家人的关怀始终让人感到安心和幸福。学会兼顾工作与家庭，才是长久而成熟的生活方式。',
      pinyin:
        'Xiàndàirén de shēnghuó jiézòu yuèláiyuè kuài, hěn duō rén wèile shìyè jīngcháng jiābān, què zài bùzhī-bùjué zhōng hūshì le shēnbiān de jiārén. Qíshí, nǔlì gōngzuò hé xiǎngshòu qīnqíng bìng bù máodùn, guānjiàn zàiyú rúhé hélǐ fēnpèi shíjiān. Zhǐyào wǒmen zài gōngzuò shíjiān bǎochí zhuānzhù, tígāo xiàolǜ, jiù néng bǎ wǎnshang hé zhōumò liú chūlái, cānjiā wēnnuǎn de jiātíng jùhuì, huòzhě zhǐshì ānjìng de péi fùmǔ liáoliáo tiān. Bùguǎn wàimiàn de shìjiè duō mánglù, láizì jiārén de guānhuái shǐzhōng ràng rén gǎndào ānxīn hé xìngfú. Xuéhuì jiāngù gōngzuò yǔ jiātíng, cái shì chángjiǔ ér chéngshú de shēnghuó fāngshì.',
      vi: 'Nhịp sống của người hiện đại ngày càng nhanh, nhiều người vì sự nghiệp thường xuyên tăng ca nhưng vô tình lại lơ là người thân bên cạnh. Thật ra, chăm chỉ làm việc và tận hưởng tình cảm gia đình không hề mâu thuẫn, mấu chốt nằm ở cách phân bổ thời gian hợp lý. Chỉ cần chúng ta giữ tập trung và nâng cao hiệu suất trong giờ làm, chúng ta có thể dành buổi tối và cuối tuần để tham gia buổi tụ họp gia đình ấm áp, hoặc đơn giản là ngồi yên tĩnh trò chuyện với bố mẹ. Dù thế giới bên ngoài có bận rộn đến đâu, sự quan tâm từ người nhà luôn khiến ta cảm thấy yên lòng và hạnh phúc. Học cách cân bằng công việc và gia đình mới là lối sống bền vững và trưởng thành.',
      questions: [
        {
          question: 'Theo bài đọc, làm thế nào để vừa nỗ lực làm việc vừa không lơ là gia đình?',
          options: [
            'Xin nghỉ việc hoàn toàn để ở nhà cả tuần',
            'Tập trung nâng cao hiệu suất trong giờ làm để dành buổi tối và cuối tuần cho gia đình',
            'Chỉ gọi điện cho gia đình mỗi năm một lần',
            'Mang việc về làm suốt ngày cuối tuần',
          ],
          answerIndex: 1,
          explanation: 'Bài đọc chỉ rõ: 只要我们在工作时间保持专注、提高效率，就能把晚上和周末留出来.',
        },
        {
          question: 'Quan điểm chính mà tác giả muốn gửi gắm qua bài đọc là gì?',
          options: [
            'Công việc và tình thân luôn trái ngược hoàn toàn',
            'Phải chấp nhận bỏ qua gia đình nếu muốn làm việc tốt',
            'Cân bằng được công việc và gia đình mới là lối sống bền vững và trưởng thành',
            'Tăng ca càng nhiều thì gia đình càng hạnh phúc',
          ],
          answerIndex: 2,
          explanation: 'Câu kết bài đọc khẳng định: 学会兼顾工作与家庭，才是长久而成熟的生活方式.',
        },
      ],
    },
    wordComparisons: [
      {
        words: ['关怀', '关心'],
        pinyins: ['guānhuái', 'guānxīn'],
        difference:
          '"关心" là từ phổ thông dùng cho cả người, việc và vấn đề (quan tâm đến sức khỏe, tin tức, công việc). "关怀" sắc thái ấm áp, trân trọng và trang trọng hơn, thường chỉ sự chăm lo tinh thần sâu sắc dành cho người thân, học trò hay người lớn tuổi.',
        examples: [
          {
            zh: '他非常关心这个项目的进展。',
            pinyin: 'Tā fēicháng guānxīn zhège xiàngmù de jìnzhǎn.',
            vi: 'Anh ấy rất quan tâm đến tiến độ của dự án này.',
          },
          {
            zh: '父母无微不至的关怀让我充满力量。',
            pinyin: 'Fùmǔ wúwēi-búzhì de guānhuái ràng wǒ chōngmǎn lìliang.',
            vi: 'Sự chăm lo chu đáo của cha mẹ khiến tôi tràn đầy sức mạnh.',
          },
        ],
      },
      {
        words: ['兼顾', '照顾'],
        pinyins: ['jiāngù', 'zhàogù'],
        difference:
          '"兼顾" nhấn mạnh cùng lúc lo liệu, giữ cân bằng cho hai hoặc nhiều phía (công việc và gia đình, học tập và sức khỏe). "照顾" nhấn mạnh chăm nom, trông nom cụ thể người hoặc vật.',
        examples: [
          {
            zh: '她努力兼顾学业和兼职工作。',
            pinyin: 'Tā nǔlì jiāngù xuéyè hé jiānzhí gōngzuò.',
            vi: 'Cô ấy cố gắng cân bằng cả việc học lẫn công việc làm thêm.',
          },
          {
            zh: '周末我留在家里照顾生病的奶奶。',
            pinyin: 'Zhōumò wǒ liú zài jiālǐ zhàogù shēngbìng de nǎinai.',
            vi: 'Cuối tuần tôi ở nhà chăm sóc bà nội bị ốm.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Bữa cơm đoàn viên và giá trị gia đình',
      titleZh: '家和万事兴',
      content:
        'Trong văn hóa Trung Quốc, câu "家和万事兴" (gia đình hòa thuận thì mọi việc hưng thịnh) vẫn giữ nguyên giá trị giữa xã hội hiện đại. Dù nhiều người trẻ đi làm xa quê, các dịp tụ họp cuối tuần hay bữa cơm đoàn viên dịp Trung thu và Tết luôn là sợi dây giữ gìn sự ấm áp cho mỗi gia đình.',
      tips: [
        'Khi bận rộn không về nhà được, một cuộc gọi video 10 phút cũng mang lại rất nhiều niềm vui cho bố mẹ.',
        'Đặt điện thoại úp xuống trong bữa ăn gia đình để thực sự lắng nghe và hiện diện cùng người thân.',
        'Chăm sóc sức khỏe của chính mình cũng là một cách quan trọng để gia đình luôn được yên tâm (安心).',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ điền vào chỗ trống: 想同时___事业和家庭，需要合理分配时间。',
        options: ['忽视', '加班', '兼顾', '聚会'],
        answerIndex: 2,
        explanation: '"兼顾事业和家庭" nghĩa là cân bằng cả sự nghiệp và gia đình.',
      },
      {
        question: 'Câu nào dùng đúng cấu trúc "既……又……"?',
        options: [
          '他既想做好工作，又想多陪伴家人。',
          '他既努力工作，但是忽视了家人。',
          '周末既下雨，又很冷，所以我很温暖。',
          '这个计划既不合理，又非常方便。',
        ],
        answerIndex: 0,
        explanation: 'Hai vế song song cùng chiều được nối tự nhiên bằng "既……又……".',
      },
      {
        question: 'Từ "忽视" mang nghĩa tiếng Việt là gì?',
        options: ['Trân trọng', 'Lơ là, xem nhẹ', 'Yên tâm', 'Phân bổ'],
        answerIndex: 1,
        explanation: '"忽视" nghĩa là xem nhẹ, không để ý đúng mức.',
      },
      {
        question: 'Câu "别忘了多关心家人" khuyên chúng ta điều gì?',
        options: [
          'Hãy quên gia đình đi để tập trung tăng ca',
          'Đừng quên quan tâm đến gia đình nhiều hơn',
          'Chỉ nên quan tâm gia đình khi thất nghiệp',
          'Không cần phân bổ thời gian cho cuối tuần',
        ],
        answerIndex: 1,
        explanation: '"别忘了" là lời nhắc nhở đừng quên làm một việc quan trọng.',
      },
      {
        question: 'Câu "家和万事兴" thể hiện giá trị văn hóa nào?',
        options: [
          'Gia đình hòa thuận là nền tảng giúp mọi việc thuận lợi',
          'Đi làm xa nhà quan trọng hơn mọi thứ',
          'Không nên tổ chức tụ họp gia đình',
          'Phải tăng ca cả cuối tuần mới thành công',
        ],
        answerIndex: 0,
        explanation: '"家和万事兴" nhấn mạnh sự hòa thuận, ấm áp trong gia đình giúp mọi việc đều hanh thông.',
      },
    ],
  },
];
