/**
 * Build public/data/hanzi-structure.json covering 100% of unique Simplified CJK characters
 * in public/data/hsk-1.json .. hsk-6.json plus all example characters from radicalsData.ts
 * and writingRulesData.ts.
 *
 * Sources (all local/cached):
 *   - scripts/.cache/makemeahanzi_dictionary.txt (IDS decomposition, radical, stroke count, etymology)
 *   - scripts/.cache/CVDICT.u8 (Chinese -> Vietnamese meanings for sub-components)
 *   - public/data/hsk-1.json .. hsk-6.json (HSK 3.0 vocabulary)
 *   - src/data/radicalsData.ts (214 pure-Vietnamese radical names & variants)
 *   - src/data/writingRulesData.ts (example chars)
 *
 * Run: node scripts/build_hanzi_data.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MMAH_PATH = path.join(ROOT, 'scripts', '.cache', 'makemeahanzi_dictionary.txt');
const CVDICT_PATH = path.join(ROOT, 'scripts', '.cache', 'CVDICT.u8');
const RADICALS_TS_PATH = path.join(ROOT, 'src', 'data', 'radicalsData.ts');
const RULES_TS_PATH = path.join(ROOT, 'src', 'data', 'writingRulesData.ts');
const DATA_DIR = path.join(ROOT, 'public', 'data');
const OUT_PATH = path.join(DATA_DIR, 'hanzi-structure.json');

const CJK_RE = /[\u4e00-\u9fff]/;

// IDS operator -> our HanziStructureCode and arity
const IDS_OPS = {
  '⿰': { code: 'lr', arity: 2 },
  '⿱': { code: 'tb', arity: 2 },
  '⿲': { code: 'lmr', arity: 3 },
  '⿳': { code: 'tmb', arity: 3 },
  '⿴': { code: 'full', arity: 2 },
  '⿵': { code: 'sur_t', arity: 2 },
  '⿶': { code: 'sur_b', arity: 2 },
  '⿷': { code: 'sur_l', arity: 2 },
  '⿸': { code: 'sur_tl', arity: 2 },
  '⿹': { code: 'sur_tr', arity: 2 },
  '⿺': { code: 'sur_bl', arity: 2 },
  '⿻': { code: 'ov', arity: 2 },
};

// Known indicative (Chỉ sự) characters
const INDICATIVE_CHARS = new Set([
  '一', '二', '三', '上', '下', '本', '末', '刃', '中', '寸', '甘', '凶', '亦', '面', '立',
  '生', '半', '天', '朱', '旦', '央', '灭',
]);

// Textbook pedagogical structure overrides for iconic characters learners study first
const STRUCTURE_OVERRIDES = {
  '日': 'single',
  '目': 'single',
  '口': 'single',
  '田': 'single',
  '山': 'single',
  '水': 'single',
  '火': 'single',
  '木': 'single',
  '土': 'single',
  '月': 'single',
  '大': 'single',
  '小': 'single',
  '中': 'single',
  '天': 'single',
  '王': 'single',
  '马': 'single',
  '鱼': 'single',
  '牛': 'single',
  '羊': 'single',
  '门': 'single',
  '车': 'single',
  '贝': 'single',
  '虫': 'single',
  '米': 'single',
  '耳': 'single',
  '书': 'single',
  '出': 'sur_b',
  '谢': 'lmr',
  '做': 'lmr',
  '树': 'lmr',
  '哪': 'lmr',
  '街': 'lmr',
  '脚': 'lmr',
  '湖': 'lmr',
  '游': 'lmr',
  '倒': 'lmr',
  '搬': 'lmr',
  '激': 'lmr',
};

// Rule overrides for iconic characters
const RULE_OVERRIDES = {
  '十': ['horiz_vert'],
  '干': ['horiz_vert'],
  '王': ['horiz_vert', 'top_bottom'],
  '土': ['horiz_vert', 'top_bottom'],
  '丰': ['horiz_vert', 'top_bottom'],
  '木': ['horiz_vert', 'pie_na'],
  '人': ['pie_na'],
  '八': ['pie_na'],
  '大': ['horiz_vert', 'pie_na'],
  '天': ['top_bottom', 'pie_na'],
  '太': ['pie_na', 'dot_rule'],
  '小': ['center_sides'],
  '水': ['center_sides'],
  '少': ['center_sides'],
  '办': ['center_sides'],
  '山': ['center_sides'],
  '国': ['enter_close', 'dot_rule'],
  '回': ['enter_close'],
  '四': ['enter_close'],
  '日': ['enter_close'],
  '目': ['enter_close'],
  '田': ['enter_close'],
  '白': ['enter_close'],
  '园': ['enter_close'],
  '因': ['enter_close'],
  '图': ['enter_close'],
  '口': ['enter_close'],
  '同': ['outside_inside'],
  '问': ['outside_inside', 'dot_rule'],
  '间': ['outside_inside', 'dot_rule'],
  '月': ['outside_inside'],
  '风': ['outside_inside'],
  '网': ['outside_inside'],
  '周': ['outside_inside'],
  '用': ['outside_inside'],
  '主': ['dot_rule', 'top_bottom'],
  '义': ['dot_rule', 'pie_na'],
  '门': ['dot_rule', 'outside_inside'],
  '我': ['dot_rule', 'left_right'],
  '书': ['dot_rule', 'top_bottom'],
  '玉': ['dot_rule', 'horiz_vert'],
  '广': ['dot_rule', 'outside_inside'],
  '店': ['dot_rule', 'outside_inside'],
  '病': ['dot_rule', 'outside_inside'],
  '这': ['dot_rule', 'outside_inside'],
  '进': ['outside_inside'],
  '边': ['outside_inside'],
  '远': ['outside_inside'],
  '近': ['outside_inside'],
  '过': ['outside_inside', 'dot_rule'],
  '还': ['outside_inside'],
  '道': ['outside_inside'],
  '建': ['outside_inside'],
  '谢': ['left_right'],
  '你': ['left_right'],
  '好': ['left_right'],
};

// Pure-Vietnamese memory hints for core HSK 1-2 characters (ZERO Hán Việt!)
const MEMORY_HINTS = {
  '好': 'Người phụ nữ (女) bên cạnh con nhỏ (子) → tốt đẹp, yêu thương.',
  '休': 'Người (亻) đứng tựa vào thân cây (木) → nghỉ ngơi dưới bóng mát.',
  '明': 'Mặt trời (日) và mặt trăng (月) ở cạnh nhau → sáng tỏ.',
  '看': 'Đưa bàn tay (手/龵) che trên đôi mắt (目) nhìn ra xa → xem, nhìn.',
  '想': 'Nhìn cây gỗ (相: mắt và cây) trong lòng (心) → nghĩ ngợi, nhớ nhung.',
  '听': 'Dùng miệng (口) và chiếc rìu (斤 - phần gợi âm) → lắng nghe.',
  '吃': 'Dùng miệng (口) nhai nuốt phần gợi âm (乞) → ăn uống.',
  '喝': 'Dùng miệng (口) uống nước khi trời nóng khát (曷) → uống.',
  '语': 'Lời nói (讠) của mỗi người đều giống nhau (吾 gợi âm) → ngôn ngữ.',
  '说': 'Lời nói (讠) trao đổi vui vẻ (兑) → nói chuyện.',
  '请': 'Dùng lời nói (讠) nhã nhặn (青 gợi âm qīng → qǐng) → mời, xin.',
  '谢': 'Dùng lời nói (讠) gửi tới người (射) → cảm ơn.',
  '读': 'Dùng lời nói (讠) bán kiến thức (卖 gợi âm) → đọc sách.',
  '认': 'Lời nói (讠) giúp nhận ra con người (人) → nhận biết.',
  '识': 'Lời nói (讠) giúp hiểu biết rõ (只) → quen biết, kiến thức.',
  '话': 'Lời nói (讠) thốt ra từ đầu lưỡi (舌) → lời nói, câu chuyện.',
  '问': 'Mở miệng (口) ở ngoài cánh cửa (门) → hỏi thăm.',
  '间': 'Ánh mặt trời (日) lọt qua khe cửa (门) → gian phòng, khoảng giữa.',
  '闻': 'Đôi tai (耳) áp vào cánh cửa (门) lắng nghe → nghe tin, ngửi.',
  '家': 'Dưới mái nhà (宀) nuôi đàn lợn (豕) → gia đình ấm no.',
  '安': 'Người phụ nữ (女) bình yên dưới mái nhà (宀) → an toàn, yên ổn.',
  '字': 'Đứa con (子) được dạy dưới mái nhà (宀) → chữ viết.',
  '学': 'Đứa trẻ (子) dùng hai tay học tập dưới mái nhà (冖) → học hành.',
  '校': 'Cơ sở làm bằng gỗ (木) để giao lưu học tập (交) → trường học.',
  '林': 'Hai cái cây (木 + 木) đứng cạnh nhau → khu rừng nhỏ.',
  '森': 'Ba cái cây (木 + 木 + 木) xếp chồng → rừng rậm xanh thẳm.',
  '本': 'Gạch ngang đánh dấu ở phần gốc của cây (木) → gốc rễ, quyển sách.',
  '末': 'Gạch ngang đánh dấu ở phần ngọn của cây (木) → phần cuối, ngọn.',
  '从': 'Một người (人) đi nối bước theo một người (人) khác → đi theo, từ.',
  '众': 'Ba người (人 + 人 + 人) quây quần → đông đúc, quần chúng.',
  '坐': 'Hai người (从) cùng ngồi trên mặt đất (土) → ngồi.',
  '男': 'Người dùng sức lực (力) làm việc ngoài đồng ruộng (田) → đàn ông.',
  '妈': 'Người phụ nữ (女) kết hợp gợi âm "mǎ" (马) → mẹ.',
  '吗': 'Dấu miệng hỏi han (口) kết hợp gợi âm "mǎ" (马) → từ để hỏi "không?".',
  '她': 'Người phụ nữ (女) cộng phần "也" → cô ấy, bà ấy.',
  '他': 'Một người (亻) đứng riêng bên "也" → anh ấy, ông ấy.',
  '你': 'Người đứng bên trái (亻) hướng về phía đối diện (尔) → bạn.',
  '您': 'Chữ "bạn" (你) đặt trên trái tim (心) → ngài, bạn (lịch sự).',
  '们': 'Nhóm người (亻) đứng trước cánh cửa (门) → hậu tố chỉ số nhiều.',
  '住': 'Con người (亻) có nơi làm chủ (主) để sinh sống → cư trú, ở.',
  '做': 'Người (亻) làm việc cổ xưa/truyền thống (故) → làm.',
  '作': 'Người (亻) bắt tay tạo việc (乍) → sáng tác, làm việc.',
  '信': 'Người (亻) giữ đúng lời nói (言) → đáng tin cậy, lá thư.',
  '件': 'Con người (亻) và con bò (牛) → từng vật, sự kiện.',
  '晴': 'Mặt trời (日) trong xanh (青 gợi âm) → trời nắng đẹp.',
  '清': 'Dòng nước (氵) xanh trong (青 gợi âm) → trong sạch.',
  '情': 'Tâm trạng (忄) xanh tươi sâu lắng (青 gợi âm) → tình cảm.',
  '睛': 'Đôi mắt (目) sáng trong (青 gợi âm) → con ngươi.',
  '海': 'Vùng nước (氵) rộng chứa mọi dòng sông (每) → biển cả.',
  '河': 'Dòng nước (氵) có thể (可 gợi âm) chảy xuôi → con sông.',
  '洗': 'Dùng nước (氵) rửa sạch từ trước (先) → giặt, rửa.',
  '游': 'Bơi lội trên dòng nước (氵) → đi bơi, du lịch.',
  '没': 'Mặt nước (氵) nhấn chìm đồ vật → không có, chưa.',
  '泪': 'Giọt nước (氵) chảy ra từ mắt (目) → nước mắt.',
  '热': 'Bàn tay cầm lửa (灬 ở dưới) → nóng nực.',
  '点': 'Ngọn lửa nhỏ (灬) tạo chấm đen → giờ giấc, điểm nhỏ, gọi món.',
  '黑': 'Khói lửa (灬) hun đen ống khói → màu đen.',
  '秋': 'Cây lúa (禾) chín vàng như lửa (火) → mùa thu.',
  '种': 'Cây lúa (禾) trồng ở giữa đất (中) → gieo trồng, loại.',
  '香': 'Mùi thơm của lúa chín (禾) dưới ánh nắng (日) → thơm.',
  '尖': 'Đầu trên nhỏ (小), phần dưới lớn (大) → đầu nhọn.',
  '尘': 'Hạt đất (土) nhỏ xíu (小) bay lơ lửng → hạt bụi.',
  '国': 'Viên ngọc quý (玉) được tường thành (囗) bảo vệ → quốc gia.',
  '回': 'Ô vuông nhỏ (口) lồng trong ô lớn (囗) → quay trở về.',
  '困': 'Cái cây (木) bị nhốt trong bốn bức tường (囗) → khó khăn, buồn ngủ.',
  '因': 'Người lớn (大) nằm gọn trong khung (囗) → nguyên nhân, bởi vì.',
  '花': 'Loài cỏ cây (艹) biến hóa (化) rực rỡ → bông hoa.',
  '茶': 'Cỏ cây (艹) mọc nơi người (人) hái lá gỗ (木) → trà.',
  '菜': 'Rau lá (艹) được hái xuống (采) → món ăn, rau củ.',
  '草': 'Thực vật (艹) mọc sớm (早) trên mặt đất → cỏ.',
  '药': 'Thảo mộc (艹) ước hẹn (约 gợi âm) chữa lành → thuốc.',
  '买': 'Hình dáng người gom đồ vật → mua.',
  '卖': 'Thêm dấu "十" phía trên chữ mua (买) → bán.',
  '打': 'Dùng bàn tay (扌) gõ vào chiếc đinh (丁) → đánh, chơi thể thao.',
  '找': 'Dùng bàn tay (扌) cầm cây giáo (戈) đi tìm → tìm kiếm.',
  '把': 'Dùng bàn tay (扌) nắm giữ (巴) → cầm nắm, lượng từ.',
  '拉': 'Dùng tay (扌) kéo người đứng (立) → kéo lại.',
  '排': 'Dùng tay (扌) xếp hàng ngay ngắn (非) → xếp hàng.',
  '跑': 'Đôi chân (⻊) quấn bước (包 gợi âm) thật nhanh → chạy.',
  '路': 'Đôi chân (⻊) đi qua từng nơi (各) → con đường.',
  '跳': 'Đôi chân (⻊) bật lên cao (兆) → nhảy.',
  '踢': 'Đôi chân (⻊) vung ra (易) → đá bóng.',
  '饿': 'Đói bụng cần ăn uống (饣), liên quan bản thân (我 gợi âm) → đói.',
  '饭': 'Thức ăn (饣) nấu đều trở mặt (反) → cơm, bữa ăn.',
  '饺': 'Món ăn (饣) gói mép giao nhau (交) → sủi cảo.',
  '馆': 'Nơi phục vụ ăn uống nghỉ ngơi (饣) có mái che (官) → quán ăn, nhà khách.',
  '钱': 'Vật bằng kim loại (钅) nhỏ bé (戋) → tiền bạc.',
  '钟': 'Đồ kim loại (钅) đặt chính giữa (中) điểm giờ → đồng hồ.',
  '铁': 'Kim loại (钅) cứng làm nên đường ray (失) → sắt.',
  '红': 'Sợi tơ (纟) dệt thủ công (工) → màu đỏ.',
  '绿': 'Sợi tơ (纟) nhuộm màu cây lá (录) → màu xanh lá.',
  '纸': 'Sợi vải/tơ (纟) ép mỏng phẳng (氏) → tờ giấy.',
  '给': 'Sợi tơ (纟) nối liền hợp lại (合) → đưa cho, tặng.',
  '经': 'Sợi dọc khung cửi (纟) chảy đều → trải qua, đã từng.',
  '车': 'Hình nhìn từ trên xuống của chiếc xe có hai bánh và trục ngang → xe cộ.',
  '马': 'Hình dáng con ngựa đang đứng có bờm và bốn chân → con ngựa.',
  '鸟': 'Hình con chim nhỏ có mắt chấm và đuôi dài → con chim.',
  '鱼': 'Hình con cá có đầu, vây, thân vảy và đuôi → con cá.',
  '牛': 'Hình đầu con bò có cặp sừng cong hướng lên → con bò.',
  '羊': 'Hình đầu con dê với hai sừng đối xứng → con dê, cừu.',
  '狗': 'Thú bốn chân (犭) gợi âm "gǒu" (句) → con chó.',
  '猫': 'Thú bốn chân (犭) hay bắt chuột ngoài ruộng cỏ (苗) → con mèo.',
  '猪': 'Thú bốn chân (犭) nuôi cùng nhà (者) → con lợn.',
  '快': 'Cảm xúc (忄) dâng nhanh khi mở bung (夬) → nhanh, vui vẻ.',
  '慢': 'Tâm trạng (忄) thong thả chậm rãi (曼) → chậm.',
  '忙': 'Trái tim (忄) không kịp nghỉ (亡) → bận rộn.',
  '怕': 'Cảm xúc (忄) mặt tái trắng (白) → sợ hãi.',
  '懂': 'Trong lòng (忄) hiểu sâu tận gốc (董) → hiểu rõ.',
  '忘': 'Đánh mất (亡) khỏi trái tim (心) → quên.',
  '爱': 'Bàn tay che chở đặt trái tim yêu thương cho bạn bè (友) → yêu quý.',
  '您': 'Chữ 你 đặt trên trái tim (心) → kính trọng gọi "bạn, ngài".',
  '思': 'Mảnh ruộng tâm tư (田) đặt trên trái tim (心) → suy nghĩ.',
  '息': 'Tự lắng nghe (自) nhịp trái tim (心) → hơi thở, nghỉ ngơi.',
  '远': 'Con đường (辶) kéo dài xa xăm (元) → xa.',
  '近': 'Con đường (辶) ngắn trong tầm tay (斤) → gần.',
  '进': 'Bước đi trên đường (辶) hướng thẳng về trước (井) → đi vào.',
  '出': 'Hai ngọn núi xếp chồng hoặc mầm cây nhô lên → đi ra.',
  '这': 'Bước chân (辶) đi tới chỉ rõ văn bản/vật (文) → này, đây.',
  '送': 'Bước đi trên đường (辶) tiễn đưa quà (关) → tặng, tiễn.',
  '过': 'Bước qua (辶) từng đơn vị đo nhỏ (寸) → đi qua, từng.',
  '还': 'Bước trên đường (辶) trở lại không thiếu (不) → vẫn còn, trả lại.',
  '边': 'Bước dọc đường (辶) men theo sức lực (力) → bên cạnh.',
  '道': 'Bước trên đường (辶) có người dẫn đầu (首) → con đường, đạo lý.',
  '院': 'Gò đồi/bức tường (阝 trái) bao quanh ngôi nhà (完) → sân, viện.',
  '阳': 'Bên cạnh gò núi (阝 trái) nơi mặt trời (日) chiếu sáng → ánh nắng, dương.',
  '阴': 'Sườn đồi (阝 trái) khuất bóng chỉ thấy mặt trăng (月) → râm mát, âm.',
  '都': 'Một vùng đất lớn (阝 phải) đông người sinh sống (者) → đều, thủ đô.',
  '邮': 'Vùng đất (阝 phải) nối các trạm chuyển thư (由) → bưu điện.',
  '病': 'Nằm trên giường bệnh (疒) ở hướng bên trong (丙) → ốm đau.',
  '瘦': 'Cơ thể (疒) gầy gò sau thời gian dài (叟) → gầy.',
  '疼': 'Cơn đau (疒) nhức buốt mùa đông (冬) → đau nhức.',
  '店': 'Ngôi nhà có mái hiên (广) bày hàng bán (占) → cửa hàng.',
  '床': 'Dưới mái hiên (广) đặt khung gỗ (木) để ngủ → cái giường.',
  '座': 'Dưới mái hiên (广) là chỗ ngồi (坐) → chỗ ngồi.',
  '厅': 'Dưới mái hiên (广) có bàn ngang gọn gàng (丁) → phòng khách, sảnh.',
  '脑': 'Bộ phận cơ thể (⺼/月) chứa suy nghĩ ở đầu → bộ não, máy tính.',
  '腿': 'Bộ phận cơ thể (⺼/月) giúp bước lùi tiến (退) → chân, đùi.',
  '脚': 'Bộ phận cơ thể (⺼/月) ở phía dưới cùng → bàn chân.',
  '脸': 'Bộ phận cơ thể (⺼/月) thể hiện biểu cảm (佥) → khuôn mặt.',
  '胖': 'Cơ thể (⺼/月) đầy đặn tròn hơn một nửa (半) → mập, béo.',
  '肚': 'Bộ phận cơ thể (⺼/月) giống bầu đất chứa đồ ăn (土) → cái bụng.',
  '明': 'Mặt trời (日) + Mặt trăng (月) → sáng tỏ, ngày mai.',
  '晚': 'Mặt trời (日) khuất dần khi buông màn (免) → buổi tối, muộn.',
  '早': 'Mặt trời (日) vừa nhô cao trên mốc số mười (十) → sáng sớm.',
  '星': 'Ánh sáng trên trời (日) sinh sôi (生) → ngôi sao.',
  '春': 'Ba người đi dưới ánh nắng (日) ấm áp → mùa xuân.',
  '雪': 'Hạt mưa (雨) rơi xuống có thể gom quét lại (彐) → tuyết rơi.',
  '云': 'Hình làn mây cuộn trôi trên bầu trời → đám mây.',
  '电': 'Cánh đồng (田) có tia chớp kéo dài xuyên qua → điện.',
  '风': 'Khung mở đón luồng khí lướt qua → cơn gió.',
  '冷': 'Hai giọt băng (冫) lạnh buốt khi ra lệnh (令) → lạnh.',
  '冰': 'Hai giọt băng (冫) kết đông từ nước (水) → nước đá.',
  '准': 'Hai nét băng (冫) kết hợp con chim đứng vững (隹) → chính xác, chuẩn bị.',
  '笑': 'Cành tre (⺮) đung đưa như người nghiêng đầu cười (夭) → cười.',
  '笔': 'Cây bút làm bằng thân tre (⺮) và chùm lông (毛) → cây bút.',
  '筷': 'Đồ gắp làm bằng tre (⺮) giúp ăn nhanh (快) → đôi đũa.',
  '篮': 'Chiếc giỏ đan bằng tre (⺮) → cái rổ, bóng rổ.',
  '穿': 'Thò răng (牙) chui qua hang động (穴) → mặc quần áo, xuyên qua.',
  '空': 'Trong hang (穴) có công việc/khoảng trống (工) → bầu trời, trống rỗng.',
  '窗': 'Lỗ thoáng (穴) mở ra khung kính bên trong → cửa sổ.',
  '生': 'Cây mầm nhỏ vươn lên từ mặt đất → sinh ra, cuộc sống.',
  '先': 'Bước chân đi phía trước mặt đất → trước tiên.',
  '去': 'Người rời khỏi mặt đất → đi.',
  '来': 'Hình bông lúa mạch trĩu hạt mang về → đến.',
  '在': 'Cái cây cắm rễ trên mặt đất (土) → đang ở, tại.',
  '有': 'Bàn tay cầm miếng thịt/mặt trăng (月) → có.',
  '朋': 'Hai vầng trăng (月 + 月) song hành nhau → bạn bè.',
  '友': 'Hai bàn tay cùng nắm lấy nhau → tình bạn.',
  '多': 'Hai buổi tối (夕 + 夕) nối tiếp nhau → nhiều.',
  '少': 'Chữ nhỏ (小) phẩy thêm nét bớt đi → ít.',
  '高': 'Hình dáng tòa lầu cao có mái, gác trên và cổng rộng dưới → cao.',
  '中': 'Nét sổ xuyên ngay chính giữa ô vuông (口) → ở giữa, Trung Quốc.',
  '东': 'Mặt trời mọc ló lên phía sau thân cây → hướng đông.',
  '西': 'Hình tổ chim lúc mặt trời lặn → hướng tây.',
  '北': 'Hai người ngồi quay lưng lại nhau tránh gió rét → hướng bắc.',
  '口': 'Hình chiếc miệng mở → miệng, lượng từ.',
  '目': 'Hình con mắt xoay dọc có hai đường mí → đôi mắt.',
  '耳': 'Hình vành tai người → cái tai.',
  '手': 'Hình năm ngón tay xòe ra → bàn tay.',
  '心': 'Hình quả tim đang đập với ba giọt điểm xung quanh → trái tim, tâm trí.',
  '日': 'Hình mặt trời tròn có chấm sáng ở giữa → ngày, mặt trời.',
  '月': 'Hình vầng trăng lưỡi liềm trên bầu trời → tháng, mặt trăng.',
  '山': 'Hình ba đỉnh núi nhấp nhô → ngọn núi.',
  '水': 'Hình dòng suối chảy ở giữa với hai bờ sóng → nước.',
  '火': 'Hình ngọn lửa bập bùng với tia lửa bắn hai bên → lửa.',
  '木': 'Hình cái cây có thân thẳng, cành xòe và rễ bám đất → cây gỗ.',
  '土': 'Đất đắp cao trên mặt nền ngang → đất đai.',
  '田': 'Hình mảnh ruộng chia làm bốn ô vuông đều → ruộng đồng.',
  '人': 'Hình người bước nghiêng dang hai chân vững vàng → con người.',
  '大': 'Hình người dang rộng hai tay và hai chân → to lớn.',
  '天': 'Trên đầu người lớn (大) là bầu trời (一) → trời, ngày.',
  '太': 'Chữ lớn (大) thêm dấu chấm nhỏ nhấn mạnh → quá, lắm.',
  '夫': 'Người lớn (大) cài trâm ngang trên đầu → chồng, đàn ông trưởng thành.',
  '子': 'Hình em bé quấn tã giơ hai tay → con cái.',
  '女': 'Hình người phụ nữ ngồi duyên dáng chắp tay → phụ nữ.',
  '门': 'Hình hai cánh cửa khép mở cân đối → cánh cửa.',
  '开': 'Hai tay đẩy thanh chốt ngang mở tung cửa → mở ra.',
  '关': 'Đóng then cài cánh cửa lại → đóng lại, tắt.',
};

// Pure Vietnamese fallback glosses for common structural/sub-component glyphs not cleanly in CVDICT
const COMPONENT_FALLBACK_VI = {
  '一': 'một, nét ngang',
  '丨': 'nét sổ thẳng',
  '丶': 'dấu chấm',
  '丿': 'nét phẩy',
  '乙': 'nét cong gập',
  '亅': 'nét sổ móc',
  '乛': 'nét ngang gập',
  '乚': 'nét sổ cong móc',
  '⺈': 'đầu dao/lưỡi cắt',
  '𠆢': 'mái người',
  '丷': 'hai chấm đối xứng',
  '㔾': 'dấu con dấu',
  '𠃌': 'nét ngang gập móc',
  '𠃋': 'nét phẩy gập',
  '𡿨': 'nét phẩy chấm',
  '龵': 'biến thể tay (trên)',
  '⺕': 'biến thể mõm lợn',
  '⺝': 'biến thể mặt trăng',
  '⺼': 'cơ thể, thịt',
  '⺗': 'biến thể tim (dưới)',
  '⺮': 'tre trúc',
  '⺷': 'biến thể dê',
  '⺶': 'biến thể dê',
  '⺳': 'biến thể lưới',
  '⺻': 'biến thể cây bút',
  '⺾': 'cỏ cây',
  '⺪': 'biến thể tấm vải',
  '⺍': 'biến thể nhỏ',
  '⺌': 'biến thể nhỏ',
  '⺖': 'cảm xúc, tâm trạng',
  '⺘': 'bàn tay',
  '⺡': 'nước',
  '⺣': 'ngọn lửa (dưới)',
  '⺤': 'móng vuốt / tay úp',
  '⺨': 'thú bốn chân',
  '⺩': 'ngọc quý',
  '⺫': 'mắt',
  '⺭': 'lễ nghi, cầu phúc',
  '⺰': 'sợi tơ',
  '⻂': 'quần áo',
  '⻅': 'nhìn thấy',
  '⻉': 'tiền bạc, vỏ sò',
  '⻋': 'xe cộ',
  '⻌': 'con đường, di chuyển',
  '⻏': 'vùng đất (phải)',
  '⻐': 'kim loại',
  '⻔': 'cổng cửa',
  '⻖': 'gò đồi (trái)',
  '⻗': 'mưa, thời tiết',
  '⻚': 'cái đầu, trang sách',
  '⻛': 'cơn gió',
  '⻜': 'bay lượn',
  '⻠': 'ăn uống',
  '⻢': 'con ngựa',
  '⻥': 'con cá',
  '⻦': 'con chim',
  '⻊': 'bàn chân',
  '亻': 'người',
  '氵': 'nước',
  '扌': 'tay',
  '讠': 'lời nói',
  '忄': 'tim, cảm xúc',
  '艹': 'cỏ cây',
  '辶': 'con đường, di chuyển',
  '刂': 'con dao',
  '犭': 'thú bốn chân',
  '衤': 'quần áo',
  '礻': 'lễ nghi, cầu phúc',
  '攵': 'tay gõ nhẹ',
  '钅': 'kim loại, vàng',
  '饣': 'ăn uống, thức ăn',
  '纟': 'sợi tơ, dệt may',
  '灬': 'ngọn lửa',
  '阝': 'gò đồi (trái) / vùng đất (phải)',
  '宀': 'mái nhà',
  '广': 'mái hiên nhà',
  '疒': 'bệnh tật',
  '彳': 'bước đi ngắn',
  '廴': 'bước dài',
  '罒': 'lưới',
  '爫': 'móng vuốt / bàn tay úp',
  '耂': 'người già',
  '⻞': 'ăn uống',
  '⻟': 'ăn uống',
  '⺈': 'đầu nét dao',
  '覀': 'nắp đậy trên',
  '氺': 'dòng nước',
  '牜': 'trâu bò',
  '攵': 'tay cầm que gõ',
  '冂': 'khung mở dưới',
  '冖': 'khăn trùm trên',
  '亠': 'nắp trên',
  '冫': 'băng lạnh',
  '勹': 'ôm bọc',
  '匚': 'hộp mở phải',
  '匸': 'ngăn che giấu',
  '卩': 'con dấu / quỳ gối',
  '厶': 'riêng tư',
  '夂': 'bước chậm',
  '夊': 'bước kéo dài',
  '凵': 'khung mở trên',
  '囗': 'khung vây kín',
  '兀': 'đỉnh bằng cao',
  '彑': 'mõm lợn',
  '彐': 'bàn tay ngang / mõm lợn',
  '彡': 'hoa văn trang trí',
  '丬': 'mảnh ván trái',
  '禸': 'dấu chân thú',
  '癶': 'hai chân bước lên',
  '虍': 'vằn hổ',
  '勹': 'ôm bọc',
  '夬': 'rẽ đôi, quyết đoán',
  '艮': 'ngoảnh lại, giới hạn',
  '龴': 'đầu nét móc',
  '': 'phần nét ghép',
  '𠂊': 'phần nét trên',
  '𠂉': 'phần phẩy ngang',
  '𠃓': 'khung gập phải',
  '𠂇': 'tay trái',
  '𡗗': 'phần trên chữ xuân',
  '𢆉': 'phần trên chữ nam',
  '𠫓': 'phần nét dựng',
  '𠬝': 'tay cầm đồ',
  '𦉪': 'mạng lưới',
  '𧘇': 'gấu áo dưới',
  '𠮛': 'hình khối nhỏ',
  '𠃌': 'nét ngang gập móc',
  '': 'phần nét ghép',
  '㐅': 'hình đan chéo',
  '乄': 'nét giao chéo',
  '𠂔': 'dáng cây thẳng',
  '𠆣': 'bộ phận ghép',
  '㕣': 'dòng khe nhỏ',
  '𠬢': 'tay cầm',
  '㐬': 'dòng chảy',
  '𠫔': 'phần nét dựng',
  '𠔼': 'phần mái che',
  '㇗': 'nét sổ gập',
  '𠃎': 'nét gập',
  '尔': 'bạn, gần gũi',
  '吾': 'bản thân (gợi âm)',
  '青': 'màu xanh (gợi âm)',
  '每': 'mỗi một',
  '占': 'chiếm giữ, dự đoán',
  '反': 'ngược lại',
  '交': 'giao lưu, trao đổi',
  '官': 'công sở, chức vụ',
  '丙': 'bên trong, thứ ba',
  '冬': 'mùa đông',
  '叟': 'người cao tuổi',
  '元': 'đầu tiên, đơn vị tiền',
  '井': 'cái giếng',
  '关': 'đóng lại, quan hệ',
  '各': 'mỗi cái',
  '兆': 'triệu, dấu hiệu',
  '易': 'dễ dàng, thay đổi',
  '化': 'biến hóa',
  '早': 'sáng sớm',
  '采': 'hái lượm',
  '约': 'ước hẹn',
  '丁': 'cái đinh, thứ tư',
  '巴': 'bám giữ (gợi âm)',
  '故': 'cũ, nguyên nhân',
  '乍': 'chợt mới',
  '免': 'miễn, buông bỏ',
  '录': 'ghi chép (gợi âm)',
  '合': 'hợp lại',
  '董': 'chủ trì, hiểu sâu',
  '曼': 'dài mềm, chậm',
  '亡': 'mất đi',
  '退': 'lùi lại',
  '佥': 'cùng nhau',
  '由': 'bởi do',
  '者': 'người, cái đó',
  '完': 'hoàn chỉnh',
  '令': 'ra lệnh',
  '失': 'mất (gợi âm)',
  '戋': 'nhỏ bé (gợi âm)',
  '苗': 'cây mạ non',
  '句': 'câu văn (gợi âm)',
  '曷': 'gợi âm "hē/kě"',
  '乞': 'xin (gợi âm)',
  '兑': 'đổi, vui vẻ',
  '射': 'bắn tên (gợi âm)',
  '卖': 'bán',
  '只': 'chỉ (gợi âm)',
  '相': 'nhìn ngắm lẫn nhau',
  '井': 'cái giếng',
  '焉': 'bộ phận ghép',
  '壴': 'trống xưa',
  '畐': 'đầy đủ',
  '咼': 'hình khối nhỏ',
  '肙': 'gợi âm "yuān"',
  '亼': 'góp lại',
  '畺': 'ranh giới ruộng',
  '⿱': 'ghép trên–dưới',
  '⿰': 'ghép trái–phải',
  '亖': 'bốn vạch',
  '丌': 'bệ đỡ',
  '丩': 'dây leo quấn',
  '丷': 'hai nét điểm trên',
  '𠂆': 'vách nghiêng',
  '𠂊': 'người nghiêng',
  '𠆢': 'mái người che',
  '𠃑': 'nét gập trái',
  '𠂎': 'nhánh nhỏ',
  '𠃄': 'nét gập',
  '𠃏': 'khung hở',
  '𠂹': 'dáng người',
  '𠫤': 'hình khối',
  '𠂤': 'gò đất',
  '𡈼': 'chân đứng',
  '𢎘': 'nhánh cây',
  '𢀖': 'hình khối',
  '𢦏': 'phần vũ khí',
  '𣥂': 'bước chân',
  '𤴓': 'dáng chân',
  '𥫗': 'lá tre',
  '𦈢': 'dây dệt',
  '𦍌': 'đầu dê',
  '𧰨': 'thân lợn',
  '𨸏': 'bậc đất',
  '𩙿': 'bên ăn uống',
  '𩠐': 'phần đầu',
  '𠮦': 'phần miệng',
  '𫠠': 'phần thân',
  '𬺰': 'nét ghép',
  '𭕄': 'phần cỏ cây',
  '': 'chấm nhỏ',
  '': 'phần trên',
  '': 'phần phải',
  '': 'bộ phận ghép',
  '': 'phần đất',
  '': 'phần ngang',
  '': 'phần nét',
  '': 'tre trúc',
  '': 'phần nét',
  '': 'bàn chân',
  '': 'phần nét',
  '': 'phần nét',
  '': 'phần nét',
  '⺀': 'hai chấm',
  '⺁': 'vách đá',
  '⺄': 'nét cong móc',
  '⺅': 'người',
  '⺆': 'khung mở dưới',
  '⺇': 'bàn thấp',
  '⺉': 'con dao',
  '⺊': 'xem quẻ',
  '⺋': 'con dấu',
  '⺎': 'chân yếu',
  '⺏': 'chân yếu',
  '⺐': 'chân yếu',
  '⺒': 'rắn/bản thân',
  '⺓': 'sợi nhỏ',
  '⺔': 'mõm lợn',
  '⺙': 'tay gõ nhẹ',
  '⺛': 'không có',
  '⺞': 'xương tàn',
  '⺟': 'mẹ',
  '⺠': 'người dân',
  '⺢': 'dòng nước',
  '⺥': 'móng vuốt',
  '⺦': 'mảnh ván',
  '⺧': 'trâu bò',
  '⺬': 'lễ nghi',
  '⺯': 'sợi tơ',
  '⺱': 'lưới',
  '⺲': 'lưới',
  '⺴': 'lưới',
  '⺵': 'lưới',
  '⺸': 'con dê',
  '⺹': 'người già',
  '⺺': 'cây bút',
  '⺿': 'cỏ cây',
  '⻀': 'cỏ cây',
  '⻁': 'vằn hổ',
  '⻃': 'nắp đậy',
  '⻄': 'hướng tây',
  '⻇': 'sừng thú',
  '⻍': 'con đường',
  '⻎': 'con đường',
  '⻑': 'dài lâu',
  '⻒': 'dài lâu',
  '⻓': 'dài lâu',
  '⻘': 'màu xanh',
  '⻙': 'da mềm',
  '⻝': 'ăn uống',
  '⻣': 'xương',
  '⻨': 'lúa mì',
  '⻩': 'màu vàng',
  '⻫': 'ngay ngắn',
  '⻬': 'ngay ngắn',
  '⻭': 'hàm răng',
  '⻯': 'con rồng',
  '⻳': 'con rùa',
  '卩': 'con dấu / quỳ gối',
  '㔾': 'con dấu',
  '㇀': 'nét hất',
  '㇇': 'nét ngang phẩy',
  '㇉': 'nét sổ gập gập móc',
  '㇊': 'nét ngang gập hất',
  '㇋': 'nét ngang phẩy cong móc',
  '㇂': 'nét nghiêng móc',
  '㇃': 'nét nằm móc',
  '㇄': 'nét sổ cong',
  '乀': 'nét mác',
  '丨': 'nét sổ',
  '丿': 'nét phẩy',
  '丶': 'nét chấm',
  '乛': 'nét ngang gập',
  '丷': 'hai chấm đối xứng',
  '刂': 'con dao',
  '忄': 'tim, cảm xúc',
  '扌': 'bàn tay',
  '氵': 'nước',
  '犭': 'thú bốn chân',
  '艹': 'cỏ cây',
  '辶': 'con đường, di chuyển',
  '讠': 'lời nói',
  '钅': 'kim loại',
  '饣': 'ăn uống',
  '纟': 'sợi tơ',
  '衤': 'quần áo',
  '礻': 'lễ nghi, cầu phúc',
  '亻': 'người',
  '阝': 'gò đồi / vùng đất',
  '乚': 'nét cong móc',
  '乙': 'nét cong gập',
  '㐌': 'phần nét ghép (gợi âm)',
  '㐱': 'chòm tóc / hoa văn',
  '㒼': 'đều đặn, phủ kín',
  '㝵': 'đạt được',
  '㠯': 'dùng để (dạng xưa của 以)',
  '㢟': 'kéo dài',
  '㥯': 'ẩn sâu, cẩn thận',
  '䍃': 'đồ gốm / chuyển động',
  '丂': 'gợi âm (chữ cổ)',
  '丄': 'phía trên (dạng cổ của 上)',
  '並': 'song song, cùng nhau',
  '仌': 'hai người / băng lạnh',
  '兄': 'anh trai',
  '冋': 'khung rộng ngoài',
  '冎': 'xương cốt (phần ghép)',
  '冡': 'phủ che trên',
  '刅': 'lưỡi dao',
  '匍': 'bò trườn',
  '卂': 'bay nhanh',
  '厃': 'chỗ cao nhìn xuống',
  '厤': 'trải qua, lịch ngày',
  '厷': 'cánh tay trên',
  '叀': 'chuyên tâm',
  '叚': 'mượn, giả (gợi âm)',
  '吂': 'phần ghép âm',
  '咅': 'nhổ ra, phần gợi âm',
  '哉': 'tiếng cảm thán (gợi âm)',
  '啇': 'phần gốc (gợi âm)',
  '圤': 'khối đất nhỏ',
  '壯': 'khỏe mạnh (dạng gốc)',
  '夅': 'đi xuống (gợi âm)',
  '夋': 'bước chậm (gợi âm)',
  '妟': 'yên bình',
  '尗': 'hạt đậu',
  '屚': 'giọt nước rỉ',
  '巿': 'tấm che vải nhỏ',
  '帀': 'quay một vòng',
  '彖': 'lời giải, con vật nhỏ',
  '戉': 'cái rìu lớn',
  '昜': 'ánh sáng mặt trời (gợi âm)',
  '昷': 'ấm áp, ôn hòa',
  '毌': 'xâu xuyên qua',
  '氾': 'nước tràn',
  '洰': 'nước chảy (gợi âm)',
  '無': 'không có (dạng gốc của 无)',
  '犮': 'chân chó bước (gợi âm)',
  '犾': 'hai con chó đối mặt',
  '玨': 'hai viên ngọc',
  '異': 'khác biệt (dạng gốc của 异)',
  '皃': 'dáng vẻ',
  '矣': 'trợ từ cổ (gợi âm)',
  '矦': 'bia bắn tên (gợi âm)',
  '罙': 'thả sâu xuống',
  '耑': 'đầu mút, ngay thẳng',
  '臱': 'không nhìn rõ',
  '舉': 'nâng lên (dạng gốc của 举)',
  '荅': 'đáp lại (gợi âm)',
  '觜': 'mỏ chim (gợi âm)',
  '龶': 'phần trên cây cỏ',
  '龹': 'phần đầu chữ 卷/券',
  '龺': 'phần trên chữ 朝/韩',
  '亍': 'bước chân nhỏ phải',
};

// Parse radicals from src/data/radicalsData.ts so single source of truth stays in sync
function loadRadicalsFromTS() {
  const src = fs.readFileSync(RADICALS_TS_PATH, 'utf8');
  const entries = [];
  const lineRe = /\{\s*id:\s*(\d+),\s*glyph:\s*'([^']+)',\s*variants:\s*\[([^\]]*)\],\s*nameVi:\s*'([^']+)',\s*pinyin:\s*'([^']+)',\s*strokes:\s*(\d+),\s*category:\s*'([^']+)',\s*meaningVi:\s*'([^']+)',\s*position:\s*'([^']+)',\s*isCore:\s*(true|false),\s*practiceChar:\s*'([^']+)'\s*\}/g;
  let m;
  while ((m = lineRe.exec(src))) {
    const variants = m[3]
      .split(',')
      .map((s) => s.trim().replace(/^'|'$/g, ''))
      .filter(Boolean);
    const shortName = m[4].replace(/^Bộ\s+/i, '').trim().toLowerCase();
    entries.push({
      id: Number(m[1]),
      glyph: m[2],
      variants,
      nameVi: m[4],
      shortName,
      pinyin: m[5],
      meaningVi: m[8],
      practiceChar: m[11],
    });
  }
  const byGlyph = new Map();
  for (const e of entries) {
    if (!byGlyph.has(e.glyph)) byGlyph.set(e.glyph, e);
    for (const v of e.variants) {
      if (!byGlyph.has(v)) byGlyph.set(v, e);
    }
  }
  return { entries, byGlyph };
}

// Parse example chars referenced in writingRulesData.ts
function loadRuleExamples() {
  const src = fs.readFileSync(RULES_TS_PATH, 'utf8');
  const chars = new Set();
  for (const m of src.matchAll(/char:\s*'([^']+)'/g)) {
    for (const ch of m[1]) if (CJK_RE.test(ch)) chars.add(ch);
  }
  for (const m of src.matchAll(/result:\s*'([^']+)'/g)) {
    for (const ch of m[1]) if (CJK_RE.test(ch)) chars.add(ch);
  }
  return chars;
}

// Clean a single Vietnamese meaning string from CVDICT or HSK data
function cleanVietnameseGloss(raw) {
  if (!raw) return '';
  let s = raw
    .replace(/\[[^\]]+\]/g, '')
    .replace(/[^\s\[\]|/]+\|([^\s\[\]|/]+)\[[^\]]+\]/g, '$1')
    .replace(/(CL:|Lượng từ:|LT:)[^;\/]*/gi, '')
    .replace(/\((?:Đài Loan|tiếng lóng|từ vay mượn|cổ|văn ngôn|thường dùng|phương ngữ|viết tắt|Hàn|Nhật)[^)]*\)/gi, '')
    .replace(/\([^)]*\)/g, (m) => (m.length > 28 ? '' : m))
    .replace(/\([^)]*$/g, '')
    .replace(/^(biến thể của|xem thêm|xem|viết tắt của|cách viết khác của|cách viết thay thế|bộ phận|họ )\b[^;\/]*/gi, '')
    .replace(/tương phản\s*:[^;\/]*/gi, '')
    .replace(/đồng nghĩa\s*:[^;\/]*/gi, '')
    .replace(/trái nghĩa\s*:[^;\/]*/gi, '')
    .replace(/[\/]/g, '; ')
    .replace(/\s+/g, ' ')
    .trim();

  const seen = new Set();
  const parts = s
    .split(/[;,]/)
    .map((p) => {
      let clean = p.replace(/^[\s,.;:–-]+|[\s,.;:–-]+$/g, '').trim();
      if ((clean.match(/\(/g) || []).length > (clean.match(/\)/g) || []).length) {
        clean = clean.replace(/\s*\([^)]*$/g, '').trim();
      }
      if ((clean.match(/\)/g) || []).length > (clean.match(/\(/g) || []).length) {
        clean = clean.replace(/^[^(]*\)\s*/g, '').trim();
      }
      return clean;
    })
    .filter((p) => {
      if (!p) return false;
      if (p.length > 48) return false;
      if (/^(biến thể|xem thêm|cách viết|dùng trong|tên riêng|họ người|tên người|\(đại từ\))/i.test(p)) {
        // strip only leading POS tag like "(đại từ) "
        return false;
      }
      if (/[\u4e00-\u9fff]/.test(p)) return false;
      const key = p.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      // Filter obvious raw English strings
      if (/^[a-zA-Z\s,'-]+$/.test(p) && !/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(p)) {
        const viPlainOk = new Set([
          'ba', 'me', 'cha', 'con', 'anh', 'em', 'ong', 'hai', 'tam', 'muoi', 'di', 'den', 'an', 'uong',
          'la', 'co', 'khong', 'nha', 'xe', 'ca', 'bo', 'de', 'ga', 'cho', 'meo', 'hoa', 'la', 'cay',
          'co', 'may', 'gio', 'mua', 'nang', 'xanh', 'do', 'den', 'vang', 'trang', 'nho', 'to', 'cao',
          'xa', 'gan', 'sau', 'truoc', 'tren', 'duoi', 'trong', 'ngoai', 'mot', 'hai', 'ba', 'bon', 'nam',
          'sau', 'bay', 'chin', 'muoi', 'tram', 'nghin', 'van', 'tai', 'tay', 'chan', 'mat', 'mui', 'da',
          'xuong', 'mau', 'tim', 'gan', 'phoi', 'toc', 'rau', 'rang', 'luoi', 'moi', 'vai', 'lung', 'bung',
          'ao', 'quan', 'mu', 'giay', 'dep', 'ban', 'ghe', 'giuong', 'tu', 'cua', 'duong', 'song', 'nui',
          'bien', 'ho', 'ao', 'gieng', 'da', 'dat', 'cat', 'bui', 'lua', 'khoi', 'nuoc', 'bang', 'tuyet',
          'dem', 'ngay', 'thang', 'tuan', 'gio', 'phut', 'giay', 'sang', 'trua', 'chieu', 'toi',
          'xuan', 'ha', 'thu', 'dong', 'nam', 'nu', 'tra', 'ruou', 'com', 'gao', 'muoi', 'duong',
          'sua', 'thit', 'trung', 'dau', 'dua', 'chuoi', 'cam', 'nho', 'tao', 'le', 'dao', 'vai',
          'ren', 'chu', 'so', 'ten', 'loi', 'tieng', 'nhac', 'tho', 'tranh', 'sach', 'but', 'giay',
          'den', 'loa', 'dao', 'bua', 'cua', 'kem', 'kim', 'chi', 'vai', 'lua', 'da', 'sat', 'thep',
          'dong', 'nhom', 'bac', 'vang', 'ngoc', 'kinh', 'gom', 'su', 'ngoi', 'gach',
        ]);
        const words = p.toLowerCase().split(/\s+/);
        if (words.some((w) => !viPlainOk.has(w))) return false;
      }
      return true;
    });

  return parts.slice(0, 2).join(', ');
}

