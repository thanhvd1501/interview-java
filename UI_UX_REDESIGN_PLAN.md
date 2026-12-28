# Kế hoạch thiết kế lại Senior BE Interview Prep

**Mục tiêu** — Người học mở web là biết nên học gì tiếp, tìm được một câu cụ thể trên điện thoại, đọc nhanh phần cốt lõi và có thể đào sâu mà vẫn giữ được vị trí trong bài.

**Đề xuất cho bản đầu** — Giữ Vite, JavaScript thuần, Markdown và GitHub Pages. Tập trung vào một luồng hoàn chỉnh từ **Học tiếp → Đọc tóm tắt → Xem chi tiết → Tự đánh giá → Câu tiếp theo**. Lấy Java Core làm mẫu trước khi áp dụng cho toàn bộ kho. Giữ cả giao diện sáng và tối.

## 1. Căn cứ từ dự án

Đã đối chiếu cây dữ liệu, quét cấu trúc toàn bộ Markdown, chạy `node scripts/validate-content.mjs` và rà soát mã giao diện, lưu trữ, cấu hình build và triển khai. Đây là đánh giá tĩnh. Các kích thước, mục tiêu tốc độ và phương án tương tác bên dưới cần được kiểm chứng bằng nguyên mẫu và bản build chạy trên thiết bị.

| Dữ liệu hiện có | Quyết định thiết kế |
|---|---|
| 6 nhóm, 72 chủ đề, 938 mục, đủ 938 đáp án | Tách điều hướng thành 4 nhóm luyện phỏng vấn với 924 câu và 2 nhóm hướng dẫn với 14 bài. Giữ nguyên ID và tên chuyên môn. |
| Chủ đề dài nhất có 30 câu. Độ dài trung vị của đáp án khoảng 8.100 ký tự | Danh sách gọn, có lọc theo trạng thái. Mở bài tại chỗ và cho phép chuyển sang chế độ đọc tập trung. |
| 938 bài có tiêu đề cấp hai chứa “Tóm tắt” | Hiện phần này đầu tiên khi mở câu. Dùng cấu trúc tiêu đề sẵn có, tránh chỉnh tay hàng trăm file. |
| 777 file có dòng bắt đầu bằng dấu gạch đứng, 654 file có khối Mermaid, 25 file chứa `$$` | Thử bảng, sơ đồ và công thức ngay từ nguyên mẫu mobile. Dành chiều rộng cho nội dung kỹ thuật. |

### Những điểm cần xử lý trước khi thay giao diện

| Ưu tiên | Phát hiện trong mã | Cách xử lý và dấu hiệu hoàn thành |
|---|---|---|
| P0 | [Flashcard](src/components/flashcard-mode.js) đọc `q.answer`, trong khi cả 938 mục đều thiếu trường này. [Tìm kiếm](src/components/search-bar.js) cũng lập chỉ mục từ trường đó. | Flashcard gọi `storage.getAnswer(id)`. Tìm theo tiêu đề ngay, thêm chỉ mục đáp án ở giai đoạn 3. Cả hai phải phản ánh bản người học đã sửa. |
| P0 | [Trang đầu](src/main.js) lấy `mastered` từ `getStats()` vốn chỉ có số lượt theo ngày và chuỗi ngày. [Thống kê](src/components/progress-tracker.js) lại tính phần trăm đã ôn. | Dùng chung hàm tổng hợp từ `getAllProgress()`. Phân biệt “Đã ôn” và “Đã vững”. Cập nhật mọi nơi ngay sau khi chấm. |
| P0 | [CSS](src/style.css) ẩn ô tìm kiếm ở độ rộng ≤768px. Menu chưa có lớp `collapsed` lúc khởi tạo nên có thể che nội dung. | Mặc định đóng menu trên màn hình hẹp. Luôn có nút tìm kiếm. Chọn chủ đề xong tự đóng menu và chuyển tiêu điểm đến tiêu đề. |
| P0 | [Bộ lưu trữ](src/utils/storage.js) bắt lỗi ghi nhưng trình sửa vẫn báo thành công. Khi lưu, bài đang mở chỉ bị xóa cờ đã render. | Trả kết quả ghi về giao diện. Thành công thì cập nhật bài ngay. Thất bại thì giữ bản nháp và cho sao chép hoặc thử lại. |
| P1 | Trong [main.js](src/main.js), “Random Quiz” và “Flashcard Mode” mở cùng phiên tối đa 20 câu. Nút bắt đầu luôn chọn chủ đề đầu tiên. | Gộp vào “Ôn bằng thẻ” với lựa chọn 10 hoặc 20 câu ngẫu nhiên. Thêm “Học tiếp” theo vị trí gần nhất. |
| P1 | Tìm kiếm chờ cố định 220 ms trước khi cuộn. Danh sách thêm độ trễ 30 ms mỗi hàng, tới 870 ms cho hàng thứ 30. | Cuộn khi nội dung đích sẵn sàng. Hiện cả danh sách ngay, chỉ chuyển động ở phần đang thao tác. |

