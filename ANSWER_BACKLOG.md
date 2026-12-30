# Answer coverage

> Các question dưới đây từng nằm trong backlog. Hiện cả 140 question đã có answer kỹ thuật tại `src/data/answers/`; bảng ID được giữ lại làm inventory và input cho quality review.

**Tổng số đã hoàn tất:** 140 question.

## 12. Authentication / security incident

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s12_q10` | Trình duyệt báo lỗi CORS khi gọi API. Bạn kiểm tra thế nào? | `src/data/answers/c2_s12_q10.md` |
| `c2_s12_q11` | Phát hiện CSRF, XSS hoặc SQL injection trên production. Bạn ưu tiên việc gì? | `src/data/answers/c2_s12_q11.md` |
| `c2_s12_q12` | Cấu hình băm mật khẩu yếu. Bạn nâng cấp mà vẫn hỗ trợ tài khoản cũ thế nào? | `src/data/answers/c2_s12_q12.md` |
| `c2_s12_q13` | Giới hạn tốc độ không có hiệu lực như mong đợi. Bạn kiểm tra gì? | `src/data/answers/c2_s12_q13.md` |
| `c2_s12_q14` | Quyền đã bị thu hồi nhưng cache vẫn cho phép truy cập. Bạn khắc phục thế nào? | `src/data/answers/c2_s12_q14.md` |
| `c2_s12_q15` | Bạn kiểm toán việc truy cập dữ liệu nhạy cảm thế nào? | `src/data/answers/c2_s12_q15.md` |
| `c2_s12_q6` | Phát hiện một endpoint thiếu kiểm tra quyền. Bạn xử lý sự cố thế nào? | `src/data/answers/c2_s12_q6.md` |
| `c2_s12_q7` | Người dùng A thấy dữ liệu của B. Bạn điều tra và khắc phục thế nào? | `src/data/answers/c2_s12_q7.md` |
| `c2_s12_q8` | Phát hiện dữ liệu nhạy cảm trong log production. Bạn xử lý thế nào? | `src/data/answers/c2_s12_q8.md` |
| `c2_s12_q9` | API key bị lộ. Bạn thay khóa và kiểm soát thiệt hại thế nào? | `src/data/answers/c2_s12_q9.md` |

## 13. Observability / alerting issue

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s13_q1` | Dịch vụ gặp sự cố nhưng không có cảnh báo. Bạn khắc phục thế nào? | `src/data/answers/c2_s13_q1.md` |
| `c2_s13_q10` | Làm sao phát hiện lỗi âm thầm trong xử lý bất đồng bộ? | `src/data/answers/c2_s13_q10.md` |
| `c2_s13_q11` | Một tác vụ theo lịch thất bại mà không ai biết. Bạn bổ sung giám sát gì? | `src/data/answers/c2_s13_q11.md` |
| `c2_s13_q12` | Log thiếu trường để điều tra. Bạn chuẩn hóa từ đâu? | `src/data/answers/c2_s13_q12.md` |
| `c2_s13_q13` | Tỷ lệ lấy mẫu trace quá thấp khiến khó tìm lỗi. Bạn cải thiện thế nào? | `src/data/answers/c2_s13_q13.md` |
| `c2_s13_q14` | Bạn giám sát DB, Redis, Kafka và API bên ngoài như thế nào? | `src/data/answers/c2_s13_q14.md` |
| `c2_s13_q15` | Một bản tổng kết sự cố tốt cần trả lời những câu hỏi nào? | `src/data/answers/c2_s13_q15.md` |
| `c2_s13_q2` | Quá nhiều cảnh báo khiến người trực bỏ sót sự cố. Bạn giảm nhiễu thế nào? | `src/data/answers/c2_s13_q2.md` |
| `c2_s13_q3` | Dashboard bình thường nhưng người dùng vẫn báo lỗi. Vì sao? | `src/data/answers/c2_s13_q3.md` |
| `c2_s13_q4` | Log quá nhiều làm tăng chi phí và khó điều tra. Bạn tối ưu thế nào? | `src/data/answers/c2_s13_q4.md` |
| `c2_s13_q5` | Hệ thống chưa có correlation ID. Bạn bổ sung khả năng truy vết thế nào? | `src/data/answers/c2_s13_q5.md` |
| `c2_s13_q6` | p95 tốt nhưng p99 rất cao. Khi nào cần xử lý? | `src/data/answers/c2_s13_q6.md` |
| `c2_s13_q7` | Health check thành công nhưng luồng nghiệp vụ thất bại. Vì sao? | `src/data/answers/c2_s13_q7.md` |
| `c2_s13_q8` | Bạn chọn SLI và SLO cho dịch vụ backend thế nào? | `src/data/answers/c2_s13_q8.md` |
| `c2_s13_q9` | Nên cảnh báo theo chỉ số kỹ thuật hay chỉ số nghiệp vụ? | `src/data/answers/c2_s13_q9.md` |