function loadCVDICT() {
  const map = new Map();
  if (!fs.existsSync(CVDICT_PATH)) return map;
  const lines = fs.readFileSync(CVDICT_PATH, 'utf8').split(/\r?\n/);
  const entryRe = /^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+\/(.+)\/$/;
  for (const line of lines) {
    if (!line || line.startsWith('#')) continue;
    const m = entryRe.exec(line);
    if (!m) continue;
    const simp = m[2];
    if ([...simp].length !== 1) continue;
    if (!CJK_RE.test(simp)) continue;
    const rawGloss = m[4];
    const cleaned = cleanVietnameseGloss(rawGloss);
    if (!cleaned) continue;
    const existing = map.get(simp);
    // Prefer entry with lowercase pinyin (common words rather than surnames/proper nouns)
    const isLower = m[3][0] === m[3][0].toLowerCase();
    if (!existing || (!existing.isLower && isLower)) {
      map.set(simp, { vi: cleaned, pinyin: m[3], isLower });
    }
  }
  return map;
}

// Prefix-notation IDS parser: returns { op, code, children: string[] }
function parseIDS(raw) {
  if (!raw) return { code: 'single', children: [] };
  const tokens = [...raw].filter((ch) => ch.trim().length > 0);
  if (tokens.length === 0) return { code: 'single', children: [] };
  if (tokens.length === 1) {
    if (tokens[0] === '？' || tokens[0] === '?') return { code: 'single', children: [] };
    return { code: 'single', children: [tokens[0]] };
  }

  let pos = 0;
  function readNode() {
    if (pos >= tokens.length) return null;
    const tok = tokens[pos++];
    if (IDS_OPS[tok]) {
      const info = IDS_OPS[tok];
      const children = [];
      for (let i = 0; i < info.arity; i++) {
        const ch = readNode();
        if (ch) children.push(ch);
      }
      return { op: tok, code: info.code, children };
    }
    return { op: null, glyph: tok, children: [] };
  }

  const root = readNode();
  if (!root || !root.op) return { code: 'single', children: [] };

  // Reconstruct a single child's primary readable glyph(s)
  function collectLeaves(node, out) {
    if (!node) return;
    if (!node.op) {
      if (node.glyph && node.glyph !== '？' && node.glyph !== '?') {
        out.push(node.glyph);
      }
      return;
    }
    // Keep depth-1 composite glyph only if we can't represent it cleanly
    for (const ch of node.children) collectLeaves(ch, out);
  }

  // Try to map composite sub-node back to a known single char via reverseMap later if needed
  // For direct display, flatten each top-level child cleanly while preserving readable glyphs
  const flatChildren = [];
  for (const ch of root.children) {
    if (!ch.op) {
      if (ch.glyph && ch.glyph !== '？' && ch.glyph !== '?') {
        flatChildren.push(ch.glyph);
      }
    } else {
      // Save raw subtree string to look up if there is a canonical single char for it
      const subStr = serializeNode(ch);
      const leaves = [];
      collectLeaves(ch, leaves);
      flatChildren.push({ subStr, leaves });
    }
  }

  return {
    code: root.code,
    rawChildren: flatChildren,
  };
}

