import type { LessonChapterMeta, LessonReadingPassage, VocabCollocation } from '../../src/types';

/**
 * HSK 1 Chapter metadata (3 chapters covering hsk1-u1..hsk1-u15).
 */
export const HSK1_CHAPTERS: LessonChapterMeta[] = [
  {
    chapter: 1,
    title: 'Nhập môn Phát âm & Giao tiếp cơ bản',
    subtitle: 'Bài 1–5 · Chào hỏi, làm quen, giới thiệu tên tuổi & gia đình',
  },
  {
    chapter: 2,
    title: 'Sinh hoạt, Thời gian & Mua sắm',
    subtitle: 'Bài 6–10 · Kỹ năng, ngày tháng, gọi món, vị trí & xin phép',
  },
  {
    chapter: 3,
    title: 'Lịch trình, Thời tiết & Đi lại',
    subtitle: 'Bài 11–15 · Giờ giấc, thời tiết, gọi điện, mua sắm & phương tiện',
  },
];

/**
 * Short HSK 1 reading passages (70–110 Hanzi each) weaving unit core vocabulary.
 * Strictly Simplified Chinese + tone-marked Pinyin + natural Vietnamese.
 */
export const HSK1_READINGS: Record<string, LessonReadingPassage> = {
  'hsk1-u1': {
    title: 'Buổi đầu tiên đến trường',
    zh: '今天我去学校。在学校，我看见王老师。我说：“王老师，您好！”王老师说：“你好！”我也看见两个新同学，大卫和李月。我说：“你们好！”他们说：“你好！我们都是新学生。”我坐下的时候，拿了李月的书。我说：“对不起！”李月说：“没关系！”我们都是好朋友。',
    pinyin: 'Jīntiān wǒ qù xuéxiào. Zài xuéxiào, wǒ kànjiàn Wáng lǎoshī. Wǒ shuō: “Wáng lǎoshī, nín hǎo!” Wáng lǎoshī shuō: “Nǐ hǎo!” Wǒ yě kànjiàn liǎng ge xīn tóngxué, Dàwèi hé Lǐ Yuè. Wǒ shuō: “Nǐmen hǎo!” Tāmen shuō: “Nǐ hǎo! Wǒmen dōu shì xīn xuésheng.” Wǒ zuò xià de shíhou, ná le Lǐ Yuè de shū. Wǒ shuō: “Duìbuqǐ!” Lǐ Yuè shuō: “Méi guānxi!” Wǒmen dōu shì hǎo péngyou.',
    vi: 'Hôm nay tôi đi đến trường. Ở trường, tôi nhìn thấy thầy Vương. Tôi nói: “Em chào thầy Vương ạ!” Thầy Vương nói: “Chào em!” Tôi cũng nhìn thấy hai bạn học mới là David và Lý Nguyệt. Tôi nói: “Chào các bạn!” Hai bạn nói: “Chào bạn! Chúng mình đều là học sinh mới.” Lúc ngồi xuống, tôi cầm nhầm sách của Lý Nguyệt. Tôi nói: “Xin lỗi nhé!” Lý Nguyệt nói: “Không sao đâu!” Chúng tôi đều là bạn tốt của nhau.',
    questions: [
      {
        question: 'Khi gặp thầy Vương ở trường, nhân vật chính nói câu gì?',
        options: ['王老师，再见！', '王老师，您好！', '王老师，对不起！', '王老师，没关系！'],
        answerIndex: 1,
        explanation: 'Trong bài viết rõ nhân vật chào thầy kính trọng bằng câu “王老师，您好！”.',
      },
      {
        question: 'Vì sao nhân vật chính nói lời xin lỗi với Lý Nguyệt?',
        options: ['Vì đến trường muộn', 'Vì gọi sai tên bạn', 'Vì cầm nhầm sách của bạn', 'Vì quên mang sách'],
        answerIndex: 2,
        explanation: 'Trong bài có câu “拿了李月的书。我说：‘对不起！’” (đã cầm sách của Lý Nguyệt nên xin lỗi).',
      },
    ],
  },

  'hsk1-u2': {
    title: 'Cảm ơn và tạm biệt',
    zh: '下午我和朋友去商店买东西。我想买一本书和一个杯子。我没有钱，朋友给我五十块。我说：“谢谢你！”朋友说：“不客气！”我们买了书和杯子，也买了一点儿水果。朋友问我：“你回家吗？”我说：“不，我不回家，我去学校看书。”我说：“再见！”朋友说：“明天见！”',
    pinyin: 'Xiàwǔ wǒ hé péngyou qù shāngdiàn mǎi dōngxi. Wǒ xiǎng mǎi yì běn shū hé yí ge bēizi. Wǒ méiyǒu qián, péngyou gěi wǒ wǔshí kuài. Wǒ shuō: “Xièxie nǐ!” Péngyou shuō: “Bú kèqi!” Wǒmen mǎi le shū hé bēizi, yě mǎi le yìdiǎnr shuǐguǒ. Péngyou wèn wǒ: “Nǐ huí jiā ma?” Wǒ shuō: “Bù, wǒ bù huí jiā, wǒ qù xuéxiào kàn shū.” Wǒ shuō: “Zàijiàn!” Péngyou shuō: “Míngtiān jiàn!”',
    vi: 'Buổi chiều, tôi và bạn đi cửa hàng mua đồ. Tôi muốn mua một quyển sách và một cái cốc. Tôi không có tiền, bạn đưa cho tôi 50 tệ. Tôi nói: “Cảm ơn bạn!” Bạn nói: “Không có gì đâu!” Chúng tôi mua sách và cốc, cũng mua một ít trái cây. Bạn hỏi tôi: “Bạn về nhà không?” Tôi nói: “Không, tôi không về nhà, tôi đến trường đọc sách.” Tôi nói: “Tạm biệt!” Bạn nói: “Mai gặp lại nhé!”',
    questions: [
      {
        question: 'Bạn của nhân vật chính đã cho mượn bao nhiêu tiền?',
        options: ['15 tệ', '20 tệ', '50 tệ', '55 tệ'],
        answerIndex: 2,
        explanation: 'Trong bài có câu “朋友给我五十块” (bạn đưa cho tôi 50 tệ).',
      },
      {
        question: 'Sau khi mua đồ xong, nhân vật chính đi đâu?',
        options: ['Về nhà ngay', 'Đi bệnh viện', 'Đi cửa hàng khác', 'Đến trường đọc sách'],
        answerIndex: 3,
        explanation: 'Trong bài nói rõ “我不回家，我去学校看书。” (không về nhà, đến trường đọc sách).',
      },
    ],
  },

  'hsk1-u3': {
    title: 'Làm quen bạn mới trong lớp',
    zh: '你好！我叫小明。你是我的新同学吗？你叫什么名字？我叫大卫。我不是中国人，我是美国人。你呢？你是哪国人？我是越南人。她叫李月，她是中国人。她是学生吗？不，她不是学生，她是我们的老师。我们学校有越南学生、美国学生和中国学生，我们都是好朋友。',
    pinyin: 'Nǐ hǎo! Wǒ jiào Xiǎomíng. Nǐ shì wǒ de xīn tóngxué ma? Nǐ jiào shénme míngzi? Wǒ jiào Dàwèi. Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén. Nǐ ne? Nǐ shì nǎ guó rén? Wǒ shì Yuènán rén. Tā jiào Lǐ Yuè, tā shì Zhōngguó rén. Tā shì xuésheng ma? Bù, tā bú shì xuésheng, tā shì wǒmen de lǎoshī. Wǒmen xuéxiào yǒu Yuènán xuésheng, Měiguó xuésheng hé Zhōngguó xuésheng, wǒmen dōu shì hǎo péngyou.',
    vi: 'Chào bạn! Tôi tên là Tiểu Minh. Bạn là bạn học mới của tôi phải không? Bạn tên là gì? Tôi tên là David. Tôi không phải người Trung Quốc, tôi là người Mỹ. Còn bạn? Bạn là người nước nào? Tôi là người Việt Nam. Cô ấy tên là Lý Nguyệt, cô ấy là người Trung Quốc. Cô ấy là học sinh à? Không, cô ấy không phải học sinh, cô ấy là giáo viên của chúng tôi. Trường chúng tôi có học sinh Việt Nam, học sinh Mỹ và học sinh Trung Quốc, chúng tôi đều là bạn tốt.',
    questions: [
      {
        question: 'David là người nước nào?',
        options: ['Người Trung Quốc', 'Người Mỹ', 'Người Việt Nam', 'Người Nhật Bản'],
        answerIndex: 1,
        explanation: 'Trong bài David giới thiệu: “我不是中国人，我是美国人。”.',
      },
      {
        question: 'Lý Nguyệt là ai trong trường?',
        options: ['Học sinh mới', 'Bạn học của David', 'Giáo viên', 'Bác sĩ'],
        answerIndex: 2,
        explanation: 'Trong bài viết: “她不是学生，她是我们的老师。”.',
      },
    ],
  },

  'hsk1-u4': {
    title: 'Bức ảnh lớp học tiếng Trung',
    zh: '这是我的新照片。照片里的女生是谁？她是我的汉语老师，她叫王月，她是中国人。她后面的男生呢？他是谁？他叫大卫，是我的同学，也是我的好朋友。他是哪国人？他是美国人。我很喜欢我的老师和朋友。你的汉语老师是谁？他是哪国人呢？',
    pinyin: 'Zhè shì wǒ de xīn zhàopiàn. Zhàopiàn lǐ de nǚshēng shì shéi? Tā shì wǒ de Hànyǔ lǎoshī, tā jiào Wáng Yuè, tā shì Zhōngguó rén. Tā hòumiàn de nánshēng ne? Tā shì shéi? Tā jiào Dàwèi, shì wǒ de tóngxué, yě shì wǒ de hǎo péngyou. Tā shì nǎ guó rén? Tā shì Měiguó rén. Wǒ hěn xǐhuan wǒ de lǎoshī hé péngyou. Nǐ de Hànyǔ lǎoshī shì shéi? Tā shì nǎ guó rén ne?',
    vi: 'Đây là bức ảnh mới của tôi. Cô gái trong ảnh là ai? Cô ấy là cô giáo tiếng Trung của tôi, tên là Vương Nguyệt, người Trung Quốc. Còn cậu con trai phía sau cô ấy là ai? Cậu ấy tên là David, là bạn học và cũng là bạn thân của tôi. Cậu ấy là người nước nào? Cậu ấy là người Mỹ. Tôi rất thích thầy cô và bạn bè của mình. Giáo viên tiếng Trung của bạn là ai? Thầy/cô ấy là người nước nào vậy?',
    questions: [
      {
        question: 'Cô giáo Vương Nguyệt là người nước nào?',
        options: ['Việt Nam', 'Mỹ', 'Trung Quốc', 'Không nhắc đến'],
        answerIndex: 2,
        explanation: 'Trong bài có câu “她叫王月，她是中国人。”.',
      },
      {
        question: 'David có mối quan hệ thế nào với người kể chuyện?',
        options: ['Là giáo viên tiếng Trung', 'Là bạn học và bạn thân', 'Là em trai', 'Là bác sĩ'],
        answerIndex: 1,
        explanation: 'Trong bài giới thiệu “他叫大卫，是我的同学，也是我的好朋友。”.',
      },
    ],
  },

  'hsk1-u5': {
    title: 'Gia đình nhỏ của tôi',
    zh: '我家有四口人：爸爸、妈妈、姐姐和我。我姐姐今年二十八岁了，她有一个女儿。她女儿今年三岁了，很小，也很漂亮。我们都很爱她。李老师今年五十岁了，她女儿今年二十岁，在大学学习汉语。你家有几口人？你今年多大了？我今年十九岁了。',
    pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ. Wǒ jiějie jīnnián èrshíbā suì le, tā yǒu yí ge nǚ’ér. Tā nǚ’ér jīnnián sān suì le, hěn xiǎo, yě hěn piàoliang. Wǒmen dōu hěn ài tā. Lǐ lǎoshī jīnnián wǔshí suì le, tā nǚ’ér jīnnián èrshí suì, zài dàxué xuéxí Hànyǔ. Nǐ jiā yǒu jǐ kǒu rén? Nǐ jīnnián duō dà le? Wǒ jīnnián shíjiǔ suì le.',
    vi: 'Nhà tôi có 4 người: bố, mẹ, chị gái và tôi. Chị gái tôi năm nay 28 tuổi rồi, chị có một cô con gái. Con gái chị năm nay 3 tuổi, rất nhỏ và cũng rất xinh. Cả nhà tôi đều rất yêu bé. Cô Lý năm nay 50 tuổi rồi, con gái cô năm nay 20 tuổi, đang học tiếng Trung ở trường đại học. Nhà bạn có mấy người? Năm nay bạn bao nhiêu tuổi rồi? Năm nay tôi 19 tuổi rồi.',
    questions: [
      {
        question: 'Con gái của chị gái năm nay mấy tuổi?',
        options: ['3 tuổi', '19 tuổi', '20 tuổi', '28 tuổi'],
        answerIndex: 0,
        explanation: 'Trong bài viết “她女儿今年三岁了” (con gái chị năm nay 3 tuổi rồi).',
      },
      {
        question: 'Con gái cô Lý đang làm gì?',
        options: ['Làm bác sĩ ở bệnh viện', 'Học tiếng Trung ở đại học', 'Dạy tiếng Trung ở trường', 'Mua đồ ở cửa hàng'],
        answerIndex: 1,
        explanation: 'Trong bài viết “她女儿今年二十岁，在大学学习汉语。”.',
      },
    ],
  },

  'hsk1-u6': {
    title: 'Học viết chữ Hán và nấu món Trung Quốc',
    zh: '我会说汉语，也会写汉字。我妈妈不会说汉语，也不会写字，她会做中国菜。妈妈做的菜很好吃！今天中午，我的朋友大卫来我家吃饭。他很喜欢吃妈妈做的菜。吃饭后，我和大卫学习汉字。我问他：“这个字怎么读？”他读给我听。现在我也会读这个汉字了！',
    pinyin: 'Wǒ huì shuō Hànyǔ, yě huì xiě Hànzì. Wǒ māma bú huì shuō Hànyǔ, yě bú huì xiě zì, tā huì zuò Zhōngguó cài. Māma zuò de cài hěn hǎochī! Jīntiān zhōngwǔ, wǒ de péngyou Dàwèi lái wǒ jiā chī fàn. Tā hěn xǐhuan chī māma zuò de cài. Chī fàn hòu, wǒ hé Dàwèi xuéxí Hànzì. Wǒ wèn tā: “Zhège zì zěnme dú?” Tā dú gěi wǒ tīng. Xiànzài wǒ yě huì dú zhège Hànzì le!',
    vi: 'Tôi biết nói tiếng Trung và cũng biết viết chữ Hán. Mẹ tôi không biết nói tiếng Trung, cũng không biết viết chữ, nhưng mẹ biết nấu món ăn Trung Quốc. Món mẹ nấu rất ngon! Trưa nay, bạn tôi là David đến nhà tôi ăn cơm. Cậu ấy rất thích ăn món mẹ tôi nấu. Ăn cơm xong, tôi và David học chữ Hán. Tôi hỏi cậu ấy: “Chữ này đọc thế nào?” Cậu ấy đọc cho tôi nghe. Bây giờ tôi cũng biết đọc chữ Hán này rồi!',
    questions: [
      {
        question: 'Mẹ của nhân vật chính biết làm gì?',
        options: ['Nói tiếng Trung', 'Viết chữ Hán', 'Nấu món Trung Quốc', 'Đọc sách tiếng Trung'],
        answerIndex: 2,
        explanation: 'Trong bài viết “我妈妈不会说汉语，也不会写字，她会做中国菜。”.',
      },
      {
        question: 'Sau khi ăn cơm xong, hai bạn làm gì?',
        options: ['Đi xem phim', 'Học chữ Hán', 'Đi mua sắm', 'Xem tivi'],
        answerIndex: 1,
        explanation: 'Trong bài nêu rõ “吃饭后，我和大卫学习汉字。”.',
      },
    ],
  },

  'hsk1-u7': {
    title: 'Lịch trình tuần này',
    zh: '今天是九月三号，星期三。昨天星期二，我去学校看书了。在学校，一个新学生问我：“请问，今天几号？是星期三吗？”我说：“今天九月三号，星期三。”明天星期四，我和大卫都去学校。上午我们学习汉语，下午我们去学校看书。星期六我不去学校，我在家睡觉。',
    pinyin: 'Jīntiān shì jiǔ yuè sān hào, xīngqīsān. Zuótiān xīngqī’èr, wǒ qù xuéxiào kàn shū le. Zài xuéxiào, yí ge xīn xuésheng wèn wǒ: “Qǐngwèn, jīntiān jǐ hào? Shì xīngqīsān ma?” Wǒ shuō: “Jīntiān jiǔ yuè sān hào, xīngqīsān.” Míngtiān xīngqīsì, wǒ hé Dàwèi dōu qù xuéxiào. Shàngwǔ wǒmen xuéxí Hànyǔ, xiàwǔ wǒmen qù xuéxiào kàn shū. Xīngqīliù wǒ bú qù xuéxiào, wǒ zài jiā shuìjiào.',
    vi: 'Hôm nay là ngày 3 tháng 9, thứ Tư. Hôm qua thứ Ba, tôi đến trường đọc sách. Ở trường, một học sinh mới hỏi tôi: “Xin hỏi, hôm nay ngày mấy? Có phải thứ Tư không?” Tôi nói: “Hôm nay ngày 3 tháng 9, thứ Tư.” Ngày mai thứ Năm, tôi và David đều đi trường. Buổi sáng chúng tôi học tiếng Trung, buổi chiều chúng tôi đến trường đọc sách. Thứ Bảy tôi không đi trường, tôi ở nhà ngủ.',
    questions: [
      {
        question: 'Ngày mai là thứ mấy và ngày nào?',
        options: ['Thứ Ba, ngày 2 tháng 9', 'Thứ Tư, ngày 3 tháng 9', 'Thứ Năm, ngày 4 tháng 9', 'Thứ Bảy, ngày 6 tháng 9'],
        answerIndex: 2,
        explanation: 'Hôm nay thứ Tư ngày 3 tháng 9 nên ngày mai là thứ Năm ngày 4 tháng 9.',
      },
      {
        question: 'Thứ Bảy nhân vật chính làm gì?',
        options: ['Đi trường học tiếng Trung', 'Đi xem phim với bạn', 'Đi cửa hàng mua sách', 'Không đi trường, ở nhà ngủ'],
        answerIndex: 3,
        explanation: 'Trong bài viết “星期六我不去学校，我在家睡觉。”.',
      },
    ],
  },

  'hsk1-u8': {
    title: 'Buổi chiều đi mua cốc',
    zh: '今天下午，我想去商店买东西。中午我不想吃米饭，我想喝茶。下午三点，我和李月去商店。商店里有很多杯子。我看见一个大杯子，问王小姐：“请问，这个杯子多少钱？”王小姐说：“这个杯子二十块，那个小杯子十块。”我买了一个大杯子，李月买了两个小杯子。',
    pinyin: 'Jīntiān xiàwǔ, wǒ xiǎng qù shāngdiàn mǎi dōngxi. Zhōngwǔ wǒ bù xiǎng chī mǐfàn, wǒ xiǎng hē chá. Xiàwǔ sān diǎn, wǒ hé Lǐ Yuè qù shāngdiàn. Shāngdiàn lǐ yǒu hěn duō bēizi. Wǒ kànjiàn yí ge dà bēizi, wèn Wáng xiǎojiě: “Qǐngwèn, zhège bēizi duōshao qián?” Wáng xiǎojiě shuō: “Zhège bēizi èrshí kuài, nàge xiǎo bēizi shí kuài.” Wǒ mǎi le yí ge dà bēizi, Lǐ Yuè mǎi le liǎng ge xiǎo bēizi.',
    vi: 'Chiều nay tôi muốn đi cửa hàng mua đồ. Buổi trưa tôi không muốn ăn cơm trắng, tôi muốn uống trà. 3 giờ chiều, tôi và Lý Nguyệt đến cửa hàng. Trong cửa hàng có rất nhiều cốc. Tôi nhìn thấy một cái cốc to, hỏi cô Vương: “Xin hỏi, cái cốc này bao nhiêu tiền?” Cô Vương nói: “Cái cốc này 20 tệ, cái cốc nhỏ kia 10 tệ.” Tôi mua một cái cốc to, Lý Nguyệt mua hai cái cốc nhỏ.',
    questions: [
      {
        question: 'Lý Nguyệt đã mua gì và hết bao nhiêu tiền?',
        options: ['1 cốc to, 20 tệ', '2 cốc nhỏ, 20 tệ', '2 cốc to, 40 tệ', '1 cốc nhỏ, 10 tệ'],
        answerIndex: 1,
        explanation: 'Mỗi cốc nhỏ giá 10 tệ, Lý Nguyệt mua 2 cái nên hết 20 tệ.',
      },
      {
        question: 'Buổi trưa nhân vật chính muốn làm gì?',
        options: ['Ăn cơm trắng', 'Uống trà', 'Đi cửa hàng', 'Mua trái cây'],
        answerIndex: 1,
        explanation: 'Trong bài viết “中午我不想吃米饭，我想喝茶。”.',
      },
    ],
  },

  'hsk1-u9': {
    title: 'Mèo nhỏ, chó nhỏ và công việc của bố',
    zh: '今天上午，我和爸爸都在家。我的小猫在哪儿？它不在椅子下面，它在那儿看杯子呢。我的小狗呢？小狗在桌子下面睡觉。我爸爸是医生，他在北京医院工作。我问爸爸：“你朋友的儿子在哪儿工作？”爸爸说：“他也是医生，也在医院工作。下午我们一起去看他。”',
    pinyin: 'Jīntiān shàngwǔ, wǒ hé bàba dōu zài jiā. Wǒ de xiǎo māo zài nǎr? Tā bú zài yǐzi xiàmiàn, tā zài nàr kàn bēizi ne. Wǒ de xiǎo gǒu ne? Xiǎo gǒu zài zhuōzi xiàmiàn shuìjiào. Wǒ bàba shì yīshēng, tā zài Běijīng yīyuàn gōngzuò. Wǒ wèn bàba: “Nǐ péngyou de érzi zài nǎr gōngzuò?” Bàba shuō: “Tā yě shì yīshēng, yě zài yīyuàn gōngzuò. Xiàwǔ wǒmen yìqǐ qù kàn tā.”',
    vi: 'Sáng nay tôi và bố đều ở nhà. Con mèo nhỏ của tôi ở đâu? Nó không ở dưới ghế, nó đang ở đằng kia nhìn cái cốc. Còn con chó nhỏ đâu? Con chó nhỏ đang ngủ dưới gầm bàn. Bố tôi là bác sĩ, bố làm việc ở bệnh viện Bắc Kinh. Tôi hỏi bố: “Con trai của bạn bố làm việc ở đâu?” Bố nói: “Anh ấy cũng là bác sĩ, cũng làm việc ở bệnh viện. Chiều nay bố con mình cùng đi thăm anh ấy.”',
    questions: [
      {
        question: 'Con chó nhỏ đang ở đâu?',
        options: ['Dưới ghế', 'Ở bệnh viện', 'Dưới gầm bàn', 'Ở đằng kia nhìn cái cốc'],
        answerIndex: 2,
        explanation: 'Trong bài viết “小狗在桌子下面睡觉。” (con chó nhỏ đang ngủ phía dưới bàn).',
      },
      {
        question: 'Bố và con trai của bạn bố làm nghề gì?',
        options: ['Đều là giáo viên', 'Đều là bác sĩ', 'Một người là bác sĩ, một người là sinh viên', 'Đều làm ở cửa hàng'],
        answerIndex: 1,
        explanation: 'Trong bài nêu rõ bố là bác sĩ và con trai bạn bố “他也是医生，也在医院工作。”.',
      },
    ],
  },

  'hsk1-u10': {
    title: 'Trên bàn học có gì?',
    zh: '我前面有一张大桌子，桌子上面有一个电脑和两本书。桌子里面没有钱，也没有水杯。桌子后面有一张椅子。下午，朋友大卫来我这儿看书。他问我：“这儿有人吗？我能坐这儿吗？”我说：“没有人，请坐！”我和大卫一起坐在这儿，看电脑里的电影，也看这本汉语书。',
    pinyin: 'Wǒ qiánmiàn yǒu yì zhāng dà zhuōzi, zhuōzi shàngmiàn yǒu yí ge diànnǎo hé liǎng běn shū. Zhuōzi lǐmiàn méiyǒu qián, yě méiyǒu shuǐbēi. Zhuōzi hòumiàn yǒu yì zhāng yǐzi. Xiàwǔ, péngyou Dàwèi lái wǒ zhèr kàn shū. Tā wèn wǒ: “Zhèr yǒu rén ma? Wǒ néng zuò zhèr ma?” Wǒ shuō: “Méiyǒu rén, qǐng zuò!” Wǒ hé Dàwèi yìqǐ zuò zài zhèr, kàn diànnǎo lǐ de diànyǐng, yě kàn zhè běn Hànyǔ shū.',
    vi: 'Phía trước tôi có một cái bàn lớn, trên bàn có một máy tính và hai quyển sách. Trong bàn không có tiền, cũng không có cốc nước. Phía sau bàn có một cái ghế. Buổi chiều, bạn David đến chỗ tôi đọc sách. Cậu ấy hỏi tôi: “Ở đây có ai không? Tôi có thể ngồi đây không?” Tôi nói: “Không có ai đâu, mời ngồi!” Tôi và David cùng ngồi ở đây xem phim trên máy tính và đọc quyển sách tiếng Trung này.',
    questions: [
      {
        question: 'Trên bàn có những đồ vật nào?',
        options: ['Tiền và cốc nước', 'Một máy tính và hai quyển sách', 'Một cái ghế và một quyển sách', 'Hai máy tính và tiền'],
        answerIndex: 1,
        explanation: 'Trong bài viết “桌子上面有一个电脑和两本书。”.',
      },
      {
        question: 'David nói gì khi muốn ngồi xuống?',
        options: ['这儿有什么？', '我能坐这儿吗？', '桌子里有钱吗？', '你有电脑吗？'],
        answerIndex: 1,
        explanation: 'David xin phép lịch sự: “这儿有人吗？我能坐这儿吗？”.',
      },
    ],
  },

  'hsk1-u11': {
    title: 'Một ngày ở Bắc Kinh',
    zh: '我现在在北京住。今天星期五，现在是上午十一点二十分。我和朋友中午十二点在饭店吃饭。吃饭以后，我们下午两点去看电影。妈妈问我：“你什么时候回？”我说：“下午五点回。”下个星期三前，我都要在北京学习和工作。我很喜欢住在北京。',
    pinyin: 'Wǒ xiànzài zài Běijīng zhù. Jīntiān xīngqīwǔ, xiànzài shì shàngwǔ shíyī diǎn èrshí fēn. Wǒ hé péngyou zhōngwǔ shí’èr diǎn zài fàndiàn chī fàn. Chī fàn yǐhòu, wǒmen xiàwǔ liǎng diǎn qù kàn diànyǐng. Māma wèn wǒ: “Nǐ shénme shíhou huí?” Wǒ shuō: “Xiàwǔ wǔ diǎn huí.” Xià ge xīngqīsān qián, wǒ dōu yào zài Běijīng xuéxí hé gōngzuò. Wǒ hěn xǐhuan zhù zài Běijīng.',
    vi: 'Hiện tại tôi đang sống ở Bắc Kinh. Hôm nay là thứ Sáu, bây giờ là 11 giờ 20 phút sáng. Trưa nay 12 giờ tôi và bạn ăn cơm ở nhà hàng. Ăn cơm xong, 2 giờ chiều chúng tôi đi xem phim. Mẹ hỏi tôi: “Khi nào con về?” Tôi nói: “5 giờ chiều con về.” Trước thứ Tư tuần sau, tôi đều phải học tập và làm việc ở Bắc Kinh. Tôi rất thích sống ở Bắc Kinh.',
    questions: [
      {
        question: 'Mấy giờ hai bạn đi xem phim?',
        options: ['11 giờ 20 sáng', '12 giờ trưa', '2 giờ chiều', '5 giờ chiều'],
        answerIndex: 2,
        explanation: 'Trong bài viết “下午两点去看电影” (2 giờ chiều đi xem phim).',
      },
      {
        question: 'Trước khi nào nhân vật chính vẫn học và làm việc ở Bắc Kinh?',
        options: ['Trước thứ Sáu này', 'Trước thứ Tư tuần sau', 'Trước Chủ nhật', 'Trước tháng sau'],
        answerIndex: 1,
        explanation: 'Trong bài có câu “下个星期三前，我都要在北京学习和工作。”.',
      },
    ],
  },

  'hsk1-u12': {
    title: 'Thời tiết và sức khỏe',
    zh: '昨天北京的天气太热了，今天不热也不冷，但是下雨了。我问李小姐：“明天天气怎么样？”她说：“明天不会下雨，天气会很好。”我今天身体不太好，想在家多喝水。李小姐来我家看我，她买了一些水果。她知道我爱吃苹果，我们一起吃水果，我很高兴！',
    pinyin: 'Zuótiān Běijīng de tiānqì tài rè le, jīntiān bú rè yě bù lěng, dànshì xià yǔ le. Wǒ wèn Lǐ xiǎojiě: “Míngtiān tiānqì zěnmeyàng?” Tā shuō: “Míngtiān bú huì xià yǔ, tiānqì huì hěn hǎo.” Wǒ jīntiān shēntǐ bú tài hǎo, xiǎng zài jiā duō hē shuǐ. Lǐ xiǎojiě lái wǒ jiā kàn wǒ, tā mǎi le yìxiē shuǐguǒ. Tā zhīdào wǒ ài chī píngguǒ, wǒmen yìqǐ chī shuǐguǒ, wǒ hěn gāoxìng!',
    vi: 'Thời tiết Bắc Kinh hôm qua nóng quá, hôm nay không nóng cũng không lạnh nhưng trời mưa. Tôi hỏi cô Lý: “Ngày mai thời tiết thế nào?” Cô ấy nói: “Ngày mai sẽ không mưa, thời tiết sẽ rất đẹp.” Hôm nay sức khỏe tôi không được tốt lắm, muốn ở nhà uống nhiều nước. Cô Lý đến nhà thăm tôi, cô ấy mua một ít trái cây. Cô biết tôi thích ăn táo, hai chúng tôi cùng ăn trái cây, tôi rất vui!',
    questions: [
      {
        question: 'Thời tiết Bắc Kinh hôm nay thế nào?',
        options: ['Quá nóng', 'Rất lạnh', 'Không nóng cũng không lạnh nhưng trời mưa', 'Trời đẹp không mưa'],
        answerIndex: 2,
        explanation: 'Trong bài viết “今天不热也不冷，但是下雨了。”.',
      },
      {
        question: 'Cô Lý mang gì đến khi thăm nhân vật chính?',
        options: ['Trà nóng', 'Một ít trái cây', 'Sách tiếng Trung', 'Một cái cốc'],
        answerIndex: 1,
        explanation: 'Trong bài viết “她买了一些水果。”.',
      },
    ],
  },

  'hsk1-u13': {
    title: 'Cuộc gọi điện thoại buổi sáng',
    zh: '喂，你好！我是李月。今天上午你在做什么呢？我给大卫打电话，他说他在学习汉语呢。你也在学习吗？我上午睡觉了，现在我在看电视呢。我很喜欢看中国电影，大卫也喜欢。下午我们一起去学校看书吧！好吧，下午三点我们学校见，晚上你再给我打电话吧！',
    pinyin: 'Wèi, nǐ hǎo! Wǒ shì Lǐ Yuè. Jīntiān shàngwǔ nǐ zài zuò shénme ne? Wǒ gěi Dàwèi dǎ diànhuà, tā shuō tā zài xuéxí Hànyǔ ne. Nǐ yě zài xuéxí ma? Wǒ shàngwǔ shuìjiào le, xiànzài wǒ zài kàn diànshì ne. Wǒ hěn xǐhuan kàn Zhōngguó diànyǐng, Dàwèi yě xǐhuan. Xiàwǔ wǒmen yìqǐ qù xuéxiào kàn shū ba! Hǎo ba, xiàwǔ sān diǎn wǒmen xuéxiào jiàn, wǎnshang nǐ zài gěi wǒ dǎ diànhuà ba!',
    vi: 'A-lô, chào bạn! Tôi là Lý Nguyệt đây. Sáng nay bạn đang làm gì vậy? Tôi gọi điện cho David, cậu ấy bảo đang học tiếng Trung. Bạn cũng đang học à? Sáng nay tôi ngủ rồi, bây giờ tôi đang xem tivi. Tôi rất thích xem phim Trung Quốc, David cũng thích. Chiều nay chúng mình cùng đi trường đọc sách nhé! Được đấy, 3 giờ chiều gặp nhau ở trường, buổi tối bạn lại gọi điện cho mình nhé!',
    questions: [
      {
        question: 'Lúc Lý Nguyệt gọi điện, David đang làm gì?',
        options: ['Đang ngủ', 'Đang xem tivi', 'Đang học tiếng Trung', 'Đang ăn cơm'],
        answerIndex: 2,
        explanation: 'Trong bài viết “我给大卫打电话，他说他在学习汉语呢。”.',
      },
      {
        question: 'Mấy giờ hai người hẹn gặp nhau ở trường?',
        options: ['12 giờ trưa', '2 giờ chiều', '3 giờ chiều', '5 giờ chiều'],
        answerIndex: 2,
        explanation: 'Trong bài viết “下午三点我们学校见”.',
      },
    ],
  },

  'hsk1-u14': {
    title: 'Buổi mua sắm cùng anh Vương',
    zh: '今天下午，我和王先生去商店买东西。我买了一点儿苹果，王先生买了不少衣服。这些衣服都很漂亮啊！我问王先生：“你买了不少，还少什么？”他说：“不少了，这些都是给妈妈的。”我们在商店看见了李小姐。王先生开车出去，二十分钟后就回来了。',
    pinyin: 'Jīntiān xiàwǔ, wǒ hé Wáng xiānsheng qù shāngdiàn mǎi dōngxi. Wǒ mǎi le yìdiǎnr píngguǒ, Wáng xiānsheng mǎi le bùshǎo yīfu. Zhèxiē yīfu dōu hěn piàoliang a! Wǒ wèn Wáng xiānsheng: “Nǐ mǎi le bùshǎo, hái shǎo shénme?” Tā shuō: “Bù shǎo le, zhèxiē dōu shì gěi māma de.” Wǒmen zài shāngdiàn kànjiàn le Lǐ xiǎojiě. Wáng xiānsheng kāichē chūqù, èrshí fēnzhōng hòu jiù huílai le.',
    vi: 'Chiều nay tôi và anh Vương đi cửa hàng mua đồ. Tôi mua một ít táo, anh Vương mua không ít quần áo. Những bộ quần áo này đều rất đẹp à! Tôi hỏi anh Vương: “Anh mua nhiều thế rồi, còn thiếu gì nữa không?” Anh ấy nói: “Không thiếu nữa đâu, chỗ này đều là mua cho mẹ.” Chúng tôi nhìn thấy cô Lý ở cửa hàng. Anh Vương lái xe ra ngoài, 20 phút sau đã quay về rồi.',
    questions: [
      {
        question: 'Anh Vương mua nhiều quần áo cho ai?',
        options: ['Cho cô Lý', 'Cho mẹ', 'Cho bạn học', 'Cho con gái'],
        answerIndex: 1,
        explanation: 'Trong bài anh Vương trả lời: “这些都是给妈妈的。” (đều là mua cho mẹ).',
      },
      {
        question: 'Bao lâu sau thì anh Vương lái xe quay về?',
        options: ['10 phút sau', '20 phút sau', '30 phút sau', '40 phút sau'],
        answerIndex: 1,
        explanation: 'Trong bài viết “二十分钟后就回来了。” (20 phút sau đã quay về).',
      },
    ],
  },

  'hsk1-u15': {
    title: 'Quen nhau ở trường đại học Bắc Kinh',
    zh: '我叫李月。我是二零二三年来北京上大学的。我是坐飞机来北京的。在大学里，我认识了大卫和王方。今天下午，我们坐出租车去饭店吃饭。在饭店里，我们一起吃中国菜，也听大卫说汉语。他说得很好！今天大家都很高兴，我也很高兴认识他们！',
    pinyin: 'Wǒ jiào Lǐ Yuè. Wǒ shì èr líng èr sān nián lái Běijīng shàng dàxué de. Wǒ shì zuò fēijī lái Běijīng de. Zài dàxué lǐ, wǒ rènshi le Dàwèi hé Wáng Fāng. Jīntiān xiàwǔ, wǒmen zuò chūzūchē qù fàndiàn chī fàn. Zài fàndiàn lǐ, wǒmen yìqǐ chī Zhōngguó cài, yě tīng Dàwèi shuō Hànyǔ. Tā shuō de hěn hǎo! Jīntiān dàjiā dōu hěn gāoxìng, wǒ yě hěn gāoxìng rènshi tāmen!',
    vi: 'Tôi tên là Lý Nguyệt. Tôi đến Bắc Kinh học đại học vào năm 2023. Tôi đi máy bay đến Bắc Kinh. Ở trường đại học, tôi quen biết David và Vương Phương. Chiều nay chúng tôi đi taxi đến nhà hàng ăn cơm. Ở nhà hàng, chúng tôi cùng ăn món Trung Quốc, cũng nghe David nói tiếng Trung. Cậu ấy nói rất hay! Hôm nay ai cũng rất vui, tôi cũng rất vui vì quen biết họ!',
    questions: [
      {
        question: 'Lý Nguyệt đến Bắc Kinh bằng phương tiện gì?',
        options: ['Đi xe taxi', 'Đi máy bay', 'Đi tàu hỏa', 'Tự lái xe'],
        answerIndex: 1,
        explanation: 'Trong bài viết “我是坐飞机来北京的。” (đi máy bay đến Bắc Kinh).',
      },
      {
        question: 'Chiều nay họ đi nhà hàng bằng cách nào?',
        options: ['Đi bộ', 'Đi xe buýt', 'Đi taxi', 'Đi máy bay'],
        answerIndex: 2,
        explanation: 'Trong bài viết “我们坐出租车去饭店吃饭。” (đi taxi đến nhà hàng ăn cơm).',
      },
    ],
  },
};