## 14. External API / third-party

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s14_q1` | Cổng thanh toán timeout nhưng sau đó vẫn thu tiền. Bạn xử lý thế nào? | `src/data/answers/c2_s14_q1.md` |
| `c2_s14_q10` | Idempotency key có vai trò gì trong thanh toán? | `src/data/answers/c2_s14_q10.md` |
| `c2_s14_q11` | Đã gửi yêu cầu tạo giao dịch nhưng bị timeout. Làm sao xác định kết quả? | `src/data/answers/c2_s14_q11.md` |
| `c2_s14_q12` | Bạn cấu hình circuit breaker cho API bên ngoài dựa trên tiêu chí nào? | `src/data/answers/c2_s14_q12.md` |
| `c2_s14_q13` | Làm sao hạn chế phạm vi ảnh hưởng khi một nhà cung cấp gặp sự cố? | `src/data/answers/c2_s14_q13.md` |
| `c2_s14_q14` | Khi nào nên cache phản hồi từ API bên ngoài? | `src/data/answers/c2_s14_q14.md` |
| `c2_s14_q15` | Bạn đối soát dữ liệu với nhà cung cấp bên ngoài thế nào? | `src/data/answers/c2_s14_q15.md` |
| `c2_s14_q2` | API bên ngoài phản hồi chậm bất thường. Dịch vụ của bạn nên làm gì? | `src/data/answers/c2_s14_q2.md` |
| `c2_s14_q3` | API đối tác trả HTTP 429. Bạn điều chỉnh tốc độ gọi thế nào? | `src/data/answers/c2_s14_q3.md` |
| `c2_s14_q4` | Đối tác thay đổi hợp đồng API mà không báo trước. Bạn hạn chế tác động thế nào? | `src/data/answers/c2_s14_q4.md` |
| `c2_s14_q5` | Đối tác gửi webhook nhiều lần. Bạn ngăn hệ thống thực hiện lại cùng một nghiệp vụ thế nào? | `src/data/answers/c2_s14_q5.md` |
| `c2_s14_q6` | Webhook đến trễ hoặc sai thứ tự. Bạn cập nhật trạng thái thế nào? | `src/data/answers/c2_s14_q6.md` |
| `c2_s14_q7` | Xác minh chữ ký webhook thất bại hàng loạt. Bạn điều tra thế nào? | `src/data/answers/c2_s14_q7.md` |
| `c2_s14_q8` | API đối tác ngừng hoạt động. Khi nào nên dùng phương án dự phòng? | `src/data/answers/c2_s14_q8.md` |
| `c2_s14_q9` | Bạn thiết kế cơ chế thử lại API thanh toán thế nào? | `src/data/answers/c2_s14_q9.md` |

## 15. File upload / storage

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s15_q1` | Tải tệp lớn lên làm API timeout. Bạn thiết kế lại thế nào? | `src/data/answers/c2_s15_q1.md` |
| `c2_s15_q10` | Làm sao cho client tải tệp trực tiếp lên kho mà backend vẫn kiểm soát được quyền? | `src/data/answers/c2_s15_q10.md` |
| `c2_s15_q2` | Tải lên báo thành công nhưng không đọc được tệp. Bạn kiểm tra gì? | `src/data/answers/c2_s15_q2.md` |
| `c2_s15_q3` | Kho lưu trữ đối tượng chậm hoặc lỗi. Bạn chọn phương án dự phòng nào? | `src/data/answers/c2_s15_q3.md` |
| `c2_s15_q4` | Nên quét mã độc ở bước nào của quy trình tải tệp? | `src/data/answers/c2_s15_q4.md` |
| `c2_s15_q5` | Nhiều lượt tải tệp đồng thời làm đầy ổ đĩa tạm. Bạn xử lý thế nào? | `src/data/answers/c2_s15_q5.md` |
| `c2_s15_q6` | DB đã lưu metadata nhưng tải tệp thất bại. Bạn bảo đảm nhất quán thế nào? | `src/data/answers/c2_s15_q6.md` |
| `c2_s15_q7` | URL ký sẵn hết hạn quá sớm hoặc quá muộn gây rủi ro gì? | `src/data/answers/c2_s15_q7.md` |
| `c2_s15_q8` | Tệp riêng tư bị truy cập công khai. Bạn xử lý sự cố thế nào? | `src/data/answers/c2_s15_q8.md` |
| `c2_s15_q9` | Bạn phát hiện và dọn tệp mồ côi thế nào để tránh xóa nhầm? | `src/data/answers/c2_s15_q9.md` |

