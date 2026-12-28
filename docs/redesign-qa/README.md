# Nghiệm thu giao diện học

Các kiểm thử mở **bản build production trên localhost** bằng hồ sơ trình duyệt tạm riêng. Toàn bộ câu đã sửa và tiến độ dưới đây là dữ liệu thử, không dùng dữ liệu cá nhân.

| Kích thước | Trước (commit `14c8a40`) | Sau |
|---|---|---|
| 390px | [Tổng quan](before-390.png) | [Tổng quan](after-390.png) · [Đọc bài](after-reader-390.png) |
| 1440px | [Tổng quan](before-1440.png) | [Tổng quan sáng](after-1440.png) · [Tối](after-dark-1440.png) · [Đọc bài](after-reader-1440.png) |

Ở 390px, bản cũ ẩn ô tìm kiếm và menu rộng 300px che trang. Bản mới đã kiểm tra ở **320, 390, 768, 1024 và 1440px**: luôn mở được tìm kiếm, menu hẹp đóng khi mới vào; trang và khung đọc không tràn ngang khi mở bảng kỹ thuật.

**Đã kiểm thử qua giao diện:**

- Tiến độ tương thích dữ liệu cũ: 2 đang học + 3 cần ôn + 1 đã vững → 6/924 đã ôn, 1/924 đã vững; 1 bài hướng dẫn đã vững được tính riêng, tải lại vẫn đúng.
- Từ Tổng quan mở Java Core, xem tóm tắt → chi tiết → đổi giao diện; giản đồ Mermaid thực hiển thị, phóng to và thoát bằng Esc. Bài dài và phần văn bản sau công thức hỏng ở `c1_s4_q17` vẫn đọc được, có nguồn công thức, không chỉnh nội dung gốc.
- Dùng nháp riêng: đóng khi chưa lưu → tiếp tục sửa → giả lập lỗi đầy bộ nhớ → thử lưu lại → cập nhật ngay bài đang mở. Tìm cụm từ mới ở cuối đáp án bằng tiếng Việt không dấu trên mobile; đến đúng đoạn được tô, Quay lại khôi phục truy vấn, Esc trả về đúng danh sách và vị trí cuộn 320px.
- Hai phiên ôn chỉ có một câu cần ôn: đọc đúng Markdown cá nhân, Space mở đáp án, phím số chấm một lần mỗi thẻ (không tăng gấp đôi). Câu chấm ra khỏi bộ lọc vẫn giữ mở cho tới khi đi tiếp. Khi chỉ mục toàn văn lỗi vẫn tìm được tiêu đề, thử lại phục hồi; có kiểm tra `==` và `@Transactional`.
- Kiểm tra trên Edge 159; 7 ca bổ sung độc lập trên Chromium 140 và Firefox 141: [kết quả](engines.json). Có kiểm thử phím, nhãn truy cập, giảm chuyển động và điều hướng cảm ứng giả lập. **Chưa kiểm chứng** với Safari trên thiết bị iOS, trình đọc màn hình thật hoặc 5 người học thực tế.

## Đo tại máy thử

Dữ liệu thô: [trước](before.json), [sau](after.json), [Lighthouse mobile](lighthouse.json). So sánh dùng cùng máy, localhost, không dựa vào phông từ Internet. Số đo không phải cam kết tốc độ trên mạng của người học.

| Phép đo | Trước | Sau |
|---|---:|---:|
| DOMContentLoaded, trung vị 5 lượt | 182 ms | 38 ms |
| Bấm mở → có chữ đáp án, trung vị 5 lượt | 128 ms | 68 ms |
| Gõ → kết quả tiêu đề, p95 / 30 lượt | 316 ms | 19,6 ms |
| Gõ → kết quả khớp trong đáp án đã sửa, p95 / 30 lượt sau khi có chỉ mục | Không hỗ trợ | 36 ms |

DOM ready và thời gian có chữ là hai phép đo khác với Lighthouse LCP. Phép đo LCP/CLS chạy độc lập, 5 lần mobile cho mỗi bản, xem file JSON đi kèm. Câu Java Core đầu tiên cũng được cập nhật nội dung trong checkout trong lúc kiểm thử; chênh lệch thời gian mở câu không thể quy hoàn toàn cho giao diện. Bản cũ đã dựng từ `git archive` trong thư mục tạm, không reset working tree.

## Chạy lại

1. `npm ci`, `npm run validate:content`, `npm run build`.
2. `node scripts/tests/redesign-smoke.mjs dist /cv/` (Chromium/Edge headless; đặt `BROWSER_BIN` nếu cần chỉ đường dẫn trình duyệt). `node scripts/tests/navigation.mjs dist /cv/` kiểm tra lịch sử, bộ lọc và học tiếp. Truyền base tương ứng nếu build dưới base khác.
3. Để thử thêm Firefox và Chromium, cài Playwright + browser binaries trong một môi trường thử riêng, đặt `PW_PACKAGE` trỏ tới `playwright/index.mjs` và `PLAYWRIGHT_BROWSERS_PATH` nếu cần. Chạy `node scripts/tests/cross-browser.mjs dist /cv/`. Không bắt buộc cài Playwright hay Lighthouse để dùng ứng dụng.
4. `node scripts/tests/baseline.mjs <dist-của-14c8a40>` chỉ dùng với bản cũ. Các script đo/chụp ghi lại bằng chứng trong thư mục này; chạy ở thư mục gốc repo.

## Lighthouse và độ tương phản

Năm lần tải lạnh cho mỗi bản production, xen kẽ thứ tự hai bản, trong Edge 159 với Lighthouse 12.8.2, cấu hình mobile mô phỏng mặc định. Cả hai bản dùng localhost, không nén HTTP và cùng chặn HTTPS ngoài máy (font dự phòng). Đây là phép đo phòng thử, không phải dữ liệu người dùng thực.

| Trung vị 5 lần | Bản trước | Bản mới |
|---|---:|---:|
| LCP | 7.133 ms | **2.242 ms** |
| CLS | 0,0260 | **0** |

Chi tiết từng lượt: [lighthouse.json](lighthouse.json). So với bản thiết kế lại đầu tiên, tách danh mục 938 hàm tải đáp án khỏi JavaScript khởi động đã giảm gói đầu vào từ khoảng 227 KB xuống 168 KB trước nén. Các đáp án vẫn chỉ được tải khi mở. Nếu có một bản build cũ và Lighthouse trong môi trường test, chạy lại bằng:

```sh
node scripts/tests/lighthouse.mjs "<thu-muc-dist-cu>" dist "<duong-dan-lighthouse/core/index.js>"
```

16 cặp màu chữ, trạng thái, viền và focus đã kiểm tra theo công thức tương phản WCAG: **đạt ngưỡng 4,5:1 cho chữ, 3:1 cho các viền điều khiển được kiểm tra**. Xem [contrast.json](contrast.json); không thay thế việc kiểm thử bằng trình đọc màn hình thật.

Bản production cũ để quay lại ở máy này: `artifacts/rollback/interview-java-14c8a40-cv.zip` (1.063 tệp, base `/cv/`, không thêm vào Git). Để phục hồi ở cùng base, giải nén nội dung toàn bộ gói vào **thư mục phục vụ riêng**, không ghi đè từng tệp lên mã nguồn hiện tại; nếu base khác, build lại commit `14c8a40` ở checkout riêng. Dữ liệu trình duyệt không cần xóa.
