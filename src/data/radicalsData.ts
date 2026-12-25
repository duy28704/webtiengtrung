import type { RadicalCategory, RadicalEntry } from '../types';

export const RADICAL_CATEGORIES: { id: RadicalCategory; label: string; short: string }[] = [
  { id: 'human', label: 'Con người & Quan hệ', short: 'Con người' },
  { id: 'body', label: 'Cơ thể & Giác quan', short: 'Cơ thể' },
  { id: 'nature', label: 'Thiên nhiên & Thời tiết', short: 'Thiên nhiên' },
  { id: 'animals_plants', label: 'Động vật & Cây cối', short: 'Động thực vật' },
  { id: 'action', label: 'Hành động & Di chuyển', short: 'Hành động' },
  { id: 'objects_home', label: 'Nhà cửa, Đồ vật & Công cụ', short: 'Nhà cửa & Đồ' },
  { id: 'mind_speech', label: 'Lời nói, Tâm trí & Đời sống', short: 'Tâm trí & Lời' },
  { id: 'number_abstract', label: 'Số đếm, Hình dáng & Khác', short: 'Số & Khác' },
];

/**
 * Trọn bộ 214 bộ thủ kèm biến thể chữ Giản thể phổ biến.
 * QUY TẮC: Toàn bộ tên và giải nghĩa dùng tiếng Việt thuần trực quan,
 * KHÔNG dùng tên gọi Hán Việt, luôn ưu tiên dạng Giản thể + Pinyin có dấu.
 */