function serializeNode(node) {
  if (!node) return '';
  if (!node.op) return node.glyph ?? '';
  return node.op + node.children.map(serializeNode).join('');
}

function inferRules(char, structCode, components, radical) {
  if (RULE_OVERRIDES[char]) return RULE_OVERRIDES[char];
  const rules = [];
  if (structCode === 'sur_bl') {
    rules.push('outside_inside');
  } else if (structCode === 'full') {
    rules.push('enter_close');
  } else if (structCode === 'sur_t' || structCode === 'sur_tl' || structCode === 'sur_tr' || structCode === 'sur_l') {
    rules.push('outside_inside');
  } else if (structCode === 'lr' || structCode === 'lmr') {
    rules.push('left_right');
  } else if (structCode === 'tb' || structCode === 'tmb') {
    rules.push('top_bottom');
  } else if (structCode === 'sur_b') {
    rules.push('outside_inside');
  } else if (structCode === 'ov') {
    rules.push('horiz_vert');
  } else {
    rules.push('top_bottom', 'horiz_vert');
  }

  // Secondary rule based on radical / common component
  if (['辶', '廴', '广', '厂', '疒', '尸'].includes(radical) && !rules.includes('outside_inside')) {
    rules.push('outside_inside');
  } else if (['氵', '讠', '忄', '广', '厂', '疒', '门', '宀', '亠', '冫', '礻', '衤'].includes(radical) && !rules.includes('dot_rule')) {
    rules.push('dot_rule');
  } else if (['囗'].includes(radical) && !rules.includes('enter_close')) {
    rules.push('enter_close');
  } else if (components.includes('木') || components.includes('大') || components.includes('人')) {
    if (!rules.includes('pie_na') && rules.length < 2) rules.push('pie_na');
  }

  return [...new Set(rules)].slice(0, 2);
}