## 2. Bố cục và phong cách

Chọn phong cách gần với tài liệu kỹ thuật hiện đại. Nền trung tính, cột đọc sáng rõ, xanh chàm cho hành động chính. Dùng khoảng trắng và đường kẻ mảnh để chia vùng. Chỉ dùng bóng cho lớp nổi như kết quả tìm kiếm và hộp thoại. Thay emoji trên nút và tiêu đề ứng dụng bằng bộ SVG nét đồng nhất. Giữ nguyên Markdown gốc.

### Màn hình học trên desktop

Số liệu trong phác thảo chỉ để minh họa. Bố cục này dùng chung cho các chủ đề.

```text
 Java Interview Prep    [ Tìm câu hỏi hoặc đáp án…     Ctrl K ]    Ôn bằng thẻ   Tiến độ   ◐
 ─────────────────────────────────────────────────────────────────────────────────────────
 Tổng quan             │  Core Technical  /  Java Core
                       │  Java Core                                 8 đã ôn · 3 đã vững
 LUYỆN PHỎNG VẤN       │  [Tất cả]  [Chưa học]  [Đang học]  [Cần ôn]  [Đã vững]
 ▾ Core Technical      │
   Java Core           │  01   Giải thích sự khác nhau giữa == và equals()      Đang học  ∧
   …                   │       ──────────────────────────────────────────────────────────
 ▸ Production Scenarios│       Tóm tắt 30 giây                          [Đọc tập trung]
 ▸ AI / GenAI          │       …
 ▸ Big Tech …          │       [Xem chi tiết]                              [Chỉnh sửa]
                       │
 HƯỚNG DẪN             │       [Cần ôn]  [Đã vững]  [Đổi trạng thái ▾]       Câu tiếp →
 ▸ Chiến lược ôn tập   │  ───────────────────────────────────────────────────────────────
 ▸ Senior Mindset      │  02   …                                               Chưa học  ∨
```

### Màn hình đọc trên điện thoại

```text
 ☰   Java Core                 Tìm    ⋯
 ──────────────────────────────────────
 ← Danh sách           Câu 01     1 / N
 Giải thích sự khác nhau giữa
 == và equals()
 Đang học                       Sửa

 Tóm tắt 30 giây
 …
 [ Xem chi tiết                     ▾ ]

 ──────────────────────────────────────
 [Đang học ▾]                [Câu tiếp →]
```

| Chiều rộng đề xuất | Điều hướng và vùng đọc |
|---|---|
| ≥1200px | Thanh trên 64px, menu trái 272px có thể thu gọn. Danh sách tối đa 1040px, văn bản 68–76ch. Trong chế độ tập trung, thêm mục lục bên phải 220px nếu đủ chỗ. |
| 768–1199px | Menu dạng ngăn kéo, tìm kiếm trên thanh trên, lề 24px. Mục lục thu thành nút trong bài. |
| <768px | Thanh trên 56px, lề 16px, bộ lọc dạng nút kèm số điều kiện. Mở câu thành màn hình đọc riêng. Chừa khoảng cuối bài bằng chiều cao thanh thao tác và vùng an toàn thiết bị. |

