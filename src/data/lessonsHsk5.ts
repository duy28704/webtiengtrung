import type { Lesson } from '../types';

/**
 * 10 curated HSK 5 lessons aligned with HSK 3.0 standard.
 * Strictly Simplified Chinese + tone-marked Pinyin + Vietnamese meanings only.
 * No Traditional Chinese characters and no Sino-Vietnamese (Hán Việt) readings.
 */
export const LESSONS_HSK5: Lesson[] = [
  // ==================== BÀI 1 ====================
  {
    id: 'hsk5-u1',
    level: 5,
    unit: 1,
    title: 'Tâm lý học & Thái độ trước thất bại',
    titleZh: '面对挫折，调整心态最重要',
    titlePinyin: 'Miànduì cuòzhé, tiáozhěng xīntài zuì zhòngyào',
    description:
      'Học cách diễn đạt cảm xúc sâu sắc, phân tích nguyên nhân thất bại và giữ vững tinh thần lạc quan khi rơi vào giai đoạn khó khăn.',
    vocabulary: [
      {
        hanzi: '挫折',
        pinyin: 'cuòzhé',
        meaning: 'thất bại, trắc trở',
        pos: 'Danh từ',
        exampleZh: '年轻时经历一些挫折，能让人变得更加成熟。',
        examplePinyin: 'Niánqīng shí jīnglì yìxiē cuòzhé, néng ràng rén biàndé gèngjiā chéngshú.',
        exampleVi: 'Trải qua vài lần trắc trở khi còn trẻ giúp con người trở nên chín chắn hơn.',
      },
      {
        hanzi: '心态',
        pinyin: 'xīntài',
        meaning: 'tâm thái, thái độ tinh thần',
        pos: 'Danh từ',
        exampleZh: '面对激烈的竞争，保持平和的心态尤为关键。',
        examplePinyin: 'Miànduì jīliè de jìngzhēng, bǎochí pínghé de xīntài yóuwéi guānjiàn.',
        exampleVi: 'Trước sự cạnh tranh gay gắt, giữ tâm thế bình tĩnh đặc biệt quan trọng.',
      },
      {
        hanzi: '调整',
        pinyin: 'tiáozhěng',
        meaning: 'điều chỉnh',
        pos: 'Động từ',
        exampleZh: '发现计划不合理后，团队立刻调整了工作方向。',
        examplePinyin: 'Fāxiàn jìhuà bù hélǐ hòu, tuánduì lìkè tiáozhěng le gōngzuò fāngxiàng.',
        exampleVi: 'Sau khi nhận ra kế hoạch chưa hợp lý, cả nhóm lập tức điều chỉnh hướng làm việc.',
      },
      {
        hanzi: '缓解',
        pinyin: 'huǎnjiě',
        meaning: 'xoa dịu, làm dịu bớt',
        pos: 'Động từ',
        exampleZh: '每天晚上散步半小时，有助于缓解一天的焦虑。',
        examplePinyin: 'Měitiān wǎnshang sànbù bàn xiǎoshí, yǒuzhù yú huǎnjiě yìtiān de jiāolǜ.',
        exampleVi: 'Đi bộ nửa tiếng mỗi tối giúp làm dịu bớt nỗi lo âu sau một ngày dài.',
      },
      {
        hanzi: '崩溃',
        pinyin: 'bēngkuì',
        meaning: 'suy sụp, sụp đổ',
        pos: 'Động từ',
        exampleZh: '连续熬夜加上项目失败，让她差点情绪崩溃。',
        examplePinyin: 'Liánxù áoyè jiāshàng xiàngmù shībài, ràng tā chàdiǎn qíngxù bēngkuì.',
        exampleVi: 'Thức khuya liên tục cộng thêm dự án thất bại khiến cô ấy suýt suy sụp cảm xúc.',
      },
      {
        hanzi: '反思',
        pinyin: 'fǎnsī',
        meaning: 'tự nhìn nhận lại, suy ngẫm sâu',
        pos: 'Động từ',
        exampleZh: '犯错不可怕，可怕的是从来不愿认真反思原因。',
        examplePinyin: 'Fàncuò bù kěpà, kěpà de shì cónglái búyuàn rènzhēn fǎnsī yuányīn.',
        exampleVi: 'Mắc sai lầm không đáng sợ, đáng sợ là không bao giờ chịu suy ngẫm kỹ nguyên nhân.',
      },
      {
        hanzi: '乐观',
        pinyin: 'lèguān',
        meaning: 'lạc quan',
        pos: 'Tính từ',
        exampleZh: '无论遇到多大困难，他总是用乐观的态度面对。',
        examplePinyin: 'Wúlùn yùdào duō dà kùnnan, tā zǒngshì yòng lèguān de tàidù miànduì.',
        exampleVi: 'Dù gặp khó khăn lớn đến đâu, anh ấy vẫn luôn đối mặt bằng thái độ lạc quan.',
      },
      {
        hanzi: '克服',
        pinyin: 'kèfú',
        meaning: 'vượt qua, khắc phục',
        pos: 'Động từ',
        exampleZh: '通过反复练习，她终于克服了上台演讲的恐惧。',
        examplePinyin: 'Tōngguò fǎnfù liànxí, tā zhōngyú kèfú le shàngtái yǎnjiǎng de kǒngjù.',
        exampleVi: 'Nhờ luyện tập nhiều lần, cô ấy cuối cùng đã vượt qua nỗi sợ nói trước đám đông.',
      },
      {
        hanzi: '情绪',
        pinyin: 'qíngxù',
        meaning: 'cảm xúc, tâm trạng',
        pos: 'Danh từ',
        exampleZh: '做重要决定之前，我们应该先控制好自己的情绪。',
        examplePinyin: 'Zuò zhòngyào juédìng zhīqián, wǒmen yīnggāi xiān kòngzhì hǎo zìjǐ de qíngxù.',
        exampleVi: 'Trước khi đưa ra quyết định quan trọng, chúng ta nên kiểm soát tốt cảm xúc của mình.',
      },
      {
        hanzi: '承受',
        pinyin: 'chéngshòu',
        meaning: 'chịu đựng, gánh chịu',
        pos: 'Động từ',
        exampleZh: '每个人能承受的心理压力都不一样，不必盲目比较。',
        examplePinyin: 'Měi gè rén néng chéngshòu de xīnlǐ yālì dōu bù yíyàng, búbì mángmù bǐjiào.',
        exampleVi: 'Mỗi người có sức chịu đựng áp lực tâm lý khác nhau, không cần so sánh mù quáng.',
      },
      {
        hanzi: '低谷',
        pinyin: 'dīgǔ',
        meaning: 'giai đoạn chạm đáy, lúc khó khăn nhất',
        pos: 'Danh từ',
        exampleZh: '正是在人生的低谷里，他看清了谁才是真正的朋友。',
        examplePinyin: 'Zhèngshì zài rénshēng de dīgǔ lǐ, tā kànqīng le shéi cái shì zhēnzhèng de péngyou.',
        exampleVi: 'Chính trong giai đoạn khó khăn nhất cuộc đời, anh ấy nhận ra ai mới là bạn thật sự.',
      },
      {
        hanzi: '振作',
        pinyin: 'zhènzuò',
        meaning: 'vực dậy, phấn chấn trở lại',
        pos: 'Động từ',
        exampleZh: '休息了两天后，他很快振作起来，重新投入工作。',
        examplePinyin: 'Xiūxi le liǎng tiān hòu, tā hěn kuài zhènzuò qǐlái, chóngxīn tóurù gōngzuò.',
        exampleVi: 'Sau khi nghỉ ngơi hai ngày, anh ấy nhanh chóng vực dậy và bắt tay vào công việc lại.',
      },
    ],
    grammar: [
      {
        pattern: '尽管……，却……',
        title: 'Nhấn mạnh sự tương phản bất ngờ',
        explanation:
          '“尽管” nêu sự thật hoặc hoàn cảnh có thật ở vế đầu, còn “却” ở vế sau tạo điểm nhấn đối lập rõ rệt và sắc thái trang trọng hơn “但是”.',
        examples: [
          {
            zh: '尽管考试没通过，他却没有放弃下一年的申请。',
            pinyin: 'Jǐnguǎn kǎoshì méi tōngguò, tā què méiyǒu fàngqì xià yì nián de shēnqǐng.',
            vi: 'Mặc dù thi không đỗ, anh ấy lại không từ bỏ hồ sơ cho năm sau.',
          },
          {
            zh: '尽管心里很难过，她却依然在家人面前保持微笑。',
            pinyin: 'Jǐnguǎn xīnli hěn nánguò, tā què yīrán zài jiārén miànqián bǎochí wēixiào.',
            vi: 'Dù trong lòng rất buồn, cô ấy vẫn giữ nụ cười trước mặt gia đình.',
          },
          {
            zh: '尽管办法简单，却有效地缓解了他的紧张情绪。',
            pinyin: 'Jǐnguǎn bànfǎ jiǎndān, què yǒuxiào de huǎnjiě le tā de jǐnzhāng qíngxù.',
            vi: 'Tuy cách làm đơn giản nhưng lại xoa dịu hiệu quả sự căng thẳng của anh ấy.',
          },
        ],
        commonMistake:
          'Không đặt “却” trước chủ ngữ của vế sau; sai: “尽管很难，却他坚持下来”。 Đúng: “尽管很难，他却坚持下来”。',
      },
      {
        pattern: '与其说 A，不如说 B',
        title: 'Chỉnh lại cách nhìn cho chính xác hơn',
        explanation:
          'Dùng khi người nói muốn diễn đạt rằng nhận định B phản ánh đúng bản chất sự việc hơn nhận định A (“nói là A chi bằng nói là B”).',
        examples: [
          {
            zh: '这次失败与其说是运气不好，不如说是准备不够充分。',
            pinyin: 'Zhè cì shībài yǔqí shuō shì yùnqì bù hǎo, bùrú shuō shì zhǔnbèi bùgòu chōngfèn.',
            vi: 'Thất bại lần này nói là do xui xẻo chi bằng nói là chuẩn bị chưa đủ kỹ.',
          },
          {
            zh: '与其说她性格坚强，不如说她学会了接纳自己的脆弱。',
            pinyin: 'Yǔqí shuō tā xìnggé jiānqiáng, bùrú shuō tā xuéhuì le jiēnà zìjǐ de cuìruò.',
            vi: 'Nói cô ấy tính cách mạnh mẽ chi bằng nói cô ấy đã học cách chấp nhận sự yếu đuối của mình.',
          },
        ],
        commonMistake:
          'Tránh lược mất “说” nếu hai vế là hai cách định nghĩa/nhận định; nếu chọn hành động thì dùng “与其 A，不如 B”.',
      },
      {
        pattern: '主语 + 往往 + Động từ/Cụm động từ',
        title: 'Diễn tả quy luật thường xảy ra trong thực tế',
        explanation:
          '“往往” dùng để nêu kết quả mang tính quy luật, tổng kết từ kinh nghiệm trước đó, khác với “常常” vốn có thể dùng cho kế hoạch tương lai.',
        examples: [
          {
            zh: '人在情绪激动时，往往容易说出让自己后悔的话。',
            pinyin: 'Rén zài qíngxù jīdòng shí, wǎngwǎng róngyì shuō chū ràng zìjǐ hòuhuǐ de huà.',
            vi: 'Con người khi xúc động thường dễ thốt ra những lời khiến bản thân hối hận.',
          },
          {
            zh: '真正打败我们的，往往不是困难本身，而是失去信心。',
            pinyin: 'Zhēnzhèng dǎbài wǒmen de, wǎngwǎng bú shì kùnnan běnshēn, érshì shīqù xìnxīn.',
            vi: 'Thứ thật sự đánh bại chúng ta thường không phải bản thân khó khăn mà là mất đi niềm tin.',
          },
        ],
        commonMistake:
          'Không dùng “往往” cho dự định cá nhân ở tương lai (sai: “我明年往往去上海”); hãy dùng “常常” hoặc “打算经常”.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Tâm sự sau khi trượt vòng phỏng vấn',
        speaker: '林静',
        zh: '我准备了两个月，结果还是没通过终面，感觉整个人都快崩溃了。',
        pinyin: 'Wǒ zhǔnbèi le liǎng gè yuè, jiéguǒ háishi méi tōngguò zhōngmiàn, gǎnjué zhěnggè rén dōu kuài bēngkuì le.',
        vi: 'Mình chuẩn bị suốt hai tháng mà vẫn trượt vòng phỏng vấn cuối, cảm giác sắp suy sụp rồi.',
      },
      {
        scene: 'Tình huống 1 · Tâm sự sau khi trượt vòng phỏng vấn',
        speaker: '陈宇',
        zh: '先允许自己难过一会儿，别急着否定自己。你现在最需要的是缓解情绪。',
        pinyin: 'Xiān yǔnxǔ zìjǐ nánguò yíhuìr, bié jízhe fǒudìng zìjǐ. Nǐ xiànzài zuì xūyào de shì huǎnjiě qíngxù.',
        vi: 'Cứ cho phép mình buồn một chút đã, đừng vội phủ nhận bản thân. Điều cậu cần nhất bây giờ là xoa dịu cảm xúc.',
      },
      {
        scene: 'Tình huống 1 · Tâm sự sau khi trượt vòng phỏng vấn',
        speaker: '林静',
        zh: '可是我一直想不明白，到底哪里出了问题。',
        pinyin: 'Kěshì wǒ yìzhí xiǎng bu míngbai, dàodǐ nǎlǐ chū le wèntí.',
        vi: 'Nhưng mình vẫn không hiểu rốt cuộc mình sai ở đâu.',
      },
      {
        scene: 'Tình huống 1 · Tâm sự sau khi trượt vòng phỏng vấn',
        speaker: '陈宇',
        zh: '尽管结果不理想，但这次经历却能帮你看清短板。等心态平复了，我们再一起反思。',
        pinyin: 'Jǐnguǎn jiéguǒ bù lǐxiǎng, dàn zhè cì jīnglì què néng bāng nǐ kànqīng duǎnbǎn. Děng xīntài píngfù le, wǒmen zài yìqǐ fǎnsī.',
        vi: 'Dù kết quả không như mong đợi nhưng trải nghiệm này lại giúp cậu thấy rõ điểm yếu. Đợi tâm trạng ổn lại, bọn mình cùng nhìn nhận lại nhé.',
      },
      {
        scene: 'Tình huống 2 · Hai ngày sau ở quán cà phê',
        speaker: '林静',
        zh: '昨晚我冷静地梳理了一遍面试题，与其说我实力不够，不如说表达太紧张了。',
        pinyin: 'Zuówǎn wǒ lěngjìng de shūlǐ le yíbiàn miànshìtí, yǔqí shuō wǒ shílì búgòu, bùrú shuō biǎodá tài jǐnzhāng le.',
        vi: 'Tối qua mình bình tĩnh rà soát lại bộ câu hỏi phỏng vấn, nói mình thiếu năng lực chi bằng nói lúc diễn đạt bị căng thẳng quá.',
      },
      {
        scene: 'Tình huống 2 · Hai ngày sau ở quán cà phê',
        speaker: '陈宇',
        zh: '能这样想说明你已经振作起来了。接下来多模拟几次，就能慢慢克服这个弱点。',
        pinyin: 'Néng zhèyàng xiǎng shuōmíng nǐ yǐjīng zhènzuò qǐlái le. Jiēxiàlái duō mónǐ jǐ cì, jiù néng mànmàn kèfú zhège ruòdiǎn.',
        vi: 'Nghĩ được như vậy chứng tỏ cậu đã vực dậy rồi đấy. Tới đây tập mô phỏng thêm vài lần là có thể dần khắc phục điểm yếu này.',
      },
      {
        scene: 'Tình huống 2 · Hai ngày sau ở quán cà phê',
        speaker: '林静',
        zh: '谢谢你！走过这次低谷，我觉得自己承受压力的能力也变强了。',
        pinyin: 'Xièxie nǐ! Zǒuguò zhè cì dīgǔ, wǒ juéde zìjǐ chéngshòu yālì de nénglì yě biàn qiáng le.',
        vi: 'Cảm ơn cậu! Bước qua giai đoạn trũng này, mình thấy khả năng chịu áp lực của bản thân cũng mạnh hơn rồi.',
      },
    ],
    readingPassage: {
      title: '把挫折当成成长的台阶',
      zh: '在漫长的人生道路上，几乎没有人能够一帆风顺。面对突然到来的挫折，我们往往会陷入焦虑，甚至感到情绪崩溃。其实，短暂的失落非常正常，关键在于我们如何调整心态。与其一味抱怨命运不公，不如静下心来认真反思其中的原因，把每一次失败都当作积累经验的机会。当你学会接纳不完美的自己，保持乐观并逐步克服眼前的障碍，就会发现，那些曾经难以承受的低谷，最终都会变成让你更加坚韧的台阶。',
      pinyin:
        'Zài màncháng de rénshēng dàolù shàng, jīhū méiyǒu rén nénggòu yìfān-fēngshùn. Miànduì tūrán dàolái de cuòzhé, wǒmen wǎngwǎng huì xiànrù jiāolǜ, shènzhì gǎndào qíngxù bēngkuì. Qíshí, duǎnzàn de shīluò fēicháng zhèngcháng, guānjiàn zàiyú wǒmen rúhé tiáozhěng xīntài. Yǔqí yíwèi bàoyuàn mìngyùn bùgōng, bùrú jìngxià xīn lái rènzhēn fǎnsī qízhōng de yuányīn, bǎ měi yí cì shībài dōu dàngzuò jīlěi jīngyàn de jīhuì. Dāng nǐ xuéhuì jiēnà bù wánměi de zìjǐ, bǎochí lèguān bìng zhúbù kèfú yǎnqián de zhàng’ài, jiù huì fāxiàn, nàxiē céngjīng nányǐ chéngshòu de dīgǔ, zuìzhōng dōu huì biànchéng ràng nǐ gèngjiā jiānrèn de táijiē.',
      vi: 'Trên chặng đường đời dài rộng, hầu như không ai có thể thuận buồm xuôi gió mãi. Trước những trắc trở bất ngờ ập đến, chúng ta thường rơi vào lo âu, thậm chí cảm thấy suy sụp cảm xúc. Thật ra, chút hụt hẫng thoáng qua là điều rất bình thường, mấu chốt nằm ở cách ta điều chỉnh tâm thái. Thay vì cứ mãi oán trách số phận bất công, chi bằng lắng lòng suy ngẫm kỹ nguyên nhân và xem mỗi lần thất bại là cơ hội tích lũy kinh nghiệm. Khi bạn học được cách chấp nhận phiên bản chưa hoàn hảo của chính mình, giữ tinh thần lạc quan và từng bước vượt qua trở ngại trước mắt, bạn sẽ nhận ra những giai đoạn chạm đáy từng khó chịu đựng ấy cuối cùng đều hóa thành bậc thang giúp bạn bền bỉ hơn.',
    },
    wordComparisons: [
      {
        words: ['克服', '解决'],
        pinyins: ['kèfú', 'jiějué'],
        difference:
          '“克服” nhấn mạnh vượt qua khó khăn, yếu điểm, tâm lý sợ hãi hoặc điều kiện bất lợi bằng ý chí; “解决” nhấn mạnh xử lý ổn thỏa vấn đề, tranh chấp hoặc rắc rối cụ thể.',
        examples: [
          {
            zh: '他努力克服了拖延的坏习惯。',
            pinyin: 'Tā nǔlì kèfú le tuōyán de huài xíguàn.',
            vi: 'Anh ấy nỗ lực khắc phục thói quen trì hoãn xấu.',
          },
          {
            zh: '我们必须尽快解决客户的投诉问题。',
            pinyin: 'Wǒmen bìxū jǐnkuài jiějué kèhù de tóusù wèntí.',
            vi: 'Chúng ta phải nhanh chóng giải quyết vấn đề khiếu nại của khách hàng.',
          },
        ],
      },
      {
        words: ['缓解', '消除'],
        pinyins: ['huǎnjiě', 'xiāochú'],
        difference:
          '“缓解” là làm giảm nhẹ mức độ căng thẳng, đau đớn hoặc áp lực (chưa hết hẳn); “消除” là loại bỏ hoàn toàn hiểu lầm, rào cản hay nguy cơ.',
        examples: [
          {
            zh: '深呼吸能暂时缓解紧张感。',
            pinyin: 'Shēnhūxī néng zànshí huǎnjiě jǐnzhāng gǎn.',
            vi: 'Hít thở sâu có thể tạm thời làm dịu cảm giác căng thẳng.',
          },
          {
            zh: '坦诚沟通彻底消除了两人之间的误会。',
            pinyin: 'Tǎnchéng gōutōng chèdǐ xiāochú le liǎng rén zhījiān de wùhuì.',
            vi: 'Giao tiếp thẳng thắn đã xóa bỏ hoàn toàn hiểu lầm giữa hai người.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Cách người Trung Quốc nhìn nhận “thất bại” trong giao tiếp đời sống',
      titleZh: '中国人如何看待“挫折”与情绪调节',
      content:
        'Trong đời sống hiện đại ở Trung Quốc, cụm từ “内耗” (tự bào mòn tinh thần) và “松弛感” (cảm giác thư thái, không tự gò bó) được giới trẻ nhắc tới rất nhiều. Thay vì ép bản thân phải luôn mạnh mẽ, xã hội ngày càng khuyến khích việc thừa nhận áp lực, chia sẻ với bạn bè và điều chỉnh nhịp sống hợp lý.',
      tips: [
        'Khi an ủi bạn bè đang buồn, tránh nói ngay “别想太多” nếu chưa lắng nghe; nên đồng cảm trước bằng “这确实很难受”.',
        'Trong môi trường công sở, cụm từ “复盘” (tổng kết, rà soát lại sau một dự án) thường được dùng mang sắc thái tích cực thay vì trách móc.',
        'Các hoạt động như chạy bộ chậm, đi dạo công viên hay uống trà cùng bạn thân là cách xả áp lực phổ biến của người đi làm.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ thích hợp điền vào chỗ trống: 连续加班一周后，他想周末去爬山，好___一下紧张的情绪。',
        options: ['崩溃', '缓解', '承受', '反射'],
        answerIndex: 1,
        explanation: '“缓解情绪” nghĩa là làm dịu bớt căng thẳng hoặc cảm xúc nặng nề.',
      },
      {
        question: 'Câu nào sau đây dùng cấu trúc “尽管……，却……” đúng ngữ pháp?',
        options: [
          '尽管雨下得很大，却他还是准时到了。',
          '尽管雨下得很大，他却还是准时到了。',
          '他尽管雨下得很大，却还是准时到了。',
          '尽管他却没时间，还是来帮我了。',
        ],
        answerIndex: 1,
        explanation: '“却” luôn đứng sau chủ ngữ của vế thứ hai: “他却还是准时到了”.',
      },
      {
        question: 'Khi muốn diễn tả “nhìn nhận lại sai lầm để rút kinh nghiệm”, ta dùng từ nào?',
        options: ['乐观', '振作', '反思', '克服'],
        answerIndex: 2,
        explanation: '“反思” nghĩa là tự suy ngẫm, nhìn nhận lại nguyên nhân sâu xa của vấn đề.',
      },
      {
        question: 'Sự khác nhau chính giữa “克服” và “解决” là gì?',
        options: [
          '“克服” chỉ dùng cho bệnh tật, “解决” chỉ dùng cho tiền bạc.',
          '“克服” dùng cho khó khăn/tâm lý cần ý chí vượt qua; “解决” dùng cho vấn đề cụ thể cần xử lý.',
          'Hai từ hoàn toàn đồng nghĩa và thay thế được trong mọi câu.',
          '“克服” là tính từ còn “解决” là danh từ.',
        ],
        answerIndex: 1,
        explanation: '“克服恐惧/困难” (vượt qua nỗi sợ/khó khăn), còn “解决问题/误会” (giải quyết vấn đề/hiểu lầm).',
      },
      {
        question: 'Theo bài đọc, yếu tố nào biến giai đoạn chạm đáy thành “bậc thang giúp ta bền bỉ hơn”?',
        options: [
          'Oán trách số phận không công bằng.',
          'Chối bỏ mọi cảm xúc buồn bã ngay lập tức.',
          'Chấp nhận bản thân chưa hoàn hảo, giữ lạc quan và từng bước vượt qua trở ngại.',
          'So sánh khả năng chịu áp lực của mình với người khác.',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc nhấn mạnh: “学会接纳不完美的自己，保持乐观并逐步克服眼前的障碍”.',
      },
    ],
  },

  // ==================== BÀI 2 ====================
  {
    id: 'hsk5-u2',
    level: 5,
    unit: 2,
    title: 'Môi trường & Lối sống xanh',
    titleZh: '垃圾分类与低碳生活',
    titlePinyin: 'Lājī fēnlèi yǔ dītàn shēnghuó',
    description:
      'Trao đổi về phân loại rác, giảm phát thải khí nhà kính và xây dựng thói quen tiêu dùng thân thiện với môi trường.',
    vocabulary: [
      {
        hanzi: '分类',
        pinyin: 'fēnlèi',
        meaning: 'phân loại',
        pos: 'Động từ',
        exampleZh: '小区居民已经养成了每天按规定垃圾分类的习惯。',
        examplePinyin: 'Xiǎoqū jūmín yǐjīng yǎngchéng le měitiān àn guīdìng lājī fēnlèi de xíguàn.',
        exampleVi: 'Cư dân trong khu phố đã hình thành thói quen phân loại rác đúng quy định mỗi ngày.',
      },
      {
        hanzi: '低碳',
        pinyin: 'dītàn',
        meaning: 'ít khí thải carbon, thân thiện môi trường',
        pos: 'Tính từ',
        exampleZh: '骑自行车或坐地铁上班，是一种既健康又低碳的出行方式。',
        examplePinyin: 'Qí zìxíngchē huò zuò dìtiě shàngbān, shì yì zhǒng jì jiànkāng yòu dītàn de chūxíng fāngshì.',
        exampleVi: 'Đạp xe hoặc đi tàu điện ngầm đi làm là cách di chuyển vừa khỏe mạnh vừa giảm khí thải.',
      },
      {
        hanzi: '回收',
        pinyin: 'huíshōu',
        meaning: 'thu gom, tái chế',
        pos: 'Động từ',
        exampleZh: '干净的纸箱和塑料瓶可以放进可回收垃圾桶。',
        examplePinyin: 'Gānjìng de zhǐxiāng hé sùliàopíng kěyǐ fàngjìn kě huíshōu lājītǒng.',
        exampleVi: 'Thùng giấy và chai nhựa sạch có thể bỏ vào thùng rác tái chế.',
      },
      {
        hanzi: '降解',
        pinyin: 'jiàngjiě',
        meaning: 'phân hủy sinh học',
        pos: 'Động từ',
        exampleZh: '普通塑料袋在自然环境中往往需要数百年才能降解。',
        examplePinyin: 'Pǔtōng sùliàodài zài zìrán huánjìng zhōng wǎngwǎng xūyào shù bǎi nián cáinéng jiàngjiě.',
        exampleVi: 'Túi nilon thông thường trong môi trường tự nhiên thường cần hàng trăm năm mới phân hủy.',
      },
      {
        hanzi: '环保',
        pinyin: 'huánbǎo',
        meaning: 'bảo vệ môi trường',
        pos: 'Tính từ / Danh từ',
        exampleZh: '越来越多的咖啡店改用纸质吸管以支持环保。',
        examplePinyin: 'Yuèláiyuè duō de kāfēidiàn gǎiyòng zhǐzhì xīguǎn yǐ zhīchí huánbǎo.',
        exampleVi: 'Ngày càng nhiều quán cà phê chuyển sang ống hút giấy để ủng hộ bảo vệ môi trường.',
      },
      {
        hanzi: '节约',
        pinyin: 'jiéyuē',
        meaning: 'tiết kiệm',
        pos: 'Động từ',
        exampleZh: '随手关灯、减少一次性餐具的使用，都是节约资源的表现。',
        examplePinyin: 'Suíshǒu guāndēng, jiǎnshǎo yícìxìng cānjù de shǐyòng, dōu shì jiéyuē zīyuán de biǎoxiàn.',
        exampleVi: 'Tắt đèn khi không dùng và hạn chế đồ ăn một lần đều là biểu hiện của tiết kiệm tài nguyên.',
      },
      {
        hanzi: '资源',
        pinyin: 'zīyuán',
        meaning: 'tài nguyên',
        pos: 'Danh từ',
        exampleZh: '地球上的淡水资源其实非常有限，值得我们珍惜。',
        examplePinyin: 'Dìqiú shàng de dànshuǐ zīyuán qíshí fēicháng yǒuxiàn, zhídé wǒmen zhēnxī.',
        exampleVi: 'Tài nguyên nước ngọt trên Trái Đất thực ra rất hữu hạn, đáng để chúng ta trân trọng.',
      },
      {
        hanzi: '污染',
        pinyin: 'wūrǎn',
        meaning: 'ô nhiễm',
        pos: 'Động từ / Danh từ',
        exampleZh: '严格控制工业废气排放，才能从源头减少空气污染。',
        examplePinyin: 'Yángé kòngzhì gōngyè fèiqì páifàng, cáinéng cóng yuántóu jiǎnshǎo kōngqì wūrǎn.',
        exampleVi: 'Kiểm soát chặt khí thải công nghiệp mới giảm được ô nhiễm không khí từ gốc.',
      },
      {
        hanzi: '排放',
        pinyin: 'páifàng',
        meaning: 'xả thải, phát thải',
        pos: 'Động từ / Danh từ',
        exampleZh: '这家工厂升级了设备，大大降低了污水的排放量。',
        examplePinyin: 'Zhè jiā gōngchǎng shēngjí le shèbèi, dàdà jiàngdī le wūshuǐ de páifàngliàng.',
        exampleVi: 'Nhà máy này đã nâng cấp thiết bị, giảm mạnh lượng nước thải xả ra môi trường.',
      },
      {
        hanzi: '循环',
        pinyin: 'xúnhuán',
        meaning: 'tuần hoàn, luân chuyển',
        pos: 'Động từ',
        exampleZh: '推动资源循环利用，能减轻城市垃圾处理的负担。',
        examplePinyin: 'Tuīdòng zīyuán xúnhuán lìyòng, néng jiǎnqīng chéngshì lājī chǔlǐ de fùdān.',
        exampleVi: 'Thúc đẩy sử dụng tài nguyên tuần hoàn giúp giảm gánh nặng xử lý rác thải đô thị.',
      },
      {
        hanzi: '意识',
        pinyin: 'yìshí',
        meaning: 'ý thức, nhận thức',
        pos: 'Danh từ',
        exampleZh: '环保意识的培养，应该从孩子日常生活的小事做起。',
        examplePinyin: 'Huánbǎo yìshí de péiyǎng, yīnggāi cóng háizi rìcháng shēnghuó de xiǎoshì zuòqǐ.',
        exampleVi: 'Rèn luyện ý thức bảo vệ môi trường nên bắt đầu từ những việc nhỏ hằng ngày của trẻ em.',
      },
      {
        hanzi: '倡导',
        pinyin: 'chàngdǎo',
        meaning: 'kêu gọi, cổ vũ',
        pos: 'Động từ',
        exampleZh: '社区倡导居民自带购物袋，减少塑料包装的浪费。',
        examplePinyin: 'Shèqū chàngdǎo jūmín zìdài gòuwùdài, jiǎnshǎo sùliào bāozhuāng de làngfèi.',
        exampleVi: 'Khu dân cư kêu gọi người dân tự mang túi mua sắm để giảm lãng phí bao bì nhựa.',
      },
    ],
    grammar: [
      {
        pattern: '不仅……，更……',
        title: 'Tăng tiến ý nghĩa mạnh mẽ hơn',
        explanation:
          'So với “不仅……，而且……”, từ “更” nhấn mạnh rõ rệt rằng vế sau có mức độ sâu sắc, quan trọng hoặc giá trị cao hơn vế trước.',
        examples: [
          {
            zh: '垃圾分类不仅能美化环境，更能提高资源的回收效率。',
            pinyin: 'Lājī fēnlèi bùjǐn néng měihuà huánjìng, gèng néng tígāo zīyuán de huíshōu xiàolǜ.',
            vi: 'Phân loại rác không chỉ làm đẹp môi trường mà còn nâng cao hiệu quả thu gom tài nguyên.',
          },
          {
            zh: '低碳生活不仅省钱，更是一种负责任的生活态度。',
            pinyin: 'Dītàn shēnghuó bùjǐn shěngqián, gèng shì yì zhǒng fùzérèn de shēnghuó tàidù.',
            vi: 'Sống xanh không chỉ tiết kiệm tiền mà còn là một thái độ sống có trách nhiệm.',
          },
        ],
        commonMistake:
          'Nếu hai vế có hai chủ ngữ khác nhau, đặt “不仅” trước chủ ngữ đầu tiên: “不仅年轻人，更有很多老人参与”。',
      },
      {
        pattern: '一旦……，就……',
        title: 'Nêu hệ quả tất yếu khi điều kiện xảy ra',
        explanation:
          'Dùng để cảnh báo hoặc khẳng định rằng chỉ cần điều kiện A xảy ra dù chỉ một lần thì kết quả B lập tức kéo theo.',
        examples: [
          {
            zh: '地下水一旦受到污染，治理起来就会非常困难。',
            pinyin: 'Dìxiàshuǐ yídàn shòudào wūrǎn, zhìlǐ qǐlái jiù huì fēicháng kùnnan.',
            vi: 'Nguồn nước ngầm một khi bị ô nhiễm thì việc xử lý sẽ vô cùng khó khăn.',
          },
          {
            zh: '好的习惯一旦养成，执行起来就不需要刻意提醒。',
            pinyin: 'Hǎo de xíguàn yídàn yǎngchéng, zhíxíng qǐlái jiù bù xūyào kèyì tíxǐng.',
            vi: 'Thói quen tốt một khi đã hình thành thì thực hiện sẽ không cần cố gắng nhắc nhở nữa.',
          },
        ],
        commonMistake:
          '“一旦” chỉ dùng cho giả thiết chưa xảy ra hoặc tình huống khái quát, không dùng để kể việc đã hoàn tất trong quá khứ.',
      },
      {
        pattern: '为了 + Mục đích + 而 + Hành động',
        title: 'Nhấn mạnh mục đích trang trọng bằng “而”',
        explanation:
          'Thêm “而” sau cụm “为了……” giúp câu văn giàu tính liên kết và trang trọng hơn, thường xuất hiện trong bài nghị luận và tin tức.',
        examples: [
          {
            zh: '很多志愿者为了守护城市的河流而默默付出。',
            pinyin: 'Hěn duō zhìyuànzhě wèile shǒuhù chéngshì de héliú ér mòmò fùchū.',
            vi: 'Nhiều tình nguyện viên lặng lẽ cống hiến để gìn giữ những dòng sông của thành phố.',
          },
          {
            zh: '我们不能为了追求短期便利而忽视长远的环保代价。',
            pinyin: 'Wǒmen bù néng wèile zhuīqiú duǎnqī biànlì ér hūshì chángyuǎn de huánbǎo dàijià.',
            vi: 'Chúng ta không thể vì theo đuổi sự tiện lợi trước mắt mà bỏ qua cái giá lâu dài cho môi trường.',
          },
        ],
        commonMistake:
          'Không lặp lại “为了” hai lần trong cùng một mệnh đề; sau “而” là cụm động từ chỉ hành động hoặc thái độ.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Phân loại rác ở khu dân cư mới',
        speaker: '王阿姨',
        zh: '小张，这个装过奶茶的塑料杯到底该扔进哪个垃圾桶啊？',
        pinyin: 'Xiǎo Zhāng, zhège zhuāng guò nǎichá de sùliàobēi dàodǐ gāi rēng jìn nǎge lājītǒng a?',
        vi: 'Tiểu Trương này, cái cốc nhựa từng đựng trà sữa này rốt cuộc bỏ vào thùng rác nào thế?',
      },
      {
        scene: 'Tình huống 1 · Phân loại rác ở khu dân cư mới',
        speaker: '张明',
        zh: '阿姨，里面要是有剩茶水先倒掉，杯子冲洗干净再放进可回收桶里；没洗干净的就算其他垃圾。',
        pinyin: 'Āyí, lǐmiàn yàoshi yǒu shèng cháshuǐ xiān dàodiào, bēizi chōngxǐ gānjìng zài fàngjìn kě huíshōu tǒng lǐ; méi xǐ gānjìng de jiù suàn qítā lājī.',
        vi: 'Cô ơi, bên trong còn nước trà thì đổ ra trước, tráng sạch cốc rồi bỏ vào thùng tái chế; còn chưa rửa sạch thì tính là rác khác.',
      },
      {
        scene: 'Tình huống 1 · Phân loại rác ở khu dân cư mới',
        speaker: '王阿姨',
        zh: '原来还有这么多讲究！以前我觉得挺麻烦，现在明白是为了循环利用资源。',
        pinyin: 'Yuánlái hái yǒu zhème duō jiǎngjiu! Yǐqián wǒ juéde tǐng máfan, xiànzài míngbai shì wèile xúnhuán lìyòng zīyuán.',
        vi: 'Hóa ra còn kỹ thế này! Trước đây cô thấy hơi phiền, giờ thì hiểu là để sử dụng tuần hoàn tài nguyên.',
      },
      {
        scene: 'Tình huống 1 · Phân loại rác ở khu dân cư mới',
        speaker: '张明',
        zh: '是啊，好习惯一旦养成，不仅家里干净，更能减少城市的污染。',
        pinyin: 'Shì a, hǎo xíguàn yídàn yǎngchéng, bùjǐn jiāli gānjìng, gèng néng jiǎnshǎo chéngshì de wūrǎn.',
        vi: 'Vâng ạ, thói quen tốt một khi hình thành thì không chỉ nhà cửa sạch sẽ mà còn giảm ô nhiễm cho thành phố.',
      },
      {
        scene: 'Tình huống 2 · Bàn về thói quen đi làm xanh',
        speaker: '张明',
        zh: '我现在买咖啡都会自带杯子，外卖也尽量不要一次性餐具。',
        pinyin: 'Wǒ xiànzài mǎi kāfēi dōu huì zìdài bēizi, wàimài yě jǐnliàng búyào yícìxìng cānjù.',
        vi: 'Giờ cháu mua cà phê đều tự mang cốc, đặt đồ ăn cũng hạn chế lấy đũa thìa dùng một lần.',
      },
      {
        scene: 'Tình huống 2 · Bàn về thói quen đi làm xanh',
        speaker: '王阿姨',
        zh: '你们年轻人的环保意识真强，我以后去菜市场也要坚持自带布袋，倡导低碳生活！',
        pinyin: 'Nǐmen niánqīngrén de huánbǎo yìshí zhēn qiáng, wǒ yǐhòu qù càishìchǎng yě yào jiānchí zìdài bùdài, chàngdǎo dītàn shēnghuó!',
        vi: 'Ý thức bảo vệ môi trường của tụi trẻ bây giờ tốt thật, sau này cô đi chợ cũng sẽ kiên trì mang túi vải để ủng hộ lối sống xanh!',
      },
    ],
    readingPassage: {
      title: '从身边小事开启低碳生活',
      zh: '如今，越来越多人意识到，环保不是遥远的口号，而是藏在每天的细节里。垃圾分类看似琐碎，却能让废纸和塑料进入循环利用，从而节约宝贵的自然资源。与此同时，减少一次性用品、优先选择公共交通、随手关闭闲置电器，都能有效降低碳排放。毕竟，生态一旦遭到破坏，修复往往要付出数十倍的代价。为了给子孙留下清新的空气与河流而行动起来，每个人的微小改变，汇聚在一起便能产生强大的力量。',
      pinyin:
        'Rújīn, yuèláiyuè duō rén yìshí dào, huánbǎo búshì yáoyuǎn de kǒuhào, érshì cáng zài měitiān de xìjié lǐ. Lājī fēnlèi kànshì suǒsuì, què néng ràng fèizhǐ hé sùliào jìnrù xúnhuán lìyòng, cóng’ér jiéyuē bǎoguì de zìrán zīyuán. Yǔcǐ tóngshí, jiǎnshǎo yícìxìng yòngpǐn, yōuxiān xuǎnzé gōnggòng jiāotōng, suíshǒu guānbì xiánzhì diànqì, dōu néng yǒuxiào jiàngdī tàn páifàng. Bìjìng, shēngtài yídàn zāodào pòhuài, xiūfù wǎngwǎng yào fùchū shùshí bèi de dàijià. Wèile gěi zǐsūn liúxià qīngxīn de kōngqì yǔ héliú ér xíngdòng qǐlái, měi gè rén de wēixiǎo gǎibiàn, huìjù zài yìqǐ biàn néng chǎnshēng qiángdà de lìliàng.',
      vi: 'Ngày nay, ngày càng nhiều người nhận ra bảo vệ môi trường không phải khẩu hiệu xa vời mà nằm ngay trong từng chi tiết mỗi ngày. Phân loại rác tuy trông vụn vặt nhưng lại giúp giấy cũ và nhựa đi vào vòng tuần hoàn sử dụng, nhờ đó tiết kiệm tài nguyên thiên nhiên quý giá. Đồng thời, giảm dùng đồ một lần, ưu tiên phương tiện công cộng và tắt thiết bị điện khi không dùng đều giúp hạ thấp phát thải carbon rõ rệt. Suy cho cùng, hệ sinh thái một khi bị phá hoại thì khi phục hồi thường phải trả cái giá gấp hàng chục lần. Hành động để lưu giữ bầu không khí và dòng sông trong lành cho thế hệ mai sau: mỗi thay đổi nhỏ bé của từng người khi cộng hưởng lại sẽ tạo thành sức mạnh lớn lao.',
    },
    wordComparisons: [
      {
        words: ['节约', '节省'],
        pinyins: ['jiéyuē', 'jiéshěng'],
        difference:
          '“节约” dùng cho tài nguyên, năng lượng, nước, lương thực hoặc chi tiêu mang ý thức không lãng phí; “节省” nhấn mạnh cắt giảm được một phần cụ thể về thời gian, chi phí hoặc sức lực.',
        examples: [
          {
            zh: '每个人都应该节约用水，杜绝浪费。',
            pinyin: 'Měi gè rén dōu yīnggāi jiéyuē yòngshuǐ, dùjué làngfèi.',
            vi: 'Mỗi người đều nên tiết kiệm nước, tránh lãng phí.',
          },
          {
            zh: '坐高铁去出差为他节省了三个小时。',
            pinyin: 'Zuò gāotiě qù chūchāi wèi tā jiéshěng le sān gè xiǎoshí.',
            vi: 'Đi công tác bằng tàu cao tốc giúp anh ấy tiết kiệm được ba tiếng đồng hồ.',
          },
        ],
      },
      {
        words: ['保护', '维护'],
        pinyins: ['bǎohù', 'wéihù'],
        difference:
          '“保护” là che chở, giữ gìn khỏi bị tổn hại (môi trường, động vật, trẻ em); “维护” là duy trì trạng thái ổn định, bảo dưỡng thiết bị hoặc giữ gìn quyền lợi/trật tự.',
        examples: [
          {
            zh: '我们有责任保护森林和海洋生态。',
            pinyin: 'Wǒmen yǒu zérèn bǎohù sēnlín hé hǎiyáng shēngtài.',
            vi: 'Chúng ta có trách nhiệm bảo vệ hệ sinh thái rừng và biển.',
          },
          {
            zh: '物业定期维护小区的垃圾分类设施。',
            pinyin: 'Wùyè dìngqī wéihù xiǎoqū de lājī fēnlèi shèshī.',
            vi: 'Ban quản lý định kỳ bảo dưỡng các thiết bị phân loại rác trong khu dân cư.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Phong trào phân loại rác và “光盘行动” tại Trung Quốc',
      titleZh: '垃圾分类与“光盘行动”',
      content:
        'Từ khi Thượng Hải đi đầu áp dụng quy định phân loại rác bắt buộc năm 2019, bốn loại rác chính (có thể tái chế, nguy hại, rác ướt/thực phẩm, rác khô/khác) đã trở nên quen thuộc ở nhiều đô thị lớn. Song song đó, chiến dịch “光盘行动” (ăn hết phần trên đĩa) cũng được hưởng ứng mạnh mẽ nhằm hạn chế lãng phí thực phẩm.',
      tips: [
        'Trên các ứng dụng giao đồ ăn ở Trung Quốc thường có tùy chọn “无需餐具” (không cần đũa thìa dùng một lần) để tích điểm xanh.',
        'Khái niệm “蚂蚁森林” (rừng cây ảo đổi từ điểm đi bộ, trả hóa đơn trực tuyến) giúp việc sống xanh trở thành thói quen thú vị của giới trẻ.',
        'Khi đi quán ăn tại Trung Quốc, gọi món vừa đủ rồi gọi thêm nếu thiếu sẽ được đánh giá lịch sự và văn minh.',
      ],
    },
    quiz: [
      {
        question: 'Từ nào chỉ vật liệu có thể tự phân hủy trong môi trường tự nhiên?',
        options: ['排放', '降解', '倡导', '浪费'],
        answerIndex: 1,
        explanation: '“可降解材料” nghĩa là vật liệu có khả năng phân hủy sinh học.',
      },
      {
        question: 'Điền từ đúng: 生态环境___遭到破坏，想要恢复就非常困难。',
        options: ['为了', '不仅', '一旦', '与其'],
        answerIndex: 2,
        explanation: '“一旦……，就……” diễn tả hệ quả nghiêm trọng khi điều kiện xảy ra.',
      },
      {
        question: 'Cặp từ nào dưới đây phù hợp nhất với câu: “坐地铁不仅避开堵车，为我___了不少时间”?',
        options: ['节约', '节省', '回收', '分类'],
        answerIndex: 1,
        explanation: 'Nói về cắt giảm thời gian, chi phí cụ thể ta ưu tiên “节省时间”.',
      },
      {
        question: 'Trong hội thoại, cốc trà sữa muốn bỏ vào thùng tái chế thì phải làm gì trước?',
        options: [
          'Bóp méo cốc lại ngay.',
          'Đổ hết nước trà thừa và tráng sạch.',
          'Xé nhãn rồi ngâm nước nóng.',
          'Bỏ chung với rác thực phẩm.',
        ],
        answerIndex: 1,
        explanation: 'Trương Minh nhắc phải đổ bỏ nước trà thừa và tráng sạch mới là rác tái chế.',
      },
      {
        question: 'Ý chính của bài đọc “从身边小事开启低碳生活” là gì?',
        options: [
          'Chỉ các nhà máy lớn mới cần bảo vệ môi trường.',
          'Bảo vệ môi trường bắt đầu từ những hành động nhỏ mỗi ngày của từng người.',
          'Phân loại rác không mang lại lợi ích kinh tế nào.',
          'Người dân không nên sử dụng phương tiện công cộng.',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc nhấn mạnh sức mạnh cộng hưởng từ những thay đổi nhỏ hằng ngày.',
      },
    ],
  },

  // ==================== BÀI 3 ====================
  {
    id: 'hsk5-u3',
    level: 5,
    unit: 3,
    title: 'Tiêu dùng hiện đại & Thương mại điện tử',
    titleZh: '理性消费，远离盲目跟风',
    titlePinyin: 'Lǐxìng xiāofèi, yuǎnlí mángmù gēnfēng',
    description:
      'Phân tích hành vi mua sắm qua livestream, khuyến mãi sàn thương mại điện tử và rèn tư duy chi tiêu có kế hoạch.',
    vocabulary: [
      {
        hanzi: '理性',
        pinyin: 'lǐxìng',
        meaning: 'lý trí, tỉnh táo',
        pos: 'Tính từ',
        exampleZh: '面对铺天盖地的广告，保持理性消费并不容易。',
        examplePinyin: 'Miànduì pūtiān-gàidì de guǎnggào, bǎochí lǐxìng xiāofèi bìng bù róngyì.',
        exampleVi: 'Trước quảng cáo phủ khắp nơi, giữ thói quen tiêu dùng lý trí thật chẳng dễ dàng.',
      },
      {
        hanzi: '盲目',
        pinyin: 'mángmù',
        meaning: 'mù quáng, thiếu suy xét',
        pos: 'Tính từ',
        exampleZh: '买东西要看实际需求，千万不要盲目追求高价品牌。',
        examplePinyin: 'Mǎi dōngxi yào kàn shíjì xūqiú, qiānwàn búyào mángmù zhuīqiú gāojià pǐnpái.',
        exampleVi: 'Mua sắm phải xem nhu cầu thực tế, đừng bao giờ chạy theo thương hiệu đắt đỏ một cách mù quáng.',
      },
      {
        hanzi: '跟风',
        pinyin: 'gēnfēng',
        meaning: 'chạy theo trào lưu',
        pos: 'Động từ',
        exampleZh: '很多人买回网红商品才发现根本用不上，纯粹是跟风。',
        examplePinyin: 'Hěn duō rén mǎi huí wǎnghóng shāngpǐn cái fāxiàn gēnběn yòng bu shàng, chúncuì shì gēnfēng.',
        exampleVi: 'Nhiều người mua hàng đang hot về mới thấy chẳng dùng tới, hoàn toàn chỉ vì chạy theo trào lưu.',
      },
      {
        hanzi: '促销',
        pinyin: 'cùxiāo',
        meaning: 'khuyến mãi, kích cầu',
        pos: 'Động từ',
        exampleZh: '虽然电商节的促销力度很大，但买多余的东西反而更费钱。',
        examplePinyin: 'Suīrán diànshāngjié de cùxiāo lìdù hěn dà, dàn mǎi duōyú de dōngxi fǎn’ér gèng fèiqián.',
        exampleVi: 'Dù dịp lễ thương mại điện tử khuyến mãi mạnh, nhưng mua đồ thừa thãi trái lại càng tốn tiền.',
      },
      {
        hanzi: '冲动',
        pinyin: 'chōngdòng',
        meaning: 'bốc đồng, nhất thời',
        pos: 'Tính từ / Danh từ',
        exampleZh: '深夜刷手机最容易产生冲动消费，事后往往会后悔。',
        examplePinyin: 'Shēnyè shuā shǒujī zuì róngyì chǎnshēng chōngdòng xiāofèi, shìhòu wǎngwǎng huì hòuhuǐ.',
        exampleVi: 'Lướt điện thoại khuya rất dễ mua sắm bốc đồng, sau đó thường hối hận.',
      },
      {
        hanzi: '预算',
        pinyin: 'yùsuàn',
        meaning: 'ngân sách, dự toán chi tiêu',
        pos: 'Danh từ',
        exampleZh: '提前做好每月预算，能帮你清楚钱都花在了哪里。',
        examplePinyin: 'Tíqián zuòhǎo měiyuè yùsuàn, néng bāng nǐ qīngchu qián dōu huā zài le nǎlǐ.',
        exampleVi: 'Lập ngân sách hằng tháng trước giúp bạn biết rõ tiền đã tiêu vào đâu.',
      },
      {
        hanzi: '性价比',
        pinyin: 'xìngjiàbǐ',
        meaning: 'tỷ lệ chất lượng so với giá tiền',
        pos: 'Danh từ',
        exampleZh: '他挑家电从不只看价格，更看重产品的性价比。',
        examplePinyin: 'Tā tiāo jiādiàn cóngbù zhǐ kàn jiàgé, gèng kànzhòng chǎnpǐn de xìngjiàbǐ.',
        exampleVi: 'Anh ấy chọn đồ gia dụng chẳng bao giờ chỉ nhìn giá mà xem trọng chất lượng tương xứng giá tiền hơn.',
      },
      {
        hanzi: '直播',
        pinyin: 'zhíbō',
        meaning: 'phát trực tiếp, livestream',
        pos: 'Động từ / Danh từ',
        exampleZh: '如今不少消费者习惯在直播间抢购优惠券和日用品。',
        examplePinyin: 'Rújīn bùshǎo xiāofèizhě xíguàn zài zhíbōjiān qiǎnggòu yōuhuìquàn hé rìyòngpǐn.',
        exampleVi: 'Hiện nay không ít người tiêu dùng quen săn mã giảm giá và đồ dùng hằng ngày trên sóng livestream.',
      },
      {
        hanzi: '退货',
        pinyin: 'tuìhuò',
        meaning: 'trả hàng',
        pos: 'Động từ',
        exampleZh: '网购衣服尺寸不合时，大多数店铺支持七天无理由退货。',
        examplePinyin: 'Wǎnggòu yīfu chǐcùn bùhé shí, dàduōshù diànpù zhīchí qī tiān wú lǐyóu tuìhuò.',
        exampleVi: 'Khi mua quần áo online không vừa cỡ, phần lớn cửa hàng hỗ trợ trả hàng không cần lý do trong 7 ngày.',
      },
      {
        hanzi: '划算',
        pinyin: 'huásuàn',
        meaning: 'hời, đáng tiền',
        pos: 'Tính từ',
        exampleZh: '把两瓶洗发水打包购买，算下来单价确实划算不少。',
        examplePinyin: 'Bǎ liǎng píng xǐfàshuǐ dǎbāo gòumǎi, suàn xiàlái dānjià quèshí huásuàn bùshǎo.',
        exampleVi: 'Mua gộp hai chai dầu gội tính ra đơn giá đúng là hời hơn hẳn.',
      },
      {
        hanzi: '克制',
        pinyin: 'kèzhì',
        meaning: 'kiềm chế',
        pos: 'Động từ',
        exampleZh: '看到限时秒杀的提示，他还是克制住了立刻下单的欲望。',
        examplePinyin: 'Kàndào xiànshí miǎoshā de tíshì, tā háishi kèzhì zhù le lìkè xiàdān de yùwàng.',
        exampleVi: 'Thấy thông báo săn hàng giờ vàng, anh ấy vẫn kiềm chế được ham muốn đặt hàng ngay lập tức.',
      },
      {
        hanzi: '实用',
        pinyin: 'shíyòng',
        meaning: 'thiết thực, hữu dụng',
        pos: 'Tính từ',
        exampleZh: '相比华丽的外包装，大家越来越看重东西是否耐用实用。',
        examplePinyin: 'Xiāngbǐ huálì de wài bāozhuāng, dàjiā yuèláiyuè kànzhòng dōngxi shìfǒu nàiyòng shíyòng.',
        exampleVi: 'So với bao bì hào nhoáng, mọi người ngày càng coi trọng đồ vật có bền và thiết thực hay không.',
      },
    ],
    grammar: [
      {
        pattern: '看似……，实则……',
        title: 'Chỉ ra bản chất khác với vẻ bề ngoài',
        explanation:
          '“看似” nêu điều trông có vẻ đúng trên bề mặt; “实则” vạch trần bản chất thực sự phía sau, rất hay dùng khi phản biện chiêu trò quảng cáo.',
        examples: [
          {
            zh: '“满三百减五十”看似划算，实则容易让人买下多余的商品。',
            pinyin: '“Mǎn sānbǎi jiǎn wǔshí” kànshì huásuàn, shízé róngyì ràng rén mǎi xià duōyú de shāngpǐn.',
            vi: 'Chương trình “đơn 300 giảm 50” trông có vẻ hời nhưng thực chất dễ khiến người ta mua thêm đồ thừa.',
          },
          {
            zh: '这款产品看似功能齐全，实则很多功能平时根本用不到。',
            pinyin: 'Zhè kuǎn chǎnpǐn kànshì gōngnéng qíquán, shízé hěn duō gōngnéng píngshí gēnběn yòng bu dào.',
            vi: 'Sản phẩm này trông có vẻ đủ chức năng nhưng thực chất nhiều tính năng bình thường chẳng dùng đến.',
          },
        ],
        commonMistake:
          '“实则” mang sắc thái văn viết súc tích, không ghép thừa với “但是” ngay trước nó (sai: “看似便宜，但是实则很贵”).',
      },
      {
        pattern: '难免 + Động từ/Tính từ',
        title: 'Nêu điều khó tránh khỏi một cách khách quan',
        explanation:
          'Dùng để thừa nhận rằng trong một hoàn cảnh nhất định, việc gì đó rất dễ xảy ra dù không ai mong muốn.',
        examples: [
          {
            zh: '网购毕竟摸不到实物，收到货后难免会有一些落差。',
            pinyin: 'Wǎnggòu bìjìng mō bu dào shíwù, shōudào huò hòu nánmiǎn huì yǒu yìxiē luòchā.',
            vi: 'Mua sắm online suy cho cùng không sờ được hàng thật nên khi nhận khó tránh khỏi chút hụt hẫng.',
          },
          {
            zh: '在热烈气氛的带动下，新手难免会被直播间的倒计时影响。',
            pinyin: 'Zài rèliè qìfēn de dàidòng xià, xīnshǒu nánmiǎn huì bèi zhíbōjiān de dàojìshí yǐngxiǎng.',
            vi: 'Dưới bầu không khí sôi động, người mới khó tránh khỏi bị đồng hồ đếm ngược trên livestream tác động.',
          },
        ],
        commonMistake:
          '“难免” thường dùng cho điều tiêu cực hoặc ngoài ý muốn; không dùng cho thành công hay kết quả tốt đẹp.',
      },
      {
        pattern: '与其 A，宁可 B',
        title: 'Khẳng định lựa chọn dứt khoát hơn',
        explanation:
          'Tương tự “与其……不如……”, nhưng “宁可” mang thái độ kiên quyết, sẵn sàng chấp nhận phương án B dù có vẻ bất tiện hoặc đắt hơn.',
        examples: [
          {
            zh: '与其买三件很快穿坏的便宜衣服，我宁可买一件质量好的。',
            pinyin: 'Yǔqí mǎi sān jiàn hěn kuài chuān huài de piányi yīfu, wǒ nìngkě mǎi yí jiàn zhìliàng hǎo de.',
            vi: 'Thay vì mua ba chiếc áo rẻ nhanh hỏng, mình thà mua một chiếc chất lượng tốt.',
          },
          {
            zh: '与其抢购不需要的促销品，我宁可把钱存进旅行预算里。',
            pinyin: 'Yǔqí qiǎnggòu bù xūyào de cùxiāopǐn, wǒ nìngkě bǎ qián cún jìn lǚxíng yùsuàn lǐ.',
            vi: 'Thay vì tranh mua đồ khuyến mãi không cần thiết, mình thà bỏ tiền vào ngân sách du lịch.',
          },
        ],
        commonMistake:
          'Không đảo vị trí A và B; phương án bị từ chối luôn đứng sau “与其”, phương án chấp nhận đứng sau “宁可”.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Chuẩn bị chốt đơn trong đợt khuyến mãi',
        speaker: '苏晴',
        zh: '你快来看，这个直播间还有三分钟就截止了，满减下来特别划算！',
        pinyin: 'Nǐ kuài lái kàn, zhège zhíbōjiān hái yǒu sān fēnzhōng jiù jiézhǐ le, mǎnjiǎn xiàlái tèbié huásuàn!',
        vi: 'Cậu mau qua xem này, livestream này còn ba phút nữa là chốt rồi, áp mã giảm sâu hời lắm!',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị chốt đơn trong đợt khuyến mãi',
        speaker: '周航',
        zh: '先冷静十秒钟。你购物车里的东西，有几件是这个月预算内真正需要的？',
        pinyin: 'Xiān lěngjìng shí miǎozhōng. Nǐ gòuwùchē lǐ de dōngxi, yǒu jǐ jiàn shì zhège yuè yùsuàn nèi zhēnzhèng xūyào de?',
        vi: 'Bình tĩnh mười giây đã. Đồ trong giỏ hàng của cậu có mấy món thật sự cần và nằm trong ngân sách tháng này?',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị chốt đơn trong đợt khuyến mãi',
        speaker: '苏晴',
        zh: '好像只有洗衣液是必需品，另外两盒面膜纯粹是看别人都在抢，我也跟着凑单了。',
        pinyin: 'Hǎoxiàng zhǐyǒu xǐyīyè shì bìxūpǐn, lìngwài liǎng hé miànmó chúncuì shì kàn biérén dōu zài qiǎng, wǒ yě gēnzhe còudān le.',
        vi: 'Hình như chỉ có nước giặt là đồ thiết yếu, còn hai hộp mặt nạ kia hoàn toàn vì thấy ai cũng săn nên mình mua gộp cho đủ đơn.',
      },
      {
        scene: 'Tình huống 1 · Chuẩn bị chốt đơn trong đợt khuyến mãi',
        speaker: '周航',
        zh: '这种促销看似省了钱，实则让人多花了不少冤枉钱。',
        pinyin: 'Zhè zhǒng cùxiāo kànshì shěng le qián, shízé ràng rén duō huā le bùshǎo yuānwangqián.',
        vi: 'Kiểu khuyến mãi này trông như tiết kiệm được tiền, thực chất lại khiến người ta tiêu oan không ít.',
      },
      {
        scene: 'Tình huống 2 · Rút kinh nghiệm chi tiêu',
        speaker: '苏晴',
        zh: '说得对，上个月我冲动买的小家电到现在都没拆封，退货期限也过了。',
        pinyin: 'Shuō de duì, shàng gè yuè wǒ chōngdòng mǎi de xiǎo jiādiàn dào xiànzài dōu méi chāifēng, tuìhuò qīxiàn yě guò le.',
        vi: 'Cậu nói đúng, tháng trước mình bốc đồng mua cái đồ điện nhỏ tới giờ chưa bóc hộp, hạn trả hàng cũng qua mất rồi.',
      },
      {
        scene: 'Tình huống 2 · Rút kinh nghiệm chi tiêu',
        speaker: '周航',
        zh: '大家刚开始网购都难免跟风。以后多对比性价比，克制住立刻下单的念头，把钱花在实用的地方。',
        pinyin: 'Dàjiā gāng kāishǐ wǎnggòu dōu nánmiǎn gēnfēng. Yǐhòu duō duìbǐ xìngjiàbǐ, kèzhì zhù lìkè xiàdān de niàntou, bǎ qián huā zài shíyòng de dìfang.',
        vi: 'Ai mới mua sắm online cũng khó tránh khỏi chạy theo trào lưu. Sau này cứ so kỹ giá trị tương xứng, kiềm chế cơn bấm đặt ngay để tiêu tiền vào thứ thiết thực.',
      },
      {
        scene: 'Tình huống 2 · Rút kinh nghiệm chi tiêu',
        speaker: '苏晴',
        zh: '好，与其盲目囤货，我宁可只买眼前真正用得上的东西！',
        pinyin: 'Hǎo, yǔqí mángmù túnhuò, wǒ nìngkě zhǐ mǎi yǎnqián zhēnzhèng yòng de shàng de dōngxi!',
        vi: 'Được rồi, thay vì ôm hàng mù quáng, mình thà chỉ mua đúng những gì bây giờ thật sự dùng đến!',
      },
    ],
    readingPassage: {
      title: '给“购物车”加一道冷静期',
      zh: '随着直播电商兴起，动动手指就能买遍全球，生活确实方便了许多。然而，各种限时促销也在悄悄放大消费欲望。不少商品看似划算，实则只是商家制造紧迫感的手段，一不小心就会陷入盲目跟风和冲动下单的陷阱，不仅超出预算，反而还要为退货浪费精力。聪明的消费是在付款前先问自己：我是否必需？它够实用吗？性价比如何？只要学会克制，理性消费才能带来更轻松的生活。',
      pinyin:
        'Suízhe zhíbō diànshāng xīngqǐ, dòngdòng shǒuzhǐ jiù néng mǎi biàn quánqiú, shēnghuó quèshí fāngbiàn le xǔduō. Rán’ér, gèzhǒng xiànshí cùxiāo yě zài qiāoqiāo fàngdà xiāofèi yùwàng. Bùshǎo shāngpǐn kànshì huásuàn, shízé zhǐshì shāngjiā zhìzào jǐnpògǎn de shǒuduàn, yì bù xiǎoxīn jiù huì xiànrù mángmù gēnfēng hé chōngdòng xiàdān de xiànjǐng, bùjǐn chāochū yùsuàn, fǎn’ér hái yào wèi tuìhuò làngfèi jīnglì. Cōngming de xiāofèi shì zài fùkuǎn qián xiān wèn zìjǐ: wǒ shìfǒu bìxū? Tā gòu shíyòng ma? Xìngjiàbǐ rúhé? Zhǐyào xuéhuì kèzhì, lǐxìng xiāofèi cáinéng dàilái gèng qīngsōng de shēnghuó.',
      vi: 'Cùng với sự bùng nổ của thương mại điện tử qua livestream, chỉ cần chạm tay là mua được đồ khắp nơi, cuộc sống đúng là tiện hơn rất nhiều. Thế nhưng các đợt khuyến mãi giờ vàng cũng âm thầm phóng đại ham muốn mua sắm. Nhiều mặt hàng trông có vẻ hời nhưng thực chất chỉ là cách người bán tạo cảm giác gấp gáp; không cẩn thận sẽ sa vào bẫy chạy theo trào lưu và đặt hàng bốc đồng, không chỉ vượt ngân sách mà trái lại còn tốn công trả hàng. Cách tiêu dùng thông minh là trước khi thanh toán hãy tự hỏi: Mình có thật sự cần không? Nó đủ thiết thực không? Chất lượng có tương xứng giá tiền không? Chỉ cần biết kiềm chế, tiêu dùng lý trí mới mang lại cuộc sống nhẹ nhàng hơn.',
    },
    wordComparisons: [
      {
        words: ['反而', '相反'],
        pinyins: ['fǎn’ér', 'xiāngfǎn'],
        difference:
          '“反而” là phó từ, chỉ kết quả trái ngược hẳn với dự đoán thông thường ở vế trước; “相反” là tính từ/liên từ, chỉ hai sự vật, quan điểm hay hướng đi đối lập nhau.',
        examples: [
          {
            zh: '为了省钱买一堆打折货，结果反而花得更多。',
            pinyin: 'Wèile shěngqián mǎi yìduī dǎzhéhuò, jiéguǒ fǎn’ér huā de gèng duō.',
            vi: 'Vì muốn tiết kiệm mà mua một đống đồ giảm giá, kết quả trái lại còn tiêu nhiều hơn.',
          },
          {
            zh: '兄弟俩性格完全相反，一个外向，一个安静。',
            pinyin: 'Xiōngdì liǎ xìnggé wánquán xiāngfǎn, yígè wàixiàng, yígè ānjìng.',
            vi: 'Tính cách hai anh em hoàn toàn trái ngược, một người hướng ngoại, một người trầm tính.',
          },
        ],
      },
      {
        words: ['必须', '必需'],
        pinyins: ['bìxū', 'bìxū'],
        difference:
          'Tuy đọc giống nhau nhưng từ loại khác hẳn: “必须” là phó từ đặt trước động từ (bắt buộc phải làm gì); “必需” là động từ/tính từ chỉ thứ không thể thiếu (như “必需品” – nhu yếu phẩm).',
        examples: [
          {
            zh: '签收贵重快递前，必须当面检查外包装。',
            pinyin: 'Qiānshōu guìzhòng kuàidì qián, bìxū dāngmiàn jiǎnchá wài bāozhuāng.',
            vi: 'Trước khi ký nhận kiện hàng giá trị, bắt buộc phải kiểm tra bao bì ngay trước mặt người giao.',
          },
          {
            zh: '水和粮食是人类生存的必需品。',
            pinyin: 'Shuǐ hé liángshí shì rénlèi shēngcún de bìxūpǐn.',
            vi: 'Nước và lương thực là những nhu yếu phẩm để con người sinh tồn.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Từ “双十一” săn sale điên cuồng đến trào lưu tiêu dùng tỉnh táo',
      titleZh: '从“剁手”狂欢到“反向消费”',
      content:
        'Những năm gần đây, bên cạnh các đại tiệc mua sắm trực tuyến như 11/11 hay 6/18, giới trẻ Trung Quốc bắt đầu chuộng khái niệm “反向消费” (tiêu dùng ngược): ưu tiên chất lượng bền bỉ, mua đồ cũ còn mới, không trả phí quá cao cho nhãn hiệu nếu công năng giống nhau.',
      tips: [
        'Cụm “剁手” (chặt tay nói vui) dùng để trêu bản thân lỡ tay chốt quá nhiều đơn online.',
        'Mẹo “冷静24小时法则”: bỏ đồ vào giỏ nhưng đợi 24 giờ sau mới quyết định có thật sự cần thanh toán hay không.',
        'Khi đọc đánh giá trên sàn thương mại điện tử, xem thêm mục bình luận có ảnh thật và mục “追评” (đánh giá bổ sung sau thời gian dùng).',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ viết đúng cho câu: 每天记账是理财的___习惯。',
        options: ['必须', '必需', '冲动', '盲目'],
        answerIndex: 1,
        explanation: '“必需” bổ nghĩa cho danh từ “习惯/物品” chỉ thứ không thể thiếu (như “必需品”).',
      },
      {
        question: 'Từ “性价比” có nghĩa là gì?',
        options: [
          'Giá rẻ nhất trên thị trường.',
          'Tỷ lệ giữa chất lượng/công năng và giá tiền.',
          'Chi phí vận chuyển khi trả hàng.',
          'Tổng ngân sách chi tiêu một năm.',
        ],
        answerIndex: 1,
        explanation: '“性价比高” nghĩa là chất lượng tốt so với mức giá bỏ ra.',
      },
      {
        question: 'Điền đúng: 这些优惠券___省钱，___让人买了更多不用的东西。',
        options: ['与其…不如…', '看似…实则…', '只要…就…', '尽管…还是…'],
        answerIndex: 1,
        explanation: 'Đối chiếu vẻ bề ngoài (“省钱”) và bản chất thực tế (“买更多不用的东西”).',
      },
      {
        question: 'Chọn câu dùng “反而” chính xác:',
        options: [
          '我的意见和他反而。',
          '天气越热，他反而穿了一件厚外套。',
          '反而的观点很难让人接受。',
          '请你选一个反而的颜色。',
        ],
        answerIndex: 1,
        explanation: '“反而” chỉ kết quả trái ngược kỳ vọng: trời càng nóng lại càng mặc áo khoác dày.',
      },
      {
        question: 'Theo bài đọc, nên tự hỏi mấy câu trước khi thanh toán đơn hàng?',
        options: ['1 câu', '2 câu', '3 câu', '5 câu'],
        answerIndex: 2,
        explanation: 'Ba câu: 我是否必需？它足够实用吗？性价比如何？',
      },
    ],
  },

  // ==================== BÀI 4 ====================
  {
    id: 'hsk5-u4',
    level: 5,
    unit: 4,
    title: 'Trí tuệ nhân tạo & Đời sống số',
    titleZh: '人工智能正在重塑工作方式',
    titlePinyin: 'Réngōng zhìnéng zhèngzài chóngsù gōngzuò fāngshì',
    description:
      'Thảo luận cơ hội và thách thức của AI trong công việc, vai trò con người trước tự động hóa và vấn đề đạo đức công nghệ.',
    vocabulary: [
      {
        hanzi: '重塑',
        pinyin: 'chóngsù',
        meaning: 'tái định hình',
        pos: 'Động từ',
        exampleZh: '新技术正在以前所未有的速度重塑人们的办公模式。',
        examplePinyin: 'Xīn jìshù zhèngzài yǐ qiánsuǒ-wèiyǒu de sùdù chóngsù rénmen de bàngōng móshì.',
        exampleVi: 'Công nghệ mới đang tái định hình cách làm việc của con người với tốc độ chưa từng có.',
      },
      {
        hanzi: '算法',
        pinyin: 'suànfǎ',
        meaning: 'thuật toán',
        pos: 'Danh từ',
        exampleZh: '推荐算法会根据你的浏览记录推送感兴趣的内容。',
        examplePinyin: 'Tuījiàn suànfǎ huì gēnjù nǐ de liúlǎn jìlù tuīsòng gǎn xìngqù de nèiróng.',
        exampleVi: 'Thuật toán đề xuất sẽ dựa trên lịch sử duyệt xem để gợi ý nội dung bạn quan tâm.',
      },
      {
        hanzi: '高效',
        pinyin: 'gāoxiào',
        meaning: 'hiệu quả cao',
        pos: 'Tính từ',
        exampleZh: '借助智能工具处理数据，能让团队协作变得更加高效。',
        examplePinyin: 'Jièzhù zhìnéng gōngjù chǔlǐ shùjù, néng ràng tuánduì xiézuò biàndé gèngjiā gāoxiào.',
        exampleVi: 'Nhờ công cụ thông minh xử lý dữ liệu, sự phối hợp nhóm trở nên hiệu quả hơn nhiều.',
      },
      {
        hanzi: '替代',
        pinyin: 'tìdài',
        meaning: 'thay thế',
        pos: 'Động từ',
        exampleZh: '机器擅长重复劳动，但很难完全替代人类的共情能力。',
        examplePinyin: 'Jīqì shàncháng chóngfù láodòng, dàn hěn nán wánquán tìdài rénlèi de gòngqíng nénglì.',
        exampleVi: 'Máy móc giỏi lao động lặp lại nhưng khó thay thế hoàn toàn khả năng đồng cảm của con người.',
      },
      {
        hanzi: '辅助',
        pinyin: 'fǔzhù',
        meaning: 'hỗ trợ, trợ giúp',
        pos: 'Động từ',
        exampleZh: '目前大多数医生把人工智能当作辅助诊断的可靠助手。',
        examplePinyin: 'Mùqián dàduōshù yīshēng bǎ réngōng zhìnéng dàngzuò fǔzhù zhěnduàn de kěkào zhùshǒu.',
        exampleVi: 'Hiện nay phần lớn bác sĩ xem trí tuệ nhân tạo là trợ thủ đáng tin cậy hỗ trợ chẩn đoán.',
      },
      {
        hanzi: '自动化',
        pinyin: 'zìdònghuà',
        meaning: 'tự động hóa',
        pos: 'Danh từ / Động từ',
        exampleZh: '工厂实现自动化之后，不仅降低了成本，还减少了失误。',
        examplePinyin: 'Gōngchǎng shíxiàn zìdònghuà zhīhòu, bùjǐn jiàngdī le chéngběn, hái jiǎnshǎo le shīwù.',
        exampleVi: 'Sau khi nhà máy tự động hóa, không chỉ chi phí giảm mà sai sót cũng ít đi.',
      },
      {
        hanzi: '创意',
        pinyin: 'chuàngyì',
        meaning: 'sáng tạo, ý tưởng mới lạ',
        pos: 'Danh từ',
        exampleZh: '越是在工具发达的时代，独特的创意就越显得珍贵。',
        examplePinyin: 'Yuè shì zài gōngjù fādá de shídài, dútè de chuàngyì jiù yuè xiǎndé zhēnguì.',
        exampleVi: 'Càng trong thời đại công cụ phát triển, ý tưởng sáng tạo độc đáo càng trở nên quý giá.',
      },
      {
        hanzi: '核心',
        pinyin: 'héxīn',
        meaning: 'cốt lõi, trọng tâm',
        pos: 'Danh từ',
        exampleZh: '跨领域沟通与复杂决策，依然是职场人的核心竞争力。',
        examplePinyin: 'Kuà lǐngyù gōutōng yǔ fùzá juécè, yīrán shì zhíchǎngrén de héxīn jìngzhēnglì.',
        exampleVi: 'Giao tiếp liên lĩnh vực và ra quyết định phức tạp vẫn là năng lực cốt lõi của người đi làm.',
      },
      {
        hanzi: '趋势',
        pinyin: 'qūshì',
        meaning: 'xu hướng',
        pos: 'Danh từ',
        exampleZh: '学会与智能工具协同工作，已经成为不可逆转的趋势。',
        examplePinyin: 'Xuéhuì yǔ zhìnéng gōngjù xiétóng gōngzuò, yǐjīng chéngwéi bùkě nìzhuǎn de qūshì.',
        exampleVi: 'Học cách làm việc song hành với công cụ thông minh đã trở thành xu hướng không thể đảo ngược.',
      },
      {
        hanzi: '淘汰',
        pinyin: 'táotài',
        meaning: 'đào thải, bị loại bỏ',
        pos: 'Động từ',
        exampleZh: '真正被时代淘汰的，往往不是人本身，而是拒绝学习的态度。',
        examplePinyin: 'Zhēnzhèng bèi shídài táotài de, wǎngwǎng búshì rén běnshēn, érshì jùjué xuéxí de tàidù.',
        exampleVi: 'Thứ thật sự bị thời đại đào thải thường không phải con người mà là thái độ từ chối học hỏi.',
      },
      {
        hanzi: '效率',
        pinyin: 'xiàolǜ',
        meaning: 'hiệu suất',
        pos: 'Danh từ',
        exampleZh: '利用语音转文字功能，整理会议纪要的效率提高了一倍。',
        examplePinyin: 'Lìyòng yǔyīn zhuǎn wénzì gōngnéng, zhěnglǐ huìyì jìyào de xiàolǜ tígāo le yíbèi.',
        exampleVi: 'Dùng tính năng chuyển giọng nói thành văn bản giúp hiệu suất tổng hợp biên bản họp tăng gấp đôi.',
      },
      {
        hanzi: '伦理',
        pinyin: 'lúnlǐ',
        meaning: 'đạo đức xã hội, chuẩn mực',
        pos: 'Danh từ',
        exampleZh: '发展前沿科技的同时，我们也不能忽视隐私与伦理边界。',
        examplePinyin: 'Fāzhǎn qiányán kējì de tóngshí, wǒmen yě bù néng hūshì yǐnsī yǔ lúnlǐ biānjiè.',
        exampleVi: 'Khi phát triển công nghệ tiên phong, ta cũng không thể bỏ qua quyền riêng tư và ranh giới đạo đức.',
      },
    ],
    grammar: [
      {
        pattern: '随着 + Danh từ/Sự thay đổi，……',
        title: 'Nêu bối cảnh chuyển biến dẫn tới hệ quả',
        explanation:
          'Dùng “随着” trước cụm danh từ biểu thị sự phát triển theo thời gian để dẫn dắt nhận định về tác động hoặc xu hướng mới.',
        examples: [
          {
            zh: '随着人工智能的普及，许多传统岗位的工作内容正在变化。',
            pinyin: 'Suízhe réngōng zhìnéng de pǔjí, xǔduō chuántǒng gǎngwèi de gōngzuò nèiróng zhèngzài biànhuà.',
            vi: 'Cùng với sự phổ cập của trí tuệ nhân tạo, nội dung công việc ở nhiều vị trí truyền thống đang thay đổi.',
          },
          {
            zh: '随着算法不断优化，语音翻译的准确率已经非常高了。',
            pinyin: 'Suízhe suànfǎ búduàn yōuhuà, yǔyīn fānyì de zhǔnquèlǜ yǐjīng fēicháng gāo le.',
            vi: 'Cùng với việc thuật toán liên tục được tối ưu, độ chính xác của dịch giọng nói đã rất cao.',
          },
        ],
        commonMistake:
          'Sau “随着” không dùng trực tiếp cả câu hoàn chỉnh có động từ vị ngữ độc lập; phải danh từ hóa (như “人工智能的发展” thay vì “人工智能发展了”).',
      },
      {
        pattern: '既 A，又 B',
        title: 'Liệt kê song song hai đặc điểm hoặc lợi ích',
        explanation:
          'Nối hai tính từ, cụm động từ hoặc mệnh đề cùng hướng tích cực hay tiêu cực để câu cân đối và mạch lạc.',
        examples: [
          {
            zh: '智能助手既能节省查询资料的时间，又能提供多角度的灵感。',
            pinyin: 'Zhìnéng zhùshǒu jì néng jiéshěng cháxún zīliào de shíjiān, yòu néng tígōng duō jiǎodù de línggǎn.',
            vi: 'Trợ lý thông minh vừa tiết kiệm thời gian tra cứu tài liệu, vừa gợi ý cảm hứng từ nhiều góc độ.',
          },
          {
            zh: '合理的规定既鼓励技术创新，又守住安全底线。',
            pinyin: 'Hélǐ de guīdìng jì gǔlì jìshù chuàngxīn, yòu shǒuzhù ānquán dǐxiàn.',
            vi: 'Quy định hợp lý vừa khuyến khích đổi mới công nghệ, vừa giữ vững giới hạn an toàn.',
          },
        ],
        commonMistake:
          'Không ghép một vế tích cực với một vế đối lập tiêu cực bằng “既……又……”; nếu tương phản hãy dùng “虽然……但是……”.',
      },
      {
        pattern: '在……的基础上',
        title: 'Dựa trên nền tảng có sẵn để phát triển tiếp',
        explanation:
          'Chỉ việc thực hiện bước tiếp theo bằng cách tận dụng kết quả, dữ liệu hoặc điều kiện đã có trước đó.',
        examples: [
          {
            zh: '设计师在工具生成的草图基础上，加入了自己独特的审美理解。',
            pinyin: 'Shèjìshī zài gōngjù shēngchéng de cǎotú jīchǔ shàng, jiārù le zìjǐ dútè de shěnměi lǐjiě.',
            vi: 'Nhà thiết kế dựa trên bản phác thảo do công cụ tạo ra rồi lồng ghép gu thẩm mỹ riêng.',
          },
          {
            zh: '我们应该在核实信息的基础上，再做出最终判断。',
            pinyin: 'Wǒmen yīnggāi zài héshí xìnxī de jīchǔ shàng, zài zuòchū zuìzhōng pànduàn.',
            vi: 'Chúng ta nên dựa trên cơ sở kiểm chứng thông tin rồi mới đưa ra phán đoán cuối cùng.',
          },
        ],
        commonMistake:
          'Giữa “在” và “的基础上” đặt danh từ hoặc cụm động-tân rõ ràng; tránh bỏ chữ “上”.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Thảo luận tại phòng thiết kế',
        speaker: '赵敏',
        zh: '你看，新上线的智能软件只用了十秒钟，竟然就生成了三套海报初稿！',
        pinyin: 'Nǐ kàn, xīn shàngxiàn de zhìnéng ruǎnjiàn zhǐ yòng le shí miǎozhōng, jìngrán jiù shēngchéng le sān tào hǎibào chūgǎo!',
        vi: 'Cậu xem này, phần mềm thông minh mới ra chỉ mất mười giây mà lại tạo xong ba bản phác thảo áp phích!',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tại phòng thiết kế',
        speaker: '陆远',
        zh: '效率确实惊人。但我觉得它目前更多是辅助角色，还替代不了我们对品牌故事的理解。',
        pinyin: 'Xiàolǜ quèshí jīngrén. Dàn wǒ juéde tā mùqián gèng duō shì fǔzhù juésè, hái tìdài bu liǎo wǒmen duì pǐnpái gùshi de lǐjiě.',
        vi: 'Hiệu suất đúng là đáng kinh ngạc. Nhưng mình thấy hiện tại nó vẫn đóng vai trò hỗ trợ, chưa thể thay thế cách ta hiểu câu chuyện thương hiệu.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tại phòng thiết kế',
        speaker: '赵敏',
        zh: '说真的，看到自动化工具这么强，我还是有点担心以后会不会被行业淘汰。',
        pinyin: 'Shuō zhēn de, kàndào zìdònghuà gōngjù zhème qiáng, wǒ háishi yǒudiǎn dānxīn yǐhòu huì búhuì bèi hángyè táotài.',
        vi: 'Nói thật, thấy công cụ tự động hóa mạnh thế này, mình vẫn hơi lo sau này liệu có bị ngành đào thải không.',
      },
      {
        scene: 'Tình huống 1 · Thảo luận tại phòng thiết kế',
        speaker: '陆远',
        zh: '随着技术的发展，重塑工作流程是大趋势。关键是我们要在工具生成的基础上，发挥人类的创意和判断。',
        pinyin: 'Suízhe jìshù de fāzhǎn, chóngsù gōngzuò liúchéng shì dà qūshì. Guānjiàn shì wǒmen yào zài gōngjù shēngchéng de jīchǔ shàng, fāhuī rénlèi de chuàngyì hé pànduàn.',
        vi: 'Cùng với sự phát triển công nghệ, tái định hình quy trình làm việc là xu thế tất yếu. Mấu chốt là ta biết phát huy sự sáng tạo và phán đoán của con người trên nền tảng công cụ tạo ra.',
      },
      {
        scene: 'Tình huống 2 · Bàn thêm về quyền riêng tư và đạo đức',
        speaker: '赵敏',
        zh: '而且算法用得越广，版权和隐私伦理的问题也越值得关注。',
        pinyin: 'Érqiě suànfǎ yòng de yuè guǎng, bǎnquán hé yǐnsī lúnlǐ de wèntí yě yuè zhídé guānzhù.',
        vi: 'Hơn nữa thuật toán dùng càng rộng thì vấn đề bản quyền và đạo đức về quyền riêng tư càng đáng quan tâm.',
      },
      {
        scene: 'Tình huống 2 · Bàn thêm về quyền riêng tư và đạo đức',
        speaker: '陆远',
        zh: '没错，好的科技既要高效实用，又要保护好每个人的核心权益。',
        pinyin: 'Méicuò, hǎo de kējì jì yào gāoxiào shíyòng, yòu yào bǎohù hǎo měi gè rén de héxīn quányì.',
        vi: 'Đúng vậy, công nghệ tốt vừa phải hiệu quả thiết thực, vừa phải bảo vệ tốt quyền lợi cốt lõi của mỗi người.',
      },
    ],
    readingPassage: {
      title: '与人工智能同行，而非对抗',
      zh: '如今，人工智能已真切地融入翻译、设计与数据分析等日常工作。面对这一趋势，有人担心被自动化替代，也有人积极学习并把它变成得力助手。事实上，算法擅长整理海量信息、大幅提高效率，却难有人的同理心与原创创意。与其陷入恐慌，不如在善用新工具的基础上，持续打磨沟通、审美和复杂决策等核心能力。同时，社会也须在技术革新与伦理规范之间找到平衡，让科技真正服务于人。',
      pinyin:
        'Rújīn, réngōng zhìnéng yǐ zhēnqiè de róngrù fānyì, shèjì yǔ shùjù fēnxī děng rìcháng gōngzuò. Miànduì zhè yì qūshì, yǒurén dānxīn bèi zìdònghuà tìdài, yě yǒurén jījí xuéxí bìng bǎ tā biànchéng délì zhùshǒu. Shìshí shàng, suànfǎ shàncháng zhěnglǐ hǎiliàng xìnxī, dàfú tígāo xiàolǜ, què nányǒu rén de tónglǐxīn yǔ yuánchuàng chuàngyì. Yǔqí xiànrù kǒnghuāng, bùrú zài shànyòng xīn gōngjù de jīchǔ shàng, chíxù dǎmó gōutōng, shěnměi hé fùzá juécè děng héxīn nénglì. Tóngshí, shèhuì yě xū zài jìshù géxīn yǔ lúnlǐ guīfàn zhījiān zhǎodào pínghéng, ràng kējì zhēnzhèng fúwù yú rén.',
      vi: 'Ngày nay, trí tuệ nhân tạo đã thực sự hòa vào dịch thuật, thiết kế và phân tích dữ liệu trong công việc hằng ngày. Trước xu hướng này, có người lo bị tự động hóa thay thế, cũng có người chủ động học hỏi để biến nó thành trợ thủ đắc lực. Thực tế, thuật toán giỏi sắp xếp thông tin khổng lồ và nâng mạnh hiệu suất, nhưng khó có được lòng đồng cảm cùng óc sáng tạo nguyên bản của con người. Thay vì hoang mang, chi bằng dựa trên việc dùng khéo công cụ mới để tiếp tục rèn giũa các năng lực cốt lõi như giao tiếp, thẩm mỹ và ra quyết định phức tạp. Đồng thời, xã hội cũng cần cân bằng giữa đổi mới công nghệ và chuẩn mực đạo đức để công nghệ thật sự phục vụ con người.',
    },
    wordComparisons: [
      {
        words: ['竟然', '居然'],
        pinyins: ['jìngrán', 'jūrán'],
        difference:
          'Cả hai đều biểu thị sự bất ngờ ngoài dự đoán (“lại có thể…”), nhưng “竟然” thiên về sắc thái ngạc nhiên mạnh, có thể dùng cho cả bất ngờ tốt lẫn xấu; “居然” thường mang giọng hơi khó tin, trách nhẹ hoặc chê cười hơn (dù đôi khi vẫn dùng cho bất ngờ tích cực trong khẩu ngữ).',
        examples: [
          {
            zh: '他只学了一年中文，竟然就能流利地做演讲了。',
            pinyin: 'Tā zhǐ xué le yì nián Zhōngwén, jìngrán jiù néng liúlì de zuò yǎnjiǎng le.',
            vi: 'Anh ấy mới học tiếng Trung một năm mà lại có thể thuyết trình trôi chảy rồi.',
          },
          {
            zh: '这么简单的错误，他们居然检查了三遍都没发现。',
            pinyin: 'Zhème jiǎndān de cuòwù, tāmen jūrán jiǎnchá le sān biàn dōu méi fāxiàn.',
            vi: 'Lỗi đơn giản thế này mà họ kiểm tra ba lần rồi vẫn không phát hiện ra.',
          },
        ],
      },
      {
        words: ['趋势', '趋向'],
        pinyins: ['qūshì', 'qūxiàng'],
        difference:
          '“趋势” là danh từ chỉ chiều hướng phát triển lớn của thời đại, thị trường hoặc xã hội; “趋向” vừa có thể là danh từ (khuynh hướng) vừa là động từ chỉ việc ngả dần về một phía/trạng thái cụ thể.',
        examples: [
          {
            zh: '远程办公正成为科技行业的新趋势。',
            pinyin: 'Yuǎnchéng bàngōng zhèng chéngwéi kējì hángyè de xīn qūshì.',
            vi: 'Làm việc từ xa đang trở thành xu hướng mới của ngành công nghệ.',
          },
          {
            zh: '经过充分讨论，大家的意见逐渐趋向一致。',
            pinyin: 'Jīngguò chōngfèn tǎolùn, dàjiā de yìjiàn zhújiàn qūxiàng yízhì.',
            vi: 'Sau khi thảo luận kỹ, ý kiến mọi người dần ngả về thống nhất.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Ứng dụng công nghệ AI vào đời sống hằng ngày tại Trung Quốc',
      titleZh: '人工智能如何改变日常办公与出行',
      content:
        'Tại các thành phố lớn ở Trung Quốc, trí tuệ nhân tạo đã gắn liền với đời sống: từ thanh toán không tiền mặt, điều phối giao thông thông minh, xe tự lái thử nghiệm tại một số khu công nghệ cao cho đến trợ lý ảo viết email và tóm tắt tài liệu cuộc họp trong doanh nghiệp.',
      tips: [
        'Cụm “赋能” (tiếp thêm sức mạnh/nâng tầm năng lực) rất hay xuất hiện trong báo chí công nghệ Trung Quốc, ví dụ: “AI 赋能教育”.',
        'Khi sử dụng công cụ AI viết nội dung tiếng Trung, vẫn cần tự kiểm tra lại số liệu, thành ngữ và sắc thái lịch sự cho phù hợp ngữ cảnh.',
        'Trong môi trường làm việc, khả năng đặt câu hỏi rõ ràng (“提示词” – câu lệnh gợi ý) đang trở thành kỹ năng mềm thiết thực.',
      ],
    },
    quiz: [
      {
        question: 'Trong bối cảnh công nghệ, từ “重塑” mang nghĩa nào?',
        options: ['Xóa bỏ hoàn toàn', 'Tái định hình', 'Sao chép nguyên xi', 'Ngừng sử dụng'],
        answerIndex: 1,
        explanation: '“重塑工作方式” = tái định hình cách thức làm việc.',
      },
      {
        question: 'Chọn câu sử dụng “随着” đúng quy tắc:',
        options: [
          '随着科技发展了，生活越来越方便。',
          '随着科技的发展，生活越来越方便。',
          '科技随着发展，生活越来越方便。',
          '随着的科技发展，生活越来越方便。',
        ],
        answerIndex: 1,
        explanation: 'Sau “随着” là cụm danh từ hóa: “科技的发展”.',
      },
      {
        question: 'Từ nào điền vào chỗ trống phù hợp nhất: 这个程序只是___工具，最终决定还得靠人。',
        options: ['淘汰', '核心', '辅助', '伦理'],
        answerIndex: 2,
        explanation: '“辅助工具” nghĩa là công cụ hỗ trợ.',
      },
      {
        question: 'Điểm nào sau đây bài đọc cho rằng thuật toán KHÓ có được như con người?',
        options: [
          'Tốc độ sắp xếp thông tin.',
          'Khả năng xử lý dữ liệu lớn.',
          'Lòng đồng cảm, trách nhiệm và óc sáng tạo nguyên bản.',
          'Làm việc liên tục không mệt mỏi.',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc nêu rõ: “很难拥有人类的同理心、责任感与原创创意”.',
      },
      {
        question: 'Chọn động từ thích hợp cho câu: 大家的看法逐渐___一致。',
        options: ['趋势', '趋向', '竟然', '核心'],
        answerIndex: 1,
        explanation: '“趋向一致” là cụm chuẩn (động từ + bổ ngữ chỉ hướng ngả dần về thống nhất).',
      },
    ],
  },

  // ==================== BÀI 5 ====================
  {
    id: 'hsk5-u5',
    level: 5,
    unit: 5,
    title: 'Văn hóa ẩm thực & Truyền thống',
    titleZh: '民以食为天：各地饮食特色',
    titlePinyin: 'Mín yǐ shí wéi tiān: gèdì yǐnshí tèsè',
    description:
      'Khám phá sự phong phú của ẩm thực vùng miền Trung Quốc, cách miêu tả hương vị, kỹ thuật nấu nướng và ý nghĩa gia đình bên mâm cơm.',
    vocabulary: [
      {
        hanzi: '饮食',
        pinyin: 'yǐnshí',
        meaning: 'ẩm thực, ăn uống',
        pos: 'Danh từ',
        exampleZh: '不同气候与地理环境，孕育了各地截然不同的饮食习惯。',
        examplePinyin: 'Bùtóng qìhòu yǔ dìlǐ huánjìng, yùnyù le gèdì jiérán bùtóng de yǐnshí xíguàn.',
        exampleVi: 'Khí hậu và địa lý khác nhau đã nuôi dưỡng nên thói quen ăn uống khác biệt hẳn ở từng vùng.',
      },
      {
        hanzi: '风味',
        pinyin: 'fēngwèi',
        meaning: 'hương vị đặc trưng',
        pos: 'Danh từ',
        exampleZh: '这家老字号依然保留着地道的老北京风味。',
        examplePinyin: 'Zhè jiā lǎozìhào yīrán bǎoliú zhe dìdào de lǎo Běijīng fēngwèi.',
        exampleVi: 'Quán lâu đời này vẫn giữ nguyên hương vị Bắc Kinh xưa chuẩn chỉnh.',
      },
      {
        hanzi: '讲究',
        pinyin: 'jiǎngjiu',
        meaning: 'cầu kỳ, kỹ lưỡng, chú trọng',
        pos: 'Tính từ / Động từ',
        exampleZh: '粤菜非常讲究食材的新鲜度，尽量保留食物本来的味道。',
        examplePinyin: 'Yuècài fēicháng jiǎngjiu shícái de xīnxiāndù, jǐnliàng bǎoliú shíwù běnlái de wèidào.',
        exampleVi: 'Ẩm thực Quảng Đông rất kỹ lưỡng về độ tươi của nguyên liệu, cố gắng giữ vị gốc của món ăn.',
      },
      {
        hanzi: '烹调',
        pinyin: 'pēngtiáo',
        meaning: 'chế biến, nấu nướng',
        pos: 'Động từ',
        exampleZh: '同样是鱼，清蒸和红烧两种烹调方法做出来味道完全不同。',
        examplePinyin: 'Tóngyàng shì yú, qīngzhēng hé hóngshāo liǎng zhǒng pēngtiáo fāngfǎ zuò chūlái wèidào wánquán bùtóng.',
        exampleVi: 'Cùng là cá nhưng hấp và kho tàu cho ra hai hương vị hoàn toàn khác nhau.',
      },
      {
        hanzi: '食材',
        pinyin: 'shícái',
        meaning: 'nguyên liệu nấu ăn',
        pos: 'Danh từ',
        exampleZh: '想做好一道家常菜，挑选应季食材往往是第一步。',
        examplePinyin: 'Xiǎng zuò hǎo yídào jiācháng cài, tiāoxuǎn yìngjì shícái wǎngwǎng shì dì yī bù.',
        exampleVi: 'Muốn nấu ngon một món ăn gia đình, chọn nguyên liệu đúng mùa thường là bước đầu tiên.',
      },
      {
        hanzi: '清淡',
        pinyin: 'qīngdàn',
        meaning: 'thanh đạm, ít dầu mỡ và gia vị',
        pos: 'Tính từ',
        exampleZh: '夏天胃口不好时，吃点清淡的蔬菜粥会特别舒服。',
        examplePinyin: 'Xiàtiān wèikǒu bùhǎo shí, chī diǎn qīngdàn de shūcài zhōu huì tèbié shūfu.',
        exampleVi: 'Mùa hè ăn không ngon miệng, dùng chút cháo rau thanh đạm sẽ rất dễ chịu.',
      },
      {
        hanzi: '麻辣',
        pinyin: 'málà',
        meaning: 'cay tê (đặc trưng Tứ Xuyên, Trùng Khánh)',
        pos: 'Tính từ',
        exampleZh: '很多外地游客去成都旅游，第一顿饭就想挑战麻辣火锅。',
        examplePinyin: 'Hěn duō wàidì yóukè qù Chéngdū lǚyóu, dì yī dùn fàn jiù xiǎng tiǎozhàn málà huǒguō.',
        exampleVi: 'Nhiều du khách từ nơi khác đến Thành Đô du lịch muốn thử ngay lẩu cay tê trong bữa đầu tiên.',
      },
      {
        hanzi: '传承',
        pinyin: 'chuánchéng',
        meaning: 'lưu truyền, tiếp nối',
        pos: 'Động từ',
        exampleZh: '不少年轻厨师一边传承老手艺，一边尝试新的摆盘方式。',
        examplePinyin: 'Bùshǎo niánqīng chúshī yìbiān chuánchéng lǎo shǒuyì, yìbiān chángshì xīn de bǎipán fāngshì.',
        exampleVi: 'Không ít đầu bếp trẻ vừa gìn giữ tay nghề truyền thống vừa thử cách trình bày mới.',
      },
      {
        hanzi: '火候',
        pinyin: 'huǒhou',
        meaning: 'độ lửa, thời gian canh nấu',
        pos: 'Danh từ',
        exampleZh: '这道汤的秘密就在于小火慢炖，火候掌握好了才会鲜美。',
        examplePinyin: 'Zhè dào tāng de mìmì jiù zàiyú xiǎohuǒ màn dùn, huǒhou zhǎngwò hǎo le cái huì xiānměi.',
        exampleVi: 'Bí quyết của món canh này nằm ở việc ninh nhỏ lửa, canh chuẩn độ lửa mới ngọt thơm.',
      },
      {
        hanzi: '品尝',
        pinyin: 'pǐncháng',
        meaning: 'nếm thử, thưởng thức',
        pos: 'Động từ',
        exampleZh: '每到一个新城市，我最喜欢走进当地早市品尝特色小吃。',
        examplePinyin: 'Měi dào yígè xīn chéngshì, wǒ zuì xǐhuan zǒujìn dāngdì zǎoshì pǐncháng tèsè xiǎochī.',
        exampleVi: 'Mỗi lần tới thành phố mới, mình thích nhất ghé chợ sáng địa phương thưởng thức món ăn vặt đặc sắc.',
      },
      {
        hanzi: '地域',
        pinyin: 'dìyù',
        meaning: 'vùng miền, khu vực địa lý',
        pos: 'Danh từ',
        exampleZh: '中国幅员辽阔，各地的菜系带有鲜明的地域印记。',
        examplePinyin: 'Zhōngguó fúyuán liáokuò, gèdì de càixì dài yǒu xiānmíng de dìyù yìnjì.',
        exampleVi: 'Trung Quốc rộng lớn nên các trường phái ẩm thực đều mang dấu ấn vùng miền rõ nét.',
      },
      {
        hanzi: '滋味',
        pinyin: 'zīwèi',
        meaning: 'hương vị, dư vị (cả nghĩa bóng cảm xúc)',
        pos: 'Danh từ',
        exampleZh: '一家人围坐在一起吃饭的热闹氛围，才是最难忘的滋味。',
        examplePinyin: 'Yìjiārén wéizuò zài yìqǐ chīfàn de rènào fēnwéi, cái shì zuì nánwàng de zīwèi.',
        exampleVi: 'Không khí ấm áp quây quần ăn cơm cùng cả nhà mới là hương vị khó quên nhất.',
      },
    ],
    grammar: [
      {
        pattern: '之所以……，是因为……',
        title: 'Nêu kết quả trước rồi giải thích nguyên nhân',
        explanation:
          'Dùng khi người nói muốn nhấn mạnh lý do thực sự phía sau một hiện tượng quen thuộc; mệnh đề sau “之所以” nêu kết quả.',
        examples: [
          {
            zh: '四川菜之所以偏爱麻辣，是因为当地气候潮湿，吃辣有助于祛湿开胃。',
            pinyin: 'Sìchuāncài zhīsuǒyǐ piān’ài málà, shì yīnwèi dāngdì qìhòu cháoshī, chī là yǒuzhù yú qūshī kāiwèi.',
            vi: 'Món Tứ Xuyên sở dĩ chuộng vị cay tê là vì khí hậu địa phương ẩm ướt, ăn cay giúp bớt ẩm và ngon miệng.',
          },
          {
            zh: '那家小店之所以每天排队，是因为老板对火候非常讲究。',
            pinyin: 'Nà jiā xiǎodiàn zhīsuǒyǐ měitiān páiduì, shì yīnwèi lǎobǎn duì huǒhou fēicháng jiǎngjiu.',
            vi: 'Quán nhỏ đó sở dĩ ngày nào cũng xếp hàng là vì ông chủ cực kỳ kỹ lưỡng về độ lửa.',
          },
        ],
        commonMistake:
          'Không lặp “所以” trong câu này; cặp chuẩn cố định là “之所以……，是因为……” (hoặc “是由于……”).',
      },
      {
        pattern: '无论……，都……',
        title: 'Khẳng định kết quả không đổi trong mọi điều kiện',
        explanation:
          'Đứng trước mệnh đề chứa đại từ nghi vấn (哪里/什么/多么) hoặc hai vế lựa chọn (还是) để nhấn mạnh tính bao quát.',
        examples: [
          {
            zh: '无论走到哪里，人们都忘不了家乡那碗热乎乎的面条。',
            pinyin: 'Wúlùn zǒu dào nǎlǐ, rénmen dōu wàng bu liǎo jiāxiāng nà wǎn rèhūhū de miàntiáo.',
            vi: 'Dù đi tới đâu, người ta vẫn không quên được bát mì nóng hổi ở quê nhà.',
          },
          {
            zh: '无论是清淡的粤菜还是浓香的鲁菜，都离不开新鲜食材。',
            pinyin: 'Wúlùn shì qīngdàn de Yuècài háishi nóngxiāng de Lǔcài, dōu líbukāi xīnxiān shícái.',
            vi: 'Dù là món Quảng Đông thanh đạm hay món Sơn Đông đậm đà đều không thể thiếu nguyên liệu tươi.',
          },
        ],
        commonMistake:
          'Phải có phó từ “都” hoặc “也” ở vế sau để hoàn thiện cấu trúc câu.',
      },
      {
        pattern: '……不仅在于 A，更在于 B',
        title: 'Đào sâu giá trị cốt lõi phía sau vẻ bề ngoài',
        explanation:
          '“在于” nghĩa là “nằm ở”. Mẫu này rất hợp để bình luận về văn hóa, ẩm thực, nghệ thuật hay triết lý sống.',
        examples: [
          {
            zh: '美食的魅力不仅在于味道鲜美，更在于它承载着温暖的记忆。',
            pinyin: 'Měishí de mèilì bùjǐn zàiyú wèidào xiānměi, gèng zàiyú tā chéngzài zhe wēnnuǎn de jìyì.',
            vi: 'Sức hấp dẫn của món ngon không chỉ nằm ở hương vị mà còn ở những ký ức ấm áp mà nó gói ghém.',
          },
          {
            zh: '传承老味道的关键不仅在于秘方，更在于一代代人的用心。',
            pinyin: 'Chuánchéng lǎo wèidào de guānjiàn bùjǐn zàiyú mìfāng, gèng zàiyú yídàidài rén de yòngxīn.',
            vi: 'Chìa khóa lưu giữ hương vị xưa không chỉ ở công thức bí truyền mà còn ở cái tâm của nhiều thế hệ.',
          },
        ],
        commonMistake:
          'Tránh nhầm “在于” với “关于”; “在于” chỉ bản chất/nguyên nhân cốt lõi, còn “关于” giới thiệu chủ đề.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Hai người bạn chọn món cho bữa tối',
        speaker: '吴迪',
        zh: '你从广州回来后，是不是还是不太习惯北方的浓油重味？',
        pinyin: 'Nǐ cóng Guǎngzhōu huílái hòu, shìbushì háishi bútài xíguàn běifāng de nóngyóu zhòngwèi?',
        vi: 'Từ Quảng Châu về, cậu vẫn chưa quen lắm với vị đậm và nhiều dầu ở miền Bắc à?',
      },
      {
        scene: 'Tình huống 1 · Hai người bạn chọn món cho bữa tối',
        speaker: '郑洁',
        zh: '确实有点。我家那边的饮食偏清淡，讲究保持食材本身的风味。',
        pinyin: 'Quèshí yǒudiǎn. Wǒ jiā nàbiān de yǐnshí piān qīngdàn, jiǎngjiu bǎochí shícái běnshēn de fēngwèi.',
        vi: 'Cũng hơi chút. Ẩm thực quê mình thiên thanh đạm, chú trọng giữ nguyên hương vị gốc của nguyên liệu.',
      },
      {
        scene: 'Tình huống 1 · Hai người bạn chọn món cho bữa tối',
        speaker: '吴迪',
        zh: '其实不同菜系之所以差异这么大，是因为各地气候和物产完全不一样。',
        pinyin: 'Qíshí bùtóng càixì zhīsuǒyǐ chāyì zhème dà, shì yīnwèi gèdì qìhòu hé wùchǎn wánquán bù yíyàng.',
        vi: 'Thật ra các trường phái ẩm thực sở dĩ khác nhau lớn vậy là vì khí hậu và sản vật từng vùng hoàn toàn khác nhau.',
      },
      {
        scene: 'Tình huống 1 · Hai người bạn chọn món cho bữa tối',
        speaker: '郑洁',
        zh: '对呀，像川渝地区喜欢麻辣，江浙一带偏爱鲜甜，每种地域味道都挺有意思。',
        pinyin: 'Duì ya, xiàng Chuān-Yú dìqū xǐhuan málà, Jiāng-Zhè yídài piān’ài xiāntián, měi zhǒng dìyù wèidào dōu tǐng yǒuyìsi.',
        vi: 'Đúng thế, như vùng Tứ Xuyên – Trùng Khánh thích cay tê, vùng Giang Tô – Chiết Giang chuộng ngọt thanh, hương vị vùng nào cũng thú vị.',
      },
      {
        scene: 'Tình huống 2 · Kể về món canh của bà ngoại',
        speaker: '吴迪',
        zh: '今天带你去尝尝一家私房菜，老板说他炖的汤严格传承了祖辈的火候。',
        pinyin: 'Jīntiān dài nǐ qù chángchang yì jiā sīfángcài, lǎobǎn shuō tā dùn de tāng yángé chuánchéng le zǔbèi de huǒhou.',
        vi: 'Hôm nay mình dẫn cậu tới ăn thử một quán bếp gia truyền, ông chủ bảo món canh ông hầm giữ chuẩn độ lửa của đời trước.',
      },
      {
        scene: 'Tình huống 2 · Kể về món canh của bà ngoại',
        speaker: '郑洁',
        zh: '太棒了！无论烹调方法怎么变，用心做出来的饭菜才是最让人难忘的滋味。',
        pinyin: 'Tài bàng le! Wúlùn pēngtiáo fāngfǎ zěnme biàn, yòngxīn zuò chūlái de fàncài cái shì zuì ràng rén nánwàng de zīwèi.',
        vi: 'Tuyệt quá! Dù cách chế biến có thay đổi ra sao, món ăn nấu bằng cái tâm mới là hương vị khó quên nhất.',
      },
    ],
    readingPassage: {
      title: '一桌家常菜里的风土人情',
      zh: '中国有句老话叫“民以食为天”，各地的饮食特色正是地域文化最生动的体现。四川菜之所以以麻辣闻名，是因为当地气候湿润，花椒与辣椒能驱寒开胃；而广东菜则讲究清淡鲜美，强调对食材与火候的精准把握。无论烹调手法如何变化，中国美食的魅力不仅在于舌尖上的风味，更在于传承下来的那份人情味。逢年过节，家人围坐在一起品尝熟悉的饭菜，笑声与香气交织，便成了人们心中最踏实、最温暖的滋味。',
      pinyin:
        'Zhōngguó yǒu jù lǎohuà jiào “mín yǐ shí wéi tiān”, gèdì de yǐnshí tèsè zhèngshì dìyù wénhuà zuì shēngdòng de tǐxiàn. Sìchuāncài zhīsuǒyǐ yǐ málà wénmíng, shì yīnwèi dāngdì qìhòu shīrùn, huājiāo yǔ làjiāo néng qūhán kāiwèi; ér Guǎngdōngcài zé jiǎngjiu qīngdàn xiānměi, qiángdiào duì shícái yǔ huǒhou de jīngzhǔn bǎwò. Wúlùn pēngtiáo shǒufǎ rúhé biànhuà, Zhōngguó měishí de mèilì bùjǐn zàiyú shéjiān shàng de fēngwèi, gèng zàiyú chuánchéng xiàlái de nà fèn rénqíngwèi. Féngnián-guòjié, jiārén wéizuò zài yìqǐ pǐncháng shúxī de fàncài, xiàoshēng yǔ xiāngqì jiāozhī, biàn chéng le rénmen xīnzhōng zuì tāshi, zuì wēnnuǎn de zīwèi.',
      vi: 'Người Trung Quốc có câu “Dân lấy cái ăn làm trời”, nét đặc sắc ẩm thực mỗi vùng chính là biểu hiện sinh động nhất của văn hóa địa phương. Món Tứ Xuyên sở dĩ nổi tiếng nhờ vị cay tê là vì khí hậu nơi đó ẩm ướt, tiêu Tứ Xuyên và ớt giúp xua lạnh kích thích vị giác; trong khi món Quảng Đông lại kỹ lưỡng ở sự thanh đạm tươi ngọt, nhấn mạnh việc nắm bắt chuẩn xác nguyên liệu lẫn độ lửa. Dù kỹ thuật chế biến đổi thay thế nào, sức hút của ẩm thực Trung Hoa không chỉ nằm ở hương vị nơi đầu lưỡi mà còn ở tình người được lưu truyền qua bao thế hệ. Mỗi dịp lễ Tết, người thân quây quần bên nhau thưởng thức những món ăn quen thuộc, tiếng cười hòa cùng mùi thơm tạo nên dư vị vững chãi và ấm áp nhất trong lòng mỗi người.',
    },
    wordComparisons: [
      {
        words: ['讲究', '注重'],
        pinyins: ['jiǎngjiu', 'zhùzhòng'],
        difference:
          '“讲究” vừa là động từ (kỹ lưỡng, chú trọng từng chi tiết thẩm mỹ/chất lượng) vừa là tính từ (tinh tế, chỉn chu); “注重” là động từ trang trọng hơn, dùng cho nguyên tắc, hiệu quả hoặc phương diện lớn.',
        examples: [
          {
            zh: '爷爷泡茶特别讲究水温与茶具。',
            pinyin: 'Yéye pào chá tèbié jiǎngjiu shuǐwēn yǔ chájù.',
            vi: 'Ông nội pha trà đặc biệt kỹ lưỡng về nhiệt độ nước và bộ ấm chén.',
          },
          {
            zh: '这家餐厅十分注重食品安全和顾客体验。',
            pinyin: 'Zhè jiā cāntīng shífēn zhùzhòng shípǐn ānquán hé gùkè tǐyàn.',
            vi: 'Nhà hàng này rất chú trọng an toàn thực phẩm và trải nghiệm khách hàng.',
          },
        ],
      },
      {
        words: ['品尝', '尝试'],
        pinyins: ['pǐncháng', 'chángshì'],
        difference:
          '“品尝” chỉ nếm và thưởng thức kỹ hương vị món ăn, đồ uống; “尝试” chỉ thử làm một hành động, phương pháp hoặc trải nghiệm mới.',
        examples: [
          {
            zh: '欢迎大家品尝我刚烤好的桂花糕。',
            pinyin: 'Huānyíng dàjiā pǐncháng wǒ gāng kǎo hǎo de guìhuāgāo.',
            vi: 'Mời mọi người thưởng thức bánh hoa quế mình mới nướng xong.',
          },
          {
            zh: '这个周末他打算尝试自己包饺子。',
            pinyin: 'Zhège zhōumò tā dǎsuàn chángshì zìjǐ bāo jiǎozi.',
            vi: 'Cuối tuần này anh ấy định thử tự gói sủi cảo.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Bát đại thái hệ và nghi thức bàn ăn Trung Hoa',
      titleZh: '八大菜系与餐桌礼仪',
      content:
        'Ẩm thực Trung Quốc nổi tiếng với tám trường phái lớn gồm Tứ Xuyên, Quảng Đông, Sơn Đông, Giang Tô, Chiết Giang, Phúc Kiến, Hồ Nam và An Huy. Ngoài hương vị, bàn ăn tròn dùng chung món là biểu tượng của sự đoàn viên và sẻ chia.',
      tips: [
        'Trên bàn xoay tròn, nên nhường người lớn tuổi hoặc khách chính gắp món trước rồi mới xoay nhẹ nhàng.',
        'Đừng cắm thẳng đôi đũa đứng vào bát cơm vì hình ảnh đó gắn với nghi lễ cúng bái.',
        'Câu nói “慢用” (dùng bữa thong thả) hoặc “趁热吃” (ăn khi còn nóng) thể hiện sự hiếu khách ấm áp.',
      ],
    },
    quiz: [
      {
        question: 'Cặp liên từ nào phù hợp nhất: 广东汤之所以鲜甜，___选用了新鲜食材。',
        options: ['所以', '是因为', '但是', '虽然'],
        answerIndex: 1,
        explanation: 'Cấu trúc chuẩn: “之所以……，是因为……”.',
      },
      {
        question: 'Từ nào mô tả đúng vị đặc trưng của lẩu Tứ Xuyên?',
        options: ['清淡', '麻辣', '酸甜', '咸香'],
        answerIndex: 1,
        explanation: '“麻辣” là vị cay nồng và tê lưỡi đặc trưng của ẩm thực Tứ Xuyên – Trùng Khánh.',
      },
      {
        question: 'Chọn từ đúng điền vào: 第一次来云南，我想___当地的菌子火锅。',
        options: ['尝试', '品尝', '火候', '传承'],
        answerIndex: 1,
        explanation: 'Thưởng thức hương vị món ăn dùng “品尝”.',
      },
      {
        question: 'Từ “火候” khi nói về nấu ăn chỉ điều gì?',
        options: [
          'Màu sắc của chiếc nồi.',
          'Độ lớn của lửa và thời gian canh nấu.',
          'Cách rửa rau sạch.',
          'Số lượng người ngồi ăn.',
        ],
        answerIndex: 1,
        explanation: '“掌握好火候” nghĩa là canh chuẩn độ lửa và thời gian chín.',
      },
      {
        question: 'Theo bài đọc, sức hấp dẫn của ẩm thực Trung Hoa nằm sâu nhất ở điều gì?',
        options: [
          'Giá món ăn luôn rẻ nhất.',
          'Món nào cũng phải thật cay.',
          'Không chỉ hương vị nơi đầu lưỡi mà còn tình người và sự đoàn viên được lưu truyền.',
          'Chỉ có đầu bếp lớn tuổi mới nấu ngon.',
        ],
        answerIndex: 2,
        explanation: '“不仅在于舌尖上的风味，更在于传承下来的那份人情味”.',
      },
    ],
  },

  // ==================== BÀI 6 ====================
  {
    id: 'hsk5-u6',
    level: 5,
    unit: 6,
    title: 'Khởi nghiệp & Tinh thần đổi mới',
    titleZh: '创新源于对痛点的深刻洞察',
    titlePinyin: 'Chuàngxīn yuányú duì tòngdiǎn de shēnkè dòngchá',
    description:
      'Làm quen với từ vựng khởi nghiệp, tư duy thiết kế sản phẩm từ nhu cầu thực tế và cách kiểm chứng ý tưởng kinh doanh.',
    vocabulary: [
      {
        hanzi: '创新',
        pinyin: 'chuàngxīn',
        meaning: 'đổi mới, sáng tạo',
        pos: 'Động từ / Danh từ',
        exampleZh: '只有持续创新，企业才能在激烈的市场变化中站稳脚跟。',
        examplePinyin: 'Zhǐyǒu chíxù chuàngxīn, qǐyè cáinéng zài jīliè de shìchǎng biànhuà zhōng zhànwěn jiǎogēn.',
        exampleVi: 'Chỉ có đổi mới liên tục, doanh nghiệp mới đứng vững trước biến động thị trường gay gắt.',
      },
      {
        hanzi: '洞察',
        pinyin: 'dòngchá',
        meaning: 'thấu hiểu sâu sắc, nắm bắt tinh tường',
        pos: 'Động từ',
        exampleZh: '优秀的产品经理往往具备敏锐的用户需求洞察能力。',
        examplePinyin: 'Yōuxiù de chǎnpǐn jīnglǐ wǎngwǎng jùbèi mǐnruì de yònghù xūqiú dòngchá nénglì.',
        exampleVi: 'Quản lý sản phẩm giỏi thường có khả năng nắm bắt tinh tường nhu cầu người dùng.',
      },
      {
        hanzi: '痛点',
        pinyin: 'tòngdiǎn',
        meaning: 'điểm đau, vấn đề gây khó chịu thực tế',
        pos: 'Danh từ',
        exampleZh: '这款应用正好解决了上班族午饭难选的痛点。',
        examplePinyin: 'Zhè kuǎn yìngyòng zhènghǎo jiějué le shàngbānzú wǔfàn nán xuǎn de tòngdiǎn.',
        exampleVi: 'Ứng dụng này giải quyết đúng nỗi bất tiện khó chọn bữa trưa của dân văn phòng.',
      },
      {
        hanzi: '创业',
        pinyin: 'chuàngyè',
        meaning: 'khởi nghiệp',
        pos: 'Động từ',
        exampleZh: '决定辞职创业之前，他花了半年时间做市场调研。',
        examplePinyin: 'Juédìng cízhí chuàngyè zhīqián, tā huā le bàn nián shíjiān zuò shìchǎng diàoyán.',
        exampleVi: 'Trước khi quyết định nghỉ việc khởi nghiệp, anh ấy dành nửa năm khảo sát thị trường.',
      },
      {
        hanzi: '模式',
        pinyin: 'móshì',
        meaning: 'mô hình',
        pos: 'Danh từ',
        exampleZh: '如果商业模式不清晰，再好的想法也很难长久维持。',
        examplePinyin: 'Rúguǒ shāngyè móshì bù qīngxī, zài hǎo de xiǎngfǎ yě hěn nán chángjiǔ wéichí.',
        exampleVi: 'Nếu mô hình kinh doanh không rõ ràng, ý tưởng hay đến mấy cũng khó duy trì lâu dài.',
      },
      {
        hanzi: '验证',
        pinyin: 'yànzhèng',
        meaning: 'kiểm chứng, xác thực',
        pos: 'Động từ',
        exampleZh: '团队先做了简化版本，让首批用户试用并验证需求。',
        examplePinyin: 'Tuánduì xiān zuò le jiǎnhuà bǎnběn, ràng shǒupī yònghù shìyòng bìng yànzhèng xūqiú.',
        exampleVi: 'Nhóm làm trước bản tinh gọn để nhóm người dùng đầu tiên dùng thử và kiểm chứng nhu cầu.',
      },
      {
        hanzi: '迭代',
        pinyin: 'diédài',
        meaning: 'cải tiến lặp lại qua từng phiên bản',
        pos: 'Động từ',
        exampleZh: '软件通过每月一次的快速迭代，逐步修复了体验上的小问题。',
        examplePinyin: 'Ruǎnjiàn tōngguò měiyuè yícì de kuàisù diédài, zhúbù xiūfù le tǐyàn shàng de xiǎo wèntí.',
        exampleVi: 'Phần mềm cải tiến nhanh mỗi tháng một lần để từng bước khắc phục lỗi nhỏ về trải nghiệm.',
      },
      {
        hanzi: '融资',
        pinyin: 'róngzī',
        meaning: 'gọi vốn, huy động vốn',
        pos: 'Động từ',
        exampleZh: '项目获得天使轮融资后，终于可以扩大研发团队了。',
        examplePinyin: 'Xiàngmù huòdé tiānshǐ lún róngzī hòu, zhōngyú kěyǐ kuòdà yánfā tuánduì le.',
        exampleVi: 'Sau khi gọi được vốn vòng hạt giống, dự án cuối cùng cũng có thể mở rộng đội ngũ nghiên cứu.',
      },
      {
        hanzi: '盈利',
        pinyin: 'yínglì',
        meaning: 'có lãi, sinh lời',
        pos: 'Động từ',
        exampleZh: '创业公司除了关注用户数量，更要思考如何稳定盈利。',
        examplePinyin: 'Chuàngyè gōngsī chúle guānzhù yònghù shùliàng, gèng yào sīkǎo rúhé wěndìng yínglì.',
        exampleVi: 'Công ty khởi nghiệp ngoài số lượng người dùng còn phải nghĩ cách sinh lời ổn định.',
      },
      {
        hanzi: '竞争',
        pinyin: 'jìngzhēng',
        meaning: 'cạnh tranh',
        pos: 'Động từ / Danh từ',
        exampleZh: '与其陷入低价竞争，不如做出别人难以模仿的特色服务。',
        examplePinyin: 'Yǔqí xiànrù dījià jìngzhēng, bùrú zuò chū biérén nányǐ mófǎng de tèsè fúwù.',
        exampleVi: 'Thay vì sa vào cạnh tranh giảm giá, chi bằng tạo ra dịch vụ đặc sắc khó ai bắt chước.',
      },
      {
        hanzi: '突破',
        pinyin: 'tūpò',
        meaning: 'đột phá, bứt phá',
        pos: 'Động từ / Danh từ',
        exampleZh: '经过两年试验，研发小组在电池续航方面取得了重要突破。',
        examplePinyin: 'Jīngguò liǎng nián shìyàn, yánfā xiǎozǔ zài diànchí xùháng fāngmiàn qǔdé le zhòngyào tūpò.',
        exampleVi: 'Sau hai năm thử nghiệm, nhóm nghiên cứu đạt bước đột phá quan trọng về thời lượng pin.',
      },
      {
        hanzi: '落地',
        pinyin: 'luòdì',
        meaning: 'triển khai thực tế, đưa vào áp dụng',
        pos: 'Động từ',
        exampleZh: '再漂亮的方案，如果无法真正落地，也只是一张纸。',
        examplePinyin: 'Zài piàoliang de fāng’àn, rúguǒ wúfǎ zhēnzhèng luòdì, yě zhǐshì yì zhāng zhǐ.',
        exampleVi: 'Phương án đẹp đến mấy mà không triển khai vào thực tế được thì cũng chỉ là tờ giấy.',
      },
    ],
    grammar: [
      {
        pattern: 'A 源于 B',
        title: 'Nêu nguồn gốc hình thành một tư tưởng hay thành quả',
        explanation:
          '“源于” là cách nói trang trọng ngắn gọn của “来源于” (“bắt nguồn từ”). Rất hay dùng trong văn nghị luận, giới thiệu ý tưởng.',
        examples: [
          {
            zh: '很多改变生活的发明，往往源于对日常小麻烦的细致观察。',
            pinyin: 'Hěn duō gǎibiàn shēnghuó de fāmíng, wǎngwǎng yuányú duì rìcháng xiǎo máfan de xìzhì guānchá.',
            vi: 'Nhiều phát minh đổi thay cuộc sống thường bắt nguồn từ việc quan sát kỹ những phiền toái nhỏ hằng ngày.',
          },
          {
            zh: '这份自信源于他多年积累的专业经验。',
            pinyin: 'Zhè fèn zìxìn yuányú tā duōnián jīlěi de zhuānyè jīngyàn.',
            vi: 'Sự tự tin này bắt nguồn từ kinh nghiệm chuyên môn tích lũy nhiều năm của anh ấy.',
          },
        ],
        commonMistake:
          'Không dùng thêm “来自” trước “源于”; sai: “创新来自源于实践”. Đúng: “创新源于实践”.',
      },
      {
        pattern: '并非……，而是……',
        title: 'Phủ định hiểu lầm rồi khẳng định bản chất đúng',
        explanation:
          '“并非” trang trọng hơn “并不是”, giúp câu văn sắc sảo và giàu sức thuyết phục khi phản bác quan niệm sai lệch.',
        examples: [
          {
            zh: '创业成功并非全靠运气，而是取决于执行力与持续迭代。',
            pinyin: 'Chuàngyè chénggōng bìngfēi quán kào yùnqì, érshì qǔjué yú zhíxínglì yǔ chíxù diédài.',
            vi: 'Thành công khi khởi nghiệp không phải hoàn toàn nhờ may mắn mà phụ thuộc năng lực thực thi và cải tiến liên tục.',
          },
          {
            zh: '创新并非一定要发明全新的东西，而是用更好的方式解决旧问题。',
            pinyin: 'Chuàngxīn bìngfēi yídìng yào fāmíng quánxīn de dōngxi, érshì yòng gèng hǎo de fāngshì jiějué jiù wèntí.',
            vi: 'Đổi mới không nhất thiết phải phát minh thứ hoàn toàn mới mà là giải quyết vấn đề cũ theo cách hay hơn.',
          },
        ],
        commonMistake:
          'Tránh viết “并非是……” vì chữ “非” đã bao hàm nghĩa “不是” rồi.',
      },
      {
        pattern: '只有……，才……',
        title: 'Nêu điều kiện duy nhất bắt buộc',
        explanation:
          'Nhấn mạnh rằng nếu thiếu điều kiện A thì tuyệt đối khó đạt được kết quả B.',
        examples: [
          {
            zh: '只有真正听取用户的反馈，产品才能越做越好。',
            pinyin: 'Zhǐyǒu zhēnzhèng tīngqǔ yònghù de fǎnkuì, chǎnpǐn cáinéng yuè zuò yuè hǎo.',
            vi: 'Chỉ khi thật sự lắng nghe phản hồi của người dùng, sản phẩm mới ngày càng tốt lên.',
          },
          {
            zh: '只有走通盈利模式，团队才能走得更远。',
            pinyin: 'Zhǐyǒu zǒutōng yínglì móshì, tuánduì cáinéng zǒu de gèng yuǎn.',
            vi: 'Chỉ khi vận hành trôi chảy mô hình sinh lời, cả nhóm mới đi được xa hơn.',
          },
        ],
        commonMistake:
          'Đừng nhầm với “只要……，就……” (chỉ cần… là đủ); “只有……，才……” đòi hỏi điều kiện cần thiết duy nhất.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Buổi trình bày ý tưởng khởi nghiệp',
        speaker: '许诺',
        zh: '你这个上门宠物护理的项目，想法是从哪里来的？',
        pinyin: 'Nǐ zhège shàngmén chǒngwù hùlǐ de xiàngmù, xiǎngfǎ shì cóng nǎlǐ lái de?',
        vi: 'Dự án chăm sóc thú cưng tại nhà của cậu lấy ý tưởng từ đâu thế?',
      },
      {
        scene: 'Tình huống 1 · Buổi trình bày ý tưởng khởi nghiệp',
        speaker: '孙凯',
        zh: '其实它源于我自己的痛点：每次出差，把猫寄养在外面既贵又让人担心。',
        pinyin: 'Qíshí tā yuányú wǒ zìjǐ de tòngdiǎn: měi cì chūchāi, bǎ māo jìyǎng zài wàimiàn jì guì yòu ràng rén dānxīn.',
        vi: 'Thật ra nó xuất phát từ chính khó khăn của mình: mỗi lần đi công tác gửi mèo ra ngoài vừa đắt vừa lo.',
      },
      {
        scene: 'Tình huống 1 · Buổi trình bày ý tưởng khởi nghiệp',
        speaker: '许诺',
        zh: '洞察很精准！那你现在准备怎么验证这个市场是否足够大？',
        pinyin: 'Dòngchá hěn jīngzhǔn! Nà nǐ xiànzài zhǔnbèi zěnme yànzhèng zhège shìchǎng shìfǒu zúgòu dà?',
        vi: 'Nhìn nhận chuẩn đấy! Thế giờ cậu tính kiểm chứng thế nào xem thị trường này có đủ lớn không?',
      },
      {
        scene: 'Tình huống 1 · Buổi trình bày ý tưởng khởi nghiệp',
        speaker: '孙凯',
        zh: '我们没急着去融资，而是先在三个小区落地试运营，收集真实订单和评价。',
        pinyin: 'Wǒmen méi jízhe qù róngzī, érshì xiān zài sān gè xiǎoqū luòdì shì yùnyíng, shōují zhēnshí dìngdān hé píngjià.',
        vi: 'Bọn mình chưa vội gọi vốn mà triển khai vận hành thử ở ba khu dân cư trước để thu thập đơn hàng và đánh giá thật.',
      },
      {
        scene: 'Tình huống 2 · Bàn về khả năng cạnh tranh và cải tiến',
        speaker: '许诺',
        zh: '现在同类服务不少，你们靠什么在竞争中取得突破？',
        pinyin: 'Xiànzài tónglèi fúwù bùshǎo, nǐmen kào shénme zài jìngzhēng zhōng qǔdé tūpò?',
        vi: 'Hiện nay dịch vụ tương tự không ít, các cậu dựa vào gì để tạo đột phá giữa cạnh tranh?',
      },
      {
        scene: 'Tình huống 2 · Bàn về khả năng cạnh tranh và cải tiến',
        speaker: '孙凯',
        zh: '创新并非砸钱做广告，而是把服务标准化并快速迭代。只有赢得主人信任，项目才能稳定盈利。',
        pinyin: 'Chuàngxīn bìngfēi záqián zuò guǎnggào, érshì bǎ fúwù biāozhǔnhuà bìng kuàisù diédài. Zhǐyǒu yíngdé zhǔrén xìnrèn, xiàngmù cáinéng wěndìng yínglì.',
        vi: 'Đổi mới không phải đổ tiền chạy quảng cáo mà là chuẩn hóa dịch vụ và cải tiến nhanh. Chỉ khi chiếm được lòng tin chủ nuôi, dự án mới sinh lời ổn định.',
      },
    ],
    readingPassage: {
      title: '好的创业点子从哪里来',
      zh: '很多人以为创新必须发明前所未有的高科技。其实，有价值的创新并非凭空想象，而是源于对生活痛点的深刻洞察。许多成功的小微创业项目，最初都是为了解决一个小小麻烦，比如排队耗时或服务不便。有了好想法后，创业者不应只停留在纸面，而要尽快落地验证，根据用户反馈不断迭代，同时探索清晰的盈利模式。只有经得起市场竞争考验的创意，才能实现长久的突破。',
      pinyin:
        'Hěn duō rén yǐwéi chuàngxīn bìxū fāmíng qiánsuǒ-wèiyǒu de gāokējì. Qíshí, yǒu jiàzhí de chuàngxīn bìngfēi píngkōng xiǎngxiàng, érshì yuányú duì shēnghuó tòngdiǎn de shēnkè dòngchá. Xǔduō chénggōng de xiǎowēi chuàngyè xiàngmù, zuìchū dōu shì wèile jiějué yígè xiǎoxiǎo máfan, bǐrú páiduì hàoshí huò fúwù búbiàn. Yǒu le hǎo xiǎngfǎ hòu, chuàngyèzhě bù yīng zhǐ tíngliú zài zhǐmiàn, ér yào jǐnkuài luòdì yànzhèng, gēnjù yònghù fǎnkuì búduàn diédài, tóngshí tànsuǒ qīngxī de yínglì móshì. Zhǐyǒu jīngdeqǐ shìchǎng jìngzhēng kǎoyàn de chuàngyì, cáinéng shíxiàn chángjiǔ de tūpò.',
      vi: 'Nhiều người nghĩ đổi mới phải phát minh ra công nghệ cao chưa từng có. Thật ra, sự đổi mới có giá trị không phải tưởng tượng viển vông mà bắt nguồn từ việc nắm bắt sâu sắc những điểm bất tiện trong đời sống. Rất nhiều dự án khởi nghiệp nhỏ thành công ban đầu đều xuất phát từ việc giải quyết một rắc rối nhỏ bé như xếp hàng tốn thời gian hay dịch vụ bất tiện. Có ý tưởng hay rồi, người khởi nghiệp không nên chỉ dừng trên giấy mà cần sớm triển khai kiểm chứng thực tế, liên tục cải tiến theo phản hồi người dùng đồng thời tìm mô hình sinh lời rõ ràng. Chỉ có ý tưởng vượt qua thử thách cạnh tranh thị trường mới đạt được bước đột phá lâu dài.',
    },
    wordComparisons: [
      {
        words: ['突破', '打破'],
        pinyins: ['tūpò', 'dǎpò'],
        difference:
          '“突破” nhấn mạnh vượt qua rào cản, giới hạn kỹ thuật hoặc đạt thành tích mới; “打破” nhấn mạnh làm vỡ tan kỷ lục, sự im lặng hoặc thói quen/định kiến cố hữu.',
        examples: [
          {
            zh: '新研发的电池在充电速度上实现了重大突破。',
            pinyin: 'Xīn yánfā de diànchí zài chōngdiàn sùdù shàng shíxiàn le zhòngdà tūpò.',
            vi: 'Pin mới nghiên cứu đã đạt bước đột phá lớn về tốc độ sạc.',
          },
          {
            zh: '她用实际成绩打破了大家对新人的偏见。',
            pinyin: 'Tā yòng shíjì chéngjì dǎpò le dàjiā duì xīnrén de piānjiàn.',
            vi: 'Cô ấy dùng thành tích thực tế phá vỡ định kiến của mọi người với người mới.',
          },
        ],
      },
      {
        words: ['鼓励', '激励'],
        pinyins: ['gǔlì', 'jīlì'],
        difference:
          '“鼓励” là động viên, cổ vũ tinh thần nhẹ nhàng (thầy cô, bạn bè, cha mẹ); “激励” mạnh mẽ hơn, khơi dậy động lực và khát vọng vươn lên trong tập thể hoặc tổ chức.',
        examples: [
          {
            zh: '老师鼓励大家大胆提出不同的设计思路。',
            pinyin: 'Lǎoshī gǔlì dàjiā dàdǎn tíchū bùtóng de shèjì sīlù.',
            vi: 'Thầy cô khuyến khích cả lớp mạnh dạn đề xuất hướng thiết kế khác biệt.',
          },
          {
            zh: '公平的奖励制度能有效激励员工持续创新。',
            pinyin: 'Gōngpíng de jiǎnglì zhìdù néng yǒuxiào jīlì yuángōng chíxù chuàngxīn.',
            vi: 'Chế độ thưởng công bằng giúp tạo động lực hiệu quả cho nhân viên liên tục đổi mới.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Từ “大众创业” đến khởi nghiệp thực chất tại Trung Quốc',
      titleZh: '从快速试错到务实创业',
      content:
        'Những trung tâm đổi mới như Thâm Quyến, Hàng Châu hay Bắc Kinh đã hình thành hệ sinh thái khởi nghiệp năng động. Tuy nhiên, giới đầu tư hiện nay không còn dễ bị thuyết phục bởi những slide ý tưởng màu hồng mà coi trọng dữ liệu vận hành thật, dòng tiền dương và giải quyết đúng nhu cầu thực tế.',
      tips: [
        'Cụm “小步快跑” (bước nhỏ chạy nhanh) mô tả cách làm sản phẩm thử nghiệm nhỏ rồi cải tiến liên tục.',
        'Trong thuyết trình gọi vốn, nên trình bày theo mạch: 痛点 (vấn đề) → 方案 (giải pháp) → 验证 (kiểm chứng) → 盈利 (sinh lời).',
        'Khi gọi điện hoặc gửi email trao đổi công việc khởi nghiệp, diễn đạt ngắn gọn, rõ số liệu luôn được đánh giá cao hơn nói chung chung.',
      ],
    },
    quiz: [
      {
        question: 'Từ “痛点” trong kinh doanh và phát triển sản phẩm chỉ điều gì?',
        options: [
          'Cơn đau thể xác khi làm việc quá giờ.',
          'Vấn đề khó chịu hoặc bất tiện thực tế mà người dùng muốn được giải quyết.',
          'Số tiền bị phạt khi nộp thuế trễ.',
          'Điểm số đánh giá nhân viên mới.',
        ],
        answerIndex: 1,
        explanation: '“用户痛点” là nhu cầu bức thiết hoặc nỗi bất tiện chưa được giải quyết tốt.',
      },
      {
        question: 'Chọn câu dùng “并非……，而是……” chuẩn nhất:',
        options: [
          '成功并非是运气，而是努力。',
          '成功并非全靠运气，而是取决于持续迭代。',
          '成功来源并非运气，但是努力。',
          '成功并非努力，就靠运气。',
        ],
        answerIndex: 1,
        explanation: 'Không thêm “是” ngay sau “并非” và nối với “而是”.',
      },
      {
        question: '“落地” trong môi trường dự án nghĩa là:',
        options: [
          'Hủy bỏ dự án.',
          'Đưa kế hoạch vào triển khai thực tế.',
          'Đi máy bay về sân bay.',
          'Giảm giá sản phẩm.',
        ],
        answerIndex: 1,
        explanation: '“方案落地” = phương án được đưa vào thực hiện trong thực tế.',
      },
      {
        question: 'Điền đúng: 她用事实___了过去的旧观念。',
        options: ['突破', '打破', '迭代', '融资'],
        answerIndex: 1,
        explanation: 'Dùng “打破旧观念/偏见” (phá vỡ quan niệm cũ/định kiến).',
      },
      {
        question: 'Theo bài đọc, sau khi có ý tưởng khởi nghiệp tốt thì bước tiếp theo nên là gì?',
        options: [
          'Chỉ ngồi hoàn thiện kế hoạch trên giấy trong vài năm.',
          'Vay tiền làm quảng cáo thật lớn ngay.',
          'Làm bản mẫu, triển khai kiểm chứng thực tế và cải tiến theo phản hồi.',
          'Bỏ qua hoàn toàn mô hình sinh lời.',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc khuyên: “尽快制作原型并落地验证，根据用户反馈不断迭代”.',
      },
    ],
  },

  // ==================== BÀI 7 ====================
  {
    id: 'hsk5-u7',
    level: 5,
    unit: 7,
    title: 'Giáo dục suốt đời & Kỹ năng mới',
    titleZh: '终身学习是应对变化的底气',
    titlePinyin: 'Zhōngshēn xuéxí shì yìngduì biànhuà de dǐqì',
    description:
      'Trao đổi về thói quen tự học bền bỉ, cách vượt qua giai đoạn chững lại về năng lực và xây dựng sự tự tin dài hạn.',
    vocabulary: [
      {
        hanzi: '终身',
        pinyin: 'zhōngshēn',
        meaning: 'suốt đời, trọn đời',
        pos: 'Tính từ / Phó từ',
        exampleZh: '在这个变化飞快的时代，终身学习已经成为每个人的必修课。',
        examplePinyin: 'Zài zhège biànhuà fēikuài de shídài, zhōngshēn xuéxí yǐjīng chéngwéi měi gè rén de bìxiūkè.',
        exampleVi: 'Trong thời đại đổi thay nhanh chóng này, học tập suốt đời đã trở thành môn học bắt buộc của mỗi người.',
      },
      {
        hanzi: '底气',
        pinyin: 'dǐqì',
        meaning: 'chỗ dựa tự tin, bản lĩnh vững vàng',
        pos: 'Danh từ',
        exampleZh: '扎实的外语能力，给了她在国际会议上从容发言的底气。',
        examplePinyin: 'Zhāshi de wàiyǔ nénglì, gěi le tā zài guójì huìyì shàng cóngróng fāyán de dǐqì.',
        exampleVi: 'Nền tảng ngoại ngữ vững chắc cho cô ấy sự tự tin phát biểu điềm tĩnh tại hội nghị quốc tế.',
      },
      {
        hanzi: '应对',
        pinyin: 'yìngduì',
        meaning: 'ứng phó, đối diện và xử lý',
        pos: 'Động từ',
        exampleZh: '提前掌握多种跨领域技能，能更从容地应对行业波动。',
        examplePinyin: 'Tíqián zhǎngwò duō zhǒng kuà lǐngyù jìnéng, néng gèng cóngróng de yìngduì hángyè bōdòng.',
        exampleVi: 'Nắm trước nhiều kỹ năng liên ngành giúp ta ứng phó bình tĩnh hơn trước biến động nghề nghiệp.',
      },
      {
        hanzi: '焦虑',
        pinyin: 'jiāolǜ',
        meaning: 'lo âu, bồn chồn',
        pos: 'Tính từ / Danh từ',
        exampleZh: '与其每天盯着别人的进度感到焦虑，不如专注自己的学习计划。',
        examplePinyin: 'Yǔqí měitiān dīngzhe biérén de jìndù gǎndào jiāolǜ, bùrú zhuānzhù zìjǐ de xuéxí jìhuà.',
        exampleVi: 'Thay vì ngày nào cũng nhìn tiến độ người khác mà lo âu, chi bằng tập trung vào kế hoạch học của mình.',
      },
      {
        hanzi: '储备',
        pinyin: 'chǔbèi',
        meaning: 'tích trữ, chuẩn bị sẵn (kiến thức, nguồn lực)',
        pos: 'Động từ / Danh từ',
        exampleZh: '平时多做知识储备，关键时刻才能迅速拿得出方案。',
        examplePinyin: 'Píngshí duō zuò zhīshi chǔbèi, guānjiàn shíkè cáinéng xùnsù ná de chū fāng’àn.',
        exampleVi: 'Ngày thường tích lũy sẵn kiến thức, đến lúc quan trọng mới nhanh chóng đưa ra phương án được.',
      },
      {
        hanzi: '更新',
        pinyin: 'gēngxīn',
        meaning: 'cập nhật, làm mới',
        pos: 'Động từ',
        exampleZh: '如果不及时更新知识结构，过去的经验有时反而会成为束缚。',
        examplePinyin: 'Rúguǒ bù jíshí gēngxīn zhīshi jiégòu, guòqù de jīngyàn yǒushí fǎn’ér huì chéngwéi shùfù.',
        exampleVi: 'Nếu không kịp cập nhật nền tảng kiến thức, kinh nghiệm cũ đôi khi trái lại hóa thành rào cản.',
      },
      {
        hanzi: '专注',
        pinyin: 'zhuānzhù',
        meaning: 'tập trung cao độ',
        pos: 'Tính từ / Động từ',
        exampleZh: '每天保持一个小时的专注阅读，一年下来收获非常可观。',
        examplePinyin: 'Měitiān bǎochí yígè xiǎoshí de zhuānzhù yuèdú, yì nián xiàlái shōuhuò fēicháng kěguān.',
        exampleVi: 'Mỗi ngày duy trì một tiếng đọc sách tập trung, sau một năm thành quả thu được rất đáng kể.',
      },
      {
        hanzi: '拓展',
        pinyin: 'tuòzhǎn',
        meaning: 'mở rộng (tầm nhìn, kỹ năng, quan hệ)',
        pos: 'Động từ',
        exampleZh: '参加读书会不仅能学习新观点，还能拓展自己的社交圈。',
        examplePinyin: 'Cānjiā dúshūhuì bùjǐn néng xuéxí xīn guāndiǎn, hái néng tuòzhǎn zìjǐ de shèjiāoquān.',
        exampleVi: 'Tham gia câu lạc bộ đọc sách không chỉ học góc nhìn mới mà còn mở rộng vòng giao tiếp.',
      },
      {
        hanzi: '技能',
        pinyin: 'jìnéng',
        meaning: 'kỹ năng',
        pos: 'Danh từ',
        exampleZh: '除了专业技能，清晰表达和团队协作同样不可或缺。',
        examplePinyin: 'Chúle zhuānyè jìnéng, qīngxī biǎodá hé tuánduì xiézuò tóngyàng bùkě huòquē.',
        exampleVi: 'Ngoài kỹ năng chuyên môn, diễn đạt rõ ràng và hợp tác nhóm cũng không thể thiếu.',
      },
      {
        hanzi: '瓶颈',
        pinyin: 'píngjǐng',
        meaning: 'điểm nghẽn, giai đoạn chững lại',
        pos: 'Danh từ',
        exampleZh: '学语言学到中高级时，很多人都会遇到一段难熬的瓶颈期。',
        examplePinyin: 'Xué yǔyán xué dào zhōnggāojí shí, hěn duō rén dōu huì yùdào yíduàn nán’áo de píngjǐngqī.',
        exampleVi: 'Khi học ngoại ngữ lên trung cao cấp, nhiều người đều gặp giai đoạn chững lại khá nản.',
      },
      {
        hanzi: '积累',
        pinyin: 'jīlěi',
        meaning: 'tích lũy',
        pos: 'Động từ / Danh từ',
        exampleZh: '任何出色的表达，都离不开平日一点一滴的积累。',
        examplePinyin: 'Rènhé chūsè de biǎodá, dōu líbukāi píngrì yìdiǎn-yìdī de jīlěi.',
        exampleVi: 'Bất kỳ cách diễn đạt xuất sắc nào cũng không thể thiếu sự tích lũy từng chút mỗi ngày.',
      },
      {
        hanzi: '习惯',
        pinyin: 'xíguàn',
        meaning: 'thói quen',
        pos: 'Danh từ / Động từ',
        exampleZh: '把学习变成像刷牙一样自然的日常习惯，就不容易半途而废。',
        examplePinyin: 'Bǎ xuéxí biànchéng xiàng shuāyá yíyàng zìrán de rìcháng xíguàn, jiù bù róngyì bàntú-ér-fèi.',
        exampleVi: 'Biến việc học thành thói quen tự nhiên như đánh răng thì sẽ không dễ bỏ dở giữa chừng.',
      },
    ],
    grammar: [
      {
        pattern: '面对 + Thách thức/Biến đổi，主语 + ……',
        title: 'Đặt bối cảnh trước để nêu thái độ ứng xử',
        explanation:
          'Mở đầu câu bằng “面对……” giúp người nghe nắm ngay hoàn cảnh lớn trước khi nêu phương hướng hành động ở vế sau.',
        examples: [
          {
            zh: '面对职场瓶颈，停下来复盘比盲目忙碌更有价值。',
            pinyin: 'Miànduì zhíchǎng píngjǐng, tíng xiàlái fùpán bǐ mángmù mánglù gèng yǒu jiàzhí.',
            vi: 'Đối diện giai đoạn chững lại trong nghề, dừng lại tổng kết còn giá trị hơn bận rộn mù quáng.',
          },
          {
            zh: '面对未知的变化，持续学习是最踏实的应对之道。',
            pinyin: 'Miànduì wèizhī de biànhuà, chíxù xuéxí shì zuì tāshi de yìngduì zhī dào.',
            vi: 'Trước những thay đổi chưa biết, học hỏi liên tục là cách ứng phó vững vàng nhất.',
          },
        ],
        commonMistake:
          'Không đặt chủ ngữ giữa “面” và “对”; tránh viết “面向变化” khi nói về đối phó thử thách (dùng “面对变化”).',
      },
      {
        pattern: '只有不断……，才能……',
        title: 'Nhấn mạnh sự kiên trì liên tục để đạt thành quả',
        explanation:
          'Kết hợp “不断” với cặp “只有……，才能……” để khẳng định hành động cần duy trì lâu dài chứ không chỉ làm một lần.',
        examples: [
          {
            zh: '只有不断更新自己的技能，才能保持长久的职业底气。',
            pinyin: 'Zhǐyǒu búduàn gēngxīn zìjǐ de jìnéng, cáinéng bǎochí chángjiǔ de zhíyè dǐqì.',
            vi: 'Chỉ khi không ngừng cập nhật kỹ năng, bạn mới giữ được bản lĩnh nghề nghiệp lâu dài.',
          },
          {
            zh: '只有不断向外拓展视野，才能找到突破瓶颈的新角度。',
            pinyin: 'Zhǐyǒu búduàn xiàngwài tuòzhǎn shìyě, cáinéng zhǎodào tūpò píngjǐng de xīn jiǎodù.',
            vi: 'Chỉ khi liên tục mở rộng tầm nhìn, ta mới tìm ra góc độ mới để vượt qua điểm nghẽn.',
          },
        ],
        commonMistake:
          'Chú ý chữ “不” trong “不断” đọc thành thanh 2 (búduàn).',
      },
      {
        pattern: '即使……，也……',
        title: 'Giả thiết nhượng bộ mạnh mẽ',
        explanation:
          'Dùng khi giả sử một tình huống bất lợi xảy ra nhưng thái độ hoặc quyết tâm ở vế sau vẫn không hề thay đổi.',
        examples: [
          {
            zh: '即使工作再忙，他每天晚上也会抽出半小时阅读。',
            pinyin: 'Jíshǐ gōngzuò zài máng, tā měitiān wǎnshang yě huì chōuchū bàn xiǎoshí yuèdú.',
            vi: 'Cho dù công việc bận đến mấy, mỗi tối anh ấy vẫn dành ra nửa tiếng để đọc sách.',
          },
          {
            zh: '即使毕业很多年，我们也不该停止探索新领域。',
            pinyin: 'Jíshǐ bìyè hěn duō nián, wǒmen yě bù gāi tíngzhǐ tànsuǒ xīn lǐngyù.',
            vi: 'Ngay cả khi đã tốt nghiệp nhiều năm, chúng ta cũng không nên ngừng khám phá lĩnh vực mới.',
          },
        ],
        commonMistake:
          'Khác với “虽然……但是……” (sự thật đã xảy ra), “即使……也……” dùng cho giả thiết cực đoan hoặc quy luật chung.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Vượt qua cảm giác chững lại trong nghề',
        speaker: '杨磊',
        zh: '我工作五年了，最近总觉得遇到瓶颈，每天做着重复的事，心里特别焦虑。',
        pinyin: 'Wǒ gōngzuò wǔ nián le, zuìjìn zǒng juéde yùdào píngjǐng, měitiān zuòzhe chóngfù de shì, xīnli tèbié jiāolǜ.',
        vi: 'Mình đi làm năm năm rồi, dạo này cứ thấy chững lại, ngày nào cũng lặp đi lặp lại việc cũ nên lo âu lắm.',
      },
      {
        scene: 'Tình huống 1 · Vượt qua cảm giác chững lại trong nghề',
        speaker: '宋欣',
        zh: '我前年也有过同样的感觉，后来发现靠抱怨解决不了问题，得主动更新自己的知识储备。',
        pinyin: 'Wǒ qiánnián yě yǒuguò tóngyàng de gǎnjué, hòulái fāxiàn kào bàoyuàn jiějué bu liǎo wèntí, děi zhǔdòng gēngxīn zìjǐ de zhīshi chǔbèi.',
        vi: 'Năm kia mình cũng từng có cảm giác y hệt, sau mới nhận ra than thở chẳng giải quyết được gì mà phải chủ động cập nhật vốn kiến thức của bản thân.',
      },
      {
        scene: 'Tình huống 1 · Vượt qua cảm giác chững lại trong nghề',
        speaker: '杨磊',
        zh: '可是下班后精力有限，想学新技能又不知道从哪儿下手。',
        pinyin: 'Kěshì xiàbān hòu jīnglì yǒuxiàn, xiǎng xué xīn jìnéng yòu bù zhīdào cóng nǎr xiàshǒu.',
        vi: 'Nhưng tan làm xong cũng mệt, muốn học kỹ năng mới mà chẳng biết bắt đầu từ đâu.',
      },
      {
        scene: 'Tình huống 1 · Vượt qua cảm giác chững lại trong nghề',
        speaker: '宋欣',
        zh: '不用一下子贪多。即使每天只有三十分钟，只要足够专注，长期积累下来也能拓展不少能力。',
        pinyin: 'Búyòng yíxiàzi tānduō. Jíshǐ měitiān zhǐyǒu sānshí fēnzhōng, zhǐyào zúgòu zhuānzhù, chángqī jīlěi xiàlái yě néng tuòzhǎn bùshǎo nénglì.',
        vi: 'Không cần tham nhiều một lúc đâu. Dù mỗi ngày chỉ có ba mươi phút, chỉ cần đủ tập trung thì tích lũy lâu dài cũng mở rộng được nhiều năng lực.',
      },
      {
        scene: 'Tình huống 2 · Chốt kế hoạch tự học cùng nhau',
        speaker: '杨磊',
        zh: '你现在还在坚持学英语和数据分析吗？',
        pinyin: 'Nǐ xiànzài hái zài jiānchí xué Yīngyǔ hé shùjù fēnxī ma?',
        vi: 'Giờ cậu vẫn kiên trì học tiếng Anh với phân tích dữ liệu à?',
      },
      {
        scene: 'Tình huống 2 · Chốt kế hoạch tự học cùng nhau',
        speaker: '宋欣',
        zh: '当然！只有不断保持终身学习的习惯，面对变化时我们才真正有底气去应对。',
        pinyin: 'Dāngrán! Zhǐyǒu búduàn bǎochí zhōngshēn xuéxí de xíguàn, miànduì biànhuà shí wǒmen cái zhēnzhèng yǒu dǐqì qù yìngduì.',
        vi: 'Tất nhiên rồi! Chỉ khi duy trì thói quen học tập suốt đời, lúc đối diện thay đổi ta mới thật sự có chỗ dựa tự tin để ứng phó.',
      },
    ],
    readingPassage: {
      title: '给未来存一点“学习的底气”',
      zh: '走出校园并不意味着学习就此画上句号。相反，随着社会分工越来越细，过去掌握的技能往往很难保鲜一辈子。面对职业瓶颈和未知变化，很多人容易陷入焦虑，却忘了最可靠的安全感其实源于自身成长。只有不断更新知识结构，主动拓展跨界视野，我们才能在机遇来临时稳稳接住它。学习不必追求惊天动地的速度，即使每天只抽出半小时专注阅读或练习，只要把它养成习惯，日复一日的积累终将化作应对风浪的底气。',
      pinyin:
        'Zǒuchū xiàoyuán bìng bù yìwèizhe xuéxí jiùcǐ huà shàng jùhào. Xiāngfǎn, suízhe shèhuì fēngōng yuèláiyuè xì, guòqù zhǎngwò de jìnéng wǎngwǎng hěn nán bǎoxiān yíbèizi. Miànduì zhíyè píngjǐng hé wèizhī biànhuà, hěn duō rén róngyì xiànrù jiāolǜ, què wàng le zuì kěkào de ānquángǎn qíshí yuányú zìshēn chéngzhǎng. Zhǐyǒu búduàn gēngxīn zhīshi jiégòu, zhǔdòng tuòzhǎn kuàjiè shìyě, wǒmen cáinéng zài jīyù láilín shí wěnwěn jiēzhù tā. Xuéxí búbì zhuīqiú jīngtiān-dòngdì de sùdù, jíshǐ měitiān zhǐ chōuchū bàn xiǎoshí zhuānzhù yuèdú huò liànxí, zhǐyào bǎ tā yǎngchéng xíguàn, rìfù-yírì de jīlěi zhōngjiāng huàzuò yìngduì fēnglàng de dǐqì.',
      vi: 'Rời khỏi ghế nhà trường không có nghĩa việc học chấm dứt tại đó. Trái lại, cùng với sự phân công xã hội ngày càng tinh vi, những kỹ năng từng nắm giữ thường khó còn tươi mới suốt cả đời. Trước giai đoạn chững lại trong nghề và những biến động chưa biết, nhiều người dễ rơi vào lo âu mà quên mất cảm giác an toàn đáng tin cậy nhất thực ra bắt nguồn từ sự trưởng thành của chính mình. Chỉ khi liên tục cập nhật nền tảng kiến thức và chủ động mở rộng tầm nhìn liên ngành, ta mới nắm chắc được cơ hội khi nó tới. Việc học không cần chạy theo tốc độ quá choáng ngợp; ngay cả khi mỗi ngày chỉ dành nửa tiếng đọc sách hay luyện tập thật tập trung, miễn là biến nó thành thói quen thì sự tích lũy bền bỉ rồi sẽ hóa thành chỗ dựa vững vàng giúp ta đối diện sóng gió.',
    },
    wordComparisons: [
      {
        words: ['积累', '积攒'],
        pinyins: ['jīlěi', 'jīzǎn'],
        difference:
          '“积累” dùng rộng rãi cho kinh nghiệm, kiến thức, từ vựng, tài sản lẫn sức mạnh; “积攒” mang nét đời thường, chủ yếu dùng cho việc gom góp tiền bạc, đồ vật hoặc thể lực từng ít một.',
        examples: [
          {
            zh: '学好一门语言需要长期积累表达和语感。',
            pinyin: 'Xué hǎo yì mén yǔyán xūyào chángqī jīlěi biǎodá hé yǔgǎn.',
            vi: 'Học giỏi một ngôn ngữ cần tích lũy cách diễn đạt và cảm giác ngôn ngữ lâu dài.',
          },
          {
            zh: '他花两年积攒了一笔出国旅行的费用。',
            pinyin: 'Tā huā liǎng nián jīzǎn le yì bǐ chūguó lǚxíng de fèiyòng.',
            vi: 'Anh ấy mất hai năm gom góp được một khoản tiền đi du lịch nước ngoài.',
          },
        ],
      },
      {
        words: ['应对', '应付'],
        pinyins: ['yìngduì', 'yìngfu'],
        difference:
          '“应对” mang sắc thái tích cực, chủ động xử lý thách thức/biến động có phương pháp; “应付” thường mang nghĩa làm cho xong chuyện, qua loa đối phó.',
        examples: [
          {
            zh: '团队制定了预案，从容应对突发状况。',
            pinyin: 'Tuánduì zhìdìng le yù’àn, cóngróng yìngduì tūfā zhuàngkuàng.',
            vi: 'Cả nhóm lập sẵn phương án để bình tĩnh ứng phó tình huống bất ngờ.',
          },
          {
            zh: '对待学习不能只是敷衍应付。',
            pinyin: 'Duìdài xuéxí bùnéng zhǐshì fūyǎn yìngfu.',
            vi: 'Đối với việc học không thể chỉ làm qua loa cho xong.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Văn hóa “夜校” (lớp học buổi tối) trở lại với giới trẻ đô thị',
      titleZh: '年轻人爱上“城市夜校”',
      content:
        'Những năm gần đây, các lớp học buổi tối giá phải chăng tại nhà văn hóa, thư viện thành phố ở Thượng Hải, Bắc Kinh, Thâm Quyến bỗng cực kỳ đông học viên trẻ. Sau giờ làm, mọi người tìm đến các lớp thư pháp, quay dựng video, ngoại ngữ hay pha trà để vừa nạp kỹ năng mới vừa giảm căng thẳng.',
      tips: [
        'Cụm “充电” (sạc pin) rất phổ biến để nói về việc đi học thêm hoặc nghỉ ngơi nạp lại năng lượng kiến thức.',
        'Trong cộng đồng tự học, phương pháp “费曼学习法” (tự giảng lại kiến thức bằng lời đơn giản) được nhiều người áp dụng.',
        'Tập trung học 25–30 phút rồi nghỉ ngắn giúp tránh mệt mỏi và duy trì thói quen lâu dài hơn.',
      ],
    },
    quiz: [
      {
        question: '“瓶颈期” trong học tập hoặc công việc chỉ giai đoạn nào?',
        options: [
          'Lúc mới bắt đầu hào hứng nhất.',
          'Giai đoạn bị chững lại, khó tiến bộ thêm dù vẫn cố gắng.',
          'Khoảnh khắc vừa nhận bằng khen.',
          'Kỳ nghỉ dài ngày cuối năm.',
        ],
        answerIndex: 1,
        explanation: '“瓶颈” nghĩa bóng là nút thắt cổ chai, giai đoạn phát triển bị chậm hoặc chững lại.',
      },
      {
        question: 'Câu nào dùng từ có sắc thái TÍCH CỰC về việc xử lý tình huống bất ngờ?',
        options: [
          '他只是随便应付一下。',
          '他提前做了准备，从容应对变化。',
          '他遇到问题就敷衍了事。',
          '他拒绝更新任何技能。',
        ],
        answerIndex: 1,
        explanation: '“应对” là chủ động giải quyết có phương pháp, khác với “应付” (làm qua loa).',
      },
      {
        question: 'Điền đúng: ___每天工作再忙，他___坚持听十五分钟播客。',
        options: ['因为…所以…', '虽然…但是…', '即使…也…', '只有…就…'],
        answerIndex: 2,
        explanation: 'Cấu trúc giả thiết nhượng bộ mạnh: “即使……，也……”.',
      },
      {
        question: 'Trong cụm “积攒了一笔钱” và “积累经验”, tại sao không dùng đảo ngược?',
        options: [
          'Vì “积累” không thể dùng với bất kỳ danh từ trừu tượng nào.',
          'Vì “积攒” thiên về gom góp tiền/đồ cụ thể, còn “积累” phù hợp kinh nghiệm và kiến thức.',
          'Vì “积攒” chỉ dùng trong quá khứ.',
          'Hai từ đảo ngược vẫn hoàn toàn tự nhiên như nhau.',
        ],
        answerIndex: 1,
        explanation: '“积累经验/知识” và “积攒零钱/费用” là cách kết hợp chuẩn nhất.',
      },
      {
        question: 'Theo bài đọc, cảm giác an toàn đáng tin cậy nhất đến từ đâu?',
        options: [
          'Giữ nguyên công việc lặp đi lặp lại không đổi.',
          'Sự trưởng thành và học tập không ngừng của chính bản thân.',
          'Chỉ học thật giỏi khi còn ngồi trên ghế nhà trường.',
          'Lo âu mỗi khi thấy người khác tiến bộ nhanh hơn.',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc khẳng định: “最可靠的安全感其实源于自身成长”.',
      },
    ],
  },

  // ==================== BÀI 8 ====================
  {
    id: 'hsk5-u8',
    level: 5,
    unit: 8,
    title: 'Đô thị hóa & Kiến trúc truyền thống',
    titleZh: '在城市发展中守护历史街区',
    titlePinyin: 'Zài chéngshì fāzhǎn zhōng shǒuhù lìshǐ jiēqū',
    description:
      'Thảo luận mối quan hệ hài hòa giữa hiện đại hóa đô thị và bảo tồn phố cổ, ký ức tập thể cùng bản sắc kiến trúc.',
    vocabulary: [
      {
        hanzi: '守护',
        pinyin: 'shǒuhù',
        meaning: 'gìn giữ, bảo vệ (bằng tâm huyết)',
        pos: 'Động từ',
        exampleZh: '这座小城一直在用心守护着留存百年的青石板老街。',
        examplePinyin: 'Zhè zuò xiǎochéng yìzhí zài yòngxīn shǒuhù zhe liúcún bǎinián de qīngshíbǎn lǎojiē.',
        exampleVi: 'Thị trấn nhỏ này vẫn luôn tận tâm gìn giữ con phố lát đá xanh trăm năm tuổi.',
      },
      {
        hanzi: '街区',
        pinyin: 'jiēqū',
        meaning: 'khu phố, ô phố',
        pos: 'Danh từ',
        exampleZh: '改造后的历史街区既有书店和咖啡馆，又保留了老房子结构。',
        examplePinyin: 'Gǎizào hòu de lìshǐ jiēqū jì yǒu shūdiàn hé kāfēiguǎn, yòu bǎoliú le lǎo fángzi jiégòu.',
        exampleVi: 'Khu phố lịch sử sau cải tạo vừa có hiệu sách, quán cà phê vừa giữ nguyên cấu trúc nhà cổ.',
      },
      {
        hanzi: '遗迹',
        pinyin: 'yíjì',
        meaning: 'di tích',
        pos: 'Danh từ',
        exampleZh: '施工时一旦发现古代遗迹，必须立刻暂停并上报相关部门。',
        examplePinyin: 'Shīgōng shí yídàn fāxiàn gǔdài yíjì, bìxū lìkè zàntíng bìng shàngbào xiāngguān bùmén.',
        exampleVi: 'Khi thi công hễ phát hiện di tích cổ thì bắt buộc tạm dừng ngay và báo cáo cơ quan chức năng.',
      },
      {
        hanzi: '修缮',
        pinyin: 'xiūshàn',
        meaning: 'tu sửa, trùng tu (công trình cũ)',
        pos: 'Động từ',
        exampleZh: '工匠们按照传统工艺修缮木屋顶，尽量避免破坏原貌。',
        examplePinyin: 'Gōngjiàngmen ànzhào chuántǒng gōngyì xiūshàn mù wūdǐng, jǐnliàng bìmiǎn pòhuài yuánmào.',
        exampleVi: 'Những người thợ tu sửa mái gỗ theo kỹ thuật truyền thống, hạn chế tối đa làm hỏng diện mạo gốc.',
      },
      {
        hanzi: '融合',
        pinyin: 'rónghé',
        meaning: 'hòa quyện, dung hòa',
        pos: 'Động từ',
        exampleZh: '这座博物馆巧妙地融合了现代玻璃幕墙与古典园林元素。',
        examplePinyin: 'Zhè zuò bówùguǎn qiǎomiào de rónghé le xiàndài bōli mùqiáng yǔ gǔdiǎn yuánlín yuánsù.',
        exampleVi: 'Bảo tàng này hòa quyện khéo léo giữa vách kính hiện đại và yếu tố vườn cổ điển.',
      },
      {
        hanzi: '风貌',
        pinyin: 'fēngmào',
        meaning: 'diện mạo, phong thái đặc trưng',
        pos: 'Danh từ',
        exampleZh: '城市规划不仅要追求高楼大厦，还要留住独特的街巷风貌。',
        examplePinyin: 'Chéngshì guīhuà bùjǐn yào zhuīqiú gāolóu-dàshà, hái yào liúzhù dútè de jiēxiàng fēngmào.',
        exampleVi: 'Quy hoạch đô thị không chỉ hướng tới cao ốc mà còn phải giữ được diện mạo ngõ phố đặc trưng.',
      },
      {
        hanzi: '拆迁',
        pinyin: 'chāiqiān',
        meaning: 'giải tỏa, tháo dỡ di dời',
        pos: 'Động từ',
        exampleZh: '相比大面积拆迁重建，微改造更能留住街坊邻居的烟火气。',
        examplePinyin: 'Xiāngbǐ dàmiànjī chāiqiān chóngjiàn, wēi gǎizào gèng néng liúzhù jiēfāng línjū de yānhuǒqì.',
        exampleVi: 'So với giải tỏa xây mới hàng loạt, cải tạo nhẹ giữ được hơi ấm đời thường của xóm giềng hơn.',
      },
      {
        hanzi: '记忆',
        pinyin: 'jìyì',
        meaning: 'ký ức',
        pos: 'Danh từ',
        exampleZh: '老茶馆和胡同口的大槐树，承载了几代人的童年记忆。',
        examplePinyin: 'Lǎo cháguǎn hé hútòngkǒu de dà huáishù, chéngzài le jǐ dài rén de tóngnián jìyì.',
        exampleVi: 'Quán trà cũ và cây hòe lớn đầu ngõ gói ghém ký ức tuổi thơ của nhiều thế hệ.',
      },
      {
        hanzi: '保留',
        pinyin: 'bǎoliú',
        meaning: 'giữ lại, bảo lưu',
        pos: 'Động từ',
        exampleZh: '设计师决定保留斑驳的红砖墙，让新空间多一份历史感。',
        examplePinyin: 'Shèjìshī juédìng bǎoliú bānbó de hóngzhuānqiáng, ràng xīn kōngjiān duō yífèn lìshǐgǎn.',
        exampleVi: 'Kiến trúc sư quyết định giữ lại bức tường gạch đỏ loang màu để không gian mới thêm nét lịch sử.',
      },
      {
        hanzi: '现代化',
        pinyin: 'xiàndàihuà',
        meaning: 'hiện đại hóa',
        pos: 'Danh từ / Tính từ',
        exampleZh: '推进城市现代化，并不意味着必须告别全部传统建筑。',
        examplePinyin: 'Tuījìn chéngshì xiàndàihuà, bìng bù yìwèizhe bìxū gàobié quánbù chuántǒng jiànzhù.',
        exampleVi: 'Thúc đẩy hiện đại hóa đô thị không có nghĩa là bắt buộc phải tạm biệt toàn bộ kiến trúc truyền thống.',
      },
      {
        hanzi: '归属感',
        pinyin: 'guīshǔgǎn',
        meaning: 'cảm giác gắn bó, thuộc về nơi chốn',
        pos: 'Danh từ',
        exampleZh: '熟悉的老街与社区氛围，能带给居民强烈的归属感。',
        examplePinyin: 'Shúxī de lǎojiē yǔ shèqū fēnwéi, néng dàigěi jūmín qiángliè de guīshǔgǎn.',
        exampleVi: 'Con phố cũ quen thuộc và không khí xóm phố mang lại cho cư dân cảm giác gắn bó sâu sắc.',
      },
      {
        hanzi: '韵味',
        pinyin: 'yùnwèi',
        meaning: 'nét duyên ngầm, dư vị thẩm mỹ',
        pos: 'Danh từ',
        exampleZh: '雨后的江南古镇青瓦白墙，散发出格外迷人的东方韵味。',
        examplePinyin: 'Yǔhòu de Jiāngnán gǔzhèn qīngwǎ báiqiáng, sànfā chū géwài mírén de dōngfāng yùnwèi.',
        exampleVi: 'Cổ trấn Giang Nam ngói xám tường trắng sau cơn mưa tỏa ra nét duyên phương Đông thật quyến rũ.',
      },
    ],
    grammar: [
      {
        pattern: '在……的同时',
        title: 'Thực hiện hoặc cân bằng hai mặt song song',
        explanation:
          'Dùng để nhấn mạnh không nên thiên lệch về một phía mà phải dung hòa cả mục tiêu A lẫn mục tiêu B cùng lúc.',
        examples: [
          {
            zh: '城市在追求高效率发展的同时，也应该守护历史记忆。',
            pinyin: 'Chéngshì zài zhuīqiú gāo xiàolǜ fāzhǎn de tóngshí, yě yīnggāi shǒuhù lìshǐ jìyì.',
            vi: 'Đô thị trong khi theo đuổi phát triển hiệu quả cao cũng nên gìn giữ ký ức lịch sử.',
          },
          {
            zh: '我们在修缮老房子的同时，改善了居民的水电条件。',
            pinyin: 'Wǒmen zài xiūshàn lǎo fángzi de tóngshí, gǎishàn le jūmín de shuǐdiàn tiáojiàn.',
            vi: 'Trong lúc tu sửa nhà cũ, chúng tôi cũng cải thiện điều kiện điện nước cho cư dân.',
          },
        ],
        commonMistake:
          'Trong cùng câu, mệnh đề sau thường đi kèm “也” hoặc “还” để giữ nhịp cân đối.',
      },
      {
        pattern: '如何……，成为……',
        title: 'Nêu câu hỏi trọng tâm trở thành đề tài lớn',
        explanation:
          'Cả cụm “如何……” đóng vai trò chủ ngữ đứng trước “成为”, rất thường gặp trong bài xã luận và thảo luận chính sách.',
        examples: [
          {
            zh: '如何在现代化浪潮中留住城市韵味，成为各地规划者的新课题。',
            pinyin: 'Rúhé zài xiàndàihuà làngcháo zhōng liúzhù chéngshì yùnwèi, chéngwéi gèdì guīhuàzhě de xīn kètí.',
            vi: 'Làm sao giữ được nét duyên đô thị giữa làn sóng hiện đại hóa đã trở thành đề tài mới của các nhà quy hoạch.',
          },
          {
            zh: '如何平衡旅游开发与居民安静生活，成为古镇面临的考验。',
            pinyin: 'Rúhé pínghéng lǚyóu kāifā yǔ jūmín ānjìng shēnghuó, chéngwéi gǔzhèn miànlín de kǎoyàn.',
            vi: 'Làm sao cân bằng giữa phát triển du lịch và cuộc sống yên tĩnh của cư dân trở thành thử thách cho cổ trấn.',
          },
        ],
        commonMistake:
          'Không đặt dấu hỏi chấm ở cuối câu trần thuật dạng “如何……，成为……” vì nó là mệnh đề chủ ngữ chứ không phải câu hỏi trực tiếp.',
      },
      {
        pattern: '……既要……，也要……',
        title: 'Nêu yêu cầu kép không thể thiếu vế nào',
        explanation:
          'Khác với “既……又……” chỉ miêu tả khách quan, “既要……也要……” nhấn mạnh trách nhiệm hoặc yêu cầu cần đạt đồng thời cả hai mặt.',
        examples: [
          {
            zh: '老街改造既要尊重原貌，也要满足年轻一代的生活需求。',
            pinyin: 'Lǎojiē gǎizào jì yào zūnzhòng yuánmào, yě yào mǎnzú niánqīng yídài de shēnghuó xūqiú.',
            vi: 'Cải tạo phố cổ vừa phải tôn trọng nguyên trạng, vừa phải đáp ứng nhu cầu sống của thế hệ trẻ.',
          },
          {
            zh: '建筑师既要懂现代材料，也要理解传统木构的智慧。',
            pinyin: 'Jiànzhùshī jì yào dǒng xiàndài cáiliào, yě yào lǐjiě chuántǒng mùgòu de zhìhuì.',
            vi: 'Kiến trúc sư vừa phải hiểu vật liệu hiện đại, vừa phải thấu hiểu trí tuệ của kết cấu gỗ truyền thống.',
          },
        ],
        commonMistake:
          'Giữ cấu trúc động từ tương ứng ở hai vế sau “既要” và “也要” để câu mạch lạc.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Dạo bước ở khu phố cổ vừa cải tạo',
        speaker: '马涛',
        zh: '好几年没回来，这条老街居然没被拆迁，修缮之后反而更有韵味了！',
        pinyin: 'Hǎo jǐ nián méi huílái, zhè tiáo lǎojiē jūrán méi bèi chāiqiān, xiūshàn zhīhòu fǎn’ér gèng yǒu yùnwèi le!',
        vi: 'Mấy năm rồi chưa về, con phố cũ này vậy mà không bị giải tỏa, tu sửa xong trái lại càng có nét duyên hơn!',
      },
      {
        scene: 'Tình huống 1 · Dạo bước ở khu phố cổ vừa cải tạo',
        speaker: '何琳',
        zh: '是啊，前些年大家也争论过，后来决定在保留历史风貌的同时，引入书店和手工作坊。',
        pinyin: 'Shì a, qiánxiē nián dàjiā yě zhēnglùn guò, hòulái juédìng zài bǎoliú lìshǐ fēngmào de tóngshí, yǐnrù shūdiàn hé shǒugōng zuōfāng.',
        vi: 'Đúng thế, mấy năm trước mọi người cũng tranh luận nhiều, sau quyết định vừa giữ diện mạo lịch sử vừa đưa hiệu sách và xưởng thủ công vào.',
      },
      {
        scene: 'Tình huống 1 · Dạo bước ở khu phố cổ vừa cải tạo',
        speaker: '马涛',
        zh: '我看墙上的旧门牌和老树都在，连当年卖豆浆的铺子也还在。',
        pinyin: 'Wǒ kàn qiáng shàng de jiù ménpái hé lǎoshù dōu zài, lián dāngnián mài dòujiāng de pùzi yě hái zài.',
        vi: 'Mình thấy biển số nhà cũ trên tường với cây cổ thụ đều còn nguyên, ngay cả quán sữa đậu nành hồi xưa cũng còn.',
      },
      {
        scene: 'Tình huống 1 · Dạo bước ở khu phố cổ vừa cải tạo',
        speaker: '何琳',
        zh: '如果把这些遗迹全推倒重来，城市就只剩千篇一律的钢筋水泥了，人们也就失去了归属感。',
        pinyin: 'Rúguǒ bǎ zhèxiē yíjì quán tuīdǎo chónglái, chéngshì jiù zhǐ shèng qiānpiān-yílǜ de gāngjīn shuǐní le, rénmen yě jiù shīqù le guīshǔgǎn.',
        vi: 'Nếu san phẳng xây lại hết những di tích này thì thành phố chỉ còn bê tông cốt thép na ná nhau, con người cũng mất cảm giác gắn bó.',
      },
      {
        scene: 'Tình huống 2 · Suy nghĩ về đô thị hiện đại',
        speaker: '马涛',
        zh: '不过住在老房子里的居民，平时生活方便吗？',
        pinyin: 'Búguò zhù zài lǎo fángzi lǐ de jūmín, píngshí shēnghuó fāngbiàn ma?',
        vi: 'Nhưng cư dân sống trong nhà cũ sinh hoạt hằng ngày có tiện không?',
      },
      {
        scene: 'Tình huống 2 · Suy nghĩ về đô thị hiện đại',
        speaker: '何琳',
        zh: '改造既要守护记忆，也要更新管线和消防设施。如何让传统与现代化自然融合，正是现在最重要的课题。',
        pinyin: 'Gǎizào jì yào shǒuhù jìyì, yě yào gēngxīn guǎnxiàn hé xiāofáng shèshī. Rúhé ràng chuántǒng yǔ xiàndàihuà zìrán rónghé, zhèngshì xiànzài zuì zhòngyào de kètí.',
        vi: 'Cải tạo vừa phải giữ gìn ký ức, vừa phải nâng cấp đường ống và phòng cháy chữa cháy. Làm sao để truyền thống và hiện đại hòa quyện tự nhiên chính là đề tài quan trọng nhất hiện nay.',
      },
    ],
    readingPassage: {
      title: '给高速发展的城市留一扇旧窗',
      zh: '随着城市化加快，高楼大厦拔地而起，生活确实更加便利。然而，若在推进现代化的同时忽视老建筑，城市便容易失去独特的面孔。近年来，不少地方放弃大拆大建，转而通过精细修缮来守护历史街区。改造既要保留老墙与石板路的岁月韵味，也要更新水电、融合新的文化空间。如此一来，老街不仅延续了几代人的记忆，也让年轻人在现代生活中找到归属感。',
      pinyin:
        'Suízhe chéngshìhuà jiākuài, gāolóu-dàshà bádì’érqǐ, shēnghuó quèshí gèngjiā biànlì. Rán’ér, ruò zài tuījìn xiàndàihuà de tóngshí hūshì lǎo jiànzhù, chéngshì biàn róngyì shīqù dútè de miànkǒng. Jìnniánlái, bùshǎo dìfang fàngqì dà chāi dà jiàn, zhuǎn’ér tōngguò jīngxì xiūshàn lái shǒuhù lìshǐ jiēqū. Gǎizào jì yào bǎoliú lǎoqiáng yǔ shíbǎnlù de suìyuè yùnwèi, yě yào gēngxīn shuǐdiàn, rónghé xīn de wénhuà kōngjiān. Rúcǐ yìlái, lǎojiē bùjǐn yánxù le jǐ dài rén de jìyì, yě ràng niánqīngrén zài xiàndài shēnghuó zhōng zhǎodào guīshǔgǎn.',
      vi: 'Khi đô thị hóa tăng tốc, nhiều tòa cao ốc mọc lên giúp cuộc sống thuận tiện hơn hẳn. Thế nhưng nếu khi thúc đẩy hiện đại hóa mà bỏ quên công trình cũ, thành phố sẽ dễ đánh mất gương mặt riêng của mình. Những năm gần đây, không ít nơi từ bỏ việc đập phá xây mới ồ ạt, chuyển sang trùng tu tỉ mỉ để gìn giữ các khu phố lịch sử. Cải tạo vừa phải giữ lại dư vị năm tháng nơi bức tường cũ và con đường lát đá, vừa nâng cấp điện nước và hòa quyện thêm không gian văn hóa mới. Nhờ vậy, phố cũ không chỉ nối dài ký ức của nhiều thế hệ mà còn giúp người trẻ tìm thấy cảm giác gắn bó giữa đời sống hiện đại.',
    },
    wordComparisons: [
      {
        words: ['保留', '保存'],
        pinyins: ['bǎoliú', 'bǎocún'],
        difference:
          '“保留” là giữ lại một phần đặc trưng, quyền lợi, ý kiến hoặc cấu trúc cũ trong khi những phần khác có thể thay đổi; “保存” là cất giữ, bảo quản nguyên vẹn (tài liệu, di vật, thực phẩm, tệp tin).',
        examples: [
          {
            zh: '改造后的院子完整保留了原来的木门。',
            pinyin: 'Gǎizào hòu de yuànzi wánzhěng bǎoliú le yuánlái de mùmén.',
            vi: 'Khoảng sân sau cải tạo vẫn giữ lại nguyên vẹn cánh cửa gỗ cũ.',
          },
          {
            zh: '这些珍贵的历史照片被妥善保存在档案馆里。',
            pinyin: 'Zhèxiē zhēnguì de lìshǐ zhàopiàn bèi tuǒshàn bǎocún zài dàng’ànguǎn lǐ.',
            vi: 'Những bức ảnh lịch sử quý giá này được bảo quản cẩn thận trong viện lưu trữ.',
          },
        ],
      },
      {
        words: ['融合', '混合'],
        pinyins: ['rónghé', 'hùnhé'],
        difference:
          '“融合” mang sắc thái hài hòa, các yếu tố hòa quyện vào nhau tạo nên nét thống nhất mới (văn hóa, phong cách, ý tưởng); “混合” chỉ trộn lẫn vật lý các chất hoặc yếu tố với nhau.',
        examples: [
          {
            zh: '这座书店成功融合了古典美学与现代阅读体验。',
            pinyin: 'Zhè zuò shūdiàn chénggōng rónghé le gǔdiǎn měixué yǔ xiàndài yuèdú tǐyàn.',
            vi: 'Hiệu sách này dung hòa thành công vẻ đẹp cổ điển với trải nghiệm đọc hiện đại.',
          },
          {
            zh: '请把面粉和水均匀混合在一起。',
            pinyin: 'Qǐng bǎ miànfěn hé shuǐ jūnyún hùnhé zài yìqǐ.',
            vi: 'Hãy trộn đều bột mì và nước với nhau.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Khái niệm “微改造” và “城市更新” giữ hồn phố cổ',
      titleZh: '“微改造”让老街重获新生',
      content:
        'Các khu như 永庆坊 ở Quảng Châu hay 新天地 ở Thượng Hải là những ví dụ tiêu biểu cho việc làm mới phố cổ không phá bỏ di sản. Thay vì biến tất cả thành bảo tàng tĩnh, người ta đưa văn hóa đọc, thiết kế sáng tạo và ẩm thực địa phương trở lại để khu phố thực sự sống động.',
      tips: [
        'Cụm “烟火气” (hơi thở đời thường ấm áp) thường dùng để khen một khu phố hay khu chợ giữ được nét sống chân thật, gần gũi.',
        'Khi đi tham quan các kiến trúc gỗ cổ tại Trung Quốc, lưu ý giữ yên lặng và tránh chạm tay vào mảng chạm khắc lâu năm.',
        'Từ “修旧如旧” (tu sửa cái cũ sao cho vẫn giữ vẻ xưa) là nguyên tắc nổi tiếng trong bảo tồn di tích.',
      ],
    },
    quiz: [
      {
        question: '“修缮” thường dùng cho đối tượng nào?',
        options: ['Sửa lỗi bài tập toán.', 'Trùng tu, tu sửa nhà cửa hoặc công trình cổ.', 'Thay đổi mật khẩu điện thoại.', 'Dịch thuật một đoạn văn.'],
        answerIndex: 1,
        explanation: '“修缮老建筑/古桥” nghĩa là trùng tu công trình kiến trúc cũ.',
      },
      {
        question: 'Chọn từ chính xác điền vào: 这份电子合同请及时___好，以免丢失。',
        options: ['保留', '保存', '拆迁', '遗迹'],
        answerIndex: 1,
        explanation: 'Lưu trữ, bảo quản tài liệu hoặc tệp tin dùng “保存”.',
      },
      {
        question: '“融合” khác “混合” ở điểm nào?',
        options: [
          '“融合” chỉ dùng cho đồ ăn; “混合” chỉ dùng cho âm nhạc.',
          '“融合” là hòa quyện hài hòa tạo nét thống nhất; “混合” là trộn lẫn vật lý các thành phần.',
          '“混合” mang nghĩa tích cực hơn “融合”.',
          'Hai từ không bao giờ dùng làm động từ.',
        ],
        answerIndex: 1,
        explanation: '“融合文化/风格” (hòa quyện văn hóa/phong cách), “混合原料” (trộn nguyên liệu).',
      },
      {
        question: 'Điền cấu trúc đúng: ___在现代生活中留住历史记忆，成为城市面临的新课题。',
        options: ['尽管', '如何', '除非', '既然'],
        answerIndex: 1,
        explanation: 'Cụm “如何……，成为……” làm chủ ngữ nêu đề tài trọng tâm.',
      },
      {
        question: 'Theo bài đọc, tại sao nhiều nơi từ bỏ cách “đập phá xây mới ồ ạt”?',
        options: [
          'Vì không còn ai thích sống ở đô thị.',
          'Vì muốn giữ diện mạo riêng, ký ức chung và cảm giác gắn bó của cư dân.',
          'Vì không thể nâng cấp điện nước ở phố cũ.',
          'Vì các nhà cũ đều không có giá trị thẩm mỹ.',
        ],
        answerIndex: 1,
        explanation: 'Bài đọc chỉ ra việc trùng tu giúp giữ “独特的面孔”, “共同记忆” và “归属感”.',
      },
    ],
  },

  // ==================== BÀI 9 ====================
  {
    id: 'hsk5-u9',
    level: 5,
    unit: 9,
    title: 'Truyền thông & Tư duy chọn lọc thông tin',
    titleZh: '在信息爆炸时代保持独立判断',
    titlePinyin: 'Zài xìnxī bàozhà shídài bǎochí dúlì pànduàn',
    description:
      'Rèn luyện tư duy phản biện trước tin tức trên mạng xã hội, cách kiểm chứng nguồn tin và tránh bị dẫn dắt cảm xúc.',
    vocabulary: [
      {
        hanzi: '爆炸',
        pinyin: 'bàozhà',
        meaning: 'bùng nổ, nổ tung',
        pos: 'Động từ / Danh từ',
        exampleZh: '处于信息爆炸的年代，每天打开手机都会被无数新闻包围。',
        examplePinyin: 'Chǔyú xìnxī bàozhà de niándài, měitiān dǎkāi shǒujī dōu huì bèi wúshù xīnwén bāowéi.',
        exampleVi: 'Ở thời đại bùng nổ thông tin, mỗi ngày mở điện thoại ta đều bị vô số tin tức vây quanh.',
      },
      {
        hanzi: '判断',
        pinyin: 'pànduàn',
        meaning: 'phán đoán, đánh giá',
        pos: 'Động từ / Danh từ',
        exampleZh: '在事实尚未明朗前，不要急着做出非黑即白的判断。',
        examplePinyin: 'Zài shìshí shàngwèi mínglǎng qián, búyào jízhe zuòchū fēihēi-jíbái de pànduàn.',
        exampleVi: 'Khi sự việc chưa sáng tỏ, đừng vội đưa ra phán đoán trắng đen tuyệt đối.',
      },
      {
        hanzi: '核实',
        pinyin: 'héshí',
        meaning: 'kiểm chứng, xác minh',
        pos: 'Động từ',
        exampleZh: '转发任何惊人消息之前，最好先花一分钟核实真伪。',
        examplePinyin: 'Zhuǎnfā rènhé jīngrén xiāoxi zhīqián, zuìhǎo xiān huā yì fēnzhōng héshí zhēnwěi.',
        exampleVi: 'Trước khi chia sẻ bất kỳ tin chấn động nào, tốt nhất dành một phút kiểm chứng thật giả.',
      },
      {
        hanzi: '偏见',
        pinyin: 'piānjiàn',
        meaning: 'thành kiến, định kiến',
        pos: 'Danh từ',
        exampleZh: '如果只关注迎合自己观点的内容，很容易加深原有的偏见。',
        examplePinyin: 'Rúguǒ zhǐ guānzhù yínghé zìjǐ guāndiǎn de nèiróng, hěn róngyì jiāshēn yuányǒu de piānjiàn.',
        exampleVi: 'Nếu chỉ xem nội dung chiều theo ý mình, ta rất dễ làm sâu thêm định kiến sẵn có.',
      },
      {
        hanzi: '情绪化',
        pinyin: 'qíngxùhuà',
        meaning: 'cảm tính, dễ bị cảm xúc chi phối',
        pos: 'Tính từ',
        exampleZh: '一些短视频故意使用情绪化的标题来吸引点击。',
        examplePinyin: 'Yìxiē duǎn shìpín gùyì shǐyòng qíngxùhuà de biāotí lái xīyǐn diǎnjī.',
        exampleVi: 'Một số video ngắn cố ý dùng tiêu đề giật gân cảm tính để câu lượt xem.',
      },
      {
        hanzi: '谣言',
        pinyin: 'yáoyán',
        meaning: 'tin đồn thất thiệt',
        pos: 'Danh từ',
        exampleZh: '网络谣言往往跑得比真相更快，造成不必要的恐慌。',
        examplePinyin: 'Wǎngluò yáoyán wǎngwǎng pǎo de bǐ zhēnxiàng gèng kuài, zàochéng bú bìyào de kǒnghuāng.',
        exampleVi: 'Tin đồn trên mạng thường lan nhanh hơn sự thật, gây ra nỗi hoang mang không cần thiết.',
      },
      {
        hanzi: '来源',
        pinyin: 'láiyuán',
        meaning: 'nguồn gốc, xuất xứ',
        pos: 'Danh từ',
        exampleZh: '养成查看信息来源的习惯，能避开大多数不实报道。',
        examplePinyin: 'Yǎngchéng chákàn xìnxī láiyuán de xíguàn, néng bìkāi dàduōshù bùshí bàodào.',
        exampleVi: 'Tạo thói quen kiểm tra nguồn thông tin giúp tránh được đa số bài viết sai sự thật.',
      },
      {
        hanzi: '权威',
        pinyin: 'quánwēi',
        meaning: 'uy tín cao, đáng tin cậy có thẩm quyền',
        pos: 'Tính từ / Danh từ',
        exampleZh: '涉及健康和医疗问题时，应该优先参考权威机构发布的数据。',
        examplePinyin: 'Shèjí jiànkāng hé yīliáo wèntí shí, yīnggāi yōuxiān cānkǎo quánwēi jīgòu fābù de shùjù.',
        exampleVi: 'Khi liên quan tới sức khỏe và y tế, nên ưu tiên tham khảo số liệu từ cơ quan uy tín.',
      },
      {
        hanzi: '筛选',
        pinyin: 'shāixuǎn',
        meaning: 'sàng lọc, chọn lọc',
        pos: 'Động từ',
        exampleZh: '学会主动筛选优质内容，比一味追求阅读数量更重要。',
        examplePinyin: 'Xuéhuì zhǔdòng shāixuǎn yōuzhì nèiróng, bǐ yíwèi zhuīqiú yuèdú shùliàng gèng zhòngyào.',
        exampleVi: 'Học cách chủ động sàng lọc nội dung chất lượng quan trọng hơn chạy theo số lượng đọc.',
      },
      {
        hanzi: '片面',
        pinyin: 'piànmiàn',
        meaning: 'phiến diện, nhìn một chiều',
        pos: 'Tính từ',
        exampleZh: '只听一方的叙述很容易得出片面的结论。',
        examplePinyin: 'Zhǐ tīng yìfāng de xùshù hěn róngyì déchū piànmiàn de jiélùn.',
        exampleVi: 'Chỉ nghe kể từ một phía rất dễ rút ra kết luận phiến diện.',
      },
      {
        hanzi: '客观',
        pinyin: 'kèguān',
        meaning: 'khách quan',
        pos: 'Tính từ',
        exampleZh: '优秀的评论者能够用客观冷静的语言分析复杂现象。',
        examplePinyin: 'Yōuxiù de pínglùnzhě nénggòu yòng kèguān lěngjìng de yǔyán fēnxī fùzá xiànxiàng.',
        exampleVi: 'Người bình luận giỏi biết dùng ngôn từ khách quan điềm tĩnh để phân tích hiện tượng phức tạp.',
      },
      {
        hanzi: '独立',
        pinyin: 'dúlì',
        meaning: 'độc lập, tự chủ',
        pos: 'Tính từ / Động từ',
        exampleZh: '阅读多角度的观点，有助于培养独立思考的能力。',
        examplePinyin: 'Yuèdú duō jiǎodù de guāndiǎn, yǒuzhù yú péiyǎng dúlì sīkǎo de nénglì.',
        exampleVi: 'Đọc các góc nhìn đa chiều giúp rèn luyện năng lực tư duy độc lập.',
      },
    ],
    grammar: [
      {
        pattern: '切忌 + Hành động/Thái độ xấu',
        title: 'Khuyên nhủ, cảnh báo tuyệt đối tránh',
        explanation:
          '“切忌” mang sắc thái trang trọng và nhấn mạnh hơn “不要” hay “别”, nghĩa là “tuyệt đối kiêng kỵ / hết sức tránh”.',
        examples: [
          {
            zh: '看新闻时切忌只读标题就急着发表评论。',
            pinyin: 'Kàn xīnwén shí qièjì zhǐ dú biāotí jiù jízhe fābiǎo pínglùn.',
            vi: 'Khi đọc tin tức, tuyệt đối tránh chỉ đọc tiêu đề đã vội vàng bình luận.',
          },
          {
            zh: '讨论争议话题时，切忌被情绪化语言带偏。',
            pinyin: 'Tǎolùn zhēngyì huàtí shí, qièjì bèi qíngxùhuà yǔyán dài piān.',
            vi: 'Khi thảo luận chủ đề gây tranh cãi, hết sức tránh bị lời lẽ cảm tính dẫn dắt lệch hướng.',
          },
        ],
        commonMistake:
          'Không thêm “不” sau “切忌” vì bản thân từ này đã mang nghĩa phủ định (sai: “切忌不核实”).',
      },
      {
        pattern: '不要因为 A 而 B',
        title: 'Khuyên không để nguyên nhân A dẫn đến hậu quả B',
        explanation:
          'Dùng “而” nối nguyên nhân và hành động cần tránh để câu gọn gàng, sâu sắc và mạch lạc.',
        examples: [
          {
            zh: '不要因为害怕错过热点而盲目相信未经核实的传闻。',
            pinyin: 'Búyào yīnwèi hàipà cuòguò rèdiǎn ér mángmù xiāngxìn wèijīng héshí de chuánwén.',
            vi: 'Đừng vì sợ bỏ lỡ tin nóng mà mù quáng tin vào lời đồn chưa kiểm chứng.',
          },
          {
            zh: '不要因为一条片面的评论而否定一个人的全部努力。',
            pinyin: 'Búyào yīnwèi yì tiáo piànmiàn de pínglùn ér fǒudìng yígè rén de quánbù nǔlì.',
            vi: 'Đừng vì một lời bình luận phiến diện mà phủ nhận toàn bộ nỗ lực của một người.',
          },
        ],
        commonMistake:
          'Không thêm “所以” vào trước động từ vế sau khi đã dùng “而”.',
      },
      {
        pattern: '唯有……，方能……',
        title: 'Hình thức trang trọng của “只有……，才能……”',
        explanation:
          '“唯有……，方能……” rất hay xuất hiện ở phần kết luận bài nghị luận nhằm tạo sắc thái cô đọng và dứt khoát.',
        examples: [
          {
            zh: '唯有学会筛选与核实，我们方能在喧嚣中保持清醒。',
            pinyin: 'Wéiyǒu xuéhuì shāixuǎn yǔ héshí, wǒmen fāngnéng zài xuānxiāo zhōng bǎochí qīngxǐng.',
            vi: 'Chỉ khi học được cách sàng lọc và kiểm chứng, ta mới giữ được sự tỉnh táo giữa ồn ào.',
          },
          {
            zh: '唯有听取多方声音，方能接近客观完整的真相。',
            pinyin: 'Wéiyǒu tīngqǔ duōfāng shēngyīn, fāngnéng jiējìn kèguān wánzhěng de zhēnxiàng.',
            vi: 'Chỉ khi lắng nghe tiếng nói từ nhiều phía, ta mới tiến gần tới sự thật khách quan trọn vẹn.',
          },
        ],
        commonMistake:
          'Trong giao tiếp đời thường thân mật nên ưu tiên “只有……，才……” cho tự nhiên, còn “唯有……，方能……” hợp văn viết.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Bạn bè nhắc nhau về tin đồn trong nhóm chat',
        speaker: '邓伟',
        zh: '你看家族群里转的那条健康帖子了吗？说喝某种水能治百病，吓得我妈差点去买。',
        pinyin: 'Nǐ kàn jiāzúqún lǐ zhuǎn de nà tiáo jiànkāng tiězi le ma? Shuō hē mǒu zhǒng shuǐ néng zhì bǎibìng, xià de wǒ mā chàdiǎn qù mǎi.',
        vi: 'Cậu thấy bài sức khỏe chia sẻ trong nhóm gia đình chưa? Nói uống loại nước nào đó chữa được bách bệnh, làm mẹ mình suýt mua.',
      },
      {
        scene: 'Tình huống 1 · Bạn bè nhắc nhau về tin đồn trong nhóm chat',
        speaker: '高妍',
        zh: '这种听起来太神奇的消息多半是谣言。先看看它的来源，是不是权威机构发布的？',
        pinyin: 'Zhè zhǒng tīng qǐlái tài shénqí de xiāoxi duōbàn shì yáoyán. Xiān kànkan tā de láiyuán, shìbushì quánwēi jīgòu fābù de?',
        vi: 'Mấy tin nghe kỳ diệu quá đà kiểu đó phần lớn là tin đồn thôi. Cậu xem nguồn trước đi, có phải cơ quan uy tín đăng không?',
      },
      {
        scene: 'Tình huống 1 · Bạn bè nhắc nhau về tin đồn trong nhóm chat',
        speaker: '邓伟',
        zh: '刚才我查了一下，连作者和具体数据都没写，全靠情绪化的夸张标题吸引转发。',
        pinyin: 'Gāngcái wǒ chá le yíxià, lián zuòzhě hé jùtǐ shùjù dōu méi xiě, quán kào qíngxùhuà de kuāzhāng biāotí xīyǐn zhuǎnfā.',
        vi: 'Vừa rồi mình tra thử, ngay cả tác giả lẫn số liệu cụ thể cũng không ghi, toàn dựa vào tiêu đề phóng đại cảm tính để câu lượt chia sẻ.',
      },
      {
        scene: 'Tình huống 1 · Bạn bè nhắc nhau về tin đồn trong nhóm chat',
        speaker: '高妍',
        zh: '现在信息爆炸，切忌只凭第一眼印象就轻信。转发之前一定要先核实。',
        pinyin: 'Xiànzài xìnxī bàozhà, qièjì zhǐ píng dì yì yǎn yìnxiàng jiù qīngxìn. Zhuǎnfā zhīqián yídìng yào xiān héshí.',
        vi: 'Giờ thông tin bùng nổ, tuyệt đối tránh tin ngay chỉ vì ấn tượng đầu tiên. Trước khi chia sẻ nhất định phải kiểm chứng.',
      },
      {
        scene: 'Tình huống 2 · Bàn về thói quen đọc tin lành mạnh',
        speaker: '邓伟',
        zh: '而且算法老给我推观点相似的文章，看久了确实容易变得片面。',
        pinyin: 'Érqiě suànfǎ lǎo gěi wǒ tuī guāndiǎn xiāngsì de wénzhāng, kàn jiǔ le quèshí róngyì biàndé piànmiàn.',
        vi: 'Hơn nữa thuật toán cứ gợi ý mãi bài viết cùng quan điểm, đọc lâu đúng là dễ thành phiến diện.',
      },
      {
        scene: 'Tình huống 2 · Bàn về thói quen đọc tin lành mạnh',
        speaker: '高妍',
        zh: '不要因为贪图省事而放弃筛选。多读客观报道、多听不同声音，唯有如此方能保持独立判断。',
        pinyin: 'Búyào yīnwèi tāntú shěngshì ér fàngqì shāixuǎn. Duō dú kèguān bàodào, duō tīng bùtóng shēngyīn, wéiyǒu rúcǐ fāngnéng bǎochí dúlì pànduàn.',
        vi: 'Đừng vì ham tiện mà bỏ qua bước sàng lọc. Đọc nhiều bài khách quan, nghe nhiều góc nhìn, chỉ có vậy mới giữ được phán đoán độc lập.',
      },
    ],
    readingPassage: {
      title: '给耳朵和眼睛装一道“过滤网”',
      zh: '互联网让获取资讯变得前所未有地便捷，但信息爆炸也带来了新的困扰：真假难辨的谣言、情绪化的夸张标题，以及让人越陷越深的单一观点。很多人刷完一整天手机，却感觉大脑更加混乱。面对铺天盖地的消息，我们切忌照单全收，也不要因为害怕落伍而急于站队表态。理性的做法是先核实信息来源，优先关注权威而客观的报道，同时主动筛选不同角度的讨论。唯有养成独立判断的习惯，方能在纷繁的网络世界中看清事实，不被偏见左右。',
      pinyin:
        'Hùliánwǎng ràng huòqǔ zīxùn biàndé qiánsuǒ-wèiyǒu de biànjié, dàn xìnxī bàozhà yě dàilái le xīn de kùnrǎo: zhēnjiǎ nánbiàn de yáoyán, qíngxùhuà de kuāzhāng biāotí, yǐjí ràng rén yuè xiàn yuè shēn de dānyī guāndiǎn. Hěn duō rén shuā wán yìzhěngtiān shǒujī, què gǎnjué dànǎo gèngjiā hùnluàn. Miànduì pūtiān-gàidì de xiāoxi, wǒmen qièjì zhàodān-quánshōu, yě búyào yīnwèi hàipà luòwǔ ér jíyú zhànduì biǎotài. Lǐxìng de zuòfǎ shì xiān héshí xìnxī láiyuán, yōuxiān guānzhù quánwēi ér kèguān de bàodào, tóngshí zhǔdòng shāixuǎn bùtóng jiǎodù de tǎolùn. Wéiyǒu yǎngchéng dúlì pànduàn de xíguàn, fāngnéng zài fēnfán de wǎngluò shìjiè zhōng kànqīng shìshí, bú bèi piānjiàn zuǒyòu.',
      vi: 'Internet giúp việc tiếp nhận tin tức thuận tiện hơn bao giờ hết, nhưng sự bùng nổ thông tin cũng mang lại phiền toái mới: tin đồn thật giả khó phân, tiêu đề giật gân cảm tính và những luồng quan điểm một chiều dễ kéo ta lún sâu. Nhiều người lướt điện thoại suốt cả ngày nhưng đầu óc lại càng rối hơn. Trước làn sóng tin tức phủ kín, ta tuyệt đối tránh tiếp nhận nguyên xi không chọn lọc, cũng đừng vì sợ lạc hậu mà vội vàng chọn phe bày tỏ thái độ. Cách hành xử lý trí là kiểm chứng nguồn tin trước, ưu tiên nguồn uy tín khách quan, đồng thời chủ động sàng lọc các thảo luận từ nhiều góc độ. Chỉ khi hình thành thói quen phán đoán độc lập, ta mới nhìn rõ sự thật giữa thế giới mạng ồn ào mà không bị định kiến dẫn dắt.',
    },
    wordComparisons: [
      {
        words: ['片面', '全面'],
        pinyins: ['piànmiàn', 'quánmiàn'],
        difference:
          'Đây là cặp tính từ trái nghĩa quan trọng: “片面” là phiến diện, chỉ nhìn thấy một khía cạnh thiếu cân bằng; “全面” là toàn diện, xem xét đầy đủ nhiều mặt.',
        examples: [
          {
            zh: '仅靠一次考试评价学生，结论未免太片面。',
            pinyin: 'Jǐn kào yícì kǎoshì píngjià xuéshēng, jiélùn wèimiǎn tài piànmiàn.',
            vi: 'Chỉ dựa vào một kỳ thi để đánh giá học sinh thì kết luận hơi phiến diện quá.',
          },
          {
            zh: '我们应该从多个角度更全面地分析这个问题。',
            pinyin: 'Wǒmen yīnggāi cóng duō gè jiǎodù gèng quánmiàn de fēnxī zhège wèntí.',
            vi: 'Chúng ta nên phân tích vấn đề này toàn diện hơn từ nhiều góc độ.',
          },
        ],
      },
      {
        words: ['真实', '确实'],
        pinyins: ['zhēnshí', 'quèshí'],
        difference:
          '“真实” là tính từ miêu tả điều có thật, không giả tạo (dùng cho tin tức, cảm xúc, câu chuyện); “确实” thường là phó từ khẳng định một nhận định là đúng thật (“quả thật”).',
        examples: [
          {
            zh: '记者必须确保每一则新闻数据都是真实的。',
            pinyin: 'Jìzhě bìxū quèbǎo měi yì zé xīnwén shùjù dōu shì zhēnshí de.',
            vi: 'Phóng viên bắt buộc đảm bảo mọi số liệu tin tức đều chân thật.',
          },
          {
            zh: '这个判断确实很有道理。',
            pinyin: 'Zhège pànduàn quèshí hěn yǒu dàolǐ.',
            vi: 'Nhận định này quả thật rất có lý.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Khái niệm “信息茧房” (kén thông tin) trên mạng xã hội',
      titleZh: '警惕“信息茧房”与“反转新闻”',
      content:
        'Ở Trung Quốc, cụm “信息茧房” được dùng rất nhiều để nói về hiện tượng thuật toán chỉ gợi ý đúng nội dung người dùng thích, vô tình nhốt họ trong một chiếc kén quan điểm hẹp. Ngoài ra, câu “让子弹飞一会儿” (cứ để sự việc thêm chút thời gian lắng xuống) cũng là cách khuyên nhau đừng vội phán xét tin nóng.',
      tips: [
        'Khi thấy một bài đăng mạng xã hội gây phẫn nộ tức thì, hãy chờ thêm vài giờ xem có thông tin phản hồi chính thức không.',
        'Đọc các cụm như “辟谣” (đính chính bác bỏ tin đồn) và “官方通报” (thông báo chính thức) khi kiểm chứng vụ việc lớn.',
        'Giữ thói quen theo dõi ít nhất 2–3 nguồn thông tin độc lập, uy tín để tránh góc nhìn lệch lạc.',
      ],
    },
    quiz: [
      {
        question: 'Câu nào sử dụng “切忌” đúng ngữ pháp?',
        options: [
          '看新闻时切忌不要冲动转发。',
          '看新闻时切忌只看标题就下结论。',
          '你切忌他昨天说的话。',
          '切忌是一个非常重要的来源。',
        ],
        answerIndex: 1,
        explanation: '“切忌” tự mang nghĩa phủ định (“tuyệt đối tránh”), không dùng kèm “不要/不”.',
      },
      {
        question: '“让子弹飞一会儿” trên mạng xã hội Trung Quốc khuyên mọi người điều gì?',
        options: [
          'Chia sẻ tin nóng càng nhanh càng tốt.',
          'Bình tĩnh đợi thêm thông tin chính thức thay vì vội kết luận.',
          'Tắt hết kết nối internet suốt cả năm.',
          'Chỉ đọc tiêu đề cảm tính.',
        ],
        answerIndex: 1,
        explanation: 'Câu nói vui nhắc nhở giữ sự tỉnh táo, chờ sự thật sáng tỏ trước khi phán xét.',
      },
      {
        question: 'Điền đúng: 这篇文章___写得很有逻辑，资料也非常___。',
        options: ['真实…确实', '确实…真实', '片面…全面', '客观…谣言'],
        answerIndex: 1,
        explanation: '“确实” là phó từ (quả thật viết rất logic), “真实” là tính từ (tư liệu có thật).',
      },
      {
        question: 'Từ nào chỉ hành động “chủ động lọc bỏ tin rác, chọn lấy nội dung chất lượng”?',
        options: ['爆炸', '筛选', '偏见', '情绪化'],
        answerIndex: 1,
        explanation: '“筛选优质内容” = sàng lọc nội dung chất lượng.',
      },
      {
        question: 'Theo bài đọc, làm cách nào để không bị định kiến dẫn dắt trên mạng?',
        options: [
          'Chấp nhận toàn bộ tin xuất hiện trên màn hình.',
          'Vội chọn phe vì sợ lạc hậu.',
          'Kiểm chứng nguồn tin, ưu tiên báo cáo khách quan uy tín và rèn phán đoán độc lập.',
          'Chỉ đọc một nguồn duy nhất suốt đời.',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc nhấn mạnh: “核实信息来源…关注权威而客观的报道…养成独立判断的习惯”.',
      },
    ],
  },

  // ==================== BÀI 10 ====================
  {
    id: 'hsk5-u10',
    level: 5,
    unit: 10,
    title: 'Thể thao, Sức bền & Kỷ luật',
    titleZh: '自律带来真正的自由',
    titlePinyin: 'Zìlǜ dàilái zhēnzhèng de zìyóu',
    description:
      'Khám phá mối liên hệ giữa thói quen rèn luyện thể chất, sức bền tinh thần và sự tự do làm chủ cuộc sống.',
    vocabulary: [
      {
        hanzi: '自律',
        pinyin: 'zìlǜ',
        meaning: 'kỷ luật tự giác',
        pos: 'Tính từ / Danh từ',
        exampleZh: '自律不是刻板地压抑自己，而是清楚什么对自己真正重要。',
        examplePinyin: 'Zìlǜ búshì kèbǎn de yāyì zìjǐ, érshì qīngchu shénme duì zìjǐ zhēnzhèng zhòngyào.',
        exampleVi: 'Kỷ luật tự giác không phải gò bó cứng nhắc mà là hiểu rõ điều gì thật sự quan trọng với mình.',
      },
      {
        hanzi: '自由',
        pinyin: 'zìyóu',
        meaning: 'tự do',
        pos: 'Danh từ / Tính từ',
        exampleZh: '拥有健康的身体和稳定的时间管理，才能享有真正的自由。',
        examplePinyin: 'Yōngyǒu jiànkāng de shēntǐ hé wěndìng de shíjiān guǎnlǐ, cáinéng xiǎngyǒu zhēnzhèng de zìyóu.',
        exampleVi: 'Có sức khỏe tốt và cách quản lý thời gian ổn định mới thật sự tận hưởng được tự do.',
      },
      {
        hanzi: '耐力',
        pinyin: 'nàilì',
        meaning: 'sức bền, độ dẻo dai',
        pos: 'Danh từ',
        exampleZh: '长跑不仅考验速度，更考验一个人的耐力和意志。',
        examplePinyin: 'Chángpǎo bùjǐn kǎoyàn sùdù, gèng kǎoyàn yígè rén de nàilì hé yìzhì.',
        exampleVi: 'Chạy đường dài không chỉ thử thách tốc độ mà còn thử thách sức bền và ý chí của mỗi người.',
      },
      {
        hanzi: '坚持',
        pinyin: 'jiānchí',
        meaning: 'kiên trì, bền bỉ theo đuổi',
        pos: 'Động từ',
        exampleZh: '最难的从来不是出发那一天，而是日复一日地坚持。',
        examplePinyin: 'Zuì nán de cónglái búshì chūfā nà yì tiān, érshì rìfù-yírì de jiānchí.',
        exampleVi: 'Điều khó nhất chưa bao giờ là ngày bắt đầu mà là sự kiên trì lặp lại từng ngày.',
      },
      {
        hanzi: '极限',
        pinyin: 'jíxiàn',
        meaning: 'giới hạn tối đa',
        pos: 'Danh từ',
        exampleZh: '参加半程马拉松让他第一次发现，自己的体能极限比想象中更高。',
        examplePinyin: 'Cānjiā bànchéng mǎlāsōng ràng tā dì yī cì fāxiàn, zìjǐ de tǐnéng jíxiàn bǐ xiǎngxiàng zhōng gèng gāo.',
        exampleVi: 'Tham gia giải bán marathon giúp anh ấy lần đầu nhận ra giới hạn thể lực của mình cao hơn tưởng tượng.',
      },
      {
        hanzi: '拖延',
        pinyin: 'tuōyán',
        meaning: 'trì hoãn, lần lữa',
        pos: 'Động từ',
        exampleZh: '越是喜欢拖延，心里的负担反而越重。',
        examplePinyin: 'Yuè shì xǐhuan tuōyán, xīnli de fùdān fǎn’ér yuè zhòng.',
        exampleVi: 'Càng hay trì hoãn thì gánh nặng trong lòng trái lại càng nặng hơn.',
      },
      {
        hanzi: '作息',
        pinyin: 'zuòxī',
        meaning: 'giờ giấc sinh hoạt nghỉ ngơi',
        pos: 'Danh từ',
        exampleZh: '保持早睡早起的规律作息，白天工作时精神明显更饱满。',
        examplePinyin: 'Bǎochí zǎoshuì zǎoqǐ de guīlǜ zuòxī, báitiān gōngzuò shí jīngshén míngxiǎn gèng bǎomǎn.',
        exampleVi: 'Giữ giờ giấc ngủ sớm dậy sớm đều đặn giúp tinh thần ban ngày làm việc rõ ràng phấn chấn hơn.',
      },
      {
        hanzi: '锻炼',
        pinyin: 'duànliàn',
        meaning: 'rèn luyện (thân thể, ý chí)',
        pos: 'Động từ',
        exampleZh: '哪怕每天只锻炼二十分钟，长期下来体质也会明显改善。',
        examplePinyin: 'Nǎpà měitiān zhǐ duànliàn èrshí fēnzhōng, chángqī xiàlái tǐzhì yě huì míngxiǎn gǎishàn.',
        exampleVi: 'Dù mỗi ngày chỉ tập hai mươi phút, về lâu dài thể trạng cũng cải thiện rõ rệt.',
      },
      {
        hanzi: '规律',
        pinyin: 'guīlǜ',
        meaning: 'đều đặn, có quy luật',
        pos: 'Tính từ / Danh từ',
        exampleZh: '规律运动配合均衡饮食，是最可靠也最省钱的保养方式。',
        examplePinyin: 'Guīlǜ yùndòng pèihé jūnhéng yǐnshí, shì zuì kěkào yě zuì shěngqián de bǎoyǎng fāngshì.',
        exampleVi: 'Tập luyện đều đặn kết hợp ăn uống cân bằng là cách giữ gìn sức khỏe đáng tin cậy và tiết kiệm nhất.',
      },
      {
        hanzi: '目标',
        pinyin: 'mùbiāo',
        meaning: 'mục tiêu',
        pos: 'Danh từ',
        exampleZh: '把宏大的目标拆成每周的小任务，执行起来会轻松得多。',
        examplePinyin: 'Bǎ hóngdà de mùbiāo chāichéng měizhōu de xiǎo rènwu, zhíxíng qǐlái huì qīngsōng de duō.',
        exampleVi: 'Chia mục tiêu lớn thành các nhiệm vụ nhỏ mỗi tuần giúp việc thực hiện nhẹ nhàng hơn hẳn.',
      },
      {
        hanzi: '充实',
        pinyin: 'chōngshí',
        meaning: 'trọn vẹn, phong phú ý nghĩa',
        pos: 'Tính từ / Động từ',
        exampleZh: '完成晨跑后再吃一份健康早餐，这一天感觉格外充实。',
        examplePinyin: 'Wánchéng chénpǎo hòu zài chī yífèn jiànkāng zǎocān, zhè yì tiān gǎnjué géwài chōngshí.',
        exampleVi: 'Chạy bộ sáng xong rồi ăn bữa sáng lành mạnh, cả ngày hôm ấy thấy trọn vẹn hơn hẳn.',
      },
      {
        hanzi: '回报',
        pinyin: 'huíbào',
        meaning: 'sự đền đáp, thành quả xứng đáng',
        pos: 'Danh từ / Động từ',
        exampleZh: '所有流过的汗水和安静的努力，时间终究会给出最好的回报。',
        examplePinyin: 'Suǒyǒu liú guò de hànshuǐ hé ānjìng de nǔlì, shíjiān zhōngjiū huì gěichū zuì hǎo de huíbào.',
        exampleVi: 'Mọi giọt mồ hôi rơi xuống và nỗ lực thầm lặng, thời gian cuối cùng sẽ trao lại thành quả xứng đáng nhất.',
      },
    ],
    grammar: [
      {
        pattern: '哪怕……，也……',
        title: 'Nhượng bộ giả định nhấn mạnh quyết tâm',
        explanation:
          'Rất giống “即使……，也……”, nhưng “哪怕” mang sắc thái khẩu ngữ tự nhiên và giàu cảm xúc hơn khi biểu thị mức độ nhỏ nhất hoặc khó khăn nhất.',
        examples: [
          {
            zh: '哪怕外面下着小雨，他也会在室内完成半小时拉伸锻炼。',
            pinyin: 'Nǎpà wàimiàn xià zhe xiǎoyǔ, tā yě huì zài shìnèi wánchéng bàn xiǎoshí lāshēn duànliàn.',
            vi: 'Cho dù ngoài trời có mưa phùn, anh ấy vẫn tập giãn cơ nửa tiếng trong nhà.',
          },
          {
            zh: '哪怕每天只前进一小步，也比站在原地拖延强得多。',
            pinyin: 'Nǎpà měitiān zhǐ qiánjìn yì xiǎobù, yě bǐ zhàn zài yuándì tuōyán qiáng de duō.',
            vi: 'Dù mỗi ngày chỉ tiến thêm một bước nhỏ vẫn hơn đứng yên trì hoãn rất nhiều.',
          },
        ],
        commonMistake:
          'Sau “哪怕” nêu giả thiết; không dùng cho sự việc hiển nhiên đã kết thúc và chấp nhận như “既然”.',
      },
      {
        pattern: '越是……，越……',
        title: 'Nhấn mạnh tỷ lệ thuận ở mức độ sâu',
        explanation:
          'Thêm “是” sau “越” giúp nhấn mạnh trạng thái hoặc đặc điểm càng rõ rệt ở vế đầu thì hệ quả càng mạnh ở vế sau.',
        examples: [
          {
            zh: '越是自律的人，越懂得合理安排工作与休息，活得更自由。',
            pinyin: 'Yuè shì zìlǜ de rén, yuè dǒngde hélǐ ānpái gōngzuò yǔ xiūxi, huó de gèng zìyóu.',
            vi: 'Người càng kỷ luật tự giác lại càng biết sắp xếp công việc nghỉ ngơi hợp lý và sống tự do hơn.',
          },
          {
            zh: '越是接近体能极限，越要稳住呼吸、不要慌乱。',
            pinyin: 'Yuè shì jiējìn tǐnéng jíxiàn, yuè yào wěnzhù hūxī, búyào huāngluàn.',
            vi: 'Càng tiến sát giới hạn thể lực càng phải giữ vững nhịp thở, đừng hoảng loạn.',
          },
        ],
        commonMistake:
          'Không lặp “越……更……” lẫn nhau; giữ cặp đồng nhất “越是……，越……”.',
      },
      {
        pattern: '并非……，而是…… (Ôn tập nâng cao: 不是 A，而是 B)',
        title: 'Cấu trúc đối chiếu khẳng định giá trị thật',
        explanation:
          'Kết hợp ở bài cuối khóa để nâng cấp kỹ năng nghị luận: bác bỏ định nghĩa hời hợt (A) và mở ra góc nhìn trưởng thành sâu sắc (B).',
        examples: [
          {
            zh: '真正的自由不是随心所欲地熬夜拖延，而是拥有随时掌控生活的力量。',
            pinyin: 'Zhēnzhèng de zìyóu búshì suíxīn-suǒyù de áoyè tuōyán, érshì yōngyǒu suíshí zhǎngkòng shēnghuó de lìliàng.',
            vi: 'Tự do thực sự không phải thức khuya trì hoãn tùy hứng mà là có sức mạnh làm chủ cuộc sống bất cứ lúc nào.',
          },
          {
            zh: '跑步带给我最大的回报并非奖牌，而是越发强大的耐力与专注。',
            pinyin: 'Pǎobù dài gěi wǒ zuì dà de huíbào bìngfēi jiǎngpái, érshì yuèfā qiángdà de nàilì yǔ zhuānzhù.',
            vi: 'Thành quả lớn nhất chạy bộ mang lại cho mình không phải huy chương mà là sức bền và sự tập trung ngày càng mạnh.',
          },
        ],
        commonMistake:
          'Cả hai vế A và B nên cùng cấu trúc ngữ pháp (cùng là danh từ hoặc cùng là cụm động từ) để câu mượt mà.',
      },
    ],
    dialogue: [
      {
        scene: 'Tình huống 1 · Vừa hoàn thành buổi chạy sáng cuối tuần',
        speaker: '冯凯',
        zh: '你居然坚持早起跑步快一年了，是怎么彻底改掉熬夜拖延的？',
        pinyin: 'Nǐ jūrán jiānchí zǎoqǐ pǎobù kuài yì nián le, shì zěnme chèdǐ gǎidiào áoyè tuōyán de?',
        vi: 'Cậu vậy mà kiên trì dậy sớm chạy bộ gần một năm rồi, làm sao bỏ hẳn được thói thức khuya trì hoãn thế?',
      },
      {
        scene: 'Tình huống 1 · Vừa hoàn thành buổi chạy sáng cuối tuần',
        speaker: '韩笑',
        zh: '其实刚开始我也挺痛苦，后来把大目标拆小了：哪怕那天特别累，下楼走二十分钟也算完成。',
        pinyin: 'Qíshí gāng kāishǐ wǒ yě tǐng tòngkǔ, hòulái bǎ dà mùbiāo chāi xiǎo le: nǎpà nà tiān tèbié lèi, xiàlóu zǒu èrshí fēnzhōng yě suàn wánchéng.',
        vi: 'Thật ra mới đầu mình cũng nản lắm, sau chia nhỏ mục tiêu ra: dù hôm đó mệt rã rời, xuống sân đi bộ hai mươi phút cũng tính là hoàn thành.',
      },
      {
        scene: 'Tình huống 1 · Vừa hoàn thành buổi chạy sáng cuối tuần',
        speaker: '冯凯',
        zh: '这个方法好，没有心理负担就更容易养成规律作息。',
        pinyin: 'Zhège fāngfǎ hǎo, méiyǒu xīnlǐ fùdān jiù gèng róngyì yǎngchéng guīlǜ zuòxī.',
        vi: 'Cách này hay đấy, không bị áp lực tâm lý thì dễ tạo nhịp sinh hoạt đều đặn hơn.',
      },
      {
        scene: 'Tình huống 1 · Vừa hoàn thành buổi chạy sáng cuối tuần',
        speaker: '韩笑',
        zh: '没错。锻炼久了不仅耐力提升，工作时也明显比以前更充实、更有精力。',
        pinyin: 'Méicuò. Duànliàn jiǔ le bùjǐn nàilì tíshēng, gōngzuò shí yě míngxiǎn bǐ yǐqián gèng chōngshí, gèng yǒu jīnglì.',
        vi: 'Đúng vậy. Tập lâu không chỉ tăng sức bền mà lúc làm việc cũng thấy trọn vẹn và sung sức hơn trước rõ rệt.',
      },
      {
        scene: 'Tình huống 2 · Bàn về ý nghĩa của “tự do”',
        speaker: '冯凯',
        zh: '以前总觉得自律特别约束人，听你这么一说，倒像是另一种收获。',
        pinyin: 'Yǐqián zǒng juéde zìlǜ tèbié yuēshù rén, tīng nǐ zhème yì shuō, dào xiàngshì lìng yì zhǒng shōuhuò.',
        vi: 'Trước giờ mình cứ thấy kỷ luật tự giác gò bó lắm, nghe cậu nói lại thấy như một kiểu thu hoạch khác.',
      },
      {
        scene: 'Tình huống 2 · Bàn về ý nghĩa của “tự do”',
        speaker: '韩笑',
        zh: '真正的自由并非无休止地放纵，而是有能力做主自己的人生。越是自律的人，时间往往越宽裕，也越容易感受到努力带来的回报！',
        pinyin: 'Zhēnzhèng de zìyóu bìngfēi wúxiūzhǐ de fàngzòng, érshì yǒu nénglì zuòzhǔ zìjǐ de rénshēng. Yuè shì zìlǜ de rén, shíjiān wǎngwǎng yuè kuānyù, yě yuè róngyì gǎnshòu dào nǔlì dàilái de huíbào!',
        vi: 'Tự do thật sự không phải buông thả không giới hạn mà là đủ năng lực làm chủ cuộc đời mình. Người càng kỷ luật thì thời gian thường càng dư dả và dễ cảm nhận được thành quả từ sự nỗ lực!',
      },
    ],
    readingPassage: {
      title: '自律，是给自己最好的礼物',
      zh: '很多人把“自由”理解为想做什么就做什么，却往往在熬夜和拖延中越活越疲惫。其实，真正的自由并非毫无约束，而是有能力拒绝短期诱惑，把时间留给真正重要的事情。规律的作息与持续的锻炼，起初或许需要克服懒惰，但只要坚持下来，身体和心理都会给出真诚的回报。哪怕每天只进步一点点，不断挑战自己的耐力极限，我们也会在不知不觉中变得更沉稳、更充实。越是懂得自律的人，越能从容掌握生活的主动权。',
      pinyin:
        'Hěn duō rén bǎ “zìyóu” lǐjiě wéi xiǎng zuò shénme jiù zuò shénme, què wǎngwǎng zài áoyè hé tuōyán zhōng yuè huó yuè píbèi. Qíshí, zhēnzhèng de zìyóu bìngfēi háowú yuēshù, érshì yǒu nénglì jùjué duǎnqī yòuhuò, bǎ shíjiān liúgěi zhēnzhèng zhòngyào de shìqing. Guīlǜ de zuòxī yǔ chíxù de duànliàn, qǐchū huòxǔ xūyào kèfú lǎnduò, dàn zhǐyào jiānchí xiàlái, shēntǐ hé xīnlǐ dōu huì gěichū zhēnchéng de huíbào. Nǎpà měitiān zhǐ jìnbù yìdiǎndiǎn, búduàn tiǎozhàn zìjǐ de nàilì jíxiàn, wǒmen yě huì zài bùzhī-bùjué zhōng biàndé gèng chénwěn, gèng chōngshí. Yuè shì dǒngde zìlǜ de rén, yuè néng cóngróng zhǎngwò shēnghuó de zhǔdòngquán.',
      vi: 'Nhiều người hiểu “tự do” là muốn làm gì thì làm, nhưng lại thường càng sống càng mệt mỏi giữa những đêm thức khuya và sự trì hoãn. Thật ra, tự do đích thực không phải chẳng hề có ràng buộc, mà là đủ khả năng từ chối cám dỗ nhất thời để dành thời gian cho điều thực sự quan trọng. Nhịp sinh hoạt đều đặn và việc rèn luyện bền bỉ ban đầu có lẽ cần vượt qua sự lười biếng, nhưng chỉ cần kiên trì thì cả cơ thể lẫn tinh thần đều sẽ đáp lại chân thành. Cho dù mỗi ngày chỉ tiến thêm chút xíu, liên tục thử thách giới hạn sức bền của bản thân, ta cũng sẽ dần trở nên vững vàng và sống trọn vẹn hơn lúc nào không hay. Người càng biết kỷ luật tự giác lại càng ung dung làm chủ thế chủ động trong cuộc sống.',
    },
    wordComparisons: [
      {
        words: ['坚持', '维持'],
        pinyins: ['jiānchí', 'wéichí'],
        difference:
          '“坚持” là kiên trì theo đuổi mục tiêu, nguyên tắc hay thói quen bằng ý chí bền bỉ; “维持” là duy trì cho trạng thái, trật tự, mức sống hay mối quan hệ khỏi gián đoạn hoặc suy giảm.',
        examples: [
          {
            zh: '他坚持每周跑三次五公里，整整两年没间断。',
            pinyin: 'Tā jiānchí měizhōu pǎo sān cì wǔ gōnglǐ, zhěngzhěng liǎng nián méi jiànduàn.',
            vi: 'Anh ấy kiên trì chạy năm cây số ba lần mỗi tuần suốt hai năm liền không ngắt quãng.',
          },
          {
            zh: '良好的睡眠有助于维持白天的工作效率。',
            pinyin: 'Liánghǎo de shuìmián yǒuzhù yú wéichí báitiān de gōngzuò xiàolǜ.',
            vi: 'Giấc ngủ ngon giúp duy trì hiệu suất làm việc ban ngày.',
          },
        ],
      },
      {
        words: ['拖延', '推迟'],
        pinyins: ['tuōyán', 'tuīchí'],
        difference:
          '“拖延” thường chỉ thói quen lần lữa, chần chừ không chịu làm việc (mang sắc thái chê nhẹ); “推迟” là dời lịch hẹn, cuộc họp hoặc hạn chót sang thời điểm muộn hơn một cách khách quan.',
        examples: [
          {
            zh: '今天能完成的事，最好别拖延到明天。',
            pinyin: 'Jīntiān néng wánchéng de shì, zuìhǎo bié tuōyán dào míngtiān.',
            vi: 'Việc làm được hôm nay tốt nhất đừng lần lữa sang ngày mai.',
          },
          {
            zh: '因为大雨影响，运动会被推迟到下周六举行。',
            pinyin: 'Yīnwèi dàyǔ yǐngxiǎng, yùndònghuì bèi tuīchí dào xià zhōuliù jǔxíng.',
            vi: 'Do ảnh hưởng mưa lớn, hội thao được dời sang thứ Bảy tuần sau.',
          },
        ],
      },
    ],
    cultureNote: {
      title: 'Trào lưu chạy marathon và rèn luyện sức khỏe cộng đồng',
      titleZh: '全民健身与城市马拉松热潮',
      content:
        'Tại Trung Quốc, các giải marathon thành phố (như Bắc Kinh, Thượng Hải, Hạ Môn) và nhóm chạy bộ công viên buổi sáng hay buổi tối rất sôi nổi. Với người đi làm hiện đại, thể thao không chỉ để giữ dáng mà còn là cách rèn sự bền bỉ và cân bằng tinh thần.',
      tips: [
        'Cụm “打卡” (check-in hoàn thành nhiệm vụ hằng ngày) thường dùng trong các nhóm chạy bộ hoặc tự học để khích lệ nhau kiên trì.',
        'Đừng đặt mục tiêu quá sức ngay tuần đầu; nguyên tắc “微习惯” (thói quen siêu nhỏ) giúp đi đường dài dễ dàng hơn.',
        'Ngoài chạy bộ, nhiều người còn chọn thái cực quyền, bát đoạn cẩm (八段锦) hoặc cầu lông để tập nhẹ nhàng bền vững.',
      ],
    },
    quiz: [
      {
        question: 'Chọn từ chính xác điền vào: 因天气原因，原定周五的比赛___到下周一。',
        options: ['拖延', '推迟', '坚持', '回报'],
        answerIndex: 1,
        explanation: 'Dời lịch sự kiện do nguyên nhân khách quan dùng “推迟”.',
      },
      {
        question: 'Câu nào thể hiện đúng ý “哪怕……，也……”?',
        options: [
          '哪怕昨天已经下过雨，我也没出门。',
          '哪怕每天只跑十五分钟，也比完全不动强得多。',
          '既然哪怕很累，我就睡了。',
          '哪怕你不想去，因为我很忙。',
        ],
        answerIndex: 1,
        explanation: '“哪怕” nêu giả thiết nhỏ nhất/bất lợi để nhấn mạnh quyết tâm hay so sánh.',
      },
      {
        question: '“规律作息” nghĩa là gì?',
        options: [
          'Làm việc xuyên đêm không nghỉ.',
          'Giờ giấc ăn ngủ, nghỉ ngơi đều đặn hợp lý.',
          'Thay đổi chỗ ở mỗi tuần.',
          'Tập thể dục một lần thật nặng rồi nghỉ cả tháng.',
        ],
        answerIndex: 1,
        explanation: '“作息” là nghỉ ngơi và hoạt động; “规律作息” = sinh hoạt điều độ.',
      },
      {
        question: 'Theo Han Xiao trong hội thoại, bí quyết giúp dễ duy trì thói quen chạy bộ là gì?',
        options: [
          'Ngày đầu phải chạy ngay 20 km.',
          'Chia nhỏ mục tiêu để không bị áp lực tâm lý.',
          'Chỉ chạy khi trời hoàn toàn nắng đẹp.',
          'Bỏ ăn sáng để tiết kiệm thời gian.',
        ],
        answerIndex: 1,
        explanation: 'Han Xiao nói: “把大目标拆小了：哪怕那天特别累，下楼走二十分钟也算完成”.',
      },
      {
        question: 'Thông điệp chính của bài đọc “自律，是给自己最好的礼物” là:',
        options: [
          'Tự do nghĩa là sống tùy hứng không có bất kỳ kế hoạch nào.',
          'Người kỷ luật sẽ không bao giờ có thời gian nghỉ ngơi.',
          'Kỷ luật tự giác giúp ta làm chủ thời gian và đạt được sự tự do đích thực.',
          'Thức khuya và trì hoãn giúp làm việc hiệu quả hơn.',
        ],
        answerIndex: 2,
        explanation: 'Bài đọc kết luận: “越是懂得自律的人，越能从容掌握生活的主动权”.',
      },
    ],
  },
];