// ---------- Main ----------
console.log('1) Loading radicals & rule examples...');
const { entries: radicalsList, byGlyph: radicalByGlyph } = loadRadicalsFromTS();
console.log(`   Parsed ${radicalsList.length} radicals from radicalsData.ts`);
const ruleExamples = loadRuleExamples();

console.log('2) Loading CVDICT Vietnamese dictionary...');
const cvdict = loadCVDICT();
console.log(`   Loaded ${cvdict.size.toLocaleString()} single-char Vietnamese glosses`);

console.log('3) Loading MakeMeAHanzi dictionary...');
const mmah = new Map();
const decompToChar = new Map();
const mmahLines = fs.readFileSync(MMAH_PATH, 'utf8').split(/\r?\n/);
for (const line of mmahLines) {
  if (!line.trim()) continue;
  try {
    const obj = JSON.parse(line);
    if (!obj.character) continue;
    mmah.set(obj.character, obj);
    if (obj.decomposition && obj.decomposition !== '？' && obj.decomposition.length > 1) {
      if (!decompToChar.has(obj.decomposition)) {
        decompToChar.set(obj.decomposition, obj.character);
      }
    }
  } catch {
    // skip bad lines
  }
}
console.log(`   Loaded ${mmah.size.toLocaleString()} MakeMeAHanzi entries`);

