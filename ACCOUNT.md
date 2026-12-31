# Đăng nhập Naw

Mở dist/index.html để học ở chế độ khách. Khi đăng nhập, trình duyệt chuyển đến trang Naw trên Sites. Bản HTML tĩnh không tự cung cấp dịch vụ tài khoản.

Chạy bằng Node 24 trước khi triển khai trên Sites.

    node tools/check.cjs
    node tools/build.cjs
    node tools/validate-artifact.mjs
    node tools/test-account.mjs

Giữ cấu hình Worker với r2 đặt là BUCKET trong .openai/hosting.json của dự án. Chỉ triển khai Worker phía sau dịch vụ xác thực Sites, nơi xác minh danh tính và kiểm soát các tiêu đề oai-authenticated-user-*. Không tin tiêu đề do khách gửi trực tiếp trên máy chủ khác. Không đưa dữ liệu tài khoản vào Git. Sau khi sửa dist, luôn chạy lại build. Bản xuất tĩnh loại dist/server và dist/.openai.

## Ngoại tuyến và cập nhật tin

Chạy `npm test` với Node 24 trước khi triển khai. Bản dựng chèn danh sách tệp công khai và phiên bản nội dung vào sw.js. Chỉ dùng bản dựng Worker để cài ứng dụng. Bản HTML độc lập dành cho học khách. Trang tài khoản, đăng nhập và API không được đưa vào bộ nhớ đệm. Học khi mở lại ngoại tuyến sử dụng hồ sơ khách. Muốn nhập vào tài khoản, xuất JSON ở chế độ khách, sau đó đăng nhập và chọn Nhập tiến độ.

Thêm từng bài lên đầu dist/data/news.js, ngay dưới // NEWS27. Sáu cấp theo thứ tự A1, A2, B1, B2, C1, C2. Mỗi cấp gồm đoạn đọc, câu hỏi, chuỗi lựa chọn phân cách bằng | với đáp án đúng đứng đầu, giải thích Trung, giải thích Việt và bản dịch đoạn. Bổ sung mục còn thiếu vào dist/data/news-words.js theo mẫu có sẵn, đặt Pinyin cho ví dụ trong fixed25. Chạy `node tools/news.cjs --format` để định dạng. `node tools/check.cjs` kiểm tra cấu trúc, từ trong đoạn, câu mẫu và màu ô chọn. Kiểm tra thủ công lại ngữ nghĩa, phiên âm và các lựa chọn trước khi đăng.

## Gemini trong Từ điển

Bản thử riêng chỉ cho phép một người dùng. Worker cần hai biến bí mật của Sites, GEMINI_API_KEY và NAW_TUTOR_EMAIL (địa chỉ email chữ thường do Sites xác thực). Các tài khoản khác không được gọi Gemini. Thiếu biến này hoặc chưa đăng nhập thì không hiện nút. Bản HTML tải về luôn dùng từ điển thường. Không đưa giá trị khóa vào mã nguồn, tệp ZIP, biến công khai, nhật ký hay kho Git. Khi thay đổi biến bí mật, triển khai lại Worker. Nếu cần ngừng AI, gỡ biến và triển khai lại.

Chỉ bật cho dịch vụ được kiểm soát dành cho người lớn phù hợp điều khoản Gemini API. Ô xác nhận không thay thế kiểm soát độ tuổi. Khi người dùng xác nhận và chọn gửi, Worker gửi câu nhập cùng hướng dẫn cố định đến Google. Không gửi hồ sơ, email, lịch sử hoặc tên tài khoản. Không gửi thông tin riêng tư. Chính sách xử lý dữ liệu của Google tùy gói.

Mỗi lần gửi hợp lệ tối đa 400 đơn vị UTF-16, cách nhau 5 giây. Tối đa 10 lượt mỗi tài khoản, 50 lượt toàn trang mỗi ngày theo giờ Đài Loan. Lượt tính trước khi gọi Google, kể cả khi Google trả lỗi. Bộ đếm không phải giới hạn chi phí của tài khoản Google. Đối tượng quota/gemini.json ở BUCKET chỉ chứa ngày, mã tài khoản, số lượt và thời điểm yêu cầu gần nhất. Yêu cầu đầu tiên của ngày mới thay bộ đếm cũ.

Chạy node tools/build.cjs rồi node tools/test-account.mjs để kiểm thử mô phỏng. Khi đã cấu hình khóa, kiểm tra thực tế bằng một câu ngắn không chứa thông tin cá nhân. Xem điều khoản tại https://ai.google.dev/gemini-api/terms và hướng dẫn quản lý khóa tại https://ai.google.dev/gemini-api/docs/api-key.