## 16. Batch job / scheduler

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s16_q1` | Nhiều instance cùng chạy một cron job. Bạn ngăn ghi nhận kết quả trùng lặp thế nào? | `src/data/answers/c2_s16_q1.md` |
| `c2_s16_q10` | Khi nào nên dùng bộ lập lịch phân tán? | `src/data/answers/c2_s16_q10.md` |
| `c2_s16_q11` | Bạn thiết kế khóa cho tác vụ theo lịch thế nào? | `src/data/answers/c2_s16_q11.md` |
| `c2_s16_q12` | Có thể bảo đảm job chạy đúng một lần không? | `src/data/answers/c2_s16_q12.md` |
| `c2_s16_q13` | Làm sao giám sát tiến độ thực của một batch job? | `src/data/answers/c2_s16_q13.md` |
| `c2_s16_q14` | Bạn tạm dừng và tiếp tục một job đang chạy như thế nào? | `src/data/answers/c2_s16_q14.md` |
| `c2_s16_q15` | Bạn hoàn tác kết quả của batch job chạy sai thế nào? | `src/data/answers/c2_s16_q15.md` |
| `c2_s16_q2` | Batch job chạy lâu làm chậm DB production. Bạn giảm tác động thế nào? | `src/data/answers/c2_s16_q2.md` |
| `c2_s16_q3` | Job thất bại giữa chừng. Khi nào có thể chạy lại an toàn? | `src/data/answers/c2_s16_q3.md` |
| `c2_s16_q4` | Bạn thiết kế batch job có tính idempotent thế nào? | `src/data/answers/c2_s16_q4.md` |
| `c2_s16_q5` | Làm sao phát hiện và xử lý một kỳ chạy bị bỏ lỡ? | `src/data/answers/c2_s16_q5.md` |
| `c2_s16_q6` | Job thử lại liên tục gây quá tải. Bạn chặn vòng lặp thế nào? | `src/data/answers/c2_s16_q6.md` |
| `c2_s16_q7` | Job xử lý dữ liệu theo ngày nhưng dùng sai múi giờ. Hậu quả và cách sửa là gì? | `src/data/answers/c2_s16_q7.md` |
| `c2_s16_q8` | Bạn tổ chức backfill hàng triệu bản ghi thế nào? | `src/data/answers/c2_s16_q8.md` |
| `c2_s16_q9` | Bạn chọn kích thước lô xử lý dựa trên tiêu chí nào? | `src/data/answers/c2_s16_q9.md` |

## 17. Timezone / date-time

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s17_q1` | Người dùng ở các múi giờ khác nhau thấy ngày giờ sai. Bạn điều tra thế nào? | `src/data/answers/c2_s17_q1.md` |
| `c2_s17_q10` | Bạn kiểm thử logic thời gian trong Java thế nào để kết quả ổn định? | `src/data/answers/c2_s17_q10.md` |
| `c2_s17_q2` | Máy chủ dùng UTC nhưng nghiệp vụ theo giờ địa phương. Bạn thiết kế thế nào? | `src/data/answers/c2_s17_q2.md` |
| `c2_s17_q3` | Giờ mùa hè (DST) có thể gây những lỗi nào? | `src/data/answers/c2_s17_q3.md` |
| `c2_s17_q4` | Vì sao cron chạy sai giờ sau khi đổi múi giờ? | `src/data/answers/c2_s17_q4.md` |
| `c2_s17_q5` | JWT bị báo hết hạn sớm. Làm sao phân biệt lệch đồng hồ, sai đơn vị thời gian và khác múi giờ? | `src/data/answers/c2_s17_q5.md` |
| `c2_s17_q6` | Vì sao sự kiện cuối ngày bị tính sang ngày khác? | `src/data/answers/c2_s17_q6.md` |
| `c2_s17_q7` | Báo cáo theo ngày lệch số liệu. Bạn kiểm tra từ đâu? | `src/data/answers/c2_s17_q7.md` |
| `c2_s17_q8` | Khi nào dùng Instant, OffsetDateTime và LocalDateTime trong Java? | `src/data/answers/c2_s17_q8.md` |
| `c2_s17_q9` | Múi giờ phiên DB khác JVM có thể gây lỗi gì? | `src/data/answers/c2_s17_q9.md` |