console.log('4) Collecting HSK 1-6 unique chars...');
const hskCharLevel = new Map(); // char -> min HSK level
const hskSingleWord = new Map(); // 1-char HSK word -> { p, v }
for (let lv = 1; lv <= 6; lv++) {
  const arr = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `hsk-${lv}.json`), 'utf8'));
  for (const w of arr) {
    const chars = [...w.hanzi].filter((ch) => CJK_RE.test(ch));
    for (const ch of chars) {
      if (!hskCharLevel.has(ch) || hskCharLevel.get(ch) > lv) {
        hskCharLevel.set(ch, lv);
      }
    }
    if (chars.length === 1 && !hskSingleWord.has(chars[0])) {
      const stripped = (w.meaning || '').replace(/^\([^)]+\)\s*/, '');
      const fallbackFirst = stripped.split(/[;,]/)[0].replace(/\s*\([^)]*$/g, '').trim();
      hskSingleWord.set(chars[0], {
        p: (w.pinyin || '').trim(),
        v: cleanVietnameseGloss(stripped) || fallbackFirst,
      });
    }
  }
}
console.log(`   Found ${hskCharLevel.size} unique CJK characters in HSK 1-6`);

// Target character set = all HSK 1-6 chars + radical practiceChars + rule example chars
const targetChars = new Set([...hskCharLevel.keys()]);
for (const r of radicalsList) {
  for (const ch of r.practiceChar) if (CJK_RE.test(ch)) targetChars.add(ch);
}
for (const ch of ruleExamples) targetChars.add(ch);

