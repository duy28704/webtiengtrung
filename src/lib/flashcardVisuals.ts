import { removeVietnameseTones } from './vietnamese';

export interface VisualTheme {
  id: string;
  label: string;
  palette: { bg: string; fg: string; accent: string };
  svgKey: string;
  photoQueryHint?: string;
  mnemonic: string;
}

interface SemanticRule extends VisualTheme {
  viKeywords?: string[];
  zhChars?: string[];
  radicals?: string[];
  posHints?: string[];
}

const RULES: SemanticRule[] = [
  // === 1. FOOD & DRINK ===
  {
    id: 'tea_coffee',
    label: 'Trà & Cà phê',
    palette: { bg: '#ECFDF5', fg: '#0F5C43', accent: '#1E8A68' },
    svgKey: 'cup',
    photoQueryHint: 'drink cup',
    mnemonic: 'Liên tưởng hương thơm nóng hổi của tách trà hoặc ly cà phê.',
    viKeywords: ['tra', 'ca phe', 'nuoc uong', 'coc', 'ly', 'am tra', 'nuoc ngot', 'sua', 'ruou', 'bia', 'uong'],
    zhChars: ['茶', '咖啡', '杯', '喝', '酒', '奶', '饮料', '啤', '汽'],
  },
  {
    id: 'fruit',
    label: 'Trái cây',
    palette: { bg: '#FEF2F2', fg: '#9A2520', accent: '#E04F44' },
    svgKey: 'fruit',
    photoQueryHint: 'fruit',
    mnemonic: 'Hình dung màu sắc tươi ngon và vị ngọt của loại quả này.',
    viKeywords: ['tao', 'cam', 'chuoi', 'dua hau', 'trai cay', 'hoa qua', 'nho', 'dau', 'chanh', 'xoai', 'dao', 'le', 'buoi'],
    zhChars: ['果', '苹', '瓜', '蕉', '橙', '桃', '梨', '葡', '柠'],
  },
  {
    id: 'rice_noodle',
    label: 'Ẩm thực & Bữa ăn',
    palette: { bg: '#FFFBEB', fg: '#92400E', accent: '#D97706' },
    svgKey: 'bowl',
    photoQueryHint: 'dish food',
    mnemonic: 'Gắn từ vựng với một bát cơm nóng hoặc món ăn quen thuộc.',
    viKeywords: ['com', 'mi', 'banh', 'mon an', 'thuc an', 'thit', 'rau', 'trung', 'ca', 'chao', 'canh', 'sup', 'an ', 'bua', 'ngon', 'cay', 'ngot', 'man', 'chua', 'nau', 'bep', 'nha hang', 'duong', 'muoi', 'dau'],
    zhChars: ['饭', '面', '菜', '吃', '饺', '包', '肉', '蛋', '汤', '米', '厨', '餐', '辣', '甜', '咸', '酸', '油', '盐', '糖', '烤'],
  },
  {
    id: 'water_liquid',
    label: 'Nước & Chất lỏng',
    palette: { bg: '#EFF6FF', fg: '#1E40AF', accent: '#3B82F6' },
    svgKey: 'water',
    photoQueryHint: 'water',
    mnemonic: 'Nhớ đến bộ ba chấm thủy (氵) gợi hình ảnh giọt nước.',
    viKeywords: ['nuoc', 'song', 'bien', 'ho ', 'suoi', 'giot', 'chay', 'boi', 'tam', 'rua', 'am uot', 'uot'],
    zhChars: ['水', '河', '海', '湖', '流', '泳', '洗', '汗', '泪', '湿'],
    radicals: ['氵', '水'],
  },

  // === 2. ANIMALS ===
  {
    id: 'cat',
    label: 'Mèo & Thú cưng',
    palette: { bg: '#FDF2F8', fg: '#9D174D', accent: '#EC4899' },
    svgKey: 'cat',
    photoQueryHint: 'cat',
    mnemonic: 'Tưởng tượng chú mèo nhỏ đang cuộn tròn kêu meo meo.',
    viKeywords: ['meo'],
    zhChars: ['猫'],
  },
  {
    id: 'dog',
    label: 'Chó & Vật nuôi',
    palette: { bg: '#FFF7ED', fg: '#9A3412', accent: '#EA580C' },
    svgKey: 'dog',
    photoQueryHint: 'dog',
    mnemonic: 'Hình dung chú chó vẫy đuôi thân thiện.',
    viKeywords: ['cho', 'cun'],
    zhChars: ['狗', '犬'],
  },
  {
    id: 'animal_general',
    label: 'Động vật',
    palette: { bg: '#F0FDF4', fg: '#166534', accent: '#16A34A' },
    svgKey: 'paw',
    photoQueryHint: 'animal',
    mnemonic: 'Ghi nhớ hình dáng đặc trưng của loài vật này trong tự nhiên.',
    viKeywords: ['dong vat', 'chim', 'ca ', 'ngua', 'bo ', 'lon', 'heo', 'cuu', 'de ', 'ga ', 'vit', 'ho ', 'su tu', 'voi', 'gau', 'tho', 'ran', 'sau', 'buom', 'ong', 'kien', 'panda', 'gau truc', 'vuon thu'],
    zhChars: ['鸟', '鱼', '马', '牛', '羊', '猪', '鸡', '鸭', '虎', '熊', '兔', '蛇', '虫', '蜂', '猴', '象', '狮', '猫', '狗', '鹿', '狼'],
    radicals: ['犭', '鸟', '虫', '马', '鱼'],
  },

  // === 3. NATURE & WEATHER ===
  {
    id: 'weather_sun',
    label: 'Nắng & Mặt trời',
    palette: { bg: '#FEFCE8', fg: '#854D0E', accent: '#EAB308' },
    svgKey: 'sun',
    photoQueryHint: 'sun sky',
    mnemonic: 'Ánh nắng ấm áp buổi sáng giúp ghi nhớ nghĩa tích cực.',
    viKeywords: ['nang', 'mat troi', 'quang dang', 'am ap', 'nong', 'oi buc', 'he ', 'mua he', 'thoi tiet', 'anh sang', 'sang '],
    zhChars: ['晴', '阳', '日', '热', '暖', '夏', '晒', '亮', '光', '明'],
  },
  {
    id: 'weather_rain',
    label: 'Mưa & Gió bão',
    palette: { bg: '#F1F5F9', fg: '#334155', accent: '#0EA5E9' },
    svgKey: 'rain',
    photoQueryHint: 'rain cloud',
    mnemonic: 'Liên tưởng bộ vũ (雨) với những hạt mưa rơi trên mái nhà.',
    viKeywords: ['mua', 'may', 'gio', 'bao', 'sam', 'chop', 'tuyet', 'lanh', 'dong ', 'suong', 'troi am u', 'o ', 'du '],
    zhChars: ['雨', '雪', '风', '云', '雾', '雷', '冷', '冬', '伞', '阴', '霜', '冰'],
    radicals: ['雨'],
  },
  {
    id: 'plant_flower',
    label: 'Cây cối & Hoa lá',
    palette: { bg: '#ECFDF5', fg: '#065F46', accent: '#10B981' },
    svgKey: 'plant',
    photoQueryHint: 'plant flower',
    mnemonic: 'Nhớ bộ thảo đầu (艹) hoặc bộ mộc (木) chỉ thực vật.',
    viKeywords: ['hoa', 'cay', 'co ', 'la ', 'rung', 'vuon', 'hat', 'tre', 'truc', 'go ', 're ', 'canh', 'thuc vat', 'nong nghiep', 'trong'],
    zhChars: ['花', '树', '草', '叶', '森', '林', '木', '竹', '根', '种', '园', '植', '枝', '菊', '莲'],
    radicals: ['艹', '木'],
  },
  {
    id: 'mountain_earth',
    label: 'Núi non & Tự nhiên',
    palette: { bg: '#F5F5F4', fg: '#44403C', accent: '#78716C' },
    svgKey: 'mountain',
    photoQueryHint: 'mountain landscape',
    mnemonic: 'Hình dung đường nét đỉnh núi chữ 山 và phong cảnh thiên nhiên.',
    viKeywords: ['nui', 'dat', 'da ', 'cat', 'thung lung', 'dao ', 'bien', 'dai duong', 'phong canh', 'tu nhien', 'thien nhien', 'moi truong', 'sinh thai', 'vu tru', 'trai dat', 'mat trang', 'ngoi sao', 'sao '],
    zhChars: ['山', '土', '石', '沙', '岛', '海', '景', '境', '球', '星', '月', '森', '野', '峰', '谷'],
    radicals: ['山', '土', '石'],
  },
  {
    id: 'fire_energy',
    label: 'Lửa & Năng lượng',
    palette: { bg: '#FFF7ED', fg: '#9A3412', accent: '#F97316' },
    svgKey: 'flame',
    mnemonic: 'Bộ hỏa (火/灬) gợi sức nóng, ánh sáng hoặc nhiệt huyết.',
    viKeywords: ['lua', 'chay', 'nong', 'nhiet', 'nang luong', 'dien', 'den ', 'dot', 'khoi', 'tieu hoa'],
    zhChars: ['火', '燃', '烟', '灯', '烧', '烫', '炸', '炭', '热', '能源'],
    radicals: ['火', '灬'],
  },

  // === 4. TRANSPORT & TRAVEL ===
  {
    id: 'plane',
    label: 'Hàng không & Máy bay',
    palette: { bg: '#EEF2FF', fg: '#3730A3', accent: '#4F46E5' },
    svgKey: 'plane',
    photoQueryHint: 'airplane',
    mnemonic: 'Hình dung chuyến bay xuyên mây đến vùng đất mới.',
    viKeywords: ['may bay', 'san bay', 'bay', 'hang khong', 'phi co'],
    zhChars: ['飞', '机', '航', '舱'],
  },
  {
    id: 'train_bus_car',
    label: 'Xe cộ & Giao thông',
    palette: { bg: '#EFF6FF', fg: '#1D4ED8', accent: '#2563EB' },
    svgKey: 'transport',
    photoQueryHint: 'train bus car',
    mnemonic: 'Gắn với chữ 车 (xe) trong 汽车, 火车, 出租车, 地铁.',
    viKeywords: ['xe', 'o to', 'taxi', 'tau', 'xe buyt', 'tau dien', 'duong', 'giao thong', 'lai xe', 'di xe', 'ben xe', 'ga ', 'thuyen', 'cang', 'toc do', 'ket xe'],
    zhChars: ['车', '铁', '船', '骑', '驾', '驶', '路', '桥', '站', '堵', '速', '航'],
    radicals: ['车'],
  },
  {
    id: 'travel_place',
    label: 'Du lịch & Địa danh',
    palette: { bg: '#ECFEFF', fg: '#155E75', accent: '#0891B2' },
    svgKey: 'globe',
    photoQueryHint: 'landmark travel',
    mnemonic: 'Tưởng tượng tấm bản đồ, vali và hộ chiếu lên đường.',
    viKeywords: ['du lich', 'ban do', 'ho chieu', 've ', 'khach san', 'nha nghi', 'trung quoc', 'viet nam', 'bac kinh', 'thuong hai', 'my ', 'nuoc', 'quoc gia', 'the gioi', 'thanh pho', 'quang truong', 'cong vien', 'chua', 'thap', 'duong pho', 'di san', 'van ly', 'hanh ly', 'vali'],
    zhChars: ['旅', '游', '票', '宾', '馆', '图', '护', '照', '国', '京', '沪', '城', '街', '界', '洲', '际'],
  },

  // === 5. PEOPLE & FAMILY ===
  {
    id: 'family',
    label: 'Gia đình & Người thân',
    palette: { bg: '#FDF2F8', fg: '#831843', accent: '#DB2777' },
    svgKey: 'family',
    mnemonic: 'Hình dung bữa cơm sum vầy cùng bố mẹ và anh chị em.',
    viKeywords: ['bo', 'ba ', 'cha', 'me', 'ma ', 'anh trai', 'chi gai', 'em trai', 'em gai', 'ong ', 'ba ngoai', 'ba noi', 'chong', 'vo ', 'con trai', 'con gai', 'gia dinh', 'nha ', 'nguoi than', 'cuoi', 'hon nhan', 'tre em', 'be '],
    zhChars: ['爸', '妈', '哥', '姐', '弟', '妹', '爷', '奶', '家', '儿', '女', '妻', '丈', '夫', '婚', '亲', '祖', '孙', '孩'],
  },
  {
    id: 'people_role',
    label: 'Con người & Nghề nghiệp',
    palette: { bg: '#F5F3FF', fg: '#5B21B6', accent: '#7C3AED' },
    svgKey: 'user',
    mnemonic: 'Ghi nhớ qua bộ nhân đứng (亻) chỉ người và nghề nghiệp.',
    viKeywords: ['nguoi', 'ban ', 'dong nghiep', 'khach', 'thay', 'co giao', 'giao vien', 'hoc sinh', 'sinh vien', 'bac si', 'y ta', 'canh sat', 'ky su', 'giam doc', 'nhan vien', 'cong nhan', 'nong dan', 'ca si', 'dien vien', 'luat su', 'tac gia', 'nha bao', 'tong thong', 'sep', 'chu ', 'hang xom', 'nam', 'nu '],
    zhChars: ['人', '师', '生', '朋', '友', '客', '员', '工', '警', '导', '演', '律', '邻', '男', '女', '她', '他', '你', '我', '您', '谁', '众', '民', '夫'],
    radicals: ['亻', '女'],
  },

  // === 6. EDUCATION & OFFICE ===
  {
    id: 'study_book',
    label: 'Học tập & Sách vở',
    palette: { bg: '#EEF2FF', fg: '#312E81', accent: '#6366F1' },
    svgKey: 'book',
    photoQueryHint: 'book library',
    mnemonic: 'Hình dung cuốn sách mở trên bàn học cùng chiếc bút ghi chú.',
    viKeywords: ['sach', 'vo ', 'hoc', 'lop', 'truong', 'bai ', 'thi', 'kiem tra', 'diem', 'dai hoc', 'thu vien', 'kien thuc', 'nghien cuu', 'giao duc', 'ky nang', 'luyen tap', 'tu vung', 'chu han', 'ngu phap', 'pinyin', 'but', 'giay', 'viet', 'doc', 'dich', 'tu dien', 'bao chi', 'tap chi'],
    zhChars: ['书', '学', '校', '课', '考', '试', '绩', '读', '写', '笔', '纸', '字', '词', '句', '译', '育', '研', '究', '篇', '章', '册', '典', '报', '杂', '志'],
  },
  {
    id: 'work_office',
    label: 'Công việc & Sự nghiệp',
    palette: { bg: '#F1F5F9', fg: '#1E293B', accent: '#475569' },
    svgKey: 'briefcase',
    mnemonic: 'Liên tưởng văn phòng, lịch họp và dự án đang triển khai.',
    viKeywords: ['cong viec', 'lam viec', 'van phong', 'cong ty', 'doanh nghiep', 'hop', 'cuoc hop', 'du an', 'nhiem vu', 'ke hoach', 'muc tieu', 'bao cao', 'tai lieu', 'phong van', 'tuyen dung', 'luong', 'nghe nghiep', 'quan ly', 'lanh dao', 'doi ngu', 'hop tac', 'hieu suat', 'trach nhiem', 'thanh cong', 'chuyen nghiep'],
    zhChars: ['工', '作', '司', '企', '议', '项', '任', '务', '计', '划', '告', '聘', '薪', '管', '领', '团', '队', '效', '责', '职'],
  },

  // === 7. HEALTH & BODY ===
  {
    id: 'health_medical',
    label: 'Y tế & Sức khỏe',
    palette: { bg: '#FEF2F2', fg: '#991B1B', accent: '#DC2626' },
    svgKey: 'heart_pulse',
    photoQueryHint: 'hospital medicine',
    mnemonic: 'Chữ thập đỏ và nhịp tim gợi các từ về sức khỏe, thuốc men.',
    viKeywords: ['benh', 'thuoc', 'kham', 'dau ', 'sot', 'ho ', 'cam ', 'khoe', 'suc khoe', 'benh vien', 'chua tri', 'dieu tri', 'phau thuat', 'tiem', 'nghi ngoi', 'tam ly', 'lo au', 'cang thang', 'ap luc', 'dinh duong', 'an toan', 've sinh', 'giam can'],
    zhChars: ['病', '药', '医', '疼', '痛', '发', '烧', '健', '康', '治', '愈', '休', '息', '压', '诊', '症', '癌', '毒', '伤', '疲'],
    radicals: ['疒'],
  },
  {
    id: 'body',
    label: 'Cơ thể con người',
    palette: { bg: '#FFF1F2', fg: '#9F1239', accent: '#E11D48' },
    svgKey: 'body',
    mnemonic: 'Ghi nhớ trực tiếp bằng cách chỉ vào bộ phận trên cơ thể.',
    viKeywords: ['dau ', 'toc', 'mat ', 'tai ', 'mui', 'mieng', 'rang', 'co ', 'vai', 'tay', 'chan', 'nguc', 'lung', 'bung', 'tim', 'mau', 'da ', 'xuong', 'chieu cao', 'co the', 'than the', 'khuon mat'],
    zhChars: ['头', '发', '眼', '睛', '耳', '鼻', '口', '嘴', '牙', '手', '脚', '腿', '心', '血', '皮', '肤', '脸', '身', '体', '腰', '背', '胸', '胃', '肩'],
    radicals: ['目', '耳', '手', '扌', '足', '月'],
  },

  // === 8. HOME & CLOTHING ===
  {
    id: 'home_furniture',
    label: 'Nhà cửa & Nội thất',
    palette: { bg: '#FEF3C7', fg: '#78350F', accent: '#B45309' },
    svgKey: 'home',
    photoQueryHint: 'house room furniture',
    mnemonic: 'Tưởng tượng căn phòng có bàn, ghế, giường, cửa sổ sáng sủa.',
    viKeywords: ['nha ', 'phong', 'can ho', 'ban ', 'ghe', 'giuong', 'cua ', 'tu ', 'den ', 'guong', 'chan', 'goi', 'san ', 'tuong', 'mai ', 'bep', 'nha ve sinh', 'tang', 'thang may', 'o ', 'song ', 'don dep', 'thue nha', 'chia khoa', 'hang rao', 'ban cong'],
    zhChars: ['房', '屋', '桌', '椅', '床', '门', '窗', '柜', '镜', '灯', '楼', '梯', '厅', '厨', '卫', '住', '搬', '钥', '匙', '墙', '毯', '枕', '扫', '租'],
    radicals: ['宀', '广', '户', '门'],
  },
  {
    id: 'clothing',
    label: 'Trang phục & Thời trang',
    palette: { bg: '#FCE7F3', fg: '#86198F', accent: '#C026D3' },
    svgKey: 'shirt',
    photoQueryHint: 'clothing shirt',
    mnemonic: 'Nhớ bộ y (衤) liên quan đến quần áo, vải vóc.',
    viKeywords: ['ao', 'quan', 'vay', 'giay', 'dep', 'mu ', 'non', 'tat', 'khan', 'kinh', 'tui', 'nhan', 'dong ho', 'trang suc', 'mac ', 'doi ', 'deo ', 'thoi trang', 'vai ', 'tui xach', 'o du', 'ao khoac'],
    zhChars: ['衣', '服', '裤', '裙', '鞋', '袜', '帽', '巾', '镜', '袋', '包', '穿', '戴', '袖', '衫', '绒', '布', '丝', '领', '套'],
    radicals: ['衤', '巾'],
  },

  // === 9. MONEY & SHOPPING ===
  {
    id: 'money_economy',
    label: 'Tiền tệ & Mua sắm',
    palette: { bg: '#ECFDF5', fg: '#14532D', accent: '#15803D' },
    svgKey: 'coins',
    photoQueryHint: 'money coin shop',
    mnemonic: 'Gắn với chữ 钱 (tiền) và bộ kim (钅) / bối (贝).',
    viKeywords: ['tien', 'gia ', 'dat', 're', 'mua', 'ban', 'cua hang', 'sieu thi', 'cho ', 'kinh te', 'thi truong', 'tai chinh', 'ngan hang', 'the ', 'tiet kiem', 'dau tu', 'chi phi', 'hoa don', 'giam gia', 'loi nhuan', 'thu nhap', 'gia tri', 'san pham', 'hang hoa', 'giao dich', 'thanh toan', 'thue', 'no '],
    zhChars: ['钱', '块', '元', '买', '卖', '商', '店', '市', '超', '价', '贵', '便', '宜', '经', '济', '银', '行', '财', '费', '赚', '赔', '税', '贷', '资', '产', '币', '付', '购', '销', '贸', '股', '债', '账'],
    radicals: ['贝', '钅'],
  },

  // === 10. TECHNOLOGY & MEDIA ===
  {
    id: 'tech_digital',
    label: 'Công nghệ & Thiết bị',
    palette: { bg: '#E0F2FE', fg: '#0C4A6E', accent: '#0284C7' },
    svgKey: 'laptop',
    photoQueryHint: 'computer smartphone',
    mnemonic: 'Liên tưởng màn hình điện thoại, máy tính và kết nối mạng.',
    viKeywords: ['may tinh', 'dien thoai', 'mang', 'internet', 'phan mem', 'ung dung', 'du lieu', 'cong nghe', 'tri tue nhan tao', 'ai ', 'ro bot', 'may anh', 'tivi', 'video', 'am thanh', 'tai nghe', 'sac', 'mat khau', 'tai khoan', 'trang web', 'tin nhan', 'email', 'thu dien tu', 'dien tu', 'ky thuat', 'khoa hoc', 'so hoa', 'tu dong'],
    zhChars: ['电', '脑', '机', '网', '络', '软', '件', '数', '据', '科', '技', '智', '能', '视', '频', '频', '信', '码', '屏', '幕', '盘', '鼠', '邮', '器', '芯', '媒', '算'],
  },

  // === 11. TIME & CALENDAR ===
  {
    id: 'time_calendar',
    label: 'Thời gian & Lịch trình',
    palette: { bg: '#F5F3FF', fg: '#4C1D95', accent: '#8B5CF6' },
    svgKey: 'clock',
    mnemonic: 'Tưởng tượng kim đồng hồ và tờ lịch theo trình tự lớn → nhỏ.',
    viKeywords: ['thoi gian', 'gio', 'phut', 'giay', 'ngay', 'tuan', 'thang', 'nam', 'hom nay', 'hom qua', 'ngay mai', 'buoi sang', 'buoi trua', 'buoi chieu', 'buoi toi', 'som', 'muon', 'tre', 'nhanh', 'cham', 'lich', 'hen', 'tuong lai', 'qua khu', 'hien tai', 'bay gio', 'mua xuan', 'mua thu', 'the ky', 'giai doan', 'thoi ky', 'suot', 'thuong xuyen', 'luon', 'doi luc', 'kip thoi'],
    zhChars: ['时', '间', '点', '分', '秒', '天', '周', '星', '期', '月', '年', '早', '晚', '午', '昨', '明', '今', '久', '历', '春', '秋', '季', '纪', '代', '刻', '暂', '永', '恒', '刚', '经', '常', '终', '顿'],
  },

  // === 12. SPORTS, MUSIC & ART ===
  {
    id: 'sports',
    label: 'Thể thao & Vận động',
    palette: { bg: '#ECFDF5', fg: '#065F46', accent: '#059669' },
    svgKey: 'sport',
    photoQueryHint: 'sport ball',
    mnemonic: 'Hình dung chuyển động năng động trên sân tập.',
    viKeywords: ['the thao', 'bong da', 'bong ro', 'bong ban', 'cau long', 'chay bo', 'boi loi', 'nhay', 'tap luyen', 'thi dau', 'chien thang', 'thua', 'san ', 'doi ', 'huan luyen', 'leo nui', 'di bo', 'tap the duc', 'ky luc', 'giai thuong'],
    zhChars: ['球', '跑', '跳', '泳', '赛', '赢', '输', '操', '练', '动', '锻', '炼', '拳', '滑', '钓', '游', '冠', '军', '运'],
  },
  {
    id: 'art_music',
    label: 'Âm nhạc & Nghệ thuật',
    palette: { bg: '#FDF4FF', fg: '#701A75', accent: '#D946EF' },
    svgKey: 'music',
    photoQueryHint: 'music art painting',
    mnemonic: 'Liên tưởng giai điệu, bức tranh hoặc bộ phim yêu thích.',
    viKeywords: ['nhac', 'hat', 'bai hat', 'dan ', 'piano', 'phim', 'dien anh', 've tranh', 'tranh', 'nghe thuat', 'chup anh', 'anh ', 'mau sac', 'do ', 'xanh', 'vang', 'trang', 'den ', 'tim ', 'hong', 'bieu dien', 'trien lam', 'bao tang', 'van hoa', 'tho ', 'van hoc', 'tieu thuyet', 'nhay mua'],
    zhChars: ['音', '乐', '歌', '唱', '舞', '琴', '画', '影', '剧', '艺', '术', '照', '拍', '色', '红', '绿', '蓝', '黄', '白', '黑', '紫', '粉', '灰', '诗', '戏', '馆', '展'],
  },

  // === 13. EMOTIONS & MIND ===
  {
    id: 'emotion_happy',
    label: 'Cảm xúc Tích cực',
    palette: { bg: '#FFFBEB', fg: '#92400E', accent: '#F59E0B' },
    svgKey: 'smile',
    mnemonic: 'Gắn từ với nụ cười rạng rỡ và khoảnh khắc vui vẻ.',
    viKeywords: ['vui', 'hanh phuc', 'thich', 'yeu', 'cuoi', 'tu hao', 'hy vong', 'tu tin', 'thoai mai', 'hai long', 'thu vi', 'de chiu', 'may man', 'biet on', 'cam kich', 'nhiet tinh', 'kien nhan', 'lac quan', 'binh yen', 'xinh', 'dep'],
    zhChars: ['喜', '欢', '乐', '爱', '笑', '幸', '福', '希', '望', '满', '意', '自', '信', '舒', '适', '幸', '运', '感', '恩', '热', '情', '乐', '观', '漂', '美', '秀'],
  },
  {
    id: 'emotion_negative',
    label: 'Cảm xúc & Thử thách',
    palette: { bg: '#F8FAFC', fg: '#334155', accent: '#64748B' },
    svgKey: 'thought',
    mnemonic: 'Nhớ bộ tâm đứng (忄) hoặc chữ 心 gợi trạng thái nội tâm.',
    viKeywords: ['buon', 'khoc', 'tuc gian', 'lo lang', 'so hai', 'that vong', 'met moi', 'chan', 'co don', 'cang thang', 'xau ho', 'ghen', 'hoi han', 'kho khan', 'that bai', 'sai lam', 'lo lang', 'ngai', 'bi quan', 'phien'],
    zhChars: ['难', '过', '哭', '怒', '气', '担', '忧', '怕', '惧', '失', '望', '累', '孤', '独', '紧', '张', '惭', '愧', '悔', '恼', '烦', '焦', '虑', '悲', '愁', '怨', '错'],
    radicals: ['忄', '心'],
  },

  // === 14. COMMUNICATION & SOCIETY ===
  {
    id: 'communication',
    label: 'Giao tiếp & Ngôn ngữ',
    palette: { bg: '#EEF2FF', fg: '#3730A3', accent: '#6366F1' },
    svgKey: 'chat',
    mnemonic: 'Liên tưởng cuộc trò chuyện giữa hai người, nhớ bộ ngôn (讠).',
    viKeywords: ['noi', 'nghe', 'hoi', 'tra loi', 'chao', 'cam on', 'xin loi', 'tam biet', 'giai thich', 'thao luan', 'giao tiep', 'gioi thieu', 'noi chuyen', 'goi dien', 'ngon ngu', 'tieng trung', 'am thanh', 'phat am', 'yeu cau', 'de nghi', 'tu choi', 'dong y', 'hen gap', 'thong bao', 'ke chuyen', 'bieu dat', 'dich', 'nhan xet'],
    zhChars: ['说', '话', '听', '问', '答', '谢', '歉', '解', '释', '讨', '论', '沟', '通', '介', '绍', '聊', '语', '言', '声', '音', '议', '同', '拒', '绝', '评', '述', '辩', '谣', '宣'],
    radicals: ['讠', '言'],
  },
  {
    id: 'law_society',
    label: 'Xã hội & Luật pháp',
    palette: { bg: '#F1F5F9', fg: '#0F172A', accent: '#334155' },
    svgKey: 'scale',
    mnemonic: 'Hình dung cán cân công lý và các quy tắc cộng đồng.',
    viKeywords: ['luat', 'phap luat', 'chinh sach', 'quyen', 'nghia vu', 'cong dan', 'chinh phu', 'xa hoi', 'dao duc', 'quy tac', 'quy dinh', 'an ninh', 'bao ve', 'trach nhiem', 'binh dang', 'tu do', 'hoa binh', 'cong bang', 'vi pham', 'chung cu', 'kien', 'dieu tra', 'van minh', 'cong dong'],
    zhChars: ['法', '律', '政', '策', '权', '利', '公', '民', '府', '社', '道', '德', '规', '则', '违', '判', '证', '罪', '案', '局', '协', '治', '制', '度'],
  },

  // === 15. DIRECTION, NUMBERS & GRAMMAR ===
  {
    id: 'direction',
    label: 'Phương hướng & Vị trí',
    palette: { bg: '#ECFEFF', fg: '#155E75', accent: '#06B6D4' },
    svgKey: 'compass',
    mnemonic: 'Hình dung chiếc la bàn chỉ đông, tây, nam, bắc và trên, dưới.',
    viKeywords: ['tren', 'duoi', 'trong', 'ngoai', 'truoc', 'sau', 'trai', 'phai', 'giua', 'canh', 'doi dien', 'dong ', 'tay ', 'nam ', 'bac ', 'gan', 'xa', 'o dau', 'o day', 'o kia', 'huong', 'vi tri', 'ben '],
    zhChars: ['上', '下', '里', '外', '前', '后', '左', '右', '中', '旁', '东', '西', '南', '北', '近', '远', '向', '位', '置', '边', '哪', '这', '那'],
  },
  {
    id: 'number_measure',
    label: 'Số đếm & Đo lường',
    palette: { bg: '#FFF7ED', fg: '#9A3412', accent: '#F97316' },
    svgKey: 'hash',
    mnemonic: 'Ghi nhớ nhóm số lượng, kích thước và đơn vị đo lường.',
    viKeywords: ['so ', 'mot', 'hai', 'ba ', 'bon', 'nam ', 'sau', 'bay', 'tam', 'chin', 'muoi', 'tram', 'nghin', 'van', 'trieu', 'luong tu', 'bao nhieu', 'nhieu', 'it', 'nua', 'phan tram', 'met', 'km', 'kilogam', 'can ', 'nang', 'dai', 'rong', 'cao', 'thap', 'lan ', 'khoang'],
    zhChars: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '万', '亿', '半', '多', '少', '几', '米', '斤', '吨', '重', '长', '宽', '高', '矮', '率', '量', '数', '倍', '度', '层'],
  },
  {
    id: 'action_move',
    label: 'Hành động & Di chuyển',
    palette: { bg: '#FEF2F2', fg: '#991B1B', accent: '#E04F44' },
    svgKey: 'motion',
    mnemonic: 'Tự làm thử động tác minh họa trong đầu để nhớ nhanh hơn.',
    viKeywords: ['di ', 'den ', 'chay', 'quay', 've ', 'vao', 'ra ', 'mo ', 'dong', 'dat ', 'lay', 'mang', 'cam ', 'keo', 'day ', 'tim', 'gui', 'nhan', 'cho ', 'muon', 'tra ', 'xay', 'tao', 'sua', 'chuan bi', 'bat dau', 'ket thuc', 'tiếp tuc'],
    zhChars: ['走', '来', '去', '进', '出', '回', '开', '关', '放', '拿', '带', '推', '拉', '找', '送', '接', '借', '还', '建', '造', '修', '备', '始', '束', '搬', '提', '抛', '扔'],
    radicals: ['辶', '足', '扌'],
  },
  {
    id: 'thinking_idea',
    label: 'Tư duy & Khái niệm',
    palette: { bg: '#EEF2FF', fg: '#312E81', accent: '#4F46E5' },
    svgKey: 'bulb',
    mnemonic: 'Hình dung bóng đèn ý tưởng sáng lên trong đầu.',
    viKeywords: ['nghi', 'nho ', 'quen', 'hieu', 'biet', 'nhan thuc', 'quyet dinh', 'lua chon', 'so sanh', 'phan tich', 'tong ket', 'chung minh', 'phat hien', 'y tuong', 'quan diem', 'ly thuyet', 'phuong phap', 'nguyen nhan', 'ket qua', 'van de', 'muc dich', 'y nghia', 'tu duy', 'sang tao', 'logic', 'kha nang', 'tinh hinh', 'thuc te'],
    zhChars: ['想', '记', '忘', '懂', '知', '识', '认', '决', '选', '比', '析', '结', '证', '现', '观', '理', '论', '法', '因', '果', '题', '义', '思', '考', '创', '辑', '觉'],
  },
];