## 18. Logging issue

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s18_q1` | Log chứa dữ liệu cá nhân hoặc bí mật. Bạn xử lý và ngăn tái diễn thế nào? | `src/data/answers/c2_s18_q1.md` |
| `c2_s18_q10` | Một bản ghi log có cấu trúc nên chứa những trường nào? | `src/data/answers/c2_s18_q10.md` |
| `c2_s18_q2` | Dung lượng log tăng vọt sau khi triển khai. Hậu quả và cách xử lý là gì? | `src/data/answers/c2_s18_q2.md` |
| `c2_s18_q3` | Log thiếu request ID. Bạn liên kết các dòng log của cùng một yêu cầu thế nào? | `src/data/answers/c2_s18_q3.md` |
| `c2_s18_q4` | Ngoại lệ bị nuốt hoặc mất stack trace. Bạn giữ nguyên nhân gốc thế nào? | `src/data/answers/c2_s18_q4.md` |
| `c2_s18_q5` | Vì sao log bất đồng bộ bị mất khi dịch vụ dừng? | `src/data/answers/c2_s18_q5.md` |
| `c2_s18_q6` | Quá nhiều log ERROR nhưng ít dòng cần hành động. Bạn phân loại lại thế nào? | `src/data/answers/c2_s18_q6.md` |
| `c2_s18_q7` | Một ngoại lệ được ghi ở nhiều tầng có vấn đề gì? | `src/data/answers/c2_s18_q7.md` |
| `c2_s18_q8` | Ghi toàn bộ nội dung yêu cầu và phản hồi có rủi ro gì? | `src/data/answers/c2_s18_q8.md` |
| `c2_s18_q9` | Bạn che dữ liệu nhạy cảm trong log thế nào? | `src/data/answers/c2_s18_q9.md` |

## 19. Performance degradation

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s19_q1` | Dịch vụ chạy vài ngày rồi chậm dần. Bạn điều tra thế nào? | `src/data/answers/c2_s19_q1.md` |
| `c2_s19_q10` | Tệp tạm không được dọn làm đầy ổ đĩa. Bạn xử lý thế nào? | `src/data/answers/c2_s19_q10.md` |
| `c2_s19_q2` | Bộ nhớ tăng dần nhưng chưa xảy ra OOM. Bạn nên làm gì? | `src/data/answers/c2_s19_q2.md` |
| `c2_s19_q3` | Vì sao số luồng Java tăng liên tục theo thời gian? | `src/data/answers/c2_s19_q3.md` |
| `c2_s19_q4` | Không trả kết nối DB về pool gây hậu quả gì và phát hiện thế nào? | `src/data/answers/c2_s19_q4.md` |
| `c2_s19_q5` | Rò rỉ kết nối HTTP phía client là gì và bạn xử lý thế nào? | `src/data/answers/c2_s19_q5.md` |
| `c2_s19_q6` | Cache tăng dần vì khóa không hết hạn. Bạn phát hiện và xử lý thế nào? | `src/data/answers/c2_s19_q6.md` |
| `c2_s19_q7` | Bộ lập lịch tạo tác vụ mới nhưng không dọn tác vụ cũ. Hậu quả là gì? | `src/data/answers/c2_s19_q7.md` |
| `c2_s19_q8` | Vì sao metric có quá nhiều giá trị nhãn làm chậm hệ thống giám sát? | `src/data/answers/c2_s19_q8.md` |
| `c2_s19_q9` | Ổ đĩa đầy vì log ảnh hưởng đến dịch vụ thế nào? | `src/data/answers/c2_s19_q9.md` |