### Quy chuẩn thị giác

| Vai trò | Sáng | Tối |
|---|---|---|
| Nền trang / vùng đọc | `#F6F8FB` / `#FFFFFF` | `#0F1522` / `#171F30` |
| Chữ chính / chữ phụ | `#172033` / `#526078` | `#F1F5F9` / `#B4C0D4` |
| Nút chính / chữ trên nút | `#4338CA` / `#FFFFFF` | `#A5B4FC` / `#111827` |
| Đường phân cách | `#E1E6EF` | `#303C51` |

- Giữ Inter và JetBrains Mono cùng font dự phòng hiện có. Tiêu đề trang 28/36px, câu hỏi 18/26px, nội dung 16/27px, mã 14/22px, nhãn 14/20px. Cho phép tăng cỡ chữ bằng đơn vị rem.
- Khoảng cách 4, 8, 12, 16, 24, 32, 48px. Bo góc nút 8px, vùng nổi 12px. Hàng câu hỏi cao tối thiểu 56px và tự giãn khi xuống dòng.
- Trạng thái dùng cả chữ và biểu tượng. Chưa học dùng vòng tròn xám, Đang học dùng nửa vòng xanh lam, Cần ôn dùng mũi tên vàng đậm, Đã vững dùng dấu kiểm xanh lục. Kiểm tra tương phản ở cả hai giao diện.
- Nút có trạng thái mặc định, rê chuột, nhấn, focus, đang xử lý và vô hiệu hóa. Viền focus 2px cách nút 2px. Vùng chạm tối thiểu 44×44px. Mục tiêu tương phản chữ thường ≥4,5:1 và thành phần tương tác ≥3:1.
- Chuyển màu trong 120–160 ms, mở ngăn kéo trong 180–220 ms. Dùng opacity và transform. Khi bật `prefers-reduced-motion`, bỏ hiệu ứng lật, trượt và cuộn mượt.

## 3. Hành vi từng màn hình

### Tổng quan và điều hướng

1. **Lần đầu** — Hiện “Bắt đầu với Java Core”, bên dưới là “Chọn chủ đề khác” và “Ôn bằng thẻ”. Cho xem toàn bộ nhóm học ngay phía dưới. Logo hoặc “Tổng quan” luôn đưa về đây.
2. **Lần sau** — Thay lời chào bằng tên câu gần nhất, chủ đề, tiến độ và nút “Học tiếp”. Ghi ID câu cùng tiêu đề con gần nhất khi đọc. Nếu ID đã mất, quay về chủ đề hợp lệ hoặc màn hình lần đầu.
3. **Tiến độ** — Hiển thị “Đã ôn x/924” và “Đã vững y/924”. Đã ôn gồm đang học, cần ôn và đã vững. Thống kê 14 bài hướng dẫn riêng, bảo toàn trạng thái cũ. Bấm “Cần ôn” mở danh sách tương ứng xuyên chủ đề. Tách lượt đánh giá trong ngày khỏi số câu duy nhất.
4. **Điều hướng** — Dùng URL dạng `#/question/c1_s1_q1` để mở trực tiếp trên GitHub Pages. Nút Quay lại khôi phục từ khóa, bộ lọc, vị trí cuộn và tiêu điểm hàng cũ. Menu tự mở đúng nhóm khi vào bằng liên kết.

### Danh sách và trình đọc