console.log(`   Building entries for ${targetChars.size} total characters...`);

const charsOut = {};
const usedComponentGlyphs = new Set();
const structureCounts = {};
let missingFromMmah = 0;

for (const ch of [...targetChars].sort()) {
  const m = mmah.get(ch);
  const hskInfo = hskSingleWord.get(ch);
  const cv = cvdict.get(ch);
  const radFromGlyph = radicalByGlyph.get(ch);

  if (!m) missingFromMmah++;

  const parsed = m ? parseIDS(m.decomposition) : { code: 'single', rawChildren: [] };
  const s = STRUCTURE_OVERRIDES[ch] || parsed.code || 'single';
  structureCounts[s] = (structureCounts[s] || 0) + 1;

  // Resolve top-level components cleanly
  const compList = [];
  if (parsed.rawChildren && parsed.rawChildren.length > 0) {
    for (const item of parsed.rawChildren) {
      if (typeof item === 'string') {
        if (item !== ch) compList.push(item);
      } else {
        const mappedChar = decompToChar.get(item.subStr);
        if (mappedChar && mappedChar !== ch) {
          compList.push(mappedChar);
        } else {
          for (const lf of item.leaves) {
            if (lf !== ch) compList.push(lf);
          }
        }
      }
    }
  }
  const uniqueComps = [...new Set(compList)].slice(0, 6);

  // Radical
  const rad = m?.radical || (radFromGlyph ? radFromGlyph.glyph : ch);

  // Formation type
  let t;
  let sem;
  let pho;
  if (INDICATIVE_CHARS.has(ch)) {
    t = 's';
  } else if (m?.etymology?.type === 'pictographic') {
    t = 'p';
  } else if (m?.etymology?.type === 'ideographic') {
    t = 'i';
  } else if (m?.etymology?.type === 'pictophonetic') {
    t = 'f';
    if (m.etymology.semantic) sem = m.etymology.semantic;
    if (m.etymology.phonetic) pho = m.etymology.phonetic;
  } else if (s === 'single' && radFromGlyph) {
    t = 'p';
  }

  const p = hskInfo?.p || m?.pinyin?.[0] || cv?.pinyin || radFromGlyph?.pinyin || '';
  const v =
    hskInfo?.v ||
    cv?.vi ||
    radFromGlyph?.shortName ||
    COMPONENT_FALLBACK_VI[ch] ||
    'chữ Hán thông dụng';

  const k = Array.isArray(m?.matches) ? m.matches.length : (radFromGlyph ? 0 : 0);
  const d = m?.decomposition && m.decomposition !== '？' ? m.decomposition : ch;
  const rl = inferRules(ch, s, uniqueComps, rad);
  const lv = hskCharLevel.get(ch);
  const hint = MEMORY_HINTS[ch];

  const entry = { s, d, c: uniqueComps, r: rad, k, p, v, rl };
  if (t) entry.t = t;
  if (sem) entry.sem = sem;
  if (pho) entry.pho = pho;
  if (hint) entry.m = hint;
  if (lv) entry.lv = lv;

  charsOut[ch] = entry;

  usedComponentGlyphs.add(rad);
  for (const g of uniqueComps) usedComponentGlyphs.add(g);
  if (sem) usedComponentGlyphs.add(sem);
  if (pho) usedComponentGlyphs.add(pho);
}