/**
 * Enrichment data (2 collocations + 1 HSK 1 example sentence) for all 166 unique core words
 * across hsk1-u1..hsk1-u15. Strictly Simplified Chinese + Pinyin + Vietnamese.
 */
export const HSK1_CORE_ENRICHMENT: Record<
  string,
  { collocations: VocabCollocation[]; exampleZh: string; examplePinyin: string; exampleVi: string }
> = {
  // === Bài 1 (6) ===
  '你': {
    collocations: [
      { zh: '你好', pinyin: 'nǐ hǎo', vi: 'chào bạn' },
      { zh: '你的书', pinyin: 'nǐ de shū', vi: 'sách của bạn' },
    ],
    exampleZh: '你叫什么名字？',
    examplePinyin: 'Nǐ jiào shénme míngzi?',
    exampleVi: 'Bạn tên là gì?',
  },
  '好': {
    collocations: [
      { zh: '好朋友', pinyin: 'hǎo péngyou', vi: 'bạn tốt' },
      { zh: '很好', pinyin: 'hěn hǎo', vi: 'rất tốt, rất khỏe' },
    ],
    exampleZh: '今天天气很好。',
    examplePinyin: 'Jīntiān tiānqì hěn hǎo.',
    exampleVi: 'Thời tiết hôm nay rất đẹp.',
  },
  '您': {
    collocations: [
      { zh: '您好', pinyin: 'nín hǎo', vi: 'chào ngài / ông / bà / thầy cô' },
      { zh: '谢谢您', pinyin: 'xièxie nín', vi: 'cảm ơn ông/bà ạ' },
    ],
    exampleZh: '王老师，您好！',
    examplePinyin: 'Wáng lǎoshī, nín hǎo!',
    exampleVi: 'Em chào thầy Vương ạ!',
  },
  '你们': {
    collocations: [
      { zh: '你们好', pinyin: 'nǐmen hǎo', vi: 'chào các bạn' },
      { zh: '你们学校', pinyin: 'nǐmen xuéxiào', vi: 'trường của các bạn' },
    ],
    exampleZh: '你们都是学生吗？',
    examplePinyin: 'Nǐmen dōu shì xuésheng ma?',
    exampleVi: 'Các bạn đều là học sinh à?',
  },
  '对不起': {
    collocations: [
      { zh: '真对不起', pinyin: 'zhēn duìbuqǐ', vi: 'thật sự xin lỗi' },
      { zh: '说对不起', pinyin: 'shuō duìbuqǐ', vi: 'nói lời xin lỗi' },
    ],
    exampleZh: '对不起，我来晚了。',
    examplePinyin: 'Duìbuqǐ, wǒ lái wǎn le.',
    exampleVi: 'Xin lỗi, tôi đến muộn rồi.',
  },
  '没关系': {
    collocations: [
      { zh: '真没关系', pinyin: 'zhēn méi guānxi', vi: 'thật sự không sao đâu' },
      { zh: '没关系，请坐', pinyin: 'méi guānxi, qǐng zuò', vi: 'không sao, mời ngồi' },
    ],
    exampleZh: '没关系，我也很高兴。',
    examplePinyin: 'Méi guānxi, wǒ yě hěn gāoxìng.',
    exampleVi: 'Không sao đâu, tôi cũng rất vui.',
  },

  // === Bài 2 (4) ===
  '谢谢': {
    collocations: [
      { zh: '谢谢你', pinyin: 'xièxie nǐ', vi: 'cảm ơn bạn' },
      { zh: '谢谢大家', pinyin: 'xièxie dàjiā', vi: 'cảm ơn mọi người' },
    ],
    exampleZh: '谢谢你的水果！',
    examplePinyin: 'Xièxie nǐ de shuǐguǒ!',
    exampleVi: 'Cảm ơn trái cây của bạn nhé!',
  },
  '不': {
    collocations: [
      { zh: '不是', pinyin: 'bú shì', vi: 'không phải' },
      { zh: '不去', pinyin: 'bú qù', vi: 'không đi' },
    ],
    exampleZh: '我不是美国人。',
    examplePinyin: 'Wǒ bú shì Měiguó rén.',
    exampleVi: 'Tôi không phải người Mỹ.',
  },
  '不客气': {
    collocations: [
      { zh: '别不客气', pinyin: 'bié bú kèqi', vi: 'đừng khách sáo' },
      { zh: '不用谢，不客气', pinyin: 'bú yòng xiè, bú kèqi', vi: 'không có gì, đừng khách sáo' },
    ],
    exampleZh: '不客气，我们是好朋友。',
    examplePinyin: 'Bú kèqi, wǒmen shì hǎo péngyou.',
    exampleVi: 'Không có gì đâu, chúng ta là bạn tốt mà.',
  },
  '再见': {
    collocations: [
      { zh: '老师再见', pinyin: 'lǎoshī zàijiàn', vi: 'tạm biệt thầy/cô' },
      { zh: '说再见', pinyin: 'shuō zàijiàn', vi: 'nói lời tạm biệt' },
    ],
    exampleZh: '明天见，再见！',
    examplePinyin: 'Míngtiān jiàn, zàijiàn!',
    exampleVi: 'Mai gặp nhé, tạm biệt!',
  },

  // === Bài 3 (12) ===
  '叫': {
    collocations: [
      { zh: '叫什么', pinyin: 'jiào shénme', vi: 'tên là gì' },
      { zh: '叫李月', pinyin: 'jiào Lǐ Yuè', vi: 'tên là Lý Nguyệt' },
    ],
    exampleZh: '我的老师叫王月。',
    examplePinyin: 'Wǒ de lǎoshī jiào Wáng Yuè.',
    exampleVi: 'Cô giáo của tôi tên là Vương Nguyệt.',
  },
  '什么': {
    collocations: [
      { zh: '什么名字', pinyin: 'shénme míngzi', vi: 'tên gì' },
      { zh: '什么书', pinyin: 'shénme shū', vi: 'sách gì' },
    ],
    exampleZh: '你想吃什么菜？',
    examplePinyin: 'Nǐ xiǎng chī shénme cài?',
    exampleVi: 'Bạn muốn ăn món gì?',
  },
  '名字': {
    collocations: [
      { zh: '我的名字', pinyin: 'wǒ de míngzi', vi: 'tên của tôi' },
      { zh: '写名字', pinyin: 'xiě míngzi', vi: 'viết tên' },
    ],
    exampleZh: '你的名字真好听。',
    examplePinyin: 'Nǐ de míngzi zhēn hǎotīng.',
    exampleVi: 'Tên của bạn nghe hay thật.',
  },
  '我': {
    collocations: [
      { zh: '我家', pinyin: 'wǒ jiā', vi: 'nhà tôi' },
      { zh: '我的朋友', pinyin: 'wǒ de péngyou', vi: 'bạn của tôi' },
    ],
    exampleZh: '我是越南学生。',
    examplePinyin: 'Wǒ shì Yuènán xuésheng.',
    exampleVi: 'Tôi là học sinh Việt Nam.',
  },
  '是': {
    collocations: [
      { zh: '是老师', pinyin: 'shì lǎoshī', vi: 'là giáo viên' },
      { zh: '是的', pinyin: 'shì de', vi: 'đúng vậy' },
    ],
    exampleZh: '他是我的同学。',
    examplePinyin: 'Tā shì wǒ de tóngxué.',
    exampleVi: 'Anh ấy là bạn học của tôi.',
  },
  '老师': {
    collocations: [
      { zh: '汉语老师', pinyin: 'Hànyǔ lǎoshī', vi: 'giáo viên tiếng Trung' },
      { zh: '好老师', pinyin: 'hǎo lǎoshī', vi: 'giáo viên giỏi' },
    ],
    exampleZh: '李老师在学校工作。',
    examplePinyin: 'Lǐ lǎoshī zài xuéxiào gōngzuò.',
    exampleVi: 'Cô Lý làm việc ở trường học.',
  },
  '吗': {
    collocations: [
      { zh: '好吗', pinyin: 'hǎo ma', vi: 'được không' },
      { zh: '是吗', pinyin: 'shì ma', vi: 'thế à, thật không' },
    ],
    exampleZh: '明天你去学校吗？',
    examplePinyin: 'Míngtiān nǐ qù xuéxiào ma?',
    exampleVi: 'Ngày mai bạn có đi học không?',
  },
  '学生': {
    collocations: [
      { zh: '新学生', pinyin: 'xīn xuésheng', vi: 'học sinh mới' },
      { zh: '中国学生', pinyin: 'Zhōngguó xuésheng', vi: 'học sinh Trung Quốc' },
    ],
    exampleZh: '这个学校有很多学生。',
    examplePinyin: 'Zhège xuéxiào yǒu hěn duō xuésheng.',
    exampleVi: 'Trường này có rất nhiều học sinh.',
  },
  '人': {
    collocations: [
      { zh: '三口人', pinyin: 'sān kǒu rén', vi: 'ba người (trong nhà)' },
      { zh: '好人', pinyin: 'hǎo rén', vi: 'người tốt' },
    ],
    exampleZh: '前面那个人是谁？',
    examplePinyin: 'Qiánmiàn nàge rén shì shéi?',
    exampleVi: 'Người ở phía trước kia là ai?',
  },
  '中国': {
    collocations: [
      { zh: '中国菜', pinyin: 'Zhōngguó cài', vi: 'món ăn Trung Quốc' },
      { zh: '中国人', pinyin: 'Zhōngguó rén', vi: 'người Trung Quốc' },
    ],
    exampleZh: '我很喜欢中国菜。',
    examplePinyin: 'Wǒ hěn xǐhuan Zhōngguó cài.',
    exampleVi: 'Tôi rất thích món ăn Trung Quốc.',
  },
  '美国': {
    collocations: [
      { zh: '美国人', pinyin: 'Měiguó rén', vi: 'người Mỹ' },
      { zh: '美国朋友', pinyin: 'Měiguó péngyou', vi: 'người bạn Mỹ' },
    ],
    exampleZh: '大卫是美国人。',
    examplePinyin: 'Dàwèi shì Měiguó rén.',
    exampleVi: 'David là người Mỹ.',
  },
  '越南': {
    collocations: [
      { zh: '越南人', pinyin: 'Yuènán rén', vi: 'người Việt Nam' },
      { zh: '越南菜', pinyin: 'Yuènán cài', vi: 'món ăn Việt Nam' },
    ],
    exampleZh: '我是越南人，我爱越南菜。',
    examplePinyin: 'Wǒ shì Yuènán rén, wǒ ài Yuènán cài.',
    exampleVi: 'Tôi là người Việt Nam, tôi thích món ăn Việt Nam.',
  },

  // === Bài 4 (10) ===
  '她': {
    collocations: [
      { zh: '她的家', pinyin: 'tā de jiā', vi: 'nhà của cô ấy' },
      { zh: '她妈妈', pinyin: 'tā māma', vi: 'mẹ của cô ấy' },
    ],
    exampleZh: '她是我的汉语老师。',
    examplePinyin: 'Tā shì wǒ de Hànyǔ lǎoshī.',
    exampleVi: 'Cô ấy là cô giáo tiếng Trung của tôi.',
  },
  '谁': {
    collocations: [
      { zh: '是谁', pinyin: 'shì shéi', vi: 'là ai' },
      { zh: '谁的书', pinyin: 'shéi de shū', vi: 'sách của ai' },
    ],
    exampleZh: '桌子上的书是谁的？',
    examplePinyin: 'Zhuōzi shàng de shū shì shéi de?',
    exampleVi: 'Quyển sách trên bàn là của ai?',
  },
  '的': {
    collocations: [
      { zh: '我的电脑', pinyin: 'wǒ de diànnǎo', vi: 'máy tính của tôi' },
      { zh: '漂亮的衣服', pinyin: 'piàoliang de yīfu', vi: 'quần áo đẹp' },
    ],
    exampleZh: '这是李老师的杯子。',
    examplePinyin: 'Zhè shì Lǐ lǎoshī de bēizi.',
    exampleVi: 'Đây là cái cốc của cô Lý.',
  },
  '汉语': {
    collocations: [
      { zh: '说汉语', pinyin: 'shuō Hànyǔ', vi: 'nói tiếng Trung' },
      { zh: '学汉语', pinyin: 'xué Hànyǔ', vi: 'học tiếng Trung' },
    ],
    exampleZh: '他会说一点儿汉语。',
    examplePinyin: 'Tā huì shuō yìdiǎnr Hànyǔ.',
    exampleVi: 'Anh ấy biết nói một ít tiếng Trung.',
  },
  '哪': {
    collocations: [
      { zh: '哪国人', pinyin: 'nǎ guó rén', vi: 'người nước nào' },
      { zh: '哪本书', pinyin: 'nǎ běn shū', vi: 'quyển sách nào' },
    ],
    exampleZh: '你想买哪个杯子？',
    examplePinyin: 'Nǐ xiǎng mǎi nǎge bēizi?',
    exampleVi: 'Bạn muốn mua cái cốc nào?',
  },
  '国': {
    collocations: [
      { zh: '哪国', pinyin: 'nǎ guó', vi: 'nước nào' },
      { zh: '回国', pinyin: 'huí guó', vi: 'về nước' },
    ],
    exampleZh: '你是哪国人？',
    examplePinyin: 'Nǐ shì nǎ guó rén?',
    exampleVi: 'Bạn là người nước nào?',
  },
  '呢': {
    collocations: [
      { zh: '你呢', pinyin: 'nǐ ne', vi: 'còn bạn thì sao' },
      { zh: '在看书呢', pinyin: 'zài kàn shū ne', vi: 'đang đọc sách đấy' },
    ],
    exampleZh: '我喝茶，你呢？',
    examplePinyin: 'Wǒ hē chá, nǐ ne?',
    exampleVi: 'Tôi uống trà, còn bạn?',
  },
  '他': {
    collocations: [
      { zh: '他的同学', pinyin: 'tā de tóngxué', vi: 'bạn học của anh ấy' },
      { zh: '他儿子', pinyin: 'tā érzi', vi: 'con trai của anh ấy' },
    ],
    exampleZh: '他在医院工作。',
    examplePinyin: 'Tā zài yīyuàn gōngzuò.',
    exampleVi: 'Anh ấy làm việc ở bệnh viện.',
  },
  '同学': {
    collocations: [
      { zh: '新同学', pinyin: 'xīn tóngxué', vi: 'bạn học mới' },
      { zh: '老同学', pinyin: 'lǎo tóngxué', vi: 'bạn học cũ' },
    ],
    exampleZh: '她是我的大学同学。',
    examplePinyin: 'Tā shì wǒ de dàxué tóngxué.',
    exampleVi: 'Cô ấy là bạn học đại học của tôi.',
  },
  '朋友': {
    collocations: [
      { zh: '好朋友', pinyin: 'hǎo péngyou', vi: 'bạn thân' },
      { zh: '中国朋友', pinyin: 'Zhōngguó péngyou', vi: 'bạn Trung Quốc' },
    ],
    exampleZh: '我和朋友一起去吃饭。',
    examplePinyin: 'Wǒ hé péngyou yìqǐ qù chī fàn.',
    exampleVi: 'Tôi và bạn cùng đi ăn cơm.',
  },

  // === Bài 5 (10) ===
  '家': {
    collocations: [
      { zh: '回家', pinyin: 'huí jiā', vi: 'về nhà' },
      { zh: '在家', pinyin: 'zài jiā', vi: 'ở nhà' },
    ],
    exampleZh: '我爸爸今天在家。',
    examplePinyin: 'Wǒ bàba jīntiān zài jiā.',
    exampleVi: 'Bố tôi hôm nay ở nhà.',
  },
  '有': {
    collocations: [
      { zh: '有钱', pinyin: 'yǒu qián', vi: 'có tiền' },
      { zh: '有人', pinyin: 'yǒu rén', vi: 'có người' },
    ],
    exampleZh: '我家有一只小猫。',
    examplePinyin: 'Wǒ jiā yǒu yì zhī xiǎo māo.',
    exampleVi: 'Nhà tôi có một con mèo nhỏ.',
  },
  '口': {
    collocations: [
      { zh: '三口人', pinyin: 'sān kǒu rén', vi: 'ba người (trong nhà)' },
      { zh: '几口人', pinyin: 'jǐ kǒu rén', vi: 'mấy người (trong nhà)' },
    ],
    exampleZh: '她家有五口人。',
    examplePinyin: 'Tā jiā yǒu wǔ kǒu rén.',
    exampleVi: 'Nhà cô ấy có năm người.',
  },
  '女儿': {
    collocations: [
      { zh: '小女儿', pinyin: 'xiǎo nǚ’ér', vi: 'con gái út' },
      { zh: '她的女儿', pinyin: 'tā de nǚ’ér', vi: 'con gái của cô ấy' },
    ],
    exampleZh: '王先生的女儿五岁了。',
    examplePinyin: 'Wáng xiānsheng de nǚ’ér wǔ suì le.',
    exampleVi: 'Con gái anh Vương 5 tuổi rồi.',
  },
  '几': {
    collocations: [
      { zh: '几岁', pinyin: 'jǐ suì', vi: 'mấy tuổi' },
      { zh: '几点', pinyin: 'jǐ diǎn', vi: 'mấy giờ' },
    ],
    exampleZh: '你买了几本书？',
    examplePinyin: 'Nǐ mǎi le jǐ běn shū?',
    exampleVi: 'Bạn đã mua mấy quyển sách?',
  },
  '岁': {
    collocations: [
      { zh: '二十岁', pinyin: 'èrshí suì', vi: '20 tuổi' },
      { zh: '几岁', pinyin: 'jǐ suì', vi: 'mấy tuổi' },
    ],
    exampleZh: '我今年二十一岁。',
    examplePinyin: 'Wǒ jīnnián èrshíyī suì.',
    exampleVi: 'Năm nay tôi 21 tuổi.',
  },
  '了': {
    collocations: [
      { zh: '买了', pinyin: 'mǎi le', vi: 'đã mua rồi' },
      { zh: '太好了', pinyin: 'tài hǎo le', vi: 'tuyệt quá rồi' },
    ],
    exampleZh: '我中午吃了米饭。',
    examplePinyin: 'Wǒ zhōngwǔ chī le mǐfàn.',
    exampleVi: 'Trưa nay tôi đã ăn cơm trắng rồi.',
  },
  '今年': {
    collocations: [
      { zh: '今年多大了', pinyin: 'jīnnián duō dà le', vi: 'năm nay bao nhiêu tuổi rồi' },
      { zh: '今年九月', pinyin: 'jīnnián jiǔ yuè', vi: 'tháng 9 năm nay' },
    ],
    exampleZh: '她女儿今年六岁了。',
    examplePinyin: 'Tā nǚ’ér jīnnián liù suì le.',
    exampleVi: 'Con gái cô ấy năm nay 6 tuổi rồi.',
  },
  '多': {
    collocations: [
      { zh: '多大', pinyin: 'duō dà', vi: 'bao nhiêu tuổi' },
      { zh: '很多', pinyin: 'hěn duō', vi: 'rất nhiều' },
    ],
    exampleZh: '你多喝水，多吃水果。',
    examplePinyin: 'Nǐ duō hē shuǐ, duō chī shuǐguǒ.',
    exampleVi: 'Bạn uống nhiều nước, ăn nhiều trái cây nhé.',
  },
  '大': {
    collocations: [
      { zh: '大杯子', pinyin: 'dà bēizi', vi: 'cái cốc to' },
      { zh: '很大', pinyin: 'hěn dà', vi: 'rất lớn' },
    ],
    exampleZh: '这个商店很大。',
    examplePinyin: 'Zhège shāngdiàn hěn dà.',
    exampleVi: 'Cửa hàng này rất lớn.',
  },

  // === Bài 6 (12) ===
  '会': {
    collocations: [
      { zh: '会说汉语', pinyin: 'huì shuō Hànyǔ', vi: 'biết nói tiếng Trung' },
      { zh: '会下雨', pinyin: 'huì xià yǔ', vi: 'sẽ trời mưa' },
    ],
    exampleZh: '我会做中国菜。',
    examplePinyin: 'Wǒ huì zuò Zhōngguó cài.',
    exampleVi: 'Tôi biết nấu món Trung Quốc.',
  },
  '说': {
    collocations: [
      { zh: '说汉语', pinyin: 'shuō Hànyǔ', vi: 'nói tiếng Trung' },
      { zh: '说谢谢', pinyin: 'shuō xièxie', vi: 'nói lời cảm ơn' },
    ],
    exampleZh: '她汉语说得很好。',
    examplePinyin: 'Tā Hànyǔ shuō de hěn hǎo.',
    exampleVi: 'Cô ấy nói tiếng Trung rất tốt.',
  },
  '妈妈': {
    collocations: [
      { zh: '我妈妈', pinyin: 'wǒ māma', vi: 'mẹ tôi' },
      { zh: '妈妈做的菜', pinyin: 'māma zuò de cài', vi: 'món mẹ nấu' },
    ],
    exampleZh: '妈妈在家里做饭呢。',
    examplePinyin: 'Māma zài jiā lǐ zuò fàn ne.',
    exampleVi: 'Mẹ đang nấu cơm ở nhà.',
  },
  '菜': {
    collocations: [
      { zh: '做菜', pinyin: 'zuò cài', vi: 'nấu ăn' },
      { zh: '中国菜', pinyin: 'Zhōngguó cài', vi: 'món Trung Quốc' },
    ],
    exampleZh: '这个饭店的菜很好吃。',
    examplePinyin: 'Zhège fàndiàn de cài hěn hǎochī.',
    exampleVi: 'Món ăn của nhà hàng này rất ngon.',
  },
  '很': {
    collocations: [
      { zh: '很高兴', pinyin: 'hěn gāoxìng', vi: 'rất vui' },
      { zh: '很好吃', pinyin: 'hěn hǎochī', vi: 'rất ngon' },
    ],
    exampleZh: '你的衣服很漂亮。',
    examplePinyin: 'Nǐ de yīfu hěn piàoliang.',
    exampleVi: 'Quần áo của bạn rất đẹp.',
  },
  '好吃': {
    collocations: [
      { zh: '很好吃', pinyin: 'hěn hǎochī', vi: 'rất ngon' },
      { zh: '太好吃了', pinyin: 'tài hǎochī le', vi: 'ngon quá đi mất' },
    ],
    exampleZh: '这些苹果真好吃！',
    examplePinyin: 'Zhèxiē píngguǒ zhēn hǎochī!',
    exampleVi: 'Mấy quả táo này ngon thật đấy!',
  },
  '做': {
    collocations: [
      { zh: '做菜', pinyin: 'zuò cài', vi: 'nấu món ăn' },
      { zh: '做什么', pinyin: 'zuò shénme', vi: 'làm gì' },
    ],
    exampleZh: '你下午想做什么？',
    examplePinyin: 'Nǐ xiàwǔ xiǎng zuò shénme?',
    exampleVi: 'Buổi chiều bạn muốn làm gì?',
  },
  '写': {
    collocations: [
      { zh: '写汉字', pinyin: 'xiě Hànzì', vi: 'viết chữ Hán' },
      { zh: '写名字', pinyin: 'xiě míngzi', vi: 'viết tên' },
    ],
    exampleZh: '我不会写这个字。',
    examplePinyin: 'Wǒ bú huì xiě zhège zì.',
    exampleVi: 'Tôi không biết viết chữ này.',
  },
  '汉字': {
    collocations: [
      { zh: '读汉字', pinyin: 'dú Hànzì', vi: 'đọc chữ Hán' },
      { zh: '写汉字', pinyin: 'xiě Hànzì', vi: 'viết chữ Hán' },
    ],
    exampleZh: '我每天学习十个汉字。',
    examplePinyin: 'Wǒ měitiān xuéxí shí ge Hànzì.',
    exampleVi: 'Mỗi ngày tôi học mười chữ Hán.',
  },
  '字': {
    collocations: [
      { zh: '这个字', pinyin: 'zhège zì', vi: 'chữ này' },
      { zh: '写字', pinyin: 'xiě zì', vi: 'viết chữ' },
    ],
    exampleZh: '这个字怎么读？',
    examplePinyin: 'Zhège zì zěnme dú?',
    exampleVi: 'Chữ này đọc thế nào?',
  },
  '怎么': {
    collocations: [
      { zh: '怎么读', pinyin: 'zěnme dú', vi: 'đọc thế nào' },
      { zh: '怎么去', pinyin: 'zěnme qù', vi: 'đi bằng cách nào' },
    ],
    exampleZh: '你是怎么来北京的？',
    examplePinyin: 'Nǐ shì zěnme lái Běijīng de?',
    exampleVi: 'Bạn đến Bắc Kinh bằng cách nào thế?',
  },
  '读': {
    collocations: [
      { zh: '读书', pinyin: 'dú shū', vi: 'đọc sách, đi học' },
      { zh: '读汉字', pinyin: 'dú Hànzì', vi: 'đọc chữ Hán' },
    ],
    exampleZh: '请你再读一次。',
    examplePinyin: 'Qǐng nǐ zài dú yí cì.',
    exampleVi: 'Mời bạn đọc lại một lần nữa.',
  },

  // === Bài 7 (12) ===
  '请': {
    collocations: [
      { zh: '请问', pinyin: 'qǐngwèn', vi: 'xin hỏi' },
      { zh: '请坐', pinyin: 'qǐng zuò', vi: 'mời ngồi' },
    ],
    exampleZh: '请喝一点儿茶！',
    examplePinyin: 'Qǐng hē yìdiǎnr chá!',
    exampleVi: 'Mời uống một chút trà nhé!',
  },
  '问': {
    collocations: [
      { zh: '问老师', pinyin: 'wèn lǎoshī', vi: 'hỏi thầy cô' },
      { zh: '请问', pinyin: 'qǐngwèn', vi: 'xin hỏi' },
    ],
    exampleZh: '他问我今天几号。',
    examplePinyin: 'Tā wèn wǒ jīntiān jǐ hào.',
    exampleVi: 'Anh ấy hỏi tôi hôm nay ngày mấy.',
  },
  '今天': {
    collocations: [
      { zh: '今天下午', pinyin: 'jīntiān xiàwǔ', vi: 'chiều nay' },
      { zh: '今天几号', pinyin: 'jīntiān jǐ hào', vi: 'hôm nay ngày mấy' },
    ],
    exampleZh: '今天是星期一。',
    examplePinyin: 'Jīntiān shì xīngqīyī.',
    exampleVi: 'Hôm nay là thứ Hai.',
  },
  '号': {
    collocations: [
      { zh: '几号', pinyin: 'jǐ hào', vi: 'ngày mấy' },
      { zh: '十号', pinyin: 'shí hào', vi: 'ngày mười' },
    ],
    exampleZh: '昨天是八月十五号。',
    examplePinyin: 'Zuótiān shì bā yuè shíwǔ hào.',
    exampleVi: 'Hôm qua là ngày 15 tháng 8.',
  },
  '月': {
    collocations: [
      { zh: '九月', pinyin: 'jiǔ yuè', vi: 'tháng chín' },
      { zh: '这个月', pinyin: 'zhège yuè', vi: 'tháng này' },
    ],
    exampleZh: '我下个月去北京。',
    examplePinyin: 'Wǒ xià ge yuè qù Běijīng.',
    exampleVi: 'Tháng sau tôi đi Bắc Kinh.',
  },
  '星期': {
    collocations: [
      { zh: '星期几', pinyin: 'xīngqī jǐ', vi: 'thứ mấy' },
      { zh: '星期天', pinyin: 'xīngqītiān', vi: 'Chủ nhật' },
    ],
    exampleZh: '明天星期五，我去学校。',
    examplePinyin: 'Míngtiān xīngqīwǔ, wǒ qù xuéxiào.',
    exampleVi: 'Ngày mai thứ Sáu, tôi đi trường.',
  },
  '昨天': {
    collocations: [
      { zh: '昨天上午', pinyin: 'zuótiān shàngwǔ', vi: 'sáng hôm qua' },
      { zh: '昨天天气', pinyin: 'zuótiān tiānqì', vi: 'thời tiết hôm qua' },
    ],
    exampleZh: '昨天我去商店买书了。',
    examplePinyin: 'Zuótiān wǒ qù shāngdiàn mǎi shū le.',
    exampleVi: 'Hôm qua tôi đi cửa hàng mua sách rồi.',
  },
  '明天': {
    collocations: [
      { zh: '明天见', pinyin: 'míngtiān jiàn', vi: 'mai gặp lại' },
      { zh: '明天早上', pinyin: 'míngtiān zǎoshang', vi: 'sáng mai' },
    ],
    exampleZh: '明天不会下雨。',
    examplePinyin: 'Míngtiān bú huì xià yǔ.',
    exampleVi: 'Ngày mai trời sẽ không mưa.',
  },
  '去': {
    collocations: [
      { zh: '去学校', pinyin: 'qù xuéxiào', vi: 'đi trường' },
      { zh: '去北京', pinyin: 'qù Běijīng', vi: 'đi Bắc Kinh' },
    ],
    exampleZh: '我们一起去饭店吧。',
    examplePinyin: 'Wǒmen yìqǐ qù fàndiàn ba.',
    exampleVi: 'Chúng ta cùng đi nhà hàng nhé.',
  },
  '学校': {
    collocations: [
      { zh: '在学校', pinyin: 'zài xuéxiào', vi: 'ở trường học' },
      { zh: '回学校', pinyin: 'huí xuéxiào', vi: 'quay về trường' },
    ],
    exampleZh: '我在学校看书。',
    examplePinyin: 'Wǒ zài xuéxiào kàn shū.',
    exampleVi: 'Tôi đọc sách ở trường.',
  },
  '看': {
    collocations: [
      { zh: '看书', pinyin: 'kàn shū', vi: 'đọc sách' },
      { zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'xem phim' },
    ],
    exampleZh: '爸爸喜欢看电视。',
    examplePinyin: 'Bàba xǐhuan kàn diànshì.',
    exampleVi: 'Bố thích xem tivi.',
  },
  '书': {
    collocations: [
      { zh: '一本书', pinyin: 'yì běn shū', vi: 'một quyển sách' },
      { zh: '汉语书', pinyin: 'Hànyǔ shū', vi: 'sách tiếng Trung' },
    ],
    exampleZh: '桌子上有三本书。',
    examplePinyin: 'Zhuōzi shàng yǒu sān běn shū.',
    exampleVi: 'Trên bàn có ba quyển sách.',
  },

  // === Bài 8 (15) ===
  '想': {
    collocations: [
      { zh: '想喝茶', pinyin: 'xiǎng hē chá', vi: 'muốn uống trà' },
      { zh: '想回家', pinyin: 'xiǎng huí jiā', vi: 'muốn về nhà' },
    ],
    exampleZh: '下午我想去买衣服。',
    examplePinyin: 'Xiàwǔ wǒ xiǎng qù mǎi yīfu.',
    exampleVi: 'Buổi chiều tôi muốn đi mua quần áo.',
  },
  '喝': {
    collocations: [
      { zh: '喝水', pinyin: 'hē shuǐ', vi: 'uống nước' },
      { zh: '喝茶', pinyin: 'hē chá', vi: 'uống trà' },
    ],
    exampleZh: '天很冷，多喝热茶。',
    examplePinyin: 'Tiān hěn lěng, duō hē rè chá.',
    exampleVi: 'Trời rất lạnh, uống nhiều trà nóng nhé.',
  },
  '茶': {
    collocations: [
      { zh: '中国茶', pinyin: 'Zhōngguó chá', vi: 'trà Trung Quốc' },
      { zh: '一杯茶', pinyin: 'yì bēi chá', vi: 'một cốc trà' },
    ],
    exampleZh: '爸爸爱喝茶。',
    examplePinyin: 'Bàba ài hē chá.',
    exampleVi: 'Bố thích uống trà.',
  },
  '吃': {
    collocations: [
      { zh: '吃米饭', pinyin: 'chī mǐfàn', vi: 'ăn cơm trắng' },
      { zh: '吃水果', pinyin: 'chī shuǐguǒ', vi: 'ăn trái cây' },
    ],
    exampleZh: '你想吃什么水果？',
    examplePinyin: 'Nǐ xiǎng chī shénme shuǐguǒ?',
    exampleVi: 'Bạn muốn ăn trái cây gì?',
  },
  '米饭': {
    collocations: [
      { zh: '吃米饭', pinyin: 'chī mǐfàn', vi: 'ăn cơm trắng' },
      { zh: '做米饭', pinyin: 'zuò mǐfàn', vi: 'nấu cơm trắng' },
    ],
    exampleZh: '中午我吃了米饭和中国菜。',
    examplePinyin: 'Zhōngwǔ wǒ chī le mǐfàn hé Zhōngguó cài.',
    exampleVi: 'Trưa nay tôi đã ăn cơm trắng và món Trung Quốc.',
  },
  '下午': {
    collocations: [
      { zh: '今天下午', pinyin: 'jīntiān xiàwǔ', vi: 'chiều nay' },
      { zh: '下午三点', pinyin: 'xiàwǔ sān diǎn', vi: '3 giờ chiều' },
    ],
    exampleZh: '下午我去医院看医生。',
    examplePinyin: 'Xiàwǔ wǒ qù yīyuàn kàn yīshēng.',
    exampleVi: 'Buổi chiều tôi đến bệnh viện khám bác sĩ.',
  },
  '商店': {
    collocations: [
      { zh: '去商店', pinyin: 'qù shāngdiàn', vi: 'đi cửa hàng' },
      { zh: '大商店', pinyin: 'dà shāngdiàn', vi: 'cửa hàng lớn' },
    ],
    exampleZh: '前面有一个新商店。',
    examplePinyin: 'Qiánmiàn yǒu yí ge xīn shāngdiàn.',
    exampleVi: 'Phía trước có một cửa hàng mới.',
  },
  '买': {
    collocations: [
      { zh: '买东西', pinyin: 'mǎi dōngxi', vi: 'mua đồ' },
      { zh: '买苹果', pinyin: 'mǎi píngguǒ', vi: 'mua táo' },
    ],
    exampleZh: '妈妈买了不少水果。',
    examplePinyin: 'Māma mǎi le bùshǎo shuǐguǒ.',
    exampleVi: 'Mẹ đã mua không ít trái cây.',
  },
  '个': {
    collocations: [
      { zh: '一个杯子', pinyin: 'yí ge bēizi', vi: 'một cái cốc' },
      { zh: '这个字', pinyin: 'zhège zì', vi: 'chữ này' },
    ],
    exampleZh: '他买了两个苹果。',
    examplePinyin: 'Tā mǎi le liǎng ge píngguǒ.',
    exampleVi: 'Anh ấy mua hai quả táo.',
  },
  '杯子': {
    collocations: [
      { zh: '小杯子', pinyin: 'xiǎo bēizi', vi: 'cái cốc nhỏ' },
      { zh: '买杯子', pinyin: 'mǎi bēizi', vi: 'mua cốc' },
    ],
    exampleZh: '我的杯子在桌子上。',
    examplePinyin: 'Wǒ de bēizi zài zhuōzi shàng.',
    exampleVi: 'Cái cốc của tôi ở trên bàn.',
  },
  '这': {
    collocations: [
      { zh: '这个', pinyin: 'zhège', vi: 'cái này' },
      { zh: '这本书', pinyin: 'zhè běn shū', vi: 'quyển sách này' },
    ],
    exampleZh: '这是我爸爸的电脑。',
    examplePinyin: 'Zhè shì wǒ bàba de diànnǎo.',
    exampleVi: 'Đây là máy tính của bố tôi.',
  },
  '多少': {
    collocations: [
      { zh: '多少钱', pinyin: 'duōshao qián', vi: 'bao nhiêu tiền' },
      { zh: '多少人', pinyin: 'duōshao rén', vi: 'bao nhiêu người' },
    ],
    exampleZh: '这件衣服多少钱？',
    examplePinyin: 'Zhè jiàn yīfu duōshao qián?',
    exampleVi: 'Bộ quần áo này bao nhiêu tiền?',
  },
  '钱': {
    collocations: [
      { zh: '多少钱', pinyin: 'duōshao qián', vi: 'bao nhiêu tiền' },
      { zh: '没有钱', pinyin: 'méiyǒu qián', vi: 'không có tiền' },
    ],
    exampleZh: '这个本子不要很多钱。',
    examplePinyin: 'Zhège běnzi bú yào hěn duō qián.',
    exampleVi: 'Quyển vở này không tốn nhiều tiền đâu.',
  },
  '块': {
    collocations: [
      { zh: '十块', pinyin: 'shí kuài', vi: '10 tệ' },
      { zh: '二十块', pinyin: 'èrshí kuài', vi: '20 tệ' },
    ],
    exampleZh: '这个杯子十八块钱。',
    examplePinyin: 'Zhège bēizi shíbā kuài qián.',
    exampleVi: 'Cái cốc này 18 tệ.',
  },
  '那': {
    collocations: [
      { zh: '那个', pinyin: 'nàge', vi: 'cái kia' },
      { zh: '那个人', pinyin: 'nàge rén', vi: 'người kia' },
    ],
    exampleZh: '那是我的汉语老师。',
    examplePinyin: 'Nà shì wǒ de Hànyǔ lǎoshī.',
    exampleVi: 'Kia là cô giáo tiếng Trung của tôi.',
  },

  // === Bài 9 (13) ===
  '小': {
    collocations: [
      { zh: '小猫', pinyin: 'xiǎo māo', vi: 'con mèo nhỏ' },
      { zh: '小狗', pinyin: 'xiǎo gǒu', vi: 'con chó nhỏ' },
    ],
    exampleZh: '那个小杯子很漂亮。',
    examplePinyin: 'Nàge xiǎo bēizi hěn piàoliang.',
    exampleVi: 'Cái cốc nhỏ kia rất đẹp.',
  },
  '猫': {
    collocations: [
      { zh: '小猫', pinyin: 'xiǎo māo', vi: 'mèo con' },
      { zh: '爱猫', pinyin: 'ài māo', vi: 'thích mèo' },
    ],
    exampleZh: '小猫在椅子上面睡觉。',
    examplePinyin: 'Xiǎo māo zài yǐzi shàngmiàn shuìjiào.',
    exampleVi: 'Mèo con đang ngủ trên ghế.',
  },
  '在': {
    collocations: [
      { zh: '在家', pinyin: 'zài jiā', vi: 'ở nhà' },
      { zh: '在学校', pinyin: 'zài xuéxiào', vi: 'ở trường' },
    ],
    exampleZh: '我的书在桌子上。',
    examplePinyin: 'Wǒ de shū zài zhuōzi shàng.',
    exampleVi: 'Sách của tôi ở trên bàn.',
  },
  '那儿': {
    collocations: [
      { zh: '在那儿', pinyin: 'zài nàr', vi: 'ở đằng kia' },
      { zh: '去那儿', pinyin: 'qù nàr', vi: 'đi đến đằng kia' },
    ],
    exampleZh: '小狗在那儿喝水呢。',
    examplePinyin: 'Xiǎo gǒu zài nàr hē shuǐ ne.',
    exampleVi: 'Chó con đang uống nước ở đằng kia kìa.',
  },
  '狗': {
    collocations: [
      { zh: '小狗', pinyin: 'xiǎo gǒu', vi: 'chó con' },
      { zh: '大狗', pinyin: 'dà gǒu', vi: 'con chó to' },
    ],
    exampleZh: '朋友家有一只小狗。',
    examplePinyin: 'Péngyou jiā yǒu yì zhī xiǎo gǒu.',
    exampleVi: 'Nhà bạn tôi có một chú chó nhỏ.',
  },
  '椅子': {
    collocations: [
      { zh: '椅子下面', pinyin: 'yǐzi xiàmiàn', vi: 'phía dưới ghế' },
      { zh: '坐在椅子上', pinyin: 'zuò zài yǐzi shàng', vi: 'ngồi trên ghế' },
    ],
    exampleZh: '桌子前面有两把椅子。',
    examplePinyin: 'Zhuōzi qiánmiàn yǒu liǎng bǎ yǐzi.',
    exampleVi: 'Phía trước bàn có hai cái ghế.',
  },
  '下面': {
    collocations: [
      { zh: '桌子下面', pinyin: 'zhuōzi xiàmiàn', vi: 'phía dưới bàn' },
      { zh: '椅子下面', pinyin: 'yǐzi xiàmiàn', vi: 'phía dưới ghế' },
    ],
    exampleZh: '你的杯子在椅子下面。',
    examplePinyin: 'Nǐ de bēizi zài yǐzi xiàmiàn.',
    exampleVi: 'Cái cốc của bạn ở dưới ghế.',
  },
  '哪儿': {
    collocations: [
      { zh: '在哪儿', pinyin: 'zài nǎr', vi: 'ở đâu' },
      { zh: '去哪儿', pinyin: 'qù nǎr', vi: 'đi đâu' },
    ],
    exampleZh: '请问，商店在哪儿？',
    examplePinyin: 'Qǐngwèn, shāngdiàn zài nǎr?',
    exampleVi: 'Xin hỏi, cửa hàng ở đâu vậy?',
  },
  '工作': {
    collocations: [
      { zh: '在医院工作', pinyin: 'zài yīyuàn gōngzuò', vi: 'làm việc ở bệnh viện' },
      { zh: '好工作', pinyin: 'hǎo gōngzuò', vi: 'công việc tốt' },
    ],
    exampleZh: '我妈妈在北京工作。',
    examplePinyin: 'Wǒ māma zài Běijīng gōngzuò.',
    exampleVi: 'Mẹ tôi làm việc ở Bắc Kinh.',
  },
  '儿子': {
    collocations: [
      { zh: '他的儿子', pinyin: 'tā de érzi', vi: 'con trai của anh ấy' },
      { zh: '大儿子', pinyin: 'dà érzi', vi: 'con trai cả' },
    ],
    exampleZh: '李小姐的儿子八岁了。',
    examplePinyin: 'Lǐ xiǎojiě de érzi bā suì le.',
    exampleVi: 'Con trai cô Lý 8 tuổi rồi.',
  },
  '医院': {
    collocations: [
      { zh: '去医院', pinyin: 'qù yīyuàn', vi: 'đi bệnh viện' },
      { zh: '在医院', pinyin: 'zài yīyuàn', vi: 'ở bệnh viện' },
    ],
    exampleZh: '学校前面有一个医院。',
    examplePinyin: 'Xuéxiào qiánmiàn yǒu yí ge yīyuàn.',
    exampleVi: 'Phía trước trường học có một bệnh viện.',
  },
  '医生': {
    collocations: [
      { zh: '好医生', pinyin: 'hǎo yīshēng', vi: 'bác sĩ giỏi' },
      { zh: '看医生', pinyin: 'kàn yīshēng', vi: 'khám bác sĩ' },
    ],
    exampleZh: '我哥哥是医院的医生。',
    examplePinyin: 'Wǒ gēge shì yīyuàn de yīshēng.',
    exampleVi: 'Anh trai tôi là bác sĩ ở bệnh viện.',
  },
  '爸爸': {
    collocations: [
      { zh: '我爸爸', pinyin: 'wǒ bàba', vi: 'bố tôi' },
      { zh: '爸爸妈妈', pinyin: 'bàba māma', vi: 'bố mẹ' },
    ],
    exampleZh: '爸爸下午五点回家。',
    examplePinyin: 'Bàba xiàwǔ wǔ diǎn huí jiā.',
    exampleVi: 'Bố về nhà lúc 5 giờ chiều.',
  },

  // === Bài 10 (12) ===
  '桌子': {
    collocations: [
      { zh: '桌子上', pinyin: 'zhuōzi shàng', vi: 'trên bàn' },
      { zh: '大桌子', pinyin: 'dà zhuōzi', vi: 'cái bàn lớn' },
    ],
    exampleZh: '桌子上有一个电脑。',
    examplePinyin: 'Zhuōzi shàng yǒu yí ge diànnǎo.',
    exampleVi: 'Trên bàn có một cái máy tính.',
  },
  '上': {
    collocations: [
      { zh: '桌子上', pinyin: 'zhuōzi shàng', vi: 'trên bàn' },
      { zh: '上大学', pinyin: 'shàng dàxué', vi: 'học đại học' },
    ],
    exampleZh: '猫在椅子上睡觉呢。',
    examplePinyin: 'Māo zài yǐzi shàng shuìjiào ne.',
    exampleVi: 'Con mèo đang ngủ trên ghế.',
  },
  '电脑': {
    collocations: [
      { zh: '用电脑', pinyin: 'yòng diànnǎo', vi: 'dùng máy tính' },
      { zh: '买电脑', pinyin: 'mǎi diànnǎo', vi: 'mua máy tính' },
    ],
    exampleZh: '我喜欢用电脑看电影。',
    examplePinyin: 'Wǒ xǐhuan yòng diànnǎo kàn diànyǐng.',
    exampleVi: 'Tôi thích dùng máy tính xem phim.',
  },
  '和': {
    collocations: [
      { zh: '我和你', pinyin: 'wǒ hé nǐ', vi: 'tôi và bạn' },
      { zh: '书和本子', pinyin: 'shū hé běnzi', vi: 'sách và vở' },
    ],
    exampleZh: '爸爸和妈妈都在家。',
    examplePinyin: 'Bàba hé māma dōu zài jiā.',
    exampleVi: 'Bố và mẹ đều ở nhà.',
  },
  '本': {
    collocations: [
      { zh: '一本书', pinyin: 'yì běn shū', vi: 'một quyển sách' },
      { zh: '两本', pinyin: 'liǎng běn', vi: 'hai quyển' },
    ],
    exampleZh: '我想买两本汉语书。',
    examplePinyin: 'Wǒ xiǎng mǎi liǎng běn Hànyǔ shū.',
    exampleVi: 'Tôi muốn mua hai quyển sách tiếng Trung.',
  },
  '里': {
    collocations: [
      { zh: '商店里', pinyin: 'shāngdiàn lǐ', vi: 'trong cửa hàng' },
      { zh: '家里', pinyin: 'jiā lǐ', vi: 'trong nhà' },
    ],
    exampleZh: '学校里有很多学生。',
    examplePinyin: 'Xuéxiào lǐ yǒu hěn duō xuésheng.',
    exampleVi: 'Trong trường có rất nhiều học sinh.',
  },
  '前面': {
    collocations: [
      { zh: '我前面', pinyin: 'wǒ qiánmiàn', vi: 'phía trước tôi' },
      { zh: '前面那个人', pinyin: 'qiánmiàn nàge rén', vi: 'người phía trước kia' },
    ],
    exampleZh: '前面有一个饭店。',
    examplePinyin: 'Qiánmiàn yǒu yí ge fàndiàn.',
    exampleVi: 'Phía trước có một nhà hàng.',
  },
  '后面': {
    collocations: [
      { zh: '桌子后面', pinyin: 'zhuōzi hòumiàn', vi: 'phía sau bàn' },
      { zh: '后面的人', pinyin: 'hòumiàn de rén', vi: 'người phía sau' },
    ],
    exampleZh: '小猫在椅子后面呢。',
    examplePinyin: 'Xiǎo māo zài yǐzi hòumiàn ne.',
    exampleVi: 'Con mèo nhỏ ở phía sau ghế kìa.',
  },
  '这儿': {
    collocations: [
      { zh: '坐这儿', pinyin: 'zuò zhèr', vi: 'ngồi ở đây' },
      { zh: '来这儿', pinyin: 'lái zhèr', vi: 'đến đây' },
    ],
    exampleZh: '这儿的水果很好吃。',
    examplePinyin: 'Zhèr de shuǐguǒ hěn hǎochī.',
    exampleVi: 'Trái cây ở đây rất ngon.',
  },
  '没有': {
    collocations: [
      { zh: '没有人', pinyin: 'méiyǒu rén', vi: 'không có ai' },
      { zh: '没有钱', pinyin: 'méiyǒu qián', vi: 'không có tiền' },
    ],
    exampleZh: '桌子里面没有书。',
    examplePinyin: 'Zhuōzi lǐmiàn méiyǒu shū.',
    exampleVi: 'Trong bàn không có sách.',
  },
  '能': {
    collocations: [
      { zh: '能坐这儿吗', pinyin: 'néng zuò zhèr ma', vi: 'có thể ngồi đây không' },
      { zh: '不能去', pinyin: 'bù néng qù', vi: 'không thể đi' },
    ],
    exampleZh: '我能看你的书吗？',
    examplePinyin: 'Wǒ néng kàn nǐ de shū ma?',
    exampleVi: 'Tôi có thể xem sách của bạn không?',
  },
  '坐': {
    collocations: [
      { zh: '请坐', pinyin: 'qǐng zuò', vi: 'mời ngồi' },
      { zh: '坐飞机', pinyin: 'zuò fēijī', vi: 'đi máy bay' },
    ],
    exampleZh: '我们坐出租车去饭店吧。',
    examplePinyin: 'Wǒmen zuò chūzūchē qù fàndiàn ba.',
    exampleVi: 'Chúng ta đi taxi đến nhà hàng nhé.',
  },

  // === Bài 11 (12) ===
  '现在': {
    collocations: [
      { zh: '现在几点', pinyin: 'xiànzài jǐ diǎn', vi: 'bây giờ mấy giờ' },
      { zh: '现在回家', pinyin: 'xiànzài huí jiā', vi: 'bây giờ về nhà' },
    ],
    exampleZh: '现在是下午三点半。',
    examplePinyin: 'Xiànzài shì xiàwǔ sān diǎn bàn.',
    exampleVi: 'Bây giờ là 3 giờ rưỡi chiều.',
  },
  '点': {
    collocations: [
      { zh: '八点', pinyin: 'bā diǎn', vi: '8 giờ' },
      { zh: '十二点', pinyin: 'shí’èr diǎn', vi: '12 giờ' },
    ],
    exampleZh: '我早上七点吃饭。',
    examplePinyin: 'Wǒ zǎoshang qī diǎn chī fàn.',
    exampleVi: 'Tôi ăn sáng lúc 7 giờ.',
  },
  '分': {
    collocations: [
      { zh: '十分', pinyin: 'shí fēn', vi: '10 phút' },
      { zh: '三十分', pinyin: 'sānshí fēn', vi: '30 phút' },
    ],
    exampleZh: '现在是九点十五分。',
    examplePinyin: 'Xiànzài shì jiǔ diǎn shíwǔ fēn.',
    exampleVi: 'Bây giờ là 9 giờ 15 phút.',
  },
  '中午': {
    collocations: [
      { zh: '中午吃饭', pinyin: 'zhōngwǔ chī fàn', vi: 'ăn cơm trưa' },
      { zh: '明天中午', pinyin: 'míngtiān zhōngwǔ', vi: 'trưa mai' },
    ],
    exampleZh: '中午我在学校吃米饭。',
    examplePinyin: 'Zhōngwǔ wǒ zài xuéxiào chī mǐfàn.',
    exampleVi: 'Buổi trưa tôi ăn cơm ở trường.',
  },
  '吃饭': {
    collocations: [
      { zh: '去吃饭', pinyin: 'qù chī fàn', vi: 'đi ăn cơm' },
      { zh: '一起吃饭', pinyin: 'yìqǐ chī fàn', vi: 'cùng ăn cơm' },
    ],
    exampleZh: '我们十二点去吃饭吧。',
    examplePinyin: 'Wǒmen shí’èr diǎn qù chī fàn ba.',
    exampleVi: '12 giờ chúng mình đi ăn cơm nhé.',
  },
  '时候': {
    collocations: [
      { zh: '什么时候', pinyin: 'shénme shíhou', vi: 'khi nào' },
      { zh: '那时候', pinyin: 'nà shíhou', vi: 'lúc đó' },
    ],
    exampleZh: '你什么时候回学校？',
    examplePinyin: 'Nǐ shénme shíhou huí xuéxiào?',
    exampleVi: 'Khi nào bạn quay về trường?',
  },
  '回': {
    collocations: [
      { zh: '回家', pinyin: 'huí jiā', vi: 'về nhà' },
      { zh: '回北京', pinyin: 'huí Běijīng', vi: 'về Bắc Kinh' },
    ],
    exampleZh: '他下午六点回家。',
    examplePinyin: 'Tā xiàwǔ liù diǎn huí jiā.',
    exampleVi: 'Anh ấy 6 giờ chiều về nhà.',
  },
  '我们': {
    collocations: [
      { zh: '我们学校', pinyin: 'wǒmen xuéxiào', vi: 'trường chúng tôi' },
      { zh: '我们一起', pinyin: 'wǒmen yìqǐ', vi: 'chúng ta cùng nhau' },
    ],
    exampleZh: '我们都是好同学。',
    examplePinyin: 'Wǒmen dōu shì hǎo tóngxué.',
    exampleVi: 'Chúng tôi đều là bạn học tốt.',
  },
  '电影': {
    collocations: [
      { zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'xem phim' },
      { zh: '中国电影', pinyin: 'Zhōngguó diànyǐng', vi: 'phim Trung Quốc' },
    ],
    exampleZh: '晚上我想去看电影。',
    examplePinyin: 'Wǎnshang wǒ xiǎng qù kàn diànyǐng.',
    exampleVi: 'Buổi tối tôi muốn đi xem phim.',
  },
  '住': {
    collocations: [
      { zh: '住在北京', pinyin: 'zhù zài Běijīng', vi: 'sống ở Bắc Kinh' },
      { zh: '住几天', pinyin: 'zhù jǐ tiān', vi: 'ở mấy ngày' },
    ],
    exampleZh: '我住在这个学校后面。',
    examplePinyin: 'Wǒ zhù zài zhège xuéxiào hòumiàn.',
    exampleVi: 'Tôi sống ở phía sau trường này.',
  },
  '前': {
    collocations: [
      { zh: '星期五前', pinyin: 'xīngqīwǔ qián', vi: 'trước thứ Sáu' },
      { zh: '十点前', pinyin: 'shí diǎn qián', vi: 'trước 10 giờ' },
    ],
    exampleZh: '我明天中午前回北京。',
    examplePinyin: 'Wǒ míngtiān zhōngwǔ qián huí Běijīng.',
    exampleVi: 'Tôi về Bắc Kinh trước trưa mai.',
  },
  '北京': {
    collocations: [
      { zh: '去北京', pinyin: 'qù Běijīng', vi: 'đi Bắc Kinh' },
      { zh: '北京天气', pinyin: 'Běijīng tiānqì', vi: 'thời tiết Bắc Kinh' },
    ],
    exampleZh: '我是坐飞机来北京的。',
    examplePinyin: 'Wǒ shì zuò fēijī lái Běijīng de.',
    exampleVi: 'Tôi đi máy bay đến Bắc Kinh.',
  },

  // === Bài 12 (13) ===
  '天气': {
    collocations: [
      { zh: '好天气', pinyin: 'hǎo tiānqì', vi: 'thời tiết đẹp' },
      { zh: '天气怎么样', pinyin: 'tiānqì zěnmeyàng', vi: 'thời tiết thế nào' },
    ],
    exampleZh: '今天天气不冷也不热。',
    examplePinyin: 'Jīntiān tiānqì bù lěng yě bú rè.',
    exampleVi: 'Thời tiết hôm nay không lạnh cũng không nóng.',
  },
  '怎么样': {
    collocations: [
      { zh: '身体怎么样', pinyin: 'shēntǐ zěnmeyàng', vi: 'sức khỏe thế nào' },
      { zh: '这个怎么样', pinyin: 'zhège zěnmeyàng', vi: 'cái này thế nào' },
    ],
    exampleZh: '昨天北京的天气怎么样？',
    examplePinyin: 'Zuótiān Běijīng de tiānqì zěnmeyàng?',
    exampleVi: 'Thời tiết Bắc Kinh hôm qua thế nào?',
  },
  '太': {
    collocations: [
      { zh: '太热了', pinyin: 'tài rè le', vi: 'nóng quá rồi' },
      { zh: '不太好', pinyin: 'bú tài hǎo', vi: 'không tốt lắm' },
    ],
    exampleZh: '今天太冷了，我不想出去。',
    examplePinyin: 'Jīntiān tài lěng le, wǒ bù xiǎng chūqù.',
    exampleVi: 'Hôm nay lạnh quá, tôi không muốn ra ngoài.',
  },
  '热': {
    collocations: [
      { zh: '很热', pinyin: 'hěn rè', vi: 'rất nóng' },
      { zh: '热茶', pinyin: 'rè chá', vi: 'trà nóng' },
    ],
    exampleZh: '我想喝一点儿热水。',
    examplePinyin: 'Wǒ xiǎng hē yìdiǎnr rè shuǐ.',
    exampleVi: 'Tôi muốn uống một chút nước nóng.',
  },
  '冷': {
    collocations: [
      { zh: '很冷', pinyin: 'hěn lěng', vi: 'rất lạnh' },
      { zh: '太冷了', pinyin: 'tài lěng le', vi: 'lạnh quá rồi' },
    ],
    exampleZh: '明天北京会有点儿冷。',
    examplePinyin: 'Míngtiān Běijīng huì yǒudiǎnr lěng.',
    exampleVi: 'Ngày mai Bắc Kinh sẽ hơi lạnh.',
  },
  '下雨': {
    collocations: [
      { zh: '明天会下雨', pinyin: 'míngtiān huì xià yǔ', vi: 'ngày mai sẽ mưa' },
      { zh: '下雨了', pinyin: 'xià yǔ le', vi: 'trời mưa rồi' },
    ],
    exampleZh: '下雨了，我们坐出租车回家吧。',
    examplePinyin: 'Xià yǔ le, wǒmen zuò chūzūchē huí jiā ba.',
    exampleVi: 'Trời mưa rồi, chúng mình đi taxi về nhà nhé.',
  },
  '小姐': {
    collocations: [
      { zh: '王小姐', pinyin: 'Wáng xiǎojiě', vi: 'cô Vương' },
      { zh: '李小姐', pinyin: 'Lǐ xiǎojiě', vi: 'cô Lý' },
    ],
    exampleZh: '李小姐在商店买衣服呢。',
    examplePinyin: 'Lǐ xiǎojiě zài shāngdiàn mǎi yīfu ne.',
    exampleVi: 'Cô Lý đang mua quần áo ở cửa hàng.',
  },
  '来': {
    collocations: [
      { zh: '来我家', pinyin: 'lái wǒ jiā', vi: 'đến nhà tôi' },
      { zh: '来北京', pinyin: 'lái Běijīng', vi: 'đến Bắc Kinh' },
    ],
    exampleZh: '欢迎你来我家玩儿。',
    examplePinyin: 'Huānyíng nǐ lái wǒ jiā wánr.',
    exampleVi: 'Chào mừng bạn đến nhà tôi chơi.',
  },
  '身体': {
    collocations: [
      { zh: '身体很好', pinyin: 'shēntǐ hěn hǎo', vi: 'sức khỏe rất tốt' },
      { zh: '身体不太好', pinyin: 'shēntǐ bú tài hǎo', vi: 'sức khỏe không tốt lắm' },
    ],
    exampleZh: '爷爷奶奶身体都很好。',
    examplePinyin: 'Yéye nǎinai shēntǐ dōu hěn hǎo.',
    exampleVi: 'Ông bà đều rất khỏe mạnh.',
  },
  '爱': {
    collocations: [
      { zh: '爱吃水果', pinyin: 'ài chī shuǐguǒ', vi: 'thích ăn trái cây' },
      { zh: '爱喝茶', pinyin: 'ài hē chá', vi: 'thích uống trà' },
    ],
    exampleZh: '我很爱我的爸爸妈妈。',
    examplePinyin: 'Wǒ hěn ài wǒ de bàba māma.',
    exampleVi: 'Tôi rất yêu bố mẹ của mình.',
  },
  '些': {
    collocations: [
      { zh: '买些水果', pinyin: 'mǎi xiē shuǐguǒ', vi: 'mua ít trái cây' },
      { zh: '一些人', pinyin: 'yìxiē rén', vi: 'một số người' },
    ],
    exampleZh: '我买了些苹果和菜。',
    examplePinyin: 'Wǒ mǎi le xiē píngguǒ hé cài.',
    exampleVi: 'Tôi đã mua một ít táo và rau.',
  },
  '水果': {
    collocations: [
      { zh: '吃水果', pinyin: 'chī shuǐguǒ', vi: 'ăn trái cây' },
      { zh: '买水果', pinyin: 'mǎi shuǐguǒ', vi: 'mua trái cây' },
    ],
    exampleZh: '这些水果都很新鲜。',
    examplePinyin: 'Zhèxiē shuǐguǒ dōu hěn xīnxiān.',
    exampleVi: 'Mấy loại trái cây này đều rất tươi.',
  },
  '水': {
    collocations: [
      { zh: '喝水', pinyin: 'hē shuǐ', vi: 'uống nước' },
      { zh: '一杯水', pinyin: 'yì bēi shuǐ', vi: 'một cốc nước' },
    ],
    exampleZh: '请给我一杯水，谢谢。',
    examplePinyin: 'Qǐng gěi wǒ yì bēi shuǐ, xièxie.',
    exampleVi: 'Làm ơn cho tôi một cốc nước, cảm ơn.',
  },

  // === Bài 13 (10) ===
  '喂': {
    collocations: [
      { zh: '喂，你好', pinyin: 'wèi, nǐ hǎo', vi: 'a-lô, xin chào' },
      { zh: '喂，请问', pinyin: 'wèi, qǐngwèn', vi: 'a-lô, xin hỏi' },
    ],
    exampleZh: '喂，你是大卫吗？',
    examplePinyin: 'Wèi, nǐ shì Dàwèi ma?',
    exampleVi: 'A-lô, bạn là David phải không?',
  },
  '也': {
    collocations: [
      { zh: '也是', pinyin: 'yě shì', vi: 'cũng là' },
      { zh: '我也去', pinyin: 'wǒ yě qù', vi: 'tôi cũng đi' },
    ],
    exampleZh: '她是学生，我也是学生。',
    examplePinyin: 'Tā shì xuésheng, wǒ yě shì xuésheng.',
    exampleVi: 'Cô ấy là học sinh, tôi cũng là học sinh.',
  },
  '学习': {
    collocations: [
      { zh: '学习汉语', pinyin: 'xuéxí Hànyǔ', vi: 'học tiếng Trung' },
      { zh: '努力学习', pinyin: 'nǔlì xuéxí', vi: 'học tập chăm chỉ' },
    ],
    exampleZh: '他每天上午学习汉语。',
    examplePinyin: 'Tā měitiān shàngwǔ xuéxí Hànyǔ.',
    exampleVi: 'Mỗi buổi sáng anh ấy học tiếng Trung.',
  },
  '上午': {
    collocations: [
      { zh: '今天上午', pinyin: 'jīntiān shàngwǔ', vi: 'sáng nay' },
      { zh: '上午九点', pinyin: 'shàngwǔ jiǔ diǎn', vi: '9 giờ sáng' },
    ],
    exampleZh: '昨天上午我在家里看书。',
    examplePinyin: 'Zuótiān shàngwǔ wǒ zài jiā lǐ kàn shū.',
    exampleVi: 'Sáng hôm qua tôi đọc sách ở nhà.',
  },
  '睡觉': {
    collocations: [
      { zh: '去睡觉', pinyin: 'qù shuìjiào', vi: 'đi ngủ' },
      { zh: '在睡觉', pinyin: 'zài shuìjiào', vi: 'đang ngủ' },
    ],
    exampleZh: '晚上十一点我睡觉。',
    examplePinyin: 'Wǎnshang shíyī diǎn wǒ shuìjiào.',
    exampleVi: '11 giờ tối tôi đi ngủ.',
  },
  '电视': {
    collocations: [
      { zh: '看电视', pinyin: 'kàn diànshì', vi: 'xem tivi' },
      { zh: '电视机', pinyin: 'diànshìjī', vi: 'máy tivi' },
    ],
    exampleZh: '爸爸在家里看电视呢。',
    examplePinyin: 'Bàba zài jiā lǐ kàn diànshì ne.',
    exampleVi: 'Bố đang xem tivi ở nhà.',
  },
  '喜欢': {
    collocations: [
      { zh: '喜欢看书', pinyin: 'xǐhuan kàn shū', vi: 'thích đọc sách' },
      { zh: '很喜欢', pinyin: 'hěn xǐhuan', vi: 'rất thích' },
    ],
    exampleZh: '我喜欢喝中国茶。',
    examplePinyin: 'Wǒ xǐhuan hē Zhōngguó chá.',
    exampleVi: 'Tôi thích uống trà Trung Quốc.',
  },
  '给': {
    collocations: [
      { zh: '给我', pinyin: 'gěi wǒ', vi: 'đưa cho tôi' },
      { zh: '给妈妈打电话', pinyin: 'gěi māma dǎ diànhuà', vi: 'gọi điện cho mẹ' },
    ],
    exampleZh: '请给我一本书。',
    examplePinyin: 'Qǐng gěi wǒ yì běn shū.',
    exampleVi: 'Vui lòng đưa cho tôi một quyển sách.',
  },
  '打电话': {
    collocations: [
      { zh: '给老师打电话', pinyin: 'gěi lǎoshī dǎ diànhuà', vi: 'gọi điện cho thầy cô' },
      { zh: '在打电话', pinyin: 'zài dǎ diànhuà', vi: 'đang gọi điện' },
    ],
    exampleZh: '晚上我给你打电话。',
    examplePinyin: 'Wǎnshang wǒ gěi nǐ dǎ diànhuà.',
    exampleVi: 'Buổi tối tôi gọi điện cho bạn nhé.',
  },
  '吧': {
    collocations: [
      { zh: '好吧', pinyin: 'hǎo ba', vi: 'được thôi' },
      { zh: '走吧', pinyin: 'zǒu ba', vi: 'đi thôi' },
    ],
    exampleZh: '我们一起去吃饭吧。',
    examplePinyin: 'Wǒmen yìqǐ qù chī fàn ba.',
    exampleVi: 'Chúng mình cùng đi ăn cơm nhé.',
  },

  // === Bài 14 (16) ===
  '东西': {
    collocations: [
      { zh: '买东西', pinyin: 'mǎi dōngxi', vi: 'mua đồ' },
      { zh: '很多东西', pinyin: 'hěn duō dōngxi', vi: 'rất nhiều đồ' },
    ],
    exampleZh: '桌子上有很多东西。',
    examplePinyin: 'Zhuōzi shàng yǒu hěn duō dōngxi.',
    exampleVi: 'Trên bàn có rất nhiều đồ đạc.',
  },
  '一点儿': {
    collocations: [
      { zh: '一点儿水', pinyin: 'yìdiǎnr shuǐ', vi: 'một chút nước' },
      { zh: '一点儿苹果', pinyin: 'yìdiǎnr píngguǒ', vi: 'một ít táo' },
    ],
    exampleZh: '我会说一点儿汉语。',
    examplePinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ.',
    exampleVi: 'Tôi biết nói một chút tiếng Trung.',
  },
  '苹果': {
    collocations: [
      { zh: '吃苹果', pinyin: 'chī píngguǒ', vi: 'ăn táo' },
      { zh: '买苹果', pinyin: 'mǎi píngguǒ', vi: 'mua táo' },
    ],
    exampleZh: '我买了五个红苹果。',
    examplePinyin: 'Wǒ mǎi le wǔ ge hóng píngguǒ.',
    exampleVi: 'Tôi đã mua năm quả táo đỏ.',
  },
  '看见': {
    collocations: [
      { zh: '看见他', pinyin: 'kànjiàn tā', vi: 'nhìn thấy anh ấy' },
      { zh: '没看见', pinyin: 'méi kànjiàn', vi: 'không nhìn thấy' },
    ],
    exampleZh: '你在商店看见李小姐了吗？',
    examplePinyin: 'Nǐ zài shāngdiàn kànjiàn Lǐ xiǎojiě le ma?',
    exampleVi: 'Bạn có nhìn thấy cô Lý ở cửa hàng không?',
  },
  '先生': {
    collocations: [
      { zh: '王先生', pinyin: 'Wáng xiānsheng', vi: 'ông/anh Vương' },
      { zh: '张先生', pinyin: 'Zhāng xiānsheng', vi: 'ông/anh Trương' },
    ],
    exampleZh: '张先生在医院工作。',
    examplePinyin: 'Zhāng xiānsheng zài yīyuàn gōngzuò.',
    exampleVi: 'Anh Trương làm việc ở bệnh viện.',
  },
  '开': {
    collocations: [
      { zh: '开车', pinyin: 'kāi chē', vi: 'lái xe' },
      { zh: '开门', pinyin: 'kāi mén', vi: 'mở cửa' },
    ],
    exampleZh: '爸爸会开车去医院。',
    examplePinyin: 'Bàba huì kāi chē qù yīyuàn.',
    exampleVi: 'Bố biết lái xe đến bệnh viện.',
  },
  '车': {
    collocations: [
      { zh: '开车', pinyin: 'kāi chē', vi: 'lái xe' },
      { zh: '出租车', pinyin: 'chūzūchē', vi: 'xe taxi' },
    ],
    exampleZh: '学校前面有很多车。',
    examplePinyin: 'Xuéxiào qiánmiàn yǒu hěn duō chē.',
    exampleVi: 'Phía trước trường học có rất nhiều xe.',
  },
  '回来': {
    collocations: [
      { zh: '几点回来', pinyin: 'jǐ diǎn huílai', vi: 'mấy giờ quay về' },
      { zh: '明天回来', pinyin: 'míngtiān huílai', vi: 'ngày mai quay về' },
    ],
    exampleZh: '妈妈二十分钟后回来。',
    examplePinyin: 'Māma èrshí fēnzhōng hòu huílai.',
    exampleVi: 'Mẹ sẽ quay về sau 20 phút nữa.',
  },
  '分钟': {
    collocations: [
      { zh: '十分钟', pinyin: 'shí fēnzhōng', vi: '10 phút' },
      { zh: '三十分钟后', pinyin: 'sānshí fēnzhōng hòu', vi: 'sau 30 phút' },
    ],
    exampleZh: '我走十分钟就到学校。',
    examplePinyin: 'Wǒ zǒu shí fēnzhōng jiù dào xuéxiào.',
    exampleVi: 'Tôi đi bộ 10 phút là đến trường.',
  },
  '后': {
    collocations: [
      { zh: '三天后', pinyin: 'sān tiān hòu', vi: 'sau ba ngày' },
      { zh: '五分钟后', pinyin: 'wǔ fēnzhōng hòu', vi: 'sau năm phút' },
    ],
    exampleZh: '下午两点后我在家。',
    examplePinyin: 'Xiàwǔ liǎng diǎn hòu wǒ zài jiā.',
    exampleVi: 'Sau 2 giờ chiều tôi ở nhà.',
  },
  '衣服': {
    collocations: [
      { zh: '买衣服', pinyin: 'mǎi yīfu', vi: 'mua quần áo' },
      { zh: '漂亮衣服', pinyin: 'piàoliang yīfu', vi: 'quần áo đẹp' },
    ],
    exampleZh: '姐姐买了很多新衣服。',
    examplePinyin: 'Jiějie mǎi le hěn duō xīn yīfu.',
    exampleVi: 'Chị gái đã mua rất nhiều quần áo mới.',
  },
  '漂亮': {
    collocations: [
      { zh: '很漂亮', pinyin: 'hěn piàoliang', vi: 'rất đẹp' },
      { zh: '真漂亮啊', pinyin: 'zhēn piàoliang a', vi: 'đẹp quá đi mất' },
    ],
    exampleZh: '你的新杯子很漂亮。',
    examplePinyin: 'Nǐ de xīn bēizi hěn piàoliang.',
    exampleVi: 'Cái cốc mới của bạn rất đẹp.',
  },
  '啊': {
    collocations: [
      { zh: '好啊', pinyin: 'hǎo a', vi: 'được đấy' },
      { zh: '真漂亮啊', pinyin: 'zhēn piàoliang a', vi: 'thật đẹp à' },
    ],
    exampleZh: '今天的苹果真甜啊！',
    examplePinyin: 'Jīntiān de píngguǒ zhēn tián a!',
    exampleVi: 'Táo hôm nay ngọt thật đấy!',
  },
  '少': {
    collocations: [
      { zh: '不少', pinyin: 'bùshǎo', vi: 'không ít, khá nhiều' },
      { zh: '少一点儿', pinyin: 'shǎo yìdiǎnr', vi: 'ít hơn một chút' },
    ],
    exampleZh: '他买了不少衣服。',
    examplePinyin: 'Tā mǎi le bùshǎo yīfu.',
    exampleVi: 'Anh ấy đã mua không ít quần áo.',
  },
  '这些': {
    collocations: [
      { zh: '这些衣服', pinyin: 'zhèxiē yīfu', vi: 'những bộ quần áo này' },
      { zh: '这些水果', pinyin: 'zhèxiē shuǐguǒ', vi: 'những loại trái cây này' },
    ],
    exampleZh: '这些书都是我的。',
    examplePinyin: 'Zhèxiē shū dōu shì wǒ de.',
    exampleVi: 'Những quyển sách này đều là của tôi.',
  },
  '都': {
    collocations: [
      { zh: '都是', pinyin: 'dōu shì', vi: 'đều là' },
      { zh: '都很好', pinyin: 'dōu hěn hǎo', vi: 'đều rất tốt' },
    ],
    exampleZh: '我们都喜欢学汉语。',
    examplePinyin: 'Wǒmen dōu xǐhuan xué Hànyǔ.',
    exampleVi: 'Chúng tôi đều thích học tiếng Trung.',
  },

  // === Bài 15 (9) ===
  '认识': {
    collocations: [
      { zh: '认识你', pinyin: 'rènshi nǐ', vi: 'quen biết bạn' },
      { zh: '很高兴认识你', pinyin: 'hěn gāoxìng rènshi nǐ', vi: 'rất vui được quen bạn' },
    ],
    exampleZh: '我们在北京认识的。',
    examplePinyin: 'Wǒmen zài Běijīng rènshi de.',
    exampleVi: 'Chúng tôi quen nhau ở Bắc Kinh.',
  },
  '年': {
    collocations: [
      { zh: '今年', pinyin: 'jīnnián', vi: 'năm nay' },
      { zh: '去年', pinyin: 'qùnián', vi: 'năm ngoái' },
    ],
    exampleZh: '我是二零二四年来的。',
    examplePinyin: 'Wǒ shì èr líng èr sì nián lái de.',
    exampleVi: 'Tôi đến đây vào năm 2024.',
  },
  '大学': {
    collocations: [
      { zh: '上大学', pinyin: 'shàng dàxué', vi: 'học đại học' },
      { zh: '大学同学', pinyin: 'dàxué tóngxué', vi: 'bạn học đại học' },
    ],
    exampleZh: '他在中国上大学。',
    examplePinyin: 'Tā zài Zhōngguó shàng dàxué.',
    exampleVi: 'Anh ấy học đại học ở Trung Quốc.',
  },
  '饭店': {
    collocations: [
      { zh: '去饭店', pinyin: 'qù fàndiàn', vi: 'đi nhà hàng' },
      { zh: '大饭店', pinyin: 'dà fàndiàn', vi: 'nhà hàng lớn / khách sạn lớn' },
    ],
    exampleZh: '晚上我们去饭店吃饭。',
    examplePinyin: 'Wǎnshang wǒmen qù fàndiàn chī fàn.',
    exampleVi: 'Buổi tối chúng tôi đi nhà hàng ăn cơm.',
  },
  '出租车': {
    collocations: [
      { zh: '坐出租车', pinyin: 'zuò chūzūchē', vi: 'đi xe taxi' },
      { zh: '叫出租车', pinyin: 'jiào chūzūchē', vi: 'gọi xe taxi' },
    ],
    exampleZh: '下雨了，我们坐出租车吧。',
    examplePinyin: 'Xià yǔ le, wǒmen zuò chūzūchē ba.',
    exampleVi: 'Trời mưa rồi, chúng mình đi taxi nhé.',
  },
  '一起': {
    collocations: [
      { zh: '一起去', pinyin: 'yìqǐ qù', vi: 'cùng đi' },
      { zh: '一起吃饭', pinyin: 'yìqǐ chī fàn', vi: 'cùng ăn cơm' },
    ],
    exampleZh: '我们一起去学校看书。',
    examplePinyin: 'Wǒmen yìqǐ qù xuéxiào kàn shū.',
    exampleVi: 'Chúng tôi cùng đến trường đọc sách.',
  },
  '高兴': {
    collocations: [
      { zh: '很高兴', pinyin: 'hěn gāoxìng', vi: 'rất vui' },
      { zh: '高兴极了', pinyin: 'gāoxìng jí le', vi: 'vui quá trời' },
    ],
    exampleZh: '认识你我很高兴！',
    examplePinyin: 'Rènshi nǐ wǒ hěn gāoxìng!',
    exampleVi: 'Quen biết bạn tôi rất vui!',
  },
  '听': {
    collocations: [
      { zh: '听我说', pinyin: 'tīng wǒ shuō', vi: 'nghe tôi nói' },
      { zh: '好听', pinyin: 'hǎotīng', vi: 'dễ nghe, hay' },
    ],
    exampleZh: '请大家认真听老师说。',
    examplePinyin: 'Qǐng dàjiā rènzhēn tīng lǎoshī shuō.',
    exampleVi: 'Mời mọi người chăm chú nghe thầy cô nói.',
  },
  '飞机': {
    collocations: [
      { zh: '坐飞机', pinyin: 'zuò fēijī', vi: 'đi máy bay' },
      { zh: '飞机场', pinyin: 'fēijīchǎng', vi: 'sân bay' },
    ],
    exampleZh: '爸爸明天坐飞机回北京。',
    examplePinyin: 'Bàba míngtiān zuò fēijī huí Běijīng.',
    exampleVi: 'Bố ngày mai đi máy bay về Bắc Kinh.',
  },
};