- Mỗi hàng có số, câu hỏi đầy đủ và trạng thái. Dùng nút với `aria-expanded` cho thao tác mở, đặt nút phụ bên ngoài. Khi mở câu khác trên desktop, thu câu trước và giữ hàng mới ở vị trí dễ đọc.
- Tách tóm tắt theo tiêu đề H2 đến H2 kế tiếp. Giữ phần còn lại theo đúng thứ tự. Nếu bản cá nhân thiếu tiêu đề chuẩn, hiển thị toàn bài. Tránh lặp H1 khi trùng câu hỏi. Chế độ tập trung có mục lục theo tiêu đề thực tế và đường về danh sách.
- Khối mã có ngôn ngữ và “Sao chép”. Bảng, công thức và mã dài cuộn ngang trong khối. Sơ đồ có nút phóng to và xem mã nguồn nếu dựng lỗi. Dựng lại theo giao diện sáng/tối, giữ vị trí đọc khi đổi giao diện.
- Đổi trạng thái ngay tại bài. Nếu câu vừa chấm ra khỏi bộ lọc, giữ bài đến khi người học chọn câu tiếp theo. Cuối danh sách hiện “Đã hết câu trong bộ lọc” cùng nút “Xem tất cả”. Với bài hướng dẫn, dùng “Bài tiếp theo” và ẩn thao tác luyện thẻ.

### Tìm kiếm

- Mở bằng nút Tìm hoặc Ctrl/Cmd+K. Hỗ trợ phím lên, xuống, Enter và Esc. Điện thoại dùng toàn màn hình, có nút hủy. Tránh bắt phím tắt khi đang gõ trong trình sửa.
- Ưu tiên khớp tiêu đề, sau đó đến đáp án. Hiện nhóm, chủ đề, đoạn trích và nhãn “Trong đáp án”. Hỗ trợ tiếng Việt không dấu, giữ ký hiệu kỹ thuật như `==`, `@Transactional`. Kết quả rỗng cho phép xóa bộ lọc hoặc sửa từ khóa.
- Tạo chỉ mục văn bản từ Markdown khi build, tải khi cần và xử lý trong Web Worker nếu đo thấy chặn giao diện. Tìm tiêu đề trong lúc tải. Thay nội dung mặc định của từng ID bằng bản cá nhân ở máy và cập nhật sau lưu. Nếu tải lỗi, vẫn tìm được tiêu đề và có nút thử lại.
- Chọn kết quả trong phần chi tiết phải tự mở phần đó. Chờ trình đọc trả tín hiệu sẵn sàng, đánh dấu đoạn khớp rồi cuộn một lần. Hủy yêu cầu cũ khi người dùng chuyển nhanh giữa các câu.

### Ôn bằng thẻ và chỉnh sửa

- **Phiên ôn** — Chọn toàn bộ, chủ đề hiện tại hoặc câu cần ôn. Chọn 10 hay 20 câu, lấy tối đa số có sẵn và tránh lặp. Mặt trước có câu hỏi, tiến độ và “Hiện đáp án”. Mặt sau mở tóm tắt trước, có thể đọc sâu. Chỉ bật chấm khi đã tải đáp án thành công.
- **Tự chấm** — Giữ ánh xạ hiện có trong bản đầu. “Chưa nhớ” → Đang học, “Khó” và “Nhớ được” → Cần ôn, “Dễ” → Đã vững. Giải thích kết quả ngay dưới nút. Space mở đáp án, 1–4 chấm. Kết thúc hiển thị tổng kết và “Ôn lại câu chưa nhớ”. Thoát giữa phiên giữ các lần đã chấm.
- **Trình sửa** — Desktop chia đôi Soạn và Xem trước, mobile dùng hai tab dùng chung một bản nháp. Ghi rõ “Bản sửa chỉ lưu trên trình duyệt này”. Ctrl/Cmd+S lưu, Esc hoặc chạm nền khi có thay đổi phải cho chọn lưu, bỏ thay đổi hoặc tiếp tục sửa. Thông báo lỗi ghi ngay cạnh nút lưu.
- **Hộp thoại** — Đưa focus vào tiêu đề hoặc thao tác chính, giữ Tab trong hộp, khóa cuộn nền, đóng lớp trên cùng rồi trả focus về nút mở. Dọn sự kiện bàn phím sau khi đóng. Dùng vùng thông báo `aria-live` cho phản hồi lưu và chấm.