## 20. Kubernetes / container

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s20_q1` | Ứng dụng trên Kubernetes liên tục khởi động lại. Làm sao phân biệt container khởi động lại với Pod bị thay thế? | `src/data/answers/c2_s20_q1.md` |
| `c2_s20_q10` | Pod không kết nối được với Service. Làm sao xác định nguyên nhân có phải do DNS? | `src/data/answers/c2_s20_q10.md` |
| `c2_s20_q11` | Horizontal Pod Autoscaler tăng số Pod quá chậm. Bạn điều tra thế nào? | `src/data/answers/c2_s20_q11.md` |
| `c2_s20_q12` | Java khởi động chậm làm kéo dài triển khai. Bạn tối ưu phần nào? | `src/data/answers/c2_s20_q12.md` |
| `c2_s20_q13` | Giờ hoặc múi giờ trong container khác dự kiến gây lỗi gì? | `src/data/answers/c2_s20_q13.md` |
| `c2_s20_q14` | Bạn chọn CPU và memory requests, limits cho container Java thế nào? | `src/data/answers/c2_s20_q14.md` |
| `c2_s20_q15` | Bạn thu heap dump và thread dump trong container Java thế nào cho an toàn? | `src/data/answers/c2_s20_q15.md` |
| `c2_s20_q2` | Container bị OOMKilled khác gì với Java OutOfMemoryError? | `src/data/answers/c2_s20_q2.md` |
| `c2_s20_q3` | Readiness probe thất bại khiến Pod không nhận lưu lượng. Bạn kiểm tra gì? | `src/data/answers/c2_s20_q3.md` |
| `c2_s20_q4` | Liveness probe quá nhạy có thể gây hậu quả gì? | `src/data/answers/c2_s20_q4.md` |
| `c2_s20_q5` | CPU limit quá thấp ảnh hưởng đến ứng dụng Java thế nào? | `src/data/answers/c2_s20_q5.md` |
| `c2_s20_q6` | Memory limit thấp hơn cấu hình heap tối đa của JVM gây vấn đề gì? | `src/data/answers/c2_s20_q6.md` |
| `c2_s20_q7` | Rolling update làm rơi yêu cầu đang xử lý. Bạn phòng tránh thế nào? | `src/data/answers/c2_s20_q7.md` |
| `c2_s20_q8` | Pod phân bố không đều gây điểm nóng. Bạn xử lý thế nào? | `src/data/answers/c2_s20_q8.md` |
| `c2_s20_q9` | ConfigMap hoặc Secret đã cập nhật nhưng ứng dụng chưa nhận. Vì sao? | `src/data/answers/c2_s20_q9.md` |

## 21. Production incident leadership

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s21_q1` | Trong 5 phút đầu của sự cố production, kỹ sư senior nên làm gì? | `src/data/answers/c2_s21_q1.md` |
| `c2_s21_q10` | Bạn đo tác động của một sự cố thế nào? | `src/data/answers/c2_s21_q10.md` |
| `c2_s21_q11` | Bạn xử lý và chuyển cấp cảnh báo ngoài giờ thế nào? | `src/data/answers/c2_s21_q11.md` |
| `c2_s21_q12` | Nếu thay đổi của bạn góp phần gây sự cố, bạn trao đổi với nhóm thế nào? | `src/data/answers/c2_s21_q12.md` |
| `c2_s21_q13` | Bộ phận kinh doanh yêu cầu sửa ngay. Bạn cân bằng tốc độ và rủi ro thế nào? | `src/data/answers/c2_s21_q13.md` |
| `c2_s21_q14` | Quay lui sẽ làm mất tính năng mới. Bạn quyết định dựa trên điều gì? | `src/data/answers/c2_s21_q14.md` |
| `c2_s21_q15` | Bạn biến bài học từ sự cố thành cải tiến lâu dài thế nào? | `src/data/answers/c2_s21_q15.md` |
| `c2_s21_q2` | Bạn phân công điều tra, khắc phục và truyền thông khi có sự cố thế nào? | `src/data/answers/c2_s21_q2.md` |
| `c2_s21_q3` | Chưa rõ nguyên nhân gốc thì có nên quay lui phiên bản không? | `src/data/answers/c2_s21_q3.md` |
| `c2_s21_q4` | Bạn cập nhật tình hình sự cố cho các bên liên quan thế nào? | `src/data/answers/c2_s21_q4.md` |
| `c2_s21_q5` | Khi có nhiều giả thuyết nguyên nhân, bạn ưu tiên kiểm chứng thế nào? | `src/data/answers/c2_s21_q5.md` |
| `c2_s21_q6` | Làm sao tránh nhiều người cùng thay đổi production trong sự cố? | `src/data/answers/c2_s21_q6.md` |
| `c2_s21_q7` | Bạn chọn biện pháp tạm thời hay sửa triệt để trong lúc sự cố diễn ra? | `src/data/answers/c2_s21_q7.md` |
| `c2_s21_q8` | Sau sự cố, danh sách việc cần làm nên gồm những gì? | `src/data/answers/c2_s21_q8.md` |
| `c2_s21_q9` | Tổng kết sự cố không đổ lỗi (blameless postmortem) nghĩa là gì? | `src/data/answers/c2_s21_q9.md` |

