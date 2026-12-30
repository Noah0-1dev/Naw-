# Đăng nhập Naw

Mở dist/index.html để học ở chế độ khách. Khi đăng nhập, trình duyệt chuyển đến trang Naw trên Sites. Bản HTML tĩnh không tự cung cấp dịch vụ tài khoản.

Chạy bằng Node 24 trước khi triển khai trên Sites.

    node tools/check.cjs
    node tools/build.cjs
    node tools/validate-artifact.mjs
    node tools/test-account.mjs

Giữ cấu hình Worker với r2 đặt là BUCKET trong .openai/hosting.json của dự án. Chỉ triển khai Worker phía sau dịch vụ xác thực Sites, nơi xác minh danh tính và kiểm soát các tiêu đề oai-authenticated-user-*. Không tin tiêu đề do khách gửi trực tiếp trên máy chủ khác. Không đưa dữ liệu tài khoản vào Git. Sau khi sửa dist, luôn chạy lại build. Bản xuất tĩnh loại dist/server và dist/.openai.
