# Metadata tùy chọn cho câu hỏi

Giao diện Sky Blue giữ nguyên schema cũ của `src/data/questions.js`. Cả 938 mục hiện tại vẫn hoạt động với `id`, `text`, `index`. Chỉ hiển thị mức độ, hashtag và “Hay gặp” khi dữ liệu thật sự khai báo.

Ví dụ, **minh họa schema** (không tự động áp dụng cho bất kỳ câu hỏi nào):

```js
{
  id: 'c1_s1_q1',           // Giữ ID đã có để không mất tiến độ và đáp án
  text: 'Nội dung câu hỏi hiện có',
  index: 1,
  difficulty: 'basic',    // 'basic' | 'medium' | 'advanced' (tùy chọn)
  tags: ['OOP', 'Memory'], // mảng chuỗi (tùy chọn); không cần dấu #
  isFrequent: true,       // boolean (tùy chọn)
  bookmarked: false,      // mặc định gợi ý trên bản ghi (tùy chọn)
}
```

- Mức độ chưa khai báo hoặc không nhận diện được: ẩn pill, lọc bằng **Mức độ → Chưa phân loại**. Hỗ trợ thêm các tên thường gặp và tiếng Việt (xem `normalizeDifficulty`).
- Hashtag lấy từ `question.tags`; không dùng tag cả chủ đề để giả định từng câu. Bỏ mục không hợp lệ và tag trùng nhau.
- “Hay gặp” chỉ xuất hiện với `isFrequent === true`.
- Bookmark của người dùng là boolean riêng cho mỗi ID trong `interview_prep_settings.bookmarks`. Giá trị cá nhân (kể cả `false`) ưu tiên hơn `question.bookmarked`. Bookmark không đổi trạng thái ôn, không tăng chuỗi ngày, không sửa câu hỏi gốc.
- Nút **Bộ lọc** có lọc câu đã lưu và câu hay gặp; có thể kết hợp với trạng thái, mức độ và tìm nhanh trong chủ đề. Các bộ đếm ở thanh lọc áp dụng điều kiện metadata/từ khóa, còn thống kê của hero luôn tính toàn bộ chủ đề.

Không cần cập nhật các file Markdown hoặc đổi ID khi thêm metadata. Tính năng đọc đáp án, tự chấm, tìm toàn văn và GitHub Pages vẫn dùng dữ liệu/đường dẫn cũ.