const DEFAULT_VERB_THEME: VisualTheme = {
  id: 'generic_verb',
  label: 'Động từ',
  palette: { bg: '#FEF2F2', fg: '#9A2520', accent: '#C83E37' },
  svgKey: 'motion',
  mnemonic: 'Đặt một câu ngắn có hành động này để ghi nhớ lâu hơn.',
};

const DEFAULT_ADJ_THEME: VisualTheme = {
  id: 'generic_adj',
  label: 'Tính từ',
  palette: { bg: '#FFFBEB', fg: '#92400E', accent: '#D97706' },
  svgKey: 'sparkle',
  mnemonic: 'Liên tưởng một đồ vật hoặc tình huống mang tính chất này.',
};

const DEFAULT_NOUN_THEME: VisualTheme = {
  id: 'generic_noun',
  label: 'Từ vựng',
  palette: { bg: '#EEF2FF', fg: '#312E81', accent: '#4F46E5' },
  svgKey: 'seal',
  photoQueryHint: 'object',
  mnemonic: 'Quan sát bộ thủ và tạo một hình ảnh gắn với nghĩa tiếng Việt.',
};

export function resolveCardVisual(card: {
  hanzi: string;
  meaning: string;
  pos?: string;
  radical?: string;
}): VisualTheme {
  const normMeaning = ` ${removeVietnameseTones(card.meaning)} `;
  const normPos = removeVietnameseTones(card.pos ?? '');

  // 1. Exact Chinese character match (high precision)
  for (const rule of RULES) {
    if (rule.zhChars?.some((ch) => card.hanzi.includes(ch))) {
      return {
        id: rule.id,
        label: rule.label,
        palette: rule.palette,
        svgKey: rule.svgKey,
        photoQueryHint: rule.photoQueryHint,
        mnemonic: rule.mnemonic,
      };
    }
  }

  // 2. Vietnamese meaning whole-word / phrase match (prevents "tra" matching "trang" or "ly" matching "tam ly")
  for (const rule of RULES) {
    if (
      rule.viKeywords?.some((kw) => {
        const cleanKw = kw.trim();
        if (!cleanKw) return false;
        const padded = ` ${cleanKw} `;
        if (normMeaning.includes(padded)) return true;
        // Also match before punctuation (comma, semicolon, parens)
        const escaped = cleanKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(normMeaning);
      })
    ) {
      return {
        id: rule.id,
        label: rule.label,
        palette: rule.palette,
        svgKey: rule.svgKey,
        photoQueryHint: rule.photoQueryHint,
        mnemonic: rule.mnemonic,
      };
    }
  }

  // 3. Radical hint fallback
  if (card.radical) {
    for (const rule of RULES) {
      if (rule.radicals?.includes(card.radical)) {
        return {
          id: rule.id,
          label: rule.label,
          palette: rule.palette,
          svgKey: rule.svgKey,
          photoQueryHint: rule.photoQueryHint,
          mnemonic: rule.mnemonic,
        };
      }
    }
  }

  // 4. POS-based clean editorial fallback
  if (normPos.includes('dong tu') || normPos.includes('v')) return DEFAULT_VERB_THEME;
  if (normPos.includes('tinh tu') || normPos.includes('adj')) return DEFAULT_ADJ_THEME;
  return DEFAULT_NOUN_THEME;
}

