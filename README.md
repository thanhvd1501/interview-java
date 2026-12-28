# Java Interview Prep

Sổ tay ôn phỏng vấn Java backend bằng tiếng Việt: **924 câu luyện phỏng vấn** và **14 bài hướng dẫn**. Dữ liệu cá nhân lưu trên trình duyệt đang dùng; không cần tài khoản.

## Chạy trên máy

Dùng Node.js 24 (cùng phiên bản chính với workflow GitHub Pages). Trong thư mục dự án:

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra, mặc định **http://localhost:5173/cv/**. Trên PowerShell nếu `npm.ps1` bị chặn, dùng `npm.cmd` thay cho `npm`.

## Một vòng ôn tập

1. Từ **Tổng quan**, chọn **Bắt đầu học** ở Java Core, hoặc chọn một chủ đề trong thư viện. Lần sau, **Học tiếp** mở lại câu và mục đang đọc.
2. Đọc tóm tắt, nhấn **Xem chi tiết** hoặc **Đọc tập trung**. Mở **Mục lục** để nhảy đến một phần của bài dài; trên điện thoại bài mở trong màn hình riêng.
3. Đánh dấu **Cần ôn** hoặc **Đã vững**, rồi chọn **Câu tiếp**. **Đã ôn** là số câu riêng biệt từng được đánh dấu và không bằng số lượt chấm trong ngày. Bài hướng dẫn được tính riêng.
4. Dùng **Tìm** (`Ctrl/Cmd+K`) để tìm tiêu đề, chủ đề hoặc nội dung, kể cả không dấu và ký hiệu như `==`. Chỉ mục đáp án được tải khi tìm; trong lúc tải vẫn tìm được tiêu đề. Dùng ↑/↓, Enter, Esc và nút Quay lại của trình duyệt.
5. **Ôn bằng thẻ** lấy tối đa 10 hoặc 20 câu không lặp từ phạm vi đã chọn. Nhấn Space để hiện đáp án, 1–4 để tự chấm. **Chỉnh sửa** lưu bản Markdown cá nhân, được dùng chung trong bài, thẻ và tìm kiếm.

## Giao diện Sky Blue

Màn hình từng chủ đề có biểu đồ tiến độ, bộ đếm thực và nút **Tiếp tục ôn tập** / **Ôn Flashcard**. Chọn trạng thái, tìm nhanh không dấu hoặc lọc theo mức độ; mở **Bộ lọc → Chỉ câu đã lưu** để luyện những câu đã gắn bookmark. Chạm/click bookmark không mở đáp án và không làm tăng lượt chấm. Các tùy chọn màu sắc và tiến độ cũ được giữ nguyên.

Cài thêm mức độ, hashtag, cờ hay gặp hoặc bookmark mặc định bằng [schema tùy chọn](docs/question-metadata.md). Các mục thiếu metadata vẫn hiển thị bình thường.

## Kiểm tra và xem bản build

```sh
npm run validate:content
npm run build
npm run preview
```

Mặc định preview ở **http://localhost:4173/cv/**. Có thể mở trực tiếp `#/question/c1_s1_q1`. Giữ nguyên tiền tố URL Vite in ra nếu chạy dưới một đường dẫn con khác.

Xem ảnh trước/sau, số đo và hướng dẫn kiểm thử trong [thư mục QA Sky Blue](docs/sky-blue-qa/) và [số đo của lần thiết kế lại trước](docs/redesign-qa/). Các bài kiểm thử trình duyệt trong [scripts/tests](scripts/tests/) chạy trên bản build với dữ liệu giả và hồ sơ trình duyệt tạm, không dùng tiến độ cá nhân. Ví dụ:

```sh
node scripts/tests/sky-blue.mjs dist /cv/
node scripts/tests/study-tools.mjs dist /cv/
node scripts/tests/reader.mjs dist /cv/
```

## Triển khai

Bản build cũ của máy này đã được lưu tại `artifacts/rollback/interview-java-14c8a40-cv.zip` (base `/cv/`). Workflow Pages hiện có lấy base path từ GitHub, kiểm tra nội dung rồi build và triển khai `dist/`. Khi cần quay lại, triển khai lại **toàn bộ** artifact/build tốt trước đó (hoặc build revision đó với cùng base), không trộn các chunk giữa hai bản. Việc quay lại không cần xóa các khóa `interview_prep_*` của người học. Đổi domain/port trình duyệt sẽ tạo một vùng lưu trữ riêng.
