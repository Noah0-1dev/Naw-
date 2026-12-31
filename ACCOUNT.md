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

## Quản trị Gemini trong Từ điển

Worker dùng GEMINI_API_KEY và NAW_TUTOR_EMAIL là các biến bí mật của Sites. NAW_TUTOR_EMAIL phải là email chủ trang đã được xác thực, viết thường. Không đưa giá trị thật vào mã nguồn hoặc bản tải về. Không có biến email chủ trang thì phải dừng mọi truy cập AI. Bản HTML độc lập chỉ hỗ trợ từ điển thường.

- Chủ trang đăng nhập, vào Cá nhân → Quản trị AI. Bấm Cấp quyền để nhập email hoặc chọn một yêu cầu chờ duyệt. Chọn nhóm Thành viên, Học viên hoặc VIP với mức gợi ý 3, 10 hoặc 100 lượt/ngày. Có thể điều chỉnh riêng từ 1 đến 1.000 lượt. Các nhóm này chỉ khác hạn mức gợi ý.
- 7 và 30 ngày được tính từ lúc duyệt, theo khoảng 24 giờ. Chọn Không thời hạn nếu muốn tự thu hồi. Khi sửa, mặc định giữ hạn cũ. Chọn Thu hồi để chặn lượt tiếp theo. Yêu cầu đã gửi tới Google có thể vẫn hoàn thành.
- Học viên đăng nhập → Cá nhân → Quyền dùng AI, xác nhận đủ 18 tuổi và đồng ý gửi email để chủ trang duyệt. Sau khi được duyệt chọn Làm mới trong hộp này, hoặc tải lại trang. Người được cấp quyền trực tiếp theo email không cần gửi yêu cầu. Quyền gắn với tài khoản Sites ở lần sử dụng đầu tiên hoặc khi gửi yêu cầu.
- Bật/tắt AI và hạn mức cho phép tạm dừng cả trang, chỉnh lượt chủ trang và tổng ngày. Hạn mức tổng mặc định 50 lượt, gồm cả 10 lượt của chủ trang. Hạn mức riêng không vượt qua giới hạn tổng. Lượt đã dùng không được xóa khi thay đổi quyền. Đặt lại lúc 0 giờ Đài Loan. Mỗi yêu cầu tối đa 400 đơn vị UTF-16, cách nhau 5 giây. Lượt tính trước khi gọi Google, kể cả khi nhà cung cấp trả lỗi. Đây không phải hạn mức chi phí của dự án Google.
- BUCKET lưu cấu hình, email, mã tài khoản, hạn dùng và bộ đếm trong quota/gemini.json. Mỗi lần gửi đều kiểm tra trên máy chủ. Tối đa 1.000 mục kể cả yêu cầu chờ duyệt và quyền hết hạn. Dùng Từ chối hoặc Thu hồi để xóa mục. Không lưu nội dung hỏi hay trả lời vào đối tượng này.
- Chỉ triển khai khi đáp ứng điều khoản về độ tuổi và phạm vi dùng Gemini. Ô xác nhận không thay thế kiểm soát độ tuổi. Không gửi dữ liệu riêng tư. Chính sách xử lý dữ liệu tùy gói Google. Xem https://ai.google.dev/gemini-api/terms và https://ai.google.dev/gemini-api/docs/api-key.

Chạy node tools/build.cjs rồi node tools/test-account.mjs để kiểm tra bằng tài khoản và phản hồi giả lập, không dùng lượt Gemini.