const WIKI_CACHE_KEY = 'hanngu_wiki_cache_v1';
const memoryCache = new Map<string, string | null>();
let sessionLoaded = false;

function ensureSessionCache() {
  if (sessionLoaded || typeof window === 'undefined') return;
  sessionLoaded = true;
  try {
    const raw = window.sessionStorage.getItem(WIKI_CACHE_KEY);
    if (!raw) return;
    const obj = JSON.parse(raw) as Record<string, string | null>;
    Object.entries(obj).forEach(([k, v]) => memoryCache.set(k, v));
  } catch {
    // ignore storage errors
  }
}

function saveSessionCache() {
  if (typeof window === 'undefined') return;
  try {
    const obj: Record<string, string | null> = {};
    let count = 0;
    for (const [k, v] of memoryCache.entries()) {
      obj[k] = v;
      count += 1;
      if (count > 200) break;
    }
    window.sessionStorage.setItem(WIKI_CACHE_KEY, JSON.stringify(obj));
  } catch {
    // ignore storage errors
  }
}

/**
 * Fetches a crisp thumbnail photo from Chinese Wikipedia REST summary API
 * (fallback to Wikimedia Commons search) ONLY for depictable concrete themes.
 */
export async function fetchWikimediaThumbnail(
  hanzi: string,
  _meaning: string,
  visual: VisualTheme
): Promise<string | null> {
  if (!visual.photoQueryHint || typeof window === 'undefined') return null;
  if (hanzi.length > 5) return null;

  ensureSessionCache();
  if (memoryCache.has(hanzi)) {
    return memoryCache.get(hanzi) ?? null;
  }

  // 1. Try Chinese Wikipedia Summary API (fast, CORS-friendly, highly accurate for concrete nouns)
  try {
    const res = await fetch(
      `https://zh.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(hanzi)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (res.ok) {
      const data = (await res.json()) as {
        type?: string;
        thumbnail?: { source?: string };
      };
      const thumb = data.thumbnail?.source;
      if (thumb && data.type !== 'disambiguation' && /\.(jpe?g|png|webp)/i.test(thumb)) {
        memoryCache.set(hanzi, thumb);
        saveSessionCache();
        return thumb;
      }
    }
  } catch {
    // offline or blocked -> fall through
  }

  // 2. Fallback to Wikimedia Commons file search
  try {
    const q = `${hanzi} ${visual.photoQueryHint}`;
    const url =
      `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
      `&gsrlimit=4&gsrsearch=${encodeURIComponent(q)}` +
      `&prop=imageinfo&iiprop=url|mime&iiurlwidth=480&format=json&origin=*`;
    const res = await fetch(url);
    if (res.ok) {
      const data = (await res.json()) as {
        query?: {
          pages?: Record<
            string,
            { imageinfo?: Array<{ thumburl?: string; url?: string; mime?: string }> }
          >;
        };
      };
      const pages = Object.values(data.query?.pages ?? {});
      for (const page of pages) {
        const info = page.imageinfo?.[0];
        if (info?.mime?.startsWith('image/') && !info.mime.includes('svg')) {
          const best = info.thumburl ?? info.url;
          if (best) {
            memoryCache.set(hanzi, best);
            saveSessionCache();
            return best;
          }
        }
      }
    }
  } catch {
    // offline
  }

  memoryCache.set(hanzi, null);
  saveSessionCache();
  return null;
}

/**
 * Compresses a user-selected image file into a small JPEG data URL (~20-50 KB)
 * suitable for storing inside `localStorage`.
 */
export function compressImageFileToDataUrl(
  file: File,
  maxDim = 480,
  quality = 0.78
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Tệp không phải hình ảnh hợp lệ.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Trình duyệt không hỗ trợ xử lý ảnh.'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
