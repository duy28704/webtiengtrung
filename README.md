# Hán Ngữ Studio (汉语学堂)

Website tự học tiếng Trung chuẩn **HSK 3.0 (Cấp 1–6)** dành cho người Việt — 100% chạy tĩnh phía trình duyệt (không cần đăng nhập, không cần backend), tối ưu **mobile-first** và hỗ trợ chế độ Sáng / Tối.

## Tính năng chính

- **Lộ trình bài học HSK 3.0 (Cấp 1–6)**: 30 bài học (5 bài/cấp) gồm Từ vựng, Ngữ pháp, Hội thoại tự đọc tuần tự (bật/tắt Pinyin & Tiếng Việt) và Kiểm tra nhanh.
- **Trọn bộ 5.363 từ vựng HSK 3.0 tiếng Việt**: Lazy-load JSON tĩnh theo từng cấp (`public/data/hsk-1.json`..`hsk-6.json`), chỉ hiển thị chữ **Giản thể + Pinyin + Nghĩa tiếng Việt**.
- **Flashcard SRS (SM-2)**: Lật thẻ 3D, phím tắt (`Space`, `A`, `1–4`), lịch ôn lặp lại ngắt quãng.
- **Luyện viết chữ Hán**: Tích hợp `hanzi-writer` trên ô chữ mễ (`米字格`), mô phỏng thứ tự nét, vẽ tương tác bằng chuột hoặc cảm ứng, tô màu bộ thủ.
- **Pinyin, Thanh điệu & Luyện nghe**: Bảng 21 thanh mẫu + 35 vận mẫu có phát âm, biểu đồ SVG 4 thanh điệu + thanh nhẹ, luyện nghe HSK 1–6 chỉnh tốc độ `0.5x–1.25x` (Web Speech API `zh-CN`).
- **Luyện nói qua Micro**: Nhận diện giọng nói `zh-CN` và chấm điểm so khớp từng chữ (LCS).
- **Thi thử HSK 1–6**: Đề tổng hợp Nghe hiểu, Từ vựng, Điền từ và Sắp xếp câu, chế độ bấm giờ và lịch sử thi.
- **Từ điển nhanh HSK 3.0**: Tìm kiếm tức thì theo Hán tự, Pinyin (có/không dấu) hoặc nghĩa tiếng Việt (có/không dấu).
- **Trợ lý AI (Google Gemini)**: Đóng vai hội thoại, sửa câu và giải thích ngữ pháp theo cấp độ HSK 1–6 (người dùng tự nhập API key trong phần Cài đặt, lưu trong `localStorage`).
- **Sao lưu tiến độ**: Xuất/Nhập tệp JSON toàn bộ tiến độ, thẻ SRS, lịch sử thi và Streak.

## Chạy cục bộ (Local)

Yêu cầu: **Node.js 18+**

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:5173/`.

Để cấu hình sẵn Google Gemini API key khi phát triển cục bộ, sao chép `.env.example` thành `.env.local` và điền `VITE_GEMINI_API_KEY`.

## Build & Deploy (Vercel / Netlify / GitHub Pages)

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

> **Lưu ý bảo mật**: Khi deploy công khai, không đặt `VITE_GEMINI_API_KEY` trong biến môi trường build của bản public (mọi biến `VITE_*` đều được nhúng vào JavaScript phía client). Hãy để mỗi người dùng tự nhập API key của riêng họ trong trang **Cài đặt & Sao lưu** (`localStorage`).

## Nguồn dữ liệu mở & Ghi công

- Danh sách từ vựng chuẩn HSK 3.0 (`n1–n6`): [drkameleon/complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary)
- Nghĩa tiếng Việt: [ph0ngp/CVDICT](https://github.com/ph0ngp/CVDICT) (CC BY-SA 4.0)
- Dữ liệu nét chữ Hán: [Hanzi Writer](https://hanziwriter.org/) / Make Me a Hanzi