// Build pure-Vietnamese components dictionary
const componentsOut = {};
let fallbackGenericCount = 0;

for (const g of [...usedComponentGlyphs].sort()) {
  const radEntry = radicalByGlyph.get(g);
  const hskInfo = hskSingleWord.get(g);
  const cv = cvdict.get(g);
  const custom = COMPONENT_FALLBACK_VI[g];
  const m = mmah.get(g);

  let v = '';
  let p = '';
  let rId;

  if (radEntry) {
    v = radEntry.shortName;
    p = radEntry.pinyin;
    rId = radEntry.id;
  } else if (custom) {
    v = custom;
    p = hskInfo?.p || m?.pinyin?.[0] || cv?.pinyin || '';
  } else if (hskInfo?.v) {
    v = hskInfo.v;
    p = hskInfo.p;
  } else if (cv?.vi) {
    v = cv.vi;
    p = m?.pinyin?.[0] || cv.pinyin || '';
  } else {
    fallbackGenericCount++;
    v = 'thành phần cấu tạo';
    p = m?.pinyin?.[0] || '';
  }

  const obj = { v };
  if (p) obj.p = p;
  if (rId) obj.rId = rId;
  componentsOut[g] = obj;
}

const dataset = {
  generatedAt: new Date().toISOString().slice(0, 10),
  totalChars: Object.keys(charsOut).length,
  chars: charsOut,
  components: componentsOut,
};

