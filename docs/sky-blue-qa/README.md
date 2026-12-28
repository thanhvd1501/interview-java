# Nghiệm thu giao diện Sky Blue

Kiểm thử trên bản production tại đường dẫn con `/cv/`, bằng Microsoft Edge 159 headless và hồ sơ trình duyệt tạm riêng. Chỉ phục vụ localhost, không ghi vào hồ sơ học tập thật. Kết quả không thay thế kiểm thử trên thiết bị iOS thật.

## Ảnh thực tế

| Tình huống | Ảnh |
|---|---|
| Java Core mới, chưa có tiến độ | [Desktop 1440px](fresh-desktop.png) |
| Java Core, dữ liệu thử 6/20 đã vững | [Desktop](topic-desktop.png) · [Mobile 390px](topic-mobile.png) |
| Chế độ tối, dữ liệu thử 6/20 | [Dark mode](topic-dark.png) |
| Kiểm tra metadata bằng **biến thể build thử** | [Desktop có tag mẫu](metadata-fixture-desktop.png) |

Số liệu 6/20, 30% và chuỗi ngày trong ảnh là dữ liệu giả phục vụ kiểm thử, không phải tiến độ của người học. Sidebar hiển thị tiến độ chủ đề đang chọn; phần dưới là tiến độ **toàn bộ** kho luyện tập (6/924, làm tròn 1%). Metadata bổ sung chỉ xuất hiện trong biến thể test, không tự suy diễn mức độ, gắn nhãn hoặc chỉnh sửa corpus 938 câu hỏi ở giao diện thực.

## Kết quả

- **9/9 nhóm kiểm thử Sky Blue đạt** ([smoke.json](smoke.json)): hiển thị 0% lúc mới vào; 6/20 → 30% chính xác; đếm cả 5 trạng thái; Hero tiếp tục vào câu 07 chưa vững và cập nhật vòng tiến độ ngay khi tự chấm; mở Flashcard đúng chủ đề; tìm không dấu / ký hiệu trong chủ đề kết hợp lọc; bookmark bật/tắt, lưu lại và lọc đúng; Back khôi phục từ khóa; tìm chủ đề từ thanh trên mở đúng chủ đề; responsive 320, 390, 768, 1024, 1440px, sáng/tối, reduced motion; thao tác nút lọc và bookmark thật trên mobile.
- **Biến thể metadata đạt** ([metadata-fixture.json](metadata-fixture.json)): render Cơ bản, Trung bình, Nâng cao, hashtag, Hay gặp khi dữ liệu có trường phù hợp. Bản ghi không có trường hoặc sai kiểu không bị gán nhãn sai. Tìm `#OOP` hoặc `oop`, lọc theo độ khó/hay gặp đúng. Bookmark mặc định từ dữ liệu mẫu có thể được người dùng bỏ lưu và lựa chọn đó vẫn được giữ khi tải lại. Biến thể chỉ được dựng ở thư mục tạm, không đổi câu hỏi nguồn hoặc bản build chính.
- **Hồi quy `navigation.mjs`, `reader.mjs`, `study-tools.mjs` đạt**: lịch sử, học tiếp đúng tiêu đề đã đọc, tự chấm và Câu tiếp trong bộ lọc, bố cục bài đọc, Mermaid/phóng to, công thức hợp lệ và lỗi công thức giả lập, editor bị lỗi lưu vẫn giữ nháp, tiến độ/flashcard không tăng lượt kép.
- **Tìm toàn văn `search.mjs` đạt**: tìm theo bản cá nhân, tô đúng đoạn, Back khôi phục kết quả, Esc đóng; truy vấn đầu 505,4ms, p95 56,5ms trên 30 truy vấn đã nạp chỉ mục (một lượt đo trên máy thử, không phải cam kết tốc độ). Không có lỗi JavaScript không xử lý trong các luồng kiểm tra.
- `npm run validate:content`: 938/938, không thiếu mục/trùng ID/sai cấu trúc; còn các cảnh báo ngữ nghĩa đã có của nội dung. `npm run build`: đạt. Không commit/push/triển khai.

## Chạy lại

```sh
npm run validate:content
npm run build
node scripts/tests/sky-blue.mjs dist /cv/
node scripts/tests/navigation.mjs dist /cv/
node scripts/tests/reader.mjs dist /cv/
node scripts/tests/study-tools.mjs dist /cv/
node scripts/tests/search.mjs dist /cv/
```

Để thử optional metadata riêng, chạy `node scripts/tests/sky-blue-fixture.mjs` và lấy đường dẫn thư mục output in ở dòng cuối; dùng `node scripts/tests/sky-blue.mjs "<output>" /cv/ --fixture`. Hai lệnh cần chạy trong cùng môi trường tạm. Fixture dùng Vite plugin chèn các trường mẫu vào biến thể kiểm thử lúc build; không sửa `src/data/questions.js`. Các script dùng Edge/Chromium đã cài (hoặc thiết lập `BROWSER_BIN` tới executable).

**Giới hạn:** không thử Siri/VoiceOver, trình đọc màn hình thật hay Safari iPhone/iPad vật lý; responsive dựa trên kiểm thử kích thước viewport và thao tác trong Chromium. Không chạy lại chuỗi Lighthouse dài ở đợt thay phong cách này.