## 4. Lộ trình triển khai

Ước lượng sơ bộ cho một lập trình viên frontend, tính theo ngày công và bao gồm kiểm thử từng giai đoạn. Chốt lại sau khi đo bản hiện tại. Mỗi giai đoạn có thể nghiệm thu riêng.

| Giai đoạn | Công việc và tệp chính | Điều kiện chuyển bước | Ngày |
|---|---|---|---|
| 0 · Đo và dựng mẫu | Chụp hiện trạng ở 390px và 1440px. Đo tải trang, mở câu và tìm kiếm. Dựng mẫu Tổng quan → Java Core → đọc → chấm, cả sáng và tối. | Người thử tìm được câu, chấm và trở về đúng vị trí. Ghi lại điểm vướng. | 1–2 |
| 1 · Sửa luồng dữ liệu | Trong `src/main.js`, `src/utils/storage.js` và `src/components/`, thống nhất nguồn đáp án, tổng hợp tiến độ, xử lý lỗi lưu. Sửa menu và tìm kiếm mobile. | Flashcard đọc đúng bản sửa. Đổi trạng thái cập nhật đồng thời trang đầu, menu, chủ đề và thống kê. | 2–3 |
| 2 · Khung và trải nghiệm đọc | Cập nhật `index.html`, tách `src/style.css` theo biến, bố cục, thành phần và Markdown. Kết nối sidebar, trang đầu, định tuyến, bộ lọc, trình đọc và chế độ tập trung. | Học tiếp và Quay lại hoạt động. Bài dài, bảng, code, công thức và sơ đồ dùng được ở 320px. | 3–5 |
| 3 · Tìm kiếm và công cụ học | Cập nhật `search-bar.js`, `flashcard-mode.js`, `progress-tracker.js`, `answer-editor.js`. Thêm bước tạo chỉ mục vào quy trình dev/build. | Tìm tới đúng đoạn, chấm hết phiên, sửa và đọc lại ngay trên desktop và mobile. | 3–5 |
| 4 · Kiểm thử và phát hành | Đo lại, kiểm tra bàn phím, giảm chuyển động, dữ liệu cũ và build dưới đường dẫn con theo [workflow](.github/workflows/deploy.yml). | Đạt checklist bên dưới, có bản build trước để quay lại khi phát sinh lỗi. | 1–2 |

**Tổng dự kiến 10–17 ngày công.** Nếu chia hai đợt, phát hành giai đoạn 1–2 trước với tìm kiếm ghi rõ phạm vi “Tìm câu hỏi”. Mở tìm toàn văn khi đã kiểm tra tốc độ và bản sửa cá nhân. Để đồng bộ đám mây, tài khoản và lịch ôn tự động ngoài phạm vi bản này.

### Lưu ý kỹ thuật khi thực hiện

- `main.js` tự tạo thẻ câu hỏi, trình đọc và trình sửa dù đã import các module tương ứng. So sánh hành vi rồi chuyển từng phần sang `question-card.js`, `answer-viewer.js`, `answer-editor.js`. Mỗi phần chỉ có một nơi tạo DOM. Dùng lại `tag-filter.js` nếu phù hợp với bộ lọc trạng thái. Chuyển style nội tuyến sang lớp CSS.
- Giữ khóa `interview_prep_*`, ID câu và thứ tự ưu tiên bản cá nhân trước Markdown. Thêm vị trí đọc vào settings bằng phép gộp. Đọc tiến độ một lần cho mỗi lần cập nhật, chỉ thay các hàng và bộ đếm liên quan.
- Trong `src/utils/markdown-parser.js`, tải Mermaid động khi gặp sơ đồ, bỏ cấu hình tối cố định và tạo ID riêng cho từng lần dựng. Giữ vùng chờ ổn định. Dùng cùng trình hiển thị cho bài, thẻ và xem trước. Tránh tải đồng thời 938 file khi vào trang.
- Dùng `import.meta.env.BASE_URL` cho tài nguyên tạo thêm. Kiểm tra cả base mặc định `/cv/` và base do Pages cấp. Khi quay lại bản trước, giữ nguyên dữ liệu người học.

