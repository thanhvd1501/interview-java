/**
 * Questions data parsed from Question_bank.md
 * Auto-generated structure for the interview study app
 */

export const questionsData = {
  cards: [
    // ═══════════════════════════════════════════════════════════
    // THẺ 1 — Core Technical
    // ═══════════════════════════════════════════════════════════
    {
      id: 'card_1',
      title: 'Thẻ 1 — Core Technical',
      type: 'questions',
      sections: [
        {
          id: 'c1_s1', title: '1. Java Core', category: 'java_core',
          tags: ['java', 'core', 'fundamentals'],
          questions: [
            { id: 'c1_s1_q1', text: 'Trong Java, == và equals() khác nhau thế nào?', index: 1 },
            { id: 'c1_s1_q2', text: 'Khi ghi đè equals(), vì sao cần xem xét cả hashCode()?', index: 2 },
            { id: 'c1_s1_q3', text: 'String, StringBuilder và StringBuffer khác nhau thế nào?', index: 3 },
            { id: 'c1_s1_q4', text: 'Vì sao String trong Java được thiết kế bất biến?', index: 4 },
            { id: 'c1_s1_q5', text: 'final, finally và finalize() khác nhau thế nào?', index: 5 },
            { id: 'c1_s1_q6', text: 'Java truyền đối số theo giá trị hay theo tham chiếu?', index: 6 },
            { id: 'c1_s1_q7', text: 'Autoboxing và unboxing hoạt động ra sao, có rủi ro gì?', index: 7 },
            { id: 'c1_s1_q8', text: 'Checked exception và unchecked exception khác nhau thế nào?', index: 8 },
            { id: 'c1_s1_q9', text: 'Khi nào nên tạo lớp ngoại lệ riêng?', index: 9 },
            { id: 'c1_s1_q10', text: 'try-with-resources quản lý tài nguyên và ngoại lệ như thế nào?', index: 10 },
            { id: 'c1_s1_q11', text: 'Khi nào nên dùng Optional và khi nào nên tránh?', index: 11 },
            { id: 'c1_s1_q12', text: 'record trong Java phù hợp với loại dữ liệu nào?', index: 12 },
            { id: 'c1_s1_q13', text: 'Sealed class giới hạn kế thừa thế nào và khi nào nên dùng?', index: 13 },
            { id: 'c1_s1_q14', text: 'Pattern matching giúp xử lý kiểu dữ liệu trong Java như thế nào?', index: 14 },
            { id: 'c1_s1_q15', text: 'Khi nào nên dùng interface hoặc abstract class?', index: 15 },
            { id: 'c1_s1_q16', text: 'Default method giúp phát triển interface như thế nào?', index: 16 },
            { id: 'c1_s1_q17', text: 'Khi nào nên khai báo phương thức static trong interface?', index: 17 },
            { id: 'c1_s1_q18', text: 'Inner class, static nested class và anonymous class khác nhau thế nào?', index: 18 },
            { id: 'c1_s1_q19', text: 'Reflection là gì và có những hạn chế nào?', index: 19 },
            { id: 'c1_s1_q20', text: 'Annotation trong Java được lưu và xử lý như thế nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s2', title: '2. Collections & Generics', category: 'collections',
          tags: ['java', 'collections', 'generics', 'data-structures'],
          questions: [
            { id: 'c1_s2_q1', text: 'Khi nào nên chọn ArrayList hoặc LinkedList?', index: 1 },
            { id: 'c1_s2_q2', text: 'HashMap, LinkedHashMap và TreeMap khác nhau ở thứ tự và chi phí thao tác ra sao?', index: 2 },
            { id: 'c1_s2_q3', text: 'HashMap tổ chức dữ liệu và tra cứu khóa như thế nào?', index: 3 },
            { id: 'c1_s2_q4', text: 'Khi hai khóa rơi vào cùng bucket, HashMap xử lý thế nào?', index: 4 },
            { id: 'c1_s2_q5', text: 'Vì sao khóa của HashMap nên bất biến?', index: 5 },
            { id: 'c1_s2_q6', text: 'ConcurrentHashMap khác gì với HashMap được đồng bộ hóa bằng một khóa chung?', index: 6 },
            { id: 'c1_s2_q7', text: 'Khi nào nên dùng CopyOnWriteArrayList?', index: 7 },
            { id: 'c1_s2_q8', text: 'Set xác định phần tử trùng nhau bằng cách nào?', index: 8 },
            { id: 'c1_s2_q9', text: 'TreeSet yêu cầu gì ở phần tử và phép so sánh?', index: 9 },
            { id: 'c1_s2_q10', text: 'Comparable và Comparator khác nhau thế nào?', index: 10 },
            { id: 'c1_s2_q11', text: 'Generics trong Java giải quyết vấn đề gì?', index: 11 },
            { id: 'c1_s2_q12', text: 'Type erasure ảnh hưởng thế nào đến generics trong Java?', index: 12 },
            { id: 'c1_s2_q13', text: 'Kiểu phần tử Object, wildcard không giới hạn, extends Number và super Integer ảnh hưởng thế nào đến việc đọc và ghi List?', index: 13 },
            { id: 'c1_s2_q14', text: 'Nguyên tắc PECS áp dụng thế nào khi thiết kế API generic?', index: 14 },
            { id: 'c1_s2_q15', text: 'Vì sao không thể khởi tạo new T[] trong mã generic thông thường?', index: 15 },
            { id: 'c1_s2_q16', text: 'Iterator fail-fast phát hiện thay đổi theo cơ chế nào?', index: 16 },
            { id: 'c1_s2_q17', text: 'Iterator và ListIterator khác nhau thế nào?', index: 17 },
            { id: 'c1_s2_q18', text: 'Độ phức tạp của các thao tác phổ biến trên HashMap, ArrayList và TreeMap là bao nhiêu?', index: 18 },
            { id: 'c1_s2_q19', text: 'Khi nào nên chọn Queue, Deque hoặc PriorityQueue?', index: 19 },
            { id: 'c1_s2_q20', text: 'Có thể triển khai LRU cache bằng LinkedHashMap như thế nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s3', title: '3. JVM, Memory & GC', category: 'jvm',
          tags: ['java', 'jvm', 'memory', 'gc', 'performance'],
          questions: [
            { id: 'c1_s3_q1', text: 'JVM gồm những thành phần chính nào?', index: 1 },
            { id: 'c1_s3_q2', text: 'Heap và JVM stack khác nhau thế nào?', index: 2 },
            { id: 'c1_s3_q3', text: 'Metaspace là gì và khi nào vùng này tăng bất thường?', index: 3 },
            { id: 'c1_s3_q4', text: 'Quá trình nạp, liên kết và khởi tạo lớp gồm những bước nào?', index: 4 },
            { id: 'c1_s3_q5', text: 'Cơ chế ủy quyền giữa các ClassLoader hoạt động như thế nào?', index: 5 },
            { id: 'c1_s3_q6', text: 'Bộ thu gom rác xác định đối tượng có thể thu hồi như thế nào?', index: 6 },
            { id: 'c1_s3_q7', text: 'Minor GC, Major GC và Full GC khác nhau thế nào?', index: 7 },
            { id: 'c1_s3_q8', text: 'Young generation và old generation có vai trò gì?', index: 8 },
            { id: 'c1_s3_q9', text: 'Stop-the-world trong JVM là gì và ảnh hưởng đến độ trễ ra sao?', index: 9 },
            { id: 'c1_s3_q10', text: 'Khi nào nên chọn G1, ZGC hoặc Shenandoah?', index: 10 },
            { id: 'c1_s3_q11', text: 'Vì sao ứng dụng Java vẫn có thể bị rò rỉ bộ nhớ dù có GC?', index: 11 },
            { id: 'c1_s3_q12', text: 'Phân tích rò rỉ bộ nhớ trong ứng dụng Java như thế nào?', index: 12 },
            { id: 'c1_s3_q13', text: 'Khi nào cần thread dump và khi nào cần heap dump?', index: 13 },
            { id: 'c1_s3_q14', text: 'Các dạng OutOfMemoryError phổ biến có nguyên nhân gì?', index: 14 },
            { id: 'c1_s3_q15', text: 'Khi nào Java ném StackOverflowError?', index: 15 },
            { id: 'c1_s3_q16', text: 'Escape analysis giúp JIT tối ưu những gì?', index: 16 },
            { id: 'c1_s3_q17', text: 'JIT compiler trong JVM hoạt động thế nào?', index: 17 },
            { id: 'c1_s3_q18', text: 'Warm-up của ứng dụng Java là gì và nên đo thế nào?', index: 18 },
            { id: 'c1_s3_q19', text: 'Khi tinh chỉnh JVM cần xem xét tham số và chỉ số nào?', index: 19 },
            { id: 'c1_s3_q20', text: 'Làm thế nào để tìm nguyên nhân CPU cao trong dịch vụ Java?', index: 20 },
          ]
        },
        {
          id: 'c1_s4', title: '4. Concurrency & Multithreading', category: 'concurrency',
          tags: ['java', 'concurrency', 'threading', 'synchronization'],
          questions: [
            { id: 'c1_s4_q1', text: 'Tiến trình và luồng khác nhau thế nào?', index: 1 },
            { id: 'c1_s4_q2', text: 'synchronized bảo đảm những gì trong Java?', index: 2 },
            { id: 'c1_s4_q3', text: 'Monitor lock trong Java là gì?', index: 3 },
            { id: 'c1_s4_q4', text: 'volatile giải quyết vấn đề gì trong mô hình bộ nhớ Java?', index: 4 },
            { id: 'c1_s4_q5', text: 'Khi nào volatile có thể thay thế khóa và khi nào cần đồng bộ khác?', index: 5 },
            { id: 'c1_s4_q6', text: 'Race condition là gì và có thể xảy ra trong tình huống nào?', index: 6 },
            { id: 'c1_s4_q7', text: 'Deadlock xảy ra thế nào và làm sao phòng tránh?', index: 7 },
            { id: 'c1_s4_q8', text: 'Livelock và starvation khác deadlock thế nào?', index: 8 },
            { id: 'c1_s4_q9', text: 'wait(), notify() và notifyAll() phối hợp ra sao?', index: 9 },
            { id: 'c1_s4_q10', text: 'Thread.sleep() và Object.wait() khác nhau thế nào?', index: 10 },
            { id: 'c1_s4_q11', text: 'Khi nào nên dùng ReentrantLock thay cho synchronized?', index: 11 },
            { id: 'c1_s4_q12', text: 'Khi nào ReadWriteLock giúp cải thiện hiệu năng?', index: 12 },
            { id: 'c1_s4_q13', text: 'Semaphore, CountDownLatch và CyclicBarrier khác nhau thế nào?', index: 13 },
            { id: 'c1_s4_q14', text: 'AtomicInteger bảo đảm cập nhật nguyên tử như thế nào?', index: 14 },
            { id: 'c1_s4_q15', text: 'CAS là gì và có hạn chế nào?', index: 15 },
            { id: 'c1_s4_q16', text: 'Thread pool nhận và xử lý tác vụ như thế nào?', index: 16 },
            { id: 'c1_s4_q17', text: 'Các tham số của ThreadPoolExecutor phối hợp với nhau thế nào?', index: 17 },
            { id: 'c1_s4_q18', text: 'Hàng đợi không giới hạn trong thread pool có rủi ro gì?', index: 18 },
            { id: 'c1_s4_q19', text: 'CompletableFuture giúp phối hợp tác vụ bất đồng bộ như thế nào?', index: 19 },
            { id: 'c1_s4_q20', text: 'Xử lý ngoại lệ trong chuỗi CompletableFuture như thế nào?', index: 20 },
            { id: 'c1_s4_q21', text: 'ForkJoinPool phù hợp với dạng bài toán nào?', index: 21 },
            { id: 'c1_s4_q22', text: 'Virtual thread là gì và khi nào nên sử dụng?', index: 22 },
            { id: 'c1_s4_q23', text: 'ThreadLocal hoạt động thế nào và có rủi ro gì với thread pool?', index: 23 },
            { id: 'c1_s4_q24', text: 'Backpressure là gì và áp dụng như thế nào?', index: 24 },
            { id: 'c1_s4_q25', text: 'Làm sao thiết kế dịch vụ xử lý nhiều yêu cầu đồng thời một cách an toàn?', index: 25 },
          ]
        },
        {
          id: 'c1_s5', title: '5. Streams & Functional Programming', category: 'streams',
          tags: ['java', 'streams', 'functional', 'lambda'],
          questions: [
            { id: 'c1_s5_q1', text: 'Stream API trong Java dùng để làm gì?', index: 1 },
            { id: 'c1_s5_q2', text: 'Thao tác trung gian và thao tác kết thúc trên Stream khác nhau thế nào?', index: 2 },
            { id: 'c1_s5_q3', text: 'map() và flatMap() khác nhau thế nào?', index: 3 },
            { id: 'c1_s5_q4', text: 'Khi nào dùng filter(), reduce() và collect()?', index: 4 },
            { id: 'c1_s5_q5', text: 'Đánh giá lười trong Stream hoạt động thế nào?', index: 5 },
            { id: 'c1_s5_q6', text: 'Parallel stream phân chia và kết hợp công việc như thế nào?', index: 6 },
            { id: 'c1_s5_q7', text: 'Khi nào nên tránh dùng parallel stream?', index: 7 },
            { id: 'c1_s5_q8', text: 'Vì sao tác dụng phụ trong Stream dễ gây lỗi?', index: 8 },
            { id: 'c1_s5_q9', text: 'Functional interface là gì?', index: 9 },
            { id: 'c1_s5_q10', text: 'Java biên dịch và thực thi biểu thức lambda như thế nào?', index: 10 },
            { id: 'c1_s5_q11', text: 'Method reference là gì và có những dạng nào?', index: 11 },
            { id: 'c1_s5_q12', text: 'Khi nào dùng Predicate, Function, Consumer và Supplier?', index: 12 },
            { id: 'c1_s5_q13', text: 'Nhóm và tổng hợp dữ liệu bằng Collectors.groupingBy() như thế nào?', index: 13 },
            { id: 'c1_s5_q14', text: 'findFirst() và findAny() khác nhau thế nào?', index: 14 },
            { id: 'c1_s5_q15', text: 'Có thể tái sử dụng một Stream sau khi xử lý không?', index: 15 },
            { id: 'c1_s5_q16', text: 'Kết hợp Optional với Stream như thế nào?', index: 16 },
            { id: 'c1_s5_q17', text: 'Xử lý checked exception trong lambda như thế nào?', index: 17 },
            { id: 'c1_s5_q18', text: 'Lập trình mệnh lệnh và lập trình hàm khác nhau thế nào trong Java?', index: 18 },
            { id: 'c1_s5_q19', text: 'Nên chọn Stream hay vòng lặp theo tiêu chí nào?', index: 19 },
            { id: 'c1_s5_q20', text: 'Gỡ lỗi một Stream pipeline như thế nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s6', title: '6. Spring Boot & Spring Framework', category: 'spring',
          tags: ['spring', 'spring-boot', 'ioc', 'di', 'aop'],
          questions: [
            { id: 'c1_s6_q1', text: 'IoC trong Spring là gì?', index: 1 },
            { id: 'c1_s6_q2', text: 'Dependency Injection giải quyết vấn đề gì?', index: 2 },
            { id: 'c1_s6_q3', text: 'Constructor injection, setter injection và field injection khác nhau thế nào?', index: 3 },
            { id: 'c1_s6_q4', text: 'Vì sao thường ưu tiên constructor injection trong Spring?', index: 4 },
            { id: 'c1_s6_q5', text: 'Một Spring bean trải qua những bước nào trong vòng đời?', index: 5 },
            { id: 'c1_s6_q6', text: 'Spring có những bean scope nào và chọn theo tiêu chí gì?', index: 6 },
            { id: 'c1_s6_q7', text: '@Component, @Service, @Repository và @Controller khác nhau thế nào?', index: 7 },
            { id: 'c1_s6_q8', text: 'Khi nào dùng @Bean và khi nào dùng @Component?', index: 8 },
            { id: 'c1_s6_q9', text: 'Spring phân giải phụ thuộc được đánh dấu @Autowired như thế nào?', index: 9 },
            { id: 'c1_s6_q10', text: 'Phụ thuộc vòng giữa các Spring bean là gì và xử lý ra sao?', index: 10 },
            { id: 'c1_s6_q11', text: 'Spring Boot chọn cấu hình tự động như thế nào?', index: 11 },
            { id: 'c1_s6_q12', text: '@SpringBootApplication kết hợp những annotation nào?', index: 12 },
            { id: 'c1_s6_q13', text: 'Spring Profiles dùng để làm gì?', index: 13 },
            { id: 'c1_s6_q14', text: 'Externalized configuration trong Spring Boot là gì?', index: 14 },
            { id: 'c1_s6_q15', text: '@ConfigurationProperties khác @Value ở điểm nào?', index: 15 },
            { id: 'c1_s6_q16', text: 'Spring AOP giải quyết vấn đề gì?', index: 16 },
            { id: 'c1_s6_q17', text: 'Spring AOP dựa trên proxy có những giới hạn gì?', index: 17 },
            { id: 'c1_s6_q18', text: '@Transactional quản lý giao dịch và rollback như thế nào?', index: 18 },
            { id: 'c1_s6_q19', text: 'Vì sao gọi nội bộ phương thức có @Transactional có thể không tạo giao dịch mong muốn?', index: 19 },
            { id: 'c1_s6_q20', text: 'Các chế độ transaction propagation trong Spring khác nhau thế nào?', index: 20 },
            { id: 'c1_s6_q21', text: 'Isolation level trong Spring ảnh hưởng thế nào đến giao dịch đồng thời?', index: 21 },
            { id: 'c1_s6_q22', text: 'Spring Security chọn và thực thi chuỗi bộ lọc HTTP như thế nào?', index: 22 },
            { id: 'c1_s6_q23', text: 'Spring Security phân biệt xác thực và phân quyền thế nào?', index: 23 },
            { id: 'c1_s6_q24', text: 'Spring Security xác thực JWT cho một resource server như thế nào?', index: 24 },
            { id: 'c1_s6_q25', text: 'CORS và CSRF khác nhau thế nào trong ứng dụng Spring?', index: 25 },
            { id: 'c1_s6_q26', text: 'Spring Boot Actuator dùng để làm gì và nên mở những endpoint nào?', index: 26 },
            { id: 'c1_s6_q27', text: 'Triển khai graceful shutdown trong Spring Boot như thế nào?', index: 27 },
            { id: 'c1_s6_q28', text: 'Kiểm tra tính hợp lệ của request trong Spring Boot như thế nào?', index: 28 },
            { id: 'c1_s6_q29', text: 'Xử lý ngoại lệ tập trung bằng @ControllerAdvice như thế nào?', index: 29 },
            { id: 'c1_s6_q30', text: 'Quản lý phiên bản REST API trong Spring như thế nào?', index: 30 },
          ]
        },
        {
          id: 'c1_s7', title: '7. REST API & HTTP', category: 'rest_api',
          tags: ['rest', 'api', 'http', 'web'],
          questions: [
            { id: 'c1_s7_q1', text: 'REST là gì và tài nguyên được biểu diễn ra sao?', index: 1 },
            { id: 'c1_s7_q2', text: 'Các ràng buộc kiến trúc của REST là gì?', index: 2 },
            { id: 'c1_s7_q3', text: 'GET, POST, PUT, PATCH và DELETE khác nhau về ngữ nghĩa thế nào?', index: 3 },
            { id: 'c1_s7_q4', text: 'Idempotency là gì và áp dụng cho API tạo đơn thế nào?', index: 4 },
            { id: 'c1_s7_q5', text: 'Khi nào dùng các mã HTTP 200, 201, 204, 400, 401, 403, 404, 409, 422 và 500?', index: 5 },
            { id: 'c1_s7_q6', text: 'Path parameter và query parameter khác nhau thế nào?', index: 6 },
            { id: 'c1_s7_q7', text: 'Thiết kế API phân trang cần quy định những gì?', index: 7 },
            { id: 'c1_s7_q8', text: 'Phân trang bằng offset và cursor khác nhau thế nào?', index: 8 },
            { id: 'c1_s7_q9', text: 'Thiết kế bộ lọc và sắp xếp cho REST API như thế nào?', index: 9 },
            { id: 'c1_s7_q10', text: 'Tương thích ngược của API nghĩa là gì?', index: 10 },
            { id: 'c1_s7_q11', text: 'Có những cách nào để quản lý phiên bản REST API?', index: 11 },
            { id: 'c1_s7_q12', text: 'HATEOAS hỗ trợ client điều hướng REST API như thế nào?', index: 12 },
            { id: 'c1_s7_q13', text: 'ETag hỗ trợ cache và ngăn ghi đè dữ liệu như thế nào?', index: 13 },
            { id: 'c1_s7_q14', text: 'Rate limiting là gì và nên đặt giới hạn theo tiêu chí nào?', index: 14 },
            { id: 'c1_s7_q15', text: 'API gateway đảm nhiệm những chức năng gì ở biên hệ thống?', index: 15 },
            { id: 'c1_s7_q16', text: 'OpenAPI và Swagger có vai trò gì trong phát triển API?', index: 16 },
            { id: 'c1_s7_q17', text: 'Thiết kế và xử lý timeout cho HTTP request như thế nào?', index: 17 },
            { id: 'c1_s7_q18', text: 'Thử lại yêu cầu HTTP có rủi ro gì và khi nào nên thực hiện?', index: 18 },
            { id: 'c1_s7_q19', text: 'Request ID và correlation ID hỗ trợ truy vết HTTP như thế nào?', index: 19 },
            { id: 'c1_s7_q20', text: 'Phản hồi lỗi HTTP theo Problem Details nên có những trường nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s8', title: '8. Database & SQL', category: 'database',
          tags: ['database', 'sql', 'index', 'transaction'],
          questions: [
            { id: 'c1_s8_q1', text: 'Chỉ mục cơ sở dữ liệu giúp tăng tốc truy vấn như thế nào?', index: 1 },
            { id: 'c1_s8_q2', text: 'Chỉ mục B-tree hỗ trợ tìm kiếm và truy vấn khoảng thế nào?', index: 2 },
            { id: 'c1_s8_q3', text: 'Chỉ mục ghép là gì và phù hợp với truy vấn nào?', index: 3 },
            { id: 'c1_s8_q4', text: 'Thứ tự cột trong chỉ mục ghép ảnh hưởng thế nào đến kế hoạch truy vấn?', index: 4 },
            { id: 'c1_s8_q5', text: 'Covering index là gì và khi nào có thể tránh đọc bảng?', index: 5 },
            { id: 'c1_s8_q6', text: 'Khi nào thêm chỉ mục lại làm hệ thống chậm hơn?', index: 6 },
            { id: 'c1_s8_q7', text: 'Đọc EXPLAIN và EXPLAIN ANALYZE như thế nào?', index: 7 },
            { id: 'c1_s8_q8', text: 'Vấn đề N+1 truy vấn phát sinh thế nào và phát hiện ra sao?', index: 8 },
            { id: 'c1_s8_q9', text: 'Giao dịch cơ sở dữ liệu là gì?', index: 9 },
            { id: 'c1_s8_q10', text: 'Bốn thuộc tính ACID của giao dịch là gì?', index: 10 },
            { id: 'c1_s8_q11', text: 'Read Uncommitted, Read Committed, Repeatable Read và Serializable khác nhau thế nào?', index: 11 },
            { id: 'c1_s8_q12', text: 'Dirty read, non-repeatable read và phantom read khác nhau thế nào?', index: 12 },
            { id: 'c1_s8_q13', text: 'Khóa lạc quan và khóa bi quan khác nhau thế nào?', index: 13 },
            { id: 'c1_s8_q14', text: 'Deadlock trong cơ sở dữ liệu xảy ra khi nào và xử lý ra sao?', index: 14 },
            { id: 'c1_s8_q15', text: 'Chuẩn hóa và phi chuẩn hóa dữ liệu khác nhau thế nào?', index: 15 },
            { id: 'c1_s8_q16', text: 'Khi nào nên phi chuẩn hóa dữ liệu?', index: 16 },
            { id: 'c1_s8_q17', text: 'Partitioning và sharding khác nhau thế nào?', index: 17 },
            { id: 'c1_s8_q18', text: 'Replication trong cơ sở dữ liệu hoạt động thế nào?', index: 18 },
            { id: 'c1_s8_q19', text: 'Đọc từ replica có thể vi phạm yêu cầu nhất quán nào?', index: 19 },
            { id: 'c1_s8_q20', text: 'Quản lý migration cơ sở dữ liệu trong quá trình phát hành như thế nào?', index: 20 },
            { id: 'c1_s8_q21', text: 'Soft delete có ưu điểm và hạn chế gì?', index: 21 },
            { id: 'c1_s8_q22', text: 'Dùng UUID làm khóa chính có lợi ích và chi phí gì?', index: 22 },
            { id: 'c1_s8_q23', text: 'Connection pool quản lý kết nối cơ sở dữ liệu thế nào?', index: 23 },
            { id: 'c1_s8_q24', text: 'Cần tinh chỉnh những tham số nào của HikariCP?', index: 24 },
            { id: 'c1_s8_q25', text: 'Chẩn đoán một truy vấn SQL chậm như thế nào?', index: 25 },
          ]
        },
        {
          id: 'c1_s9', title: '9. JPA / Hibernate', category: 'jpa',
          tags: ['jpa', 'hibernate', 'orm', 'database'],
          questions: [
            { id: 'c1_s9_q1', text: 'JPA và Hibernate có quan hệ thế nào?', index: 1 },
            { id: 'c1_s9_q2', text: 'Entity trong JPA có những trạng thái nào?', index: 2 },
            { id: 'c1_s9_q3', text: 'Persistence context trong JPA là gì?', index: 3 },
            { id: 'c1_s9_q4', text: 'Cache cấp một và cấp hai trong Hibernate khác nhau thế nào?', index: 4 },
            { id: 'c1_s9_q5', text: 'LAZY và EAGER khác nhau thế nào trong JPA?', index: 5 },
            { id: 'c1_s9_q6', text: 'Vì sao Hibernate có thể sinh N+1 truy vấn khi đọc một danh sách?', index: 6 },
            { id: 'c1_s9_q7', text: 'Chọn giải pháp nào để xử lý N+1 trong Hibernate?', index: 7 },
            { id: 'c1_s9_q8', text: 'Khi nào dùng @OneToMany, @ManyToOne và @ManyToMany?', index: 8 },
            { id: 'c1_s9_q9', text: 'Owning side của quan hệ JPA quyết định điều gì?', index: 9 },
            { id: 'c1_s9_q10', text: 'Các loại cascade trong JPA có ý nghĩa gì?', index: 10 },
            { id: 'c1_s9_q11', text: 'orphanRemoval khác CascadeType.REMOVE như thế nào?', index: 11 },
            { id: 'c1_s9_q12', text: 'JOIN FETCH trong JPQL hoạt động như thế nào?', index: 12 },
            { id: 'c1_s9_q13', text: 'DTO projection đem lại lợi ích và giới hạn gì?', index: 13 },
            { id: 'c1_s9_q14', text: 'Dirty checking trong Hibernate hoạt động như thế nào?', index: 14 },
            { id: 'c1_s9_q15', text: 'flush() và commit() khác nhau thế nào?', index: 15 },
            { id: 'c1_s9_q16', text: 'persist() và merge() khác nhau thế nào trong JPA?', index: 16 },
            { id: 'c1_s9_q17', text: '@Version phát hiện xung đột cập nhật như thế nào?', index: 17 },
            { id: 'c1_s9_q18', text: 'Dùng khóa bi quan trong JPA khi nào và như thế nào?', index: 18 },
            { id: 'c1_s9_q19', text: 'Tối ưu batch insert và update trong Hibernate như thế nào?', index: 19 },
            { id: 'c1_s9_q20', text: 'Vì sao nên tách JPA entity khỏi hợp đồng REST API?', index: 20 },
            { id: 'c1_s9_q21', text: 'Open Session in View là gì và có rủi ro gì?', index: 21 },
            { id: 'c1_s9_q22', text: 'Khi nào nên dùng JPA Criteria API?', index: 22 },
            { id: 'c1_s9_q23', text: 'Specification trong Spring Data JPA dùng để làm gì?', index: 23 },
            { id: 'c1_s9_q24', text: 'Ánh xạ enum trong JPA thế nào để thay đổi mã an toàn?', index: 24 },
            { id: 'c1_s9_q25', text: 'Lombok @Data có thể gây vấn đề gì cho JPA entity?', index: 25 },
          ]
        },
        {
          id: 'c1_s10', title: '10. Microservices & Distributed Systems', category: 'microservices',
          tags: ['microservices', 'distributed', 'architecture'],
          questions: [
            { id: 'c1_s10_q1', text: 'Microservices giải quyết những vấn đề gì và phải đánh đổi điều gì?', index: 1 },
            { id: 'c1_s10_q2', text: 'Khi nào nên trì hoãn việc tách hệ thống thành microservices?', index: 2 },
            { id: 'c1_s10_q3', text: 'Modular monolith và microservices khác nhau thế nào?', index: 3 },
            { id: 'c1_s10_q4', text: 'Service discovery giúp các dịch vụ tìm nhau như thế nào?', index: 4 },
            { id: 'c1_s10_q5', text: 'API gateway có vai trò gì trong kiến trúc microservices?', index: 5 },
            { id: 'c1_s10_q6', text: 'Giao tiếp đồng bộ và bất đồng bộ giữa các dịch vụ khác nhau thế nào?', index: 6 },
            { id: 'c1_s10_q7', text: 'REST và gRPC khác nhau thế nào khi thiết kế giao tiếp dịch vụ?', index: 7 },
            { id: 'c1_s10_q8', text: 'Message broker dùng để làm gì trong hệ phân tán?', index: 8 },
            { id: 'c1_s10_q9', text: 'Kafka và RabbitMQ khác nhau thế nào về mô hình tiêu thụ?', index: 9 },
            { id: 'c1_s10_q10', text: 'Kiến trúc hướng sự kiện hoạt động như thế nào?', index: 10 },
            { id: 'c1_s10_q11', text: 'Eventual consistency bảo đảm điều gì và ảnh hưởng đến người dùng ra sao?', index: 11 },
            { id: 'c1_s10_q12', text: 'Vì sao giao dịch phân tán khó triển khai và vận hành?', index: 12 },
            { id: 'c1_s10_q13', text: 'Saga phối hợp giao dịch giữa nhiều dịch vụ như thế nào?', index: 13 },
            { id: 'c1_s10_q14', text: 'Saga dùng choreography và orchestration khác nhau thế nào?', index: 14 },
            { id: 'c1_s10_q15', text: 'Transactional outbox giải quyết lỗi ghi kép như thế nào?', index: 15 },
            { id: 'c1_s10_q16', text: 'Idempotent consumer xử lý thông điệp lặp như thế nào?', index: 16 },
            { id: 'c1_s10_q17', text: 'Làm sao phát hiện và xử lý thông điệp trùng trong hệ phân tán?', index: 17 },
            { id: 'c1_s10_q18', text: 'Hàng đợi thông điệp bảo đảm thứ tự trong phạm vi nào?', index: 18 },
            { id: 'c1_s10_q19', text: 'Exactly-once có thể được bảo đảm đến đâu trong hệ thống phân tán?', index: 19 },
            { id: 'c1_s10_q20', text: 'Circuit breaker chuyển trạng thái và bảo vệ dịch vụ như thế nào?', index: 20 },
            { id: 'c1_s10_q21', text: 'Phối hợp timeout, retry và fallback thế nào để tránh khuếch đại sự cố?', index: 21 },
            { id: 'c1_s10_q22', text: 'Bulkhead cô lập lỗi và cạn kiệt tài nguyên bằng cách nào?', index: 22 },
            { id: 'c1_s10_q23', text: 'Service mesh cung cấp chức năng gì và khi nào đáng dùng?', index: 23 },
            { id: 'c1_s10_q24', text: 'Distributed tracing liên kết các lời gọi xuyên dịch vụ thế nào?', index: 24 },
            { id: 'c1_s10_q25', text: 'Correlation ID được truyền qua các microservice như thế nào?', index: 25 },
            { id: 'c1_s10_q26', text: 'Quản lý cấu hình cho nhiều microservice như thế nào?', index: 26 },
            { id: 'c1_s10_q27', text: 'Quản lý bí mật giữa các microservice như thế nào?', index: 27 },
            { id: 'c1_s10_q28', text: 'Blue-green deployment và canary deployment khác nhau thế nào?', index: 28 },
            { id: 'c1_s10_q29', text: 'Duy trì tương thích ngược giữa các dịch vụ triển khai độc lập như thế nào?', index: 29 },
            { id: 'c1_s10_q30', text: 'Chẩn đoán sự cố production trong hệ microservices như thế nào?', index: 30 },
          ]
        },
        {
          id: 'c1_s11', title: '11. Kafka / Messaging', category: 'kafka',
          tags: ['kafka', 'messaging', 'event-driven'],
          questions: [
            { id: 'c1_s11_q1', text: 'Topic, partition và offset trong Kafka liên hệ với nhau thế nào?', index: 1 },
            { id: 'c1_s11_q2', text: 'Consumer group trong Kafka phân chia công việc như thế nào?', index: 2 },
            { id: 'c1_s11_q3', text: 'Partition ảnh hưởng đến thứ tự sự kiện trong Kafka như thế nào?', index: 3 },
            { id: 'c1_s11_q4', text: 'Replication factor trong Kafka quyết định điều gì?', index: 4 },
            { id: 'c1_s11_q5', text: 'Leader, follower và ISR của Kafka partition là gì?', index: 5 },
            { id: 'c1_s11_q6', text: 'acks=0, acks=1 và acks=all khác nhau thế nào?', index: 6 },
            { id: 'c1_s11_q7', text: 'At-most-once, at-least-once và exactly-once khác nhau thế nào trong Kafka?', index: 7 },
            { id: 'c1_s11_q8', text: 'Kafka consumer commit offset nào và dùng nó ra sao khi khởi động lại?', index: 8 },
            { id: 'c1_s11_q9', text: 'Auto commit và manual commit khác nhau thế nào?', index: 9 },
            { id: 'c1_s11_q10', text: 'Rebalance trong Kafka consumer group là gì?', index: 10 },
            { id: 'c1_s11_q11', text: 'Giảm tác động của Kafka rebalance bằng cách nào?', index: 11 },
            { id: 'c1_s11_q12', text: 'Dead letter queue trong hệ thống Kafka dùng để làm gì?', index: 12 },
            { id: 'c1_s11_q13', text: 'Poison message là gì và xử lý thế nào?', index: 13 },
            { id: 'c1_s11_q14', text: 'Thiết kế retry cho Kafka consumer như thế nào?', index: 14 },
            { id: 'c1_s11_q15', text: 'Schema Registry giải quyết vấn đề gì?', index: 15 },
            { id: 'c1_s11_q16', text: 'Avro, Protobuf và JSON khác nhau thế nào khi dùng cho sự kiện?', index: 16 },
            { id: 'c1_s11_q17', text: 'Schema evolution là gì và kiểm tra tương thích theo hướng nào?', index: 17 },
            { id: 'c1_s11_q18', text: 'Compacted topic trong Kafka lưu dữ liệu như thế nào?', index: 18 },
            { id: 'c1_s11_q19', text: 'Retention trong Kafka quyết định thời gian đọc lại dữ liệu thế nào?', index: 19 },
            { id: 'c1_s11_q20', text: 'Làm sao tránh cập nhật DB hai lần khi Kafka consumer nhận lại sự kiện?', index: 20 },
            { id: 'c1_s11_q21', text: 'Consumer lag trong Kafka là gì và diễn giải thế nào?', index: 21 },
            { id: 'c1_s11_q22', text: 'Theo dõi sức khỏe Kafka consumer bằng các chỉ số nào?', index: 22 },
            { id: 'c1_s11_q23', text: 'Khi nào Kafka không phù hợp với yêu cầu hệ thống?', index: 23 },
            { id: 'c1_s11_q24', text: 'Chọn Kafka hay RabbitMQ khi cần retry, phát lại và điều phối công việc?', index: 24 },
            { id: 'c1_s11_q25', text: 'Triển khai transactional outbox với Kafka như thế nào?', index: 25 },
          ]
        },
        {
          id: 'c1_s12', title: '12. Caching', category: 'caching',
          tags: ['cache', 'redis', 'performance'],
          questions: [
            { id: 'c1_s12_q1', text: 'Cache giải quyết vấn đề gì và phải đánh đổi điều gì?', index: 1 },
            { id: 'c1_s12_q2', text: 'Cache-aside hoạt động như thế nào?', index: 2 },
            { id: 'c1_s12_q3', text: 'Read-through, write-through và write-behind khác nhau thế nào?', index: 3 },
            { id: 'c1_s12_q4', text: 'Vì sao vô hiệu hóa cache dễ gây sai dữ liệu?', index: 4 },
            { id: 'c1_s12_q5', text: 'Chọn TTL cho từng loại cache như thế nào?', index: 5 },
            { id: 'c1_s12_q6', text: 'Cache penetration, breakdown và avalanche khác nhau thế nào?', index: 6 },
            { id: 'c1_s12_q7', text: 'Làm thế nào để hạn chế cache stampede?', index: 7 },
            { id: 'c1_s12_q8', text: 'Local cache và distributed cache khác nhau thế nào?', index: 8 },
            { id: 'c1_s12_q9', text: 'Redis phù hợp với những bài toán nào trong backend?', index: 9 },
            { id: 'c1_s12_q10', text: 'Các cấu trúc dữ liệu Redis phổ biến dùng trong trường hợp nào?', index: 10 },
            { id: 'c1_s12_q11', text: 'RDB và AOF trong Redis khác nhau thế nào?', index: 11 },
            { id: 'c1_s12_q12', text: 'Redis chọn khóa để loại bỏ khi thiếu bộ nhớ như thế nào?', index: 12 },
            { id: 'c1_s12_q13', text: 'Khóa phân tán bằng Redis có những rủi ro gì?', index: 13 },
            { id: 'c1_s12_q14', text: 'Redlock hoạt động ra sao và phụ thuộc vào giả định nào?', index: 14 },
            { id: 'c1_s12_q15', text: 'Giữ cache và cơ sở dữ liệu nhất quán như thế nào?', index: 15 },
            { id: 'c1_s12_q16', text: 'Khi nào không nên dùng cache?', index: 16 },
            { id: 'c1_s12_q17', text: 'Hệ thống ghi nhiều có nên sử dụng cache không?', index: 17 },
            { id: 'c1_s12_q18', text: 'Đo và diễn giải cache hit ratio như thế nào?', index: 18 },
            { id: 'c1_s12_q19', text: 'CDN cache và application cache khác nhau thế nào?', index: 19 },
            { id: 'c1_s12_q20', text: 'Thiết kế cache cho API lưu lượng lớn như thế nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s13', title: '13. Security', category: 'security',
          tags: ['security', 'auth', 'encryption'],
          questions: [
            { id: 'c1_s13_q1', text: 'Xác thực và phân quyền khác nhau thế nào khi bảo vệ tài nguyên?', index: 1 },
            { id: 'c1_s13_q2', text: 'OAuth 2.0 giải quyết bài toán gì và luồng Authorization Code với PKCE hoạt động ra sao?', index: 2 },
            { id: 'c1_s13_q3', text: 'OpenID Connect bổ sung gì cho OAuth 2.0?', index: 3 },
            { id: 'c1_s13_q4', text: 'JWT có cấu trúc thế nào và cần kiểm tra những gì trước khi tin cậy?', index: 4 },
            { id: 'c1_s13_q5', text: 'Access token và refresh token khác nhau thế nào?', index: 5 },
            { id: 'c1_s13_q6', text: 'Thiết kế thời hạn token và phiên đăng nhập như thế nào?', index: 6 },
            { id: 'c1_s13_q7', text: 'Vì sao khó thu hồi JWT trước hạn và có những cách nào?', index: 7 },
            { id: 'c1_s13_q8', text: 'Phiên phía server và token tự chứa khác nhau thế nào?', index: 8 },
            { id: 'c1_s13_q9', text: 'CSRF xảy ra khi nào và phòng tránh ra sao?', index: 9 },
            { id: 'c1_s13_q10', text: 'XSS là gì và làm sao hiển thị nội dung người dùng an toàn?', index: 10 },
            { id: 'c1_s13_q11', text: 'SQL injection là gì và cách phòng ngừa trong Java ra sao?', index: 11 },
            { id: 'c1_s13_q12', text: 'SSRF là gì và giới hạn truy cập mạng từ backend thế nào?', index: 12 },
            { id: 'c1_s13_q13', text: 'CORS điều khiển điều gì trong trình duyệt?', index: 13 },
            { id: 'c1_s13_q14', text: 'Lưu mật khẩu người dùng như thế nào để giảm rủi ro khi dữ liệu bị lộ?', index: 14 },
            { id: 'c1_s13_q15', text: 'Salt trong băm mật khẩu có tác dụng gì?', index: 15 },
            { id: 'c1_s13_q16', text: 'Khi nào chọn Argon2id hoặc bcrypt để băm mật khẩu?', index: 16 },
            { id: 'c1_s13_q17', text: 'HTTPS và TLS bảo vệ dữ liệu ở phạm vi nào?', index: 17 },
            { id: 'c1_s13_q18', text: 'mTLS xác thực hai chiều như thế nào?', index: 18 },
            { id: 'c1_s13_q19', text: 'Quản lý vòng đời bí mật của ứng dụng như thế nào?', index: 19 },
            { id: 'c1_s13_q20', text: 'Nguyên tắc đặc quyền tối thiểu được áp dụng như thế nào?', index: 20 },
            { id: 'c1_s13_q21', text: 'Rate limiting giảm những rủi ro bảo mật nào và có giới hạn gì?', index: 21 },
            { id: 'c1_s13_q22', text: 'Lưu trữ và luân chuyển API key như thế nào?', index: 22 },
            { id: 'c1_s13_q23', text: 'Ngăn dữ liệu nhạy cảm xuất hiện trong log như thế nào?', index: 23 },
            { id: 'c1_s13_q24', text: 'Những HTTP security header nào cần cân nhắc cho ứng dụng web?', index: 24 },
            { id: 'c1_s13_q25', text: 'Threat modeling được thực hiện như thế nào khi thiết kế hệ thống?', index: 25 },
          ]
        },
        {
          id: 'c1_s14', title: '14. Testing', category: 'testing',
          tags: ['testing', 'unit-test', 'integration-test', 'tdd'],
          questions: [
            { id: 'c1_s14_q1', text: 'Unit test, integration test, component test và end-to-end test khác nhau thế nào?', index: 1 },
            { id: 'c1_s14_q2', text: 'Test pyramid hướng dẫn phân bổ kiểm thử như thế nào?', index: 2 },
            { id: 'c1_s14_q3', text: 'Mock, stub, spy và fake khác nhau thế nào?', index: 3 },
            { id: 'c1_s14_q4', text: 'Sử dụng Mockito để kiểm thử một lớp Java như thế nào?', index: 4 },
            { id: 'c1_s14_q5', text: 'Khi nào không nên mock một phụ thuộc?', index: 5 },
            { id: 'c1_s14_q6', text: 'Khi kiểm thử cơ sở dữ liệu nên dùng H2 hay Testcontainers?', index: 6 },
            { id: 'c1_s14_q7', text: 'Testcontainers giải quyết vấn đề gì trong integration test?', index: 7 },
            { id: 'c1_s14_q8', text: 'Contract testing kiểm tra điều gì giữa các dịch vụ?', index: 8 },
            { id: 'c1_s14_q9', text: 'Consumer-driven contract test hoạt động như thế nào?', index: 9 },
            { id: 'c1_s14_q10', text: 'Khi nào dùng @SpringBootTest, @WebMvcTest và @DataJpaTest?', index: 10 },
            { id: 'c1_s14_q11', text: 'Kiểm thử commit, rollback và isolation của giao dịch như thế nào?', index: 11 },
            { id: 'c1_s14_q12', text: 'Kiểm thử mã bất đồng bộ sao cho ổn định?', index: 12 },
            { id: 'c1_s14_q13', text: 'Kiểm thử Kafka producer và consumer như thế nào?', index: 13 },
            { id: 'c1_s14_q14', text: 'Code coverage phản ánh được điều gì về chất lượng kiểm thử?', index: 14 },
            { id: 'c1_s14_q15', text: 'Mutation testing đánh giá bộ kiểm thử như thế nào?', index: 15 },
            { id: 'c1_s14_q16', text: 'Flaky test là gì và khắc phục ra sao?', index: 16 },
            { id: 'c1_s14_q17', text: 'Đặt tên kiểm thử thế nào để dễ hiểu khi CI báo lỗi?', index: 17 },
            { id: 'c1_s14_q18', text: 'Given–When–Then giúp cấu trúc kiểm thử như thế nào?', index: 18 },
            { id: 'c1_s14_q19', text: 'Xác định và kiểm thử các trường hợp biên như thế nào?', index: 19 },
            { id: 'c1_s14_q20', text: 'Performance test và load test khác nhau thế nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s15', title: '15. Observability & Production', category: 'observability',
          tags: ['observability', 'logging', 'metrics', 'tracing'],
          questions: [
            { id: 'c1_s15_q1', text: 'Log, metric và trace bổ sung cho nhau như thế nào?', index: 1 },
            { id: 'c1_s15_q2', text: 'Structured logging là gì và nên chọn trường nào?', index: 2 },
            { id: 'c1_s15_q3', text: 'Khi nào nên ghi log ở mức DEBUG, INFO, WARN và ERROR?', index: 3 },
            { id: 'c1_s15_q4', text: 'Dùng correlation ID để điều tra sự cố production như thế nào?', index: 4 },
            { id: 'c1_s15_q5', text: 'Nên theo dõi những metric nào cho một dịch vụ backend?', index: 5 },
            { id: 'c1_s15_q6', text: 'RED gồm những chỉ số nào và áp dụng cho API thế nào?', index: 6 },
            { id: 'c1_s15_q7', text: 'Phương pháp USE giúp tìm nút thắt tài nguyên như thế nào?', index: 7 },
            { id: 'c1_s15_q8', text: 'p95 và p99 của độ trễ có ý nghĩa gì?', index: 8 },
            { id: 'c1_s15_q9', text: 'SLI, SLO và SLA liên hệ với nhau như thế nào?', index: 9 },
            { id: 'c1_s15_q10', text: 'Một cảnh báo production hữu ích cần đáp ứng tiêu chí nào?', index: 10 },
            { id: 'c1_s15_q11', text: 'Vì sao khó kết luận sự cố chỉ từ mức sử dụng CPU?', index: 11 },
            { id: 'c1_s15_q12', text: 'Distributed tracing giúp chẩn đoán những lỗi nào?', index: 12 },
            { id: 'c1_s15_q13', text: 'OpenTelemetry cung cấp những thành phần nào?', index: 13 },
            { id: 'c1_s15_q14', text: 'Health check, readiness, liveness và startup probe khác nhau thế nào?', index: 14 },
            { id: 'c1_s15_q15', text: 'Graceful shutdown cần phối hợp những bước nào trong production?', index: 15 },
            { id: 'c1_s15_q16', text: 'Điều tra rò rỉ bộ nhớ trong production mà vẫn bảo vệ dịch vụ thế nào?', index: 16 },
            { id: 'c1_s15_q17', text: 'Chẩn đoán thread pool bị cạn worker như thế nào?', index: 17 },
            { id: 'c1_s15_q18', text: 'Xử lý tình trạng cạn connection pool của cơ sở dữ liệu như thế nào?', index: 18 },
            { id: 'c1_s15_q19', text: 'Lập kế hoạch rollback khi một bản triển khai gây lỗi như thế nào?', index: 19 },
            { id: 'c1_s15_q20', text: 'Một báo cáo postmortem sau sự cố cần có những gì?', index: 20 },
          ]
        },
        {
          id: 'c1_s16', title: '16. System Design', category: 'system_design',
          tags: ['system-design', 'architecture', 'scalability'],
          questions: [
            { id: 'c1_s16_q1', text: 'Thiết kế dịch vụ rút gọn URL có lượng truy cập lớn như thế nào?', index: 1 },
            { id: 'c1_s16_q2', text: 'Thiết kế bộ giới hạn tốc độ dùng chung cho nhiều instance như thế nào?', index: 2 },
            { id: 'c1_s16_q3', text: 'Thiết kế hệ thống gửi thông báo qua nhiều kênh như thế nào?', index: 3 },
            { id: 'c1_s16_q4', text: 'Thiết kế hệ thống quản lý đơn hàng và vòng đời đơn như thế nào?', index: 4 },
            { id: 'c1_s16_q5', text: 'Thiết kế hệ thống xử lý thanh toán có khả năng phục hồi sau timeout như thế nào?', index: 5 },
            { id: 'c1_s16_q6', text: 'Thiết kế quản lý tồn kho để tránh bán vượt số lượng như thế nào?', index: 6 },
            { id: 'c1_s16_q7', text: 'Thiết kế hệ thống đặt chỗ để ngăn hai khách đặt cùng tài nguyên ra sao?', index: 7 },
            { id: 'c1_s16_q8', text: 'Thiết kế hệ thống nhắn tin thời gian thực hỗ trợ người dùng ngoại tuyến như thế nào?', index: 8 },
            { id: 'c1_s16_q9', text: 'Thiết kế news feed cho tài khoản có lượng người theo dõi rất khác nhau thế nào?', index: 9 },
            { id: 'c1_s16_q10', text: 'Thiết kế dịch vụ tải tệp lớn lên an toàn như thế nào?', index: 10 },
            { id: 'c1_s16_q11', text: 'Thiết kế gợi ý tìm kiếm theo tiền tố với độ trễ thấp như thế nào?', index: 11 },
            { id: 'c1_s16_q12', text: 'Thiết kế hệ thống nhật ký kiểm toán có thể truy vết thay đổi như thế nào?', index: 12 },
            { id: 'c1_s16_q13', text: 'Thiết kế bộ lập lịch phân tán chịu được worker gặp sự cố ra sao?', index: 13 },
            { id: 'c1_s16_q14', text: 'Thiết kế hệ thống feature flag hỗ trợ mở dần và tắt khẩn cấp như thế nào?', index: 14 },
            { id: 'c1_s16_q15', text: 'Thiết kế API gateway chịu tải và cô lập lỗi như thế nào?', index: 15 },
            { id: 'c1_s16_q16', text: 'Thiết kế dịch vụ xác thực hỗ trợ đăng nhập và thu hồi phiên như thế nào?', index: 16 },
            { id: 'c1_s16_q17', text: 'Thiết kế ví điện tử và sổ cái để số dư có thể đối soát như thế nào?', index: 17 },
            { id: 'c1_s16_q18', text: 'Thiết kế hệ thống mã giảm giá có hạn mức và thời hạn như thế nào?', index: 18 },
            { id: 'c1_s16_q19', text: 'Thiết kế quy trình đặt hàng hướng sự kiện chống mất và lặp thông điệp ra sao?', index: 19 },
            { id: 'c1_s16_q20', text: 'Thiết kế backend SaaS nhiều tenant để cô lập dữ liệu và tài nguyên như thế nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s17', title: '17. Coding / Algorithm', category: 'coding',
          tags: ['algorithm', 'coding', 'data-structures', 'leetcode'],
          questions: [
            { id: 'c1_s17_q1', text: 'Cài đặt LRU cache có get và put với chi phí kỳ vọng O(1) như thế nào?', index: 1 },
            { id: 'c1_s17_q2', text: 'Cài đặt rate limiter theo fixed window, sliding window và token bucket như thế nào?', index: 2 },
            { id: 'c1_s17_q3', text: 'Hợp nhất các khoảng đóng giao nhau như thế nào?', index: 3 },
            { id: 'c1_s17_q4', text: 'Tìm K số nguyên xuất hiện nhiều nhất trong một mảng như thế nào?', index: 4 },
            { id: 'c1_s17_q5', text: 'Phát hiện chu trình và tìm nút bắt đầu vòng trong danh sách liên kết đơn như thế nào?', index: 5 },
            { id: 'c1_s17_q6', text: 'Tuần tự hóa và khôi phục cây nhị phân số nguyên như thế nào?', index: 6 },
            { id: 'c1_s17_q7', text: 'Tính trung vị sau mỗi lần nhận thêm một số nguyên như thế nào?', index: 7 },
            { id: 'c1_s17_q8', text: 'Cài đặt blocking queue FIFO có giới hạn và an toàn đa luồng như thế nào?', index: 8 },
            { id: 'c1_s17_q9', text: 'Triển khai producer–consumer có giới hạn hàng đợi và kết thúc an toàn như thế nào?', index: 9 },
            { id: 'c1_s17_q10', text: 'Cài đặt retry với exponential backoff và jitter như thế nào?', index: 10 },
            { id: 'c1_s17_q11', text: 'Đọc tệp log lớn và tìm K địa chỉ IP xuất hiện nhiều nhất như thế nào?', index: 11 },
            { id: 'c1_s17_q12', text: 'Loại sự kiện trùng trong cửa sổ TTL bằng Java như thế nào?', index: 12 },
            { id: 'c1_s17_q13', text: 'Cài đặt consistent hashing với nút ảo như thế nào?', index: 13 },
            { id: 'c1_s17_q14', text: 'Cài đặt bộ nhớ đệm trong JVM có TTL và giới hạn số mục như thế nào?', index: 14 },
            { id: 'c1_s17_q15', text: 'Thiết kế hàng đợi ưu tiên có giới hạn dung lượng như thế nào?', index: 15 },
            { id: 'c1_s17_q16', text: 'Kiểm tra một chuỗi dấu ngoặc có cân bằng và lồng đúng thứ tự như thế nào?', index: 16 },
            { id: 'c1_s17_q17', text: 'Tìm độ dài chuỗi con liên tiếp dài nhất không lặp ký tự như thế nào?', index: 17 },
            { id: 'c1_s17_q18', text: 'Giải Two Sum và Three Sum với giá trị đích cho trước như thế nào?', index: 18 },
            { id: 'c1_s17_q19', text: 'Cài đặt tìm kiếm nhị phân cho vị trí đầu, cuối, lower bound và upper bound như thế nào?', index: 19 },
            { id: 'c1_s17_q20', text: 'Lập lịch chạy một tác vụ tại thời điểm xác định trong Java như thế nào?', index: 20 },
          ]
        },
        {
          id: 'c1_s18', title: '18. Design Patterns & Clean Code', category: 'patterns',
          tags: ['design-patterns', 'solid', 'clean-code', 'ddd'],
          questions: [
            { id: 'c1_s18_q1', text: 'Năm nguyên tắc SOLID hướng dẫn thiết kế mã như thế nào?', index: 1 },
            { id: 'c1_s18_q2', text: 'Dependency Inversion khác Dependency Injection thế nào?', index: 2 },
            { id: 'c1_s18_q3', text: 'Khi nào nên dùng Strategy pattern?', index: 3 },
            { id: 'c1_s18_q4', text: 'Simple Factory, Factory Method và Abstract Factory khác nhau thế nào?', index: 4 },
            { id: 'c1_s18_q5', text: 'Builder pattern phù hợp với đối tượng có đặc điểm gì?', index: 5 },
            { id: 'c1_s18_q6', text: 'Singleton có những vấn đề gì trong ứng dụng Java?', index: 6 },
            { id: 'c1_s18_q7', text: 'Adapter pattern giải quyết vấn đề không tương thích giao diện như thế nào?', index: 7 },
            { id: 'c1_s18_q8', text: 'Decorator khác kế thừa ở cách mở rộng hành vi như thế nào?', index: 8 },
            { id: 'c1_s18_q9', text: 'Observer liên hệ thế nào với kiến trúc hướng sự kiện?', index: 9 },
            { id: 'c1_s18_q10', text: 'Khi nào dùng Template Method và khi nào nên cân nhắc Strategy?', index: 10 },
            { id: 'c1_s18_q11', text: 'Repository pattern đặt ranh giới giữa nghiệp vụ và lưu trữ thế nào?', index: 11 },
            { id: 'c1_s18_q12', text: 'CQRS là gì và khi nào nên tách mô hình đọc và ghi?', index: 12 },
            { id: 'c1_s18_q13', text: 'Hexagonal Architecture tổ chức port và adapter như thế nào?', index: 13 },
            { id: 'c1_s18_q14', text: 'Clean Architecture quy định hướng phụ thuộc như thế nào?', index: 14 },
            { id: 'c1_s18_q15', text: 'Domain-driven design giúp giải quyết độ phức tạp nghiệp vụ như thế nào?', index: 15 },
            { id: 'c1_s18_q16', text: 'Entity, Value Object và Aggregate trong DDD khác nhau thế nào?', index: 16 },
            { id: 'c1_s18_q17', text: 'Bounded Context là gì và xác định ranh giới bằng cách nào?', index: 17 },
            { id: 'c1_s18_q18', text: 'Anti-corruption layer bảo vệ mô hình nghiệp vụ như thế nào?', index: 18 },
            { id: 'c1_s18_q19', text: 'Anemic domain model là gì và khi nào nó gây vấn đề?', index: 19 },
            { id: 'c1_s18_q20', text: 'Refactor mã legacy như thế nào để giảm rủi ro hồi quy?', index: 20 },
          ]
        },
        {
          id: 'c1_s19', title: '19. Behavioral / Seniority', category: 'behavioral',
          tags: ['behavioral', 'leadership', 'soft-skills'],
          questions: [
            { id: 'c1_s19_q1', text: 'Bạn từng tham gia xử lý một sự cố production như thế nào?', index: 1 },
            { id: 'c1_s19_q2', text: 'Bạn tiếp cận một lỗi khó tái hiện như thế nào?', index: 2 },
            { id: 'c1_s19_q3', text: 'Bạn từng xác định và cải thiện một nút thắt hiệu năng như thế nào?', index: 3 },
            { id: 'c1_s19_q4', text: 'Bạn đã refactor một phần mã lớn mà vẫn duy trì khả năng phát hành ra sao?', index: 4 },
            { id: 'c1_s19_q5', text: 'Khi nào bạn chọn giải pháp đơn giản hơn một thiết kế đầy đủ và vì sao?', index: 5 },
            { id: 'c1_s19_q6', text: 'Bạn xử lý bất đồng kỹ thuật với đồng nghiệp như thế nào?', index: 6 },
            { id: 'c1_s19_q7', text: 'Khi review code, bạn ưu tiên kiểm tra những gì?', index: 7 },
            { id: 'c1_s19_q8', text: 'Bạn hướng dẫn một kỹ sư ít kinh nghiệm phát triển tính tự chủ như thế nào?', index: 8 },
            { id: 'c1_s19_q9', text: 'Bạn làm gì khi yêu cầu nghiệp vụ chưa rõ?', index: 9 },
            { id: 'c1_s19_q10', text: 'Bạn cân bằng nợ kỹ thuật và thời hạn giao hàng ra sao?', index: 10 },
            { id: 'c1_s19_q11', text: 'Bạn đã thiết kế một hệ thống hoặc thành phần từ đầu như thế nào?', index: 11 },
            { id: 'c1_s19_q12', text: 'Bạn từng tham gia chuyển đổi một hệ thống lớn như thế nào?', index: 12 },
            { id: 'c1_s19_q13', text: 'Bạn từng xử lý một thay đổi phá vỡ hợp đồng giữa các dịch vụ ra sao?', index: 13 },
            { id: 'c1_s19_q14', text: 'Bạn đã giảm độ trễ, chi phí hoặc tỷ lệ lỗi mà vẫn bảo đảm chất lượng ra sao?', index: 14 },
            { id: 'c1_s19_q15', text: 'Bạn học và đánh giá một công nghệ mới trước khi áp dụng như thế nào?', index: 15 },
            { id: 'c1_s19_q16', text: 'Điều gì làm một pull request dễ đánh giá và an toàn để hợp nhất?', index: 16 },
            { id: 'c1_s19_q17', text: 'Bạn giải quyết xung đột trong nhóm ảnh hưởng đến phối hợp công việc ra sao?', index: 17 },
            { id: 'c1_s19_q18', text: 'Khi hệ thống production gặp sự cố, bạn ưu tiên việc gì trước?', index: 18 },
            { id: 'c1_s19_q19', text: 'Bạn giải thích đánh đổi kỹ thuật cho người không chuyên như thế nào?', index: 19 },
            { id: 'c1_s19_q20', text: 'Những bằng chứng nào cho thấy bạn đáp ứng vai trò kỹ sư senior?', index: 20 },
          ]
        },
        {
          id: 'c1_s20', title: '20. Câu hỏi đào sâu', category: 'deep_dive',
          tags: ['deep-dive', 'follow-up', 'trade-off'],
          questions: [
            { id: 'c1_s20_q1', text: 'Bạn dựa vào tiêu chí nào để chọn giải pháp vừa trình bày?', index: 1 },
            { id: 'c1_s20_q2', text: 'Giải pháp vừa đề xuất phải đánh đổi những gì?', index: 2 },
            { id: 'c1_s20_q3', text: 'Nếu lưu lượng tăng gấp 10 lần, bạn sẽ đánh giá và mở rộng hệ thống ra sao?', index: 3 },
            { id: 'c1_s20_q4', text: 'Khi database chậm, bạn ngăn độ trễ lan truyền sang toàn dịch vụ như thế nào?', index: 4 },
            { id: 'c1_s20_q5', text: 'Nếu một thông điệp được giao nhiều lần, bạn giữ kết quả nghiệp vụ đúng như thế nào?', index: 5 },
            { id: 'c1_s20_q6', text: 'Khi dịch vụ phụ thuộc timeout, bạn quyết định thử lại hay trả kết quả nào?', index: 6 },
            { id: 'c1_s20_q7', text: 'Nếu bản triển khai mới gây lỗi, bạn rollback ra sao khi đã có dữ liệu mới?', index: 7 },
            { id: 'c1_s20_q8', text: 'Khi schema thay đổi, bạn giữ tương thích ngược trong giai đoạn chuyển đổi như thế nào?', index: 8 },
            { id: 'c1_s20_q9', text: 'Bạn phát hiện, tái hiện và khắc phục race condition trong hệ thống nhiều instance ra sao?', index: 9 },
            { id: 'c1_s20_q10', text: 'Nếu cần tối ưu thêm, bạn sẽ bắt đầu từ đâu và biết khi nào nên dừng?', index: 10 },
          ]
        },
        // New: Docker & CI/CD
        {
          id: 'c1_s21', title: '21. Docker & CI/CD', category: 'docker_cicd',
          tags: ['docker', 'ci-cd', 'devops', 'containers'],
          questions: [
            { id: 'c1_s21_q1', text: 'Docker image và container khác nhau thế nào?', index: 1 },
            { id: 'c1_s21_q2', text: 'Viết Dockerfile cho dịch vụ Java cần chú ý những gì?', index: 2 },
            { id: 'c1_s21_q3', text: 'Multi-stage build trong Docker giúp ích gì cho ứng dụng Java?', index: 3 },
            { id: 'c1_s21_q4', text: 'Docker tái sử dụng cache của các bước build như thế nào?', index: 4 },
            { id: 'c1_s21_q5', text: 'Docker Compose phù hợp với trường hợp nào?', index: 5 },
            { id: 'c1_s21_q6', text: 'Ánh xạ cổng và kết nối mạng giữa các container Docker hoạt động thế nào?', index: 6 },
            { id: 'c1_s21_q7', text: 'Docker volume và bind mount dùng để làm gì?', index: 7 },
            { id: 'c1_s21_q8', text: 'Pipeline CI/CD cho Java backend nên gồm những giai đoạn nào?', index: 8 },
            { id: 'c1_s21_q9', text: 'Sắp xếp build, test, lint, quét bảo mật và deploy trong pipeline như thế nào?', index: 9 },
            { id: 'c1_s21_q10', text: 'GitOps quản lý trạng thái triển khai như thế nào?', index: 10 },
            { id: 'c1_s21_q11', text: 'Infrastructure as Code mang lại lợi ích gì và cần kiểm soát rủi ro nào?', index: 11 },
            { id: 'c1_s21_q12', text: 'Định phiên bản và truy xuất nguồn gốc artifact khi phát hành như thế nào?', index: 12 },
            { id: 'c1_s21_q13', text: 'Đưa migration cơ sở dữ liệu vào CI/CD mà vẫn hỗ trợ rolling deploy thế nào?', index: 13 },
            { id: 'c1_s21_q14', text: 'CI/CD giảm nguy cơ đưa lỗi ra production bằng cách nào?', index: 14 },
            { id: 'c1_s21_q15', text: 'Rollback một bản triển khai sai từ pipeline như thế nào?', index: 15 },
          ]
        },
        // New: NoSQL
        {
          id: 'c1_s22', title: '22. NoSQL', category: 'nosql',
          tags: ['nosql', 'mongodb', 'elasticsearch', 'dynamodb', 'cassandra'],
          questions: [
            { id: 'c1_s22_q1', text: 'Cơ sở dữ liệu quan hệ và các hệ NoSQL khác nhau trên những phương diện nào?', index: 1 },
            { id: 'c1_s22_q2', text: 'Khi nào mô hình tài liệu của MongoDB phù hợp với ứng dụng?', index: 2 },
            { id: 'c1_s22_q3', text: 'Khi nào nên chọn truy cập theo khóa với Redis hoặc DynamoDB?', index: 3 },
            { id: 'c1_s22_q4', text: 'Khi nào nên dùng Cassandra và thiết kế partition key ra sao?', index: 4 },
            { id: 'c1_s22_q5', text: 'Elasticsearch phù hợp với những bài toán nào và có giới hạn gì?', index: 5 },
            { id: 'c1_s22_q6', text: 'Định lý CAP phát biểu điều gì khi xảy ra phân vùng mạng?', index: 6 },
            { id: 'c1_s22_q7', text: 'BASE gồm những thuộc tính nào và liên hệ với eventual consistency ra sao?', index: 7 },
            { id: 'c1_s22_q8', text: 'Khi nào nên chọn một hệ NoSQL thay cho cơ sở dữ liệu quan hệ?', index: 8 },
            { id: 'c1_s22_q9', text: 'Thiết kế schema cho NoSQL khác mô hình quan hệ ở điểm nào?', index: 9 },
            { id: 'c1_s22_q10', text: 'MongoDB và Elasticsearch dùng chỉ mục gì, khác nhau thế nào với B-tree và LSM-tree?', index: 10 },
          ]
        },
      ]
    },

    // ═══════════════════════════════════════════════════════════
    // THẺ 2 — Production Scenarios
    // ═══════════════════════════════════════════════════════════
    {
      id: 'card_2',
      title: 'Thẻ 2 — Production Scenarios',
      type: 'questions',
      sections: [
        {
          id: 'c2_s1', title: '1. Service chậm / latency tăng cao', category: 'prod_latency',
          tags: ['production', 'latency', 'performance', 'debugging'],
          questions: [
            { id: 'c2_s1_q1', text: 'Độ trễ API tăng từ 100 ms lên 2–5 giây. Bạn điều tra thế nào?', index: 1 },
            { id: 'c2_s1_q2', text: 'Vì sao p50 ổn định nhưng p99 của độ trễ tăng mạnh?', index: 2 },
            { id: 'c2_s1_q3', text: 'Một endpoint chỉ chậm trên production. Bạn tái hiện và khoanh vùng nguyên nhân thế nào?', index: 3 },
            { id: 'c2_s1_q4', text: 'Độ trễ toàn hệ thống tăng gấp ba sau khi triển khai. Bạn làm gì trước tiên?', index: 4 },
            { id: 'c2_s1_q5', text: 'API lúc nhanh lúc chậm. Bạn phân biệt các nguyên nhân thế nào?', index: 5 },
            { id: 'c2_s1_q6', text: 'Truy vấn SQL chạy nhanh nhưng API vẫn chậm. Bạn kiểm tra gì tiếp?', index: 6 },
            { id: 'c2_s1_q7', text: 'Dịch vụ phụ thuộc phản hồi chậm. Bạn bảo vệ dịch vụ gọi nó thế nào?', index: 7 },
            { id: 'c2_s1_q8', text: 'Nên đặt timeout ở client, gateway, dịch vụ và cơ sở dữ liệu thế nào?', index: 8 },
            { id: 'c2_s1_q9', text: 'Vì sao thử lại yêu cầu có thể khiến hệ thống chậm hơn?', index: 9 },
            { id: 'c2_s1_q10', text: 'Làm sao phân biệt độ trễ do ứng dụng, DB, mạng, cache hay dịch vụ phụ thuộc?', index: 10 },
          ]
        },
        {
          id: 'c2_s2', title: '2. Service bị lỗi 5xx tăng đột biến', category: 'prod_5xx',
          tags: ['production', 'error', '5xx', 'incident'],
          questions: [
            { id: 'c2_s2_q1', text: 'Tỷ lệ lỗi 5xx tăng từ 0,1% lên 20%. Bạn xử lý sự cố thế nào?', index: 1 },
            { id: 'c2_s2_q2', text: 'Sau khi triển khai, chỉ một số người dùng gặp lỗi HTTP 500. Bạn điều tra thế nào?', index: 2 },
            { id: 'c2_s2_q3', text: 'API trả HTTP 500 nhưng log thiếu stack trace. Bạn tìm nguyên nhân thế nào?', index: 3 },
            { id: 'c2_s2_q4', text: 'Một ngoại lệ xuất hiện liên tục nhưng chưa thấy tác động đến người dùng. Có cần xử lý không?', index: 4 },
            { id: 'c2_s2_q5', text: 'Làm sao phân biệt lỗi do bản phát hành mới với lỗi từ dịch vụ bên ngoài?', index: 5 },
            { id: 'c2_s2_q6', text: 'Khi nào nên quay lui phiên bản và khi nào nên phát hành bản vá khẩn cấp?', index: 6 },
            { id: 'c2_s2_q7', text: 'Quay lui phiên bản nhưng lỗi vẫn tiếp diễn. Bạn kiểm tra gì tiếp?', index: 7 },
            { id: 'c2_s2_q8', text: 'Bạn thiết kế cơ chế xử lý lỗi API thế nào để dễ điều tra trên production?', index: 8 },
            { id: 'c2_s2_q9', text: 'API nên trả chi tiết lỗi nào cho client?', index: 9 },
            { id: 'c2_s2_q10', text: 'Nên cảnh báo theo số lỗi, tỷ lệ lỗi hay tác động nghiệp vụ?', index: 10 },
          ]
        },
        {
          id: 'c2_s3', title: '3. Database chậm / quá tải', category: 'prod_db',
          tags: ['production', 'database', 'slow-query', 'connection-pool'],
          questions: [
            { id: 'c2_s3_q1', text: 'Bạn điều tra một truy vấn chậm trên production thế nào?', index: 1 },
            { id: 'c2_s3_q2', text: 'Vì sao cùng truy vấn chạy nhanh ở staging nhưng chậm trên production?', index: 2 },
            { id: 'c2_s3_q3', text: 'CPU của DB đạt 100% và dịch vụ bắt đầu timeout. Bạn làm gì trước?', index: 3 },
            { id: 'c2_s3_q4', text: 'Vì sao ứng dụng cạn kết nối trong connection pool?', index: 4 },
            { id: 'c2_s3_q5', text: 'Số truy vấn tăng mạnh sau khi phát hành. Bạn tìm nguyên nhân thế nào?', index: 5 },
            { id: 'c2_s3_q6', text: 'Bạn phát hiện và khắc phục lỗi N+1 trong ORM thế nào?', index: 6 },
            { id: 'c2_s3_q7', text: 'Đã thêm chỉ mục nhưng truy vấn vẫn chậm. Bạn kiểm tra gì?', index: 7 },
            { id: 'c2_s3_q8', text: 'Migration gây nghẽn vì khóa bảng. Bạn xử lý thế nào?', index: 8 },
            { id: 'c2_s3_q9', text: 'Bạn triển khai thay đổi schema thế nào để duy trì dịch vụ?', index: 9 },
            { id: 'c2_s3_q10', text: 'Replica đọc bị trễ khiến người dùng thấy dữ liệu cũ. Bạn xử lý thế nào?', index: 10 },
            { id: 'c2_s3_q11', text: 'Bạn tìm giao dịch giữ khóa quá lâu bằng cách nào?', index: 11 },
            { id: 'c2_s3_q12', text: 'Deadlock trong DB xảy ra thường xuyên. Bạn tìm và sửa nguyên nhân thế nào?', index: 12 },
            { id: 'c2_s3_q13', text: 'Bảng tăng nhanh và truy vấn ngày càng chậm. Bạn đề xuất gì?', index: 13 },
            { id: 'c2_s3_q14', text: 'Khi nào nên phân vùng, lưu trữ dữ liệu cũ hoặc phi chuẩn hóa?', index: 14 },
            { id: 'c2_s3_q15', text: 'Làm sao hạn chế quét toàn bảng ở API có lưu lượng cao?', index: 15 },
          ]
        },
        {
          id: 'c2_s4', title: '4. Memory leak / OOM', category: 'prod_memory',
          tags: ['production', 'memory', 'oom', 'gc', 'leak'],
          questions: Array.from({length: 12}, (_, i) => ({
            id: `c2_s4_q${i+1}`, index: i+1,
            text: [
              'Dịch vụ Java gặp OutOfMemoryError. Bạn xử lý thế nào?',
              'Mức sử dụng heap sau GC tăng dần. Bạn nghi ngờ gì?',
              'Bộ nhớ tăng sau khi phát hành phiên bản mới. Bạn điều tra thế nào?',
              'Bạn dùng heap dump để tìm rò rỉ bộ nhớ Java thế nào?',
              'Vì sao cache cục bộ có thể làm cạn heap?',
              'ThreadLocal có thể gây rò rỉ bộ nhớ trong thread pool như thế nào?',
              'Khi nào List hoặc Map khai báo static gây rò rỉ bộ nhớ?',
              'Vì sao dịch vụ có thể hết bộ nhớ dù lưu lượng không tăng?',
              'GC chạy liên tục nhưng thu hồi ít bộ nhớ. Bạn xử lý thế nào?',
              'Bạn chọn TTL, giới hạn kích thước và chính sách loại bỏ cache thế nào?',
              'Có nên tự động khởi động lại dịch vụ Java sau lỗi hết bộ nhớ?',
              'Cần theo dõi những gì để phát hiện sớm rò rỉ bộ nhớ Java?',
            ][i]
          }))
        },
        {
          id: 'c2_s5', title: '5. CPU cao bất thường', category: 'prod_cpu',
          tags: ['production', 'cpu', 'performance', 'debugging'],
          questions: Array.from({length: 10}, (_, i) => ({
            id: `c2_s5_q${i+1}`, index: i+1,
            text: [
              'CPU của dịch vụ Java đạt 100%. Bạn điều tra thế nào?',
              'Bạn tìm luồng Java dùng nhiều CPU nhất bằng cách nào?',
              'Dấu hiệu nào gợi ý vòng lặp vô hạn trong dịch vụ Java?',
              'Vì sao biểu thức chính quy có thể làm CPU tăng đột biến?',
              'Đọc và ghi JSON có thể làm CPU tăng cao như thế nào?',
              'Vì sao GC làm tăng CPU và làm sao xác nhận?',
              'Lưu lượng ổn định nhưng CPU tăng. Bạn kiểm tra gì?',
              'Tác vụ xử lý theo lô làm chậm API trực tuyến. Bạn xử lý thế nào?',
              'CPU cao có phải lúc nào cũng nên tăng số instance?',
              'Làm sao phân biệt CPU cao do nghiệp vụ, GC, ghi log hay mã hóa?',
            ][i]
          }))
        },
        {
          id: 'c2_s6', title: '6. Thread pool / concurrency issue', category: 'prod_thread',
          tags: ['production', 'thread', 'concurrency', 'deadlock'],
          questions: Array.from({length: 12}, (_, i) => ({
            id: `c2_s6_q${i+1}`, index: i+1,
            text: [
              'Dấu hiệu nào cho thấy thread pool đã bão hòa?',
              'Yêu cầu bị treo nhưng CPU thấp. Bạn nghi ngờ gì?',
              'Bạn phát hiện và xử lý deadlock trong Java thế nào?',
              'Thread dump có nhiều luồng WAITING. Bạn đánh giá thế nào?',
              'Vì sao hàng đợi của thread pool tăng liên tục?',
              'Ngoại lệ trong tác vụ bất đồng bộ không được ghi nhận. Bạn xử lý thế nào?',
              'Dùng CompletableFuture sai cách có thể gây sự cố gì?',
              'Đối tượng dùng chung không an toàn khi truy cập đồng thời làm sai dữ liệu. Bạn điều tra thế nào?',
              'Race condition chỉ xảy ra vài lần mỗi ngày. Bạn tái hiện và khắc phục thế nào?',
              'Vì sao phạm vi synchronized quá rộng làm giảm thông lượng?',
              'Khi nào nên tách thread pool theo loại công việc?',
              'Bạn xác định kích thước thread pool thế nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s7', title: '7. Kafka / MQ incident', category: 'prod_kafka',
          tags: ['production', 'kafka', 'messaging', 'consumer-lag'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s7_q${i+1}`, index: i+1,
            text: [
              'Consumer lag của Kafka tăng liên tục. Bạn điều tra thế nào?',
              'Topic có dữ liệu nhưng consumer không nhận bản ghi mới. Bạn kiểm tra gì?',
              'Consumer nhận lại cùng một thông điệp. Làm sao tránh lặp tác dụng nghiệp vụ?',
              'Một thông điệp được xử lý hai lần, tạo ra hai đơn hàng. Bạn xử lý thế nào?',
              'Kafka consumer liên tục gặp lỗi khi đọc một bản ghi sai định dạng. Bạn khôi phục thế nào?',
              'Poison message là gì và nên xử lý thế nào?',
              'Khi nào nên đưa thông điệp vào hàng đợi lỗi (DLQ)?',
              'Nên thử lại thông điệp ngay hay trì hoãn?',
              'Vì sao nhóm Kafka consumer rebalance liên tục?',
              'Một partition có lag cao hơn hẳn các partition khác. Vì sao?',
              'Sự kiện được xử lý sai thứ tự. Bạn kiểm tra ở đâu?',
              'Producer báo gửi thành công nhưng consumer không thấy bản ghi. Bạn điều tra thế nào?',
              'Làm sao thay đổi schema sự kiện mà consumer cũ vẫn đọc được?',
              'Bạn thiết kế Kafka consumer có tính idempotent khi ghi DB thế nào?',
              'Kafka broker không khả dụng. Dịch vụ producer nên làm gì?',
            ][i]
          }))
        },
        {
          id: 'c2_s8', title: '8. Cache / Redis incident', category: 'prod_cache',
          tags: ['production', 'cache', 'redis', 'consistency'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s8_q${i+1}`, index: i+1,
            text: [
              'Redis ngừng hoạt động. Dịch vụ có thể tiếp tục phục vụ không?',
              'Tỷ lệ cache miss tăng đột biến. Bạn kiểm tra nguyên nhân nào?',
              'Tỷ lệ cache hit giảm ngay sau khi triển khai. Bạn điều tra thế nào?',
              'Cache stampede xảy ra khi nào và xử lý ra sao?',
              'Cache avalanche là gì và khác cache stampede thế nào?',
              'Cache penetration là gì và làm sao giảm tải lên DB?',
              'Cache cũ hơn DB. Bạn khôi phục và ngăn tái diễn thế nào?',
              'Sau khi cập nhật, người dùng vẫn thấy dữ liệu cũ. Cần kiểm tra những lớp cache nào?',
              'Redis đầy bộ nhớ và bắt đầu loại khóa. Bạn làm gì?',
              'Khóa Redis không có TTL gây rủi ro gì?',
              'Khi nào hai worker vẫn có thể cùng ghi dữ liệu dù đã dùng khóa phân tán Redis?',
              'Cache cục bộ trên nhiều instance gây sai lệch dữ liệu thế nào?',
              'Khi nào nên bỏ qua cache để đọc trực tiếp từ nguồn?',
              'Redis phản hồi chậm. Bạn thiết kế phương án dự phòng thế nào?',
              'Khi nào nên thử lại lệnh Redis sau lỗi kết nối?',
            ][i]
          }))
        },
        {
          id: 'c2_s9', title: '9. Distributed systems incident', category: 'prod_distributed',
          tags: ['production', 'distributed', 'circuit-breaker', 'saga'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s9_q${i+1}`, index: i+1,
            text: [
              'Dịch vụ phụ thuộc liên tục timeout. Bạn ngăn sự cố lan rộng thế nào?',
              'Circuit breaker liên tục mở. Bạn điều tra thế nào?',
              'Retry storm là gì và làm sao chặn nó?',
              'Yêu cầu đi qua năm dịch vụ và báo lỗi ở dịch vụ thứ tư. Bạn truy vết thế nào?',
              'Mất correlation ID giữa các dịch vụ gây hậu quả gì và khắc phục ra sao?',
              'Dịch vụ A ghi DB thành công nhưng phát sự kiện thất bại. Bạn xử lý thế nào?',
              'Transactional outbox giải quyết vấn đề gì và còn giới hạn nào?',
              'Một bước trong saga thất bại. Bạn phục hồi quy trình thế nào?',
              'Nếu thao tác bù trừ của saga cũng thất bại thì sao?',
              'Dữ liệu chưa cập nhật do nhất quán cuối cùng. Bạn xử lý và thông báo thế nào?',
              'Làm sao ngăn bản phát hành của một dịch vụ phá vỡ hợp đồng với dịch vụ khác?',
              'Vì sao API giữa các microservice cần tương thích ngược?',
              'Service discovery trả về địa chỉ của instance không còn hoạt động. Bạn xử lý thế nào?',
              'Vì sao bộ cân bằng tải vẫn gửi yêu cầu đến instance không khỏe?',
              'Phụ thuộc vòng giữa các dịch vụ gây hậu quả gì và gỡ thế nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s10', title: '10. Deployment / release incident', category: 'prod_deploy',
          tags: ['production', 'deployment', 'rollback', 'release'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s10_q${i+1}`, index: i+1,
            text: [
              'Tỷ lệ lỗi tăng sau khi triển khai. Bạn xử lý theo trình tự nào?',
              'Canary nhận 5% lưu lượng và bắt đầu báo lỗi. Bạn quyết định thế nào?',
              'Triển khai blue-green có thể thất bại ở những điểm nào?',
              'Cần quay lui ứng dụng nhưng schema đã thay đổi. Bạn xử lý thế nào?',
              'Cờ tính năng giúp giảm rủi ro phát hành như thế nào?',
              'Triển khai thành công nhưng ứng dụng vẫn dùng cấu hình cũ. Vì sao?',
              'Làm sao ngăn một cấu hình sai khiến toàn bộ dịch vụ không khởi động được?',
              'Thông tin xác thực hết hạn ngay sau khi triển khai. Bạn khôi phục thế nào?',
              'Nâng phiên bản thư viện gây lỗi lúc chạy. Bạn tìm nguyên nhân thế nào?',
              'Bạn thiết kế triển khai thế nào để duy trì dịch vụ liên tục?',
              'Probe cấu hình sai khiến container khởi động lại liên tục. Bạn xử lý thế nào?',
              'Graceful shutdown không hoạt động khiến yêu cầu bị mất. Bạn sửa thế nào?',
              'Khi nào nên tạm dừng triển khai và khi nào có thể mở lại?',
              'Làm sao quay lui khi phiên bản mới đã phát sự kiện?',
              'Smoke test sau triển khai nên kiểm tra những gì?',
            ][i]
          }))
        },
        {
          id: 'c2_s11', title: '11. Data inconsistency', category: 'prod_data',
          tags: ['production', 'data', 'consistency', 'race-condition'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s11_q${i+1}`, index: i+1,
            text: [
              'Người dùng báo sai số dư, đơn hàng hoặc trạng thái. Bạn bắt đầu điều tra từ đâu?',
              'DB lưu đúng nhưng API trả sai dữ liệu. Bạn kiểm tra gì?',
              'DB đúng nhưng cache chứa giá trị sai. Bạn sửa thế nào cho an toàn?',
              'Một tác vụ theo lô cập nhật nhầm dữ liệu production. Bạn làm gì?',
              'Vì sao bảng vẫn có bản ghi trùng dù nghiệp vụ yêu cầu duy nhất?',
              'Mức cô lập giao dịch không phù hợp có thể làm sai dữ liệu thế nào?',
              'Hai yêu cầu đồng thời đặt cùng một chỗ. Bạn ngăn đặt trùng thế nào?',
              'Thanh toán đã thành công nhưng đơn hàng vẫn chờ xử lý. Bạn làm gì?',
              'Làm sao ngăn sự kiện đến sai thứ tự làm sai lệch trạng thái đơn hàng?',
              'Bạn đối soát dữ liệu giữa nhiều hệ thống thế nào?',
              'Bạn bổ sung dữ liệu lịch sử trên production thế nào để hạn chế rủi ro?',
              'Bạn thiết kế nhật ký kiểm toán để điều tra dữ liệu sai thế nào?',
              'Khi nào có thể sửa dữ liệu production trực tiếp bằng SQL?',
              'Quy trình sửa dữ liệu thủ công an toàn cần những bước nào?',
              'Làm sao tạo đơn hàng, giao dịch hoặc thanh toán có tính idempotent?',
            ][i]
          }))
        },
        {
          id: 'c2_s12', title: '12. Authentication / security incident', category: 'prod_security',
          tags: ['production', 'security', 'auth', 'incident'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s12_q${i+1}`, index: i+1,
            text: [
              'Người dùng không đăng nhập được sau khi triển khai. Bạn điều tra thế nào?',
              'JWT bị báo hết hạn sớm hơn dự kiến. Bạn kiểm tra gì?',
              'Đồng hồ giữa các máy chủ lệch nhau làm token bị từ chối. Bạn xử lý thế nào?',
              'Refresh token cũ được dùng lại sau khi xoay vòng. Bạn đánh giá rủi ro và xử lý thế nào?',
              'API đăng nhập bị thử mật khẩu hàng loạt. Bạn bảo vệ người dùng thế nào?',
              'Phát hiện một endpoint thiếu kiểm tra quyền. Bạn xử lý sự cố thế nào?',
              'Người dùng A thấy dữ liệu của B. Bạn điều tra và khắc phục thế nào?',
              'Phát hiện dữ liệu nhạy cảm trong log production. Bạn xử lý thế nào?',
              'API key bị lộ. Bạn thay khóa và kiểm soát thiệt hại thế nào?',
              'Trình duyệt báo lỗi CORS khi gọi API. Bạn kiểm tra thế nào?',
              'Phát hiện CSRF, XSS hoặc SQL injection trên production. Bạn ưu tiên việc gì?',
              'Cấu hình băm mật khẩu yếu. Bạn nâng cấp mà vẫn hỗ trợ tài khoản cũ thế nào?',
              'Giới hạn tốc độ không có hiệu lực như mong đợi. Bạn kiểm tra gì?',
              'Quyền đã bị thu hồi nhưng cache vẫn cho phép truy cập. Bạn khắc phục thế nào?',
              'Bạn kiểm toán việc truy cập dữ liệu nhạy cảm thế nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s13', title: '13. Observability / alerting issue', category: 'prod_observability',
          tags: ['production', 'observability', 'alerting', 'monitoring'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s13_q${i+1}`, index: i+1,
            text: [
              'Dịch vụ gặp sự cố nhưng không có cảnh báo. Bạn khắc phục thế nào?',
              'Quá nhiều cảnh báo khiến người trực bỏ sót sự cố. Bạn giảm nhiễu thế nào?',
              'Dashboard bình thường nhưng người dùng vẫn báo lỗi. Vì sao?',
              'Log quá nhiều làm tăng chi phí và khó điều tra. Bạn tối ưu thế nào?',
              'Hệ thống chưa có correlation ID. Bạn bổ sung khả năng truy vết thế nào?',
              'p95 tốt nhưng p99 rất cao. Khi nào cần xử lý?',
              'Health check thành công nhưng luồng nghiệp vụ thất bại. Vì sao?',
              'Bạn chọn SLI và SLO cho dịch vụ backend thế nào?',
              'Nên cảnh báo theo chỉ số kỹ thuật hay chỉ số nghiệp vụ?',
              'Làm sao phát hiện lỗi âm thầm trong xử lý bất đồng bộ?',
              'Một tác vụ theo lịch thất bại mà không ai biết. Bạn bổ sung giám sát gì?',
              'Log thiếu trường để điều tra. Bạn chuẩn hóa từ đâu?',
              'Tỷ lệ lấy mẫu trace quá thấp khiến khó tìm lỗi. Bạn cải thiện thế nào?',
              'Bạn giám sát DB, Redis, Kafka và API bên ngoài như thế nào?',
              'Một bản tổng kết sự cố tốt cần trả lời những câu hỏi nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s14', title: '14. External API / third-party', category: 'prod_external',
          tags: ['production', 'external-api', 'third-party', 'payment'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s14_q${i+1}`, index: i+1,
            text: [
              'Cổng thanh toán timeout nhưng sau đó vẫn thu tiền. Bạn xử lý thế nào?',
              'API bên ngoài phản hồi chậm bất thường. Dịch vụ của bạn nên làm gì?',
              'API đối tác trả HTTP 429. Bạn điều chỉnh tốc độ gọi thế nào?',
              'Đối tác thay đổi hợp đồng API mà không báo trước. Bạn hạn chế tác động thế nào?',
              'Đối tác gửi webhook nhiều lần. Bạn ngăn hệ thống thực hiện lại cùng một nghiệp vụ thế nào?',
              'Webhook đến trễ hoặc sai thứ tự. Bạn cập nhật trạng thái thế nào?',
              'Xác minh chữ ký webhook thất bại hàng loạt. Bạn điều tra thế nào?',
              'API đối tác ngừng hoạt động. Khi nào nên dùng phương án dự phòng?',
              'Bạn thiết kế cơ chế thử lại API thanh toán thế nào?',
              'Idempotency key có vai trò gì trong thanh toán?',
              'Đã gửi yêu cầu tạo giao dịch nhưng bị timeout. Làm sao xác định kết quả?',
              'Bạn cấu hình circuit breaker cho API bên ngoài dựa trên tiêu chí nào?',
              'Làm sao hạn chế phạm vi ảnh hưởng khi một nhà cung cấp gặp sự cố?',
              'Khi nào nên cache phản hồi từ API bên ngoài?',
              'Bạn đối soát dữ liệu với nhà cung cấp bên ngoài thế nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s15', title: '15. File upload / storage', category: 'prod_file',
          tags: ['production', 'file-upload', 'storage', 's3'],
          questions: Array.from({length: 10}, (_, i) => ({
            id: `c2_s15_q${i+1}`, index: i+1,
            text: [
              'Tải tệp lớn lên làm API timeout. Bạn thiết kế lại thế nào?',
              'Tải lên báo thành công nhưng không đọc được tệp. Bạn kiểm tra gì?',
              'Kho lưu trữ đối tượng chậm hoặc lỗi. Bạn chọn phương án dự phòng nào?',
              'Nên quét mã độc ở bước nào của quy trình tải tệp?',
              'Nhiều lượt tải tệp đồng thời làm đầy ổ đĩa tạm. Bạn xử lý thế nào?',
              'DB đã lưu metadata nhưng tải tệp thất bại. Bạn bảo đảm nhất quán thế nào?',
              'URL ký sẵn hết hạn quá sớm hoặc quá muộn gây rủi ro gì?',
              'Tệp riêng tư bị truy cập công khai. Bạn xử lý sự cố thế nào?',
              'Bạn phát hiện và dọn tệp mồ côi thế nào để tránh xóa nhầm?',
              'Làm sao cho client tải tệp trực tiếp lên kho mà backend vẫn kiểm soát được quyền?',
            ][i]
          }))
        },
        {
          id: 'c2_s16', title: '16. Batch job / scheduler', category: 'prod_batch',
          tags: ['production', 'batch', 'scheduler', 'cron'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s16_q${i+1}`, index: i+1,
            text: [
              'Nhiều instance cùng chạy một cron job. Bạn ngăn ghi nhận kết quả trùng lặp thế nào?',
              'Batch job chạy lâu làm chậm DB production. Bạn giảm tác động thế nào?',
              'Job thất bại giữa chừng. Khi nào có thể chạy lại an toàn?',
              'Bạn thiết kế batch job có tính idempotent thế nào?',
              'Làm sao phát hiện và xử lý một kỳ chạy bị bỏ lỡ?',
              'Job thử lại liên tục gây quá tải. Bạn chặn vòng lặp thế nào?',
              'Job xử lý dữ liệu theo ngày nhưng dùng sai múi giờ. Hậu quả và cách sửa là gì?',
              'Bạn tổ chức backfill hàng triệu bản ghi thế nào?',
              'Bạn chọn kích thước lô xử lý dựa trên tiêu chí nào?',
              'Khi nào nên dùng bộ lập lịch phân tán?',
              'Bạn thiết kế khóa cho tác vụ theo lịch thế nào?',
              'Có thể bảo đảm job chạy đúng một lần không?',
              'Làm sao giám sát tiến độ thực của một batch job?',
              'Bạn tạm dừng và tiếp tục một job đang chạy như thế nào?',
              'Bạn hoàn tác kết quả của batch job chạy sai thế nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s17', title: '17. Timezone / date-time', category: 'prod_timezone',
          tags: ['production', 'timezone', 'datetime'],
          questions: Array.from({length: 10}, (_, i) => ({
            id: `c2_s17_q${i+1}`, index: i+1,
            text: [
              'Người dùng ở các múi giờ khác nhau thấy ngày giờ sai. Bạn điều tra thế nào?',
              'Máy chủ dùng UTC nhưng nghiệp vụ theo giờ địa phương. Bạn thiết kế thế nào?',
              'Giờ mùa hè (DST) có thể gây những lỗi nào?',
              'Vì sao cron chạy sai giờ sau khi đổi múi giờ?',
              'JWT bị báo hết hạn sớm. Làm sao phân biệt lệch đồng hồ, sai đơn vị thời gian và khác múi giờ?',
              'Vì sao sự kiện cuối ngày bị tính sang ngày khác?',
              'Báo cáo theo ngày lệch số liệu. Bạn kiểm tra từ đâu?',
              'Khi nào dùng Instant, OffsetDateTime và LocalDateTime trong Java?',
              'Múi giờ phiên DB khác JVM có thể gây lỗi gì?',
              'Bạn kiểm thử logic thời gian trong Java thế nào để kết quả ổn định?',
            ][i]
          }))
        },
        {
          id: 'c2_s18', title: '18. Logging issue', category: 'prod_logging',
          tags: ['production', 'logging', 'pii', 'structured-log'],
          questions: Array.from({length: 10}, (_, i) => ({
            id: `c2_s18_q${i+1}`, index: i+1,
            text: [
              'Log chứa dữ liệu cá nhân hoặc bí mật. Bạn xử lý và ngăn tái diễn thế nào?',
              'Dung lượng log tăng vọt sau khi triển khai. Hậu quả và cách xử lý là gì?',
              'Log thiếu request ID. Bạn liên kết các dòng log của cùng một yêu cầu thế nào?',
              'Ngoại lệ bị nuốt hoặc mất stack trace. Bạn giữ nguyên nhân gốc thế nào?',
              'Vì sao log bất đồng bộ bị mất khi dịch vụ dừng?',
              'Quá nhiều log ERROR nhưng ít dòng cần hành động. Bạn phân loại lại thế nào?',
              'Một ngoại lệ được ghi ở nhiều tầng có vấn đề gì?',
              'Ghi toàn bộ nội dung yêu cầu và phản hồi có rủi ro gì?',
              'Bạn che dữ liệu nhạy cảm trong log thế nào?',
              'Một bản ghi log có cấu trúc nên chứa những trường nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s19', title: '19. Performance degradation', category: 'prod_perf_degradation',
          tags: ['production', 'performance', 'degradation', 'leak'],
          questions: Array.from({length: 10}, (_, i) => ({
            id: `c2_s19_q${i+1}`, index: i+1,
            text: [
              'Dịch vụ chạy vài ngày rồi chậm dần. Bạn điều tra thế nào?',
              'Bộ nhớ tăng dần nhưng chưa xảy ra OOM. Bạn nên làm gì?',
              'Vì sao số luồng Java tăng liên tục theo thời gian?',
              'Không trả kết nối DB về pool gây hậu quả gì và phát hiện thế nào?',
              'Rò rỉ kết nối HTTP phía client là gì và bạn xử lý thế nào?',
              'Cache tăng dần vì khóa không hết hạn. Bạn phát hiện và xử lý thế nào?',
              'Bộ lập lịch tạo tác vụ mới nhưng không dọn tác vụ cũ. Hậu quả là gì?',
              'Vì sao metric có quá nhiều giá trị nhãn làm chậm hệ thống giám sát?',
              'Ổ đĩa đầy vì log ảnh hưởng đến dịch vụ thế nào?',
              'Tệp tạm không được dọn làm đầy ổ đĩa. Bạn xử lý thế nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s20', title: '20. Kubernetes / container', category: 'prod_k8s',
          tags: ['production', 'kubernetes', 'k8s', 'container', 'docker'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s20_q${i+1}`, index: i+1,
            text: [
              'Ứng dụng trên Kubernetes liên tục khởi động lại. Làm sao phân biệt container khởi động lại với Pod bị thay thế?',
              'Container bị OOMKilled khác gì với Java OutOfMemoryError?',
              'Readiness probe thất bại khiến Pod không nhận lưu lượng. Bạn kiểm tra gì?',
              'Liveness probe quá nhạy có thể gây hậu quả gì?',
              'CPU limit quá thấp ảnh hưởng đến ứng dụng Java thế nào?',
              'Memory limit thấp hơn cấu hình heap tối đa của JVM gây vấn đề gì?',
              'Rolling update làm rơi yêu cầu đang xử lý. Bạn phòng tránh thế nào?',
              'Pod phân bố không đều gây điểm nóng. Bạn xử lý thế nào?',
              'ConfigMap hoặc Secret đã cập nhật nhưng ứng dụng chưa nhận. Vì sao?',
              'Pod không kết nối được với Service. Làm sao xác định nguyên nhân có phải do DNS?',
              'Horizontal Pod Autoscaler tăng số Pod quá chậm. Bạn điều tra thế nào?',
              'Java khởi động chậm làm kéo dài triển khai. Bạn tối ưu phần nào?',
              'Giờ hoặc múi giờ trong container khác dự kiến gây lỗi gì?',
              'Bạn chọn CPU và memory requests, limits cho container Java thế nào?',
              'Bạn thu heap dump và thread dump trong container Java thế nào cho an toàn?',
            ][i]
          }))
        },
        {
          id: 'c2_s21', title: '21. Production incident leadership', category: 'prod_leadership',
          tags: ['production', 'leadership', 'incident-management'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s21_q${i+1}`, index: i+1,
            text: [
              'Trong 5 phút đầu của sự cố production, kỹ sư senior nên làm gì?',
              'Bạn phân công điều tra, khắc phục và truyền thông khi có sự cố thế nào?',
              'Chưa rõ nguyên nhân gốc thì có nên quay lui phiên bản không?',
              'Bạn cập nhật tình hình sự cố cho các bên liên quan thế nào?',
              'Khi có nhiều giả thuyết nguyên nhân, bạn ưu tiên kiểm chứng thế nào?',
              'Làm sao tránh nhiều người cùng thay đổi production trong sự cố?',
              'Bạn chọn biện pháp tạm thời hay sửa triệt để trong lúc sự cố diễn ra?',
              'Sau sự cố, danh sách việc cần làm nên gồm những gì?',
              'Tổng kết sự cố không đổ lỗi (blameless postmortem) nghĩa là gì?',
              'Bạn đo tác động của một sự cố thế nào?',
              'Bạn xử lý và chuyển cấp cảnh báo ngoài giờ thế nào?',
              'Nếu thay đổi của bạn góp phần gây sự cố, bạn trao đổi với nhóm thế nào?',
              'Bộ phận kinh doanh yêu cầu sửa ngay. Bạn cân bằng tốc độ và rủi ro thế nào?',
              'Quay lui sẽ làm mất tính năng mới. Bạn quyết định dựa trên điều gì?',
              'Bạn biến bài học từ sự cố thành cải tiến lâu dài thế nào?',
            ][i]
          }))
        },
        {
          id: 'c2_s22', title: '22. Case study', category: 'prod_case_study',
          tags: ['production', 'case-study', 'real-world'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c2_s22_q${i+1}`, index: i+1,
            text: [
              'Một lần đặt hàng tạo ra hai đơn. Bạn tìm nguyên nhân và xử lý trước mắt, lâu dài thế nào?',
              'Khách đã bị thu tiền nhưng tạo đơn thất bại. Bạn thiết kế quy trình đối soát thế nào?',
              'Người dùng không nhận được thông báo. Bạn truy vết từ API qua hàng đợi đến worker thế nào?',
              'Kafka lag tăng sau khi triển khai. Bạn quay lui hay tăng consumer?',
              'Pool kết nối DB đã đầy. Làm sao phân biệt rò rỉ kết nối với DB chậm?',
              'Cache trả dữ liệu cũ. Làm sao phân biệt lỗi vô hiệu hóa cache với replica bị trễ?',
              'CPU tăng vọt mỗi ngày lúc nửa đêm. Bạn phân biệt tác vụ theo lịch với cache hết hạn thế nào?',
              'Bộ nhớ tăng sau mỗi lần xuất dữ liệu qua API. Bạn phân biệt đệm tệp với giữ đối tượng lớn thế nào?',
              'Client hết thời gian chờ khi backend đã xử lý thành công. Thử lại có tạo giao dịch trùng không?',
              'Chỉ một vùng triển khai gặp lỗi. Bạn phân biệt nguyên nhân và quyết định chuyển tải thế nào?',
              'Chỉ một nhóm người dùng gặp lỗi. Bạn phân biệt cờ tính năng, quyền, dữ liệu và cấu hình tenant thế nào?',
              'Kết quả tìm kiếm thiếu dữ liệu. Làm sao phân biệt lập chỉ mục chậm với luồng đồng bộ bị lỗi?',
              'Báo cáo hôm qua sai số liệu. Bạn phân biệt sai múi giờ, sự kiện đến muộn và sự kiện trùng thế nào?',
              'Sau triển khai, Kafka consumer đọc lại toàn bộ dữ liệu cũ. Có phải lỗi commit offset không?',
              'Dịch vụ khởi động lại liên tục nhưng log không rõ nguyên nhân. Bạn phân biệt lỗi probe, bộ nhớ, cấu hình và Secret thế nào?',
            ][i]
          }))
        },
      ]
    },

    // ═══════════════════════════════════════════════════════════
    // THẺ 3 — Study Strategy (Guides)
    // ═══════════════════════════════════════════════════════════
    {
      id: 'card_3',
      title: 'Thẻ 3 — Chiến lược ôn tập',
      type: 'guide',
      sections: [
        { id: 'c3_s1', title: '1. Câu chuyện từ kinh nghiệm thực tế', category: 'guide_story', tags: ['guide', 'story', 'star'], questions: [
          { id: 'c3_s1_q1', text: 'Bạn chọn và kể 8–12 câu chuyện từ kinh nghiệm thực tế như thế nào?', index: 1 },
        ]},
        { id: 'c3_s2', title: '2. Luyện trả lời câu hỏi đào sâu', category: 'guide_deepdive', tags: ['guide', 'deep-dive'], questions: [
          { id: 'c3_s2_q1', text: 'Bạn luyện trả lời một chuỗi câu hỏi đào sâu về Java backend như thế nào?', index: 1 },
        ]},
        { id: 'c3_s3', title: '3. Thiết kế hệ thống theo lĩnh vực', category: 'guide_sysdesign', tags: ['guide', 'system-design'], questions: [
          { id: 'c3_s3_q1', text: 'Bạn chuẩn bị bài thiết kế hệ thống cho fintech, thương mại điện tử và SaaS như thế nào?', index: 1 },
        ]},
        { id: 'c3_s4', title: '4. Trình bày cách xử lý sự cố', category: 'guide_runbook', tags: ['guide', 'production', 'runbook'], questions: [
          { id: 'c3_s4_q1', text: 'Bạn trình bày cách xử lý sự cố production từ lúc phát hiện đến khi phòng ngừa tái diễn như thế nào?', index: 1 },
        ]},
        { id: 'c3_s5', title: '5. Ôn lại dự án đã làm', category: 'guide_review', tags: ['guide', 'project-review'], questions: [
          { id: 'c3_s5_q1', text: 'Bạn ôn lại 2–3 dự án cũ thế nào để giải thích kiến trúc và phần việc của mình?', index: 1 },
        ]},
        { id: 'c3_s6', title: '6. Luyện lập trình Java backend', category: 'guide_coding', tags: ['guide', 'coding'], questions: [
          { id: 'c3_s6_q1', text: 'Bạn luyện cài đặt và kiểm thử các bài toán backend thường gặp bằng Java như thế nào?', index: 1 },
        ]},
        { id: 'c3_s7', title: '7. Java 11, 17 và 21', category: 'guide_java', tags: ['guide', 'java'], questions: [
          { id: 'c3_s7_q1', text: 'Khi ôn Java 11, 17 và 21, bạn cần phân biệt những tính năng nào và áp dụng chúng ra sao?', index: 1 },
        ]},
        { id: 'c3_s8', title: '8. Câu hỏi dành cho người phỏng vấn', category: 'guide_reverse', tags: ['guide', 'interview'], questions: [
          { id: 'c3_s8_q1', text: 'Bạn chuẩn bị 10 câu hỏi nào để tìm hiểu trách nhiệm của kỹ sư senior và cách nhóm làm việc?', index: 1 },
        ]},
      ]
    },

    // ═══════════════════════════════════════════════════════════
    // THẺ 4 — Senior Mindset
    // ═══════════════════════════════════════════════════════════
    {
      id: 'card_4',
      title: 'Thẻ 4 — Senior Mindset',
      type: 'guide',
      sections: [
        { id: 'c4_s1', title: '1. Hành trình nghề nghiệp', category: 'mindset_career', tags: ['mindset', 'career'], questions: [
          { id: 'c4_s1_q1', text: 'Bạn giới thiệu quá trình phát triển nghề nghiệp và lý do ứng tuyển vị trí Senior Java Backend như thế nào?', index: 1 },
        ]},
        { id: 'c4_s2', title: '2. Trình bày dự án trong CV', category: 'mindset_cv', tags: ['mindset', 'cv'], questions: [
          { id: 'c4_s2_q1', text: 'Bạn trình bày từng dự án trong CV thế nào để làm rõ quy mô, trách nhiệm và kết quả?', index: 1 },
        ]},
        { id: 'c4_s3', title: '3. Vẽ và giải thích kiến trúc', category: 'mindset_arch', tags: ['mindset', 'architecture'], questions: [
          { id: 'c4_s3_q1', text: 'Bạn vẽ lại kiến trúc của 2–3 dự án đã làm và giải thích luồng dữ liệu như thế nào?', index: 1 },
        ]},
        { id: 'c4_s4', title: '4. Giải thích quyết định kỹ thuật', category: 'mindset_decision', tags: ['mindset', 'decision', 'trade-off'], questions: [
          { id: 'c4_s4_q1', text: 'Bạn chọn và phân tích 10 quyết định kỹ thuật đã tham gia như thế nào?', index: 1 },
        ]},
        { id: 'c4_s5', title: '5. Phân tích kịch bản lỗi', category: 'mindset_failure', tags: ['mindset', 'failure'], questions: [
          { id: 'c4_s5_q1', text: 'Khi một thành phần gặp lỗi, bạn đánh giá tác động và thiết kế cách phục hồi như thế nào?', index: 1 },
        ]},
        { id: 'c4_s6', title: '6. Dẫn dắt và phối hợp trong nhóm', category: 'mindset_leadership', tags: ['mindset', 'leadership'], questions: [
          { id: 'c4_s6_q1', text: 'Bạn kể thế nào về những lần hướng dẫn đồng nghiệp, xử lý bất đồng và điều phối sự cố?', index: 1 },
        ]},
      ]
    },

    // ═══════════════════════════════════════════════════════════
    // THẺ 5 — AI / GenAI
    // ═══════════════════════════════════════════════════════════
    {
      id: 'card_5',
      title: 'Thẻ 5 — AI / GenAI',
      type: 'questions',
      sections: [
        {
          id: 'c5_s1', title: '1. Nền tảng AI tạo sinh', category: 'ai_fundamentals',
          tags: ['ai', 'llm', 'genai', 'fundamentals'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c5_s1_q${i+1}`, index: i+1,
            text: [
              'AI tạo sinh khác gì mô hình học máy dự đoán?',
              'LLM là gì và Transformer xử lý văn bản như thế nào?',
              'Token là gì và ảnh hưởng thế nào đến chi phí, độ trễ?',
              'Cửa sổ ngữ cảnh là gì và khi nào tăng kích thước vẫn chưa đủ?',
              'Temperature, top-p và giới hạn token tác động thế nào đến câu trả lời?',
              'Hallucination là gì và có thể loại bỏ đến mức nào?',
              'Embedding là gì và có thể dùng cho những tác vụ nào?',
              'Cơ sở dữ liệu vector hỗ trợ tìm kiếm như thế nào?',
              'Tìm kiếm ngữ nghĩa khác tìm kiếm theo từ khóa thế nào?',
              'Bạn thiết kế và đánh giá prompt như thế nào?',
              'Chỉ dẫn hệ thống, yêu cầu người dùng và kết quả công cụ khác nhau thế nào?',
              'Khi nào cần tinh chỉnh mô hình thay vì tiếp tục sửa prompt?',
              'Tinh chỉnh mô hình và RAG giải quyết những loại lỗi nào?',
              'Khi nào nên dùng API của nhà cung cấp LLM thay vì tự vận hành?',
              'Khi nào nên triển khai tính năng mà không dùng AI?',
            ][i]
          }))
        },
        {
          id: 'c5_s2', title: '2. Tích hợp mô hình ngôn ngữ vào backend', category: 'ai_integration',
          tags: ['ai', 'llm', 'backend', 'integration'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c5_s2_q${i+1}`, index: i+1,
            text: [
              'Bạn thiết kế dịch vụ backend gọi API của LLM như thế nào?',
              'Trình duyệt nên gọi LLM trực tiếp hay qua backend?',
              'Bạn quản lý và luân chuyển khóa API của nhà cung cấp LLM thế nào?',
              'Bạn đặt thời gian chờ khi gọi LLM như thế nào?',
              'Thử lại yêu cầu LLM có những rủi ro gì?',
              'Backend xử lý phản hồi truyền dần từ LLM như thế nào?',
              'Làm sao hủy yêu cầu LLM đang chạy và giải phóng tài nguyên?',
              'Bạn ngăn một người dùng chiếm dụng endpoint AI như thế nào?',
              'Làm sao ghi log yêu cầu và phản hồi AI mà hạn chế lộ thông tin?',
              'Bạn truy vết yêu cầu qua API gateway, backend và nhà cung cấp LLM như thế nào?',
              'Hệ thống nên làm gì khi nhà cung cấp LLM ngừng phục vụ?',
              'Bạn định tuyến giữa nhiều mô hình và nhà cung cấp như thế nào?',
              'Bạn thiết kế lớp trừu tượng để đổi mô hình mà ít ảnh hưởng nghiệp vụ thế nào?',
              'Khi nào nên lưu đệm câu trả lời LLM và thiết kế khóa cache ra sao?',
              'Bạn quản lý phiên bản prompt trên production như thế nào?',
            ][i]
          }))
        },
        {
          id: 'c5_s3', title: '3. Truy xuất và sinh câu trả lời (RAG)', category: 'ai_rag',
          tags: ['ai', 'rag', 'retrieval', 'vector-db'],
          questions: Array.from({length: 20}, (_, i) => ({
            id: `c5_s3_q${i+1}`, index: i+1,
            text: [
              'RAG là gì và giúp giải quyết vấn đề nào?',
              'Một hệ thống RAG xử lý tài liệu và câu hỏi qua những bước nào?',
              'Bạn thiết kế quy trình nạp tài liệu cho RAG thế nào?',
              'Chia đoạn tài liệu (chunking) ảnh hưởng thế nào đến chất lượng RAG?',
              'Khi nào cần để các đoạn tài liệu chồng lấn nhau?',
              'Mô hình embedding ảnh hưởng đến chất lượng truy xuất ra sao?',
              'Tìm kiếm vector chính xác và gần đúng hoạt động thế nào?',
              'Khi nào nên kết hợp tìm kiếm từ khóa và ngữ nghĩa?',
              'Xếp hạng lại (reranking) giúp gì sau bước truy xuất?',
              'Bạn biểu diễn và đồng bộ quyền đọc tài liệu trong RAG thế nào?',
              'Làm sao ngăn người dùng truy xuất tài liệu ngoài quyền trong RAG?',
              'Bạn cập nhật hoặc xóa tài liệu đã tạo embedding thế nào?',
              'Bạn phát hiện và xử lý embedding lỗi thời thế nào?',
              'Bạn đo chất lượng truy xuất trong RAG bằng cách nào?',
              'Bạn tìm nguyên nhân khi hệ thống RAG trả lời sai như thế nào?',
              'Bạn chọn số kết quả top-K cho RAG như thế nào?',
              'Khi ngữ cảnh quá dài, bạn chọn đoạn nào cho prompt?',
              'Bạn tổ chức RAG cho nhiều khách hàng dùng chung hệ thống thế nào?',
              'RAG còn có thể tạo thông tin sai trong những trường hợp nào?',
              'Khi nào nên chọn giải pháp khác RAG?',
            ][i]
          }))
        },
        {
          id: 'c5_s4', title: '4. Tác tử AI và công cụ', category: 'ai_agents',
          tags: ['ai', 'agent', 'tool-calling', 'automation'],
          questions: Array.from({length: 20}, (_, i) => ({
            id: `c5_s4_q${i+1}`, index: i+1,
            text: [
              'Tác tử AI (AI agent) là gì và hoạt động thế nào?', 'Tác tử AI khác chatbot thông thường ở điểm nào?',
              'Gọi công cụ (tool calling) diễn ra như thế nào?', 'Tác tử lập kế hoạch và điều chỉnh kế hoạch thế nào?',
              'Bộ nhớ của tác tử gồm những gì và khi nào nên lưu dài hạn?',
              'Bạn cho phép tác tử gọi API nội bộ an toàn thế nào?',
              'Bạn giới hạn quyền của tác tử theo từng nhiệm vụ ra sao?', 'Làm sao ngăn tác tử thực hiện thao tác nguy hiểm qua công cụ?',
              'Khi nào cần con người tham gia quyết định của tác tử?', 'Vì sao vòng lặp tác tử có thể mất kiểm soát?',
              'Bạn đặt và thực thi giới hạn số bước của tác tử như thế nào?',
              'Nhật ký tác tử cần gì để điều tra một hành động?',
              'Tác tử đã thao tác sai trên production, bạn khôi phục thế nào?',
              'Bạn kiểm thử tác tử AI từ công cụ đến kết quả cuối như thế nào?',
              'Khi nào quy trình cố định phù hợp hơn tác tử AI?',
              'Có nên cho tác tử ghi trực tiếp vào cơ sở dữ liệu?',
              'Bạn kiểm soát tác tử đề xuất thanh toán, hoàn tiền hoặc hủy đơn thế nào?',
              'Bạn thiết kế vòng đời phê duyệt hành động của tác tử thế nào?',
              'Bạn tính tỷ lệ hoàn thành nhiệm vụ của tác tử như thế nào?',
              'Chi phí tác tử tăng mất kiểm soát bằng cách nào và giới hạn ra sao?',
            ][i]
          }))
        },
        {
          id: 'c5_s5', title: '5. Bảo mật ứng dụng AI', category: 'ai_security',
          tags: ['ai', 'security', 'prompt-injection'],
          questions: Array.from({length: 20}, (_, i) => ({
            id: `c5_s5_q${i+1}`, index: i+1,
            text: [
              'Prompt injection là gì và gây rủi ro ở đâu?',
              'Prompt injection trực tiếp và gián tiếp khác nhau thế nào?',
              'Prompt injection gián tiếp xuất hiện trong RAG như thế nào?',
              'Bạn xử lý tài liệu tải lên chứa chỉ dẫn đáng ngờ như thế nào?',
              'Bạn triển khai những lớp phòng vệ nào trước prompt injection?',
              'Có thể bảo đảm chặn mọi prompt injection không?',
              'Dữ liệu nhạy cảm có thể bị lộ ở đâu trong ứng dụng LLM?',
              'Khi nào có thể gửi dữ liệu cá nhân đến nhà cung cấp LLM?',
              'Bạn che hoặc loại bỏ dữ liệu nhạy cảm trước khi gọi mô hình thế nào?',
              'Bạn giới hạn thông tin mà mô hình được phép trả cho người dùng thế nào?',
              'Xử lý đầu ra LLM thiếu an toàn gây rủi ro gì?',
              'Bạn kiểm soát SQL hoặc lời gọi API do LLM đề xuất ra sao?',
              'Tác tử được cấp quyền quá rộng gây hậu quả gì?',
              'Bạn áp dụng nguyên tắc đặc quyền tối thiểu cho tác tử như thế nào?',
              'Bạn kiểm toán đầy đủ các lần gọi công cụ của tác tử thế nào?',
              'Bạn hạn chế việc chuyển dữ liệu trái phép qua ứng dụng LLM thế nào?',
              'Bạn xử lý yêu cầu cố vượt giới hạn an toàn của mô hình (jailbreak) thế nào?',
              'Bạn thực thi giới hạn tốc độ cho endpoint AI trên nhiều máy chủ thế nào?',
              'Làm sao ngăn prompt quá dài làm vượt ngân sách token?',
              'Trước khi phát hành tính năng AI, bạn rà soát bảo mật những gì?',
            ][i]
          }))
        },
        {
          id: 'c5_s6', title: '6. Thiết kế hệ thống AI', category: 'ai_system_design',
          tags: ['ai', 'system-design', 'architecture'],
          questions: Array.from({length: 20}, (_, i) => ({
            id: `c5_s6_q${i+1}`, index: i+1,
            text: [
              'Bạn thiết kế chatbot nội bộ hỗ trợ nhân viên tra cứu nghiệp vụ thế nào?',
              'Bạn thiết kế hệ thống RAG cho kho tài liệu công ty như thế nào?',
              'Bạn thiết kế trợ lý AI chăm sóc khách hàng như thế nào?',
              'Bạn thiết kế tác tử tạo và cập nhật phiếu hỗ trợ như thế nào?',
              'Bạn thiết kế tìm kiếm sản phẩm kết hợp AI cho sàn thương mại điện tử thế nào?',
              'Bạn thiết kế hệ gợi ý sản phẩm theo ngữ nghĩa như thế nào?',
              'Bạn thiết kế quy trình tóm tắt tài liệu dài mà vẫn giữ được căn cứ thế nào?',
              'Bạn tổ chức hệ thống nạp tài liệu quy mô lớn để phục hồi sau lỗi thế nào?',
              'Bạn chọn kiến trúc tìm kiếm vector cho nhiều tổ chức như thế nào?',
              'Bạn dùng cờ tính năng để phát hành và quay lui chức năng AI thế nào?',
              'Bạn thiết kế AI gateway dùng chung cho nhiều nhà cung cấp thế nào?',
              'Bạn thiết kế dịch vụ hạn mức và điều tiết lưu lượng AI như thế nào?',
              'Bạn thiết kế hệ thống nhật ký kiểm toán cho các lần AI gọi công cụ thế nào?',
              'Bạn thiết kế dịch vụ phê duyệt riêng cho hành động AI rủi ro cao thế nào?',
              'Bạn thiết kế cơ chế dự phòng khi nhà cung cấp LLM gặp sự cố thế nào?',
              'Bạn thiết kế bảng theo dõi chi phí AI như thế nào?',
              'Bạn xây dựng quy trình phát hiện hồi quy khi đổi prompt hoặc mô hình thế nào?',
              'Bạn thiết kế dịch vụ kiểm soát đầu vào và đầu ra AI (guardrail) ra sao?',
              'Bạn thiết kế hệ thống AI soạn thông báo đúng nội dung và giọng điệu thế nào?',
              'Bạn triển khai dần một tính năng AI mới lên production như thế nào?',
            ][i]
          }))
        },
        {
          id: 'c5_s7', title: '7. Xử lý sự cố AI trên production', category: 'ai_production',
          tags: ['ai', 'production', 'incident'],
          questions: Array.from({length: 20}, (_, i) => ({
            id: `c5_s7_q${i+1}`, index: i+1,
            text: [
              'Chất lượng câu trả lời giảm sau khi đổi prompt, bạn xử lý thế nào?',
              'Nhà cung cấp LLM phản hồi chậm khiến nhiều yêu cầu quá hạn, bạn làm gì?',
              'Lượng token tăng gấp 5 lần sau phát hành, bạn điều tra thế nào?',
              'AI trả lời theo tài liệu cũ, bạn kiểm tra những khâu nào?',
              'AI nêu thông tin không có trong tài liệu, bạn khắc phục ra sao?',
              'RAG lấy nhầm tài liệu của tổ chức khác, bạn đánh giá và xử lý sự cố thế nào?',
              'Prompt injection khiến tác tử gọi nhầm công cụ, bạn ứng phó thế nào?',
              'Chỉ mục vector chưa cập nhật sau khi tài liệu đổi, bạn phục hồi thế nào?',
              'Đầu ra sai định dạng làm dịch vụ phía sau lỗi, bạn xử lý thế nào?',
              'Mô hình mới đạt điểm chuẩn cao hơn nhưng kém trên production, bạn điều tra gì?',
              'Một người dùng gửi prompt rất dài làm chi phí tăng, bạn xử lý ra sao?',
              'Tác tử lặp liên tục và gọi API nhiều lần, bạn dừng sự cố thế nào?',
              'Phát hiện thông tin nhạy cảm trong log AI, bạn ứng phó ra sao?',
              'LLM phản hồi chậm làm cạn luồng xử lý Java, bạn tối ưu thế nào?',
              'Khi chuyển từ nhà cung cấp A sang B, chất lượng giảm thì xử lý thế nào?',
              'Bạn triển khai mô hình embedding mới khi thứ hạng tìm kiếm thay đổi thế nào?',
              'Bộ đánh giá đạt yêu cầu nhưng người dùng vẫn không hài lòng, bạn điều tra gì?',
              'AI đã gửi thông báo sai giọng điệu cho khách hàng, bạn xử lý và phòng ngừa thế nào?',
              'Lịch sử chat quá dài làm tăng độ trễ và chi phí, bạn rút gọn thế nào?',
              'RAG trả lời đúng nhưng không chỉ ra được nguồn, bạn cải thiện thế nào?',
            ][i]
          }))
        },
        {
          id: 'c5_s8', title: '8. Đánh đổi khi lựa chọn giải pháp AI', category: 'ai_tradeoffs',
          tags: ['ai', 'trade-off', 'decision'],
          questions: Array.from({length: 15}, (_, i) => ({
            id: `c5_s8_q${i+1}`, index: i+1,
            text: [
              'Khi nào nên ưu tiên RAG hơn tinh chỉnh mô hình?',
              'Khi nào nên ưu tiên tinh chỉnh mô hình hơn RAG?',
              'Khi nào mô hình lớn đáng dùng hơn mô hình nhỏ?',
              'Khi nào nên tự vận hành mô hình có trọng số mở?',
              'Khi nào nên chọn nhà cung cấp mô hình bên ngoài?',
              'Bạn cân bằng chất lượng, độ trễ và chi phí của tính năng AI ra sao?',
              'Khi nào nên dùng ngữ cảnh dài và khi nào nên đầu tư truy xuất tốt hơn?',
              'Bạn cân bằng tự động hóa với yêu cầu con người phê duyệt thế nào?',
              'Bạn cân bằng nhu cầu ghi log để điều tra với quyền riêng tư thế nào?',
              'Bạn cân bằng lợi ích của cache với độ đúng của câu trả lời AI thế nào?',
              'Khi nào nên đổi một quy trình cố định thành tác tử linh hoạt?',
              'Quy tắc nào nên viết trong prompt và quy tắc nào phải kiểm tra bằng mã?',
              'Bạn cân bằng tốc độ phát hành AI với yêu cầu quản trị rủi ro ra sao?',
              'Bạn cân bằng khả năng đổi nhà cung cấp với việc dùng tính năng riêng như thế nào?',
              'Bạn cân bằng cá nhân hóa AI với quyền riêng tư như thế nào?',
            ][i]
          }))
        },
      ]
    },
    // ═══════════════════════════════════════════════════════════
    // THẺ 6 — Big Tech Interview Playbook
    // ═══════════════════════════════════════════════════════════
    {
      id: 'card_6',
      title: 'Thẻ 6 — Big Tech Interview Playbook',
      type: 'questions',
      sections: [
        {
          id: 'c6_s1', title: '1. Kinh nghiệm thực tế và cách dẫn dắt nhóm', category: 'bigtech_behavioral',
          tags: ["big-tech","behavioral","leadership","star"],
          questions: [
            { id: 'c6_s1_q1', text: 'Dự án nào của bạn tạo ra tác động lớn nhất? Bạn đo kết quả và xác định phần đóng góp của mình thế nào?', index: 1 },
            { id: 'c6_s1_q2', text: 'Hãy kể về một thất bại kỹ thuật mà bạn góp phần gây ra. Sau đó bạn thay đổi cách làm việc ra sao?', index: 2 },
            { id: 'c6_s1_q3', text: 'Khi bất đồng với kỹ sư giàu kinh nghiệm hơn hoặc quản lý, bạn giải quyết thế nào?', index: 3 },
            { id: 'c6_s1_q4', text: 'Hãy kể về một lần bạn phải phát hành thay đổi rủi ro cao trong thời gian gấp. Bạn giới hạn rủi ro ra sao?', index: 4 },
            { id: 'c6_s1_q5', text: 'Hãy kể về một lần bạn chủ động giải quyết vấn đề ngoài phạm vi phụ trách. Bạn phối hợp và bàn giao thế nào?', index: 5 },
          ]
        },
        {
          id: 'c6_s2', title: '2. Ưu tiên công việc và tư duy sản phẩm', category: 'bigtech_execution',
          tags: ["big-tech","ownership","execution","product"],
          questions: [
            { id: 'c6_s2_q1', text: 'Ba yêu cầu đều được đánh dấu khẩn cấp. Bạn ưu tiên, phân công và thông báo quyết định thế nào?', index: 1 },
            { id: 'c6_s2_q2', text: 'Khi yêu cầu còn mơ hồ nhưng hạn giao không đổi, bạn làm gì để nhóm vẫn tiến triển?', index: 2 },
            { id: 'c6_s2_q3', text: 'Khi nào bạn phát hành sớm, khi nào cần xử lý nợ kỹ thuật hoặc vấn đề độ tin cậy trước?', index: 3 },
            { id: 'c6_s2_q4', text: 'Bạn kiểm chứng một thay đổi kỹ thuật có tạo giá trị cho người dùng hoặc doanh nghiệp như thế nào?', index: 4 },
            { id: 'c6_s2_q5', text: 'Khi công việc phụ thuộc vào một nhóm chưa thể bàn giao, bạn làm gì để giữ tiến độ và quan hệ hợp tác?', index: 5 },
          ]
        },
        {
          id: 'c6_s3', title: '3. Câu hỏi đào sâu về thiết kế hệ thống', category: 'bigtech_system_design_followup',
          tags: ["big-tech","system-design","scalability","trade-off"],
          questions: [
            { id: 'c6_s3_q1', text: 'Khi phỏng vấn thiết kế hệ thống, bạn hỏi gì để làm rõ yêu cầu và ước lượng quy mô?', index: 1 },
            { id: 'c6_s3_q2', text: 'Nếu chỉ được xử lý một nút thắt trong thiết kế, bạn xác định và kiểm chứng lựa chọn đó thế nào?', index: 2 },
            { id: 'c6_s3_q3', text: 'Khi nghiệp vụ vừa cần phản hồi nhanh vừa yêu cầu dữ liệu chính xác, bạn chọn mức nhất quán cho từng thao tác thế nào?', index: 3 },
            { id: 'c6_s3_q4', text: 'Bạn xử lý lỗi cục bộ và ngăn các lần thử lại gây quá tải dây chuyền như thế nào?', index: 4 },
            { id: 'c6_s3_q5', text: 'Bạn thay đổi API, sự kiện hoặc lược đồ dữ liệu thế nào để phiên bản cũ vẫn hoạt động?', index: 5 },
          ]
        },
        {
          id: 'c6_s4', title: '4. Trình bày và kiểm chứng lời giải lập trình', category: 'bigtech_coding_communication',
          tags: ["big-tech","coding","algorithms","communication"],
          questions: [
            { id: 'c6_s4_q1', text: 'Khi gặp bài lập trình chưa từng giải, bạn làm rõ đề và trình bày hướng tiếp cận như thế nào?', index: 1 },
            { id: 'c6_s4_q2', text: 'Khi lập trình, bạn dùng bất biến vòng lặp để chứng minh thuật toán đúng như thế nào?', index: 2 },
            { id: 'c6_s4_q3', text: 'Bạn phân tích và cải thiện độ phức tạp thời gian, bộ nhớ của lời giải như thế nào?', index: 3 },
            { id: 'c6_s4_q4', text: 'Bạn tìm trường hợp biên và thiết kế ca kiểm thử trong buổi phỏng vấn lập trình thế nào?', index: 4 },
            { id: 'c6_s4_q5', text: 'Khi bế tắc trong buổi phỏng vấn lập trình, bạn trao đổi và điều chỉnh lời giải thế nào?', index: 5 },
          ]
        },
        {
          id: 'c6_s5', title: '5. Phạm vi trách nhiệm của kỹ sư Senior và Staff', category: 'bigtech_leveling',
          tags: ["big-tech","senior","staff","influence"],
          questions: [
            { id: 'c6_s5_q1', text: 'Bạn phân biệt phạm vi trách nhiệm của Senior Engineer và Staff Engineer như thế nào?', index: 1 },
            { id: 'c6_s5_q2', text: 'Bạn thuyết phục các nhóm khác cùng thay đổi khi không có quyền quản lý trực tiếp họ bằng cách nào?', index: 2 },
            { id: 'c6_s5_q3', text: 'Bạn xây dựng chiến lược kỹ thuật cho một lĩnh vực trong 6–12 tháng như thế nào?', index: 3 },
            { id: 'c6_s5_q4', text: 'Bạn hướng dẫn một kỹ sư chưa đáp ứng kỳ vọng thế nào để họ tiến bộ và vẫn tin tưởng bạn?', index: 4 },
            { id: 'c6_s5_q5', text: 'Khi nhiều nhóm bất đồng về kiến trúc, bạn đưa các bên đến quyết định và tổ chức thực hiện thế nào?', index: 5 },
          ]
        },
        {
          id: 'c6_s6', title: '6. Giá trị cho khách hàng và trách nhiệm vận hành', category: 'bigtech_quality',
          tags: ["big-tech","customer","reliability","security","ai"],
          questions: [
            { id: 'c6_s6_q1', text: 'Bạn chọn chỉ số nào để đánh giá một sản phẩm hoặc tính năng mới có thành công hay không?', index: 1 },
            { id: 'c6_s6_q2', text: 'Khi lợi ích của khách hàng mâu thuẫn với sự thuận tiện của nhóm kỹ thuật, bạn quyết định thế nào?', index: 2 },
            { id: 'c6_s6_q3', text: 'Bạn đưa độ tin cậy và khả năng vận hành vào kế hoạch phát triển tính năng ngay từ đầu như thế nào?', index: 3 },
            { id: 'c6_s6_q4', text: 'Khi tích hợp AI hoặc tự động hóa vào sản phẩm, bạn bảo vệ dữ liệu, giới hạn hành động và bố trí người giám sát ra sao?', index: 4 },
            { id: 'c6_s6_q5', text: 'Trong 90 ngày đầu gia nhập nhóm, bạn sẽ học gì, nhận trách nhiệm nào và đo kết quả ra sao?', index: 5 },
          ]
        },
      ]
    },
  ],

  // Metadata
  metadata: {
    totalQuestions: 0, // Will be computed
    totalSections: 0,
    lastUpdated: '2026-08-26'
  }
};

// Compute metadata
let totalQ = 0;
let totalS = 0;
questionsData.cards.forEach(card => {
  card.sections.forEach(section => {
    totalS++;
    totalQ += section.questions.length;
  });
});
questionsData.metadata.totalQuestions = totalQ;
questionsData.metadata.totalSections = totalS;