export const RADICALS_214: RadicalEntry[] = [
  // 1 nét (6)
  { id: 1, glyph: '一', variants: [], nameVi: 'Bộ Một (nét ngang)', pinyin: 'yī', strokes: 1, category: 'number_abstract', meaningVi: 'số một, nét ngang, mặt đất hoặc bầu trời', position: 'trên, dưới hoặc giữa', isCore: true, practiceChar: '一' },
  { id: 2, glyph: '丨', variants: [], nameVi: 'Bộ Nét sổ', pinyin: 'shù', strokes: 1, category: 'number_abstract', meaningVi: 'nét thẳng đứng, nối từ trên xuống dưới', position: 'giữa hoặc hai bên', isCore: false, practiceChar: '中' },
  { id: 3, glyph: '丶', variants: [], nameVi: 'Bộ Dấu chấm', pinyin: 'diǎn', strokes: 1, category: 'number_abstract', meaningVi: 'điểm nhỏ, giọt nước, dấu nhấn', position: 'trên đầu hoặc bên cạnh', isCore: false, practiceChar: '主' },
  { id: 4, glyph: '丿', variants: [], nameVi: 'Bộ Nét phẩy', pinyin: 'piě', strokes: 1, category: 'number_abstract', meaningVi: 'nét xiên chéo xuống bên trái', position: 'trên hoặc trái', isCore: false, practiceChar: '人' },
  { id: 5, glyph: '乙', variants: ['乚', '乛'], nameVi: 'Bộ Nét cong gập', pinyin: 'yǐ', strokes: 1, category: 'number_abstract', meaningVi: 'dáng uốn cong, thứ hai trong bảng thứ tự', position: 'dưới hoặc bên phải', isCore: false, practiceChar: '乙' },
  { id: 6, glyph: '亅', variants: [], nameVi: 'Bộ Nét sổ móc', pinyin: 'gōu', strokes: 1, category: 'number_abstract', meaningVi: 'nét thẳng kéo xuống rồi hất móc nhỏ sang trái', position: 'giữa hoặc phải', isCore: false, practiceChar: '小' },

  // 2 nét (23)
  { id: 7, glyph: '二', variants: [], nameVi: 'Bộ Hai', pinyin: 'èr', strokes: 2, category: 'number_abstract', meaningVi: 'số hai, trời và đất', position: 'trên hoặc toàn chữ', isCore: true, practiceChar: '二' },
  { id: 8, glyph: '亠', variants: [], nameVi: 'Bộ Nắp trên', pinyin: 'tóu', strokes: 2, category: 'objects_home', meaningVi: 'mái che phía trên cùng của chữ', position: 'trên cùng', isCore: true, practiceChar: '六' },
  { id: 9, glyph: '人', variants: ['亻', '𠆢'], nameVi: 'Bộ Người', pinyin: 'rén', strokes: 2, category: 'human', meaningVi: 'con người, nhân vật, hành động của người', position: 'trái (亻), trên (𠆢) hoặc đứng riêng', isCore: true, practiceChar: '人' },
  { id: 10, glyph: '儿', variants: [], nameVi: 'Bộ Trẻ em / Đôi chân', pinyin: 'ér', strokes: 2, category: 'human', meaningVi: 'đứa trẻ, đôi chân người đang bước', position: 'dưới cùng', isCore: true, practiceChar: '儿' },
  { id: 11, glyph: '入', variants: [], nameVi: 'Bộ Đi vào', pinyin: 'rù', strokes: 2, category: 'action', meaningVi: 'bước vào bên trong, nhập vào', position: 'trên hoặc toàn chữ', isCore: false, practiceChar: '入' },
  { id: 12, glyph: '八', variants: ['丷'], nameVi: 'Bộ Tám / Tách đôi', pinyin: 'bā', strokes: 2, category: 'number_abstract', meaningVi: 'số tám, hình tách ra hai phía', position: 'trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '八' },
  { id: 13, glyph: '冂', variants: [], nameVi: 'Bộ Khung mở dưới', pinyin: 'jiōng', strokes: 2, category: 'objects_home', meaningVi: 'vùng đất rộng, khung bao ba phía trên–trái–phải', position: 'bao ngoài từ phía trên', isCore: true, practiceChar: '同' },
  { id: 14, glyph: '冖', variants: [], nameVi: 'Bộ Khăn trùm', pinyin: 'mì', strokes: 2, category: 'objects_home', meaningVi: 'tấm vải phủ lên trên đồ vật', position: 'trên đầu', isCore: false, practiceChar: '写' },
  { id: 15, glyph: '冫', variants: [], nameVi: 'Bộ Băng lạnh', pinyin: 'bīng', strokes: 2, category: 'nature', meaningVi: 'nước đá, giá rét, cảm giác lạnh lẽo', position: 'bên trái', isCore: true, practiceChar: '冷' },
  { id: 16, glyph: '几', variants: [], nameVi: 'Bộ Bàn thấp', pinyin: 'jī', strokes: 2, category: 'objects_home', meaningVi: 'chiếc bàn nhỏ, ghế đẩu, chữ "mấy"', position: 'phải, bao ngoài hoặc đứng riêng', isCore: true, practiceChar: '几' },
  { id: 17, glyph: '凵', variants: [], nameVi: 'Bộ Khung mở trên', pinyin: 'kǎn', strokes: 2, category: 'objects_home', meaningVi: 'cái hố, khung chứa đồ mở miệng phía trên', position: 'bao dưới', isCore: false, practiceChar: '出' },
  { id: 18, glyph: '刀', variants: ['刂', '⺈'], nameVi: 'Bộ Dao', pinyin: 'dāo', strokes: 2, category: 'objects_home', meaningVi: 'con dao, lưỡi cắt, hành động cắt chia', position: 'phải (刂), dưới hoặc đứng riêng', isCore: true, practiceChar: '刀' },
  { id: 19, glyph: '力', variants: [], nameVi: 'Bộ Sức lực', pinyin: 'lì', strokes: 2, category: 'action', meaningVi: 'sức mạnh, nỗ lực, lao động nặng nhọc', position: 'phải, dưới hoặc đứng riêng', isCore: true, practiceChar: '力' },
  { id: 20, glyph: '勹', variants: [], nameVi: 'Bộ Ôm bọc', pinyin: 'bāo', strokes: 2, category: 'action', meaningVi: 'dáng người cúi xuống ôm gọn vật vào lòng', position: 'bao phía trên–phải', isCore: false, practiceChar: '包' },
  { id: 21, glyph: '匕', variants: [], nameVi: 'Bộ Thìa / Muỗng', pinyin: 'bǐ', strokes: 2, category: 'objects_home', meaningVi: 'chiếc thìa xúc thức ăn hoặc dao găm nhỏ', position: 'phải hoặc dưới', isCore: false, practiceChar: '北' },
  { id: 22, glyph: '匚', variants: [], nameVi: 'Bộ Hộp mở phải', pinyin: 'fāng', strokes: 2, category: 'objects_home', meaningVi: 'chiếc hộp gỗ đựng đồ mở sang bên phải', position: 'bao ba phía trái–trên–dưới', isCore: false, practiceChar: '区' },
  { id: 23, glyph: '匸', variants: [], nameVi: 'Bộ Ngăn che giấu', pinyin: 'xǐ', strokes: 2, category: 'objects_home', meaningVi: 'chỗ cất giấu đồ vật kín đáo', position: 'bao trái', isCore: false, practiceChar: '匹' },
  { id: 24, glyph: '十', variants: [], nameVi: 'Bộ Mười', pinyin: 'shí', strokes: 2, category: 'number_abstract', meaningVi: 'số mười, trọn vẹn đủ đầy', position: 'trái, trên hoặc đứng riêng', isCore: true, practiceChar: '十' },
  { id: 25, glyph: '卜', variants: [], nameVi: 'Bộ Xem quẻ', pinyin: 'bǔ', strokes: 2, category: 'mind_speech', meaningVi: 'vết nứt khi dự đoán thời tiết, sự việc', position: 'trên, dưới hoặc phải', isCore: false, practiceChar: '外' },
  { id: 26, glyph: '卩', variants: ['㔾'], nameVi: 'Bộ Con dấu / Quỳ gối', pinyin: 'jié', strokes: 2, category: 'human', meaningVi: 'người ngồi quỳ, dấu ấn hoặc đốt tre', position: 'phải hoặc dưới', isCore: false, practiceChar: '卫' },
  { id: 27, glyph: '厂', variants: [], nameVi: 'Bộ Vách đá / Nhà xưởng', pinyin: 'chǎng', strokes: 2, category: 'nature', meaningVi: 'sườn núi có mái đá che, xưởng sản xuất', position: 'bao trên–trái', isCore: true, practiceChar: '厂' },
  { id: 28, glyph: '厶', variants: [], nameVi: 'Bộ Riêng tư', pinyin: 'sī', strokes: 2, category: 'mind_speech', meaningVi: 'cái của riêng mình, sự khép kín', position: 'dưới hoặc trên', isCore: false, practiceChar: '去' },
  { id: 29, glyph: '又', variants: [], nameVi: 'Bộ Bàn tay phải', pinyin: 'yòu', strokes: 2, category: 'body', meaningVi: 'bàn tay cầm nắm, lặp lại lần nữa', position: 'phải, dưới hoặc đứng riêng', isCore: true, practiceChar: '又' },

  // 3 nét (31)
  { id: 30, glyph: '口', variants: [], nameVi: 'Bộ Miệng', pinyin: 'kǒu', strokes: 3, category: 'body', meaningVi: 'cái miệng, ăn uống, nói năng, âm thanh', position: 'trái, trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '口' },
  { id: 31, glyph: '囗', variants: [], nameVi: 'Bộ Khung vây kín', pinyin: 'wéi', strokes: 3, category: 'objects_home', meaningVi: 'bức tường bao quanh kín bốn phía', position: 'bao toàn bộ bên ngoài', isCore: true, practiceChar: '国' },
  { id: 32, glyph: '土', variants: [], nameVi: 'Bộ Đất', pinyin: 'tǔ', strokes: 3, category: 'nature', meaningVi: 'đất đai, mặt đất, xây dựng, nơi chốn', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '土' },
  { id: 33, glyph: '士', variants: [], nameVi: 'Bộ Người có học', pinyin: 'shì', strokes: 3, category: 'human', meaningVi: 'người học thức, người lính, người tài', position: 'trên, dưới hoặc đứng riêng', isCore: false, practiceChar: '士' },
  { id: 34, glyph: '夂', variants: [], nameVi: 'Bộ Bước chậm', pinyin: 'zhǐ', strokes: 3, category: 'action', meaningVi: 'bàn chân bước chầm chậm phía sau', position: 'trên hoặc dưới', isCore: false, practiceChar: '冬' },
  { id: 35, glyph: '夊', variants: [], nameVi: 'Bộ Bước đi kéo dài', pinyin: 'suī', strokes: 3, category: 'action', meaningVi: 'đi lại từ tốn, lê bước', position: 'dưới cùng', isCore: false, practiceChar: '夏' },
  { id: 36, glyph: '夕', variants: [], nameVi: 'Bộ Chiều tối', pinyin: 'xī', strokes: 3, category: 'nature', meaningVi: 'trăng lưỡi liềm lúc hoàng hôn, ban đêm', position: 'trái, trên hoặc đứng riêng', isCore: true, practiceChar: '夕' },
  { id: 37, glyph: '大', variants: [], nameVi: 'Bộ To lớn', pinyin: 'dà', strokes: 3, category: 'human', meaningVi: 'người dang tay chân thể hiện sự rộng lớn', position: 'trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '大' },
  { id: 38, glyph: '女', variants: [], nameVi: 'Bộ Phụ nữ', pinyin: 'nǚ', strokes: 3, category: 'human', meaningVi: 'người nữ, gia đình, vẻ đẹp dịu dàng', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '女' },
  { id: 39, glyph: '子', variants: ['孑'], nameVi: 'Bộ Con cái', pinyin: 'zǐ', strokes: 3, category: 'human', meaningVi: 'đứa bé, con trai, hạt giống nhỏ', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '子' },
  { id: 40, glyph: '宀', variants: [], nameVi: 'Bộ Mái nhà', pinyin: 'mián', strokes: 3, category: 'objects_home', meaningVi: 'ngôi nhà có mái che, gia đình, chốn ở', position: 'trên cùng', isCore: true, practiceChar: '家' },
  { id: 41, glyph: '寸', variants: [], nameVi: 'Bộ Đơn vị đo / Cổ tay', pinyin: 'cùn', strokes: 3, category: 'number_abstract', meaningVi: 'tấc ngắn, đo lường, phép tắc chuẩn mực', position: 'phải, dưới hoặc đứng riêng', isCore: true, practiceChar: '寸' },
  { id: 42, glyph: '小', variants: ['⺌', '⺍'], nameVi: 'Bộ Nhỏ bé', pinyin: 'xiǎo', strokes: 3, category: 'number_abstract', meaningVi: 'ít ỏi, nhỏ nhắn, bé xíu', position: 'trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '小' },
  { id: 43, glyph: '尢', variants: ['尣'], nameVi: 'Bộ Chân yếu', pinyin: 'wāng', strokes: 3, category: 'body', meaningVi: 'bàn chân cong, dáng đi khập khiễng', position: 'bao trái–dưới', isCore: false, practiceChar: '就' },
  { id: 44, glyph: '尸', variants: [], nameVi: 'Bộ Thân người nằm / Ngồi', pinyin: 'shī', strokes: 3, category: 'body', meaningVi: 'dáng thân người ngồi, liên quan tới nơi ở, đuôi', position: 'bao trên–trái', isCore: true, practiceChar: '屋' },
  { id: 45, glyph: '屮', variants: [], nameVi: 'Bộ Mầm non', pinyin: 'chè', strokes: 3, category: 'animals_plants', meaningVi: 'chồi cây mới nhú khỏi mặt đất', position: 'trên hoặc dưới', isCore: false, practiceChar: '屯' },
  { id: 46, glyph: '山', variants: [], nameVi: 'Bộ Núi', pinyin: 'shān', strokes: 3, category: 'nature', meaningVi: 'ngọn núi, địa hình cao, hang đá', position: 'trái, trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '山' },
  { id: 47, glyph: '川', variants: ['巛'], nameVi: 'Bộ Dòng sông', pinyin: 'chuān', strokes: 3, category: 'nature', meaningVi: 'ba dòng nước chảy song song, sông ngòi', position: 'trên hoặc đứng riêng', isCore: false, practiceChar: '川' },
  { id: 48, glyph: '工', variants: [], nameVi: 'Bộ Công việc / Thước thợ', pinyin: 'gōng', strokes: 3, category: 'action', meaningVi: 'nghề nghiệp, chế tạo, kỹ thuật', position: 'trái, trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '工' },
  { id: 49, glyph: '己', variants: ['已', '巳'], nameVi: 'Bộ Bản thân', pinyin: 'jǐ', strokes: 3, category: 'human', meaningVi: 'chính mình, sợi dây cuộn tròn', position: 'dưới, phải hoặc đứng riêng', isCore: false, practiceChar: '己' },
  { id: 50, glyph: '巾', variants: [], nameVi: 'Bộ Khăn vải', pinyin: 'jīn', strokes: 3, category: 'objects_home', meaningVi: 'khăn lau, tấm vải, cờ, mũ vải', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '巾' },
  { id: 51, glyph: '干', variants: [], nameVi: 'Bộ Cái chày / Khô ráo', pinyin: 'gān', strokes: 3, category: 'objects_home', meaningVi: 'làm việc, khô, lá chắn bảo vệ', position: 'phải hoặc đứng riêng', isCore: true, practiceChar: '干' },
  { id: 52, glyph: '幺', variants: ['乡'], nameVi: 'Bộ Sợi nhỏ / Bé út', pinyin: 'yāo', strokes: 3, category: 'number_abstract', meaningVi: 'sợi tơ rất mảnh, điều nhỏ bé nhất', position: 'trái hoặc trên', isCore: false, practiceChar: '幼' },
  { id: 53, glyph: '广', variants: [], nameVi: 'Bộ Mái hiên nhà', pinyin: 'guǎng', strokes: 3, category: 'objects_home', meaningVi: 'ngôi nhà rộng, gian phòng, cửa hàng', position: 'bao trên–trái', isCore: true, practiceChar: '店' },
  { id: 54, glyph: '廴', variants: [], nameVi: 'Bộ Bước dài', pinyin: 'yǐn', strokes: 3, category: 'action', meaningVi: 'bước chân dài đi tới trước, xây dựng', position: 'bao trái–dưới', isCore: false, practiceChar: '建' },
  { id: 55, glyph: '廾', variants: [], nameVi: 'Bộ Hai tay chắp nâng', pinyin: 'gǒng', strokes: 3, category: 'body', meaningVi: 'đôi bàn tay cùng nâng đỡ vật lên', position: 'dưới cùng', isCore: false, practiceChar: '开' },
  { id: 56, glyph: '弋', variants: [], nameVi: 'Bộ Mũi tên dây', pinyin: 'yì', strokes: 3, category: 'objects_home', meaningVi: 'mũi tên có buộc dây, cây cọc đóng xuống đất', position: 'bao trên–phải', isCore: false, practiceChar: '式' },
  { id: 57, glyph: '弓', variants: [], nameVi: 'Bộ Cái cung', pinyin: 'gōng', strokes: 3, category: 'objects_home', meaningVi: 'cánh cung uốn cong, lực căng đàn hồi', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '弓' },
  { id: 58, glyph: '彐', variants: ['彑', '⺕'], nameVi: 'Bộ Mõm lợn / Bàn tay ngang', pinyin: 'jì', strokes: 3, category: 'animals_plants', meaningVi: 'phần đầu con vật hoặc dáng bàn tay cầm chổi', position: 'trên, giữa hoặc phải', isCore: false, practiceChar: '当' },
  { id: 59, glyph: '彡', variants: [], nameVi: 'Bộ Ba nét trang trí', pinyin: 'shān', strokes: 3, category: 'body', meaningVi: 'hoa văn, tia sáng, chòm tóc hoặc râu đẹp', position: 'bên phải', isCore: false, practiceChar: '影' },
  { id: 60, glyph: '彳', variants: [], nameVi: 'Bộ Bước đi ngắn', pinyin: 'chì', strokes: 3, category: 'action', meaningVi: 'bước chân đi lại trên đường phố', position: 'bên trái', isCore: true, practiceChar: '很' },

  // 4 nét (34)
  { id: 61, glyph: '心', variants: ['忄', '⺗'], nameVi: 'Bộ Tim / Cảm xúc', pinyin: 'xīn', strokes: 4, category: 'mind_speech', meaningVi: 'trái tim, suy nghĩ, tình cảm vui buồn', position: 'trái (忄), dưới (心/⺗) hoặc đứng riêng', isCore: true, practiceChar: '心' },
  { id: 62, glyph: '戈', variants: [], nameVi: 'Bộ Cây giáo', pinyin: 'gē', strokes: 4, category: 'objects_home', meaningVi: 'vũ khí dài thời xưa, chiến đấu, bảo vệ', position: 'bên phải hoặc bao trên–phải', isCore: true, practiceChar: '我' },
  { id: 63, glyph: '戶', variants: ['户', '戸'], nameVi: 'Bộ Cánh cửa một bên', pinyin: 'hù', strokes: 4, category: 'objects_home', meaningVi: 'cánh cửa nhà, hộ gia đình', position: 'bao trên–trái hoặc đứng riêng', isCore: true, practiceChar: '户' },
  { id: 64, glyph: '手', variants: ['扌', '龵'], nameVi: 'Bộ Tay', pinyin: 'shǒu', strokes: 4, category: 'action', meaningVi: 'bàn tay và các động tác cầm, nắm, đánh, kéo', position: 'trái (扌), dưới hoặc đứng riêng', isCore: true, practiceChar: '手' },
  { id: 65, glyph: '支', variants: [], nameVi: 'Bộ Cành nhánh', pinyin: 'zhī', strokes: 4, category: 'animals_plants', meaningVi: 'nhánh cây, nâng đỡ, phân nhánh', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '支' },
  { id: 66, glyph: '攴', variants: ['攵'], nameVi: 'Bộ Tay gõ nhẹ', pinyin: 'pū', strokes: 4, category: 'action', meaningVi: 'tay cầm que gõ, hành động dạy bảo hoặc sửa đổi', position: 'bên phải (攵)', isCore: true, practiceChar: '文' },
  { id: 67, glyph: '文', variants: [], nameVi: 'Bộ Chữ viết / Văn hóa', pinyin: 'wén', strokes: 4, category: 'mind_speech', meaningVi: 'nét vẽ hoa văn, ngôn ngữ viết, học vấn', position: 'trái, trên hoặc đứng riêng', isCore: true, practiceChar: '文' },
  { id: 68, glyph: '斗', variants: [], nameVi: 'Bộ Cái đấu đong', pinyin: 'dǒu', strokes: 4, category: 'objects_home', meaningVi: 'dụng cụ đong gạo, đồ dùng có cán dài', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '料' },
  { id: 69, glyph: '斤', variants: [], nameVi: 'Bộ Cái rìu / Đơn vị cân', pinyin: 'jīn', strokes: 4, category: 'objects_home', meaningVi: 'lưỡi rìu chặt gỗ, đơn vị nửa kilôgam', position: 'phải hoặc đứng riêng', isCore: true, practiceChar: '新' },
  { id: 70, glyph: '方', variants: [], nameVi: 'Bộ Phương hướng / Hình vuông', pinyin: 'fāng', strokes: 4, category: 'number_abstract', meaningVi: 'hình vuông, hướng đi, cách thức', position: 'trái hoặc đứng riêng', isCore: true, practiceChar: '方' },
  { id: 71, glyph: '无', variants: ['旡'], nameVi: 'Bộ Không có', pinyin: 'wú', strokes: 4, category: 'number_abstract', meaningVi: 'trạng thái trống rỗng, phủ định', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '无' },
  { id: 72, glyph: '日', variants: [], nameVi: 'Bộ Mặt trời / Ngày', pinyin: 'rì', strokes: 4, category: 'nature', meaningVi: 'mặt trời, ánh sáng, ngày tháng, thời gian', position: 'trái, trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '日' },
  { id: 73, glyph: '曰', variants: [], nameVi: 'Bộ Nói rằng', pinyin: 'yuē', strokes: 4, category: 'mind_speech', meaningVi: 'miệng mở hơi thốt ra lời nói (dẹt ngang hơn 日)', position: 'trên, giữa hoặc dưới', isCore: false, practiceChar: '书' },
  { id: 74, glyph: '月', variants: ['⺝'], nameVi: 'Bộ Mặt trăng / Tháng', pinyin: 'yuè', strokes: 4, category: 'nature', meaningVi: 'mặt trăng, tháng trong năm (dễ nhầm với ⺼ chỉ thịt)', position: 'trái, phải hoặc đứng riêng', isCore: true, practiceChar: '月' },
  { id: 75, glyph: '木', variants: [], nameVi: 'Bộ Cây gỗ', pinyin: 'mù', strokes: 4, category: 'animals_plants', meaningVi: 'cây cối, đồ làm bằng gỗ, thực vật thân gỗ', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '木' },
  { id: 76, glyph: '欠', variants: [], nameVi: 'Bộ Ngáp / Thiếu hụt', pinyin: 'qiàn', strokes: 4, category: 'body', meaningVi: 'người há miệng thổi hơi, còn thiếu', position: 'bên phải', isCore: true, practiceChar: '欢' },
  { id: 77, glyph: '止', variants: [], nameVi: 'Bộ Dừng lại / Bàn chân', pinyin: 'zhǐ', strokes: 4, category: 'action', meaningVi: 'bàn chân đứng yên, ngừng lại', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '止' },
  { id: 78, glyph: '歹', variants: ['歺'], nameVi: 'Bộ Xương tàn / Xấu xa', pinyin: 'dǎi', strokes: 4, category: 'body', meaningVi: 'sự hư hỏng, điều xấu, cái chết', position: 'bên trái', isCore: false, practiceChar: '死' },
  { id: 79, glyph: '殳', variants: [], nameVi: 'Bộ Gậy đánh', pinyin: 'shū', strokes: 4, category: 'objects_home', meaningVi: 'tay cầm cây gậy dài đập xuống', position: 'bên phải', isCore: false, practiceChar: '段' },
  { id: 80, glyph: '毋', variants: ['母'], nameVi: 'Bộ Đừng / Người mẹ', pinyin: 'mǔ', strokes: 4, category: 'human', meaningVi: 'người mẹ sinh thành hoặc ý nhắc "đừng làm"', position: 'trên, dưới hoặc đứng riêng', isCore: false, practiceChar: '母' },
  { id: 81, glyph: '比', variants: [], nameVi: 'Bộ So sánh', pinyin: 'bǐ', strokes: 4, category: 'number_abstract', meaningVi: 'hai người đứng cạnh nhau để so sánh', position: 'trên, dưới hoặc đứng riêng', isCore: false, practiceChar: '比' },
  { id: 82, glyph: '毛', variants: [], nameVi: 'Bộ Lông tóc', pinyin: 'máo', strokes: 4, category: 'body', meaningVi: 'lông thú, tóc, đồ dệt bằng len dạ', position: 'dưới hoặc đứng riêng', isCore: false, practiceChar: '毛' },
  { id: 83, glyph: '氏', variants: [], nameVi: 'Bộ Dòng họ', pinyin: 'shì', strokes: 4, category: 'human', meaningVi: 'họ tộc, danh xưng của gia đình', position: 'dưới hoặc đứng riêng', isCore: false, practiceChar: '氏' },
  { id: 84, glyph: '气', variants: [], nameVi: 'Bộ Hơi khí', pinyin: 'qì', strokes: 4, category: 'nature', meaningVi: 'không khí, làn hơi bay lên, thời tiết', position: 'bao trên–phải', isCore: true, practiceChar: '气' },
  { id: 85, glyph: '水', variants: ['氵', '氺'], nameVi: 'Bộ Nước', pinyin: 'shuǐ', strokes: 4, category: 'nature', meaningVi: 'dòng nước, sông biển, chất lỏng, thời tiết mưa ẩm', position: 'trái (氵), dưới hoặc đứng riêng', isCore: true, practiceChar: '水' },
  { id: 86, glyph: '火', variants: ['灬'], nameVi: 'Bộ Lửa', pinyin: 'huǒ', strokes: 4, category: 'nature', meaningVi: 'ngọn lửa, hơi nóng, nấu nướng, ánh sáng rực', position: 'trái (火), dưới (灬) hoặc đứng riêng', isCore: true, practiceChar: '火' },
  { id: 87, glyph: '爪', variants: ['爫'], nameVi: 'Bộ Móng vuốt / Bàn tay úp', pinyin: 'zhǎo', strokes: 4, category: 'body', meaningVi: 'bàn tay úp xuống cầm nắm, vuốt chim thú', position: 'trên cùng (爫) hoặc đứng riêng', isCore: false, practiceChar: '爱' },
  { id: 88, glyph: '父', variants: [], nameVi: 'Bộ Cha', pinyin: 'fù', strokes: 4, category: 'human', meaningVi: 'người cha, người đàn ông lớn tuổi trong nhà', position: 'trên cùng hoặc đứng riêng', isCore: false, practiceChar: '爸' },
  { id: 89, glyph: '爻', variants: [], nameVi: 'Bộ Nét đan chéo', pinyin: 'yáo', strokes: 4, category: 'number_abstract', meaningVi: 'các vạch giao nhau dùng trong ký hiệu cổ', position: 'trái hoặc trên', isCore: false, practiceChar: '学' },
  { id: 90, glyph: '丬', variants: ['爿'], nameVi: 'Bộ Mảnh ván trái', pinyin: 'qiáng', strokes: 4, category: 'objects_home', meaningVi: 'nửa thân cây gỗ xẻ ra làm giường, tường', position: 'bên trái', isCore: false, practiceChar: '将' },
  { id: 91, glyph: '片', variants: [], nameVi: 'Bộ Tấm / Mảnh mỏng', pinyin: 'piàn', strokes: 4, category: 'objects_home', meaningVi: 'miếng gỗ phẳng, tấm thẻ, mảnh giấy mỏng', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '片' },
  { id: 92, glyph: '牙', variants: [], nameVi: 'Bộ Răng', pinyin: 'yá', strokes: 4, category: 'body', meaningVi: 'răng hàm, vật nhọn giống chiếc răng', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '牙' },
  { id: 93, glyph: '牛', variants: ['牜'], nameVi: 'Bộ Trâu bò', pinyin: 'niú', strokes: 4, category: 'animals_plants', meaningVi: 'con bò, con trâu, vật nuôi to khỏe', position: 'trái (牜), dưới hoặc đứng riêng', isCore: true, practiceChar: '牛' },
  { id: 94, glyph: '犬', variants: ['犭'], nameVi: 'Bộ Thú bốn chân', pinyin: 'quǎn', strokes: 4, category: 'animals_plants', meaningVi: 'con chó và các loài động vật bốn chân', position: 'trái (犭) hoặc đứng riêng', isCore: true, practiceChar: '狗' },

  // 5 nét (23)
  { id: 95, glyph: '玄', variants: [], nameVi: 'Bộ Sâu thẳm / Sắc tối', pinyin: 'xuán', strokes: 5, category: 'number_abstract', meaningVi: 'màu sẫm huyền bí, điều sâu xa', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '率' },
  { id: 96, glyph: '玉', variants: ['王'], nameVi: 'Bộ Ngọc quý', pinyin: 'yù', strokes: 5, category: 'objects_home', meaningVi: 'đá ngọc sáng đẹp, vật quý giá, đồ trang sức', position: 'trái (王) hoặc đứng riêng', isCore: true, practiceChar: '玉' },
  { id: 97, glyph: '瓜', variants: [], nameVi: 'Bộ Quả dưa', pinyin: 'guā', strokes: 5, category: 'animals_plants', meaningVi: 'dưa hấu, bí, các loại quả dây leo', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '瓜' },
  { id: 98, glyph: '瓦', variants: [], nameVi: 'Bộ Ngói / Đồ gốm', pinyin: 'wǎ', strokes: 5, category: 'objects_home', meaningVi: 'viên ngói lợp mái, vật dụng bằng đất nung', position: 'phải hoặc dưới', isCore: false, practiceChar: '瓶' },
  { id: 99, glyph: '甘', variants: [], nameVi: 'Bộ Vị ngọt', pinyin: 'gān', strokes: 5, category: 'mind_speech', meaningVi: 'vị ngọt ngào, điều dễ chịu thích thú', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '甜' },
  { id: 100, glyph: '生', variants: [], nameVi: 'Bộ Sinh sôi', pinyin: 'shēng', strokes: 5, category: 'nature', meaningVi: 'cây non mọc lên, sinh sống, cuộc đời', position: 'trái, phải hoặc đứng riêng', isCore: true, practiceChar: '生' },
  { id: 101, glyph: '用', variants: ['甩'], nameVi: 'Bộ Sử dụng', pinyin: 'yòng', strokes: 5, category: 'action', meaningVi: 'dùng đến, công dụng thực tế', position: 'đứng riêng hoặc giữa', isCore: false, practiceChar: '用' },
  { id: 102, glyph: '田', variants: [], nameVi: 'Bộ Ruộng đất', pinyin: 'tián', strokes: 5, category: 'nature', meaningVi: 'cánh đồng chia ô, trồng trọt, vùng đất', position: 'trái, trên, dưới hoặc đứng riêng', isCore: true, practiceChar: '田' },
  { id: 103, glyph: '疋', variants: ['⺪'], nameVi: 'Bộ Tấm vải / Đôi chân', pinyin: 'pǐ', strokes: 5, category: 'objects_home', meaningVi: 'cuộn vải dệt, đơn vị đếm tấm vải', position: 'phải hoặc dưới', isCore: false, practiceChar: '蛋' },
  { id: 104, glyph: '疒', variants: [], nameVi: 'Bộ Bệnh tật', pinyin: 'nè', strokes: 5, category: 'body', meaningVi: 'cơn đau, vết thương, trạng thái ốm bệnh', position: 'bao trên–trái', isCore: true, practiceChar: '病' },
  { id: 105, glyph: '癶', variants: [], nameVi: 'Bộ Hai bàn chân bước', pinyin: 'bō', strokes: 5, category: 'action', meaningVi: 'hai bàn chân mở sang hai bên leo lên cao', position: 'trên cùng', isCore: false, practiceChar: '发' },
  { id: 106, glyph: '白', variants: [], nameVi: 'Bộ Màu trắng', pinyin: 'bái', strokes: 5, category: 'number_abstract', meaningVi: 'màu trắng sáng, rõ ràng, ban ngày', position: 'trái, trên hoặc đứng riêng', isCore: true, practiceChar: '白' },
  { id: 107, glyph: '皮', variants: [], nameVi: 'Bộ Da / Vỏ ngoài', pinyin: 'pí', strokes: 5, category: 'body', meaningVi: 'làn da, vỏ cây, lớp bọc bên ngoài', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '皮' },
  { id: 108, glyph: '皿', variants: [], nameVi: 'Bộ Bát đĩa', pinyin: 'mǐn', strokes: 5, category: 'objects_home', meaningVi: 'cái chén, đĩa, chậu đựng thức ăn nước uống', position: 'dưới cùng', isCore: true, practiceChar: '盆' },
  { id: 109, glyph: '目', variants: [], nameVi: 'Bộ Mắt', pinyin: 'mù', strokes: 5, category: 'body', meaningVi: 'đôi mắt, nhìn ngắm, giấc ngủ', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '目' },
  { id: 110, glyph: '矛', variants: [], nameVi: 'Bộ Ngọn giáo nhọn', pinyin: 'máo', strokes: 5, category: 'objects_home', meaningVi: 'vũ khí đầu nhọn thời xưa', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '矛' },
  { id: 111, glyph: '矢', variants: [], nameVi: 'Bộ Mũi tên', pinyin: 'shǐ', strokes: 5, category: 'objects_home', meaningVi: 'mũi tên bay thẳng, ngắn gọn, chuẩn xác', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '短' },
  { id: 112, glyph: '石', variants: [], nameVi: 'Bộ Đá', pinyin: 'shí', strokes: 5, category: 'nature', meaningVi: 'viên đá, vách núi cứng, vật liệu rắn', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '石' },
  { id: 113, glyph: '示', variants: ['礻'], nameVi: 'Bộ Lễ nghi / Cầu phúc', pinyin: 'shì', strokes: 5, category: 'mind_speech', meaningVi: 'bàn thờ, lời chúc phúc, tín ngưỡng, nghi lễ', position: 'trái (礻), dưới hoặc đứng riêng', isCore: true, practiceChar: '神' },
  { id: 114, glyph: '禸', variants: [], nameVi: 'Bộ Dấu chân thú', pinyin: 'róu', strokes: 5, category: 'animals_plants', meaningVi: 'vết chân thú giẫm trên nền đất', position: 'dưới cùng', isCore: false, practiceChar: '离' },
  { id: 115, glyph: '禾', variants: [], nameVi: 'Bộ Cây lúa', pinyin: 'hé', strokes: 5, category: 'animals_plants', meaningVi: 'lúa gạo, mùa màng, ngũ cốc nông nghiệp', position: 'trái, trên hoặc đứng riêng', isCore: true, practiceChar: '禾' },
  { id: 116, glyph: '穴', variants: [], nameVi: 'Bộ Hang động', pinyin: 'xué', strokes: 5, category: 'nature', meaningVi: 'cửa hang, khoảng trống hõm sâu bên trong', position: 'trên cùng', isCore: true, practiceChar: '空' },
  { id: 117, glyph: '立', variants: [], nameVi: 'Bộ Đứng thẳng', pinyin: 'lì', strokes: 5, category: 'action', meaningVi: 'người đứng vững trên mặt đất, thiết lập', position: 'trái, trên hoặc đứng riêng', isCore: true, practiceChar: '立' },

  // 6 nét (29)
  { id: 118, glyph: '竹', variants: ['⺮'], nameVi: 'Bộ Tre trúc', pinyin: 'zhú', strokes: 6, category: 'animals_plants', meaningVi: 'cây tre và đồ dùng đan từ tre (sáo, bút, hộp)', position: 'trên cùng (⺮) hoặc đứng riêng', isCore: true, practiceChar: '笑' },
  { id: 119, glyph: '米', variants: [], nameVi: 'Bộ Gạo', pinyin: 'mǐ', strokes: 6, category: 'animals_plants', meaningVi: 'hạt gạo, lương thực, tinh bột', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '米' },
  { id: 120, glyph: '糸', variants: ['纟', '糹'], nameVi: 'Bộ Sợi tơ / Dệt may', pinyin: 'mì', strokes: 6, category: 'objects_home', meaningVi: 'sợi chỉ, vải vóc, sự kết nối buộc ràng', position: 'trái (纟), dưới hoặc đứng riêng', isCore: true, practiceChar: '红' },
  { id: 121, glyph: '缶', variants: [], nameVi: 'Bộ Vò gốm', pinyin: 'fǒu', strokes: 6, category: 'objects_home', meaningVi: 'bình đất nung có miệng tròn chứa nước hoặc rượu', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '缺' },
  { id: 122, glyph: '网', variants: ['罒', '⺳'], nameVi: 'Bộ Lưới', pinyin: 'wǎng', strokes: 6, category: 'objects_home', meaningVi: 'tấm lưới đánh cá, mạng lưới, phạm vi bao quát', position: 'trên cùng (罒)', isCore: true, practiceChar: '网' },
  { id: 123, glyph: '羊', variants: ['⺷', '⺶'], nameVi: 'Bộ Con dê / Cừu', pinyin: 'yáng', strokes: 6, category: 'animals_plants', meaningVi: 'con dê, con cừu, món ngon lành đẹp đẽ', position: 'trên, trái hoặc đứng riêng', isCore: false, practiceChar: '羊' },
  { id: 124, glyph: '羽', variants: [], nameVi: 'Bộ Đôi cánh / Lông vũ', pinyin: 'yǔ', strokes: 6, category: 'animals_plants', meaningVi: 'lông cánh chim, hành động bay lượn', position: 'trên, phải hoặc đứng riêng', isCore: false, practiceChar: '羽' },
  { id: 125, glyph: '老', variants: ['耂'], nameVi: 'Bộ Người già', pinyin: 'lǎo', strokes: 6, category: 'human', meaningVi: 'tuổi cao, kinh nghiệm, người lớn tuổi', position: 'trên cùng (耂) hoặc đứng riêng', isCore: false, practiceChar: '老' },
  { id: 126, glyph: '而', variants: [], nameVi: 'Bộ Chòm râu / Từ nối', pinyin: 'ér', strokes: 6, category: 'number_abstract', meaningVi: 'bộ râu dưới cằm, ngày nay hay dùng làm liên từ "nhưng, mà"', position: 'trên hoặc đứng riêng', isCore: false, practiceChar: '而' },
  { id: 127, glyph: '耒', variants: [], nameVi: 'Bộ Cái cày', pinyin: 'lěi', strokes: 6, category: 'objects_home', meaningVi: 'nông cụ cày xới đất trồng lúa', position: 'bên trái', isCore: false, practiceChar: '耕' },
  { id: 128, glyph: '耳', variants: [], nameVi: 'Bộ Tai', pinyin: 'ěr', strokes: 6, category: 'body', meaningVi: 'đôi tai, hành động lắng nghe, âm thanh', position: 'trái, trên hoặc đứng riêng', isCore: true, practiceChar: '耳' },
  { id: 129, glyph: '聿', variants: ['⺻', '肀'], nameVi: 'Bộ Cây bút', pinyin: 'yù', strokes: 6, category: 'objects_home', meaningVi: 'bàn tay cầm bút lông để vẽ và viết chữ', position: 'phải hoặc dưới', isCore: false, practiceChar: '律' },
  { id: 130, glyph: '肉', variants: ['⺼', '月'], nameVi: 'Bộ Thịt / Cơ thể', pinyin: 'ròu', strokes: 6, category: 'body', meaningVi: 'các bộ phận trên thân thể người (bụng, chân, tim gan...)', position: 'trái (⺼/月), dưới hoặc đứng riêng', isCore: true, practiceChar: '肉' },
  { id: 131, glyph: '臣', variants: [], nameVi: 'Bộ Người phục vụ / Quan lại', pinyin: 'chén', strokes: 6, category: 'human', meaningVi: 'con mắt cúi nhìn xuống, người giữ chức vụ', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '卧' },
  { id: 132, glyph: '自', variants: [], nameVi: 'Bộ Cái mũi / Tự mình', pinyin: 'zì', strokes: 6, category: 'body', meaningVi: 'hình chiếc mũi, nghĩa mở rộng là chính bản thân', position: 'trên hoặc đứng riêng', isCore: false, practiceChar: '自' },
  { id: 133, glyph: '至', variants: [], nameVi: 'Bộ Đến nơi', pinyin: 'zhì', strokes: 6, category: 'action', meaningVi: 'mũi tên cắm trúng đích trên mặt đất, đạt tới', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '到' },
  { id: 134, glyph: '臼', variants: [], nameVi: 'Bộ Cái cối giã', pinyin: 'jiù', strokes: 6, category: 'objects_home', meaningVi: 'cối đá giã gạo, hốc lõm đựng vật', position: 'trên hoặc đứng riêng', isCore: false, practiceChar: '旧' },
  { id: 135, glyph: '舌', variants: [], nameVi: 'Bộ Cái lưỡi', pinyin: 'shé', strokes: 6, category: 'body', meaningVi: 'đầu lưỡi thè ra khỏi miệng, nếm vị, nói năng', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '舌' },
  { id: 136, glyph: '舛', variants: [], nameVi: 'Bộ Hai chân ngược hướng', pinyin: 'chuǎn', strokes: 6, category: 'action', meaningVi: 'bước chân đối nghịch, dáng nhảy múa', position: 'dưới cùng', isCore: false, practiceChar: '舞' },
  { id: 137, glyph: '舟', variants: [], nameVi: 'Bộ Chiếc thuyền', pinyin: 'zhōu', strokes: 6, category: 'objects_home', meaningVi: 'thuyền bè đi trên sông nước, phương tiện thủy', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '船' },
  { id: 138, glyph: '艮', variants: [], nameVi: 'Bộ Ngoảnh lại / Cứng chắc', pinyin: 'gèn', strokes: 6, category: 'mind_speech', meaningVi: 'ngoảnh đầu nhìn lại, giới hạn, ranh giới', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '很' },
  { id: 139, glyph: '色', variants: [], nameVi: 'Bộ Màu sắc', pinyin: 'sè', strokes: 6, category: 'number_abstract', meaningVi: 'sắc thái, vẻ mặt, gam màu', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '色' },
  { id: 140, glyph: '艸', variants: ['艹', '⺾'], nameVi: 'Bộ Cỏ cây', pinyin: 'cǎo', strokes: 6, category: 'animals_plants', meaningVi: 'cỏ, hoa lá, rau củ và cây thân mềm', position: 'trên cùng (艹)', isCore: true, practiceChar: '草' },
  { id: 141, glyph: '虍', variants: [], nameVi: 'Bộ Vằn hổ', pinyin: 'hū', strokes: 6, category: 'animals_plants', meaningVi: 'hình dáng đầu và vằn trên mình con hổ', position: 'bao trên–trái', isCore: false, practiceChar: '虎' },
  { id: 142, glyph: '虫', variants: [], nameVi: 'Bộ Côn trùng / Sâu bọ', pinyin: 'chóng', strokes: 6, category: 'animals_plants', meaningVi: 'sâu bọ, kiến ong, rắn, loài nhỏ bé', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '虫' },
  { id: 143, glyph: '血', variants: [], nameVi: 'Bộ Máu', pinyin: 'xuè', strokes: 6, category: 'body', meaningVi: 'dòng máu trong cơ thể, huyết mạch', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '血' },
  { id: 144, glyph: '行', variants: [], nameVi: 'Bộ Ngã tư đường', pinyin: 'xíng', strokes: 6, category: 'action', meaningVi: 'con đường giao nhau, đi lại, hành động', position: 'bao hai bên hoặc đứng riêng', isCore: false, practiceChar: '行' },
  { id: 145, glyph: '衣', variants: ['衤'], nameVi: 'Bộ Quần áo', pinyin: 'yī', strokes: 6, category: 'objects_home', meaningVi: 'trang phục, áo váy, vật che phủ thân người', position: 'trái (衤), dưới hoặc đứng riêng', isCore: true, practiceChar: '衣' },
  { id: 146, glyph: '襾', variants: ['西', '覀'], nameVi: 'Bộ Nắp đậy / Hướng tây', pinyin: 'yà', strokes: 6, category: 'number_abstract', meaningVi: 'đậy kín, tổ chim lúc chiều về hướng tây', position: 'trên cùng (覀) hoặc đứng riêng', isCore: false, practiceChar: '西' },

  // 7 nét (20)
  { id: 147, glyph: '见', variants: ['見'], nameVi: 'Bộ Nhìn thấy', pinyin: 'jiàn', strokes: 7, category: 'body', meaningVi: 'con mắt nhìn rõ, gặp gỡ, nhận thức', position: 'phải hoặc đứng riêng', isCore: true, practiceChar: '见' },
  { id: 148, glyph: '角', variants: [], nameVi: 'Bộ Sừng / Góc nhọn', pinyin: 'jiǎo', strokes: 7, category: 'body', meaningVi: 'sừng động vật, góc phòng, góc hình học', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '角' },
  { id: 149, glyph: '言', variants: ['讠'], nameVi: 'Bộ Lời nói', pinyin: 'yán', strokes: 7, category: 'mind_speech', meaningVi: 'nói chuyện, ngôn ngữ, hỏi đáp, tin tức', position: 'trái (讠), dưới hoặc đứng riêng', isCore: true, practiceChar: '话' },
  { id: 150, glyph: '谷', variants: [], nameVi: 'Bộ Thung lũng', pinyin: 'gǔ', strokes: 7, category: 'nature', meaningVi: 'khe sâu giữa hai sườn núi có suối chảy', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '谷' },
  { id: 151, glyph: '豆', variants: [], nameVi: 'Bộ Đậu / Chén chân cao', pinyin: 'dòu', strokes: 7, category: 'animals_plants', meaningVi: 'hạt đậu, dụng cụ bày thức ăn ngày xưa', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '豆' },
  { id: 152, glyph: '豕', variants: [], nameVi: 'Bộ Con lợn', pinyin: 'shǐ', strokes: 7, category: 'animals_plants', meaningVi: 'con lợn, vật nuôi trong nhà', position: 'phải hoặc dưới', isCore: false, practiceChar: '家' },
  { id: 153, glyph: '豸', variants: [], nameVi: 'Bộ Thú ăn thịt lưng dài', pinyin: 'zhì', strokes: 7, category: 'animals_plants', meaningVi: 'mèo, báo, loài thú bốn chân thân thon', position: 'bên trái', isCore: false, practiceChar: '貌' },
  { id: 154, glyph: '贝', variants: ['貝'], nameVi: 'Bộ Tiền bạc / Vỏ sò', pinyin: 'bèi', strokes: 7, category: 'objects_home', meaningVi: 'vỏ sò dùng làm tiền xưa, mua bán, giá trị', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '贝' },
  { id: 155, glyph: '赤', variants: [], nameVi: 'Bộ Màu đỏ rực', pinyin: 'chì', strokes: 7, category: 'number_abstract', meaningVi: 'sắc đỏ của lửa, trần trụi, chân thành', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '赤' },
  { id: 156, glyph: '走', variants: ['赱'], nameVi: 'Bộ Bước đi / Chạy', pinyin: 'zǒu', strokes: 7, category: 'action', meaningVi: 'người vung tay bước đi nhanh, khởi hành', position: 'bao trái–dưới hoặc đứng riêng', isCore: true, practiceChar: '走' },
  { id: 157, glyph: '足', variants: ['⻊'], nameVi: 'Bộ Bàn chân', pinyin: 'zú', strokes: 7, category: 'action', meaningVi: 'đôi chân, đi, chạy, nhảy, đá', position: 'trái (⻊), dưới hoặc đứng riêng', isCore: true, practiceChar: '足' },
  { id: 158, glyph: '身', variants: [], nameVi: 'Bộ Thân thể', pinyin: 'shēn', strokes: 7, category: 'body', meaningVi: 'cơ thể người, vóc dáng, bản thân', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '身' },
  { id: 159, glyph: '车', variants: ['車'], nameVi: 'Bộ Xe cộ', pinyin: 'chē', strokes: 7, category: 'objects_home', meaningVi: 'xe đạp, ô tô, tàu xe, giao thông vận tải', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '车' },
  { id: 160, glyph: '辛', variants: [], nameVi: 'Bộ Vị cay / Vất vả', pinyin: 'xīn', strokes: 7, category: 'mind_speech', meaningVi: 'cay đắng, cực nhọc, công sức bỏ ra', position: 'phải hoặc dưới', isCore: false, practiceChar: '辛' },
  { id: 161, glyph: '辰', variants: [], nameVi: 'Bộ Thời khắc / Ngày giờ', pinyin: 'chén', strokes: 7, category: 'nature', meaningVi: 'mốc thời gian, sao sáng, nông vụ', position: 'dưới hoặc đứng riêng', isCore: false, practiceChar: '晨' },
  { id: 162, glyph: '辵', variants: ['辶', '⻌'], nameVi: 'Bộ Con đường / Di chuyển', pinyin: 'chuò', strokes: 7, category: 'action', meaningVi: 'bước đi trên đường, tiến tới, xa gần', position: 'bao trái–dưới (辶)', isCore: true, practiceChar: '进' },
  { id: 163, glyph: '邑', variants: ['阝'], nameVi: 'Bộ Vùng đất / Thành phố', pinyin: 'yì', strokes: 7, category: 'objects_home', meaningVi: 'khu dân cư, làng mạc, địa danh (đứng bên phải)', position: 'bên phải (阝)', isCore: true, practiceChar: '都' },
  { id: 164, glyph: '酉', variants: [], nameVi: 'Bộ Bình rượu', pinyin: 'yǒu', strokes: 7, category: 'objects_home', meaningVi: 'bình đựng rượu, đồ lên men, mùi vị', position: 'trái hoặc đứng riêng', isCore: true, practiceChar: '酒' },
  { id: 165, glyph: '釆', variants: [], nameVi: 'Bộ Phân biệt', pinyin: 'biàn', strokes: 7, category: 'animals_plants', meaningVi: 'dấu chân thú in rõ để nhận ra loài nào', position: 'trên hoặc trái', isCore: false, practiceChar: '采' },
  { id: 166, glyph: '里', variants: [], nameVi: 'Bộ Làng xóm / Dặm đường', pinyin: 'lǐ', strokes: 7, category: 'objects_home', meaningVi: 'khu vực ở, bên trong, đơn vị đo chiều dài', position: 'dưới, trái hoặc đứng riêng', isCore: false, practiceChar: '里' },

  // 8 nét (9)
  { id: 167, glyph: '金', variants: ['钅'], nameVi: 'Bộ Kim loại / Vàng', pinyin: 'jīn', strokes: 8, category: 'objects_home', meaningVi: 'vàng bạc, sắt thép, tiền đồng, đồ kim khí', position: 'trái (钅), dưới hoặc đứng riêng', isCore: true, practiceChar: '钱' },
  { id: 168, glyph: '长', variants: ['長', '镸'], nameVi: 'Bộ Dài lâu', pinyin: 'cháng', strokes: 8, category: 'number_abstract', meaningVi: 'chiều dài, lớn lên, thời gian lâu bền', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '长' },
  { id: 169, glyph: '门', variants: ['門'], nameVi: 'Bộ Cổng lớn / Hai cánh cửa', pinyin: 'mén', strokes: 8, category: 'objects_home', meaningVi: 'cửa ra vào, lối mở, gian phòng', position: 'bao trên–trái–phải', isCore: true, practiceChar: '门' },
  { id: 170, glyph: '阜', variants: ['阝'], nameVi: 'Bộ Gò đồi / Bậc cao', pinyin: 'fù', strokes: 8, category: 'nature', meaningVi: 'đồi núi, địa hình cao, bậc thang (đứng bên trái)', position: 'bên trái (阝)', isCore: true, practiceChar: '院' },
  { id: 171, glyph: '隶', variants: [], nameVi: 'Bộ Đuổi kịp', pinyin: 'dài', strokes: 8, category: 'action', meaningVi: 'với tay chạm tới phía sau, thuộc về', position: 'phải hoặc đứng riêng', isCore: false, practiceChar: '隶' },
  { id: 172, glyph: '隹', variants: [], nameVi: 'Bộ Chim đuôi ngắn', pinyin: 'zhuī', strokes: 8, category: 'animals_plants', meaningVi: 'các loài chim nhỏ, dáng chim đậu', position: 'phải hoặc trên', isCore: true, practiceChar: '难' },
  { id: 173, glyph: '雨', variants: ['⻗'], nameVi: 'Bộ Mưa / Thời tiết', pinyin: 'yǔ', strokes: 8, category: 'nature', meaningVi: 'cơn mưa, tuyết rơi, sấm chớp, mây mù', position: 'trên cùng hoặc đứng riêng', isCore: true, practiceChar: '雨' },
  { id: 174, glyph: '青', variants: ['靑'], nameVi: 'Bộ Màu xanh', pinyin: 'qīng', strokes: 8, category: 'number_abstract', meaningVi: 'xanh lá, xanh da trời, tuổi trẻ tươi mới', position: 'phải, trái hoặc đứng riêng', isCore: false, practiceChar: '青' },
  { id: 175, glyph: '非', variants: [], nameVi: 'Bộ Đôi cánh đối lập / Không phải', pinyin: 'fēi', strokes: 8, category: 'number_abstract', meaningVi: 'quay ngược nhau, sai khác, phủ định', position: 'trên, giữa hoặc đứng riêng', isCore: false, practiceChar: '非' },

  // 9 nét (11)
  { id: 176, glyph: '面', variants: ['靣'], nameVi: 'Bộ Khuôn mặt / Bề mặt', pinyin: 'miàn', strokes: 9, category: 'body', meaningVi: 'gương mặt người, phía trước, bề ngoài', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '面' },
  { id: 177, glyph: '革', variants: [], nameVi: 'Bộ Da thuộc / Đổi mới', pinyin: 'gé', strokes: 9, category: 'objects_home', meaningVi: 'tấm da phơi căng, giày da, thay đổi', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '鞋' },
  { id: 178, glyph: '韦', variants: ['韋'], nameVi: 'Bộ Da mềm', pinyin: 'wéi', strokes: 9, category: 'objects_home', meaningVi: 'dải da mềm quấn quanh, vòng bao', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '围' },
  { id: 179, glyph: '韭', variants: [], nameVi: 'Bộ Rau hẹ', pinyin: 'jiǔ', strokes: 9, category: 'animals_plants', meaningVi: 'cây rau hẹ mọc thẳng từ mặt đất', position: 'dưới hoặc đứng riêng', isCore: false, practiceChar: '韭' },
  { id: 180, glyph: '音', variants: [], nameVi: 'Bộ Âm thanh', pinyin: 'yīn', strokes: 9, category: 'mind_speech', meaningVi: 'tiếng nói, giai điệu, nhạc cụ', position: 'trái, trên hoặc đứng riêng', isCore: false, practiceChar: '音' },
  { id: 181, glyph: '页', variants: ['頁'], nameVi: 'Bộ Cái đầu / Trang sách', pinyin: 'yè', strokes: 9, category: 'body', meaningVi: 'đầu, gương mặt, gáy, trang giấy', position: 'bên phải hoặc đứng riêng', isCore: true, practiceChar: '页' },
  { id: 182, glyph: '风', variants: ['風'], nameVi: 'Bộ Cơn gió', pinyin: 'fēng', strokes: 9, category: 'nature', meaningVi: 'gió thổi, không khí chuyển động, phong cảnh', position: 'bao trên–phải hoặc đứng riêng', isCore: false, practiceChar: '风' },
  { id: 183, glyph: '飞', variants: ['飛'], nameVi: 'Bộ Bay lượn', pinyin: 'fēi', strokes: 9, category: 'action', meaningVi: 'đôi cánh sải rộng trên bầu trời', position: 'đứng riêng', isCore: false, practiceChar: '飞' },
  { id: 184, glyph: '食', variants: ['饣', '飠'], nameVi: 'Bộ Ăn uống / Thức ăn', pinyin: 'shí', strokes: 9, category: 'action', meaningVi: 'bữa ăn, cơm bánh, món ăn, đói no', position: 'trái (饣), dưới hoặc đứng riêng', isCore: true, practiceChar: '饭' },
  { id: 185, glyph: '首', variants: [], nameVi: 'Bộ Cái đầu / Dẫn đầu', pinyin: 'shǒu', strokes: 9, category: 'body', meaningVi: 'phần đầu, vị trí đầu tiên, mở đầu', position: 'trên hoặc đứng riêng', isCore: false, practiceChar: '首' },
  { id: 186, glyph: '香', variants: [], nameVi: 'Bộ Mùi thơm', pinyin: 'xiāng', strokes: 9, category: 'animals_plants', meaningVi: 'hương thơm lúa chín, dễ chịu', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '香' },

  // 10 nét (8)
  { id: 187, glyph: '马', variants: ['馬'], nameVi: 'Bộ Con ngựa', pinyin: 'mǎ', strokes: 10, category: 'animals_plants', meaningVi: 'con ngựa, di chuyển nhanh, cưỡi ngựa', position: 'trái, dưới hoặc đứng riêng', isCore: true, practiceChar: '马' },
  { id: 188, glyph: '骨', variants: [], nameVi: 'Bộ Xương', pinyin: 'gǔ', strokes: 10, category: 'body', meaningVi: 'khung xương, khớp xương, độ vững chắc', position: 'bên trái', isCore: false, practiceChar: '骨' },
  { id: 189, glyph: '高', variants: [], nameVi: 'Bộ Cao lớn', pinyin: 'gāo', strokes: 10, category: 'number_abstract', meaningVi: 'tòa lầu cao vút, độ cao, trình độ giỏi', position: 'đứng riêng', isCore: false, practiceChar: '高' },
  { id: 190, glyph: '髟', variants: [], nameVi: 'Bộ Mái tóc dài', pinyin: 'biāo', strokes: 10, category: 'body', meaningVi: 'tóc dài buông xuống, râu tóc', position: 'trên cùng', isCore: false, practiceChar: '发' },
  { id: 191, glyph: '鬥', variants: [], nameVi: 'Bộ Đấu tranh', pinyin: 'dòu', strokes: 10, category: 'action', meaningVi: 'hai người giằng co, tranh tài', position: 'bao ngoài', isCore: false, practiceChar: '斗' },
  { id: 192, glyph: '鬯', variants: [], nameVi: 'Bộ Rượu thơm', pinyin: 'chàng', strokes: 10, category: 'objects_home', meaningVi: 'rượu ngâm thảo mộc quý dùng ngày lễ', position: 'đứng riêng', isCore: false, practiceChar: '郁' },
  { id: 193, glyph: '鬲', variants: [], nameVi: 'Bộ Nồi ba chân', pinyin: 'lì', strokes: 10, category: 'objects_home', meaningVi: 'chiếc vạc nấu ăn bằng đồng hoặc đất có ba chân', position: 'trên hoặc phải', isCore: false, practiceChar: '隔' },
  { id: 194, glyph: '鬼', variants: [], nameVi: 'Bộ Hình dáng kỳ bí', pinyin: 'guǐ', strokes: 10, category: 'mind_speech', meaningVi: 'bóng dáng lạ lùng, truyện dân gian bí ẩn', position: 'trái, phải hoặc đứng riêng', isCore: false, practiceChar: '鬼' },

  // 11 nét (6)
  { id: 195, glyph: '鱼', variants: ['魚'], nameVi: 'Bộ Con cá', pinyin: 'yú', strokes: 11, category: 'animals_plants', meaningVi: 'cá và các loài sinh vật dưới nước', position: 'trái hoặc đứng riêng', isCore: true, practiceChar: '鱼' },
  { id: 196, glyph: '鸟', variants: ['鳥'], nameVi: 'Bộ Con chim', pinyin: 'niǎo', strokes: 11, category: 'animals_plants', meaningVi: 'chim chóc, gà vịt, loài có cánh biết bay', position: 'phải, dưới hoặc đứng riêng', isCore: true, practiceChar: '鸟' },
  { id: 197, glyph: '卤', variants: ['鹵'], nameVi: 'Bộ Muối mặn', pinyin: 'lǔ', strokes: 11, category: 'nature', meaningVi: 'vị mặn, nước muối, món kho', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '盐' },
  { id: 198, glyph: '鹿', variants: [], nameVi: 'Bộ Con hươu', pinyin: 'lù', strokes: 11, category: 'animals_plants', meaningVi: 'con hươu có sừng đẹp, hiền lành', position: 'bao trên–trái hoặc đứng riêng', isCore: false, practiceChar: '鹿' },
  { id: 199, glyph: '麦', variants: ['麥'], nameVi: 'Bộ Lúa mì', pinyin: 'mài', strokes: 11, category: 'animals_plants', meaningVi: 'cây lúa mạch, bột mì, bánh mì', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '麦' },
  { id: 200, glyph: '麻', variants: [], nameVi: 'Bộ Cây gai / Dệt vải thô', pinyin: 'má', strokes: 11, category: 'animals_plants', meaningVi: 'cây đay gai làm sợi dây, cảm giác tê', position: 'bao trên–trái hoặc đứng riêng', isCore: false, practiceChar: '麻' },

  // 12 nét (4)
  { id: 201, glyph: '黄', variants: ['黃'], nameVi: 'Bộ Màu vàng', pinyin: 'huáng', strokes: 12, category: 'number_abstract', meaningVi: 'sắc vàng của nắng, đất phù sa, lúa chín', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '黄' },
  { id: 202, glyph: '黍', variants: [], nameVi: 'Bộ Hạt kê', pinyin: 'shǔ', strokes: 12, category: 'animals_plants', meaningVi: 'cây ngũ cốc dính, dùng nấu xôi hoặc ủ rượu', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '黏' },
  { id: 203, glyph: '黑', variants: [], nameVi: 'Bộ Màu đen', pinyin: 'hēi', strokes: 12, category: 'number_abstract', meaningVi: 'sắc tối, ban đêm, vết nhọ nồi', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '黑' },
  { id: 204, glyph: '黹', variants: [], nameVi: 'Bộ Đường thêu', pinyin: 'zhǐ', strokes: 12, category: 'objects_home', meaningVi: 'hoa văn kim chỉ thêu trên áo', position: 'bên trái', isCore: false, practiceChar: '缝' },

  // 13 nét (4)
  { id: 205, glyph: '黾', variants: ['黽'], nameVi: 'Bộ Ếch nhái', pinyin: 'mǐn', strokes: 13, category: 'animals_plants', meaningVi: 'loài lưỡng cư sống gần ao hồ', position: 'dưới hoặc phải', isCore: false, practiceChar: '龟' },
  { id: 206, glyph: '鼎', variants: [], nameVi: 'Bộ Đỉnh ba chân', pinyin: 'dǐng', strokes: 13, category: 'objects_home', meaningVi: 'chiếc vạc lớn bằng đồng dùng trong dịp trọng đại', position: 'đứng riêng', isCore: false, practiceChar: '鼎' },
  { id: 207, glyph: '鼓', variants: [], nameVi: 'Bộ Cái trống', pinyin: 'gǔ', strokes: 13, category: 'objects_home', meaningVi: 'nhạc cụ gõ mặt da phát tiếng vang', position: 'đứng riêng', isCore: false, practiceChar: '鼓' },
  { id: 208, glyph: '鼠', variants: [], nameVi: 'Bộ Con chuột', pinyin: 'shǔ', strokes: 13, category: 'animals_plants', meaningVi: 'loài gặm nhấm nhỏ nhanh nhẹn', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '鼠' },

  // 14 nét (2)
  { id: 209, glyph: '鼻', variants: [], nameVi: 'Bộ Cái mũi', pinyin: 'bí', strokes: 14, category: 'body', meaningVi: 'mũi ngửi hương, hơi thở', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '鼻' },
  { id: 210, glyph: '齐', variants: ['齊'], nameVi: 'Bộ Ngay ngắn / Bằng đều', pinyin: 'qí', strokes: 14, category: 'number_abstract', meaningVi: 'bông lúa mọc cao bằng nhau, gọn gàng thẳng hàng', position: 'đứng riêng hoặc dưới', isCore: false, practiceChar: '齐' },

  // 15 nét (1)
  { id: 211, glyph: '齿', variants: ['齒'], nameVi: 'Bộ Hàm răng', pinyin: 'chǐ', strokes: 15, category: 'body', meaningVi: 'hàng răng nhai thức ăn, tuổi tác', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '齿' },

  // 16 nét (2)
  { id: 212, glyph: '龙', variants: ['龍'], nameVi: 'Bộ Con rồng', pinyin: 'lóng', strokes: 16, category: 'animals_plants', meaningVi: 'linh vật biểu tượng sức mạnh và may mắn', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '龙' },
  { id: 213, glyph: '龟', variants: ['龜'], nameVi: 'Bộ Con rùa', pinyin: 'guī', strokes: 16, category: 'animals_plants', meaningVi: 'loài rùa sống lâu, biểu tượng trường tồn', position: 'đứng riêng', isCore: false, practiceChar: '龟' },

  // 17 nét (1)
  { id: 214, glyph: '龠', variants: [], nameVi: 'Bộ Sáo ống', pinyin: 'yuè', strokes: 17, category: 'objects_home', meaningVi: 'nhạc cụ thổi bằng nhiều ống tre xếp cạnh nhau', position: 'trái hoặc đứng riêng', isCore: false, practiceChar: '乐' },
];

// Ánh xạ nhanh ký tự biến thể Unicode CJK Radical Supplement -> dạng chuẩn
const SUPPLEMENT_EQUIVALENTS: Record<string, string> = {
  '⺁': '厂',
  '⺂': '乙',
  '⺃': '乙',
  '⺄': '乙',
  '⺅': '亻',
  '⺆': '冂',
  '⺇': '几',
  '⺈': '刀',
  '⺉': '刂',
  '⺊': '卜',
  '⺋': '卩',
  '⺌': '小',
  '⺍': '小',
  '⺎': '尢',
  '⺏': '尢',
  '⺐': '尢',
  '⺒': '巳',
  '⺓': '幺',
  '⺔': '彐',
  '⺕': '彐',
  '⺖': '忄',
  '⺗': '心',
  '⺘': '扌',
  '⺙': '攵',
  '⺛': '无',
  '⺝': '月',
  '⺞': '歹',
  '⺟': '母',
  '⺠': '氏',
  '⺡': '氵',
  '⺢': '水',
  '⺣': '灬',
  '⺤': '爫',
  '⺥': '爫',
  '⺦': '丬',
  '⺧': '牛',
  '⺨': '犭',
  '⺩': '王',
  '⺪': '疋',
  '⺫': '目',
  '⺬': '示',
  '⺭': '礻',
  '⺮': '竹',
  '⺯': '糸',
  '⺰': '纟',
  '⺱': '网',
  '⺲': '网',
  '⺳': '网',
  '⺴': '网',
  '⺵': '网',
  '⺶': '羊',
  '⺷': '羊',
  '⺸': '羊',
  '⺹': '耂',
  '⺺': '聿',
  '⺻': '聿',
  '⺼': '肉',
  '⺾': '艹',
  '⺿': '艹',
  '⻀': '艹',
  '⻁': '虍',
  '⻂': '衤',
  '⻃': '西',
  '⻄': '西',
  '⻅': '见',
  '⻇': '角',
  '⻉': '贝',
  '⻋': '车',
  '⻌': '辶',
  '⻍': '辶',
  '⻎': '辶',
  '⻏': '邑',
  '⻐': '钅',
  '⻑': '长',
  '⻒': '长',
  '⻓': '长',
  '⻔': '门',
  '⻖': '阜',
  '⻗': '雨',
  '⻘': '青',
  '⻙': '韦',
  '⻚': '页',
  '⻛': '风',
  '⻜': '飞',
  '⻝': '食',
  '⻞': '食',
  '⻟': '食',
  '⻠': '饣',
  '⻢': '马',
  '⻣': '骨',
  '⻥': '鱼',
  '⻦': '鸟',
  '⻨': '麦',
  '⻩': '黄',
  '⻫': '齐',
  '⻬': '齐',
  '⻭': '齿',
  '⻯': '龙',
  '⻳': '龟',
  '⻊': '足',
};

const GLYPH_INDEX = new Map<string, RadicalEntry>();
const ID_INDEX = new Map<number, RadicalEntry>();

for (const entry of RADICALS_214) {
  ID_INDEX.set(entry.id, entry);
  if (!GLYPH_INDEX.has(entry.glyph)) {
    GLYPH_INDEX.set(entry.glyph, entry);
  }
  for (const v of entry.variants) {
    // 阝 có 2 bộ khác nhau (170 bên trái, 163 bên phải) — ưu tiên gán 170 khi tra chung
    if (!GLYPH_INDEX.has(v)) {
      GLYPH_INDEX.set(v, entry);
    }
  }
}

/** Chuyển đổi ký tự bộ thủ biến thể không đứng độc lập thành chữ vẽ được trên HanziWriter */
export function toDrawableChar(glyph: string): string {
  const norm = SUPPLEMENT_EQUIVALENTS[glyph] ?? glyph;
  const found = GLYPH_INDEX.get(norm);
  if (found && (found.variants.includes(norm) || ['氵', '亻', '扌', '讠', '忄', '艹', '辶', '宀', '刂', '犭', '衤', '礻', '攵', '⺼', '灬', '彳', '广', '疒', '尸', '廴', '⺮', '罒', '耂', '⻊', '钅', '饣', '纟', '阝', '亠', '冖', '冫', '勹', '匸', '卩', '厶', '夂', '夊', '丬', '爫', '禸', '癶', '虍', '襾', '豸', '髟', '鬥', '鬯', '鬲', '⺕', '⺻', '⺳', '⺷'].includes(norm))) {
    return found.practiceChar;
  }
  // Một số biến thể hay gặp ngoài bảng chính
  const extraDrawable: Record<string, string> = {
    '亻': '人',
    '氵': '水',
    '扌': '手',
    '讠': '言',
    '忄': '心',
    '艹': '草',
    '辶': '走',
    '宀': '家',
    '刂': '刀',
    '犭': '狗',
    '衤': '衣',
    '礻': '神',
    '攵': '文',
    '⺼': '肉',
    '灬': '火',
    '彳': '很',
    '广': '店',
    '疒': '病',
    '廴': '建',
    '⺮': '笑',
    '罒': '网',
    '耂': '老',
    '⻊': '足',
    '钅': '钱',
    '饣': '饭',
    '纟': '红',
    '阝': '院',
    '亠': '六',
    '冖': '写',
    '冫': '冷',
    '勹': '包',
    '卩': '卫',
    '厶': '去',
    '夂': '冬',
    '夊': '夏',
    '丬': '将',
    '爫': '爱',
    '癶': '发',
    '虍': '虎',
    '襾': '西',
    '豸': '貌',
    '𠆢': '人',
  };
  return extraDrawable[norm] ?? norm;
}

export function findRadicalByGlyph(glyph: string): RadicalEntry | undefined {
  if (!glyph) return undefined;
  const trimmed = glyph.trim();
  const direct = GLYPH_INDEX.get(trimmed);
  if (direct) return direct;
  const mapped = SUPPLEMENT_EQUIVALENTS[trimmed];
  if (mapped) return GLYPH_INDEX.get(mapped);
  return undefined;
}

export function getRadicalById(id: number): RadicalEntry | undefined {
  return ID_INDEX.get(id);
}

export function isCoreRadical(glyph: string): boolean {
  return Boolean(findRadicalByGlyph(glyph)?.isCore);
}

/** Kiểm tra xem một từ vựng có khớp với bộ thủ đang chọn (gồm cả glyph chính và biến thể) */
export function wordMatchesRadical(wordRadical: string, wordHanzi: string, entry: RadicalEntry): boolean {
  const candidates = new Set([entry.glyph, ...entry.variants]);
  // Kiểm tra theo trường radical của từ điển HSK
  if (wordRadical && (candidates.has(wordRadical) || candidates.has(SUPPLEMENT_EQUIVALENTS[wordRadical] ?? ''))) {
    return true;
  }
  // Bổ sung nếu chính chữ trong từ là ký tự của bộ thủ
  for (const ch of wordHanzi) {
    if (candidates.has(ch)) return true;
  }
  return false;
}