## 5. Checklist nghiệm thu

### Tình huống có thể kiểm tra lại

- [ ] Mở lần đầu trên 320, 390, 768, 1024 và 1440px. Menu không che nội dung, tìm kiếm luôn truy cập được. Phóng to 200% vẫn đọc và thao tác được.
- [ ] Với dữ liệu thử gồm 2 câu đang học, 3 cần ôn, 1 đã vững và 1 bài hướng dẫn đã vững, tổng quan hiển thị 6/924 đã ôn, 1/924 đã vững. Bài hướng dẫn được tính riêng. Tải lại vẫn đúng.
- [ ] Kiểm tra `c1_s1_q1` cho bảng và sơ đồ, `c1_s16_q14` cho bài dài. Không tràn ngang toàn trang, không mất đoạn cuối. Đổi theme khi đang đọc.
- [ ] Thử công thức hợp lệ trong Xem trước và thử riêng `c1_s4_q17`. File này có ký tự điều khiển trong công thức ở dòng 16–22. Khi gặp lỗi, giữ phần văn bản còn lại và cho xem nguồn. Ghi nhận lỗi nội dung riêng.
- [ ] Thêm một cụm từ duy nhất vào cuối bản cá nhân. Tìm cụm đó từ mobile, mở đến đúng đoạn, Quay lại đúng danh sách. Thử lỗi ghi và đóng khi chưa lưu.
- [ ] Chạy phiên ít hơn 10 câu, chấm đến thẻ cuối, mở lại phiên và kiểm tra một lần nhấn chỉ chấm một lần. Thử đóng bằng Esc, thử mạng chậm và lỗi tải đáp án.
- [ ] Dùng bàn phím đi hết luồng học. Kiểm tra tên nút bằng trình đọc màn hình, thứ tự focus, tương phản và chế độ giảm chuyển động. Thử Chrome, Firefox và Safari trên iOS.

### Mục tiêu đo trước và sau

| Chỉ số | Mục tiêu đề xuất | Cách kiểm tra |
|---|---|---|
| Học tiếp | 1 lần bấm từ Tổng quan | Mở lại trang sau khi đã đọc giữa bài |
| Phản hồi khi mở câu | Hiện nội dung có sẵn hoặc trạng thái chờ trong 100 ms | Ghi Performance trace khi mở câu đầu và cuối chủ đề 30 câu |
| Tìm kiếm khi đã có chỉ mục | p95 ≤250 ms từ lần gõ cuối đến kết quả, gồm debounce | Chạy ít nhất 30 truy vấn trên cùng thiết bị, đo riêng lần tải chỉ mục đầu |
| Tải trang và độ ổn định | LCP ≤2,5 giây, CLS ≤0,1 trong thử nghiệm mobile | So sánh trung vị 5 lần chạy Lighthouse trên bản production cùng cấu hình. Kiểm tra thêm dịch chuyển khi sơ đồ xuất hiện. |
| Khả năng tự sử dụng | Ít nhất 4/5 người hoàn thành cả ba việc không cần hướng dẫn | Tìm câu theo từ khóa, đánh dấu cần ôn, quay lại học tiếp sau khi tải lại |

Trước phát hành, chạy `npm run validate:content`, `npm run build` và `npm run preview`. Repo hiện chưa có bộ kiểm thử UI. Ưu tiên tự động hóa ba ca dễ tái phát gồm đọc đúng bản sửa, cập nhật tiến độ và khôi phục vị trí sau tìm kiếm. Lưu ảnh trước/sau cùng số đo và danh sách lỗi còn mở để quyết định phát hành.