fs.writeFileSync(OUT_PATH, JSON.stringify(dataset), 'utf8');
const sizeKB = (fs.statSync(OUT_PATH).size / 1024).toFixed(1);

// Verification summary
const hskCovered = [...hskCharLevel.keys()].filter((ch) => Boolean(charsOut[ch])).length;
const withMemory = Object.values(charsOut).filter((e) => Boolean(e.m)).length;
const withFormation = Object.values(charsOut).filter((e) => Boolean(e.t)).length;

console.log('\n=== BUILD REPORT: public/data/hanzi-structure.json ===');
console.log(`File size       : ${sizeKB} kB`);
console.log(`HSK 1-6 coverage: ${hskCovered} / ${hskCharLevel.size} (${((hskCovered / hskCharLevel.size) * 100).toFixed(1)}%)`);
console.log(`Total entries   : ${dataset.totalChars}`);
console.log(`Missing in MMAH : ${missingFromMmah}`);
console.log(`With formation  : ${withFormation}`);
console.log(`With memory hint: ${withMemory}`);
console.log(`Component gloss : ${Object.keys(componentsOut).length} unique (generic fallback: ${fallbackGenericCount})`);
console.log('Structure dist  :', structureCounts);

// Print a few sample generic fallback components if any
if (fallbackGenericCount > 0) {
  const generics = Object.entries(componentsOut)
    .filter(([, val]) => val.v === 'thành phần cấu tạo')
    .map(([k]) => k)
    .slice(0, 30);
  console.log('Sample generic components:', generics.join(' '));
}

// Verify radical count & drawable practiceChars
const ids = radicalsList.map((r) => r.id).sort((a, b) => a - b);
const missingIds = [];
for (let i = 1; i <= 214; i++) if (!ids.includes(i)) missingIds.push(i);
const nonStandalonePractice = radicalsList
  .filter((r) => !mmah.has(r.practiceChar))
  .map((r) => `${r.id}:${r.glyph}->${r.practiceChar}`);
console.log(`Radicals check  : ${radicalsList.length}/214, missing IDs: [${missingIds.join(', ')}]`);
console.log(`practiceChar not in MMAH: [${nonStandalonePractice.join(', ')}]`);