## 22. Case study

| ID | Question | Expected answer file |
|---|---|---|
| `c2_s22_q1` | Một lần đặt hàng tạo ra hai đơn. Bạn tìm nguyên nhân và xử lý trước mắt, lâu dài thế nào? | `src/data/answers/c2_s22_q1.md` |
| `c2_s22_q10` | Chỉ một vùng triển khai gặp lỗi. Bạn phân biệt nguyên nhân và quyết định chuyển tải thế nào? | `src/data/answers/c2_s22_q10.md` |
| `c2_s22_q11` | Chỉ một nhóm người dùng gặp lỗi. Bạn phân biệt cờ tính năng, quyền, dữ liệu và cấu hình tenant thế nào? | `src/data/answers/c2_s22_q11.md` |
| `c2_s22_q12` | Kết quả tìm kiếm thiếu dữ liệu. Làm sao phân biệt lập chỉ mục chậm với luồng đồng bộ bị lỗi? | `src/data/answers/c2_s22_q12.md` |
| `c2_s22_q13` | Báo cáo hôm qua sai số liệu. Bạn phân biệt sai múi giờ, sự kiện đến muộn và sự kiện trùng thế nào? | `src/data/answers/c2_s22_q13.md` |
| `c2_s22_q14` | Sau triển khai, Kafka consumer đọc lại toàn bộ dữ liệu cũ. Có phải lỗi commit offset không? | `src/data/answers/c2_s22_q14.md` |
| `c2_s22_q15` | Dịch vụ khởi động lại liên tục nhưng log không rõ nguyên nhân. Bạn phân biệt lỗi probe, bộ nhớ, cấu hình và Secret thế nào? | `src/data/answers/c2_s22_q15.md` |
| `c2_s22_q2` | Khách đã bị thu tiền nhưng tạo đơn thất bại. Bạn thiết kế quy trình đối soát thế nào? | `src/data/answers/c2_s22_q2.md` |
| `c2_s22_q3` | Người dùng không nhận được thông báo. Bạn truy vết từ API qua hàng đợi đến worker thế nào? | `src/data/answers/c2_s22_q3.md` |
| `c2_s22_q4` | Kafka lag tăng sau khi triển khai. Bạn quay lui hay tăng consumer? | `src/data/answers/c2_s22_q4.md` |
| `c2_s22_q5` | Pool kết nối DB đã đầy. Làm sao phân biệt rò rỉ kết nối với DB chậm? | `src/data/answers/c2_s22_q5.md` |
| `c2_s22_q6` | Cache trả dữ liệu cũ. Làm sao phân biệt lỗi vô hiệu hóa cache với replica bị trễ? | `src/data/answers/c2_s22_q6.md` |
| `c2_s22_q7` | CPU tăng vọt mỗi ngày lúc nửa đêm. Bạn phân biệt tác vụ theo lịch với cache hết hạn thế nào? | `src/data/answers/c2_s22_q7.md` |
| `c2_s22_q8` | Bộ nhớ tăng sau mỗi lần xuất dữ liệu qua API. Bạn phân biệt đệm tệp với giữ đối tượng lớn thế nào? | `src/data/answers/c2_s22_q8.md` |
| `c2_s22_q9` | Client hết thời gian chờ khi backend đã xử lý thành công. Thử lại có tạo giao dịch trùng không? | `src/data/answers/c2_s22_q9.md` |

